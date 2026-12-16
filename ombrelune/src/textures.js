// Textures procédurales (Canvas 2D) : pavés, pierres, colombages, bardeaux, sol, fenêtres...
import * as THREE from 'three';
import { clamp, smoothstep, mulberry32, lerp } from './util.js';

let ANISO = 4;
export const setAniso = (a) => { ANISO = a; };

// ---------- bruit tuilable ----------
function hT(i, j, s) {
  let h = (Math.imul(i, 374761393) + Math.imul(j, 668265263) + Math.imul(s, 982451653)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
function tnoise(x, y, Px, Py, s) {
  const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
  const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
  const x0 = ((xi % Px) + Px) % Px, y0 = ((yi % Py) + Py) % Py;
  const x1 = (x0 + 1) % Px, y1 = (y0 + 1) % Py;
  const a = hT(x0, y0, s), b = hT(x1, y0, s), c = hT(x0, y1, s), d = hT(x1, y1, s);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
// u,v dans [0,1) ; P = période de base
export function tfbm(u, v, P, oct, s, Py = P) {
  let sum = 0, amp = 0.5, norm = 0, px = P, py = Py;
  for (let o = 0; o < oct; o++) {
    sum += amp * tnoise(u * px, v * py, px, py, s + o * 13);
    norm += amp; amp *= 0.5; px *= 2; py *= 2;
  }
  return sum / norm;
}

function cnv(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function toTex(c, { srgb = true, repeat = true } = {}) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  if (repeat) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = ANISO;
  t.needsUpdate = true;
  return t;
}

function normalCanvas(H, size, strength) {
  const c = cnv(size, size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) {
    const ym = ((y - 1 + size) % size) * size, yp = ((y + 1) % size) * size, y0 = y * size;
    for (let x = 0; x < size; x++) {
      const xm = (x - 1 + size) % size, xp = (x + 1) % size;
      const dx = (H[y0 + xp] - H[y0 + xm]) * strength;
      const dy = (H[yp + x] - H[ym + x]) * strength;
      let nx = -dx, ny = dy, nz = 1;
      const l = Math.hypot(nx, ny, nz);
      const k = (y0 + x) * 4;
      d[k] = (nx / l * 0.5 + 0.5) * 255;
      d[k + 1] = (ny / l * 0.5 + 0.5) * 255;
      d[k + 2] = (nz / l * 0.5 + 0.5) * 255;
      d[k + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}

function pack(size, C, H, nStrength) {
  const c = cnv(size, size), ctx = c.getContext('2d');
  const img = ctx.createImageData(size, size), d = img.data;
  for (let i = 0, n = size * size; i < n; i++) {
    d[i * 4] = clamp(C[i * 3], 0, 1) * 255;
    d[i * 4 + 1] = clamp(C[i * 3 + 1], 0, 1) * 255;
    d[i * 4 + 2] = clamp(C[i * 3 + 2], 0, 1) * 255;
    d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  return { map: toTex(c), normalMap: toTex(normalCanvas(H, size, nStrength), { srgb: false }), canvas: c };
}

// ---------- pavés (rue du village, chaussée bleue) ----------
export function cobbleTex({ size = 512, cells = 7, seed = 1, tint = [0.55, 0.56, 0.66], moss = 0.6, wet = 0, jointMoss = 0 } = {}) {
  const r = mulberry32(seed);
  const N = cells, cs = size / N;
  const px = new Float32Array(N * N), py = new Float32Array(N * N), col = new Float32Array(N * N * 3), tilt = new Float32Array(N * N);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const k = j * N + i;
    px[k] = (i + 0.22 + r() * 0.56) * cs;
    py[k] = (j + 0.22 + r() * 0.56) * cs;
    const v = 0.62 + r() * 0.55, hue = r();
    col[k * 3] = tint[0] * v * (hue < 0.3 ? 0.88 : hue > 0.8 ? 1.15 : 1);
    col[k * 3 + 1] = tint[1] * v * (hue > 0.8 ? 1.0 : 0.97);
    col[k * 3 + 2] = tint[2] * v * (hue < 0.3 ? 1.15 : hue > 0.8 ? 0.84 : 1);
    tilt[k] = r();
  }
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    const qx = x + (tfbm(u, v, 8, 2, seed + 5) - 0.5) * cs * 0.45;
    const qy = y + (tfbm(u, v, 8, 2, seed + 9) - 0.5) * cs * 0.45;
    const ci = Math.floor(qx / cs), cj = Math.floor(qy / cs);
    let f1 = 1e9, f2 = 1e9, id = 0;
    for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
      const ii = ci + di, jj = cj + dj;
      const wi = ((ii % N) + N) % N, wj = ((jj % N) + N) % N, k = wj * N + wi;
      const ox = px[k] + (ii - wi) * cs, oy = py[k] + (jj - wj) * cs;
      const dd = Math.hypot(qx - ox, qy - oy);
      if (dd < f1) { f2 = f1; f1 = dd; id = k; } else if (dd < f2) f2 = dd;
    }
    const edge = f2 - f1;
    const s = smoothstep(1.2, cs * 0.16, edge);
    const n1 = tfbm(u, v, 32, 3, seed + 3);
    const dome = 1 - Math.pow(f1 / (cs * 0.8), 2) * 0.45;
    const i = y * size + x;
    const mossN = smoothstep(0.42, 0.72, tfbm(u, v, 4, 3, seed + 11)) * moss;
    H[i] = s * (0.55 + 0.45 * dome + (tilt[id] - 0.5) * 0.25) + n1 * 0.18 * s + (1 - s) * n1 * 0.1;
    let cr = col[id * 3], cg = col[id * 3 + 1], cb = col[id * 3 + 2];
    const shade = (0.42 + 0.58 * s) * (0.8 + 0.4 * n1) * (0.85 + 0.25 * dome);
    cr *= shade; cg *= shade; cb *= shade;
    // lichen / mousse sur les bords
    const lich = mossN * (1 - s) * 0.9 + mossN * 0.25;
    cr = cr * (1 - lich) + 0.1 * lich; cg = cg * (1 - lich) + 0.27 * lich; cb = cb * (1 - lich) + 0.11 * lich;
    // joints sombres
    const m = 1 - s;
    const jm = jointMoss * (0.55 + 0.45 * tfbm(u, v, 16, 2, seed + 21));
    const jr = lerp(0.05 + mossN * 0.05, 0.045, jm), jg = lerp(0.055 + mossN * 0.15, 0.2, jm), jb = lerp(0.07 + mossN * 0.04, 0.06, jm);
    // liseré de mousse sur le bord des pierres
    const rim = jm * smoothstep(0.55, 0.15, s);
    cr = cr * (1 - rim * 0.5) + 0.07 * rim * 0.5; cg = cg * (1 - rim * 0.5) + 0.2 * rim * 0.5; cb = cb * (1 - rim * 0.5) + 0.07 * rim * 0.5;
    C[i * 3] = cr * (1 - m) + jr * m + wet * 0.02;
    C[i * 3 + 1] = cg * (1 - m) + jg * m + wet * 0.02;
    C[i * 3 + 2] = cb * (1 - m) + jb * m + wet * 0.06;
  }
  return pack(size, C, H, 5.5);
}

// ---------- blocs de pierre (tours, château, pont) ----------
export function bricksTex({ size = 512, rows = 8, seed = 2, tint = [0.5, 0.52, 0.6], mortar = [0.1, 0.1, 0.12], moss = 0.35, minW = 0.12, maxW = 0.3, bevel = 8, varA = 0.45 } = {}) {
  const r = mulberry32(seed);
  const rh = size / rows;
  const rowsB = [], cols = [];
  for (let j = 0; j < rows; j++) {
    const off = r() * size;
    const b = [off];
    let x = off;
    while (true) {
      const w = (minW + r() * (maxW - minW)) * size;
      if (x + w >= off + size - minW * size * 0.6) { b.push(off + size); break; }
      x += w; b.push(x);
    }
    rowsB.push(b);
    const c = [];
    for (let k = 0; k < b.length - 1; k++) {
      const v = 1 - varA / 2 + r() * varA, hue = r();
      c.push([tint[0] * v * (hue < 0.25 ? 0.9 : hue > 0.85 ? 1.12 : 1), tint[1] * v, tint[2] * v * (hue < 0.25 ? 1.1 : hue > 0.85 ? 0.85 : 1), r()]);
    }
    cols.push(c);
  }
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size;
    const jx = (tfbm(u, v, 6, 2, seed + 7) - 0.5) * 10, jy = (tfbm(u, v, 6, 2, seed + 8) - 0.5) * 6;
    const yy = ((y + jy) % size + size) % size;
    const j = Math.min(rows - 1, Math.floor(yy / rh));
    const b = rowsB[j];
    let xx = x + jx;
    while (xx < b[0]) xx += size;
    while (xx >= b[0] + size) xx -= size;
    let k = 0;
    while (k < b.length - 2 && xx >= b[k + 1]) k++;
    const ex = Math.min(xx - b[k], b[k + 1] - xx), ey = Math.min(yy - j * rh, (j + 1) * rh - yy);
    const edge = Math.min(ex, ey);
    const s = smoothstep(1.0, bevel, edge);
    const c = cols[j][k];
    const n1 = tfbm(u, v, 24, 3, seed + 3), n2 = tfbm(u, v, 5, 3, seed + 21);
    const i = y * size + x;
    H[i] = s * (0.7 + (c[3] - 0.5) * 0.3) + n1 * 0.22 * s;
    const shade = (0.5 + 0.5 * s) * (0.75 + 0.5 * n1);
    const mo = smoothstep(0.5, 0.78, n2) * moss;
    let cr = c[0] * shade, cg = c[1] * shade, cb = c[2] * shade;
    cr = cr * (1 - mo) + 0.09 * mo; cg = cg * (1 - mo) + 0.24 * mo; cb = cb * (1 - mo) + 0.1 * mo;
    const m = 1 - s;
    C[i * 3] = cr * (1 - m) + mortar[0] * m;
    C[i * 3 + 1] = cg * (1 - m) + (mortar[1] + mo * 0.08) * m;
    C[i * 3 + 2] = cb * (1 - m) + mortar[2] * m;
  }
  return pack(size, C, H, 4);
}

// ---------- torchis + colombages ----------
export function timberTex({ size = 512, seed = 3, plaster = [0.8, 0.76, 0.7], wood = [0.2, 0.12, 0.075] } = {}) {
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  const S = size / 512;
  const bw = 22 * S;
  // segments de poutres diagonales : [x0,y0,x1,y1]
  const diag = [[30, 500, 238, 300], [274, 300, 482, 500], [30, 18, 238, 150], [482, 18, 274, 150]].map(a => a.map(v => v * S));
  function segD(x, y, a) {
    const dx = a[2] - a[0], dy = a[3] - a[1];
    const t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy), 0, 1);
    return { d: Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t), t };
  }
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    // distance aux poutres
    let beam = 0, grainCoord = 0;
    const dPost = Math.min(Math.abs(x - 11 * S), Math.abs(x - 256 * S), Math.abs(x - (size + 11 * S)));
    const dRail = Math.min(Math.abs(y - 10 * S), Math.abs(y - 502 * S), Math.abs(y - 298 * S));
    let dmin = 1e9;
    if (dPost < bw / 2) { dmin = dPost; grainCoord = v * 30; beam = 1; }
    if (dRail < bw / 2 && dRail < dmin + 2) { dmin = Math.min(dmin, dRail); grainCoord = u * 30; beam = 1; }
    for (const a of diag) {
      const q = segD(x, y, a);
      if (q.d < bw * 0.42) { dmin = Math.min(dmin, q.d); grainCoord = q.t * 25; beam = 1; }
    }
    const n1 = tfbm(u, v, 16, 4, seed + 1), n2 = tfbm(u, v, 4, 3, seed + 2);
    if (beam) {
      const g = 0.5 + 0.5 * Math.sin(grainCoord * 6 + n1 * 8);
      const e = smoothstep(0, bw * 0.45, bw / 2 - dmin);
      const sh = (0.65 + 0.35 * g) * (0.8 + 0.4 * n1) * (0.7 + 0.3 * e);
      C[i * 3] = wood[0] * sh; C[i * 3 + 1] = wood[1] * sh; C[i * 3 + 2] = wood[2] * sh;
      H[i] = 0.75 + 0.25 * e + g * 0.05;
    } else {
      const dirt = smoothstep(0.55, 1.0, v) * 0.25 + smoothstep(0.55, 0.8, n2) * 0.2;
      const sh = (0.86 + 0.22 * n1) * (1 - dirt);
      C[i * 3] = plaster[0] * sh; C[i * 3 + 1] = plaster[1] * sh; C[i * 3 + 2] = plaster[2] * sh * 1.02;
      H[i] = 0.3 + n1 * 0.12;
    }
  }
  return pack(size, C, H, 3);
}

