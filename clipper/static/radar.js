// Trend Radar : filtres, Top 20, tendances, favoris, historique, profil et Auto Radar.
"use strict";

const R = { meta: null, insights: null, games: [], tab: "top", window: "7d", pending: null };
const PLATFORM_LABEL = { youtube: "YouTube", twitch: "Twitch", kick: "Kick" };
const KIND_LABEL = { video: "Vidéo", short: "Short", vod: "Rediffusion", live: "En direct" };
const SOURCE_LABEL = { google_trends: "Google Trends", twitch: "Twitch — jeux", kick: "Kick — catégories", youtube_tags: "Tendances YouTube — tags" };
const PLAT_FILTERS = ["youtube", "shorts", "twitch", "kick", "google_trends", "tiktok", "instagram"];

const $ = (id) => document.getElementById(id);
const fmtN = (n) => (n == null ? "—" : Number(n).toLocaleString("fr-FR"));
const fmtCompact = (n) => (n == null ? "—" : Intl.NumberFormat("fr-FR", { notation: "compact", maximumFractionDigits: 1 }).format(n));
function fmtDate(ts) {
  if (!ts) return "date inconnue";
  const h = (Date.now() / 1000 - ts) / 3600;
  if (h < 1) return `il y a ${Math.max(1, Math.round(h * 60))} min`;
  if (h < 48) return `il y a ${Math.round(h)} h`;
  return new Date(ts * 1000).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });
}
function fmtDur(s) {
  if (!s) return "";
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = Math.floor(s % 60);
  return h ? `${h} h ${String(m).padStart(2, "0")}` : `${m}:${String(sec).padStart(2, "0")}`;
}
function tierClass(score) {
  if (score == null) return "t0";
  return score >= 90 ? "t5" : score >= 80 ? "t4" : score >= 70 ? "t3" : score >= 50 ? "t2" : "t1";
}

// ── Filtres ─────────────────────────────────────────────

function filters() {
  const plats = [...document.querySelectorAll("#f-platforms input:checked")].map((i) => i.value);
  const rights = $("f-rights").value;
  return {
    platforms: plats.filter((p) => ["youtube", "shorts", "twitch", "kick"].includes(p)),
    category: $("f-category").value, language: $("f-language").value, region: $("f-region").value,
    window: R.window, min_score: Number($("f-score").value) || null,
    min_views: $("f-minviews").value, max_views: $("f-maxviews").value,
    min_duration: $("f-mindur").value, max_duration: $("f-maxdur").value,
    rights: rights === "usable" ? ["own", "cc", "confirmed"] : rights ? [rights] : null,
    games: $("f-gaming").checked ? R.games : [],
  };
}

function scanParams() {
  const f = filters();
  const plats = [...document.querySelectorAll("#f-platforms input:checked")].map((i) => i.value);
  return {
    platforms: plats, categories: [f.category || "all"], regions: f.region ? [f.region] : [],
    languages: f.language ? [f.language] : [], window: f.window, games: f.games, long_only: $("f-long").checked,
  };
}

function renderFilters() {
  const src = R.meta.sources;
  $("f-platforms").innerHTML = PLAT_FILTERS.map((p) => {
    const s = src[p];
    const dis = s.unavailable ? "disabled" : "";
    const checked = !s.unavailable && s.ready ? "checked" : "";
    return `<label class="chip ${s.unavailable ? "off" : ""}" title="${C.esc(s.needs)}"><input type="checkbox" value="${p}" ${checked} ${dis}>${C.esc(s.name)}</label>`;
  }).join("");
  $("f-category").innerHTML = R.meta.categories.map((c) => `<option value="${c.id}">${C.esc(c.name)}${c.custom ? " (perso)" : ""}</option>`).join("");
  const sugg = new Set(R.meta.categories.flatMap((c) => c.games));
  $("games-suggest").innerHTML = [...sugg].map((g) => `<option value="${C.esc(g)}">`).join("");
  R.games = [...(R.meta.profile.games || [])];
  renderGames();
  const aud = R.meta.profile.audience || {};
  if (aud.language) $("f-language").value = aud.language;
  if (aud.country) $("f-region").value = aud.country;
  $("sources").innerHTML = Object.entries(src).filter(([k]) => !["shorts"].includes(k)).map(([k, s]) =>
    `<span class="src-chip ${s.unavailable ? "na" : s.ready ? "ok" : "off"}" title="${C.esc(s.needs)}">${C.esc(s.name)}${s.quota ? ` · ${s.quota.used}/${s.quota.budget} u.` : ""}</span>`).join("");
}

