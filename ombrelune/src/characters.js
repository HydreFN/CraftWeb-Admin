// Personnages : rig procédural (sans squelette), PNJ, héros, animaux, ennemis et Colosse
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { addRim, addMoss, taperTube, projUV } from './props.js';
import { damp, mulberry32, lerp, clamp, smoothstep } from './util.js';

// ---------- matériaux partagés ----------
export const CM = {};
export function initCharMaterials(T) {
  CM.cloth = addRim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0.04 }), 0x7080ff, 2.4, 0.42);
  CM.cloth.userData.key = 'charCloth';
  CM.metal = addRim(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.32, metalness: 0.85, envMapIntensity: 1.6 }), 0x8090ff, 2.2, 0.35);
  CM.metal.userData.key = 'charMetal';
  CM.glow = new THREE.MeshBasicMaterial({ vertexColors: true });
  // Ombres : corps sombre + liseré violet (coque inversée légèrement gonflée)
  CM.shade = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, metalness: 0, emissive: 0x07030e });
  CM.shade.userData.key = 'shade';
  CM.shadeHull = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.3, 0.11, 0.85), side: THREE.BackSide });
  // magicien : tissus froissés, barbe en mèches, peau ridée (photo du magicien)
  const v2 = (a) => new THREE.Vector2(a, a);
  CM.wizRobe = addRim(new THREE.MeshStandardMaterial({ map: T.robe.map, normalMap: T.robe.normalMap, normalScale: v2(2.2), roughness: 0.88, color: 0xb8c2ff, side: THREE.DoubleSide }), 0x8a96ff, 2.2, 0.55);
  CM.wizRobe.userData.key = 'wizRobe';
  CM.wizHat = addRim(new THREE.MeshStandardMaterial({ map: T.hat.map, normalMap: T.hat.normalMap, normalScale: v2(2.6), roughness: 0.82, color: 0xc4ccff, side: THREE.DoubleSide }), 0x8a96ff, 2.2, 0.6);
  CM.wizHat.userData.key = 'wizHat';
  CM.wizBeard = addRim(new THREE.MeshStandardMaterial({ map: T.beard.map, normalMap: T.beard.normalMap, normalScale: v2(1.6), roughness: 0.9, color: 0xf2f2ff }), 0xa8b4ff, 1.8, 0.7);
  CM.wizBeard.userData.key = 'wizBeard';
  CM.wizSkin = addRim(new THREE.MeshStandardMaterial({ map: wizardFaceTex(), roughness: 0.72, color: 0xffffff }), 0x8a96ff, 2.6, 0.35);
  CM.wizSkin.userData.key = 'wizSkin';
  CM.wizWood = new THREE.MeshStandardMaterial({ map: T.bark.map, color: 0xb08860, roughness: 0.7 });
  // colosse : roche moussue + réseau de veines de foudre (projection triplanaire, sans couture)
  const veins = veinTexture();
  const gm = new THREE.MeshStandardMaterial({ map: T.rock.map, roughness: 0.9, metalness: 0.02, color: 0xffffff, emissive: 0xffffff });
  gm.userData.uTime = { value: 0 }; gm.userData.uPulse = { value: 0.3 };
  gm.onBeforeCompile = (sh) => {
    sh.uniforms.uTime = gm.userData.uTime; sh.uniforms.uPulse = gm.userData.uPulse; sh.uniforms.tVein = { value: veins };
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vTP; varying vec3 vTN;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTP = position; vTN = normal;');
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
        varying vec3 vTP; varying vec3 vTN; uniform float uTime, uPulse; uniform sampler2D tVein;
        vec4 triS(sampler2D t, vec3 p, vec3 w){ return texture2D(t, p.yz) * w.x + texture2D(t, p.xz) * w.y + texture2D(t, p.xy) * w.z; }`)
      .replace('#include <map_fragment>', `
        vec3 tw = pow(abs(normalize(vTN)), vec3(4.0)); tw /= (tw.x + tw.y + tw.z);
        vec3 rockC = triS(map, vTP * 0.3, tw).rgb;
        diffuseColor.rgb *= rockC * 1.7;
        // plaques de mousse sombre (vert profond, reflets jaunes)
        float mossN = triS(map, vTP * 0.075 + 0.37, tw).g * 0.7 + triS(map, vTP * 0.21 + 0.11, tw).g * 0.3;
        // (valeurs linéaires de la texture : médiane ≈ 0,06)
        float mk = smoothstep(0.05, 0.06, mossN);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.025, 0.11, 0.02) * (0.6 + rockC.g * 7.0), mk * 0.95);
        float mossGlow = mk * (0.5 + rockC.g * 8.0);`)
      .replace('#include <emissivemap_fragment>', `
        { vec3 vn = triS(tVein, vTP * 0.075, tw).rgb;
          float fl = 0.55 + 0.45 * sin(uTime * 3.0 - vTP.y * 0.9 + vTP.x * 0.4);
          vec3 em = vec3(0.02, 0.1, 0.8) * vn.g + vec3(0.18, 0.42, 1.6) * vn.r;
          totalEmissiveRadiance = em * uPulse * (0.6 + fl * 1.0) * 1.15 + vec3(0.006, 0.03, 0.004) * mossGlow * (1.0 - vn.g); }`);
  };
  gm.customProgramCacheKey = () => 'golem2';
  CM.golem = gm;
  CM.golemTeeth = new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.4, emissive: 0x3a3428, emissiveIntensity: 1.0 });
}

function wizardFaceTex() {
  const W = 512, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'), r = mulberry32(21);
  x.fillStyle = '#d8a28a'; x.fillRect(0, 0, W, H);
  for (let i = 0; i < 1100; i++) {
    const px = r() * W, py = r() * H, rad = 2 + r() * 11;
    x.fillStyle = `rgba(${(140 + r() * 70) | 0},${(80 + r() * 45) | 0},${(70 + r() * 35) | 0},${0.05 + r() * 0.09})`;
    x.beginPath(); x.arc(px, py, rad, 0, 6.283); x.fill();
  }
  for (let i = 0; i < 40; i++) { x.fillStyle = `rgba(120,70,50,${0.1 + r() * 0.15})`; x.beginPath(); x.arc(r() * W, r() * H * 0.6, 1.5 + r() * 3, 0, 6.283); x.fill(); }
  x.lineCap = 'round';
  const line = (pts, w, a = 0.55) => { x.strokeStyle = `rgba(85,40,36,${a})`; x.lineWidth = w; x.beginPath(); x.moveTo(pts[0][0], pts[0][1]); for (let k = 1; k < pts.length; k++) x.lineTo(pts[k][0], pts[k][1]); x.stroke(); };
  const cx = 128;
  // rides du front
  for (let k = 0; k < 5; k++) { const y0 = 66 + k * 7; const pts = []; for (let u = cx - 40; u <= cx + 40; u += 5) pts.push([u, y0 + Math.sin(u * 0.16 + k * 1.3) * 1.6 + Math.abs(u - cx) * 0.07]); line(pts, 1.7, 0.5); }
  // plis entre les sourcils
  for (const s of [-1, 1]) line([[cx + s * 4, 104], [cx + s * 6, 94]], 1.6);
  // pattes d'oie, cernes, sillons
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) line([[cx + s * 38, 114 + k * 3], [cx + s * (46 + k * 2), 106 + k * 6]], 1.3);
    line([[cx + s * 16, 124], [cx + s * 29, 128], [cx + s * 40, 124]], 1.8, 0.6);
    line([[cx + s * 18, 130], [cx + s * 30, 134], [cx + s * 38, 131]], 1.2, 0.4);
    line([[cx + s * 12, 138], [cx + s * 20, 156], [cx + s * 24, 176]], 2.4, 0.6);
    line([[cx + s * 46, 140], [cx + s * 44, 160]], 1.5, 0.4);
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function veinTexture() {
  const S = 512, r = mulberry32(77);
  const layer = (N, width, seedOff) => {
    const pts = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) pts.push([(i + 0.12 + r() * 0.76) / N, (j + 0.12 + r() * 0.76) / N]);
    const out = new Float32Array(S * S), T2 = Math.PI * 2;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
      const u0 = x / S, v0 = y / S;
      // déformation raccordable (sinus de période entière) : fissures sinueuses
      const u = u0 + 0.03 * Math.sin(T2 * (v0 * 3 + seedOff)) + 0.016 * Math.sin(T2 * (u0 * 5 + v0 * 2 + seedOff));
      const v = v0 + 0.03 * Math.sin(T2 * (u0 * 3 + 0.7 + seedOff)) + 0.016 * Math.sin(T2 * (v0 * 6 - u0 * 3 + seedOff));
      const ci = Math.floor(u * N), cj = Math.floor(v * N);
      let f1 = 9, f2 = 9;
      for (let dj = -1; dj <= 1; dj++) for (let di = -1; di <= 1; di++) {
        const ii = ci + di, jj = cj + dj, wi = ((ii % N) + N) % N, wj = ((jj % N) + N) % N;
        const p = pts[wj * N + wi], px = p[0] + (ii - wi) / N, py = p[1] + (jj - wj) / N;
        const d = Math.hypot(u - px, v - py);
        if (d < f1) { f2 = f1; f1 = d; } else if (d < f2) f2 = d;
      }
      const e = (f2 - f1) * S;
      out[y * S + x] = Math.max(0, 1 - e / width);
    }
    return out;
  };
  const a = layer(7, 4.4, 0.0), b = layer(15, 2.6, 0.37);
  const core = new Float32Array(S * S);
  for (let i = 0; i < S * S; i++) core[i] = Math.max(a[i], b[i] * 0.32);
  // halo : flou en boîte raccordable (deux passes)
  const blur = (src, rad) => {
    const tmp = new Float32Array(S * S), dst = new Float32Array(S * S), n = rad * 2 + 1;
    for (let y = 0; y < S; y++) { let acc = 0; for (let k = -rad; k <= rad; k++) acc += src[y * S + ((k + S) % S)]; for (let x = 0; x < S; x++) { tmp[y * S + x] = acc / n; acc += src[y * S + ((x + rad + 1) % S)] - src[y * S + ((x - rad + S) % S)]; } }
    for (let x = 0; x < S; x++) { let acc = 0; for (let k = -rad; k <= rad; k++) acc += tmp[((k + S) % S) * S + x]; for (let y = 0; y < S; y++) { dst[y * S + x] = acc / n; acc += tmp[((y + rad + 1) % S) * S + x] - tmp[((y - rad + S) % S) * S + x]; } }
    return dst;
  };
  const glow = blur(blur(core, 5), 4);
  const c = document.createElement('canvas'); c.width = c.height = S;
  const ctx = c.getContext('2d'), img = ctx.createImageData(S, S), d = img.data;
  for (let i = 0; i < S * S; i++) {
    d[i * 4] = Math.min(255, Math.pow(core[i], 1.6) * 255);           // R : cœur blanc des éclairs
    d[i * 4 + 1] = Math.min(255, (glow[i] * 1.5 + core[i] * 0.5) * 255); // G : halo bleu
    d[i * 4 + 2] = 0; d[i * 4 + 3] = 255;
  }
  ctx.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

// ---------- magicien sculpté (photo : vieux mage au chapeau mou, à la longue barbe et à la louche) ----------
function tube(pts, r0, r1, radial = 8, segs = 12) { return taperTube(pts.map((p) => new THREE.Vector3(...p)), r0, r1, radial, segs); }
function mesh(geo, mat, parent) { const m = new THREE.Mesh(geo, mat); m.castShadow = true; parent.add(m); return m; }
function folds(geo, amp, freq, yTop, yBot) {
  // plis verticaux d'un tissu tourné (lathe) : plus marqués vers le bas
  const P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i), r = Math.hypot(x, z);
    if (r < 1e-4) continue;
    const a = Math.atan2(z, x), t = clamp((yTop - y) / (yTop - yBot), 0, 1);
    const d = amp * (0.25 + t) * (Math.sin(a * freq + Math.sin(a * 3 + y * 4) * 1.4) * 0.7 + Math.sin(a * freq * 2.3 + 1.7) * 0.3);
    P.setX(i, x * (1 + d / r)); P.setZ(i, z * (1 + d / r));
  }
  geo.computeVertexNormals();
  return geo;
}
function crumple(geo, amp) {
  const P = geo.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const d = amp * (Math.sin(x * 41 + y * 13) * Math.sin(z * 37 + y * 11) + 0.5 * Math.sin(y * 57 + x * 23));
    P.setXYZ(i, x + d, y + d * 0.4, z - d);
  }
  geo.computeVertexNormals();
  return geo;
}
function wizardModel(c) {
  const hr = c.hr, H = c.head.o;
  // --- visage ridé ---
  mesh(new THREE.SphereGeometry(hr, 32, 20).scale(1, 1.08, 0.98).translate(0, 0.19, 0), CM.wizSkin, H);
  mesh(new THREE.SphereGeometry(0.05, 16, 12).scale(0.95, 1.15, 1.3).translate(0, 0.163, hr * 0.97), CM.wizSkin, H); // gros nez
  for (const s of [-1, 1]) {
    mesh(new THREE.SphereGeometry(0.023, 10, 8).translate(s * 0.03, 0.143, hr * 0.93), CM.wizSkin, H); // ailes du nez
    mesh(new THREE.SphereGeometry(0.052, 12, 10).scale(0.42, 1.2, 0.78).rotateY(s * 0.55).translate(s * hr * 1.0, 0.185, -0.015), CM.wizSkin, H); // oreilles
    mesh(new THREE.SphereGeometry(0.03, 10, 8).scale(1.5, 0.55, 0.6).translate(s * 0.06, 0.19, hr * 0.84), CM.wizSkin, H); // poches sous les yeux
    mesh(new THREE.SphereGeometry(0.03, 10, 8).scale(1.2, 0.75, 0.6).translate(s * 0.092, 0.152, hr * 0.74), CM.wizSkin, H); // pommettes
    // yeux exorbités : beaucoup de blanc, petit iris gris-bleu
    const ex = s * 0.06, ey = 0.222, ez = hr * 0.84;
    c.head.add(G.sph(0.04, ex, ey, ez, 1, 1.04, 0.74, 14, 10), 0xcfcac2);
    c.head.add(G.sph(0.019, ex, ey - 0.002, ez + 0.027, 1, 1, 0.5), 0x7f97b0);
    c.head.add(G.sph(0.0095, ex, ey - 0.002, ez + 0.033, 1, 1, 0.5), 0x050508);
    c.head.add(G.sph(0.006, ex + 0.008, ey + 0.009, ez + 0.036), 0xffffff, 'glow', 2.4);
    mesh(new THREE.SphereGeometry(0.046, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.42).scale(1, 0.95, 0.78).rotateX(-0.25).translate(ex, ey + 0.004, ez - 0.002), CM.wizSkin, H); // paupière haute
    // sourcils broussailleux relevés
    for (let k = 0; k < 4; k++) {
      const o = k * 0.012;
      mesh(tube([[s * (0.02 + o), 0.258 + o * 0.3, hr * 0.93], [s * (0.07 + o), 0.278 + o * 0.6, hr * 0.9], [s * (0.115 + o * 1.4), 0.3 + o * 1.4, hr * 0.74]], 0.014, 0.003, 6, 6), CM.wizBeard, H);
    }
  }
  // --- moustache tombante, barbe et cheveux en mèches ---
  for (const s of [-1, 1]) {
    mesh(tube([[s * 0.004, 0.134, hr * 1.01], [s * 0.055, 0.124, hr * 0.99], [s * 0.1, 0.075, hr * 0.86], [s * 0.115, 0.0, hr * 0.74]], 0.024, 0.005, 8, 10), CM.wizBeard, H);
  }
  const beard = [];
  for (let i = 0; i <= 14; i++) {
    const a = -1.2 + (i / 14) * 2.4, aa = Math.abs(a), w = Math.sin(i * 2.1) * 0.012;
    const sx = Math.sin(a) * hr * 0.9, sz = Math.cos(a) * hr * 0.8 + 0.012;
    const L = 0.8 - aa * 0.22;
    beard.push(tube([[sx, 0.13 - aa * 0.04, sz], [sx * 0.98 + w, 0.0, sz + 0.06], [sx * 0.78 - w, -0.22 * L / 0.8, 0.275 - aa * 0.05],
      [sx * 0.52 + w, -0.46 * L / 0.8, 0.295 - aa * 0.06], [sx * 0.3 - w, -0.68 * L / 0.8, 0.27 - aa * 0.05], [sx * 0.18, -0.8 * L / 0.8, 0.24 - aa * 0.04]], 0.045 - aa * 0.01, 0.006, 8, 14));
  }
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) {
    const o = k * 0.04;
    beard.push(tube([[s * hr * 0.93, 0.27 - o * 0.3, -0.02 - o], [s * (0.205 + o * 0.2), 0.08, -0.04 - o], [s * (0.2 + o * 0.25), -0.16, -0.07 - o], [s * (0.18 + o * 0.2), -0.3 - k * 0.03, -0.09 - o]], 0.038, 0.007, 8, 10));
  }
  for (let k = -2; k <= 2; k++) beard.push(tube([[k * 0.04, 0.3, -hr * 0.86], [k * 0.06, 0.05, -0.21], [k * 0.07, -0.2, -0.22], [k * 0.07, -0.34, -0.2]], 0.04, 0.008, 8, 10));
  mesh(mergeGeometries(beard.map((g) => g.toNonIndexed())), CM.wizBeard, H);
  // --- très grand chapeau mou, bord large et ondulé, pointe qui retombe ---
  const hat = new THREE.Group(); hat.position.set(0, 0.065, -0.01); hat.rotation.set(-0.1, 0, 0.05); H.add(hat);
  const crown = tube([[0, 0.26, 0], [0, 0.45, -0.02], [0.012, 0.64, -0.06], [0.05, 0.8, -0.15], [0.12, 0.88, -0.3], [0.2, 0.84, -0.42], [0.24, 0.76, -0.47]], 0.215, 0.022, 20, 26);
  mesh(crumple(crown, 0.011), CM.wizHat, hat);
  {
    const ring = new THREE.RingGeometry(0.15, 0.56, 64, 8);
    const P = ring.attributes.position;
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), y = P.getY(i), r = Math.hypot(x, y), a = Math.atan2(y, x), t = clamp((r - 0.15) / 0.41, 0, 1);
      P.setXYZ(i, x, -0.11 * Math.pow(t, 1.7) + 0.035 * Math.sin(a * 5 + 1) * t * t + 0.012 * Math.sin(a * 13) * t, y);
    }
    ring.rotateX(Math.PI); ring.computeVertexNormals();
    const P2 = ring.attributes.position;
    for (let i = 0; i < P2.count; i++) P2.setY(i, -P2.getY(i));
    ring.computeVertexNormals(); ring.translate(0, 0.275, 0);
    mesh(crumple(ring, 0.006), CM.wizHat, hat);
  }
  mesh(new THREE.TorusGeometry(0.214, 0.026, 8, 28).rotateX(Math.PI / 2).translate(0, 0.295, 0), new THREE.MeshStandardMaterial({ color: 0x161c48, roughness: 0.7 }), hat);
  // --- robe plissée, col, manches évasées ---
  const robeLow = folds(G.lathe([[0.2, 0.17], [0.215, 0.0], [0.255, -0.3], [0.33, -0.6], [0.41, -0.86], [0.45, -0.93]], 48), 0.022, 9, 0.17, -0.93);
  mesh(robeLow, CM.wizRobe, c.hips.o);
  const robeUp = folds(G.lathe([[0.065, 0.44], [0.12, 0.41], [0.2, 0.34], [0.24, 0.2], [0.245, 0.04], [0.228, -0.1], [0.205, -0.15]], 40), 0.008, 7, 0.44, -0.15);
  mesh(robeUp, CM.wizRobe, c.chest.o);
  mesh(new THREE.TorusGeometry(0.085, 0.03, 8, 20).rotateX(Math.PI / 2).translate(0, 0.43, 0), CM.wizRobe, c.chest.o);
  c.hips.add(G.tor(0.218, 0.018, 0, 0.1, 0), 0x3a2416);
  for (const [arm, el, s] of [[c.armL, c.elbowL, 1], [c.armR, c.elbowR, -1]]) {
    mesh(folds(G.lathe([[0.088, 0.05], [0.097, -0.1], [0.108, -0.29]], 20), 0.006, 6, 0.05, -0.29), CM.wizRobe, arm.o);
    mesh(folds(G.lathe([[0.095, 0.03], [0.108, -0.1], [0.135, -0.2], [0.16, -0.26]], 24), 0.01, 6, 0.03, -0.26), CM.wizRobe, el.o);
    // mains osseuses
    const E = el.o;
    mesh(new THREE.SphereGeometry(0.044, 12, 10).scale(1.05, 1.25, 0.55).translate(0, -0.31, 0.012), CM.wizSkin, E);
    const curl = s < 0 ? 1.25 : 0.25; // main droite : serre la louche ; gauche : ouverte
    for (let f = 0; f < 4; f++) {
      const fx = -0.03 + f * 0.02, len = 0.052 + (f === 1 || f === 2 ? 0.01 : 0);
      const fg = new THREE.CapsuleGeometry(0.0105, len, 3, 6).translate(0, -len / 2 - 0.01, 0).rotateX(curl).translate(fx, -0.355, 0.012);
      mesh(fg, CM.wizSkin, E);
      mesh(new THREE.SphereGeometry(0.0125, 8, 6).translate(fx, -0.352, 0.014), CM.wizSkin, E); // jointures
    }
    mesh(new THREE.CapsuleGeometry(0.012, 0.045, 3, 6).translate(0, -0.03, 0).rotateZ(s * 0.9).rotateX(curl * 0.6).translate(s * -0.042, -0.3, 0.025), CM.wizSkin, E);
  }
  // --- grande louche en bois, tenue près du cuilleron : il touille dans le chaudron et goûte à la bouche ---
  const E = c.elbowR.o;
  mesh(new THREE.CylinderGeometry(0.013, 0.016, 0.56, 8).translate(0, -0.13, 0.035).rotateX(0.08), CM.wizWood, E);
  const bowl = new THREE.SphereGeometry(0.068, 14, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2).scale(1, 0.62, 1.25);
  mesh(bowl.rotateX(-Math.PI / 2).translate(0, -0.44, 0.06), CM.wizWood, E);
}

// ---------- outils de géométrie colorée ----------
const _c = new THREE.Color();
function paint(geo, color, mul = 1) {
  let g = geo.index ? geo.toNonIndexed() : geo;
  for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
  const n = g.attributes.position.count, a = new Float32Array(n * 3);
  _c.set(color);
  for (let i = 0; i < n; i++) { a[i * 3] = _c.r * mul; a[i * 3 + 1] = _c.g * mul; a[i * 3 + 2] = _c.b * mul; }
  g.setAttribute('color', new THREE.BufferAttribute(a, 3));
  return g;
}
export const G = {
  sph: (r, x = 0, y = 0, z = 0, sx = 1, sy = 1, sz = 1, w = 12, h = 9) => new THREE.SphereGeometry(r, w, h).scale(sx, sy, sz).translate(x, y, z),
  cyl: (rt, rb, h, x = 0, y = 0, z = 0, seg = 10) => new THREE.CylinderGeometry(rt, rb, h, seg).translate(x, y + h / 2, z),
  box: (w, h, d, x = 0, y = 0, z = 0) => new THREE.BoxGeometry(w, h, d).translate(x, y, z),
  cone: (r, h, x = 0, y = 0, z = 0, seg = 10) => new THREE.ConeGeometry(r, h, seg).translate(x, y + h / 2, z),
  cap: (r, len, x = 0, y = 0, z = 0) => new THREE.CapsuleGeometry(r, len, 3, 9).translate(x, y, z),
  lathe: (pts, seg = 14) => new THREE.LatheGeometry((pts[0][1] > pts[pts.length - 1][1] ? [...pts].reverse() : pts).map(([a, b]) => new THREE.Vector2(a, b)), seg),
  tor: (r, t, x = 0, y = 0, z = 0, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, 6, 16, arc).rotateX(Math.PI / 2).translate(x, y, z),
};

class Part {
  constructor(parent, x = 0, y = 0, z = 0) {
    this.o = new THREE.Group(); this.o.position.set(x, y, z); parent.add(this.o);
    this.g = { cloth: [], metal: [], glow: [], shade: [] };
  }
  add(geo, color, kind = 'cloth', mul = 1) { this.g[kind].push(paint(geo, color, kind === 'glow' ? mul : 1)); return this; }
  build() {
    for (const k of Object.keys(this.g)) if (this.g[k].length) {
      const m = new THREE.Mesh(mergeGeometries(this.g[k]), CM[k]);
      m.castShadow = k !== 'glow';
      this.o.add(m);
      if (k === 'shade') {
        const hull = m.geometry.clone(), P = hull.attributes.position, N = hull.attributes.normal;
        for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) + N.getX(i) * 0.024, P.getY(i) + N.getY(i) * 0.024, P.getZ(i) + N.getZ(i) * 0.024);
        this.o.add(new THREE.Mesh(hull, CM.shadeHull));
      }
    }
    this.g = null;
  }
}

// yeux expressifs (grands, brillants)
function eyes(p, { y = 0.2, z = 0.135, r = 0.05, spread = 0.068, iris = 0x3a6ad8, glow = false } = {}) {
  for (const s of [-1, 1]) {
    const x = s * spread;
    if (glow) { p.add(G.sph(r * 0.7, x, y, z + r * 0.2, 1, 0.7, 0.6), iris, 'glow', 4); continue; }
    p.add(G.sph(r, x, y, z, 1, 1.12, 0.62), 0xf6f4ee);
    p.add(G.sph(r * 0.64, x, y - r * 0.06, z + r * 0.36, 1, 1.1, 0.55), iris);
    p.add(G.sph(r * 0.36, x, y - r * 0.06, z + r * 0.55, 1, 1.1, 0.5), 0x07070c);
    p.add(G.sph(r * 0.17, x + r * 0.26, y + r * 0.3, z + r * 0.66), 0xffffff, 'glow', 2.2);
    p.add(G.box(r * 2.1, r * 0.35, r * 0.5, x, y + r * 1.05, z + r * 0.1).rotateZ(s * -0.08), 0x2a2018); // sourcil
  }
}

// ---------- humanoïde ----------
export class Humanoid {
  constructor(o = {}) {
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.body.scale.setScalar(o.scale || 1);
    this.root.add(this.body);
    const P = (parent, x, y, z) => new Part(parent, x, y, z);
    this.hipY = o.hipY ?? 0.92;
    this.hips = P(this.body, 0, this.hipY, 0);
    this.legL = P(this.hips.o, 0.1, 0, 0); this.kneeL = P(this.legL.o, 0, -0.44, 0);
    this.legR = P(this.hips.o, -0.1, 0, 0); this.kneeR = P(this.legR.o, 0, -0.44, 0);
    this.chest = P(this.hips.o, 0, 0.26, 0);
    this.head = P(this.chest.o, 0, 0.3, 0);
    const sw = o.shoulder ?? 0.22;
    this.armL = P(this.chest.o, sw, 0.2, 0); this.elbowL = P(this.armL.o, 0, -0.28, 0);
    this.armR = P(this.chest.o, -sw, 0.2, 0); this.elbowR = P(this.armR.o, 0, -0.28, 0);
    this.cape = P(this.chest.o, 0, 0.22, -0.13);
    this.parts = [this.hips, this.legL, this.kneeL, this.legR, this.kneeR, this.chest, this.head, this.armL, this.elbowL, this.armR, this.elbowR, this.cape];
    this.t = Math.random() * 10; this.phase = 0; this.amp = 0; this.action = 'idle'; this.actionT = 0; this.hitT = 0;
    this.pose = o.pose || 'stand';
    this.look = 0; this.lookTarget = 0;
  }
  finish() { for (const p of this.parts) p.build(); this.root.traverse((m) => { if (m.isMesh) m.userData.char = this; }); return this; }

  // corps standard : jambes, bottes, torse, bras, tête
  std(o) {
    const skin = o.skin ?? 0xeec3a0, pants = o.pants ?? 0x3a3548, boots = o.boots ?? 0x2a1d16, shirt = o.shirt ?? 0x5a4a70, sleeve = o.sleeve ?? shirt;
    const thick = o.thick ?? 1, belly = o.belly ?? 1;
    for (const [leg, knee] of [[this.legL, this.kneeL], [this.legR, this.kneeR]]) {
      if (!o.noLegs) {
        leg.add(G.cap(0.078 * thick, 0.3, 0, -0.21, 0), pants, o.legKind || 'cloth');
        knee.add(G.cap(0.066 * thick, 0.3, 0, -0.2, 0), pants, o.legKind || 'cloth');
      }
      knee.add(G.sph(0.085, 0, -0.42, 0.045, 0.95, 0.6, 1.45), boots, o.bootKind || 'cloth');
      if (o.tallBoots) knee.add(G.cyl(0.078, 0.07, 0.24, 0, -0.42, 0), boots, o.bootKind || 'cloth');
    }
    if (!o.noTorso) {
      this.hips.add(G.sph(0.17 * thick, 0, 0.02, 0, 1.05 * belly, 0.7, 0.85 * belly), pants, o.torsoKind || 'cloth');
      this.chest.add(G.sph(0.19 * thick, 0, 0.08, 0, 1.08 * belly, 1.35, 0.82 * belly), shirt, o.torsoKind || 'cloth');
      if (o.belt !== false) this.hips.add(G.tor(0.165 * thick * belly, 0.025, 0, 0.1, 0), o.belt ?? 0x4a3020);
    }
    for (const [arm, el, s] of [[this.armL, this.elbowL, 1], [this.armR, this.elbowR, -1]]) {
      arm.add(G.sph(0.075 * thick, 0, 0, 0), sleeve, o.armKind || 'cloth');
      arm.add(G.cap(0.062 * thick, 0.17, 0, -0.14, 0), sleeve, o.armKind || 'cloth');
      el.add(G.cap(0.055 * thick, 0.15, 0, -0.12, 0), o.forearm ?? sleeve, o.armKind || 'cloth');
      if (!o.noHands) el.add(G.sph(0.058 * (o.bigHands || 1), 0, -0.27, 0.01, 0.9, 1.1, 0.75), o.gloves ?? skin, o.gloveKind || 'cloth');
    }
    // tête
    const h = this.head, hr = o.headR ?? 0.165;
    h.add(G.cyl(0.06, 0.07, 0.1, 0, -0.02, 0), skin);
    if (!o.noFace) {
      h.add(G.sph(hr, 0, 0.19, 0, 1, 1.04, 0.98, 16, 12), skin);
      for (const s of [-1, 1]) h.add(G.sph(0.035, s * hr * 0.98, 0.18, -0.005, 0.5, 1, 0.8), skin);
      h.add(G.sph(o.noseR ?? 0.032, 0, 0.16, hr * 0.98, 1, 0.9, 1.15), o.noseColor ?? skin);
      h.add(G.box(0.06, 0.012, 0.02, 0, 0.09, hr * 0.9), 0x6a2a2a);
      eyes(h, { y: 0.215, z: hr * 0.8, r: o.eyeR ?? 0.048, spread: o.eyeSpread ?? 0.066, iris: o.iris ?? 0x3a6ad8 });
    }
    this.hr = hr; this.skin = skin;
    return this;
  }
  hair(color, style = 'short') {
    const h = this.head, hr = this.hr;
    if (style === 'short') { h.add(G.sph(hr * 1.06, 0, 0.23, -0.02, 1, 0.85, 1.02, 14, 10), color); }
    else if (style === 'long') { h.add(G.sph(hr * 1.08, 0, 0.22, -0.03, 1, 0.92, 1.04, 14, 10), color); h.add(G.cap(hr * 0.75, 0.3, 0, 0.0, -0.1).scale(1.15, 1, 0.6), color); }
    else if (style === 'bun') { h.add(G.sph(hr * 1.05, 0, 0.24, -0.02, 1, 0.82, 1, 14, 10), color); h.add(G.sph(0.08, 0, 0.36, -0.1), color); }
    else if (style === 'bald') { for (const s of [-1, 1]) h.add(G.sph(0.06, s * hr * 0.85, 0.2, -0.06, 0.5, 0.8, 1), color); }
    return this;
  }
  beard(color, len = 0.18, w = 0.13) {
    const h = this.head, hr = this.hr;
    h.add(G.cone(w, len, 0, 0, 0, 10).rotateX(Math.PI).scale(1, 1, 0.6).translate(0, 0.12, hr * 0.62), color);
    for (const s of [-1, 1]) h.add(G.cap(0.022, 0.07, s * 0.045, 0.125, hr * 0.92).rotateZ(s * 1.1), color);
    return this;
  }

  setAction(a, dur = 0) { if (this.action !== a) { this.action = a; this.actionT = 0; this.actionDur = dur; } }
  hit() { this.hitT = 0.3; }

  update(dt, speed = 0, grounded = true) {
    this.t += dt; this.actionT += dt;
    const t = this.t, sp = Math.min(speed, 2.4);
    this.phase += dt * (sp > 0.05 ? 3.2 + sp * 3.0 : 0);
    this.amp = damp(this.amp, Math.min(1, sp * 1.2), 10, dt);
    const run = clamp(sp - 1, 0, 1);
    const a = this.amp, s1 = Math.sin(this.phase), sw = s1 * (0.55 + 0.25 * run) * a;
    const L = this.legL.o.rotation, R = this.legR.o.rotation, KL = this.kneeL.o.rotation, KR = this.kneeR.o.rotation;
    const AL = this.armL.o.rotation, AR = this.armR.o.rotation, EL = this.elbowL.o.rotation, ER = this.elbowR.o.rotation;
    const C = this.chest.o.rotation, Hd = this.head.o.rotation;
    L.set(-sw, 0, 0); R.set(sw, 0, 0);
    KL.x = Math.max(0, Math.sin(this.phase - 1.1)) * (0.9 + run * 0.6) * a;
    KR.x = Math.max(0, Math.sin(this.phase + Math.PI - 1.1)) * (0.9 + run * 0.6) * a;
    AL.set(sw * 0.8, 0, 0.08); AR.set(-sw * 0.8, 0, -0.08);
    EL.set(-0.15 - run * 0.9 * a, 0, 0); ER.set(-0.15 - run * 0.9 * a, 0, 0);
    this.hips.o.position.y = this.hipY + Math.abs(Math.cos(this.phase)) * 0.045 * a - 0.03 * a;
    C.set(0.06 * run * a + Math.sin(t * 1.8) * 0.012, Math.sin(this.phase) * 0.08 * a, 0);
    this.chest.o.scale.set(1, 1 + Math.sin(t * 2.0) * 0.012, 1);
    this.look = damp(this.look, this.lookTarget, 5, dt);
    Hd.set(Math.sin(t * 0.7) * 0.03, this.look + Math.sin(t * 0.43) * 0.08 * (1 - a), 0);
    this.cape.o.rotation.set(0.12 + a * (0.25 + run * 0.35) + Math.sin(t * 3 + this.phase) * 0.04, 0, 0);
    if (!grounded) { L.x = -0.5; R.x = 0.3; KL.x = 0.9; KR.x = 0.6; AL.z = 0.5; AR.z = -0.5; }
    const at = this.actionT;
    switch (this.action) {
      case 'talk': AR.x = -0.55 + Math.sin(t * 3.1) * 0.25; AR.z = -0.25; ER.x = -0.7; Hd.x += Math.sin(t * 6) * 0.05; break;
      case 'wave': AR.x = -0.2; AR.z = -2.4 + Math.sin(t * 8) * 0.25; ER.x = -0.3; break;
      case 'stir': {
        // touille… puis goûte à la cuillère, toutes les neuf secondes
        const tp = t % 9, w = smoothstep(6.6, 7.0, tp) * (1 - smoothstep(8.3, 8.7, tp));
        AR.x = lerp(-0.95 + Math.sin(t * 2.4) * 0.15, -1.18, w); AR.z = lerp(-0.15 + Math.cos(t * 2.4) * 0.3, -0.6, w); ER.x = lerp(-0.6, -1.95, w);
        C.x += 0.12 * (1 - w); Hd.x += 0.15 - 0.32 * w; AL.x = -0.3; EL.x = -0.6;
        this.tasting = w > 0.6;
        break;
      }
      case 'hammer': { const k = Math.abs(Math.sin(t * 2.6)); AR.x = -2.4 + k * 1.9; ER.x = -0.4; C.x += 0.1; AL.x = -0.5; EL.x = -0.7; break; }
      case 'lute': AL.x = -0.9; AL.z = 0.5; EL.x = -1.3; EL.y = -0.6; AR.x = -0.45; AR.z = 0.35; ER.x = -1.0 + Math.sin(t * 9) * 0.18; Hd.z = Math.sin(t * 2) * 0.08; break;
      case 'lantern': AL.x = -1.15; EL.x = -0.3; break;
      case 'feed': AL.x = -0.6; EL.x = -1.0; { const k = (t * 0.8) % 1; AR.x = k < 0.3 ? -1.2 * (k / 0.3) : -1.2 + (k - 0.3) * 1.7; ER.x = -0.3; } break;
      case 'guard': AR.x = -0.35; ER.x = -1.2; AL.x = -0.4; EL.x = -0.9; break;
      case 'cane': AR.x = -0.35; ER.x = -0.45; C.x += 0.2; Hd.x -= 0.15; break;
      case 'fish': AR.x = -1.0; AL.x = -1.0; ER.x = -0.3; EL.x = -0.3; AR.z = 0.2; AL.z = -0.2; break;
      case 'cast': { const k = Math.min(1, at / 0.12), back = at > 0.25 ? Math.min(1, (at - 0.25) / 0.25) : 0; AR.x = lerp(AR.x, -1.6, k * (1 - back)); ER.x = lerp(ER.x, -0.1, k * (1 - back)); C.y -= 0.25 * k * (1 - back); if (at > 0.5) this.action = 'idle'; break; }
      case 'cast2': { const k = Math.min(1, at / 0.18), back = at > 0.45 ? Math.min(1, (at - 0.45) / 0.3) : 0; AR.x = lerp(AR.x, -2.6, k * (1 - back)); AL.x = lerp(AL.x, -1.4, k * (1 - back)); if (at > 0.75) this.action = 'idle'; break; }
      case 'cheer': AR.z = -2.6; AL.z = 2.6; ER.x = -0.2; EL.x = -0.2; if (at > 1.5) this.action = 'idle'; break;
      case 'kneel': this.hips.o.position.y = this.hipY - 0.35; L.x = -1.4; KL.x = 1.5; R.x = 0.3; KR.x = 1.9; C.x += 0.2; break;
      default: break;
    }
    if (this.pose === 'sit') { this.hips.o.position.y = this.hipY - 0.42; L.x = -1.45; R.x = -1.45; KL.x = 1.5; KR.x = 1.5; }
    // pas d'ombre (esquive) : élan penché, bras rejetés en arrière
    if (this.roll != null) {
      L.x = -0.9; R.x = 0.7; KL.x = 1.1; KR.x = 0.5; AL.x = 0.9; AR.x = 0.7; EL.x = -0.2; ER.x = -0.3; C.x += 0.6; Hd.x -= 0.3;
      this.hips.o.position.y = this.hipY - 0.14;
    }
    if (this.hitT > 0) { this.hitT -= dt; C.x -= this.hitT * 1.2; }
  }
}

// ---------- garde-robe des PNJ ----------
function staff(p, glowCol = 0x6ab8ff) {
  p.add(G.cyl(0.022, 0.028, 1.55, 0, -0.95, 0.02), 0x4a3020);
  p.add(G.tor(0.05, 0.015, 0, 0.55, 0.02), 0xb89048, 'metal');
  for (let i = 0; i < 3; i++) p.add(G.cone(0.025, 0.14, Math.cos(i * 2.1) * 0.045, 0.56, 0.02 + Math.sin(i * 2.1) * 0.045, 5).rotateZ(Math.cos(i * 2.1) * 0.2), 0x4a3020);
  p.add(new THREE.OctahedronGeometry(0.075, 0).scale(1, 1.6, 1).translate(0, 0.72, 0.02), glowCol, 'glow', 2.1);
}

export const LOOKS = {
  player(c) {
    c.std({ skin: 0xf0c6a4, pants: 0x2c2a3c, boots: 0x2a1c14, shirt: 0x34406a, sleeve: 0x2e3858, belt: 0x5a3a20, iris: 0x2ab0ff, tallBoots: true });
    c.hair(0x2a1e1a, 'short');
    // capuche et cape
    c.head.add(G.sph(c.hr * 1.22, 0, 0.21, -0.035, 1, 1.05, 1.08, 14, 10).translate(0, 0, 0), 0x252b48);
    c.head.add(G.cone(0.07, 0.16, 0, 0.36, -0.15, 8).rotateX(-0.9), 0x252b48);
    c.chest.add(G.tor(0.17, 0.05, 0, 0.2, 0.0), 0x8a2a32);
    c.chest.add(G.box(0.1, 0.22, 0.04, 0.05, 0.25, 0.14).rotateZ(0.15), 0x8a2a32);
    c.cape.add(G.box(0.5, 0.95, 0.04, 0, -0.45, -0.02).scale(1, 1, 1), 0x2b3566);
    c.cape.add(G.box(0.46, 0.92, 0.02, 0, -0.45, 0.01), 0x4a2a4a);
    c.cape.add(G.box(0.52, 0.05, 0.05, 0, -0.93, -0.02), 0xc8a050, 'metal');
    { // croissant de lune brodé au dos
      const pts = [];
      for (let i = 0; i <= 16; i++) { const t = 0.938 + (5.345 - 0.938) * i / 16; pts.push(new THREE.Vector2(Math.cos(t) * 0.11, Math.sin(t) * 0.11)); }
      for (let i = 0; i <= 16; i++) { const t = 4.88 - (4.88 - 1.403) * i / 16; pts.push(new THREE.Vector2(0.05 + Math.cos(t) * 0.09, Math.sin(t) * 0.09)); }
      c.cape.add(new THREE.ShapeGeometry(new THREE.Shape(pts)).rotateZ(0.5).rotateY(Math.PI).translate(0, -0.33, -0.046), 0xbfcaff, 'glow', 0.95);
    }
    c.hips.add(G.box(0.1, 0.12, 0.06, 0.15, 0.0, 0.12), 0x5a3a20);
    staff(c.elbowR, 0x7ac8ff);
    c.staffTip = new THREE.Object3D(); c.staffTip.position.set(0, 0.72, 0.02); c.elbowR.o.add(c.staffTip);
  },
  zephyrin(c) {
    c.std({ skin: 0xd8a28a, pants: 0x1c2468, boots: 0x2a1c14, shirt: 0x1f2a78, sleeve: 0x1f2a78, belt: 0x4a3020, noLegs: true, noFace: true, noHands: true, headR: 0.17 });
    wizardModel(c);
  },
  berthe(c) {
    c.std({ skin: 0xe9b894, pants: 0x4a5a32, boots: 0x3a2818, shirt: 0x6a7a3e, sleeve: 0xd8c8a8, belt: 0x5a3a22, belly: 1.25, noLegs: true, iris: 0x5a8a3a, noseR: 0.038 });
    c.hips.add(G.lathe([[0.0, 0.12], [0.24, 0.1], [0.3, -0.2], [0.36, -0.6], [0.4, -0.9]], 14), 0x5a6a34);
    c.hips.add(G.box(0.36, 0.62, 0.04, 0, -0.32, 0.27).rotateX(-0.12), 0xeee4d0);
    c.hair(0x8a5a34, 'bun');
    c.head.add(G.sph(c.hr * 1.12, 0, 0.25, -0.02, 1, 0.72, 1.05, 14, 8), 0xb03838);
    c.head.add(G.cone(0.06, 0.12, 0, 0.18, -0.2, 6).rotateX(-2.2), 0xb03838);
    // panier
    c.elbowL.add(G.cyl(0.13, 0.1, 0.13, 0, -0.42, 0.08, 10), 0x9a7040);
    c.elbowL.add(G.tor(0.11, 0.012, 0, -0.29, 0.08).rotateZ(Math.PI / 2), 0x9a7040);
    c.elbowL.add(G.sph(0.09, 0, -0.29, 0.08, 1, 0.4, 1), 0xd8c070);
  },
  gaspard(c) {
    c.std({ skin: 0xc68a66, pants: 0x3a3028, boots: 0x22160e, shirt: 0x6a6a72, sleeve: 0xc68a66, forearm: 0xc68a66, belt: 0x2a1a10, thick: 1.3, bigHands: 1.3, iris: 0x6a4a2a, noseR: 0.042 });
    c.hair(0x3a2414, 'bald');
    c.beard(0x3a2414, 0.16, 0.14);
    c.chest.add(G.box(0.34, 0.62, 0.05, 0, -0.08, 0.2), 0x5a3820);
    c.hips.add(G.box(0.34, 0.4, 0.05, 0, -0.2, 0.2), 0x5a3820);
    c.elbowR.add(G.cyl(0.018, 0.02, 0.42, 0, -0.5, 0.05).rotateX(-0.2), 0x6a4a2a);
    c.elbowR.add(G.box(0.2, 0.09, 0.09, 0, -0.34, 0.28), 0x30323a, 'metal');
  },
  lucien(c) {
    c.std({ skin: 0xf1c8a6, pants: 0xc8a040, boots: 0x4a2a18, shirt: 0x9a2a3e, sleeve: 0xb03850, belt: 0x3a2010, iris: 0x3a8a6a, tallBoots: true });
    c.hair(0xd8a848, 'long');
    c.head.add(G.sph(c.hr * 1.1, 0.02, 0.3, 0, 1.15, 0.5, 1.05), 0x2d6a4a);
    c.head.add(G.cap(0.02, 0.3, -0.12, 0.42, -0.05).rotateZ(0.9), 0xd83a3a);
    c.chest.add(G.box(0.4, 0.04, 0.3, 0, 0.2, 0), 0xe8d8b8);
    // luth
    c.chest.add(G.sph(0.17, 0.02, -0.08, 0.22, 1, 1.3, 0.45), 0x9a6430);
    c.chest.add(G.box(0.05, 0.42, 0.04, 0.13, 0.22, 0.24).rotateZ(-0.6), 0x6a4020);
    c.chest.add(G.sph(0.04, 0.02, -0.06, 0.3), 0x1a0e08);
  },
  margot(c) {
    c.std({ skin: 0xeac2a2, pants: 0x3a3048, boots: 0x2a1e18, shirt: 0x5a3a6a, sleeve: 0x5a3a6a, belt: 0x2a1e18, noLegs: true, iris: 0x7a5aa0, noseR: 0.04 });
    c.hips.add(G.lathe([[0.0, 0.12], [0.2, 0.1], [0.27, -0.3], [0.34, -0.7], [0.38, -0.9]], 14), 0x3a3048);
    c.chest.add(G.lathe([[0.1, 0.36], [0.25, 0.24], [0.28, 0.02], [0.24, -0.1]], 12), 0x7a4a8a);
    c.hair(0xc8c8d0, 'bun');
    for (const s of [-1, 1]) c.head.add(new THREE.TorusGeometry(0.048, 0.007, 6, 16).translate(s * 0.066, 0.212, c.hr * 0.98), 0xd0b060, 'metal');
    c.elbowR.add(G.cyl(0.018, 0.02, 0.95, 0, -1.02, 0.04), 0x5a3a22);
    c.elbowR.add(G.tor(0.05, 0.018, 0, -0.06, 0.04, Math.PI).rotateZ(Math.PI / 2), 0x5a3a22);
  },
  ysolde(c) {
    c.std({ skin: 0xf0c2a0, pants: 0x2a3440, boots: 0x1e1a18, shirt: 0x2a5a6e, sleeve: 0x2a5a6e, belt: 0x3a2a1a, iris: 0x2a9ab0, tallBoots: true });
    c.hips.add(G.lathe([[0.0, 0.12], [0.2, 0.1], [0.24, -0.25], [0.3, -0.55]], 14), 0x234e60);
    c.hair(0xb84a24, 'long');
    for (let i = 0; i < 5; i++) c.head.add(G.sph(0.045 - i * 0.004, 0, 0.1 - i * 0.08, -0.17 - i * 0.01), 0xb84a24);
    c.head.add(G.cyl(0.17, 0.18, 0.08, 0, 0.3, 0, 14), 0x1a2238);
    c.head.add(G.box(0.2, 0.02, 0.12, 0, 0.31, 0.16), 0x10141f);
    // lanterne
    c.elbowL.add(G.cyl(0.004, 0.004, 0.1, 0, -0.34, 0.02), 0x222222, 'metal');
    c.elbowL.add(G.box(0.12, 0.16, 0.12, 0, -0.48, 0.02), 0xffc070, 'glow', 3.5);
    c.elbowL.add(G.cone(0.1, 0.07, 0, -0.4, 0.02, 4).rotateY(Math.PI / 4), 0x2a2a2a, 'metal');
  },
  aldric(c) {
    c.std({ skin: 0xd8a888, pants: 0x7a808e, boots: 0x5a606a, shirt: 0x8a90a0, sleeve: 0x8a90a0, gloves: 0x5a606a, belt: 0x3a2a1a, legKind: 'metal', armKind: 'metal', torsoKind: 'metal', bootKind: 'metal', gloveKind: 'metal', thick: 1.15, iris: 0x6a7aa0 });
    c.hair(0xb8b8c0, 'short');
    c.head.add(G.sph(c.hr * 1.15, 0, 0.24, -0.01, 1, 0.82, 1.05, 14, 8), 0x8a90a0, 'metal');
    c.head.add(G.cap(0.015, 0.3, 0, 0.46, -0.05).rotateX(-0.8), 0xc0303a);
    for (const s of [-1, 1]) c.head.add(G.cap(0.02, 0.09, s * 0.05, 0.13, c.hr * 0.93).rotateZ(s * 1.25), 0xd0d0d8);
    c.chest.add(G.box(0.34, 0.5, 0.03, 0, -0.02, 0.17), 0x24407a);
    c.chest.add(G.sph(0.05, 0, 0.1, 0.19, 1, 1, 0.3), 0xe8d070, 'metal');
    for (const s of [-1, 1]) c.chest.add(G.sph(0.11, s * 0.24, 0.24, 0, 1.1, 0.8, 1), 0x9aa0b0, 'metal');
    c.elbowR.add(G.box(0.05, 0.95, 0.015, 0, -0.85, 0.04), 0xc8ccd8, 'metal');
    c.elbowR.add(G.box(0.22, 0.03, 0.04, 0, -0.33, 0.04), 0x7a5a2a, 'metal');
    c.elbowL.add(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 14).rotateZ(Math.PI / 2).translate(0.09, -0.16, 0.04), 0x24407a);
    c.elbowL.add(new THREE.TorusGeometry(0.28, 0.022, 6, 18).rotateY(Math.PI / 2).translate(0.1, -0.16, 0.04), 0xb0b4c0, 'metal');
    c.elbowL.add(G.sph(0.06, 0.12, -0.16, 0.04, 0.4, 1, 1), 0xe8d070, 'metal');
  },
  tobias(c) {
    c.std({ skin: 0xd29a72, pants: 0x3a4a5a, boots: 0x1e1e22, shirt: 0xd8b030, sleeve: 0xd8b030, belt: 0x3a2a1a, iris: 0x4a6a8a, noseR: 0.045 });
    c.beard(0x8a8a90, 0.08, 0.13);
    c.head.add(G.cyl(0.2, 0.17, 0.14, 0, 0.27, 0.0, 14), 0xd8b030);
    c.head.add(G.cyl(0.32, 0.32, 0.02, 0, 0.27, -0.02, 16).rotateX(-0.12), 0xc8a028);
    c.elbowR.add(G.cyl(0.012, 0.02, 2.4, 0, -0.3, 0.2).rotateX(1.1), 0x6a4a2a);
  },
  sentinel(c) {
    c.std({ skin: 0x8a90a0, pants: 0x6a7080, boots: 0x4a5060, shirt: 0x7a8090, sleeve: 0x7a8090, gloves: 0x4a5060, belt: 0x2a2a3a, legKind: 'metal', armKind: 'metal', torsoKind: 'metal', bootKind: 'metal', gloveKind: 'metal', thick: 1.2, iris: 0x6ad8ff });
    c.head.add(G.sph(c.hr * 1.2, 0, 0.2, 0, 1, 1.12, 1.05, 14, 10), 0x7a8090, 'metal');
    c.head.add(G.box(0.2, 0.03, 0.04, 0, 0.215, c.hr * 1.1), 0x6ad8ff, 'glow', 4);
    c.head.add(G.cone(0.03, 0.25, 0, 0.38, 0), 0x3a6ad8);
    c.chest.add(G.box(0.38, 0.6, 0.03, 0, -0.1, 0.18), 0x1f3a8a);
    c.chest.add(G.sph(0.06, 0, 0.08, 0.2, 1, 1, 0.3), 0x9ad8ff, 'glow', 2.5);
    c.elbowR.add(G.cyl(0.02, 0.02, 2.4, 0, -1.2, 0.05), 0x5a4030);
    c.elbowR.add(G.cone(0.05, 0.25, 0, 1.2, 0.05, 6), 0xc8d0e0, 'metal');
  },
  villager(c, v = 0) {
    const r = mulberry32(v * 31 + 7);
    const cols = [0x6a4a3a, 0x3a5a6a, 0x7a3a4a, 0x4a6a3a, 0x5a4a7a, 0x8a6a3a];
    const skins = [0xf0c8a8, 0xd9a47e, 0xb07a56, 0xeab896];
    c.std({ skin: skins[Math.floor(r() * 4)], shirt: cols[Math.floor(r() * 6)], pants: cols[Math.floor(r() * 6)], sleeve: undefined, iris: [0x3a6ad8, 0x5a8a3a, 0x6a4a2a][v % 3] });
    c.hair([0x2a1e1a, 0x8a5a34, 0xd8a848, 0x5a3a2a][Math.floor(r() * 4)], r() < 0.5 ? 'short' : 'long');
    if (r() < 0.5) c.head.add(G.cyl(0.15, 0.18, 0.1, 0, 0.3, 0, 12), 0x5a4a3a);
  },
};

export function makeNPC(kind, variant = 0, scale = 1) {
  const o = { scale };
  if (kind === 'zephyrin') o.scale = 0.95;
  if (kind === 'sentinel') o.scale = 1.18;
  if (kind === 'margot') o.scale = 0.9;
  if (kind === 'gaspard') o.scale = 1.08;
  const c = new Humanoid(o);
  (LOOKS[kind] || LOOKS.villager)(c, variant);
  c.finish();
  c.kind = kind;
  return c;
}

// ---------- animaux ----------
export class Chicken {
  constructor(color = 0xf2ece0) {
    this.root = new THREE.Group();
    const body = new Part(this.root, 0, 0.3, 0);
    body.add(G.sph(0.2, 0, 0, 0, 1, 0.85, 1.2), color);
    body.add(G.cone(0.1, 0.2, 0, 0.05, -0.22, 6).rotateX(-0.7), color);
    this.head = new Part(body.o, 0, 0.16, 0.18);
    this.head.add(G.sph(0.09, 0, 0.05, 0), color);
    this.head.add(G.cone(0.03, 0.07, 0, 0.03, 0.09, 5).rotateX(Math.PI / 2), 0xf0a020);
    this.head.add(G.box(0.03, 0.07, 0.09, 0, 0.14, 0.0), 0xd02020);
    this.head.add(G.sph(0.025, 0, -0.03, 0.08), 0xd02020);
    for (const s of [-1, 1]) { this.head.add(G.sph(0.018, s * 0.06, 0.08, 0.05), 0x050505); this.head.add(G.sph(0.007, s * 0.068, 0.088, 0.065), 0xffffff, 'glow', 2); }
    this.wings = [new Part(body.o, 0.17, 0.02, 0), new Part(body.o, -0.17, 0.02, 0)];
    for (const w of this.wings) w.add(G.sph(0.12, 0, -0.02, -0.02, 0.3, 0.7, 1.1), color);
    this.legs = [new Part(this.root, 0.07, 0.17, 0), new Part(this.root, -0.07, 0.17, 0)];
    for (const l of this.legs) { l.add(G.cyl(0.012, 0.012, 0.17, 0, -0.17, 0, 5), 0xf0a020); l.add(G.box(0.08, 0.01, 0.1, 0, -0.17, 0.03), 0xf0a020); }
    for (const p of [body, this.head, ...this.wings, ...this.legs]) p.build();
    this.body = body;
    this.t = Math.random() * 10; this.peck = 0; this.flap = 0;
  }
  update(dt, speed) {
    this.t += dt;
    const t = this.t;
    if (speed < 0.1 && Math.sin(t * 0.9 + this.t * 0.01) > 0.7) this.peck = Math.min(1, this.peck + dt * 6); else this.peck = Math.max(0, this.peck - dt * 6);
    this.head.o.rotation.x = this.peck * 1.1 + Math.sin(t * 7) * 0.05;
    this.head.o.position.z = 0.18 + this.peck * 0.06;
    const ph = t * (speed > 0.1 ? 14 : 0);
    this.legs[0].o.rotation.x = Math.sin(ph) * 0.6 * Math.min(1, speed);
    this.legs[1].o.rotation.x = -Math.sin(ph) * 0.6 * Math.min(1, speed);
    this.flap = damp(this.flap, speed > 2 ? 1 : 0, 8, dt);
    this.wings[0].o.rotation.z = -this.flap * (0.6 + Math.sin(t * 30) * 0.5);
    this.wings[1].o.rotation.z = this.flap * (0.6 + Math.sin(t * 30) * 0.5);
    this.body.o.position.y = 0.3 + Math.abs(Math.sin(ph)) * 0.03;
  }
}

export class Cat {
  constructor() {
    this.root = new THREE.Group();
    const col = 0x5a5866, belly = 0xd8d4d0;
    const b = new Part(this.root, 0, 0, 0);
    b.add(G.sph(0.16, 0, 0.2, -0.05, 1, 1.15, 1.25), col);
    b.add(G.sph(0.1, 0, 0.19, 0.1, 1, 1.2, 0.6), belly);
    for (const s of [-1, 1]) { b.add(G.cap(0.04, 0.12, s * 0.06, 0.1, 0.14), col); b.add(G.sph(0.06, s * 0.1, 0.06, -0.12, 1, 0.6, 1.4), col); }
    this.head = new Part(b.o, 0, 0.42, 0.06);
    const h = this.head;
    h.add(G.sph(0.12, 0, 0, 0, 1.1, 0.95, 1), col);
    for (const s of [-1, 1]) {
      h.add(G.cone(0.05, 0.09, s * 0.07, 0.06, -0.01, 4).rotateZ(-s * 0.3), col);
      h.add(G.sph(0.033, s * 0.045, 0.01, 0.1, 1, 1.2, 0.6), 0xc8e840, 'glow', 1.4);
      h.add(G.sph(0.013, s * 0.045, 0.01, 0.12, 0.5, 1.4, 0.5), 0x050505);
      for (const k of [-1, 1]) h.add(G.box(0.12, 0.004, 0.004, s * 0.08, -0.03 + k * 0.012, 0.1).rotateZ(s * k * 0.12), 0xeeeeee);
    }
    h.add(G.sph(0.016, 0, -0.025, 0.115), 0xd88a9a);
    this.tail = new Part(b.o, 0, 0.12, -0.22);
    const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.05, 0.08, -0.12), new THREE.Vector3(0.12, 0.25, -0.1), new THREE.Vector3(0.1, 0.38, 0.02)];
    this.tail.add(taperTube(pts, 0.035, 0.02, 6, 10), col);
    for (const p of [b, this.head, this.tail]) p.build();
    this.t = 0;
  }
  update(dt) {
    this.t += dt;
    this.tail.o.rotation.z = Math.sin(this.t * 2) * 0.35;
    this.head.o.rotation.y = Math.sin(this.t * 0.6) * 0.4;
  }
}

// ---------- ennemis ----------
export class Shade {
  constructor(boss = false) {
    this.root = new THREE.Group();
    const s = boss ? 1.6 : 1;
    const b = new Part(this.root, 0, 0, 0);
    const pts = [[0.0, 1.52], [0.2, 1.48], [0.3, 1.1], [0.38, 0.6], [0.5, 0.12]];
    b.add(G.lathe(pts, 12), 0x120e1e, 'shade');
    // lambeaux effilochés
    const rr = mulberry32(boss ? 31 : 17);
    for (let i = 0; i < 11; i++) {
      const a = i / 11 * Math.PI * 2 + rr() * 0.3, h = 0.5 + rr() * 0.45;
      b.add(new THREE.ConeGeometry(0.085, h, 4).rotateX(Math.PI).rotateZ((rr() - 0.5) * 0.5).translate(Math.sin(a) * 0.44, 0.12 - h / 2, Math.cos(a) * 0.44), 0x0e0a18, 'shade');
    }
    // capuche pointue rabattue vers l'arrière
    const hood = G.lathe([[0, 2.28], [0.07, 2.12], [0.19, 1.95], [0.27, 1.76], [0.29, 1.58], [0.25, 1.45], [0.32, 1.36]], 12);
    { const P = hood.attributes.position; for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y > 1.85) P.setZ(i, P.getZ(i) - (y - 1.85) * 0.9); } hood.computeVertexNormals(); }
    b.add(hood, 0x171226, 'shade');
    b.add(G.sph(0.17, 0, 1.67, 0.13, 1, 1.2, 0.55), 0x000000, 'glow', 1);
    for (const x of [-0.065, 0.065]) b.add(G.sph(0.034, x, 1.7, 0.215, 1.35, 0.75, 0.5), boss ? 0xff6a3a : 0xb08aff, 'glow', 5);
    this.arms = [new Part(b.o, 0.32, 1.35, 0.05), new Part(b.o, -0.32, 1.35, 0.05)];
    for (const [i, a] of this.arms.entries()) {
      a.add(G.cap(0.06, 0.5, 0, -0.3, 0), 0x161226, 'shade');
      for (let k = 0; k < 3; k++) a.add(new THREE.ConeGeometry(0.02, 0.2, 4).rotateX(Math.PI).rotateZ((k - 1) * 0.25).translate((k - 1) * 0.045, -0.68, 0.03), 0x9a7aff, 'glow', 1.4);
      a.o.rotation.z = i === 0 ? 0.3 : -0.3;
    }
    for (const p of [b, ...this.arms]) p.build();
    this.body = b;
    this.root.scale.setScalar(s);
    this.t = Math.random() * 10;
    this.attackT = 0;
  }
  update(dt, attacking) {
    this.t += dt;
    this.body.o.position.y = 0.35 + Math.sin(this.t * 2.2) * 0.12;
    this.body.o.rotation.z = Math.sin(this.t * 1.3) * 0.05;
    this.attackT = damp(this.attackT, attacking ? 1 : 0, 10, dt);
    this.arms[0].o.rotation.x = -this.attackT * 1.6 + Math.sin(this.t * 3) * 0.15;
    this.arms[1].o.rotation.x = -this.attackT * 1.6 + Math.sin(this.t * 3 + 1) * 0.15;
  }
}

export class Wisp {
  constructor(color = 0x6affd0) {
    this.root = new THREE.Group();
    const b = new Part(this.root, 0, 0, 0);
    b.add(G.sph(0.16, 0, 0, 0, 1, 1, 1, 12, 9), color, 'glow', 4);
    b.add(G.sph(0.26, 0, 0, 0, 1, 1, 1, 10, 8), color, 'glow', 0.6);
    b.build();
    this.orbs = [];
    for (let i = 0; i < 3; i++) { const p = new Part(this.root); p.add(G.sph(0.05), color, 'glow', 3); p.build(); this.orbs.push(p.o); }
    this.t = Math.random() * 10;
    this.color = new THREE.Color(color);
  }
  update(dt) {
    this.t += dt;
    this.orbs.forEach((o, i) => { const a = this.t * 3 + i * 2.1; o.position.set(Math.cos(a) * 0.42, Math.sin(this.t * 2 + i) * 0.2, Math.sin(a) * 0.42); });
  }
}

// ---------- le Colosse Foudrepierre ----------
function rocky(geo, amt, seed, tile = 3) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  g.computeVertexNormals();
  const P = g.attributes.position;
  const r = mulberry32(seed);
  const map = new Map();
  for (let i = 0; i < P.count; i++) {
    const key = P.getX(i).toFixed(3) + ',' + P.getY(i).toFixed(3) + ',' + P.getZ(i).toFixed(3);
    let d = map.get(key);
    if (d === undefined) { d = (r() - 0.5) * amt; map.set(key, d); }
    P.setXYZ(i, P.getX(i) * (1 + d), P.getY(i) * (1 + d * 0.6), P.getZ(i) * (1 + d));
  }
  g.computeVertexNormals();
  projUV(g, tile);
  return g;
}

// bruit de valeur 3D (formes organiques du colosse)
function h3(x, y, z) { const s = Math.sin(x * 127.1 + y * 311.7 + z * 74.7) * 43758.5453; return s - Math.floor(s); }
function vnoise3(x, y, z) {
  const xi = Math.floor(x), yi = Math.floor(y), zi = Math.floor(z);
  let xf = x - xi, yf = y - yi, zf = z - zi;
  xf = xf * xf * (3 - 2 * xf); yf = yf * yf * (3 - 2 * yf); zf = zf * zf * (3 - 2 * zf);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(h3(xi, yi, zi), h3(xi + 1, yi, zi), xf), L(h3(xi, yi + 1, zi), h3(xi + 1, yi + 1, zi), xf), yf),
    L(L(h3(xi, yi, zi + 1), h3(xi + 1, yi, zi + 1), xf), L(h3(xi, yi + 1, zi + 1), h3(xi + 1, yi + 1, zi + 1), xf), yf), zf);
}
// bloc de roche arrondi et bosselé (ellipsoïde déformé, normales lisses)
function rockBlob(sx, sy, sz, { amp = 0.12, freq = 1.4, seed = 1, detail = 3, flatTop = 0 } = {}) {
  let g = new THREE.IcosahedronGeometry(1, detail);
  g.deleteAttribute('uv'); g.deleteAttribute('normal');
  g = mergeVertices(g);
  const P = g.attributes.position;
  for (let i = 0; i < P.count; i++) {
    let x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    const n = vnoise3(x * freq + seed * 7.13, y * freq + seed * 1.7, z * freq) - 0.5;
    const n2 = vnoise3(x * freq * 2.9 + 3.3, y * freq * 2.9 + seed, z * freq * 2.9 + 1.1) - 0.5;
    const k = 1 + (n + n2 * 0.4) * amp * 2;
    if (flatTop && y > 1 - flatTop) y = 1 - flatTop + (y - (1 - flatTop)) * 0.35;
    P.setXYZ(i, x * k * sx, y * k * sy, z * k * sz);
  }
  g.computeVertexNormals();
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(P.count * 2), 2));
  return g;
}
const place = (g, x, y, z, rx = 0, ry = 0, rz = 0) => g.rotateX(rx).rotateY(ry).rotateZ(rz).translate(x, y, z);

export class Colossus {
  constructor() {
    this.root = new THREE.Group();
    this.rise = new THREE.Group(); this.root.add(this.rise);
    const parts = [];
    const add = (geo) => parts.push(geo);
    // ---- tête : gros bloc arrondi au sommet aplati, front lourd en V, nez large, mâchoire et crocs ----
    const head = new THREE.Group(); head.position.set(0, 8, 0); this.rise.add(head);
    this.head = head;
    const hp = [
      rockBlob(4.7, 5.6, 4.3, { amp: 0.07, freq: 1.1, seed: 3, detail: 4, flatTop: 0.25 }).translate(0, 0.4, -0.2),
      place(rockBlob(2.7, 1.0, 1.25, { amp: 0.12, seed: 4, detail: 3 }), -2.0, 1.6, 3.5, 0, 0.18, -0.32),
      place(rockBlob(2.7, 1.0, 1.25, { amp: 0.12, seed: 5, detail: 3 }), 2.0, 1.6, 3.5, 0, -0.18, 0.32),
      place(rockBlob(1.3, 1.2, 1.0, { amp: 0.1, seed: 6, detail: 3 }), 0, -0.35, 4.2),
      place(rockBlob(1.5, 1.15, 1.05, { amp: 0.1, seed: 7, detail: 2 }), -2.7, -0.55, 2.95),
      place(rockBlob(1.5, 1.15, 1.05, { amp: 0.1, seed: 8, detail: 2 }), 2.7, -0.55, 2.95),
      place(rockBlob(2.7, 0.95, 1.2, { amp: 0.1, seed: 9, detail: 3 }), 0, -1.7, 3.55),
      place(rockBlob(3.4, 1.7, 2.9, { amp: 0.1, seed: 10, detail: 3 }), 0, -3.7, 2.0),
      place(rockBlob(1.6, 2.4, 1.2, { amp: 0.15, seed: 11, detail: 2 }), -4.6, 0.6, -0.3, 0, 0, 0.15),
      place(rockBlob(1.6, 2.4, 1.2, { amp: 0.15, seed: 12, detail: 2 }), 4.6, 0.6, -0.3, 0, 0, -0.15),
    ];
    const hm = new THREE.Mesh(mergeGeometries(hp), CM.golem);
    hm.castShadow = true; hm.receiveShadow = true;
    head.add(hm);
    // orbites + yeux en amande, inclinés (regard furieux)
    const eyeMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.4, 2.6, 3.2) });
    const sockMat = new THREE.MeshBasicMaterial({ color: 0x020208 });
    const pupilMat = new THREE.MeshBasicMaterial({ color: 0x1a2436 });
    this.eyes = [];
    for (const s of [-1, 1]) {
      const sock = new THREE.Mesh(new THREE.SphereGeometry(1.3, 16, 10), sockMat);
      sock.scale.set(1.25, 0.62, 0.5); sock.rotation.z = s * 0.3; sock.position.set(s * 2.05, 0.72, 3.85); head.add(sock);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.8, 18, 12), eyeMat.clone());
      eye.scale.set(1.25, 0.65, 0.5); eye.rotation.z = s * 0.3; eye.position.set(s * 2.05, 0.7, 4.22); head.add(eye);
      const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.34, 12, 8), pupilMat);
      pupil.position.set(-s * 0.12, -0.04, 0.66); eye.add(pupil);
      this.eyes.push(eye);
    }
    // narines
    for (const s of [-1, 1]) { const nn = new THREE.Mesh(new THREE.SphereGeometry(0.32, 10, 8), sockMat); nn.scale.set(1.2, 0.7, 0.8); nn.position.set(s * 0.55, -0.95, 4.85); head.add(nn); }
    // bouche large et sombre + rangées de crocs
    const mouth = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 10).scale(2.55, 0.62, 0.75), sockMat); mouth.position.set(0, -2.55, 3.85); head.add(mouth);
    this.mouth = mouth;
    const teeth = [];
    for (let i = 0; i < 11; i++) {
      const x = -2.15 + i * 0.43, fang = i === 2 || i === 8, h = fang ? 1.15 : 0.62 + (i % 2) * 0.1, r = fang ? 0.34 : 0.24;
      teeth.push(new THREE.ConeGeometry(r, h, 6).rotateX(Math.PI).translate(x, -2.02 - h / 2, 4.5 - x * x * 0.07));
    }
    for (let i = 0; i < 9; i++) {
      const x = -1.75 + i * 0.44, fang = i === 1 || i === 7, h = fang ? 0.9 : 0.5, r = fang ? 0.3 : 0.22;
      teeth.push(new THREE.ConeGeometry(r, h, 6).translate(x, -3.1 + h / 2, 4.42 - x * x * 0.07));
    }
    head.add(new THREE.Mesh(mergeGeometries(teeth), CM.golemTeeth));
    // ---- torse, cou et épaules massives ----
    const body = [
      rockBlob(7.8, 6.6, 4.8, { amp: 0.1, freq: 0.9, seed: 13, detail: 3 }).translate(0, -3.2, -1.7),
      rockBlob(3.5, 3.0, 3.1, { amp: 0.1, seed: 14, detail: 3 }).translate(0, 2.4, -0.7),
      rockBlob(3.7, 3.3, 3.5, { amp: 0.12, seed: 15, detail: 3 }).translate(-9.3, 1.9, -2.0),
      rockBlob(3.7, 3.3, 3.5, { amp: 0.12, seed: 16, detail: 3 }).translate(9.3, 1.9, -2.0),
    ];
    const chest = new THREE.Mesh(mergeGeometries(body), CM.golem); chest.castShadow = true;
    this.rise.add(chest);
    // ---- bras, avant-bras, mains aux gros doigts arrondis ----
    this.hands = [];
    for (const s of [-1, 1]) {
      const arm = new THREE.Group(); arm.position.set(s * 10.5, 1.5, -1); this.rise.add(arm);
      const up = new THREE.Mesh(mergeGeometries([
        rockBlob(2.05, 4.9, 2.05, { amp: 0.12, seed: 20 + s, detail: 3 }).translate(0, -4.3, 0),
        rockBlob(2.0, 2.0, 2.0, { amp: 0.1, seed: 22 + s, detail: 2 }).translate(0, -8.4, 0),
      ]), CM.golem);
      up.castShadow = true; arm.add(up);
      const fore = new THREE.Group(); fore.position.set(0, -8.5, 0); arm.add(fore);
      const fm = new THREE.Mesh(rockBlob(1.9, 4.6, 1.9, { amp: 0.12, seed: 30 + s, detail: 3 }).translate(0, -4.1, 0), CM.golem); fm.castShadow = true; fore.add(fm);
      const hand = new THREE.Group(); hand.position.set(0, -8.5, 0); fore.add(hand);
      const palm = new THREE.Mesh(mergeGeometries([
        rockBlob(2.55, 1.15, 2.35, { amp: 0.1, seed: 40 + s, detail: 3 }).translate(0, -0.2, 0.5),
        place(rockBlob(0.75, 1.3, 0.75, { amp: 0.12, seed: 44 + s, detail: 2 }), s * 2.35, -0.45, 1.1, 0.6, 0, s * 0.7),
      ]), CM.golem);
      palm.castShadow = true; hand.add(palm);
      const fingers = [];
      for (let f = 0; f < 4; f++) {
        let par = hand; const segs = [];
        for (let k = 0; k < 3; k++) {
          const j = new THREE.Group(); j.position.set(k === 0 ? -1.65 + f * 1.1 : 0, k === 0 ? 0 : -1.25, k === 0 ? 1.7 : 0); par.add(j);
          const fr = k === 2 ? 0.56 : 0.66;
          const fg = new THREE.Mesh(rockBlob(fr, 0.86, fr, { amp: 0.1, seed: 50 + f * 3 + k, detail: 2 }).translate(0, -0.6, 0), CM.golem);
          fg.castShadow = k === 0; j.add(fg);
          segs.push(j); par = j;
        }
        fingers.push(segs);
      }
      this.hands.push({ arm, fore, hand, fingers, side: s });
    }
    // cristaux (points faibles)
    const crMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.2, 2.4, 5) });
    this.crystals = [];
    const crystal = (parent, x, y, z, sc = 1) => {
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.9 * sc, 0), crMat.clone());
      m.scale.set(1, 1.6, 1); m.position.set(x, y, z); parent.add(m);
      this.crystals.push({ mesh: m, hp: 1, alive: true });
      return m;
    };
    crystal(head, 0, 4.6, 3.4, 1.2);
    crystal(this.hands[0].hand, 0, 1.2, 0, 1);
    crystal(this.hands[1].hand, 0, 1.2, 0, 1);
    this.state = 'dormant'; this.t = 0; this.riseK = 0; this.slam = null;
  }
  setCrystalsVisible(v) { for (const c of this.crystals) c.mesh.visible = v && c.alive; }
  // point d'impact d'une frappe (repère monde)
  slamPoint(side, out = new THREE.Vector3()) { out.set(side * 8.0, -8.5, 12.9); return this.rise.localToWorld(out); }
  update(dt, target) {
    this.t += dt;
    const t = this.t;
    CM.golem.userData.uTime.value = t;
    const awake = this.state === 'fight' || this.state === 'rising';
    const tgtRise = this.state === 'dormant' ? 0 : this.state === 'dead' ? 0.25 : 1;
    this.riseK = damp(this.riseK, tgtRise, this.state === 'rising' ? 0.6 : 0.8, dt);
    this.rise.position.y = -4.5 + this.riseK * 4.5;
    if (awake && target) {
      const q = target.clone(); this.root.worldToLocal(q);
      this.yaw = damp(this.yaw || 0, clamp(Math.atan2(q.x, q.z) + (this.aim || 0), -1.1, 1.1), this.slam ? 2.2 : 0.8, dt);
      this.rise.rotation.y = this.yaw;
    }
    this.mouth.scale.y = this.state === 'rising' ? 2.5 + Math.sin(t * 20) * 0.5 : 1;
    CM.golem.userData.uPulse.value = this.state === 'dormant' ? 0.34 + 0.12 * Math.sin(t * 0.8) : this.state === 'dead' ? Math.max(0, CM.golem.userData.uPulse.value - dt * 0.3) : 0.6 + 0.25 * Math.sin(t * 5);
    for (const e of this.eyes) {
      const k = this.state === 'dormant' ? 0.3 + 0.08 * Math.sin(t) : this.state === 'dead' ? Math.max(0, e.userData.k - dt * 0.4) : 1;
      e.userData.k = k;
      e.material.color.setRGB(1.05 * k, 1.15 * k, 1.45 * k);
      e.scale.y = this.state === 'dormant' ? 0.24 : 0.65;
    }
    // tête qui suit la cible
    if (awake && target) {
      const p = this.rise.worldToLocal(target.clone());
      const yaw = Math.atan2(p.x, p.z);
      this.head.rotation.y = damp(this.head.rotation.y, clamp(yaw, -0.6, 0.6), 2, dt);
      this.head.rotation.x = damp(this.head.rotation.x, 0.1 + Math.sin(t * 0.7) * 0.03, 2, dt);
    }
    this.head.position.y = 8 + Math.sin(t * 0.9) * 0.2;
    // bras
    for (const h of this.hands) {
      let ax = -0.55, fx = -0.5, fz = 0, k = 6;
      // au réveil : une main énorme se dresse, doigts écartés (comme sur la photo)
      const raised = this.state === 'rising' && h.side === -1 && !this.slam;
      if (raised) { ax = -2.75; fx = -0.12; fz = 0.3; k = 2.2; }
      if (this.slam && this.slam.side === h.side) {
        const st = this.slam.t;
        fz = -h.side * 0.4;
        if (st < 1.2) { ax = -2.5; fx = -0.3; k = 3; }
        else if (st < 1.45) { ax = -0.95; fx = -0.05; k = 30; }
        else if (st < 2.9) { ax = -0.95; fx = -0.05; k = 10; }
      } else if (awake) { ax += Math.sin(t * 0.8 + h.side) * 0.06; }
      h.arm.rotation.x = damp(h.arm.rotation.x, ax, k, dt);
      h.fore.rotation.x = damp(h.fore.rotation.x, fx, k, dt);
      h.arm.rotation.z = damp(h.arm.rotation.z, h.side * 0.25 + fz, k, dt);
      h.fingers.forEach((f, i) => f.forEach((j) => { j.rotation.x = raised ? 0.06 + Math.sin(t * 2 + i) * 0.04 : 0.35 + Math.sin(t * 1.3 + i) * 0.1; j.rotation.z = raised ? (i - 1.5) * 0.12 : 0; }));
    }
    for (const c of this.crystals) if (c.alive) { c.mesh.rotation.y += dt * 1.5; const k = 1 + Math.sin(t * 4) * 0.2; c.mesh.material.color.setRGB(1.2 * k, 2.4 * k, 5 * k); }
  }
}

// orientation douce vers un angle
export function faceTowards(obj, yaw, dt, k = 8) {
  let d = yaw - obj.rotation.y;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  obj.rotation.y += d * (1 - Math.exp(-k * dt));
}
