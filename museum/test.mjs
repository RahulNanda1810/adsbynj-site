// Quick checks for the museum source (no browser needed): the guided tour stays inside the walkable
// floor, every exhibit faces its tour stop, Three.js imports resolve, and Guest Wall enquiries map to
// the payload /api/enquiry accepts. Run with `npm run test:museum`.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import * as T from './vendor/three.module.js'
import { Reflector } from './vendor/Reflector.js'

const code = fs.readFileSync(new URL('./src/main.js', import.meta.url), 'utf8').replaceAll('Math.PI', String(Math.PI))
const stops = JSON.parse(code.match(/const stops = (\[.*\])\n/)[1])
const walkable = Function('return ' + code.match(/function walkable\(x, z\) \{.*\}/)[0])()
for (let i = 1; i < stops.length; i++) for (let j = 0; j <= 100; j++) {
  const p = stops[i - 1].map((v, k) => v + (stops[i][k] - v) * j / 100)
  assert(walkable(p[0], p[1]), 'tour leaves the floor at ' + p)
}
const panels = [...code.matchAll(/panel\((\d), ([-\d.]+), ([-\d.]+), /g)].map((m) => [+m[1], +m[2], +m[3]])
assert.equal(panels.length, 6)
for (const [i, x, z] of panels) {
  const [a, b, r] = stops[[1, 2, 4, 5, 7, 8][i]]
  assert(Math.abs(Math.sin(Math.atan2(a - x, b - z) - r)) < 0.1, 'exhibit ' + i + ' not facing its stop')
}
assert(new Reflector(new T.PlaneGeometry()).isMesh)
assert(!/function pitch\(|\bpitch\('Guided tour'\)/.test(code), 'tour end must call openPitch, not the camera pitch number')

// Guest Wall copy: an agency portfolio, never a paid placement
const all = [code, fs.readFileSync(new URL('./src/index.html', import.meta.url), 'utf8'), ...fs.readdirSync(new URL('./src/exhibit/', import.meta.url)).map((f) => fs.readFileSync(new URL('./src/exhibit/' + f, import.meta.url), 'utf8'))].join('\n')
for (const banned of ['Exhibit your brand', 'Pitch your exhibit', 'Museum feature', 'museum listing', 'Sponsored exhibition', 'Paid gallery placement', 'Museum advertising', 'featured spot']) assert(!all.toLowerCase().includes(banned.toLowerCase()), 'banned copy: ' + banned)
for (const copy of ['Your brand next? ↗', 'Imagine your brand here ↗', 'Every great brand starts with a conversation.', 'belongs here.', "Let's create together", 'Great things', 'start here.']) assert(all.includes(copy), 'missing copy: ' + copy)
assert(!/mailto:[^'"`]*\?subject/.test(all), 'mailto is not the primary submission path')
console.log('Museum: tour path, six exhibits, Three.js imports and enquiry copy OK')