function renderGames() {
  $("games-chips").innerHTML = R.games.map((g, i) => `<span class="chip on">${C.esc(g)}<button data-rm="${i}" title="Retirer">✕</button></span>`).join("");
}

// ── Cartes vidéo ────────────────────────────────────────

function card(it) {
  const stat = it.kind === "live"
    ? `<b>${fmtCompact(it.viewer_count)}</b> spectateurs`
    : `<b>${fmtCompact(it.views)}</b> vues`;
  const thumb = it.thumbnail ? `<img src="${C.esc(it.thumbnail)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : `<div class="noimg">${PLATFORM_LABEL[it.platform]}</div>`;
  const canImport = it.kind !== "live";
  return `
  <article class="vcard" data-id="${it.id}">
    <div class="thumb" data-act="detail">${thumb}
      <span class="badge-pl ${it.platform}">${PLATFORM_LABEL[it.platform]} · ${KIND_LABEL[it.kind] || it.kind}</span>
      ${it.duration ? `<span class="badge-dur">${fmtDur(it.duration)}</span>` : it.kind === "live" ? `<span class="badge-dur live">● DIRECT</span>` : ""}
    </div>
    <div class="vbody">
      <div class="vhead">
        <div class="ring ${tierClass(it.score)}" title="Viral Score : ${it.tier}"><b>${it.score ?? "—"}</b><small>${it.tier}</small></div>
        <div class="vtitle-wrap">
          <h3 data-act="detail" title="${C.esc(it.title)}">${C.esc(it.title)}</h3>
          <div class="muted">${C.esc(it.channel || "")}${it.channel_size ? ` · ${fmtCompact(it.channel_size)} abonnés` : ""}</div>
        </div>
      </div>
      <div class="vstats">${stat} · ${fmtDate(it.published_at)}${it.moments ? ` · <b>${it.moments}</b> clips potentiels` : ""}</div>
      <div class="conf" title="Indice de confiance : part du score fondée sur des données mesurées"><span>Confiance</span><div class="bar"><i style="width:${it.confidence || 0}%"></i></div><span>${it.confidence ?? 0} %</span></div>
      <div class="rights r-${it.rights}">${C.esc(it.rights_label)}</div>
      <p class="why">${C.esc(it.reason || "")}</p>
      <div class="vact">
        <button class="secondary small" data-act="analyze" title="Analyse IA des métadonnées (sans visionnage)">Analyser</button>
        <a class="btn small ghost" href="${C.esc(it.url)}" target="_blank" rel="noopener">Ouvrir</a>
        <button class="ghost small fav ${it.favorite ? "on" : ""}" data-act="fav" title="Favori">${it.favorite ? "★" : "☆"}</button>
        ${canImport ? `<button class="ghost small" data-act="import" title="Importer dans le Clipper (droits vérifiés)">Importer</button>
        <button class="primary small" data-act="generate">Générer les clips</button>` : `<span class="muted small-text">Direct : attendre la rediffusion</span>`}
      </div>
    </div>
  </article>`;
}

async function loadTop() {
  const f = filters();
  const [{ items }, fav] = await Promise.all([
    C.post("/api/radar/items", { filters: f, limit: 20 }),
    C.post("/api/radar/items", { filters: { favorites: true }, limit: 100 }),
  ]);
  $("top").innerHTML = items.length ? items.map(card).join("") : emptyState();
  $("favorites").innerHTML = fav.items.length ? fav.items.map(card).join("") : `<div class="card empty">Aucun favori. Clique ☆ sur une vidéo pour la garder ici.</div>`;
}

function emptyState() {
  const src = R.meta.sources;
  const ready = Object.values(src).filter((s) => s.ready).length;
  const hasScan = R.insights && R.insights.history.length;
  if (!hasScan) {
    return `<div class="card empty"><h3>Aucun scan pour l'instant</h3><p>Choisis tes plateformes et ta catégorie, puis clique <b>Lancer le scan</b>.</p>
      ${!src.youtube.ready || !src.twitch.ready ? `<p class="muted">Pour découvrir des vidéos, ajoute au moins une clé YouTube ou Twitch dans <a href="/settings">Réglages</a> (gratuites). Google Trends fonctionne sans clé mais ne fournit que des sujets.</p>` : ""}</div>`;
  }
  return `<div class="card empty">Aucune vidéo ne correspond à ces filtres. ${ready <= 1 ? `Ajoute des clés dans <a href="/settings">Réglages</a> pour élargir les sources.` : "Élargis la période ou baisse le score minimum."}</div>`;
}

// ── Tendances ───────────────────────────────────────────

function lineChart(series, { w = 560, h = 180 } = {}) {
  const pts = series.flatMap((s) => s.points);
  if (pts.length < 2) return `<p class="muted">Il faut au moins deux relevés pour tracer une évolution.</p>`;
  const t0 = Math.min(...pts.map((p) => p.ts)), t1 = Math.max(...pts.map((p) => p.ts));
  const vmax = Math.max(...pts.map((p) => p.v)) || 1;
  const x = (t) => 40 + ((t - t0) / Math.max(1, t1 - t0)) * (w - 50), y = (v) => h - 24 - (v / vmax) * (h - 40);
  const colors = ["#5b4cf5", "#18945a", "#d24646", "#c27c0e", "#0f8fb8"];
  const lines = series.map((s, i) => {
    const d = s.points.map((p, k) => `${k ? "L" : "M"}${x(p.ts).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
    return `<path d="${d}" fill="none" stroke="${colors[i % 5]}" stroke-width="2.2"/>` +
      s.points.map((p) => `<circle cx="${x(p.ts).toFixed(1)}" cy="${y(p.v).toFixed(1)}" r="2.8" fill="${colors[i % 5]}"><title>${C.esc(s.name)} : ${fmtN(p.v)}</title></circle>`).join("");
  }).join("");
  const legend = series.map((s, i) => `<span><i style="background:${colors[i % 5]}"></i>${C.esc(s.name)}</span>`).join("");
  const fmtT = (t) => new Date(t * 1000).toLocaleString("fr-FR", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  return `<svg viewBox="0 0 ${w} ${h}" class="chart"><line x1="40" y1="${h - 24}" x2="${w - 10}" y2="${h - 24}" class="axis"/>
    <text x="40" y="${h - 6}" class="tick">${fmtT(t0)}</text><text x="${w - 10}" y="${h - 6}" class="tick" text-anchor="end">${fmtT(t1)}</text>
    <text x="34" y="${y(vmax) + 4}" class="tick" text-anchor="end">${fmtCompact(vmax)}</text>${lines}</svg><div class="legend">${legend}</div>`;
}