// ---------- bardeaux de toit ----------
export function shingleTex({ size = 512, rows = 14, seed = 4, tint = [0.32, 0.25, 0.24], moss = 0.4, slate = false } = {}) {
  const r = mulberry32(seed);
  const rh = size / rows;
  const rowB = [], rowC = [];
  for (let j = 0; j < rows; j++) {
    const off = (j % 2) * 0.5 * (slate ? 30 : 44) + r() * 6;
    const b = [off];
    let x = off;
    while (true) {
      const w = (slate ? 26 : 36) + r() * (slate ? 10 : 22);
      if (x + w >= off + size - 12) { b.push(off + size); break; }
      x += w; b.push(x);
    }
    rowB.push(b);
    rowC.push(b.map(() => 0.65 + r() * 0.5));
  }
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    const j = Math.floor(y / rh), t = (y - j * rh) / rh;
    const b = rowB[j];
    let xx = x;
    while (xx < b[0]) xx += size;
    while (xx >= b[0] + size) xx -= size;
    let k = 0;
    while (k < b.length - 2 && xx >= b[k + 1]) k++;
    let ex = Math.min(xx - b[k], b[k + 1] - xx);
    let inside = 1;
    if (slate) {
      // écaille arrondie en bas
      const w = b[k + 1] - b[k], sx = (xx - b[k]) / w * 2 - 1;
      const lim = 1 - 0.38 * sx * sx;
      if (t > lim) inside = 0;
      ex = Math.min(ex, (lim - t) * rh);
    }
    const n1 = tfbm(u, v, 24, 3, seed + 2), n2 = tfbm(u, v, 4, 3, seed + 6);
    const s = smoothstep(0.5, 3.5, ex) * inside;
    const vv = rowC[j][k];
    const grain = slate ? 1 : 0.85 + 0.15 * Math.sin(u * 300 + n1 * 10);
    const sh = (0.35 + 0.65 * t) * vv * grain * (0.8 + 0.4 * n1);
    const mo = smoothstep(0.52, 0.8, n2) * moss;
    let cr = tint[0] * sh, cg = tint[1] * sh, cb = tint[2] * sh;
    cr = cr * (1 - mo) + 0.08 * mo; cg = cg * (1 - mo) + 0.2 * mo; cb = cb * (1 - mo) + 0.09 * mo;
    const gap = 1 - s;
    C[i * 3] = cr * (1 - gap) + 0.03 * gap; C[i * 3 + 1] = cg * (1 - gap) + 0.03 * gap; C[i * 3 + 2] = cb * (1 - gap) + 0.04 * gap;
    H[i] = (0.2 + 0.8 * t) * s + n1 * 0.08;
  }
  return pack(size, C, H, 3.2);
}

