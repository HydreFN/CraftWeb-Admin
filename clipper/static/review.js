// Revue des clips : rendu des cartes, sauvegarde automatique, raccourcis clavier.
"use strict";

const clips = window.CLIPS || [];
const root = document.getElementById("clips");
let active = 0;
const pending = {}; // id -> {ds, de} ajustement en attente
const saveTimers = {};

const STATUS_LABEL = { candidate: "À revoir", approved: "Validé", rejected: "Rejeté" };

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function toast(msg, isError = false) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.className = "toast" + (isError ? " error" : "");
  t.hidden = false;
  clearTimeout(t._timer);
  t._timer = setTimeout(() => (t.hidden = true), isError ? 6000 : 2000);
}

async function api(path, body) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body || {}),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.detail || `erreur ${res.status}`);
  return data;
}

function fmt(sec) {
  const s = Math.max(0, Math.floor(sec + 1e-6));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), r = s % 60;
  const mm = String(m).padStart(2, "0"), ss = String(r).padStart(2, "0");
  return h ? `${h}:${mm}:${ss}` : `${mm}:${ss}`;
}

function card(c, idx) {
  const p = pending[c.id] || { ds: 0, de: 0 };
  const dur = c.end + p.de - (c.start + p.ds);
  const titles = (c.titles.length ? c.titles : [c.chosen_title]).map((t, k) => `
      <label class="title-opt">
        <input type="radio" name="t${c.id}" value="${k}" ${t === c.chosen_title ? "checked" : ""}>
        <input type="text" class="title-in" data-k="${k}" value="${esc(t)}" maxlength="100">
        <span class="count ${t.length > 60 ? "over" : ""}">${t.length}/60</span>
      </label>`).join("");
  const frames = c.frame_urls.map((u, k) => `
      <img src="${u}" class="frame ${k === c.frame_index ? "chosen" : ""}" data-k="${k}" title="Utiliser cette image" loading="lazy">`).join("");
  return `
  <section class="clip status-${c.status} ${idx === active ? "active" : ""}" id="clip-${c.id}" data-idx="${idx}">
    <div class="left">
      ${c.video_url ? `<video controls preload="metadata" src="${c.video_url}"></video>` : `<div class="novideo">Pas encore découpé</div>`}
      <div class="bounds">
        <div class="range">${fmt(c.start + p.ds)} → ${fmt(c.end + p.de)} <b>(${(dur / 60).toFixed(2)} min)</b>
          ${p.ds || p.de ? `<span class="pending">ajustement en attente : début ${p.ds >= 0 ? "+" : ""}${p.ds} s, fin ${p.de >= 0 ? "+" : ""}${p.de} s</span>` : ""}
        </div>
        <div class="btns">
          <span>Début</span><button data-act="ds" data-v="-1">−1 s</button><button data-act="ds" data-v="1">+1 s</button>
          <span>Fin</span><button data-act="de" data-v="-1">−1 s</button><button data-act="de" data-v="1">+1 s</button>
          <button data-act="apply" class="primary" ${p.ds || p.de ? "" : "disabled"}>Appliquer</button>
          ${window.SOURCE_URL ? `<a href="${window.SOURCE_URL}&t=${Math.floor(c.start)}s" target="_blank" rel="noopener" class="src">Source à ${c.start_ts}</a>` : `<span class="src muted">Source à ${c.start_ts}</span>`}
        </div>
      </div>
      <div class="thumb">
        ${c.thumb_url ? `<img src="${c.thumb_url}" class="thumb-img" alt="Miniature">` : ""}
        <div class="frames">${frames}</div>
      </div>
    </div>
    <div class="right">
      <div class="head">
        <span class="score s${Math.floor((c.score || 0) / 10)}">${c.score}</span>
        <span class="badge">${STATUS_LABEL[c.status] || c.status}</span>
      </div>
      <p class="topic">${esc(c.topic)}</p>
      <p class="reason muted">${esc(c.reason)}</p>
      <h3>Titre</h3>
      ${titles}
      <h3>Texte de la miniature</h3>
      <div class="row"><input type="text" class="thumb-text" value="${esc(c.thumb_text)}"><button data-act="rethumb">Appliquer</button></div>
      <h3>Description</h3>
      <textarea class="desc" rows="6">${esc(c.description)}</textarea>
      <h3>Tags</h3>
      <input type="text" class="tags" value="${esc(c.tags.join(", "))}">
      <div class="actions">
        <button data-act="approved" class="ok">Valider (V)</button>
        <button data-act="rejected" class="ko">Rejeter (X)</button>
        ${c.status !== "candidate" ? `<button data-act="candidate" class="ghost">Remettre en attente (U)</button>` : ""}
      </div>
    </div>
  </section>`;
}

