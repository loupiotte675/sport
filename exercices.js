// Tous les mouvements de l'appli, au poids du corps.
// saut: true  -> remplacé par `sansSaut` quand l'option « sans sauts » est active.
// cote: true  -> se fait d'un côté puis de l'autre (l'appli annonce le changement à mi-temps).
// video       -> fichier dans videos/ (vraies vidéos libres de droits, crédits dans credits.js).
// photo       -> 2 vraies photos (départ / arrivée) de la base libre free-exercise-db (domaine public),
//                affichées quand il n'y a pas de vidéo. Adresse dans credits.js (PHOTOS).
window.EXOS = {
  /* ---------------- Cardio ---------------- */
  "burpee": {
    nom: "Burpees", saut: true, sansSaut: "burpee-pas", video: "burpee", muscles: ["Tout le corps", "Cardio"],
    conseils: ["Mains bien à plat sous les épaules", "Corps gainé en planche, le dos ne creuse pas", "Repousse le sol avec les jambes pour sauter"],
    erreur: "Laisser tomber le bassin en planche : le bas du dos souffre.",
  },
  "burpee-pas": {
    nom: "Burpees sans saut", video: "burpee", muscles: ["Tout le corps", "Cardio"],
    conseils: ["Pose les mains, recule un pied puis l'autre", "Tiens 1 seconde en planche, dos plat", "Reviens pied par pied et relève-toi bien droit"],
    erreur: "Arrondir le dos en te penchant : plie les genoux pour descendre.",
  },
  "mountain": {
    photo: "Mountain_Climbers", nom: "Mountain climbers", muscles: ["Abdos", "Épaules", "Cardio"],
    conseils: ["Épaules au-dessus des poignets", "Ramène le genou vers la poitrine, vite et léger", "Garde les fesses à hauteur des épaules"],
    erreur: "Lever les fesses en l'air : tu perds tout le travail des abdos.",
  },
  "mountain-croise": {
    nom: "Mountain climbers croisés", muscles: ["Obliques", "Épaules"],
    conseils: ["Genou droit vers coude gauche, et inversement", "Mouvement contrôlé, pas besoin d'aller vite", "Le dos reste plat comme une table"],
    erreur: "Tourner tout le bassin : seul le genou traverse.",
  },
  "jumping-jack": {
    nom: "Jumping jacks", saut: true, sansSaut: "step-jack", muscles: ["Cardio", "Mollets", "Épaules"],
    conseils: ["Atterris sur l'avant du pied, genoux souples", "Bras tendus jusqu'au-dessus de la tête", "Garde un rythme régulier, respire"],
    erreur: "Atterrir talons tendus et genoux bloqués : ça tape dans les articulations.",
  },
  "step-jack": {
    nom: "Step jacks", muscles: ["Cardio", "Épaules"],
    conseils: ["Écarte une jambe sur le côté en levant les bras", "Reviens, puis l'autre jambe", "Accélère quand tu te sens bien"],
    erreur: "Bras mous à mi-hauteur : monte-les franchement, c'est ça qui fait monter le cardio.",
  },
  "genoux-hauts": {
    photo: "Fast_Skipping", nom: "Montées de genoux", saut: true, sansSaut: "marche-genoux", muscles: ["Cardio", "Abdos", "Cuisses"],
    conseils: ["Genoux à hauteur des hanches", "Buste droit, regard devant", "Les bras accompagnent le mouvement"],
    erreur: "Se pencher en arrière : garde le buste droit, ce sont les abdos qui montent les genoux.",
  },
  "marche-genoux": {
    nom: "Marche genoux hauts", muscles: ["Cardio", "Abdos"],
    conseils: ["Monte chaque genou à hauteur de hanche", "Coude opposé vers le genou", "Rythme dynamique, sans sauter"],
    erreur: "Traîner les pieds : chaque genou monte franchement.",
  },
  "patineur": {
    photo: "Lateral_Bound", nom: "Patineurs", saut: true, sansSaut: "fente-croisee", muscles: ["Fessiers", "Cuisses", "Cardio"],
    conseils: ["Saute sur le côté et atterris sur une jambe", "Genou souple à l'atterrissage, dans l'axe du pied", "La jambe arrière passe derrière, sans appui"],
    erreur: "Genou qui rentre vers l'intérieur à l'atterrissage.",
  },
  "fente-croisee": {
    photo: "Crossover_Reverse_Lunge", nom: "Fentes croisées", muscles: ["Fessiers", "Cuisses"],
    conseils: ["Recule une jambe en diagonale derrière l'autre", "Descends droit, poids sur la jambe avant", "Alterne les côtés"],
    erreur: "Le genou avant qui part vers l'intérieur.",
  },
  "inchworm": {
    photo: "Inchworm", nom: "Chenille", muscles: ["Épaules", "Ischios", "Abdos"],
    conseils: ["Jambes presque tendues, mains au sol", "Avance les mains jusqu'à la planche", "Reviens en marchant avec les mains"],
    erreur: "Creuser le dos en planche : serre les abdos.",
  },

  /* ---------------- Jambes ---------------- */
  "squat": {
    photo: "Bodyweight_Squat", nom: "Squats", muscles: ["Cuisses", "Fessiers"],
    conseils: ["Pieds largeur d'épaules, pointes légèrement ouvertes", "Pousse les fesses en arrière comme pour t'asseoir", "Talons au sol, poitrine fière"],
    erreur: "Les genoux qui rentrent vers l'intérieur : pousse-les vers l'extérieur.",
  },
  "squat-saute": {
    photo: "Freehand_Jump_Squat", nom: "Squats sautés", saut: true, sansSaut: "squat-pointes", muscles: ["Cuisses", "Fessiers", "Cardio"],
    conseils: ["Descends en squat, puis explose vers le haut", "Atterris doucement sur l'avant du pied", "Enchaîne directement dans le squat suivant"],
    erreur: "Atterrir jambes raides : amortis en pliant les genoux.",
  },
  "squat-pointes": {
    nom: "Squats + pointes", muscles: ["Cuisses", "Mollets"],
    conseils: ["Squat complet, fesses en arrière", "En remontant, monte sur la pointe des pieds", "Bras vers le ciel en haut"],
    erreur: "Remonter trop vite sans contrôle : 2 secondes pour descendre.",
  },
  "squat-sumo": {
    nom: "Squats sumo", muscles: ["Cuisses", "Adducteurs", "Fessiers"],
    conseils: ["Pieds très écartés, pointes vers l'extérieur", "Genoux dans l'axe des pieds", "Buste droit, descends lentement"],
    erreur: "Pencher le buste en avant.",
  },
  "fente-arriere": {
    nom: "Fentes arrière", muscles: ["Cuisses", "Fessiers"],
    conseils: ["Grand pas en arrière, les deux genoux à 90°", "Le genou arrière frôle le sol", "Pousse sur le talon avant pour remonter"],
    erreur: "Le genou avant qui dépasse loin devant les orteils.",
  },
  "fente-sautee": {
    photo: "Split_Jump", nom: "Fentes sautées", saut: true, sansSaut: "fente-arriere", muscles: ["Cuisses", "Fessiers", "Cardio"],
    conseils: ["Pars en fente, saute et inverse les jambes en l'air", "Atterris en douceur, genoux fléchis", "Buste droit tout le long"],
    erreur: "Atterrir le genou arrière qui tape le sol.",
  },
  "chaise": {
    nom: "Chaise contre le mur", muscles: ["Cuisses"],
    conseils: ["Dos collé au mur, cuisses parallèles au sol", "Genoux au-dessus des chevilles", "Respire calmement, mains loin des cuisses"],
    erreur: "S'appuyer avec les mains sur les cuisses.",
  },
  "pont-fessier": {
    photo: "Butt_Lift_Bridge", nom: "Pont fessier", muscles: ["Fessiers", "Ischios", "Bas du dos"],
    conseils: ["Allongé, pieds à plat près des fesses", "Pousse dans les talons et monte le bassin", "Serre les fessiers 1 seconde en haut"],
    erreur: "Cambrer le bas du dos au lieu de serrer les fessiers.",
  },
  "pont-1-jambe": {
    photo: "Single_Leg_Glute_Bridge", nom: "Pont sur une jambe", cote: true, muscles: ["Fessiers", "Ischios"],
    conseils: ["Une jambe tendue en l'air", "Le bassin reste bien horizontal", "Monte et descends lentement"],
    erreur: "Laisser le bassin pencher d'un côté.",
  },

  /* ---------------- Haut du corps ---------------- */
  "pompe": {
    photo: "Pushups", nom: "Pompes", muscles: ["Pectoraux", "Triceps", "Abdos"],
    conseils: ["Mains un peu plus larges que les épaules", "Corps droit de la tête aux talons", "Coudes à 45°, pas en croix"],
    erreur: "Le bassin qui s'affaisse : serre fesses et abdos. Trop dur ? Pose les genoux.",
  },
  "pompe-genoux": {
    nom: "Pompes sur les genoux", muscles: ["Pectoraux", "Triceps"],
    conseils: ["Genoux au sol, corps droit des genoux à la tête", "Poitrine vers le sol entre les mains", "Descends en 2 secondes, remonte en 1"],
    erreur: "Fesses en l'air : la ligne genoux-épaules reste droite.",
  },
  "planche-epaules": {
    nom: "Planche touche-épaules", muscles: ["Abdos", "Épaules"],
    conseils: ["En haut de pompe, pieds un peu écartés", "Touche l'épaule opposée avec une main", "Le bassin ne bouge pas"],
    erreur: "Se balancer de gauche à droite : écarte un peu plus les pieds.",
  },

  /* ---------------- Gainage ---------------- */
  "planche": {
    photo: "Plank", nom: "Planche", muscles: ["Abdos", "Épaules", "Dos"],
    conseils: ["Coudes sous les épaules", "Serre les fessiers et rentre le nombril", "Regarde le sol, nuque dans l'axe"],
    erreur: "Le dos qui creuse : mieux vaut 20 secondes propres que 60 mal faites.",
  },
  "planche-laterale": {
    photo: "Side_Bridge", nom: "Planche latérale", cote: true, muscles: ["Obliques", "Épaules"],
    conseils: ["Coude sous l'épaule, pieds empilés", "Hanches hautes, corps en ligne droite", "Genou du bas au sol si c'est trop dur"],
    erreur: "Les hanches qui tombent vers le sol.",
  },
  "dead-bug": {
    photo: "Dead_Bug", nom: "Dead bug", muscles: ["Abdos profonds"],
    conseils: ["Allongé, bras vers le plafond, genoux à 90°", "Tends un bras et la jambe opposée", "Le bas du dos reste collé au sol"],
    erreur: "Le dos qui se décolle : réduis l'amplitude.",
  },
  "superman": {
    photo: "Superman", nom: "Superman", muscles: ["Dos", "Fessiers"],
    conseils: ["À plat ventre, bras tendus devant", "Décolle bras et jambes de quelques centimètres", "Regard vers le sol, tiens 2 secondes"],
    erreur: "Relever la tête et forcer sur la nuque.",
  },
  "crunch-velo": {
    photo: "Air_Bike", nom: "Crunch vélo", muscles: ["Abdos", "Obliques"],
    conseils: ["Mains derrière la tête sans tirer dessus", "Coude vers le genou opposé", "Lent et contrôlé, épaules décollées"],
    erreur: "Tirer sur la nuque avec les mains.",
  },

  /* ---------------- Échauffement ---------------- */
  "cercles-bras": {
    photo: "Arm_Circles", nom: "Cercles de bras", type: "echauffement", muscles: ["Épaules"],
    conseils: ["Bras tendus sur les côtés", "Petits cercles, puis de plus en plus grands", "Change de sens à mi-temps"],
    erreur: "Hausser les épaules vers les oreilles.",
  },
  "rotation-bassin": {
    photo: "Standing_Hip_Circles", nom: "Rotations du bassin", type: "echauffement", muscles: ["Hanches", "Bas du dos"],
    conseils: ["Mains sur les hanches, pieds largeur d'épaules", "Grands cercles lents avec le bassin", "Change de sens à mi-temps"],
    erreur: "Bouger les épaules : seul le bassin tourne.",
  },
  "fente-rotation": {
    nom: "Fentes avec rotation", type: "echauffement", muscles: ["Hanches", "Dos"],
    conseils: ["Fente avant, puis tourne le buste vers la jambe avant", "Reviens et change de jambe", "Mouvement fluide, sans forcer"],
    erreur: "Tourner trop vite : c'est un réveil, pas un effort.",
  },
  "talons-fesses": {
    photo: "Single_Leg_Butt_Kick", nom: "Talons-fesses sur place", type: "echauffement", muscles: ["Cardio", "Ischios"],
    conseils: ["Ramène les talons vers les fesses", "Petits pas légers et rapides", "Les bras suivent le rythme"],
    erreur: "Se pencher en avant.",
  },

  /* ---------------- Retour au calme ---------------- */
  "etir-quadri": {
    nom: "Étirement des cuisses", type: "etirement", cote: true, muscles: ["Quadriceps"],
    conseils: ["Attrape ta cheville, talon vers la fesse", "Genoux serrés, bassin en avant", "Tiens-toi à un mur si besoin"],
    erreur: "Cambrer le dos pour aller plus loin.",
  },
  "etir-ischios": {
    photo: "Standing_Toe_Touches", nom: "Étirement arrière des cuisses", type: "etirement", muscles: ["Ischios"],
    conseils: ["Jambes tendues, penche-toi depuis les hanches", "Dos le plus plat possible", "Laisse descendre doucement en soufflant"],
    erreur: "Faire des à-coups : on reste immobile.",
  },
  "chat-vache": {
    photo: "Cat_Stretch", nom: "Chat-vache", type: "etirement", muscles: ["Dos"],
    conseils: ["À quatre pattes, mains sous les épaules", "Inspire en creusant, expire en arrondissant", "Lentement, au rythme de la respiration"],
    erreur: "Aller vite : suis ta respiration.",
  },
  "enfant": {
    photo: "Childs_Pose", nom: "Posture de l'enfant", type: "etirement", muscles: ["Dos", "Épaules"],
    conseils: ["Fesses sur les talons, bras allongés devant", "Front posé au sol", "Respire profondément dans le dos"],
    erreur: "Rester crispé : relâche les épaules à chaque expiration.",
  },
  "etir-pecs": {
    nom: "Ouverture de la poitrine", type: "etirement", muscles: ["Pectoraux", "Épaules"],
    conseils: ["Mains croisées dans le dos, bras tendus", "Ouvre la poitrine, épaules basses", "Lève doucement les mains"],
    erreur: "Pencher la tête en avant.",
  },
  "etir-fessier": {
    photo: "Ankle_On_The_Knee", nom: "Étirement des fessiers", type: "etirement", cote: true, muscles: ["Fessiers"],
    conseils: ["Allongé, cheville posée sur le genou opposé", "Tire la cuisse vers toi", "Tête et épaules restent au sol"],
    erreur: "Tirer fort d'un coup : on va progressivement.",
  },
  "cobra": {
    photo: "Lower_Back_Curl", nom: "Cobra", type: "etirement", muscles: ["Abdos", "Bas du dos"],
    conseils: ["À plat ventre, mains sous les épaules", "Pousse doucement pour relever le buste", "Hanches au sol, épaules basses"],
    erreur: "Forcer sur le bas du dos : monte seulement à mi-hauteur.",
  },
  "respiration": {
    nom: "Respiration profonde", type: "etirement", muscles: ["Récupération"],
    conseils: ["Inspire 4 secondes par le nez", "Expire 6 secondes par la bouche", "Laisse le cœur redescendre"],
    erreur: "Respirer par le haut de la poitrine : gonfle le ventre.",
  },
};
