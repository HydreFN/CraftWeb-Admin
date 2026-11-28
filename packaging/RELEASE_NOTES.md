## Clipper pour Windows 10/11 (64 bits)

Télécharge **Clipper-Setup-x.y.z.exe** ci-dessous, lance-le, puis ouvre **Clipper** depuis le bureau.

### Installation
1. Double-clique sur le fichier téléchargé. Windows peut afficher « Windows a protégé votre ordinateur » (l'installateur n'est pas signé) : clique sur **Informations complémentaires**, puis **Exécuter quand même**.
2. Laisse cochées les cases « raccourci sur le bureau » et « Installer WhisperX + CUDA ». Une fenêtre noire affiche la progression : Python, l'application, puis WhisperX et PyTorch CUDA (environ 3 Go, 5 à 15 minutes). Aucun droit administrateur n'est demandé.
3. Ouvre Clipper, va dans **Réglages** et colle ta clé API Anthropic (et ton jeton Hugging Face pour distinguer les locuteurs). Le bouton **Tester** vérifie chaque clé.
4. L'écran **Composants** doit montrer ta carte NVIDIA, CUDA actif et NVENC disponible.

### Utilisation
- **Vidéos** : colle une adresse YouTube (vidéo, playlist ou chaîne) ou clique **Importer un fichier vidéo…**. Le traitement (téléchargement, transcription, choix des clips, titres, découpe, miniatures) se lance et sa progression s'affiche.
- **Revue** : valide, rejette ou ajuste chaque clip ; raccourcis clavier (touche **?**).
- Les clips sont rangés dans `Vidéos\Clipper` ; les réglages dans `%APPDATA%\Clipper`.

### Bon à savoir
- La transcription utilise la carte NVIDIA (CUDA, float16) et la découpe l'encodeur NVENC, avec repli automatique sur le processeur.
- Le modèle de transcription (≈ 3 Go) est téléchargé lors de la première transcription.
- En cas de souci : menu Démarrer → **Réparer Clipper**. Journaux : `%LOCALAPPDATA%\Clipper\install.log` et `%APPDATA%\Clipper\clipper.log`.
- La publication sur YouTube (phase 3) n'est pas encore incluse.
