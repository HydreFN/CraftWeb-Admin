# CLAUDE.md — Clipper

## But
Outil local qui transforme des vidéos YouTube longues (droits détenus) en 5–15 clips horizontaux de 2–5 min par vidéo, notés/titrés, validés dans une page web locale, puis publiés en privé programmé sur une chaîne de clips. Suivi des performances à J+2 / J+7.

Le dépôt contient aussi `craftweb-admin.html`, sans rapport avec Clipper : ne pas y toucher.

## Phases
1. ✅ Ingestion (yt-dlp), transcription (WhisperX), sélection (Claude).
2. ✅ Bornes, titres, découpe ffmpeg, miniatures, revue web (FastAPI).
   ✅ Application Windows : interface graphique, Setup.exe, GPU (NVENC, CUDA). Publiée par GitHub Actions dans les Releases.
   ✅ Trend Radar (v0.4.0) : tendances, Viral Score, analyse IA, Shorts 9:16 + sous-titres, Auto Radar.
3. Publication YouTube + quota.
4. Suivi (Analytics) + export CSV.
Après chaque phase : démo sur une vraie vidéo **chez l'utilisateur** (le conteneur cloud est bloqué par YouTube et n'a pas les clés), attendre son OK.

## Stack
Python ≥ 3.11 · SQLite (`sqlite3` stdlib, pas d'ORM) · typer (CLI) · yt-dlp (lib) · WhisperX (extra `[whisperx]`) · SDK `anthropic` (`claude-opus-5-5`, streaming, sortie JSON structurée, thinking adaptatif, fallback serveur) · pyyaml · python-dotenv · FastAPI + uvicorn + Jinja2 (revue, JS vanilla) · Pillow · opencv-python-headless **< 5** (la 5.x n'embarque plus les cascades de Haar) · ffmpeg/ffprobe système. Phase 3+ : google-api-python-client.

## Commandes
```bash
pip install -e ".[whisperx,dev]"   # ou ".[dev]" sans WhisperX (tests)
pytest                             # tests (aucun réseau, tout est simulé)
clipper add URL | run | status | candidates ID | review | publish | stats
python -m clipper.gui              # application de bureau (extra [gui] = pywebview)
python -m clipper.gui --selftest   # autotest sans fenêtre (utilisé par la CI après installation)
```

