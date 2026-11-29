"""Application de bureau Clipper : serveur local + fenêtre native (WebView2 sous Windows).

Lancement : pythonw -m clipper.gui   (c'est ce que fait le raccourci du bureau)
Diagnostic : python -m clipper.gui --selftest
"""
from __future__ import annotations

import argparse
import logging
import socket
import sys
import threading
import time
import traceback
from pathlib import Path

from . import system

log = logging.getLogger("clipper.gui")

VIDEO_TYPES = ("Vidéos (*.mp4;*.mkv;*.mov;*.webm;*.avi;*.m4v;*.mts;*.ts;*.wmv;*.flv)", "Tous les fichiers (*.*)")
FONT_TYPES = ("Polices (*.ttf;*.otf)", "Tous les fichiers (*.*)")


def free_port() -> int:
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def start_server(app, port: int):
    import uvicorn

    server = uvicorn.Server(uvicorn.Config(app, host="127.0.0.1", port=port, log_level="warning",
                                           log_config=None))
    thread = threading.Thread(target=server.run, name="clipper-server", daemon=True)
    thread.start()
    for _ in range(200):
        if server.started:
            break
        time.sleep(0.05)
    if not server.started:
        raise RuntimeError("le serveur local n'a pas démarré")
    return server, thread


class NativeApi:
    """Fonctions appelables depuis la page (window.pywebview.api.*)."""

    def _window(self):
        import webview

        return webview.windows[0]

    def _dialog(self, kind: str, file_types=()):
        import webview

        dialog = webview.FileDialog.FOLDER if kind == "folder" else webview.FileDialog.OPEN
        result = self._window().create_file_dialog(dialog, file_types=file_types)
        if not result:
            return None
        return result[0] if isinstance(result, (list, tuple)) else result

    def choose_video(self):
        return self._dialog("open", VIDEO_TYPES)

    def choose_folder(self):
        return self._dialog("folder")

    def choose_file(self):
        return self._dialog("open", FONT_TYPES)


def boot():
    """Prépare l'environnement et la configuration ; renvoie (cfg, chemin de config)."""
    from .config import load_config
    from .log import setup_logging

    system.prepare_environment()
    cfg_path = system.ensure_user_config()
    cfg = load_config(cfg_path)
    setup_logging(cfg.path("log"))
    return cfg


def open_window(url: str) -> bool:
    """Affiche la fenêtre native. Renvoie False si elle n'a jamais pu s'afficher."""
    import webview

    # Les messages de pywebview (WebView2 absent, erreur .NET…) vont dans le journal de Clipper.
    wlog = logging.getLogger("pywebview")
    wlog.setLevel(logging.INFO)
    for h in logging.getLogger().handlers:
        if h not in wlog.handlers:
            wlog.addHandler(h)

    shown = threading.Event()
    window = webview.create_window("Clipper", url, js_api=NativeApi(), width=1440, height=920,
                                   min_size=(1100, 680), text_select=True, background_color="#14151C")
    window.events.loaded += lambda *a: shown.set()
    # WinForms (Windows) n'accepte qu'un .ico : un PNG fait planter .NET avant même l'affichage.
    icon = Path(__file__).with_name("static") / ("icon.ico" if sys.platform == "win32" else "icon.png")
    log.info("Ouverture de la fenêtre (pywebview %s)…", getattr(webview, "__version__", "?"))
    webview.start(private_mode=False, storage_path=str(system.user_config_dir() / "webview"), icon=str(icon))
    log.info("Fenêtre fermée.")
    return shown.is_set()


