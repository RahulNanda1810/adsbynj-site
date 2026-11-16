import * as THREE from 'three';
import { PointerLockControls } from 'three/examples/jsm/controls/PointerLockControls.js';
import { textPlane } from './text.js';

// ============================================================================
// ADSBYNJ — THE STUDIO. A first-person building you walk through.
// forward = -Z. Rooms run along the -Z spine: Entrance → Corridor →
// Campaign Street → Motion Cinema → Studio → Contact.
// ============================================================================

const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xdcd6ca);
scene.fog = new THREE.Fog(0xdcd6ca, 26, 105);

const camera = new THREE.PerspectiveCamera(64, innerWidth / innerHeight, 0.05, 300);
const EYE = 1.7;
camera.position.set(0, EYE, -6);

const controls = new PointerLockControls(camera, document.body);

// ---- world data ------------------------------------------------------------
const colliders = [];               // {minX,maxX,minZ,maxZ}
const interactables = [];           // {pos:Vector3, r, label, act, once, done}
const updatables = [];              // fn(dt,t)
const loader = new THREE.TextureLoader();

function tex(url, srgb = true) {
  const t = loader.load(url);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
function collider(minX, maxX, minZ, maxZ) { colliders.push({ minX, maxX, minZ, maxZ }); }

// A wall segment running along X (constant z) or Z (constant x), with a
// centered door gap optionally removed.
function wallX(x1, x2, z, h, mat, thick = 0.3, gap = 0) {
  addSpanned(true, x1, x2, z, h, mat, thick, gap);
}
function wallZ(z1, z2, x, h, mat, thick = 0.3, gap = 0) {
  addSpanned(false, z1, z2, x, h, mat, thick, gap);
}
function addSpanned(alongX, a1, a2, fixed, h, mat, thick, gap) {
  const lo = Math.min(a1, a2), hi = Math.max(a1, a2);
  let spans = [[lo, hi]];
  if (gap > 0) { const m = (lo + hi) / 2; spans = [[lo, m - gap / 2], [m + gap / 2, hi]]; }
  for (const [s, e] of spans) {
    if (e - s < 0.05) continue;
    const len = e - s, mid = (s + e) / 2;
    const geo = alongX ? new THREE.BoxGeometry(len, h, thick) : new THREE.BoxGeometry(thick, h, len);
    const mesh = new THREE.Mesh(geo, mat);
    if (alongX) mesh.position.set(mid, h / 2, fixed);
    else mesh.position.set(fixed, h / 2, mid);
    scene.add(mesh);
    if (alongX) collider(s, e, fixed - thick / 2, fixed + thick / 2);
    else collider(fixed - thick / 2, fixed + thick / 2, s, e);
  }
}
// a monolithic concrete column, floor to ceiling, with a collider
function column(x, z, w, h, mat = M.column) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), mat);
  m.position.set(x, h / 2, z); scene.add(m);
  collider(x - w / 2, x + w / 2, z - w / 2, z + w / 2);
  return m;
}
// a low solid block (bench / plinth / accent monolith), with a collider
function block(x, z, w, h, d, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, h / 2, z); scene.add(m);
  collider(x - w / 2, x + w / 2, z - d / 2, z + d / 2);
  return m;
}
function slab(x1, x2, z1, z2, y, mat, isCeil = false) {
  const geo = new THREE.PlaneGeometry(Math.abs(x2 - x1), Math.abs(z2 - z1));
  const m = new THREE.Mesh(geo, mat);
  m.rotation.x = isCeil ? Math.PI / 2 : -Math.PI / 2;
  m.position.set((x1 + x2) / 2, y, (z1 + z2) / 2);
  scene.add(m);
  return m;
}

