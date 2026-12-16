// Construction du royaume : village, citadelle, phare, pont, gorge, clairière, ruines, hameau, forêts
import * as THREE from 'three';
import * as L from './layout.js';
import { heightAt, nearestRoad, roadWeightAt, slopeAt, splatAt } from './terrain.js';
import {
  W, Batch, house, roundTower, lampPost, wallLantern, boxGeo, cylGeo, coneGeo, projUV, xf, matrixOf,
  addBox, addCircle, addSurface, addLight, addGlow, pineGeos, oakGeos, deadTreeGeo, rockGeo, mushroomGeos,
  grassGeo, addWind, instanced, taperTube, mergeAll, nearColliders, addCanopy,
} from './props.js';
import { mulberry32, lerp, clamp, smoothstep } from './util.js';
import * as TX from './textures.js';

const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const gY = (x, z) => heightAt(x, z);

export function buildWorld(scene, M, T, quality = 1) {
  const rnd = mulberry32(4242);
  const R = (a, b) => a + (b - a) * rnd();
  const root = new THREE.Group();
  scene.add(root);
  const anchors = {};
  const extras = { flowers: [], fireflies: [], animated: [], trees: [] };
  const clear = []; // zones sans arbres {x,z,r}
  const noTree = (x, z, r) => clear.push({ x, z, r });

  // =============== VILLAGE DE BRUMEVAL ===============
  const VB = new Batch();
  const Y = L.VILLAGE_Y;
  const H = (x, z, ry, w, d, floors, extra = {}) => house(VB, { x, y: Y, z, ry, w, d, floors, seed: Math.floor(R(1, 1e6)), ...extra });
  const E = Math.PI / 2;
  // côté ouest de la grand-rue (façades vers l'est)
  const west = [[33.5, 10, 8, 3, { stoneBase: true }], [22.5, 9, 7, 2], [12.5, 9, 8, 2, { gable: 'front' }], [3.8, 6, 7, 2],
    [-13, 9, 8, 2, { gable: 'front' }], [-23.5, 10, 8, 3], [-34, 9, 7, 2, { lanternColor: 'green', lanternP: 1 }], [-44, 8, 8, 2, { gable: 'front' }]];
  for (const [z, w, d, f, ex] of west) H(-5.2 - d / 2, z, E, w, d, f, ex);
  const east = [[33.5, 10, 8, 2, { stoneBase: true }], [22.5, 9, 8, 3], [12.5, 9, 7, 2, { gable: 'front' }], [3.8, 6, 7, 2],
    [-30, 10, 8, 2, { gable: 'front' }], [-41, 9, 8, 3]];
  for (const [z, w, d, f, ex] of east) H(5.2 + d / 2, z, -E, w, d, f, ex);
  // place du marché
  H(19, -29.5, 0, 9, 8, 2); H(28.5, -29.5, 0, 8, 8, 3, { gable: 'front' }); H(35, -16, -E, 12, 8, 2);
  // auberge du Corbeau Bleu
  H(20, 5.3, Math.PI, 14, 10, 2, { lanternP: 1, chimney: true });
  // maison de Margot, forge, autres
  H(-21, -14, 0, 10, 9, 2, { lanternP: 1 });
  H(-22, 10, Math.PI, 10, 8, 1, { style: 'stone', stoneKey: 'stone', lantern: false });
  H(-36, 9.5, Math.PI, 8, 8, 2); H(-36, -15, 0, 8, 8, 2, { gable: 'front' }); H(-46.5, -15, 0, 8, 7, 2);
  H(-36, 28, E, 10, 8, 2, { lanternP: 1 }); // ferme de Berthe
  H(18, -44, 0, 9, 8, 2); H(30, -44.5, 0, 8, 8, 2, { gable: 'front' }); H(-18, -32, E, 9, 8, 2); H(-18, -46, E, 8, 7, 2, { gable: 'front' });
  H(20, 24, -E, 9, 8, 2); H(20, 36, -E, 9, 8, 2, { gable: 'front' }); H(32, 24, -E, 8, 7, 2);
  H(-18, -62, E, 9, 7, 2); H(18, -62, -E, 9, 7, 2, { gable: 'front' }); H(-16, -76, 0.6, 8, 7, 2); H(16, -76, -0.6, 8, 7, 2);
  H(44, -2 + 10, Math.PI, 8, 7, 2); H(44, -18, 0, 8, 7, 2); H(-46, 9.5, Math.PI, 8, 7, 2, { gable: 'front' });
  noTree(0, -15, 60);
  // tour de garde sur la place
  roundTower(VB, { x: 0, y: Y, z: -64, r: 4.6, h: 21, roofH: 10, roofR: 5.6, mat: 'stone', roofMat: 'roof', windows: 6, door: 0, seed: 11, lit: 0.9 });
  // escalier extérieur (maison W1)
  // lampadaires
  const lampsMain = [[4.3, 41], [-4.3, 30, 'green'], [4.3, 19], [-4.3, 8], [4.3, -12], [-4.3, -22], [4.3, -34, 'green'], [-4.3, -46]];
  for (const [x, z, color] of lampsMain) lampPost(VB, x, Y, z, { ry: x > 0 ? Math.PI : 0, color: color || 'warm' });
  for (const [x, z] of [[-29, -0.9], [-44, -7.1], [28.5, -0.9], [44, -7.1], [9, -55], [-9, -55], [10, -70], [-10, -70], [6, -23], [29, -9], [4.4, -88], [-4.4, -100]]) lampPost(VB, x, gY(x, z), z, { ry: x > 0 ? Math.PI : 0 });
  // puits
  {
    const x = 17.5, z = -15;
    VB.add('stone', cylGeo(1.3, 1.35, 0.95, 14, { tile: 1.5 }).translate(x, Y, z));
    VB.add('dark', new THREE.CircleGeometry(1.05, 14).rotateX(-Math.PI / 2).translate(x, Y + 0.9, z));
    for (const s of [-1, 1]) VB.add('beam', boxGeo(0.18, 2.4, 0.18).translate(x + s * 1.15, Y, z));
    VB.add('roof', boxGeo(2.9, 0.12, 1.3, { tile: 1.5 }).rotateX(0.55).translate(x, Y + 2.65, z + 0.45));
    VB.add('roof', boxGeo(2.9, 0.12, 1.3, { tile: 1.5 }).rotateX(-0.55).translate(x, Y + 2.65, z - 0.45));
    VB.add('beam', cylGeo(0.09, 0.09, 2.3, 6).rotateZ(E).translate(x + 1.15, Y + 2.0, z));
    VB.add('wood', cylGeo(0.22, 0.18, 0.35, 8).translate(x, Y + 1.25, z));
    addCircle(x, z, 1.5);
    anchors.well = V3(x, Y, z + 2.2);
  }
  // étals du marché
  const stall = (x, z, ry, cloth) => {
    const Tm = matrixOf(x, Y, z, ry);
    VB.add('wood', boxGeo(3.2, 0.9, 1.3, { tile: 1.5 }), Tm);
    for (const sx of [-1.5, 1.5]) for (const sz of [-0.6, 0.6]) VB.add('beam', boxGeo(0.12, sz < 0 ? 2.6 : 2.2, 0.12).translate(sx, 0, sz), Tm);
    const aw = new THREE.PlaneGeometry(3.4, 1.7, 1, 1); aw.rotateX(-Math.PI / 2 + 0.25); aw.translate(0, 2.42, 0);
    VB.add(cloth, aw, Tm);
    for (let i = 0; i < 9; i++) { const s = new THREE.SphereGeometry(0.11, 6, 5); s.translate(-1.2 + (i % 5) * 0.35, 1.0, -0.3 + Math.floor(i / 5) * 0.3); VB.add('apple', s, Tm); }
    VB.add('wood', boxGeo(0.6, 0.5, 0.6, { tile: 0.6 }).translate(1.0, 0.9, 0.1), Tm);
    const c = V3(0, 0, 0).applyMatrix4(Tm); addBox(c.x, c.z, 1.7, 0.75, ry);
  };
  stall(10, -21, 0.1, 'clothRed'); stall(25.5, -11.5, Math.PI - 0.15, 'clothBlue');
  // tonneaux / caisses
  const barrel = (x, z, y = gY(x, z)) => { VB.add('wood', cylGeo(0.42, 0.36, 1.05, 10, { tile: 1.2 }).translate(x, y, z)); for (const hy of [0.18, 0.85]) VB.add('iron', cylGeo(0.43, 0.43, 0.07, 10).translate(x, y + hy, z)); addCircle(x, z, 0.45); };
  const crate = (x, z, s = 0.8, y = gY(x, z), ry = 0) => { VB.add('wood', boxGeo(s, s, s, { tile: s }).rotateY(ry).translate(x, y, z)); addBox(x, z, s / 2, s / 2, ry); };
  for (const [x, z] of [[-4.6, 27.4], [-4.6, 28.3], [4.6, 17.6], [-4.6, -18.4], [12.4, -0.2], [4.6, -26.6], [-13.8, 1.2], [33.5, -8.6], [-15.2, 2.6], [27.6, -0.1]]) barrel(x, z);
  for (const [x, z, s] of [[4.5, 18.4, 0.7], [-4.6, -19.6, 0.7], [6.0, -23.6, 0.9], [12.4, 1.5, 0.7], [-15.8, 4.2, 0.8]]) crate(x, z, s, undefined, R(0, 1));
  // enseignes
  const sign = (text, x, y, z, ry, w = 2.2, h = 0.7) => {
    const mat = new THREE.MeshStandardMaterial({ map: TX.signTex(text), roughness: 0.8, side: THREE.DoubleSide });
    const g = new THREE.PlaneGeometry(w, h);
    const m = new THREE.Mesh(g, mat);
    m.position.set(x, y, z); m.rotation.y = ry;
    root.add(m);
    return m;
  };
  sign('AU CORBEAU BLEU', 20, Y + 3.0, -0.45, Math.PI, 3.4, 0.9);
  sign('FORGE', -19.5, Y + 2.75, 0.3, Math.PI, 1.8, 0.6);
  sign('APOTHICAIRE', -4.85, Y + 2.95, -34, E, 2.3, 0.6);
  // panneaux indicateurs
  const post = (x, z, labels) => {
    const y = gY(x, z);
    VB.add('beam', boxGeo(0.16, 2.8, 0.16).translate(x, y, z));
    labels.forEach(([t, ry], i) => sign(t + ' ›', x + Math.sin(ry) * 0.85, y + 2.3 - i * 0.45, z + Math.cos(ry) * 0.85, ry - Math.PI / 2, 1.7, 0.36));
    addCircle(x, z, 0.25);
  };
  post(-4.2, 47, [['Bois-Lumière', 0], ['Brumeval', Math.PI]]);
  post(54, 0.5, [['Pointe-aux-Lunes', Math.PI / 2], ['Brumeval', -Math.PI / 2]]);
  post(4.2, -78, [['Citadelle', Math.PI]]);
  post(-12, -71, [['Hameau-de-Pierre', -2.21]]);
  post(-55, -8.6, [['Landes de l’Ouest', -Math.PI / 2]]);
  // ===== forge de Gaspard (préau devant la maison de pierre) =====
  {
    const fx = -22, fz = 3.2;
    for (const [sx, sz] of [[-4.6, -2.6], [4.6, -2.6]]) { VB.add('beam', boxGeo(0.3, 3.2, 0.3).translate(fx + sx, Y, fz + sz)); addCircle(fx + sx, fz + sz, 0.3); }
    VB.add('roof', boxGeo(10, 0.2, 5, { tile: 2.2 }).rotateX(-0.3).translate(fx, Y + 3.4, fz - 0.4));
    VB.add('stone', boxGeo(2.4, 1.4, 1.8, { tile: 1.2 }).translate(fx - 3, Y, fz + 0.6));
    VB.add('stone', boxGeo(1.4, 4.2, 1.4, { tile: 1.2 }).translate(fx - 3, Y + 1.4, fz + 0.9));
    VB.add('fire', boxGeo(1.3, 0.55, 0.12).translate(fx - 3, Y + 0.55, fz - 0.33));
    VB.add('ember', boxGeo(1.8, 0.1, 1.2).translate(fx - 3, Y + 1.4, fz + 0.5));
    addBox(fx - 3, fz + 0.7, 1.3, 1.0);
    const lf = addLight(fx - 3, Y + 1.2, fz - 1.0, 0xff7a2a, 9, 12, 0.5, 2);
    W.fires.push({ x: fx - 3, y: Y + 1.5, z: fz + 0.4, kind: 'forge', light: lf });
    addGlow(fx - 3, Y, fz - 1.5, 7, 0xff6a20, 0.7);
    // enclume
    const ax = fx + 0.5, az = fz - 1.2;
    VB.add('wood', cylGeo(0.35, 0.4, 0.6, 8).translate(ax, Y, az));
    VB.add('iron', boxGeo(0.9, 0.3, 0.38).translate(ax, Y + 0.6, az));
    VB.add('iron', coneGeo(0.19, 0.5, 6).rotateZ(-E).translate(ax + 0.45, Y + 0.75, az));
    addCircle(ax, az, 0.5);
    anchors.anvil = V3(ax, Y + 0.95, az);
    VB.add('wood', cylGeo(0.5, 0.45, 0.6, 10).translate(fx + 3, Y, fz - 1));
    VB.add('water', new THREE.CircleGeometry(0.45, 10).rotateX(-E).translate(fx + 3, Y + 0.55, fz - 1));
    addCircle(fx + 3, fz - 1, 0.55);
    VB.add('wood', boxGeo(2, 0.9, 0.8, { tile: 1 }).translate(fx + 2.5, Y, fz + 1.2));
    addBox(fx + 2.5, fz + 1.2, 1.0, 0.4);
  }
  // ===== cour de Berthe =====
  {
    const x0 = -31, x1 = -15, z0 = 18, z1 = 40;
    const fence = (ax, az, bx, bz) => {
      const len = Math.hypot(bx - ax, bz - az), n = Math.ceil(len / 2);
      const ry = Math.atan2(bx - ax, bz - az);
      for (let i = 0; i <= n; i++) { const t = i / n; VB.add('beam', boxGeo(0.14, 1.1, 0.14).translate(lerp(ax, bx, t), Y, lerp(az, bz, t))); }
      for (const hy of [0.45, 0.9]) VB.add('wood', boxGeo(0.07, 0.1, len, { tile: 2 }).rotateY(ry).translate((ax + bx) / 2, Y + hy, (az + bz) / 2));
      addBox((ax + bx) / 2, (az + bz) / 2, 0.1, len / 2, ry, { low: true });
    };
    fence(x0, z0, -25, z0); fence(-21, z0, x1, z0); fence(x1, z0, x1, 26); fence(x1, 30, x1, z1); fence(x0, z1, x1, z1);
    // poulailler
    const cx = -20, cz = 35.5;
    VB.add('wood', boxGeo(2.4, 1.4, 1.8, { tile: 1.2 }).translate(cx, Y + 0.4, cz));
    VB.add('roof', boxGeo(2.8, 0.1, 1.3).rotateX(0.5).translate(cx, Y + 2.05, cz + 0.5));
    VB.add('roof', boxGeo(2.8, 0.1, 1.3).rotateX(-0.5).translate(cx, Y + 2.05, cz - 0.5));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) VB.add('beam', boxGeo(0.12, 0.45, 0.12).translate(cx + sx, Y, cz + sz * 0.8));
    VB.add('wood', boxGeo(0.5, 0.05, 1.4).rotateX(0.5).translate(cx, Y + 0.25, cz - 1.4));
    addBox(cx, cz, 1.25, 0.95);
    for (const [hx, hz] of [[-27, 37], [-28.5, 34.5], [-17, 21]]) { VB.add('hay', cylGeo(0.75, 0.75, 1.0, 12).rotateZ(E).translate(hx, Y + 0.75, hz)); addCircle(hx, hz, 0.8); }
    VB.add('wood', boxGeo(2, 0.4, 0.6).translate(-24, Y, 22));
    anchors.yard = V3(-23, Y, 29);
  }
  root.add(VB.build(M, { castShadow: quality > 1, name: 'village' }));

  // =============== CHAUSSÉE ET CITADELLE ===============
  const CB = new Batch();
  {
    const C = L.CAUSEWAY, cy = C.y;
    const len = C.z0 - C.z1, zc = (C.z0 + C.z1) / 2;
    CB.add('castle', boxGeo(C.w, 1.4, len, { tile: 2.4, baseY: cy - 1.4 }).translate(0, 0, zc));
    const top = new THREE.PlaneGeometry(C.w - 1.2, len, 2, 12); top.rotateX(-E); top.translate(0, cy + 0.03, zc);
    const U = top.attributes.uv, P = top.attributes.position;
    for (let i = 0; i < U.count; i++) U.setXY(i, P.getX(i) / 2.6, P.getZ(i) / 2.6);
    CB.add('cobbleBlue', top);
    // arches sous la travée
    const sh = new THREE.Shape();
    sh.moveTo(-151, -30); sh.lineTo(-119, -30); sh.lineTo(-119, cy - 1.4); sh.lineTo(-151, cy - 1.4); sh.closePath();
    for (const [c0, hw] of [[-127, 5.5], [-143, 5.5]]) {
      const hole = new THREE.Path();
      hole.moveTo(c0 - hw, -29); hole.lineTo(c0 - hw, 0); hole.absarc(c0, 0, hw, Math.PI, 0, true); hole.lineTo(c0 + hw, -29); hole.closePath();
      sh.holes.push(hole);
    }
    const ex = new THREE.ExtrudeGeometry(sh, { depth: C.w - 1, bevelEnabled: false, curveSegments: 10 });
    ex.rotateY(-E); ex.translate((C.w - 1) / 2, 0, 0);
    projUV(ex, 2.4);
    CB.add('castle', ex);
    // parapets + piliers + lanternes bleues
    for (const s of [-1, 1]) {
      const px = s * (C.w / 2 - 0.35);
      CB.add('castle', boxGeo(0.7, 1.1, len, { tile: 2 }).translate(px, cy, zc));
      CB.add('stone', boxGeo(0.9, 0.18, len, { tile: 2 }).translate(px, cy + 1.1, zc));
      addBox(px, zc, 0.45, len / 2, 0, { ymax: cy + 2, ymin: cy - 1.5 });
      for (let z = C.z0 - 1.5; z >= C.z1 + 1; z -= 6.2) {
        CB.add('castle', boxGeo(1.15, 1.9, 1.15, { tile: 1.2 }).translate(px, cy, z));
        CB.add('stone', boxGeo(1.35, 0.2, 1.35, { tile: 1 }).translate(px, cy + 1.9, z));
        // lanterne de verre bleu : socle, carreaux, montants, toit pyramidal et fleuron
        CB.add('iron', boxGeo(0.78, 0.1, 0.78).translate(px, cy + 2.08, z));
        CB.add('lanternBlue', boxGeo(0.62, 0.74, 0.62).translate(px, cy + 2.16, z));
        for (const a of [-1, 1]) for (const b of [-1, 1]) CB.add('iron', boxGeo(0.07, 0.8, 0.07).translate(px + a * 0.32, cy + 2.13, z + b * 0.32));
        CB.add('iron', boxGeo(0.8, 0.08, 0.8).translate(px, cy + 2.9, z));
        CB.add('iron', coneGeo(0.6, 0.5, 4).rotateY(Math.PI / 4).translate(px, cy + 2.96, z));
        CB.add('iron', coneGeo(0.06, 0.3, 4, { baseY: cy + 3.42 }).translate(px, 0, z));
        addLight(px, cy + 2.4, z, 0x4f86ff, 4.2, 10, 0.04, 1.3);
        addGlow(px - s * 1.6, cy, z, 6.5, 0x3b6bff, 0.65);
      }
    }
    addSurface(0, zc, C.w / 2, len / 2, 0, cy, cy, 'stone');
    anchors.causewayMid = V3(0, cy, -128);
    // citadelle
    const cz0 = -158;
    const castleWall = (x, z, w, d, h, ry = 0) => {
      CB.add('castle', boxGeo(w, h, d, { tile: 2.4 }).rotateY(ry).translate(x, cy, z));
      const n = Math.floor(w / 1.6);
      for (let i = 0; i < n; i++) {
        const lx = -w / 2 + (i + 0.5) * w / n;
        const g = boxGeo(0.8, 0.9, d + 0.1, { tile: 1 }).translate(lx, h, 0).rotateY(ry).translate(x, cy, z);
        if (i % 2 === 0) CB.add('castle', g);
      }
      addBox(x, z, w / 2, d / 2, ry);
    };
    castleWall(-15, cz0, 24, 3, 11); castleWall(15, cz0, 24, 3, 11);
    CB.add('castle', boxGeo(6, 4, 3, { tile: 2.4 }).translate(0, cy + 7, cz0));
    // porte : voile sombre + herse séparés (la quête des éclats les ouvre)
    const gateDark = new THREE.Mesh(new THREE.PlaneGeometry(6, 7).translate(0, 3.5, 0), M.dark);
    gateDark.position.set(0, cy, cz0 + 1.2); root.add(gateDark);
    const port = new THREE.Mesh(new THREE.PlaneGeometry(5.8, 6.8).translate(0, 3.4, 0), M.grid);
    port.position.set(0, cy, cz0 + 1.45); root.add(port);
    extras.gate = { dark: gateDark, port, col: addBox(0, cz0, 3, 1.5), y0: cy };
    castleWall(-27, -187, 58, 3, 10, E); castleWall(27, -187, 58, 3, 10, E); castleWall(0, -216, 54, 3, 10);
    const tw = (x, z, r, h, roofH, extra = {}) => roundTower(CB, { x, y: cy, z, r, h, roofH, roofR: r + 1.1, mat: 'castle', roofMat: 'slate', grid: r > 3 ? 6 : 4, seed: Math.floor(R(1, 1e5)), lit: 0.9, ...extra });
    tw(-6.5, cz0 + 0.5, 3.6, 17, 7.5); tw(6.5, cz0 + 0.5, 3.6, 17, 7.5);
    tw(-27, -160, 4.6, 19, 9); tw(27, -160, 4.6, 19, 9); tw(-27, -215, 4.2, 18, 8.5); tw(27, -215, 4.2, 18, 8.5);
    tw(-15, -193, 3.6, 31, 10.5); tw(15, -193, 3.6, 31, 10.5); tw(-10, -208, 3.1, 37, 11); tw(10, -208, 3.1, 37, 11);
    tw(-20, -176, 2.6, 24, 8); tw(20, -176, 2.6, 24, 8);
    // grand logis
    CB.add('castle', boxGeo(26, 17, 18, { tile: 2.4 }).translate(0, cy, -180));
    {
      const hs = 10, rise = 8;
      const sl = boxGeo(27, 0.3, Math.hypot(hs, rise) + 0.3, { tile: 2 }); sl.translate(0, -0.15, 0);
      const b = sl.clone(); xf(b, 0, 0, 0, 0, -Math.atan(rise / hs)); b.translate(0, cy + 17 + rise / 2, -180 - hs / 2);
      CB.add('slate', b);
      const f2 = sl.clone(); xf(f2, 0, 0, 0, 0, Math.atan(rise / hs)); f2.translate(0, cy + 17 + rise / 2, -180 + hs / 2);
      CB.add('slate', f2);
      const tri = new THREE.Shape([new THREE.Vector2(-9, 0), new THREE.Vector2(9, 0), new THREE.Vector2(0, rise * 0.9)]);
      const gb = new THREE.ExtrudeGeometry(tri, { depth: 26, bevelEnabled: false }); gb.rotateY(E); gb.translate(-13, cy + 17, -180); projUV(gb, 2.4);
      CB.add('castle', gb);
    }
    for (let row = 0; row < 3; row++) for (let i = 0; i < 9; i++) {
      const p = new THREE.PlaneGeometry(1.1, 2.2); p.translate(-10.4 + i * 2.6, cy + 3 + row * 4.8 + 1.1, -170.95);
      CB.add(rnd() < 0.85 ? 'windowArch' : 'windowDark', p);
    }
    addBox(0, -180, 13, 9);
    // donjon + flèche
    CB.add('castle', boxGeo(12, 26, 12, { tile: 2.4 }).translate(0, cy, -199));
    roundTower(CB, { x: 0, y: cy + 26, z: -199, r: 5, h: 18, roofH: 20, roofR: 6.4, mat: 'castle', roofMat: 'slate', grid: 7, seed: 99, lit: 0.95 });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) roundTower(CB, { x: sx * 6, y: cy + 14, z: -199 + sz * 6, r: 1.4, h: 16, roofH: 5, roofR: 1.9, mat: 'castle', roofMat: 'slate', windows: 2, seed: 50 + sx + sz * 3 });
    for (let row = 0; row < 4; row++) for (const fz of [-192.95]) for (let i = 0; i < 3; i++) {
      if (row === 0 && i === 1) continue;
      const p = new THREE.PlaneGeometry(1.0, 2.0); p.translate(-3.4 + i * 3.4, cy + 4 + row * 5.5 + 1, fz);
      CB.add('windowArch', p);
    }
    addBox(0, -199, 6, 6);
    // bannières
    for (const sx of [-1, 1]) {
      const b = new THREE.PlaneGeometry(1.6, 3.2); b.translate(sx * 6.5, cy + 12, cz0 + 4.2);
      CB.add('banner', b);
    }
    // lanternes de la porte
    wallLantern(CB, null, -3.6, cy + 4.2, cz0 + 1.5, 'warm');
    wallLantern(CB, null, 3.6, cy + 4.2, cz0 + 1.5, 'warm');
    anchors.gate = V3(0, cy, cz0 + 4.5);
    anchors.sentinel = V3(3.2, cy, cz0 + 4.0);
    noTree(0, -188, 74);
  }
  root.add(CB.build(M, { castShadow: quality > 1, name: 'castle' }));

  // =============== PONT DE LA GORGE ===============
  const BB = new Batch();
  {
    const B0 = L.BRIDGE, by = B0.y;
    const sh = new THREE.Shape();
    sh.moveTo(B0.z0, -10); sh.lineTo(B0.z1, -10); sh.lineTo(B0.z1, by); sh.lineTo(B0.z0, by); sh.closePath();
    const arch = (zc, a, spring, b) => {
      const h = new THREE.Path();
      h.moveTo(zc - a, -9.8); h.lineTo(zc - a, spring); h.absellipse(zc, spring, a, b, Math.PI, 0, true); h.lineTo(zc + a, -9.8); h.closePath();
      sh.holes.push(h);
    };
    const rz = L.riverZ(B0.x);
    arch(rz, 10.5, -4.2, 8.2); arch(rz - 16.5, 4, -0.5, 4.5); arch(rz + 17, 3.6, 0, 4);
    const ex = new THREE.ExtrudeGeometry(sh, { depth: B0.w, bevelEnabled: false, curveSegments: 16 });
    ex.rotateY(-E); ex.translate(B0.x + B0.w / 2, 0, 0);
    projUV(ex, 2.2);
    BB.add('bridge', ex);
    const deck = new THREE.PlaneGeometry(B0.w - 1, B0.z1 - B0.z0, 2, 10); deck.rotateX(-E); deck.translate(B0.x, by + 0.03, (B0.z0 + B0.z1) / 2);
    const U = deck.attributes.uv, P = deck.attributes.position;
    for (let i = 0; i < U.count; i++) U.setXY(i, P.getX(i) / 3, P.getZ(i) / 3);
    BB.add('cobble', deck);
    const zc = (B0.z0 + B0.z1) / 2, len = B0.z1 - B0.z0;
    for (const s of [-1, 1]) {
      const px = B0.x + s * (B0.w / 2 - 0.25);
      BB.add('bridge', boxGeo(0.5, 1.0, len, { tile: 2 }).translate(px, by, zc));
      BB.add('stone', boxGeo(0.66, 0.14, len, { tile: 2 }).translate(px, by + 1.0, zc));
      addBox(px, zc, 0.35, len / 2, 0, { ymax: by + 2, ymin: by - 1.5 });
      for (const ez of [B0.z0 + 0.5, B0.z1 - 0.5]) {
        BB.add('bridge', boxGeo(0.9, 1.7, 0.9, { tile: 1 }).translate(px, by, ez));
        lampPost(BB, px, by + 1.7, ez, { arm: false, h: 0.6 });
      }
    }
    addSurface(B0.x, zc, B0.w / 2, len / 2, 0, by, by, 'stone');
    // piles (bloquent seulement sous le tablier)
    addBox(B0.x, rz - 11.5, B0.w / 2, 1.2, 0, { ymax: by - 1 });
    addBox(B0.x, rz + 11.5, B0.w / 2, 1.6, 0, { ymax: by - 1 });
    anchors.bridgeMid = V3(B0.x, by, rz);
    anchors.scale = V3(12, 0, L.riverZ(12) - 7.0); anchors.scale.y = gY(anchors.scale.x, anchors.scale.z);
  }
  // pêcheur sous le pont
  {
    const fx = 21, fz = L.riverZ(21) - 7.3;
    anchors.tobias = V3(fx, gY(fx, fz), fz);
    const cx = 24.5, cz = L.riverZ(24.5) - 7.6, cyy = gY(cx, cz);
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; BB.add('rockBare', new THREE.DodecahedronGeometry(0.22, 0).translate(cx + Math.cos(a) * 0.55, cyy + 0.1, cz + Math.sin(a) * 0.55)); }
    for (let i = 0; i < 3; i++) BB.add('beam', cylGeo(0.07, 0.07, 1.0, 5).rotateZ(E).rotateY(i * 1.05).translate(cx, cyy + 0.15, cz));
    const lf = addLight(cx, cyy + 0.6, cz, 0xff8a3a, 7, 10, 0.5, 2);
    W.fires.push({ x: cx, y: cyy + 0.2, z: cz, kind: 'camp', light: lf });
    addCircle(cx, cz, 0.7);
    BB.add('wood', cylGeo(0.3, 0.3, 0.45, 8).translate(fx - 0.5, anchors.tobias.y, fz - 0.4));
  }
  // grotte (extrémité est)
  {
    const x = L.GORGE.e0 - 1.5, z = L.riverZ(x), y = L.riverWaterY(x);
    const tor = new THREE.TorusGeometry(7, 2.4, 8, 14, Math.PI); tor.rotateY(E); tor.translate(x, y, z);
    BB.add('rock', tor);
    const disc = new THREE.CircleGeometry(6.2, 16, 0, Math.PI); disc.rotateY(-E); disc.translate(x + 1.5, y, z);
    BB.add('dark', disc);
    anchors.cave = V3(x, y, z);
  }
  root.add(BB.build(M, { castShadow: quality > 1, name: 'bridge' }));

  // =============== PHARE DE LA POINTE-AUX-LUNES ===============
  const LB = new Batch();
  {
    const { x, z } = L.LIGHTHOUSE, y = gY(x, z);
    const doorA = Math.atan2(166 - x, -31 - z);
    roundTower(LB, { x, y, z, r: 3.7, h: 20, taper: 0.22, mat: 'lhStone', windows: 4, door: doorA, seed: 5, lit: 0.7, winA: doorA + 1 });
    const top = 2.9;
    LB.add('stone', cylGeo(top + 0.9, top + 0.5, 0.5, 16).translate(x, y + 19.5, z));
    for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; LB.add('iron', boxGeo(0.06, 0.9, 0.06).translate(x + Math.cos(a) * (top + 0.75), y + 20, z + Math.sin(a) * (top + 0.75))); }
    LB.add('iron', new THREE.TorusGeometry(top + 0.75, 0.05, 4, 32).rotateX(E).translate(x, y + 20.9, z));
    for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; LB.add('lhStone', boxGeo(0.34, 3.3, 0.34, { tile: 1 }).translate(x + Math.cos(a) * 2.2, y + 20, z + Math.sin(a) * 2.2)); }
    LB.add('lhStone', cylGeo(2.5, 2.5, 0.3, 8).translate(x, y + 23.3, z));
    LB.add('slate', coneGeo(3.3, 4.6, 8, { baseY: y + 23.5 }).translate(x, 0, z));
    LB.add('iron', coneGeo(0.12, 1.8, 6, { baseY: y + 27.9 }).translate(x, 0, z));
    LB.add('gold', new THREE.SphereGeometry(0.2, 8, 6).translate(x, y + 29.9, z));
    anchors.lhTop = V3(x, y + 21.8, z);
    anchors.lhDoor = V3(x + Math.sin(doorA) * 4.6, y, z + Math.cos(doorA) * 4.6);
    // chaumière de la gardienne
    house(LB, { x: 158, y: gY(158, -50), z: -50, ry: 0.9, w: 7, d: 6, floors: 1, style: 'stone', stoneKey: 'lhStone', seed: 77, lanternP: 1 });
    noTree(x, z, 14); noTree(158, -50, 8);
    anchors.ysolde = V3(165.5, gY(165.5, -34), -34);
  }
  root.add(LB.build(M, { castShadow: quality > 1, name: 'lighthouse' }));

  // =============== CLAIRIÈRE DE ZÉPHYRIN ===============
  const GB = new Batch();
  {
    const { x: gx, z: gz } = L.GROVE;
    const gy = gY(gx, gz);
    noTree(gx, gz, 16);
    // arbre géant tordu
    const tx = 41, tz = 178, ty = gY(tx, tz);
    const r2 = mulberry32(55);
    const pts = [];
    for (let i = 0; i < 8; i++) { const a = i * 0.7; pts.push(V3(tx + Math.sin(a) * 1.2 * (i / 7), ty - 1 + i * 2.3, tz + Math.cos(a) * 1.2 * (i / 7))); }
    GB.add('bark', taperTube(pts, 2.6, 0.9, 12, 24));
    for (let k = 0; k < 7; k++) {
      const a = k / 7 * Math.PI * 2 + r2() * 0.4, L0 = 4 + r2() * 3;
      GB.add('bark', taperTube([V3(tx, ty + 2.5, tz), V3(tx + Math.cos(a) * 2.2, ty + 1.0, tz + Math.sin(a) * 2.2), V3(tx + Math.cos(a) * L0, ty - 0.4, tz + Math.sin(a) * L0), V3(tx + Math.cos(a + 0.3) * (L0 + 2), ty - 1.2, tz + Math.sin(a + 0.3) * (L0 + 2))], 1.0, 0.15, 7, 10));
    }
    const fol = [];
    for (let k = 0; k < 6; k++) {
      const a = k / 6 * Math.PI * 2 + r2(), base = pts[4 + (k % 3)];
      const end = V3(base.x + Math.cos(a) * (5 + r2() * 3), base.y + 3 + r2() * 3, base.z + Math.sin(a) * (5 + r2() * 3));
      GB.add('bark', taperTube([base.clone(), base.clone().lerp(end, 0.5).add(V3(0, 1.5, 0)), end], 0.7, 0.2, 7, 8));
      const s = new THREE.IcosahedronGeometry(3 + r2() * 2, 1); s.translate(end.x, end.y + 1, end.z); fol.push(s);
    }
    const s0 = new THREE.IcosahedronGeometry(5, 1); s0.translate(tx, ty + 18, tz); fol.push(s0);
    GB.add('leavesDark', mergeAll(fol));
    addCircle(tx, tz, 2.8);
    // chaudron
    const { x: cx, z: cz } = L.CAULDRON, cy = gY(cx, cz);
    const prof = [[0, 0.15], [0.5, 0.12], [0.88, 0.3], [1.06, 0.6], [1.1, 0.85], [1.0, 1.1], [0.92, 1.22], [1.0, 1.27], [1.0, 1.33], [0.9, 1.33]].map(([a, b]) => new THREE.Vector2(a, b));
    const lathe = new THREE.LatheGeometry(prof, 20);
    // chaudron à hauteur de taille (comme sur la photo) : tout est réduit autour de son pied
    const CS = new THREE.Matrix4().makeTranslation(cx, cy, cz).multiply(new THREE.Matrix4().makeScale(0.78, 0.78, 0.78)).multiply(new THREE.Matrix4().makeTranslation(-cx, -cy, -cz));
    GB.add('iron', lathe.translate(cx, cy + 0.12, cz), CS);
    for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; GB.add('iron', coneGeo(0.12, 0.5, 5).rotateX(Math.PI).translate(cx + Math.cos(a) * 0.6, cy + 0.5, cz + Math.sin(a) * 0.6), CS); }
    for (const s of [-1, 1]) GB.add('iron', new THREE.TorusGeometry(0.22, 0.04, 6, 12).rotateY(E).translate(cx + s * 1.05, cy + 1.25, cz), CS);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; GB.add('beam', cylGeo(0.08, 0.08, 0.9, 5).rotateZ(E).rotateY(a).translate(cx, cy + 0.12, cz), CS); }
    GB.add('ember', new THREE.CircleGeometry(0.6, 10).rotateX(-E).translate(cx, cy + 0.08, cz), CS);
    GB.add('brew', new THREE.CircleGeometry(0.93, 20).rotateX(-E).translate(cx, cy + 1.2, cz), CS); // potion trouble à ras bord
    addCircle(cx, cz, 1.0);
    anchors.cauldron = V3(cx, cy + 0.95, cz);
    anchors.zephyrin = V3(cx + 0.4, cy, cz + 1.85); // derrière le chaudron, face au sentier (comme sur la photo)
    const lc = addLight(cx, cy + 1.8, cz, 0x8fe8c4, 3.2, 10, 0.25, 3);
    W.fires.push({ x: cx, y: cy + 1.05, z: cz, kind: 'cauldron', light: lc });
    addGlow(cx, cy, cz, 7, 0x2cff8a, 0.3);
    // muret en ruine + lanterne
    for (let i = 0; i < 6; i++) { const h = 1.2 + rnd() * 1.6; GB.add('stone', boxGeo(1.9, h, 0.9, { tile: 1.6 }).translate(cx - 9 + i * 1.95, gY(cx - 9 + i * 1.95, cz + 7) - 0.2, cz + 7 + Math.sin(i) * 0.4)); }
    addBox(cx - 4, cz + 7, 6, 0.6);
    lampPost(GB, cx - 5, gY(cx - 5, cz + 5.6), cz + 5.6, { h: 2.6 });
    // fioles
    const bottle = (bx, bz, col, s = 1) => {
      const by = gY(bx, bz);
      const pr = [[0, 0], [0.16, 0.02], [0.2, 0.15], [0.19, 0.3], [0.08, 0.42], [0.06, 0.6], [0.07, 0.62], [0, 0.62]].map(([a, b]) => new THREE.Vector2(a * s, b * s));
      const gl = new THREE.LatheGeometry(pr, 10).translate(bx, by, bz);
      const liq = new THREE.LatheGeometry([[0, 0.02], [0.15, 0.04], [0.18, 0.15], [0.17, 0.26], [0, 0.26]].map(([a, b]) => new THREE.Vector2(a * s, b * s)), 10).translate(bx, by, bz);
      GB.add('glass', gl); GB.add('potion_' + col, liq);
      GB.add('wood', cylGeo(0.05 * s, 0.06 * s, 0.1 * s, 6).translate(bx, by + 0.6 * s, bz));
    };
    const bot = [[cx - 2.6, cz + 1.8, 'green', 1.6], [cx - 3.1, cz + 1.2, 'purple', 1.2], [cx - 2.2, cz + 2.5, 'blue', 1.0], [cx + 2.8, cz + 2.4, 'pink', 1.4], [cx + 3.3, cz + 1.9, 'green', 1.0], [cx - 3.5, cz - 0.5, 'blue', 1.3]];
    for (const b of bot) bottle(...b);
    // souche-table
    GB.add('bark', cylGeo(0.7, 0.85, 0.8, 10).translate(cx + 3.4, gY(cx + 3.4, cz + 3.4), cz + 3.4));
    bottle(cx + 3.3, cz + 3.3, 'purple', 1.1);
    addCircle(cx + 3.4, cz + 3.4, 0.9);
    // cercle de runes
    anchors.runeCircle = V3(cx, cy + 0.06, cz);
  }
  // fioles : matériaux
  M.brew = new THREE.MeshStandardMaterial({ color: 0x18241c, roughness: 0.15, metalness: 0.2, emissive: 0x1a4a32, emissiveIntensity: 0.35, envMapIntensity: 1.4 });
  M.glass = new THREE.MeshStandardMaterial({ color: 0x9fb8ff, transparent: true, opacity: 0.35, roughness: 0.05, metalness: 0.1, envMapIntensity: 2.5, depthWrite: false });
  for (const [k, c] of Object.entries({ green: 0x3cff8a, purple: 0xa45cff, blue: 0x3c8cff, pink: 0xff5cc4 })) M['potion_' + k] = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: 3 });
  root.add(GB.build(M, { name: 'grove' }));

  // =============== RUINES DE VIEILLE-GARDE ===============
  const RB = new Batch();
  {
    const { x: rx, z: rz } = L.RUINS, ry0 = gY(rx, rz);
    noTree(rx, rz, 18);
    const wall = (ax, az, bx, bz, hmax) => {
      const len = Math.hypot(bx - ax, bz - az), n = Math.ceil(len / 1.6), ry = Math.atan2(bx - ax, bz - az);
      for (let i = 0; i < n; i++) {
        const t = (i + 0.5) / n, x = lerp(ax, bx, t), z = lerp(az, bz, t);
        const h = Math.max(0.4, hmax * (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7 + ax))) * (rnd() < 0.2 ? 0.3 : 1));
        RB.add('hamlet', boxGeo(len / n + 0.05, h, 1.0, { tile: 2 }).rotateY(ry + E).translate(x, gY(x, z) - 0.3, z));
      }
      addBox((ax + bx) / 2, (az + bz) / 2, len / 2, 0.55, ry + E);
    };
    wall(rx - 12, rz - 9, rx + 6, rz - 9, 4.5); wall(rx + 10, rz - 9, rx + 12, rz + 8, 3.5);
    wall(rx - 12, rz + 10, rx - 3, rz + 10, 5); wall(rx - 13, rz - 6, rx - 13, rz + 8, 4);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2, x = rx + Math.cos(a) * 6.5, z = rz + 2 + Math.sin(a) * 5;
      const h = i % 3 === 0 ? 1.2 : 3.5 + rnd() * 2.5;
      RB.add('hamlet', cylGeo(0.55, 0.62, h, 10, { tile: 1.5 }).translate(x, gY(x, z) - 0.2, z));
      RB.add('hamlet', boxGeo(1.5, 0.4, 1.5, { tile: 1 }).translate(x, gY(x, z) - 0.2, z));
      addCircle(x, z, 0.7);
    }
    RB.add('hamlet', cylGeo(0.55, 0.55, 5, 10, { tile: 1.5 }).rotateZ(E).rotateY(0.6).translate(rx + 2, ry0 + 0.4, rz - 4));
    // autel + brasero
    const ax = rx - 10, az = rz + 8, ay = gY(ax, az);
    RB.add('hamlet', boxGeo(3.4, 0.5, 2.4, { tile: 1.2 }).translate(ax, ay - 0.1, az));
    RB.add('hamlet', boxGeo(2.4, 1.0, 1.6, { tile: 1.2 }).translate(ax, ay + 0.4, az));
    const bowl = new THREE.LatheGeometry([[0, 0], [0.5, 0.05], [0.8, 0.35], [0.85, 0.45], [0.75, 0.45]].map(([a, b]) => new THREE.Vector2(a, b)), 14);
    RB.add('iron', bowl.translate(ax, ay + 1.4, az));
    addBox(ax, az, 1.7, 1.2);
    anchors.altar = V3(ax, ay + 1.9, az);
    for (const [bx, bz] of [[rx + 4, rz + 6], [rx - 4, rz - 5], [rx + 6, rz - 4]]) {
      const by = gY(bx, bz);
      RB.add('iron', cylGeo(0.4, 0.15, 1.1, 8).translate(bx, by, bz));
      const lb = addLight(bx, by + 1.6, bz, 0xb04cff, 6, 11, 0.5, 1.5);
      W.fires.push({ x: bx, y: by + 1.15, z: bz, kind: 'purple', light: lb });
      addCircle(bx, bz, 0.4);
    }
    // ossements
    for (let i = 0; i < 8; i++) { const x = rx + R(-9, 9), z = rz + R(-7, 7); RB.add('bone', cylGeo(0.05, 0.05, 0.6, 4).rotateZ(E).rotateY(R(0, 3)).translate(x, gY(x, z) + 0.05, z)); }
    anchors.ruins = V3(rx, ry0, rz);
  }
  root.add(RB.build(M, { castShadow: quality > 1, name: 'ruins' }));

  // =============== HAMEAU-DE-PIERRE ===============
  const HB = new Batch();
  {
    const hy = 8;
    const sh = (x, z, ry, w, d, f, ex = {}) => house(HB, { x, y: gY(x, z), z, ry, w, d, floors: f, style: 'stone', stoneKey: 'hamlet', seed: Math.floor(R(1, 1e6)), lit: 0.9, ...ex });
    sh(-53, -98, -0.67, 8, 7, 2); sh(-63, -107, -0.67, 8, 7, 1, { lanternP: 1 }); sh(-75, -116, -0.4, 7, 6, 2);
    sh(-65, -83.5, 2.47, 8, 7, 2, { lanternP: 1 }); sh(-92, -104, 1.7, 7, 6, 1); sh(-58, -78, 2.6, 7, 6, 1);
    roundTower(HB, { x: -80, y: gY(-80, -91), z: -91, r: 3.6, h: 15, roofH: 6.5, roofR: 4.4, mat: 'hamlet', roofMat: 'roof', windows: 4, seed: 3, lit: 1, door: 0.7 });
    lampPost(HB, -68, gY(-68, -94), -94, { ry: -0.6 });
    lampPost(HB, -80, gY(-80, -112), -112, { ry: 2.4 });
    // brasero de garde
    const bx = -66, bz = -103, by = gY(bx, bz);
    HB.add('iron', cylGeo(0.5, 0.2, 1.2, 8).translate(bx, by, bz));
    const lb = addLight(bx, by + 1.8, bz, 0xff8a3a, 7, 12, 0.5, 2);
    W.fires.push({ x: bx, y: by + 1.25, z: bz, kind: 'camp', light: lb });
    addCircle(bx, bz, 0.5);
    anchors.aldric = V3(-68.5, gY(-68.5, -100.5), -100.5);
    noTree(-72, -100, 22);
    noTree(L.ARENA.x, L.ARENA.z, 24);
    noTree(L.COLOSSUS.x, L.COLOSSUS.z, 16);
    // cimetière
    for (let i = 0; i < 9; i++) {
      const x = -40 + (i % 3) * 2.6 + R(-0.4, 0.4), z = -96 + Math.floor(i / 3) * 2.8, y = gY(x, z);
      const st = new THREE.Shape(); st.moveTo(-0.4, 0); st.lineTo(-0.4, 0.8); st.absarc(0, 0.8, 0.4, Math.PI, 0, true); st.lineTo(0.4, 0); st.closePath();
      const g = new THREE.ExtrudeGeometry(st, { depth: 0.18, bevelEnabled: false }); projUV(g, 1);
      HB.add('hamlet', g.rotateZ(R(-0.15, 0.15)).rotateY(R(-0.2, 0.2) + 0.2).translate(x, y - 0.1, z));
      addCircle(x, z, 0.45);
    }
    anchors.cemetery = V3(-37, gY(-37, -93), -93);
  }
  root.add(HB.build(M, { castShadow: quality > 1, name: 'hamlet' }));

  // =============== CERCLE DES VEILLEURS ===============
  const SB = new Batch();
  {
    const { x: sx, z: sz } = L.STONECIRCLE;
    for (let i = 0; i < 9; i++) {
      const a = i / 9 * Math.PI * 2, x = sx + Math.cos(a) * 8, z = sz + Math.sin(a) * 8, y = gY(x, z);
      const h = 3.2 + rnd() * 1.8;
      SB.add('rockBare', boxGeo(1.3, h, 0.8, { tile: 1.5 }).rotateX(R(-0.08, 0.08)).rotateY(-a + E).translate(x, y - 0.4, z));
      SB.add('rune', boxGeo(0.12, 1.2, 0.1).translate(0, 1.0, 0.42).rotateY(-a + E + Math.PI).translate(x, y, z));
      addCircle(x, z, 0.8);
    }
    SB.add('rockBare', cylGeo(1.6, 1.8, 0.5, 12).translate(sx, gY(sx, sz) - 0.1, sz));
    anchors.circle = V3(sx, gY(sx, sz) + 0.4, sz);
    addLight(sx, gY(sx, sz) + 2, sz, 0x58b8ff, 5, 12, 0.3, 1);
    noTree(sx, sz, 12);
  }
  root.add(SB.build(M, { name: 'circle' }));

  // =============== VÉGÉTATION, ROCHERS ===============
  const inGorge = (x, z, m = 24) => x > L.GORGE.w0 - 10 && x < L.GORGE.e0 + 10 && Math.abs(z - L.riverZ(x)) < m;
  const onPlaza = (x, z, m = 1) => L.PLAZAS.some((p) => (p.type === 'disc' ? Math.hypot(x - p.x, z - p.z) < p.r + m : Math.abs(x - p.x) < p.hx + m && Math.abs(z - p.z) < p.hz + m));
  const onSurf = (x, z, m = 1) => W.surfaces.some((s) => { const dx = x - s.x, dz = z - s.z, lx = dx * s.c - dz * s.s, lz = dx * s.s + dz * s.c; return Math.abs(lx) <= s.hx + m && Math.abs(lz) <= s.hz + m; });
  const okTree = (x, z, minD = 3.5) => {
    if (Math.abs(x) > 252 || Math.abs(z) > 252) return false;
    const h = gY(x, z);
    if (h < 1.2 || slopeAt(x, z) > 0.75) return false;
    if (x > L.coastX(z) - 24) return false;
    if (inGorge(x, z) || onSurf(x, z, 2)) return false;
    const dc = Math.hypot(x - L.CASTLE.x, z - L.CASTLE.z);
    if (dc < L.CASTLE.rChasm + 4) return false;
    if (Math.abs(x) < 8 && z < -95 && z > -160) return false;
    for (const c of clear) if (Math.hypot(x - c.x, z - c.z) < c.r) return false;
    const nr = nearestRoad(x, z);
    if (nr && nr.d < minD) return false;
    for (const c of nearColliders(x, z)) {
      if (c.t === 'canopy') continue;
      if (c.t === 'b' ? Math.hypot(x - c.x, z - c.z) < Math.hypot(c.hx, c.hz) + 2 : Math.hypot(x - c.x, z - c.z) < c.r + 1.5) return false;
    }
    return true;
  };
  const treeM = { pine: [], oak0: [], oak1: [], dead: [] };
  const placeTrees = (n, fn, kind) => {
    let placed = 0, tries = 0;
    while (placed < n && tries < n * 30) {
      tries++;
      const p = fn();
      if (!p || !okTree(p[0], p[1])) continue;
      const [x, z] = p, s = kind === 'pine' ? R(0.8, 1.5) : R(0.85, 1.35);
      const by = gY(x, z) - 0.3;
      treeM[kind === 'oak' ? (rnd() < 0.5 ? 'oak0' : 'oak1') : kind].push(matrixOf(x, by, z, R(0, 6.28), s));
      extras.trees.push({ x, z, s, kind });
      addCircle(x, z, kind === 'pine' ? 0.45 * s : 0.75 * s);
      if (kind === 'pine') addCanopy(x, z, 2.7 * s, by + 1.0 * s, by + 8.6 * s, true);
      else if (kind === 'oak') addCanopy(x, z, 3.9 * s, by + 4.0 * s, by + 11 * s);
      placed++;
    }
  };
  const q = quality;
  placeTrees(Math.round(360 * (0.6 + q * 0.2)), () => [R(-250, 250), R(98, 250)], 'oak');
  placeTrees(Math.round(260 * (0.6 + q * 0.2)), () => [R(-250, 250), R(98, 250)], 'pine');
  placeTrees(Math.round(330 * (0.6 + q * 0.2)), () => { const a = R(0, 6.28), r = R(62, 250); return [Math.cos(a) * r, -15 + Math.sin(a) * r * 0.9]; }, 'pine');
  placeTrees(60, () => [R(-230, -60), R(-160, 60)], 'pine');
  placeTrees(28, () => { const a = R(0, 6.28), r = R(4, 30); return [L.RUINS.x + Math.cos(a) * r, L.RUINS.z + Math.sin(a) * r]; }, 'dead');
  placeTrees(16, () => { const a = R(0, 6.28), r = R(20, 50); return [-80 + Math.cos(a) * r, -115 + Math.sin(a) * r]; }, 'dead');
  placeTrees(14, () => [R(-150, -60), R(-60, 40)], 'dead');
  // pins du promontoire du phare (photo du phare : silhouettes de pins sur la falaise)
  for (let i = 0, n = 0; i < 400 && n < 9; i++) {
    const a = R(0, 6.28), r = R(9, 27), x = L.LIGHTHOUSE.x + Math.cos(a) * r, z = L.LIGHTHOUSE.z + Math.sin(a) * r;
    if (x > L.coastX(z) - 9 || gY(x, z) < 1.6 || slopeAt(x, z) > 0.85 || onSurf(x, z, 2)) continue;
    if (z > L.LIGHTHOUSE.z + 3 && x > L.LIGHTHOUSE.x - 12) continue; // dégage la vue depuis la plage
    const nr = nearestRoad(x, z);
    if ((nr && nr.d < 6.5) || Math.hypot(x - 158, z + 50) < 8 || Math.hypot(x - 165.5, z + 34) < 3) continue;
    if (nearColliders(x, z).some((c) => c.t !== 'canopy' && (c.t === 'b' ? Math.hypot(x - c.x, z - c.z) < Math.hypot(c.hx, c.hz) + 1.5 : Math.hypot(x - c.x, z - c.z) < c.r + 1.4))) continue;
    const s = R(1.1, 1.65), by = gY(x, z) - 0.3;
    treeM.pine.push(matrixOf(x, by, z, R(0, 6.28), s));
    extras.trees.push({ x, z, s, kind: 'pine' });
    addCircle(x, z, 0.45 * s); addCanopy(x, z, 2.7 * s, by + 1.0 * s, by + 8.6 * s, true);
    n++;
  }
  const pg = pineGeos(1), og0 = oakGeos(2), og1 = oakGeos(7), dg = deadTreeGeo(3);
  const sh = quality > 1;
  root.add(instanced(pg.trunk, M.bark, treeM.pine, { shadow: sh }));
  root.add(instanced(pg.fol, M.pine, treeM.pine, { shadow: sh, colors: treeM.pine.map(() => new THREE.Color().setHSL(0.36 + rnd() * 0.12, 0.3, 0.38 + rnd() * 0.25)) }));
  root.add(instanced(og0.trunk, M.bark, treeM.oak0, { shadow: sh }));
  root.add(instanced(og0.fol, M.leaves, treeM.oak0, { shadow: sh, colors: treeM.oak0.map(() => new THREE.Color().setHSL(0.47 + rnd() * 0.1, 0.4, 0.4 + rnd() * 0.25)) }));
  root.add(instanced(og1.trunk, M.bark, treeM.oak1, { shadow: sh }));
  root.add(instanced(og1.fol, M.leaves, treeM.oak1, { shadow: sh, colors: treeM.oak1.map(() => new THREE.Color().setHSL(0.5 + rnd() * 0.1, 0.4, 0.4 + rnd() * 0.25)) }));
  root.add(instanced(dg, M.bark, treeM.dead, { shadow: sh }));

  // rochers
  const rockM = [[], [], []];
  const addRock = (x, z, s, sink = 0.3) => { if (onSurf(x, z, s * 0.6)) return; rockM[Math.floor(rnd() * 3)].push(matrixOf(x, gY(x, z) - s * sink, z, R(0, 6.28), s, R(-0.3, 0.3), R(-0.3, 0.3))); if (s > 1.3) addCircle(x, z, s * 0.75); };
  for (let x = L.GORGE.w0; x < L.GORGE.e0; x += 3.2) {
    for (const side of [-1, 1]) {
      if (Math.abs(x - L.BRIDGE.x) < 6) continue;
      if (side < 0 && x > 8 && x < 64) { if (rnd() < 0.6) continue; }
      const rz = L.riverZ(x);
      const d = R(9.5, 19), z = rz + side * d;
      addRock(x + R(-1, 1), z, R(1.2, 3.6) * (d > 15 ? 1.3 : 1), 0.35);
      if (rnd() < 0.5) { const d2 = R(6.5, 9); addRock(x + R(-1.5, 1.5), rz + side * d2, R(0.5, 1.2), 0.4); }
      for (let k = 0; k < 3; k++) {
        const fd = R(8, 22), fx = x + R(-1.6, 1.6), fz = rz + side * fd;
        extras.flowers.push(fx, gY(fx, fz) + 0.15, fz, 0.35, 0.6, 1.0);
      }
    }
  }
  for (let i = 0; i < 260; i++) {
    const x = R(-250, 250), z = R(-250, 250);
    const sl = slopeAt(x, z);
    if (sl < 0.5 && rnd() < 0.7) continue;
    if (!okTree(x, z, 2.5) && sl < 0.75) continue;
    if (gY(x, z) < 0.5 || inGorge(x, z, 22)) continue;
    addRock(x, z, R(1, 4), 0.4);
  }
  // rochers du promontoire / sentier du phare / plage
  for (let i = 0; i < 70; i++) {
    const a = R(0, 6.28), r = R(8, 38), x = 166 + Math.cos(a) * r, z = -38 + Math.sin(a) * r;
    const nr = nearestRoad(x, z);
    if (nr && nr.d < 1.5) continue;
    if (Math.hypot(x - L.LIGHTHOUSE.x, z - L.LIGHTHOUSE.z) < 7 || gY(x, z) < -0.5) continue;
    addRock(x, z, R(1.2, 3.8), 0.45);
  }
  for (let i = 0; i < 26; i++) { const z = R(-4, 48), x = L.coastX(z) - R(6, 16); if (Math.hypot(x - 184, z - 28) < 3) continue; addRock(x, z, R(0.8, 2.4), 0.5); }
  // tête du colosse endormi : rochers autour
  for (let i = 0; i < 18; i++) { const a = R(0, 6.28), r = R(10, 22); addRock(L.COLOSSUS.x + Math.cos(a) * r, L.COLOSSUS.z + Math.sin(a) * r, R(1, 3), 0.4); }
  const rgs = [rockGeo(1, 2), rockGeo(2, 2), rockGeo(3, 1)];
  rockM.forEach((list, i) => list.length && root.add(instanced(rgs[i], M.rock, list, { shadow: sh })));

  // champignons lumineux
  const mg = mushroomGeos();
  const mush = { purple: [], blue: [], pink: [], green: [] };
  const allMush = [];
  const addMush = (x, z, s, col) => { const m = matrixOf(x, gY(x, z) - 0.05, z, R(0, 6.28), s, R(-0.2, 0.2), R(-0.2, 0.2)); mush[col].push(m); allMush.push(m); };
  const cols = ['purple', 'blue', 'pink', 'green'];
  for (const m of treeM.oak0.concat(treeM.oak1, treeM.pine.filter(() => rnd() < 0.25))) {
    const p = new THREE.Vector3().setFromMatrixPosition(m);
    if (p.z < 95 && rnd() < 0.75) continue;
    if (rnd() < 0.3) continue;
    const n = 1 + Math.floor(rnd() * 3), col = cols[Math.floor(rnd() * 4)];
    for (let k = 0; k < n; k++) { const a = R(0, 6.28), r = R(1.0, 2.4); addMush(p.x + Math.cos(a) * r, p.z + Math.sin(a) * r, R(0.6, 1.6), col); }
  }
  {
    const { x: cx, z: cz } = L.CAULDRON;
    // grands champignons en couronne autour de la clairière, petits au sol ; le centre reste dégagé
    const big = [[-6.2, 2.0, 3.6, 'purple'], [-7.0, -0.6, 2.6, 'blue'], [-4.6, 5.0, 2.2, 'pink'], [-8.2, 3.6, 3.0, 'green'], [6.6, 1.4, 2.8, 'blue'], [7.4, 4.0, 3.4, 'purple'], [5.4, -4.6, 2.0, 'pink'], [-4.2, -5.6, 2.4, 'green'],
      [-9.5, -2.5, 4.2, 'purple'], [9.6, -1.8, 3.8, 'pink'], [2.0, 7.4, 2.6, 'blue'], [-1.6, 6.8, 1.8, 'green'], [8.4, 6.2, 2.2, 'green'], [-10.0, 5.0, 2.8, 'blue']];
    for (const [dx, dz, s, c] of big) addMush(cx + dx, cz + dz, s, c);
    for (let i = 0; i < 34; i++) { const a = R(0, 6.28), r = R(4.5, 15); addMush(cx + Math.cos(a) * r, cz + Math.sin(a) * r, R(0.5, 1.4), cols[i % 4]); }
  }
  for (let i = 0; i < 30; i++) { const a = R(0, 6.28), r = R(3, 16); addMush(L.RUINS.x + Math.cos(a) * r, L.RUINS.z + Math.sin(a) * r, R(0.6, 1.5), rnd() < 0.6 ? 'purple' : 'green'); }
  root.add(instanced(mg.stem, M.mushStem, allMush));
  for (const c of cols) if (mush[c].length) root.add(instanced(mg.cap, M['mush_' + c], mush[c]));

  // herbe et fougères
  const grassM = [], fernM = [];
  const gCount = [2200, 4500, 8000][q] || 4500;
  let tries = 0;
  while (grassM.length + fernM.length < gCount && tries < gCount * 12) {
    tries++;
    let x, z;
    const pickZone = rnd();
    if (pickZone < 0.35) { x = R(-90, 90); z = R(-110, 60); }
    else if (pickZone < 0.7) { x = R(-160, 160); z = R(95, 240); }
    else { x = R(-240, 200); z = R(-240, 240); }
    const sp = splatAt(x, z);
    if (sp[0] < 0.55 || slopeAt(x, z) > 0.6 || gY(x, z) < 1 || onSurf(x, z, 0.5)) continue;
    if (Math.abs(roadWeightAt(x, z)) > 0.05 || onPlaza(x, z, 1.5)) continue;
    const forest = z > 95;
    const m = matrixOf(x, gY(x, z) - 0.05, z, R(0, 6.28), R(0.7, 1.5) * (forest ? 1.2 : 1));
    if (forest && rnd() < 0.45) fernM.push(m); else grassM.push(m);
  }
  addWind(M.grass, 0.14); addWind(M.fern, 0.08);
  const gg = grassGeo();
  root.add(instanced(gg, M.grass, grassM, { colors: grassM.map(() => new THREE.Color().setHSL(0.3 + rnd() * 0.12, 0.4, 0.45 + rnd() * 0.3)) }));
  root.add(instanced(gg, M.fern, fernM, { colors: fernM.map(() => new THREE.Color().setHSL(0.33 + rnd() * 0.08, 0.4, 0.5 + rnd() * 0.3)) }));
  extras.grassMats = [M.grass, M.fern];

  // fleurs lumineuses (points)
  for (let i = 0; i < 700; i++) {
    const x = R(-120, 160), z = R(95, 240);
    if (splatAt(x, z)[0] < 0.5) continue;
    const c = [[1, 0.4, 0.8], [0.6, 0.45, 1], [0.4, 0.7, 1]][i % 3];
    extras.flowers.push(x, gY(x, z) + 0.2, z, ...c);
  }
  for (let i = 0; i < 260; i++) {
    const x = R(-60, 60), z = R(-80, 50);
    if (Math.abs(roadWeightAt(x, z)) > 0.02 || splatAt(x, z)[0] < 0.6 || onSurf(x, z, 0.5)) continue;
    extras.flowers.push(x, gY(x, z) + 0.2, z, ...([[1, 0.45, 0.75], [0.7, 0.5, 1]][i % 2]));
  }
  // lucioles
  const ff = (cx, cz, r, n, col, yMin = 0.5, yMax = 4, base) => {
    for (let i = 0; i < n; i++) {
      const a = R(0, 6.28), rr = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * rr, z = cz + Math.sin(a) * rr;
      extras.fireflies.push(x, (base ?? gY(x, z)) + R(yMin, yMax), z, ...col);
    }
  };
  ff(30, 165, 90, 420, [0.6, 1, 0.5]);
  ff(30, 168, 14, 120, [0.5, 1, 0.8]);
  ff(-110, 172, 30, 80, [0.8, 0.5, 1]);
  ff(0, -10, 60, 90, [1, 0.85, 0.4]);
  for (let i = 0; i < 260; i++) { const x = R(L.GORGE.w0, L.GORGE.e0), z = L.riverZ(x) + R(-7, 7); extras.fireflies.push(x, L.riverWaterY(x) + R(0.4, 5), z, 0.4, 0.7, 1); }
  ff(0, -188, 45, 140, [0.6, 0.8, 1], 2, 30, 14);
  ff(-85, -110, 30, 60, [0.5, 0.7, 1]);
  ff(170, -38, 30, 50, [0.6, 0.8, 1]);

  // halos au sol
  {
    const glows = W.glows;
    const geo = new THREE.PlaneGeometry(1, 1); geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({ map: T.glow, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: true });
    const mats = glows.map(g => {
      let y = g.y ?? gY(g.x, g.z);
      if (g.y == null) { const s = W.surfaces.find(s => Math.abs(g.x - s.x) < s.hx + 0.5 && Math.abs(g.z - s.z) < s.hz + 0.5 && s.y0 > y); if (s) y = s.y0; }
      return matrixOf(g.x, y + 0.12, g.z, 0, g.size);
    });
    const im = instanced(geo, mat, mats, { colors: glows.map(g => g.color) });
    im.renderOrder = 2;
    root.add(im);
  }

  // montagnes lointaines
  {
    const n = 160, pos = [], idx = [];
    for (let i = 0; i <= n; i++) {
      const a = i / n * Math.PI * 2;
      const r = 820, h = 60 + 140 * Math.pow(Math.abs(Math.sin(a * 3.1) * 0.5 + Math.sin(a * 7.3 + 1) * 0.3 + Math.sin(a * 17 + 2) * 0.2), 1.3) + (i % 2) * 25;
      const east = Math.cos(a) > 0.55 ? 0.15 : 1;
      pos.push(Math.cos(a) * r, -60, Math.sin(a) * r, Math.cos(a) * r, h * east, Math.sin(a) * r);
      if (i > 0) { const b = (i - 1) * 2; idx.push(b, b + 2, b + 1, b + 1, b + 2, b + 3); }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
    const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.018, 0.014, 0.06), fog: false, side: THREE.DoubleSide }));
    m.renderOrder = -5; m.frustumCulled = false;
    extras.farMountains = m;
    scene.add(m);
  }

  // points d'intérêt des PNJ & objets
  Object.assign(anchors, {
    lucien: V3(13.5, Y, -11.5),
    berthe: V3(-24, Y, 25.5),
    gaspard: V3(-20.4, Y, 0.9),
    margot: V3(-19, Y, -7.1),
    start: V3(L.START.x, Y, L.START.z),
    mushBlue: V3(-40, gY(-40, 135), 135), mushPink: V3(75, gY(75, 140), 140), mushGreen: V3(10, gY(10, 210), 210),
    cat: V3(184, gY(184, 28), 28),
    colossus: V3(L.COLOSSUS.x, gY(L.COLOSSUS.x, L.COLOSSUS.z), L.COLOSSUS.z),
    arena: V3(L.ARENA.x, gY(L.ARENA.x, L.ARENA.z), L.ARENA.z),
  });
  anchors.shards = [[22, 15], [-128, 10], [176, -47], [2, L.riverZ(2) + 7.3], [-85, -86], [-60, 200], [-101, 184], [0, -128], [190, 6], [45, 184]].map(([x, z], i) => {
    let y = gY(x, z);
    if (i === 7) y = 14;
    if (i === 1) y += 0.5;
    return V3(x, y, z);
  });
  return { root, anchors, extras };
}
