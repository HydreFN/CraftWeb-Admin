// Interface : chargement, titre, HUD, dialogues, panneaux (journal, inventaire, carte, options, boutique), mini-carte
import { QUESTS, questObjective, SHOPS, NPC_NAMES } from './quests.js';

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ico = (id, style = '') => `<svg class="i" style="${style}"><use href="#i-${id}"/></svg>`;

export class UI {
  constructor() {
    this.el = {};
    for (const id of ['loading', 'ldTxt', 'ldBar', 'title', 'bNew', 'bCont', 'bOptT', 'bFullT', 'tHint', 'hud', 'hpBar', 'hpTxt', 'mpBar', 'mpTxt', 'xpBar', 'lvl', 'gold', 'shardN',
      'mini', 'region', 'tracker', 'toasts', 'banner', 'boss', 'bossBar', 'prompt', 'touch', 'dmg', 'dlg', 'panel', 'tabs', 'pbody', 'death', 'deathTxt', 'bRevive', 'ending', 'bEnd', 'fade',
      'bMenu', 'bJour', 'bMap', 'tbInt', 'tbSpell', 'tbNova', 'potCnt', 'vign']) this.el[id] = $(id);
    this.mctx = this.el.mini.getContext('2d');
    this.dlgState = null; this.dns = []; this.bannerT = 0; this.panelOpen = null;
    this.el.dlg.addEventListener('pointerdown', (e) => { if (e.target.tagName !== 'BUTTON') { e.preventDefault(); this.advance(); } });
  }
  loading(p, label) { this.el.ldBar.style.width = Math.round(p * 100) + '%'; if (label) this.el.ldTxt.textContent = label; }
  hideLoading() { this.el.loading.classList.add('hide'); }
  showTitle(hasSave, touch) {
    this.el.title.classList.remove('hide');
    this.el.bCont.classList.toggle('hide', !hasSave);
    this.el.bNew.textContent = hasSave ? 'Nouvelle partie' : 'Commencer l’aventure';
    this.el.tHint.innerHTML = touch
      ? 'Pouce gauche : marcher (à fond pour courir) · glisser à droite : regarder · pincer pour zoomer (à fond : vue subjective) · boutons : sorts, esquive, saut, interaction'
      : 'ZQSD / WASD : marcher · souris : regarder · clic : Trait d’Astre · clic droit : Feu Astral · C : esquive · T : vue subjective · E : parler · Espace : sauter · Maj : courir';
  }
  hideTitle() { this.el.title.classList.add('hide'); }
  hud(on, touch) { this.el.hud.classList.toggle('hide', !on); this.el.touch.classList.toggle('hide', !touch); }

