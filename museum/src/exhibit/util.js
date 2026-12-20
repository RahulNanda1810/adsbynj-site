// Small helpers shared by the enquiry experience.
export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches
export const isCompact = () => matchMedia('(max-width: 860px)').matches
export const lowPower = () => matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) <= 4
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const ease = { out: (t) => 1 - Math.pow(1 - t, 3), inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2) }

/** requestAnimationFrame tween; resolves when done. Instant when the visitor prefers reduced motion. */
export function tween(ms, onUpdate, fn = ease.out) {
  return new Promise((resolve) => {
    if (reducedMotion() || ms <= 0) { onUpdate(1); return resolve() }
    const t0 = performance.now()
    const step = (now) => { const t = clamp((now - t0) / ms, 0, 1); onUpdate(fn(t)); t < 1 ? requestAnimationFrame(step) : resolve() }
    requestAnimationFrame(step)
  })
}
export const wait = (ms) => new Promise((r) => setTimeout(r, reducedMotion() ? Math.min(ms, 60) : ms))

// Colour helpers (hex strings)
export function hexToRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255] }
export function rgbToHex([r, g, b]) { return '#' + [r, g, b].map((v) => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('') }
export function mix(a, b, t) { const x = hexToRgb(a), y = hexToRgb(b); return rgbToHex(x.map((v, i) => v + (y[i] - v) * t)) }
export function luminance(h) { const [r, g, b] = hexToRgb(h).map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) }); return 0.2126 * r + 0.7152 * g + 0.0722 * b }
export function readableOn(bg) { return luminance(bg) > 0.42 ? '#171717' : '#f3eee3' }