function bars(rows, { label, value, fmt = fmtN, max } = {}) {
  if (!rows.length) return `<p class="muted">Pas encore de données.</p>`;
  const m = max || Math.max(...rows.map(value)) || 1;
  return `<div class="bars">${rows.map((r) => `<div class="brow"><span class="blabel" title="${C.esc(label(r))}">${C.esc(label(r))}</span>
    <div class="bbar"><i style="width:${Math.max(2, (100 * value(r)) / m)}%"></i></div><span class="bval">${fmt(value(r))}</span></div>`).join("")}</div>`;
}

function renderTrends() {
  const I = R.insights;
  const src = Object.entries(I.trends);
  const trendCards = src.length ? src.map(([s, rows]) => `
    <section class="card tcard"><h2>${SOURCE_LABEL[s] || s}</h2>
      <ol class="tlist">${rows.slice(0, 12).map((t) => `<li><span>${t.url ? `<a href="${C.esc(t.url)}" target="_blank" rel="noopener">${C.esc(t.term)}</a>` : C.esc(t.term)}</span><span class="muted">${C.esc(t.label || "")}</span></li>`).join("")}</ol>
      <p class="muted small-text">Relevé ${fmtDate(rows[0].ts)}${rows[0].region ? ` · ${rows[0].region}` : ""}</p></section>`).join("")
    : `<div class="card empty">Aucune tendance relevée récemment. Lance un scan.</div>`;
  const chart = I.trend_chart.length ? lineChart(I.trend_chart.map((s) => ({ name: s.term, points: s.points.map((p) => ({ ts: p.ts, v: Math.round(p.weight * 100) })) })), { w: 760 }) : `<p class="muted">Lance plusieurs scans (ou active l'Auto Radar) pour voir l'évolution.</p>`;
  $("trends").innerHTML = `
    <div class="tgrid">${trendCards}</div>
    <div class="tgrid two">
      <section class="card"><h2>Sujets émergents</h2>${I.emerging.length ? `<ul class="plain">${I.emerging.map((e) => `<li><span class="pill ${e.status === "nouveau" ? "new" : "up"}">${e.status}</span> <b>${C.esc(e.term)}</b> <span class="muted">— ${SOURCE_LABEL[e.source] || e.source}${e.label ? ` · ${C.esc(e.label)}` : ""}</span></li>`).join("")}</ul>` : `<p class="muted">Apparaît dès le deuxième scan : termes nouveaux ou en nette hausse par rapport aux 24 h précédentes.</p>`}</section>
      <section class="card"><h2>Forte demande, faible concurrence</h2>${I.low_competition.length ? `<ul class="plain">${I.low_competition.map((e) => `<li><b>${C.esc(e.term)}</b> <span class="muted">— ${C.esc(e.label || "")} · ${e.videos} vidéo(s) récente(s) relevée(s)</span></li>`).join("")}</ul><p class="muted small-text">Estimation à partir des vidéos relevées par le radar, pas de toute la plateforme.</p>` : `<p class="muted">Pas de sujet fort sans concurrence dans les derniers relevés.</p>`}</section>
    </div>
    <section class="card"><h2>Évolution des sujets principaux <span class="muted small-text">(force relative au sein de chaque source, 0–100)</span></h2>${chart}</section>
    <div class="tgrid two">
      <section class="card"><h2>Classement des niches</h2>${bars(I.niches, { label: (r) => `${r.name} (${r.count})`, value: (r) => r.avg_top10, fmt: (v) => v.toFixed(0), max: 100 })}<p class="muted small-text">Moyenne du Viral Score des 10 meilleures vidéos de chaque catégorie.</p></section>
      <section class="card"><h2>Formats performants</h2>${bars(I.formats, { label: (r) => `${r.format} (n=${r.n})`, value: (r) => r.median_vph, fmt: (v) => `${fmtCompact(v)} vues/h` })}<p class="muted small-text">Vues par heure médianes des vidéos relevées (au moins 3 par format).</p></section>
    </div>
    <div class="tgrid two">
      <section class="card"><h2>Hashtags populaires</h2>${I.hashtags.length ? `<div class="tagcloud">${I.hashtags.map((h) => `<span class="chip">${C.esc(h.tag)} <b>${h.count}</b></span>`).join("")}</div>` : `<p class="muted">Aucun hashtag récurrent dans les dernières 24 h.</p>`}</section>
      <section class="card"><h2>Créateurs en croissance</h2>${I.creators.length ? bars(I.creators, { label: (r) => r.channel, value: (r) => r.pct_per_day, fmt: (v) => `+${v} %/j` }) : `<p class="muted">Nécessite deux relevés d'abonnés espacés d'au moins 6 h (YouTube).</p>`}</section>
    </div>`;
}

