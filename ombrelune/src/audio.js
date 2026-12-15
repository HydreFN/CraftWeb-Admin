// Audio procédural (Web Audio) : musiques d'ambiance par lieu, ambiances (vent, rivière, mer, grillons, feu) et bruitages
const MOODS = {
  title: { bpm: 58, root: 50, scale: [0, 2, 3, 5, 7, 9, 10], prog: [0, 5, 3, 4], pad: 0.5, lead: 'bell', density: 0.35, bass: true },
  calm: { bpm: 78, root: 53, scale: [0, 2, 4, 6, 7, 9, 11], prog: [0, 4, 5, 3], pad: 0.4, lead: 'pluck', density: 0.55, bass: true },
  mystic: { bpm: 62, root: 52, scale: [0, 2, 3, 5, 7, 8, 10], prog: [0, 5, 2, 6], pad: 0.55, lead: 'bell', density: 0.3, bass: true },
  sea: { bpm: 60, root: 57, scale: [0, 2, 3, 5, 7, 9, 10], prog: [0, 3, 6, 4], pad: 0.5, lead: 'bell', density: 0.28, bass: true },
  dark: { bpm: 54, root: 48, scale: [0, 1, 3, 5, 7, 8, 10], prog: [0, 1, 0, 5], pad: 0.55, lead: 'bell', density: 0.2, bass: true },
  grove: { bpm: 86, root: 55, scale: [0, 2, 4, 7, 9], prog: [0, 3, 1, 4], pad: 0.35, lead: 'pluck', density: 0.6, bass: true },
  boss: { bpm: 128, root: 50, scale: [0, 2, 3, 5, 7, 8, 11], prog: [0, 0, 5, 4], pad: 0.4, lead: 'saw', density: 0.5, bass: true, drums: true },
  victory: { bpm: 92, root: 48, scale: [0, 2, 4, 5, 7, 9, 11], prog: [0, 3, 4, 0], pad: 0.5, lead: 'bell', density: 0.6, bass: true },
};
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

