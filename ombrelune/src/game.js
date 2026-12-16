// Ombrelune — boucle de jeu : héros, caméra, PNJ, quêtes, combats, ennemis, boss, sauvegarde
import * as THREE from 'three';
import * as L from './layout.js';
import { Engine, LOOK } from './engine.js';
import { heightAt, buildMapImage, roadWeightAt } from './terrain.js';
import { W, collide, surfaceAt, segmentBlocked, addLight, addCircle, mushroomGeos, boxGeo, cylGeo, canopyAt } from './props.js';
import { initCharMaterials, makeNPC, Chicken, Cat, Shade, Wisp, Colossus, faceTowards } from './characters.js';
import { makePerson, preloadPeople, PEOPLE } from './people.js';
import { Input } from './input.js';
import { buildCave, CAVE, caveCeiling } from './cave.js';
import { Audio } from './audio.js';
import { UI } from './ui.js';
import { dialogue, QUESTS, NPC_NAMES, SHOPS, questObjective, questTarget, bark, tasteLine, questMark } from './quests.js';
import { hubChoices, giftDue, hearts, byeLine, reactLine, CHATS } from './talk.js';
import { damp, clamp, lerp, angleDamp, wrapAngle } from './util.js';

const SKEY = 'ombrelune-settings-v1', GKEY = 'ombrelune-save-v1';
const WAVERS = new Set(['grik', 'elara', 'faelan', 'nyssa', 'pikk', 'zogg']);
const CAVE_REGION = { id: 'cave', name: 'Grotte des Échos', mood: 'mystic', test: () => false };
const store = {
  get(k) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : null; } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* stockage indisponible */ } },
  del(k) { try { localStorage.removeItem(k); } catch (e) { /* rien */ } },
};
const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
const _v = V(), _v2 = V(), _v3 = V();

const SUBTITLES = {
  village: 'Le village aux mille lanternes', castle: 'Sous le vortex d’étoiles', lighthouse: 'Le phare au bord du monde', gorge: 'La rivière qui brille',
  grove: 'Champignons et sortilèges', ruins: 'Là où rôdent les Ombres', hamlet: 'À l’ombre du Colosse', forest: 'La forêt qui luit',
  circle: 'Les pierres se souviennent', west: 'Le vent des braises', hills: 'Collines et brumes', cave: 'Là où la lune se tait',
};

function newState() {
  return {
    v: 1, pos: [L.START.x, L.VILLAGE_Y, L.START.z], yaw: Math.PI, camYaw: 0,
    hp: 100, mp: 60, maxHp: 100, maxMp: 60, lvl: 1, xp: 0, gold: 15, shards: 0,
    potions: 2, ethers: 1, staffLvl: 0, charmLvl: 0, amulet: false, elixir: false, crown: false,
    spells: { astral: false }, quests: {}, flags: {}, picked: {}, seen: {}, time: 0, boss: 'dormant',
    aff: {}, met: {}, gifts: {},
  };
}