function renderHistory() {
  const rows = R.insights.history;
  $("history").innerHTML = rows.length ? `<section class="card"><table class="list"><thead><tr><th>Date</th><th>Type</th><th>Catégories</th><th>Plateformes</th><th>Vidéos</th><th>Sources</th><th></th></tr></thead><tbody>
    ${rows.map((s) => `<tr><td>${new Date(s.ts * 1000).toLocaleString("fr-FR")}</td><td>${s.auto ? "Auto" : "Manuel"}</td>
      <td>${C.esc((s.params.categories || []).map((c) => (R.meta.categories.find((x) => x.id === c) || {}).name || c).join(", "))}</td>
      <td>${C.esc((s.params.platforms || []).join(", "))}</td><td>${s.items ?? "—"}</td>
      <td>${Object.entries(s.sources || {}).map(([k, v]) => `<span class="src-chip ${v.ok ? "ok" : v.unavailable ? "na" : "off"}" title="${C.esc(v.message || "OK")}">${k}</span>`).join(" ")}</td>
      <td><button class="ghost small" data-rerun='${C.esc(JSON.stringify(s.params))}'>Relancer</button></td></tr>`).join("")}
    </tbody></table></section>` : `<div class="card empty">Aucune recherche pour l'instant.</div>`;
}