// ---- materials -------------------------------------------------------------
// bright brutalist palette — raw pale concrete, off-white, polished micro-cement
const M = {
  concreteDark: new THREE.MeshStandardMaterial({ color: 0xb9b3a6, roughness: 0.94, metalness: 0 }), // wall concrete
  concreteWarm: new THREE.MeshStandardMaterial({ color: 0xaaa494, roughness: 0.92 }),                // warmer concrete
  cream: new THREE.MeshStandardMaterial({ color: 0xd8d2c6, roughness: 0.9 }),
  white: new THREE.MeshStandardMaterial({ color: 0xf0ebe1, roughness: 0.82 }),                        // gallery wall
  floorDark: new THREE.MeshStandardMaterial({ color: 0xbfb9ac, roughness: 0.5, metalness: 0.08 }),
  floorPolish: new THREE.MeshStandardMaterial({ color: 0xcac4b8, roughness: 0.3, metalness: 0.18 }),  // polished micro-cement
  floorCream: new THREE.MeshStandardMaterial({ color: 0xd2ccbf, roughness: 0.42, metalness: 0.1 }),
  ceil: new THREE.MeshStandardMaterial({ color: 0xeae5db, roughness: 0.95 }),                         // bright ceiling
  frame: new THREE.MeshStandardMaterial({ color: 0x17140f, roughness: 0.6 }),                         // dark frames = contrast
  column: new THREE.MeshStandardMaterial({ color: 0x9c968a, roughness: 0.96 }),                       // structural concrete
  accent: new THREE.MeshStandardMaterial({ color: 0xe0592b, roughness: 0.5 }),
  accent2: new THREE.MeshStandardMaterial({ color: 0x1f3cff, roughness: 0.45, metalness: 0.1 }),      // electric cobalt pop
};

// ---- lights ----------------------------------------------------------------
// bright, high-key museum light — even fill from above, spots sculpt the work
scene.add(new THREE.HemisphereLight(0xf3efe6, 0xb7b1a4, 1.35));
scene.add(new THREE.AmbientLight(0xffffff, 0.55));
const key = new THREE.DirectionalLight(0xfff4e4, 0.9);
key.position.set(20, 40, 10); scene.add(key);
function spot(x, y, z, tx, tz, color = 0xfff2e0, intensity = 2, angle = 0.7, pen = 0.5, dist = 30) {
  const s = new THREE.SpotLight(color, intensity * 22, dist, angle, pen, 1.1);
  s.position.set(x, y, z);
  s.target.position.set(tx, y - 3, tz);
  scene.add(s); scene.add(s.target);
  return s;
}
function pt(x, y, z, color, intensity, dist) {
  const p = new THREE.PointLight(color, intensity * 12, dist, 1.4);
  p.position.set(x, y, z); scene.add(p); return p;
}

