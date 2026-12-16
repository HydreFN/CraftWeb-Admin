// Matériaux, outils de géométrie et constructeurs de décors (maisons, tours, lanternes, arbres...)
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as TX from './textures.js';
import { mulberry32, lerp, noise2 } from './util.js';

export const UP = new THREE.Vector3(0, 1, 0);
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _s = new THREE.Vector3(), _p = new THREE.Vector3();

export function xf(geo, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e); _p.set(x, y, z); _s.set(sx, sy, sz);
  _m.compose(_p, _q, _s);
  return geo.applyMatrix4(_m);
}
export function matrixOf(x, y, z, ry = 0, s = 1, rx = 0, rz = 0) {
  _e.set(rx, ry, rz, 'YXZ'); _q.setFromEuler(_e);
  return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q.clone(), new THREE.Vector3(s, s, s));
}

// boîte posée au sol (baseY) avec UV en mètres alignés sur les faces
export function boxGeo(w, h, d, { tile = 2, tileV = 0, baseY = 0, u0 = true } = {}) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, h / 2 + baseY, 0);
  const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
  const tv = tileV || tile;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i));
    if (ny > 0.5) U.setXY(i, x / tile, z / tile);
    else if (nx > 0.5) U.setXY(i, (z + (u0 ? d / 2 : 0)) / tile, (y - baseY) / tv);
    else U.setXY(i, (x + (u0 ? w / 2 : 0)) / tile, (y - baseY) / tv);
  }
  return g;
}
// UV par projection selon la normale dominante (géométrie déjà placée)
export function projUV(g, tile = 2) {
  const P = g.attributes.position, N = g.attributes.normal;
  let U = g.attributes.uv;
  if (!U) { U = new THREE.BufferAttribute(new Float32Array(P.count * 2), 2); g.setAttribute('uv', U); }
  for (let i = 0; i < P.count; i++) {
    const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)), nz = Math.abs(N.getZ(i));
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    if (ny >= nx && ny >= nz) U.setXY(i, x / tile, z / tile);
    else if (nx >= nz) U.setXY(i, z / tile, y / tile);
    else U.setXY(i, x / tile, y / tile);
  }
  return g;
}
export function cylGeo(rt, rb, h, seg = 12, { tile = 2, baseY = 0, open = false } = {}) {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
  g.translate(0, h / 2 + baseY, 0);
  const U = g.attributes.uv;
  const circ = Math.PI * 2 * Math.max(rt, rb);
  for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * circ / tile, U.getY(i) * h / tile);
  return g;
}
export function coneGeo(r, h, seg = 12, { tile = 2, baseY = 0 } = {}) {
  const g = new THREE.ConeGeometry(r, h, seg, 3, true);
  g.translate(0, h / 2 + baseY, 0);
  const U = g.attributes.uv, slant = Math.hypot(r, h);
  for (let i = 0; i < U.count; i++) U.setXY(i, U.getX(i) * Math.PI * 2 * r / tile, U.getY(i) * slant / tile);
  return g;
}

export function taperTube(points, r0, r1, radial = 7, segs = 10) {
  const curve = new THREE.CatmullRomCurve3(points);
  const g = new THREE.TubeGeometry(curve, segs, 1, radial, false);
  const P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv;
  const len = curve.getLength();
  const c = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, rad = lerp(r0, r1, Math.pow(t, 0.9));
    curve.getPointAt(t, c);
    for (let j = 0; j <= radial; j++) {
      const k = i * (radial + 1) + j;
      P.setXYZ(k, c.x + N.getX(k) * rad, c.y + N.getY(k) * rad, c.z + N.getZ(k) * rad);
      U.setXY(k, j / radial * Math.max(1, Math.round(r0 * 6)), t * len / 1.5);
    }
  }
  return g;
}

function cleanGeo(g, keepColor = false) {
  if (g.index) g = g.toNonIndexed();
  for (const name of Object.keys(g.attributes)) if (name !== 'position' && name !== 'normal' && name !== 'uv' && !(keepColor && name === 'color')) g.deleteAttribute(name);
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  g.morphAttributes = {};
  g.clearGroups();
  return g;
}
export function mergeAll(list, keepColor = false) { return mergeGeometries(list.map((g) => cleanGeo(g, keepColor)), false); }

