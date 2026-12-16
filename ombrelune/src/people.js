// Habitants réalistes : modèles 3D de Quaternius (CC0 / QAL, voir models/CREDITS.md),
// assemblés à la volée (corps + tenue + coiffure + variantes de couleur), animés et équipés d'accessoires.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import RIG from '../models/rig.json';
import { addRim } from './props.js';
import { damp } from './util.js';

const DIR = 'models/';

// apparence de chaque habitant : corps, pièces ([fichier, texture de variante, teinte]), accessoires, animations
export const PEOPLE = {
  lucien: { body: 'elf_m', parts: [['peasant_m', 'peasant_2']], props: ['lute'], height: 1.8, clips: { lute: 'Dance_Loop' } },
  berthe: { body: 'human_f', skin: 'light', parts: [['peasant_f'], ['hair_buns', null, 0x7a4a2a]], height: 1.72 },
  gaspard: { body: 'human_m', parts: [['peasant_m', 'peasant_3'], ['hair_buzzed'], ['hair_beard']], props: ['hammer'], hammer: true, height: 1.82 },
  margot: { body: 'human_f', skin: 'light', parts: [['peasant_f', 'peasant_2'], ['hair_buns', 'grey']], props: ['cane'], scale: 0.95, height: 1.66, walk: 'Walk_Formal_Loop', stoop: 0.3 },
  ysolde: { body: 'elf_f', parts: [['ranger_f']], props: ['lantern'], height: 1.75 },
  aldric: { body: 'human_m', skin: 'light', parts: [['ranger_m', 'ranger_2'], ['hair_parted', 'grey'], ['hair_beard', 'grey']], props: ['sword'], height: 1.82 },
  tobias: { body: 'human_m', parts: [['peasant_m'], ['hair_buzzed'], ['hair_beard']], props: ['rod'], sit: true, height: 1.4 },
  // nouveaux habitants
  grik: { body: 'goblin', props: ['pack'], height: 0.95, walk: 'Walk_Loop' },
  elara: { body: 'elf_f', parts: [['ranger_f', 'ranger_3']], props: ['bow'], height: 1.75 },
  faelan: { body: 'elf_m', parts: [['ranger_m', 'ranger_3']], height: 1.8 },
  nyssa: { body: 'elf_f', parts: [['peasant_f', 'peasant_3']], height: 1.74 },
  pikk: { body: 'goblin', map: 'goblin_3', height: 0.95 },
  zogg: { body: 'goblin', map: 'goblin_2', height: 0.95 },
  // promeneurs
  v1: { body: 'goblin', height: 0.95 },
  v2: { body: 'elf_f', parts: [['peasant_f', 'peasant_2']], height: 1.74 },
  v3: { body: 'human_m', skin: 'light', parts: [['peasant_m', 'peasant_2'], ['hair_long', null, 0x3a2418]], height: 1.82 },
  v4: { body: 'human_f', parts: [['peasant_f', 'peasant_3'], ['hair_long', null, 0x1a120c]], height: 1.72 },
};

// action du jeu → animation
const CLIP = {
  idle: 'Idle_Loop', talk: 'Idle_Talking_Loop', wave: 'Interact', cheer: 'Dance_Loop', dance: 'Dance_Loop', feed: 'PickUp_Table',
  hammer: 'Idle_Loop', cane: 'Idle_Loop', lantern: 'Idle_Torch_Loop', guard: 'Sword_Idle', fish: 'Sitting_Idle_Loop', sit: 'Sitting_Idle_Loop',
  spell: 'Spell_Simple_Idle_Loop', hit: 'Hit_Chest', kneel: 'Fixing_Kneeling', crouch: 'Crouch_Idle_Loop', stir: 'Push_Loop', lute: 'Dance_Loop', pickup: 'PickUp_Table',
};