## Application Windows et publication
- `.github/workflows/windows-release.yml` (runner windows-latest, à chaque push qui touche le code) : `packaging/fetch-tools.ps1` (uv, FFmpeg BtbN gpl-shared avec NVENC, deno) → tests pytest sur Windows → wheel → `ISCC packaging/clipper.iss` → installation silencieuse → autotest → installation de WhisperX (CPU) → capture de la fenêtre → Release `v<version de pyproject>` (asset remplacé si le tag existe).
- Pour publier une nouvelle version : augmenter `version` dans `pyproject.toml`.
- Installé : `{app}\runtime` (Python de l'appli, `pythonw -m clipper.gui`), `{app}\whisperx-env` (torch CUDA via `uv pip --torch-backend auto`), `{app}\bin` ajouté au PATH par `system.prepare_environment()`. Réglages utilisateur dans `%APPDATA%\Clipper` (`config.yaml` + `config.local.yaml` écrit par l'interface + `.env`).
- `packaging/install-deps.ps1` : PowerShell 5.1, encodé UTF-8 avec BOM ; repasser `ErrorActionPreference` à `Continue` autour des exécutables natifs (stderr).
- Empaquetage : `[tool.setuptools.packages.find] include = ["clipper*"]` (une liste fixe oubliait `clipper.radar`). L'autotest CI tourne avec `python -I` depuis le dossier d'installation pour tester le paquet installé, pas les sources ; l'étape « fenêtre » échoue si `crash.log`/`fault.log` existent (une boîte d'erreur garde le processus en vie). `tests/test_packaging.py` vérifie les sous-paquets.
- Fenêtre pywebview sous Windows : l'icône doit être un `.ico` (`clipper/static/icon.ico`), un PNG fait planter .NET sans trace Python. `faulthandler` écrit dans `%APPDATA%\Clipper\fault.log`.
- Impossible à tester ici : CUDA réel, NVENC réel. La CI vérifie WebView2 (capture de la fenêtre dans l'artefact). La CI couvre l'installation, l'autotest et WhisperX CPU.

## Architecture (`clipper/`)
- `config.py` : `load_config()` fusionne `DEFAULTS` + `config.yaml`, charge `.env`. `cfg.path(key)`, `cfg.video_dir(yid)`.
- `db.py` : schéma (vidéos `kind` youtube|local, `link_youtube_id`), `STAGES` (added → downloaded → transcribed → selected → bounded → titled → cut → ready), `CLIP_STATUSES` (candidate, rejected_bounds, approved, rejected), colonnes ajoutées à chaud via `_ensure_columns`. Écritures en transaction.
- `ingest.py` : `expand_url` (vidéo/playlist/chaîne → ids), `download` (jamais deux fois).
- `transcript.py` : mots `{w,s,e,spk}` → phrases `{i,start,end,spk,text}` → texte `[i] mm:ss S1: …` pour Claude.
- `transcribe.py` : `Transcriber` (protocole), `WhisperXTranscriber`, `transcribe_cached`.
- `llm.py` : `call_json` (appel Claude), `parse_json_text`, `render_prompt`, `estimate_usd`.
- `selection.py` : `make_chunks` (blocs qui se recouvrent), `parse_candidates`, `merge_candidates` (< 20 % de chevauchement), `select_candidates`.
- `bounds.py` : `snap_start`/`snap_end` (recalage phrase), `with_margin` (0,3 s, jamais au-delà du milieu du silence), `fix_bounds` (rejet motivé hors 2–5 min), `adjust` (pas manuels, sans recalage).
- `titles.py` : `generate_titles` (1 appel par vidéo), `parse_titles` (≤ 60 car., 10 tags, 3–4 mots), `build_description` (pied avec lien `&t=`).
- `cut.py` : `cut_clip` (2 passes loudnorm, `-ss` avant `-i` + réencodage = précis à la frame, scale+pad 1080p, afade).
- `thumbs.py` : `extract_frames`, `score_frame` (variance du laplacien + Haar), `best_frame`, `render_thumbnail` (Pillow, < 2 Mo).
- `pipeline.py` : `add_url`, étapes `step_*`, `run_all` (une vidéo en échec n'arrête pas les autres), `apply_adjustment` (revue).
- `review.py` + `templates/` + `static/` : FastAPI ; API JSON `/api/clip/{id}/(status|meta|adjust|thumbnail)`, médias `/media/{id}/(video|thumb|frame/k)`.
- `cli.py` : commandes typer.
- `whisper_worker.py` : script autonome exécuté par le Python de whisperx-env (`PROGRESS`/`INFO` sur stdout, `--check`).
- `system.py` : dossiers (installé / dev), premier lancement, `.env`, tests de clés, diagnostic GPU/ffmpeg/deno/WhisperX.
- `jobs.py` : `JobManager` (un travail à la fois, progression, annulation) et `LogBuffer` (journal pour l'interface ; ne pas nommer un attribut `lock` dans un `logging.Handler`).
- `webapp.py` : application FastAPI complète (`SETTINGS` = schéma du formulaire de réglages), `review.register()` y ajoute la revue.
- `radar/` (Trend Radar) :
  - `store.py` tables `radar_*` (créées par `DB()`), `http.py` (cache SQLite TTL, nouvelles tentatives 429/5xx, `Quota` YouTube à l'heure du Pacifique, unités réservées avant l'appel et rendues en cas d'échec),
  - `providers/` : `youtube.py` (Data v3), `twitch.py` (Helix, jeton client credentials), `kick.py` (Public API v2 : directs/catégories seulement), `google_trends.py` (RSS public). TikTok/Instagram : affichés « non disponibles », jamais simulés.
  - `categories.py` (intégrées + `radar.custom_categories`), `topics.py` (normalisation, `TrendIndex`), `scoring.py` (Viral Score : composante incalculable retirée du dénominateur ; confiance = Σ max × qualité),
  - `engine.py` (`Radar.scan` : une source en échec n'arrête pas les autres ; `rescore`, droits own/cc/confirmed/unknown, apprentissage `radar_feedback`), `queries.py` (lectures du tableau de bord),
  - `analysis.py` (métadonnées : AUCUN timestamp ; transcription : moments par indices de phrase, `prompts/radar_*.md`), `actions.py` (import avec droits, `generate_shorts`), `runner.py` (file réseau séparée du GPU + Auto Radar + alertes), `web.py` (routes `/radar`, `/api/radar/*`).
- `vertical.py` : export 9:16 (cadre centré sur le visage médian, ASS mot à mot, ffmpeg lancé dans le dossier de sortie pour éviter l'échappement des chemins Windows du filtre `subtitles`).
- `notify.py` : toasts Windows via PowerShell/WinRT ; AUMID `Clipper.Desktop` posé sur le raccourci du menu Démarrer par l'installateur.
- `gui.py` : serveur uvicorn sur un port libre + fenêtre pywebview (`NativeApi` : sélecteurs de fichiers), repli navigateur, `--selftest`.

## Conventions
- Commentaires, docstrings, logs et messages CLI **en français**.
- Chaque étape est **idempotente** : vérifier l'état (DB ou fichier) avant d'agir ; fichiers écrits en `.part` puis `replace()` (atomique).
- Claude renvoie des **indices de phrase**, jamais des timecodes libres ; les secondes sont calculées côté code.
- Les réponses brutes de Claude sont mises en cache sur disque (`selection_<n>_<a>_<b>.json`) pour ne jamais repayer après un crash.
- Les prompts vivent dans `prompts/*.md` avec des `{{variables}}` ; aucun prompt en dur dans le code.
- Dépendances externes injectables (`transcriber=`, `call=`, `expand=`) pour tester sans réseau.
- Pas de dépendance inutile. Pas d'identifiant de modèle dans les messages de commit.
- Fichiers d'un clip dans un dossier par jeu de bornes (`clips/<id>/<start_ms>_<end_ms>/`) : un ajustement ne réécrit jamais un fichier existant.
- Tests obligatoires sur : bornes, parsing de la sortie Claude, quota, doublons. Les tests médias génèrent des vidéos synthétiques avec ffmpeg (petites tailles, `preset ultrafast`) ; garder la suite sous ~2 min.
- Trend Radar : ne jamais afficher de donnée non relevée ; les tests utilisent `tests/radar_fakes.py` (réponses conformes aux API documentées) via `httpx.MockTransport` et `create_app(..., radar_transport=, radar_keys=, radar_call=, auto_radar=False)`.
- Les paramètres variables d'une requête mise en cache (dates) doivent être arrondis, sinon le cache ne sert jamais (cf. `publishedAfter`).
- Branche de travail : `claude/clipper-youtube-clips-eth6cz`.
