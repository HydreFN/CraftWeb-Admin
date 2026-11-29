"""Application web complète affichée dans la fenêtre Clipper (et par `clipper review`).

Pages : tableau de bord, revue d'une vidéo, réglages, composants.
"""
from __future__ import annotations

import copy
import logging
import threading
from pathlib import Path

from fastapi import FastAPI, HTTPException
from fastapi.responses import HTMLResponse
from fastapi.staticfiles import StaticFiles
from jinja2 import Environment, FileSystemLoader, select_autoescape
from pydantic import BaseModel

from . import review, system
from .config import Config, load_config, save_local
from .db import DB, STAGES, stage_index
from .jobs import JobManager, LogBuffer
from .pipeline import STEP_LABELS, add_local, add_url

log = logging.getLogger("clipper.web")
HERE = Path(__file__).parent

# ── Réglages modifiables depuis l'interface ────────────────
# (clé, libellé, type, options, aide). Les types : text, int, float, bool, select, color, folder, file.

MODELS = [("claude-opus-5-5", "Claude Opus 5.5 (meilleure qualité)"),
          ("claude-sonnet-5-5", "Claude Sonnet 5.5 (2× moins cher)"),
          ("claude-haiku-5-5", "Claude Haiku 5.5 (très économique)")]
EFFORTS = [("low", "Faible"), ("medium", "Moyen"), ("high", "Élevé"), ("xhigh", "Très élevé"), ("max", "Maximum")]

SETTINGS = [
    ("Dossiers", [
        ("paths.data_dir", "Dossier des vidéos et des clips", "folder", None,
         "Les vidéos sources, clips et miniatures y sont rangés. Prévoir de la place (plusieurs Go par vidéo)."),
    ]),
    ("Transcription (WhisperX)", [
        ("transcription.model", "Modèle", "select",
         [("large-v3", "large-v3 (le plus précis)"), ("large-v3-turbo", "large-v3-turbo (plus rapide)"),
          ("medium", "medium"), ("small", "small"), ("base", "base"), ("tiny", "tiny")], None),
        ("transcription.language", "Langue des vidéos", "select",
         [("fr", "Français"), ("en", "Anglais"), ("es", "Espagnol"), ("de", "Allemand"), ("it", "Italien"),
          ("", "Détection automatique")], None),
        ("transcription.device", "Processeur de calcul", "select",
         [("auto", "Automatique (GPU NVIDIA si présent)"), ("cuda", "GPU NVIDIA (CUDA)"), ("cpu", "Processeur")], None),
        ("transcription.compute_type", "Précision", "select",
         [("auto", "Automatique (float16 sur GPU)"), ("float16", "float16"), ("int8_float16", "int8_float16 (moins de VRAM)"),
          ("int8", "int8 (processeur)")], None),
        ("transcription.batch_size", "Taille de lot", "int", None, "16 pour 12 Go de VRAM (RTX 4070 Ti). Baisser si « out of memory »."),
        ("transcription.diarize", "Identifier les locuteurs", "bool", None, "Nécessite le jeton Hugging Face."),
    ]),
    ("Intelligence artificielle (Claude)", [
        ("llm.selection.model", "Modèle pour choisir les clips", "select", MODELS, None),
        ("llm.selection.effort", "Effort de réflexion (sélection)", "select", EFFORTS, None),
        ("llm.titles.model", "Modèle pour les titres", "select", MODELS, None),
        ("llm.titles.effort", "Effort de réflexion (titres)", "select", EFFORTS, None),
    ]),
    ("Clips", [
        ("selection.min_duration", "Durée minimale (secondes)", "int", None, None),
        ("selection.max_duration", "Durée maximale (secondes)", "int", None, None),
        ("selection.min_candidates", "Clips minimum par vidéo", "int", None, None),
        ("selection.max_candidates", "Clips maximum par vidéo", "int", None, None),
        ("ingest.min_source_duration", "Ignorer les vidéos de moins de (secondes)", "int", None,
         "Évite les Shorts et bandes-annonces lors de l'ajout d'une chaîne."),
    ]),
    ("Découpe vidéo", [
        ("cut.encoder", "Encodeur", "select",
         [("auto", "Automatique (GPU NVENC si disponible)"), ("nvenc", "GPU NVIDIA (NVENC)"), ("x264", "Processeur (x264)")], None),
        ("cut.nvenc_cq", "Qualité NVENC (plus bas = meilleur)", "int", None, "19 par défaut."),
        ("cut.crf", "Qualité x264 (plus bas = meilleur)", "int", None, "18 par défaut."),
    ]),
    ("Miniatures", [
        ("thumbnail.font", "Police (.ttf / .otf)", "file", None, "Vide = police grasse du système."),
        ("thumbnail.font_size", "Taille du texte", "int", None, None),
        ("thumbnail.color", "Couleur du texte", "color", None, None),
        ("thumbnail.stroke_color", "Couleur du contour", "color", None, None),
        ("thumbnail.stroke_width", "Épaisseur du contour", "int", None, None),
        ("thumbnail.position", "Position", "select",
         [("bottom-left", "En bas à gauche"), ("top-left", "En haut à gauche"), ("bottom-right", "En bas à droite"),
          ("top-right", "En haut à droite"), ("center", "Au centre")], None),
        ("thumbnail.uppercase", "Texte en majuscules", "bool", None, None),
        ("thumbnail.box_opacity", "Opacité du bandeau (0 à 1)", "float", None, "0 = pas de bandeau derrière le texte."),
    ]),
    ("YouTube", [
        ("ingest.cookies_from_browser", "Cookies du navigateur", "select",
         [("", "Aucun"), ("firefox", "Firefox"), ("chrome", "Chrome"), ("edge", "Edge"), ("brave", "Brave"),
          ("opera", "Opera"), ("vivaldi", "Vivaldi")],
         "Si YouTube demande de confirmer que vous n'êtes pas un robot : choisir un navigateur où vous êtes connecté."),
        ("ingest.proxy", "Proxy de téléchargement", "text", None,
         "Seulement si ton réseau impose un proxy, ex. http://proxy.local:8080. Vide = connexion directe."),
    ]),
]
FIELDS = {f[0]: f for _, fields in SETTINGS for f in fields}
NULLABLE = {"transcription.language", "ingest.cookies_from_browser", "thumbnail.font", "ingest.proxy"}