export class Batch {
  constructor() { this.map = new Map(); }
  add(key, geo, matrix) {
    if (matrix) geo.applyMatrix4(matrix);
    let a = this.map.get(key);
    if (!a) this.map.set(key, (a = []));
    a.push(cleanGeo(geo));
    return geo;
  }
  build(M, { castShadow = false, name = '' } = {}) {
    const group = new THREE.Group();
    group.name = name;
    for (const [key, list] of this.map) {
      if (!M[key]) { console.warn('matériau manquant', key); continue; }
      const g = mergeGeometries(list, false);
      g.computeBoundingSphere();
      const mesh = new THREE.Mesh(g, M[key]);
      mesh.castShadow = castShadow && key !== 'window' && key !== 'windowArch';
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    return group;
  }
}

// ---------- lumière de contour (rim) pour un rendu "clair de lune" ----------
export function addRim(mat, color = 0x6a7cff, power = 2.6, strength = 0.55) {
  const prev = mat.onBeforeCompile;
  mat.onBeforeCompile = (sh, r) => {
    prev && prev(sh, r);
    sh.uniforms.uRimColor = { value: new THREE.Color(color).multiplyScalar(strength) };
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform vec3 uRimColor;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        { float rimF = 1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
          totalEmissiveRadiance += uRimColor * pow(rimF, ${power.toFixed(2)}); }`);
  };
  mat.customProgramCacheKey = () => 'rim' + power + (mat.userData.key || '');
  return mat;
}

// mousse sur le dessus des rochers (instanciés ou non)
export function addMoss(mat, amount = 0.8) {
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWN;')
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        mat3 mN = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          mN = mN * mat3(instanceMatrix);
        #endif
        vWN = normalize(mN * objectNormal);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vWN;')
      .replace('#include <map_fragment>', `#include <map_fragment>
        float mossK = smoothstep(0.35, 0.8, vWN.y) * ${amount.toFixed(2)};
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.07, 0.2, 0.09) * (0.7 + 0.6 * diffuseColor.g * 3.0), mossK);`);
  };
  mat.customProgramCacheKey = () => 'moss' + amount;
  return mat;
}

// carreaux de lanterne : verre bleu lumineux, croisillons sombres
function lanternPaneTex() {
  const c = document.createElement('canvas'); c.width = c.height = 64;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(32, 34, 4, 32, 34, 40);
  g.addColorStop(0, '#a8d2ff'); g.addColorStop(0.4, '#3f82ff'); g.addColorStop(1, '#1230c8');
  x.fillStyle = g; x.fillRect(0, 0, 64, 64);
  x.fillStyle = '#060a1c';
  x.fillRect(0, 0, 64, 5); x.fillRect(0, 59, 64, 5); x.fillRect(0, 0, 5, 64); x.fillRect(59, 0, 5, 64);
  x.fillRect(30, 0, 4, 64); x.fillRect(0, 30, 64, 4);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// temps partagé des effets de matériaux (mis à jour par le moteur)
export const MAT_TIME = { value: 0 };
// reflets magiques qui ondulent sur les pavés (chaussée bleue des photos)
export function addCaustics(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uMatTime = MAT_TIME;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vCW;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvCW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vCW; uniform float uMatTime;
        float cH(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
        float cN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(cH(i), cH(i + vec2(1.0, 0.0)), f.x), mix(cH(i + vec2(0.0, 1.0)), cH(i + 1.0), f.x), f.y); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {
          vec2 cp = vCW.xz * 0.62; float ct = uMatTime;
          vec2 w = vec2(cN(cp * 0.6 + ct * 0.11), cN(cp * 0.6 - ct * 0.09 + 7.3)) - 0.5;
          float a = cN(cp + w * 2.2 + vec2(ct * 0.16, -ct * 0.1));
          float b = cN(cp * 1.9 - w * 1.6 + vec2(-ct * 0.2, ct * 0.13) + 3.1);
          float c1 = pow(clamp(1.0 - abs(a * 2.0 - 1.0) * 1.05, 0.0, 1.0), 3.2);
          float c2 = pow(clamp(1.0 - abs(b * 2.0 - 1.0) * 1.05, 0.0, 1.0), 5.0);
          float blot = smoothstep(0.42, 0.8, cN(cp * 0.35 + w + ct * 0.04));
          float dark = smoothstep(0.55, 0.25, cN(cp * 0.5 - w * 0.8 + 11.0));
          float k = (c1 * 0.75 + c2 * 0.6) * (0.55 + blot * 0.9);
          totalEmissiveRadiance += vec3(0.08, 0.3, 1.3) * k * 1.05 + vec3(0.5, 0.75, 1.4) * c2 * c1 * blot * 0.7;
          totalEmissiveRadiance *= 1.0 - dark * 0.7;
          diffuseColor.rgb *= 1.0 - dark * 0.7;
        }`);
  };
  mat.customProgramCacheKey = () => 'caustic';
  return mat;
}

// ---------- génération des textures + matériaux ----------
export function makeAll(renderer, progress) {
  TX.setAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
  const T = {};
  const steps = [
    () => { T.cobble = TX.cobbleTex({ seed: 1, tint: [0.52, 0.54, 0.64], jointMoss: 0.9 }); },
    () => { T.cobbleBlue = TX.cobbleTex({ seed: 31, cells: 8, tint: [0.32, 0.42, 0.85], moss: 0.15, wet: 1 }); },
    () => { T.stone = TX.bricksTex({ seed: 2, tint: [0.52, 0.53, 0.6] }); },
    () => { T.castle = TX.bricksTex({ seed: 22, rows: 10, tint: [0.42, 0.47, 0.66], moss: 0.15, varA: 0.35 }); },
    () => { T.bridge = TX.bricksTex({ seed: 23, rows: 7, tint: [0.36, 0.37, 0.4], moss: 0.55, mortar: [0.06, 0.07, 0.07] }); },
    () => { T.hamlet = TX.bricksTex({ seed: 24, rows: 9, tint: [0.56, 0.56, 0.62], mortar: [0.16, 0.16, 0.18], moss: 0.3, varA: 0.6, minW: 0.1, maxW: 0.22 }); },
    () => { T.lhStone = TX.bricksTex({ seed: 25, rows: 9, tint: [0.5, 0.45, 0.5], moss: 0.25, varA: 0.55 }); },
    () => { T.timber = TX.timberTex({ seed: 3 }); },
    () => { T.shingle = TX.shingleTex({ seed: 4 }); T.slate = TX.shingleTex({ seed: 41, rows: 18, tint: [0.16, 0.18, 0.27], moss: 0.08, slate: true }); },
    () => { T.planks = TX.planksTex({ seed: 5 }); T.bark = TX.barkTex({ seed: 6 }); },
    () => { T.grass = TX.groundTex('grass', { seed: 7 }); T.dirt = TX.groundTex('dirt', { seed: 8 }); },
    () => { T.rock = TX.groundTex('rock', { seed: 9, size: 512 }); T.sand = TX.groundTex('sand', { seed: 10 }); },
    () => {
      T.window = TX.windowTex({}); T.windowArch = TX.windowTex({ arched: true }); T.windowBlue = TX.windowTex({ arched: true, warm: false });
      T.glow = TX.glowTex(64); T.mush = TX.mushroomTex(); T.grassBlade = TX.grassBladeTex('grass'); T.fern = TX.grassBladeTex('fern', 4);
      T.noise = TX.noiseTex(); T.banner = TX.bannerTex(); T.grid = TX.gridTex();
      T.stripeA = TX.stripeTex('#7a1f2b', '#d8c7a0'); T.stripeB = TX.stripeTex('#1f3f7a', '#d8c7a0');
      T.hat = TX.mottledTex([0.13, 0.15, 0.48], 14, 0.9); T.robe = TX.mottledTex([0.1, 0.12, 0.38], 16, 0.6);
      T.beard = TX.strandTex([0.86, 0.86, 0.98]); T.moss = TX.mottledTex([0.12, 0.2, 0.12], 18, 0.8);
    },
  ];
  return { T, steps };
}

