"""Trend Radar — tests unitaires : parsing des API, Viral Score, quotas, cache, droits, analyse, vertical."""
import time

import httpx
import pytest

from clipper.db import DB
from clipper.radar.analysis import chapters_from_description, clean_hashtags, parse_moments
from clipper.radar.engine import rights_for
from clipper.radar.http import Http, Quota, QuotaExceeded, SourceError
from clipper.radar.providers import parse_iso_duration, parse_twitch_duration
from clipper.radar.providers.google_trends import parse_rss, parse_traffic
from clipper.radar.providers.twitch import _thumb
from clipper.radar.providers.youtube import to_item
from clipper.radar.scoring import MAX, compute, tier
from clipper.radar.topics import TrendIndex, norm, term_matches
from clipper.notify import powershell_script, toast_xml
from clipper.vertical import build_ass, build_srt, crop_box, group_words
from radar_fakes import GT_RSS, yt_video

NOW = time.time()


# ── Parsing ─────────────────────────────────────────────────

def test_durees():
    assert parse_iso_duration("PT1H2M3S") == 3723
    assert parse_iso_duration("P1DT1S") == 86401
    assert parse_iso_duration("PT45S") == 45
    assert parse_iso_duration("bizarre") is None
    assert parse_twitch_duration("3h2m1s") == 10921
    assert parse_twitch_duration("59s") == 59
    assert parse_twitch_duration("") is None


def test_trafic_google_trends():
    assert parse_traffic("2000+") == 2000
    assert parse_traffic("50K+") == 50000
    assert parse_traffic("1M+") == 1_000_000
    assert parse_traffic("1,000+") == 1000
    assert parse_traffic(None) is None


def test_rss_google_trends_reel():
    items = parse_rss(GT_RSS.read_text(encoding="utf-8"), "FR")
    assert len(items) == 10
    assert all(i["term"] and i["label"].endswith("+") and i["traffic"] for i in items)
    assert "geo=FR" in items[0]["url"] and " " not in items[0]["url"]


def test_youtube_item_et_statistiques_masquees():
    v = yt_video("x" * 11, "Titre", 1000, 10, 2, 5, dur="PT50S")
    del v["statistics"]["likeCount"]
    it = to_item(v, "FR")
    assert it["kind"] == "short" and it["likes"] is None and it["views"] == 1000 and it["region"] == "FR"
    assert to_item(yt_video("y" * 11, "T", 1, 1, 1, 1, dur="PT20M"))["kind"] == "video"


def test_miniature_twitch():
    assert _thumb("https://x/%{width}x%{height}.jpg") == "https://x/640x360.jpg"
    assert _thumb("https://x/{width}x{height}.jpg", 320, 180) == "https://x/320x180.jpg"


def test_correspondance_de_termes():
    assert term_matches("GTA VI", norm("Le trailer de GTA VI est sorti"))
    assert not term_matches("art", norm("Le départ de la course"))  # pas de sous-mot
    w, t = TrendIndex([{"source": "twitch", "term": "Fortnite", "weight": 0.9}]).match("Top 1 FORTNITE !")
    assert w == 0.9 and t["term"] == "Fortnite"


# ── Viral Score ─────────────────────────────────────────────

def item(**kw):
    base = dict(platform="youtube", kind="video", title="Fortnite saison 7", tags=[], game=None, views=100_000,
                likes=5_000, comments=500, channel_size=50_000, published_at=NOW - 24 * 3600, duration_s=3600,
                viewer_count=None)
    base.update(kw)
    return base


IDX = TrendIndex([{"source": "twitch", "term": "Fortnite", "weight": 1.0, "label": "9 000 spectateurs"}])


def test_score_sur_100_et_tiers():
    r = compute(item(), index=IDX, now=NOW)
    assert 0 <= r["score"] <= 100 and 0 <= r["confidence"] <= 100
    assert sum(p["max"] for p in r["parts"].values()) == 100 == sum(MAX.values())
    assert [tier(s) for s in (95, 85, 75, 60, 10)] == ["Exceptionnel", "Très élevé", "Élevé", "Moyen", "Faible"]


