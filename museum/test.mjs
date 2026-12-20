// Quick checks for the museum source (no browser needed): the guided tour stays inside the walkable
// floor, every exhibit faces its tour stop, Three.js imports resolve, and Guest Wall enquiries map to
// the payload /api/enquiry accepts. Run with `npm run test:museum`.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import * as T from './vendor/three.module.js'
import { Reflector } from './vendor/Reflector.js'
import { toEnquiry, check, draft, goals } from './src/enquiry.js'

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

const e = toEnquiry({ brand: 'A&B + Co', name: 'Sam Test', email: 'sam@example.com', goal: goals[2].label, story: 'We make things. https://example.com/?x=1&y=2', source: 'Guest wall' })
assert.deepEqual(e.services, ['Website Development', 'Creative Design'])
assert.equal(e.company, 'A&B + Co'); assert.equal(e.referenceUrl, 'https://example.com/?x=1&y=2')
assert(e.description.length >= 20 && e.description.includes('Guest wall'))
assert.equal(e.budget, "Let's discuss"); assert.equal(e.timeline, 'Flexible'); assert.equal(e.contactMethod, 'Email')
assert.deepEqual(check(e), {})
assert(check({ ...e, email: 'nope' }).email)
const link = new URL(draft('A&B + Co', 'a featured spot', 'https://example.com/?x=1&y=2', 'Guest wall'))
assert.equal(link.pathname, 'hello@adsbynj.in')
assert.equal(link.searchParams.get('subject'), 'Museum enquiry — A&B + Co')
console.log('Museum: tour path, six exhibits, Three.js imports and Guest Wall enquiries OK')
