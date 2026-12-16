// Terrain : champ de hauteur, routes, gorge, falaises, gouffre du château
import * as THREE from 'three';
import { fbm2, ridged2, noise2, smoothstep, lerp, clamp } from './util.js';
import * as L from './layout.js';

const { HALF, RES, STEP } = L;
export const H = new Float32Array(RES * RES);
export const SPLAT = new Float32Array(RES * RES * 4);
export const ROADW = new Float32Array(RES * RES); // poids route (pour herbe/objets)

function baseHeight(x, z) {
  let h = 4.5 + (fbm2(x * 0.011 + 10, z * 0.011 - 7, 4, 3) - 0.5) * 9 + (fbm2(x * 0.004 + 3, z * 0.004 + 9, 3, 7) - 0.5) * 10;
  const mN = smoothstep(-185, -245, z) * (1 - 0.7 * (1 - smoothstep(45, 100, Math.abs(x))));
  const mW = smoothstep(-170, -235, x);
  const mS = smoothstep(212, 250, z);
  const m = Math.max(mN, mW, mS);
  if (m > 0.001) h += m * m * (22 + ridged2(x * 0.017, z * 0.017, 4, 5) * 80);
  // promontoire du phare
  const dl = Math.hypot(x - 166, z + 38);
  h += 21 * (1 - smoothstep(12, 46, dl));
  // plage
  const cx = L.coastX(z);
  const beach = smoothstep(cx - 44, cx - 22, x) * smoothstep(-8, 6, z) * (1 - smoothstep(40, 54, z));
  h = lerp(h, 1.1 + Math.max(0, cx - x) * 0.035, beach);
  // mer
  const s = smoothstep(cx - 14, cx + 6, x);
  h = lerp(h, -9 + noise2(x * 0.05, z * 0.05) * 2, s);
  return h;
}

function flat(h, x, z, cx, cz, r, blend, target) {
  const d = Math.hypot(x - cx, z - cz);
  return lerp(h, target, 1 - smoothstep(r, r + blend, d));
}

const AUTO = {};
function autoH(name, x, z) {
  if (AUTO[name] === undefined) AUTO[name] = baseHeight(x, z);
  return AUTO[name];
}

