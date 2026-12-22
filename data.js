// AJOUTER UN EXERCICE : une ligne ci-dessous + videos/<id>.mp4 + videos/<id>.jpg, puis changer VERSION dans sw.js.
// En attente de vidéos, donc pas encore affichés : chevilles (rotations, équilibre), vraie banane (bras derrière la tête).
// id | nom | zones | départ | mouvement | à éviter | options (s = saut, d = dynamique léger pour s'échauffer, x:id = l'autre côté)
const BRUT=`e01|Cercles de bras|etirement|À genoux, assis sur les talons, dos droit.|Monte les bras devant toi, puis redescends-les par les côtés.|Cambrer le dos quand les bras montent.|d
e02|Jambe tendue, droite|etirement|Assis, une jambe tendue sur le côté, l'autre pliée.|Penche le buste vers le pied et attrape ce que tu peux.|Tirer par à-coups. Reste immobile et respire.|x:e03
e03|Jambe tendue, gauche|etirement|Assis, l'autre jambe tendue sur le côté.|Penche le buste vers le pied et attrape ce que tu peux.|Tirer par à-coups. Reste immobile et respire.|y
e04|Chien tête en bas|etirement|Mains et pieds au sol, fesses vers le plafond.|Décolle un talon puis l'autre, comme si tu marchais sur place.|Arrondir le dos. Plie les genoux si ça tire trop.|
e05|Cobra|etirement|Sur le ventre, mains sous les épaules.|Pousse sur les bras et ouvre la poitrine.|Forcer si le bas du dos pince. Descends un peu.|
e06|Étirement du dos|etirement|À genoux, fesses en l'air, bras tendus devant.|Laisse la poitrine descendre vers le sol.|Bloquer ta respiration.|
e07|Fente et jambe tendue, droite|etirement|Un pied devant, l'autre genou au sol.|Avance le bassin, puis recule en tendant la jambe avant.|Aller trop vite. Deux secondes de chaque côté.|x:e09
e08|Pigeon, droite|etirement|Jambe avant pliée au sol, jambe arrière allongée.|Redresse le buste et laisse le bassin descendre.|Forcer si le genou fait mal. Rapproche le pied du bassin.|x:e10
e09|Fente et jambe tendue, gauche|etirement|L'autre pied devant, genou arrière au sol.|Avance le bassin, puis recule en tendant la jambe avant.|Aller trop vite. Deux secondes de chaque côté.|y
e10|Pigeon, gauche|etirement|L'autre jambe pliée devant, jambe arrière allongée.|Redresse le buste et laisse le bassin descendre.|Forcer si le genou fait mal. Rapproche le pied du bassin.|y
e11|Torsion du dos, droite|etirement|Sur le dos, une jambe passée de l'autre côté.|Garde les épaules au sol et relâche la hanche.|Décoller l'épaule pour aller plus loin.|x:e12
e12|Torsion du dos, gauche|etirement|Sur le dos, l'autre jambe passée sur le côté.|Garde les épaules au sol et relâche la hanche.|Décoller l'épaule pour aller plus loin.|y
e13|Repos au sol|etirement|Sur le dos, genoux pliés, bras relâchés.|Inspire par le nez, souffle longtemps par la bouche.|Te relever d'un coup après.|
c01|Jumping jacks|cardio|Debout, pieds joints, bras le long du corps.|Saute en écartant les pieds et en levant les bras, puis reviens.|Atterrir jambes raides. Amortis avec les genoux.|sd
c02|Descente en planche|cardio haut|Debout, pieds écartés comme le bassin.|Pose les mains, avance jusqu'à la planche, puis reviens debout.|Laisser le ventre tomber une fois en planche.|d
c03|Squat|jambes|Pieds un peu plus larges que les épaules.|Descends les fesses en arrière, comme pour t'asseoir, puis remonte.|Laisser les genoux rentrer vers l'intérieur.|
c04|Squat, coude vers genou|jambes cardio|Pieds écartés, mains derrière la tête.|Fais un squat, puis remonte un genou vers le coude opposé.|Tirer sur la nuque avec les mains.|d
c05|Fente croisée|jambes|Debout, mains devant la poitrine.|Passe une jambe derrière l'autre et descends, puis change de côté.|Pencher le buste en avant.|
c06|Saut avec rotation|cardio jambes|Debout, bras écartés à hauteur d'épaules.|Petits sauts en tournant le bassin d'un côté puis de l'autre.|Tourner les épaules avec. Seul le bassin bouge.|s
c07|Crunch vélo, lent|ventre|Sur le dos, mains derrière la tête, jambes levées.|Amène un coude vers le genou opposé, doucement, puis change.|Aller vite. C'est la lenteur qui fait travailler.|
c08|Crunch jambes tendues|ventre|Sur le dos, jambes tendues vers le plafond.|Décolle les épaules du sol, puis redescends en contrôlant.|Tirer sur la nuque. Regarde le plafond.|
c09|Mountain climber, lent|ventre cardio|En planche, bras tendus, mains sous les épaules.|Ramène un genou vers la poitrine, repose, puis l'autre.|Monter les fesses. Garde le corps aligné.|
c10|Gainage|ventre haut|Sur les avant-bras et la pointe des pieds.|Serre le ventre et les fessiers, et tiens.|Creuser le bas du dos. Pose les genoux si besoin.|
c11|Superman|haut|Sur le ventre, coudes pliés, front près du sol.|Décolle le buste et les jambes, puis redescends.|Lever la tête trop haut. Regarde le sol.|
c12|Squat avec étirement|jambes|En squat large, une main vers le genou.|Étire un bras au-dessus de la tête, puis change de côté.|Remonter entre deux côtés. Reste bas.|d
c13|Hanche, premier côté|etirement|Un pied devant, l'autre genou au sol.|Avance le bassin et garde le buste droit.|Cambrer. Serre un peu les fessiers.|x:c14
c14|Hanche, deuxième côté|etirement|L'autre pied devant, genou arrière au sol.|Avance le bassin et garde le buste droit.|Cambrer. Serre un peu les fessiers.|y
c15|Étirement complet|etirement|Mains et pieds au sol, fesses vers le plafond.|Pousse dans les mains et laisse la tête pendre.|Verrouiller les genoux si l'arrière des cuisses tire.|
p01|Crunch|ventre|Sur le dos, genoux pliés, pieds au sol.|Décolle les épaules en soufflant, puis redescends.|Coller le menton à la poitrine.|
p02|Crunch vélo|ventre|Sur le dos, mains derrière la tête, jambes levées.|Pédale en amenant le coude vers le genou opposé.|Décoller le bas du dos.|
p03|Mains vers les pieds|ventre|Sur le dos, jambes levées, épaules décollées.|Monte une main vers le pied opposé, puis change.|Prendre de l'élan avec les bras.|
p04|Abdos tenus|ventre|Sur le dos, jambes levées, épaules décollées.|Tends les bras vers les cuisses et tiens la position.|Retenir ton souffle. Plie les genoux si c'est dur.|
p05|Pompes larges, sur les genoux|haut|Genoux au sol, mains plus larges que les épaules.|Descends la poitrine près du sol, puis pousse.|Laisser les fesses en arrière. Aligne tête, dos et genoux.|
p06|Planche, genou croisé|ventre cardio|En planche, bras tendus.|Amène un genou vers le coude opposé, puis change.|Avancer les épaules devant les mains.|
p07|Planche dauphin|haut|Avant-bras au sol, fesses vers le plafond.|Pousse dans les avant-bras et tiens.|Écraser la tête au sol. Elle reste légère.|
p08|Squat serré|jambes|Pieds presque joints, bras devant.|Descends en gardant les genoux ensemble, puis remonte.|Décoller les talons.|
p09|Squat large|jambes|Pieds très écartés, pointes vers l'extérieur.|Descends droit vers le bas, puis serre les fessiers en remontant.|Pencher le buste en avant.|
p10|Squat tenu 3 secondes|jambes|Pieds écartés comme les épaules, bras devant.|Descends, compte jusqu'à trois en bas, puis remonte.|Remonter trop tôt. C'est la pause qui compte.|
p11|Pompes serrées, sur les genoux|haut|Genoux au sol, mains sous les épaules.|Descends en gardant les coudes le long du corps, puis pousse.|Écarter les coudes.|
p12|Superman, bras tendus|haut|Sur le ventre, bras tendus devant.|Lève bras et jambes en même temps, puis redescends.|Donner un coup sec. Monte en douceur.|
p13|Gainage, rotation des hanches|ventre|En gainage sur les avant-bras.|Descends une hanche vers le sol, puis l'autre.|Aller trop vite et perdre l'alignement.|
p14|Planche, ventre rentré|ventre|En planche, bras tendus.|Arrondis le haut du dos en rentrant le ventre, puis relâche un peu.|Laisser le bassin s'effondrer.|
p15|Position de l'ours|ventre haut|À quatre pattes, mains sous les épaules.|Décolle les genoux de quelques centimètres et tiens.|Monter les fesses. Le dos reste plat.|
s01|Cercles de jambes|ventre|Sur le dos, jambes tendues, mains sous les fesses.|Dessine de grands cercles avec les deux jambes ensemble.|Creuser le bas du dos. Fais des cercles plus petits.|
s02|Crunch inversé|ventre|Sur le dos, bras le long du corps, jambes tendues.|Ramène les genoux, monte les pieds vers le plafond, puis redescends.|Lancer les jambes avec de l'élan.|
s03|Ciseaux qui montent|ventre|Sur le dos, jambes tendues, tête relevée.|Croise et décroise les jambes en les montant, puis en les descendant.|Laisser le bas du dos se décoller.|
s04|Crunch croisé, jambe levée|ventre|Sur le dos, pieds au sol, mains derrière la tête.|Amène un coude vers le genou opposé qui se lève, puis change.|Tirer sur la nuque.|
s05|Russian twist|ventre|Assis, buste en arrière, pieds décollés.|Tourne le buste d'un côté puis de l'autre.|Bouger seulement les bras. Ce sont les épaules qui tournent.|
s06|Relevés de jambes|ventre|Sur le dos, jambes tendues, mains sous les fesses.|Monte les jambes à la verticale, puis redescends lentement.|Laisser tomber les jambes. Plie les genoux si le dos se creuse.|
s07|Battements de jambes|ventre|Sur le dos, tête relevée, jambes tendues près du sol.|Petits battements rapides, une jambe après l'autre.|Creuser le dos. Monte un peu les jambes si c'est dur.|
s08|Pieds qui se touchent|ventre|Sur le dos, jambes tendues, pieds décollés.|Écarte un peu les pieds et tape-les l'un contre l'autre.|Reposer les jambes entre deux.|
s09|Bassin roulé|ventre|Sur le dos, genoux pliés au-dessus du bassin.|Enroule le bassin vers la poitrine, puis redescends doucement.|Pousser fort avec les bras.|
s10|Gainage côté, bassin qui monte, côté 1|ventre|Sur le côté, en appui sur un avant-bras.|Descends le bassin vers le sol, puis remonte-le.|Laisser l'épaule s'écraser. Pose un genou si besoin.|x:s13
s11|Gainage côté, bras dessous, côté 1|ventre|Sur le côté, en appui sur un avant-bras.|Passe le bras libre sous le buste, puis ouvre-le vers le plafond.|Aller trop vite et perdre l'équilibre.|x:s14
s12|Gainage sur le côté, côté 1|ventre|Sur le côté, coude sous l'épaule.|Lève le bassin et tiens, corps bien droit.|Laisser descendre les hanches.|x:s15
s13|Gainage côté, bassin qui monte, côté 2|ventre|De l'autre côté, en appui sur un avant-bras.|Descends le bassin vers le sol, puis remonte-le.|Laisser l'épaule s'écraser. Pose un genou si besoin.|y
s14|Gainage côté, bras dessous, côté 2|ventre|De l'autre côté, en appui sur un avant-bras.|Passe le bras libre sous le buste, puis ouvre-le vers le plafond.|Aller trop vite et perdre l'équilibre.|y
s15|Gainage sur le côté, côté 2|ventre|De l'autre côté, coude sous l'épaule.|Lève le bassin et tiens, corps bien droit.|Laisser descendre les hanches.|y
s16|Gainage avant arrière|ventre|En gainage sur les avant-bras.|Avance le corps de quelques centimètres, puis recule.|Monter les fesses.|
s17|Planche araignée croisée|ventre cardio|En planche, bras tendus.|Amène un genou sous le ventre vers le côté opposé, puis change.|Tourner tout le buste. Les épaules restent stables.|
n01|Cou, regard vers l'épaule, côté 1|etirement cou|À genoux, dos droit, épaules basses.|Tourne la tête vers une épaule, puis laisse-la s'incliner doucement.|Forcer. Le cou se travaille tout en douceur.|x:n02
n02|Cou, regard vers l'épaule, côté 2|etirement cou|À genoux, dos droit, épaules basses.|Même chose de l'autre côté, sans te presser.|Forcer. Le cou se travaille tout en douceur.|y
n03|Mains croisées dans le dos|etirement cou|À genoux, doigts croisés derrière le dos.|Tends les bras vers le bas et ouvre la poitrine.|Cambrer le bas du dos.|
n04|Regarde en haut, puis en bas|etirement cou|À genoux, mains derrière la tête.|Ouvre les coudes en regardant en haut, puis referme en regardant en bas.|Appuyer fort sur la tête.|
n05|Tête lourde|etirement cou|À genoux, mains posées derrière la tête.|Laisse le menton descendre vers la poitrine et respire.|Tirer avec les mains. Leur poids suffit.|
n06|Bras vers le ciel|etirement cou|À genoux, dos droit.|Tends les bras vers le haut, puis redescends les coudes.|Monter les épaules jusqu'aux oreilles.|d
n07|Dos rond, dos creux|etirement cou|À quatre pattes, mains sous les épaules.|Arrondis le dos, puis reviens à plat en respirant.|Aller vite. Suis ta respiration.|
n08|L'aiguille, côté 1|etirement cou|À quatre pattes.|Glisse un bras sous l'autre et pose l'épaule au sol.|Mettre tout le poids sur la tête.|x:n09
n09|L'aiguille, côté 2|etirement cou|À quatre pattes.|Glisse l'autre bras et pose l'épaule au sol.|Mettre tout le poids sur la tête.|y
n10|Quatre pattes et posture de l'enfant|etirement cou|À quatre pattes.|Recule les fesses sur les talons, bras devant, puis reviens.|Décoller les mains.|
n11|Épaule au sol, côté 1|etirement cou|Sur le ventre, un bras tendu sur le côté.|Roule doucement sur ce bras et passe un pied derrière toi.|Forcer si l'épaule pince.|x:n12
n12|Épaule au sol, côté 2|etirement cou|Sur le ventre, l'autre bras tendu sur le côté.|Roule doucement sur ce bras et passe un pied derrière toi.|Forcer si l'épaule pince.|y
n13|Posture de l'enfant|etirement cou|À genoux, fesses sur les talons.|Allonge les bras devant et relâche le dos.|Retenir ta respiration.|
n14|Enfant, bras en arrière|etirement cou|Fesses sur les talons, front vers le sol.|Croise les mains derrière le dos et lève doucement les bras.|Forcer sur les épaules.|
h01|Pas de côté et rotation|cardio|Debout, bras tendus sur les côtés.|Fais un pas sur le côté en tournant le buste, puis change.|Tourner les genoux dans l'autre sens que les pieds.|d
h02|Montées de genoux|cardio|Debout, pieds écartés comme le bassin.|Cours sur place en montant les genoux.|Te pencher en arrière.|s
h03|Squat sauté|cardio jambes|Pieds écartés comme les épaules.|Descends en squat, saute, puis amortis en descendant.|Atterrir jambes raides.|s
h04|Saut de l'araignée|cardio ventre|En planche, bras tendus.|Saute un pied vers la main, puis change de jambe.|Laisser le ventre tomber.|s
h05|Mountain climber rapide|cardio ventre|En planche, bras tendus.|Cours en ramenant les genoux vers la poitrine.|Monter les fesses.|
h06|Squat sauté, quart de tour|cardio jambes|Debout, pieds écartés.|Squat, saute en tournant d'un quart de tour, squat, puis reviens.|Laisser les genoux rentrer à l'atterrissage.|s
h07|Planche écart et épaule|cardio ventre|En planche, bras tendus.|Écarte les pieds en sautant, reviens, puis touche une épaule.|Balancer le bassin.|s
h08|Planche écart et climber|cardio ventre|En planche, bras tendus.|Deux écarts de pieds en sautant, puis cinq genoux rapides.|Oublier de respirer.|s
h09|Burpee sans pompe|cardio|Debout, pieds écartés comme le bassin.|Pose les mains, saute en planche, reviens et saute bras en l'air.|Creuser le dos en planche. Enlève le saut si c'est trop dur.|s
h10|Jumping jack étoile|cardio|Debout, pieds joints.|Des jumping jacks, puis accroupi et grand saut en étoile.|Atterrir jambes raides.|s
h11|Squat tenu puis saut|cardio jambes|En squat, bras devant.|Tiens la position en bas, puis saute.|Remonter pendant la pause.|s
h12|Climber croisé|cardio ventre|En planche, bras tendus.|Ramène vite un genou vers le coude opposé, puis l'autre.|Monter les fesses.|
h13|Planche, sauts larges et serrés|cardio ventre|En planche, bras tendus.|Saute les pieds près des mains, puis repars en planche.|Laisser le ventre tomber à l'arrivée.|s
h14|Planche haute|ventre haut|Mains sous les épaules, bras tendus.|Serre le ventre et les fessiers, et tiens.|Creuser le bas du dos.|
u01|Pompe jusqu'au sol|haut|En planche, bras tendus, mains sous les épaules.|Descends jusqu'à t'allonger, puis repousse le sol pour remonter.|Creuser le dos en remontant. Pose les genoux si besoin.|
u02|Pompe épaules|haut|Mains et pieds au sol, fesses vers le plafond.|Plie les bras pour approcher la tête du sol, puis pousse.|Laisser les fesses redescendre.|
u03|Cercles de bras, vers l'arrière|haut|À genoux, bras tendus sur les côtés.|Fais de petits cercles vers l'arrière, sans t'arrêter.|Monter les épaules jusqu'aux oreilles.|d
u04|Cercles de bras, vers l'avant|haut|À genoux, bras tendus sur les côtés.|Fais de petits cercles vers l'avant, sans t'arrêter.|Monter les épaules jusqu'aux oreilles.|d
u05|Battements de bras|haut|À genoux, bras tendus sur les côtés.|Monte et descends les bras, comme des petits coups d'ailes.|Plier les coudes ou te cambrer.|d
u06|Pompes sur les genoux|haut|Genoux au sol, mains un peu plus larges que les épaules.|Descends la poitrine près du sol, puis pousse.|Laisser les fesses en arrière.|
u07|Superman, coudes pliés|haut|Sur le ventre, coudes pliés, mains près de la tête.|Décolle le buste, puis redescends en contrôlant.|Lever la tête trop haut. Regarde le sol.|
u08|Superman, bras devant|haut|Sur le ventre, buste décollé.|Tends les bras devant, puis ramène les coudes vers toi.|Reposer le buste entre deux.|
u09|Superman avec rotation|haut|Sur le ventre, mains près de la tête.|Décolle le buste et tourne un coude vers le haut, puis l'autre.|Forcer sur le cou. C'est le dos qui tourne.|
u10|Serrer le dos|haut|À genoux, bras tendus, un peu en arrière.|Tire les bras vers l'arrière en serrant les omoplates, puis relâche.|Cambrer le bas du dos.|
u11|Triceps, bras vers l'arrière|haut|À genoux, buste penché, bras tendus derrière toi.|Petites poussées des bras vers le haut.|Plier les coudes.|
u12|Triceps, mains qui se rapprochent|haut|À genoux, buste penché, bras tendus derrière toi.|Rapproche les mains l'une de l'autre, puis écarte un peu.|Arrondir le dos.|
u13|Pompe de côté, côté 1|haut|Allongé sur le côté, une main au sol devant toi.|Pousse sur la main pour décoller le buste, puis redescends.|T'aider avec les jambes.|x:u14
u14|Pompe de côté, côté 2|haut|De l'autre côté, une main au sol devant toi.|Pousse sur la main pour décoller le buste, puis redescends.|T'aider avec les jambes.|y
u15|Planche, rotation du bras, côté 1|haut ventre|En planche, bras tendus.|Passe une main sous toi, puis ramène le coude vers le haut.|Balancer le bassin. Écarte les pieds pour être stable.|x:u16
u16|Planche, rotation du bras, côté 2|haut ventre|En planche, bras tendus.|Même chose avec l'autre bras.|Balancer le bassin. Écarte les pieds pour être stable.|y
u17|Planche, bras devant|haut ventre|En planche, bras tendus.|Tends un bras devant toi, repose-le, puis change.|Tourner les hanches.|
f01|Fente pulsée, côté 1|jambes fessiers|Un grand pas devant, genou arrière près du sol.|Reste en bas et fais de petits mouvements de haut en bas.|Laisser le genou avant dépasser loin devant le pied.|x:f02
f02|Fente pulsée, côté 2|jambes fessiers|L'autre jambe devant, genou arrière près du sol.|Reste en bas et fais de petits mouvements de haut en bas.|Laisser le genou avant dépasser loin devant le pied.|y
f03|Fente et genou levé, côté 1|jambes fessiers|En fente, mains devant la poitrine.|Remonte en levant le genou arrière devant toi, puis repars en fente.|Aller vite et perdre l'équilibre. Fixe un point devant toi.|x:f04
f04|Fente et genou levé, côté 2|jambes fessiers|En fente, l'autre jambe devant.|Remonte en levant le genou arrière devant toi, puis repars en fente.|Aller vite et perdre l'équilibre. Fixe un point devant toi.|y
f05|Squat, pas de côté|jambes fessiers|Debout, pieds écartés, bras devant.|Descends en squat, remonte, fais un pas de côté et recommence.|Te relever le dos rond.|
f06|Squat, genoux vers l'extérieur|jambes fessiers|En squat, bras devant.|Reste en bas et pousse les genoux vers l'extérieur, puis relâche.|Laisser les genoux rentrer trop vers l'intérieur.|
f07|Kickback plié, côté 1|jambes fessiers|À quatre pattes, mains sous les épaules.|Pousse un pied vers le plafond, genou plié, puis redescends.|Creuser le dos pour monter plus haut.|x:f08
f08|Kickback plié, côté 2|jambes fessiers|À quatre pattes, mains sous les épaules.|Même chose avec l'autre jambe.|Creuser le dos pour monter plus haut.|y
f09|Jambe sur le côté puis derrière, côté 1|jambes fessiers|À quatre pattes, dos plat.|Ouvre le genou sur le côté, reviens, puis tends la jambe derrière.|Basculer tout le poids sur l'autre côté.|x:f10
f10|Jambe sur le côté puis derrière, côté 2|jambes fessiers|À quatre pattes, dos plat.|Même chose avec l'autre jambe.|Basculer tout le poids sur l'autre côté.|y
f11|Grenouille alternée|jambes fessiers|Sur le ventre, front sur les mains, genoux pliés.|Décolle une cuisse du sol, repose, puis l'autre.|Creuser le bas du dos.|
f12|Grenouille|jambes fessiers|Sur le ventre, genoux pliés, pieds vers le plafond.|Serre les fessiers pour décoller les deux cuisses, puis relâche.|Donner des à-coups avec le dos.|
f13|Pont fessier|jambes fessiers|Sur le dos, genoux pliés, pieds au sol.|Monte le bassin en serrant les fessiers, puis redescends.|Pousser avec le dos. Ce sont les fessiers qui montent.|
f14|Pont sur une jambe, côté 1|jambes fessiers|Sur le dos, un pied au sol, l'autre jambe tendue.|Monte le bassin, puis redescends sans le poser.|Laisser une hanche tomber.|x:f15
f15|Pont sur une jambe, côté 2|jambes fessiers|Sur le dos, l'autre pied au sol.|Monte le bassin, puis redescends sans le poser.|Laisser une hanche tomber.|y
f16|Pont, pieds serrés|jambes fessiers|Sur le dos, genoux pliés, pieds joints.|Monte le bassin en gardant les genoux ensemble, puis redescends.|Écarter les genoux.|
f17|Pont, jambe tendue alternée|jambes fessiers|En pont, bassin levé.|Tends une jambe, repose le pied, puis tends l'autre.|Laisser le bassin descendre.|
f18|Pont tenu|jambes fessiers|Sur le dos, genoux pliés, bassin levé.|Serre les fessiers et tiens la position.|Retenir ta respiration.|
k01|Squat, bras vers le ciel|cardio jambes|Debout, pieds plus larges que les épaules.|Descends en squat, mains vers le sol, puis remonte en levant les bras.|Arrondir le dos en bas. Garde la poitrine ouverte.|d
k02|Burpee sans saut|cardio|Debout, pieds écartés comme le bassin.|Pose les mains, recule un pied puis l'autre, reviens pareil et lève les bras.|Creuser le dos en planche. Va à ton rythme.|
k03|Planche, fesses vers les talons|ventre haut|En planche, bras tendus.|Recule les fesses vers les talons en pliant les genoux, puis reviens en planche.|Poser les genoux. Ils restent juste au-dessus du sol.|
k04|Planche, main vers le pied|ventre haut|En planche, bras tendus.|Monte les fesses et touche une jambe avec la main opposée, reviens, puis change.|Forcer pour toucher le pied. Le tibia suffit.|
k05|Squat large, grand cercle des bras|cardio jambes|Debout, pieds très écartés, bras en l'air.|Ouvre les bras en descendant en squat, puis remonte-les au-dessus de la tête.|Laisser les genoux rentrer vers l'intérieur.|d
k06|Crunch étoile|ventre|Sur le dos, bras et jambes tendus, décollés du sol.|Lève un bras et la jambe opposée l'un vers l'autre, reviens, puis change.|Creuser le bas du dos. Monte un peu les jambes si c'est dur.|
k07|Banane facile|ventre|Sur le dos, jambes tendues et levées, épaules décollées.|Tends les bras vers les jambes et tiens la position.|Creuser le bas du dos. Plus les jambes sont hautes, plus c'est facile.|
k08|Gainage araignée|ventre|En gainage sur les avant-bras.|Amène un genou vers le coude du même côté, reviens, puis change.|Monter les fesses.|
k09|Planche araignée|ventre cardio|En planche, bras tendus.|Amène un genou vers le coude du même côté, reviens, puis change.|Balancer le bassin d'un côté à l'autre.|
k10|Planche, pas de côté|cardio ventre|En planche, bras tendus.|Avance les pieds vers un coude en marchant, reviens, puis va de l'autre côté.|Sauter. Ici, on marche, sans bruit.|
k11|Planche longue|ventre haut|En planche, mains posées loin devant les épaules.|Serre le ventre et les fessiers, et tiens.|Creuser le dos. Rapproche les mains si c'est trop dur.|
m01|Squat large, montée sur les pointes|jambes|Pieds très écartés, pointes vers l'extérieur.|Descends en squat, remonte, et finis sur la pointe des pieds.|Partir en avant sur les pointes. Monte droit.|
m02|Squat tenu, talons levés|jambes|En squat large, bras devant.|Reste en bas et lève un talon, repose-le, puis lève l'autre.|Remonter pendant l'exercice.|
m03|Squat sauté, pieds larges et serrés|cardio jambes|En squat, pieds écartés.|Saute et atterris pieds serrés en squat, puis saute et reviens large.|Atterrir jambes raides.|s
m04|Squat tenu|jambes fessiers|Pieds écartés comme les épaules, bras devant.|Descends en squat et tiens, sans bouger.|Décoller les talons. Remonte un peu si ça brûle trop.|
m05|Jambe levée sur le côté, côté 1|jambes fessiers|Debout sur une jambe, genou un peu plié.|Lève l'autre jambe sur le côté, puis ramène-la sans la poser.|Te pencher pour monter plus haut.|x:m06
m06|Jambe levée sur le côté, côté 2|jambes fessiers|Debout sur l'autre jambe, genou un peu plié.|Même chose avec l'autre jambe.|Te pencher pour monter plus haut.|y
m07|Fente sur le côté, côté 1|jambes fessiers|Debout, pieds très écartés.|Plie un genou en gardant l'autre jambe tendue, puis remonte.|Laisser le genou plié rentrer vers l'intérieur.|x:m08
m08|Fente sur le côté, côté 2|jambes fessiers|Debout, pieds très écartés.|Même chose de l'autre côté.|Laisser le genou plié rentrer vers l'intérieur.|y
m09|Petits squats|jambes fessiers|En squat, bras devant.|Reste bas et fais de petits mouvements de haut en bas.|Te relever complètement entre deux.|
m10|Planche de côté, jambe qui monte, côté 1|ventre fessiers|Sur le côté, bras tendu, main sous l'épaule.|Lève la jambe du dessus, puis redescends-la.|Laisser le bassin tomber. Pose le genou du bas si besoin.|x:m11
m11|Planche de côté, jambe qui monte, côté 2|ventre fessiers|De l'autre côté, bras tendu, main sous l'épaule.|Même chose avec l'autre jambe.|Laisser le bassin tomber. Pose le genou du bas si besoin.|y
m12|Pont tenu sur une jambe, côté 1|jambes fessiers|Sur le dos, un pied au sol, l'autre jambe tendue vers le haut.|Monte le bassin et tiens, hanches bien droites.|Laisser une hanche tomber.|x:m13
m13|Pont tenu sur une jambe, côté 2|jambes fessiers|Sur le dos, l'autre pied au sol.|Monte le bassin et tiens, hanches bien droites.|Laisser une hanche tomber.|y
m14|Jambes levées, sur le ventre|jambes fessiers|Sur le ventre, front sur les mains, jambes tendues.|Serre les fessiers et lève les deux jambes, puis redescends un peu.|Donner des à-coups avec le dos.|
m15|Talons qui se touchent, sur le ventre|jambes fessiers|Sur le ventre, jambes tendues et décollées.|Écarte un peu les pieds et tape-les l'un contre l'autre.|Monter trop haut. Quelques centimètres suffisent.|
m16|Une jambe après l'autre, sur le ventre|jambes fessiers|Sur le ventre, jambes tendues et décollées.|Monte une jambe un peu plus haut, reviens, puis l'autre.|Tourner le bassin. Il reste collé au sol.|
m17|Jambes tenues, sur le ventre|jambes fessiers|Sur le ventre, front sur les mains.|Décolle les deux jambes tendues et tiens la position.|Retenir ta respiration.|
g01|Planche commando|ventre haut|En planche, bras tendus, pieds un peu écartés.|Pose un coude, puis l'autre, et remonte sur une main, puis l'autre.|Balancer les hanches. Pose les genoux si c'est trop dur.|
g02|Gainage, pieds qui s'écartent|cardio ventre|En gainage sur les avant-bras, pieds joints.|Saute en écartant les pieds, puis reviens.|Laisser les fesses monter à chaque saut.|s
g03|Gainage, fesses vers le plafond|ventre haut|En gainage sur les avant-bras.|Monte les fesses vers le plafond, puis redescends bien droit.|Creuser le bas du dos en redescendant.|
g04|Planche de côté, coude vers genou, côté 1|ventre|Sur le côté, bras tendu, l'autre main près de la tête.|Rapproche le coude et le genou, puis ouvre et reviens.|Laisser le bassin tomber. Pose le genou du bas si besoin.|x:g05
g05|Planche de côté, coude vers genou, côté 2|ventre|De l'autre côté, sur l'avant-bras ou bras tendu, main près de la tête.|Même chose de ce côté.|Laisser le bassin tomber. Pose le genou du bas si besoin.|y`;
const EX={};BRUT.split("\n").forEach(l=>{const[id,nom,z,a,b,c,o=""]=l.split("|");EX[id]={id,nom,z:z.split(" "),a,b,c,saut:/^s/.test(o),dyn:/^s?d$/.test(o),paire:(o.match(/x:(\w+)/)||[])[1],second:o==="y"}});
EX.p09.z.push("fessiers");
// nom, image, description, et t = ce que la séance travaille
const ZONES={complet:{nom:"Corps entier",img:"c02",d:"Un peu de tout, idéal pour reprendre",t:"les jambes, le haut du corps et le ventre"},jambes:{nom:"Jambes",img:"p09",d:"Squats, fentes, ponts",t:"les cuisses et les fessiers"},fessiers:{nom:"Fessiers",img:"f13",d:"Ponts, fentes, kickbacks",t:"les fessiers et les hanches"},ventre:{nom:"Ventre",img:"p02",d:"Crunchs, planches, gainage",t:"les abdos et la taille"},haut:{nom:"Pecs, bras et dos",img:"p05",d:"Pompes, superman, triceps",t:"les pecs, les bras et le dos"},cardio:{nom:"Cardio",img:"c01",d:"Pour transpirer sans matériel",t:"le souffle et le cœur"},cou:{nom:"Cou et posture",img:"n03",d:"Relâcher la nuque, ouvrir les épaules",t:"le cou, les épaules et le haut du dos"},etirement:{nom:"Étirements",img:"e08",d:"Souplesse et retour au calme",t:"la souplesse"}};
// séances mixtes des programmes, pas affichées dans l'onglet Séances
const MIXTES={cardioventre:{nom:"Cardio et ventre",t:"le souffle et les abdos"},dosgainage:{nom:"Dos et gainage",t:"le dos et le ventre, pour mieux te tenir"},dos:{nom:"Dos",t:"le dos et les fessiers, pour équilibrer les abdos"},hanches:{nom:"Hanches et dos",t:"la souplesse des hanches et du dos"}};
const DEFIS=[["Tiens 5 minutes de gainage",["c10","p13","p14","p15","p06","h14","s10","s11","s12","s13","s14","s15","s16","u15","u16","u17","k03","k04","k08","k09","k11","m10","m11","g01","g02","g03","g04","g05"],300],["Fais 6 minutes de squats",["c03","c04","p08","p09","p10","c12","f05","f06","h03","h06","h11","k01","k05","m01","m02","m04","m09"],360],["Fais 4 minutes de pompes",["p05","p11","u01","u02","u06","u13","u14"],240],["Étire-toi 10 minutes",Object.keys(EX).filter(i=>EX[i].z[0]==="etirement"),600],["Fais 5 minutes de crunchs",["p01","p02","c07","c08","p03","s02","s04","s05","s09"],300],["Fais 3 minutes de burpees",["h09","k02"],180]];
