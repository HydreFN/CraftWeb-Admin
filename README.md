# Clipper

Transforme des vidéos YouTube longues (podcasts, interviews, formations) en extraits horizontaux de 2 à 5 minutes, notés et titrés, à valider en un clic avant publication programmée sur une chaîne de clips.

Tout tourne en local : SQLite pour l'état, WhisperX pour la transcription, l'API Anthropic (Claude) pour la sélection et les titres, ffmpeg pour la découpe, l'API YouTube pour l'upload.

> **État : phase 1** (ingestion, transcription, sélection). La découpe, les miniatures et la revue web arrivent en phase 2, la publication en phase 3, le suivi en phase 4.

## Installation pas à pas

### 1. Outils système

| Outil | Pourquoi | Installation |
|---|---|---|
| Python ≥ 3.11 | le programme | python.org ou le gestionnaire de paquets |
| ffmpeg | audio pour WhisperX, découpe (phase 2) | `brew install ffmpeg` · `sudo apt install ffmpeg` · `winget install ffmpeg` |
| deno | yt-dlp en a besoin pour lire YouTube | `curl -fsSL https://deno.land/install.sh \| sh` · `brew install deno` · `winget install DenoLand.Deno` |
| GPU NVIDIA + CUDA (conseillé) | WhisperX ~10× plus rapide | sinon CPU, voir plus bas |

### 2. Installer Clipper

```bash
git clone <ce dépôt> clipper && cd clipper
python -m venv .venv
source .venv/bin/activate          # Windows : .venv\Scripts\activate
pip install -e ".[whisperx,dev]"
```

Sans GPU, dans `config.yaml` : `transcription.model: medium` et `compute_type: int8` (compter environ la durée de la vidéo en temps de calcul).

### 3. Clés

```bash
cp .env.example .env
```

- `ANTHROPIC_API_KEY` : à créer sur https://console.anthropic.com/settings/keys.
- `HF_TOKEN` (diarisation des locuteurs) : créer un jeton « read » sur https://huggingface.co/settings/tokens, puis accepter les conditions du modèle de diarisation utilisé par ta version de WhisperX (`pyannote/speaker-diarization-community-1` pour WhisperX ≥ 3.4, `pyannote/speaker-diarization-3.1` avant). Sans ce jeton, la transcription marche mais avec un seul locuteur.

### 4. Si YouTube demande de « confirmer que vous n'êtes pas un robot »

Dans `config.yaml`, section `ingest` : `cookies_from_browser: firefox` (ou `chrome`, `edge`…) en étant connecté à YouTube dans ce navigateur, ou `cookies_file: cookies.txt`.

### 5. OAuth YouTube (nécessaire à partir de la phase 3)

1. Sur https://console.cloud.google.com, créer un projet.
2. « API et services » → « Bibliothèque » : activer **YouTube Data API v3** et **YouTube Analytics API**.
3. « Écran de consentement OAuth » : type « Externe », renseigner le nom, ajouter ton adresse comme **utilisateur test**.
4. « Identifiants » → « Créer des identifiants » → « ID client OAuth » → type **Application de bureau**. Télécharger le JSON et l'enregistrer en `client_secret.json` à la racine (ou indiquer son chemin dans `YOUTUBE_CLIENT_SECRETS`).
5. Au premier `clipper publish`, un navigateur s'ouvre : choisir la **chaîne de clips** et accepter. Le jeton est gardé dans `data/token.json`.

Note : tant que l'application Google n'est pas vérifiée, les vidéos envoyées par l'API peuvent être forcées en privé par YouTube — c'est sans effet ici puisque tout part en privé programmé, mais il faut demander l'audit de l'API pour que la publication programmée bascule en public.

## Utilisation

```bash
clipper add "https://www.youtube.com/watch?v=XXXXXXXXXXX"     # vidéo, playlist ou chaîne
clipper run                                                   # télécharge, transcrit, sélectionne
clipper status                                                # étapes, erreurs, coût estimé
clipper candidates 1                                          # liste des clips candidats de la vidéo 1
```

Toutes les commandes sont idempotentes : relancer `clipper run` après un crash reprend chaque vidéo là où elle s'était arrêtée, sans retélécharger, retranscrire ni repayer un appel Claude déjà fait. Une vidéo en échec est marquée et n'empêche pas les autres d'avancer.

Les fichiers sont rangés dans `data/videos/<id YouTube>/` : `source.mkv`, `info.json`, `transcript.json`, `selection_*.json` (réponses brutes de Claude).

## Réglages

- `config.yaml` : commenté ligne à ligne (modèles, durée des clips, chevauchement, découpage des longues transcriptions…).
- `prompts/selection.md` : le prompt de sélection, modifiable sans toucher au code. Les `{{variables}}` sont remplacées à l'exécution.

## Coûts

`clipper status` affiche le coût estimé par vidéo et le cumul, calculé à partir des jetons réellement consommés et des tarifs de `config.yaml`. Ordre de grandeur avec Claude Opus 5.5 : 0,30 à 0,60 $ pour la sélection d'une vidéo d'une heure. WhisperX est gratuit (local).

## Tests

```bash
pytest
```
