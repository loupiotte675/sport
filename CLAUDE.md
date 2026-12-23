# Ma séance : règles du projet

## Façon de travailler
- Je ne suis pas débutant en sport : ne pas rendre les programmes plus faciles sans que je le demande.
- Je ne code pas. Tout faire d'une traite, ne s'arrêter que si c'est vraiment bloqué, montrer le résultat à la fin.
- Réponses courtes et concrètes, en français.
- Garder le design, les textes et le fonctionnement actuels. Ne pas redessiner.
- Avant de rendre la main : `node tests/moteur.cjs`, `node tests/parcours.cjs`, `node tests/programmes.cjs` et `node tests/sons.cjs` (412 × 915), puis regarder les images de `tests/captures/` et corriger.

## Décidé
- PWA publique sur GitHub Pages : https://loupiotte675.github.io/sport/ (branche `main`, à la racine).
  C'est mon choix du 22/12/2026. Il remplace le premier brief (APK, dépôt privé).
- Les vidéos montrent une vraie coach et le dépôt est public : ne pas les réutiliser ailleurs, garder `noindex`.

## Ce que l'appli doit garder
- Séance du jour en 10, 15, 20 ou 30 minutes. Onze programmes, dont « Mon plan de 6 mois » (6 mois de 4 semaines, un thème par mois, sans semaine légère : je n'en veux pas, l'effort monte jusqu'au bout), « Remise en forme » (28 séances, toujours 7 par semaine) et sa suite « Remise en forme 2 ». « Zéro saut » n'a jamais de saut, même s'ils sont permis dans les réglages. Un programme avance quand j'en fais une séance, pas avec le calendrier. Pause, changement et reprise sans rien perdre. Jamais de reproche.
- Questionnaire de 5 questions, modifiable dans Suivi. Ce que je ménage (genoux, dos, poignets, voisins) ne sort jamais dans une séance automatique.
- Bouton « Changer » dans la liste et pendant la séance : même zone, même durée, « Juste cette fois » ou « Toujours ».
- Un exercice en deux côtés va toujours avec son autre côté. Jamais plus de deux exercices avec sauts à la suite, ni trop d'exercices de suite sur les mêmes muscles (`FAMILLES` dans `programmes.js` : 2 en appui sur les bras, 3 squats…). Jamais la même zone deux jours de suite, sauf étirements et cou.
- Aucun chiffre de calories ni de poids.
- Séances par zone, séances à composer, exercices que je peux retirer, option sans sauts.
- Mode flemme de 3 minutes, défi de la semaine, avis après la séance qui règle la difficulté.
- Repos réglable (Automatique, Court, Aucun = 5 s) : la durée choisie reste juste, l'appli ajoute des exercices. Les séances composées ont leur propre effort et repos.
- Les fonctions doivent se voir : boutons avec du texte, pas seulement une icône.
- Vidéos sans son, un seul son au début et un à la fin de chaque exercice, un carillon à la fin de la séance. Sons doux fabriqués dans `sons.js` (Cloche par défaut, volume Fort), jamais de bip strident, et ma musique ne doit pas se couper.
- Vraie date et heure du téléphone, zéro pub, zéro compte. Progression dans le téléphone (clé `ma-seance`).
- Le bouton retour du téléphone ferme l'écran ouvert et demande avant d'arrêter une séance.

## Technique
- HTML, CSS et JavaScript purs, sans construction. Tout marche hors ligne.
- **Après chaque modification, changer `VERSION` dans `sw.js`**, sinon le téléphone garde l'ancienne version.
- Le cache et le stockage sont partagés avec mes autres applis (même adresse) : ne toucher qu'aux caches `sport-` et à la clé `ma-seance`.

## Fichiers
- `data.js` : exercices, zones, défis. `programmes.js` : programmes, choses à ménager, exercices qui se ressemblent.
- `moteur.js` : fabrique les séances (aucun affichage). `app.js` : écrans et lecteur.

## Ajouter un exercice
1. Une ligne dans `data.js`.
2. `videos/<id>.mp4` (sans son) et `videos/<id>.jpg`.
3. S'il fait sauter, appuyer sur les mains ou faire une fente : le ranger dans `MENAGER` (`programmes.js`) ou mettre l'option `s`. Le ranger aussi dans `FAMILLES`.
4. Changer `VERSION` dans `sw.js`, et le total (156) dans les tests.

156 exercices : la banane facile, les mollets et la planche commando sont faits. La planche commando passe dans « Ventre solide » à partir de la semaine 3. Il ne reste à trouver que les chevilles (rotations, équilibre) et la vraie banane, bras derrière la tête. Ne pas les afficher avant.

## Rappel du soir
Suivi › Rappel du soir donne un code à mettre dans le secret GitHub `RAPPEL` (une seule fois par téléphone).
`.github/workflows/rappel.yml` réveille le téléphone entre 20 h et 22 h, à une heure différente de l'appli d'anglais ;
`sw.js` affiche la notification seulement si rien n'a été fait dans la journée (cache `sport-etat`, à garder).
`vivant.yml` évite que GitHub coupe le rappel après 60 jours. Contrôle : `node tests/rappel.cjs`.
