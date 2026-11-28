// Composants : diagnostic GPU / CUDA / FFmpeg / WhisperX et installation de WhisperX.
"use strict";

const NAMES = {
  gpu: "Carte graphique NVIDIA", whisperx: "WhisperX (transcription)", ffmpeg: "FFmpeg (découpe)",
  deno: "Deno (lecture YouTube)", python: "Python",
};
let lastLog = 0;

function dot(c, key) {
  if (key === "whisperx" && c.ok && !c.cuda) return ["warn", "!"];
  if (key === "ffmpeg" && c.ok && !c.nvenc) return ["warn", "!"];
  return c.ok ? ["ok", "✓"] : ["bad", "✗"];
}

async function load(refresh = false) {
  const box = document.getElementById("components");
  if (refresh) box.innerHTML = `<div class="card muted">Vérification en cours (quelques secondes)…</div>`;
  try {
    const c = await C.get(`/api/components${refresh ? "?refresh=1" : ""}`);
    box.innerHTML = Object.keys(NAMES).map((k) => {
      const [cls, sym] = dot(c[k], k);
      return `<div class="card comp"><div class="dot ${cls}">${sym}</div><div><h3>${NAMES[k]}</h3><p>${C.esc(c[k].detail)}</p></div></div>`;
    }).join("");
    const card = document.getElementById("wx-card");
    card.hidden = !(c.install_script);
    if (!c.install_script && !c.whisperx.ok) {
      box.insertAdjacentHTML("beforeend", `<div class="card muted">Version de développement : installe WhisperX avec <code>pip install -e ".[whisperx]"</code>.</div>`);
    }
  } catch (err) { box.innerHTML = `<div class="card">${C.esc(err.message)}</div>`; }
}

async function watchInstall() {
  const out = document.getElementById("install-log");
  const s = await C.get("/api/state");
  const installing = (s.jobs.current && s.jobs.current.kind === "install") || s.jobs.install_queued;
  document.getElementById("install-wx").disabled = installing;
  const { logs } = await C.get(`/api/logs?after=${lastLog}`);
  for (const r of logs) {
    lastLog = r.seq;
    if (!/installation|WhisperX/i.test(r.msg)) continue;
    out.hidden = false;
    out.insertAdjacentHTML("beforeend", `<div class="${r.level >= 40 ? "e" : ""}">${C.esc(r.msg)}</div>`);
    out.scrollTop = out.scrollHeight;
    if (/est installé/.test(r.msg)) load(true);
  }
}

document.getElementById("refresh").addEventListener("click", () => load(true));
document.getElementById("install-wx").addEventListener("click", async () => {
  try {
    await C.post("/api/components/install-whisperx");
    C.toast("Installation lancée : suivez la progression ci-dessous");
    document.getElementById("install-log").hidden = false;
  } catch (err) { C.toast(err.message, true); }
});

load();
C.get("/api/logs?after=0").then(({ logs }) => { if (logs.length) lastLog = logs[logs.length - 1].seq; });
setInterval(() => watchInstall().catch(() => {}), 1500);