function renderProfile() {
  const p = R.meta.profile, a = R.meta.auto;
  const ch = p.channels || {};
  const custom = R.meta.categories.filter((c) => c.custom);
  const quota = R.meta.sources.youtube.quota;
  $("profile").innerHTML = `
  <div class="tgrid two">
    <section class="card"><h2>Mon profil</h2>
      <p class="muted">Sert à la compatibilité de niche (5 points du score) et marque tes propres vidéos « Ta chaîne ».</p>
      <label class="fl">Mes chaînes YouTube <span class="muted">(@pseudo ou identifiant UC…, séparés par des virgules)</span><input id="p-yt" value="${C.esc((ch.youtube || []).join(", "))}"></label>
      <label class="fl">Mes chaînes Twitch <span class="muted">(identifiants)</span><input id="p-tw" value="${C.esc((ch.twitch || []).join(", "))}"></label>
      <label class="fl">Mes chaînes Kick<input id="p-kick" value="${C.esc((ch.kick || []).join(", "))}"></label>
      <label class="fl">Mes niches <span class="muted">(mots-clés)</span><input id="p-niches" value="${C.esc((p.niches || []).join(", "))}"></label>
      <label class="fl">Jeux favoris<input id="p-games" value="${C.esc((p.games || []).join(", "))}"></label>
      <div class="row2"><label class="fl">Langue du public<input id="p-lang" value="${C.esc((p.audience || {}).language || "fr")}"></label>
      <label class="fl">Pays du public<input id="p-country" value="${C.esc((p.audience || {}).country || "FR")}"></label></div>
      <button class="primary" id="p-save">Enregistrer le profil</button>
    </section>
    <section class="card"><h2>Auto Radar</h2>
      <p class="muted">Relance un scan à intervalle régulier tant que Clipper est ouvert, et affiche une notification Windows quand une vidéo dépasse le seuil.</p>
      <label class="check"><input type="checkbox" id="a-on" ${a.enabled ? "checked" : ""}> Activer l'Auto Radar</label>
      <label class="fl">Fréquence<select id="a-int">${R.meta.intervals.map((i) => `<option value="${i.value}" ${i.value == a.interval_minutes ? "selected" : ""}>${i.label}</option>`).join("")}</select></label>
      <label class="fl">Notifier au-delà d'un Viral Score de <b id="a-score-v">${a.notify_score}</b><input type="range" id="a-score" min="50" max="100" step="1" value="${a.notify_score}"></label>
      <label class="fl">… avec une confiance d'au moins <b id="a-conf-v">${a.notify_min_confidence}</b> %<input type="range" id="a-conf" min="0" max="100" step="5" value="${a.notify_min_confidence}"></label>
      <p class="muted small-text">Le scan automatique reprend les filtres affichés au moment de l'enregistrement. Quota YouTube du jour : ${quota.used}/${quota.budget} unités (une recherche = 100). Avec une fréquence élevée, les résultats sont servis par le cache et les recherches YouTube suspendues avant d'épuiser le budget.</p>
      <button class="primary" id="a-save">Enregistrer l'Auto Radar</button>
    </section>
  </div>
  <div class="tgrid two">
    <section class="card"><h2>Mes catégories</h2>
      ${custom.length ? `<ul class="plain">${custom.map((c) => `<li><b>${C.esc(c.name)}</b> <span class="muted">— ${C.esc(c.keywords.join(", "))}${c.games.length ? ` · jeux : ${C.esc(c.games.join(", "))}` : ""}</span> <button class="ghost small" data-rmcat="${C.esc(c.name)}">Supprimer</button></li>`).join("")}</ul>` : `<p class="muted">Aucune catégorie personnelle.</p>`}
      <label class="fl">Nom<input id="c-name" placeholder="Échecs"></label>
      <label class="fl">Mots-clés de recherche<input id="c-kw" placeholder="échecs, chess"></label>
      <label class="fl">Jeux / catégories Twitch et Kick <span class="muted">(facultatif)</span><input id="c-games" placeholder="Chess"></label>
      <button class="secondary" id="c-add">Ajouter la catégorie</button>
    </section>
    <section class="card"><h2>Performances réelles</h2>
      <p class="muted">Colle les statistiques de tes clips publiés (une ligne par clip : <code>titre;vues</code>). Les sujets qui ont le mieux marché remontent dans tes recommandations. Les favoris, imports et clips générés comptent aussi.</p>
      <textarea id="perf" rows="6" placeholder="Fortnite : le meilleur top 1;125000&#10;Podcast business : lancer sa boîte;8000"></textarea>
      <button class="secondary" id="perf-go">Importer</button>
    </section>
  </div>`;
}

// ── Détail d'une vidéo ──────────────────────────────────