function shapedHeight(x, z) {
  let h = baseHeight(x, z);
  // village
  const sd = Math.max(Math.abs(x) - 56, Math.abs(z + 15) - 61);
  h = lerp(h, L.VILLAGE_Y, 1 - smoothstep(0, 22, sd));
  // colline + plateau + gouffre du château
  const dc = Math.hypot(x - L.CASTLE.x, z - L.CASTLE.z);
  if (dc < 112) {
    const hill = 14 - Math.max(0, dc - 84) * 0.42;
    h = Math.max(h, lerp(h, hill, smoothstep(114, 100, dc)));
  }
  if (dc < L.CASTLE.rPlat + 1) h = L.CASTLE.y;
  else if (dc < L.CASTLE.rChasm + 2) {
    const k = Math.min(smoothstep(L.CASTLE.rPlat, L.CASTLE.rPlat + 5, dc), 1 - smoothstep(L.CASTLE.rChasm - 5, L.CASTLE.rChasm + 1, dc));
    h = lerp(h, -26 + noise2(x * 0.1, z * 0.1) * 4, k);
  }
  // hameau, arène, colline du colosse
  h = flat(h, x, z, L.HAMLET.x, L.HAMLET.z, 22, 14, 8);
  h = flat(h, x, z, L.ARENA.x, L.ARENA.z, 22, 14, 9);
  const dk = Math.hypot(x + 116, z + 168);
  if (dk < 48) {
    const k = 1 - smoothstep(8, 38, dk);
    h = Math.max(h, lerp(h, 9 + 30 * k + noise2(x * 0.08, z * 0.08) * 3 * k, 1 - smoothstep(32, 48, dk)));
  }
  // clairière, ruines, phare, cercle
  h = flat(h, x, z, L.GROVE.x, L.GROVE.z, 16, 12, autoH('grove', L.GROVE.x, L.GROVE.z));
  h = flat(h, x, z, L.RUINS.x, L.RUINS.z, 20, 12, autoH('ruins', L.RUINS.x, L.RUINS.z));
  h = flat(h, x, z, L.LIGHTHOUSE.x, L.LIGHTHOUSE.z, 9, 6, autoH('lh', L.LIGHTHOUSE.x, L.LIGHTHOUSE.z));
  h = flat(h, x, z, L.STONECIRCLE.x, L.STONECIRCLE.z, 10, 8, autoH('sc', L.STONECIRCLE.x, L.STONECIRCLE.z));
  // gorge de la rivière lumineuse
  if (x > L.GORGE.w0 - 40 && x < L.GORGE.e0 + 20) {
    const rz = L.riverZ(x), dz = Math.abs(z - rz);
    const n = noise2(x * 0.07, z * 0.07);
    const rim = 18 + n * 5, bank = 9 + n * 1.5, chan = 5.5;
    if (dz < rim) {
      const wY = L.riverWaterY(x);
      let gh;
      if (dz < chan) gh = wY - 1.7 + (dz / chan) * 0.7;
      else if (dz < bank) gh = wY + 0.15 + (dz - chan) / (bank - chan) * 1.1;
      else {
        const t = (dz - bank) / (rim - bank);
        gh = wY + 1.25 + Math.pow(t, 1.5) * (h - wY - 1.25) + (noise2(x * 0.3, z * 0.3) - 0.5) * 2.5 * Math.sin(t * Math.PI);
      }
      const ends = Math.min(smoothstep(L.GORGE.w0 - 3, L.GORGE.w0 + 5, x), 1 - smoothstep(L.GORGE.e0 - 4, L.GORGE.e0 + 3, x));
      h = lerp(h, Math.min(h, gh), ends);
    }
  }
  return h;
}

// ---------- routes ----------
export const ROAD_SEGS = []; // {ax,az,ah,bx,bz,bh,hw,type,road}
function prepareRoads() {
  for (const road of L.ROADS) {
    const cp = road.pts.map(p => ({ x: p[0], z: p[1], h: p[2] != null ? p[2] : shapedHeight(p[0], p[1]), ex: p[2] != null }));
    const samples = [];
    for (let k = 0; k < cp.length - 1; k++) {
      const a = cp[k], b = cp[k + 1];
      const len = Math.hypot(b.x - a.x, b.z - a.z), n = Math.max(1, Math.ceil(len / 1.5));
      for (let s = 0; s < n; s++) {
        const t = s / n, x = lerp(a.x, b.x, t), z = lerp(a.z, b.z, t);
        const lin = a.ex || b.ex;
        samples.push({ x, z, h: lin ? lerp(a.h, b.h, t) : shapedHeight(x, z), fixed: lin || s === 0 && a.ex });
      }
    }
    const last = cp[cp.length - 1];
    samples.push({ x: last.x, z: last.z, h: last.h, fixed: last.ex });
    // lissage
    const sm = samples.map(s => s.h);
    for (let pass = 0; pass < 3; pass++) {
      for (let i = 1; i < samples.length - 1; i++) {
        if (samples[i].fixed) continue;
        sm[i] = (samples[i - 1].h + samples[i].h * 2 + samples[i + 1].h) / 4;
      }
      for (let i = 1; i < samples.length - 1; i++) if (!samples[i].fixed) samples[i].h = sm[i];
    }
    road.samples = samples;
    for (let i = 0; i < samples.length - 1; i++) {
      const a = samples[i], b = samples[i + 1];
      ROAD_SEGS.push({ ax: a.x, az: a.z, ah: a.h, bx: b.x, bz: b.z, bh: b.h, hw: road.w / 2, type: road.type, road });
    }
  }
}

