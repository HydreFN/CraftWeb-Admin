## Clipper pour Windows 10/11 (64 bits)

Télécharge **Clipper-Setup-x.y.z.exe** ci-dessous, lance-le, puis ouvre **Clipper** depuis le bureau.

### Installation
1. Double-clique sur le fichier téléchargé. Windows peut afficher « Windows a protégé votre ordinateur » (l'installateur n'est pas signé) : clique sur **Informations complémentaires**, puis **Exécuter quand même**.
2. Laisse cochées les cases « raccourci sur le bureau » et « Installer WhisperX + CUDA ». Une fenêtre noire affiche la progression : Python, l'application, puis WhisperX et PyTorch CUDA (environ 3 Go, 5 à 15 minutes). Aucun droit administrateur n'est demandé.
3. Ouvre Clipper, va dans **Réglages** et colle ta clé API Anthropic (et ton jeton Hugging Face pour distinguer les locuteurs). Le bouton **Tester** vérifie chaque clé.
4. L'écran **Composants** doit montrer ta carte NVIDIA, CUDA actif et NVENC disponible.

### Nouveau : Trend Radar
Onglet **Trend Radar** : tendances réelles (YouTube, Twitch, Kick, Google Trends), Top 20 des vidéos à clipper avec **Viral Score /100** et **indice de confiance**, analyse IA, vérification des droits, génération de **Shorts 9:16** recadrés sur le visage avec sous-titres incrustés, **Auto Radar** avec notifications Windows.

Clés gratuites à saisir dans **Réglages → Clés API** :
- `YOUTUBE_API_KEY` : console.cloud.google.com → activer « YouTube Data API v3 » → Identifiants → Clé API ;
- `TWITCH_CLIENT_ID` + `TWITCH_CLIENT_SECRET` : dev.twitch.tv/console/apps ;
- `KICK_CLIENT_ID` + `KICK_CLIENT_SECRET` : kick.com → paramètres → Développeur ;
- Google Trends : aucune clé. TikTok et Instagram Reels : pas d'API publique exploitable, donc non disponibles (aucune donnée simulée).

### Utilisation
- **Vidéos** : colle une adresse YouTube (vidéo, playlist ou chaîne) ou clique **Importer un fichier vidéo…**. Le traitement (téléchargement, transcription, choix des clips, titres, découpe, miniatures) se lance et sa progression s'affiche.
- **Revue** : valide, rejette ou ajuste chaque clip ; raccourcis clavier (touche **?**).
- Les clips sont rangés dans `Vidéos\Clipper` ; les réglages dans `%APPDATA%\Clipper`.

### Problème de réseau pendant l'installation ou un téléchargement
- La fenêtre d'installation teste d'abord l'accès à PyPI, GitHub et PyTorch et affiche le site bloqué.
- Les certificats Windows sont utilisés (compatible avec l'analyse HTTPS des antivirus), le proxy Windows est repris automatiquement, les téléchargements ont des délais longs et sont retentés.
- Si un téléchargement de vidéo échoue, le message explique la cause (cookies YouTube, antivirus, proxy, délai). Un proxy peut être indiqué dans Réglages → YouTube.
- Journal : `%LOCALAPPDATA%\Clipper\install.log` (installation) et `%APPDATA%\Clipper\clipper.log` (application).

### Bon à savoir
- La transcription utilise la carte NVIDIA (CUDA, float16) et la découpe l'encodeur NVENC, avec repli automatique sur le processeur.
- Le modèle de transcription (≈ 3 Go) est téléchargé lors de la première transcription.
- En cas de souci : menu Démarrer → **Réparer Clipper**. Journaux : `%LOCALAPPDATA%\Clipper\install.log` et `%APPDATA%\Clipper\clipper.log`.
- La publication sur YouTube (phase 3) n'est pas encore incluse.