let loader = null, clipsP = null;
const glbs = new Map(), texs = new Map();
function getLoader() { if (!loader) { loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder); } return loader; }
// les modèles sont servis en JSON (glTF + données binaires en base64, textures WebP à part) :
// le GLB est reconstitué en mémoire puis lu par GLTFLoader
async function getJSON(url) { const r = await fetch(url); if (!r.ok) throw new Error(url + ' : ' + r.status); return r.json(); }
function b64(s) { const bin = atob(s), n = bin.length, u = new Uint8Array(n); for (let i = 0; i < n; i++) u[i] = bin.charCodeAt(i); return u; }
function packGLB(json, bin) {
  const js = new TextEncoder().encode(JSON.stringify(json));
  const jl = (js.length + 3) & ~3, bl = (bin.length + 3) & ~3, total = 28 + jl + bl;
  const out = new Uint8Array(total), dv = new DataView(out.buffer);
  dv.setUint32(0, 0x46546c67, true); dv.setUint32(4, 2, true); dv.setUint32(8, total, true);
  dv.setUint32(12, jl, true); dv.setUint32(16, 0x4e4f534a, true); out.set(js, 20); out.fill(0x20, 20 + js.length, 20 + jl);
  dv.setUint32(20 + jl, bl, true); dv.setUint32(24 + jl, 0x004e4942, true); out.set(bin, 28 + jl);
  return out.buffer;
}
function glb(name) {
  if (!glbs.has(name)) glbs.set(name, getJSON(DIR + name + '.json').then((c) => getLoader().parseAsync(packGLB(c.gltf, b64(c.bin)), DIR)));
  return glbs.get(name);
}
function tex(name) {
  if (!texs.has(name)) texs.set(name, new Promise((res, rej) => new THREE.TextureLoader().load(DIR + 'tex/' + name + '.webp', (t) => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; res(t); }, undefined, rej)));
  return texs.get(name);
}

// animations : format binaire compact (voir models/CREDITS.md)
async function loadClips() {
  const buf = b64((await getJSON(DIR + 'anims.json')).b).buffer;
  const dv = new DataView(buf), td = new TextDecoder();
  let o = 0;
  const u8 = () => dv.getUint8(o++);
  const u16 = () => { const v = dv.getUint16(o, true); o += 2; return v; };
  const i16 = () => { const v = dv.getInt16(o, true); o += 2; return v; };
  const f32 = () => { const v = dv.getFloat32(o, true); o += 4; return v; };
  const str = () => { const n = u8(), s = td.decode(new Uint8Array(buf, o, n)); o += n; return s; };
  if (td.decode(new Uint8Array(buf, 0, 4)) !== 'OMBA') throw new Error('anims.bin invalide');
  o = 4;
  const bones = []; for (let i = 0, n = u16(); i < n; i++) bones.push(str());
  const clips = {};
  for (let c = 0, nc = u16(); c < nc; c++) {
    const name = str(), dur = f32(), tracks = [];
    for (let t = 0, nt = u16(); t < nt; t++) {
      const bi = u16(), type = u8(), nk = u16(), times = new Float32Array(nk);
      for (let k = 0; k < nk; k++) times[k] = u16() / 60;
      if (type === 0) {
        const v = new Float32Array(nk * 4);
        for (let k = 0; k < nk * 4; k++) v[k] = i16() / 32767;
        for (let k = 0; k < nk; k++) { const i = k * 4, l = Math.hypot(v[i], v[i + 1], v[i + 2], v[i + 3]) || 1; v[i] /= l; v[i + 1] /= l; v[i + 2] /= l; v[i + 3] /= l; }
        tracks.push(new THREE.QuaternionKeyframeTrack(bones[bi] + '.quaternion', times, v));
      } else {
        const v = new Float32Array(nk * 3);
        for (let k = 0; k < nk * 3; k++) v[k] = f32();
        tracks.push(new THREE.VectorKeyframeTrack(bones[bi] + '.position', times, v));
      }
    }
    clips[name] = new THREE.AnimationClip(name, dur, tracks);
  }
  return clips;
}
export function preloadPeople() {
  if (!clipsP) clipsP = loadClips();
  return Promise.all([clipsP, glb('human_m'), glb('elf_f'), glb('goblin')]);
}

// translation du bassin adaptée à la taille du personnage (gobelin, elfe…)
const scaledClips = new Map();
function clipsFor(clips, ratio, bones) {
  const key = Math.round(ratio * 50), sig = key + (bones.ball_leaf_l ? 'h' : 'g');
  if (scaledClips.has(sig)) return scaledClips.get(sig);
  const out = {};
  for (const [n, c] of Object.entries(clips)) {
    const cc = c.clone();
    cc.tracks = cc.tracks.filter((t) => bones[t.name.split('.')[0]]); // pistes des os absents (gobelin) retirées
    for (const t of cc.tracks) if (t.name === 'pelvis.position') { const v = t.values = t.values.slice(); for (let i = 0; i < v.length; i++) v[i] *= key / 50; }
    out[n] = cc;
  }
  scaledClips.set(sig, out);
  return out;
}

