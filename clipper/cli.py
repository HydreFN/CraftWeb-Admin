"""Interface en ligne de commande : clipper add | run | review | publish | status | stats."""
from __future__ import annotations

import logging
from typing import List, Optional

import typer

from .config import load_config
from .db import DB
from .log import setup_logging

app = typer.Typer(add_completion=False, no_args_is_help=True,
                  help="Clipper : vidéos YouTube longues → clips de 2 à 5 minutes.")
log = logging.getLogger("clipper")

_state: dict = {}


@app.callback()
def main(config: str = typer.Option(None, "--config", "-c", help="Chemin de config.yaml"),
         verbose: bool = typer.Option(False, "--verbose", "-v", help="Journal détaillé")):
    cfg = load_config(config)
    setup_logging(cfg.path("log"), verbose)
    _state["cfg"] = cfg
    _state["db"] = DB(cfg.path("db"))


@app.command()
def add(urls: List[str] = typer.Argument(..., help="URL de vidéo, de playlist ou de chaîne")):
    """Ajoute des vidéos à traiter (les doublons sont ignorés)."""
    from .pipeline import add_url

    for url in urls:
        try:
            new, known, short = add_url(_state["cfg"], _state["db"], url)
        except Exception as exc:
            from .ingest import explain_error

            log.error("Impossible de lire %s — %s", url, explain_error(exc))
            continue
        typer.echo(f"{url} : {new} nouvelle(s), {known} déjà connue(s), {short} trop courte(s)")


@app.command()
def run(video: Optional[List[int]] = typer.Option(None, "--video", help="Ne traiter que ces id")):
    """Télécharge, transcrit et sélectionne les clips de toutes les vidéos en attente."""
    from .pipeline import run_all

    ok, ko = run_all(_state["cfg"], _state["db"], only=video)
    typer.echo(f"Terminé : {ok} vidéo(s) traitée(s), {ko} en échec.")
    if ko:
        typer.echo("Relance `clipper run` pour réessayer ; `clipper status` montre les erreurs.")


@app.command()
def status():
    """État de chaque vidéo, nombre de candidats et coût estimé."""
    db: DB = _state["db"]
    videos = db.list_videos()
    if not videos:
        typer.echo("Aucune vidéo. Commence par : clipper add URL")
        return
    typer.echo(f"{'id':>3}  {'YouTube':11}  {'étape':11}  {'clips':>10}  {'coût $':>7}  titre")
    for v in videos:
        n = len(db.list_clips(v["id"]))
        title = (v["title"] or "")[:50]
        counts = db.count_clips(v["id"])
        if counts:
            n = (f"{counts.get('approved', 0)}✓ {counts.get('candidate', 0)}? "
                 f"{counts.get('rejected', 0) + counts.get('rejected_bounds', 0)}✗")
        typer.echo(f"{v['id']:>3}  {v['youtube_id']:11}  {v['stage']:11}  {n:>10}  "
                   f"{db.video_cost(v['id']):>7.3f}  {title}")
        if v["error"]:
            typer.echo(f"     ⚠ erreur (tentative {v['attempts']}) : {v['error'][:160]}")
    typer.echo("\nclips : ✓ validés, ? à revoir, ✗ rejetés ou écartés")
    typer.echo(f"Coût cumulé estimé : {db.total_cost():.3f} $")


@app.command()
def review(port: Optional[int] = typer.Option(None, help="Port local (défaut : config.yaml)"),
           no_browser: bool = typer.Option(False, "--no-browser", help="Ne pas ouvrir le navigateur")):
    """Ouvre la page locale de revue des clips (Ctrl+C pour arrêter)."""
    import threading
    import webbrowser

    import uvicorn

    from .webapp import create_app

    cfg = _state["cfg"]
    host = cfg["review"]["host"]
    port = port or int(cfg["review"]["port"])
    url = f"http://{host}:{port}/next"
    typer.echo(f"Revue sur {url} — Ctrl+C pour arrêter.")
    if not no_browser:
        threading.Timer(1.0, lambda: webbrowser.open(url)).start()
    uvicorn.run(create_app(cfg), host=host, port=port, log_level="warning")


@app.command()
def publish():
    """(Phase 3) Publication programmée sur YouTube."""
    typer.echo("La publication arrive en phase 3.")


@app.command()
def stats():
    """(Phase 4) Vues et durée moyenne de visionnage à 2 et 7 jours."""
    typer.echo("Le suivi arrive en phase 4.")


radar_app = typer.Typer(help="Trend Radar : tendances et vidéos à clipper.")
app.add_typer(radar_app, name="radar")


@radar_app.command("scan")
def radar_scan(categories: List[str] = typer.Option(["all"], "--categorie", "-c", help="gaming, fortnite, podcasts…"),
               window: str = typer.Option("7d", "--periode", help="1h, 24h, 7d ou 30d"),
               platforms: List[str] = typer.Option(["youtube", "twitch", "kick", "google_trends"], "--plateforme")):
    """Relève les tendances et les vidéos candidates (API officielles)."""
    from .radar.engine import Radar

    res = Radar(_state["cfg"], _state["db"].conn).scan({"categories": categories, "window": window,
                                                         "platforms": platforms})
    typer.echo(f"{res['items']} vidéo(s), {res['trends']} tendance(s).")
    for src, st in res["sources"].items():
        typer.echo(f"  {src:14} {'ok' if st.get('ok') else st.get('message')}")


@radar_app.command("top")
def radar_top(n: int = typer.Option(20, "--n"), min_score: float = typer.Option(0, "--score-min")):
    """Affiche les meilleures vidéos à clipper (dernier relevé)."""
    from .radar.queries import list_items

    for it in list_items(_state["db"].conn, {"min_score": min_score or None}, n):
        typer.echo(f"{it['score']:>4.0f}/100  conf. {it['confidence']:>3.0f} %  {it['platform']:7} {it['kind']:6} "
                   f"{(it['title'] or '')[:60]}")
        typer.echo(f"           {it['url']}  — {it['rights_label']}")


@app.command()
def candidates(video_id: int = typer.Argument(..., help="id de la vidéo (voir clipper status)")):
    """Liste les clips candidats d'une vidéo (aperçu texte en attendant la revue web)."""
    from .transcript import fmt_ts

    db: DB = _state["db"]
    for c in db.list_clips(video_id):
        dur = c["end"] - c["start"]
        typer.echo(f"#{c['id']:<4} {c['score']:>3}/100  {fmt_ts(c['start'])}–{fmt_ts(c['end'])} "
                   f"({dur / 60:.1f} min)  {c['topic']}")
        typer.echo(f"       {c['reason']}")


if __name__ == "__main__":
    app()