// ---------- planches ----------
export function planksTex({ size = 256, seed = 5, tint = [0.36, 0.24, 0.15], boards = 5 } = {}) {
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  const r = mulberry32(seed);
  const bv = Array.from({ length: boards }, () => 0.7 + r() * 0.45);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    const bwid = size / boards, b = Math.floor(x / bwid), lx = x - b * bwid;
    const e = smoothstep(0.5, 3, Math.min(lx, bwid - lx));
    const n = tfbm(u, v, 4, 3, seed + b * 7, 32);
    const g = 0.75 + 0.25 * Math.sin(n * 40 + u * 20);
    const sh = bv[b] * g * (0.45 + 0.55 * e);
    C[i * 3] = tint[0] * sh; C[i * 3 + 1] = tint[1] * sh; C[i * 3 + 2] = tint[2] * sh;
    H[i] = e * (0.8 + 0.2 * g);
  }
  return pack(size, C, H, 3);
}

// ---------- écorce ----------
export function barkTex({ size = 256, seed = 6, tint = [0.26, 0.2, 0.17] } = {}) {
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    const f = tfbm(u, v, 12, 4, seed, 2);
    const ridge = 1 - Math.abs(f * 2 - 1);
    const n = tfbm(u, v, 16, 3, seed + 4);
    const h = Math.pow(ridge, 1.5) * 0.8 + n * 0.2;
    H[i] = h;
    const sh = 0.35 + 0.75 * h;
    C[i * 3] = tint[0] * sh; C[i * 3 + 1] = tint[1] * sh * (0.95 + n * 0.1); C[i * 3 + 2] = tint[2] * sh;
  }
  return pack(size, C, H, 4);
}

