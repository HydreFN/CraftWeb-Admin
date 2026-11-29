"""Actions du Trend Radar : import autorisé dans le Clipper et génération des Shorts verticaux."""
from __future__ import annotations

import json
import logging
import re
import unicodedata
from pathlib import Path

from ..db import DB
from ..pipeline import Cancelled, load_sentences, process_video
from ..transcribe import load_transcript
from ..vertical import export_vertical
from .analysis import analyze_transcript
from .engine import record_feedback, row_to_item
from .store import loads, now

log = logging.getLogger("clipper.radar")


class RightsRequired(Exception):
    """L'utilisateur doit confirmer détenir les droits ou une autorisation."""


def import_item(cfg, db: DB, item_id: int, confirm: bool = False) -> int:
    """Ajoute une vidéo du radar au Clipper, après vérification des droits. Renvoie l'id Clipper."""
    conn = db.conn
    r = conn.execute("SELECT * FROM radar_items WHERE id = ?", (item_id,)).fetchone()
    if not r:
        raise ValueError("vidéo introuvable")
    if r["video_id"] and db.get_video(r["video_id"]):
        return r["video_id"]
    if r["kind"] == "live":
        raise ValueError("Direct en cours : rien à importer. Importe la rediffusion quand elle sera publiée "
                         "(Kick ne propose pas de rediffusions via son API).")
    rights = r["rights"]
    if rights == "unknown":
        if not confirm:
            raise RightsRequired("Cette vidéo n'est ni sur ta chaîne ni sous licence Creative Commons : "
                                 "confirme que tu détiens les droits ou une autorisation écrite de réutilisation.")
        rights = "confirmed"
        conn.execute("UPDATE radar_items SET rights = 'confirmed', rights_confirmed_at = ? WHERE id = ?", (now(), item_id))
    attribution = None
    if rights == "cc":
        attribution = (f"Source : « {r['title']} » par {r['channel_name']} — licence Creative Commons Attribution "
                       f"(CC BY) — {r['url']}")
    if r["platform"] == "youtube":
        db.add_video(r["external_id"], r["url"], r["title"], r["duration_s"])
        vid = db.get_video_by_yt(r["external_id"])["id"]
    else:
        ext = f"{r['platform']}-{r['external_id']}"
        db.add_video(ext, r["url"], r["title"], r["duration_s"], kind="remote")
        vid = db.get_video_by_yt(ext)["id"]
    db.update_video(vid, attribution=attribution, radar_item_id=item_id, channel=r["channel_name"])
    conn.execute("UPDATE radar_items SET video_id = ? WHERE id = ?", (vid, item_id))
    conn.commit()
    record_feedback(conn, row_to_item(r), 1.5)
    log.info("Trend Radar : « %s » importée dans le Clipper (droits : %s)", r["title"], rights)
    return vid


def slugify(text: str, n: int = 50) -> str:
    t = unicodedata.normalize("NFKD", text or "clip").encode("ascii", "ignore").decode()
    return re.sub(r"[^A-Za-z0-9]+", "-", t).strip("-")[:n] or "clip"


def exports_dir(cfg, video) -> Path:
    d = cfg.data_dir / "exports" / video["youtube_id"]
    d.mkdir(parents=True, exist_ok=True)
    return d


def generate_shorts(cfg, db: DB, video_id: int, progress=None, cancel=None, call=None, transcriber=None) -> list[dict]:
    """Workflow complet : téléchargement et transcription (si besoin), analyse des moments,
    recadrage 9:16, sous-titres, export prêt à publier (vidéo + .srt + .txt)."""
    def prog(label, pct=None):
        if progress:
            progress(video_id, label, pct)

    def check():
        if cancel and cancel():
            raise Cancelled()

    deps = {"progress": progress, "cancel": cancel}
    if transcriber:
        deps["transcriber"] = transcriber
    if not process_video(cfg, db, video_id, until="transcribed", **deps):
        raise RuntimeError("téléchargement ou transcription en échec (voir le journal)")
    check()
    video = db.get_video(video_id)
    sentences = load_sentences(cfg, db, video)
    words = load_transcript(db.get_transcript(video_id)["path"])["words"]
    prog("Analyse des meilleurs moments", None)

    def on_cost(res):
        db.add_cost(video_id, "radar", res.model, res.usd, res.input_tokens, res.output_tokens,
                    res.cache_read_tokens, res.cache_write_tokens)

    kwargs = {"call": call} if call else {}
    moments = analyze_transcript(cfg, db.conn, video, sentences, video["radar_item_id"], on_cost=on_cost, **kwargs)
    if not moments:
        log.warning("Aucun moment exploitable trouvé dans « %s »", video["title"])
        return []
    out_dir = exports_dir(cfg, video)
    for n, m in enumerate(moments, 1):
        check()
        prog(f"Short {n}/{len(moments)} : recadrage 9:16 et sous-titres", 100 * (n - 1) / len(moments))
        base = out_dir / f"{n:02d}-{slugify(m['title'])}"
        mp4 = export_vertical(Path(video["source_path"]), base.with_suffix(".mp4"), m["start"], m["end"], words,
                              cfg["cut"], cfg["radar"]["shorts"])
        meta = [f"Titre : {m['title']}", f"Accroche (3 premières secondes) : {m['hook']}",
                f"Plateforme conseillée : {m['platform']}", f"Type : {m['type']} — score {m['score']}/100 — "
                f"rétention estimée {m['retention']} %", "", m["description"], "", " ".join(m["hashtags"]), "",
                f"Pourquoi : {m['explanation']}", "",
                f"Source : {video['title']} ({video['url']}), de {m['start']:.1f} s à {m['end']:.1f} s"]
        if video["attribution"]:
            meta.append(video["attribution"])
        base.with_suffix(".txt").write_text("\n".join(meta), encoding="utf-8")
        db.conn.execute("UPDATE radar_moments SET export_path = ? WHERE id = ?", (str(mp4), m["id"]))
        db.conn.commit()
    if video["radar_item_id"]:
        item = db.conn.execute("SELECT * FROM radar_items WHERE id = ?", (video["radar_item_id"],)).fetchone()
        if item:
            record_feedback(db.conn, row_to_item(item), 2.0)
    log.info("✔ %d Short(s) exporté(s) dans %s", len(moments), out_dir)
    return moments