// grille spatiale des segments
const SEG_CELL = 16, SEG_N = Math.ceil((HALF * 2) / SEG_CELL);
const segGrid = new Map();
function indexSegs() {
  ROAD_SEGS.forEach((s, idx) => {
    const r = s.hw + 6;
    const x0 = Math.floor((Math.min(s.ax, s.bx) - r + HALF) / SEG_CELL), x1 = Math.floor((Math.max(s.ax, s.bx) + r + HALF) / SEG_CELL);
    const z0 = Math.floor((Math.min(s.az, s.bz) - r + HALF) / SEG_CELL), z1 = Math.floor((Math.max(s.az, s.bz) + r + HALF) / SEG_CELL);
    for (let i = x0; i <= x1; i++) for (let j = z0; j <= z1; j++) {
      const k = j * SEG_N + i;
      if (!segGrid.has(k)) segGrid.set(k, []);
      segGrid.get(k).push(idx);
    }
  });
}
export function nearestRoad(x, z) {
  const i = Math.floor((x + HALF) / SEG_CELL), j = Math.floor((z + HALF) / SEG_CELL);
  const list = segGrid.get(j * SEG_N + i);
  let best = null, bd = 1e9, bt = 0;
  if (!list) return null;
  for (const idx of list) {
    const s = ROAD_SEGS[idx];
    const dx = s.bx - s.ax, dz = s.bz - s.az, l2 = dx * dx + dz * dz;
    let t = l2 > 0 ? ((x - s.ax) * dx + (z - s.az) * dz) / l2 : 0;
    t = clamp(t, 0, 1);
    const d = Math.hypot(x - s.ax - dx * t, z - s.az - dz * t) - s.hw;
    if (d < bd) { bd = d; best = s; bt = t; }
  }
  return best ? { seg: best, d: bd, t: bt, h: lerp(best.ah, best.bh, bt) } : null;
}

export function buildHeightfield(onStep) {
  prepareRoads();
  indexSegs();
  for (let j = 0; j < RES; j++) {
    const z = -HALF + j * STEP;
    for (let i = 0; i < RES; i++) {
      const x = -HALF + i * STEP;
      let h = shapedHeight(x, z);
      const nr = nearestRoad(x, z);
      let rw = 0;
      if (nr && nr.d < 5) {
        rw = 1 - smoothstep(-0.4, nr.seg.type === 'dirt' ? 3.5 : 4.5, nr.d);
        h = lerp(h, nr.h - (nr.d < 0 ? 0.12 : 0), rw);
        if (nr.seg.type !== 'dirt') rw = -rw; // négatif : route pavée
      }
      H[j * RES + i] = h;
      ROADW[j * RES + i] = rw;
    }
  }
  onStep && onStep();
  // poids de texture
  for (let j = 0; j < RES; j++) for (let i = 0; i < RES; i++) {
    const k = j * RES + i, x = -HALF + i * STEP, z = -HALF + j * STEP, h = H[k];
    const hx = H[j * RES + Math.min(RES - 1, i + 1)] - H[j * RES + Math.max(0, i - 1)];
    const hz = H[Math.min(RES - 1, j + 1) * RES + i] - H[Math.max(0, j - 1) * RES + i];
    const slope = Math.hypot(hx, hz) / (2 * STEP);
    let rock = smoothstep(0.55, 1.05, slope) + smoothstep(26, 44, h) * 0.7;
    const cx = L.coastX(z);
    let sand = smoothstep(3.2, 1.2, h) * smoothstep(cx - 60, cx - 36, x);
    const rw = ROADW[k];
    let dirt = Math.max(0, rw) * 0.95;
    dirt += (1 - smoothstep(16, 24, Math.hypot(x - L.HAMLET.x, z - L.HAMLET.z))) * 0.5;
    dirt += (1 - smoothstep(14, 26, Math.hypot(x - L.RUINS.x, z - L.RUINS.z))) * 0.6;
    dirt += (1 - smoothstep(10, 16, Math.hypot(x - L.ARENA.x, z - L.ARENA.z))) * 0.5;
    dirt += smoothstep(0.6, 0.8, fbm2(x * 0.03, z * 0.03, 3, 77)) * 0.5;
    // berges de la gorge : gravier
    if (x > L.GORGE.w0 && x < L.GORGE.e0) {
      const dzr = Math.abs(z - L.riverZ(x));
      if (dzr < 9.5) { dirt += 0.6; rock += 0.3; }
      else if (dzr < 32) rock *= 0.45; // parois moussues, comme sur la photo de la gorge
    }
    if (Math.hypot(x - L.CASTLE.x, z - L.CASTLE.z) < L.CASTLE.rPlat) dirt += 0.4;
    rock = clamp(rock, 0, 1); sand = clamp(sand, 0, 1) * (1 - rock); dirt = clamp(dirt, 0, 1) * (1 - rock) * (1 - sand);
    const grass = Math.max(0, 1 - rock - sand - dirt);
    SPLAT[k * 4] = grass; SPLAT[k * 4 + 1] = dirt; SPLAT[k * 4 + 2] = rock; SPLAT[k * 4 + 3] = sand;
  }
}

