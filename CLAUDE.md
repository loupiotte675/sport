# Ma séance : règles du projet

## Façon de travailler
- Je ne code pas. Tout faire d'une traite, ne s'arrêter que si c'est vraiment bloqué, montrer le résultat à la fin.
- Réponses courtes et concrètes, en français.
- Garder le design, les textes et le fonctionnement actuels. Ne pas redessiner.
- Avant de rendre la main : `node tests/parcours.cjs` (412 × 915), puis regarder les images de `tests/captures/` et corriger.

## Décidé
- PWA publique sur GitHub Pages : https://loupiotte675.github.io/sport/ (branche `main`, à la racine).
  C'est mon choix du 22/12/2026. Il remplace le premier brief (APK, dépôt privé).
- Les vidéos montrent une vraie coach et le dépôt est public : ne pas les réutiliser ailleurs, garder `noindex`.

## Ce que l'appli doit garder
- Séance du jour en 10, 15, 20 ou 30 minutes. Programme de 28 séances qui avance quand j'en fais une. Jamais de reproche.
- Séances par zone, séances à composer, exercices que je peux retirer, option sans sauts.
- Mode flemme de 3 minutes, défi de la semaine, avis après la séance qui règle la difficulté.
- Repos réglable (Automatique, Court, Aucun = 5 s) : la durée choisie reste juste, l'appli ajoute des exercices. Les séances composées ont leur propre effort et repos.
- Les fonctions doivent se voir : boutons avec du texte, pas seulement une icône.
- Vidéos sans son, un seul bip au début et un à la fin de chaque exercice.
- Vraie date et heure du téléphone, zéro pub, zéro compte. Progression dans le téléphone (clé `ma-seance`).
- Le bouton retour du téléphone ferme l'écran ouvert et demande avant d'arrêter une séance.

## Technique
- HTML, CSS et JavaScript purs, sans construction. Tout marche hors ligne.
- **Après chaque modification, changer `VERSION` dans `sw.js`**, sinon le téléphone garde l'ancienne version.
- Le cache et le stockage sont partagés avec mes autres applis (même adresse) : ne toucher qu'aux caches `sport-` et à la clé `ma-seance`.

## Ajouter un exercice
1. Une ligne dans `data.js`.
2. `videos/<id>.mp4` (sans son) et `videos/<id>.jpg`.
3. Changer `VERSION` dans `sw.js`.

Il manque les vidéos du burpee complet, des chevilles, du cou et de la « banane » (hollow hold). Ne pas les afficher avant.

## Rappel du soir : pas fait
Voulu : une notification entre 20 h et 22 h, seulement si je n'ai rien fait. Une PWA ne sait pas programmer
une notification à une heure donnée sans serveur. Ne pas ajouter un réglage qui ne marcherait pas.