  stats(S) {
    const e = this.el;
    e.hpBar.style.width = Math.max(0, S.hp / S.maxHp * 100) + '%'; e.hpTxt.textContent = `${Math.ceil(S.hp)} / ${S.maxHp}`;
    e.mpBar.style.width = Math.max(0, S.mp / S.maxMp * 100) + '%'; e.mpTxt.textContent = `${Math.floor(S.mp)} / ${S.maxMp}`;
    e.xpBar.style.width = Math.min(100, S.xp / (S.lvl * 60) * 100) + '%';
    e.lvl.textContent = S.lvl; e.gold.textContent = S.gold; e.shardN.textContent = S.shards; e.potCnt.textContent = S.potions;
    e.tbSpell.style.opacity = S.spells.astral ? 1 : 0.35;
    e.tbNova.classList.toggle('hide', !S.spells.nova);
    const low = S.hp / S.maxHp;
    e.vign.style.boxShadow = low < 0.3 ? `inset 0 0 ${80 + (0.3 - low) * 300}px rgba(160,0,20,${0.35 + (0.3 - low)})` : 'none';
  }
  region(name) { this.el.region.textContent = name; }
  banner(title, sub = '') {
    const b = this.el.banner;
    b.querySelector('h2').textContent = title; b.querySelector('p').textContent = sub;
    b.classList.add('on'); this.bannerT = 3.2;
  }
  toast(html, dur = 4) {
    const d = document.createElement('div');
    d.className = 'toast'; d.innerHTML = html;
    this.el.toasts.appendChild(d);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstChild.remove();
    setTimeout(() => d.classList.add('out'), dur * 1000);
    setTimeout(() => d.remove(), dur * 1000 + 500);
  }
  prompt(text, key = 'E') {
    const p = this.el.prompt;
    if (!text) { p.classList.add('hide'); this.el.tbInt.classList.remove('ready'); this._prompt = ''; return; }
    if (this._prompt !== text) { p.innerHTML = `<kbd>${esc(key)}</kbd>${esc(text)}`; this._prompt = text; }
    p.classList.remove('hide'); this.el.tbInt.classList.add('ready');
  }
  tracker(title, obj, ang, dist) {
    const t = this.el.tracker;
    if (!title) { t.classList.add('hide'); return; }
    t.classList.remove('hide');
    const key = title + obj;
    if (this._trk !== key) {
      t.innerHTML = `<h3>${ico('star')}${esc(title)}</h3><div>${esc(obj)}</div><div class="dir"><svg class="i" id="trkArrow"><use href="#i-arrow"/></svg><span id="trkDist"></span></div>`;
      this._trk = key;
    }
    const a = $('trkArrow'), d = $('trkDist');
    if (ang == null) { a.style.visibility = 'hidden'; d.textContent = ''; }
    else { a.style.visibility = 'visible'; a.style.transform = `rotate(${ang}rad)`; d.textContent = dist < 8 ? 'Tout près' : `${Math.round(dist)} m`; }
  }
  boss(show, frac = 1) { this.el.boss.classList.toggle('hide', !show); this.el.bossBar.style.width = Math.max(0, frac * 100) + '%'; }
  dmg(x, y, text, cls = '') {
    const d = document.createElement('div');
    d.className = 'dn ' + cls; d.textContent = text;
    d.style.left = x + 'px'; d.style.top = y + 'px';
    this.el.dmg.appendChild(d);
    this.dns.push({ d, t: 0, x, y, vx: (Math.random() - 0.5) * 30 });
    if (this.dns.length > 24) { this.dns[0].d.remove(); this.dns.shift(); }
  }
  update(dt) {
    if (this.bannerT > 0) { this.bannerT -= dt; if (this.bannerT <= 0) this.el.banner.classList.remove('on'); }
    for (let i = this.dns.length - 1; i >= 0; i--) {
      const n = this.dns[i]; n.t += dt;
      n.y -= dt * 60; n.x += n.vx * dt;
      n.d.style.left = n.x + 'px'; n.d.style.top = n.y + 'px'; n.d.style.opacity = Math.max(0, 1 - n.t / 1.1);
      if (n.t > 1.1) { n.d.remove(); this.dns.splice(i, 1); }
    }
    const s = this.dlgState;
    if (s && s.typing) {
      s.shown = Math.min(s.full.length, s.shown + dt * 48);
      s.txtEl.textContent = s.full.slice(0, Math.floor(s.shown));
      s.blip -= dt;
      if (s.blip <= 0) { s.blip = 0.07; s.onBlip && s.onBlip(); }
      if (s.shown >= s.full.length) this.finishTyping();
    }
  }

  // ---------- dialogue ----------
  dialog(name, lines, { onAct, onBlip, onEnd, hearts = -1 } = {}) {
    const d = this.el.dlg;
    d.classList.remove('hide');
    document.body.classList.add('talking');
    const who = d.querySelector('.who');
    who.textContent = name;
    if (hearts >= 0) { const h = document.createElement('span'); h.className = 'aff'; h.title = 'Amitié'; h.innerHTML = '♥'.repeat(hearts) + '<i>' + '♥'.repeat(3 - hearts) + '</i>'; who.appendChild(h); }
    this.dlgState = { queue: [...lines], txtEl: d.querySelector('.txt'), chEl: d.querySelector('.ch'), nx: d.querySelector('.nx'), onAct, onBlip, onEnd, typing: false, full: '', shown: 0, blip: 0, line: null };
    this.nextLine();
  }
  get inDialog() { return !!this.dlgState; }
  nextLine() {
    const s = this.dlgState;
    if (!s) return;
    const line = s.queue.shift();
    if (!line) { this.closeDialog(); return; }
    s.line = line; s.full = line.t; s.shown = 0; s.typing = true;
    s.chEl.innerHTML = ''; s.nx.style.visibility = 'hidden';
    if (line.act && s.onAct) s.onAct(line.act);
  }
  finishTyping() {
    const s = this.dlgState;
    if (!s) return;
    s.typing = false; s.txtEl.textContent = s.full;
    const line = s.line;
    if (line.choices) {
      s.chEl.innerHTML = '';
      s.chEl.classList.toggle('row', line.choices.length <= 3 && line.choices.every((c) => c.t.length <= 22));
      line.choices.forEach((c, i) => {
        const b = document.createElement('button');
        b.textContent = c.t;
        b.addEventListener('click', (e) => { e.stopPropagation(); this.choose(i); });
        s.chEl.appendChild(b);
      });
      s.nx.style.visibility = 'hidden';
    } else s.nx.style.visibility = 'visible';
  }
  choose(i) {
    const s = this.dlgState;
    if (!s || !s.line || !s.line.choices) return;
    const c = s.line.choices[i];
    s.line = { t: '' };
    if (c.act && s.onAct) s.onAct(c.act);
    if (c.then) s.queue.unshift(...c.then);
    this.nextLine();
  }
  advance() {
    const s = this.dlgState;
    if (!s) return;
    if (s.typing) { s.shown = s.full.length; this.finishTyping(); return; }
    if (s.line && s.line.choices) return;
    this.nextLine();
  }
  choiceKey(n) { const s = this.dlgState; if (s && !s.typing && s.line && s.line.choices && s.line.choices[n]) this.choose(n); }
  closeDialog() {
    const s = this.dlgState;
    this.el.dlg.classList.add('hide');
    document.body.classList.remove('talking');
    this.dlgState = null;
    if (s && s.onEnd) s.onEnd();
  }

