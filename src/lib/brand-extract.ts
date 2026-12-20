/**
 * Reads a website's public brand metadata from its HTML without running it: Open Graph, JSON-LD
 * Organization data, logo/icon links, theme colours and social profile links. Everything returned is
 * plain, length-limited text or an absolute http(s) URL — never HTML.
 */

export type ParsedBrand = {
  title: string
  description: string
  siteName: string
  jsonLdName: string
  applicationName: string
  themeColors: string[]
  ogImage: string
  logoCandidates: { url: string; source: string; score: number }[]
  faviconCandidates: { url: string; size: number }[]
  socials: { network: string; url: string }[]
}

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ndash: "–", mdash: "—", rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", hellip: "…", copy: "©", reg: "®", trade: "™", middot: "·", bull: "•" }
export function decode(s: string) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") { const n = e[1].toLowerCase() === "x" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10); return n > 31 && n < 0x110000 ? String.fromCodePoint(n) : "" }
    return ENTITIES[e.toLowerCase()] ?? m
  })
}
/** Plain text only: strip tags and control characters, collapse spaces, cap length. */
export function clean(s: unknown, max = 200) {
  if (typeof s !== "string") return ""
  return decode(s.replace(/<[^>]*>/g, " ")).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e]/g, " ").replace(/\s+/g, " ").trim().slice(0, max)
}

function attrs(tag: string) {
  const out: Record<string, string> = {}
  for (const m of tag.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/g)) out[m[1].toLowerCase()] = decode(m[3] ?? m[4] ?? m[5] ?? "")
  return out
}

/** Resolves a link against the page, keeping only absolute http(s) URLs. */
function abs(href: string | undefined, base: string) {
  if (!href) return ""
  try { const u = new URL(href.trim(), base); return u.protocol === "http:" || u.protocol === "https:" ? u.href : "" } catch { return "" }
}

/** Accepts #rgb, #rrggbb and rgb() colours; returns #rrggbb or "". */
export function normaliseColor(c: string) {
  const v = c.trim().toLowerCase()
  let m = v.match(/^#([0-9a-f]{3})$/)
  if (m) return "#" + m[1].split("").map((x) => x + x).join("")
  m = v.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/)
  if (m) return "#" + m[1]
  m = v.match(/^rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/)
  if (m) return "#" + [m[1], m[2], m[3]].map((n) => Math.min(255, +n).toString(16).padStart(2, "0")).join("")
  return ""
}

