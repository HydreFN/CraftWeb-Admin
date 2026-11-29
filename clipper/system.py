"""Intégration système : dossiers de l'application installée, réglages, clés API, diagnostic.

Disposition de l'application installée sous Windows (Setup.exe) :

    %LOCALAPPDATA%\\Programs\\Clipper\\
        bin\\            ffmpeg.exe, ffprobe.exe, deno.exe, uv.exe
        runtime\\        environnement Python de l'application (pythonw.exe -m clipper.gui)
        whisperx-env\\   environnement Python de WhisperX + torch CUDA (séparé)
        python\\         interpréteurs Python installés par uv
        defaults\\       config.yaml commenté et prompts d'origine
        scripts\\        install-deps.ps1 (installation et réparation)

    %APPDATA%\\Clipper\\        config.yaml, config.local.yaml, .env, prompts\\, clipper.db, clipper.log
    %USERPROFILE%\\Videos\\Clipper\\   vidéos, transcriptions, clips, miniatures
"""
from __future__ import annotations

import json
import logging
import os
import shutil
import subprocess
import sys
from pathlib import Path

from .config import save_local
from .cut import NO_WINDOW, nvenc_available

log = logging.getLogger("clipper.system")

REPO_ROOT = Path(__file__).resolve().parent.parent
IS_WINDOWS = sys.platform == "win32"


# ── Dossiers ────────────────────────────────────────────────

def app_home() -> Path | None:
    """Dossier d'installation (celui qui contient bin\\ et runtime\\), ou None en développement."""
    if os.environ.get("CLIPPER_HOME"):
        return Path(os.environ["CLIPPER_HOME"])
    candidate = Path(sys.prefix).parent
    if (candidate / "bin").is_dir() and Path(sys.prefix).name == "runtime":
        return candidate
    return None


def user_config_dir() -> Path:
    if os.environ.get("CLIPPER_CONFIG_DIR"):
        return Path(os.environ["CLIPPER_CONFIG_DIR"])
    if IS_WINDOWS:
        return Path(os.environ.get("APPDATA", Path.home() / "AppData" / "Roaming")) / "Clipper"
    return Path(os.environ.get("XDG_CONFIG_HOME", Path.home() / ".config")) / "clipper"


def default_data_dir() -> Path:
    videos = Path.home() / "Videos"
    return (videos if videos.is_dir() or IS_WINDOWS else Path.home()) / "Clipper"


def defaults_dir() -> Path:
    """config.yaml et prompts d'origine : livrés par l'installateur, ou ceux du dépôt."""
    home = app_home()
    if home and (home / "defaults").is_dir():
        return home / "defaults"
    return REPO_ROOT


def whisper_env_python() -> Path | None:
    home = app_home()
    if home:
        exe = home / "whisperx-env" / ("Scripts/python.exe" if IS_WINDOWS else "bin/python")
        if exe.exists():
            return exe
    return None


def prepare_environment() -> None:
    """PATH et variables pour que ffmpeg, deno et WhisperX soient trouvés sans rien configurer."""
    home = app_home()
    if home:
        os.environ["PATH"] = str(home / "bin") + os.pathsep + os.environ.get("PATH", "")
    wx = whisper_env_python()
    if wx and not os.environ.get("CLIPPER_WHISPER_PYTHON"):
        os.environ["CLIPPER_WHISPER_PYTHON"] = str(wx)
    os.environ.setdefault("HF_HUB_DISABLE_SYMLINKS_WARNING", "1")
    os.environ.setdefault("PYTHONIOENCODING", "utf-8")


def ensure_user_config() -> Path:
    """Crée au premier lancement le dossier de configuration utilisateur. Renvoie le chemin de config.yaml."""
    cdir = user_config_dir()
    cdir.mkdir(parents=True, exist_ok=True)
    src = defaults_dir()
    cfg_path = cdir / "config.yaml"
    if not cfg_path.exists():
        shutil.copyfile(src / "config.yaml", cfg_path)
    prompts = cdir / "prompts"
    prompts.mkdir(exist_ok=True)
    for f in (src / "prompts").glob("*.md"):
        if not (prompts / f.name).exists():  # jamais écraser un prompt modifié par l'utilisateur
            shutil.copyfile(f, prompts / f.name)
    env = cdir / ".env"
    if not env.exists():
        env.write_text("# Clés API de Clipper (modifiables depuis Réglages).\n", encoding="utf-8")
    local = cdir / "config.local.yaml"
    if not local.exists():
        save_local(cfg_path, {"paths": {
            "data_dir": str(default_data_dir()),
            "db": str(cdir / "clipper.db"),
            "log": str(cdir / "clipper.log"),
            "prompts_dir": str(prompts),
        }})
    return cfg_path


# ── Clés API (.env) ─────────────────────────────────────────

