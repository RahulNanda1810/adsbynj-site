// ADSBYNJ Museum — Main Hall (client work), Concept Lab and the Guest Wall.
// Source for /public/museum. Build with `npm run build:museum` (bundles Three.js and minifies).
import * as T from 'three'
import { Reflector } from '../vendor/Reflector.js'
import { goals, toEnquiry, check, send, draft, STUDIO_EMAIL } from './enquiry.js'

const $ = (id) => document.getElementById(id), cv = document.querySelector('canvas'), dlg = document.querySelector('dialog')
const mobile = matchMedia('(pointer:coarse)').matches || Math.min(innerWidth, innerHeight) < 700
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

// Exhibits. The first two are live client websites; the rest are Concept Lab projects.
const works = [
  { name: 'TryOrca', slug: 'tryorca', text: 'Creator economy · Website development', live: 'https://tryorca.io/', img: '/images/work/tryorca-card.jpg' },
  { name: 'CoreFrame', slug: 'coreframe', text: 'Enterprise technology · Website development', live: 'https://coreframetech.in/', img: '/images/work/coreframe-card.jpg' },
  { name: 'SEXSEA', slug: 'sexsea', text: 'Beauty · Brand and campaign concept', img: '/images/work/sexsea-hero.jpg' },
  { name: 'VÉRAN', slug: 'veran', text: 'Fashion · Editorial concept', img: '/images/work/veran-hero.jpg' },
  { name: 'ÉLAN', slug: 'elan', text: 'Fragrance · Art direction concept', img: '/images/work/elan-hero.jpg' },
  { name: 'NOVA', slug: 'nova', text: 'Wearables · Launch concept', img: '/images/work/nova-hero.jpg' },
]
const names = works.map((w) => w.name)

// Leave the museum the way the visitor came in, or to the homepage.
const exit = $('exit')
try { const r = document.referrer && new URL(document.referrer); if (r && r.origin === location.origin && !r.pathname.startsWith('/museum')) exit.href = r.pathname + r.search } catch {}

function show(html) { $('body').innerHTML = html; if (!dlg.open) dlg.showModal() }
$('close').onclick = () => dlg.close()

let guestTexture, guestName = 'Your brand', needsDraw = false, resetMovement = () => {}
const FONT_D = '"Archivo Black", "Arial Black", Arial, sans-serif', FONT_S = '"Instrument Serif", Georgia, serif'

function paint(name = guestName) {
  if (!guestTexture) return
  const c = guestTexture.image.getContext('2d')
  c.fillStyle = '#f3eee3'; c.fillRect(0, 0, 1536, 896)
  c.fillStyle = '#171717'; c.font = '38px ' + FONT_D; c.fillText('ADSBYNJ    /    GUEST EXHIBIT', 76, 98)
  c.fillStyle = '#e00000'; c.beginPath(); c.arc(1410, 92, 37, 0, Math.PI * 2); c.fill()
  c.fillStyle = '#171717'; c.font = '176px ' + FONT_D; c.fillText(name.toUpperCase(), 65, 395, 1390)
  c.font = 'italic 190px ' + FONT_S; c.fillText('belongs here.', 70, 590)
  c.fillRect(75, 697, 1386, 3); c.font = '50px ' + FONT_D; c.fillText('PITCH YOUR EXHIBIT   ↗', 76, 810)
  guestTexture.needsUpdate = true; needsDraw = true
}

