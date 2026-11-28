"""Doublons : vidéos ajoutées deux fois, clips qui se chevauchent."""
from clipper.ingest import extract_youtube_id, normalize_url
from clipper.pipeline import add_url
from clipper.selection import merge_candidates, overlap_ratio


def c(start, end, score):
    return {"start": start, "end": end, "score": score, "start_index": 0, "end_index": 0,
            "topic": "t", "reason": ""}


def test_video_ajoutee_deux_fois(db):
    assert db.add_video("abcdefghijk", "u") is True
    assert db.add_video("abcdefghijk", "u") is False
    assert len(db.list_videos()) == 1


def test_add_url_ignore_doublons_et_videos_courtes(cfg, db):
    fake = lambda url: [  # noqa: E731
        {"id": "aaaaaaaaaaa", "url": "u1", "title": "A", "duration": 3600},
        {"id": "aaaaaaaaaaa", "url": "u1", "title": "A", "duration": 3600},
        {"id": "bbbbbbbbbbb", "url": "u2", "title": "Short", "duration": 45},
        {"id": "ccccccccccc", "url": "u3", "title": "C", "duration": None},
    ]
    assert add_url(cfg, db, "x", expand=fake) == (2, 1, 1)
    assert add_url(cfg, db, "x", expand=fake) == (0, 3, 1)


def test_chevauchement():
    assert overlap_ratio(c(0, 100, 0), c(50, 150, 0)) == 0.5
    assert overlap_ratio(c(0, 100, 0), c(100, 200, 0)) == 0.0
    assert overlap_ratio(c(0, 300, 0), c(10, 110, 0)) == 1.0  # inclus dans le plus long


def test_fusion_garde_le_mieux_note():
    cands = [c(0, 200, 70), c(10, 210, 90), c(400, 600, 60), c(590, 800, 50)]
    out = merge_candidates(cands, 0.20, 15)
    # (0,200) recouvre (10,210) à 95 % -> on garde 90. (590,800) recouvre (400,600) à 5 % -> gardé.
    assert [(x["start"], x["score"]) for x in out] == [(10, 90), (400, 60), (590, 50)]


def test_fusion_plafonne_le_nombre():
    cands = [c(i * 300, i * 300 + 200, i) for i in range(30)]
    out = merge_candidates(cands, 0.20, 15)
    assert len(out) == 15
    assert min(x["score"] for x in out) == 15


def test_id_et_url():
    assert extract_youtube_id("https://youtu.be/dQw4w9WgXcQ?t=3") == "dQw4w9WgXcQ"
    assert extract_youtube_id("https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=x") == "dQw4w9WgXcQ"
    assert normalize_url("https://www.youtube.com/@MaChaine") == "https://www.youtube.com/@MaChaine/videos"
    assert normalize_url("https://www.youtube.com/@MaChaine/videos") == "https://www.youtube.com/@MaChaine/videos"
    assert normalize_url("https://www.youtube.com/playlist?list=PL1") == "https://www.youtube.com/playlist?list=PL1"