  // ---------- panneaux ----------
  openPanel(tab, G) {
    this.panelOpen = tab; this.G = G;
    this.el.panel.classList.remove('hide');
    const tabs = tab === 'shop' ? [['shop', G.shopKind === 'grik' ? 'Échoppe de Grik' : 'Boutique de Gaspard', 'coin']] : [['journal', 'Journal', 'book'], ['inventory', 'Sac', 'bag'], ['map', 'Carte', 'map'], ['options', 'Options', 'gear']];
    this.el.tabs.innerHTML = tabs.map(([id, n, ic]) => `<button data-tab="${id}" class="${id === tab ? 'on' : ''}">${ico(ic)}${n}</button>`).join('') + `<button class="x" data-tab="close" aria-label="Fermer">${ico('x')}</button>`;
    this.el.tabs.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { G.audio.play('ui'); if (b.dataset.tab === 'close') G.closePanel(); else this.openPanel(b.dataset.tab, G); }));
    this.renderPanel();
  }
  closePanel() { this.el.panel.classList.add('hide'); this.panelOpen = null; }
  renderPanel() {
    const G = this.G, S = G.S, body = this.el.pbody, tab = this.panelOpen;
    if (tab === 'journal') {
      const ids = Object.keys(S.quests);
      const act = ids.filter((k) => !S.quests[k].done), done = ids.filter((k) => S.quests[k].done);
      const q = (k) => { const def = QUESTS[k], st = S.quests[k]; return `<div class="q ${st.done ? 'done' : ''}"><b>${esc(def.title)}</b><span class="tag ${def.kind === 'side' ? 'side' : ''}">${def.kind === 'main' ? 'Principale' : 'Secondaire'}</span><p>${st.done ? 'Accomplie.' : esc(questObjective(S, k))}</p></div>`; };
      body.innerHTML = `<h3>Quêtes en cours</h3>${act.length ? act.map(q).join('') : '<p>Aucune quête en cours. Parlez aux habitants de Brumeval.</p>'}${done.length ? `<h3>Quêtes accomplies</h3>${done.map(q).join('')}` : ''}`;
    } else if (tab === 'inventory') {
      const items = [];
      const it = (ic, col, name, desc, btn) => items.push(`<div class="it"><div class="ico" style="color:${col}">${ico(ic)}</div><div><b>${esc(name)}</b><small>${esc(desc)}</small></div>${btn || ''}</div>`);
      it('flask', '#ff8fa0', `Potions de soin × ${S.potions}`, 'Rend 60 points de vie.', S.potions ? '<button class="btn small act" data-use="potion">Boire</button>' : '');
      it('drop', '#7aa8ff', `Éthers bleus × ${S.ethers}`, 'Rend 60 points de magie.', S.ethers ? '<button class="btn small act" data-use="ether">Boire</button>' : '');
      it('bolt', '#bfe3ff', `Bâton de l’Errant +${S.staffLvl}`, `Trait d’Astre : ${Math.round(G.boltDamage())} dégâts.`);
      if (S.spells.astral) it('flame', '#ffb36a', 'Feu Astral', `Explosion de ${Math.round(G.fireDamage())} dégâts. Coûte 18 magie.`);
      if (S.spells.nova) it('star', '#cfe6ff', 'Nova Lunaire', `Onde de ${Math.round(G.novaDamage())} dégâts autour de vous, qui repousse les ennemis. Coûte 30 magie.`);
      if (S.charmLvl) it('heart', '#ff8fa0', `Talisman de fer +${S.charmLvl}`, 'Vie maximum augmentée.');
      if (S.amulet) it('amulet', '#9fd2ff', 'Amulette d’Astrelune', 'Sorts renforcés de 20 %.');
      if (S.elixir) it('flask', '#9dffb0', 'Élixir de Vitalité', 'Vie maximum +20 (déjà bu).');
      if (S.crown) it('crown', '#f6c770', 'Couronne d’Astrelune', 'Vie +40, sorts +25 %.');
      const f = S.flags;
      if (S.quests.main2 && !S.quests.main2.done) {
        for (const [k, n, c] of [['mushBlue', 'Champignon bleu', '#5a9bff'], ['mushPink', 'Champignon rose', '#ff6ac0'], ['mushGreen', 'Champignon vert', '#4dff9a']]) if (S.picked[k]) it('mush', c, n, 'Ingrédient pour Zéphyrin.');
        if (f.scale) it('scale', '#cfe6ff', 'Écaille de Lune', 'Elle brille comme un bout de ciel.');
      }
      if (f.ember && !(S.quests.main3 && S.quests.main3.done)) it('ember', '#ff9a4a', 'Braise Éternelle', 'Chaude, mais elle ne brûle pas.');
      it('star', '#bfe3ff', `Éclats d’Étoile × ${S.shards}`, 'La Sentinelle d’Astrelune les recherche.');
      it('coin', '#f6c770', `${S.gold} pièces d’or`, 'Dépensez-les à la forge de Gaspard.');
      body.innerHTML = `<div class="grid">${items.join('')}</div>`;
      body.querySelectorAll('[data-use]').forEach((b) => b.addEventListener('click', () => { G.useItem(b.dataset.use); this.renderPanel(); }));
    } else if (tab === 'map') {
      body.innerHTML = '<canvas id="bigmap" width="720" height="720"></canvas><p style="text-align:center;color:var(--mute);margin:10px 0 0">Losange doré : objectif en cours · flèche : vous</p>';
      this.drawBigMap($('bigmap'), G);
    } else if (tab === 'options') {
      const o = G.settings;
      body.innerHTML = `
        <div class="opt"><label for="oQ">Qualité graphique</label><div style="display:flex;gap:8px;flex-wrap:wrap"><select id="oQ"><option value="0">Basse</option><option value="1">Moyenne</option><option value="2">Haute</option></select><button class="btn small" id="oQa">Appliquer</button></div></div>
        <div class="opt"><label for="oS">Sensibilité de la caméra</label><input type="range" id="oS" min="0.3" max="2.2" step="0.05"></div>
        <div class="opt"><label for="oI">Inverser l’axe vertical</label><select id="oI"><option value="0">Non</option><option value="1">Oui</option></select></div>
        <div class="opt"><label for="oV">Volume général</label><input type="range" id="oV" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oM">Musique</label><input type="range" id="oM" min="0" max="1" step="0.05"></div>
        <div class="opt"><label for="oX">Effets sonores</label><input type="range" id="oX" min="0" max="1" step="0.05"></div>
        <div class="opt"><label>Écran</label><button class="btn small" id="oF">${ico('full')}Plein écran</button></div>
        <h3 style="margin-top:16px">Commandes</h3>
        <div class="keys">
          <kbd>ZQSD / WASD</kbd><span>Se déplacer (flèches aussi)</span><kbd>Souris</kbd><span>Regarder (cliquez dans le jeu pour capturer la souris, glissez sinon)</span>
          <kbd>Clic gauche / F</kbd><span>Trait d’Astre (vise l’ennemi le plus proche)</span><kbd>Clic droit / G</kbd><span>Feu Astral (une fois appris)</span>
          <kbd>C</kbd><span>Pas d’ombre : un bond magique qui esquive les coups</span><kbd>E</kbd><span>Parler, ramasser, ouvrir</span><kbd>Espace</kbd><span>Sauter</span><kbd>Maj</kbd><span>Courir</span><kbd>R</kbd><span>Boire une potion</span>
          <kbd>J / M / I</kbd><span>Journal, carte, sac</span><kbd>T</kbd><span>Vue à la première personne / à la troisième personne</span><kbd>H</kbd><span>Mode photo (interface masquée)</span><kbd>V</kbd><span>Nova Lunaire (une fois apprise)</span><kbd>Échap</kbd><span>Menu</span><kbd>Manette</kbd><span>Sticks, A saut, X sort, Y feu, B parler, LT esquive, LB nova, stick droit enfoncé : vue</span>
          <kbd>Tactile</kbd><span>Pouce gauche pour marcher, glisser à droite pour regarder, pincer pour zoomer</span>
        </div>
        <div class="opt" style="border:0;margin-top:12px"><label>Partie</label><button class="btn small" id="oR">Recommencer depuis le début</button></div>
        <p style="color:var(--mute);font-size:14px">La partie est sauvegardée automatiquement dans ce navigateur.</p>
        <p style="color:var(--mute);font-size:13px">Habitants : modèles 3D et animations de Quaternius (CC0 et licence Quaternius), adaptés pour Ombrelune.</p>`;
      $('oQ').value = String(o.quality); $('oS').value = o.sens; $('oI').value = o.invertY ? '1' : '0';
      $('oV').value = o.vol.master; $('oM').value = o.vol.music; $('oX').value = o.vol.sfx;
      $('oQa').addEventListener('click', () => G.setQuality(Number($('oQ').value)));
      $('oS').addEventListener('input', (e) => G.setSetting('sens', Number(e.target.value)));
      $('oI').addEventListener('change', (e) => G.setSetting('invertY', e.target.value === '1'));
      for (const [id, k] of [['oV', 'master'], ['oM', 'music'], ['oX', 'sfx']]) $(id).addEventListener('input', (e) => G.setVolume(k, Number(e.target.value)));
      $('oF').addEventListener('click', () => G.fullscreen());
      let armed = false;
      $('oR').addEventListener('click', (e) => { if (!armed) { armed = true; e.target.textContent = 'Confirmer : tout effacer ?'; return; } G.resetGame(); });
    } else if (tab === 'shop') {
      body.innerHTML = `<p style="margin-top:0">Votre bourse : ${ico('coin', 'color:var(--gold)')} <b style="color:var(--gold)">${S.gold}</b> pièces</p><div class="grid">${(SHOPS[G.shopKind] || SHOPS.gaspard).map((it) => {
        const lvl = it.id === 'staff' ? S.staffLvl : it.id === 'charm' ? S.charmLvl : it.id === 'lucky' ? (S.flags.lucky ? 1 : 0) : 0;
        const maxed = it.max && lvl >= it.max;
        const price = it.price * (it.max ? lvl + 1 : 1);
        return `<div class="it"><div class="ico" style="color:${{ potion: '#ff8fa0', potion2: '#ff8fa0', ether: '#7aa8ff', staff: '#bfe3ff', charm: '#ff8fa0', lucky: '#f6c770' }[it.id]}">${ico({ potion: 'flask', potion2: 'flask', ether: 'drop', staff: 'bolt', charm: 'heart', lucky: 'coin' }[it.id])}</div><div><b>${esc(it.name)}</b><small>${esc(it.desc)}${it.max ? ` Niveau ${lvl}/${it.max}.` : ''}</small></div>${maxed ? '<small class="act">Maximum</small>' : `<button class="btn small act" data-buy="${it.id}" ${S.gold < price ? 'disabled style="opacity:.45"' : ''}>${price} or</button>`}</div>`;
      }).join('')}</div>`;
      body.querySelectorAll('[data-buy]').forEach((b) => b.addEventListener('click', () => { G.buy(b.dataset.buy); this.renderPanel(); }));
    }
  }

  // ---------- cartes ----------
  minimap(G) {
    const c = this.mctx, W = c.canvas.width, R = W / 2, img = G.mapImg;
    if (!img) return;
    const p = G.player.pos, th = G.cam.yaw;
    const scale = W / 150; // pixels de canevas par mètre
    const k = img.width / 520;
    c.save();
    c.clearRect(0, 0, W, W);
    c.beginPath(); c.arc(R, R, R - 1, 0, Math.PI * 2); c.clip();
    c.fillStyle = '#0a0c22'; c.fillRect(0, 0, W, W);
    c.translate(R, R); c.rotate(th);
    c.drawImage(img, -(p.x + 260) * k * (scale / k), -(p.z + 260) * k * (scale / k), img.width * (scale / k), img.height * (scale / k));
    // marqueurs
    for (const m of G.mapMarkers()) {
      const x = (m.x - p.x) * scale, y = (m.z - p.z) * scale;
      const d = Math.hypot(x, y), lim = R - 10;
      let mx = x, my = y;
      if (d > lim) { if (!m.edge) continue; mx = x / d * lim; my = y / d * lim; }
      c.save(); c.translate(mx, my); c.rotate(-th);
      if (m.type === 'quest') { c.fillStyle = '#f6c770'; c.strokeStyle = '#2a1606'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, -9); c.lineTo(7, 0); c.lineTo(0, 9); c.lineTo(-7, 0); c.closePath(); c.fill(); c.stroke(); }
      else { c.fillStyle = m.color; c.beginPath(); c.arc(0, 0, m.r || 4, 0, Math.PI * 2); c.fill(); }
      c.restore();
    }
    c.restore();
    // joueur
    const fy = G.player.yaw;
    c.save(); c.translate(R, R); c.rotate(th - fy + Math.PI);
    c.fillStyle = '#ffffff'; c.strokeStyle = '#10122e'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -11); c.lineTo(8, 9); c.lineTo(0, 4); c.lineTo(-8, 9); c.closePath(); c.fill(); c.stroke();
    c.restore();
    // nord
    c.fillStyle = '#ff8a8a'; c.font = '700 22px Cinzel, serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('N', R + Math.sin(th) * (R - 16), R - Math.cos(th) * (R - 16));
    c.strokeStyle = 'rgba(180,195,255,.5)'; c.lineWidth = 3; c.beginPath(); c.arc(R, R, R - 2, 0, Math.PI * 2); c.stroke();
  }
  drawBigMap(cv, G) {
    const c = cv.getContext('2d'), W = cv.width, img = G.mapImg;
    c.drawImage(img, 0, 0, W, W);
    const tx = (x) => (x + 260) / 520 * W, tz = (z) => (z + 260) / 520 * W;
    c.font = '700 17px Cinzel, serif'; c.textAlign = 'center';
    for (const [n, x, z] of [['Brumeval', 0, -10], ['Citadelle d’Astrelune', 0, -205], ['Pointe-aux-Lunes', 168, -62], ['Gorge des Lueurs', -90, 60], ['Bois-Lumière', 60, 140], ['Clairière', 32, 190], ['Ruines de Vieille-Garde', -112, 205], ['Hameau-de-Pierre', -68, -78], ['Cercle des Veilleurs', -128, 36]]) {
      c.fillStyle = 'rgba(0,0,0,.65)'; c.fillText(n, tx(x) + 1, tz(z) + 1); c.fillStyle = '#f2eeff'; c.fillText(n, tx(x), tz(z));
    }
    for (const m of G.mapMarkers(true)) {
      const x = tx(m.x), y = tz(m.z);
      if (m.type === 'quest') { c.fillStyle = '#f6c770'; c.strokeStyle = '#2a1606'; c.lineWidth = 2; c.beginPath(); c.moveTo(x, y - 11); c.lineTo(x + 8, y); c.lineTo(x, y + 11); c.lineTo(x - 8, y); c.closePath(); c.fill(); c.stroke(); }
      else { c.fillStyle = m.color; c.beginPath(); c.arc(x, y, (m.r || 4) * 0.9, 0, Math.PI * 2); c.fill(); }
    }
    const p = G.player.pos, fy = G.player.yaw;
    c.save(); c.translate(tx(p.x), tz(p.z)); c.rotate(Math.PI - fy);
    c.fillStyle = '#fff'; c.strokeStyle = '#10122e'; c.lineWidth = 2;
    c.beginPath(); c.moveTo(0, -12); c.lineTo(9, 10); c.lineTo(0, 5); c.lineTo(-9, 10); c.closePath(); c.fill(); c.stroke();
    c.restore();
  }

  fade(on) { this.el.fade.classList.toggle('on', on); return new Promise((r) => setTimeout(r, 650)); }
  death(show, txt) { this.el.death.classList.toggle('hide', !show); if (txt) this.el.deathTxt.textContent = txt; }
  ending(show) { this.el.ending.classList.toggle('hide', !show); }
}