export function makeMaterials(T) {
  const v2 = (a) => new THREE.Vector2(a, a);
  const std = (o) => new THREE.MeshStandardMaterial(o);
  const M = {
    cobble: std({ map: T.cobble.map, normalMap: T.cobble.normalMap, normalScale: v2(1.5), roughness: 0.5, metalness: 0.05, envMapIntensity: 1.3 }),
    cobbleBlue: std({ map: T.cobbleBlue.map, normalMap: T.cobbleBlue.normalMap, normalScale: v2(1.6), roughness: 0.3, metalness: 0.2, envMapIntensity: 1.2, emissive: 0x0a1a60, emissiveIntensity: 0.12 }),
    stone: std({ map: T.stone.map, normalMap: T.stone.normalMap, normalScale: v2(1.3), roughness: 0.75 }),
    stoneFound: std({ map: T.stone.map, normalMap: T.stone.normalMap, roughness: 0.8, color: 0x8a8a96 }),
    castle: std({ map: T.castle.map, normalMap: T.castle.normalMap, normalScale: v2(1.2), roughness: 0.7, color: 0xb8c4ff }),
    bridge: std({ map: T.bridge.map, normalMap: T.bridge.normalMap, normalScale: v2(1.5), roughness: 0.85 }),
    hamlet: std({ map: T.hamlet.map, normalMap: T.hamlet.normalMap, normalScale: v2(1.5), roughness: 0.75 }),
    lhStone: std({ map: T.lhStone.map, normalMap: T.lhStone.normalMap, normalScale: v2(1.4), roughness: 0.75 }),
    plaster: std({ map: T.timber.map, normalMap: T.timber.normalMap, roughness: 0.85 }),
    beam: std({ map: T.planks.map, color: 0x4a3020, roughness: 0.85 }),
    wood: std({ map: T.planks.map, normalMap: T.planks.normalMap, color: 0xa08060, roughness: 0.8 }),
    door: std({ map: T.planks.map, normalMap: T.planks.normalMap, color: 0x6a4a35, roughness: 0.75 }),
    roof: std({ map: T.shingle.map, normalMap: T.shingle.normalMap, normalScale: v2(1.4), roughness: 0.8 }),
    slate: std({ map: T.slate.map, normalMap: T.slate.normalMap, normalScale: v2(1.2), roughness: 0.5, metalness: 0.15, color: 0xc8d0ff }),
    window: std({ color: 0x000000, emissive: 0xffffff, emissiveMap: T.window, emissiveIntensity: 2.4, roughness: 1 }),
    windowArch: std({ map: T.windowArch, color: 0x000000, emissive: 0xffffff, emissiveMap: T.windowArch, emissiveIntensity: 2.6, alphaTest: 0.5, roughness: 1 }),
    windowBlue: std({ map: T.windowBlue, color: 0x000000, emissive: 0xffffff, emissiveMap: T.windowBlue, emissiveIntensity: 2.2, alphaTest: 0.5 }),
    windowDark: std({ color: 0x0b0d1c, roughness: 0.15, metalness: 0.7, envMapIntensity: 2 }),
    glassWarm: std({ color: 0x000000, emissive: 0xffb04a, emissiveIntensity: 3.4 }),
    glassBlue: std({ color: 0x000000, emissive: 0x4a86ff, emissiveIntensity: 2.6 }),
    glassGreen: std({ color: 0x000000, emissive: 0x3cff8a, emissiveIntensity: 4 }),
    fire: std({ color: 0x000000, emissive: 0xff6a1a, emissiveIntensity: 5 }),
    ember: std({ color: 0x000000, emissive: 0xff5a10, emissiveIntensity: 3 }),
    iron: std({ color: 0x24252c, roughness: 0.45, metalness: 0.85, envMapIntensity: 1.5 }),
    gold: std({ color: 0xd8a640, roughness: 0.35, metalness: 1.0 }),
    bark: std({ map: T.bark.map, normalMap: T.bark.normalMap, normalScale: v2(1.6), roughness: 0.9, color: 0x9a8a80 }),
    pine: std({ color: 0x163a30, roughness: 0.85, flatShading: true }),
    leaves: std({ color: 0x1c3a44, roughness: 0.85, flatShading: true }),
    leavesDark: std({ color: 0x14302a, roughness: 0.9, flatShading: true }),
    rock: addMoss(std({ map: T.rock.map, normalMap: T.rock.normalMap, normalScale: v2(1.4), roughness: 0.85, color: 0xb0aab8 }), 0.85),
    rockBare: std({ map: T.rock.map, normalMap: T.rock.normalMap, roughness: 0.85, color: 0x9a96a8 }),
    straw: std({ color: 0xb89a58, roughness: 0.95, map: T.bark.map }),
    hay: std({ color: 0xc4a460, roughness: 1 }),
    clothRed: std({ map: T.stripeA, roughness: 0.9, side: THREE.DoubleSide }),
    clothBlue: std({ map: T.stripeB, roughness: 0.9, side: THREE.DoubleSide }),
    banner: std({ map: T.banner, roughness: 0.9, side: THREE.DoubleSide, alphaTest: 0.5 }),
    grid: std({ map: T.grid, transparent: false, alphaTest: 0.5, metalness: 0.7, roughness: 0.5, side: THREE.DoubleSide }),
    dark: std({ color: 0x020205, roughness: 1 }),
    water: std({ color: 0x0a1a40, roughness: 0.1, metalness: 0.3, emissive: 0x0a2a80, emissiveIntensity: 0.6 }),
    mushStem: std({ color: 0xd8d2c8, roughness: 0.6, emissive: 0x3a2f55, emissiveIntensity: 0.8 }),
    apple: std({ color: 0x8a1a1a, roughness: 0.5 }),
    cloth: std({ color: 0x5a4a6a, roughness: 0.9 }),
    bone: std({ color: 0xd8d0c0, roughness: 0.7 }),
    rune: std({ color: 0x101018, emissive: 0x58b8ff, emissiveIntensity: 2.5 }),
  };
  const mushCols = { purple: 0x9a4dff, blue: 0x2f7dff, pink: 0xff4fb0, green: 0x2dff8a };
  for (const [k, c] of Object.entries(mushCols)) {
    const col = new THREE.Color(c);
    M['mush_' + k] = std({ map: T.mush.map, color: col, emissive: col.clone().lerp(new THREE.Color(1, 1, 1), 0.25), emissiveMap: T.mush.emissive, emissiveIntensity: 2.2, roughness: 0.4 });
  }
  // lanterne bleue à petits carreaux (chaussée de la citadelle)
  M.lanternBlue = std({ color: 0x000000, emissive: 0xffffff, emissiveMap: lanternPaneTex(), emissiveIntensity: 1.25, roughness: 0.3 });
  addCaustics(M.cobbleBlue);
  // détails : fleurs, pots, cordes, linge, flaques, marché
  M.flowerA = std({ color: 0xff5c9a, roughness: 0.7, emissive: 0x5a0a28, emissiveIntensity: 0.7 });
  M.flowerB = std({ color: 0xffd24a, roughness: 0.7, emissive: 0x4a3000, emissiveIntensity: 0.6 });
  M.flowerC = std({ color: 0xc8b8ff, roughness: 0.7, emissive: 0x2a1a5a, emissiveIntensity: 0.6 });
  M.terracotta = std({ color: 0x8a4a2e, roughness: 0.85 });
  M.rope = std({ color: 0x3a2c20, roughness: 0.9 });
  M.linen = std({ color: 0xd8d2c4, roughness: 0.9, side: THREE.DoubleSide });
  M.puddle = std({ color: 0x04060c, roughness: 0.12, metalness: 0.0, envMapIntensity: 2.4 });
  M.pumpkin = std({ color: 0xd8641c, roughness: 0.6 });
  M.cabbage = std({ color: 0x4a7a3a, roughness: 0.8 });
  M.sack = std({ color: 0x7a6a4e, roughness: 0.95 });
  M.grass = new THREE.MeshStandardMaterial({ map: T.grassBlade, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.9, color: 0x9ab0a0 });
  M.fern = new THREE.MeshStandardMaterial({ map: T.fern, alphaTest: 0.45, side: THREE.DoubleSide, roughness: 0.9, color: 0x8aa890 });
  for (const k of ['pine', 'leaves', 'leavesDark']) addRim(M[k], 0x3a5cff, 2.2, 0.22);
  M.pine.vertexColors = true;
  for (const k of ['stone', 'castle', 'plaster', 'roof', 'slate', 'hamlet', 'lhStone', 'bridge']) { M[k].userData.key = k; addRim(M[k], 0x5060ff, 3.0, 0.18); }
  return M;
}