function render(focus = true) {
  root.innerHTML = clips.map(card).join("");
  const done = clips.filter((c) => c.status !== "candidate").length;
  document.getElementById("progress").textContent = clips.length ? `${done}/${clips.length} revus` : "";
  if (focus) scrollToActive(false);
}

function rerenderOne(idx) {
  const el = document.getElementById(`clip-${clips[idx].id}`);
  const wrap = document.createElement("div");
  wrap.innerHTML = card(clips[idx], idx);
  el.replaceWith(wrap.firstElementChild);
  const done = clips.filter((c) => c.status !== "candidate").length;
  document.getElementById("progress").textContent = `${done}/${clips.length} revus`;
}

function scrollToActive(smooth = true) {
  document.querySelectorAll(".clip").forEach((el, i) => el.classList.toggle("active", i === active));
  const el = root.children[active];
  if (el) el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
}

function collectMeta(idx) {
  const el = root.children[idx];
  const titles = [...el.querySelectorAll(".title-in")].map((i) => i.value.trim());
  const checked = el.querySelector('input[type=radio]:checked');
  const chosen = titles[checked ? Number(checked.value) : 0] || titles[0];
  return {
    titles,
    chosen_title: chosen,
    description: el.querySelector(".desc").value,
    tags: el.querySelector(".tags").value.split(",").map((t) => t.trim()).filter(Boolean),
    thumb_text: el.querySelector(".thumb-text").value,
  };
}

async function saveMeta(idx, quiet = true) {
  const c = clips[idx];
  try {
    const updated = await api(`/api/clip/${c.id}/meta`, collectMeta(idx));
    Object.assign(c, updated);
    if (!quiet) toast("Enregistré");
  } catch (e) {
    toast(e.message, true);
    throw e;
  }
}

async function setStatus(idx, status) {
  const c = clips[idx];
  try {
    await saveMeta(idx); // les modifications en cours sont enregistrées avant
    Object.assign(c, await api(`/api/clip/${c.id}/status`, { status }));
    rerenderOne(idx);
    toast(STATUS_LABEL[status]);
    if (status !== "candidate" && idx < clips.length - 1) {
      active = idx + 1;
      scrollToActive();
    }
  } catch (e) {
    toast(e.message, true);
  }
}

function nudge(idx, key, delta) {
  const c = clips[idx];
  pending[c.id] = pending[c.id] || { ds: 0, de: 0 };
  pending[c.id][key] += delta;
  rerenderOne(idx);
}

async function applyAdjust(idx) {
  const c = clips[idx];
  const p = pending[c.id];
  if (!p || (!p.ds && !p.de)) return;
  const el = root.children[idx];
  el.classList.add("busy");
  toast("Redécoupe en cours…");
  try {
    await saveMeta(idx);
    Object.assign(c, await api(`/api/clip/${c.id}/adjust`, { d_start: p.ds, d_end: p.de }));
    delete pending[c.id];
    rerenderOne(idx);
    toast("Clip redécoupé");
  } catch (e) {
    el.classList.remove("busy");
    toast(e.message, true);
  }
}

