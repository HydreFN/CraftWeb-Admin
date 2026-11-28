// Outils communs à toutes les pages : appels API, notifications, indicateur de traitement.
"use strict";

const C = {
  esc(s) {
    return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  },
  toast(msg, isError = false) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.className = "toast" + (isError ? " error" : "");
    t.hidden = false;
    clearTimeout(t._timer);
    t._timer = setTimeout(() => (t.hidden = true), isError ? 7000 : 2500);
  },
  async get(path) {
    const res = await fetch(path);
    if (!res.ok) throw new Error(`erreur ${res.status}`);
    return res.json();
  },
  async post(path, body) {
    const res = await fetch(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body || {}) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.detail || `erreur ${res.status}`);
    return data;
  },
  // Fonctions natives de la fenêtre (sélecteur de fichier…), absentes dans un simple navigateur.
  async native(name, ...args) {
    if (window.pywebview && window.pywebview.api && window.pywebview.api[name]) return window.pywebview.api[name](...args);
    return undefined;
  },
  hasNative() { return !!(window.pywebview && window.pywebview.api); },
  bar(pct) {
    return pct == null ? `<div class="bar indeterminate"><i></i></div>` : `<div class="bar"><i style="width:${Math.max(2, pct)}%"></i></div>`;
  },
  duration(sec) {
    if (!sec) return "";
    const h = Math.floor(sec / 3600), m = Math.round((sec % 3600) / 60);
    return h ? `${h} h ${String(m).padStart(2, "0")}` : `${m} min`;
  },
};

// Petit encart « traitement en cours » dans la barre latérale, sur toutes les pages.
(function sideJob() {
  const el = document.getElementById("side-job");
  if (!el) return;
  async function tick() {
    try {
      const s = await C.get("/api/state");
      const cur = s.jobs.current;
      if (!cur) { el.innerHTML = s.jobs.queued.length ? `${s.jobs.queued.length} en attente` : ""; }
      else {
        const v = s.videos.find((x) => x.id === cur.video_id);
        const name = cur.kind === "install" ? "Installation" : (v ? v.title : "Traitement");
        el.innerHTML = `<b>${C.esc(name).slice(0, 40)}</b><br>${C.esc(cur.label)}${cur.pct != null ? ` — ${Math.round(cur.pct)} %` : ""}${C.bar(cur.pct)}`;
      }
    } catch (e) { /* serveur en cours d'arrêt */ }
  }
  tick();
  setInterval(tick, 2000);
})();