// ---------- sols ----------
export function groundTex(kind, { size = 256, seed = 7 } = {}) {
  const H = new Float32Array(size * size), C = new Float32Array(size * size * 3);
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const u = x / size, v = y / size, i = y * size + x;
    const n1 = tfbm(u, v, 8, 4, seed), n2 = tfbm(u, v, 32, 3, seed + 3), n3 = tfbm(u, v, 3, 3, seed + 9);
    let r, g, b, h;
    if (kind === 'grass') {
      const blades = tfbm(u, v, 64, 2, seed + 5, 16);
      const k = 0.55 + 0.6 * blades * n1 + 0.2 * n2;
      r = 0.075 * k; g = 0.16 * k * (0.9 + n3 * 0.3); b = 0.085 * k;
      h = blades * 0.7 + n2 * 0.3;
    } else if (kind === 'dirt') {
      const peb = smoothstep(0.62, 0.7, n2);
      const k = 0.6 + 0.5 * n1;
      r = 0.27 * k + peb * 0.12; g = 0.2 * k + peb * 0.11; b = 0.18 * k + peb * 0.13;
      h = n1 * 0.5 + peb * 0.6;
    } else if (kind === 'rock') {
      const cr = 1 - Math.abs(tfbm(u, v, 6, 3, seed + 11) * 2 - 1);
      const crack = smoothstep(0.93, 0.985, cr) * smoothstep(0.42, 0.62, tfbm(u, v, 4, 2, seed + 21));
      const strata = 0.5 + 0.5 * Math.sin((v * 9 + n1 * 1.6) * Math.PI * 2);
      const k = (0.5 + 0.55 * n1 + strata * 0.12) * (1 - crack * 0.45);
      const mo = smoothstep(0.55, 0.75, n3) * 0.6;
      r = 0.36 * k * (1 - mo) + 0.08 * mo; g = 0.36 * k * (1 - mo) + 0.2 * mo; b = 0.42 * k * (1 - mo) + 0.1 * mo;
      h = n1 * 0.7 + n2 * 0.35 + strata * 0.15 - crack * 0.22;
    } else { // sand
      const rip = 0.5 + 0.5 * Math.sin((v * 22 + n1 * 3) * Math.PI * 2);
      const k = 0.8 + 0.25 * n2 + rip * 0.08;
      r = 0.5 * k; g = 0.45 * k; b = 0.44 * k;
      h = rip * 0.4 + n2 * 0.3;
    }
    C[i * 3] = r; C[i * 3 + 1] = g; C[i * 3 + 2] = b; H[i] = h;
  }
  return pack(size, C, H, kind === 'rock' ? 3.2 : 2.5);
}