// hauteur interpolée cohérente avec les triangles du maillage
export function heightAt(x, z) {
  const fx = (clamp(x, -HALF, HALF - 0.001) + HALF) / STEP, fz = (clamp(z, -HALF, HALF - 0.001) + HALF) / STEP;
  const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j;
  const h00 = H[j * RES + i], h10 = H[j * RES + i + 1], h01 = H[(j + 1) * RES + i], h11 = H[(j + 1) * RES + i + 1];
  if (u + v <= 1) return h00 + (h10 - h00) * u + (h01 - h00) * v;
  return h11 + (h01 - h11) * (1 - u) + (h10 - h11) * (1 - v);
}
export function slopeAt(x, z) {
  const e = 1.0;
  return Math.hypot(heightAt(x + e, z) - heightAt(x - e, z), heightAt(x, z + e) - heightAt(x, z - e)) / (2 * e);
}
export function roadWeightAt(x, z) {
  const i = clamp(Math.round((x + HALF) / STEP), 0, RES - 1), j = clamp(Math.round((z + HALF) / STEP), 0, RES - 1);
  return ROADW[j * RES + i];
}
export function splatAt(x, z) {
  const i = clamp(Math.round((x + HALF) / STEP), 0, RES - 1), j = clamp(Math.round((z + HALF) / STEP), 0, RES - 1);
  const k = (j * RES + i) * 4;
  return [SPLAT[k], SPLAT[k + 1], SPLAT[k + 2], SPLAT[k + 3]];
}

// ---------- maillage ----------
const TERRAIN_MAP = /* glsl */`
  vec2 uvA = vWP.xz * 0.17;
  vec2 uvB = vWP.xz * 0.055;
  vec3 nz = texture2D(tNoise, vWP.xz * 0.0045).rgb;
  float bn = texture2D(tNoise, vWP.xz * 0.06).g - 0.5;
  vec4 w = max(vSplat + vec4(0.0, bn * 0.6, bn * 0.25, bn * 0.4) * vec4(1.0, step(0.05, vSplat.y), step(0.05, vSplat.z), step(0.05, vSplat.w)), 0.0);
  vec3 cG = texture2D(tGrass, uvA).rgb;
  cG *= mix(vec3(0.8, 1.0, 1.08), vec3(1.18, 1.06, 0.72), nz.r);
  cG = mix(cG, cG * vec3(0.65, 0.85, 1.35), smoothstep(0.52, 0.78, nz.g));
  vec3 cD = texture2D(tDirt, uvA).rgb;
  vec3 cR = texture2D(tRock, uvB).rgb * 0.55 + texture2D(tRock, vec2(vWP.x + vWP.z, vWP.y) * 0.07).rgb * 0.45;
  vec3 cS = texture2D(tSand, uvA * 0.6).rgb;
  float sw = w.x + w.y + w.z + w.w + 1e-4;
  diffuseColor.rgb *= (cG * w.x + cD * w.y + cR * w.z + cS * w.w) / sw;
`;
const TERRAIN_N = /* glsl */`
  vec3 nG = texture2D(tGrassN, vWP.xz * 0.17).xyz;
  vec3 nR = texture2D(normalMap, vNormalMapUv).xyz;
  vec3 mapN = mix(nG, nR, clamp(vSplat.z * 1.3 + vSplat.y * 0.4, 0.0, 1.0)) * 2.0 - 1.0;
`;

