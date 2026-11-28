"""Parsing et validation de la sortie de Claude."""
import pytest

from clipper.llm import LLMError, estimate_usd, parse_json_text, render_prompt
from clipper.selection import parse_candidates
from conftest import make_sentences


def test_json_brut():
    assert parse_json_text('{"candidates": []}') == {"candidates": []}


def test_json_dans_bloc_de_code():
    assert parse_json_text('Voici :\n```json\n{"a": 1}\n```\nBonne journée') == {"a": 1}


def test_json_entoure_de_texte():
    assert parse_json_text('Résultat : {"a": {"b": 2}} fin') == {"a": {"b": 2}}


@pytest.mark.parametrize("bad", ["", "pas de json", "{cassé", "[1, 2]"])
def test_json_invalide(bad):
    with pytest.raises(LLMError):
        parse_json_text(bad)


def test_candidats_valides_et_conversion_en_secondes():
    s = make_sentences(50)
    data = {"candidates": [{"start_index": 3, "end_index": 20, "topic": "Sujet", "score": 88, "reason": "r"}]}
    valid, problems = parse_candidates(data, s)
    assert problems == []
    assert valid[0]["start"] == 30.0 and valid[0]["end"] == 210.0
    assert valid[0]["score"] == 88


def test_candidats_invalides_ecartes_un_par_un():
    s = make_sentences(50)
    data = {"candidates": [
        {"start_index": 3, "end_index": 20, "topic": "Bon", "score": 80, "reason": "r"},
        {"start_index": 40, "end_index": 99, "topic": "Hors bornes", "score": 80, "reason": "r"},
        {"start_index": 30, "end_index": 10, "topic": "Inversé", "score": 80, "reason": "r"},
        {"start_index": "x", "end_index": 10, "topic": "Texte", "score": 80, "reason": "r"},
        {"start_index": 1, "end_index": 2, "topic": "", "score": 80, "reason": "r"},
        {"end_index": 10, "topic": "Manquant", "score": 80},
        "pas un objet",
    ]}
    valid, problems = parse_candidates(data, s)
    assert [v["topic"] for v in valid] == ["Bon"]
    assert len(problems) == 6


def test_note_bornee_et_arrondie():
    s = make_sentences(10)
    data = {"candidates": [
        {"start_index": 0, "end_index": 1, "topic": "a", "score": 140, "reason": ""},
        {"start_index": 2, "end_index": 3, "topic": "b", "score": 72.6, "reason": ""},
    ]}
    valid, _ = parse_candidates(data, s)
    assert [v["score"] for v in valid] == [100, 73]


def test_reponse_sans_liste():
    with pytest.raises(LLMError):
        parse_candidates({"clips": []}, make_sentences(3))


def test_gabarit_variable_manquante(tmp_path):
    p = tmp_path / "p.md"
    p.write_text("Titre {{titre}} {{absent}}", encoding="utf-8")
    with pytest.raises(LLMError, match="absent"):
        render_prompt(p, titre="x")


def test_gabarit_texte_injecte_avec_accolades(tmp_path):
    p = tmp_path / "p.md"
    p.write_text("T: {{transcript}}", encoding="utf-8")
    assert render_prompt(p, transcript="code {{x}}") == "T: code {{x}}"


def test_cout():
    pricing = {"claude-opus-5-5": {"input": 4.0, "output": 20.0}}
    assert estimate_usd(pricing, "claude-opus-5-5", 1_000_000, 100_000) == pytest.approx(6.0)
    # Modèle inconnu : tarif le plus élevé connu.
    assert estimate_usd(pricing, "autre", 1_000_000, 0) == pytest.approx(4.0)
