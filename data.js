// AJOUTER UN EXERCICE : une ligne ci-dessous + videos/<id>.mp4 + videos/<id>.jpg, puis changer VERSION dans sw.js.
// En attente de vidéos, donc pas encore affichés : burpee complet, chevilles, cou, banane (hollow hold).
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
p15|Position de l'ours|ventre haut|À quatre pattes, mains sous les épaules.|Décolle les genoux de quelques centimètres et tiens.|Monter les fesses. Le dos reste plat.|`;
const EX={};BRUT.split("\n").forEach(l=>{const[id,nom,z,a,b,c,o=""]=l.split("|");EX[id]={id,nom,z:z.split(" "),a,b,c,saut:/^s/.test(o),dyn:/^s?d$/.test(o),paire:(o.match(/x:(\w+)/)||[])[1],second:o==="y"}});
const ZONES={complet:{nom:"Corps entier",img:"c02",d:"Un peu de tout, idéal pour reprendre"},jambes:{nom:"Jambes et fessiers",img:"p09",d:"Squats, fentes croisées"},ventre:{nom:"Ventre",img:"p02",d:"Crunchs, planches, gainage"},haut:{nom:"Pecs, bras et dos",img:"p05",d:"Pompes sur les genoux, superman"},cardio:{nom:"Cardio",img:"c01",d:"Pour transpirer sans matériel"},etirement:{nom:"Étirements",img:"e08",d:"Souplesse et retour au calme"}};
// 4 semaines, 7 séances chacune. La 4e et la 7e sont légères.
const SEMAINE=["jambes","ventre","haut","etirement","complet","cardio","etirement"];
const DEFIS=[["Tiens 5 minutes de gainage",["c10","p13","p14","p15","p06"],300,"min"],["Fais 6 minutes de squats",["c03","c04","p08","p09","p10","c12"],360,"min"],["Fais 4 minutes de pompes",["p05","p11"],240,"min"],["Étire-toi 10 minutes",Object.keys(EX).filter(i=>EX[i].z[0]==="etirement"),600,"min"],["Fais 5 minutes de crunchs",["p01","p02","c07","c08","p03"],300,"min"]];
