# Clipper

Transforme des vidéos YouTube longues (podcasts, interviews, formations) en extraits horizontaux de 2 à 5 minutes, notés et titrés, à valider en un clic avant publication programmée sur une chaîne de clips.

Tout tourne en local : SQLite pour l'état, WhisperX pour la transcription, l'API Anthropic (Claude) pour la sélection et les titres, ffmpeg pour la découpe, l'API YouTube pour l'upload.

> **État : phase 2 + application Windows** (ingestion, transcription, sélection, bornes, titres, découpe, miniatures, revue, interface graphique). La publication arrive en phase 3, le suivi en phase 4.

## Windows 10/11 : installation en un clic (recommandé)

1. Ouvre la page **Releases** du dépôt et télécharge `Clipper-Setup-x.y.z.exe`.
2. Lance-le. Windows peut afficher « Windows a protégé votre ordinateur », car l'installateur n'est pas signé : **Informations complémentaires → Exécuter quand même**. Aucun droit administrateur n'est demandé.
3. Laisse cochés « raccourci sur le bureau » et « Installer WhisperX + CUDA ». L'installateur embarque FFmpeg (avec NVENC), deno et uv ; il installe ensuite Python 3.12, l'application, puis WhisperX et PyTorch CUDA (≈ 3 Go). Une connexion Internet est nécessaire.
4. Ouvre **Clipper** depuis le bureau → **Réglages** : colle la clé Anthropic et le jeton Hugging Face, clique **Tester**.
5. **Composants** : vérifie la carte NVIDIA, CUDA actif et NVENC disponible. Si WhisperX manque, le bouton **Installer / réparer WhisperX** s'en charge.

| Écran | Contenu |
|---|---|
| Vidéos | coller une URL ou importer un fichier, lancer/arrêter le traitement, progression par étape, journal en direct, coût |
| Revue | lecteur, titres, miniature, valider/rejeter/ajuster, raccourcis clavier |
| Réglages | clés API, dossier des vidéos, modèle et langue de transcription, modèles Claude, durées, encodeur, miniatures, cookies YouTube |
| Composants | GPU, CUDA, FFmpeg/NVENC, deno, WhisperX ; installation de WhisperX |

Emplacements : application dans `%LOCALAPPDATA%\Programs\Clipper`, réglages, clés, prompts et base dans `%APPDATA%\Clipper`, vidéos et clips dans `Vidéos\Clipper`. Menu Démarrer → **Réparer Clipper** réinstalle les composants. La désinstallation conserve tes vidéos et réglages.

Optimisations GPU (RTX) : WhisperX en float16 avec TF32, lot de 16 (12 Go de VRAM) ; découpe encodée en NVENC avec décodage CUDA ; repli automatique sur le processeur si le GPU échoue.

## Installation manuelle (développement, ligne de commande)

### 1. Outils système

| Outil | Pourquoi | Installation |
|---|---|---|
| Python ≥ 3.11 | le programme | python.org ou le gestionnaire de paquets |
| ffmpeg + ffprobe | audio pour WhisperX, découpe, miniatures | `brew install ffmpeg` · `sudo apt install ffmpeg` · `winget install ffmpeg` |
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
clipper run        # télécharge, transcrit, sélectionne, recale, titre, découpe, fait les miniatures
clipper status     # étapes, clips validés / à revoir / écartés, erreurs, coût estimé
clipper review     # ouvre la page de revue dans le navigateur (http://127.0.0.1:8765)
clipper candidates 1                                          # aperçu texte des candidats de la vidéo 1
```

### Ce que fait `clipper run`, étape par étape

1. **Téléchargement** en meilleure qualité, métadonnées dans `info.json`.
2. **Transcription** WhisperX : mots horodatés et locuteurs.
3. **Sélection** : Claude propose 5 à 15 passages (note sur 100, sujet, raison) en désignant des phrases de la transcription.
4. **Bornes** : début et fin calés sur des phrases entières, marge de 0,3 s (sans mordre sur la phrase voisine). Un clip hors 2–5 min est écarté avec son motif (visible en bas de la page de revue).
5. **Titres** : 3 titres de 60 caractères max, description avec lien et timecode de la source, 10 tags, texte de miniature de 3–4 mots (un appel Claude par vidéo).
6. **Découpe** ffmpeg : précise à la frame, 1920×1080 (bandes noires si la source n'est pas en 16:9), fondu audio de 0,3 s, −14 LUFS (deux passes loudnorm).
7. **Miniature** : 10 images extraites, la plus nette avec un visage est retenue, texte posé selon `config.yaml`, JPEG 1280×720 de moins de 2 Mo.

### La page de revue

Une page par vidéo, clips triés par note. Pour chaque clip : lecteur, note et raison, 3 titres éditables (compteur de caractères), texte de miniature, description, tags, miniature et ses 10 images candidates (un clic change l'image). Tout est enregistré dans SQLite au fil de la frappe.

| Touche | Action |
|---|---|
| J / K | clip suivant / précédent |
| V | valider (et passer au suivant) |
| X | rejeter (et passer au suivant) |
| U | remettre en attente |
| Espace | lecture / pause |
| D / F | début −1 s / +1 s |
| G / H | fin −1 s / +1 s |
| Entrée | appliquer l'ajustement (redécoupe et nouvelle miniature, quelques secondes) |
| Échap | annuler l'ajustement en attente |
| 1 / 2 / 3 | choisir le titre (marche aussi avec & é " en AZERTY) |
| ? | afficher l'aide |

Un ajustement manuel n'est pas recalé sur les phrases (c'est toi qui décides), mais il est refusé s'il fait sortir le clip des 2–5 min.

Toutes les commandes sont idempotentes : relancer `clipper run` après un crash reprend chaque vidéo là où elle s'était arrêtée, sans retélécharger, retranscrire ni repayer un appel Claude déjà fait. Une vidéo en échec est marquée et n'empêche pas les autres d'avancer.

Les fichiers sont rangés dans `data/videos/<id YouTube>/` : `source.mkv`, `info.json`, `transcript.json`, `selection_*.json` et `titles_*.json` (réponses brutes de Claude), `clips/<id clip>/<bornes>/` (`clip.mp4`, `thumbnail.jpg`, `frames/`).

## Réglages

- `config.yaml` : commenté ligne à ligne (modèles, durée des clips, chevauchement, découpage des longues transcriptions…).
- `prompts/selection.md` et `prompts/titles.md` : les prompts, modifiables sans toucher au code. Les `{{variables}}` sont remplacées à l'exécution.
- Miniature : police, taille, couleurs, contour, bandeau, position, majuscules dans la section `thumbnail` de `config.yaml`.
- Description : le pied (lien et timecode de la source) se règle dans `titles.description_footer`.

## Coûts

`clipper status` affiche le coût estimé par vidéo et le cumul, calculé à partir des jetons réellement consommés et des tarifs de `config.yaml`. Ordre de grandeur avec Claude Opus 5.5, pour une vidéo d'une heure : 0,30 à 0,60 $ pour la sélection, 0,10 à 0,20 $ pour les titres. WhisperX est gratuit (local).

## Temps de calcul

La découpe réencode chaque clip en 1080p : compter environ 1 à 2 fois la durée du clip sur un CPU récent (réglable avec `cut.preset`). Pour 10 clips de 3 min, une vingtaine de minutes.

## Tests

```bash
pytest          # ~2 min : la découpe et les miniatures sont testées sur de vraies vidéos synthétiques
```