// matériaux : liseré bleuté du jeu, reflets doux
function tuneMaterial(m) {
  const mat = m.clone();
  mat.envMapIntensity = 0.55;
  if (mat.normalMap) mat.normalScale.set(0.8, 0.8);
  addRim(mat, 0x7080ff, 2.6, 0.32);
  mat.userData.key = 'person';
  return mat;
}

// ---------- accessoires tenus en main (procéduraux) ----------
const PM = {};
function propMats() {
  if (PM.wood) return PM;
  PM.wood = new THREE.MeshStandardMaterial({ color: 0x6a4a30, roughness: 0.75 });
  PM.dark = new THREE.MeshStandardMaterial({ color: 0x2a2a30, roughness: 0.4, metalness: 0.8 });
  PM.steel = new THREE.MeshStandardMaterial({ color: 0xc8ccd8, roughness: 0.25, metalness: 1.0, envMapIntensity: 1.4 });
  PM.glow = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 1.5, 0.6) });
  PM.cloth = new THREE.MeshStandardMaterial({ color: 0x5a3a26, roughness: 0.9 });
  PM.string = new THREE.MeshBasicMaterial({ color: 0x9a9a9a });
  return PM;
}
function makeProp(kind) {
  const M = propMats(), g = new THREE.Group();
  const add = (geo, mat, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); m.castShadow = true; g.add(m); return m; };
  if (kind === 'lantern') {
    add(new THREE.CylinderGeometry(0.004, 0.004, 0.12, 5), M.dark, 0, -0.06, 0);
    add(new THREE.BoxGeometry(0.12, 0.012, 0.12), M.dark, 0, -0.125, 0);
    g.userData.glass = add(new THREE.BoxGeometry(0.1, 0.13, 0.1), M.glow, 0, -0.2, 0);
    add(new THREE.ConeGeometry(0.085, 0.07, 4), M.dark, 0, -0.1, 0, 0, Math.PI / 4, 0);
    add(new THREE.BoxGeometry(0.12, 0.012, 0.12), M.dark, 0, -0.27, 0);
  } else if (kind === 'sword') {
    add(new THREE.BoxGeometry(0.045, 0.85, 0.008), M.steel, 0, 0.52, 0);
    add(new THREE.BoxGeometry(0.2, 0.03, 0.03), M.dark, 0, 0.09, 0);
    add(new THREE.CylinderGeometry(0.016, 0.016, 0.16, 6), M.wood, 0, 0.0, 0);
    add(new THREE.SphereGeometry(0.025, 8, 6), M.dark, 0, -0.09, 0);
  } else if (kind === 'hammer') {
    add(new THREE.CylinderGeometry(0.014, 0.016, 0.42, 6), M.wood, 0, 0.12, 0);
    add(new THREE.BoxGeometry(0.16, 0.07, 0.07), M.dark, 0, 0.33, 0);
  } else if (kind === 'cane') {
    add(new THREE.CylinderGeometry(0.012, 0.014, 0.95, 6), M.wood, 0, -0.42, 0);
    add(new THREE.TorusGeometry(0.035, 0.012, 5, 10, Math.PI), M.wood, 0.035, 0.05, 0, 0, 0, 0);
  } else if (kind === 'rod') {
    add(new THREE.CylinderGeometry(0.008, 0.014, 2.2, 6), M.wood, 0, 1.0, 0);
    const tip = new THREE.Group(); tip.position.set(0, 2.1, 0); g.add(tip);
    const line = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 1, 3), M.string); tip.add(line);
    const bob = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), PM.bob || (PM.bob = new THREE.MeshStandardMaterial({ color: 0xd03a2a, roughness: 0.5 }))); tip.add(bob);
    g.userData.upright = tip; g.userData.rod = { tip, line, bob, len: 1.6 };
  } else if (kind === 'lute') {
    const body = add(new THREE.SphereGeometry(0.16, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.wood, 0, 0, 0, -Math.PI / 2, 0, 0);
    body.scale.set(1, 1.3, 0.55);
    add(new THREE.BoxGeometry(0.045, 0.38, 0.02), M.wood, 0, 0.3, 0.02);
    add(new THREE.BoxGeometry(0.06, 0.08, 0.025), M.dark, 0, 0.5, 0.02, 0.4, 0, 0);
  } else if (kind === 'bow') {
    add(new THREE.TorusGeometry(0.55, 0.012, 5, 20, Math.PI * 0.9), M.wood, 0, 0, 0, 0, 0, Math.PI * 0.55);
    add(new THREE.CylinderGeometry(0.0015, 0.0015, 1.06, 3), M.string, 0.07, 0, 0);
  } else if (kind === 'pack') {
    add(new THREE.BoxGeometry(0.34, 0.4, 0.2), M.cloth, 0, 0, 0);
    add(new THREE.CylinderGeometry(0.08, 0.08, 0.36, 8), M.cloth, 0, 0.26, 0, 0, 0, Math.PI / 2);
    add(new THREE.SphereGeometry(0.06, 8, 6), M.glow, 0.12, -0.05, 0.11).scale.set(1, 1.3, 1);
  }
  return g;
}
// fixation des accessoires : os, position et orientation dans le repère de l'os
// (rot : dans le repère de l'os ; world : orientation voulue dans le repère du personnage, pose de repos ; upright : reste vertical)
const PROP_AT = {
  lantern: { bone: 'hand_r', pos: [0.02, 0.09, 0.03], rot: [0, 0, 0], upright: true },
  sword: { bone: 'hand_r', pos: [0.0, 0.08, 0.03], rot: [Math.PI / 2, 0, 0] },
  hammer: { bone: 'hand_r', pos: [0.0, 0.08, 0.03], rot: [Math.PI / 2, 0, 0] },
  cane: { bone: 'hand_r', pos: [0.0, 0.08, 0.03], world: [-0.12, 0, -0.08] },
  rod: { bone: 'hand_r', pos: [0.0, 0.08, 0.03], world: [0.95, 0, 0] },
  lute: { bone: 'spine_03', pos: [0.0, 0.05, -0.2], rot: [0, 0, 0.7] },
  bow: { bone: 'spine_03', pos: [0.0, 0.0, -0.17], rot: [0, 0, 0.5] },
  pack: { bone: 'spine_03', pos: [0.0, 0.0, -0.2], rot: [0, 0, 0] },
};