// ---------- fenêtre lumineuse ----------
export function windowTex({ arched = false, w = 64, h = 96, warm = true } = {}) {
  const c = cnv(w, h), x = c.getContext('2d');
  x.clearRect(0, 0, w, h);
  x.save();
  x.beginPath();
  if (arched) {
    x.moveTo(0, h); x.lineTo(0, w / 2); x.arc(w / 2, w / 2, w / 2, Math.PI, 0); x.lineTo(w, h); x.closePath();
  } else x.rect(0, 0, w, h);
  x.clip();
  x.fillStyle = '#1a0d06'; x.fillRect(0, 0, w, h);
  const g = x.createRadialGradient(w / 2, h * 0.55, 2, w / 2, h * 0.55, h * 0.7);
  if (warm) { g.addColorStop(0, '#fff2b8'); g.addColorStop(0.45, '#ffc456'); g.addColorStop(1, '#d9661a'); }
  else { g.addColorStop(0, '#e6f6ff'); g.addColorStop(0.5, '#6fc0ff'); g.addColorStop(1, '#1f55d8'); }
  x.fillStyle = g; x.fillRect(5, 5, w - 10, h - 10);
  x.strokeStyle = 'rgba(40,18,6,0.85)'; x.lineWidth = 1.2;
  for (let i = -h; i < w + h; i += 12) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i + h, h); x.stroke(); x.beginPath(); x.moveTo(i, h); x.lineTo(i + h, 0); x.stroke(); }
  x.fillStyle = '#21110a';
  x.fillRect(w / 2 - 3, 0, 6, h); x.fillRect(0, h * 0.52, w, 6);
  x.restore();
  if (arched) {
    x.lineWidth = 5; x.strokeStyle = '#21110a';
    x.beginPath(); x.moveTo(2.5, h); x.lineTo(2.5, w / 2); x.arc(w / 2, w / 2, w / 2 - 2.5, Math.PI, 0); x.lineTo(w - 2.5, h); x.stroke();
  } else { x.lineWidth = 6; x.strokeStyle = '#21110a'; x.strokeRect(0, 0, w, h); }
  const t = toTex(c, { repeat: false });
  return t;
}