// ---------- registre du monde ----------
export const W = { colliders: [], surfaces: [], lights: [], glows: [], smokes: [], fires: [], sounds: [], anim: [], lamps: [] };
const CELL = 12, GN = Math.ceil(520 / CELL) + 2;
const grid = new Map();
function gridAdd(c, x0, z0, x1, z1) {
  for (let i = Math.floor((x0 + 260) / CELL); i <= Math.floor((x1 + 260) / CELL); i++)
    for (let j = Math.floor((z0 + 260) / CELL); j <= Math.floor((z1 + 260) / CELL); j++) {
      const k = j * GN + i;
      if (!grid.has(k)) grid.set(k, []);
      grid.get(k).push(c);
    }
}
export function addCircle(x, z, r, opt = {}) {
  const c = { t: 'c', x, z, r, ...opt };
  W.colliders.push(c); gridAdd(c, x - r, z - r, x + r, z + r);
  return c;
}
export function addBox(x, z, hx, hz, ry = 0, opt = {}) {
  const c = { t: 'b', x, z, hx, hz, c: Math.cos(ry), s: Math.sin(ry), ...opt };
  const R = Math.hypot(hx, hz);
  W.colliders.push(c); gridAdd(c, x - R, z - R, x + R, z + R);
  return c;
}
export function removeCollider(c) { c.dead = true; }
// feuillage des arbres : n'arrête pas le héros, seulement la caméra
export function addCanopy(x, z, r, y0, y1, cone = false) {
  const c = { t: 'canopy', x, z, r, y0, y1, cone };
  gridAdd(c, x - r, z - r, x + r, z + r);
  return c;
}
export function canopyAt(x, y, z) {
  for (const c of nearColliders(x, z)) {
    if (c.t !== 'canopy' || y < c.y0 || y > c.y1) continue;
    const rr = c.cone ? c.r * (1 - (y - c.y0) / (c.y1 - c.y0)) + 0.5 : c.r;
    if (Math.hypot(x - c.x, z - c.z) < rr) return true;
  }
  return false;
}
export function nearColliders(x, z) {
  const i = Math.floor((x + 260) / CELL), j = Math.floor((z + 260) / CELL);
  return grid.get(j * GN + i) || [];
}
// repousse un cercle (px,pz,r) hors des obstacles
export function collide(p, r, y = 0) {
  for (let iter = 0; iter < 2; iter++) {
    const list = nearColliders(p.x, p.z);
    const cave = y < -60;
    for (const c of list) {
      if (c.dead || c.t === 'canopy' || cave !== !!c.cave) continue;
      if (c.ymax !== undefined && y > c.ymax) continue;
      if (c.ymin !== undefined && y < c.ymin) continue;
      if (c.t === 'c') {
        const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + r;
        if (d < m && d > 1e-5) { p.x = c.x + dx / d * m; p.z = c.z + dz / d * m; }
      } else {
        const dx = p.x - c.x, dz = p.z - c.z;
        const lx = dx * c.c - dz * c.s, lz = dx * c.s + dz * c.c;
        const qx = Math.max(-c.hx, Math.min(c.hx, lx)), qz = Math.max(-c.hz, Math.min(c.hz, lz));
        let ox = lx - qx, oz = lz - qz, d = Math.hypot(ox, oz);
        let nlx = lx, nlz = lz;
        if (d < 1e-5) {
          const px = c.hx - Math.abs(lx), pz = c.hz - Math.abs(lz);
          if (px < pz) nlx = Math.sign(lx || 1) * (c.hx + r); else nlz = Math.sign(lz || 1) * (c.hz + r);
        } else if (d < r) {
          nlx = qx + ox / d * r; nlz = qz + oz / d * r;
        } else continue;
        p.x = c.x + nlx * c.c + nlz * c.s;
        p.z = c.z - nlx * c.s + nlz * c.c;
      }
    }
  }
  return p;
}
// test de segment (caméra / projectiles) contre les boîtes et cercles hauts
export function segmentBlocked(ax, az, bx, bz, y) {
  const steps = Math.ceil(Math.hypot(bx - ax, bz - az) / 1.0);
  for (let s = 1; s <= steps; s++) {
    const t = s / steps, x = lerp(ax, bx, t), z = lerp(az, bz, t);
    for (const c of nearColliders(x, z)) {
      if (c.dead || c.low || c.t === 'canopy' || (y < -60) !== !!c.cave) continue;
      if (c.ymax !== undefined && y > c.ymax) continue;
      if (c.ymin !== undefined && y < c.ymin) continue;
      if (c.t === 'c') { if (Math.hypot(x - c.x, z - c.z) < c.r) return t; }
      else {
        const dx = x - c.x, dz = z - c.z, lx = dx * c.c - dz * c.s, lz = dx * c.s + dz * c.c;
        if (Math.abs(lx) < c.hx && Math.abs(lz) < c.hz) return t;
      }
    }
  }
  return 1;
}
export function addSurface(x, z, hx, hz, ry, y0, y1 = y0, mat = 'stone') {
  W.surfaces.push({ x, z, hx, hz, c: Math.cos(ry), s: Math.sin(ry), y0, y1, mat });
}
export function surfaceAt(x, z, footY) {
  let best = null;
  for (const s of W.surfaces) {
    const dx = x - s.x, dz = z - s.z, lx = dx * s.c - dz * s.s, lz = dx * s.s + dz * s.c;
    if (Math.abs(lx) <= s.hx && Math.abs(lz) <= s.hz) {
      const y = lerp(s.y0, s.y1, (lz + s.hz) / (2 * s.hz));
      if (footY >= y - 1.6 && (!best || y > best.y)) best = { y, mat: s.mat };
    }
  }
  return best;
}
export function addLight(x, y, z, color, intensity = 6, range = 12, flicker = 0.15, prio = 1) {
  const l = { x, y, z, color: new THREE.Color(color), intensity, range, flicker, prio, phase: Math.random() * 100, on: true };
  W.lights.push(l);
  return l;
}
export function addGlow(x, y, z, size, color, strength = 1) { W.glows.push({ x, y, z, size, color: new THREE.Color(color).multiplyScalar(strength) }); }