def test_donnees_indisponibles_non_penalisees():
    """Sans j'aime (Twitch), l'engagement est retiré du calcul : le score reste comparable, la confiance baisse."""
    full = compute(item(), index=IDX, now=NOW)
    missing = compute(item(likes=None, comments=None), index=IDX, now=NOW)
    assert missing["parts"]["engagement"]["points"] is None
    possible = sum(p["max"] for p in missing["parts"].values() if p["points"] is not None)
    got = sum(p["points"] for p in missing["parts"].values() if p["points"] is not None)
    assert missing["score"] == round(100 * got / possible)
    assert missing["confidence"] < full["confidence"]
    assert missing["score"] > 0


def test_normalisation_par_taille_du_createur():
    """Mêmes vues par heure : la petite chaîne surperforme davantage que la grande."""
    small = compute(item(channel_size=2_000, views=20_000), index=IDX, now=NOW)["parts"]["velocity"]["points"]
    big = compute(item(channel_size=2_000_000, views=20_000), index=IDX, now=NOW)["parts"]["velocity"]["points"]
    assert small > big


def test_croissance_mesuree_entre_deux_releves():
    snaps = [{"ts": NOW - 7200, "views": 10_000}, {"ts": NOW, "views": 30_000}]
    r = compute(item(views=30_000), index=IDX, snapshots=snaps, now=NOW)
    assert "mesurée entre deux relevés" in r["parts"]["velocity"]["basis"]
    assert "10 000 vues/h" in r["parts"]["velocity"]["basis"]


def test_sans_tendance_ni_profil():
    r = compute(item(), index=TrendIndex([]), now=NOW)
    assert r["parts"]["topic"]["points"] is None and r["parts"]["niche"]["points"] is None
    assert r["score"] is not None


def test_direct_et_niche():
    r = compute(item(kind="live", platform="kick", viewer_count=12_000, views=None, likes=None, game="Fortnite"),
                index=IDX, profile={"games": ["Fortnite"]}, now=NOW)
    assert r["parts"]["freshness"]["points"] == 10 and r["parts"]["niche"]["points"] >= 3.5
    assert "spectateurs" in r["parts"]["velocity"]["basis"]


def test_analyse_transcription_prioritaire():
    r = compute(item(), index=IDX, analysis={"moments": [{"score": 90}, {"score": 80}]}, now=NOW)
    assert r["parts"]["clipping"]["quality"] == 1 and r["parts"]["clipping"]["points"] == 17.0


# ── Quota et cache ──────────────────────────────────────────

@pytest.fixture
def conn():
    return DB(":memory:").conn


def test_quota_jamais_depasse_et_rendu_en_cas_d_echec(conn):
    q = Quota(conn, "youtube", 150)
    q.spend(100)
    with pytest.raises(QuotaExceeded):
        q.spend(100)
    assert q.used() == 100
    fail = httpx.MockTransport(lambda r: httpx.Response(400, json={"error": {"message": "mauvaise requête"}}))
    with pytest.raises(SourceError):
        Http(conn, transport=fail, retries=0).get("https://x/y", quota=q, cost=50, source="YouTube")
    assert q.used() == 100  # unités rendues


def test_cache_evite_les_appels(conn):
    calls = []

    def handler(r):
        calls.append(r.url)
        return httpx.Response(200, json={"ok": len(calls)})
    h = Http(conn, transport=httpx.MockTransport(handler))
    assert h.get("https://api/x", params={"a": 1}, ttl=60) == {"ok": 1}
    assert h.get("https://api/x", params={"a": 1}, ttl=60) == {"ok": 1}
    assert h.get("https://api/x", params={"a": 2}, ttl=60) == {"ok": 2}
    assert len(calls) == 2


def test_nouvelle_tentative_apres_429(conn):
    seq = [429, 200]

    def handler(r):
        code = seq.pop(0)
        return httpx.Response(code, json={"ok": True}, headers={"Retry-After": "0"})
    assert Http(conn, transport=httpx.MockTransport(handler), backoff=0).get("https://api/x") == {"ok": True}