// ---------- halo radial ----------
export function glowTex(size = 64, falloff = 1) {
  const c = cnv(size, size), x = c.getContext('2d');
  const g = x.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.25 * falloff, 'rgba(255,255,255,0.55)');
  g.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, size, size);
  return toTex(c, { repeat: false, srgb: false });
}

// ---------- chapeau de champignon tacheté ----------
export function mushroomTex(seed = 9) {
  const w = 256, h = 128, c = cnv(w, h), x = c.getContext('2d');
  const e = cnv(w, h), ex = e.getContext('2d');
  x.fillStyle = '#9a9a9a'; x.fillRect(0, 0, w, h);
  ex.fillStyle = '#2a2a2a'; ex.fillRect(0, 0, w, h);
  const r = mulberry32(seed);
  for (let i = 0; i < 46; i++) {
    const px = r() * w, py = 10 + r() * (h - 26), rad = 3 + r() * 8 * (1 - py / h * 0.6);
    for (const dx of [-w, 0, w]) {
      x.fillStyle = '#ffffff'; x.beginPath(); x.ellipse(px + dx, py, rad * 1.3, rad, 0, 0, Math.PI * 2); x.fill();
      ex.fillStyle = '#ffffff'; ex.beginPath(); ex.ellipse(px + dx, py, rad * 1.3, rad, 0, 0, Math.PI * 2); ex.fill();
    }
  }
  const gr = x.createLinearGradient(0, 0, 0, h);
  gr.addColorStop(0, 'rgba(255,255,255,0.15)'); gr.addColorStop(1, 'rgba(0,0,0,0.35)');
  x.fillStyle = gr; x.fillRect(0, 0, w, h);
  return { map: toTex(c), emissive: toTex(e) };
}

