// Réglages : clés API et options, enregistrés côté serveur (.env et config.local.yaml).
"use strict";

let initial = {};

function control(f) {
  const id = `f-${f.key}`;
  const v = f.value;
  switch (f.type) {
    case "select":
      return `<select id="${id}">${f.options.map((o) => `<option value="${C.esc(o.value)}" ${String(o.value) === String(v ?? "") ? "selected" : ""}>${C.esc(o.label)}</option>`).join("")}</select>`;
    case "bool":
      return `<input type="checkbox" id="${id}" ${v ? "checked" : ""}>`;
    case "int":
      return `<input type="number" step="1" min="0" id="${id}" value="${C.esc(v)}">`;
    case "float":
      return `<input type="number" step="0.05" min="0" id="${id}" value="${C.esc(v)}">`;
    case "color":
      return `<input type="color" id="${id}" value="${C.esc(v)}">`;
    case "folder":
    case "file":
      return `<input type="text" id="${id}" value="${C.esc(v)}">` +
        (C.hasNative() ? `<button type="button" class="secondary" data-pick="${f.type}" data-target="${id}">Parcourir…</button>` : "");
    default:
      return `<input type="text" id="${id}" value="${C.esc(v)}">`;
  }
}

function readValue(f) {
  const el = document.getElementById(`f-${f.key}`);
  if (f.type === "bool") return el.checked;
  if (f.type === "int") return parseInt(el.value, 10);
  if (f.type === "float") return parseFloat(el.value);
  return el.value;
}

let fields = [];

async function load() {
  const s = await C.get("/api/settings");
  document.getElementById("config-dir").textContent = s.config_dir;
  document.getElementById("keys").innerHTML = s.keys.map((k) => `
    <div class="key-row">
      <label for="k-${k.key}"><b>${C.esc(k.label)}</b></label>
      <input type="password" id="k-${k.key}" placeholder="${k.set ? "Enregistrée : " + C.esc(k.masked) : "Coller la clé ici"}" autocomplete="off">
      <button type="button" class="secondary" data-test="${k.key}">Tester</button>
      <button type="button" class="primary" data-savekey="${k.key}">Enregistrer</button>
    </div>
    <div class="key-status" id="ks-${k.key}">${k.set ? "" : "Pas encore de clé."}</div>`).join("");
  fields = s.sections.flatMap((sec) => sec.fields);
  document.getElementById("settings-form").innerHTML = s.sections.map((sec) => `
    <section class="card"><h2>${C.esc(sec.title)}</h2>
      ${sec.fields.map((f) => `
        <div class="field">
          <div class="lbl">${C.esc(f.label)}${f.help ? `<div class="hint">${C.esc(f.help)}</div>` : ""}</div>
          <div class="ctl">${control(f)}</div>
        </div>`).join("")}
    </section>`).join("");
  initial = Object.fromEntries(fields.map((f) => [f.key, readValue(f)]));
}

document.addEventListener("click", async (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  if (t.dataset.pick) {
    const path = await C.native(t.dataset.pick === "folder" ? "choose_folder" : "choose_file");
    if (path) document.getElementById(t.dataset.target).value = path;
  } else if (t.dataset.test) {
    const key = t.dataset.test;
    const out = document.getElementById(`ks-${key}`);
    out.className = "key-status";
    out.textContent = "Test en cours…";
    try {
      const r = await C.post("/api/keys/test", { key, value: document.getElementById(`k-${key}`).value });
      out.className = "key-status " + (r.ok ? "ok" : "bad");
      out.textContent = (r.ok ? "✓ " : "✗ ") + r.message;
    } catch (err) { out.textContent = err.message; }
  } else if (t.dataset.savekey) {
    const key = t.dataset.savekey;
    const input = document.getElementById(`k-${key}`);
    if (!input.value.trim()) return C.toast("Colle d'abord la clé dans le champ.", true);
    try {
      await C.post("/api/keys", { [key]: input.value.trim() });
      C.toast("Clé enregistrée");
      await load();
    } catch (err) { C.toast(err.message, true); }
  } else if (t.dataset.open) {
    C.post("/api/open", { what: t.dataset.open }).catch((err) => C.toast(err.message, true));
  }
});

document.getElementById("save").addEventListener("click", async () => {
  const values = {};
  for (const f of fields) {
    const v = readValue(f);
    if (JSON.stringify(v) !== JSON.stringify(initial[f.key])) values[f.key] = v;
  }
  if (!Object.keys(values).length) return C.toast("Aucune modification");
  try {
    await C.post("/api/settings", { values });
    C.toast("Réglages enregistrés");
    await load();
  } catch (err) { C.toast(err.message, true); }
});

load();
