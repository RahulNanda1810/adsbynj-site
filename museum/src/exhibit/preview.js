// The live brand preview: a small Three.js gallery (deep red walls, warm spotlights, a reflective floor,
// the framed artwork, a sculpture in the brand's colour and an optional floating website mockup).
// Falls back to the 2D artwork in a CSS gallery when WebGL isn't available.
import * as T from 'three'
import { Reflector } from '../../vendor/Reflector.js'
import { ART_H, ART_W, drawArtwork } from './artwork.js'
import { clamp, isCompact, lowPower, mix, reducedMotion, tween } from './util.js'

const WARM = '#ffd9b0'
const SPOT = [5, 6.5, 5] // spotlight intensities on the artwork
const MOCK = 0.62 // floating website mockup scale

export function createPreview(stage) {
  const canvas = stage.querySelector('canvas.ex-gl')
  const fallback = stage.querySelector('.ex-fallback')
  const artCanvas = document.createElement('canvas')
  let state = { name: '', hostname: '', logoImg: null, primary: '#e00000', accent: '#f3eee3', fromBrand: false, shot: null }
  let gl = null
  try { gl = canvas.getContext('webgl2', { antialias: !lowPower(), alpha: false }) || null } catch { gl = null }

  if (!gl) {
    // Lightweight fallback: the same artwork in a CSS-built gallery.
    canvas.hidden = true; fallback.hidden = false
    const frame = fallback.querySelector('.ex-fb-art'); frame.replaceChildren(artCanvas)
    drawArtwork(artCanvas, state)
    return {
      webgl: false,
      start() {}, stop() {},
      async update(next) { state = { ...state, ...next }; fallback.style.setProperty('--brand', state.primary); frame.animate?.([{ opacity: 0.2, transform: 'scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: reducedMotion() ? 0 : 600, easing: 'ease-out' }); drawArtwork(artCanvas, state) },
      celebrate() { fallback.classList.add('celebrate') },
      reset() { fallback.classList.remove('celebrate') },
    }
  }

  const small = lowPower() || isCompact()
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: !small })
  renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1 : 1.5))
  renderer.shadowMap.enabled = !small; renderer.shadowMap.type = T.PCFSoftShadowMap
  renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05
  const scene = new T.Scene(); scene.background = new T.Color(0x1d0503); scene.fog = new T.Fog(0x1d0503, 9, 18)
  const camera = new T.PerspectiveCamera(36, 1, 0.1, 40)
  const base = new T.Vector3(0.1, 1.74, 6.3), look = new T.Vector3(0.05, 1.78, 0)
  let push = 0 // 0 → 1 camera push-in

  // surfaces
  const grain = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 512; const g = c.getContext('2d')
    g.fillStyle = '#7d7d7d'; g.fillRect(0, 0, 512, 512)
    for (let i = 0; i < 26000; i++) { g.fillStyle = i % 2 ? 'rgba(0,0,0,.09)' : 'rgba(255,255,255,.08)'; g.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 2, 1) }
    const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(4, 3); return t
  })()
  const wallMat = new T.MeshStandardMaterial({ color: 0x8c1a10, roughness: 0.95, bumpMap: grain, bumpScale: 0.5 })
  const back = new T.Mesh(new T.PlaneGeometry(14, 7), wallMat); back.position.set(0, 3.5, 0); back.receiveShadow = true; scene.add(back)
  const side = new T.Mesh(new T.PlaneGeometry(10, 7), wallMat.clone()); side.material.color.set(0x4e0d08); side.position.set(-3.6, 3.5, 5); side.rotation.y = Math.PI / 2; scene.add(side)
  const skirting = new T.Mesh(new T.BoxGeometry(14, 0.12, 0.04), new T.MeshStandardMaterial({ color: 0x2a0604, roughness: 0.6 })); skirting.position.set(0, 0.06, 0.02); scene.add(skirting)
  if (!small) {
    const mirror = new Reflector(new T.PlaneGeometry(14, 12), { textureWidth: 512, textureHeight: 512, color: 0x888888, multisample: 0 })
    mirror.rotation.x = -Math.PI / 2; mirror.position.set(0, -0.002, 5); scene.add(mirror)
  }
  const floor = new T.Mesh(new T.PlaneGeometry(14, 12), new T.MeshStandardMaterial({ color: 0x2b0705, roughness: 0.38, metalness: 0.1, transparent: !small, opacity: small ? 1 : 0.84 }))
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, 5); floor.receiveShadow = true; scene.add(floor)

  // ceiling track + fixtures + warm spotlights aimed at the artwork
  const black = new T.MeshStandardMaterial({ color: 0x101010, roughness: 0.4, metalness: 0.6 })
  const track = new T.Mesh(new T.BoxGeometry(5.2, 0.05, 0.05), black); track.position.set(0.3, 3.6, 1.5); scene.add(track)
  const frameCenter = new T.Vector3(-0.08, 1.9, 0.06)
  const spots = []
  for (const x of [-1.25, -0.08, 1.1]) {
    const body = new T.Mesh(new T.CylinderGeometry(0.07, 0.09, 0.28, 16), black); body.position.set(x, 3.42, 1.5)
    body.lookAt(frameCenter); body.rotateX(Math.PI / 2); scene.add(body)
    const spot = new T.SpotLight(WARM, 0, 10, 0.5, 0.85, 1.3); spot.position.set(x, 3.38, 1.48); spot.target.position.copy(frameCenter).add(new T.Vector3(x * 0.25, -0.1, 0))
    scene.add(spot, spot.target); spots.push(spot)
  }
  if (!small) { spots[1].castShadow = true; spots[1].shadow.mapSize.set(1024, 1024); spots[1].shadow.bias = -0.0004 }
  const hemi = new T.HemisphereLight(0xffe2cc, 0x2a0806, 0.6); scene.add(hemi)
  // soft wash so the red walls read as a lit gallery, not a void
  const wash = new T.SpotLight(0xffc9a0, 5, 14, 1.05, 1, 1.1); wash.position.set(0.4, 4.6, 4.2); wash.target.position.set(0, 1.6, 0); scene.add(wash, wash.target)
  const fill = new T.DirectionalLight(0xffb48a, 0.5); fill.position.set(-4, 3, 6); scene.add(fill)

  // frame + artwork (two planes so new artwork can cross-fade over the old)
  const frame = new T.Group(); frame.position.copy(frameCenter); scene.add(frame)
  const fw = 2.28, fh = fw * ART_H / ART_W + 0.08
  const outer = new T.Mesh(new T.BoxGeometry(fw + 0.12, fh + 0.12, 0.1), new T.MeshStandardMaterial({ color: 0x141210, roughness: 0.5 })); outer.castShadow = true; frame.add(outer)
  const matBoard = new T.Mesh(new T.BoxGeometry(fw, fh, 0.02), new T.MeshStandardMaterial({ color: 0xf3eee3, roughness: 0.9 })); matBoard.position.z = 0.055; frame.add(matBoard)
  const aw = fw - 0.12, ah = aw * ART_H / ART_W
  const makeArt = () => { const c = document.createElement('canvas'); c.width = ART_W; c.height = ART_H; const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 4; const m = new T.Mesh(new T.PlaneGeometry(aw, ah), new T.MeshStandardMaterial({ map: t, roughness: 0.8, transparent: true })); m.position.z = 0.07; frame.add(m); return m }
  let artA = makeArt(), artB = makeArt(); artA.material.opacity = 0; artB.material.opacity = 0

  // celebration aura behind the frame
  const auraTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d'); const r = g.createRadialGradient(128, 128, 10, 128, 128, 128); r.addColorStop(0, 'rgba(255,220,180,.9)'); r.addColorStop(1, 'rgba(255,120,60,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return new T.CanvasTexture(c) })()
  const aura = new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial({ map: auraTex, transparent: true, opacity: 0, blending: T.AdditiveBlending, depthWrite: false })); aura.position.set(-0.08, 1.9, 0.02); scene.add(aura)
  const rim = new T.PointLight(0xffc89a, 0, 4, 1.6); scene.add(rim)

  // sculpture in the brand's primary colour
  const env = (() => { const c = document.createElement('canvas'); c.width = 1024; c.height = 512; const g = c.getContext('2d'); g.fillStyle = '#2a0907'; g.fillRect(0, 0, 1024, 512); g.fillStyle = '#fff2e0'; for (let i = 0; i < 6; i++) g.fillRect(80 + i * 160, 40, 90, 70); g.fillRect(200, 300, 520, 26); const t = new T.CanvasTexture(c); t.mapping = T.EquirectangularReflectionMapping; t.colorSpace = T.SRGBColorSpace; return t })()
  const sculptMat = new T.MeshPhysicalMaterial({ color: 0xe00000, roughness: 0.2, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.12, envMap: env, envMapIntensity: 1.1 })
  const sculpt = new T.Mesh(new T.TorusKnotGeometry(0.3, 0.075, small ? 140 : 220, small ? 14 : 20, 2, 3), sculptMat)
  sculpt.position.set(0.92, 0.5, 1.05); sculpt.scale.set(1, 1, 0.7); sculpt.castShadow = true; scene.add(sculpt)
  const plinth = new T.Mesh(new T.BoxGeometry(0.9, 0.08, 0.6), new T.MeshStandardMaterial({ color: 0x1a1513, roughness: 0.35, metalness: 0.4 })); plinth.position.set(0.92, 0.04, 1.05); plinth.scale.set(0.8, 1, 0.8); plinth.receiveShadow = true; plinth.castShadow = true; scene.add(plinth)

  // floating website mockup (only when the site gave us a screenshot or social image)
  const mock = new T.Group(); mock.position.set(0.98, 2.98, 0.95); mock.rotation.y = -0.34; mock.scale.setScalar(0.0001); scene.add(mock)
  const mockBody = new T.Mesh(new T.BoxGeometry(1.62, 1.08, 0.04), new T.MeshStandardMaterial({ color: 0xf6f2ea, roughness: 0.6 })); mockBody.castShadow = true; mock.add(mockBody)
  const bar = new T.Mesh(new T.PlaneGeometry(1.62, 0.09), new T.MeshBasicMaterial({ color: 0xe9e3d8 })); bar.position.set(0, 0.495, 0.021); mock.add(bar)
  for (const [i, c] of [0xed6a5e, 0xf5bf4f, 0x61c554].entries()) { const d = new T.Mesh(new T.CircleGeometry(0.016, 16), new T.MeshBasicMaterial({ color: c })); d.position.set(-0.75 + i * 0.05, 0.495, 0.022); mock.add(d) }
  const screen = new T.Mesh(new T.PlaneGeometry(1.56, 0.96), new T.MeshBasicMaterial({ color: 0xffffff })); screen.position.set(0, -0.03, 0.022); mock.add(screen)

  // pointer parallax (cursor-responsive artwork)
  let px = 0, py = 0, tx = 0, ty = 0
  stage.addEventListener('pointermove', (e) => { const r = stage.getBoundingClientRect(); tx = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1); ty = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1) })
  stage.addEventListener('pointerleave', () => { tx = 0; ty = 0 })

  function resize() {
    const r = stage.getBoundingClientRect(); if (!r.width || !r.height) return
    renderer.setSize(r.width, r.height, false); camera.aspect = r.width / r.height
    // keep the frame comfortably in view on tall/narrow panels
    camera.fov = camera.aspect < 0.8 ? 46 : camera.aspect > 1.6 ? 26 : camera.aspect > 1.2 ? 30 : 38
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize); ro.observe(stage)

  let running = false, raf = 0, last = 0, celebrateT = -1, mockShown = false
  const spotBase = [0, 0, 0]
  function frameLoop(t) {
    if (!running) return
    raf = requestAnimationFrame(frameLoop)
    if (document.hidden) return
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016); last = t
    const still = reducedMotion()
    px += (tx - px) * Math.min(1, dt * 4); py += (ty - py) * Math.min(1, dt * 4)
    camera.position.set(base.x + px * 0.32, base.y - py * 0.16, base.z - push * 0.45)
    camera.lookAt(look.x + px * 0.08, look.y - py * 0.04, look.z)
    if (!still) { sculpt.rotation.y += dt * 0.35; sculpt.rotation.x = 0.35 + py * 0.12 }
    sculpt.rotation.z = px * 0.15
    mock.position.y = 2.98 + (still ? 0 : Math.sin(t / 1400) * 0.03)
    if (celebrateT >= 0) {
      celebrateT += dt
      const a = celebrateT * 1.4
      rim.position.set(-0.08 + Math.cos(a) * 1.6, 1.9 + Math.sin(a * 0.7) * 1.2, 0.9 + Math.sin(a) * 0.4)
      rim.intensity = still ? 4 : 6 + Math.sin(celebrateT * 3) * 2
      aura.material.opacity = Math.min(0.55, celebrateT * 0.5) * (still ? 1 : 0.85 + Math.sin(celebrateT * 2.2) * 0.15)
      spots.forEach((s, i) => (s.intensity = spotBase[i] * (still ? 1 : 1 + Math.sin(celebrateT * 2 + i) * 0.12)))
    }
    renderer.render(scene, camera)
  }

  // spotlights and sculpture take on the brand's colours (smoothly)
  async function applyColors(primary, fromBrand) {
    const from = { c: sculptMat.color.clone(), s: spots[0].color.clone() }
    const toC = new T.Color(primary)
    const toS = new T.Color(fromBrand ? mix(WARM, primary, 0.22) : WARM)
    await tween(900, (k) => { sculptMat.color.copy(from.c).lerp(toC, k); spots.forEach((s) => s.color.copy(from.s).lerp(toS, k)) })
  }

  // Cross-fades the new artwork over the old one. Swaps run one after another so they never overlap.
  let swapping = Promise.resolve()
  function swapArtwork() {
    swapping = swapping.then(async () => {
      drawArtwork(artCanvas, state)
      const incoming = artB, outgoing = artA
      // draw into the texture's own full-size canvas so its GPU allocation never changes size
      const g = incoming.material.map.image.getContext('2d'); g.clearRect(0, 0, ART_W, ART_H); g.drawImage(artCanvas, 0, 0)
      incoming.material.map.needsUpdate = true
      incoming.position.z = 0.071; outgoing.position.z = 0.07
      await tween(700, (k) => (incoming.material.opacity = k))
      outgoing.material.opacity = 0
      artA = incoming; artB = outgoing
    })
    return swapping
  }

  async function revealSpots() {
    const target = SPOT
    spots.forEach((s) => (s.intensity = 0))
    await Promise.all(spots.map((s, i) => new Promise((r) => setTimeout(r, reducedMotion() ? 0 : i * 160)).then(() => tween(900, (k) => { s.intensity = target[i] * k; spotBase[i] = s.intensity }))))
  }

  async function showMock(image) {
    if (!image) { if (mockShown) { await tween(400, (k) => mock.scale.setScalar(Math.max(0.0001, (1 - k) * MOCK))); mockShown = false } return }
    // a new texture per image (sizes differ); cover-fit into the 1.56 × 0.96 screen, anchored to the top
    const tex = new T.Texture(image); tex.colorSpace = T.SRGBColorSpace; tex.needsUpdate = true
    const r = (image.naturalWidth || image.width) / (image.naturalHeight || image.height) / (1.56 / 0.96)
    tex.repeat.set(Math.min(1, 1 / r), Math.min(1, r)); tex.offset.set((1 - tex.repeat.x) / 2, 1 - tex.repeat.y)
    screen.material.map?.dispose(); screen.material.map = tex; screen.material.needsUpdate = true
    if (!mockShown) { mockShown = true; await tween(800, (k) => mock.scale.setScalar(0.0001 + k * MOCK)) }
  }

  // first paint
  swapArtwork(); spots.forEach((s, i) => (s.intensity = spotBase[i] = SPOT[i]))

  return {
    webgl: true,
    start() { if (running) return; running = true; resize(); last = performance.now(); raf = requestAnimationFrame(frameLoop) },
    stop() { running = false; cancelAnimationFrame(raf) },
    /** Apply new brand details. `reveal` plays the spotlight reveal and camera push-in. */
    async update(next, { reveal = false } = {}) {
      const colorsChanged = next.primary && (next.primary !== state.primary || next.fromBrand !== state.fromBrand)
      const shotChanged = 'shot' in next && next.shot !== state.shot
      state = { ...state, ...next }
      const jobs = [swapArtwork()]
      if (colorsChanged) jobs.push(applyColors(state.primary, state.fromBrand))
      if (shotChanged) jobs.push(showMock(state.shot))
      if (reveal) { jobs.push(revealSpots()); jobs.push(tween(1600, (k) => (push = k), (t) => 1 - Math.pow(1 - t, 4))) }
      await Promise.all(jobs)
    },
    celebrate() { celebrateT = 0 },
    reset() { celebrateT = -1; rim.intensity = 0; aura.material.opacity = 0; push = 0 },
  }
}
