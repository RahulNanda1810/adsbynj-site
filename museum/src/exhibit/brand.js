// Brand detection (server-side via /api/brand-preview) and palette reading (client-side, from the logo).
import { rgbToHex } from './util.js'

export const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']
export const LOGO_MAX = 2 * 1024 * 1024

/** "acme.in", "www.acme.in/x", "https://acme.in" → normalised URL, or "" if it isn't a plausible public address. */
export function normaliseWebsite(raw) {
  const v = String(raw || '').trim()
  if (!v || /\s/.test(v)) return ''
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : 'https://' + v)
    if (!/^https?:$/.test(u.protocol) || !/^[a-z0-9-]+(\.[a-z0-9-]+)*\.[a-z]{2,}$/i.test(u.hostname)) return ''
    return u.href
  } catch { return '' }
}

export async function detectBrand(url, signal, timeoutMs = 20000) {
  const timeout = AbortSignal.timeout ? AbortSignal.timeout(timeoutMs) : null
  const both = timeout && AbortSignal.any ? AbortSignal.any([signal, timeout]) : signal
  let res
  try {
    res = await fetch('/api/brand-preview', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }), signal: both })
  } catch (e) {
    if (timeout?.aborted && !signal.aborted) { const err = new Error('That website is taking too long to respond.'); err.code = 'timeout'; throw err }
    if (signal.aborted) throw e
    const err = new Error("We couldn't check that website right now."); err.code = 'network'; throw err
  }
  const out = await res.json().catch(() => null)
  if (!res.ok || !out?.ok) {
    const err = new Error(out?.message || "We couldn't read that website.")
    err.code = out?.error || 'failed'
    throw err
  }
  return out
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image()
    img.decoding = 'async'
    img.onload = () => resolve(img)
    img.onerror = () => reject(new Error('image'))
    img.src = src
  })
}

/** Reads an uploaded logo locally. It never leaves the visitor's device. */
export function readLogoFile(file) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('No file chosen.'))
    if (!LOGO_TYPES.includes(file.type)) return reject(new Error('Use a PNG, JPG, WebP or SVG logo.'))
    if (file.size > LOGO_MAX) return reject(new Error('That file is over 2 MB.'))
    const r = new FileReader()
    r.onload = async () => {
      try { const img = await loadImage(r.result); if (!img.naturalWidth && file.type !== 'image/svg+xml') throw 0; resolve({ dataUrl: r.result, img }) }
      catch { reject(new Error("That file couldn't be read as an image.")) }
    }
    r.onerror = () => reject(new Error("That file couldn't be read."))
    r.readAsDataURL(file)
  })
}

/**
 * Dominant colours of an image (the logo), ignoring transparent, near-white and near-black pixels unless
 * that's all there is. Returns up to `count` distinct #rrggbb values — or [] if nothing reliable.
 */
export function paletteFrom(img, count = 3) {
  const S = 72
  const c = document.createElement('canvas'); c.width = S; c.height = S
  const g = c.getContext('2d', { willReadFrequently: true })
  const w = img.naturalWidth || img.width || S, h = img.naturalHeight || img.height || S
  const k = Math.min(S / w, S / h)
  try { g.drawImage(img, (S - w * k) / 2, (S - h * k) / 2, w * k, h * k) } catch { return [] }
  let data
  try { data = g.getImageData(0, 0, S, S).data } catch { return [] }
  const buckets = new Map(), neutral = new Map()
  for (let i = 0; i < data.length; i += 4) {
    if (data[i + 3] < 200) continue
    const r = data[i], gg = data[i + 1], b = data[i + 2]
    const max = Math.max(r, gg, b), min = Math.min(r, gg, b), sat = max ? (max - min) / max : 0
    const key = ((r >> 4) << 8) | ((gg >> 4) << 4) | (b >> 4)
    const target = (sat < 0.12 && (max > 235 || max < 28)) ? neutral : buckets
    const e = target.get(key) || { n: 0, r: 0, g: 0, b: 0, sat }
    e.n++; e.r += r; e.g += gg; e.b += b; target.set(key, e)
  }
  const pick = (map) => [...map.values()].filter((e) => e.n > 6).sort((a, b) => b.n * (0.6 + b.sat) - a.n * (0.6 + a.sat)).map((e) => [e.r / e.n, e.g / e.n, e.b / e.n])
  const ranked = pick(buckets).length ? pick(buckets) : pick(neutral)
  const out = []
  for (const rgb of ranked) {
    if (out.every((o) => Math.hypot(o[0] - rgb[0], o[1] - rgb[1], o[2] - rgb[2]) > 60)) out.push(rgb)
    if (out.length >= count) break
  }
  return out.map(rgbToHex)
}
