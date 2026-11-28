"""Mots -> phrases, interpolation, découpage en blocs."""
from clipper.selection import make_chunks
from clipper.transcript import build_sentences, fmt_ts, format_for_llm, normalize_words
from conftest import make_sentences


def test_normalisation_et_interpolation():
    segs = [{"speaker": "SPEAKER_01", "words": [
        {"word": "Il", "start": 0.0, "end": 0.2, "speaker": "SPEAKER_01"},
        {"word": "a", "start": 0.3, "end": 0.4},
        {"word": "42"},                      # sans horodatage
        {"word": "ans.", "start": 1.0, "end": 1.3},
    ]}, {"speaker": "SPEAKER_00", "words": [{"word": "Bravo.", "start": 2.0, "end": 2.5}]}]
    w = normalize_words(segs)
    assert [x["spk"] for x in w] == ["S1", "S1", "S1", "S1", "S2"]
    assert 0.4 <= w[2]["s"] <= w[2]["e"] <= 1.0


def test_phrases():
    words = [
        {"w": "Bonjour", "s": 0, "e": 0.5, "spk": "S1"}, {"w": "à", "s": 0.6, "e": 0.7, "spk": "S1"},
        {"w": "tous.", "s": 0.8, "e": 1.0, "spk": "S1"},
        {"w": "Merci", "s": 1.2, "e": 1.5, "spk": "S2"},               # changement de locuteur
        {"w": "vraiment", "s": 1.6, "e": 2.0, "spk": "S2"},
        {"w": "alors", "s": 5.0, "e": 5.3, "spk": "S2"},               # silence > 1,5 s
        {"w": "voilà ?", "s": 5.4, "e": 5.8, "spk": "S2"},
    ]
    s = build_sentences(words, 1.5)
    assert [x["text"] for x in s] == ["Bonjour à tous.", "Merci vraiment", "alors voilà ?"]
    assert s[2]["start"] == 5.0 and s[2]["end"] == 5.8
    assert format_for_llm(s).splitlines()[1] == "[1] 00:01 S2: Merci vraiment"


def test_fmt_ts():
    assert fmt_ts(65) == "01:05"
    assert fmt_ts(3725) == "1:02:05"


def test_un_seul_bloc_si_court():
    scfg = {"chunk_max_tokens": 60000, "chunk_minutes": 40, "chunk_overlap_minutes": 6}
    assert make_chunks(make_sentences(100), scfg) == [(0, 99)]


def test_blocs_qui_se_recouvrent():
    s = make_sentences(600, 10.0)  # 100 minutes
    scfg = {"chunk_max_tokens": 100, "chunk_minutes": 40, "chunk_overlap_minutes": 6}
    chunks = make_chunks(s, scfg)
    assert chunks[0][0] == 0 and chunks[-1][1] == 599
    for (a0, a1), (b0, b1) in zip(chunks, chunks[1:]):
        # recouvrement d'au moins 6 minutes = 36 phrases de 10 s
        assert a1 - b0 + 1 >= 36
    assert len(chunks) == 3