function openPitch(source = 'Museum') {
  resetMovement()
  show(`<small>GUEST EXHIBIT　/　07</small><h2>Put your brand on the wall.</h2>
  <p>What would you show someone who walked into your business for the first time? Tell us about a product, a place or a launch you want visitors to remember.</p>
  <form id="pitchform" novalidate>
   <label>Business name<input id="brand" maxlength="42" placeholder="Your brand" autocomplete="organization" value="${guestName === 'Your brand' ? '' : esc(guestName)}"></label><span class="err" data-for="brand"></span>
   <div class="proof"><strong id="mark">YOUR BRAND</strong> <em>belongs here.</em></div>
   <div class="row">
    <div><label>Your name<input id="pname" maxlength="80" autocomplete="name"></label><span class="err" data-for="name"></span></div>
    <div><label>Email<input id="pemail" type="email" maxlength="200" autocomplete="email" inputmode="email"></label><span class="err" data-for="email"></span></div>
   </div>
   <label>What are you interested in?<select id="goal">${goals.map((g) => `<option>${g.label}</option>`).join('')}</select></label>
   <label>One line about your business or a link<textarea maxlength="350" rows="2" id="story" placeholder="We make…"></textarea></label>
   <input id="hp" tabindex="-1" autocomplete="off" aria-hidden="true" class="hp">
   <p id="status" class="note" role="status" aria-live="polite"></p>
   <button id="send" type="submit">Send enquiry ↗</button> <a href="/contact">Use contact form ↗</a>
   <p class="note">We'll reply from ${STUDIO_EMAIL} within two working days. Your wall preview stays on this device. We review each pitch before agreeing on placement and pricing.</p>
  </form>`)
  const update = () => {
    const name = $('brand').value.trim() || 'Your brand'
    guestName = name; $('mark').textContent = name.toUpperCase(); paint(name)
  }
  for (const id of ['brand', 'goal', 'story']) $(id).oninput = update
  update()
  $('pitchform').onsubmit = async (ev) => {
    ev.preventDefault()
    const e = toEnquiry({ brand: $('brand').value, name: $('pname').value, email: $('pemail').value, goal: $('goal').value, story: $('story').value, source, honeypot: $('hp').value })
    dlg.querySelectorAll('.err').forEach((n) => (n.textContent = ''))
    const errs = check(e)
    if (Object.keys(errs).length) { for (const [k, v] of Object.entries(errs)) dlg.querySelector(`.err[data-for="${k}"]`).textContent = v; return }
    const btn = $('send'); btn.disabled = true; btn.textContent = 'Sending…'; $('status').textContent = ''
    try {
      const r = await send(e)
      if (r.ok) {
        show(`<small>GUEST EXHIBIT　/　RECEIVED</small><h2>Thanks, ${esc(e.name.split(' ')[0])}.</h2>
        <div class="proof"><strong>${esc(e.company.toUpperCase())}</strong> <em>belongs here.</em></div>
        <p>Your enquiry is with the studio. A copy is on its way to ${esc(e.email)}, and we'll get back to you within two working days.</p>
        <button id="back">Keep exploring</button> <a href="/work">See the work ↗</a>`)
        $('back').onclick = () => dlg.close()
        return
      }
      const msg = r.errors ? Object.values(r.errors)[0] : null
      throw new Error(msg || 'failed')
    } catch (err) {
      btn.disabled = false; btn.textContent = 'Send enquiry ↗'
      const mail = draft(e.company, $('goal').value, $('story').value, source)
      $('status').innerHTML = err.message && err.message !== 'failed' && !/fetch/i.test(err.message)
        ? esc(err.message)
        : `Sorry, that didn't go through. <a class="inline" href="${mail}">Email us instead ↗</a>`
    }
  }
}
$('pitch').onclick = () => openPitch()

function view(i) {
  if (i === 6) return openPitch('Guest wall')
  const w = works[i]
  show(`<small>${i < 2 ? 'CLIENT WORK' : 'CONCEPT LAB'}　/　0${i + 1}</small><h2>${w.name}</h2>
   <img alt="${w.name}" src="/_next/image?url=${encodeURIComponent(w.img)}&w=1080&q=75" decoding="async"><p>${w.text}</p>
   <a href="/work/${w.slug}">Read the case study ↗</a>${w.live ? ` <a target="_blank" rel="noopener" href="${w.live}">Visit site ↗</a>` : ''}
   <button id="next">Next work →</button> <button id="invite" class="red">Exhibit your brand ↗</button>`)
  $('invite').onclick = () => openPitch(names[i])
  $('next').onclick = () => view((i + 1) % 6)
}

// Canvas text uses the site fonts, so wait briefly for them before drawing labels.
await Promise.race([Promise.all([document.fonts.load('40px "Archivo Black"'), document.fonts.load('italic 40px "Instrument Serif"')]), new Promise((r) => setTimeout(r, 2500))]).catch(() => {})