def test_cle_refusee_message_clair(conn):
    h = Http(conn, transport=httpx.MockTransport(lambda r: httpx.Response(403, json={"error": {"message": "The request cannot be completed because you have exceeded your quota."}})), retries=0)
    with pytest.raises(SourceError, match="quota"):
        h.get("https://api/x", source="YouTube")


# ── Droits ─────────────────────────────────────────────────

def test_droits():
    own = {"youtube:ucmoi", "twitch:monpseudo"}
    assert rights_for({"platform": "youtube", "channel_id": "UCmoi", "license": "youtube"}, own) == "own"
    assert rights_for({"platform": "twitch", "channel_id": "1", "channel_name": "MonPseudo"}, own) == "own"
    assert rights_for({"platform": "youtube", "channel_id": "x", "license": "creativeCommon"}, own) == "cc"
    assert rights_for({"platform": "youtube", "channel_id": "x", "license": "youtube"}, own) == "unknown"


# ── Analyse ────────────────────────────────────────────────

def test_chapitres_du_createur_seulement():
    desc = "Intro\n00:00 Début\n02:15 Le sujet\n1:02:03 Conclusion"
    assert [c["start"] for c in chapters_from_description(desc)] == [0, 135, 3723]
    assert chapters_from_description("Rendez-vous à 12:30 pour le live") == []  # pas un chapitrage


def test_hashtags_nettoyes():
    assert clean_hashtags(["fortnite", "#Fortnite", "#gaming!", "x"]) == ["#fortnite", "#gaming"]


def sentences(n=60, dur=5.0):
    return [{"i": i, "start": i * dur, "end": i * dur + dur - 0.5, "spk": "S1", "text": f"P{i}."} for i in range(n)]


def test_moments_valides_et_rejetes():
    s = sentences()
    m = lambda a, b, score=80: {"start_index": a, "end_index": b, "type": "punchline", "score": score, "hook": "h",  # noqa: E731
                                "title": "t", "description": "d", "hashtags": ["#a"], "retention": 60,
                                "explanation": "e", "platform": "tiktok"}
    data = {"moments": [m(0, 5), m(3, 8), m(10, 10), m(20, 99), m(30, 60), m(40, 45, 95)]}
    valid, problems = parse_moments(data, s, {"min_duration": 15, "max_duration": 90, "max_moments": 8})
    assert [(v["start_index"], v["end_index"]) for v in valid] == [(40, 45), (0, 5)]  # triés par score
    assert len(problems) == 4  # chevauchement, trop court, hors transcription, trop long


# ── Vertical et notifications ──────────────────────────────

def test_cadre_9_16():
    assert crop_box(1920, 1080, 0.5) == (606, 1076, 656, 2)
    cw, ch, x, y = crop_box(1920, 1080, 0.0)
    assert x == 0 and cw == 606
    cw, ch, x, y = crop_box(1920, 1080, 1.0)
    assert x + cw <= 1920
    assert crop_box(1080, 1920, None)[:2] == (1080, 1920)  # déjà vertical


def test_sous_titres_mot_a_mot():
    words = [{"w": w, "s": 10 + i * 0.5, "e": 10 + i * 0.5 + 0.4} for i, w in enumerate("Il a gagné la partie ! Bravo".split())]
    groups = group_words(words, 10, 14, per_line=4)
    assert [len(g) for g in groups] == [4, 2, 1]
    ass = build_ass(words, 10, 14, {"font": "Arial", "font_size": 80, "words_per_line": 4, "highlight": "#FFE14D"})
    assert ass.count("Dialogue:") == 7 and "&H004DE1FF" in ass and "0:00:00.00" in ass
    assert "1\n00:00:00,000 --> 00:00:01,900\nIl a gagné la" in build_srt(words, 10, 14, per_line=4)


def test_notification_windows():
    xml = toast_xml("Score 92", "Vidéo <spéciale> & co", "https://x/?a=1&b=2")
    assert "&lt;spéciale&gt;" in xml and "&amp;b=2" in xml
    script = powershell_script(xml, "Clipper.Desktop")
    assert "FromBase64String" in script and "<toast" not in script