def run_window() -> int:
    from .webapp import create_app

    cfg = boot()
    app = create_app(cfg, desktop=True)
    port = free_port()
    server, thread = start_server(app, port)
    url = f"http://127.0.0.1:{port}/"
    log.info("Clipper démarré (%s)", url)
    try:
        ok = open_window(url)
        if not ok:
            raise RuntimeError("la fenêtre ne s'est jamais affichée (WebView2 indisponible ?)")
    except Exception as exc:  # pas de WebView2 : on se rabat sur le navigateur par défaut
        log.warning("Fenêtre native indisponible (%s) : ouverture dans le navigateur", exc)
        log.debug("Détail", exc_info=True)
        import webbrowser

        webbrowser.open(url)
        try:
            while thread.is_alive():
                time.sleep(0.5)
        except KeyboardInterrupt:
            pass
    app.state.clipper.jobs.cancel()
    server.should_exit = True
    thread.join(timeout=5)
    return 0


def selftest() -> int:
    """Vérification sans fenêtre (utilisée par l'intégration continue après installation)."""
    import json
    import shutil
    import urllib.request

    from .webapp import create_app

    cfg = boot()
    report = {"python": sys.version.split()[0], "app_home": str(system.app_home()),
              "config": str(cfg.source), "data_dir": str(cfg.data_dir),
              "ffmpeg": shutil.which("ffmpeg"), "ffprobe": shutil.which("ffprobe"), "deno": shutil.which("deno")}
    try:
        import webview  # noqa: F401

        report["pywebview"] = True
    except Exception as exc:
        report["pywebview"] = f"ERREUR {exc}"
    app = create_app(cfg, desktop=False)
    port = free_port()
    server, thread = start_server(app, port)
    pages = {}
    for path in ("/", "/radar", "/settings", "/components", "/api/state", "/api/settings", "/api/radar/meta",
                 "/static/app.css", "/static/radar.js"):
        with urllib.request.urlopen(f"http://127.0.0.1:{port}{path}", timeout=200) as r:
            pages[path] = r.status
    report["pages"] = pages
    comps = json.loads(urllib.request.urlopen(f"http://127.0.0.1:{port}/api/components", timeout=300).read())
    report["components"] = {k: v.get("detail") for k, v in comps.items() if isinstance(v, dict)}
    # Trend Radar : relevé réel du flux public Google Trends (sans clé). Un échec réseau est signalé, pas bloquant.
    try:
        from .db import DB
        from .radar.engine import Radar

        res = Radar(cfg, DB(cfg.path("db")).conn).scan({"platforms": ["google_trends"]})
        report["radar_google_trends"] = {"tendances": res["trends"], "sources": res["sources"]}
    except Exception as exc:
        report["radar_google_trends"] = f"ERREUR {exc}"
    server.should_exit = True
    thread.join(timeout=5)
    print(json.dumps(report, ensure_ascii=False, indent=2))
    ok = (all(code == 200 for code in pages.values()) and report["ffmpeg"] and report["ffprobe"]
          and report["pywebview"] is True)
    print("SELFTEST " + ("OK" if ok else "ÉCHEC"))
    return 0 if ok else 1


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(prog="clipper-gui")
    parser.add_argument("--selftest", action="store_true")
    args = parser.parse_args(argv)
    # Plantage natif (DLL, .NET, CUDA) : la pile Python est écrite dans un fichier, pythonw n'ayant pas de console.
    import faulthandler

    crash_dir = system.user_config_dir()
    crash_dir.mkdir(parents=True, exist_ok=True)
    fault_file = open(crash_dir / "fault.log", "w", encoding="utf-8")  # noqa: SIM115 (ouvert toute la vie du processus)
    faulthandler.enable(fault_file)
    try:
        return selftest() if args.selftest else run_window()
    except Exception:
        # pythonw n'a pas de console : on écrit l'erreur dans un fichier et on prévient l'utilisateur.
        crash = system.user_config_dir() / "crash.log"
        crash.parent.mkdir(parents=True, exist_ok=True)
        crash.write_text(traceback.format_exc(), encoding="utf-8")
        if sys.platform == "win32" and not args.selftest:
            import ctypes

            ctypes.windll.user32.MessageBoxW(
                0, f"Clipper n'a pas pu démarrer.\n\nDétail : {crash}\n\n"
                   "Essaie « Réparer Clipper » dans le menu Démarrer.", "Clipper", 0x10)
        raise


if __name__ == "__main__":
    sys.exit(main())