// ---------- touffe d'herbe / fougère (alpha) ----------
export function grassBladeTex(kind = 'grass', seed = 10) {
  const s = 128, c = cnv(s, s), x = c.getContext('2d');
  const r = mulberry32(seed);
  x.clearRect(0, 0, s, s);
  if (kind === 'grass') {
    for (let i = 0; i < 22; i++) {
      const bx = 14 + r() * (s - 28), hgt = s * (0.45 + r() * 0.5), lean = (r() - 0.5) * 50, w = 2.5 + r() * 3;
      const g = x.createLinearGradient(0, s, 0, s - hgt);
      g.addColorStop(0, '#0d2410'); g.addColorStop(0.6, '#2e6a33'); g.addColorStop(1, '#6fae5b');
      x.fillStyle = g;
      x.beginPath(); x.moveTo(bx - w, s); x.quadraticCurveTo(bx + lean * 0.3, s - hgt * 0.6, bx + lean, s - hgt); x.quadraticCurveTo(bx + lean * 0.3 + w * 0.5, s - hgt * 0.6, bx + w, s); x.fill();
    }
  } else {
    for (let f = 0; f < 5; f++) {
      const ang = -Math.PI / 2 + (f - 2) * 0.42, len = s * (0.5 + r() * 0.4);
      const bx = s / 2, by = s;
      x.strokeStyle = '#2a5a2a'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(bx, by);
      const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
      x.quadraticCurveTo(bx + Math.cos(ang) * len * 0.5, by + Math.sin(ang) * len * 0.7, ex, ey); x.stroke();
      for (let k = 1; k < 12; k++) {
        const t = k / 12, px = bx + (ex - bx) * t, py = by + (ey - by) * t - Math.sin(t * Math.PI) * 6;
        const l = (1 - t) * 16 + 3;
        x.fillStyle = k % 2 ? '#3f8a45' : '#2f7035';
        for (const sd of [-1, 1]) {
          x.beginPath(); x.moveTo(px, py);
          x.lineTo(px + Math.cos(ang + sd * 1.2) * l, py + Math.sin(ang + sd * 1.2) * l);
          x.lineTo(px + Math.cos(ang) * 4, py + Math.sin(ang) * 4); x.fill();
        }
      }
    }
  }
  return toTex(c, { repeat: false });
}

