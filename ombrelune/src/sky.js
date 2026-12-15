// Ciel nocturne : étoiles, nébuleuses violettes, vortex astral (nord), braises orangées (ouest), lune brisée (est)
import * as THREE from 'three';

const dirFrom = (azDeg, elDeg) => {
  const az = THREE.MathUtils.degToRad(azDeg), el = THREE.MathUtils.degToRad(elDeg);
  // azimut 0 = nord (-z), 90 = est (+x)
  return new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)).normalize();
};

export const SKY_DIRS = {
  vortex: dirFrom(0, 30),
  moon: dirFrom(98, 33),
  ember: dirFrom(272, 16),
};

const VERT = /* glsl */`
varying vec3 vDir;
void main(){
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`;

const FRAG = /* glsl */`
precision highp float;
varying vec3 vDir;
uniform float uTime;
uniform vec3 uVortex, uMoon, uEmber, uFog;
uniform vec3 uMetA, uMetB; uniform float uMetT;
uniform float uFlash, uCalm;

float hash13(vec3 p){ p = fract(p * 0.1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float noise3(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  float n000 = hash13(i), n100 = hash13(i + vec3(1,0,0)), n010 = hash13(i + vec3(0,1,0)), n110 = hash13(i + vec3(1,1,0));
  float n001 = hash13(i + vec3(0,0,1)), n101 = hash13(i + vec3(1,0,1)), n011 = hash13(i + vec3(0,1,1)), n111 = hash13(i + vec3(1,1,1));
  return mix(mix(mix(n000,n100,f.x), mix(n010,n110,f.x), f.y), mix(mix(n001,n101,f.x), mix(n011,n111,f.x), f.y), f.z);
}
float fbm(vec3 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 5; i++){ s += a * noise3(p); p = p * 2.03 + vec3(1.7, 9.2, 3.1); a *= 0.5; } return s; }

vec3 starLayer(vec3 d, float scale, float dens, float sz, float spikes){
  vec3 p = d * scale; vec3 id = floor(p); vec3 f = fract(p) - 0.5;
  float h = hash13(id);
  if (h > dens) return vec3(0.0);
  vec3 o = (vec3(hash13(id + 1.3), hash13(id + 2.7), hash13(id + 4.1)) - 0.5) * 0.6;
  vec3 q = f - o;
  float dist = length(q);
  float tw = 0.55 + 0.45 * sin(uTime * (1.2 + h * 4.0) + h * 61.0);
  float b = smoothstep(sz, 0.0, dist);
  b = b * b;
  if (spikes > 0.0) {
    vec3 t1 = normalize(cross(d, vec3(0.0, 1.0, 0.0)));
    vec3 t2 = cross(d, t1);
    float dx = abs(dot(q, t1)), dy = abs(dot(q, t2));
    float sp = exp(-dx * 90.0) * exp(-dy * 7.0) + exp(-dy * 90.0) * exp(-dx * 7.0);
    b += sp * spikes * step(h, dens * 0.3);
  }
  vec3 col = mix(vec3(0.7, 0.82, 1.0), vec3(1.0, 0.88, 0.72), hash13(id + 7.7));
  return col * b * tw;
}

void main(){
  vec3 d = normalize(vDir);
  float el = d.y;
  // dégradé de base
  vec3 zen = vec3(0.006, 0.008, 0.05);
  vec3 mid = vec3(0.025, 0.022, 0.13);
  vec3 hor = vec3(0.07, 0.045, 0.22);
  vec3 col = mix(hor, mid, smoothstep(0.0, 0.3, el));
  col = mix(col, zen, smoothstep(0.3, 0.95, el));

  // nébuleuses violettes / bleues
  float n = fbm(d * 2.1 + vec3(0.0, 0.0, uTime * 0.004));
  float n2 = fbm(d * 4.7 + vec3(5.2, 1.3, 2.8));
  float neb = smoothstep(0.42, 0.82, n) * (0.55 + 0.7 * n2);
  vec3 nebCol = mix(vec3(0.16, 0.05, 0.55), vec3(0.05, 0.14, 0.75), n2);
  col += nebCol * neb * 0.55 * smoothstep(-0.1, 0.25, el);
  // brume violette à l'horizon
  col += vec3(0.12, 0.05, 0.3) * smoothstep(0.35, 0.0, el) * (0.5 + n2 * 0.6) * 0.5;

  // vortex astral
  vec3 vd = normalize(uVortex);
  float ang = acos(clamp(dot(d, vd), -1.0, 1.0));
  vec3 a1 = normalize(cross(vd, vec3(0.0, 1.0, 0.0)));
  vec3 a2 = cross(a1, vd);
  float th = atan(dot(d, a2), dot(d, a1));
  float r = ang / 0.78;
  float vt = uTime * (0.06 - uCalm * 0.03);
  float turb = fbm(vec3(cos(th) * 2.0, sin(th) * 2.0, r * 3.0 - uTime * 0.03));
  float spiral = sin(th * 2.0 - log(r + 0.015) * 6.5 + vt * 3.0 + turb * 2.5);
  float rings = smoothstep(0.1, 0.95, spiral) * smoothstep(1.25, 0.18, r) * smoothstep(0.0, 0.1, r);
  vec3 vcol = mix(vec3(0.03, 0.2, 1.0), vec3(0.08, 0.85, 0.55), smoothstep(0.55, 0.12, r));
  vcol = mix(vcol, vec3(0.35, 0.15, 1.0), smoothstep(0.75, 1.1, r));
  col += vcol * rings * (0.35 + turb * 0.9) * 1.35;
  col += vec3(0.25, 0.55, 1.0) * exp(-r * r * 30.0) * 0.5;
  // étoiles denses dans le vortex
  col += starLayer(d, 260.0, 0.35, 0.22, 0.0) * smoothstep(1.2, 0.3, r) * 1.6 * rings;

  // nébuleuse de braises (ouest)
  vec3 ed = normalize(uEmber);
  float ew = smoothstep(0.25, 0.92, dot(d, ed));
  float en = fbm(d * 3.2 + vec3(2.0, uTime * 0.003, 7.0));
  float streak = fbm(vec3(d.x * 7.0, d.y * 2.2, d.z * 7.0) + 3.0);
  float emb = smoothstep(0.48, 0.8, en * 0.55 + streak * 0.55) * ew;
  col += vec3(1.0, 0.32, 0.04) * emb * 1.5;
  col += starLayer(d, 300.0, 0.5, 0.25, 0.0) * vec3(1.0, 0.5, 0.15) * ew * 2.2;

  // étoiles
  col += starLayer(d, 420.0, 0.22, 0.2, 0.0) * 0.9;
  col += starLayer(d, 170.0, 0.12, 0.17, 0.0) * 1.4;
  col += starLayer(d, 60.0, 0.06, 0.1, 0.7) * 3.0;

  // lune en croissant
  vec3 md = normalize(uMoon);
  vec3 m1 = normalize(cross(md, vec3(0.0, 1.0, 0.0)));
  vec3 m2 = cross(m1, md);
  vec2 mp = vec2(dot(d, m1), dot(d, m2)) / 0.05;
  float front = step(0.0, dot(d, md));
  float ml = length(mp);
  float disc = smoothstep(1.0, 0.93, ml);
  float cut = smoothstep(1.0, 0.93, length(mp - vec2(-0.42, 0.25)));
  float cres = disc * (1.0 - cut) * front;
  col = mix(col, vec3(4.5, 4.3, 3.6), cres);
  col += vec3(0.35, 0.45, 1.0) * exp(-ml * 0.55) * 0.35 * front;
  float rays = pow(abs(sin(atan(mp.y, mp.x) * 9.0 + n * 3.0)), 12.0) * exp(-ml * 0.12) * 0.12 * front;
  col += vec3(0.4, 0.5, 1.0) * rays;

  // étoile filante
  if (uMetT >= 0.0) {
    vec3 pA = normalize(uMetA), pB = normalize(uMetB);
    vec3 ab = pB - pA;
    float t = clamp(dot(d - pA, ab) / dot(ab, ab), 0.0, 1.0);
    float dd = length(d - (pA + ab * t));
    float head = uMetT;
    float trail = smoothstep(head - 0.35, head, t) * step(t, head);
    col += vec3(0.8, 0.9, 1.0) * exp(-dd * dd / 0.000004) * trail * 3.0;
  }

  // fondu vers le brouillard à l'horizon
  col = mix(uFog, col, smoothstep(-0.03, 0.16, el));
  col += vec3(0.6, 0.7, 1.0) * uFlash;
  gl_FragColor = vec4(col, 1.0);
}`;