async function rethumb(idx, index = null) {
  const c = clips[idx];
  const el = root.children[idx];
  el.classList.add("busy");
  try {
    await saveMeta(idx);
    Object.assign(c, await api(`/api/clip/${c.id}/thumbnail`, { index }));
    rerenderOne(idx);
  } catch (e) {
    el.classList.remove("busy");
    toast(e.message, true);
  }
}

function chooseTitle(idx, k) {
  const radio = root.children[idx].querySelectorAll("input[type=radio]")[k];
  if (radio) {
    radio.checked = true;
    saveMeta(idx, false);
  }
}

// ── Événements souris ────────────────────────────────────

root.addEventListener("click", (e) => {
  const sec = e.target.closest(".clip");
  if (!sec) return;
  const idx = Number(sec.dataset.idx);
  if (idx !== active) {
    active = idx;
    document.querySelectorAll(".clip").forEach((el, i) => el.classList.toggle("active", i === active));
  }
  if (e.target.classList.contains("frame")) return rethumb(idx, Number(e.target.dataset.k));
  const act = e.target.dataset.act;
  if (!act) return;
  if (act === "ds" || act === "de") nudge(idx, act, Number(e.target.dataset.v));
  else if (act === "apply") applyAdjust(idx);
  else if (act === "rethumb") rethumb(idx);
  else setStatus(idx, act);
});

root.addEventListener("input", (e) => {
  const sec = e.target.closest(".clip");
  if (!sec) return;
  const idx = Number(sec.dataset.idx);
  if (e.target.classList.contains("title-in")) {
    const n = e.target.value.length;
    const count = e.target.parentElement.querySelector(".count");
    count.textContent = `${n}/60`;
    count.classList.toggle("over", n > 60);
  }
  clearTimeout(saveTimers[idx]);
  saveTimers[idx] = setTimeout(() => saveMeta(idx).catch(() => {}), 800);
});

root.addEventListener("change", (e) => {
  if (e.target.type === "radio") {
    const idx = Number(e.target.closest(".clip").dataset.idx);
    saveMeta(idx, false).catch(() => {});
  }
});

// ── Raccourcis clavier ───────────────────────────────────

const TITLE_KEYS = { "1": 0, "&": 0, "2": 1, "é": 1, "3": 2, '"': 2 }; // chiffres AZERTY sans Maj

document.addEventListener("keydown", (e) => {
  const typing = ["INPUT", "TEXTAREA"].includes(e.target.tagName) && e.target.type !== "radio";
  if (e.key === "Escape") {
    if (typing) return e.target.blur();
    const c = clips[active];
    if (c && pending[c.id]) { delete pending[c.id]; rerenderOne(active); }
    return;
  }
  if (typing || e.ctrlKey || e.metaKey || e.altKey || !clips.length) return;
  const k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  const video = root.children[active]?.querySelector("video");
  const actions = {
    j: () => { active = Math.min(active + 1, clips.length - 1); scrollToActive(); },
    k: () => { active = Math.max(active - 1, 0); scrollToActive(); },
    v: () => setStatus(active, "approved"),
    x: () => setStatus(active, "rejected"),
    u: () => setStatus(active, "candidate"),
    d: () => nudge(active, "ds", -1),
    f: () => nudge(active, "ds", 1),
    g: () => nudge(active, "de", -1),
    h: () => nudge(active, "de", 1),
    Enter: () => applyAdjust(active),
    " ": () => video && (video.paused ? video.play() : video.pause()),
    "?": () => { const h = document.getElementById("help"); h.hidden = !h.hidden; },
  };
  if (k in TITLE_KEYS) { e.preventDefault(); return chooseTitle(active, TITLE_KEYS[k]); }
  if (actions[k]) { e.preventDefault(); actions[k](); }
});

document.getElementById("help-btn").addEventListener("click", () => {
  const h = document.getElementById("help");
  h.hidden = !h.hidden;
});

render();