// ============================================================================
// BUILD THE STUDIO
// ============================================================================
function build() {
  const CH = 6;   // default ceiling height

  // ---------- ENTRANCE  x[-8,8] z[2..-18] ----------
  slab(-8, 8, 2, -18, 0, M.floorPolish);
  slab(-8, 8, 2, -18, 8, M.ceil, true);
  wallX(-8, 8, 2, 8.5, M.concreteDark);                    // back wall (behind you)
  wallZ(2, -18, -8, 8.5, M.concreteDark);                  // left
  wallZ(2, -18, 8, 8.5, M.concreteDark);                   // right
  wallX(-8, 8, -18, 8.5, M.concreteWarm, 0.3, 6);          // front wall, door gap
  // ADSBYNJ on the back wall
  const bigNJ = textPlane(['ADSBYNJ'], { width: 13, color: '#17140f', weight: 800 });
  bigNJ.position.set(0, 4.4, 1.7); bigNJ.rotation.y = Math.PI; scene.add(bigNJ);
  const sub = textPlane(['Independent creative studio'], { width: 6.4, color: '#e0592b', weight: 600, track: 2 });
  sub.position.set(0, 2.4, 1.7); sub.rotation.y = Math.PI; scene.add(sub);
  spot(0, 7, -3, 0, 1.9, 0xfff0d8, 3.2, 0.8, 0.6, 24);
  // sculptural NJ mark on a plinth in the middle
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1, 2.2), M.concreteWarm);
  plinth.position.set(0, 0.5, -9); scene.add(plinth); collider(-1.1, 1.1, -10.1, -7.9);
  const njMark = textPlane(['NJ'], { width: 2.2, color: '#e0592b', weight: 800 });
  njMark.position.set(0, 2.1, -9); scene.add(njMark);
  const njMarkB = njMark.clone(); njMarkB.rotation.y = Math.PI; scene.add(njMarkB);
  updatables.push((dt, t) => { njMark.position.y = 2.1 + Math.sin(t * 1.4) * 0.06; njMarkB.position.y = njMark.position.y; });
  const q = textPlane(['What do you', 'want to make?'], { width: 5, color: '#2a251d', weight: 700, lh: 0.9 });
  q.position.set(0, 3.3, -17.6); scene.add(q);
  spot(0, 5.5, -9, 0, -9, 0xffffff, 2.0, 0.7, 0.6, 16);
  pt(0, 7.2, -11, 0xffffff, 1.0, 26);
  // brutalist entrance: columns + a cobalt monolith + an accent bench
  column(-5.5, -5, 1.4, 8); column(5.5, -5, 1.4, 8);
  column(-5.5, -14, 1.4, 8); column(5.5, -14, 1.4, 8);
  block(-6.6, -12, 0.9, 4.6, 0.9, M.accent2);   // electric cobalt monolith
  block(4.2, -13.5, 2.6, 0.5, 0.9, M.accent);   // orange bench slab

  // ---------- CORRIDOR  x[-3,3] z[-18..-30] ----------
  slab(-3, 3, -18, -30, 0, M.floorDark);
  slab(-3, 3, -18, -30, 5, M.ceil, true);
  wallZ(-18, -30, -3, 5.2, M.concreteDark);
  wallZ(-18, -30, 3, 5.2, M.concreteDark);
  const cw = textPlane(['BRAND / CAMPAIGN / MOTION'], { width: 10, color: '#5e574c', weight: 700, track: 1 });
  cw.position.set(-2.85, 2.6, -24); cw.rotation.y = Math.PI / 2; scene.add(cw);
  const cw2 = textPlane(['DIGITAL / EXPERIENCE / STUDIO'], { width: 10, color: '#5e574c', weight: 700, track: 1 });
  cw2.position.set(2.85, 2.6, -24); cw2.rotation.y = -Math.PI / 2; scene.add(cw2);
  pt(0, 3.8, -24, 0xffe6c0, 0.5, 12);

  // ---------- CAMPAIGN STREET  x[-11,11] z[-30..-66] ----------
  slab(-11, 11, -30, -66, 0, M.floorPolish);
  slab(-11, 11, -30, -66, 7, M.ceil, true);
  wallX(-11, 11, -30, 7.4, M.concreteWarm, 0.3, 6);        // back (from corridor)
  wallX(-11, 11, -66, 7.4, M.concreteWarm, 0.3, 8);        // front (to cinema)
  wallZ(-30, -66, -11, 7.4, M.concreteWarm);
  wallZ(-30, -66, 11, 7.4, M.concreteWarm);
  const street = textPlane(['CAMPAIGN'], { width: 9, color: '#17140f', weight: 800 });
  street.position.set(0, 6, -30.2); street.rotation.y = 0; scene.add(street);
  pt(0, 6.6, -40, 0xffffff, 1.0, 34); pt(0, 6.6, -58, 0xffffff, 1.0, 34);
  // brutalist structural columns down the street
  column(-8.5, -38, 1.3, 7); column(8.5, -38, 1.3, 7);
  column(-8.5, -58, 1.3, 7); column(8.5, -58, 1.3, 7);
  // billboards — real campaign imagery
  const shots = [
    { u: '/images/work/sexsea-hero.jpg', t: 'SEXSEA · BEAUTY' },
    { u: '/images/work/veran-hero.jpg', t: 'VÉRAN · FASHION' },
    { u: '/images/work/elan-hero.jpg', t: 'ÉLAN · FRAGRANCE' },
    { u: '/images/work/nova-hero.jpg', t: 'NOVA · TECHNOLOGY' },
    { u: '/images/work/rooted-hero.jpg', t: 'ROOTED · FOOD' },
    { u: '/images/work/veran-2.jpg', t: 'VÉRAN · CAMPAIGN' },
  ];
  shots.forEach((s, i) => {
    const left = i % 2 === 0;
    const z = -35 - Math.floor(i / 2) * 9;
    billboard(s.u, s.t, left ? -10.7 : 10.7, z, left ? Math.PI / 2 : -Math.PI / 2, left);
  });

  // ---------- MOTION CINEMA  x[-12,12] z[-66..-90] ----------
  slab(-12, 12, -66, -90, 0, M.floorDark);
  slab(-12, 12, -66, -90, 7.5, M.ceil, true);
  wallX(-12, 12, -66, 7.8, M.concreteDark, 0.3, 8);
  wallX(-12, 12, -90, 7.8, M.concreteDark, 0.3, 6);        // to studio
  wallZ(-66, -90, -12, 7.8, M.concreteDark);
  wallZ(-66, -90, 12, 7.8, M.concreteDark);
  cinemaScreen(-11.7, -78, Math.PI / 2);                   // screen on left wall
  const cineLabel = textPlane(['MOTION'], { width: 5, color: '#33302b', weight: 800 });
  cineLabel.position.set(6, 5.4, -66.2); scene.add(cineLabel);

  // ---------- STUDIO PHILOSOPHY  x[-8,8] z[-90..-108] ----------
  slab(-8, 8, -90, -108, 0, M.floorCream);
  slab(-8, 8, -90, -108, 6.5, M.white, true);
  wallX(-8, 8, -90, 7, M.white, 0.3, 6);
  wallX(-8, 8, -108, 7, M.white, 0.3, 5);                  // to contact
  wallZ(-90, -108, -8, 7, M.white);
  wallZ(-90, -108, 8, 7, M.white);
  const phil = textPlane(['We build', 'the world', 'around', 'the idea.'], { width: 8, color: '#1a1712', weight: 800, lh: 0.86 });
  phil.position.set(0, 3.6, -107.6); scene.add(phil);
  const disc = textPlane(['Brand · Advertising · Digital · Content · Experience'], { width: 8, color: '#7a7263', weight: 600, track: 1 });
  disc.position.set(-7.8, 3.2, -99); disc.rotation.y = Math.PI / 2; scene.add(disc);
  const indep = textPlane(['Independent by design'], { width: 5, color: '#7a7263', weight: 600, track: 1.5 });
  indep.position.set(7.8, 3.2, -99); indep.rotation.y = -Math.PI / 2; scene.add(indep);
  pt(0, 5.5, -99, 0xfff6e8, 1.2, 22);
  pt(0, 4, -104, 0xffffff, 0.6, 14);

  // ---------- CONTACT  x[-7,7] z[-108..-122] ----------
  slab(-7, 7, -108, -122, 0, M.floorCream);
  slab(-7, 7, -108, -122, 6.5, M.white, true);
  wallX(-7, 7, -108, 7, M.white, 0.3, 5);
  wallX(-7, 7, -122, 7, M.white);                          // far wall (the door)
  wallZ(-108, -122, -7, 7, M.white);
  wallZ(-108, -122, 7, 7, M.white);
  const make = textPlane(['MAKE', 'SOMETHING.'], { width: 8, color: '#141210', weight: 800, lh: 0.84 });
  make.position.set(0, 3.4, -121.6); scene.add(make);
  const arch = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.3, 0.3), M.accent);
  arch.position.set(0, 5.4, -121.7); scene.add(arch);
  pt(0, 5.5, -115, 0xffffff, 1.6, 24);
  // reaching the far end opens the "leave the studio" moment
  interactables.push({ pos: new THREE.Vector3(0, 1.7, -120), r: 4, label: 'Make something', once: true,
    act: () => openContact() });
}

