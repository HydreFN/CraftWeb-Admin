// Entrées : clavier (ZQSD / WASD / flèches), souris (verrouillage ou glisser), tactile (joystick + boutons), manette
export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.actions = new Set();
    this.lookDX = 0; this.lookDY = 0; this.zoom = 0;
    this.joy = { x: 0, y: 0, active: false, id: null, ox: 0, oy: 0 };
    this.lookTouch = null; this.pinch = null;
    this.touchMode = matchMedia('(pointer: coarse)').matches || ('ontouchstart' in window);
    this.locked = false; this.enabled = true;
    this.sens = 1; this.invertY = false;
    this.drag = null;
    this.lastDevice = this.touchMode ? 'touch' : 'kbm';
    this.joyEl = document.getElementById('joy');
    this.joyKnob = document.getElementById('joyKnob');

    const KEYMAP = {
      Space: 'jump', KeyE: 'interact', Enter: 'interact', KeyF: 'attack', KeyG: 'spell', KeyR: 'potion', KeyC: 'dodge', KeyH: 'photo', KeyV: 'nova', KeyT: 'view',
      KeyJ: 'journal', KeyM: 'map', KeyI: 'inventory', Escape: 'menu', KeyP: 'menu', Tab: 'journal',
    };
    addEventListener('keydown', (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
      this.lastDevice = 'kbm';
      if (!e.repeat && KEYMAP[e.code]) { this.actions.add(KEYMAP[e.code]); }
      if (['Space', 'Tab', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
    });
    addEventListener('keyup', (e) => this.keys.delete(e.code));
    addEventListener('blur', () => { this.keys.clear(); this.joyReset(); });

    // souris
    document.addEventListener('pointerlockchange', () => { this.locked = document.pointerLockElement === canvas; });
    canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    canvas.addEventListener('mousedown', (e) => {
      if (this.touchMode && e.sourceCapabilities && e.sourceCapabilities.firesTouchEvents) return;
      this.lastDevice = 'kbm';
      if (!this.enabled) return;
      if (this.locked) { this.actions.add(e.button === 2 ? 'spell' : 'attack'); return; }
      this.drag = { x: e.clientX, y: e.clientY, t: performance.now(), moved: 0, button: e.button };
    });
    addEventListener('mousemove', (e) => {
      if (this.locked) { this.lookDX += e.movementX; this.lookDY += e.movementY; return; }
      if (this.drag) {
        const dx = e.clientX - this.drag.x, dy = e.clientY - this.drag.y;
        this.drag.moved += Math.abs(dx) + Math.abs(dy);
        this.lookDX += dx * 1.4; this.lookDY += dy * 1.4;
        this.drag.x = e.clientX; this.drag.y = e.clientY;
      }
    });
    addEventListener('mouseup', (e) => {
      if (this.drag) {
        if (this.drag.moved < 6 && performance.now() - this.drag.t < 350 && this.enabled) this.actions.add(e.button === 2 ? 'spell' : 'attack');
        this.drag = null;
      }
    });
    canvas.addEventListener('wheel', (e) => { this.zoom += Math.sign(e.deltaY); e.preventDefault(); }, { passive: false });

    // tactile
    const opts = { passive: false };
    canvas.addEventListener('touchstart', (e) => {
      this.touchMode = true; this.lastDevice = 'touch';
      for (const t of e.changedTouches) {
        if (t.clientX < innerWidth * 0.42 && !this.joy.active && !this.photo) {
          this.joy = { x: 0, y: 0, active: true, id: t.identifier, ox: t.clientX, oy: t.clientY };
          if (this.joyEl) { this.joyEl.style.left = t.clientX + 'px'; this.joyEl.style.top = t.clientY + 'px'; this.joyEl.classList.add('on'); }
        } else if (!this.lookTouch) {
          this.lookTouch = { id: t.identifier, x: t.clientX, y: t.clientY };
        } else if (!this.pinch) {
          this.pinch = { id: t.identifier, d: Math.hypot(t.clientX - this.lookTouch.x, t.clientY - this.lookTouch.y) };
        }
      }
      e.preventDefault();
    }, opts);
    canvas.addEventListener('touchmove', (e) => {
      for (const t of e.changedTouches) {
        if (this.joy.active && t.identifier === this.joy.id) {
          let dx = t.clientX - this.joy.ox, dy = t.clientY - this.joy.oy;
          const R = 56, d = Math.hypot(dx, dy);
          if (d > R) { this.joy.ox += dx * (1 - R / d); this.joy.oy += dy * (1 - R / d); dx *= R / d; dy *= R / d; if (this.joyEl) { this.joyEl.style.left = this.joy.ox + 'px'; this.joyEl.style.top = this.joy.oy + 'px'; } }
          this.joy.x = dx / R; this.joy.y = dy / R;
          if (this.joyKnob) this.joyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
        } else if (this.lookTouch && t.identifier === this.lookTouch.id) {
          if (this.pinch) {
            const p2 = [...e.touches].find((q) => q.identifier === this.pinch.id);
            if (p2) { const d = Math.hypot(t.clientX - p2.clientX, t.clientY - p2.clientY); this.zoom += (this.pinch.d - d) * 0.03; this.pinch.d = d; }
          } else {
            this.lookDX += (t.clientX - this.lookTouch.x) * 2.0; this.lookDY += (t.clientY - this.lookTouch.y) * 2.0;
          }
          this.lookTouch.x = t.clientX; this.lookTouch.y = t.clientY;
        } else if (this.pinch && t.identifier === this.pinch.id && this.lookTouch) {
          const d = Math.hypot(t.clientX - this.lookTouch.x, t.clientY - this.lookTouch.y);
          this.zoom += (this.pinch.d - d) * 0.03; this.pinch.d = d;
        }
      }
      e.preventDefault();
    }, opts);
    const end = (e) => {
      for (const t of e.changedTouches) {
        if (this.joy.active && t.identifier === this.joy.id) this.joyReset();
        if (this.lookTouch && t.identifier === this.lookTouch.id) { this.lookTouch = null; this.pinch = null; }
        if (this.pinch && t.identifier === this.pinch.id) this.pinch = null;
      }
    };
    canvas.addEventListener('touchend', end); canvas.addEventListener('touchcancel', end);

    // boutons tactiles
    document.querySelectorAll('[data-act]').forEach((b) => {
      const act = b.dataset.act;
      b.addEventListener('pointerdown', (e) => {
        e.preventDefault(); e.stopPropagation();
        if (act === 'run') { this.runToggle = !this.runToggle; b.classList.toggle('on', this.runToggle); return; }
        this.actions.add(act); b.classList.add('press');
        if (act === 'attack') this.holdAttack = true;
      });
      const up = () => { b.classList.remove('press'); if (act === 'attack') this.holdAttack = false; };
      b.addEventListener('pointerup', up); b.addEventListener('pointerleave', up); b.addEventListener('pointercancel', up);
    });
  }
  joyReset() {
    this.joy.active = false; this.joy.x = this.joy.y = 0; this.joy.id = null;
    if (this.joyEl) this.joyEl.classList.remove('on');
    if (this.joyKnob) this.joyKnob.style.transform = 'translate(0px, 0px)';
  }
  requestLock() {
    if (this.touchMode) return;
    try { const p = this.canvas.requestPointerLock && this.canvas.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (e) { /* bac à sable : glisser pour regarder */ }
  }
  releaseLock() { try { if (document.pointerLockElement) document.exitPointerLock(); } catch (e) { /* rien */ } }
  // état du frame
  poll() {
    const k = this.keys;
    let mx = 0, my = 0;
    if (k.has('KeyW') || k.has('ArrowUp')) my -= 1;
    if (k.has('KeyS') || k.has('ArrowDown')) my += 1;
    if (k.has('KeyA') || k.has('ArrowLeft')) mx -= 1;
    if (k.has('KeyD') || k.has('ArrowRight')) mx += 1;
    let run = k.has('ShiftLeft') || k.has('ShiftRight') || this.runToggle;
    if (this.joy.active) { mx = this.joy.x; my = this.joy.y; if (Math.hypot(mx, my) > 0.92) run = true; }
    // manette
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (const gp of pads) {
      if (!gp || !gp.connected) continue;
      const dz = (v) => (Math.abs(v) < 0.18 ? 0 : v);
      const ax = dz(gp.axes[0] || 0), ay = dz(gp.axes[1] || 0);
      if (ax || ay) { mx = ax; my = ay; this.lastDevice = 'pad'; }
      this.lookDX += dz(gp.axes[2] || 0) * 14; this.lookDY += dz(gp.axes[3] || 0) * 10;
      const prev = this._padPrev || [];
      const btn = (i) => gp.buttons[i] && gp.buttons[i].pressed;
      const edge = (i, a) => { if (btn(i) && !prev[i]) this.actions.add(a); };
      edge(0, 'jump'); edge(2, 'attack'); edge(3, 'spell'); edge(1, 'interact'); edge(5, 'potion'); edge(9, 'menu'); edge(8, 'journal'); edge(4, 'nova'); edge(6, 'dodge'); edge(11, 'view');
      if (btn(10) || btn(7)) run = true;
      this._padPrev = gp.buttons.map((b) => b.pressed);
      break;
    }
    const len = Math.hypot(mx, my);
    if (len > 1) { mx /= len; my /= len; }
    const out = {
      mx, my, run, look: { dx: this.lookDX * this.sens, dy: this.lookDY * this.sens * (this.invertY ? -1 : 1) }, zoom: this.zoom,
      actions: this.actions, holdAttack: this.holdAttack || (this.drag === null && false),
    };
    this.lookDX = 0; this.lookDY = 0; this.zoom = 0;
    return out;
  }
  clearActions() { this.actions = new Set(); }
}