// ---------- MAISON A COLOMBAGES ----------
export function house(B, o) {
  const r = mulberry32(o.seed || 1);
  const T = matrixOf(o.x, o.y, o.z, o.ry);
  const add = (k, g) => B.add(k, g, T);
  const W0 = o.w, D0 = o.d, floors = o.floors || 2;
  const stone = o.style === 'stone';
  const wallKey = stone ? (o.stoneKey || 'hamlet') : 'plaster';
  const gfH = 3.3, fH = 3.0;
  add('stoneFound', boxGeo(W0 + 0.5, 0.7, D0 + 0.5, { tile: 2, baseY: -0.45 }));
  add(stone || o.stoneBase ? (stone ? wallKey : 'stone') : 'plaster', boxGeo(W0, gfH, D0, { tile: stone || o.stoneBase ? 2.6 : 3, tileV: stone || o.stoneBase ? 2.6 : gfH }));
  let y = gfH, ow = W0, od = D0;
  const floorsY = [{ y: 0, w: W0, d: D0 }];
  for (let f = 1; f < floors; f++) {
    if (!stone) od += 0.7;
    add('beam', boxGeo(ow + 0.12, 0.3, od + 0.12, { baseY: y - 0.08 }));
    add(wallKey, boxGeo(ow, fH, od, { tile: stone ? 2.6 : 3, tileV: stone ? 2.6 : fH, baseY: y }));
    if (!stone) for (const sx of [-1, 1]) for (const sz of [-1, 1]) add('beam', boxGeo(0.28, fH, 0.28, { baseY: y }).translate(sx * (ow / 2 - 0.1), 0, sz * (od / 2 - 0.1)));
    floorsY.push({ y, w: ow, d: od });
    y += fH;
  }
  // toit
  const front = o.gable === 'front';
  const ridgeLen = (front ? od : ow) + 0.8, span = (front ? ow : od) + 1.0;
  const hs = span / 2, pitch = o.pitch || 0.92;
  const rise = hs * Math.tan(pitch), slabL = hs / Math.cos(pitch) + 0.12;
  const roofParts = [];
  const slab = boxGeo(ridgeLen, 0.24, slabL, { tile: 2.2 });
  slab.translate(0, -0.12, 0);
  const back = slab.clone();
  xf(back, 0, 0, 0, 0, -pitch);
  back.translate(0, y + rise / 2 + 0.04, -hs / 2);
  const frontS = back.clone().rotateY(Math.PI);
  roofParts.push(['roof', back], ['roof', frontS]);
  const tri = new THREE.Shape([new THREE.Vector2(-(span - 1.0) / 2, 0), new THREE.Vector2((span - 1.0) / 2, 0), new THREE.Vector2(0, rise * (span - 1.0) / span)]);
  const gab = new THREE.ExtrudeGeometry(tri, { depth: ridgeLen - 0.8, bevelEnabled: false });
  gab.rotateY(Math.PI / 2);
  gab.translate(-(ridgeLen - 0.8) / 2, y, 0);
  projUV(gab, 3);
  roofParts.push([stone ? wallKey : 'plaster', gab]);
  // faîtage
  roofParts.push(['beam', boxGeo(ridgeLen + 0.1, 0.22, 0.3, { baseY: y + rise - 0.05 })]);
  for (const [k, g] of roofParts) { if (front) g.rotateY(Math.PI / 2); add(k, g); }
  // cheminée
  if (o.chimney !== false && r() < 0.75) {
    const cx = (r() - 0.5) * (front ? ow * 0.4 : ridgeLen * 0.5), cz = (front ? 0 : -hs * 0.35);
    const ch = boxGeo(0.9, rise + 1.6, 0.9, { tile: 1.6, baseY: y + rise * 0.3 });
    if (front) ch.translate(cz, 0, cx); else ch.translate(cx, 0, cz);
    add('stone', ch);
    const v = new THREE.Vector3(front ? cz : cx, y + rise * 1.3 + 1.7, front ? cx : cz).applyMatrix4(T);
    W.smokes.push({ x: v.x, y: v.y, z: v.z });
  }
  // fenêtres et porte
  const lit = o.lit ?? 0.75;
  const wins = [];
  const NRM = [[0, 0, 1], [0, 0, -1], [1, 0, 0], [-1, 0, 0]];
  floorsY.forEach((fl, fi) => {
    for (let fIdx = 0; fIdx < 4; fIdx++) {
      const L = fIdx < 2 ? fl.w : fl.d;
      const half = fIdx < 2 ? fl.d / 2 : fl.w / 2;
      const count = Math.max(1, Math.floor(L / (fIdx < 2 ? 2.7 : 3.2)));
      for (let k = 0; k < count; k++) {
        const along = -L / 2 + (k + 0.5) * L / count;
        if (fi === 0 && fIdx === 0 && Math.abs(along - (o.doorX || 0)) < 1.3) continue;
        if (fIdx === 1 && r() < 0.4) continue;
        if (fIdx >= 2 && r() < 0.35) continue;
        const wy = fl.y + (fi === 0 ? 1.15 : 0.95);
        wins.push({ fIdx, along, wy, half, isLit: r() < lit, shutter: r() < 0.45, big: fi > 0 && r() < 0.3 });
      }
    }
  });
  for (const w of wins) {
    const n = NRM[w.fIdx];
    const ww = w.big ? 1.1 : 0.85, wh = w.big ? 1.35 : 1.15;
    const ry = Math.atan2(n[0], n[2]);
    const px = n[0] !== 0 ? n[0] * (w.half + 0.04) : w.along;
    const pz = n[2] !== 0 ? n[2] * (w.half + 0.04) : w.along;
    const M2 = matrixOf(px, w.wy, pz, ry);
    const pane = new THREE.PlaneGeometry(ww, wh); pane.translate(0, wh / 2, 0);
    add(w.isLit ? 'window' : 'windowDark', pane.applyMatrix4(M2));
    const fr = [boxGeo(ww + 0.24, 0.14, 0.14, { baseY: -0.12 }), boxGeo(ww + 0.24, 0.12, 0.12, { baseY: wh }), boxGeo(0.12, wh, 0.12).translate(-ww / 2 - 0.06, 0, 0), boxGeo(0.12, wh, 0.12).translate(ww / 2 + 0.06, 0, 0)];
    fr[0].translate(0, 0, 0.08);
    for (const g of fr) add('beam', g.applyMatrix4(M2));
    // jardinière fleurie (maisons à colombages)
    if (!stone && w.wy < 7 && r() < 0.38) {
      add('wood', boxGeo(ww + 0.34, 0.26, 0.3, { tile: 1, baseY: -0.42 }).translate(0, 0, 0.2).applyMatrix4(M2));
      const fk = ['flowerA', 'flowerB', 'flowerC'][Math.floor(r() * 3)];
      const n = 4 + Math.floor(r() * 3);
      for (let i = 0; i < n; i++) {
        const fx = -ww / 2 + (i + 0.5) * ww / n, fy = -0.13 + r() * 0.06;
        add('leavesDark', new THREE.IcosahedronGeometry(0.11, 0).translate(fx, fy - 0.03, 0.22).applyMatrix4(M2));
        add(fk, new THREE.IcosahedronGeometry(0.065, 0).translate(fx + (r() - 0.5) * 0.1, fy + 0.07, 0.26 + (r() - 0.5) * 0.08).applyMatrix4(M2));
      }
    }
    if (w.shutter) {
      for (const sd of [-1, 1]) {
        const sh = boxGeo(ww * 0.55, wh, 0.06, { tile: 1 });
        sh.translate(sd * ww * 0.27, 0, 0);
        xf(sh, sd * (ww / 2 + 0.06), 0, 0.03, sd * 1.9);
        add('door', sh.applyMatrix4(M2));
      }
    }
    if (w.isLit && w.fIdx === 0 && r() < 0.5) {
      const v = new THREE.Vector3(px, w.wy + wh / 2, pz + 1.2).applyMatrix4(T);
      W.lights.push({ x: v.x, y: v.y, z: v.z, color: new THREE.Color(0xffa64d), intensity: 2.2, range: 7, flicker: 0.05, prio: 0.6, phase: Math.random() * 9, on: true });
    }
  }
  // porte
  const dx = o.doorX || 0;
  add('door', boxGeo(1.3, 2.3, 0.14, { tile: 1.3 }).translate(dx, 0, D0 / 2 + 0.02));
  add('stone', boxGeo(1.8, 0.3, 0.3, { tile: 1 }).translate(dx, 2.3, D0 / 2 + 0.08));
  add('stoneFound', boxGeo(1.8, 0.22, 0.7, { tile: 1 }).translate(dx, 0, D0 / 2 + 0.3));
  add('iron', boxGeo(0.9, 0.06, 0.04).translate(dx - 0.1, 0.6, D0 / 2 + 0.1));
  add('iron', boxGeo(0.9, 0.06, 0.04).translate(dx - 0.1, 1.7, D0 / 2 + 0.1));
  if (o.lantern !== false && r() < (o.lanternP ?? 0.6)) wallLantern(B, T, dx + 1.1, 2.5, D0 / 2 + 0.05, o.lanternColor || 'warm');
  for (const sd of [-1, 1]) {
    if (r() > 0.42) continue;
    const px = dx + sd * 1.25, pz = D0 / 2 + 0.38, s = 0.8 + r() * 0.5;
    add('terracotta', cylGeo(0.2 * s, 0.15 * s, 0.38 * s, 8).translate(px, 0, pz));
    add('leavesDark', new THREE.IcosahedronGeometry(0.27 * s, 0).scale(1, 1.15, 1).translate(px, 0.52 * s, pz));
    if (r() < 0.6) add(['flowerA', 'flowerB', 'flowerC'][Math.floor(r() * 3)], new THREE.IcosahedronGeometry(0.08 * s, 0).translate(px + 0.1, 0.72 * s, pz + 0.08));
  }
  // collision (rez-de-chaussée)
  const c = new THREE.Vector3(0, 0, 0).applyMatrix4(T);
  addBox(c.x, c.z, W0 / 2 + 0.1, D0 / 2 + 0.1, o.ry);
  return { T, top: y + rise };
}

