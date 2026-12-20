// The framed "exhibit" artwork, drawn on a 2D canvas. Used as the texture inside the 3D frame, and shown
// directly when WebGL isn't available. Only shows what the visitor gave us or what their site states.
import { mix } from './util.js'

export const ART_W = 1024, ART_H = 1280
const DISPLAY = '"Archivo Black", "Arial Black", Arial, sans-serif'
const SERIF = '"Instrument Serif", Georgia, serif'
const SANS = 'Inter, system-ui, Arial, sans-serif'

function spaced(g, text, x, y, spacing) {
  if ('letterSpacing' in g) { g.letterSpacing = spacing + 'px'; g.fillText(text, x, y); g.letterSpacing = '0px'; return }
  let cx = x; for (const ch of text) { g.fillText(ch, cx, y); cx += g.measureText(ch).width + spacing }
}

/** Fit a name into at most two lines inside `maxW`, shrinking the type as needed. */
function fitName(g, name, maxW, start, min) {
  const words = name.toUpperCase().split(/\s+/).filter(Boolean)
  for (let size = start; size >= min; size -= 6) {
    g.font = `${size}px ${DISPLAY}`
    const lines = []; let line = ''
    for (const w of words) {
      const t = line ? line + ' ' + w : w
      if (g.measureText(t).width <= maxW) line = t
      else { if (line) lines.push(line); line = w }
    }
    if (line) lines.push(line)
    if (lines.length <= 2 && lines.every((l) => g.measureText(l).width <= maxW)) return { size, lines }
  }
  g.font = `${min}px ${DISPLAY}`
  return { size: min, lines: [name.toUpperCase().slice(0, 18) + (name.length > 18 ? '…' : '')] }
}

/**
 * state: { name, hostname, logoImg, primary, accent, fromBrand (colours really came from the brand), number }
 */
export function drawArtwork(canvas, s) {
  canvas.width = ART_W; canvas.height = ART_H
  const g = canvas.getContext('2d')
  const paper = s.fromBrand && s.accent ? mix(s.accent, '#f6f0e4', 0.9) : '#f3eee3'
  g.fillStyle = paper; g.fillRect(0, 0, ART_W, ART_H)
  // fine paper grain
  for (let i = 0; i < 2600; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.025)' : 'rgba(255,255,255,.05)'; g.fillRect(Math.random() * ART_W, Math.random() * ART_H, 2, 2) }
  const ink = '#171717', red = '#e00000'
  const primary = s.primary || red

  // header
  g.fillStyle = ink; g.font = `600 25px ${SANS}`
  spaced(g, 'THE NEXT PROJECT', 72, 104, 7)
  g.fillStyle = red; g.beginPath(); g.arc(ART_W - 92, 96, 13, 0, Math.PI * 2); g.fill()
  g.fillStyle = ink; g.font = `600 25px ${SANS}`; g.textAlign = 'right'
  spaced(g, 'Nº ' + (s.number || '07'), ART_W - 124, 104, 4)
  g.textAlign = 'left'
  g.fillRect(72, 132, ART_W - 144, 2)

  // brand name
  const fit = fitName(g, s.name || 'Your brand', ART_W - 144, 150, 64)
  g.fillStyle = ink; g.font = `${fit.size}px ${DISPLAY}`; g.textBaseline = 'alphabetic'
  let y = 160 + fit.size
  for (const line of fit.lines) { g.fillText(line, 68, y); y += fit.size * 0.98 }

  // centrepiece: the visitor's logo, or a quiet abstract composition in their colours (decorative only)
  const top = Math.max(y + 30, 470), bottom = 1060
  if (s.logoImg) {
    const boxW = ART_W - 220, boxH = bottom - top - 40
    const iw = s.logoImg.naturalWidth || 400, ih = s.logoImg.naturalHeight || 400
    const k = Math.min(boxW / iw, boxH / ih, 4)
    const w = iw * k, h = ih * k
    g.save(); g.shadowColor = 'rgba(0,0,0,.12)'; g.shadowBlur = 30; g.shadowOffsetY = 10
    try { g.drawImage(s.logoImg, (ART_W - w) / 2, top + (bottom - top - h) / 2 - 10, w, h) } catch {}
    g.restore()
  } else {
    const cx = ART_W * 0.56, cy = (top + bottom) / 2 + 10, r = Math.min(250, (bottom - top) / 2 - 10)
    g.strokeStyle = primary; g.lineWidth = 46; g.lineCap = 'round'
    g.beginPath(); g.arc(cx, cy, r, Math.PI * 0.85, Math.PI * 2.35); g.stroke()
    g.strokeStyle = s.accent && s.fromBrand ? s.accent : ink; g.lineWidth = 3
    g.beginPath(); g.arc(cx - r * 0.45, cy + r * 0.15, r * 0.72, 0, Math.PI * 2); g.stroke()
    g.fillStyle = primary; g.beginPath(); g.arc(cx + r * 0.62, cy - r * 0.78, 18, 0, Math.PI * 2); g.fill()
  }

  // footer: website and (only real) brand colours
  g.fillStyle = ink; g.fillRect(72, 1092, ART_W - 144, 2)
  g.font = `500 28px ${SANS}`; g.fillStyle = ink
  g.fillText(s.hostname || (s.name ? 'A new chapter' : 'Your website here'), 72, 1150)
  if (s.fromBrand) {
    const sw = [s.primary, s.accent].filter(Boolean)
    sw.forEach((c, i) => { const x = ART_W - 96 - i * 58; g.fillStyle = c; g.beginPath(); g.arc(x, 1140, 20, 0, Math.PI * 2); g.fill(); g.strokeStyle = 'rgba(0,0,0,.2)'; g.lineWidth = 2; g.stroke() })
  }
  g.font = `600 17px ${SANS}`; g.fillStyle = 'rgba(23,23,23,.55)'
  spaced(g, 'PRIVATE PREVIEW  ·  ONLY YOU CAN SEE THIS', 72, 1214, 4)
  return canvas
}
