"""Validation des titres, tags, texte de miniature et description."""
import pytest

from clipper.llm import LLMError
from clipper.titles import build_description, clean_tags, parse_titles, shorten


def item(cid, **kw):
    base = {"clip_id": cid, "titles": ["Un", "Deux", "Trois"], "description": "D.",
            "tags": [f"t{k}" for k in range(10)], "thumbnail_text": "Trois mots ici"}
    return {**base, **kw}


def test_titre_raccourci_a_60_sur_un_mot():
    t = shorten("Pourquoi la plupart des entrepreneurs échouent la première année de leur projet")
    assert len(t) <= 60 and t.endswith("…") and " " not in t[-2:]


def test_titre_court_inchange():
    assert shorten("  Un   titre  ") == "Un titre"


def test_tags_dedoublonnes_et_nettoyes():
    assert clean_tags(["#IA", "ia", " Business  plan ", "", "x" * 40]) == ["IA", "Business plan", "x" * 30]


def test_parse_ok():
    out, warn = parse_titles({"clips": [item(1), item(2)]}, {1, 2})
    assert warn == [] and out[1]["titles"] == ["Un", "Deux", "Trois"]


def test_parse_signale_et_corrige():
    data = {"clips": [
        item(1, titles=["a" * 80, "b", "c", "d"], tags=["x"] * 12, thumbnail_text="Deux mots"),
        item(99),
        {"titles": []},
    ]}
    out, warn = parse_titles(data, {1, 2})
    assert len(out[1]["titles"]) == 3 and len(out[1]["titles"][0]) <= 60
    assert out[1]["tags"] == ["x"]
    joined = " | ".join(warn)
    for needle in ("raccourci", "1 tags", "2 mots", "99 inconnu", "sans clip_id", "sans titres : [2]"):
        assert needle in joined


def test_parse_reponse_invalide():
    with pytest.raises(LLMError):
        parse_titles({"autre": 1}, {1})


def test_description_avec_lien_et_timecode(cfg):
    video = {"title": "Podcast #12", "youtube_id": "abcdefghijk", "channel": "Chaîne"}
    d = build_description("Résumé.", cfg, video, 754.6)
    assert d.startswith("Résumé.\n\n")
    assert "https://www.youtube.com/watch?v=abcdefghijk&t=754s" in d and "12:34" in d