export function buildSky(fogColor) {
  const uniforms = {
    uTime: { value: 0 },
    uVortex: { value: SKY_DIRS.vortex.clone() },
    uMoon: { value: SKY_DIRS.moon.clone() },
    uEmber: { value: SKY_DIRS.ember.clone() },
    uFog: { value: fogColor.clone() },
    uMetA: { value: new THREE.Vector3(0, 1, 0) },
    uMetB: { value: new THREE.Vector3(0, 1, 0) },
    uMetT: { value: -1 },
    uFlash: { value: 0 },
    uCalm: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, side: THREE.BackSide, depthWrite: false, depthTest: false });
  const geo = new THREE.SphereGeometry(1000, 48, 24);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  mesh.renderOrder = -10;
  return { mesh, uniforms };
}

// Gestion des étoiles filantes
export class Meteors {
  constructor(uniforms) { this.u = uniforms; this.t = -1; this.next = 4; this.rate = 1; }
  update(dt) {
    if (this.t >= 0) {
      this.t += dt * this.speed;
      this.u.uMetT.value = this.t;
      if (this.t > 1.4) { this.t = -1; this.u.uMetT.value = -1; }
    } else {
      this.next -= dt * this.rate;
      if (this.next <= 0) {
        this.next = 5 + Math.random() * 9;
        const az = Math.random() * Math.PI * 2, el = 0.35 + Math.random() * 0.5;
        const a = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
        const az2 = az + (Math.random() - 0.5) * 0.6, el2 = el - 0.15 - Math.random() * 0.2;
        const b = new THREE.Vector3(Math.sin(az2) * Math.cos(el2), Math.sin(el2), -Math.cos(az2) * Math.cos(el2));
        this.u.uMetA.value.copy(a); this.u.uMetB.value.copy(b);
        this.t = 0; this.speed = 1.2 + Math.random();
      }
    }
  }
}