def get_path(d: dict, key: str):
    for part in key.split("."):
        d = d.get(part, {}) if isinstance(d, dict) else {}
    return None if d == {} else d


def nest(key: str, value) -> dict:
    out: dict = {}
    cur = out
    parts = key.split(".")
    for p in parts[:-1]:
        cur = cur.setdefault(p, {})
    cur[parts[-1]] = value
    return out


def coerce(key: str, value):
    """Convertit et valide une valeur venant du formulaire."""
    _, label, kind, options, _ = FIELDS[key]
    if key in NULLABLE and value in ("", None):
        return None
    try:
        if kind == "int":
            value = int(value)
            if value < 0:
                raise ValueError
        elif kind == "float":
            value = float(value)
        elif kind == "bool":
            value = bool(value)
        elif kind == "select" and str(value) not in [o[0] for o in options]:
            raise ValueError
        elif kind == "color" and not (isinstance(value, str) and len(value) == 7 and value.startswith("#")):
            raise ValueError
        elif kind in ("text", "folder", "file", "select", "color"):
            value = str(value).strip()
    except (TypeError, ValueError):
        raise HTTPException(400, f"Valeur invalide pour « {label} »") from None
    return value


# ── État partagé ───────────────────────────────────────────

class AppState:
    def __init__(self, cfg: Config, desktop: bool = False, radar_transport=None, radar_keys=None,
                 radar_call=None, auto_radar: bool = True):
        from .radar.runner import RadarRunner

        self.cfg = cfg
        self.desktop = desktop
        self.lock = threading.Lock()
        self.logs = LogBuffer()
        logging.getLogger().addHandler(self.logs)
        self.jobs = JobManager(lambda: self.cfg, after_install=self.after_install)
        self.radar = RadarRunner(lambda: self.cfg, transport=radar_transport, keys=radar_keys,
                                 installed=system.app_home() is not None, start_scheduler=auto_radar)
        self.radar_call = radar_call  # injectable (tests) ; None = vrai appel à Claude
        self._components: dict | None = None

    def reload(self) -> None:
        with self.lock:
            self.cfg = load_config(self.cfg.source)

    def after_install(self) -> None:
        system.prepare_environment()
        self._components = None

    @property
    def env_path(self) -> Path:
        return self.cfg.root / ".env"


class UrlIn(BaseModel):
    url: str


