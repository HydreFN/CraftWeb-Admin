"""Bornes : recalage sur phrase, marge 0,3 s, durée 2–5 min, ajustements manuels."""
import pytest

from clipper.bounds import adjust, check_duration, fix_bounds, snap_end, snap_start, with_margin

BCFG = {"margin": 0.3, "min_duration": 120, "max_duration": 300}


def phrases(n, dur=10.0, gap=1.0):
    """n phrases de `dur` s séparées de `gap` s de silence."""
    out, t = [], 0.0
    for i in range(n):
        out.append({"i": i, "start": t, "end": t + dur, "spk": "S1", "text": f"P{i}."})
        t += dur + gap
    return out


S = phrases(40)  # phrase i : [11 i, 11 i + 10]


def test_recalage_debut_au_milieu_d_une_phrase():
    assert snap_start(25.0, S) == 2       # dans la phrase 2 [22, 32] -> son début
    assert snap_start(21.5, S) == 2       # dans le silence -> phrase suivante
    assert snap_start(22.0, S) == 2       # pile au début


def test_recalage_fin_au_milieu_d_une_phrase():
    assert snap_end(25.0, S) == 2         # dans la phrase 2 -> sa fin
    assert snap_end(32.5, S) == 2         # dans le silence -> phrase précédente
    assert snap_end(32.0, S) == 2         # pile à la fin


def test_recalage_aux_extremites():
    assert snap_start(-5, S) == 0
    assert snap_end(10_000, S) == 39
    assert snap_start(10_000, S) == 39


def test_marge_de_0_3_s():
    assert with_margin(2, 20, S, 0.3) == (21.7, 230.3)


def test_marge_bornee_par_le_silence_et_le_fichier():
    serre = phrases(30, gap=0.2)          # 0,2 s de silence : la marge s'arrête au milieu
    start, end = with_margin(2, 20, serre, 0.3)
    assert start == pytest.approx(serre[2]["start"] - 0.1)
    assert end == pytest.approx(serre[20]["end"] + 0.1)
    assert with_margin(0, 39, S, 0.3, media_duration=439.1) == (0.0, 439.1)


def test_clip_accepte():
    b = fix_bounds({"start": 25.0, "end": 200.0}, S, BCFG)
    assert (b["start_index"], b["end_index"]) == (2, 18)
    assert b["start"] == pytest.approx(21.7) and b["end"] == pytest.approx(208.3)
    assert b["rejection"] is None


def test_clip_trop_court_rejete_avec_motif():
    b = fix_bounds({"start": 0, "end": 100}, S, BCFG)
    assert b["rejection"].startswith("trop court")
    assert "< 2 min 00 s" in b["rejection"]


def test_clip_trop_long_rejete_avec_motif():
    b = fix_bounds({"start": 0, "end": 400}, S, BCFG)
    assert b["rejection"].startswith("trop long") and "> 5 min 00 s" in b["rejection"]


def test_aucune_phrase_complete():
    b = fix_bounds({"start": 32.2, "end": 32.8}, S, BCFG)  # dans un silence
    assert b["rejection"] == "aucune phrase complète entre les bornes"


@pytest.mark.parametrize("d,ok", [(119.9, False), (120, True), (300, True), (300.1, False)])
def test_limites_de_duree(d, ok):
    assert (check_duration(0, d, 120, 300) is None) is ok


def test_ajustement_par_pas_de_1_s():
    assert adjust(100, 250, -1, 0, BCFG) == (99, 250, None)
    assert adjust(100, 250, 0, +1, BCFG) == (100, 251, None)
    assert adjust(0.5, 250, -1, 0, BCFG) == (0.0, 250, None)      # pas avant 0


def test_ajustement_refuse_hors_limites():
    s, e, err = adjust(100, 220, +1, 0, BCFG)  # 119 s
    assert (s, e) == (100, 220) and err.startswith("trop court")
    s, e, err = adjust(100, 400, 0, +1, BCFG)  # 301 s
    assert (s, e) == (100, 400) and err.startswith("trop long")