// ---------- personnage animé, compatible avec la boucle des PNJ du jeu ----------
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _ax = new THREE.Vector3(), _UP = new THREE.Vector3(0, 1, 0);
const _qb = new THREE.Quaternion(), _pv = new THREE.Vector3(), _sv = new THREE.Vector3();
const smooth = (x) => x * x * (3 - 2 * x);
function turnBoneWorld(b, axis, ang) {
  if (!b || !ang) return;
  b.parent.getWorldQuaternion(_q);
  _qi.copy(_q).invert();
  _q2.setFromAxisAngle(axis, ang);
  b.quaternion.premultiply(_qi.multiply(_q2).multiply(_q));
}
export class Person {
  constructor(model, spec, clips, bones) {
    this.root = new THREE.Group();
    this.root.add(model);
    this.model = model; this.spec = spec; this.bones = bones;
    this.body = model;
    this.headY = (spec.height || 1.8) + 0.3;
    this.mixer = new THREE.AnimationMixer(model);
    this.clips = clips; this.acts = {};
    this.action = 'idle'; this.actionT = 0; this.t = Math.random() * 10;
    this.look = 0; this.lookTarget = 0; this.tasting = false;
    this.cur = null; this.oneShot = null;
    this.waveT = 0; this.waveD = 1; this.upright = [];
    this.elbowL = { o: model };
    this.play('Idle_Loop', 0);
  }
  play(name, fade = 0.3) {
    if (!this.clips[name]) name = 'Idle_Loop';
    if (this.cur === name) return;
    let a = this.acts[name];
    if (!a) { a = this.acts[name] = this.mixer.clipAction(this.clips[name]); }
    const once = /Hit_|Interact|Sitting_Enter|Sitting_Exit|Spell_Simple_Shoot/.test(name);
    a.reset(); a.setLoop(once ? THREE.LoopOnce : THREE.LoopRepeat, Infinity); a.clampWhenFinished = once;
    a.time = once ? 0 : Math.random() * this.clips[name].duration;
    a.play();
    const prev = this.cur && this.acts[this.cur];
    if (prev && fade > 0) a.crossFadeFrom(prev, fade, false); else if (prev) prev.stop();
    this.cur = name;
  }
  setAction(a, dur = 0) { if (this.action !== a) { this.action = a; this.actionT = 0; this.actionDur = dur; } }
  hit() { this.oneShot = { name: 'Hit_Chest', t: 0.8 }; }
  gesture(name = 'Interact', t = 1.6) { this.oneShot = { name, t }; }
  // salut de la main (procédural, bras droit levé, par-dessus l'animation)
  wave(t = 1.9) { if (this.waveT <= 0) { this.waveT = t; this.waveD = t; } }
  // longueur de la ligne de pêche (jusqu'à la surface de l'eau)
  setLine(len) { if (this.rod) this.rod.len = len; }
  update(dt, speed = 0) {
    this.t += dt; this.actionT += dt;
    const sp = this.spec;
    let name = (sp.clips && sp.clips[this.action]) || CLIP[this.action] || 'Idle_Loop', rate = 1;
    if (sp.sit) name = this.action === 'talk' ? 'Sitting_Talking_Loop' : 'Sitting_Idle_Loop';
    else if (speed > 0.05) {
      const run = speed > 0.9;
      name = run ? 'Jog_Fwd_Loop' : (sp.walk || 'Walk_Loop');
      rate = run ? 1 : Math.min(1.6, Math.max(0.6, speed / 0.32));
    }
    if (this.oneShot) { this.oneShot.t -= dt; if (this.oneShot.t <= 0) this.oneShot = null; else name = this.oneShot.name; }
    this.play(name);
    this.mixer.update(dt * rate);
    this.model.updateMatrixWorld(true);
    // dos voûté (vieille herboriste)
    if (sp.stoop) {
      _ax.set(1, 0, 0).applyQuaternion(this.root.quaternion);
      turnBoneWorld(this.bones.spine_02, _ax, sp.stoop);
      this.model.updateMatrixWorld(true);
      turnBoneWorld(this.bones.neck_01, _ax, -sp.stoop * 0.6);
      this.model.updateMatrixWorld(true);
    }
    // regard : la tête et le cou suivent la cible
    this.look = damp(this.look, this.lookTarget, 5, dt);
    if (Math.abs(this.look) > 0.003) {
      turnBoneWorld(this.bones.neck_01, _UP, this.look * 0.35);
      this.model.updateMatrixWorld(true);
      turnBoneWorld(this.bones.Head, _UP, this.look * 0.5);
    }
    // forgeron : grands coups de marteau sur l'enclume (bras droit, par-dessus l'animation)
    if (sp.hammer && this.action === 'hammer' && speed < 0.05) {
      const k = Math.abs(Math.sin(this.t * 2.6));
      this.root.getWorldQuaternion(_q); _ax.set(1, 0, 0).applyQuaternion(_q);
      turnBoneWorld(this.bones.upperarm_r, _ax, -(1.0 + (1 - k) * 1.4));
      this.model.updateMatrixWorld(true);
      turnBoneWorld(this.bones.lowerarm_r, _ax, -(0.35 + (1 - k) * 0.6));
      this.model.updateMatrixWorld(true);
    }
    // salut de la main
    if (this.waveT > 0) {
      this.waveT -= dt;
      const u = 1 - Math.max(0, this.waveT) / this.waveD, w = smooth(Math.max(0, Math.min(1, u / 0.2, (1 - u) / 0.22)));
      _ax.set(0, 0, 1).applyQuaternion(this.root.quaternion);
      turnBoneWorld(this.bones.clavicle_r, _ax, -0.25 * w);
      this.model.updateMatrixWorld(true);
      turnBoneWorld(this.bones.upperarm_r, _ax, -2.2 * w);
      this.model.updateMatrixWorld(true);
      turnBoneWorld(this.bones.lowerarm_r, _ax, (-0.55 + Math.sin(this.t * 10) * 0.42) * w);
      this.model.updateMatrixWorld(true);
    }
    // objets qui pendent (lanterne, ligne de pêche) : toujours verticaux
    if (this.rod) {
      const r = this.rod, L = r.len + Math.sin(this.t * 1.7) * 0.025;
      r.line.scale.y = L; r.line.position.y = -L / 2; r.bob.position.y = -L;
    }
    for (const o of this.upright) {
      o.parent.matrixWorld.decompose(_pv, _qb, _sv);
      o.quaternion.copy(_qb.invert().multiply(this.root.quaternion));
    }
  }
}