const SOCIAL: [string, RegExp][] = [
  ["Instagram", /^https?:\/\/(www\.)?instagram\.com\/[^/?#]+/i],
  ["LinkedIn", /^https?:\/\/([a-z]{2,3}\.)?linkedin\.com\/(company|in|school)\/[^/?#]+/i],
  ["X", /^https?:\/\/(www\.)?(x|twitter)\.com\/[^/?#]+/i],
  ["Facebook", /^https?:\/\/(www\.|m\.)?facebook\.com\/[^/?#]+/i],
  ["YouTube", /^https?:\/\/(www\.)?youtube\.com\/(@|c\/|channel\/|user\/)[^/?#]+/i],
  ["TikTok", /^https?:\/\/(www\.)?tiktok\.com\/@[^/?#]+/i],
  ["Behance", /^https?:\/\/(www\.)?behance\.net\/[^/?#]+/i],
  ["Dribbble", /^https?:\/\/(www\.)?dribbble\.com\/[^/?#]+/i],
  ["Pinterest", /^https?:\/\/([a-z]{2}\.)?pinterest\.[a-z.]+\/[^/?#]+/i],
  ["Threads", /^https?:\/\/(www\.)?threads\.net\/@[^/?#]+/i],
]
const SHARE_LINK = /(sharer|share\?|intent\/|shareArticle|\/share\/|\/home\?status|\/p\/|\/reel\/|\/status\/|\/watch\?|\/posts?\/|\/hashtag\/|\/explore\/)/i

function walkJsonLd(node: unknown, found: { name?: string; logo?: string; sameAs: string[] }, depth = 0) {
  if (!node || depth > 6) return
  if (Array.isArray(node)) { node.forEach((n) => walkJsonLd(n, found, depth + 1)); return }
  if (typeof node !== "object") return
  const o = node as Record<string, unknown>
  const type = ([] as unknown[]).concat(o["@type"] ?? []).map(String).join(" ")
  if (/Organization|Corporation|LocalBusiness|Brand|Store|Restaurant|ProfessionalService|NGO|EducationalOrganization|OnlineBusiness/i.test(type)) {
    if (!found.name && typeof o.name === "string") found.name = o.name
    const logo = o.logo as unknown
    const logoUrl = typeof logo === "string" ? logo : (logo && typeof logo === "object" ? ((logo as Record<string, unknown>).url ?? (logo as Record<string, unknown>).contentUrl) : "")
    if (!found.logo && typeof logoUrl === "string") found.logo = logoUrl
    for (const s of ([] as unknown[]).concat(o.sameAs ?? [])) if (typeof s === "string") found.sameAs.push(s)
  }
  for (const k of ["@graph", "publisher", "author", "brand", "provider", "organization", "parentOrganization"]) if (o[k]) walkJsonLd(o[k], found, depth + 1)
}

export function parseBrandHtml(html: string, pageUrl: string): ParsedBrand {
  // Only the first ~600 KB matters for metadata; the <head> is usually far smaller.
  const doc = html.slice(0, 600_000)
  const meta: Record<string, string> = {}
  const themeColors: string[] = []
  for (const m of doc.matchAll(/<meta\b[^>]*>/gi)) {
    const a = attrs(m[0]); const key = (a.property || a.name || a.itemprop || "").toLowerCase()
    if (!key || a.content === undefined) continue
    if (key === "theme-color" || key === "msapplication-tilecolor" || key === "msapplication-navbutton-color") { const c = normaliseColor(a.content); if (c) themeColors.push(c) }
    if (!(key in meta)) meta[key] = a.content
  }
  const icons: { rel: string; href: string; sizes: string; type: string; color: string }[] = []
  for (const m of doc.matchAll(/<link\b[^>]*>/gi)) {
    const a = attrs(m[0]); const rel = (a.rel || "").toLowerCase()
    if (/icon|apple-touch|mask-icon|logo/.test(rel) && a.href) icons.push({ rel, href: a.href, sizes: a.sizes || "", type: (a.type || "").toLowerCase(), color: a.color || "" })
  }
  for (const i of icons) if (i.rel.includes("mask-icon") && i.color) { const c = normaliseColor(i.color); if (c) themeColors.push(c) }

  const ld = { sameAs: [] as string[] } as { name?: string; logo?: string; sameAs: string[] }
  for (const m of doc.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)) {
    try { walkJsonLd(JSON.parse(m[1].trim()), ld) } catch { /* invalid JSON-LD is ignored */ }
  }

  const logoCandidates: ParsedBrand["logoCandidates"] = []
  const add = (href: string | undefined, source: string, score: number) => { const url = abs(href, pageUrl); if (url && !logoCandidates.some((c) => c.url === url)) logoCandidates.push({ url, source, score }) }
  if (ld.logo) add(ld.logo, "Structured data (JSON-LD)", 100)
  for (const i of icons) if (/\blogo\b/.test(i.rel)) add(i.href, "Logo link", 95)
  // <img> tags that look like the site logo (in the header, or with "logo" in their attributes)
  for (const m of doc.matchAll(/<img\b[^>]*>/gi)) {
    const a = attrs(m[0]); const src = a.src || a["data-src"] || ""
    const hint = `${a.class || ""} ${a.id || ""} ${a.alt || ""} ${src}`
    if (src && !src.startsWith("data:") && /logo|brand|wordmark/i.test(hint)) add(src, /\.svg(\?|$)/i.test(src) ? "Website logo (SVG)" : "Website logo", /\.svg(\?|$)/i.test(src) ? 90 : 85)
    if (logoCandidates.length > 8) break
  }
  const sizeOf = (s: string) => Math.max(0, ...s.split(/\s+/).map((x) => parseInt(x, 10) || 0))
  for (const i of icons.filter((i) => i.rel.includes("apple-touch")).sort((a, b) => sizeOf(b.sizes) - sizeOf(a.sizes))) add(i.href, "Apple touch icon", 70)
  for (const i of icons.filter((i) => /\bicon\b/.test(i.rel) && (i.type.includes("svg") || /\.svg(\?|$)/i.test(i.href)))) add(i.href, "SVG icon", 65)
  for (const i of icons.filter((i) => /\bicon\b/.test(i.rel) && sizeOf(i.sizes) >= 96)) add(i.href, "High-resolution icon", 60)

  const faviconCandidates = icons.filter((i) => /(^|\s)(shortcut\s+)?icon(\s|$)/.test(i.rel)).map((i) => ({ url: abs(i.href, pageUrl), size: sizeOf(i.sizes) || 32 })).filter((i) => i.url)
  faviconCandidates.push({ url: abs("/favicon.ico", pageUrl), size: 16 })

  const socials: ParsedBrand["socials"] = []
  const pushSocial = (href: string) => {
    const url = abs(href, pageUrl); if (!url || SHARE_LINK.test(url)) return
    for (const [network, re] of SOCIAL) {
      const m = url.match(re)
      if (m && !socials.some((s) => s.network === network)) socials.push({ network, url: m[0] })
    }
  }
  ld.sameAs.forEach(pushSocial)
  for (const m of doc.matchAll(/<a\b[^>]*\bhref\s*=\s*("([^"]*)"|'([^']*)')/gi)) { pushSocial(decode(m[2] ?? m[3] ?? "")); if (socials.length >= 8) break }

  const titleTag = (doc.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] ?? ""
  return {
    title: clean(meta["og:title"] || titleTag, 160),
    description: clean(meta["og:description"] || meta["description"] || meta["twitter:description"], 320),
    siteName: clean(meta["og:site_name"], 80),
    jsonLdName: clean(ld.name, 80),
    applicationName: clean(meta["application-name"] || meta["apple-mobile-web-app-title"], 80),
    themeColors: [...new Set(themeColors)].slice(0, 4),
    ogImage: abs(meta["og:image:secure_url"] || meta["og:image"] || meta["og:image:url"] || meta["twitter:image"] || meta["twitter:image:src"], pageUrl),
    logoCandidates: logoCandidates.sort((a, b) => b.score - a.score).slice(0, 6),
    faviconCandidates: faviconCandidates.sort((a, b) => b.size - a.size).slice(0, 4),
    socials: socials.slice(0, 6),
  }
}

/**
 * The brand name, taken only from what the site states: og:site_name, JSON-LD, application-name, or the
 * part of the <title> that matches the domain. Returns "" rather than guessing.
 */
export function pickBrandName(p: ParsedBrand, hostname: string, rawTitle = p.title) {
  if (p.siteName) return p.siteName
  if (p.jsonLdName) return p.jsonLdName
  if (p.applicationName) return p.applicationName
  const parts = rawTitle.split(/\s+[|–—·:•-]\s+/).map((s) => s.trim()).filter(Boolean)
  const domainWord = hostname.replace(/^www\./, "").split(".")[0].replace(/[^a-z0-9]/gi, "").toLowerCase()
  const match = parts.find((s) => s.replace(/[^a-z0-9]/gi, "").toLowerCase().includes(domainWord) || domainWord.includes(s.replace(/[^a-z0-9]/gi, "").toLowerCase()))
  // Without explicit name metadata, only trust a title segment that matches the domain — never guess.
  return match && match.length <= 60 && domainWord.length >= 3 ? match : ""
}

/** Images are only accepted if the bytes really are an image of an allowed type. */
export function sniffImage(buf: Buffer, declared: string): string {
  if (buf.length < 8) return ""
  if (buf[0] === 0x89 && buf.toString("ascii", 1, 4) === "PNG") return "image/png"
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "image/jpeg"
  if (buf.toString("ascii", 0, 4) === "RIFF" && buf.toString("ascii", 8, 12) === "WEBP") return "image/webp"
  if (buf.toString("ascii", 0, 3) === "GIF") return "image/gif"
  if (buf[0] === 0 && buf[1] === 0 && buf[2] === 1 && buf[3] === 0) return "image/x-icon"
  const head = buf.toString("utf8", 0, Math.min(buf.length, 1024)).trimStart().toLowerCase()
  if ((declared.includes("svg") || head.startsWith("<?xml") || head.startsWith("<svg")) && head.includes("<svg")) return "image/svg+xml"
  return ""
}

/** Makes an SVG inert: no scripts, event handlers, external references or embedded HTML. */
export function sanitizeSvg(svg: string): string {
  const s = svg
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
    .replace(/<!ENTITY[\s\S]*?>/gi, "")
    .replace(/<script\b[\s\S]*?<\/script\s*>/gi, "")
    .replace(/<script\b[^>]*\/>/gi, "")
    .replace(/<foreignObject\b[\s\S]*?<\/foreignObject\s*>/gi, "")
    .replace(/<(iframe|embed|object|audio|video|animate|set|handler|listener)\b[\s\S]*?(<\/\1\s*>|\/>)/gi, "")
    .replace(/\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/\s(xlink:)?href\s*=\s*("(?!#)[^"]*"|'(?!#)[^']*')/gi, "")
    .replace(/url\(\s*(['"]?)(?!#)[^)]*\1\s*\)/gi, "none")
    .replace(/@import[^;]*;?/gi, "")
  return /<svg\b/i.test(s) ? s : ""
}