function billboard(url, caption, x, z, rotY, left) {
  const t = tex(url);
  const w = 5.4, h = 6.6;
  const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.4, h + 0.4), M.frame);
  const img = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t }));
  const g = new THREE.Group();
  frame.position.z = -0.02; g.add(frame); g.add(img);
  g.position.set(x, 3.7, z); g.rotation.y = rotY; scene.add(g);
  const cap = textPlane([caption], { width: 4.6, color: '#e0592b', weight: 700, track: 1 });
  cap.position.set(x, 0.5, z); cap.rotation.y = rotY; scene.add(cap);
  // grazing light on the poster
  spot(x + (left ? 2.6 : -2.6), 6.4, z, x, z, 0xfff2e0, 2.4, 0.6, 0.6, 16);
}

let cinema = null;
function cinemaScreen(x, z, rotY) {
  const video = document.createElement('video');
  video.src = '/museum/studio/video/film.mp4';
  video.loop = true; video.muted = true; video.playsInline = true; video.crossOrigin = 'anonymous';
  const vtex = new THREE.VideoTexture(video); vtex.colorSpace = THREE.SRGBColorSpace;
  const w = 13, h = 7.3;
  const frame = new THREE.Mesh(new THREE.PlaneGeometry(w + 0.5, h + 0.5), M.frame);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: vtex }));
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex('/museum/studio/img/surface.webp') }));
  const g = new THREE.Group();
  frame.position.z = -0.03; poster.position.z = 0.01; g.add(frame); g.add(screen); g.add(poster);
  g.position.set(x, 4.1, z); g.rotation.y = rotY; scene.add(g);
  const glow = pt(x + 3, 4.1, z, 0x9ab4d6, 0, 26);
  cinema = { video, poster, glow, playing: false };
  interactables.push({ pos: new THREE.Vector3(x + 3, 1.7, z), r: 7, label: 'Play the film',
    act: () => {
      if (!cinema.playing) { video.play().catch(() => {}); cinema.playing = true; poster.visible = false; glow.intensity = 1.4; if (soundOn) video.muted = false; }
      else { video.pause(); cinema.playing = false; poster.visible = true; glow.intensity = 0; }
    } });
  updatables.push((dt, t) => { if (cinema.playing) glow.intensity = 1.1 + Math.sin(t * 3) * 0.2; });
}