export function buildTerrain(tex) {
  const mat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.92, metalness: 0.0, normalMap: tex.rock.normalMap, normalScale: new THREE.Vector2(1.2, 1.2) });
  mat.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, {
      tGrass: { value: tex.grass.map }, tDirt: { value: tex.dirt.map }, tRock: { value: tex.rock.map },
      tSand: { value: tex.sand.map }, tGrassN: { value: tex.grass.normalMap }, tNoise: { value: tex.noise },
    });
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 splat;\nvarying vec4 vSplat;\nvarying vec3 vWP;')
      .replace('#include <project_vertex>', '#include <project_vertex>\nvSplat = splat;\nvWP = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D tGrass, tDirt, tRock, tSand, tGrassN, tNoise;\nvarying vec4 vSplat;\nvarying vec3 vWP;')
      .replace('#include <map_fragment>', TERRAIN_MAP)
      .replace('vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;', TERRAIN_N);
  };
  const group = new THREE.Group();
  const CH = 4, cells = (RES - 1) / CH; // 65 cellules par morceau
  for (let cj = 0; cj < CH; cj++) for (let ci = 0; ci < CH; ci++) {
    const n = cells + 1;
    const pos = new Float32Array(n * n * 3), nor = new Float32Array(n * n * 3), uv = new Float32Array(n * n * 2), sp = new Float32Array(n * n * 4);
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const gi = ci * cells + i, gj = cj * cells + j, g = gj * RES + gi, v = j * n + i;
      const x = -HALF + gi * STEP, z = -HALF + gj * STEP;
      pos[v * 3] = x; pos[v * 3 + 1] = H[g]; pos[v * 3 + 2] = z;
      const hl = H[gj * RES + Math.max(0, gi - 1)], hr = H[gj * RES + Math.min(RES - 1, gi + 1)];
      const hd = H[Math.max(0, gj - 1) * RES + gi], hu = H[Math.min(RES - 1, gj + 1) * RES + gi];
      let nx = hl - hr, ny = 2 * STEP, nzv = hd - hu;
      const l = Math.hypot(nx, ny, nzv);
      nor[v * 3] = nx / l; nor[v * 3 + 1] = ny / l; nor[v * 3 + 2] = nzv / l;
      uv[v * 2] = x / 10; uv[v * 2 + 1] = z / 10;
      for (let c = 0; c < 4; c++) sp[v * 4 + c] = SPLAT[g * 4 + c];
    }
    const idx = new Uint32Array(cells * cells * 6);
    let p = 0;
    for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
      const a = j * n + i, b = a + 1, c = a + n, d = c + 1;
      idx[p++] = a; idx[p++] = c; idx[p++] = b;
      idx[p++] = b; idx[p++] = c; idx[p++] = d;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setAttribute('splat', new THREE.BufferAttribute(sp, 4));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  group.userData.material = mat;
  return group;
}