export function wallLantern(B, T, x, y, z, color = 'warm') {
  const glass = color === 'blue' ? 'glassBlue' : color === 'green' ? 'glassGreen' : 'glassWarm';
  const M2 = new THREE.Matrix4().makeTranslation(x, y, z);
  if (T) M2.premultiply(T);
  B.add('iron', boxGeo(0.06, 0.06, 0.5).translate(0, 0.35, 0.25), M2);
  B.add('iron', boxGeo(0.34, 0.05, 0.34).translate(0, -0.2, 0.5), M2);
  B.add(glass, boxGeo(0.26, 0.38, 0.26).translate(0, -0.15, 0.5), M2);
  B.add('iron', coneGeo(0.26, 0.22, 4).rotateY(Math.PI / 4).translate(0, 0.22, 0.5), M2);
  const v = new THREE.Vector3(0, 0, 0.5).applyMatrix4(M2);
  const col = color === 'blue' ? 0x4a86ff : color === 'green' ? 0x3cff8a : 0xffa040;
  addLight(v.x, v.y, v.z, col, color === 'warm' ? 5 : 6, 10, color === 'warm' ? 0.18 : 0.05, 1.2);
  addGlow(v.x, null, v.z, 6, col, 0.5);
}

// ---------- TOUR RONDE ----------
export function roundTower(B, o) {
  const { x, y, z, r, h } = o;
  const T = matrixOf(x, y, z, o.ry || 0);
  const add = (k, g) => B.add(k, g, T);
  const rnd = mulberry32(o.seed || 7);
  const top = r * (1 - (o.taper || 0));
  add(o.mat || 'stone', cylGeo(top, r, h, o.seg || 18, { tile: 2.4, open: true, baseY: -0.5 }));
  add(o.mat || 'stone', cylGeo(r + 0.15, r + 0.25, 0.8, o.seg || 18, { tile: 1.5, baseY: -0.5 }));
  add(o.mat || 'stone', cylGeo(top + 0.35, top + 0.2, 0.7, o.seg || 18, { tile: 1.2, baseY: h - 1.2 }));
  if (o.crenel) {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2;
      add(o.mat || 'stone', boxGeo(0.7, 0.9, 0.5, { tile: 1 }).translate(0, h - 0.5, top + 0.2).rotateY(a));
    }
    add(o.mat || 'stone', cylGeo(top + 0.3, top + 0.3, 0.25, o.seg || 18, { baseY: h - 0.6 }));
  }
  if (o.roofH) {
    const rr = o.roofR || top + 0.8;
    add(o.roofMat || 'slate', coneGeo(rr, o.roofH, o.seg || 18, { tile: 2, baseY: h - 0.5 }));
    add('iron', coneGeo(0.12, 1.6, 6, { baseY: h - 0.5 + o.roofH - 0.2 }));
    const sp = new THREE.SphereGeometry(0.16, 8, 6); sp.translate(0, h - 0.5 + o.roofH + 0.6, 0);
    add('gold', sp);
  }
  if (o.grid) {
    // rangées de fenêtres tout autour (tours de la citadelle)
    const rows = Math.max(1, Math.floor((h - 4) / 3.4)), cols = o.grid;
    for (let j = 0; j < rows; j++) for (let c = 0; c < cols; c++) {
      const a = (o.winA ?? 0) + (c / cols) * Math.PI * 2 + (j % 2) * (Math.PI / cols) + (rnd() - 0.5) * 0.12;
      const wy = 2.4 + j * 3.4;
      const rad = lerp(r, top, wy / h) + 0.04;
      const pane = new THREE.PlaneGeometry(0.62, 1.15); pane.translate(0, 0.58, 0);
      const M2 = matrixOf(Math.sin(a) * rad, wy, Math.cos(a) * rad, a);
      add(rnd() < (o.lit ?? 0.8) ? 'windowArch' : 'windowDark', pane.applyMatrix4(M2));
      add('stone', boxGeo(0.82, 0.13, 0.22).translate(0, -0.05, 0.05).applyMatrix4(M2));
    }
  }
  const nw = o.grid ? 0 : (o.windows ?? 5);
  for (let i = 0; i < nw; i++) {
    const a = (o.winA ?? 0) + (i * 2.4) + rnd() * 0.5;
    const wy = 2.5 + (i / Math.max(1, nw - 1)) * (h - 5) + rnd();
    const rad = lerp(r, top, wy / h) + 0.04;
    const pane = new THREE.PlaneGeometry(0.75, 1.3); pane.translate(0, 0.65, 0);
    const M2 = matrixOf(Math.sin(a) * rad, wy, Math.cos(a) * rad, a);
    add(rnd() < (o.lit ?? 0.8) ? (o.blueWin ? 'windowBlue' : 'windowArch') : 'windowDark', pane.applyMatrix4(M2));
    add('stone', boxGeo(1.0, 0.15, 0.25).translate(0, -0.05, 0.05).applyMatrix4(M2));
  }
  if (o.door !== undefined) {
    const a = o.door, M2 = matrixOf(Math.sin(a) * (r + 0.02), 0, Math.cos(a) * (r + 0.02), a);
    const arch = new THREE.Shape();
    arch.moveTo(-0.75, 0); arch.lineTo(-0.75, 1.8); arch.absarc(0, 1.8, 0.75, Math.PI, 0, true); arch.lineTo(0.75, 0); arch.closePath();
    const dg = new THREE.ShapeGeometry(arch, 8); projUV(dg, 1.3);
    add('door', dg.applyMatrix4(M2));
    add('stone', boxGeo(1.9, 0.25, 0.4).translate(0, 2.55, 0.05).applyMatrix4(M2));
  }
  const c = new THREE.Vector3().applyMatrix4(T);
  addCircle(c.x, c.z, r + 0.2);
  return T;
}

