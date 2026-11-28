# CLAUDE.md — Clipper

## But
Outil local qui transforme des vidéos YouTube longues (droits détenus) en 5–15 clips horizontaux de 2–5 min par vidéo, notés/titrés, validés dans une page web locale, puis publiés en privé programmé sur une chaîne de clips. Suivi des performances à J+2 / J+7.

Le dépôt contient aussi `craftweb-admin.html`, sans rapport avec Clipper : ne pas y toucher.

## Phases
1. ✅ Ingestion (yt-dlp), transcription (WhisperX), sélection (Claude). — en attente du OK utilisateur sur une vraie vidéo
2. Bornes, titres, découpe ffmpeg, miniatures, revue web (FastAPI).
3. Publication YouTube + quota.
4. Suivi (Analytics) + export CSV.
Après chaque phase : démo sur une vraie vidéo **chez l'utilisateur** (le conteneur cloud est bloqué par YouTube et n'a pas les clés), attendre son OK.

## Stack
Python ≥ 3.11 · SQLite (`sqlite3` stdlib, pas d'ORM) · typer (CLI) · yt-dlp (lib) · WhisperX (extra `[whisperx]`) · SDK `anthropic` (`claude-opus-5-5`, streaming, sortie JSON structurée, thinking adaptatif, fallback serveur) · pyyaml · python-dotenv. Phase 2+ : FastAPI/Jinja2, Pillow, opencv-python-headless, google-api-python-client.

## Commandes
```bash
pip install -e ".[whisperx,dev]"   # ou ".[dev]" sans WhisperX (tests)
pytest                             # tests (aucun réseau, tout est simulé)
clipper add URL | run | status | candidates ID | review | publish | stats
```

## Architecture (`clipper/`)
- `config.py` : `load_config()` fusionne `DEFAULTS` + `config.yaml`, charge `.env`. `cfg.path(key)`, `cfg.video_dir(yid)`.
- `db.py` : schéma, `STAGES` (added → downloaded → transcribed → selected), helpers. Écritures en transaction.
- `ingest.py` : `expand_url` (vidéo/playlist/chaîne → ids), `download` (jamais deux fois).
- `transcript.py` : mots `{w,s,e,spk}` → phrases `{i,start,end,spk,text}` → texte `[i] mm:ss S1: …` pour Claude.
- `transcribe.py` : `Transcriber` (protocole), `WhisperXTranscriber`, `transcribe_cached`.
- `llm.py` : `call_json` (appel Claude), `parse_json_text`, `render_prompt`, `estimate_usd`.
- `selection.py` : `make_chunks` (blocs qui se recouvrent), `parse_candidates`, `merge_candidates` (< 20 % de chevauchement), `select_candidates`.
- `pipeline.py` : `add_url`, étapes `step_*`, `run_all` (une vidéo en échec n'arrête pas les autres).
- `cli.py` : commandes typer.

## Conventions
- Commentaires, docstrings, logs et messages CLI **en français**.
- Chaque étape est **idempotente** : vérifier l'état (DB ou fichier) avant d'agir ; fichiers écrits en `.part` puis `replace()` (atomique).
- Claude renvoie des **indices de phrase**, jamais des timecodes libres ; les secondes sont calculées côté code.
- Les réponses brutes de Claude sont mises en cache sur disque (`selection_<n>_<a>_<b>.json`) pour ne jamais repayer après un crash.
- Les prompts vivent dans `prompts/*.md` avec des `{{variables}}` ; aucun prompt en dur dans le code.
- Dépendances externes injectables (`transcriber=`, `call=`, `expand=`) pour tester sans réseau.
- Pas de dépendance inutile. Pas d'identifiant de modèle dans les messages de commit.
- Tests obligatoires sur : bornes, parsing de la sortie Claude, quota, doublons.
- Branche de travail : `claude/clipper-youtube-clips-eth6cz`.