// ---------- texture de bruit (pour shaders) ----------
export function noiseTex(size = 256, seed = 12) {
  const c = cnv(size, size), x = c.getContext('2d'), img = x.createImageData(size, size), d = img.data;
  for (let y = 0; y < size; y++) for (let xx = 0; xx < size; xx++) {
    const u = xx / size, v = y / size, k = (y * size + xx) * 4;
    d[k] = tfbm(u, v, 4, 5, seed) * 255;
    d[k + 1] = tfbm(u, v, 16, 3, seed + 5) * 255;
    d[k + 2] = tfbm(u, v, 64, 2, seed + 9) * 255;
    d[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return toTex(c, { srgb: false });
}

// ---------- tissu / bannière ----------
export function bannerTex() {
  const w = 128, h = 256, c = cnv(w, h), x = c.getContext('2d');
  x.clearRect(0, 0, w, h);
  x.fillStyle = '#16205e';
  x.beginPath(); x.moveTo(0, 0); x.lineTo(w, 0); x.lineTo(w, h - 40); x.lineTo(w / 2, h); x.lineTo(0, h - 40); x.closePath(); x.fill();
  x.strokeStyle = '#d6a740'; x.lineWidth = 6;
  x.beginPath(); x.moveTo(8, 4); x.lineTo(8, h - 44); x.lineTo(w / 2, h - 10); x.lineTo(w - 8, h - 44); x.lineTo(w - 8, 4); x.stroke();
  x.fillStyle = '#f1c75a';
  x.beginPath(); x.arc(w / 2, 100, 34, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#16205e';
  x.beginPath(); x.arc(w / 2 + 14, 92, 30, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#f1c75a';
  star(x, w / 2 + 16, 160, 14, 6);
  return toTex(c, { repeat: false });
}
function star(x, cx, cy, R, r) {
  x.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4 - Math.PI / 2, rad = i % 2 ? r : R;
    x.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
  }
  x.closePath(); x.fill();
}

// ---------- panneau en bois avec texte ----------
export function signTex(text, { w = 256, h = 80, font = '700 30px Cinzel, Georgia, serif', color = '#f0d9a0', bg = '#3a2616', arrow = 0 } = {}) {
  const c = cnv(w, h), x = c.getContext('2d');
  x.fillStyle = bg; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 4; i++) { x.fillStyle = `rgba(0,0,0,${0.08 + i * 0.03})`; x.fillRect(0, (h / 4) * i, w, 2); }
  x.strokeStyle = '#1b1009'; x.lineWidth = 6; x.strokeRect(3, 3, w - 6, h - 6);
  x.fillStyle = color; x.font = font; x.textAlign = 'center'; x.textBaseline = 'middle';
  let label = text;
  if (arrow === -1) label = '‹ ' + text;
  if (arrow === 1) label = text + ' ›';
  x.fillText(label, w / 2, h / 2 + 2, w - 20);
  return toTex(c, { repeat: false });
}

// ---------- grille de herse ----------
export function gridTex() {
  const s = 128, c = cnv(s, s), x = c.getContext('2d');
  x.clearRect(0, 0, s, s);
  x.fillStyle = '#2a2a30';
  for (let i = 0; i < 4; i++) { x.fillRect(i * 32 + 12, 0, 8, s); x.fillRect(0, i * 32 + 12, s, 8); }
  return toTex(c);
}

// ---------- étoffe rayée (étals) ----------
export function stripeTex(a = '#7a1f2b', b = '#d8c7a0') {
  const s = 128, c = cnv(s, s), x = c.getContext('2d');
  for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? a : b; x.fillRect(i * 16, 0, 16, s); }
  x.fillStyle = 'rgba(0,0,0,0.15)';
  for (let i = 0; i < 40; i++) x.fillRect(Math.random() * s, Math.random() * s, 2, 6);
  return toTex(c);
}

// ---------- tache mouchetée (chapeau du sorcier, tissus) ----------
export function mottledTex(base = [0.15, 0.18, 0.5], seed = 14, contrast = 0.7) {
  const s = 128, C = new Float32Array(s * s * 3), H = new Float32Array(s * s);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const u = x / s, v = y / s, i = y * s + x;
    const n = tfbm(u, v, 6, 4, seed), n2 = tfbm(u, v, 24, 2, seed + 3);
    const k = 1 - contrast * 0.5 + contrast * n + n2 * 0.15;
    C[i * 3] = base[0] * k; C[i * 3 + 1] = base[1] * k; C[i * 3 + 2] = base[2] * k * 1.05;
    H[i] = n;
  }
  return pack(s, C, H, 2);
}

// ---------- mèches (barbe, cheveux) ----------
export function strandTex(base = [0.85, 0.85, 0.95], seed = 15) {
  const s = 128, C = new Float32Array(s * s * 3), H = new Float32Array(s * s);
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const u = x / s, v = y / s, i = y * s + x;
    const n = tfbm(u, v, 24, 3, seed, 2);
    const k = 0.55 + 0.6 * n;
    C[i * 3] = base[0] * k; C[i * 3 + 1] = base[1] * k; C[i * 3 + 2] = base[2] * k;
    H[i] = n;
  }
  return pack(s, C, H, 3);
}