// ---------- LAMPADAIRE ----------
export function lampPost(B, x, y, z, { color = 'warm', h = 3.3, ry = 0, arm = true } = {}) {
  const T = matrixOf(x, y, z, ry);
  B.add('stone', boxGeo(0.5, 0.4, 0.5, { tile: 1 }), T.clone());
  B.add('iron', cylGeo(0.07, 0.1, h, 6), T.clone());
  const glass = color === 'blue' ? 'glassBlue' : color === 'green' ? 'glassGreen' : 'glassWarm';
  const lx = arm ? 0.55 : 0, ly = h - (arm ? 0.15 : -0.25);
  if (arm) {
    B.add('iron', boxGeo(0.7, 0.06, 0.06).translate(0.3, h - 0.1, 0), T.clone());
    B.add('iron', boxGeo(0.04, 0.3, 0.04).translate(lx, h - 0.3, 0), T.clone());
  }
  B.add('iron', boxGeo(0.38, 0.05, 0.38).translate(lx, ly - 0.55, 0), T.clone());
  B.add(glass, boxGeo(0.3, 0.42, 0.3).translate(lx, ly - 0.5, 0), T.clone());
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) B.add('iron', boxGeo(0.035, 0.44, 0.035).translate(lx + sx * 0.16, ly - 0.51, sz * 0.16), T.clone());
  B.add('iron', coneGeo(0.3, 0.28, 4).rotateY(Math.PI / 4).translate(lx, ly - 0.08, 0), T.clone());
  const v = new THREE.Vector3(lx, ly - 0.3, 0).applyMatrix4(T);
  const col = color === 'blue' ? 0x4f8cff : color === 'green' ? 0x3cff7a : 0xffa244;
  W.lamps.push({ x: v.x, y: v.y, z: v.z, gy: y, color });
  addLight(v.x, v.y, v.z, col, color === 'warm' ? 6.5 : 7, 13, color === 'warm' ? 0.2 : 0.05, 1.4);
  addGlow(v.x, y, v.z, 9, col, 0.55);
  addCircle(x, z, 0.3);
}