// ============================================================================
// PLAYER + COLLISION
// ============================================================================
const keys = {};
addEventListener('keydown', (e) => {
  keys[e.code] = true;
  if (e.code === 'KeyE') tryInteract();
});
addEventListener('keyup', (e) => { keys[e.code] = false; });

const WALK = 3.6, RUN = 6.4, R = 0.5;
const vel = new THREE.Vector3();
let vy = 0, playerY = 0, grounded = true, bobT = 0, bob = 0;
const fwd = new THREE.Vector3(), rgt = new THREE.Vector3(), wish = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);

function resolve(p) {
  for (const c of colliders) {
    const cx = Math.max(c.minX, Math.min(p.x, c.maxX));
    const cz = Math.max(c.minZ, Math.min(p.z, c.maxZ));
    const dx = p.x - cx, dz = p.z - cz; const d2 = dx * dx + dz * dz;
    if (d2 < R * R) {
      if (d2 > 1e-5) { const d = Math.sqrt(d2); const push = R - d; p.x += (dx / d) * push; p.z += (dz / d) * push; }
      else {
        const l = p.x - c.minX, r = c.maxX - p.x, t = p.z - c.minZ, b = c.maxZ - p.z;
        const m = Math.min(l, r, t, b);
        if (m === l) p.x = c.minX - R; else if (m === r) p.x = c.maxX + R; else if (m === t) p.z = c.minZ - R; else p.z = c.maxZ + R;
      }
    }
  }
}

// ============================================================================
// INTERACTION + UI
// ============================================================================
const ui = { cross: document.getElementById('cross'), prompt: document.getElementById('prompt'),
  zone: document.getElementById('zone'), hint: document.getElementById('hint') };
let nearest = null;

function updateInteract() {
  const p = camera.position; let best = null, bestD = Infinity;
  for (const it of interactables) {
    if (it.done) continue;
    const d = p.distanceTo(it.pos);
    if (d < it.r && d < bestD) { bestD = d; best = it; }
  }
  nearest = best;
  if (best) { ui.prompt.textContent = `E · ${best.label}`; ui.prompt.classList.add('on'); ui.cross.classList.add('hot'); }
  else { ui.prompt.classList.remove('on'); ui.cross.classList.remove('hot'); }
}
function tryInteract() { if (nearest) { nearest.act(); if (nearest.once) nearest.done = true; } }

const ZONES = [[-18, 'Entrance'], [-30, 'Corridor'], [-66, 'Campaign Street'], [-90, 'Motion Cinema'], [-108, 'Studio'], [-1e9, 'Contact']];
let curZone = '';
function updateZone() {
  const z = camera.position.z;
  let label = 'Entrance';
  for (const [zz, n] of ZONES) { if (z <= zz) label = n; else break; }
  // pick the last zone whose threshold z is >= current (walking -Z)
  label = 'Entrance';
  for (const [zz, n] of ZONES) { if (z < zz) label = n; }
  if (label !== curZone) { curZone = label; ui.zone.textContent = label; }
}

// contact bloom
const contactEl = document.getElementById('contact');
function openContact() {
  contactEl.classList.add('show'); requestAnimationFrame(() => contactEl.classList.add('vis'));
  controls.unlock();
}
document.getElementById('contactBack').addEventListener('click', () => {
  contactEl.classList.remove('vis');
  setTimeout(() => { contactEl.classList.remove('show'); controls.lock(); }, 800);
  const it = interactables.find((i) => i.label === 'Make something'); if (it) it.done = false;
});

