import http from "node:http"
import https from "node:https"
import dns from "node:dns"
import net from "node:net"
import zlib from "node:zlib"
import type { LookupFunction } from "node:net"

/**
 * Server-side fetch for untrusted, visitor-supplied URLs (SSRF-safe):
 * - only http/https on the default ports, no credentials in the URL
 * - hostnames like localhost / *.internal / metadata hosts are refused
 * - every DNS answer is checked at connect time (so DNS rebinding can't slip a private IP in)
 * - redirects are followed manually (max 4) and each hop goes through the same checks
 * - hard timeout for the whole request and a byte cap on the (decompressed) body
 */
export class BlockedUrlError extends Error {}
export class FetchFailedError extends Error {
  constructor(message: string, public status?: number) { super(message) }
}

const BLOCKED_HOSTS = /(^|\.)(localhost|local|localdomain|internal|intranet|home|lan|corp|arpa|invalid|test|example)$|^metadata(\.google)?(\.internal)?$|^instance-data$/i

function ipv4ToInt(ip: string) { return ip.split(".").reduce((n, o) => (n << 8) + Number(o), 0) >>> 0 }
const V4_BLOCKS: [string, number][] = [
  ["0.0.0.0", 8], ["10.0.0.0", 8], ["100.64.0.0", 10], ["127.0.0.0", 8], ["169.254.0.0", 16], ["172.16.0.0", 12],
  ["192.0.0.0", 24], ["192.0.2.0", 24], ["192.88.99.0", 24], ["192.168.0.0", 16], ["198.18.0.0", 15], ["198.51.100.0", 24],
  ["203.0.113.0", 24], ["224.0.0.0", 4], ["240.0.0.0", 4], ["255.255.255.255", 32],
]

/** True only for globally routable unicast addresses. */
export function isPublicIp(ip: string): boolean {
  if (net.isIPv4(ip)) {
    const n = ipv4ToInt(ip)
    return !V4_BLOCKS.some(([base, bits]) => (n >>> (32 - bits)) === (ipv4ToInt(base) >>> (32 - bits)))
  }
  if (net.isIPv6(ip)) {
    const v = ip.toLowerCase()
    const mapped = v.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/)
    if (mapped) return isPublicIp(mapped[1])
    if (v === "::" || v === "::1") return false
    if (/^(fc|fd)/.test(v)) return false // unique local
    if (/^fe[89ab]/.test(v)) return false // link-local
    if (/^ff/.test(v)) return false // multicast
    if (/^(64:ff9b|2001:db8|2001:0db8|100::)/.test(v)) return false // NAT64, documentation, discard
    if (/^::/.test(v)) return false // other IPv4-compatible / reserved forms
    return true
  }
  return false
}

/** Parses and checks a visitor-supplied URL before any network access. */
export function assertPublicUrl(raw: string | URL): URL {
  let u: URL
  try { u = new URL(String(raw)) } catch { throw new BlockedUrlError("That doesn't look like a web address.") }
  if (u.protocol !== "http:" && u.protocol !== "https:") throw new BlockedUrlError("Only http and https websites are supported.")
  if (u.username || u.password) throw new BlockedUrlError("Web addresses with passwords aren't supported.")
  if (u.port && !((u.protocol === "https:" && u.port === "443") || (u.protocol === "http:" && u.port === "80"))) throw new BlockedUrlError("Only standard web ports are supported.")
  const host = u.hostname.replace(/^\[|\]$/g, "").replace(/\.$/, "")
  if (net.isIP(host)) { if (!isPublicIp(host)) throw new BlockedUrlError("That address isn't a public website.") }
  else if (!host.includes(".") || BLOCKED_HOSTS.test(host)) throw new BlockedUrlError("That address isn't a public website.")
  return u
}

/** DNS lookup that refuses to connect anywhere non-public. Runs on every connection, including redirects. */
const safeLookup: LookupFunction = (hostname, options, callback) => {
  dns.lookup(hostname, { all: true, verbatim: true }, (err, addresses) => {
    if (err) return callback(err, "", 4)
    const list = addresses as dns.LookupAddress[]
    if (!list.length || list.some((a) => !isPublicIp(a.address))) return callback(new BlockedUrlError("That address isn't a public website."), "", 4)
    if ((options as dns.LookupAllOptions).all) return (callback as unknown as (e: null, a: dns.LookupAddress[]) => void)(null, list)
    callback(null, list[0].address, list[0].family)
  })
}

export type SafeResponse = { url: string; status: number; contentType: string; body: Buffer }

type Opts = { maxBytes: number; timeoutMs: number; accept: string; maxRedirects?: number }

export async function safeFetch(input: string | URL, opts: Opts): Promise<SafeResponse> {
  const deadline = Date.now() + opts.timeoutMs
  let url = assertPublicUrl(input)
  for (let hop = 0; hop <= (opts.maxRedirects ?? 4); hop++) {
    const res = await requestOnce(url, opts, deadline)
    if (res.status >= 300 && res.status < 400 && res.location) {
      url = assertPublicUrl(new URL(res.location, url))
      continue
    }
    return { url: url.href, status: res.status, contentType: res.contentType, body: res.body }
  }
  throw new FetchFailedError("Too many redirects.")
}

function requestOnce(url: URL, opts: Opts, deadline: number): Promise<{ status: number; contentType: string; location?: string; body: Buffer }> {
  return new Promise((resolve, reject) => {
    const remaining = deadline - Date.now()
    if (remaining <= 0) return reject(new FetchFailedError("The website took too long to respond."))
    const mod = url.protocol === "https:" ? https : http
    const req = mod.request(url, {
      method: "GET",
      lookup: safeLookup,
      agent: false,
      headers: {
        "user-agent": "Mozilla/5.0 (compatible; ADSBYNJ-BrandPreview/1.0; +https://www.adsbynj.in/museum)",
        accept: opts.accept,
        "accept-encoding": "gzip, deflate, br",
        "accept-language": "en",
      },
    }, (res) => {
      const status = res.statusCode ?? 0
      const contentType = String(res.headers["content-type"] ?? "").toLowerCase()
      if (status >= 300 && status < 400 && res.headers.location) { res.resume(); return resolve({ status, contentType, location: res.headers.location, body: Buffer.alloc(0) }) }
      const declared = Number(res.headers["content-length"] || 0)
      if (declared > opts.maxBytes * 4) { res.destroy(); return reject(new FetchFailedError("The response is too large.")) }
      const enc = String(res.headers["content-encoding"] ?? "").toLowerCase()
      const stream = enc === "gzip" ? res.pipe(zlib.createGunzip()) : enc === "deflate" ? res.pipe(zlib.createInflate()) : enc === "br" ? res.pipe(zlib.createBrotliDecompress()) : res
      const chunks: Buffer[] = []; let size = 0
      stream.on("data", (c: Buffer) => {
        size += c.length
        if (size > opts.maxBytes) { req.destroy(); stream.destroy(); reject(new FetchFailedError("The response is too large.")) }
        else chunks.push(c)
      })
      stream.on("end", () => resolve({ status, contentType, body: Buffer.concat(chunks) }))
      stream.on("error", () => reject(new FetchFailedError("The website sent a response we couldn't read.")))
    })
    const timer = setTimeout(() => { req.destroy(new FetchFailedError("The website took too long to respond.")) }, remaining)
    req.on("error", (e) => { clearTimeout(timer); reject(e instanceof BlockedUrlError || e instanceof FetchFailedError ? e : new FetchFailedError("We couldn't reach that website.")) })
    req.on("close", () => clearTimeout(timer))
    req.end()
  })
}
