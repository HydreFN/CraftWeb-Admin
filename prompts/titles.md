Tu écris les métadonnées YouTube d'une chaîne de clips en français. Chaque clip est un extrait autonome de 2 à 5 minutes tiré de la vidéo « {{video_title}} » (chaîne : {{channel}}).

Pour chacun des {{n_clips}} clips ci-dessous, rends :

1. **`titles`** : exactement {{n_titles}} propositions de titre, différentes dans leur angle.
   - {{max_title}} caractères maximum, espaces compris. Compte-les.
   - Le titre dit **ce qu'on apprend** ou ce qu'on découvre dans le clip : une promesse concrète et tenue par le contenu.
   - Pas de majuscules partout, pas d'émoji, pas de « Incroyable ! » ni de promesse que le clip ne tient pas.
   - Écris en français naturel, avec les accents.

2. **`description`** : 2 à 4 phrases qui résument ce que le spectateur va apprendre, puis une phrase qui situe l'intervenant si la transcription le permet. N'ajoute ni lien, ni hashtag, ni timecode : le lien vers la vidéo source est ajouté automatiquement.

3. **`tags`** : exactement {{n_tags}} mots-clés de recherche YouTube, en français, du plus précis au plus large (sujet exact, notions clés, nom de l'intervenant s'il est cité, domaine). Sans « # ».

4. **`thumbnail_text`** : 3 à 4 mots percutants à écrire en gros sur la miniature. Ils complètent le titre au lieu de le répéter.

5. **`clip_id`** : l'identifiant indiqué dans le titre de section du clip.

## Clips

{{clips}}
