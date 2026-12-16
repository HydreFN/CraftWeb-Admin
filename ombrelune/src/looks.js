// Étalonnage par zone : chaque grande zone reprend l'ambiance de sa photo de référence.
// Les réglages (CDL : pente, décalage, puissance par canal, puis saturation) sont ajustés
// numériquement pour que la luminosité, les ombres, la teinte et la saturation de l'image
// rendue suivent celles de la photo correspondante.
import * as THREE from 'three';
import * as L from './layout.js';
import { smoothstep, damp } from './util.js';

// réglages ajustés sur les photos (zone : pente, décalage, puissance RGB, saturation, clarté)
export const LOOKS = {
  street: { slope: [0.8143, 0.7951, 1.2904], offset: [-0.0353, 0.0090, -0.0400], power: [1.1710, 1.1368, 1.5000], sat: 1.6090, clar: 1.00 },
  bridge: { slope: [0.7510, 0.9628, 0.7500], offset: [-0.0297, -0.0400, 0.0157], power: [1.1610, 1.2825, 1.4753], sat: 1.0000, clar: 1.00 },
  castle: { slope: [1.1025, 1.1213, 0.9725], offset: [-0.0400, -0.0148, -0.0244], power: [1.1297, 1.2435, 1.2387], sat: 1.0000, clar: 1.60 },
  lighthouse: { slope: [1.0586, 0.9552, 1.3080], offset: [0.0211, -0.0044, -0.0400], power: [0.9118, 0.7770, 1.0823], sat: 1.2468, clar: 1.00 },
  golem: { slope: [1.1500, 1.0800, 0.9400], offset: [-0.0200, -0.0300, 0.0500], power: [0.9200, 0.7200, 0.7400], sat: 1.4500, clar: 1.70 },
  wizard: { slope: [0.7923, 0.7568, 0.7500], offset: [0.0313, 0.0300, 0.0252], power: [0.9436, 0.9121, 0.7855], sat: 1.0000, clar: 2.00 },
};
// zones intermédiaires (collines, landes) : moyenne des réglages
LOOKS.base = (() => {
  const ks = Object.keys(LOOKS), n = ks.length, avg = (f, i) => ks.reduce((s, k) => s + LOOKS[k][f][i], 0) / n;
  return {
    slope: [0, 1, 2].map((i) => avg('slope', i)), offset: [0, 1, 2].map((i) => avg('offset', i)),
    power: [0, 1, 2].map((i) => avg('power', i)), sat: ks.reduce((s, k) => s + LOOKS[k].sat, 0) / n,
    clar: ks.reduce((s, k) => s + LOOKS[k].clar, 0) / n,
  };
})();

// éclairage d'ambiance par zone (multiplicateurs du ciel, de la lune et des reflets ; couleurs du ciel et du sol)
export const ZONE_LIGHT = {
  street: { hemi: 1.0, moon: 1.0, env: 1.0, sky: 0x5058c8, ground: 0x16201a, skyMul: 1.9, skyTint: [0.02, 0.03, 0.22], clouds: 1.7 },
  bridge: { hemi: 0.85, moon: 0.9, env: 0.9, sky: 0x4050c0, ground: 0x0e1a14, skyMul: 0.55, skyTint: [0, 0, 0], clouds: 0.3 },
  castle: { hemi: 1.0, moon: 1.0, env: 1.0, sky: 0x5058c8, ground: 0x141830, skyMul: 0.8, skyTint: [0, 0, 0.02], clouds: 0.4 },
  lighthouse: { hemi: 4.0, moon: 2.2, env: 2.2, sky: 0x9a8cff, ground: 0x2a1c30, skyMul: 2.6, skyTint: [0.06, 0.12, 0.5], clouds: 0.8 },
  golem: { hemi: 4.0, moon: 2.0, env: 1.8, sky: 0x8a6cff, ground: 0x2a1640, skyMul: 2.2, skyTint: [0.22, 0.13, 0.48], clouds: 2.2 },
  wizard: { hemi: 2.2, moon: 1.4, env: 1.5, sky: 0x6a6cff, ground: 0x18182e, skyMul: 1.4, skyTint: [0.03, 0.03, 0.18], clouds: 1.0 },
  base: { hemi: 1.3, moon: 1.1, env: 1.1, sky: 0x5c5ccc, ground: 0x16201a, skyMul: 1.4, skyTint: [0.02, 0.02, 0.12], clouds: 1.2 },
};

