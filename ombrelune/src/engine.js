// Moteur de rendu : renderer, scène, brouillard, ciel, eau, terrain, monde, lumières dynamiques, particules
import * as THREE from 'three';
import * as L from './layout.js';
import { buildHeightfield, buildTerrain, buildRoads, heightAt } from './terrain.js';
import { buildSky, Meteors, SKY_DIRS } from './sky.js';
import { buildWater } from './water.js';
import { makeAll, makeMaterials, W, MAT_TIME } from './props.js';
import { buildWorld } from './world.js';
import { buildDetails } from './details.js';
import { motes, Pool } from './particles.js';
import { createPost } from './post.js';
import { smoothstep, damp } from './util.js';
import { applyLook, zoneLighting, snapLook } from './looks.js';

export const FOG = new THREE.Color(0.035, 0.025, 0.12);
// ambiance « dark fantasy » : peu de lumière d'ambiance, les sources lumineuses font tout
export const LOOK = { hemi: 0.24, moon: 0.95, env: 0.42, fog: 0.0036 };
const tick = () => new Promise((r) => setTimeout(r, 0));

export const QUALITY = [
  { name: 'Basse', pr: 0.75, maxPr: 1, lights: 6, shadows: false, msaa: 0 },
  { name: 'Moyenne', pr: 1, maxPr: 1.5, lights: 8, shadows: false, msaa: 2 },
  { name: 'Haute', pr: 1.25, maxPr: 2, lights: 8, shadows: true, msaa: 4 },
];

const ENV_FRAG = /* glsl */`
varying vec3 vDir;
uniform vec3 uMoon, uVortex, uEmber;
void main(){
  vec3 d = normalize(vDir);
  float el = d.y;
  vec3 col = mix(vec3(0.012, 0.012, 0.035), vec3(0.05, 0.055, 0.2), smoothstep(-0.25, 0.5, el));
  col += vec3(0.1, 0.06, 0.25) * smoothstep(0.0, 1.0, el) * 0.6;
  col += vec3(0.5, 0.6, 1.0) * pow(max(dot(d, uMoon), 0.0), 48.0) * 4.0;
  col += vec3(0.12, 0.35, 0.7) * pow(max(dot(d, uVortex), 0.0), 6.0) * 0.8;
  col += vec3(0.6, 0.25, 0.06) * pow(max(dot(d, uEmber), 0.0), 5.0) * 0.5;
  gl_FragColor = vec4(col, 1.0);
}`;

export class Engine {
  constructor(canvas, quality = 1) {
    this.canvas = canvas;
    this.q = Math.max(0, Math.min(2, quality));
    this.Q = QUALITY[this.q];
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', stencil: false, depth: true });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.9;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = this.Q.shadows;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer = renderer;
    this.prScale = 1;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(FOG.clone(), LOOK.fog);
    this.scene.background = FOG.clone();
    this.camera = new THREE.PerspectiveCamera(62, 1, 0.3, 2800);
    this.camera.position.set(L.START.x, 8, L.START.z);
    this.time = 0;
    this.frameMs = 16;
    this.autoRes = true;
    this.lightPool = [];
    this.flash = 0;
  }

  get pixelRatio() { return Math.max(0.5, Math.min(this.Q.maxPr, (window.devicePixelRatio || 1)) * this.prScale * (this.q === 0 ? 0.8 : 1)); }

