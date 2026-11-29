// Tableau de bord : ajout de vidéos, traitement, progression, journal.
"use strict";

let lastLog = 0;
let state = null;

async function refresh() {
  try { state = await C.get("/api/state"); } catch (e) { return; }
  renderBanners();
  renderVideos();
}

function renderBanners() {
  const b = [];
  if (!state.keys.ANTHROPIC_API_KEY) b.push(`<div class="banner">Aucune clé API Anthropic : Claude ne pourra pas choisir les clips. <a href="/settings">Ajouter la clé</a></div>`);
  if (window._wxMissing) b.push(`<div class="banner">WhisperX n'est pas installé : la transcription est impossible. <a href="/components">Installer WhisperX</a></div>`);
  document.getElementById("banners").innerHTML = b.join("");
}

function videoCard(v) {
  const cur = state.jobs.current;
  const running = cur && cur.kind === "video" && cur.video_id === v.id;
  const queued = state.jobs.queued.includes(v.id);
  const steps = state.steps.map((s, i) => {
    const cls = i < v.stage_index ? "done" : (running && i === v.stage_index ? "now" : "");
    return `<span class="step ${cls}">${s.label}</span>`;
  }).join("");
  let actions = "";
  if (running) actions = `<button class="danger" data-act="cancel">Arrêter</button>`;
  else if (queued) actions = `<button disabled>En attente…</button>`;
  else if (!v.done) actions = `<button class="primary" data-act="process">${v.error ? "Réessayer" : (v.stage_index > 0 ? "Reprendre" : "Traiter")}</button>`;
  if (v.stage_index >= 4) actions += `<a href="/video/${v.id}"><button class="${v.done && v.todo ? "primary" : "secondary"}">Revoir les clips${v.todo ? ` (${v.todo})` : ""}</button></a>`;
  if (v.shorts) actions += `<button class="secondary" data-act="shorts" title="Ouvrir le dossier des Shorts verticaux">Shorts 9:16 (${v.shorts})</button>`;
  if (!running) actions += `<button class="ghost" data-act="delete" title="Retirer de la liste">✕</button>`;
  const counts = v.stage_index >= 4
    ? `<span class="counts"><b>${v.approved}</b> validés · <b>${v.todo}</b> à revoir · ${v.rejected} écartés</span> · ` : "";
  return `
  <div class="card video" data-id="${v.id}">
    <div class="title"><span class="tag">${v.kind === "local" ? "Fichier" : v.kind === "remote" ? "Twitch" : "YouTube"}</span><span title="${C.esc(v.url)}">${C.esc(v.title)}</span></div>
    <div class="actions">${actions}</div>
    <div class="meta">${counts}${C.duration(v.duration)}${v.cost ? ` · coût IA ${v.cost.toFixed(2)} $` : ""}</div>
    <div class="steps">${steps}</div>
    ${v.error && !running ? `<div class="err">⚠ ${C.esc(v.error)}</div>` : ""}
    ${running ? `<div class="run"><div class="label"><span>${C.esc(cur.label)}</span><span>${cur.pct != null ? Math.round(cur.pct) + " %" : ""}</span></div>${C.bar(cur.pct)}</div>` : ""}
  </div>`;
}

function renderVideos() {
  const box = document.getElementById("videos");
  document.getElementById("count").textContent = state.videos.length ? `(${state.videos.length})` : "";
  document.getElementById("total-cost").textContent = state.total_cost ? `Coût IA cumulé : ${state.total_cost.toFixed(2)} $` : "";
  document.getElementById("cancel").hidden = !state.jobs.current;
  box.innerHTML = state.videos.length ? state.videos.map(videoCard).join("")
    : `<div class="card empty">Aucune vidéo pour l'instant. Colle une adresse YouTube ou importe un fichier ci-dessus.</div>`;
}