KEYS = {
    "ANTHROPIC_API_KEY": "Anthropic (Claude)",
    "HF_TOKEN": "Hugging Face (locuteurs)",
    "YOUTUBE_API_KEY": "YouTube Data API (Trend Radar)",
    "TWITCH_CLIENT_ID": "Twitch — Client ID",
    "TWITCH_CLIENT_SECRET": "Twitch — Client secret",
    "KICK_CLIENT_ID": "Kick — Client ID",
    "KICK_CLIENT_SECRET": "Kick — Client secret",
}


def read_env(path: Path) -> dict[str, str]:
    out = {}
    if path.exists():
        for line in path.read_text(encoding="utf-8").splitlines():
            line = line.strip()
            if line and not line.startswith("#") and "=" in line:
                k, v = line.split("=", 1)
                out[k.strip()] = v.strip().strip('"').strip("'")
    return out


def write_env(path: Path, key: str, value: str | None) -> None:
    """Met à jour (ou supprime si vide) une clé du .env en gardant le reste, et l'applique tout de suite."""
    lines = path.read_text(encoding="utf-8").splitlines() if path.exists() else []
    lines = [ln for ln in lines if not ln.strip().startswith(f"{key}=")]
    if value:
        lines.append(f"{key}={value}")
        os.environ[key] = value
    else:
        os.environ.pop(key, None)
    tmp = path.with_suffix(".part")
    tmp.write_text("\n".join(lines) + "\n", encoding="utf-8")
    tmp.replace(path)


def mask(value: str | None) -> str:
    if not value:
        return ""
    return value[:7] + "…" + value[-4:] if len(value) > 14 else "…" + value[-3:]


def test_anthropic_key(key: str) -> tuple[bool, str]:
    import anthropic

    try:
        anthropic.Anthropic(api_key=key, max_retries=1, timeout=20).models.list(limit=1)
        return True, "Clé valide."
    except anthropic.AuthenticationError:
        return False, "Clé refusée par Anthropic (invalide ou révoquée)."
    except anthropic.PermissionDeniedError:
        return False, "Clé reconnue mais sans permission suffisante."
    except anthropic.APIConnectionError:
        return False, "Impossible de joindre l'API Anthropic (connexion Internet ?)."
    except anthropic.APIStatusError as exc:
        return False, f"Erreur de l'API Anthropic ({exc.status_code})."


DIARIZATION_MODEL = "pyannote/speaker-diarization-community-1"


def test_hf_token(token: str) -> tuple[bool, str]:
    import httpx

    headers = {"Authorization": f"Bearer {token}"}
    try:
        r = httpx.get("https://huggingface.co/api/whoami-v2", headers=headers, timeout=20)
        if r.status_code != 200:
            return False, "Jeton refusé par Hugging Face."
        name = r.json().get("name", "?")
        r = httpx.head(f"https://huggingface.co/{DIARIZATION_MODEL}/resolve/main/config.yaml",
                       headers=headers, timeout=20, follow_redirects=True)
        if r.status_code in (401, 403):
            return False, (f"Jeton valide ({name}), mais les conditions du modèle ne sont pas acceptées : "
                           f"ouvre https://huggingface.co/{DIARIZATION_MODEL} et clique « Agree ».")
        return True, f"Jeton valide ({name}), accès au modèle de diarisation accordé."
    except httpx.HTTPError as exc:
        return False, f"Impossible de joindre Hugging Face : {exc}"


def _radar_probe(make, keys: dict) -> tuple[bool, str]:
    """Test d'une clé du radar avec un appel minimal (base temporaire, sans cache)."""
    import sqlite3

    from .config import DEFAULTS, Config
    from .radar.engine import Radar
    from .radar.http import SourceError

    conn = sqlite3.connect(":memory:")
    conn.row_factory = sqlite3.Row
    from .radar.store import ensure_schema

    ensure_schema(conn)
    try:
        radar = Radar(Config(copy_defaults(DEFAULTS)), conn, keys=keys)
        radar.http.retries = 0
        return True, make(radar)
    except SourceError as exc:
        return False, str(exc)


def copy_defaults(d: dict) -> dict:
    import copy

    return copy.deepcopy(d)


def test_radar_key(key: str, value: str, env: dict) -> tuple[bool, str]:
    keys = {**env, key: value}
    if key == "YOUTUBE_API_KEY":
        return _radar_probe(lambda r: (r.youtube().trending("FR", max_results=1), "Clé valide (1 unité utilisée).")[1],
                            keys)
    if key.startswith("TWITCH"):
        return _radar_probe(lambda r: (r.twitch().check(), "Identifiants Twitch valides.")[1], keys)
    if key.startswith("KICK"):
        return _radar_probe(lambda r: (r.kick().check(), "Identifiants Kick valides.")[1], keys)
    return False, "clé inconnue"


# ── Diagnostic des composants ───────────────────────────────