// ---------- ARBRES ----------
function jitter(g, amt, seed) {
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const n = noise2(x * 1.7 + seed, z * 1.7 + y * 0.7, seed) - 0.5;
    P.setXYZ(i, x * (1 + n * amt), y + n * amt * 0.5, z * (1 + n * amt));
  }
  g.computeVertexNormals();
  return g;
}
export function pineGeos(seed = 1) {
  const trunk = cylGeo(0.14, 0.3, 3.4, 6, { tile: 1.5 });
  const parts = [];
  const N = 7, seg = 10;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const r = lerp(2.9, 0.45, t), h = lerp(2.3, 1.5, t), y = 1.3 + i * 0.92;
    const c = new THREE.ConeGeometry(r, h, seg, 1, false).toNonIndexed();
    const P = c.attributes.position, col = new Float32Array(P.count * 3);
    for (let k = 0; k < P.count; k++) {
      let px = P.getX(k), py = P.getY(k), pz = P.getZ(k);
      const rad = Math.hypot(px, pz);
      if (py < -h / 2 + 1e-3 && rad > 1e-3) {
        const idx = Math.round(Math.atan2(pz, px) / (Math.PI * 2 / seg));
        const jag = ((idx + i) & 1) ? 0.78 : 1.12;
        px *= jag; pz *= jag; py -= 0.35 * jag;
        P.setXYZ(k, px, py, pz);
      }
      const v = 0.45 + 0.55 * Math.min(1, Math.max(0, (py + h / 2) / h));
      col[k * 3] = v * 0.9; col[k * 3 + 1] = v; col[k * 3 + 2] = v;
    }
    c.setAttribute('color', new THREE.BufferAttribute(col, 3));
    c.translate(0, y + h / 2, 0);
    parts.push(c);
  }
  const fol = jitter(mergeAll(parts, true), 0.14, seed);
  return { trunk, fol };
}
export function oakGeos(seed = 2) {
  const r = mulberry32(seed);
  const trunkPts = [];
  let x = 0, z = 0;
  for (let i = 0; i < 6; i++) { trunkPts.push(new THREE.Vector3(x, i * 1.5, z)); x += (r() - 0.5) * 0.9; z += (r() - 0.5) * 0.9; }
  const parts = [taperTube(trunkPts, 0.7, 0.25, 7, 7)];
  const fol = [];
  const top = trunkPts[trunkPts.length - 1];
  for (let b = 0; b < 4; b++) {
    const a = b / 4 * Math.PI * 2 + r(), y0 = 4 + r() * 3;
    const bx = Math.cos(a), bz = Math.sin(a);
    const base = trunkPts[Math.min(5, Math.floor(y0 / 1.5))];
    const pts = [base.clone(), base.clone().add(new THREE.Vector3(bx * 1.5, 1.2, bz * 1.5)), base.clone().add(new THREE.Vector3(bx * 3.2, 2.6 + r(), bz * 3.2))];
    parts.push(taperTube(pts, 0.3, 0.08, 4, 4));
    const s = new THREE.IcosahedronGeometry(1.7 + r() * 1.1, 1); s.translate(pts[2].x, pts[2].y + 0.6, pts[2].z);
    fol.push(s); // l'icosaèdre est déjà non indexé
  }
  const s = new THREE.IcosahedronGeometry(2.6, 1); s.translate(top.x, top.y + 1.2, top.z); fol.push(s);
  // racines
  for (let k = 0; k < 4; k++) {
    const a = k / 4 * Math.PI * 2 + r();
    const pts = [new THREE.Vector3(0, 1.2, 0), new THREE.Vector3(Math.cos(a) * 1.0, 0.5, Math.sin(a) * 1.0), new THREE.Vector3(Math.cos(a) * 2.0, -0.3, Math.sin(a) * 2.0)];
    parts.push(taperTube(pts, 0.35, 0.08, 4, 3));
  }
  return { trunk: mergeAll(parts), fol: jitter(mergeAll(fol), 0.25, seed) };
}
export function deadTreeGeo(seed = 3) {
  const r = mulberry32(seed);
  const parts = [];
  const pts = [];
  let x = 0, z = 0;
  for (let i = 0; i < 5; i++) { pts.push(new THREE.Vector3(x, i * 1.3, z)); x += (r() - 0.5) * 1.2; z += (r() - 0.5) * 1.2; }
  parts.push(taperTube(pts, 0.45, 0.1, 6, 10));
  for (let b = 0; b < 5; b++) {
    const base = pts[1 + Math.floor(r() * 3)], a = r() * Math.PI * 2;
    const p = [base.clone(), base.clone().add(new THREE.Vector3(Math.cos(a) * 1.2, 0.9, Math.sin(a) * 1.2)), base.clone().add(new THREE.Vector3(Math.cos(a + 0.4) * 2.4, 2.0 + r(), Math.sin(a + 0.4) * 2.4))];
    parts.push(taperTube(p, 0.15, 0.03, 4, 5));
  }
  return mergeAll(parts);
}
export function rockGeo(seed = 1, detail = 2) {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const n = 0.72 + 0.55 * noise2(x * 1.6 + seed * 3.1, z * 1.6 + y * 1.3, seed);
    x *= n; y *= n; z *= n;
    if (y < -0.2) y = -0.2 + (y + 0.2) * 0.3;
    P.setXYZ(i, x, y * 0.8, z);
  }
  g.computeVertexNormals();
  const U = g.attributes.uv;
  for (let i = 0; i < P.count; i++) U.setXY(i, (P.getX(i) + P.getZ(i)) * 0.5, P.getY(i) * 0.5);
  return g;
}
export function mushroomGeos() {
  const stem = new THREE.CylinderGeometry(0.07, 0.1, 0.5, 6, 2, true);
  stem.translate(0, 0.25, 0);
  const P = stem.attributes.position;
  for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setX(i, P.getX(i) + Math.sin(y * 3) * 0.03); }
  stem.computeVertexNormals();
  const gill = new THREE.CircleGeometry(0.3, 9); gill.rotateX(Math.PI / 2); gill.translate(0, 0.5, 0);
  const cap = new THREE.SphereGeometry(0.32, 12, 4, 0, Math.PI * 2, 0, Math.PI / 2);
  cap.scale(1, 0.62, 1); cap.translate(0, 0.49, 0);
  return { stem: mergeAll([stem, gill]), cap };
}
export function grassGeo() {
  const a = new THREE.PlaneGeometry(1.1, 0.8); a.translate(0, 0.4, 0);
  const b = a.clone().rotateY(Math.PI / 2);
  const c = a.clone().rotateY(Math.PI / 4);
  const g = mergeAll([a, b, c]);
  const N = g.attributes.normal;
  for (let i = 0; i < N.count; i++) N.setXYZ(i, 0, 1, 0);
  return g;
}
export function addWind(mat, amp = 0.12) {
  mat.userData.uTime = { value: 0 };
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = mat.userData.uTime;
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        #ifdef USE_INSTANCING
          vec3 ip = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
        #else
          vec3 ip = vec3(0.0);
        #endif
        float sw = sin(uTime * 1.8 + ip.x * 0.35 + ip.z * 0.27) + 0.5 * sin(uTime * 3.1 + ip.x * 0.8);
        transformed.x += sw * ${amp.toFixed(3)} * position.y;
        transformed.z += cos(uTime * 1.3 + ip.z * 0.31) * ${(amp * 0.6).toFixed(3)} * position.y;`);
  };
  mat.customProgramCacheKey = () => 'wind' + amp;
  return mat;
}

// InstancedMesh à partir d'une liste de matrices
export function instanced(geo, mat, matrices, { colors = null, shadow = false } = {}) {
  const m = new THREE.InstancedMesh(geo, mat, matrices.length);
  matrices.forEach((mx, i) => m.setMatrixAt(i, mx));
  if (colors) colors.forEach((c, i) => m.setColorAt(i, c));
  m.instanceMatrix.needsUpdate = true;
  m.computeBoundingSphere();
  m.castShadow = shadow; m.receiveShadow = true;
  return m;
}
