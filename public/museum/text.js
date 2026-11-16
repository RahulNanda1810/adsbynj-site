import * as THREE from 'three';

// Architectural typography — big words rendered to canvas and mounted on walls.
export function textTexture(lines, opts = {}) {
  const {
    color = '#f2ede2', weight = 800, family = 'Bricolage Grotesque, Arial, sans-serif',
    align = 'left', track = 0, lh = 0.86, pad = 0.08, bg = null,
  } = opts;
  const dpr = 2;
  const W = 2048;
  // measure with a scratch context
  const scratch = document.createElement('canvas').getContext('2d');
  const fs = Math.floor(W / (Math.max(...lines.map((l) => l.length)) * 0.62 + 1));
  scratch.font = `${weight} ${fs}px ${family}`;
  const lineH = fs * lh;
  const H = Math.ceil(lineH * lines.length + fs * pad * 2);
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const c = canvas.getContext('2d');
  c.scale(1, 1);
  if (bg) { c.fillStyle = bg; c.fillRect(0, 0, W, H); }
  c.font = `${weight} ${fs}px ${family}`;
  c.fillStyle = color;
  c.textBaseline = 'top';
  c.textAlign = align;
  const x = align === 'center' ? W / 2 : align === 'right' ? W - fs * pad : fs * pad;
  lines.forEach((ln, i) => {
    if (track) {
      let cx = align === 'center' ? x - measureTracked(c, ln, track) / 2 : x;
      c.textAlign = 'left';
      for (const ch of ln) { c.fillText(ch, cx, fs * pad + i * lineH); cx += c.measureText(ch).width + track; }
      c.textAlign = align;
    } else {
      c.fillText(ln, x, fs * pad + i * lineH);
    }
  });
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return { tex, aspect: W / H };
}

function measureTracked(c, text, track) {
  let w = 0; for (const ch of text) w += c.measureText(ch).width + track; return w - track;
}

// A flat typographic plane to hang on a wall.
export function textPlane(lines, opts = {}) {
  const { width = 6, color, weight, align, track, lh, family } = opts;
  const { tex, aspect } = textTexture(lines, { color, weight, align, track, lh, family });
  const geo = new THREE.PlaneGeometry(width, width / aspect);
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.h = width / aspect;
  return mesh;
}