// poids de chaque zone autour d'un point
export function lookWeights(x, z, y = 0) {
  if (y < -60) return { base: 1 }; // grotte sous la gorge : réglage neutre
  const w = {};
  w.castle = (1 - smoothstep(-102, -86, z)) * (1 - smoothstep(58, 74, Math.abs(x)));
  w.golem = 1 - smoothstep(38, 60, Math.hypot(x + 84, z + 118));
  w.lighthouse = 1 - smoothstep(42, 66, Math.hypot(x - 168, z + 36));
  const inG = x > L.GORGE.w0 - 20 && x < L.GORGE.e0 + 20;
  w.bridge = inG ? 1 - smoothstep(16, 32, Math.abs(z - L.riverZ(x))) : 0;
  w.street = (1 - smoothstep(48, 66, Math.max(Math.abs(x) * 0.9, Math.abs(z + 12)))) * (1 - w.bridge * 0.8);
  w.wizard = smoothstep(96, 112, z) * (1 - w.bridge);
  w.base = 0.12;
  let sum = 0;
  for (const k in w) sum += w[k];
  for (const k in w) w[k] /= sum;
  return w;
}

// mélange des réglages et lissage dans le temps
const cur = { slope: [1, 1, 1], offset: [0, 0, 0], power: [1, 1, 1], sat: 1, clar: 1 };
let started = false;
export function applyLook(U, x, z, y, dt) {
  const w = lookWeights(x, z, y);
  const tgt = { slope: [0, 0, 0], offset: [0, 0, 0], power: [0, 0, 0], sat: 0, clar: 0 };
  for (const k in w) {
    const l = LOOKS[k], wk = w[k];
    for (let i = 0; i < 3; i++) { tgt.slope[i] += l.slope[i] * wk; tgt.offset[i] += l.offset[i] * wk; tgt.power[i] += l.power[i] * wk; }
    tgt.sat += l.sat * wk; tgt.clar += l.clar * wk;
  }
  const kk = started ? 1.6 : 1e3;
  started = true;
  for (let i = 0; i < 3; i++) {
    cur.slope[i] = damp(cur.slope[i], tgt.slope[i], kk, dt);
    cur.offset[i] = damp(cur.offset[i], tgt.offset[i], kk, dt);
    cur.power[i] = damp(cur.power[i], tgt.power[i], kk, dt);
  }
  cur.sat = damp(cur.sat, tgt.sat, kk, dt); cur.clar = damp(cur.clar, tgt.clar, kk, dt);
  U.uSlope.value.fromArray(cur.slope);
  U.uOffset.value.fromArray(cur.offset);
  U.uPower.value.fromArray(cur.power);
  U.uRSat.value = cur.sat;
  U.uClarity.value = cur.clar;
}
// éclairage de la zone : intensités et couleurs mélangées, lissées dans le temps
const lcur = { hemi: 1, moon: 1, env: 1, sky: new THREE.Color(0x5058c8), ground: new THREE.Color(0x16201a), skyMul: 1, skyTint: [0, 0, 0], clouds: 1 };
const _cs = new THREE.Color(), _cg = new THREE.Color(), _tmp = new THREE.Color();
let lstarted = false;
export function zoneLighting(x, z, y, dt) {
  const w = lookWeights(x, z, y);
  let hemi = 0, moon = 0, env = 0, skyMul = 0, clouds = 0; const tint = [0, 0, 0]; _cs.setRGB(0, 0, 0); _cg.setRGB(0, 0, 0);
  for (const k in w) {
    const l = ZONE_LIGHT[k], wk = w[k];
    hemi += l.hemi * wk; moon += l.moon * wk; env += l.env * wk; skyMul += l.skyMul * wk; clouds += l.clouds * wk;
    for (let i = 0; i < 3; i++) tint[i] += l.skyTint[i] * wk;
    _cs.add(_tmp.set(l.sky).multiplyScalar(wk)); _cg.add(_tmp.set(l.ground).multiplyScalar(wk));
  }
  const kk = lstarted ? 1.2 : 1e3;
  lstarted = true;
  lcur.hemi = damp(lcur.hemi, hemi, kk, dt); lcur.moon = damp(lcur.moon, moon, kk, dt); lcur.env = damp(lcur.env, env, kk, dt);
  lcur.skyMul = damp(lcur.skyMul, skyMul, kk, dt); lcur.clouds = damp(lcur.clouds, clouds, kk, dt);
  for (let i = 0; i < 3; i++) lcur.skyTint[i] = damp(lcur.skyTint[i], tint[i], kk, dt);
  const f = 1 - Math.exp(-kk * dt);
  lcur.sky.lerp(_cs, f); lcur.ground.lerp(_cg, f);
  return lcur;
}
// passage immédiat (téléportation, chargement d'une partie)
export function snapLook() { started = false; lstarted = false; }