// ---------- rubans de route ----------
export function buildRoads(mats) {
  const group = new THREE.Group();
  for (const road of L.ROADS) {
    if (road.type === 'dirt') continue;
    const S = road.samples, hw = road.w / 2;
    const pos = [], uvs = [], nor = [], idx = [];
    let acc = 0;
    for (let i = 0; i < S.length; i++) {
      const a = S[Math.max(0, i - 1)], b = S[Math.min(S.length - 1, i + 1)];
      let dx = b.x - a.x, dz = b.z - a.z;
      const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l;
      if (i > 0) acc += Math.hypot(S[i].x - S[i - 1].x, S[i].z - S[i - 1].z);
      const nx = -dz, nz = dx;
      const across = 4;
      for (let k = 0; k <= across; k++) {
        const t = k / across * 2 - 1, px = S[i].x + nx * hw * t, pz = S[i].z + nz * hw * t;
        const y = Math.max(S[i].h, heightAt(px, pz)) + 0.06 + (road.id === 'cross' ? 0.03 : 0);
        pos.push(px, y, pz); nor.push(0, 1, 0);
        uvs.push((t * hw) / 2.5, acc / 2.5);
      }
    }
    const row = 5;
    for (let i = 0; i < S.length - 1; i++) for (let k = 0; k < 4; k++) {
      const a = i * row + k, b = a + 1, c = a + row, d = c + 1;
      idx.push(a, b, c, b, d, c);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = new THREE.Mesh(geo, road.type === 'blue' ? mats.cobbleBlue : mats.cobble);
    m.receiveShadow = true;
    group.add(m);
  }
  // places
  for (const p of L.PLAZAS) {
    let geo;
    const y = (p.y ?? L.VILLAGE_Y) + 0.13;
    if (p.type === 'disc') {
      geo = new THREE.CircleGeometry(p.r, 40);
      geo.rotateX(-Math.PI / 2);
    } else {
      geo = new THREE.PlaneGeometry(p.hx * 2, p.hz * 2, 4, 4);
      geo.rotateX(-Math.PI / 2);
    }
    geo.translate(p.x, y, p.z);
    const P = geo.attributes.position, U = geo.attributes.uv;
    for (let i = 0; i < P.count; i++) U.setXY(i, P.getX(i) / 2.5, P.getZ(i) / 2.5);
    const m = new THREE.Mesh(geo, mats.cobble);
    m.receiveShadow = true;
    group.add(m);
  }
  return group;
}

// image de la carte (minimap / carte du monde)
export function buildMapImage(size = 512) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const x = c.getContext('2d');
  const img = x.createImageData(size, size), d = img.data;
  for (let py = 0; py < size; py++) for (let px = 0; px < size; px++) {
    const wx = -HALF + (px + 0.5) / size * HALF * 2, wz = -HALF + (py + 0.5) / size * HALF * 2;
    const h = heightAt(wx, wz), sp = splatAt(wx, wz), rw = roadWeightAt(wx, wz);
    let r = 30 * sp[0] + 70 * sp[1] + 85 * sp[2] + 150 * sp[3];
    let g = 58 * sp[0] + 55 * sp[1] + 85 * sp[2] + 138 * sp[3];
    let b = 52 * sp[0] + 60 * sp[1] + 105 * sp[2] + 128 * sp[3];
    const shade = 0.75 + clamp((heightAt(wx - 2, wz - 2) - h) * 0.15, -0.3, 0.35);
    r *= shade; g *= shade; b *= shade;
    if (rw < -0.5) { r = 150; g = 145; b = 160; }
    if (h < -0.3 && wx > 120) { r = 18; g = 36; b = 92; }
    const inGorge = wx > L.GORGE.w0 && wx < L.GORGE.e0 && Math.abs(wz - L.riverZ(wx)) < 6.5;
    if (inGorge) { r = 60; g = 150; b = 255; }
    const dc = Math.hypot(wx - L.CASTLE.x, wz - L.CASTLE.z);
    if (dc > L.CASTLE.rPlat + 3 && dc < L.CASTLE.rChasm - 3) { r = 8; g = 8; b = 22; }
    const k = (py * size + px) * 4;
    d[k] = r; d[k + 1] = g; d[k + 2] = b; d[k + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  return c;
}