  async load(progress = () => {}) {
    const { renderer, scene } = this;
    let done = 0;
    const total = 22;
    const step = async (label) => { done++; progress(Math.min(1, done / total), label); await tick(); };

    // textures procédurales
    const { T, steps } = makeAll(renderer, progress);
    for (const s of steps) { s(); await step('Peinture des pierres et des toits…'); }
    const M = makeMaterials(T);
    this.T = T; this.M = M;
    await step('Préparation des matériaux…');

    // terrain
    buildHeightfield();
    await step('Sculpture des collines et de la gorge…');
    const terrain = buildTerrain(T);
    scene.add(terrain);
    this.roads = buildRoads(M);
    scene.add(this.roads);
    this.terrain = terrain;
    await step('Pavage des rues…');

    // ciel, eau
    const sky = buildSky(FOG);
    scene.add(sky.mesh);
    this.sky = sky;
    this.meteors = new Meteors(sky.uniforms);
    const water = buildWater(SKY_DIRS, FOG);
    scene.add(water.group);
    this.water = water;
    await step('Allumage des étoiles…');

    // lumières globales
    const hemi = new THREE.HemisphereLight(0x5058c8, 0x16201a, LOOK.hemi);
    scene.add(hemi);
    const moon = new THREE.DirectionalLight(0xa8b4ff, LOOK.moon);
    moon.position.copy(SKY_DIRS.moon).multiplyScalar(160);
    scene.add(moon, moon.target);
    moon.shadow.mapSize.set(2048, 2048);
    {
      const c = moon.shadow.camera;
      c.left = -70; c.right = 70; c.top = 70; c.bottom = -70; c.near = 10; c.far = 400;
      moon.shadow.bias = -0.0006; moon.shadow.normalBias = 0.05;
    }
    moon.castShadow = this.Q.shadows;
    this.hemi = hemi; this.moon = moon;
    // environnement (reflets bleutés des pavés mouillés)
    {
      const pm = new THREE.PMREMGenerator(renderer);
      const es = new THREE.Scene();
      const em = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 16), new THREE.ShaderMaterial({
        side: THREE.BackSide, depthWrite: false,
        uniforms: { uMoon: { value: SKY_DIRS.moon }, uVortex: { value: SKY_DIRS.vortex }, uEmber: { value: SKY_DIRS.ember } },
        vertexShader: 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
        fragmentShader: ENV_FRAG,
      }));
      es.add(em);
      const rt = pm.fromScene(es, 0.02);
      scene.environment = rt.texture;
      scene.environmentIntensity = LOOK.env;
      pm.dispose();
    }
    // réserve de lumières ponctuelles
    this.fitLightPool();
    await step('Pose des lanternes…');

    // monde
    const world = buildWorld(scene, M, T, this.q);
    this.world = world;
    world.details = buildDetails(scene, M, T, this.q, world.extras);
    await step('Construction de Brumeval…');

    // particules
    const flowers = motes(world.extras.flowers, { size: 0.13, amp: 0.04, far: 110 });
    const flies = motes(world.extras.fireflies, { size: 0.17, amp: 0.9, far: 170 });
    scene.add(flowers.points, flies.points);
    this.motes = [flowers, flies];
    this.sparks = new Pool(1400, false);
    this.smoke = new Pool(700, true);
    scene.add(this.sparks.points, this.smoke.points);
    await step('Réveil des lucioles…');

    // post-traitement
    this.post = createPost(renderer, scene, this.camera, this.Q.msaa);
    this.resize();
    await step('Compilation des sortilèges…');
    try { await renderer.compileAsync(scene, this.camera); } catch (e) { renderer.compile(scene, this.camera); }
    await step('Prêt');
    this.ready = true;
    return world;
  }

  fitLightPool() {
    while (this.lightPool.length > this.Q.lights) this.scene.remove(this.lightPool.pop());
    while (this.lightPool.length < this.Q.lights) {
      const pl = new THREE.PointLight(0xffaa55, 0, 12, 2.0);
      pl.userData.src = null;
      this.scene.add(pl);
      this.lightPool.push(pl);
    }
    this._sorted = null;
  }

  // change la qualité en direct (ombres, lumières, anticrénelage, résolution)
  setQuality(q) {
    this.q = Math.max(0, Math.min(2, q));
    this.Q = QUALITY[this.q];
    const r = this.renderer, sh = this.Q.shadows;
    if (r.shadowMap.enabled !== sh) {
      r.shadowMap.enabled = sh;
      this.moon.castShadow = sh;
      this.scene.traverse((o) => { const m = o.material; if (m) for (const x of Array.isArray(m) ? m : [m]) x.needsUpdate = true; });
    }
    this.fitLightPool();
    const C = this.post.composer;
    for (const rt of [C.renderTarget1, C.renderTarget2]) if (rt.samples !== this.Q.msaa) { rt.samples = this.Q.msaa; rt.dispose(); }
    this.prScale = 1;
    this.resize();
  }

  resize() {
    const w = Math.max(1, this.canvas.clientWidth || window.innerWidth), h = Math.max(1, this.canvas.clientHeight || window.innerHeight);
    const pr = this.pixelRatio;
    this.renderer.setPixelRatio(pr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    if (this.post) this.post.setSize(w, h, pr);
    this.viewH = h * pr;
    this._lastPr = pr;
  }

  // ajuste la résolution selon la fluidité mesurée
  adaptResolution(dt) {
    if (!this.autoRes) return;
    this.frameMs = this.frameMs * 0.95 + dt * 1000 * 0.05;
    this._adaptT = (this._adaptT || 0) + dt;
    if (this._adaptT < 2) return;
    this._adaptT = 0;
    let s = this.prScale;
    if (this.frameMs > 26 && s > 0.55) s -= 0.1;
    else if (this.frameMs < 15 && s < 1) s += 0.05;
    s = Math.round(s * 100) / 100;
    if (s !== this.prScale) { this.prScale = s; this.resize(); }
  }

  // ambiance locale : le promontoire du phare est baigné d'un clair de lune lavande (comme la photo)
  // ambiance de zone appliquée immédiatement (chargement, téléportation)
  snapLook() { snapLook(); }
  updateAmbience(focus, dt) {
    // éclairage propre à chaque zone (même découpage que l'étalonnage des photos)
    const z = zoneLighting(focus.x, focus.z, focus.y, dt);
    const su = this.sky.uniforms;
    su.uZoneMul.value = z.skyMul; su.uZoneCloud.value = z.clouds; su.uZoneTint.value.fromArray(z.skyTint);
    if (this.lightOverride) return; // la grotte impose sa propre lumière
    this.hemi.intensity = LOOK.hemi * z.hemi;
    this.moon.intensity = LOOK.moon * z.moon;
    this.scene.environmentIntensity = LOOK.env * z.env;
    this.hemi.color.copy(z.sky); this.hemi.groundColor.copy(z.ground);
  }
  updateLights(focus) {
    const pool = this.lightPool, lights = W.lights, t = this.time;
    const fx = focus.x, fy = focus.y, fz = focus.z;
    // score = distance pondérée par la priorité
    if (!this._sorted || (this._sortT = (this._sortT || 0) + 1) % 6 === 0) {
      for (const l of lights) { const dx = l.x - fx, dy = (l.y - fy) * 0.6, dz = l.z - fz; l._d = Math.sqrt(dx * dx + dy * dy + dz * dz) / (l.prio || 1); }
      this._sorted = lights.filter((l) => l.on && l._d < 140).sort((a, b) => a._d - b._d).slice(0, pool.length + 1);
    }
    const sel = this._sorted;
    const edge = sel.length > pool.length ? sel[pool.length]._d : 1e9;
    const used = new Set();
    // conserver les affectations existantes
    for (const pl of pool) {
      const s = pl.userData.src;
      if (s && sel.indexOf(s) >= 0 && sel.indexOf(s) < pool.length) used.add(s); else pl.userData.src = null;
    }
    for (let i = 0; i < Math.min(pool.length, sel.length); i++) {
      const l = sel[i];
      if (used.has(l)) continue;
      const free = pool.find((p) => !p.userData.src);
      if (!free) break;
      free.userData.src = l; used.add(l);
      free.position.set(l.x, l.y, l.z);
      free.color.copy(l.color);
      free.distance = l.range * 1.4;
    }
    for (const pl of pool) {
      const l = pl.userData.src;
      if (!l) { pl.intensity = 0; continue; }
      pl.position.set(l.x, l.y, l.z);
      if (l.dynamic) pl.color.copy(l.color);
      const fade = Math.min(1, Math.max(0, (edge - l._d) / 6));
      const fl = l.flicker ? 1 - l.flicker * (0.5 + 0.5 * Math.sin(t * 9.1 + l.phase) * Math.sin(t * 5.3 + l.phase * 1.7)) : 1;
      pl.intensity = l.intensity * 2.7 * fl * fade;
      pl.distance = l.range * 1.4;
    }
  }

  updateFires(dt, focus) {
    const sp = this.sparks, sm = this.smoke;
    for (const f of W.fires) {
      const d = Math.hypot(f.x - focus.x, f.z - focus.z);
      if (d > 90 || f.off) continue;
      f._acc = (f._acc || 0) + dt;
      const rate = f.kind === 'cauldron' ? 0.1 : 0.035;
      while (f._acc > rate) {
        f._acc -= rate;
        const jx = (Math.random() - 0.5) * 0.5, jz = (Math.random() - 0.5) * 0.5;
        if (f.kind === 'cauldron') {
          sp.emit(f.x + jx * 1.4, f.y, f.z + jz * 1.4, 0, 0.3 + Math.random() * 0.35, 0, 0.7, 0.17, 0.16, 0.7, 0.32, { grow: 0.2 });
          if (Math.random() < 0.35) sm.emit(f.x + jx, f.y + 0.2, f.z + jz, 0, 0.7, 0, 3.5, 1.2, 0.12, 0.32, 0.22, { grow: 0.9, alpha: 0.5, drag: 0.3 });
        } else {
          const purple = f.kind === 'purple';
          const r = purple ? 0.7 : 1.0, g = purple ? 0.3 : 0.45 + Math.random() * 0.2, b = purple ? 1.0 : 0.12;
          sp.emit(f.x + jx, f.y, f.z + jz, jx * 0.4, 1.4 + Math.random() * 0.8, jz * 0.4, 0.55, 0.55, r, g, b, { grow: -0.6 });
          if (Math.random() < 0.18) sp.emit(f.x + jx, f.y + 0.3, f.z + jz, (Math.random() - 0.5) * 1.2, 2.5 + Math.random() * 2, (Math.random() - 0.5) * 1.2, 1.4, 0.09, 1, 0.6, 0.2, { drag: 0.5 });
          if (Math.random() < 0.15) sm.emit(f.x, f.y + 0.8, f.z, 0.2, 1.0, 0.1, 4, 0.9, 0.12, 0.11, 0.16, { grow: 1.4, alpha: 0.7, drag: 0.2 });
        }
      }
    }
    for (const s of W.smokes) {
      const d = Math.hypot(s.x - focus.x, s.z - focus.z);
      if (d > 110) continue;
      s._acc = (s._acc || Math.random()) + dt;
      if (s._acc > 0.45) {
        s._acc = 0;
        sm.emit(s.x + (Math.random() - 0.5) * 0.3, s.y, s.z + (Math.random() - 0.5) * 0.3, 0.35, 0.9 + Math.random() * 0.3, 0.15, 6, 1.0, 0.16, 0.16, 0.24, { grow: 1.1, alpha: 0.55, drag: 0.1 });
      }
    }
  }

  update(dt, focus) {
    this.time += dt;
    const t = this.time, cam = this.camera;
    this.sky.mesh.position.copy(cam.position);
    this.sky.uniforms.uTime.value = t;
    this.sky.uniforms.uFlash.value = this.flash;
    this.meteors.update(dt);
    this.water.update(t);
    for (const m of this.world.extras.grassMats || []) if (m.userData.uTime) m.userData.uTime.value = t;
    const scale = this.viewH / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2));
    for (const mo of this.motes) { mo.uniforms.uTime.value = t; mo.uniforms.uScale.value = scale; }
    this.sparks.uniforms.uScale.value = scale; this.smoke.uniforms.uScale.value = scale;
    this.updateLights(focus);
    this.updateAmbience(focus, dt);
    if (this.lookOn !== false) applyLook(this.post.grade, focus.x, focus.z, focus.y, dt);
    this.updateFires(dt, focus);
    this.sparks.update(dt); this.smoke.update(dt);
    if (this.Q.shadows) {
      const m = this.moon, ts = 140 / 2048;
      const sx = Math.round(focus.x / ts) * ts, sz = Math.round(focus.z / ts) * ts;
      m.target.position.set(sx, focus.y, sz);
      m.position.set(sx, focus.y, sz).addScaledVector(SKY_DIRS.moon, 160);
    }
    MAT_TIME.value = t;
    for (const a of W.anim) a(t, dt);
  }

  render(dt) {
    this.post.render(dt);
  }
}