async function openDetail(id) {
  const d = await C.get(`/api/radar/items/${id}`);
  const it = d.item;
  const parts = Object.entries(it.parts || {}).map(([k, p]) => `
    <div class="part ${p.points == null ? "na" : ""}"><div class="pl"><b>${C.esc(p.label)}</b><span>${p.points == null ? "indisponible" : `${p.points} / ${p.max}`}</span></div>
    <div class="bar"><i style="width:${p.points == null ? 0 : (100 * p.points) / p.max}%"></i></div><div class="muted small-text">${C.esc(p.basis)}${p.points != null && p.quality < 1 ? ` · ${p.quality >= 0.6 ? "estimation" : "heuristique"}` : ""}</div></div>`).join("");
  const hist = d.history.filter((h) => h.views != null || h.viewer_count != null);
  const chart = hist.length >= 2 ? lineChart([{ name: it.kind === "live" ? "Spectateurs" : "Vues", points: hist.map((h) => ({ ts: h.ts, v: h.views ?? h.viewer_count })) }], { w: 520, h: 160 }) : `<p class="muted">Une courbe apparaîtra au prochain relevé de cette vidéo.</p>`;
  const a = it.analysis;
  const analysis = a ? `
    <section><h3>Analyse IA <span class="muted small-text">(${a.mode === "metadata" ? "sur les métadonnées, sans visionnage" : "sur la transcription"})</span></h3>
      <p>${C.esc(a.explanation)}</p>
      <dl class="kv"><dt>Potentiel estimé</dt><dd>${a.clip_potential}/100</dd><dt>Plateforme conseillée</dt><dd>${C.esc(a.recommended_platform)}</dd>
      <dt>Durée idéale</dt><dd>${a.ideal_clip_duration_s} s</dd><dt>Accroche</dt><dd>« ${C.esc(a.hook)} »</dd><dt>Titre</dt><dd>${C.esc(a.title)}</dd>
      <dt>Description</dt><dd>${C.esc(a.description)}</dd><dt>Hashtags</dt><dd>${C.esc((a.hashtags || []).join(" "))}</dd><dt>À vérifier</dt><dd>${C.esc(a.risks)}</dd></dl>
      <p><b>Moments à chercher :</b></p><ul>${(a.what_to_look_for || []).map((x) => `<li>${C.esc(x)}</li>`).join("")}</ul>
      ${a.chapters && a.chapters.length ? `<p><b>Chapitres fournis par le créateur :</b></p><ul>${a.chapters.map((c) => `<li>${fmtDur(c.start) || "0:00"} — ${C.esc(c.title)}</li>`).join("")}</ul>` : ""}
      <p class="muted small-text">${C.esc(a.note || "")}</p></section>` : `<section><h3>Analyse IA</h3><p class="muted">Pas encore analysée. « Analyser » estime le potentiel à partir du titre et de la description (sans timestamps) ; « Générer les clips » analyse la transcription réelle et donne les passages exacts.</p></section>`;
  const moments = d.moments.length ? `<section><h3>Meilleurs passages (transcription analysée)</h3>${d.moments.map((m) => `
      <div class="moment"><div class="mh"><b>${fmtDur(m.start) || "0:00"} → ${fmtDur(m.end)}</b> <span class="pill">${C.esc(m.type || "")}</span> <span class="muted">${Math.round(m.end - m.start)} s · score ${m.score} · rétention estimée ${m.retention} % · ${C.esc(m.platform || "")}</span></div>
      <div><b>${C.esc(m.title)}</b> — accroche : « ${C.esc(m.hook)} »</div><div class="muted small-text">${C.esc(m.explanation)}</div>
      ${m.export_path ? `<div class="small-text">✔ Exporté : <code>${C.esc(m.export_path)}</code></div>` : ""}</div>`).join("")}
      ${it.video_id ? `<button class="secondary small" data-open-exports="${it.video_id}">Ouvrir le dossier des Shorts</button>` : ""}</section>` : "";
  $("drawer-body").innerHTML = `
    <div class="dhead">${it.thumbnail ? `<img src="${C.esc(it.thumbnail)}" referrerpolicy="no-referrer" alt="">` : ""}
      <div><h2>${C.esc(it.title)}</h2><div class="muted">${C.esc(it.channel || "")} · ${PLATFORM_LABEL[it.platform]} · ${KIND_LABEL[it.kind]} · ${fmtDate(it.published_at)}</div>
      <div class="dscore"><div class="ring ${tierClass(it.score)}"><b>${it.score ?? "—"}</b><small>${it.tier}</small></div><div>Confiance <b>${it.confidence} %</b><br><span class="rights r-${it.rights}">${C.esc(it.rights_label)}</span>${it.license === "creativeCommon" ? ` <span class="muted small-text">(mention de l'auteur obligatoire)</span>` : ""}</div></div>
      <a href="${C.esc(it.url)}" target="_blank" rel="noopener">Ouvrir la vidéo originale ↗</a></div></div>
    <section><h3>Détail du Viral Score</h3>${parts}<p class="muted small-text">Composantes indisponibles retirées du calcul (elles réduisent la confiance, pas le score). Estimation, pas une garantie.</p></section>
    <section><h3>Évolution</h3>${chart}</section>${analysis}${moments}`;
  $("drawer").hidden = false;
}

// ── Actions ─────────────────────────────────────────────

async function act(id, action) {
  try {
    if (action === "detail") return openDetail(id);
    if (action === "fav") { await C.post(`/api/radar/items/${id}/favorite`); return loadTop(); }
    if (action === "analyze") {
      const r = await C.post(`/api/radar/items/${id}/analyze`);
      C.toast(r.queued ? "Analyse IA lancée (quelques secondes)" : "Analyse déjà en cours");
      return;
    }
    if (action === "import") return withRights(id, async (confirm) => {
      const r = await C.post(`/api/radar/items/${id}/import`, { confirm });
      C.toast("Vidéo ajoutée au Clipper (onglet Vidéos)");
      return r;
    });
    if (action === "generate") {
      R.pending = id;
      $("gen-dialog").hidden = false;
    }
  } catch (e) { C.toast(e.message, true); }
}

async function withRights(id, fn, confirm = false) {
  try {
    return await fn(confirm);
  } catch (e) {
    if (/droits|autorisation/.test(e.message) && !confirm) {
      $("rights-msg").textContent = e.message;
      $("rights-ok").checked = false;
      $("rights-go").disabled = true;
      $("rights-dialog").hidden = false;
      R.rightsRetry = () => withRights(id, fn, true);
      return;
    }
    C.toast(e.message, true);
  }
}

async function refreshAll() {
  R.insights = await C.get("/api/radar/insights");
  R.meta.sources = R.insights.sources;
  await loadTop();
  const reco = R.insights.recommendations;
  $("reco-wrap").hidden = !reco.length;
  $("reco").innerHTML = reco.map(card).join("");
  if (R.tab === "trends") renderTrends();
  if (R.tab === "history") renderHistory();
  renderAlerts();
}

function renderAlerts() {
  const al = (R.insights.status.alerts || []).slice(0, 3);
  $("alerts").innerHTML = al.map((a) => `<div class="banner ok">🔔 Auto Radar : <b>${C.esc(a.title)}</b> — ${Math.round(a.score)}/100 (confiance ${Math.round(a.confidence)} %) <a href="#" data-detail="${a.id}">Voir</a></div>`).join("");
}

async function pollStatus() {
  try {
    const s = await C.get("/api/radar/status");
    const cur = s.current;
    $("scan-cancel").hidden = !cur;
    $("scan").disabled = !!cur;
    $("scan-state").innerHTML = cur ? `${C.esc(cur.label)} : ${C.esc(cur.step)}${cur.pct != null ? ` (${Math.round(cur.pct)} %)` : ""}` :
      s.last_result ? `Dernier scan : ${s.last_result.items} vidéos, ${s.last_result.trends} tendances` : "";
    if (R.wasBusy && !cur) refreshAll();
    R.wasBusy = !!cur;
  } catch (e) { /* ignore */ }
}

// ── Événements ──────────────────────────────────────────

document.addEventListener("click", async (e) => {
  const t = e.target;
  const cardEl = t.closest(".vcard");
  const actEl = t.closest("[data-act]");
  if (cardEl && actEl) { e.preventDefault(); return act(Number(cardEl.dataset.id), actEl.dataset.act); }
  if (t.closest("#tabs button")) {
    R.tab = t.dataset.tab;
    document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b === t));
    document.querySelectorAll("[data-pane]").forEach((p) => (p.hidden = p.dataset.pane !== R.tab));
    if (R.tab === "trends") renderTrends();
    if (R.tab === "history") renderHistory();
    if (R.tab === "profile") renderProfile();
    return;
  }
  if (t.closest("#f-window button")) {
    R.window = t.dataset.v;
    document.querySelectorAll("#f-window button").forEach((b) => b.classList.toggle("on", b === t));
    return loadTop();
  }
  if (t.dataset.rm != null) { R.games.splice(Number(t.dataset.rm), 1); renderGames(); return loadTop(); }
  if (t.dataset.detail) { e.preventDefault(); return openDetail(Number(t.dataset.detail)); }
  if (t.dataset.openExports) return C.post(`/api/radar/videos/${t.dataset.openExports}/open-exports`);
  if (t.dataset.rerun) {
    const r = await C.post("/api/radar/scan", { params: JSON.parse(t.dataset.rerun) });
    return C.toast(r.queued ? "Scan relancé" : "Un scan est déjà en cours");
  }
  if (t.dataset.rmcat) {
    await C.post("/api/radar/categories", { name: t.dataset.rmcat, remove: true });
    R.meta = await C.get("/api/radar/meta"); renderFilters(); return renderProfile();
  }
  const split = (v) => v.split(",").map((x) => x.trim()).filter(Boolean);
  try {
    if (t.id === "p-save") {
      await C.post("/api/radar/profile", { channels: { youtube: split($("p-yt").value), twitch: split($("p-tw").value), kick: split($("p-kick").value) },
        niches: split($("p-niches").value), games: split($("p-games").value), audience: { language: $("p-lang").value, country: $("p-country").value } });
      R.meta = await C.get("/api/radar/meta"); renderFilters(); C.toast("Profil enregistré, scores recalculés"); refreshAll();
    }
    if (t.id === "a-save") {
      await C.post("/api/radar/auto", { enabled: $("a-on").checked, interval_minutes: Number($("a-int").value), notify_score: Number($("a-score").value),
        notify_min_confidence: Number($("a-conf").value), params: scanParams() });
      R.meta = await C.get("/api/radar/meta"); C.toast($("a-on").checked ? "Auto Radar activé" : "Auto Radar désactivé");
    }
    if (t.id === "c-add") {
      await C.post("/api/radar/categories", { name: $("c-name").value, keywords: split($("c-kw").value), games: split($("c-games").value) });
      R.meta = await C.get("/api/radar/meta"); renderFilters(); renderProfile(); C.toast("Catégorie ajoutée");
    }
    if (t.id === "perf-go") {
      const r = await C.post("/api/radar/performance", { text: $("perf").value });
      C.toast(`${r.rows} performances importées`); refreshAll();
    }
  } catch (err) { C.toast(err.message, true); }
});

document.addEventListener("input", (e) => {
  if (e.target.id === "f-score") $("f-score-v").textContent = e.target.value;
  if (e.target.id === "a-score") $("a-score-v").textContent = e.target.value;
  if (e.target.id === "a-conf") $("a-conf-v").textContent = e.target.value;
});
document.addEventListener("change", (e) => {
  if (e.target.closest(".filters")) {
    if (e.target.id === "f-gaming") $("games-box").hidden = !e.target.checked;
    loadTop();
  }
});
$("games-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter" && e.target.value.trim()) {
    e.preventDefault();
    if (!R.games.includes(e.target.value.trim())) R.games.push(e.target.value.trim());
    e.target.value = "";
    renderGames();
    loadTop();
  }
});
$("scan").addEventListener("click", async () => {
  const r = await C.post("/api/radar/scan", { params: scanParams() });
  C.toast(r.queued ? "Scan lancé" : "Un scan est déjà en cours");
  R.wasBusy = true;
  pollStatus();
});
$("scan-cancel").addEventListener("click", () => C.post("/api/radar/cancel"));
$("drawer-close").addEventListener("click", () => ($("drawer").hidden = true));
$("drawer").addEventListener("click", (e) => { if (e.target.id === "drawer") $("drawer").hidden = true; });
$("rights-ok").addEventListener("change", (e) => ($("rights-go").disabled = !e.target.checked));
$("rights-cancel").addEventListener("click", () => ($("rights-dialog").hidden = true));
$("rights-go").addEventListener("click", () => { $("rights-dialog").hidden = true; if (R.rightsRetry) R.rightsRetry(); });
$("gen-cancel").addEventListener("click", () => ($("gen-dialog").hidden = true));
$("gen-go").addEventListener("click", () => {
  const id = R.pending;
  const mode = document.querySelector("input[name=gen-mode]:checked").value;
  $("gen-dialog").hidden = true;
  withRights(id, async (confirm) => {
    const r = await C.post(`/api/radar/items/${id}/generate`, { confirm, mode });
    C.toast(r.queued.length ? "Génération lancée : suis la progression dans l'onglet Vidéos" : "Déjà en file d'attente");
    return r;
  });
});
document.addEventListener("keydown", (e) => { if (e.key === "Escape") { $("drawer").hidden = true; } });

(async function init() {
  R.meta = await C.get("/api/radar/meta");
  renderFilters();
  await refreshAll();
  pollStatus();
  setInterval(pollStatus, 1500);
  setInterval(() => { if (!document.hidden) refreshAll(); }, 60000);
})();
