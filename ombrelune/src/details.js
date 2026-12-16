// Détails du monde : ombres de contact, flaques, halos des réverbères, vie des rues,
// nature (buissons, cailloux, troncs, roseaux, nénuphars, lianes), côte (ponton, barque,
// écume), citadelle, hameau, clôtures et chauves-souris. Tout est fusionné ou instancié.
import * as THREE from 'three';
import * as L from './layout.js';
import { heightAt, slopeAt, nearestRoad, ROAD_SEGS } from './terrain.js';
import { W, Batch, boxGeo, cylGeo, coneGeo, matrixOf, instanced, addCircle, addBox, addLight, addGlow, addSurface, nearColliders, rockGeo, mergeAll, projUV, lampPost } from './props.js';
import { mulberry32, lerp, clamp } from './util.js';

const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const _q = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _s = V(), _p = V(), _n = V();

// normale du terrain
function normalAt(x, z, out = _n) {
  return out.set(heightAt(x - 0.8, z) - heightAt(x + 0.8, z), 1.6, heightAt(x, z - 0.8) - heightAt(x, z + 0.8)).normalize();
}
// matrice : position, rotation (lacet + alignement sur une normale), échelle non uniforme
function mtx(x, y, z, ry = 0, sx = 1, sy = sx, sz = sx, normal = null) {
  _q.setFromAxisAngle(UP, ry);
  if (normal) { _q2.setFromUnitVectors(UP, normal); _q.premultiply(_q2); }
  return new THREE.Matrix4().compose(_p.set(x, y, z), _q, _s.set(sx, sy, sz));
}
// place libre ? (bâtiments, obstacles, surfaces praticables)
function free(x, z, r = 0.5) {
  for (const c of nearColliders(x, z)) {
    if (c.dead || c.cave || c.t === 'canopy') continue;
    if (c.t === 'c') { if (Math.hypot(x - c.x, z - c.z) < c.r + r) return false; }
    else {
      const dx = x - c.x, dz = z - c.z, lx = dx * c.c - dz * c.s, lz = dx * c.s + dz * c.c;
      if (Math.abs(lx) < c.hx + r && Math.abs(lz) < c.hz + r) return false;
    }
  }
  for (const s of W.surfaces) {
    const dx = x - s.x, dz = z - s.z, lx = dx * s.c - dz * s.s, lz = dx * s.s + dz * s.c;
    if (Math.abs(lx) <= s.hx + r && Math.abs(lz) <= s.hz + r) return false;
  }
  return true;
}
const inGorge = (x, z, m = 24) => x > L.GORGE.w0 - 10 && x < L.GORGE.e0 + 10 && Math.abs(z - L.riverZ(x)) < m;
const nearCastle = (x, z) => Math.hypot(x - L.CASTLE.x, z - L.CASTLE.z) < L.CASTLE.rChasm + 6 || (Math.abs(x) < 8 && z < -95 && z > -160);
const roadH = (x, z) => { const nr = nearestRoad(x, z); return nr && nr.d < 0.2 ? Math.max(nr.h, heightAt(x, z)) + (nr.seg.road.id === 'cross' ? 0.09 : 0.06) : null; };
const onPlaza = (x, z) => L.PLAZAS.find((p) => (p.type === 'disc' ? Math.hypot(x - p.x, z - p.z) < p.r - 0.5 : Math.abs(x - p.x) < p.hx - 0.5 && Math.abs(z - p.z) < p.hz - 0.5));