export class Audio {
  constructor() {
    this.ctx = null; this.vol = { master: 0.8, music: 0.55, sfx: 0.8 };
    this.mood = null; this.nextMood = 'title'; this.env = { water: 0, sea: 0, fire: 0, crickets: 0, wind: 0.4 };
  }
  init() {
    if (this.ctx) { this.resume(); return; }
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { this.ctx = null; return; }
    const c = this.ctx;
    this.master = c.createGain(); this.master.gain.value = this.vol.master;
    const comp = c.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    this.master.connect(comp); comp.connect(c.destination);
    this.music = c.createGain(); this.music.gain.value = this.vol.music; this.music.connect(this.master);
    this.sfx = c.createGain(); this.sfx.gain.value = this.vol.sfx; this.sfx.connect(this.master);
    this.amb = c.createGain(); this.amb.gain.value = 0.9; this.amb.connect(this.sfx);
    // réverbération
    this.verb = c.createConvolver(); this.verb.buffer = this.impulse(3.2, 2.4);
    this.verbIn = c.createGain(); this.verbIn.gain.value = 0.9; this.verbIn.connect(this.verb);
    const vOut = c.createGain(); vOut.gain.value = 0.55; this.verb.connect(vOut); vOut.connect(this.master);
    // écho
    this.delay = c.createDelay(1.5); this.delay.delayTime.value = 0.42;
    const fb = c.createGain(); fb.gain.value = 0.32; this.delay.connect(fb); fb.connect(this.delay);
    const dOut = c.createGain(); dOut.gain.value = 0.35; this.delay.connect(dOut); dOut.connect(this.music); dOut.connect(this.verbIn);
    this.noiseBuf = this.noise(2);
    this.startAmbience();
    this.nextNote = c.currentTime + 0.1; this.step = 0; this.bar = 0;
    this.resume();
  }
  resume() { try { if (this.ctx && this.ctx.state !== 'running') this.ctx.resume(); } catch (e) { /* rien */ } }
  setVolumes(v) { Object.assign(this.vol, v); if (!this.ctx) return; const t = this.ctx.currentTime; this.master.gain.setTargetAtTime(this.vol.master, t, 0.1); this.music.gain.setTargetAtTime(this.vol.music, t, 0.1); this.sfx.gain.setTargetAtTime(this.vol.sfx, t, 0.1); }
  impulse(sec, decay) {
    const c = this.ctx, n = Math.floor(c.sampleRate * sec), b = c.createBuffer(2, n, c.sampleRate);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, decay); }
    return b;
  }
  noise(sec) {
    const c = this.ctx, n = Math.floor(c.sampleRate * sec), b = c.createBuffer(1, n, c.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
    return b;
  }
  noiseSrc(loop = true) { const s = this.ctx.createBufferSource(); s.buffer = this.noiseBuf; s.loop = loop; return s; }

  // ---------- ambiances ----------
  startAmbience() {
    const c = this.ctx;
    const chain = (type, freq, q) => { const f = c.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q; return f; };
    const mk = (filters) => {
      const src = this.noiseSrc(); const g = c.createGain(); g.gain.value = 0;
      let node = src; for (const f of filters) { node.connect(f); node = f; }
      node.connect(g); g.connect(this.amb); src.start();
      return g;
    };
    this.ambWind = mk([chain('bandpass', 380, 0.6)]);
    this.ambWater = mk([chain('highpass', 350, 0.5), chain('lowpass', 1800, 0.5)]);
    this.ambSea = mk([chain('lowpass', 520, 0.7)]);
    this.ambFire = mk([chain('bandpass', 1400, 0.8)]);
    this.cricketT = 0; this.fireT = 0;
  }
  setEnv(env) { Object.assign(this.env, env); }

  // ---------- musique ----------
  setMood(m) { if (MOODS[m]) this.nextMood = m; }
  voice(type, freq, t, dur, gain, dest, o = {}) {
    const c = this.ctx;
    const g = c.createGain(); g.gain.value = 0;
    const out = o.filter ? (() => { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.filter; f.Q.value = o.q || 0.7; g.connect(f); return f; })() : g;
    out.connect(dest);
    if (o.verb) out.connect(this.verbIn);
    if (o.delay) out.connect(this.delay);
    const oscs = [];
    const dets = o.detune ? [-o.detune, o.detune] : [0];
    for (const d of dets) { const osc = c.createOscillator(); osc.type = type; osc.frequency.value = freq; osc.detune.value = d; osc.connect(g); osc.start(t); osc.stop(t + dur + (o.rel || 0.3) + 0.1); oscs.push(osc); }
    const a = o.att ?? 0.005, r = o.rel ?? 0.3;
    if (o.pluck) { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + a); g.gain.exponentialRampToValueAtTime(0.0008, t + dur + r); }
    else { g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + a); g.gain.setValueAtTime(gain, t + Math.max(a, dur)); g.gain.linearRampToValueAtTime(0, t + dur + r); }
    if (o.glide) for (const osc of oscs) osc.frequency.exponentialRampToValueAtTime(o.glide, t + dur);
    return oscs;
  }
  scheduleMusic() {
    const c = this.ctx;
    if (this.nextMood !== this.mood) {
      // fondu
      const t = c.currentTime;
      this.music.gain.cancelScheduledValues(t);
      this.music.gain.setTargetAtTime(0, t, 0.4);
      if (!this._fadeT) this._fadeT = t + 1.4;
      if (t >= this._fadeT) { this.mood = this.nextMood; this._fadeT = 0; this.step = 0; this.bar = 0; this.nextNote = t + 0.05; this.music.gain.setTargetAtTime(this.vol.music, t, 0.8); this.seed = Math.floor(Math.random() * 1000); }
      else return;
    }
    const M = MOODS[this.mood];
    if (!M) return;
    const spb = 60 / M.bpm / 2; // croches
    while (this.nextNote < c.currentTime + 0.35) {
      const t = this.nextNote, st = this.step % 16;
      const chordDeg = M.prog[this.bar % M.prog.length];
      const sc = M.scale, n = sc.length;
      const deg = (d) => M.root + sc[((d % n) + n) % n] + 12 * Math.floor(d / n);
      if (st === 0) {
        // nappe : accord de 3 sons
        const dur = spb * 16;
        for (const k of [0, 2, 4]) this.voice('sawtooth', mtof(deg(chordDeg + k) - 12 + (k === 4 ? 12 : 0)), t, dur * 0.9, 0.022 * M.pad, this.music, { att: 1.2, rel: 1.5, detune: 9, filter: 900, verb: true });
        if (M.bass) this.voice('sine', mtof(deg(chordDeg) - 24), t, dur * 0.8, 0.12, this.music, { att: 0.3, rel: 0.8 });
      }
      if (M.bass && M.drums && st % 4 === 0) this.voice('sine', mtof(deg(chordDeg) - 24), t, spb * 1.5, 0.12, this.music, { pluck: true, rel: 0.2 });
      // mélodie
      const h = Math.sin((this.seed + this.bar % 2 * 7 + st * 13.37) * 12.9898) * 43758.5453;
      const r = h - Math.floor(h);
      if (r < M.density && (st % 2 === 0 || M.density > 0.5)) {
        const d = chordDeg + [0, 2, 4, 7, 5, 9, 4, 2][Math.floor(r * 80) % 8] + (this.bar % 4 === 3 ? 1 : 0);
        const f = mtof(deg(d) + 12);
        if (M.lead === 'bell') { this.voice('sine', f, t, 0.05, 0.05, this.music, { pluck: true, rel: 1.6, verb: true, delay: true }); this.voice('sine', f * 2.76, t, 0.02, 0.012, this.music, { pluck: true, rel: 0.6, verb: true }); }
        else if (M.lead === 'pluck') this.voice('triangle', f, t, 0.03, 0.06, this.music, { pluck: true, rel: 0.7, verb: true, filter: 2600 });
        else this.voice('sawtooth', f, t, spb * 0.8, 0.03, this.music, { att: 0.01, rel: 0.15, filter: 1800, q: 4, verb: true, detune: 6 });
      }
      if (M.drums) {
        if (st % 8 === 0) this.kick(t); if (st % 8 === 4) this.snare(t); if (st % 2 === 1) this.hat(t);
      }
      this.nextNote += spb; this.step++;
      if (this.step % 16 === 0) this.bar++;
    }
  }
  kick(t) { const c = this.ctx, o = c.createOscillator(), g = c.createGain(); o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(40, t + 0.18); g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.3); o.connect(g); g.connect(this.music); o.start(t); o.stop(t + 0.35); }
  snare(t) { const c = this.ctx, s = this.noiseSrc(false), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'bandpass'; f.frequency.value = 1800; g.gain.setValueAtTime(0.18, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18); s.connect(f); f.connect(g); g.connect(this.music); g.connect(this.verbIn); s.start(t, Math.random()); s.stop(t + 0.2); }
  hat(t) { const c = this.ctx, s = this.noiseSrc(false), f = c.createBiquadFilter(), g = c.createGain(); f.type = 'highpass'; f.frequency.value = 7000; g.gain.setValueAtTime(0.05, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.05); s.connect(f); f.connect(g); g.connect(this.music); s.start(t, Math.random()); s.stop(t + 0.06); }

  // note de luth accordée sur la musique du moment (Lucien)
  lute(vol = 1) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const M = MOODS[this.mood] || MOODS.calm, sc = M.scale, n = sc.length;
    const chordDeg = M.prog[this.bar % M.prog.length];
    const deg = (d) => M.root + sc[((d % n) + n) % n] + 12 * Math.floor(d / n);
    const f = mtof(deg(chordDeg + [0, 2, 4, 7, 4, 2, 9][Math.floor(Math.random() * 7)]) + 12), t = this.ctx.currentTime + 0.01;
    this.voice('triangle', f, t, 0.02, 0.075 * vol, this.sfx, { pluck: true, rel: 0.9, verb: true, filter: 3200 });
    this.voice('sine', f * 2, t, 0.01, 0.02 * vol, this.sfx, { pluck: true, rel: 0.45 });
  }
  update(dt) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, t = c.currentTime, e = this.env;
    this.scheduleMusic();
    const set = (g, v) => g.gain.setTargetAtTime(v, t, 0.5);
    set(this.ambWind, 0.05 + e.wind * 0.08 * (0.7 + 0.3 * Math.sin(t * 0.3)));
    set(this.ambWater, e.water * 0.22);
    set(this.ambSea, e.sea * 0.28 * (0.55 + 0.45 * Math.sin(t * 0.55)));
    set(this.ambFire, e.fire * 0.05);
    // grillons
    this.cricketT -= dt;
    if (e.crickets > 0.05 && this.cricketT <= 0) {
      this.cricketT = 0.35 + Math.random() * 0.9;
      const f = 4200 + Math.random() * 900;
      for (let i = 0; i < 3; i++) this.voice('sine', f, t + i * 0.05, 0.015, 0.012 * e.crickets, this.amb, { pluck: true, rel: 0.03 });
    }
    // crépitements
    this.fireT -= dt;
    if (e.fire > 0.05 && this.fireT <= 0) { this.fireT = 0.05 + Math.random() * 0.25; this.burst(t, 0.02, 2500 + Math.random() * 3000, 0.08 * e.fire); }
  }
  burst(t, dur, freq, gain, type = 'bandpass') {
    const c = this.ctx, s = this.noiseSrc(false), f = c.createBiquadFilter(), g = c.createGain();
    f.type = type; f.frequency.value = freq; f.Q.value = 1.2;
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    s.connect(f); f.connect(g); g.connect(this.sfx); s.start(t, Math.random() * 1.5); s.stop(t + dur + 0.05);
    return g;
  }

  // ---------- bruitages ----------
  play(name, o = {}) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const c = this.ctx, t = c.currentTime, v = o.vol ?? 1, S = this.sfx;
    const tone = (type, f, d, g, oo = {}) => this.voice(type, f, t + (oo.at || 0), d, g * v, S, { pluck: true, rel: oo.rel ?? 0.2, glide: oo.glide, verb: oo.verb, filter: oo.filter });
    switch (name) {
      case 'step': this.burst(t, 0.06, o.stone ? 1600 : 700, 0.05 * v, o.stone ? 'bandpass' : 'lowpass'); break;
      case 'jump': this.burst(t, 0.12, 900, 0.06 * v); break;
      case 'anvil': tone('square', 1320 + Math.random() * 80, 0.02, 0.05, { rel: 0.5, filter: 4200, verb: true }); tone('sine', 2640, 0.01, 0.03, { rel: 0.7 }); this.burst(t, 0.05, 3500, 0.08 * v); break;
      case 'fwLaunch': tone('sine', 500, 0.7, 0.025, { glide: 1900, rel: 0.2 }); this.burst(t, 0.6, 3000, 0.02 * v); break;
      case 'fwBoom': this.burst(t, 0.9, 220, 0.32 * v, 'lowpass'); for (let i = 0; i < 10; i++) this.burst(t + 0.15 + Math.random() * 0.9, 0.03, 3000 + Math.random() * 3000, 0.04 * v); break;
      case 'nova': tone('sine', 120, 0.4, 0.4, { glide: 40, rel: 0.5 }); this.burst(t, 0.7, 900, 0.22 * v, 'lowpass'); [1318, 1760, 2637].forEach((f, i) => tone('sine', f, 0.05, 0.05, { at: 0.05 + i * 0.06, rel: 1.4, verb: true })); break;
      case 'drip': tone('sine', 1500 + Math.random() * 900, 0.01, 0.05, { glide: 500, rel: 0.25, verb: true }); break;
      case 'dash': this.burst(t, 0.28, 2200, 0.09 * v); tone('sine', 1500, 0.02, 0.035, { glide: 400, rel: 0.25, verb: true }); break;
      case 'land': this.burst(t, 0.1, 400, 0.12 * v, 'lowpass'); break;
      case 'bolt': { const g = this.burst(t, 0.3, 1200, 0.08 * v); tone('sine', 900, 0.05, 0.06, { glide: 2400, rel: 0.25, verb: true }); tone('triangle', 1800, 0.03, 0.03, { at: 0.05, rel: 0.4, verb: true }); break; }
      case 'fire': this.burst(t, 0.5, 600, 0.2 * v, 'lowpass'); tone('sawtooth', 220, 0.1, 0.06, { glide: 70, rel: 0.4, filter: 900 }); tone('sine', 1400, 0.05, 0.04, { glide: 3000, rel: 0.5, verb: true }); break;
      case 'hit': tone('sine', 220, 0.05, 0.18, { glide: 60, rel: 0.15 }); this.burst(t, 0.08, 2000, 0.1 * v); break;
      case 'crit': tone('square', 880, 0.05, 0.05, { glide: 1760, rel: 0.2, filter: 3000, verb: true }); break;
      case 'hurt': tone('sawtooth', 160, 0.12, 0.12, { glide: 70, rel: 0.2, filter: 700 }); this.burst(t, 0.15, 500, 0.15 * v, 'lowpass'); break;
      case 'die': for (let i = 0; i < 4; i++) tone('triangle', 520 - i * 90, 0.08, 0.06, { at: i * 0.08, rel: 0.3, verb: true }); this.burst(t, 0.6, 300, 0.12 * v, 'lowpass'); break;
      case 'pickup': tone('sine', 1318, 0.05, 0.08, { rel: 0.4, verb: true }); tone('sine', 1976, 0.05, 0.07, { at: 0.09, rel: 0.6, verb: true }); break;
      case 'coin': tone('square', 1568, 0.03, 0.03, { rel: 0.1, filter: 4000 }); tone('square', 2093, 0.05, 0.03, { at: 0.06, rel: 0.3, filter: 4000 }); break;
      case 'quest': [523, 659, 784, 1046].forEach((f, i) => tone('triangle', f, 0.1, 0.07, { at: i * 0.11, rel: 0.6, verb: true })); break;
      case 'levelup': [392, 523, 659, 784, 1046, 1318].forEach((f, i) => tone('sine', f, 0.08, 0.07, { at: i * 0.07, rel: 0.8, verb: true })); break;
      case 'talk': tone('square', 500 + Math.random() * 400, 0.02, 0.012, { rel: 0.03, filter: 2000 }); break;
      case 'ui': tone('sine', 880, 0.02, 0.04, { rel: 0.06 }); break;
      case 'open': tone('sawtooth', 180, 0.3, 0.03, { glide: 260, rel: 0.1, filter: 800 }); [784, 988, 1318].forEach((f, i) => tone('sine', f, 0.05, 0.05, { at: 0.3 + i * 0.09, rel: 0.5, verb: true })); break;
      case 'potion': tone('sine', 300, 0.08, 0.1, { glide: 600, rel: 0.1 }); tone('sine', 400, 0.08, 0.08, { at: 0.12, glide: 800, rel: 0.1 }); tone('sine', 1500, 0.05, 0.04, { at: 0.25, glide: 2500, rel: 0.6, verb: true }); break;
      case 'cluck': tone('square', 700, 0.04, 0.04, { glide: 1100, rel: 0.05, filter: 2500 }); tone('square', 650, 0.06, 0.035, { at: 0.09, glide: 900, rel: 0.06, filter: 2500 }); break;
      case 'meow': tone('sawtooth', 600, 0.35, 0.05, { glide: 900, rel: 0.25, filter: 1600 }); break;
      case 'thunder': this.burst(t, 1.8, 180, 0.5 * v, 'lowpass'); this.burst(t, 0.2, 2500, 0.25 * v); break;
      case 'slam': tone('sine', 90, 0.3, 0.5, { glide: 28, rel: 0.6 }); this.burst(t, 1.0, 250, 0.45 * v, 'lowpass'); break;
      case 'roar': this.voice('sawtooth', 70, t, 2.2, 0.16 * v, S, { att: 0.3, rel: 1, filter: 420, q: 6, detune: 25, glide: 48 }); this.burst(t, 2.5, 160, 0.3 * v, 'lowpass'); break;
      case 'crystal': [1760, 2217, 2637].forEach((f, i) => tone('sine', f, 0.05, 0.06, { at: i * 0.05, rel: 1.2, verb: true })); this.burst(t, 0.4, 5000, 0.12 * v); break;
      case 'bell': [523, 1046, 1567].forEach((f, i) => tone('sine', f, 0.1, 0.09 / (i + 1), { rel: 3.5, verb: true })); break;
      case 'brew': for (let i = 0; i < 8; i++) tone('sine', 200 + Math.random() * 300, 0.04, 0.05, { at: i * 0.12, glide: 500 + Math.random() * 400, rel: 0.1 }); break;
      case 'shade': tone('sawtooth', 110, 0.6, 0.04, { glide: 80, rel: 0.4, filter: 500 }); break;
      default: break;
    }
  }
}
