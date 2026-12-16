// Eaux : rivière bioluminescente, cascade, mer au clair de lune, lueur du gouffre
import * as THREE from 'three';
import * as L from './layout.js';
import { heightAt } from './terrain.js';

const NOISE_GLSL = /* glsl */`
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float fbm2(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a * vn(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
`;

const RIVER_V = /* glsl */`
varying vec2 vUv; varying vec3 vWP;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz;
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const RIVER_F = /* glsl */`
uniform float uTime; uniform float uFall;
varying vec2 vUv; varying vec3 vWP;
${NOISE_GLSL}
#include <fog_pars_fragment>
void main(){
  float flow = uTime * (uFall > 0.5 ? 2.2 : 0.55);
  vec2 U = uFall > 0.5 ? vec2((1.0 - vUv.y) * 6.0, vUv.x) : vUv;
  vec2 p = vec2(U.x * 0.32 - flow, U.y * 3.0);
  float n1 = fbm2(p * vec2(1.0, 1.6));
  float n2 = fbm2(p * vec2(2.6, 3.4) + vec2(-flow * 0.7, 2.3));
  float n3 = fbm2(p * vec2(5.0, 6.0) + vec2(-flow * 1.3, 7.1));
  float edge = smoothstep(0.32, 0.5, abs(U.y - 0.5));
  float foam = smoothstep(0.58, 0.82, n1 * 0.55 + n2 * 0.5 + edge * 0.25);
  foam = max(foam, smoothstep(0.5, 0.75, n3) * (0.35 + edge));
  vec3 deep = vec3(0.0, 0.025, 0.3);
  vec3 glow = vec3(0.03, 0.27, 1.65);
  vec3 col = mix(deep, glow, smoothstep(0.28, 0.85, n1 * 0.7 + n2 * 0.5));
  col += vec3(0.6, 0.9, 2.5) * foam * 0.85;
  // rapides : traînées d'écume étirées dans le sens du courant
  float st = fbm2(vec2(U.x * 1.25 - flow * 1.7, U.y * 7.5 + n1 * 1.8));
  float streak = pow(clamp(1.0 - abs(st * 2.0 - 1.0) * 1.1, 0.0, 1.0), 7.0);
  col += vec3(0.7, 0.95, 1.9) * streak * (0.45 + edge * 0.5) * smoothstep(0.3, 0.7, n2 + 0.2);
  col *= 0.78 + 0.35 * smoothstep(0.25, 0.75, n2);
  // paillettes : petits reflets ronds et doux (des cellules larges faisaient des rectangles plats de près)
  vec2 sc = vec2(U.x * 28.0 - flow * 30.0, U.y * 34.0);
  vec2 cell = floor(sc), fr = fract(sc) - 0.5;
  float sp = step(0.93, h21(cell)) * smoothstep(0.34, 0.03, length(fr * vec2(1.0, 1.5)))
           * (0.5 + 0.5 * sin(uTime * 9.0 + h21(cell + 3.0) * 30.0));
  col += vec3(1.2, 1.8, 3.2) * sp;
  if (uFall > 0.5) col = mix(col, vec3(0.5, 0.8, 2.4), 0.35 + 0.4 * n3);
  // de près, la lueur s'adoucit (sinon elle éblouit l'écran)
  col *= mix(0.3, 1.0, smoothstep(6.0, 60.0, length(cameraPosition - vWP)));
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`;

const SEA_F = /* glsl */`
uniform float uTime; uniform vec3 uMoon; uniform vec3 uSkyHor; uniform sampler2D tDepth;
varying vec2 vUv; varying vec3 vWP;
${NOISE_GLSL}
#include <fog_pars_fragment>
void main(){
  vec2 q = vWP.xz * 0.06;
  float w1 = fbm2(q + vec2(uTime * 0.05, uTime * 0.03));
  float w2 = fbm2(q * 2.7 - vec2(uTime * 0.07, -uTime * 0.04));
  vec3 n = normalize(vec3((w1 - 0.5) * 0.9 + (w2 - 0.5) * 0.5, 1.0, (w2 - 0.5) * 0.9 - (w1 - 0.5) * 0.4));
  vec3 V = normalize(cameraPosition - vWP);
  vec3 R = reflect(-V, n);
  float fres = pow(1.0 - max(dot(n, V), 0.0), 4.0);
  vec3 col = mix(vec3(0.0, 0.012, 0.06), uSkyHor * 1.4, fres * 0.9);
  float spec = pow(max(dot(R, normalize(uMoon)), 0.0), 420.0);
  float glit = pow(max(dot(R, normalize(uMoon)), 0.0), 60.0) * step(0.86, fbm2(vWP.xz * 1.3 + uTime * 0.6));
  col += vec3(0.9, 0.95, 1.1) * (spec * 2.2 + glit * 0.9);
  // rivage bioluminescent
  vec2 duv = (vWP.xz + ${L.HALF.toFixed(1)}) / ${(L.HALF * 2).toFixed(1)};
  float depth = texture2D(tDepth, duv).r;
  float inside = step(0.0, duv.x) * step(duv.x, 1.0) * step(0.0, duv.y) * step(duv.y, 1.0);
  depth = mix(1.0, depth, inside);
  float shore = smoothstep(0.16, 0.0, depth);
  float wave = 0.5 + 0.5 * sin(depth * 60.0 - uTime * 1.6 + w1 * 6.0);
  col += vec3(0.08, 0.45, 1.6) * shore * (0.35 + wave * 0.8);
  col += vec3(0.6, 0.9, 2.0) * smoothstep(0.05, 0.0, depth) * smoothstep(0.55, 0.9, w2 + wave * 0.3);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
}`;

function riverStrip(x0, x1, step, halfW, yFn) {
  const pos = [], uv = [], idx = [];
  let n = 0, acc = 0, prev = null;
  for (let x = x0; x <= x1 + 0.001; x += step) {
    const z = L.riverZ(x);
    const dzdx = (L.riverZ(x + 0.5) - L.riverZ(x - 0.5));
    const l = Math.hypot(1, dzdx), nx = -dzdx / l, nz = 1 / l;
    if (prev) acc += Math.hypot(x - prev[0], z - prev[1]);
    prev = [x, z];
    const y = yFn(x);
    pos.push(x - nx * halfW, y, z - nz * halfW, x + nx * halfW, y, z + nz * halfW);
    uv.push(acc / 10, 0, acc / 10, 1);
    if (n > 0) { const a = (n - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
    n++;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export function buildWater(skyDirs, fogColor) {
  const group = new THREE.Group();
  const uniforms = { uTime: { value: 0 } };
  const mk = (frag, extra = {}) => new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, extra]),
    vertexShader: RIVER_V, fragmentShader: frag, fog: true,
  });
  // rivière
  const riverMat = mk(RIVER_F, { uTime: { value: 0 }, uFall: { value: 0 } });
  const river = new THREE.Mesh(riverStrip(L.GORGE.w0 - 2, L.GORGE.e0 + 2, 1.5, 7.5, (x) => L.riverWaterY(x)), riverMat);
  group.add(river);
  // cascade (ouest)
  const fallMat = mk(RIVER_F, { uTime: { value: 0 }, uFall: { value: 1 } });
  const fx = L.GORGE.w0, fz = L.riverZ(fx);
  const topY = heightAt(fx - 6, fz) - 0.5;
  const fg = new THREE.PlaneGeometry(10, Math.max(6, topY - L.riverWaterY(fx)), 6, 12);
  const P = fg.attributes.position;
  for (let i = 0; i < P.count; i++) {
    const yy = P.getY(i), t = (yy / (fg.parameters.height) + 0.5);
    P.setZ(i, -Math.pow(1 - t, 2) * 0.5 - t * 2.5);
  }
  fg.computeVertexNormals();
  const fall = new THREE.Mesh(fg, fallMat);
  fall.rotation.y = Math.PI / 2;
  fall.position.set(fx - 1.5, (topY + L.riverWaterY(fx)) / 2, fz);
  group.add(fall);
  // mer
  const seaGeo = new THREE.BufferGeometry();
  const sp = [], si = [];
  const zs = [];
  for (let z = -1400; z <= 1400; z += 20) zs.push(z);
  zs.forEach((z, k) => {
    const cx = Math.abs(z) <= L.HALF ? L.coastX(z) - 26 : 150;
    sp.push(cx, 0, z, 2600, 0, z);
    if (k > 0) { const a = (k - 1) * 2; si.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  });
  seaGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  seaGeo.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(sp.length / 3 * 2), 2));
  seaGeo.setIndex(si);
  seaGeo.computeVertexNormals();
  // carte de profondeur pour l'écume du rivage
  const DS = 256, dd = new Uint8Array(DS * DS * 4);
  for (let j = 0; j < DS; j++) for (let i = 0; i < DS; i++) {
    const x = -L.HALF + (i + 0.5) / DS * L.HALF * 2, z = -L.HALF + (j + 0.5) / DS * L.HALF * 2;
    const h = heightAt(x, z);
    const v = Math.max(0, Math.min(1, -h / 8));
    const k = (j * DS + i) * 4;
    dd[k] = v * 255; dd[k + 1] = dd[k + 2] = 0; dd[k + 3] = 255;
  }
  const depthTex = new THREE.DataTexture(dd, DS, DS);
  depthTex.magFilter = depthTex.minFilter = THREE.LinearFilter;
  depthTex.needsUpdate = true;
  const seaMat = mk(SEA_F, { uTime: { value: 0 }, uMoon: { value: skyDirs.moon.clone() }, uSkyHor: { value: new THREE.Color(0.07, 0.045, 0.22) }, tDepth: { value: depthTex } });
  const sea = new THREE.Mesh(seaGeo, seaMat);
  sea.frustumCulled = false;
  group.add(sea);
  // lueur du gouffre (sous la chaussée du château)
  const abyssMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.015, 0.05, 0.3), transparent: true, opacity: 0.6, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
  const ring = new THREE.RingGeometry(L.CASTLE.rPlat + 2, L.CASTLE.rChasm - 2, 64, 1);
  ring.rotateX(-Math.PI / 2);
  const abyss = new THREE.Mesh(ring, abyssMat);
  abyss.position.set(L.CASTLE.x, -21, L.CASTLE.z);
  group.add(abyss);
  const mats = [riverMat, fallMat, seaMat];
  return {
    group,
    fallPos: new THREE.Vector3(fx - 1, L.riverWaterY(fx), fz),
    caveX: L.GORGE.e0,
    update(t) { for (const m of mats) m.uniforms.uTime.value = t; },
  };
}
