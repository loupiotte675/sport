# Sport

Ton coach perso au poids du corps, sans matériel.

- **Aujourd'hui** : l'appli te donne ta séance du jour. Tu appuies sur « C'est parti », c'est tout.
- **Parcours** : 4 saisons de 4 semaines, un défi chaque semaine, un peu plus dur chaque semaine.
- **Mouvements** : chaque exercice avec 3 conseils de posture et l'erreur à éviter, et une vraie vidéo ou 2 vraies photos (départ / arrivée) qui alternent pour montrer le geste.
- **Progrès** : séances faites, chaîne de jours, minutes par semaine, records des défis, courbe du poids.
- **Mode flemme** : 3 minutes pour ne jamais casser la chaîne.
- Option **sans sauts**, minuteur plein écran avec sons, vibrations et voix du coach.

PWA installable sur Android, fonctionne hors ligne. Zéro pub, aucun compte : tout reste dans le téléphone.

## Mettre à jour l'appli

Après chaque modification, changer `VERSION` dans `sw.js` (ex. `sport-v2`) pour que les téléphones récupèrent la nouvelle version.

## Ajouter une vidéo

1. Mettre le fichier dans `videos/` (MP4 ou WebM, court, en boucle).
2. Le déclarer dans `credits.js` (auteur et licence).
3. Ajouter `video: "nom"` à l'exercice dans `exercices.js`.

## Photos des exercices

Quand un exercice n'a pas de vidéo, l'appli montre 2 photos de la base libre
[free-exercise-db](https://github.com/yuhonas/free-exercise-db) (domaine public).
Le champ `photo` de l'exercice (dans `exercices.js`) donne le nom du dossier de la base.
Les photos sont gardées dans le téléphone dès l'installation (hors ligne).

## Tester sur le PC

`powershell -File tools/serve.ps1` puis ouvrir http://localhost:8082