async function pollLogs() {
  try {
    const { logs } = await C.get(`/api/logs?after=${lastLog}`);
    if (!logs.length) return;
    const box = document.getElementById("logs");
    const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 40;
    for (const r of logs) {
      const div = document.createElement("div");
      div.className = r.level >= 40 ? "e" : r.level >= 30 ? "w" : "";
      div.innerHTML = `<span class="t">${r.time}</span>${C.esc(r.msg)}`;
      box.appendChild(div);
      lastLog = r.seq;
    }
    while (box.children.length > 800) box.firstChild.remove();
    if (atBottom) box.scrollTop = box.scrollHeight;
  } catch (e) { /* ignore */ }
}

async function afterAdd(ids) {
  if (document.getElementById("autostart").checked) {
    for (const id of ids) await C.post(`/api/videos/${id}/process`);
  }
  refresh();
}

document.getElementById("url-form").addEventListener("submit", async (e) => {
  e.preventDefault();
  const input = document.getElementById("url");
  const url = input.value.trim();
  if (!url) return;
  const btn = e.submitter;
  btn.disabled = true;
  C.toast("Lecture de l'adresse…");
  try {
    const r = await C.post("/api/videos/url", { url });
    C.toast(`${r.new} vidéo(s) ajoutée(s)${r.known ? `, ${r.known} déjà connue(s)` : ""}${r.short ? `, ${r.short} trop courte(s)` : ""}`);
    input.value = "";
    await refresh();
    if (document.getElementById("autostart").checked && r.new) await C.post("/api/process-all");
    refresh();
  } catch (err) { C.toast(err.message, true); }
  btn.disabled = false;
});

// ── Import d'un fichier local ──
const dlg = document.getElementById("import-dialog");
document.getElementById("import-btn").addEventListener("click", async () => {
  let path = "";
  if (C.hasNative()) {
    path = await C.native("choose_video");
    if (!path) return;
  }
  document.getElementById("imp-path").value = path || "";
  const name = (path || "").split(/[\\/]/).pop().replace(/\.[^.]+$/, "");
  document.getElementById("imp-title").value = name;
  document.getElementById("imp-yt").value = "";
  dlg.hidden = false;
  document.getElementById(path ? "imp-title" : "imp-path").focus();
});
document.getElementById("imp-cancel").addEventListener("click", () => (dlg.hidden = true));
document.getElementById("imp-ok").addEventListener("click", async () => {
  const body = { path: document.getElementById("imp-path").value, title: document.getElementById("imp-title").value,
                 youtube_url: document.getElementById("imp-yt").value };
  try {
    const r = await C.post("/api/videos/local", body);
    dlg.hidden = true;
    C.toast(r.new ? "Fichier ajouté" : "Ce fichier est déjà dans la liste");
    afterAdd([r.id]);
  } catch (err) { C.toast(err.message, true); }
});

// ── Actions sur les vidéos ──
document.getElementById("videos").addEventListener("click", async (e) => {
  const btn = e.target.closest("button[data-act]");
  if (!btn) return;
  const id = Number(btn.closest(".video").dataset.id);
  try {
    if (btn.dataset.act === "process") await C.post(`/api/videos/${id}/process`);
    if (btn.dataset.act === "shorts") return C.post(`/api/radar/videos/${id}/open-exports`);
    if (btn.dataset.act === "cancel") await C.post("/api/cancel");
    if (btn.dataset.act === "delete") {
      if (!confirm("Retirer cette vidéo de la liste ? Les fichiers déjà produits restent sur le disque.")) return;
      await C.post(`/api/videos/${id}/delete`);
    }
    refresh();
  } catch (err) { C.toast(err.message, true); }
});
document.getElementById("process-all").addEventListener("click", async () => {
  const r = await C.post("/api/process-all");
  C.toast(r.queued ? `${r.queued} vidéo(s) mise(s) en file` : "Rien à traiter");
  refresh();
});
document.getElementById("cancel").addEventListener("click", async () => { await C.post("/api/cancel"); refresh(); });
document.getElementById("open-log").addEventListener("click", (e) => { e.preventDefault(); C.post("/api/open", { what: "log" }); });

// WhisperX installé ? (vérification lente, faite une fois en arrière-plan)
C.get("/api/components").then((c) => { window._wxMissing = !c.whisperx.ok; if (state) renderBanners(); }).catch(() => {});

refresh();
pollLogs();
setInterval(refresh, 1500);
setInterval(pollLogs, 1000);