export class Game {
  constructor() {
    this.touch = matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window);
    this.settings = Object.assign({ quality: this.touch ? 1 : 2, sens: 1, invertY: false, fp: false, vol: { master: 0.8, music: 0.55, sfx: 0.8 } }, store.get(SKEY) || {});
    this.mode = 'loading';
    this.timers = [];
    this.told = []; this.affCd = {}; this.chat = null;
    this.ui = new UI();
    this.audio = new Audio();
    this.audio.vol = { ...this.settings.vol };
  }

  // ================= DÉMARRAGE =================
  async boot() {
    const canvas = document.getElementById('c');
    this.engine = new Engine(canvas, this.settings.quality);
    const E = this.engine;
    this.ui.loading(0.02, 'Ouverture du grimoire…');
    const world = await E.load((p, label) => this.ui.loading(p * 0.9, label));
    this.world = world; this.A = world.anchors;
    this.ui.loading(0.92, 'Les habitants se réveillent…');
    await new Promise((r) => setTimeout(r, 0));
    initCharMaterials(E.T);
    this.scene = E.scene; this.camera = E.camera;
    this.mapImg = buildMapImage(512);
    this.input = new Input(canvas);
    this.input.sens = this.settings.sens; this.input.invertY = this.settings.invertY;
    this.buildPlayer();
    this.cave = buildCave(this.scene, E.M);
    E.motes.push(this.cave.worms);
    this.buildNPCs();
    this.buildItems();
    this.buildEnemies();
    this.buildBoss();
    this.buildFX();
    this.buildFestival();
    this.buildViewmodel();
    this.ui.loading(0.97, 'Compilation des sortilèges…');
    try { await E.renderer.compileAsync(this.scene, this.camera); } catch (e) { /* rien */ }
    this.ui.loading(1, 'Prêt');

    const saved = store.get(GKEY);
    this.hasSave = !!(saved && saved.v === 1);
    this.S = this.hasSave ? Object.assign(newState(), saved) : newState();
    this.applyState();
    this.player.char.root.visible = false;

    this.bindUI();
    window.addEventListener('resize', () => E.resize());
    addEventListener('visibilitychange', () => { if (document.hidden) this.save(); });
    addEventListener('pagehide', () => this.save());
    this.ui.hideLoading();
    this.mode = 'title'; this.ui.showTitle(this.hasSave, this.touch); this.titleT = 0; this.shot = 0;
    this.last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - this.last) / 1000));
      this.last = now;
      if (!this.paused) { try { this.frame(dt); } catch (e) { console.error(e); } }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    this.W = W;
    window.__omb = this;
  }

  bindUI() {
    const u = this.ui.el;
    const start = (fresh) => {
      this.audio.init(); this.audio.setVolumes(this.settings.vol); this.audio.play('ui');
      if (fresh) { this.S = newState(); this.applyState(); store.del(GKEY); }
      this.startPlay(fresh);
    };
    u.bNew.addEventListener('click', () => start(true));
    u.bCont.addEventListener('click', () => start(false));
    u.bOptT.addEventListener('click', () => { this.audio.init(); this.openPanel('options'); });
    u.bFullT.addEventListener('click', () => this.fullscreen());
    const de = document.documentElement;
    if (!de.requestFullscreen && !de.webkitRequestFullscreen) u.bFullT.classList.add('hide'); // iPhone : pas d'API plein écran
    u.bMenu.addEventListener('click', () => this.openPanel('journal'));
    u.bJour.addEventListener('click', () => this.openPanel('journal'));
    u.bMap.addEventListener('click', () => this.openPanel('map'));
    document.getElementById('bPhoto').addEventListener('click', () => this.togglePhoto(true));
    document.getElementById('bView').addEventListener('click', () => this.setFP(!this.fp));
    this.setFP(!!this.settings.fp, true);
    document.getElementById('bPhotoExit').addEventListener('click', () => this.togglePhoto(false));
    u.bRevive.addEventListener('click', () => this.revive());
    u.bEnd.addEventListener('click', () => { this.ui.ending(false); this.mode = 'play'; this.audio.setMood('calm'); });
    this.engine.canvas.addEventListener('click', () => { this.audio.init(); if (this.mode === 'play' && !this.touch) this.input.requestLock(); });
  }

  async startPlay(fresh) {
    await this.ui.fade(true);
    this.ui.hideTitle();
    this.applyState();
    this.player.char.root.visible = true;
    this.mode = 'play';
    this.ui.hud(true, this.touch);
    this.ui.stats(this.S);
    this.engine.post.grade.uFade.value = 0;
    this.ui.fade(false);
    if (fresh) {
      setTimeout(() => this.ui.banner('Brumeval', SUBTITLES.village), 700);
      setTimeout(() => this.ui.toast('Une étrange nuit tombe sur le royaume… <b>Trouvez Lucien le Barde</b> près de la place du marché.', 7), 2600);
      this.S.seen.village = true;
    }
    this.region = null;
    this.save();
  }

  // ================= ÉTAT =================
  snapshot() {
    const P = this.player, S = this.S;
    if (P && P.inCave) { const m = this.A.cave; S.pos = [m.x - 4.5, this.groundAt(m.x - 4.5, m.z, 60), m.z]; }
    else if (P && !P.onTop) S.pos = [P.pos.x, P.pos.y, P.pos.z];
    else if (P && P.onTop) S.pos = [this.A.lhDoor.x, this.A.lhDoor.y + 0.2, this.A.lhDoor.z];
    if (P) { S.yaw = P.yaw; S.camYaw = this.cam.yaw; }
    return JSON.parse(JSON.stringify(S));
  }
  save() { if (this.S && ['play', 'dialog', 'panel', 'photo'].includes(this.mode) && !this.bossActive) store.set(GKEY, this.snapshot()); }
  recalc() {
    const S = this.S;
    S.maxHp = 100 + 15 * (S.lvl - 1) + 25 * S.charmLvl + (S.elixir ? 20 : 0) + (S.crown ? 40 : 0);
    S.maxMp = 60 + 8 * (S.lvl - 1);
    S.hp = Math.min(S.hp, S.maxHp); S.mp = Math.min(S.mp, S.maxMp);
  }
  applyState() {
    const S = this.S, P = this.player;
    if (P.inCave) this.setCave(false);
    this.recalc();
    P.pos.set(S.pos[0], S.pos[1], S.pos[2]);
    P.pos.y = Math.max(P.pos.y, this.groundAt(P.pos.x, P.pos.z, P.pos.y + 2));
    P.vel.set(0, 0, 0); P.yaw = S.yaw; P.onTop = false;
    P.safe.copy(P.pos);
    this.cam.yaw = S.camYaw ?? wrapAngle(S.yaw + Math.PI);
    this.cam.pitch = 0.3; this.cam.dist = 6;
    // objets ramassés / états persistants
    this.refreshWorld();
    this.lightLighthouse(!!S.flags.lighthouse, true);
    this.openGate(!!(S.quests.shards && S.quests.shards.done), true);
    this.calmSky = S.boss === 'dead';
    this.engine.sky.uniforms.uCalm.value = this.calmSky ? 1 : 0;
    this.resetBoss(S.boss === 'dead');
    this.player.char.root.position.copy(P.pos);
    this.ui.stats(S);
  }

  // ================= HÉROS =================
  buildPlayer() {
    const c = makeNPC('player');
    this.scene.add(c.root);
    const staffLight = addLight(0, 0, 0, 0x8ac8ff, 1.7, 7.5, 0, 6);
    staffLight.dynamic = true;
    const ember = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.6, 0.3) }));
    ember.position.set(0.18, 0, 0.1); c.hips.o.add(ember); ember.visible = false;
    this.player = { char: c, pos: V(), vel: V(), yaw: Math.PI, grounded: true, onTop: false, safe: V(), inv: 0, stepT: 0, cd: 0, cd2: 0, hurtT: 0, lastHit: 99, staffLight, ember, speed: 0, inWater: false, roll: null, rollCd: 0 };
    this.cam = { yaw: 0, pitch: 0.3, dist: 6, cur: 6, shake: 0, pos: V(), look: V(), idle: 0 };
  }

  waterLevel(x, z) {
    if (x > L.GORGE.w0 - 4 && x < L.GORGE.e0 + 4 && Math.abs(z - L.riverZ(x)) < 9) return L.riverWaterY(x);
    if (x > L.coastX(z) - 30) return 0;
    return null;
  }
  groundAt(x, z, y = 1e9) {
    if (y < -60) return CAVE.y; // couche souterraine (Grotte des Échos)
    let g = heightAt(x, z);
    const s = surfaceAt(x, z, y);
    if (s && s.y > g) g = s.y;
    const w = this.waterLevel(x, z);
    if (w !== null && g < w - 1.0) g = w - 1.0;
    return g;
  }

  updatePlayer(dt, inp) {
    const P = this.player, S = this.S, c = P.char;
    const canMove = this.mode === 'play' && !this.cutscene;
    let mx = canMove ? inp.mx : 0, my = canMove ? inp.my : 0;
    const th = this.cam.yaw;
    const fx = -Math.sin(th), fz = -Math.cos(th), rx = Math.cos(th), rz = -Math.sin(th);
    let dx = fx * -my + rx * mx, dz = fz * -my + rz * mx;
    const mag = Math.min(1, Math.hypot(dx, dz));
    const run = inp.run && mag > 0.3;
    let speed = mag > 0.06 ? (run ? 7.6 : 4.4) * Math.max(0.35, mag) : 0;
    if (P.inWater) speed *= 0.55;
    if (P.onTop) speed = Math.min(speed, 2.6);
    let tvx = 0, tvz = 0;
    // roulade d'esquive
    P.rollCd -= dt;
    if (canMove && inp.actions.has('dodge') && !P.roll && P.rollCd <= 0 && P.grounded && !P.onTop && !P.inWater) {
      let rdx = Math.sin(P.yaw), rdz = Math.cos(P.yaw);
      if (mag > 0.2) { const l = Math.hypot(dx, dz); rdx = dx / l; rdz = dz / l; }
      P.roll = { t: 0, dur: 0.38, dx: rdx, dz: rdz };
      P.yaw = Math.atan2(rdx, rdz); P.inv = Math.max(P.inv, 0.42); P.rollCd = 0.7;
      this.audio.play('dash');
      const E = this.engine;
      E.sparks.burst(P.pos.x, P.pos.y + 1, P.pos.z, 26, 2.2, 0.6, 0.28, 0.5, 0.75, 1, { up: 0.5 });
      E.smoke.burst(P.pos.x, P.pos.y + 0.6, P.pos.z, 8, 1.2, 0.8, 0.8, 0.08, 0.06, 0.16, { up: 0.5, grow: 1.4, alpha: 0.6 });
    }
    if (P.roll) {
      const R = P.roll; R.t += dt;
      const k = Math.min(1, R.t / R.dur), v = 13 * (1 - k * k * 0.5);
      P.vel.x = R.dx * v; P.vel.z = R.dz * v;
      c.roll = k;
      P.blink = k > 0.14 && k < 0.78;
      for (let i = 0; i < 3; i++) this.engine.sparks.emit(P.pos.x + (Math.random() - 0.5) * 0.5, P.pos.y + 0.4 + Math.random() * 1.2, P.pos.z + (Math.random() - 0.5) * 0.5, -R.dx * 1.5, 0.3, -R.dz * 1.5, 0.45, 0.24, 0.45, 0.7, 1, { drag: 2 });
      if (R.t >= R.dur) {
        P.roll = null; c.roll = null; P.blink = false;
        this.engine.sparks.burst(P.pos.x, P.pos.y + 1, P.pos.z, 16, 1.6, 0.5, 0.24, 0.5, 0.75, 1, { up: 0.4 });
      }
    } else {
      if (mag > 0.06) { const l = Math.hypot(dx, dz); tvx = dx / l * speed; tvz = dz / l * speed; P.yaw = angleDamp(P.yaw, Math.atan2(dx, dz), 12, dt); }
      if (this.fp && this.mode !== 'title') P.yaw = wrapAngle(this.cam.yaw + Math.PI);
      const acc = P.grounded ? 12 : 2.5;
      P.vel.x = damp(P.vel.x, tvx, acc, dt); P.vel.z = damp(P.vel.z, tvz, acc, dt);
    }
    // déplacement horizontal + pentes
    const ox = P.pos.x, oz = P.pos.z;
    let nx = ox + P.vel.x * dt, nz = oz + P.vel.z * dt;
    if (!P.onTop) {
      const g0 = this.groundAt(ox, oz, P.pos.y + 1), steep = (x, z) => { const g = this.groundAt(x, z, P.pos.y + 1); const d = Math.hypot(x - ox, z - oz) + 1e-4; return g - g0 > Math.max(0.5, d * 1.25) && g > P.pos.y + 0.45; };
      if (steep(nx, nz)) { if (!steep(nx, oz)) nz = oz; else if (!steep(ox, nz)) nx = ox; else { nx = ox; nz = oz; } }
    }
    P.pos.x = nx; P.pos.z = nz;
    if (!P.onTop) collide(P.pos, 0.38, P.pos.y + 0.6);
    if (P.inCave) {
      const dx = P.pos.x - CAVE.x, dz = P.pos.z - CAVE.z, d = Math.hypot(dx, dz) || 1, lim = CAVE.R - 1.3;
      if (d > lim) { P.pos.x = CAVE.x + dx / d * lim; P.pos.z = CAVE.z + dz / d * lim; }
    }
    // limites du royaume
    P.pos.x = clamp(P.pos.x, -247, 247); P.pos.z = clamp(P.pos.z, -247, 247);
    const cx = L.coastX(P.pos.z) + 6, pier = this.world.details && this.world.details.userData.pier;
    if (P.pos.x > cx) {
      // le ponton s'avance plus loin que la limite de la côte : on y reste sur les planches
      if (pier && Math.abs(P.pos.z - pier.z) < pier.hz + 0.6 && P.pos.y > pier.y - 0.8) {
        P.pos.x = Math.min(P.pos.x, pier.x1 - 0.45);
        P.pos.z = clamp(P.pos.z, pier.z - pier.hz + 0.35, pier.z + pier.hz - 0.35);
      } else P.pos.x = cx;
    }
    if (P.onTop) {
      const T = this.A.lhTop, d = Math.hypot(P.pos.x - T.x, P.pos.z - T.z) || 1e-3, r = clamp(d, 2.75, 3.25);
      P.pos.x = T.x + (P.pos.x - T.x) / d * r; P.pos.z = T.z + (P.pos.z - T.z) / d * r;
    }
    // vertical
    if (canMove && inp.actions.has('jump') && P.grounded && !P.onTop) { P.vel.y = P.inWater ? 5 : 8.4; P.grounded = false; this.audio.play('jump'); }
    P.vel.y -= 24 * dt;
    P.pos.y += P.vel.y * dt;
    const g = P.onTop ? this.A.lhTop.y - 1.8 : this.groundAt(P.pos.x, P.pos.z, P.pos.y + 0.3);
    if (P.pos.y <= g) {
      if (!P.grounded && P.vel.y < -14) { this.audio.play('land'); this.cam.shake = Math.max(this.cam.shake, 0.25); }
      P.pos.y = g; P.vel.y = 0; P.grounded = true;
    } else if (P.grounded && P.vel.y <= 0 && P.pos.y - g < 0.55) { P.pos.y = g; P.vel.y = 0; }
    else P.grounded = false;
    const terr = heightAt(P.pos.x, P.pos.z), wl = this.waterLevel(P.pos.x, P.pos.z);
    P.inWater = !P.onTop && !P.inCave && wl !== null && terr < wl - 0.25 && P.pos.y < wl;
    if (P.grounded && !P.inWater && !P.onTop && !P.inCave) { const sl = heightAt(P.pos.x + 0.5, P.pos.z) - heightAt(P.pos.x - 0.5, P.pos.z); if (Math.abs(sl) < 0.6) P.safe.copy(P.pos); }
    if (P.pos.y < -12 && !P.inCave) this.fallen();
    // animation
    const hs = Math.hypot(P.vel.x, P.vel.z);
    P.speed = hs;
    c.root.position.copy(P.pos);
    if (P.inWater) c.root.position.y = Math.max(P.pos.y, (wl ?? 0) - 0.85);
    c.root.rotation.y = P.yaw;
    c.update(dt, hs / 4.4, P.grounded);
    // pas & éclaboussures
    if (P.grounded && hs > 1) {
      P.stepT -= dt * hs / 4.4;
      if (P.stepT <= 0) {
        P.stepT = run ? 0.3 : 0.38;
        const stone = !!surfaceAt(P.pos.x, P.pos.z, P.pos.y) || roadWeightAt(P.pos.x, P.pos.z) > 0.4;
        this.audio.play('step', { stone, vol: 0.7 });
        if (P.inWater) this.engine.smoke.burst(P.pos.x, (wl ?? 0) + 0.1, P.pos.z, 4, 1.2, 0.6, 0.5, 0.5, 0.7, 1.0, { up: 1.5, alpha: 0.7, grav: 3 });
      }
    }
    // lumière du bâton
    c.staffTip.getWorldPosition(_v);
    Object.assign(P.staffLight, { x: _v.x, y: _v.y, z: _v.z });
    P.ember.visible = !!(S.flags.ember && !(S.quests.main3 && S.quests.main3.done));
    // régénération
    P.lastHit += dt;
    S.mp = Math.min(S.maxMp, S.mp + dt * 5);
    if (P.lastHit > 6) S.hp = Math.min(S.maxHp, S.hp + dt * (this.bossActive ? 1 : 2.5));
    P.cd -= dt; P.cd2 -= dt; P.cd3 = (P.cd3 || 0) - dt; P.inv -= dt;
  }

  async fallen() {
    if (this._falling) return;
    this._falling = true;
    const P = this.player;
    this.damagePlayer(15, true);
    await this.ui.fade(true);
    P.pos.copy(P.safe); P.vel.set(0, 0, 0);
    if (this.S.hp > 0) this.ui.toast('Vous avez chuté… et êtes revenu sur la terre ferme.');
    this.ui.fade(false);
    this._falling = false;
  }

  // ================= CAMÉRA =================
  updateCamera(dt, inp) {
    const C = this.cam, P = this.player, cam = this.camera;
    if (this.mode === 'play' || this.mode === 'dialog' || this.mode === 'photo') {
      const ph = this.mode === 'photo';
      C.yaw -= inp.look.dx * 0.0042; C.pitch = clamp(C.pitch + inp.look.dy * 0.0032, ph ? -0.3 : -0.35, ph ? 1.45 : 1.25);
      C.dist = clamp(C.dist + inp.zoom * (ph ? 1.2 : 0.6), 2.6, ph ? 30 : 11);
      const moving = Math.hypot(P.vel.x, P.vel.z) > 1.5;
      if (inp.look.dx || inp.look.dy) C.idle = 0; else C.idle += dt;
      if (moving && C.idle > 1.6 && this.touch) C.yaw = angleDamp(C.yaw, P.yaw + Math.PI, 0.8, dt);
    }
    // zoom au maximum : on passe en vue subjective ; on recule : on en sort
    if (this.mode === 'play') {
      if (!this.fp && inp.zoom < 0 && C.dist <= 2.61) { this._zin = (this._zin || 0) - inp.zoom; if (this._zin > 2.5) { this._zin = 0; this.setFP(true); } }
      else if (inp.zoom >= 0) this._zin = 0;
      if (this.fp && inp.zoom > 0.6) this.setFP(false);
    }
    if (this.fp && this.mode !== 'title' && this.mode !== 'photo') {
      if (this.dialogCam) { C.yaw = angleDamp(C.yaw, this.dialogCam.yawFP, 4, dt); C.pitch = damp(C.pitch, 0.06, 4, dt); }
      C.pitch = clamp(C.pitch, -1.2, 1.2);
      const hs = P.grounded ? Math.min(1, Math.hypot(P.vel.x, P.vel.z) / 4.4) : 0;
      const baseY = P.inWater ? Math.max(P.pos.y, (this.waterLevel(P.pos.x, P.pos.z) ?? 0) - 0.85) : P.pos.y;
      const eye = baseY + 1.58 + Math.abs(Math.sin(P.char.phase)) * 0.045 * hs;
      cam.position.set(P.pos.x, eye, P.pos.z);
      C.look.set(P.pos.x, eye, P.pos.z);
      const cp = Math.cos(C.pitch), sp = Math.sin(C.pitch);
      cam.lookAt(P.pos.x - Math.sin(C.yaw) * cp, eye - sp, P.pos.z - Math.cos(C.yaw) * cp);
      if (C.shake > 0) {
        C.shake = Math.max(0, C.shake - dt * 1.6);
        const s = C.shake * C.shake * 0.12;
        cam.rotation.x += (Math.random() - 0.5) * s; cam.rotation.y += (Math.random() - 0.5) * s;
      }
      P.char.root.visible = false;
      return;
    }
    if (this.bossActive && this.mode === 'play' && C.idle > 1.2 && !this.fp) {
      const cp0 = this.colossus.root.position;
      C.yaw = angleDamp(C.yaw, Math.atan2(P.pos.x - cp0.x, P.pos.z - cp0.z), 1.3, dt);
      C.pitch = damp(C.pitch, 0.05, 1.3, dt);
    }
    if (this.dialogCam) {
      const d = this.dialogCam;
      C.yaw = angleDamp(C.yaw, d.yaw, 3, dt); C.pitch = damp(C.pitch, 0.12, 3, dt); C.dist = damp(C.dist, 3.6, 3, dt);
    }
    const tgt = _v.set(P.pos.x, (P.inWater ? Math.max(P.pos.y, (this.waterLevel(P.pos.x, P.pos.z) ?? 0) - 0.85) : P.pos.y) + 1.55 + (this.bossActive ? 0.6 : 0), P.pos.z);
    C.look.lerp(tgt, 1 - Math.exp(-14 * dt));
    if (C.look.distanceTo(tgt) > 6) C.look.copy(tgt);
    const cp = Math.cos(C.pitch), sp = Math.sin(C.pitch);
    const dir = _v2.set(Math.sin(C.yaw) * cp, sp, Math.cos(C.yaw) * cp);
    // collisions caméra
    let want = this.bossActive ? Math.max(C.dist, 8.5) : C.dist;
    if (!P.onTop) {
      const bx = C.look.x + dir.x * want, bz = C.look.z + dir.z * want;
      const t = segmentBlocked(C.look.x, C.look.z, bx, bz, C.look.y + dir.y * want * 0.5);
      if (t < 1) want = Math.max(1.2, want * t - 0.35);
      for (let i = 1; i <= 6; i++) {
        const k = i / 6, x = C.look.x + dir.x * want * k, z = C.look.z + dir.z * want * k, y = C.look.y + dir.y * want * k;
        const blocked = P.inCave ? y > caveCeiling(x, z) - 0.7 || Math.hypot(x - CAVE.x, z - CAVE.z) > CAVE.R - 0.6 : heightAt(x, z) > y - 0.3;
        if (blocked) { want = Math.max(1.2, want * (k - 0.17)); break; }
      }
    }
    // feuillage : la caméra ne rentre pas dans les arbres
    if (!P.onTop) for (let k = 0; k < 7 && want > 1.4; k++) {
      if (!canopyAt(C.look.x + dir.x * want, C.look.y + dir.y * want, C.look.z + dir.z * want)) break;
      want -= 0.6;
    }
    C.cur = want < C.cur ? damp(C.cur, want, 20, dt) : damp(C.cur, want, 3, dt);
    P.char.root.visible = this.mode !== 'title' && C.cur > 1.5 && !P.blink;
    cam.position.copy(C.look).addScaledVector(dir, C.cur);
    const gy = (P.inCave ? CAVE.y : heightAt(cam.position.x, cam.position.z)) + 0.35;
    if (cam.position.y < gy && !P.onTop) cam.position.y = gy;
    cam.lookAt(C.look);
    // combat du Colosse : le cadrage remonte vers son visage quand on lui fait face
    const col = this.colossus;
    if (col && (this.bossActive || col.state === 'rising') && !this.dialogCam) {
      const hp = col.head.getWorldPosition(_v3);
      cam.getWorldDirection(_v2);
      const dx = hp.x - cam.position.x, dz = hp.z - cam.position.z;
      const l = Math.hypot(_v2.x, _v2.z) * Math.hypot(dx, dz) || 1;
      C.bossW = damp(C.bossW || 0, 0.15 * clamp((_v2.x * dx + _v2.z * dz) / l, 0, 1), 3, dt);
    } else C.bossW = damp(C.bossW || 0, 0, 3, dt);
    if (C.bossW > 0.01) cam.lookAt(_v.copy(C.look).lerp(col.head.getWorldPosition(_v3), C.bossW));
    if (C.shake > 0) {
      C.shake = Math.max(0, C.shake - dt * 1.6);
      const s = C.shake * C.shake * 0.35;
      cam.position.x += (Math.random() - 0.5) * s; cam.position.y += (Math.random() - 0.5) * s; cam.position.z += (Math.random() - 0.5) * s;
    }
  }

  // caméra du menu titre : visite des lieux (y = 0 : à hauteur d'homme au-dessus du sol)
  updateTitleCam(dt) {
    const SH = [
      [[0, 6.2, 46], [0, 6.6, 31], [0, 12, -64]],
      [[0, 16.2, -101], [0, 16.8, -113], [0, 26, -190]],
      [[47, 0, 68.5], [41, 0, 69.5], [6, 2, 76]],
      [[19, 0, 151], [24, 0, 156], [30, 2, 166]],
      [[178, 0, 25], [172, 0, 15], [168, 26, -40]],
      [[-54, 0, -82], [-61, 0, -89], [-100, 12, -146]],
    ];
    const D = 8;
    this.titleT += dt;
    if (this.titleT > D) { this.titleT -= D; this.shot = (this.shot + 1) % SH.length; }
    const [a, b, t] = SH[this.shot], k = this.titleT / D, e = k * k * (3 - 2 * k);
    const x = lerp(a[0], b[0], e), z = lerp(a[2], b[2], e);
    const ya = a[1] > 0 ? a[1] : this.groundAt(a[0], a[2]) + 1.8, yb = b[1] > 0 ? b[1] : this.groundAt(b[0], b[2]) + 1.8;
    const cam = this.camera;
    cam.position.set(x, Math.max(lerp(ya, yb, e), this.groundAt(x, z) + 1.2), z);
    cam.lookAt(t[0], t[1], t[2]);
    const f = Math.min(1, Math.min(this.titleT, D - this.titleT) / 0.8);
    this.engine.post.grade.uFade.value = 1 - f;
    this.player.pos.copy(cam.position);
  }

  // ================= PNJ =================
  buildNPCs() {
    const A = this.A;
    const defs = [
      ['lucien', A.lucien, -Math.PI / 2, 'lute'], ['berthe', A.berthe, Math.PI / 2, 'feed'], ['gaspard', A.gaspard, Math.PI / 2, 'hammer'],
      ['margot', A.margot, 0, 'cane'], ['zephyrin', A.zephyrin, Math.PI, 'stir'], ['ysolde', A.ysolde, -Math.PI / 2, 'lantern'],
      ['aldric', A.aldric, Math.PI / 4, 'guard'], ['tobias', A.tobias, 0, 'fish'], ['sentinel', A.sentinel, 0, 'guard'],
      // nouveaux habitants : marchand gobelin, rôdeuse elfe, couple d'elfes, petits gobelins
      ['grik', this.spot(27.2, -12.6), -Math.PI / 2, 'idle'], ['elara', this.spot(10.5, 107.5), Math.PI + 0.5, 'idle'],
      ['faelan', this.spot(-13.4, -7.4), Math.PI / 2, 'talk'], ['nyssa', this.spot(-12.0, -7.4), -Math.PI / 2, 'idle'],
      ['pikk', this.spot(31.2, -6.4), Math.PI / 2 + 0.3, 'dance'], ['zogg', this.spot(32.6, -6.8), -Math.PI / 2 - 0.3, 'idle'],
    ];
    this.npcs = [];
    for (const [id, p, yaw, act] of defs) {
      const c = makeNPC(id);
      if (id === 'tobias') c.pose = 'sit';
      let y0 = yaw;
      if (id === 'zephyrin') y0 = Math.atan2(A.cauldron.x - p.x, A.cauldron.z - p.z);
      if (id === 'gaspard') y0 = Math.atan2(A.anvil.x - p.x, A.anvil.z - p.z);
      c.root.position.copy(p);
      if (id === 'tobias') c.root.position.y = this.groundAt(p.x, p.z) + 0.02;
      c.root.rotation.y = y0;
      c.setAction(act);
      this.scene.add(c.root);
      const n = { id, c, home: p.clone(), yaw0: y0, act, pos: c.root.position, talking: false };
      if (['grik', 'elara', 'faelan', 'nyssa', 'pikk', 'zogg'].includes(id)) n.hidden = true; // nouveaux : visibles une fois leur modèle chargé
      this.npcs.push(n);
      if (id === 'ysolde') { const l = addLight(0, 0, 0, 0xffb060, 3.5, 8, 0.15, 2); l.dynamic = true; n.light = l; }
    }
    // villageois qui flânent
    const paths = [
      [[-2, 30], [-2, -40], [2, -40], [2, 30]], [[-50, -4], [50, -4]], [[12, -10], [26, -10], [26, -22], [12, -22]], [[-8, -60], [8, -60], [0, -72]],
    ];
    paths.forEach((pts, i) => {
      const c = makeNPC('villager', i + 1);
      this.scene.add(c.root);
      const p0 = pts[0];
      c.root.position.set(p0[0], L.VILLAGE_Y, p0[1]);
      this.npcs.push({ id: 'villager', vspec: 'v' + (i + 1), c, path: pts, wp: 1, pos: c.root.position, home: c.root.position.clone(), yaw0: 0, act: 'idle', wait: 0, talking: false });
    });
    this.buildMarks();
    this.upgradeNPCs();
  }
  // marqueurs flottants au-dessus des habitants (« ! », « ? », cadeau d'amitié)
  buildMarks() {
    const badge = (glyph, fill, ink) => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d');
      x.beginPath(); x.arc(64, 64, 50, 0, Math.PI * 2);
      const gr = x.createRadialGradient(64, 50, 4, 64, 64, 52); gr.addColorStop(0, '#ffe7a0'); gr.addColorStop(1, fill);
      x.fillStyle = gr; x.fill(); x.lineWidth = 7; x.strokeStyle = 'rgba(30,20,10,.85)'; x.stroke();
      x.fillStyle = ink; x.font = 'bold 76px Georgia, serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(glyph, 64, 70);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
      return new THREE.SpriteMaterial({ map: t, color: new THREE.Color(1.15, 1.15, 1.15), transparent: true, depthWrite: false, fog: false });
    };
    this.markMats = { '!': badge('!', '#e08800', '#2a1600'), '?': badge('?', '#e08800', '#2a1600'), gift: badge('♥', '#f0508a', '#4a0820') };
    for (const n of this.npcs) {
      if (n.path) continue;
      n.mark = new THREE.Sprite(this.markMats['!']); n.mark.scale.setScalar(0.5); n.mark.visible = false; n.mark.renderOrder = 5;
      this.scene.add(n.mark);
    }
  }
  updateMarks(dt) {
    const S = this.S, P = this.player.pos;
    if (!S) return;
    this._markT = (this._markT || 0) - dt;
    if (this._markT <= 0) {
      this._markT = 0.5;
      for (const n of this.npcs) if (n.mark) n.markKind = questMark(n.id, S) || (n.id !== 'sentinel' && giftDue(n.id, S) ? 'gift' : null);
    }
    const t = this.engine.time;
    for (const n of this.npcs) {
      const m = n.mark; if (!m) continue;
      const d = n.pos.distanceTo(P);
      m.visible = !!n.markKind && !n.hidden && !n.talking && d < 60 && (this.mode === 'play' || this.mode === 'panel');
      if (!m.visible) continue;
      m.material = this.markMats[n.markKind];
      const h = n.c.headY || 2.1 * n.c.body.scale.y;
      m.position.set(n.pos.x, n.pos.y + h + 0.45 + Math.sin(t * 2.2 + n.pos.x) * 0.07, n.pos.z);
      m.scale.setScalar(0.62 + Math.min(d, 50) * 0.022);
    }
  }
  spot(x, z) { return V(x, this.groundAt(x, z, 1e9), z); }
  // habitants réalistes : les modèles 3D remplacent les silhouettes dès qu'ils sont chargés
  async upgradeNPCs() {
    try { await preloadPeople(); } catch (e) { console.warn('Modèles 3D indisponibles :', e && e.message); this.peopleFailed = true; for (const n of this.npcs) n.hidden = false; return; }
    for (const n of this.npcs) {
      const key = n.vspec || n.id;
      if (!PEOPLE[key]) continue;
      let p;
      try { p = await makePerson(key); } catch (e) { console.warn('Personnage', key, e && e.message); n.hidden = false; continue; }
      if (!p) continue;
      const old = n.c;
      p.root.position.copy(old.root.position); p.root.rotation.y = old.root.rotation.y;
      if (n.id === 'tobias') {
        const st = this.A.tobias; p.root.position.set(st.x - 0.5, this.groundAt(st.x - 0.5, st.z - 0.4), st.z - 0.4);
        // la ligne descend jusqu'à la surface de la rivière
        if (p.rod) { p.root.updateMatrixWorld(true); p.update(0); const tp = p.rod.tip.getWorldPosition(new THREE.Vector3()); p.setLine(clamp(tp.y - L.riverWaterY(tp.x) + 0.02, 0.6, 4)); n.rodTip = tp; }
      }
      this.scene.remove(old.root); this.scene.add(p.root);
      n.c = p; n.pos = p.root.position; n.real = true; n.hidden = false;
      p.setAction(n.talking ? 'talk' : n.act);
    }
    this.peopleReady = true;
  }
  updateNPCs(dt) {
    const P = this.player;
    for (const n of this.npcs) {
      const c = n.c, d = n.pos.distanceTo(P.pos);
      c.root.visible = d < 110 && !n.hidden;
      if (d > 110 || n.hidden) continue;
      let speed = 0;
      if (n.alarmT > 0) { n.alarmT -= dt; n.wait = Math.max(n.wait || 0, n.alarmT); }
      if (n.path && !n.talking) {
        if (n.wait > 0) n.wait -= dt;
        else if (d > 2.2) {
          const [tx, tz] = n.path[n.wp];
          const dx = tx - n.pos.x, dz = tz - n.pos.z, l = Math.hypot(dx, dz);
          if (l < 0.6) { n.wp = (n.wp + 1) % n.path.length; n.wait = 1 + Math.random() * 3; }
          else { n.pos.x += dx / l * 1.3 * dt; n.pos.z += dz / l * 1.3 * dt; faceTowards(c.root, Math.atan2(dx, dz), dt, 5); speed = 0.32; }
          n.pos.y = this.groundAt(n.pos.x, n.pos.z);
        }
      }
      // villageois : un salut de la main au passage (et des acclamations après la victoire)
      if (n.path && this.S && this.S.boss === 'dead' && !n.talking && d < 45 && c.action === 'idle' && Math.random() < dt * 0.12) c.setAction('cheer');
      if (n.path) {
        if (d < 5 && !n.waved && !n.talking) { n.waved = true; if (c.wave) c.wave(1.8); else c.setAction('wave'); n.waveT = 1.8; n.wait = Math.max(n.wait, 1.8); }
        if (d > 14) n.waved = false;
        if (n.waveT > 0) { n.waveT -= dt; faceTowards(c.root, Math.atan2(P.pos.x - n.pos.x, P.pos.z - n.pos.z), dt, 5); if (n.waveT <= 0 && c.action === 'wave') c.setAction('idle'); }
      }
      // Lucien joue du luth (les notes suivent la musique du moment)
      if (n.id === 'lucien' && c.action === 'lute' && d < 16 && this.mode !== 'loading') {
        n.luteT = (n.luteT || 0) - dt;
        if (n.luteT <= 0) { n.luteT = Math.random() < 0.15 ? 1.1 : 0.2 + Math.random() * 0.35; this.audio.lute(Math.pow(1 - d / 16, 1.5) * 0.9); }
      }
      // Gaspard frappe l'enclume : étincelles et tintement
      if (n.id === 'gaspard' && c.action === 'hammer' && d < 40) {
        const ph = Math.abs(Math.sin(c.t * 2.6));
        if (ph > 0.97 && !n.struck) {
          n.struck = true;
          const a = this.A.anvil; this.engine.sparks.burst(a.x, a.y + 0.05, a.z, 12, 3.2, 0.5, 0.12, 1, 0.65, 0.25, { up: 1.5, grav: 7 });
          if (d < 22) this.audio.play('anvil', { vol: Math.pow(1 - d / 22, 1.4) });
        } else if (ph < 0.9) n.struck = false;
      }
      // Zéphyrin goûte sa potion
      if (n.id === 'zephyrin') {
        if (c.tasting && !n.tasted) { n.tasted = true; if (d < 11 && this.mode === 'play' && (!this.bub || this.bub.n !== n)) this.say(n, tasteLine(), 3); }
        else if (!c.tasting) n.tasted = false;
      }
      // salut de la main quand le héros approche (elfes, gobelins…)
      if (!n.path && c.wave && WAVERS.has(n.id)) {
        if (d < 6 && !n.waved && !n.talking && !n.lookNpc) { n.waved = true; c.wave(1.8); }
        if (d > 16) n.waved = false;
      }
      if (n.talking || n.alarmT > 0) { faceTowards(c.root, Math.atan2(P.pos.x - n.pos.x, P.pos.z - n.pos.z), dt, 6); c.lookTarget = 0; }
      else if (!n.path) {
        faceTowards(c.root, n.yaw0, dt, 2);
        const tg = n.lookNpc ? n.lookNpc.pos : d < 7 ? P.pos : null;
        if (tg) { const a = wrapAngle(Math.atan2(tg.x - n.pos.x, tg.z - n.pos.z) - c.root.rotation.y); c.lookTarget = clamp(a, -1.1, 1.1); }
        else c.lookTarget = 0;
      }
      c.update(dt, speed, true);
      if (n.light) { c.elbowL.o.getWorldPosition(_v); Object.assign(n.light, { x: _v.x, y: _v.y - (n.real ? 0 : 0.45), z: _v.z }); }
    }
  }

  // bulles de paroles au passage
  say(n, text, dur = 3.6, far = 14) {
    this.bub = { n, t: dur, far };
    this.bubbleEl.textContent = text; this.bubbleEl.classList.remove('hide');
    n.bubCd = this.engine.time + 24 + Math.random() * 12;
  }
  updateBubbles(dt) {
    const P = this.player.pos, el = this.bubbleEl;
    if (this.bub) {
      const n = this.bub.n; this.bub.t -= dt;
      if (this.bub.t <= 0 || this.mode !== 'play' || n.talking || n.pos.distanceTo(P) > this.bub.far) { this.bub = null; el.classList.add('hide'); return; }
      const s = this.screen(_v.set(n.pos.x, n.pos.y + (n.c.headY || 2.1 * n.c.body.scale.y), n.pos.z));
      if (s) { el.style.left = s.x + 'px'; el.style.top = s.y + 'px'; el.style.visibility = 'visible'; } else el.style.visibility = 'hidden';
      return;
    }
    if (this.mode !== 'play') return;
    if (this.updateChat(dt)) return;
    this._bubT = (this._bubT || 0) - dt;
    if (this._bubT > 0) return;
    this._bubT = 0.6;
    let best = null, bd = 7;
    for (const n of this.npcs) {
      if (n.talking || (n.bubCd || 0) > this.engine.time) continue;
      const d = n.pos.distanceTo(P);
      if (d < bd && d > 1.5) { bd = d; best = n; }
    }
    if (best) this.say(best, bark(best.id, this.S));
  }

  talk(n) {
    if (this.ui.inDialog) return;
    this.mode = 'dialog';
    this.input.releaseLock();
    n.talking = true;
    n.c.setAction(n.id === 'lucien' ? 'lute' : 'talk');
    const P = this.player;
    P.yaw = Math.atan2(n.pos.x - P.pos.x, n.pos.z - P.pos.z);
    this.dialogCam = { yaw: wrapAngle(P.yaw + Math.PI + 0.55), yawFP: wrapAngle(P.yaw + Math.PI) };
    if (this.chat) this.endChat();
    const S = this.S, friend = !n.path && n.id !== 'sentinel';
    const first = !S.met[n.id];
    const lines = dialogue(n.id, S, this);
    S.met[n.id] = true;
    // cadeau d'amitié, puis sujets de conversation (nouvelles, confidences, au revoir)
    let last = lines[lines.length - 1];
    this.gift = null;
    if (friend && !last.choices) { const g = giftDue(n.id, S); if (g) { this.gift = g; lines.push(last = { t: g.t, act: 'gift' }); } }
    const topics = hubChoices(n.id, S, this.told);
    let hub = false;
    if (!last.choices) { last.choices = topics; hub = true; }
    else if (last.choices.some((c) => c.act === 'shop')) { last.choices.splice(1, 0, ...topics.slice(0, -1)); hub = true; }
    this.ui.dialog(NPC_NAMES[n.id] || 'Villageois', lines, {
      hearts: friend ? hearts(S.aff[n.id] || 0) : -1,
      onAct: (a) => this.dialogAct(a, n),
      onBlip: () => this.audio.play('talk'),
      onEnd: () => {
        n.talking = false; n.c.setAction(n.act);
        this.dialogCam = null;
        if (this.mode === 'dialog') this.mode = 'play';
        if (friend) this.addAff(n.id, 1);
        if (this.pendingShop) { this.pendingShop = false; this.openPanel('shop'); }
        else if (hub) { this.say(n, byeLine(n.id), 2.6); if (n.c.wave) n.c.wave(1.6); }
        this.save();
      },
    });
    if (first && n.c.wave) n.c.wave(1.8);
  }
  // amitié : +1 par conversation (au plus une fois par minute et demie), +2 par quête rendue
  addAff(id, k, force = false) {
    const S = this.S, T = this.engine.time;
    if (!force && (this.affCd[id] || -1e9) > T) return;
    if (!force) this.affCd[id] = T + 90;
    const h0 = hearts(S.aff[id] || 0);
    S.aff[id] = (S.aff[id] || 0) + k;
    const h1 = hearts(S.aff[id]);
    if (h1 > h0) { this.ui.toast(`Amitié avec <b>${(NPC_NAMES[id] || '').split(/[,]| le | la | l’/)[0]}</b> ${'♥'.repeat(h1)}`, 4); this.audio.play('ui'); }
  }
  dialogAct(a, n) {
    const S = this.S, q = S.quests;
    const start = (id) => { if (!q[id]) { q[id] = { step: 0, done: false }; this.ui.toast(`Nouvelle quête : <b>${QUESTS[id].title}</b>`, 5); this.audio.play('quest'); } };
    const GIVER = { main1: 'zephyrin', main2: 'zephyrin', main3: 'ysolde', main4: 'aldric', hens: 'berthe', cat: 'margot', shades: 'aldric' };
    const finish = (id) => { if (q[id] && !q[id].done) { q[id].done = true; this.ui.banner('Quête accomplie', QUESTS[id].title); this.audio.play('quest'); if (GIVER[id]) this.addAff(GIVER[id], 2, true); } };
    switch (a) {
      case 'startMain1': start('main1'); break;
      case 'startMain2': if (!q.main1) q.main1 = { step: 0, done: false }; finish('main1'); start('main2'); this.updateMain2(); break;
      case 'brew': this.brewFX(); break;
      case 'finishMain2': finish('main2'); S.spells.astral = true; this.gainXP(60); this.ui.toast('Sort appris : <b>Feu Astral</b> (clic droit, G ou bouton flamme)', 7); start('main3'); break;
      case 'main3Step1': if (q.main3 && q.main3.step === 0) { q.main3.step = 1; this.audio.play('quest'); } break;
      case 'main4Step1': if (q.main4 && q.main4.step === 0) { q.main4.step = 1; this.audio.play('quest'); this.ui.toast('Entrez dans l’arène au pied de la colline du Colosse.', 6); } break;
      case 'startHens': start('hens'); break;
      case 'finishHens': finish('hens'); this.addGold(40); S.potions += 2; this.gainXP(40); this.ui.toast('+2 <b>Potions de soin</b>'); break;
      case 'startCat': start('cat'); break;
      case 'finishCat': finish('cat'); S.elixir = true; this.recalc(); S.hp = S.maxHp; this.gainXP(40); this.ui.toast('<b>Élixir de Vitalité</b> : vie maximum +20'); break;
      case 'startShades': start('shades'); S.flags.shadeKills = 0; break;
      case 'finishShades': finish('shades'); S.amulet = true; this.gainXP(60); this.addGold(30); this.ui.toast('<b>Amulette d’Astrelune</b> : sorts +20 %'); break;
      case 'startShards': start('shards'); if (S.shards >= 10) q.shards.step = 1; break;
      case 'finishShards': finish('shards'); this.openGate(true, false); this.gainXP(80); break;
      case 'askTobias': S.flags.askedTobias = true; if (q.main2 && q.main2.step === 0 && (S.flags.mushrooms || 0) >= 3) q.main2.step = 1; break;
      case 'shop': this.pendingShop = true; this.shopKind = n.id === 'grik' ? 'grik' : 'gaspard'; break;
      case 'gift': {
        const g = this.gift; if (!g) break;
        this.gift = null; S.gifts[n.id] = g.tier;
        const got = [];
        if (g.gold) { this.addGold(g.gold); got.push(`${g.gold} pièces`); }
        if (g.potions) { S.potions += g.potions; got.push(`${g.potions} potion${g.potions > 1 ? 's' : ''} de soin`); }
        if (g.ethers) { S.ethers += g.ethers; got.push(`${g.ethers} éther${g.ethers > 1 ? 's' : ''}`); }
        if (g.xp) { this.gainXP(g.xp); got.push(`${g.xp} XP`); }
        this.ui.toast(`Cadeau d’amitié : <b>${got.join(', ')}</b>`, 5); this.audio.play('quest');
        if (n.c.gesture) n.c.gesture('PickUp_Table', 1.4);
        break;
      }
      default: break;
    }
    this.refreshWorld();
    this.ui.stats(S);
  }
  refreshWorld() {
    for (const it of this.items) it.refresh();
    for (const h of this.hens) h.refresh();
    this.cat.refresh();
  }
  updateMain2() {
    const S = this.S, q = S.quests.main2;
    if (!q || q.done) return;
    const m = S.flags.mushrooms || 0;
    q.step = m >= 3 && S.flags.scale ? 2 : m >= 3 ? 1 : 0;
  }

  // ================= OBJETS =================
  buildItems() {
    const A = this.A, M = this.engine.M, T = this.engine.T;
    this.items = [];
    const glowMat = (col) => new THREE.SpriteMaterial({ map: T.glow, color: col, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true });
    const add = (o) => { this.items.push(o); return o; };
    // champignons de quête
    const mg = mushroomGeos();
    for (const [key, col, mat] of [['mushBlue', 0x4a8cff, 'mush_blue'], ['mushPink', 0xff4fb0, 'mush_pink'], ['mushGreen', 0x3dff9a, 'mush_green']]) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(mg.stem, M.mushStem), new THREE.Mesh(mg.cap, M[mat]));
      const sp = new THREE.Sprite(glowMat(col)); sp.scale.setScalar(3.2); sp.position.y = 1.2; g.add(sp);
      g.scale.setScalar(1.6);
      const p = A[key]; g.position.copy(p); this.scene.add(g);
      const light = addLight(p.x, p.y + 1.5, p.z, col, 4, 9, 0.2, 2.5);
      add({
        id: key, obj: g, pos: p, r: 2.4, light, label: 'Cueillir le champignon luminescent',
        visible: () => !!(this.S.quests.main2 && !this.S.quests.main2.done) && !this.S.picked[key],
        use: () => { this.S.picked[key] = true; this.S.flags.mushrooms = (this.S.flags.mushrooms || 0) + 1; this.pickupFX(p, col); this.ui.toast(`Champignon cueilli (${this.S.flags.mushrooms}/3)`); this.updateMain2(); },
      });
    }
    // écaille de lune
    {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.CircleGeometry(0.32, 20), new THREE.MeshStandardMaterial({ color: 0x203050, emissive: 0xa8dcff, emissiveIntensity: 2.6, metalness: 1, roughness: 0.15, side: THREE.DoubleSide }));
      m.rotation.x = -1.2; g.add(m);
      const sp = new THREE.Sprite(glowMat(0x9fd8ff)); sp.scale.setScalar(2.2); g.add(sp);
      const p = A.scale.clone(); p.y = Math.max(p.y, L.riverWaterY(p.x) - 0.25) + 0.25; g.position.copy(p); this.scene.add(g);
      const light = addLight(p.x, p.y + 0.6, p.z, 0x9fd8ff, 3, 7, 0.1, 2);
      add({
        id: 'scale', obj: g, pos: p, r: 2.4, light, label: 'Ramasser l’Écaille de Lune', spin: m,
        visible: () => !!(this.S.quests.main2 && !this.S.quests.main2.done) && !this.S.flags.scale,
        use: () => { this.S.flags.scale = true; this.pickupFX(p, 0x9fd8ff); this.ui.toast('<b>Écaille de Lune</b> trouvée !'); this.updateMain2(); },
      });
    }
    // braise éternelle
    {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.28), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 1.4, 0.25) }));
      m.scale.y = 1.5; g.add(m);
      const sp = new THREE.Sprite(glowMat(0xff8a3a)); sp.scale.setScalar(2.6); g.add(sp);
      const p = A.altar.clone(); p.y += 0.1; g.position.copy(p); this.scene.add(g);
      add({
        id: 'ember', obj: g, pos: p, r: 2.8, label: 'Prendre la Braise Éternelle', spin: m,
        visible: () => !this.S.flags.ember,
        use: () => {
          const q = this.S.quests.main3;
          if (!q || q.step < 1) { this.ui.toast('Une braise qui ne s’éteint jamais… Mieux vaut ne pas y toucher sans raison.'); return false; }
          this.S.flags.ember = true; q.step = 2; this.pickupFX(p, 0xff8a3a); this.audio.play('quest');
          this.ui.toast('<b>Braise Éternelle</b> obtenue ! Portez-la au sommet du phare.', 6);
          if (!this.S.flags.guardian) this.spawnGuardian();
        },
      });
    }
    // éclats d'étoile
    A.shards.forEach((p0, i) => {
      const g = new THREE.Group();
      const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.32), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 2.4, 4.2) }));
      m.scale.y = 1.4; g.add(m);
      const sp = new THREE.Sprite(glowMat(0x9fd2ff)); sp.scale.setScalar(2.4); g.add(sp);
      const p = p0.clone(); p.y += 1.1; g.position.copy(p); this.scene.add(g);
      add({
        id: 'shard' + i, obj: g, pos: p, r: 1.7, auto: true, spin: m, shard: true,
        visible: () => !this.S.picked['shard' + i],
        use: () => {
          this.S.picked['shard' + i] = true; this.S.shards++; this.pickupFX(p, 0x9fd2ff); this.audio.play('crystal');
          this.ui.toast(`Éclat d’Étoile (${this.S.shards}/10)`);
          const q = this.S.quests.shards; if (q && !q.done && this.S.shards >= 10) { q.step = 1; this.ui.toast('Les 10 éclats sont réunis ! Retournez voir la Sentinelle.', 6); }
        },
      });
    });
    // coffres
    const chestDefs = [[A.cave.x - 7, A.cave.z + 5.8, 45, 1, 0], [-131, 4, 35, 0, 1], [-118, 186, 50, 1, 1], [188, 36, 30, 1, 0], [-31, -99, 35, 0, 1], [L.GORGE.w0 + 8, L.riverZ(L.GORGE.w0 + 8) - 8, 40, 1, 0], [55, 200, 30, 1, 0], [0, -163, 120, 2, 2],
      ...this.cave.chestSpots.map(([x, z]) => [x, z, 70, 1, 2, CAVE.y])];
    chestDefs.forEach(([x, z, gold, pots, eth, fy], i) => {
      const y = fy ?? (i === 7 ? 14 : this.groundAt(x, z));
      const g = new THREE.Group();
      const body = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.55, 0.66).translate(0, 0.275, 0), M.wood);
      const lid = new THREE.Group(); lid.position.set(0, 0.55, -0.33);
      lid.add(new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.24, 0.68).translate(0, 0.12, 0.34), M.wood));
      for (const bx of [-0.36, 0.36]) { body.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.57, 0.68).translate(bx, 0.275, 0), M.gold)); lid.add(new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.26, 0.7).translate(bx, 0.12, 0.34), M.gold)); }
      g.add(body, lid);
      const p = V(x, y, z); g.position.copy(p);
      g.rotation.y = Math.atan2(-x, -z) + (i === 7 ? Math.PI : 0);
      if (i === 7) g.rotation.y = 0;
      if (fy !== undefined) g.rotation.y = Math.atan2(CAVE.x - x, CAVE.z - z);
      this.scene.add(g);
      addCircle(x, z, 0.55, { ymax: y + 0.9, cave: y < -60 });
      const crown = i === 7;
      add({
        id: 'chest' + i, obj: g, pos: p, r: 2.2, lid, label: crown ? 'Ouvrir le coffre royal' : 'Ouvrir le coffre', chest: true,
        visible: () => (crown ? !!(this.S.quests.shards && this.S.quests.shards.done) : true),
        opened: () => !!this.S.picked['chest' + i],
        use: () => {
          this.S.picked['chest' + i] = true; this.audio.play('open');
          this.addGold(gold); this.S.potions += pots; this.S.ethers += eth;
          this.engine.sparks.burst(x, y + 0.8, z, 30, 4, 1.2, 0.25, 1, 0.8, 0.3, { up: 3, grav: 6 });
          let msg = `Coffre : <b>${gold} pièces d’or</b>`; if (pots) msg += ` + ${pots} potion${pots > 1 ? 's' : ''}`; if (eth) msg += ` + ${eth} éther${eth > 1 ? 's' : ''}`;
          if (crown) { this.S.crown = true; this.recalc(); this.S.hp = this.S.maxHp; msg += ' + <b>Couronne d’Astrelune</b> !'; this.ui.banner('Couronne d’Astrelune', 'Vie +40 · sorts +25 %'); }
          this.ui.toast(msg, 5);
        },
      });
    });
    // Grotte des Échos : entrée, sortie, grimoire
    {
      const m = A.cave, C = this.cave;
      add({ id: 'caveIn', pos: V(m.x - 0.5, m.y, m.z), r: 4.6, keep: true, label: 'Entrer dans la grotte', visible: () => !this.player.inCave, use: () => { this.enterCave(true); return false; } });
      add({ id: 'caveOut', pos: C.exit.clone(), r: 3.4, keep: true, label: 'Sortir de la grotte', visible: () => !!this.player.inCave, use: () => { this.enterCave(false); return false; } });
      add({
        id: 'grimoire', pos: C.altar.clone().setY(CAVE.y + 1.2), r: 3.2, keep: true,
        label: () => (this.S.spells.nova ? 'Relire le Grimoire des Échos' : 'Lire le Grimoire des Échos'),
        visible: () => !!this.player.inCave, use: () => { this.readGrimoire(); return false; },
      });
    }
    // phare : porte + lanterne
    add({ id: 'lhDoor', pos: A.lhDoor, r: 2.6, label: 'Monter au sommet du phare', visible: () => true, keep: true, use: () => { this.climbLighthouse(true); return false; } });
    add({
      id: 'lhLamp', pos: A.lhTop, r: 4.2, keep: true, top: true,
      label: () => (this.S.flags.ember && !this.S.flags.lighthouse ? 'Rallumer la Flamme du Phare' : 'Redescendre l’escalier'),
      visible: () => this.player.onTop,
      use: () => {
        if (this.S.flags.ember && !this.S.flags.lighthouse) this.relightLighthouse();
        else this.climbLighthouse(false);
        return false;
      },
    });
    for (const it of this.items) {
      it.refresh = () => {
        const v = it.visible();
        if (it.obj) it.obj.visible = v && !(it.chest ? false : this.S.picked[it.id] && !it.keep);
        if (it.light) it.light.on = it.obj ? it.obj.visible : false;
        if (it.chest && it.lid) it.lid.rotation.x = it.opened() ? -1.9 : 0;
      };
    }
    // poules : dans l'enclos de Berthe, puis éparpillées pendant la quête
    this.hens = [];
    const henSpots = [[17, -13], [-1.5, -30], [2.5, 20], [-6, -62], [-40, -4]];
    henSpots.forEach(([x, z], i) => {
      const h = new Chicken([0xf2ece0, 0xb8743a, 0xf2ece0, 0x5a4a3a, 0xd8b070][i]);
      this.scene.add(h.root);
      const o = { c: h, i, home: V(x, 0, z), pos: h.root.position, dir: Math.random() * 6, t: 0, flee: 0, caught: false, yard: true };
      o.refresh = () => {
        const S = this.S, q = S.quests.hens;
        o.caught = !!S.picked['hen' + i];
        o.yard = !q || q.done || o.caught;
        if (o.yard) { const Y = A.yard; o.pos.set(Y.x - 2 + (i % 3) * 1.4, Y.y, Y.z - 1 + Math.floor(i / 3) * 1.5); }
        else o.pos.set(x, this.groundAt(x, z), z);
        h.root.visible = true;
      };
      this.hens.push(o);
    });
    // chat
    {
      const c = new Cat();
      this.scene.add(c.root);
      const p = A.cat;
      const o = { c, pos: c.root.position };
      o.refresh = () => {
        const q = this.S.quests.cat;
        if (q && (q.step >= 1 || q.done)) { o.pos.set(-19.2, L.VILLAGE_Y, -9.0); c.root.rotation.y = 0.4; o.home = true; }
        else { o.pos.copy(p); o.pos.y = this.groundAt(p.x, p.z) + 0.6; c.root.rotation.y = -2.2; o.home = false; }
      };
      this.cat = o;
      this.items.push({
        id: 'cat', pos: p, r: 2.4, keep: true, label: 'Caresser le chat gris',
        visible: () => !this.cat.home, refresh: () => {},
        use: () => {
          const q = this.S.quests.cat;
          this.audio.play('meow');
          if (q && q.step === 0) { q.step = 1; this.ui.toast('Moustache ronronne… puis file vers Brumeval ! Retournez voir Margot.', 6); this.audio.play('quest'); this.cat.refresh(); }
          else this.ui.toast('Un chat gris aux grands yeux verts. Il a l’air de bouder la mer.');
          return false;
        },
      });
    }
  }

  updateItems(dt) {
    const P = this.player, t = this.engine.time;
    for (const it of this.items) {
      if (it.obj && it.obj.visible) {
        if (it.spin) it.spin.rotation.y += dt * 1.4;
        if (it.shard || it.id === 'ember') it.obj.position.y = it.pos.y + Math.sin(t * 2 + it.pos.x) * 0.15;
        if (it.id.startsWith('mush')) { const s = 1.6 * (1 + Math.sin(t * 3) * 0.06); it.obj.scale.setScalar(s); }
        if ((it.shard || it.id === 'scale') && Math.random() < dt * 6 && it.pos.distanceTo(P.pos) < 40) this.engine.sparks.emit(it.pos.x + (Math.random() - 0.5), it.pos.y + (Math.random() - 0.3), it.pos.z + (Math.random() - 0.5), 0, 0.8, 0, 1.2, 0.12, 0.6, 0.85, 1);
        if (it.auto && this.mode === 'play' && Math.hypot(it.pos.x - P.pos.x, it.pos.z - P.pos.z) < it.r && Math.abs(it.pos.y - 1.1 - P.pos.y) < 2.2) { it.use(); it.refresh(); }
      }
    }
    // poules
    for (const h of this.hens) {
      const d = h.pos.distanceTo(P.pos);
      let sp = 0;
      if (!h.caught && !h.yard && h.c.root.visible) {
        const running = Math.hypot(P.vel.x, P.vel.z) > 5.5;
        if (d < 5 && running) h.flee = 1.4;
        h.t -= dt;
        if (h.flee > 0) { h.flee -= dt; h.dir = Math.atan2(h.pos.x - P.pos.x, h.pos.z - P.pos.z); sp = 4.5; }
        else if (h.t <= 0) { h.t = 1 + Math.random() * 3; h.dir += (Math.random() - 0.5) * 2.5; h.walk = Math.random() < 0.5; }
        else if (h.walk) sp = 0.8;
        const hx = h.home.x - h.pos.x, hz = h.home.z - h.pos.z;
        if (Math.hypot(hx, hz) > 9 && h.flee <= 0) h.dir = Math.atan2(hx, hz);
        h.pos.x += Math.sin(h.dir) * sp * dt; h.pos.z += Math.cos(h.dir) * sp * dt;
        collide(h.pos, 0.25, h.pos.y + 0.3);
        h.pos.y = this.groundAt(h.pos.x, h.pos.z);
        faceTowards(h.c.root, h.dir, dt, 8);
        if (h.flee > 1.2 && Math.random() < 0.1) this.audio.play('cluck', { vol: 0.6 });
      } else if (h.yard) {
        h.t -= dt; if (h.t <= 0) { h.t = 2 + Math.random() * 4; h.c.root.rotation.y = Math.random() * 6.28; }
      }
      if (d < 90) h.c.update(dt, sp);
    }
    this.cat.c.update(dt);
  }

  pickupFX(p, col) {
    const c = new THREE.Color(col);
    this.engine.sparks.burst(p.x, p.y + 0.5, p.z, 40, 4, 1.4, 0.3, c.r, c.g, c.b, { up: 2.5, grav: 2 });
    this.audio.play('pickup');
    this.gainXP(10);
  }
  brewFX() {
    const p = this.A.cauldron;
    this.engine.sparks.burst(p.x, p.y + 0.3, p.z, 80, 5, 2, 0.4, 0.3, 1, 0.5, { up: 4, grav: 2 });
    this.engine.smoke.burst(p.x, p.y + 0.5, p.z, 30, 2, 4, 1.5, 0.3, 0.9, 0.5, { up: 2, grow: 2, alpha: 0.7 });
    this.audio.play('brew');
    this.engine.post.grade.uFlash.value = 0.25;
  }

  // ================= INTERACTIONS =================
  findInteraction() {
    const P = this.player;
    const hd = (q) => Math.hypot(q.x - P.pos.x, q.z - P.pos.z);
    let best = null, bd = 1e9;
    for (const n of this.npcs) {
      if (n.hidden) continue;
      const d = hd(n.pos);
      if (d < 3.2 && d < bd && Math.abs(n.pos.y - P.pos.y) < 2.5) { best = { kind: 'npc', n, label: `Parler à ${(NPC_NAMES[n.id] || 'Villageois').split(',')[0]}` }; bd = d; }
    }
    for (const it of this.items) {
      if (it.auto) continue;
      if (it.top ? !P.onTop : P.onTop) continue;
      const vis = it.obj ? it.obj.visible : it.visible();
      if (!vis || (it.chest && it.opened())) continue;
      const d = hd(it.pos);
      if (d < it.r && d < bd + 0.5 && Math.abs(it.pos.y - P.pos.y) < 3.2) { best = { kind: 'item', it, label: typeof it.label === 'function' ? it.label() : it.label }; bd = d; }
    }
    for (const h of this.hens) {
      if (h.caught || h.yard || !h.c.root.visible) continue;
      const d = hd(h.pos);
      if (d < 1.9 && d < bd) { best = { kind: 'hen', h, label: 'Attraper la poule' }; bd = d; }
    }
    return best;
  }
  interact(x) {
    if (!x) return;
    if (x.kind === 'npc') this.talk(x.n);
    else if (x.kind === 'item') { const r = x.it.use(); if (r !== false) x.it.refresh(); this.ui.stats(this.S); this.save(); }
    else if (x.kind === 'hen') {
      const S = this.S;
      S.picked['hen' + x.h.i] = true; S.flags.hens = (S.flags.hens || 0) + 1;
      this.audio.play('cluck'); this.pickupFX(x.h.pos, 0xffe0a0);
      this.ui.toast(`Poule attrapée (${S.flags.hens}/5)`);
      if (S.flags.hens >= 5 && S.quests.hens) { S.quests.hens.step = 1; this.ui.toast('Toutes les poules sont rattrapées ! Retournez voir Berthe.', 6); }
      x.h.refresh(); this.save();
    }
  }

  async enterCave(inside) {
    if (this._caveBusy) return;
    this._caveBusy = true;
    await this.ui.fade(true);
    const P = this.player, C = this.cave;
    this.setCave(inside);
    if (inside) { P.pos.copy(C.entry); P.yaw = Math.PI / 2; this.cam.yaw = -Math.PI / 2; this.audio.play('drip'); }
    else { const m = this.A.cave; P.pos.set(m.x - 4.5, 0, m.z); P.pos.y = this.groundAt(P.pos.x, P.pos.z, 60); P.yaw = -Math.PI / 2; this.cam.yaw = Math.PI / 2; }
    P.vel.set(0, 0, 0); P.safe.copy(P.pos); this.cam.pitch = 0.22;
    this.cam.look.set(P.pos.x, P.pos.y + 1.55, P.pos.z); this.cam.cur = this.cam.dist;
    this._regT = 0; this.region = null;
    this.ui.fade(false);
    this._caveBusy = false;
    this.save();
  }
  setCave(on) {
    const E = this.engine, P = this.player;
    P.inCave = on;
    this.cave.group.visible = on;
    for (const l of this.cave.lights) l.on = on;
    for (const o of [E.terrain, this.world.root, E.water.group, E.sky.mesh, E.roads]) if (o) o.visible = !on;
    if (!this._lightBase) this._lightBase = { fog: E.scene.fog.density };
    const b = this._lightBase;
    // dans la grotte : lumière imposée ; dehors, le moteur reprend l'éclairage de la zone
    E.lightOverride = on;
    if (on) { E.moon.intensity = LOOK.moon * 0.12; E.hemi.intensity = LOOK.hemi * 0.8; E.scene.environmentIntensity = 0.35; }
    E.scene.fog.density = on ? 0.01 : b.fog;
    E._sorted = null;
  }
  readGrimoire() {
    const S = this.S;
    if (S.spells.nova) { this.ui.toast('« Quand la lune se tait, sa lumière éclate. » — Grimoire des Échos', 5); return; }
    this.mode = 'dialog';
    this.input.releaseLock();
    this.ui.dialog('Grimoire des Échos', [
      { t: '« Ici dormait la lumière que la lune n’osait plus porter. »' },
      { t: '« Que celui qui lit ces lignes la libère : qu’elle jaillisse autour de lui, et que les Ombres reculent. »' },
      { t: 'Une onde d’argent vous traverse… Vous avez appris la Nova Lunaire !', act: 'nova' },
    ], {
      onAct: () => {
        S.spells.nova = true;
        const b = this.cave.book.position;
        this.engine.sparks.burst(b.x, b.y, b.z, 90, 4, 1.6, 0.4, 0.6, 0.85, 1, { up: 1 });
        this.audio.play('levelup'); this.engine.post.grade.uFlash.value = 0.35;
        this.gainXP(80); this.ui.stats(S);
      },
      onBlip: () => this.audio.play('talk'),
      onEnd: () => {
        if (this.mode === 'dialog') this.mode = 'play';
        this.ui.banner('Nova Lunaire', 'Une onde de lune qui repousse les ennemis');
        this.tip('nova', { touch: 'Touchez le nouveau bouton étoile pour lancer la Nova Lunaire autour de vous.', kbm: 'Appuyez sur V pour lancer la Nova Lunaire autour de vous.', pad: 'Bouton LB : Nova Lunaire autour de vous.' });
        this.save();
      },
    });
  }

  async climbLighthouse(up) {
    await this.ui.fade(true);
    const P = this.player, T = this.A.lhTop, D = this.A.lhDoor;
    if (up) {
      P.onTop = true;
      const a = Math.atan2(1, 0.2);
      P.pos.set(T.x + Math.sin(a) * 3.1, T.y - 1.8, T.z + Math.cos(a) * 3.1);
      P.yaw = a; this.cam.yaw = wrapAngle(a + Math.PI) + 0.4; this.cam.pitch = 0.2;
    } else {
      P.onTop = false;
      P.pos.set(D.x, this.groundAt(D.x, D.z), D.z);
    }
    P.vel.set(0, 0, 0);
    this.ui.fade(false);
  }
  buildLighthouseFX() {
    const T = this.A.lhTop;
    const g = new THREE.Group(); g.position.set(T.x, T.y + 0.2, T.z); this.scene.add(g);
    const core = new THREE.Mesh(new THREE.SphereGeometry(0.45, 16, 12), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 1.7, 0.7) }));
    g.add(core);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.engine.T.glow, color: new THREE.Color(1.2, 0.75, 0.3), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    halo.scale.setScalar(4.5); g.add(halo);
    const beams = new THREE.Group(); g.add(beams);
    // faisceau : invisible au pied (galerie), plein vers le large, puis fondu
    const bg = new THREE.ConeGeometry(5, 70, 20, 14, true); bg.rotateZ(Math.PI / 2); bg.translate(35, 0, 0);
    const P = bg.attributes.position, col = new Float32Array(P.count * 3);
    for (let i = 0; i < P.count; i++) {
      const x = P.getX(i), k = clamp((x - 4) / 10, 0, 1) * Math.max(0, 1 - x / 70);
      col[i * 3] = k; col[i * 3 + 1] = k * 0.82; col[i * 3 + 2] = k * 0.5;
    }
    bg.setAttribute('color', new THREE.BufferAttribute(col, 3));
    const bm = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false });
    for (const r of [0, Math.PI]) { const b = new THREE.Mesh(bg, bm); b.rotation.y = r; beams.add(b); }
    const light = addLight(T.x, T.y, T.z, 0xffc070, 12, 40, 0.04, 12);
    this.lh = { g, beams, light };
  }
  lightLighthouse(on, silent) {
    if (!this.lh) this.buildLighthouseFX();
    this.lh.g.visible = on; this.lh.light.on = on;
  }
  async relightLighthouse() {
    const S = this.S;
    S.flags.lighthouse = true;
    const q = S.quests.main3; if (q) q.done = true;
    this.lightLighthouse(true);
    this.audio.play('bell');
    this.engine.post.grade.uFlash.value = 0.6;
    const T = this.A.lhTop;
    this.engine.sparks.burst(T.x, T.y, T.z, 120, 8, 2.5, 0.5, 1, 0.7, 0.3, { up: 2, grav: 1 });
    this.ui.banner('La Flamme du Phare brille', 'La mer s’illumine de nouveau');
    this.gainXP(100);
    if (!S.quests.main4) { S.quests.main4 = { step: 0, done: false }; this.after(3.5, () => { this.ui.toast(`Nouvelle quête : <b>${QUESTS.main4.title}</b>`, 6); this.audio.play('quest'); }); }
    this.save();
  }

  openGate(open, silent) {
    const g = this.world.extras.gate;
    if (!g) return;
    g.col.dead = open;
    g.target = open ? 6.4 : 0;
    if (silent) { g.port.position.y = g.y0 + g.target; g.dark.visible = !open; }
    if (open && !silent) { this.ui.banner('La Citadelle s’ouvre', 'Un coffre royal vous attend derrière la herse'); this.audio.play('bell'); this.cam.shake = 0.4; }
    for (const it of this.items) if (it.id === 'chest7') it.refresh();
  }

  // ================= COMBAT =================
  boltDamage() { const S = this.S; return 14 * (1 + 0.25 * S.staffLvl) * (S.amulet ? 1.2 : 1) * (S.crown ? 1.25 : 1) * (1 + (S.lvl - 1) * 0.08); }
  fireDamage() { return this.boltDamage() * 3.2; }
  buildFX() {
    const T = this.engine.T;
    this.projs = [];
    this.projMats = {
      bolt: new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(1.6, 2.4, 4), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
      fire: new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(4, 1.8, 0.5), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
      orb: new THREE.SpriteMaterial({ map: T.glow, color: new THREE.Color(0.8, 3, 1.6), blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }),
    };
    // anneaux d'alerte
    this.rings = [];
    const rg = new THREE.RingGeometry(0.84, 1, 48); rg.rotateX(-Math.PI / 2);
    const dg = new THREE.CircleGeometry(1, 40); dg.rotateX(-Math.PI / 2);
    for (let i = 0; i < 8; i++) {
      const m = new THREE.MeshBasicMaterial({ color: 0xff5a3a, transparent: true, opacity: 0.8, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
      const ring = new THREE.Mesh(rg, m), disc = new THREE.Mesh(dg, m.clone());
      disc.material.opacity = 0.25;
      const g = new THREE.Group(); g.add(ring, disc); g.visible = false; this.scene.add(g);
      this.rings.push({ g, ring, disc, t: 0, dur: 1, active: false });
    }
    // onde de la Nova Lunaire
    this.novaRing = new THREE.Mesh(new THREE.RingGeometry(0.82, 1, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.35, 0.6, 1.25), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, side: THREE.DoubleSide }));
    this.novaRing.visible = false; this.novaT = 0; this.scene.add(this.novaRing);
    // éclair
    const lg = new THREE.CylinderGeometry(0.12, 0.2, 60, 6, 14, true); lg.translate(0, 30, 0);
    const P = lg.attributes.position;
    for (let i = 0; i < P.count; i++) { const y = P.getY(i); if (y > 0.5 && y < 59.5) { P.setX(i, P.getX(i) + Math.sin(y * 1.7) * 0.9); P.setZ(i, P.getZ(i) + Math.cos(y * 2.3) * 0.9); } }
    this.boltMeshes = [];
    for (let i = 0; i < 4; i++) {
      const m = new THREE.Mesh(lg, new THREE.MeshBasicMaterial({ color: new THREE.Color(0.9, 1.4, 2.6), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
      m.visible = false; this.scene.add(m); this.boltMeshes.push({ m, t: 0 });
    }
    this.bubbleEl = document.createElement('div'); this.bubbleEl.className = 'bubble hide';
    document.getElementById('hud').appendChild(this.bubbleEl); this.bub = null;
    this.hpBars = [];
    const lay = document.getElementById('dmg');
    for (let i = 0; i < 6; i++) { const d = document.createElement('div'); d.style.cssText = 'position:absolute;width:56px;height:6px;margin-left:-28px;border-radius:3px;background:rgba(0,0,0,.6);border:1px solid rgba(255,255,255,.3);display:none'; const f = document.createElement('i'); f.style.cssText = 'display:block;height:100%;background:#c86aff;border-radius:3px'; d.appendChild(f); lay.appendChild(d); this.hpBars.push({ d, f }); }
  }
  showRing(x, y, z, r, dur, color) {
    const R = this.rings.find((q) => !q.active) || this.rings[0];
    R.active = true; R.t = 0; R.dur = dur; R.r = r;
    R.g.position.set(x, y + 0.15, z); R.g.scale.setScalar(r); R.g.visible = true;
    R.ring.material.color.set(color); R.disc.material.color.set(color);
    return R;
  }
  updateRings(dt) {
    if (this.novaT > 0) {
      this.novaT -= dt;
      const k = 1 - Math.max(0, this.novaT) / 0.5;
      this.novaRing.scale.setScalar(0.5 + k * 7.5); this.novaRing.material.opacity = Math.max(0, 1 - k);
      if (this.novaT <= 0) this.novaRing.visible = false;
    }
    for (const R of this.rings) {
      if (!R.active) continue;
      R.t += dt;
      const k = Math.min(1, R.t / R.dur);
      R.disc.scale.setScalar(k);
      R.ring.material.opacity = 0.5 + 0.4 * Math.sin(R.t * 18);
      if (R.t >= R.dur) { R.active = false; R.g.visible = false; }
    }
    for (const b of this.boltMeshes) if (b.m.visible) { b.t -= dt; b.m.material.opacity = Math.max(0, b.t / 0.3); if (b.t <= 0) b.m.visible = false; }
  }
  targets() {
    const out = [];
    for (const e of this.enemies) if (e.alive && e.active) out.push({ pos: e.aim, r: e.r, ent: e });
    if (this.bossActive) for (const c of this.colossus.crystals) if (c.alive) { c.mesh.getWorldPosition(c.wp || (c.wp = V())); out.push({ pos: c.wp, r: c === this.colossus.crystals[0] ? 2.2 : 1.8, crystal: c }); }
    return out;
  }
  pickTarget() {
    const P = this.player, cam = this.camera;
    cam.getWorldDirection(_v3); _v3.y = 0; _v3.normalize();
    const dir = Math.hypot(P.vel.x, P.vel.z) > 1 ? V(Math.sin(P.yaw), 0, Math.cos(P.yaw)) : _v3.clone();
    let best = null, bs = 1e9;
    for (const t of this.targets()) {
      _v.subVectors(t.pos, P.pos); const d = _v.length(); _v.y = 0; _v.normalize();
      const dot = _v.dot(dir);
      if (d > (t.crystal ? 62 : 34)) continue;
      // devant en priorité ; derrière seulement si l'ennemi est proche (ou si c'est le Colosse)
      if (dot < 0.3 && !t.crystal && d > 12) continue;
      const s = d * (1.7 - dot) * (t.crystal ? 0.85 : 1);
      if (s < bs) { bs = s; best = t; }
    }
    return { target: best, dir };
  }
  cast(kind) {
    const P = this.player, S = this.S;
    if (kind === 'fire') {
      if (!S.spells.astral) { this.ui.toast('Vous ne connaissez pas encore le <b>Feu Astral</b>.'); return; }
      if (P.cd2 > 0) return;
      if (S.mp < 18) { this.ui.toast('Pas assez de magie.'); return; }
      S.mp -= 18; P.cd2 = 1.1;
    } else { if (P.cd > 0) return; P.cd = 0.32; }
    const { target, dir } = this.pickTarget();
    if (target) P.yaw = Math.atan2(target.pos.x - P.pos.x, target.pos.z - P.pos.z);
    P.char.root.rotation.y = P.yaw;
    P.char.setAction(kind === 'fire' ? 'cast2' : 'cast');
    if (this.vm) this.vm.kick = kind === 'fire' ? 1.3 : 0.8;
    P.char.root.updateMatrixWorld(true);
    P.char.staffTip.getWorldPosition(_v);
    const start = _v.clone();
    const aim = target ? target.pos.clone() : start.clone().addScaledVector(V(Math.sin(P.yaw), 0, Math.cos(P.yaw)), 30);
    if (!target) { aim.y = start.y + this.camera.getWorldDirection(_v2).y * 30; }
    const vel = aim.clone().sub(start).normalize().multiplyScalar(kind === 'fire' ? 19 : 27);
    const sp = new THREE.Sprite(this.projMats[kind === 'fire' ? 'fire' : 'bolt']);
    sp.scale.setScalar(kind === 'fire' ? 1.5 : 0.9);
    sp.position.copy(start); this.scene.add(sp);
    const light = addLight(start.x, start.y, start.z, kind === 'fire' ? 0xff8a3a : 0x7ac8ff, kind === 'fire' ? 6 : 3.5, 9, 0, 8); light.dynamic = true;
    this.projs.push({ kind, pos: start, vel, target, sp, light, life: 2.2, dmg: kind === 'fire' ? this.fireDamage() : this.boltDamage(), friendly: true });
    this.npcReact(P.pos, kind === 'fire' ? 7 : 5);
    this.audio.play(kind === 'fire' ? 'fire' : 'bolt');
  }
  novaDamage() { return this.fireDamage() * 0.9; }
  // les habitants sursautent et protestent quand on lance un sort près d'eux
  npcReact(p, r) {
    const T = this.engine.time;
    let best = null, bd = r;
    for (const n of this.npcs) {
      if (n.hidden || n.talking || n.id === 'sentinel') continue;
      const d = Math.hypot(n.pos.x - p.x, n.pos.z - p.z);
      if (d > r || Math.abs(n.pos.y - p.y) > 3 || (n.reactCd || 0) > T) continue;
      n.reactCd = T + 6; n.alarmT = 2.2;
      if (n.c.hit && !(n.c.spec && n.c.spec.sit)) n.c.hit();
      if (d < bd) { bd = d; best = n; }
    }
    if (best && (!this.bub || this.bub.n !== best)) { if (this.chat) this.endChat(); this.say(best, reactLine(best.id), 2.6); }
  }
  // discussions entre habitants : répliques alternées dans les bulles
  updateChat(dt) {
    const P = this.player.pos, T = this.engine.time;
    let ch = this.chat;
    if (!ch) {
      if (this.bub) return false;
      this._chatT = (this._chatT || 0) - dt;
      if (this._chatT > 0) return false;
      this._chatT = 1;
      for (const c of CHATS) {
        if ((c.cd || 0) > T) continue;
        const ns = c.ids.map((id) => this.npcs.find((q) => q.id === id));
        if (ns.some((q) => !q || q.hidden || q.talking)) continue;
        let mx = 0, mz = 0; for (const q of ns) { mx += q.pos.x / ns.length; mz += q.pos.z / ns.length; }
        const d = Math.hypot(P.x - mx, P.z - mz);
        if (d > 13 || d < 1.5) continue;
        const ok = c.scripts.filter((sc, i) => i !== c.last && (!sc.when || sc.when(this.S)));
        if (!ok.length) continue;
        const sc = ok[Math.floor(Math.random() * ok.length)];
        c.last = c.scripts.indexOf(sc); c.cd = T + 50 + Math.random() * 30;
        const by = {}; c.ids.forEach((id, i) => { by[id] = ns[i]; });
        ch = this.chat = { by, ns, lines: sc.lines || sc, i: -1, gap: 0.2 };
        break;
      }
      if (!ch) return false;
    }
    if (this.mode !== 'play' || ch.ns.some((q) => q.talking) || ch.ns.every((q) => q.pos.distanceTo(P) > 20)) { this.endChat(); return false; }
    if (this.bub) return true;
    ch.gap -= dt; if (ch.gap > 0) return true;
    if (++ch.i >= ch.lines.length) { this.endChat(); return false; }
    const [who, text] = ch.lines[ch.i], sp = ch.by[who];
    for (const q of ch.ns) {
      q.c.setAction(q === sp ? 'talk' : (q.act === 'talk' ? 'idle' : q.act));
      q.lookNpc = q === sp ? (ch.ns.find((o) => o !== sp)) : sp;
    }
    this.say(sp, text, 1.9 + text.length * 0.045, 20);
    ch.gap = 0.35;
    return true;
  }
  endChat() {
    const ch = this.chat; if (!ch) return;
    for (const q of ch.ns) { q.lookNpc = null; if (!q.talking) q.c.setAction(q.act); }
    this.chat = null;
  }
  castNova() {
    const P = this.player, S = this.S;
    if (!S.spells.nova || P.cd3 > 0) return;
    if (S.mp < 30) { this.ui.toast('Pas assez de magie.'); return; }
    S.mp -= 30; P.cd3 = 7;
    this.npcReact(P.pos, 9);
    P.char.setAction('cast2');
    if (this.vm) this.vm.kick = 1.5;
    const E = this.engine, cx = P.pos.x, cy = P.pos.y, cz = P.pos.z;
    this.novaT = 0.5; this.novaRing.position.set(cx, cy + 0.25, cz); this.novaRing.visible = true;
    E.sparks.burst(cx, cy + 0.5, cz, 54, 11, 0.6, 0.22, 0.35, 0.55, 0.9, { flat: true });
    E.sparks.burst(cx, cy + 1, cz, 18, 2.5, 0.9, 0.25, 0.6, 0.7, 0.9, { up: 1.6 });
    this.cam.shake = Math.max(this.cam.shake, 0.45);
    E.post.grade.uFlash.value = Math.max(E.post.grade.uFlash.value, 0.07);
    this.audio.play('nova');
    const dmg = this.novaDamage();
    for (const t of this.targets()) {
      const dx = t.pos.x - cx, dz = t.pos.z - cz, d = Math.hypot(dx, dz);
      if (d > 7.5 + t.r || Math.abs(t.pos.y - cy) > (t.crystal ? 14 : 6)) continue;
      const n = Math.round(dmg * clamp(1.15 - d / 9, 0.5, 1) * (0.9 + Math.random() * 0.2));
      if (t.crystal) { this.hitCrystal(t.crystal, n); continue; }
      const e = t.ent;
      this.hitEnemy(e, n, null);
      if (e.alive) {
        if (!e.elite) { const l = d || 1, k = 3.5 * Math.max(0, 1 - d / 9); e.pos.x += dx / l * k; e.pos.z += dz / l * k; }
        e.state = 'chase'; e.cd = 1.6;
      }
    }
    this.ui.stats(S);
  }
  enemyShoot(e) {
    const P = this.player;
    const start = e.aim.clone();
    const vel = _v.set(P.pos.x, P.pos.y + 1.2, P.pos.z).sub(start).normalize().multiplyScalar(10).clone();
    const sp = new THREE.Sprite(this.projMats.orb); sp.scale.setScalar(0.9); sp.position.copy(start); this.scene.add(sp);
    const light = addLight(start.x, start.y, start.z, 0x5aff9a, 2.5, 7, 0, 4); light.dynamic = true;
    this.projs.push({ kind: 'orb', pos: start, vel, sp, light, life: 3.2, dmg: 9, friendly: false });
    this.audio.play('shade', { vol: 0.5 });
  }
  updateProjectiles(dt) {
    const P = this.player;
    for (let i = this.projs.length - 1; i >= 0; i--) {
      const p = this.projs[i];
      p.life -= dt;
      if (p.friendly && p.target) {
        const tp = p.target.pos;
        _v.subVectors(tp, p.pos).normalize().multiplyScalar(p.vel.length());
        p.vel.lerp(_v, 1 - Math.exp(-(p.kind === 'fire' ? 5 : 9) * dt));
      } else if (!p.friendly) {
        _v.set(P.pos.x, P.pos.y + 1.1, P.pos.z).sub(p.pos).normalize().multiplyScalar(10);
        p.vel.lerp(_v, 1 - Math.exp(-1.2 * dt));
      }
      p.pos.addScaledVector(p.vel, dt);
      p.sp.position.copy(p.pos);
      Object.assign(p.light, { x: p.pos.x, y: p.pos.y, z: p.pos.z });
      const E = this.engine;
      if (p.kind === 'fire') E.sparks.emit(p.pos.x, p.pos.y, p.pos.z, (Math.random() - 0.5), 0.5, (Math.random() - 0.5), 0.45, 0.6, 1, 0.5, 0.15, { grow: -0.8 });
      else if (p.kind === 'bolt') E.sparks.emit(p.pos.x, p.pos.y, p.pos.z, 0, 0, 0, 0.3, 0.3, 0.5, 0.8, 1, { grow: -0.6 });
      else E.sparks.emit(p.pos.x, p.pos.y, p.pos.z, 0, 0.2, 0, 0.5, 0.35, 0.4, 1, 0.6, { grow: -0.5 });
      let hit = false;
      const ground = p.pos.y < -60 ? CAVE.y : heightAt(p.pos.x, p.pos.z);
      if (p.friendly) {
        for (const t of this.targets()) {
          if (p.pos.distanceTo(t.pos) < t.r + (p.kind === 'fire' ? 0.4 : 0.2)) { hit = true; break; }
        }
      } else if (p.pos.distanceTo(_v.set(P.pos.x, P.pos.y + 1.0, P.pos.z)) < 0.8) { hit = true; this.damagePlayer(p.dmg); }
      if (!(p.target && p.target.crystal) && p.pos.y < ground + 0.1 && !surfaceAt(p.pos.x, p.pos.z, p.pos.y + 2)) hit = true;
      if (hit || p.life <= 0) {
        if (p.friendly) this.explode(p);
        else E.sparks.burst(p.pos.x, p.pos.y, p.pos.z, 14, 3, 0.5, 0.3, 0.4, 1, 0.6);
        this.scene.remove(p.sp);
        const li = W.lights.indexOf(p.light); if (li >= 0) W.lights.splice(li, 1); p.light.on = false; p.light.intensity = 0;
        this.projs.splice(i, 1);
      }
    }
  }
  explode(p) {
    const E = this.engine, fire = p.kind === 'fire';
    if (fire) {
      E.sparks.burst(p.pos.x, p.pos.y, p.pos.z, 70, 7, 0.9, 0.55, 1, 0.55, 0.15, { up: 1.5, grav: 3 });
      E.smoke.burst(p.pos.x, p.pos.y, p.pos.z, 12, 2, 2, 1.4, 0.2, 0.12, 0.1, { grow: 2, alpha: 0.6 });
      this.cam.shake = Math.max(this.cam.shake, 0.35);
      this.audio.play('hit', { vol: 1.2 });
    } else E.sparks.burst(p.pos.x, p.pos.y, p.pos.z, 18, 4, 0.45, 0.3, 0.6, 0.85, 1);
    const R = fire ? 4.2 : 0;
    for (const t of this.targets()) {
      const d = p.pos.distanceTo(t.pos);
      if (d < t.r + 0.6 + R) {
        const dmg = Math.round(p.dmg * (fire ? clamp(1.25 - d / (R * 1.6), 0.4, 1) : 1) * (0.9 + Math.random() * 0.2));
        if (t.crystal) this.hitCrystal(t.crystal, dmg);
        else this.hitEnemy(t.ent, dmg, p.vel);
        if (!fire) break;
      }
    }
  }
  screen(pos) {
    _v.copy(pos).project(this.camera);
    if (_v.z > 1) return null;
    return { x: (_v.x + 1) / 2 * innerWidth, y: (1 - _v.y) / 2 * innerHeight };
  }
  damagePlayer(n, force) {
    const P = this.player, S = this.S;
    if ((P.inv > 0 && !force) || this.mode === 'dead') {
      if (P.roll && !force && (this._dodgeT || 0) <= 0) {
        this._dodgeT = 0.5;
        const sc = this.screen(_v2.set(P.pos.x, P.pos.y + 2, P.pos.z)); if (sc) this.ui.dmg(sc.x, sc.y, 'Esquive !', 'miss');
      }
      return;
    }
    this.hitStop = Math.max(this.hitStop || 0, 0.05);
    S.hp -= n; P.inv = 0.6; P.lastHit = 0;
    P.char.hit();
    this.audio.play('hurt');
    this.cam.shake = Math.max(this.cam.shake, 0.4);
    this.engine.post.grade.uHurt.value = 0.7;
    const s = this.screen(_v2.set(P.pos.x, P.pos.y + 2, P.pos.z)); if (s) this.ui.dmg(s.x, s.y, '-' + Math.round(n), 'bad');
    if (S.hp <= 0) { S.hp = 0; this.die(); }
    else if (S.hp < S.maxHp * 0.45 && S.potions > 0) this.tip('potion', { touch: 'Vie basse : touchez la fiole pour boire une potion de soin.', kbm: 'Vie basse : appuyez sur R pour boire une potion de soin.', pad: 'Vie basse : bouton RB pour boire une potion de soin.' });
    this.ui.stats(S);
  }
  die() {
    this.mode = 'dead';
    this.input.releaseLock();
    this.audio.play('die');
    this.after(0.9, () => this.ui.death(true, this.bossActive ? 'Le Colosse vous a terrassé… Sire Aldric vous relève au hameau.' : 'Les lanternes de Brumeval vous ramènent à la vie.'));
  }
  async revive() {
    this.ui.death(false);
    await this.ui.fade(true);
    const S = this.S, P = this.player, A = this.A;
    const spots = [A.well, A.lhDoor, A.aldric.clone().add(V(2, 0, 2)), A.zephyrin.clone().add(V(-2.5, 0, 1)), A.gate.clone().add(V(0, 0, 8))];
    let best = spots[0], bd = 1e9;
    for (const s of spots) { const d = s.distanceTo(P.pos); if (d < bd) { bd = d; best = s; } }
    if (this.bossActive) { best = A.aldric.clone().add(V(2, 0, 2)); this.resetBoss(false); }
    if (P.inCave) { this.setCave(false); best = A.cave.clone().add(V(-4.5, 0, 0)); }
    P.pos.copy(best); P.pos.y = this.groundAt(best.x, best.z, best.y + 2); P.vel.set(0, 0, 0); P.onTop = false;
    S.hp = S.maxHp; S.mp = S.maxMp;
    S.gold = Math.floor(S.gold * 0.9);
    for (const e of this.enemies) if (e.alive && e.state !== 'idle') { e.state = 'idle'; }
    this.mode = 'play';
    this.ui.stats(S);
    this.ui.fade(false);
  }
  // astuce affichée une seule fois, selon l'appareil utilisé
  tip(id, t) {
    const f = this.S.flags.tips || (this.S.flags.tips = {});
    if (f[id]) return;
    f[id] = 1;
    const dev = this.input.lastDevice === 'pad' ? 'pad' : this.touch && this.input.lastDevice !== 'kbm' ? 'touch' : 'kbm';
    this.ui.toast(`<b>Astuce</b> · ${t[dev]}`, 8);
  }
  gainXP(n) {
    const S = this.S;
    S.xp += n;
    while (S.xp >= S.lvl * 60) {
      S.xp -= S.lvl * 60; S.lvl++;
      this.recalc(); S.hp = S.maxHp; S.mp = S.maxMp;
      this.ui.banner(`Niveau ${S.lvl}`, 'Vie et magie augmentées');
      this.audio.play('levelup');
      const P = this.player.pos;
      this.engine.sparks.burst(P.x, P.y + 1, P.z, 60, 4, 1.6, 0.3, 1, 0.85, 0.4, { up: 3 });
    }
    this.ui.stats(S);
  }
  addGold(n) { if (this.S.flags.lucky && n > 0) n = Math.round(n * 1.25); this.S.gold += n; this.audio.play('coin'); this.ui.stats(this.S); }
  useItem(kind) {
    const S = this.S;
    if (kind === 'potion') {
      if (S.potions <= 0) { this.ui.toast('Plus de potions de soin. Gaspard en vend à la forge.'); return; }
      if (S.hp >= S.maxHp) { this.ui.toast('Vous êtes déjà en pleine forme.'); return; }
      S.potions--; S.hp = Math.min(S.maxHp, S.hp + 60);
    } else {
      if (S.ethers <= 0) { this.ui.toast('Plus d’éther bleu.'); return; }
      S.ethers--; S.mp = Math.min(S.maxMp, S.mp + 60);
    }
    this.audio.play('potion');
    const P = this.player.pos;
    this.engine.sparks.burst(P.x, P.y + 1, P.z, 30, 2, 1.2, 0.25, kind === 'potion' ? 1 : 0.4, kind === 'potion' ? 0.4 : 0.6, kind === 'potion' ? 0.5 : 1, { up: 2 });
    this.ui.stats(S);
  }
  buy(id) {
    const S = this.S, it = (SHOPS[this.shopKind] || SHOPS.gaspard).find((x) => x.id === id);
    if (!it) return;
    const lvl = id === 'staff' ? S.staffLvl : id === 'charm' ? S.charmLvl : id === 'lucky' ? (S.flags.lucky ? 1 : 0) : 0;
    if (it.max && lvl >= it.max) return;
    const price = it.price * (it.max ? lvl + 1 : 1);
    if (S.gold < price) { this.ui.toast('Pas assez d’or.'); return; }
    S.gold -= price;
    if (id === 'potion') S.potions++;
    else if (id === 'potion2') S.potions += 2;
    else if (id === 'lucky') S.flags.lucky = true;
    else if (id === 'ether') S.ethers++;
    else if (id === 'staff') S.staffLvl++;
    else if (id === 'charm') { S.charmLvl++; this.recalc(); S.hp = S.maxHp; }
    this.audio.play('coin');
    this.ui.toast(`Acheté : <b>${it.name}</b>`);
    this.ui.stats(S); this.save();
  }

  // ================= ENNEMIS =================
  buildEnemies() {
    const A = this.A;
    this.enemies = [];
    this.spawns = [
      { kind: 'shade', c: A.cemetery, r: 10, n: 3, every: 10 },
      { kind: 'shade', c: V(L.RUINS.x, 0, L.RUINS.z), r: 16, n: 4, every: 40 },
      { kind: 'wisp', c: V(20, 0, 145), r: 35, n: 3, every: 45 },
      { kind: 'wisp', c: V(-60, 0, 185), r: 22, n: 2, every: 45 },
      { kind: 'wisp', c: V(-130, 0, L.riverZ(-130)), r: 18, n: 2, every: 50 },
      { kind: 'shade', c: V(-92, 0, 2), r: 14, n: 2, every: 50 },
      { kind: 'wisp', c: V(110, 0, -20), r: 18, n: 2, every: 60 },
      { kind: 'wisp', c: V(CAVE.x + 2, CAVE.y, CAVE.z), r: 11, n: 3, every: 70, color: 0xa47aff },
    ];
    for (const sp of this.spawns) for (let i = 0; i < sp.n; i++) this.enemies.push(this.makeEnemy(sp.kind, sp));
  }
  makeEnemy(kind, sp, elite = false) {
    const o = kind === 'shade' ? new Shade(elite) : new Wisp(sp.color || 0x6affd0);
    this.scene.add(o.root);
    const e = { kind, o, sp, elite, alive: false, active: false, pos: o.root.position, aim: V(), r: kind === 'shade' ? (elite ? 1.3 : 0.85) : 0.6, hp: 0, max: 0, state: 'idle', t: 0, cd: 0, respawn: Math.random() * 2, home: V(), wander: V(), hitT: 0 };
    o.root.visible = false;
    return e;
  }
  // choisit un point d'apparition hors de vue immédiate du héros
  spawnEnemy(e, force = false) {
    const sp = e.sp, P = this.player.pos;
    for (let k = 0; k < 8; k++) {
      const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random()) * sp.r;
      const x = sp.c.x + Math.cos(a) * r, z = sp.c.z + Math.sin(a) * r;
      if (!force && Math.hypot(x - P.x, z - P.z) < 15) continue;
      const ly = sp.c.y + 2;
      e.home.set(x, 0, z); collide(e.home, 0.9, this.groundAt(x, z, ly) + 0.6); e.home.y = this.groundAt(e.home.x, e.home.z, ly);
      e.pos.copy(e.home); e.wander.copy(e.home);
      const lv = 1 + (this.S.lvl - 1) * 0.18;
      e.max = Math.round((e.kind === 'shade' ? (e.elite ? 260 : 42) : 28) * lv); e.hp = e.max;
      e.alive = true; e.state = 'idle'; e.o.root.visible = true; e.o.root.scale.setScalar(e.elite ? 1.6 : 1); e.dying = 0; e.cd = 1;
      if (e.pos.distanceTo(P) < 60) {
        const c = e.kind === 'shade' ? [0.5, 0.3, 0.9] : [0.3, 0.9, 0.7];
        this.engine.smoke.burst(e.pos.x, e.pos.y + 0.6, e.pos.z, 14, 1.2, 1.6, 1.2, 0.08, 0.05, 0.14, { up: 1.2, grow: 1.4, alpha: 0.8 });
        this.engine.sparks.burst(e.pos.x, e.pos.y + 1, e.pos.z, 18, 2.5, 0.8, 0.25, c[0], c[1], c[2], { up: 1.5 });
      }
      return true;
    }
    return false;
  }
  spawnGuardian() {
    const A = this.A;
    const sp = { c: A.altar.clone().add(V(4, 0, 3)), r: 1, n: 1, every: 1e9 };
    const e = this.makeEnemy('shade', sp, true);
    e.guardian = true;
    this.enemies.push(e);
    this.spawnEnemy(e, true);
    e.state = 'chase';
    this.ui.toast('<b>Le Gardien des Ruines</b> surgit des ténèbres !', 5);
    this.audio.play('roar', { vol: 0.5 });
  }
  hitEnemy(e, dmg, dir) {
    if (!e.alive || e.dying) return;
    e.hp -= dmg; e.hitT = 0.15;
    if (e.state === 'idle') e.state = 'chase';
    const s = this.screen(_v2.copy(e.aim).add(V(0, 0.6, 0)));
    if (s) this.ui.dmg(s.x, s.y, String(dmg), dmg > 40 ? 'big' : '');
    this.audio.play('hit', { vol: 0.8 });
    if (dir && !e.elite) { _v.copy(dir).setY(0).normalize(); e.pos.addScaledVector(_v, e.kind === 'wisp' ? 1.2 : 0.7); }
    if (e.hp <= 0) this.killEnemy(e);
  }
  killEnemy(e) {
    e.dying = 0.5; e.alive = false;
    this.hitStop = Math.max(this.hitStop || 0, e.elite ? 0.12 : 0.05);
    const S = this.S;
    const c = e.kind === 'shade' ? [0.6, 0.4, 1] : [0.4, 1, 0.7];
    this.engine.sparks.burst(e.aim.x, e.aim.y, e.aim.z, e.elite ? 90 : 40, 4, 1.4, 0.4, c[0], c[1], c[2], { up: 2 });
    this.engine.smoke.burst(e.aim.x, e.aim.y, e.aim.z, 10, 1.5, 2, 1, 0.1, 0.06, 0.18, { grow: 1.5, alpha: 0.8 });
    this.audio.play('die', { vol: 0.8 });
    this.gainXP(e.elite ? 80 : e.kind === 'shade' ? 16 : 12);
    const g = e.elite ? 60 : 3 + Math.floor(Math.random() * 6);
    this.addGold(g);
    if (e.kind === 'shade' && S.quests.shades && !S.quests.shades.done) {
      S.flags.shadeKills = (S.flags.shadeKills || 0) + 1;
      if (S.flags.shadeKills >= 6 && S.quests.shades.step === 0) { S.quests.shades.step = 1; this.ui.toast('Six Ombres dissipées ! Retournez voir Sire Aldric.', 6); this.audio.play('quest'); }
    }
    if (e.guardian) { S.flags.guardian = true; this.ui.banner('Gardien vaincu', 'La braise est à vous'); }
    e.respawn = e.sp.every;
  }
  updateEnemies(dt) {
    const P = this.player, sim = this.mode === 'play' && !this.cutscene;
    let bars = 0;
    for (const e of this.enemies) {
      const d = e.pos.distanceTo(P.pos);
      e.active = d < 85;
      if (!e.alive) {
        if (e.dying > 0) { e.dying -= dt; e.o.root.scale.setScalar(Math.max(0.01, e.dying * 2) * (e.elite ? 1.6 : 1)); e.o.root.position.y += dt * 1.5; if (e.dying <= 0) e.o.root.visible = false; continue; }
        if (e.guardian) continue;
        e.respawn -= dt;
        if (e.respawn <= 0 && e.sp.c.distanceTo(P.pos) < 140 && !this.spawnEnemy(e)) e.respawn = 2;
        continue;
      }
      e.o.root.visible = e.active;
      if (!e.active) continue;
      const ground = this.groundAt(e.pos.x, e.pos.z, e.pos.y + 2);
      const toP = _v.set(P.pos.x - e.pos.x, 0, P.pos.z - e.pos.z), dl = toP.length();
      let attacking = false;
      if (sim && this.mode !== 'dead') {
        e.t -= dt; e.cd -= dt;
        const homeD = e.pos.distanceTo(e.home);
        if (e.state === 'idle') {
          if (dl < (e.kind === 'wisp' ? 20 : 15) && !P.onTop) {
            e.state = 'chase'; if (e.kind === 'shade') this.audio.play('shade', { vol: 0.6 });
            this.tip('attack', { touch: 'Touchez le gros bouton éclair pour lancer un Trait d’Astre : il vise tout seul.', kbm: 'Clic gauche ou F : Trait d’Astre. Il vise tout seul l’ennemi le plus proche.', pad: 'Bouton X : Trait d’Astre. Il vise tout seul l’ennemi le plus proche.' });
          }
          if (e.t <= 0) { e.t = 2 + Math.random() * 3; const a = Math.random() * 6.28; e.wander.set(e.home.x + Math.cos(a) * 5, 0, e.home.z + Math.sin(a) * 5); }
          const wx = e.wander.x - e.pos.x, wz = e.wander.z - e.pos.z, wl = Math.hypot(wx, wz);
          if (wl > 0.5) { e.pos.x += wx / wl * 1.0 * dt; e.pos.z += wz / wl * 1.0 * dt; faceTowards(e.o.root, Math.atan2(wx, wz), dt, 3); }
        } else if (e.state === 'chase') {
          if (homeD > 38 || P.onTop || dl > 30) { e.state = 'return'; }
          else if (e.kind === 'shade') {
            faceTowards(e.o.root, Math.atan2(toP.x, toP.z), dt, 8);
            if (dl > 1.7) { const sp = e.elite ? 3.9 : 3.3; e.pos.x += toP.x / dl * sp * dt; e.pos.z += toP.z / dl * sp * dt; }
            else if (e.cd <= 0) {
              e.state = 'windup'; e.t = e.elite ? 0.65 : 0.55;
              this.tip('dodge', { touch: 'L’Ombre va frapper : touchez le bouton » pour esquiver !', kbm: 'L’Ombre va frapper : appuyez sur C pour esquiver !', pad: 'L’Ombre va frapper : gâchette LT pour esquiver !' });
            }
          } else {
            faceTowards(e.o.root, Math.atan2(toP.x, toP.z), dt, 6);
            const want = dl > 12 ? 1 : dl < 6 ? -1 : 0;
            const side = Math.sin(this.engine.time * 0.7 + e.home.x);
            e.pos.x += (toP.x / dl * want * 3 + (-toP.z / dl) * side * 2) * dt;
            e.pos.z += (toP.z / dl * want * 3 + (toP.x / dl) * side * 2) * dt;
            if (e.cd <= 0 && dl < 22) { e.cd = 2.4 + Math.random(); this.enemyShoot(e); }
          }
        } else if (e.state === 'windup') {
          attacking = true;
          faceTowards(e.o.root, Math.atan2(toP.x, toP.z), dt, 10);
          if (e.t <= 0) {
            if (dl < (e.elite ? 3.0 : 2.4)) this.damagePlayer(e.elite ? 22 : 12);
            this.engine.sparks.burst(e.aim.x + toP.x / dl, e.aim.y, e.aim.z + toP.z / dl, 12, 3, 0.4, 0.3, 0.6, 0.4, 1);
            e.state = 'chase'; e.cd = e.elite ? 1.1 : 1.3;
          }
        } else if (e.state === 'return') {
          const hx = e.home.x - e.pos.x, hz = e.home.z - e.pos.z, hl = Math.hypot(hx, hz);
          if (hl < 1) e.state = 'idle';
          else { e.pos.x += hx / hl * 3.5 * dt; e.pos.z += hz / hl * 3.5 * dt; faceTowards(e.o.root, Math.atan2(hx, hz), dt, 5); }
          e.hp = Math.min(e.max, e.hp + dt * 10);
          if (dl < 8) e.state = 'chase';
        }
        collide(e.pos, e.r * 0.6, ground + 0.6);
      }
      e.pos.y = damp(e.pos.y, this.groundAt(e.pos.x, e.pos.z, e.pos.y + 2) + (e.kind === 'wisp' ? 2.2 + Math.sin(this.engine.time * 2 + e.home.z) * 0.4 : 0), 8, dt);
      e.o.update(dt, attacking);
      if (e.kind === 'shade' && d < 45 && Math.random() < dt * (e.elite ? 16 : 9)) {
        const sc = e.elite ? 1.6 : 1;
        this.engine.smoke.emit(e.pos.x + (Math.random() - 0.5) * 0.6 * sc, e.pos.y + 0.35 * sc, e.pos.z + (Math.random() - 0.5) * 0.6 * sc, 0, 0.5, 0, 1.4, 0.7 * sc, 0.05, 0.03, 0.09, { grow: 0.9, alpha: 0.55, drag: 0.5 });
      }
      if (e.hitT > 0) { e.hitT -= dt; e.o.root.scale.setScalar((e.elite ? 1.6 : 1) * (1 + e.hitT)); }
      e.aim.set(e.pos.x, e.pos.y + (e.kind === 'shade' ? 1.25 * (e.elite ? 1.6 : 1) : 0), e.pos.z);
      // barres de vie
      if (e.hp < e.max && d < 28 && bars < this.hpBars.length) {
        const s = this.screen(_v2.copy(e.aim).add(V(0, e.kind === 'shade' ? 1.1 * (e.elite ? 1.6 : 1) : 0.7, 0)));
        if (s) { const b = this.hpBars[bars++]; b.d.style.display = 'block'; b.d.style.left = s.x + 'px'; b.d.style.top = s.y + 'px'; b.f.style.width = (e.hp / e.max * 100) + '%'; }
      }
    }
    for (let i = bars; i < this.hpBars.length; i++) this.hpBars[i].d.style.display = 'none';
  }

  // ================= BOSS =================
  buildBoss() {
    const col = new Colossus();
    const C = L.COLOSSUS, A = L.ARENA;
    col.root.position.set(C.x, heightAt(C.x, C.z) - 1, C.z);
    col.root.rotation.y = Math.atan2(A.x - C.x, A.z - C.z);
    this.scene.add(col.root);
    this.colossus = col;
    this.bossActive = false;
    this.arena = V(A.x, heightAt(A.x, A.z), A.z);
    {
      const M = this.engine.M, ring = new THREE.Group(), toC = Math.atan2(C.x - A.x, C.z - A.z);
      const stones = [], caps = [];
      for (let i = 0; i < 16; i++) {
        const a = toC + (i + 0.5) / 16 * Math.PI * 2;
        const da = Math.abs(wrapAngle(a - toC));
        if (da < 0.45 || Math.abs(wrapAngle(a - toC - Math.PI)) < 0.3) continue; // ouvertures : Colosse et chemin du hameau
        const r = 19.5, x = A.x + Math.sin(a) * r, z = A.z + Math.cos(a) * r, y = heightAt(x, z) - 0.3;
        const h = 3.2 + ((i * 7) % 5) * 0.45;
        const g = boxGeo(1.3, h, 0.8, { tile: 1.6 }); g.rotateZ(((i * 5) % 7 - 3) * 0.03); g.rotateY(a); g.translate(x, y, z);
        stones.push(g);
        if (i % 4 === 1) { const cp = boxGeo(3.2, 0.6, 0.9, { tile: 1.6 }); cp.rotateY(a + Math.PI / 2); cp.translate(x, y + h, z); caps.push(cp); }
        addCircle(x, z, 0.75);
      }
      for (const g of [...stones, ...caps]) { const m = new THREE.Mesh(g, M.hamlet); m.castShadow = true; m.receiveShadow = true; ring.add(m); }
      for (let i = 0; i < 4; i++) {
        const a = toC + Math.PI / 4 + i * Math.PI / 2, x = A.x + Math.sin(a) * 15, z = A.z + Math.cos(a) * 15, y = heightAt(x, z);
        const b = new THREE.Mesh(cylGeo(0.45, 0.18, 1.2, 8), M.iron); b.position.set(x, y, z); ring.add(b);
        const l = addLight(x, y + 1.8, z, 0x9a6aff, 5, 11, 0.45, 1.6);
        W.fires.push({ x, y: y + 1.25, z, kind: 'purple', light: l });
        addCircle(x, z, 0.5);
      }
      this.scene.add(ring);
    }
    this.crystalMax = [480, 360, 360];
    const eyesL = addLight(C.x, col.root.position.y + 8, C.z, 0x5aa0ff, 6, 30, 0.1, 4);
    this.bossLight = eyesL;
  }
  resetBoss(dead) {
    const col = this.colossus;
    if (!col) return;
    this.bossActive = false;
    col.state = dead ? 'dead' : 'dormant';
    col.slam = null; col.aim = 0;
    col.crystals.forEach((c, i) => { c.alive = !dead; c.hp = this.crystalMax[i]; c.mesh.visible = !dead; });
    if (!dead && this.S && this.S.boss !== 'dead') this.S.boss = 'dormant';
    for (const e of this.enemies) if (e.bossAdd && e.alive) { e.alive = false; e.o.root.visible = false; }
    this.ui.boss(false);
    if (this.boss && this.boss.strikes) this.boss.strikes.length = 0;
  }
  async startBoss() {
    const col = this.colossus;
    this.bossActive = true; this.cutscene = true;
    this.boss = { t: 0, next: 4, strikes: [], phase2: false, adds: 0 };
    col.crystals.forEach((c, i) => { c.alive = true; c.hp = this.crystalMax[i]; c.mesh.visible = true; });
    col.state = 'rising';
    this.audio.setMood('boss');
    this.audio.play('roar');
    this.ui.banner('Le Colosse Foudrepierre', 's’éveille…');
    this.cam.shake = 1.2;
    this.engine.flash = 0.5;
    const P = this.player, cp = col.root.position;
    this.cam.yaw = Math.atan2(P.pos.x - cp.x, P.pos.z - cp.z); this.cam.pitch = 0.05; this.cam.idle = 2;
    for (let i = 0; i < 6; i++) this.after(i * 0.5, () => { if (this.bossActive) { this.cam.shake = 1; this.dust(this.colossus.root.position, 14, 10); } });
    this.after(3.6, () => { if (!this.bossActive) return; col.state = 'fight'; this.cutscene = false; this.ui.boss(true, 1); this.ui.toast('Visez les <b>cristaux bleus</b> : sur son front et sur ses mains ! Esquivez ses mains et ses éclairs.', 7); });
  }
  dust(p, n, r) {
    for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, rr = Math.random() * r; this.engine.smoke.emit(p.x + Math.cos(a) * rr, this.groundAt(p.x + Math.cos(a) * rr, p.z + Math.sin(a) * rr) + 0.5, p.z + Math.sin(a) * rr, 0, 1.5 + Math.random(), 0, 2.5, 2.2, 0.32, 0.3, 0.38, { grow: 2.5, alpha: 0.8, drag: 0.6 }); }
  }
  hitCrystal(c, dmg) {
    if (!c.alive || this.colossus.state !== 'fight') return;
    c.hp -= dmg;
    const s = this.screen(c.wp); if (s) this.ui.dmg(s.x, s.y, String(dmg), 'big');
    this.audio.play('crit', { vol: 0.7 });
    this.engine.sparks.burst(c.wp.x, c.wp.y, c.wp.z, 16, 5, 0.6, 0.35, 0.6, 0.9, 1);
    if (c.hp <= 0) {
      c.alive = false; c.mesh.visible = false;
      this.hitStop = 0.14;
      this.engine.sparks.burst(c.wp.x, c.wp.y, c.wp.z, 120, 9, 1.6, 0.5, 0.6, 0.9, 1, { up: 1 });
      this.audio.play('crystal'); this.audio.play('roar', { vol: 0.7 });
      this.cam.shake = 0.9; this.engine.post.grade.uFlash.value = 0.4;
      this.boss.next = Math.max(this.boss.next, 2.5);
      const alive = this.colossus.crystals.filter((q) => q.alive).length;
      if (alive === 0) this.bossDefeated();
      else this.ui.toast(`Cristal brisé ! Encore ${alive}.`);
    }
    this.updateBossBar();
  }
  updateBossBar() {
    const cs = this.colossus.crystals;
    const cur = cs.reduce((s, c, i) => s + Math.max(0, c.alive ? c.hp : 0), 0), max = this.crystalMax.reduce((a, b) => a + b, 0);
    this.ui.boss(this.bossActive, cur / max);
  }
  async bossDefeated() {
    const col = this.colossus, S = this.S;
    col.state = 'dead'; col.slam = null;
    this.bossActive = false;
    S.boss = 'dead';
    if (S.quests.main4) S.quests.main4.done = true;
    this.ui.boss(false);
    this.audio.play('thunder'); this.audio.setMood('victory');
    this.engine.post.grade.uFlash.value = 1;
    this.cam.shake = 1.4;
    for (const e of this.enemies) if (e.bossAdd && e.alive) this.killEnemy(e);
    this.boss.strikes.length = 0;
    this.gainXP(250); this.addGold(150);
    this.ui.banner('Victoire !', 'Le Colosse Foudrepierre se rendort');
    this.calmSky = true;
    store.set(GKEY, this.snapshot());
    this.after(6.5, () => { this.mode = 'ending'; this.input.releaseLock(); this.ui.el.banner.classList.remove('on'); this.ui.ending(true); });
  }
  updateBoss(dt) {
    const col = this.colossus, P = this.player, S = this.S;
    _v3.set(P.pos.x, P.pos.y + 1.5, P.pos.z);
    col.update(dt, this.bossActive ? _v3 : null);
    Object.assign(this.bossLight, { intensity: col.state === 'dormant' ? 1.5 : col.state === 'dead' ? 0 : 7 });
    if (this.calmSky) { const u = this.engine.sky.uniforms.uCalm; u.value = Math.min(1, u.value + dt * 0.2); }
    // déclenchement
    const q = S.quests.main4;
    if (!this.bossActive && S.boss !== 'dead' && q && q.step === 1 && this.mode === 'play' && P.pos.distanceTo(this.arena) < 24) this.startBoss();
    if (!this.bossActive || this.cutscene || this.mode !== 'play') return;
    if (P.pos.distanceTo(this.arena) > 70) { this.resetBoss(false); this.audio.setMood('dark'); this.ui.toast('Le Colosse retombe dans sa torpeur…'); return; }
    const B = this.boss;
    B.t += dt;
    const alive = col.crystals.filter((c) => c.alive).length;
    const fast = alive <= 1;
    // frappe en cours
    if (col.slam) {
      const sl = col.slam; sl.t += dt;
      if (sl.t < 1.2) { col.slamPoint(sl.side, sl.p); sl.p.y = this.groundAt(sl.p.x, sl.p.z); sl.ring.g.position.set(sl.p.x, sl.p.y + 0.15, sl.p.z); }
      if (!sl.hit && sl.t >= 1.45) {
        sl.hit = true;
        this.audio.play('slam'); this.cam.shake = 1.1;
        this.dust(sl.p, 26, 6);
        this.engine.sparks.burst(sl.p.x, sl.p.y + 0.5, sl.p.z, 50, 8, 0.8, 0.35, 0.4, 0.7, 1, { flat: true });
        if (P.pos.distanceTo(sl.p) < 5.8 && P.pos.y < sl.p.y + 2.2) this.damagePlayer(28);
      }
      if (sl.t >= 2.9) { col.slam = null; col.aim = 0; }
    }
    // éclairs
    for (let i = B.strikes.length - 1; i >= 0; i--) {
      const s = B.strikes[i]; s.t -= dt;
      if (s.t <= 0) {
        const bm = this.boltMeshes.find((b) => !b.m.visible) || this.boltMeshes[0];
        bm.m.position.set(s.p.x, s.p.y, s.p.z); bm.m.rotation.y = Math.random() * 6; bm.m.visible = true; bm.t = 0.3; bm.m.material.opacity = 1;
        this.engine.flash = Math.max(this.engine.flash, 0.3); this.engine.post.grade.uFlash.value = Math.max(this.engine.post.grade.uFlash.value, 0.08);
        this.audio.play('thunder', { vol: 0.6 });
        this.engine.sparks.burst(s.p.x, s.p.y + 0.3, s.p.z, 40, 7, 0.6, 0.35, 0.6, 0.8, 1, { up: 2 });
        if (Math.hypot(P.pos.x - s.p.x, P.pos.z - s.p.z) < 2.7) this.damagePlayer(22);
        B.strikes.splice(i, 1);
      }
    }
    // choix de l'attaque
    B.next -= dt;
    if (B.next <= 0 && !col.slam) {
      B.next = fast ? 2.3 : 3.2;
      const r = Math.random();
      if (alive < 3 && B.adds < (3 - alive) * 2 && r < 0.25) {
        for (let k = 0; k < 2; k++) {
          const a = Math.random() * 6.28, sp = { c: this.arena.clone().add(V(Math.cos(a) * 14, 0, Math.sin(a) * 14)), r: 3, n: 1, every: 1e9 };
          const e = this.makeEnemy('shade', sp); e.bossAdd = true; this.enemies.push(e); this.spawnEnemy(e, true); e.state = 'chase';
          this.engine.sparks.burst(sp.c.x, sp.c.y + 1, sp.c.z, 30, 3, 1, 0.4, 0.6, 0.4, 1);
          B.adds++;
        }
        this.ui.toast('Le Colosse appelle les Ombres !');
      } else if (r < 0.62) {
        // frappe : la main la plus proche du héros
        col.rise.updateMatrixWorld(true);
        const lp = col.rise.worldToLocal(_v.copy(P.pos));
        const side = lp.x >= 0 ? 1 : -1;
        col.aim = -side * Math.atan2(8, 12.9);
        const p = col.slamPoint(side, V());
        col.slam = { side, t: 0, p, hit: false, ring: this.showRing(p.x, this.groundAt(p.x, p.z), p.z, 5.8, 1.45, 0xff6a3a) };
        this.audio.play('roar', { vol: 0.35 });
      } else {
        const n = fast ? 5 : 3;
        for (let k = 0; k < n; k++) {
          const a = Math.random() * 6.28, rr = k === 0 ? 0 : 2.5 + Math.random() * 5;
          const x = P.pos.x + Math.cos(a) * rr, z = P.pos.z + Math.sin(a) * rr, y = this.groundAt(x, z);
          const delay = 1.1 + k * 0.18;
          this.showRing(x, y, z, 2.7, delay, 0x6ab8ff);
          B.strikes.push({ p: V(x, y, z), t: delay });
        }
      }
    }
  }

  // ================= FÊTE DE LA VICTOIRE =================
  buildFestival() {
    // lanternes célestes : un seul nuage de points animé dans le shader
    const N = 110, pos = new Float32Array(N * 3), ph = new Float32Array(N);
    for (let i = 0; i < N; i++) { pos[i * 3] = -48 + Math.random() * 96; pos[i * 3 + 1] = L.VILLAGE_Y + 1.5; pos[i * 3 + 2] = -75 + Math.random() * 120; ph[i] = Math.random(); }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('phase', new THREE.BufferAttribute(ph, 1));
    const mat = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uScale: { value: 600 }, uOn: { value: 0 } },
      vertexShader: `attribute float phase; uniform float uTime, uScale, uOn; varying float vA, vF;
        void main(){
          float k = fract(uTime * 0.012 + phase);
          vec3 p = position; p.y += k * 100.0;
          p.x += sin(uTime * 0.4 + phase * 20.0) * 2.5 * k; p.z += cos(uTime * 0.33 + phase * 13.0) * 2.5 * k;
          vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
          vF = 0.8 + 0.2 * sin(uTime * 7.0 + phase * 50.0);
          vA = uOn * smoothstep(0.0, 0.05, k) * (1.0 - smoothstep(0.7, 1.0, k));
          gl_PointSize = clamp(2.1 * uScale / max(-mv.z, 1.0), 0.0, 64.0);
        }`,
      fragmentShader: `varying float vA, vF;
        void main(){
          vec2 q = gl_PointCoord - 0.5;
          float body = smoothstep(0.24, 0.16, max(abs(q.x) * 1.3, abs(q.y + 0.04)));
          float glow = smoothstep(0.5, 0.0, length(q));
          vec3 c = vec3(1.0, 0.6, 0.22) * (body * 1.7 + glow * glow * 1.1) * vF;
          gl_FragColor = vec4(c, (body + glow * 0.5) * vA);
        }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const pts = new THREE.Points(g, mat); pts.frustumCulled = false; pts.visible = false; pts.renderOrder = 6;
    this.scene.add(pts);
    this.fest = { pts, mat, fwT: 1.5 };
    this.rockets = [];
  }
  launchFirework() {
    // au-dessus de la citadelle (visible au bout de la grand-rue) ou du village, assez bas pour être vus du sol
    const castle = Math.random() < 0.6;
    const x = castle ? -40 + Math.random() * 80 : -40 + Math.random() * 80, z = castle ? -200 + Math.random() * 80 : -70 + Math.random() * 70;
    const cols = [[1, 0.72, 0.28], [0.45, 0.72, 1], [1, 0.42, 0.78], [0.5, 1, 0.62], [0.8, 0.55, 1]];
    this.rockets.push({ x, z, y: castle ? 16 : L.VILLAGE_Y + 2, y1: castle ? 46 + Math.random() * 22 : 30 + Math.random() * 16, vy: 34, col: cols[Math.floor(Math.random() * cols.length)], col2: cols[Math.floor(Math.random() * cols.length)] });
    const d = Math.hypot(x - this.player.pos.x, z - this.player.pos.z);
    if (d < 160) this.audio.play('fwLaunch', { vol: Math.max(0.15, 1 - d / 160) });
  }
  updateFestival(dt) {
    const F = this.fest, u = F.mat.uniforms, on = !!(this.S && this.S.boss === 'dead');
    u.uOn.value = damp(u.uOn.value, on ? 1 : 0, 0.6, dt);
    u.uTime.value = this.engine.time;
    u.uScale.value = (this.engine.viewH || 720) / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));
    F.pts.visible = u.uOn.value > 0.01;
    const E = this.engine, P = this.player.pos;
    for (let i = this.rockets.length - 1; i >= 0; i--) {
      const r = this.rockets[i];
      r.y += r.vy * dt; r.vy *= 1 - dt * 0.4;
      E.sparks.emit(r.x + (Math.random() - 0.5) * 0.3, r.y, r.z + (Math.random() - 0.5) * 0.3, 0, -2, 0, 0.6, 0.5, 1, 0.7, 0.35, { grav: 2 });
      if (r.y >= r.y1 || r.vy < 6) {
        const [a, b, c] = r.col, [a2, b2, c2] = r.col2;
        E.sparks.burst(r.x, r.y, r.z, 110, 16, 2.4, 1.3, a, b, c, { grav: 3.5, drag: 0.9 });
        E.sparks.burst(r.x, r.y, r.z, 50, 8, 1.8, 0.9, a2, b2, c2, { grav: 2.5, drag: 0.6 });
        const d = Math.hypot(r.x - P.x, r.z - P.z);
        if (d < 200) this.audio.play('fwBoom', { vol: Math.max(0.12, 1 - d / 200) });
        this.engine.flash = Math.max(this.engine.flash, 0.12);
        this.rockets.splice(i, 1);
      }
    }
    if (!on || this.mode === 'title' || Math.hypot(P.x, P.z + 30) > 190) return;
    F.fwT -= dt;
    if (F.fwT <= 0) { F.fwT = 1.4 + Math.random() * 2.4; this.launchFirework(); }
  }

  // ================= MONDE : régions, ambiance =================
  updateRegion(dt) {
    this._regT = (this._regT || 0) - dt;
    if (this._regT > 0) return;
    this._regT = 0.5;
    const P = this.player.pos, S = this.S;
    const r = this.player.inCave ? CAVE_REGION : L.REGIONS.find((g) => g.test(P.x, P.z));
    if (r && r !== this.region) {
      this.region = r;
      this.ui.region(r.name);
      if (!S.seen[r.id] && this.mode === 'play') { S.seen[r.id] = true; this.ui.banner(r.name, SUBTITLES[r.id] || ''); }
      if (!this.bossActive && this.mode !== 'ending' && !this.calmSky) this.audio.setMood(r.mood);
      else if (this.calmSky && !this.bossActive) this.audio.setMood(r.id === 'village' ? 'victory' : r.mood === 'dark' ? 'mystic' : r.mood);
    }
    // ambiances sonores
    if (this.player.inCave) {
      this.audio.setEnv({ water: 0.22, sea: 0, crickets: 0, fire: 0, wind: 0.08 });
      if (Math.random() < 0.45) this.audio.play('drip', { vol: 0.5 + Math.random() * 0.5 });
      return;
    }
    const rz = L.riverZ(P.x), dr = Math.abs(P.z - rz);
    let fire = 0;
    for (const f of W.fires) { const d = Math.hypot(f.x - P.x, f.z - P.z); if (d < 14) fire = Math.max(fire, 1 - d / 14); }
    this.audio.setEnv({
      water: P.x > L.GORGE.w0 - 10 && P.x < L.GORGE.e0 + 10 ? clamp(1 - dr / 30, 0, 1) : 0,
      sea: clamp(1 - (L.coastX(P.z) - P.x) / 70, 0, 1),
      crickets: r && ['village', 'grove', 'forest', 'hills', 'west'].includes(r.id) ? 0.7 : 0.15,
      fire, wind: clamp(0.3 + (P.y - 4) / 40, 0.2, 1),
    });
  }

  mapMarkers(all = false) {
    const out = [], S = this.S;
    const tgt = this.questPos();
    if (tgt) out.push({ x: tgt.x, z: tgt.z, type: 'quest', edge: true });
    for (const n of this.npcs) if (n.id !== 'villager') out.push({ x: n.pos.x, z: n.pos.z, color: '#f6c770', r: 4 });
    if (!all) for (const e of this.enemies) if (e.alive && e.active) out.push({ x: e.pos.x, z: e.pos.z, color: '#c86aff', r: 3.5 });
    for (const it of this.items) if (it.shard && it.obj.visible && (all || it.pos.distanceTo(this.player.pos) < 60)) out.push({ x: it.pos.x, z: it.pos.z, color: '#9fd2ff', r: 3 });
    if (S.boss !== 'dead') out.push({ x: L.COLOSSUS.x, z: L.COLOSSUS.z, color: '#5a9bff', r: 5 });
    if (S.seen.cave) out.push({ x: this.A.cave.x, z: this.A.cave.z, color: '#a47aff', r: 4 });
    return out;
  }
  questPos() {
    const S = this.S, P = this.player.pos;
    const id = this.trackedQuest();
    if (!id) return null;
    if (id === 'intro') return this.npcs.find((n) => n.id === 'lucien').pos;
    const key = questTarget(S, id);
    const npc = this.npcs.find((n) => n.id === key);
    if (npc) return npc.pos;
    const nearest = (list) => { let b = null, bd = 1e9; for (const p of list) { const d = p.distanceTo(P); if (d < bd) { bd = d; b = p; } } return b; };
    if (key === 'mushNext') return nearest(this.items.filter((i) => i.id.startsWith('mush') && !S.picked[i.id]).map((i) => i.pos)) || this.A.zephyrin;
    if (key === 'henNext') return nearest(this.hens.filter((h) => !h.caught && !h.yard).map((h) => h.pos));
    if (key === 'shardNext') return nearest(this.items.filter((i) => i.shard && !S.picked[i.id]).map((i) => i.pos));
    if (key === 'lhTop') return this.player.onTop ? this.A.lhTop : this.A.lhDoor;
    return this.A[key] || null;
  }
  trackedQuest() {
    const q = this.S.quests;
    if (!q.main1) return 'intro';
    for (const id of ['main1', 'main2', 'main3', 'main4']) if (q[id] && !q[id].done) return id;
    for (const id of ['hens', 'cat', 'shades', 'shards']) if (q[id] && !q[id].done) return id;
    return null;
  }
  updateTracker() {
    const id = this.trackedQuest();
    if (!id) { this.ui.tracker(null); return; }
    const title = id === 'intro' ? 'Prologue' : QUESTS[id].title;
    const obj = id === 'intro' ? 'Trouver Lucien le Barde près de la place du marché' : questObjective(this.S, id);
    const p = this.questPos(), P = this.player.pos;
    if (!p) { this.ui.tracker(title, obj, null, 0); return; }
    const dx = p.x - P.x, dz = p.z - P.z, th = this.cam.yaw;
    const X = dx * Math.cos(th) - dz * Math.sin(th), Y = dx * Math.sin(th) + dz * Math.cos(th);
    this.ui.tracker(title, obj, Math.atan2(X, -Y), Math.hypot(dx, dz));
  }

  // ================= PANNEAUX & RÉGLAGES =================
  openPanel(tab) {
    if (this.ui.inDialog) return;
    this.input.releaseLock();
    if (this.mode === 'play') this.mode = 'panel';
    this.ui.openPanel(tab, this);
  }
  closePanel() { this.ui.closePanel(); if (this.mode === 'panel') this.mode = 'play'; }
  setSetting(k, v) { this.settings[k] = v; if (k === 'sens') this.input.sens = v; if (k === 'invertY') this.input.invertY = v; store.set(SKEY, this.settings); }
  setVolume(k, v) { this.settings.vol[k] = v; this.audio.setVolumes(this.settings.vol); store.set(SKEY, this.settings); }
  setQuality(q) {
    this.settings.quality = q; store.set(SKEY, this.settings);
    this.engine.setQuality(q);
    this.ui.toast(`Qualité graphique : <b>${['Basse', 'Moyenne', 'Haute'][q]}</b>`);
  }
  fullscreen() {
    try {
      const d = document.documentElement;
      if (document.fullscreenElement || document.webkitFullscreenElement) (document.exitFullscreen || document.webkitExitFullscreen).call(document);
      else { const r = (d.requestFullscreen || d.webkitRequestFullscreen); if (!r) throw new Error('x'); const p = r.call(d); if (p && p.catch) p.catch(() => this.ui.toast('Plein écran indisponible ici.')); }
    } catch (e) { this.ui.toast('Plein écran indisponible ici.'); }
  }
  resetGame() { store.del(GKEY); this.S = newState(); this.calmSky = false; this.applyState(); this.closePanel(); this.ui.toast('Nouvelle partie commencée.'); this.save(); }

  // vue à la première personne
  setFP(on, silent) {
    this.fp = on;
    if (this.settings.fp !== on) { this.settings.fp = on; store.set(SKEY, this.settings); }
    document.getElementById('bView').classList.toggle('on', on);
    this.camera.fov = on ? 72 : 62; this.camera.updateProjectionMatrix();
    if (on) this.cam.pitch = 0.06;
    else { this.cam.dist = Math.max(this.cam.dist, 3.6); this.cam.pitch = 0.25; this.cam.cur = 1.6; }
    if (!silent) { this.ui.toast(on ? 'Vue à la <b>première personne</b>' : 'Vue à la <b>troisième personne</b>', 2.5); this.audio.play('ui'); }
  }
  buildViewmodel() {
    const cam = this.camera, vm = new THREE.Group();
    this.scene.add(cam); // les enfants de la caméra ne sont dessinés que si elle est dans la scène
    const mk = (geo, mat, order) => { const m = new THREE.Mesh(geo, mat); m.renderOrder = order; m.frustumCulled = false; vm.add(m); return m; };
    const std = (o) => new THREE.MeshStandardMaterial({ depthTest: false, ...o });
    const wood = std({ color: 0x5a3a24, roughness: 0.75 }), gold = std({ color: 0xc8a050, roughness: 0.35, metalness: 0.8 });
    mk(new THREE.CylinderGeometry(0.06, 0.075, 0.34, 10).rotateX(1.25).translate(0.035, -0.25, 0.12), std({ color: 0x2b3566, roughness: 0.9 }), 59);
    mk(new THREE.CylinderGeometry(0.016, 0.023, 0.95, 8).translate(0, -0.2, 0), wood, 60);
    mk(new THREE.TorusGeometry(0.034, 0.009, 6, 16).rotateX(Math.PI / 2).translate(0, 0.27, 0), gold, 61);
    for (let i = 0; i < 3; i++) { const a = i * 2.1; mk(new THREE.ConeGeometry(0.011, 0.09, 5).rotateZ(Math.cos(a) * 0.25).rotateX(Math.sin(a) * 0.25).translate(Math.cos(a) * 0.03, 0.31, Math.sin(a) * 0.03), wood, 61); }
    const crystal = mk(new THREE.OctahedronGeometry(0.036, 0).scale(1, 1.6, 1).translate(0, 0.36, 0), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.5, 0.85, 1.4), depthTest: false }), 62);
    mk(new THREE.SphereGeometry(0.052, 12, 9).scale(1.05, 1.25, 0.95).translate(0.004, -0.12, 0.012), std({ color: 0x2a2236, roughness: 0.85 }), 63);
    vm.position.set(0.31, -0.47, -0.62); vm.rotation.set(-0.12, 0, 0.22);
    vm.visible = false;
    cam.add(vm);
    this.vm = { g: vm, crystal, base: vm.position.clone(), kick: 0 };
  }
  updateViewmodel(dt) {
    const V = this.vm, P = this.player;
    const show = this.fp && ['play', 'dialog', 'dead', 'panel'].includes(this.mode);
    V.g.visible = show && !P.blink;
    if (!show) return;
    const hs = P.grounded ? Math.min(1, Math.hypot(P.vel.x, P.vel.z) / 4.4) : 0, ph = P.char.phase;
    V.kick = damp(V.kick, 0, 9, dt);
    V.g.position.set(V.base.x + Math.cos(ph) * 0.012 * hs, V.base.y + Math.abs(Math.sin(ph)) * 0.016 * hs - V.kick * 0.03, V.base.z + V.kick * 0.09);
    V.g.rotation.x = -0.12 - V.kick * 0.3;
    V.crystal.scale.setScalar(1 + V.kick * 0.7);
  }

  // mode photo : interface masquée, monde figé, caméra libre autour du héros
  togglePhoto(on) {
    if (on === (this.mode === 'photo')) return;
    if (on && this.mode !== 'play') return;
    this.mode = on ? 'photo' : 'play';
    if (on && this.fp) { this._fpPhoto = true; this.setFP(false, true); }
    else if (!on && this._fpPhoto) { this._fpPhoto = false; this.setFP(true, true); }
    document.body.classList.toggle('photo', on);
    document.getElementById('photoUI').classList.toggle('hide', !on);
    this.input.photo = on;
    this.input.joyReset();
    if (on) {
      this.input.releaseLock();
      this._photoDist = this.cam.dist;
      const h = document.getElementById('photoHint'); h.classList.remove('fade');
      clearTimeout(this._photoT); this._photoT = setTimeout(() => h.classList.add('fade'), 3500);
      this.audio.play('ui');
    } else this.cam.dist = Math.min(this._photoDist || 6, 11);
  }

  // minuterie en temps de jeu
  after(sec, fn) { this.timers.push({ t: sec, fn }); }
  runTimers(dt) {
    for (let i = this.timers.length - 1; i >= 0; i--) {
      const tm = this.timers[i]; tm.t -= dt;
      if (tm.t <= 0) { this.timers.splice(i, 1); tm.fn(); }
    }
  }

  // ================= BOUCLE =================
  frame(dt) {
    const E = this.engine, inp = this.input.poll();
    if (this.hitStop > 0) { this.hitStop -= dt; dt *= 0.12; }
    if (this._dodgeT > 0) this._dodgeT -= dt;
    this.runTimers(dt);
    const A = inp.actions;
    if (this.mode === 'title') {
      this.updateTitleCam(dt);
    } else if (this.mode !== 'loading') {
      // actions globales
      if (this.mode === 'dialog') {
        if (A.has('interact') || A.has('jump') || A.has('attack')) this.ui.advance();
        for (const [k, i] of [['Digit1', 0], ['Digit2', 1], ['Digit3', 2]]) if (this.input.keys.has(k)) { this.ui.choiceKey(i); this.input.keys.delete(k); }
      } else if (this.mode === 'panel') {
        if (A.has('menu') || A.has('journal') || A.has('map') || A.has('inventory')) this.closePanel();
      } else if (this.mode === 'photo') {
        if (A.has('menu') || A.has('photo') || A.has('interact')) this.togglePhoto(false);
      } else if (this.mode === 'play') {
        if (A.has('view')) this.setFP(!this.fp);
        if (A.has('photo')) this.togglePhoto(true);
        else if (A.has('menu')) this.openPanel('journal');
        else if (A.has('journal')) this.openPanel('journal');
        else if (A.has('map')) this.openPanel('map');
        else if (A.has('inventory')) this.openPanel('inventory');
        if (!this.cutscene && !this.player.roll) {
          if (A.has('attack') || (inp.holdAttack && this.player.cd <= 0)) this.cast('bolt');
          if (A.has('spell')) this.cast('fire');
          if (A.has('nova')) this.castNova();
          if (A.has('potion')) this.useItem('potion');
        }
        const it = this.findInteraction();
        this.curInt = it;
        this.ui.prompt(it ? it.label : null, this.touch ? '◆' : 'E');
        if (A.has('interact') && it) this.interact(it);
      }
      if (this.mode !== 'play') this.ui.prompt(null);
      this.updatePlayer(dt, inp);
      this.updateCamera(dt, inp);
      this.updateViewmodel(dt);
      const sim = this.mode === 'play' || this.mode === 'dead';
      if (sim) { this.updateEnemies(dt); this.updateProjectiles(dt); this.updateBoss(dt); }
      else if (this.mode === 'dialog' || this.mode === 'ending') this.updateBoss(0);
      this.updateRings(sim ? dt : 0);
      this.updateRegion(dt);
      this.updateTracker();
      this.S.time += dt;
      this._saveT = (this._saveT || 0) + dt;
      if (this._saveT > 15) { this._saveT = 0; this.save(); }
      this._statT = (this._statT || 0) + dt;
      if (this._statT > 0.25) { this._statT = 0; this.ui.stats(this.S); this.ui.minimap(this); }
      E.adaptResolution(dt);
    }
    this.updateNPCs(dt);
    this.updateMarks(dt);
    this.updateBubbles(dt);
    this.updateFestival(this.mode === 'photo' ? 0 : dt);
    this.updateItems(dt);
    if (this.player.inCave) {
      const C = this.cave; C.lake.uniforms.uTime.value = E.time;
      C.book.position.y = CAVE.y + 1.75 + Math.sin(E.time * 1.5) * 0.08; C.book.rotation.y += dt * 0.4;
    }
    const gate = this.world.extras.gate;
    if (gate && gate.target !== undefined) {
      gate.port.position.y = damp(gate.port.position.y, gate.y0 + gate.target, 0.9, dt);
      gate.dark.visible = gate.port.position.y - gate.y0 < 3;
    }
    if (this.lh && this.lh.g.visible) { this.lh.beams.rotation.y += dt * 0.6; }
    const G = E.post.grade;
    G.uHurt.value = Math.max(0, G.uHurt.value - dt * 1.5);
    G.uFlash.value = Math.max(0, G.uFlash.value - dt * 1.8);
    E.flash = Math.max(0, E.flash - dt * 2);
    const focus = this.mode === 'title' ? this.camera.position : this.player.pos;
    E.update(dt, focus);
    E.render(dt);
    this.ui.update(dt);
    this.audio.update(dt);
    this.input.clearActions();
  }
}