def _run(cmd: list[str], timeout: float = 20) -> subprocess.CompletedProcess | None:
    try:
        return subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace",
                              timeout=timeout, creationflags=NO_WINDOW)
    except (OSError, subprocess.TimeoutExpired):
        return None


def gpu_info() -> dict:
    p = _run(["nvidia-smi", "--query-gpu=name,driver_version,memory.total", "--format=csv,noheader,nounits"])
    if not p or p.returncode != 0 or not p.stdout.strip():
        return {"ok": False, "detail": "Aucune carte NVIDIA détectée (ou pilote absent)."}
    name, driver, mem = [x.strip() for x in p.stdout.strip().splitlines()[0].split(",")]
    return {"ok": True, "name": name, "driver": driver, "vram_gb": round(int(mem) / 1024, 1),
            "detail": f"{name} — {round(int(mem) / 1024, 1)} Go — pilote {driver}"}


def ffmpeg_info() -> dict:
    p = _run(["ffmpeg", "-hide_banner", "-version"])
    if not p or p.returncode != 0:
        return {"ok": False, "detail": "ffmpeg introuvable."}
    version = p.stdout.splitlines()[0].replace("ffmpeg version ", "").split(" Copyright")[0]
    nvenc = nvenc_available()
    return {"ok": True, "version": version, "nvenc": nvenc,
            "detail": f"{version} — encodage GPU NVENC {'disponible' if nvenc else 'indisponible'}"}


def deno_info() -> dict:
    p = _run(["deno", "--version"])
    if not p or p.returncode != 0:
        return {"ok": False, "detail": "deno introuvable : certaines vidéos YouTube pourraient échouer."}
    return {"ok": True, "detail": p.stdout.splitlines()[0]}


def whisperx_info(tcfg: dict) -> dict:
    from .transcribe import whisper_python

    py = whisper_python(tcfg)
    worker = Path(__file__).with_name("whisper_worker.py")
    p = _run([py, str(worker), "--check"], timeout=180)  # importer torch peut prendre du temps
    if not p or p.returncode != 0:
        return {"ok": False, "detail": "WhisperX n'est pas installé.", "python": py}
    try:
        info = json.loads(p.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError):
        return {"ok": False, "detail": "Diagnostic WhisperX illisible.", "python": py}
    if "whisperx" not in info:
        detail = "WhisperX n'est pas installé." if "torch" not in info else f"WhisperX incomplet — {info.get('error')}"
        return {"ok": False, "detail": detail, "python": py}
    cuda = info.get("cuda")
    detail = f"WhisperX {info['whisperx']} — torch {info.get('torch')} — "
    detail += (f"CUDA {info.get('cuda_version')} actif sur {info.get('gpu')}" if cuda
               else "CUDA inactif : transcription sur processeur (lente)")
    return {"ok": True, "cuda": bool(cuda), "detail": detail, "python": py, **info}


def components(cfg) -> dict:
    """Diagnostic complet, pour l'écran « Composants »."""
    from concurrent.futures import ThreadPoolExecutor

    with ThreadPoolExecutor(4) as ex:
        futures = {"gpu": ex.submit(gpu_info), "ffmpeg": ex.submit(ffmpeg_info), "deno": ex.submit(deno_info),
                   "whisperx": ex.submit(whisperx_info, cfg["transcription"])}
        out = {k: f.result() for k, f in futures.items()}
    out["python"] = {"ok": True, "detail": f"Python {sys.version.split()[0]} — {sys.executable}"}
    out["installed"] = app_home() is not None
    out["install_script"] = bool(install_script())
    return out


def install_script() -> Path | None:
    home = app_home()
    if home and (home / "scripts" / "install-deps.ps1").exists():
        return home / "scripts" / "install-deps.ps1"
    return None


def install_whisperx_command() -> list[str]:
    """Commande qui installe (ou répare) WhisperX + torch CUDA dans whisperx-env."""
    script = install_script()
    if not script:
        raise RuntimeError("Installation automatique disponible uniquement dans l'application installée "
                           "(Setup.exe). En développement : pip install -e '.[whisperx]'.")
    return ["powershell.exe", "-NoProfile", "-ExecutionPolicy", "Bypass", "-File", str(script),
            "-AppDir", str(app_home()), "-WhisperX", "-Quiet"]


def open_in_explorer(path: Path) -> None:
    """Ouvre un dossier (créé s'il n'existe pas) ou un fichier dans l'explorateur."""
    if not path.exists() and not path.suffix:
        path.mkdir(parents=True, exist_ok=True)
    if IS_WINDOWS:
        os.startfile(str(path))  # type: ignore[attr-defined]
    elif sys.platform == "darwin":
        subprocess.Popen(["open", str(path)])
    else:
        subprocess.Popen(["xdg-open", str(path)])
