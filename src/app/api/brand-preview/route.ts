import { NextResponse } from "next/server"
import { normaliseUrl } from "@/data/enquiry"
import { BlockedUrlError, FetchFailedError, assertPublicUrl, safeFetch } from "@/lib/safe-fetch"
import { parseBrandHtml, pickBrandName, sanitizeSvg, sniffImage } from "@/lib/brand-extract"
import { clientIp, rateLimit } from "@/lib/rate-limit"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

/**
 * POST /api/brand-preview  { url }  →  the public brand identity of a website, for the museum's private,
 * temporary preview. Fetches server-side with SSRF protection; returns plain text and images as data
 * URLs (validated by their bytes, SVGs made inert). Nothing is stored.
 */
type Img = { dataUrl: string; source: string; width?: number; height?: number }

const json = (body: unknown, status = 200, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { "cache-control": "no-store", ...headers } })

async function fetchImage(url: string, maxBytes: number, timeoutMs: number): Promise<Omit<Img, "source"> | null> {
  try {
    const r = await safeFetch(url, { maxBytes, timeoutMs, accept: "image/avif,image/webp,image/png,image/svg+xml,image/*;q=0.8" })
    if (r.status < 200 || r.status >= 300) return null
    const type = sniffImage(r.body, r.contentType)
    if (!type) return null
    if (type === "image/svg+xml") {
      const svg = sanitizeSvg(r.body.toString("utf8"))
      return svg ? { dataUrl: "data:image/svg+xml;base64," + Buffer.from(svg).toString("base64") } : null
    }
    return { dataUrl: `data:${type};base64,${r.body.toString("base64")}` }
  } catch { return null }
}

/** Optional homepage screenshot via a free screenshot API. Off unless BRAND_SCREENSHOT_PROVIDER is set. */
async function screenshot(pageUrl: string): Promise<Img | null> {
  if (process.env.BRAND_SCREENSHOT_PROVIDER !== "microlink") return null
  try {
    const api = new URL("https://api.microlink.io/")
    api.search = new URLSearchParams({ url: pageUrl, screenshot: "true", meta: "false", "viewport.width": "1366", "viewport.height": "854", type: "jpeg" }).toString()
    const r = await safeFetch(api, { maxBytes: 200_000, timeoutMs: 9000, accept: "application/json" })
    const shotUrl = (JSON.parse(r.body.toString("utf8"))?.data?.screenshot?.url ?? "") as string
    if (!shotUrl) return null
    const img = await fetchImage(shotUrl, 900_000, 6000)
    return img ? { ...img, source: "Homepage screenshot" } : null
  } catch { return null }
}

export async function POST(req: Request) {
  const limit = rateLimit("brand:" + clientIp(req), 12, 60_000)
  if (!limit.ok) return json({ ok: false, error: "rate-limited", message: "Too many lookups — please wait a moment and try again." }, 429, { "retry-after": String(limit.retryAfter) })

  let body: { url?: unknown }
  try { body = await req.json() } catch { return json({ ok: false, error: "invalid", message: "Invalid request." }, 400) }
  const raw = typeof body.url === "string" ? body.url.trim().slice(0, 500) : ""
  const normal = normaliseUrl(raw)
  if (!normal) return json({ ok: false, error: "invalid-url", message: "That doesn't look like a website address." }, 400)

  let start: URL
  try { start = assertPublicUrl(normal) } catch (e) { return json({ ok: false, error: "blocked", message: e instanceof BlockedUrlError ? e.message : "That address isn't supported." }, 400) }

  let page
  try {
    page = await safeFetch(start, { maxBytes: 1_500_000, timeoutMs: 8000, accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5" })
  } catch (e) {
    const message = e instanceof BlockedUrlError ? e.message : e instanceof FetchFailedError ? e.message : "We couldn't reach that website."
    return json({ ok: false, error: e instanceof BlockedUrlError ? "blocked" : "unreachable", message }, 422)
  }
  if (page.status === 401 || page.status === 403 || page.status === 429 || page.status === 503) return json({ ok: false, error: "refused", message: "That website doesn't allow automated visits." }, 422)
  if (page.status < 200 || page.status >= 300) return json({ ok: false, error: "unreachable", message: `That website returned an error (${page.status}).` }, 422)
  if (!/html|xml/.test(page.contentType) && !page.body.subarray(0, 512).toString("utf8").toLowerCase().includes("<html")) return json({ ok: false, error: "not-html", message: "That address isn't a web page." }, 422)

  const finalUrl = new URL(page.url)
  const parsed = parseBrandHtml(page.body.toString("utf8"), page.url)

  // Fetch the best logo, a favicon, the social image and (optionally) a screenshot in parallel.
  const pickFirst = async (cands: { url: string; source?: string }[], max: number) => {
    for (const c of cands.slice(0, 3)) { const img = await fetchImage(c.url, max, 5000); if (img) return { ...img, source: c.source ?? "Favicon" } }
    return null
  }
  const [logo, favicon, ogImage, shot] = await Promise.all([
    pickFirst(parsed.logoCandidates, 600_000),
    pickFirst(parsed.faviconCandidates, 150_000),
    parsed.ogImage ? fetchImage(parsed.ogImage, 900_000, 6000).then((i) => (i ? { ...i, source: "Open Graph image" } : null)) : Promise.resolve(null),
    screenshot(page.url),
  ])

  return json({
    ok: true,
    website: finalUrl.origin + (finalUrl.pathname === "/" ? "" : finalUrl.pathname),
    hostname: finalUrl.hostname.replace(/^www\./, ""),
    brand: {
      name: pickBrandName(parsed, finalUrl.hostname),
      title: parsed.title,
      description: parsed.description,
      colors: parsed.themeColors,
      socials: parsed.socials,
      logo,
      favicon,
      ogImage,
      screenshot: shot,
    },
  })
}
