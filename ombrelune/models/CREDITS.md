# Modèles 3D des habitants

Modèles et animations de **Quaternius** (https://quaternius.com), optimisés pour le jeu
(textures WebP réduites, géométrie compressée meshopt, corps masqués sous les tenues,
animations converties dans un format binaire compact). Chaque modèle est un fichier JSON
(glTF + données binaires en base64) ; ses textures sont dans `tex/m_*.webp`.

| Fichiers | Pack d'origine | Licence |
|---|---|---|
| `anims.json`, `rig.json` | Universal Animation Library (Standard) | CC0 1.0 |
| `human_m.json`, `human_f.json`, `hair_*.json`, `tex/human_*_light.webp` | Universal Base Characters (Standard) | CC0 1.0 |
| `peasant_*.json`, `ranger_*.json`, `tex/peasant_*.webp`, `tex/ranger_*.webp` | Modular Character Outfits – Fantasy (Standard) | CC0 1.0 |
| `elf_m.json`, `elf_f.json` | Characters – Fantasy Races (Standard) | Quaternius Asset License (QAL) v1.0 |
| `goblin.json`, `tex/goblin_*.webp` | Bestiary – Dungeon Monsters Kit (Standard, « Puglin ») | Quaternius Asset License (QAL) v1.0 |

La QAL autorise l'usage gratuit dans un jeu (sans attribution obligatoire) mais interdit
de redistribuer ces fichiers comme ressources indépendantes : ils ne servent qu'à ce jeu.

Adaptations propres à Ombrelune : la chemise de la variante `tex/peasant_3.webp` est recolorée
en lin écru, et les textures `tex/human_*_light.webp` sont des teintes de peau claires dérivées
des textures d'origine.