const scene = new T.Scene(), camera = new T.PerspectiveCamera(67, 1, 0.06, 80), gl = cv.getContext('webgl2', { antialias: !mobile, powerPreference: 'high-performance' })
if (!gl) {
  $('load').textContent = 'This browser can’t show the 3D museum. Use Map to browse the work.'
  $('map').onclick = () => view(0); $('tour').onclick = () => view(0); $('sound').hidden = true; view(0)
} else {
  const renderer = new T.WebGLRenderer({ canvas: cv, context: gl, antialias: !mobile })
  renderer.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.6)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap
  scene.background = new T.Color(0xadd6f3); scene.fog = new T.FogExp2(0xf7dfc3, 0.012)
  function resize() { camera.aspect = innerWidth / innerHeight; camera.fov = camera.aspect < 1 ? 85 : 66; camera.updateProjectionMatrix(); renderer.setSize(innerWidth, innerHeight) }
  addEventListener('resize', resize); resize()
  const P = T.MeshStandardMaterial, B = T.MeshBasicMaterial, unit = new T.BoxGeometry(), plane = new T.PlaneGeometry(), white = new B({ color: 0xf3eee3 }), black = new P({ color: 0x171717 }), metal = new P({ color: 0x8a5935, metalness: 0.45 })
  function mesh(geo, mat, x, y, z, parent = scene) { const o = new T.Mesh(geo, mat); o.position.set(x, y, z); parent.add(o); return o }
  function box(x, y, z, w, h, d, m, parent) { const o = mesh(unit, m, x, y, z, parent); o.scale.set(w, h, d); o.receiveShadow = true; return o }
  function surface(fn, w = 512, h = 512) { const a = document.createElement('canvas'); a.width = w; a.height = h; fn(a.getContext('2d'), w, h); const t = new T.CanvasTexture(a); t.colorSpace = T.SRGBColorSpace; return t }
  const grain = surface((c, w, h) => { c.fillStyle = '#d4b99b'; c.fillRect(0, 0, w, h); for (let i = 0; i < 68000; i++) { c.fillStyle = i % 2 ? '#472a1521' : '#fff9e921'; c.fillRect(Math.random() * w, Math.random() * h, Math.random() * 4, 1 + Math.random()) } for (let i = 0; i < 450; i++) { c.fillStyle = '#42271744'; c.fillRect(Math.random() * w, Math.random() * h, 2, 2) } })
  grain.wrapS = grain.wrapT = T.RepeatWrapping; grain.repeat.set(3, 3)
  const stone = new P({ map: grain, roughness: 0.89, bumpMap: grain, bumpScale: 0.065 }), lab = new P({ color: 0x802222 }), red = new B({ color: 0xff563c })
  scene.add(new T.HemisphereLight(0xfff8ed, 0xe3b89d, 1.85))
  const sun = new T.DirectionalLight(0xffe1b3, 3.1); sun.position.set(5, 13, -6); scene.add(sun); sun.castShadow = true
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 0.1, far: 50 }); sun.shadow.mapSize.set(mobile ? 1024 : 2048, mobile ? 1024 : 2048); sun.shadow.normalBias = 0.018
  for (let z = -12; z <= 11; z += 2.3) box(0, 8, z, 12, 0.55, 0.59, stone).castShadow = true
  for (const x of [-6, 6]) {
    for (const [z, d, y, h] of x < 0 ? [[0, 24, 4, 8]] : [[5, 14, 4, 8], [-10, 4, 4, 8], [-5, 6, 6.4, 3.2]]) {
      box(x, y, z, 0.4, h, d, stone).castShadow = true
      if (y === 4) box(x * 0.96, 0.1, z, 0.08, 0.055, d, white)
    }
    for (const z of [-11, -8, -2, 5, 10]) box(x * 0.96, 4, z, 0.55, 8, 0.45, stone).castShadow = true
  }
  for (const z of [-12, 12]) box(0, 4, z, 12, 8, 0.3, stone).castShadow = true
  for (const x of [-4, -2, 0, 2, 4]) box(x, 4, -11.8, 0.04, 8, 0.08, metal)
  box(0, 0.32, -4, 3.6, 0.6, 2.5, stone); box(0, 0.075, -4, 3.67, 0.08, 2.55, white)
  const floor = new Reflector(new T.PlaneGeometry(30, 26), { textureWidth: mobile ? 256 : 512, textureHeight: mobile ? 192 : 384, color: 0x777777, multisample: 0 })
  floor.rotation.x = -Math.PI / 2; floor.position.x = 7; scene.add(floor)
  const paving = new P({ color: 0x625953, transparent: true, opacity: 0.79, map: grain, roughness: 0.54 })
  box(7, -0.017, 0, 30, 0.04, 26, paving)
  for (let i = -12; i < 23; i += 3) { box(i, 0.006, 0, 0.012, 0.005, 24, black); if (i <= 12) box(7, 0.006, i, 30, 0.005, 0.012, black) }
  const env = surface((c, w, h) => { c.fillStyle = '#302021'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; for (let i = 0; i < 10; i++) c.fillRect(i * 103, 65, 76, 96); c.fillRect(100, 240, 320, 24); c.fillRect(630, 225, 280, 35) }, 1024, 512)
  env.mapping = T.EquirectangularReflectionMapping
  const knot = mesh(mobile ? new T.TorusKnotGeometry(1.28, 0.34, 150, 18, 2, 3) : new T.TorusKnotGeometry(1.28, 0.34, 220, 28, 2, 3), new P({ color: 0xd50903, roughness: 0.16, metalness: 0.38, envMap: env, envMapIntensity: 1.9 }), 0, 3.4, -4)
  knot.scale.set(1.12, 1, 0.69); knot.rotation.x = 0.42; knot.castShadow = true
  for (const x of [-0.7, 0.7]) box(x, 6.4, -4, 0.014, 3.45, 0.014, metal)
  for (const z of [-10, 0]) { box(13, 3, z, 14, 6, 0.28, lab); box(13, 5.6, z === 0 ? -0.2 : -9.8, 14, 0.09, 0.1, red) }
  box(20, 3, -5, 0.3, 6, 10, lab); box(13, 6, -5, 14, 0.2, 10, lab).castShadow = true
  for (const z of [-9, -1]) box(6, 3, z, 0.35, 6, 2, lab)
  for (const x of [7, 13, 18]) { const light = new T.PointLight(0xff5130, 26, 10); light.position.set(x, 3, -5); scene.add(light) }
  box(6, 4.73, -5, 0.5, 0.09, 6, red)
  function label(txt, x, y, z, rot, w, parent = scene, col = '#171717') {
    const t = surface((c) => { c.fillStyle = col; c.font = '74px ' + FONT_D; c.textAlign = 'center'; c.fillText(txt.toUpperCase(), 512, 95) }, 1024, 128)
    const m = mesh(plane, new B({ map: t, transparent: true }), x, y, z, parent); m.scale.set(w, w / 8, 1); m.rotation.y = rot
  }
  label('Concept Lab   →', 5.77, 5.32, -5, -Math.PI / 2, 5.4)
  label('←   Main Hall', 6.23, 5.25, -5, Math.PI / 2, 5, scene, '#ffffff')
  const loader = new T.TextureLoader(), targets = [], aniso = Math.min(4, renderer.capabilities.getMaxAnisotropy())
  function panel(i, x, z, angle, w, h) {
    const g = new T.Group(); scene.add(g); g.position.set(x, 2.65, z); g.rotation.y = angle
    box(0, 0, 0, w + 0.22, h + 0.22, 0.16, black, g); box(0, 0, 0.085, w + 0.07, h + 0.07, 0.02, white, g)
    const t = loader.load('/museum/img/' + works[i].slug + '.jpg', (tex) => {
      // cover-fit the picture to the frame
      const ratio = tex.image.width / tex.image.height / (w / h)
      tex.repeat.set(Math.min(1, 1 / ratio), Math.min(1, ratio)); tex.offset.set((1 - tex.repeat.x) / 2, (1 - tex.repeat.y) / 2)
    })
    t.colorSpace = T.SRGBColorSpace; t.anisotropy = aniso
    const m = mesh(plane, new B({ map: t }), 0, 0, 0.104, g); m.scale.set(w, h, 1); targets.push(m)
    label('0' + (i + 1) + '   /   ' + names[i], 0, -h / 2 - 0.43, 0.12, 0, 3.4, g, i < 2 ? '#171717' : '#ffffff')
  }
  panel(0, -5.08, 1.35, 1.29, 4.95, 4); panel(1, 5.08, 1.35, -1.29, 4.95, 4)
  panel(2, 9.6, -9.7, 0, 5.4, 3.6); panel(3, 16.4, -9.7, 0, 5.4, 3.6); panel(4, 16.4, -0.3, Math.PI, 5.4, 3.6); panel(5, 9.6, -0.3, Math.PI, 5.4, 3.6)
  guestTexture = surface(() => {}, 1536, 896)
  paint()
  const guest = mesh(plane, new B({ map: guestTexture }), 19.7, 2.75, -5)
  guest.scale.set(6, 3.5, 1); guest.rotation.y = -Math.PI / 2
  targets.push(guest)
  box(19.79, 2.75, -5, 0.12, 3.72, 6.22, black)

  let yaw = 0, look = 0.105, drag, joy = [0, 0], keys = {}, focus = -1, trip = null
  camera.rotation.order = 'YXZ'; camera.position.set(0, 1.95, 10.7)
  const ray = new T.Raycaster(), clamp = T.MathUtils.clamp
  function hit(x = 0, y = 0) { ray.setFromCamera({ x, y }, camera); return targets.indexOf(ray.intersectObjects(targets)[0]?.object) }
  function stop() { trip = null; $('tour').textContent = 'Tour' }
  resetMovement = () => { stop(); keys = {}; joy = [0, 0]; drag = null }
  const stops = [[0, 10.7, 0], [0, 2.9, 1.28], [0, 2.9, -1.28], [3.85, -4.7, -1.57], [9.6, -5, 0], [16.4, -5, 0], [14.5, -5, -1.57], [16.4, -5, -Math.PI], [9.6, -5, -Math.PI], [3, -5, -4.71], [3, 4, -3.14], [0, 10.7, 0]]
  function go([x, z, r]) { camera.position.set(x, 1.95, z); yaw = r; look = 0.105 }
  $('tour').onclick = () => { if (trip) return stop(); go(stops[0]); trip = { i: 1, t: 0 }; $('tour').textContent = 'Stop tour' }
  $('map').onclick = () => {
    stop(); const { x, z } = camera.position
    show('<small>FLOOR PLAN</small><h2>Explore the museum</h2><svg viewBox="0 0 330 267" role="img" aria-label="Floor plan"><path d="M10 10H130V30H270V130H130V250H10Z" fill="#e9e1d2" stroke="#171717"/><path d="M130 30H270V130H130V110H140V50H130Z" fill="#b04635"/><text x="28" y="147">Main Hall</text><text fill="white" x="156" y="85">Concept Lab</text><circle cx="' + (70 + 10 * x) + '" cy="' + (130 + 10 * z) + '" r="6" stroke="white" stroke-width="2" fill="#e00000"/></svg><p>The red dot marks where you are. Pick a destination.</p>' + ['Entrance', ...names, 'Guest wall'].map((n, i) => '<button data-id="' + i + '">' + n + '</button>').join(' '))
    dlg.querySelectorAll('[data-id]').forEach((el) => (el.onclick = () => { go(stops[[0, 1, 2, 4, 5, 7, 8, 6][+el.dataset.id]]); dlg.close() }))
  }
  $('tip').onclick = () => { stop(); if (focus >= 0) view(focus) }
  addEventListener('keydown', (e) => { if (dlg.open) return; if (e.key === 'Escape') stop(); if (e.code === 'KeyE' && focus >= 0) $('tip').click(); keys[e.code] = 1 })
  addEventListener('keyup', (e) => (keys[e.code] = 0)); addEventListener('blur', () => { keys = {}; joy = [0, 0]; drag = null })
  cv.onpointerdown = (e) => { stop(); cv.setPointerCapture(e.pointerId); drag = [e.clientX, e.clientY, yaw, look] }
  cv.onpointermove = (e) => { if (!drag) return; yaw = drag[2] - (e.clientX - drag[0]) * 0.005; look = clamp(drag[3] - (e.clientY - drag[1]) * 0.004, -1.2, 1.2) }
  cv.onpointercancel = () => (drag = null)
  cv.onpointerup = (e) => { if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 7) { const i = hit((2 * e.clientX) / innerWidth - 1, 1 - (2 * e.clientY) / innerHeight); if (i >= 0) view(i) } drag = null }
  const stick = $('stick')
  stick.onpointerdown = (e) => { stop(); stick.setPointerCapture(e.pointerId); stick.onpointermove(e) }
  stick.onpointermove = (e) => { if (!stick.hasPointerCapture(e.pointerId)) return; const b = stick.getBoundingClientRect(); joy = [e.clientX - b.left - 44, e.clientY - b.top - 44].map((v) => clamp(v / 30, -1, 1)); $('nub').style.transform = 'translate(' + joy[0] * 25 + 'px,' + joy[1] * 25 + 'px)' }
  stick.onlostpointercapture = () => { joy = [0, 0]; $('nub').style.transform = '' }
  function walkable(x, z) { return ((Math.abs(x) < 5.3 && Math.abs(z) < 11.4) || (x > 5 && x < 7 && Math.abs(z + 5) < 2.45) || (x >= 6.7 && x < 19.3 && Math.abs(z + 5) < 4.1)) && !(Math.abs(x) > 3.9 && x < 6 && Math.abs(z - 1.35) < 3) && !(Math.abs(x) < 2.45 && Math.abs(z + 4) < 2) }

  // Ambient audio: a soft synth chord, panned with where you stand and look. Off until the visitor turns it on.
  let audio, pan
  $('sound').onclick = async () => {
    if (!audio) {
      audio = new AudioContext(); pan = audio.createStereoPanner(); pan.connect(audio.destination)
      for (const f of [110, 164.81, 220.22, 277.18, 329.63]) {
        const osc = audio.createOscillator(), gain = audio.createGain(), lfo = audio.createOscillator(), depth = audio.createGain()
        osc.frequency.value = f; gain.gain.value = 0.019; depth.gain.value = 0.016; lfo.frequency.value = f / 2300; lfo.connect(depth).connect(gain.gain); osc.connect(gain).connect(pan); osc.start(); lfo.start()
      }
      await audio.resume()
    } else if (audio.state === 'running') await audio.suspend(); else await audio.resume()
    $('sound').textContent = audio.state === 'running' ? 'Sound on' : 'Sound off'
    $('sound').setAttribute('aria-pressed', String(audio.state === 'running'))
  }
  document.addEventListener('visibilitychange', () => { if (audio && document.hidden && audio.state === 'running') audio.suspend().then(() => ($('sound').textContent = 'Sound off')) })

  let last = 0, firstFrame = true
  function frame(t) {
    const dt = Math.min(0.05, (t - last) / 1000); last = t
    const pos = camera.position
    if (!document.hidden) {
     if (!dlg.open) {
      const u = (keys.KeyD || keys.ArrowRight || 0) - (keys.KeyA || keys.ArrowLeft || 0) + joy[0], v = (keys.KeyW || keys.ArrowUp || 0) - (keys.KeyS || keys.ArrowDown || 0) - joy[1]
      if (u || v) stop()
      if (trip) {
        trip.t += dt; const a = stops[trip.i - 1], b = stops[trip.i]; let f = clamp((trip.t - 1.6) / 3.4, 0, 1); f = f * f * (3 - 2 * f)
        const r = b[2] - a[2]; go([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + Math.atan2(Math.sin(r), Math.cos(r)) * f])
        if (f === 1) { trip.t = 0; if (++trip.i === stops.length) { stop(); openPitch('Guided tour') } }
      } else {
        const step = (dt * 3.8) / Math.max(1, Math.hypot(u, v)), dx = (u * Math.cos(yaw) - v * Math.sin(yaw)) * step, dz = (-u * Math.sin(yaw) - v * Math.cos(yaw)) * step
        if (walkable(pos.x + dx, pos.z)) pos.x += dx; if (walkable(pos.x, pos.z + dz)) pos.z += dz
      }
      if (!reduced) knot.rotation.y += dt * 0.18
      camera.rotation.set(look, yaw, 0); camera.updateMatrixWorld()
      if (pan) pan.pan.value = clamp(Math.sin(yaw) * 0.45 - pos.x / 32, -1, 1)
      const inLab = pos.x > 6; $('room').textContent = inLab ? 'Concept Lab' : 'Main Hall'; $('num').textContent = inLab ? '02　/　02' : '01　/　02'
      focus = hit(); $('tip').hidden = focus < 0; if (focus >= 0) $('tip').textContent = focus === 6 ? 'Pitch your exhibit ↗' : 'View ' + names[focus] + ' ↗'
     }
      // while a dialog is open, only redraw when the Guest Wall preview changes
      if (!dlg.open || needsDraw) { renderer.render(scene, camera); needsDraw = false }
      if (firstFrame) { firstFrame = false; $('load').hidden = true; document.body.classList.add('ready') }
    }
    requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
  // expose a tiny hook for automated tests
  window.__museum = { go, stops, hit: () => focus, camera, view, openPitch, trip: () => trip, walkable }
}
dlg.addEventListener('close', () => { paint(guestName); $('body').replaceChildren() })