// ============================================================================
// LOOP
// ============================================================================
const clock = new THREE.Clock();
let started = false;
function frame() {
  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  if (started && controls.isLocked) {
    camera.getWorldDirection(fwd); fwd.y = 0; fwd.normalize();
    rgt.crossVectors(fwd, UP).normalize();
    wish.set(0, 0, 0);
    if (keys.KeyW) wish.add(fwd); if (keys.KeyS) wish.sub(fwd);
    if (keys.KeyD) wish.add(rgt); if (keys.KeyA) wish.sub(rgt);
    if (wish.lengthSq() > 0) wish.normalize();
    const spd = keys.ShiftLeft || keys.ShiftRight ? RUN : WALK;
    vel.x = THREE.MathUtils.damp(vel.x, wish.x * spd, 11, dt);
    vel.z = THREE.MathUtils.damp(vel.z, wish.z * spd, 11, dt);
    camera.position.x += vel.x * dt; camera.position.z += vel.z * dt;
    resolve(camera.position);
    // gravity / jump
    vy -= 20 * dt; playerY += vy * dt;
    if (playerY <= 0) { playerY = 0; vy = 0; grounded = true; }
    if (keys.Space && grounded) { vy = 5.4; grounded = false; }
    // head bob
    const moving = Math.hypot(vel.x, vel.z);
    bobT += moving * dt * 1.6;
    bob = THREE.MathUtils.damp(bob, moving > 0.4 ? Math.sin(bobT * 9) * 0.045 : 0, 8, dt);
    camera.position.y = EYE + playerY + bob;

    updateInteract(); updateZone();
    footstep(moving, dt);
  }

  for (const u of updatables) u(dt, t);
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}

// ============================================================================
// AUDIO (gentle)
// ============================================================================
let audio = null, ambientGain = null, soundOn = false;
function initAudio() {
  if (audio) return;
  audio = new (window.AudioContext || window.webkitAudioContext)();
  ambientGain = audio.createGain(); ambientGain.gain.value = 0; ambientGain.connect(audio.destination);
  fetch('/museum/studio/room.wav').then((r) => r.arrayBuffer()).then((b) => audio.decodeAudioData(b)).then((buf) => {
    const src = audio.createBufferSource(); src.buffer = buf; src.loop = true; src.connect(ambientGain); src.start();
  }).catch(() => {});
}
let stepAcc = 0;
function footstep(moving, dt) {
  if (!soundOn || !audio || moving < 0.6) return;
  stepAcc += moving * dt;
  if (stepAcc > 2.2) {
    stepAcc = 0;
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = 'sine'; o.frequency.value = 90 + Math.random() * 30;
    g.gain.setValueAtTime(0.09, audio.currentTime); g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.12);
    o.connect(g); g.connect(audio.destination); o.start(); o.stop(audio.currentTime + 0.13);
  }
}
document.getElementById('sound').addEventListener('click', (e) => {
  e.stopPropagation(); initAudio(); soundOn = !soundOn;
  if (audio) audio.resume();
  if (ambientGain) ambientGain.gain.linearRampToValueAtTime(soundOn ? 0.35 : 0, audio.currentTime + 0.6);
  document.getElementById('sound').textContent = soundOn ? 'Sound on' : 'Sound off';
  if (soundOn && cinema && cinema.playing) cinema.video.muted = false;
});

// ============================================================================
// POINTER LOCK + RESUME
// ============================================================================
const resumeEl = document.getElementById('resume');
controls.addEventListener('lock', () => { resumeEl.classList.remove('show'); });
controls.addEventListener('unlock', () => { if (started && !contactEl.classList.contains('show')) resumeEl.classList.add('show'); });
resumeEl.addEventListener('click', () => controls.lock());

// ============================================================================
// LOADING SEQUENCE
// ============================================================================
function setBar(name, v) { const el = document.querySelector(`[data-b="${name}"]`); if (el) el.style.width = `${v}%`; }
function runLoad() {
  build();  // build synchronously (procedural + textures stream in)
  const steps = [['arch', 500], ['light', 900], ['work', 700], ['sound', 600]];
  let i = 0;
  const tick = () => {
    if (i < steps.length) { setBar(steps[i][0], 100); setTimeout(tick, steps[i][1]); i++; }
    else { document.getElementById('enter').classList.add('ready'); }
  };
  setTimeout(tick, 300);
}
document.getElementById('enter').addEventListener('click', () => {
  document.getElementById('load').classList.add('gone');
  document.getElementById('ui').classList.add('on');
  started = true;
  controls.lock();
  setTimeout(() => ui.hint.classList.add('gone'), 6000);
});

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// debug handle
window.__studio = { camera, controls, scene, colliders, teleport: (x, z) => { camera.position.set(x, EYE, z); } };

runLoad();
requestAnimationFrame(frame);
