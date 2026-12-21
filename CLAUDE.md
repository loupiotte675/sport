# Sport : règles du projet (à appliquer à chaque session)

## Façon de travailler
- Faire TOUT ce qui est demandé d'une seule traite, sans s'arrêter et sans poser de questions.
- Si un détail n'est pas précisé : choisir l'option la plus simple et continuer.
- S'arrêter seulement en cas de vrai blocage technique.
- À la fin : montrer le résultat + la liste de ce qui a été fait.
- Réponses courtes et concrètes, en français.
- Avant de rendre la main : tester chaque écran en taille téléphone Android (Playwright, Pixel 7)
  et corriger ce qui n'est pas beau ou pas fluide.

## Mon profil
- 40 ans, niveau de reprise moyen.
- Objectif : me remettre en forme et retrouver un physique propre.
- Tout au poids du corps, sans matériel.
- J'aime les burpees et les mountain climbers.
- L'appli est mon coach perso : elle calcule mes séances, je n'ai rien à choisir.

## Concept (validé)
- Un parcours en saisons (4 saisons de 4 semaines : Réveil, Fondations, Explosivité, Athlète),
  avec un défi chaque semaine.
- J'ouvre l'appli, elle me donne ma séance du jour, je n'ai plus qu'à la faire.
- 4 séances par semaine : Full body (A), Cardio (B), Gainage & dos (C), Défi (D).
  L'appli donne toujours la prochaine séance non faite de la semaine.
- Le lundi, on passe un cran au-dessus si au moins 2 séances ont été faites ; sinon on reste
  sur la même semaine, sans reproche.

## Séances
- Plan de séances : `programme.js` (circuits par saison, défis, échauffement, retour au calme).
- Option « avec ou sans sauts » : sans sauts, chaque exercice avec saut est remplacé par sa
  version sans saut (`sansSaut` dans `exercices.js`).
- Échauffement et retour au calme à chaque séance.
- Progression automatique (plus d'effort, moins de récup, plus de tours chaque semaine) +
  ajustement « trop dur / parfait / trop facile » en fin de séance.
- Minuteur plein écran : exercice en cours, temps restant, exercice suivant, sons, vibration, voix.

## Montrer les mouvements
- Un coach qui montre parfaitement chaque mouvement : coach 3D animé par capture de mouvement,
  ou à défaut de vraies vidéos de sportifs libres de droits.
- JAMAIS d'animations dessinées (je les trouve moches).
- Vidéo libre de droits de Kira (squats) : `videos/squat.mp4`.
- Les vidéos se déclarent dans `credits.js` (fichier, auteur, licence) et se relient à un
  exercice par le champ `video` dans `exercices.js`. Sans vidéo, une fiche propre s'affiche.
- Pour chaque exercice : 2 ou 3 conseils de posture simples et l'erreur à éviter.
- Sans vidéo : 2 vraies photos (départ / arrivée) de free-exercise-db (domaine public) qui
  alternent, champ `photo` dans `exercices.js`. Sans photo non plus, la fiche propre s'affiche.

## Motivation
- Mode flemme : une mini-séance de 3 minutes pour ne jamais casser la chaîne.
- Pas de culpabilité si je rate un jour (un jour vide isolé ne casse pas la chaîne).
- Un nouveau défi chaque semaine (les défis reviennent pour mesurer le progrès).
- Suivi simple : séances faites, chaîne de jours, progrès visibles, courbe du poids.
- Zéro pub, rien d'agaçant.
- Toujours utiliser la vraie date et l'heure du téléphone.

## Design (aussi important que le contenu)
- Beau, énergique et soigné, comme une vraie appli de sport haut de gamme. Rien de plat ou basique.
- Animations douces, tout réagit tout de suite au toucher.
- Gros boutons, lisible de loin quand le téléphone est posé par terre pendant l'effort.
- Thème sombre, orange énergique, vert lime pour la réussite, turquoise pour la récup.
- Polices embarquées (hors ligne) : Barlow Condensed (titres, chiffres) et Inter (texte).

## Technique
- PWA, hors ligne et en ligne, pensée pour mon téléphone Android.
- Même base que mes autres applis (ex. Cuisine) : HTML + CSS + JavaScript pur, sans build,
  hébergé sur GitHub Pages, données dans le téléphone (localStorage), sauvegarde / restauration
  par fichier JSON.
- Après chaque modification : changer `VERSION` dans `sw.js` (ex. `sport-v2`).

## Fichiers
- `index.html` : squelette + barre d'onglets.
- `exercices.js` : tous les mouvements (conseils, erreur, version sans saut, vidéo).
- `programme.js` : saisons, circuits, défis, intensité, construction des séances.
- `credits.js` : vidéos et crédits.
- `app.js` : écrans, minuteur, suivi, sauvegarde.
- `style.css`, `sw.js`, `manifest.webmanifest`, `icones/`, `fonts/`, `videos/`.