// ---------- ombres de contact (pied des murs, arbres, rochers) ----------
function contactShadows(items) {
  const geo = new THREE.PlaneGeometry(2, 2); geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    vertexShader: `attribute vec2 aHalf; attribute vec2 aM; varying vec2 vP, vHalf, vM; varying float vD;
      void main(){ vP = position.xz * (aHalf + aM.x); vHalf = aHalf; vM = aM;
        vec4 mv = modelViewMatrix * instanceMatrix * vec4(position, 1.0); vD = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `varying vec2 vP, vHalf, vM; varying float vD;
      void main(){ float d = length(max(abs(vP) - vHalf, 0.0));
        float a = (1.0 - smoothstep(0.0, vM.x, d)); a = a * a * vM.y * (1.0 - smoothstep(70.0, 140.0, vD));
        gl_FragColor = vec4(0.0, 0.0, 0.0, a); }`,
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const n = items.length, mesh = new THREE.InstancedMesh(geo, mat, n);
  const half = new Float32Array(n * 2), mm = new Float32Array(n * 2);
  items.forEach((it, i) => {
    mesh.setMatrixAt(i, mtx(it.x, it.y, it.z, it.ry || 0, it.hx + it.m, 1, it.hz + it.m, it.normal || null));
    half[i * 2] = it.hx; half[i * 2 + 1] = it.hz; mm[i * 2] = it.m; mm[i * 2 + 1] = it.a;
  });
  geo.setAttribute('aHalf', new THREE.InstancedBufferAttribute(half, 2));
  geo.setAttribute('aM', new THREE.InstancedBufferAttribute(mm, 2));
  mesh.instanceMatrix.needsUpdate = true;
  mesh.frustumCulled = false; mesh.renderOrder = 1;
  return mesh;
}

// ---------- texture de liane (feuilles le long d'une tige) ----------
function vineTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const x = c.getContext('2d'), r = mulberry32(31);
  x.strokeStyle = '#2a3a20'; x.lineWidth = 3;
  x.beginPath(); x.moveTo(32, 0); for (let y = 0; y <= 256; y += 16) x.lineTo(32 + Math.sin(y * 0.05) * 6, y); x.stroke();
  for (let i = 0; i < 46; i++) {
    const y = r() * 250, px = 32 + Math.sin(y * 0.05) * 6 + (r() - 0.5) * 28;
    x.fillStyle = `hsl(${105 + r() * 40}, ${35 + r() * 25}%, ${18 + r() * 16}%)`;
    x.beginPath(); x.ellipse(px, y, 5 + r() * 4, 3 + r() * 3, r() * 3, 0, Math.PI * 2); x.fill();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}
// texture d'écume (anneau doux)
function foamTexture() {
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(64, 64, 30, 64, 64, 62);
  g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.55, 'rgba(255,255,255,0.9)'); g.addColorStop(0.75, 'rgba(255,255,255,0.35)'); g.addColorStop(1, 'rgba(255,255,255,0)');
  x.fillStyle = g; x.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(c);
}

export function buildDetails(scene, M, T, quality = 1, extras = {}) {
  const root = new THREE.Group(); root.name = 'details';
  scene.add(root);
  const rnd = mulberry32(5150);
  const R = (a, b) => a + (b - a) * rnd();
  const q = quality, k = [0.55, 1, 1.35][q] || 1;
  const Y = L.VILLAGE_Y;
  const B = new Batch();
  const shadows = [];

  // ===== ombres de contact : maisons et grands volumes =====
  for (const c of W.colliders) {
    if (c.t !== 'b' || c.low || c.cave || c.dead) continue;
    if (c.hx < 1.6 || c.hz < 1.6 || c.hx > 16 || c.hz > 16) continue;
    const y = heightAt(c.x, c.z);
    if (y < -1) continue;
    shadows.push({ x: c.x, y: y + 0.18, z: c.z, ry: Math.atan2(c.s, c.c), hx: c.hx, hz: c.hz, m: 1.5, a: 0.62 });
  }
  // arbres (sur terrain doux)
  for (const t of extras.trees || []) {
    if (slopeAt(t.x, t.z) > 0.45 || t.kind === 'dead' && rnd() < 0.5) continue;
    const r = (t.kind === 'pine' ? 1.6 : 2.4) * t.s;
    shadows.push({ x: t.x, y: heightAt(t.x, t.z) + 0.06, z: t.z, hx: 0.3, hz: 0.3, m: r, a: 0.5, normal: normalAt(t.x, t.z).clone() });
  }

  // ===== flaques sur les pavés (reflets des lanternes) =====
  {
    const blobs = [];
    const puddle = (x, z, s, y) => {
      const g = new THREE.CircleGeometry(1, 18);
      const P = g.attributes.position, seed = rnd() * 10;
      for (let i = 1; i < P.count; i++) {
        const a = Math.atan2(P.getY(i), P.getX(i));
        const rr = 0.75 + 0.25 * Math.sin(a * 3 + seed) + 0.12 * Math.sin(a * 7 + seed * 2);
        P.setXY(i, P.getX(i) * rr, P.getY(i) * rr);
      }
      g.rotateX(-Math.PI / 2); g.scale(s, 1, s * R(0.55, 1)); g.rotateY(R(0, 6.28)); g.translate(x, y, z);
      blobs.push(g);
    };
    const want = Math.round(46 * k);
    let n = 0;
    for (let tries = 0; tries < 600 && n < want; tries++) {
      const pick = rnd();
      let x, z;
      if (pick < 0.45) { x = R(-4, 4); z = R(-50, 45); }
      else if (pick < 0.7) { x = R(-50, 50); z = R(-6.8, -1.2); }
      else if (pick < 0.85) { x = R(6, 29); z = R(-23, -9); }
      else { x = R(-3.2, 3.2); z = R(-150, -106); }
      const pl = onPlaza(x, z), onCauseway = z < -105 && z > -150;
      const y = onCauseway ? L.CAUSEWAY.y + 0.04 : pl ? (pl.y ?? Y) + 0.15 : roadH(x, z);
      if (y == null || (!onCauseway && !free(x, z, 0.9))) continue;
      puddle(x, z, R(0.55, 1.6), y + 0.03);
      n++;
    }
    if (blobs.length) { const m = new THREE.Mesh(mergeAll(blobs), M.puddle); m.receiveShadow = true; m.renderOrder = 1; root.add(m); }
  }

  // ===== halos de lumière sous les réverbères (volume discret) =====
  {
    const cones = [];
    for (const l of W.lamps) {
      const h = l.y - l.gy - 0.2;
      if (h < 1.5) continue;
      const g = new THREE.CylinderGeometry(0.16, 1.9, h, 16, 4, true);
      const P = g.attributes.position, col = new Float32Array(P.count * 3);
      const warm = l.color !== 'blue';
      for (let i = 0; i < P.count; i++) {
        const t = (P.getY(i) + h / 2) / h; // 1 en haut
        const a = Math.pow(clamp(t, 0, 1), 1.6) * 0.085;
        col[i * 3] = (warm ? 1.0 : 0.35) * a; col[i * 3 + 1] = (warm ? 0.66 : 0.6) * a; col[i * 3 + 2] = (warm ? 0.3 : 1.0) * a;
      }
      g.setAttribute('color', new THREE.BufferAttribute(col, 3));
      g.translate(l.x, l.gy + 0.2 + h / 2, l.z);
      cones.push(g);
    }
    if (cones.length) {
      const g = mergeAll(cones, true);
      const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: true }));
      m.renderOrder = 3;
      root.add(m);
    }
  }

  // ===== linge tendu au-dessus de la grand-rue =====
  {
    const lines = [[35.2, 6.1], [26.2, 6.0], [14.6, 5.9], [9.6, 6.2], [-36.5, 6.0]];
    const cloth = ['linen', 'clothRed', 'clothBlue', 'linen', 'flowerC'];
    for (const [z, yy] of lines) {
      const x0 = -5.25, x1 = 5.25, y0 = Y + yy, sag = 0.55;
      const pts = [];
      for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push(V(lerp(x0, x1, t), y0 - Math.sin(t * Math.PI) * sag, z)); }
      for (let i = 0; i < 8; i++) {
        const a = pts[i], b = pts[i + 1], len = a.distanceTo(b);
        const seg = new THREE.CylinderGeometry(0.012, 0.012, len, 4).rotateZ(Math.PI / 2 - Math.atan2(b.y - a.y, b.x - a.x));
        seg.translate((a.x + b.x) / 2, (a.y + b.y) / 2, z);
        B.add('rope', seg);
      }
      const nC = 4 + Math.floor(rnd() * 3);
      for (let i = 0; i < nC; i++) {
        const t = 0.12 + i * 0.76 / (nC - 1) + R(-0.03, 0.03), x = lerp(x0, x1, t), y = y0 - Math.sin(t * Math.PI) * sag;
        const w = R(0.45, 0.8), h = R(0.6, 1.0);
        const p = new THREE.PlaneGeometry(w, h, 1, 2); p.translate(0, -h / 2, 0); p.rotateX(R(-0.12, 0.12)); p.translate(x, y, z);
        B.add(cloth[Math.floor(rnd() * cloth.length)], p);
      }
    }
  }

  // ===== vie des rues : sacs, paniers, bancs, charrette, bois, jardinières =====
  {
    const sack = (x, z, y, ry) => { B.add('sack', new THREE.SphereGeometry(0.34, 8, 6).scale(1, 1.25, 0.85).translate(0, 0.36, 0).rotateY(ry).translate(x, y, z)); B.add('rope', new THREE.TorusGeometry(0.12, 0.025, 4, 8).rotateX(Math.PI / 2).translate(x, y + 0.75, z)); };
    const basket = (x, z, y, fill) => {
      B.add('straw', cylGeo(0.36, 0.28, 0.32, 10).translate(x, y, z));
      for (let i = 0; i < 6; i++) B.add(fill, new THREE.SphereGeometry(fill === 'pumpkin' ? 0.13 : 0.1, 6, 5).translate(x + R(-0.18, 0.18), y + 0.34, z + R(-0.18, 0.18)));
    };
    const bench = (x, z, y, ry) => {
      const Tm = matrixOf(x, y, z, ry);
      B.add('wood', boxGeo(1.7, 0.08, 0.42).translate(0, 0.45, 0), Tm);
      B.add('wood', boxGeo(1.7, 0.36, 0.06).translate(0, 0.62, -0.19), Tm);
      for (const sx of [-0.72, 0.72]) B.add('beam', boxGeo(0.08, 0.45, 0.38).translate(sx, 0, 0), Tm);
      addBox(x, z, 0.85, 0.25, ry, { low: true });
    };
    const woodpile = (x, z, y, ry) => {
      const Tm = matrixOf(x, y, z, ry);
      for (let row = 0; row < 3; row++) for (let i = 0; i < 5 - row; i++) B.add('bark', cylGeo(0.13, 0.13, 1.1, 7).rotateX(Math.PI / 2).translate(-0.55 + row * 0.13 + i * 0.27, 0.13 + row * 0.23, 0), Tm);
      addBox(x, z, 0.75, 0.6, ry, { low: true });
    };
    const cart = (x, z, y, ry) => {
      const Tm = matrixOf(x, y, z, ry);
      B.add('wood', boxGeo(2.2, 0.12, 1.2).translate(0, 0.62, 0), Tm);
      for (const sz of [-0.6, 0.6]) B.add('wood', boxGeo(2.2, 0.45, 0.07).translate(0, 0.7, sz), Tm);
      for (const sx of [-1.1, 1.1]) B.add('wood', boxGeo(0.07, 0.45, 1.2).translate(sx, 0.7, 0), Tm);
      for (const sz of [-0.68, 0.68]) { B.add('wood', cylGeo(0.5, 0.5, 0.1, 12).rotateX(Math.PI / 2).translate(-0.25, 0.5, sz), Tm); B.add('iron', cylGeo(0.09, 0.09, 0.14, 6).rotateX(Math.PI / 2).translate(-0.25, 0.5, sz), Tm); }
      for (const sz of [-0.35, 0.35]) B.add('beam', boxGeo(1.6, 0.07, 0.07).translate(1.85, 0.55, sz).rotateZ(-0.12), Tm);
      B.add('hay', boxGeo(1.9, 0.45, 1.0).translate(0, 0.72, 0), Tm);
      addBox(x, z, 1.4, 0.75, ry);
    };
    const planter = (x, z, y, ry, fk) => {
      const Tm = matrixOf(x, y, z, ry);
      B.add('wood', boxGeo(1.4, 0.45, 0.5, { tile: 1 }), Tm);
      for (let i = 0; i < 6; i++) { B.add('leavesDark', new THREE.IcosahedronGeometry(0.17, 0).translate(-0.55 + i * 0.22, 0.52, R(-0.08, 0.08)), Tm); B.add(fk, new THREE.IcosahedronGeometry(0.075, 0).translate(-0.55 + i * 0.22 + R(-0.06, 0.06), 0.66, R(-0.1, 0.1)), Tm); }
      addBox(x, z, 0.7, 0.25, ry, { low: true });
    };
    const spot = (x, z, r) => free(x, z, r);
    // le long des façades de la grand-rue
    const facadeZ = [[-1, 31], [-1, 24.5], [-1, 15.5], [-1, -10], [-1, -27], [-1, -38.5], [1, 29], [1, 21], [1, 10], [1, -27], [1, -44]];
    facadeZ.forEach(([side, z], i) => {
      const x = side * 4.55;
      if (!spot(x, z, 0.4)) return;
      const y = Y + 0.06;
      if (i % 3 === 0) { sack(x, z, y, R(0, 6)); sack(x, z + 0.75, y, R(0, 6)); }
      else if (i % 3 === 1) basket(x, z, y, rnd() < 0.5 ? 'apple' : 'pumpkin');
      else planter(x, z, y, Math.PI / 2, ['flowerA', 'flowerB', 'flowerC'][i % 3]);
      addCircle(x, z, 0.45, { low: true });
    });
    // place du marché : courges, choux, paniers, banc, charrette
    for (const [x, z, f] of [[11.4, -18.6, 'pumpkin'], [8.5, -18.7, 'cabbage'], [24.2, -14.0, 'apple'], [27, -14.1, 'pumpkin']]) basket(x, z, Y + 0.13, f);
    for (let i = 0; i < 7; i++) B.add('pumpkin', new THREE.SphereGeometry(R(0.18, 0.3), 9, 6).scale(1, 0.75, 1).translate(13 + R(-0.6, 0.6), Y + 0.32, -19.6 + R(-0.4, 0.4)));
    bench(15, -10.2, Y + 0.13, Math.PI); bench(20, -10.2, Y + 0.13, Math.PI); bench(-3.6, -60, Y + 0.13, Math.PI / 2);
    cart(30.5, -21.5, Y + 0.13, 0.4);
    cart(-27, 24.5, Y, 1.2);
    // bois de chauffage contre les murs
    for (const [x, z, ry] of [[-26.6, 6.6, 0], [-16.9, 6.6, 0], [26.8, -3.2, 0], [-42, 5.8, 0]]) if (spot(x, z, 0.6)) woodpile(x, z, heightAt(x, z), ry);
    // jardinières le long de la rue transversale
    for (const [x, z] of [[-12, -1.0], [12.5, -7.2], [-34, -7.4], [36, -1.0]]) if (spot(x, z, 0.8)) planter(x, z, Y + 0.09, 0, ['flowerA', 'flowerB', 'flowerC'][Math.floor(rnd() * 3)]);
    // tonneaux de pluie aux coins des maisons
    for (let i = 0; i < 14; i++) {
      const x = R(-45, 45), z = R(-70, 42);
      if (Math.abs(x) < 4.5 || !spot(x, z, 0.6)) continue;
      const y = heightAt(x, z);
      B.add('wood', cylGeo(0.4, 0.34, 0.95, 10, { tile: 1.2 }).translate(x, y, z));
      B.add('water', new THREE.CircleGeometry(0.33, 10).rotateX(-Math.PI / 2).translate(x, y + 0.88, z));
      addCircle(x, z, 0.45);
    }
  }

  // ===== nature : buissons, cailloux, troncs, souches =====
  const okNature = (x, z, r = 1, maxSlope = 0.6) => {
    if (Math.abs(x) > 248 || Math.abs(z) > 248) return false;
    const h = heightAt(x, z);
    if (h < 0.6 || slopeAt(x, z) > maxSlope || x > L.coastX(z) - 18 || nearCastle(x, z)) return false;
    const nr = nearestRoad(x, z); if (nr && nr.d < 1.2) return false;
    if (Math.abs(x) < 50 && z > -80 && z < 46) return false; // centre du village dégagé
    return free(x, z, r);
  };
  {
    // buissons
    const bushGeo = mergeAll([
      new THREE.IcosahedronGeometry(0.9, 0).scale(1, 0.75, 1),
      new THREE.IcosahedronGeometry(0.65, 0).scale(1, 0.8, 1).translate(0.7, -0.1, 0.25),
      new THREE.IcosahedronGeometry(0.6, 0).scale(1, 0.8, 1).translate(-0.6, -0.12, -0.3),
    ]);
    { const P = bushGeo.attributes.position, r = mulberry32(8); for (let i = 0; i < P.count; i++) { const f = 0.88 + r() * 0.24; P.setXYZ(i, P.getX(i) * f, P.getY(i) * f, P.getZ(i) * f); } bushGeo.computeVertexNormals(); }
    const bushes = [], cols = [];
    const want = Math.round(520 * k);
    for (let tries = 0; tries < want * 8 && bushes.length < want; tries++) {
      let x, z;
      const p = rnd();
      if (p < 0.4) { x = R(-240, 240); z = R(95, 245); }
      else if (p < 0.55) { const a = R(0, 6.28), r = R(52, 80); x = Math.cos(a) * r; z = -15 + Math.sin(a) * r; }
      else if (p < 0.75) { x = R(L.GORGE.w0, L.GORGE.e0); z = L.riverZ(x) + (rnd() < 0.5 ? -1 : 1) * R(13, 26); }
      else { x = R(-245, 190); z = R(-245, 245); }
      if (!okNature(x, z, 0.8)) continue;
      const s = R(0.55, 1.25);
      bushes.push(mtx(x, heightAt(x, z) - 0.15 * s, z, R(0, 6.28), s, s * R(0.8, 1.15), s, normalAt(x, z)));
      cols.push(new THREE.Color().setHSL(0.3 + rnd() * 0.12, 0.35, 0.28 + rnd() * 0.2));
      if (s > 0.8) shadows.push({ x, y: heightAt(x, z) + 0.05, z, hx: 0.2, hz: 0.2, m: 1.4 * s, a: 0.4, normal: normalAt(x, z).clone() });
    }
    root.add(instanced(bushGeo, M.leaves, bushes, { colors: cols }));

    // cailloux et pierres
    const rocks = [[], []], rcols = [[], []];
    const rg = [rockGeo(11, 0), rockGeo(12, 0)];
    const wantR = Math.round(700 * k);
    for (let tries = 0; tries < wantR * 6 && rocks[0].length + rocks[1].length < wantR; tries++) {
      let x, z;
      const p = rnd();
      if (p < 0.35) { const sg = ROAD_SEGS[Math.floor(rnd() * ROAD_SEGS.length)], t = rnd(); const side = rnd() < 0.5 ? -1 : 1, dx = sg.bx - sg.ax, dz = sg.bz - sg.az, l = Math.hypot(dx, dz) || 1; x = lerp(sg.ax, sg.bx, t) + (-dz / l) * side * (sg.hw + R(0.4, 2.2)); z = lerp(sg.az, sg.bz, t) + (dx / l) * side * (sg.hw + R(0.4, 2.2)); }
      else if (p < 0.6) { x = R(L.GORGE.w0, L.GORGE.e0); z = L.riverZ(x) + (rnd() < 0.5 ? -1 : 1) * R(8, 24); }
      else { x = R(-245, 200); z = R(-245, 245); }
      if (Math.abs(x) > 248 || Math.abs(z) > 248 || nearCastle(x, z) || x > L.coastX(z) - 8) continue;
      const h = heightAt(x, z); if (h < -6) continue;
      if (Math.abs(x) < 46 && z > -78 && z < 44 && !(nearestRoad(x, z)?.d > 0.3)) continue;
      if (!free(x, z, 0.3)) continue;
      const s = R(0.12, 0.55), i = rnd() < 0.5 ? 0 : 1;
      rocks[i].push(mtx(x, h - s * 0.25, z, R(0, 6.28), s, s * R(0.6, 1), s * R(0.8, 1.2), normalAt(x, z)));
      rcols[i].push(new THREE.Color().setHSL(0.62, 0.08, 0.35 + rnd() * 0.3));
    }
    rocks.forEach((list, i) => list.length && root.add(instanced(rg[i], M.rock, list, { colors: rcols[i] })));

    // troncs couchés et souches (forêts)
    const logGeo = mergeAll([cylGeo(0.32, 0.28, 4.2, 9).rotateZ(Math.PI / 2).translate(2.1, 0.3, 0), cylGeo(0.09, 0.05, 1.1, 5).rotateZ(0.9).translate(1.3, 0.75, 0.2)]);
    projUV(logGeo, 1.5);
    const stumpGeo = mergeAll([cylGeo(0.42, 0.55, 0.7, 10), cylGeo(0.12, 0.2, 0.5, 5).rotateZ(1.3).translate(0.5, 0.1, 0)]);
    const logs = [], stumps = [];
    for (let tries = 0; tries < 900 && (logs.length < 40 * k || stumps.length < 46 * k); tries++) {
      const x = R(-240, 240), z = rnd() < 0.7 ? R(96, 245) : R(-240, 90);
      if (!okNature(x, z, 1.6, 0.35)) continue;
      const y = heightAt(x, z), ry = R(0, 6.28);
      if (logs.length < 40 * k && rnd() < 0.5) {
        logs.push(mtx(x, y - 0.12, z, ry, R(0.8, 1.2), 1, 1, normalAt(x, z)));
        const cx = x + Math.cos(-ry) * 2.1, cz = z + Math.sin(-ry) * 2.1;
        addBox(cx, cz, 2.1, 0.35, ry, { low: true });
        shadows.push({ x: cx, y: y + 0.05, z: cz, ry, hx: 2.0, hz: 0.25, m: 0.7, a: 0.45 });
      } else if (stumps.length < 46 * k) {
        stumps.push(mtx(x, y - 0.1, z, ry, R(0.7, 1.2)));
        addCircle(x, z, 0.5);
        shadows.push({ x, y: y + 0.05, z, hx: 0.3, hz: 0.3, m: 0.9, a: 0.45 });
      }
    }
    root.add(instanced(logGeo, M.bark, logs, { shadow: q > 1 }));
    root.add(instanced(stumpGeo, M.bark, stumps, { shadow: q > 1 }));
  }

  // ===== rivière : roseaux, nénuphars, lianes sur les parois =====
  {
    const reedGeo = (() => {
      const parts = [];
      for (let i = 0; i < 4; i++) { const p = new THREE.PlaneGeometry(0.5, 1.8, 1, 3); p.translate(0, 0.9, 0); p.rotateY(i * Math.PI / 4); parts.push(p); }
      const g = mergeAll(parts);
      const P = g.attributes.position;
      for (let i = 0; i < P.count; i++) { const y = P.getY(i); P.setX(i, P.getX(i) + y * y * 0.04); }
      g.computeVertexNormals();
      return g;
    })();
    const reeds = [], rc = [], pads = [], flowersOnPads = [];
    for (let x = L.GORGE.w0 + 4; x < L.GORGE.e0 - 4; x += R(1.2, 2.6)) {
      const wy = L.riverWaterY(x);
      for (const side of [-1, 1]) {
        if (Math.abs(x - L.BRIDGE.x) < 6 || rnd() < 0.35) continue;
        const z = L.riverZ(x) + side * R(6.2, 8.3);
        const h = heightAt(x, z);
        if (h > wy + 0.8 || h < wy - 1.4) continue;
        const s = R(0.7, 1.25);
        reeds.push(mtx(x + R(-0.5, 0.5), Math.max(h, wy - 0.6), z, R(0, 6.28), s, s * R(0.9, 1.4), s));
        rc.push(new THREE.Color().setHSL(0.24 + rnd() * 0.08, 0.35, 0.3 + rnd() * 0.15));
        if (rnd() < 0.45) {
          const pz = L.riverZ(x) + side * R(4.6, 6.4), ps = R(0.35, 0.7);
          pads.push(mtx(x + R(-1, 1), wy + 0.04, pz, R(0, 6.28), ps, 1, ps));
          if (rnd() < 0.3) flowersOnPads.push(mtx(x, wy + 0.12, pz, R(0, 6.28), ps));
        }
      }
    }
    root.add(instanced(reedGeo, M.grass, reeds, { colors: rc }));
    const padGeo = new THREE.CircleGeometry(1, 14, 0.35, Math.PI * 2 - 0.35); padGeo.rotateX(-Math.PI / 2);
    root.add(instanced(padGeo, new THREE.MeshStandardMaterial({ color: 0x1e3a22, roughness: 0.55, side: THREE.DoubleSide }), pads));
    const lotus = new THREE.ConeGeometry(0.16, 0.16, 6, 1, true).rotateX(Math.PI);
    if (flowersOnPads.length) root.add(instanced(lotus, new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.0, 1.5), side: THREE.DoubleSide }), flowersOnPads));

    // lianes pendant le long des parois de la gorge
    const vineMat = new THREE.MeshStandardMaterial({ map: vineTexture(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.9 });
    addVineWind(vineMat);
    const vineGeo = new THREE.PlaneGeometry(0.9, 1, 1, 4); vineGeo.translate(0, -0.5, 0);
    const vines = [];
    for (let tries = 0; tries < 2500 && vines.length < 260 * k; tries++) {
      const x = R(L.GORGE.w0 + 2, L.GORGE.e0 - 2), side = rnd() < 0.5 ? -1 : 1, z = L.riverZ(x) + side * R(9, 22);
      if (Math.abs(x - L.BRIDGE.x) < 5) continue;
      const sl = slopeAt(x, z);
      if (sl < 0.9) continue;
      const n = normalAt(x, z).clone(), len = R(2.5, 6.5), w = R(0.8, 1.3);
      const th = Math.acos(clamp(n.y, -1, 1)), hl = Math.hypot(n.x, n.z) || 1;
      const down = V(n.x / hl * Math.cos(th), -Math.sin(th), n.z / hl * Math.cos(th)).normalize();
      const yA = down.clone().negate(), xA = new THREE.Vector3().crossVectors(yA, n).normalize();
      const m = new THREE.Matrix4().makeBasis(xA.multiplyScalar(w), yA.multiplyScalar(len), n.clone());
      m.setPosition(x + n.x * 0.12, heightAt(x, z) + n.y * 0.12 + 0.05, z + n.z * 0.12);
      vines.push(m);
    }
    root.add(instanced(vineGeo, vineMat, vines));
  }

  // ===== côte : ponton, barque, caisses, rochers et écume =====
  {
    const z0 = 37;
    let x0 = 175;
    for (let x = 175; x < 215; x += 0.5) { if (heightAt(x, z0) < 1.05) { x0 = x - 0.5; break; } }
    const len = 18, deckY = 1.25, wHalf = 1.15, xc = x0 + len / 2;
    for (let i = 0; i < len / 0.5; i++) B.add('wood', boxGeo(0.46, 0.09, wHalf * 2, { tile: 0.5 }).translate(x0 + 0.25 + i * 0.5, deckY - 0.09, z0));
    for (let i = 0; i <= len / 2.25; i++) for (const sz of [-1, 1]) {
      const px = x0 + i * 2.25, pz = z0 + sz * (wHalf - 0.05), by = Math.min(heightAt(px, pz), -0.2) - 1.5;
      B.add('bark', cylGeo(0.13, 0.15, deckY + 0.5 - by, 7).translate(px, by, pz));
    }
    for (const sz of [-1, 1]) B.add('wood', boxGeo(len, 0.08, 0.08).translate(xc, deckY + 0.55, z0 + sz * (wHalf - 0.05)));
    addSurface(xc, z0, len / 2, wHalf, 0, deckY, deckY, 'wood');
    root.userData.pier = { x0, x1: x0 + len, z: z0, hz: wHalf, y: deckY };
    addBox(xc, z0 + wHalf + 0.05, len / 2, 0.06, 0, { low: true }); addBox(xc, z0 - wHalf - 0.05, len / 2, 0.06, 0, { low: true });
    // lanterne au bout du ponton
    lampPost(B, x0 + len - 0.6, deckY, z0 + 0.7, { ry: Math.PI, h: 2.6 });
    // caisses, tonneau, filet
    B.add('wood', boxGeo(0.7, 0.7, 0.7, { tile: 0.7 }).rotateY(0.3).translate(x0 + 3, deckY, z0 - 0.5));
    B.add('wood', boxGeo(0.55, 0.55, 0.55, { tile: 0.55 }).rotateY(-0.2).translate(x0 + 3.1, deckY + 0.7, z0 - 0.45));
    B.add('wood', cylGeo(0.36, 0.3, 0.9, 10).translate(x0 + 6, deckY, z0 + 0.6));
    B.add('rope', new THREE.TorusGeometry(0.3, 0.05, 5, 12).rotateX(Math.PI / 2).translate(x0 + 9.5, deckY + 0.05, z0 - 0.6));
    addCircle(x0 + 3, z0 - 0.5, 0.5, { ymin: deckY - 0.5 }); addCircle(x0 + 6, z0 + 0.6, 0.4, { ymin: deckY - 0.5 });
    // barque amarrée
    const boat = new THREE.Group();
    {
      const hull = new THREE.SphereGeometry(1, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
      hull.scale(0.85, 0.5, 2.2);
      const inner = hull.clone(); inner.scale(0.9, 0.9, 0.93);
      const m1 = new THREE.Mesh(hull, M.wood); m1.material = M.wood;
      const m2 = new THREE.Mesh(inner, M.dark);
      const rim = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 4, 28).rotateX(Math.PI / 2).scale(0.85, 1, 2.2), M.beam);
      const seat = new THREE.Mesh(boxGeo(1.5, 0.06, 0.3), M.wood); seat.position.y = -0.2;
      const oar = new THREE.Mesh(cylGeo(0.03, 0.03, 2.4, 5).rotateZ(1.35).translate(0, -0.05, 0.4), M.wood);
      boat.add(m1, m2, rim, seat, oar);
      boat.position.set(x0 + 11, 0.12, z0 + 2.9); boat.rotation.y = 0.12;
      root.add(boat);
    }
    // rochers en mer et anneaux d'écume
    const foam = new THREE.MeshBasicMaterial({ map: foamTexture(), transparent: true, depthWrite: false, opacity: 0.5, color: new THREE.Color(0.7, 0.85, 1.2), fog: true });
    const rings = [];
    const seaRocks = [];
    for (let i = 0; i < 9; i++) {
      const z = R(-80, 70), x = L.coastX(z) + R(4, 30);
      const s = R(1.4, 3.6);
      seaRocks.push(mtx(x, -s * 0.35, z, R(0, 6.28), s, s * R(0.7, 1.1), s * R(0.8, 1.2)));
      const ring = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), foam);
      ring.position.set(x, 0.06, z); ring.scale.setScalar(s * 2.6); ring.renderOrder = 2;
      root.add(ring); rings.push({ m: ring, s: s * 2.6, ph: rnd() * 6 });
    }
    root.add(instanced(rockGeo(21, 1), M.rock, seaRocks));
    W.anim.push((t) => {
      boat.position.y = 0.1 + Math.sin(t * 1.1) * 0.06; boat.rotation.z = Math.sin(t * 0.9) * 0.04; boat.rotation.x = Math.sin(t * 0.7 + 1) * 0.025;
      for (const r of rings) { const k2 = 0.5 + 0.5 * Math.sin(t * 0.9 + r.ph); r.m.scale.setScalar(r.s * (0.92 + k2 * 0.16)); r.m.material.opacity = 0.5; }
    });
    // bois flotté et filets sur la plage
    for (let i = 0; i < 7; i++) {
      const z = R(-6, 52), x = L.coastX(z) - R(7, 16), y = heightAt(x, z);
      if (y < 0.2 || !free(x, z, 1)) continue;
      B.add('bark', cylGeo(0.14, 0.1, R(1.6, 3.2), 6).rotateZ(Math.PI / 2).rotateY(R(0, 6)).translate(x, y + 0.1, z));
    }
  }

  // ===== citadelle : braseros et oriflammes =====
  {
    const cy = L.CASTLE.y;
    for (const [x, z] of [[-4.6, -151.5], [4.6, -151.5], [-10, -170], [10, -170], [-10, -196], [10, -196]]) {
      B.add('iron', cylGeo(0.5, 0.22, 1.1, 8).translate(x, cy, z));
      B.add('iron', cylGeo(0.08, 0.08, 0.9, 6).translate(x, cy - 0.85, z));
      const l = addLight(x, cy + 1.8, z, 0xff8a3a, 6, 11, 0.45, 1.6);
      W.fires.push({ x, y: cy + 1.15, z, kind: 'camp', light: l });
      addGlow(x, cy + 0.02, z, 6, 0xff7a30, 0.5);
      addCircle(x, z, 0.55);
    }
  }

  // ===== hameau : épouvantail, charrette renversée, meules, clôtures du cimetière =====
  {
    const sx = -52, sz = -112, sy = heightAt(sx, sz);
    B.add('bark', cylGeo(0.07, 0.08, 2.6, 6).translate(sx, sy, sz));
    B.add('bark', cylGeo(0.05, 0.05, 1.9, 6).rotateZ(Math.PI / 2).translate(sx, sy + 1.9, sz));
    B.add('sack', new THREE.SphereGeometry(0.26, 8, 6).translate(sx, sy + 2.55, sz));
    B.add('straw', coneGeo(0.42, 0.45, 8).translate(sx, sy + 2.68, sz));
    B.add('cloth', boxGeo(0.7, 0.85, 0.3).translate(sx, sy + 1.25, sz));
    for (const d of [-1, 1]) B.add('straw', coneGeo(0.09, 0.35, 5).rotateZ(d * 1.9).translate(sx + d * 0.95, sy + 1.9, sz));
    addCircle(sx, sz, 0.3);
    for (const [x, z] of [[-48, -118], [-56, -105], [-60, -120]]) { const y = heightAt(x, z); B.add('hay', cylGeo(0.8, 0.8, 1.1, 12).rotateZ(Math.PI / 2).rotateY(R(0, 3)).translate(x, y + 0.8, z)); addCircle(x, z, 0.85); }
    // charrette renversée
    {
      const x = -76, z = -86, y = heightAt(x, z), Tm = matrixOf(x, y, z, 0.7);
      B.add('wood', boxGeo(2.0, 0.1, 1.1).rotateZ(1.2).translate(0, 0.7, 0), Tm);
      B.add('wood', cylGeo(0.5, 0.5, 0.1, 12).rotateX(Math.PI / 2).translate(0.6, 0.5, 0.75), Tm);
      B.add('wood', cylGeo(0.5, 0.5, 0.1, 12).rotateX(1.2).translate(-0.4, 0.06, -0.8), Tm);
      addBox(x, z, 1.1, 0.8, 0.7);
    }
    // clôture du cimetière
    const fence = (ax, az, bx, bz) => {
      const l = Math.hypot(bx - ax, bz - az), n = Math.ceil(l / 1.6), ry = Math.atan2(bx - ax, bz - az);
      for (let i = 0; i <= n; i++) { const t = i / n, x = lerp(ax, bx, t), z = lerp(az, bz, t); B.add('iron', boxGeo(0.06, 1.2, 0.06).translate(x, heightAt(x, z) - 0.05, z)); B.add('iron', coneGeo(0.05, 0.14, 4).translate(x, heightAt(x, z) + 1.15, z)); }
      for (const hy of [0.35, 0.95]) { const mx = (ax + bx) / 2, mz = (az + bz) / 2; B.add('iron', boxGeo(0.04, 0.05, l).rotateY(ry).translate(mx, heightAt(mx, mz) + hy, mz)); }
      addBox((ax + bx) / 2, (az + bz) / 2, 0.08, l / 2, ry, { low: true });
    };
    fence(-43.5, -99.5, -30.5, -99.5); fence(-43.5, -99.5, -43.5, -86.5); fence(-30.5, -99.5, -30.5, -93);
  }

  // ===== clôtures le long des chemins (hors village) =====
  {
    for (const sg of ROAD_SEGS) {
      const id = sg.road.id;
      if (!['east', 'forest', 'hamlet', 'west', 'beach'].includes(id)) continue;
      const dx = sg.bx - sg.ax, dz = sg.bz - sg.az, l = Math.hypot(dx, dz);
      if (l < 0.5) continue;
      const nx = -dz / l, nz = dx / l;
      const side = (Math.floor((sg.ax + sg.az) / 23) % 2) ? 1 : -1;
      if ((Math.floor(sg.ax / 9 + sg.az / 13) & 3) === 0) continue; // trouées
      const off = sg.hw + 0.9;
      const ax = sg.ax + nx * off * side, az = sg.az + nz * off * side, bx = sg.bx + nx * off * side, bz = sg.bz + nz * off * side;
      if (Math.abs(ax) < 52 && az > -80 && az < 48) continue;
      if (!free((ax + bx) / 2, (az + bz) / 2, 0.3) || inGorge(ax, az, 14)) continue;
      const ya = heightAt(ax, az), yb = heightAt(bx, bz);
      B.add('beam', boxGeo(0.12, 1.1, 0.12).translate(ax, ya - 0.05, az));
      const ry = Math.atan2(bx - ax, bz - az), ll = Math.hypot(bx - ax, bz - az), mx = (ax + bx) / 2, mz = (az + bz) / 2, my = (ya + yb) / 2;
      const tilt = Math.atan2(yb - ya, ll);
      for (const hy of [0.45, 0.85]) { const rail = boxGeo(0.06, 0.09, ll + 0.1); rail.rotateX(-tilt); rail.rotateY(ry); rail.translate(mx, my + hy, mz); B.add('wood', rail); }
    }
  }

  // ===== chauves-souris autour des tours et du hameau =====
  {
    const groups = [[0, 42, -188, 34, 26], [-100, 36, -146, 22, 12], [170, 34, -40, 10, 6]];
    const N = groups.reduce((a, g) => a + g[4], 0);
    const pos = new Float32Array(N * 3), par = new Float32Array(N * 4);
    let i = 0;
    for (const [cx, cyy, cz, rad, n] of groups) for (let j = 0; j < n; j++, i++) {
      pos[i * 3] = cx; pos[i * 3 + 1] = cyy + R(-6, 8); pos[i * 3 + 2] = cz;
      par[i * 4] = rad * R(0.5, 1.2); par[i * 4 + 1] = R(0.25, 0.6) * (rnd() < 0.5 ? -1 : 1); par[i * 4 + 2] = R(0, 6.28); par[i * 4 + 3] = R(0.8, 1.3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('par', new THREE.BufferAttribute(par, 4));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uScale: { value: 600 } },
      vertexShader: `attribute vec4 par; uniform float uTime, uScale; varying float vF;
        void main(){
          float a = par.z + uTime * par.y;
          vec3 p = position + vec3(cos(a) * par.x, sin(uTime * 0.7 + par.z) * 2.5, sin(a) * par.x * 0.8);
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vF = sin(uTime * 22.0 * par.w + par.z * 9.0);
          gl_PointSize = clamp(0.9 * uScale / max(-mv.z, 1.0), 2.0, 48.0);
        }`,
      fragmentShader: `varying float vF;
        void main(){
          vec2 q = gl_PointCoord - 0.5; q.y = -q.y;
          float wing = abs(q.x) * (0.55 + 0.45 * vF) * 1.4;
          float body = step(length(q * vec2(3.2, 1.8)), 0.17);
          float w = step(abs(q.y - wing + 0.08), 0.07 + 0.08 * (1.0 - abs(q.x) * 2.0)) * step(abs(q.x), 0.48);
          float a = max(body, w);
          if (a < 0.5) discard;
          gl_FragColor = vec4(0.015, 0.012, 0.03, 1.0);
        }`,
      transparent: false,
    });
    const pts = new THREE.Points(g, mat); pts.frustumCulled = false;
    root.add(pts);
    W.anim.push((t) => { mat.uniforms.uTime.value = t; });
    root.userData.bats = mat;
  }

  // ===== gorge des photos : pentes couvertes de fougères, points bleus lumineux, rapides =====
  {
    const fernGeo = (() => {
      const parts = [];
      for (let i = 0; i < 3; i++) { const p = new THREE.PlaneGeometry(1.5, 1.0, 1, 1); p.translate(0, 0.46, 0); p.rotateY(i * Math.PI / 3); parts.push(p); }
      return mergeAll(parts);
    })();
    const ferns = [], fc = [], pads = [], pc = [];
    const blue = () => (rnd() < 0.78 ? [0.28, 0.52, 1.0] : rnd() < 0.6 ? [0.4, 0.85, 1.0] : [0.85, 0.92, 1.0]);
    const wantF = Math.round(1100 * k);
    for (let tries = 0; tries < wantF * 8 && ferns.length < wantF; tries++) {
      const x = R(L.GORGE.w0 + 3, L.GORGE.e0 - 9), side = rnd() < 0.5 ? -1 : 1, dz = R(7.2, 25), z = L.riverZ(x) + side * dz;
      if (Math.abs(x - L.BRIDGE.x) < 5.5 || Math.hypot(x - 24.5, z - (L.riverZ(24.5) - 7.6)) < 3) continue;
      const h = heightAt(x, z), sl = slopeAt(x, z);
      if (sl > 1.5 || h > L.riverWaterY(x) + 15 || !free(x, z, 0.35)) continue;
      const nr = nearestRoad(x, z); if (nr && nr.d < 1.0) continue;
      const s = R(0.7, 1.45), n = normalAt(x, z).clone().lerp(UP, 0.55).normalize();
      ferns.push(mtx(x, h - 0.06, z, R(0, 6.28), s, s * R(0.8, 1.25), s, n));
      fc.push(new THREE.Color().setHSL(0.29 + rnd() * 0.09, 0.42, 0.2 + rnd() * 0.12));
      // petites fleurs bleues posées sur la végétation
      for (let d = 0, nd = rnd() < 0.55 ? 2 : 1; d < nd; d++) {
        const fx = x + R(-0.7, 0.7), fz = z + R(-0.7, 0.7);
        extras.flowers.push(fx, heightAt(fx, fz) + R(0.2, 0.8) * s, fz, ...blue());
      }
      // coussins de mousse entre les fougères
      if (rnd() < 0.3) {
        const mx = x + R(-1.2, 1.2), mz = z + R(-1.2, 1.2), ms = R(0.5, 1.1);
        pads.push(mtx(mx, heightAt(mx, mz) - ms * 0.35, mz, R(0, 6.28), ms * 1.3, ms * 0.55, ms, normalAt(mx, mz).clone()));
        pc.push(new THREE.Color().setHSL(0.3 + rnd() * 0.06, 0.5, 0.16 + rnd() * 0.08));
      }
    }
    root.add(instanced(fernGeo, M.fern, ferns, { colors: fc }));
    root.add(instanced(new THREE.IcosahedronGeometry(1, 1), M.leaves, pads, { colors: pc }));
    // semis de points bleus sur les parois (comme des lucioles posées sur la mousse)
    for (let i = 0, n = 0; i < 6000 && n < 1500 * k; i++) {
      const x = R(L.GORGE.w0 + 3, L.GORGE.e0 - 9), side = rnd() < 0.5 ? -1 : 1, z = L.riverZ(x) + side * R(7.5, 27);
      if (Math.abs(x - L.BRIDGE.x) < 4.5) continue;
      const h = heightAt(x, z);
      if (h > L.riverWaterY(x) + 17) continue;
      extras.flowers.push(x, h + R(0.08, 0.5), z, ...blue()); n++;
    }

    // rochers dans le lit de la rivière, écume et remous en aval
    const stones = [], foams = [];
    for (let x = L.GORGE.w0 + 10; x < L.GORGE.e0 - 16; x += R(4.5, 9) / k) {
      if (Math.abs(x - 21) < 4.5) continue; // ligne de pêche de Tobias
      const rz = L.riverZ(x), wy = L.riverWaterY(x);
      for (let i = 0, n = rnd() < 0.45 ? 2 : 1; i < n; i++) {
        const off = (rnd() < 0.5 ? -1 : 1) * (rnd() < 0.25 ? R(0.5, 3) : R(3.5, 7.2));
        const s = R(0.45, 1.35), xx = x + R(-1.5, 1.5), zz = rz + off;
        const nrr = nearestRoad(xx, zz);
        if (nrr && nrr.d < 1.0 + s * 1.3) continue; // pas sur le sentier du bord de l'eau
        stones.push(mtx(xx, wy - s * 0.12, zz, R(0, 6.28), s * R(0.9, 1.25), s * R(0.75, 1.05), s));
        foams.push(mtx(xx + s * 0.9, wy + 0.04, zz, 0, s * 4.2, 1, s * 2.6));
        if (s > 0.85) addCircle(xx, zz, s * 0.75);
      }
    }
    root.add(instanced(rockGeo(33, 1), M.rock, stones, { colors: stones.map(() => new THREE.Color().setHSL(0.62, 0.12, 0.5 + rnd() * 0.15)) }));
    const wakeTex = (() => {
      const c = document.createElement('canvas'); c.width = 128; c.height = 64;
      const x = c.getContext('2d'), r = mulberry32(91);
      for (let i = 0; i < 90; i++) {
        const t = r(), px = 22 + t * 100, py = 32 + (r() - 0.5) * (14 + t * 34), rad = 3 + r() * 7 * (1 - t * 0.5);
        const g = x.createRadialGradient(px, py, 0, px, py, rad);
        g.addColorStop(0, `rgba(255,255,255,${0.5 * (1 - t * 0.7)})`); g.addColorStop(1, 'rgba(255,255,255,0)');
        x.fillStyle = g; x.beginPath(); x.arc(px, py, rad, 0, Math.PI * 2); x.fill();
      }
      return new THREE.CanvasTexture(c);
    })();
    const wakeMat = new THREE.MeshBasicMaterial({ map: wakeTex, transparent: true, depthWrite: false, opacity: 0.9, color: new THREE.Color(1.1, 1.35, 2.0), fog: true });
    const wakeGeo = new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
    const wakes = instanced(wakeGeo, wakeMat, foams);
    wakes.renderOrder = 2;
    root.add(wakes);
    W.anim.push((t) => { wakeMat.opacity = 0.8 + 0.15 * Math.sin(t * 2.3); });
  }

  // ===== promontoire du phare : gros blocs arrondis aux tons mauves (photo du phare) =====
  {
    const LH = L.LIGHTHOUSE, doorA = Math.atan2(166 - LH.x, -31 - LH.z);
    const bl = [], bc = [];
    for (let i = 0; i < 500 && bl.length < 34; i++) {
      const a = R(0, 6.28), r = R(6.5, 25), x = LH.x + Math.cos(a) * r, z = LH.z + Math.sin(a) * r;
      const da = Math.atan2(x - LH.x, z - LH.z) - doorA;
      if (Math.abs(Math.atan2(Math.sin(da), Math.cos(da))) < 0.75 && r < 15) continue; // devant la porte
      const s = R(1.6, 3.6) * (x > L.coastX(z) - 14 ? 1.25 : 1);
      const nr = nearestRoad(x, z);
      // le bloc (rayon ≈ 1,35 × s) ne doit jamais empiéter sur le sentier pavé (d = distance au bord de la route,
      // et une route à plus de ~6 m du bord n'est pas toujours trouvée : on limite alors la taille du bloc)
      const R0 = s * 1.35;
      if ((nr && nr.d < R0 + 0.8) || (!nr && R0 > 5.2) || Math.hypot(x - 158, z + 50) < 7.5 + s || Math.hypot(x - 165.5, z + 34) < 3 + s) continue;
      const h = heightAt(x, z);
      if (h < -1 || !free(x, z, s * 1.2)) continue;
      bl.push(mtx(x, h - s * 0.4, z, R(0, 6.28), s * R(1, 1.35), s * R(0.7, 1.0), s * R(0.9, 1.2)));
      bc.push(new THREE.Color().setHSL(0.97 + rnd() * 0.05, 0.32, 0.62 + rnd() * 0.16));
      addCircle(x, z, s * 0.85);
    }
    root.add(instanced(rockGeo(57, 2), M.rockBare, bl, { colors: bc, shadow: q > 1 }));
    // clair de lune lavande sur le promontoire (la photo du phare est baignée de lumière)
    const ly = heightAt(LH.x, LH.z);
    addLight(LH.x - 8, ly + 15, LH.z + 9, 0x8f88ff, 13, 42, 0, 3);
    addLight(LH.x + 13, ly + 9, LH.z - 6, 0x7c9cff, 10, 36, 0, 3);
  }

  // ===== brume au sol : bancs de brouillard doux qui dérivent lentement =====
  {
    const cards = []; // x, y, z, phase, largeur, hauteur, teinte (0 = lune, 1 = lueur bleue)
    const add = (x, y, z, w, h, tint) => cards.push([x, y, z, rnd() * 6.283, w, h, tint]);
    // gorge : au ras de l'eau, teintée par la rivière lumineuse
    for (let x = L.GORGE.w0 + 6; x < L.GORGE.e0 - 4; x += R(8, 13) / k) {
      add(x, L.riverWaterY(x) + R(1.0, 1.6), L.riverZ(x) + R(-3.5, 3.5), R(13, 19), R(2.6, 3.6), 1);
    }
    // sous-bois : de part et d'autre des sentiers du Bois-Lumière, puis entre les arbres
    for (const id of ['forest', 'ruins']) {
      const road = L.ROADS.find((r) => r.id === id);
      for (let i = 0; i < road.pts.length - 1; i++) {
        const [ax, az] = road.pts[i], [bx, bz] = road.pts[i + 1], len = Math.hypot(bx - ax, bz - az);
        for (let d = R(0, 6); d < len; d += R(9, 14) / k) {
          const t = d / len, side = rnd() < 0.5 ? -1 : 1, off = side * R(4, 12);
          const x = lerp(ax, bx, t) - ((bz - az) / len) * off, z = lerp(az, bz, t) + ((bx - ax) / len) * off;
          if (inGorge(x, z, 16) || slopeAt(x, z) > 0.5) continue;
          add(x, heightAt(x, z) + R(0.6, 1.0), z, R(10, 15), R(2.0, 2.8), 0);
        }
      }
    }
    const forest = (extras.trees || []).filter((t) => t.z > 104 && Math.hypot(t.x - L.GROVE.x, t.z - L.GROVE.z) > 14);
    for (let i = 0, n = 0; i < 600 && n < 34 * k && forest.length; i++) {
      const t = forest[Math.floor(rnd() * forest.length)], x = t.x + R(-6, 6), z = t.z + R(-6, 6);
      if (slopeAt(x, z) > 0.45 || inGorge(x, z, 16)) continue;
      add(x, heightAt(x, z) + R(0.7, 1.1), z, R(11, 16), R(2.2, 3.0), 0); n++;
    }
    // hameau, cimetière, arène et ruines : brume rampante
    const spots = [[-37, -93, 12, 5], [L.HAMLET.x, L.HAMLET.z, 20, 6], [L.ARENA.x, L.ARENA.z, 18, 5], [L.RUINS.x, L.RUINS.z, 22, 6], [L.STONECIRCLE.x, L.STONECIRCLE.z, 14, 4]];
    for (const [cx, cz, r, n] of spots) {
      for (let i = 0; i < Math.round(n * k); i++) {
        const a = rnd() * 6.283, d = Math.sqrt(rnd()) * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d;
        add(x, heightAt(x, z) + R(0.6, 1.0), z, R(10, 15), R(2.0, 2.8), 0);
      }
    }
    // gouffre de la citadelle : nappes au fond de l'abîme, sous la chaussée
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * 6.283 + R(-0.12, 0.12), d = R(L.CASTLE.rPlat + 7, L.CASTLE.rChasm - 7);
      add(L.CASTLE.x + Math.cos(a) * d, R(-15, -7), L.CASTLE.z + Math.sin(a) * d, R(18, 26), R(6, 9), 1);
    }
    // côte : brume marine sur la plage
    for (let z = -70; z < 60; z += R(9, 14) / k) {
      const x = L.coastX(z) - R(2, 10);
      add(x, Math.max(heightAt(x, z), 0.4) + R(0.8, 1.3), z, R(14, 20), R(2.4, 3.2), 0);
    }

    const n = cards.length;
    const geo = new THREE.InstancedBufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0], 3));
    geo.setIndex([0, 1, 2, 0, 2, 3]);
    const aC = new Float32Array(n * 4), aS = new Float32Array(n * 3);
    cards.forEach((c, i) => { aC.set(c.slice(0, 4), i * 4); aS.set(c.slice(4), i * 3); });
    geo.setAttribute('aC', new THREE.InstancedBufferAttribute(aC, 4));
    geo.setAttribute('aS', new THREE.InstancedBufferAttribute(aS, 3));
    geo.instanceCount = n;
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uAlpha: { value: 0.5 }, uMoon: { value: new THREE.Color(0.16, 0.18, 0.34) }, uGlow: { value: new THREE.Color(0.1, 0.28, 0.8) } },
      vertexShader: `attribute vec4 aC; attribute vec3 aS; uniform float uTime;
        varying vec2 vUv; varying float vA, vTint, vSeed;
        void main(){
          vec3 c = aC.xyz + vec3(sin(uTime * 0.045 + aC.w) * 2.4, 0.0, cos(uTime * 0.037 + aC.w * 1.7) * 2.4);
          vec2 tc = cameraPosition.xz - c.xz; float l = length(tc);
          vec2 rt = l > 0.001 ? vec2(tc.y, -tc.x) / l : vec2(1.0, 0.0);
          vec3 p = c + vec3(rt.x, 0.0, rt.y) * position.x * aS.x + vec3(0.0, position.y * aS.y, 0.0);
          gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
          vA = smoothstep(3.0, 11.0, l) * (1.0 - smoothstep(105.0, 165.0, l));
          vUv = position.xy + 0.5; vTint = aS.z; vSeed = aC.w;
        }`,
      fragmentShader: `uniform float uTime, uAlpha; uniform vec3 uMoon, uGlow;
        varying vec2 vUv; varying float vA, vTint, vSeed;
        float hh(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hh(i), hh(i + vec2(1.0, 0.0)), f.x), mix(hh(i + vec2(0.0, 1.0)), hh(i + 1.0), f.x), f.y); }
        void main(){
          vec2 q = vUv * 2.0 - 1.0;
          float m = 1.0 - smoothstep(0.2, 1.0, length(vec2(q.x, (q.y + 0.2) * 1.3)));
          m *= smoothstep(-1.0, -0.6, q.y);
          float n = vn(vec2(vUv.x * 3.0 + uTime * 0.035 + vSeed * 3.0, vUv.y * 1.7 + vSeed)) * 0.62
                  + vn(vec2(vUv.x * 7.5 - uTime * 0.06 + vSeed, vUv.y * 4.0 - vSeed)) * 0.38;
          m *= smoothstep(0.18, 0.78, n);
          float a = m * vA * uAlpha;
          if (a < 0.003) discard;
          gl_FragColor = vec4(mix(uMoon, uGlow, vTint), a);
        }`,
      transparent: true, depthWrite: false,
    });
    const mist = new THREE.Mesh(geo, mat);
    mist.frustumCulled = false; mist.renderOrder = 2; mist.name = 'mist';
    if (n) root.add(mist);
    W.anim.push((t) => { mat.uniforms.uTime.value = t; });
    root.userData.mist = mist;
  }

  // ===== assemblage =====
  root.add(B.build(M, { castShadow: q > 1, name: 'details-batch' }));
  if (shadows.length) root.add(contactShadows(shadows));
  return root;
}

// lianes : léger balancement
function addVineWind(mat) {
  mat.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = { value: 0 };
    mat.userData.shader = sh;
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nuniform float uTime;')
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        float sway = -position.y; transformed.x += sin(uTime * 1.3 + instanceMatrix[3].x * 0.7) * 0.12 * sway * sway;`);
  };
  W.anim.push((t) => { if (mat.userData.shader) mat.userData.shader.uniforms.uTime.value = t; });
}