export async function makePerson(id) {
  const spec = PEOPLE[id];
  if (!spec) return null;
  if (!clipsP) clipsP = loadClips();
  const [clips, base] = await Promise.all([clipsP, glb(spec.body)]);
  const model = skClone(base.scene);
  if (spec.scale) model.scale.setScalar(spec.scale);
  const bones = {}; let skinParent = null;
  model.traverse((o) => {
    if (o.isBone) bones[o.name] = o;
    if (o.isMesh) {
      o.castShadow = true; o.receiveShadow = false;
      o.material = tuneMaterial(o.material);
      if (o.isSkinnedMesh && !skinParent) skinParent = o.parent;
    }
  });
  // peau claire ou variante de couleur du corps
  const bodyMap = spec.skin === 'light' ? spec.body + '_light' : spec.map;
  if (bodyMap) {
    const t = await tex(bodyMap);
    model.traverse((o) => { if (o.isMesh && /Body|Superhero|Retopology|Puglin/i.test(o.name) && !/Eye|Hair|Brow|Tusk/i.test(o.name)) { o.material.map = t; o.material.needsUpdate = true; } });
  }
  // tenue et coiffures : rattachées au squelette du corps
  for (const [file, variant, tint] of spec.parts || []) {
    const part = skClone((await glb(file)).scene);
    const meshes = []; part.traverse((o) => { if (o.isSkinnedMesh) meshes.push(o); });
    const vt = variant && variant !== 'grey' ? await tex(variant) : null;
    for (const m of meshes) {
      m.bind(new THREE.Skeleton(m.skeleton.bones.map((b) => bones[b.name] || b), m.skeleton.boneInverses), m.bindMatrix);
      m.material = tuneMaterial(m.material);
      if (vt) m.material.map = vt;
      if (variant === 'grey') { m.material.map = null; m.material.color.setRGB(0.62, 0.6, 0.58); }
      if (tint) m.material.color.set(tint);
      m.castShadow = true;
      skinParent.add(m);
    }
  }
  // mains détendues (les animations ne bougent pas les doigts)
  for (const [n, q] of Object.entries(RIG.hands)) if (bones[n]) bones[n].quaternion.fromArray(q);
  // translation du bassin à l'échelle du personnage
  model.updateMatrixWorld(true);
  const py = bones.pelvis ? bones.pelvis.getWorldPosition(new THREE.Vector3()).y / (spec.scale || 1) : RIG.pelvisY;
  const p = new Person(model, spec, clipsFor(clips, py / RIG.pelvisY, bones), bones);
  // pose de référence pour orienter les accessoires (debout, ou assis pour le pêcheur)
  const pose = spec.sit ? 'Sitting_Idle_Loop' : 'Idle_Loop';
  p.play(pose, 0); p.acts[pose].time = 0; p.mixer.update(0); model.updateMatrixWorld(true);
  // accessoires
  for (const k of spec.props || []) {
    const at = PROP_AT[k], b = bones[at.bone];
    if (!b) continue;
    const pr = makeProp(k);
    const ws = b.getWorldScale(new THREE.Vector3());
    pr.scale.set(1 / ws.x, 1 / ws.y, 1 / ws.z);
    pr.position.set(at.pos[0] / ws.x, at.pos[1] / ws.y, at.pos[2] / ws.z);
    if (at.world) {
      b.matrixWorld.decompose(_pv, _qb, _sv);
      pr.quaternion.copy(_qb.invert().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(...at.world))));
    } else pr.rotation.set(...at.rot);
    b.add(pr);
    if (at.upright) p.upright.push(pr);
    if (pr.userData.upright) p.upright.push(pr.userData.upright);
    if (pr.userData.rod) p.rod = pr.userData.rod;
    if (k === 'lantern') p.elbowL = { o: pr.userData.glass };
  }
  return p;
}