class LocalIn(BaseModel):
    path: str
    title: str | None = None
    youtube_url: str | None = None


class SettingsIn(BaseModel):
    values: dict


class KeysIn(BaseModel):
    ANTHROPIC_API_KEY: str | None = None
    HF_TOKEN: str | None = None


class KeyTestIn(BaseModel):
    key: str
    value: str | None = None


class OpenIn(BaseModel):
    what: str


def create_app(cfg: Config, desktop: bool = False, **radar_deps) -> FastAPI:
    from .radar import web as radar_web

    state = AppState(cfg, desktop, **radar_deps)
    app = FastAPI(title="Clipper", docs_url=None, redoc_url=None)
    app.state.clipper = state
    app.mount("/static", StaticFiles(directory=HERE / "static"), name="static")
    env = Environment(loader=FileSystemLoader(HERE / "templates"), autoescape=select_autoescape())

    def render(template: str, **ctx) -> str:
        return env.get_template(template).render(desktop=state.desktop, **ctx)

    def db() -> DB:
        return DB(state.cfg.path("db"))

    review.register(app, lambda: state.cfg, render)
    radar_web.register(app, state, render)

    # ── Pages ───────────────────────────────────────────────

    @app.get("/", response_class=HTMLResponse)
    def dashboard():
        return render("dashboard.html", active="dashboard")

    @app.get("/settings", response_class=HTMLResponse)
    def settings_page():
        return render("settings.html", active="settings")

    @app.get("/components", response_class=HTMLResponse)
    def components_page():
        return render("components.html", active="components")

    # ── Tableau de bord ─────────────────────────────────────

    @app.get("/api/state")
    def api_state():
        d = db()
        videos = []
        for v in reversed(d.list_videos()):
            counts = d.count_clips(v["id"])
            videos.append({
                "id": v["id"], "title": v["title"] or v["youtube_id"], "kind": v["kind"],
                "youtube_id": v["youtube_id"], "url": v["url"], "duration": v["duration"],
                "stage": v["stage"], "stage_index": stage_index(v["stage"]), "error": v["error"],
                "cost": round(d.video_cost(v["id"]), 3),
                "todo": counts.get("candidate", 0), "approved": counts.get("approved", 0),
                "rejected": counts.get("rejected", 0) + counts.get("rejected_bounds", 0),
                "done": v["stage"] == STAGES[-1],
                "shorts": d.conn.execute("SELECT COUNT(*) FROM radar_moments WHERE video_id = ? AND export_path IS NOT NULL",
                                         (v["id"],)).fetchone()[0],
            })
        env_values = system.read_env(state.env_path)
        return {
            "videos": videos,
            "steps": [{"stage": s, "label": STEP_LABELS[s]} for s in STAGES[1:]],
            "jobs": state.jobs.status(),
            "total_cost": round(d.total_cost(), 3),
            "keys": {k: bool(env_values.get(k)) for k in system.KEYS},
            "desktop": state.desktop,
        }

    @app.post("/api/videos/url")
    def api_add_url(body: UrlIn):
        url = body.url.strip()
        if not url.startswith(("http://", "https://")):
            raise HTTPException(400, "Colle une adresse YouTube complète (https://…).")
        try:
            new, known, short = add_url(state.cfg, db(), url)
        except Exception as exc:
            from .ingest import explain_error

            log.error("Impossible de lire %s — %s", url, explain_error(exc))
            raise HTTPException(400, f"Impossible de lire cette adresse : {explain_error(exc)[:400]}") from None
        return {"new": new, "known": known, "short": short}

    @app.post("/api/videos/local")
    def api_add_local(body: LocalIn):
        try:
            new, vid = add_local(state.cfg, db(), body.path.strip().strip('"'), body.title or None,
                                 body.youtube_url or None)
        except (OSError, RuntimeError, ValueError) as exc:
            raise HTTPException(400, str(exc)) from None
        return {"new": new, "id": vid}

    @app.post("/api/videos/{video_id}/process")
    def api_process(video_id: int):
        if not db().get_video(video_id):
            raise HTTPException(404, "vidéo introuvable")
        return {"queued": state.jobs.submit_video(video_id)}

    @app.post("/api/process-all")
    def api_process_all():
        n = 0
        for v in db().list_videos():
            if v["stage"] != STAGES[-1] and state.jobs.submit_video(v["id"]):
                n += 1
        return {"queued": n}

    @app.post("/api/cancel")
    def api_cancel():
        state.jobs.cancel()
        return {"ok": True}

    @app.post("/api/videos/{video_id}/delete")
    def api_delete(video_id: int):
        st = state.jobs.status()
        if st["current"] and st["current"].get("video_id") == video_id:
            raise HTTPException(400, "Arrête d'abord le traitement en cours de cette vidéo.")
        db().delete_video(video_id)
        return {"ok": True}

    @app.get("/api/logs")
    def api_logs(after: int = 0):
        return {"logs": state.logs.since(after)}

    # ── Réglages et clés ────────────────────────────────────

    @app.get("/api/settings")
    def api_settings():
        sections = []
        for title, fields in SETTINGS:
            sections.append({"title": title, "fields": [
                {"key": k, "label": label, "type": kind, "help": help_,
                 "options": [{"value": o[0], "label": o[1]} for o in options] if options else None,
                 "value": "" if get_path(state.cfg, k) is None else get_path(state.cfg, k)}
                for k, label, kind, options, help_ in fields]})
        env_values = system.read_env(state.env_path)
        keys = [{"key": k, "label": label, "set": bool(env_values.get(k)), "masked": system.mask(env_values.get(k))}
                for k, label in system.KEYS.items()]
        return {"sections": sections, "keys": keys, "config_dir": str(state.cfg.root),
                "prompts_dir": str(state.cfg.path("prompts_dir"))}

    @app.post("/api/settings")
    def api_save_settings(body: SettingsIn):
        changes: dict = {}
        for key, value in body.values.items():
            if key not in FIELDS:
                raise HTTPException(400, f"réglage inconnu : {key}")
            v = coerce(key, value)
            changes = _deep_merge(changes, nest(key, v))
        merged = _deep_merge(copy.deepcopy(dict(state.cfg)), changes)
        sel = merged["selection"]
        if sel["min_duration"] >= sel["max_duration"]:
            raise HTTPException(400, "La durée minimale doit être inférieure à la durée maximale.")
        if sel["min_candidates"] > sel["max_candidates"]:
            raise HTTPException(400, "Le nombre minimum de clips dépasse le maximum.")
        save_local(state.cfg.source, changes)
        state.reload()
        log.info("Réglages enregistrés.")
        return {"ok": True}

    @app.post("/api/keys")
    def api_save_keys(body: KeysIn):
        for key, value in body.model_dump().items():
            if value is not None:
                system.write_env(state.env_path, key, value.strip())
        log.info("Clés API enregistrées.")
        return {"ok": True}

    @app.post("/api/keys/test")
    def api_test_key(body: KeyTestIn):
        value = (body.value or "").strip() or system.read_env(state.env_path).get(body.key, "")
        if not value:
            return {"ok": False, "message": "Aucune clé saisie."}
        if body.key == "ANTHROPIC_API_KEY":
            ok, msg = system.test_anthropic_key(value)
        elif body.key == "HF_TOKEN":
            ok, msg = system.test_hf_token(value)
        elif body.key in system.KEYS:
            ok, msg = system.test_radar_key(body.key, value, system.read_env(state.env_path))
        else:
            raise HTTPException(400, "clé inconnue")
        return {"ok": ok, "message": msg}

    @app.post("/api/open")
    def api_open(body: OpenIn):
        targets = {"data": state.cfg.data_dir, "prompts": state.cfg.path("prompts_dir"),
                   "config": state.cfg.root, "log": state.cfg.path("log")}
        if body.what not in targets:
            raise HTTPException(400, "inconnu")
        system.open_in_explorer(Path(targets[body.what]))
        return {"ok": True}

    # ── Composants ──────────────────────────────────────────

    @app.get("/api/components")
    def api_components(refresh: bool = False):
        if refresh or state._components is None:
            state._components = system.components(state.cfg)
        return state._components

    @app.post("/api/components/install-whisperx")
    def api_install_whisperx():
        if not system.install_script():
            raise HTTPException(400, "Installation automatique disponible uniquement dans l'application "
                                     "installée avec Setup.exe.")
        return {"queued": state.jobs.submit_install()}

    return app


def _deep_merge(a: dict, b: dict) -> dict:
    for k, v in b.items():
        if isinstance(v, dict) and isinstance(a.get(k), dict):
            a[k] = _deep_merge(a[k], v)
        else:
            a[k] = v
    return a
