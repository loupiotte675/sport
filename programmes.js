// Les programmes, et ce qu'il faut ménager. Que des textes et des listes : la fabrication est dans moteur.js.
// Options : fixe = toujours toutes ses séances par semaine, cran = un peu plus dur, sansSauts = jamais de saut même s'ils sont permis, avant = exercices à placer en premier, dès que la semaine les permet.
// mois = un programme long, par mois de 4 semaines : [thème, séances de la semaine]. L'effort monte du début à la fin, sans semaine légère.
// type = les séances de la semaine, dans l'ordre. semaines = [titre, petite étape, étape si les poignets sont à ménager]
const PROGRAMMES={
sixmois:{nom:"Mon plan de 6 mois",img:"k05",but:"un vrai changement en 6 mois",d:"Un thème par mois, de plus en plus fort.",note:"Un mois, c'est 4 semaines, et ça monte jusqu'au bout. Garde des jours de repos entre les séances. Si c'est trop, touche « Trop dur » à la fin.",mois:[
["Lancer la machine",["complet","cardioventre","jambes","cardio","ventre"]],
["Gagner du souffle",["cardio","complet","cardioventre","jambes","haut"]],
["Des jambes et des bras solides",["complet","jambes","haut","cardioventre","fessiers"]],
["Un ventre qui tient",["ventre","jambes","cardio","dosgainage","complet"]],
["Passer la vitesse au-dessus",["complet","cardio","jambes","cardioventre","haut"]],
["Le grand final",["cardioventre","jambes","haut","cardio","complet"]]],semaines:[
["Prendre ses marques","Prends une photo de toi, pour comparer plus tard."],["Trouver ton rythme","Marche 20 minutes d'un bon pas, deux fois cette semaine."],["Pousser un peu","Tiens 30 secondes de gainage sur les avant-bras."],["Premier mois bouclé","Reprends la même photo qu'au début."],
["Respirer mieux","Marche vite 15 minutes, sans pause."],["Tenir plus longtemps","Monte des escaliers pendant 3 minutes, à ton rythme."],["Accélérer","Marche sur place 2 minutes en montant bien les genoux."],["Le souffle est là","Fais une séance d'étirements en plus, au calme."],
["Des bases solides","Fais 20 squats d'affilée, bien propres."],["Pousser et tirer","Fais 10 pompes, sur les pieds ou sur les genoux.","Tiens le superman 20 secondes, buste décollé."],["Un cran de plus","Tiens la position du squat 40 secondes."],["La moitié du chemin","Reprends la photo. Trois mois, ça se regarde."],
["Le bon placement","Tiens 40 secondes de gainage, sans creuser le dos."],["Sur les côtés aussi","Tiens 20 secondes de gainage sur chaque côté."],["Tout tenir","Tiens 1 minute de gainage sur les avant-bras."],["Solide au milieu","Choisis ton étirement préféré et fais-le trois jours de suite."],
["Remettre du rythme","Marche vite 30 minutes, sans pause."],["Enchaîner","Fais 30 squats d'affilée, sans te presser."],["Aller chercher plus loin","Essaie une séance de 30 minutes, si tu en fais moins d'habitude."],["Tenir la cadence","Dors une heure de plus, au moins deux nuits."],
["Tout ce que tu as appris","Refais ton gainage le plus long. Combien de temps maintenant ?"],["Garder la qualité","Compte tes pompes d'affilée, sur les pieds ou sur les genoux.","Tiens le superman 30 secondes."],["La dernière montée","Fais 40 squats d'affilée, avec une pause au milieu si besoin."],["Voir le chemin parcouru","Reprends la photo du début et compare."]]},
remise:{nom:"Remise en forme",img:"c03",but:"me remettre en forme",d:"Tout le corps, à ton rythme.",fixe:true,type:["jambes","ventre","haut","etirement","complet","cardio","etirement"],semaines:[
["Reprendre en douceur","Tiens 20 secondes de gainage sur les avant-bras."],["Prendre le rythme","Fais 10 squats d'affilée, sans te presser."],["Monter d'un cran","Tiens 30 secondes de gainage sur les avant-bras."],["Récupérer et mesurer","Refais 10 squats. C'est plus facile qu'au début ?"]]},
ventre:{nom:"Perdre du ventre",img:"p02",but:"perdre du ventre",d:"Du cardio, tout le corps et des abdos.",note:"Les abdos musclent le ventre, mais c'est bouger tout le corps et bien manger qui le fait diminuer. C'est pour ça qu'il n'y a pas que des abdos ici.",type:["complet","cardioventre","jambes","cardio","ventre"],semaines:[
["Réveiller tout le corps","Tiens 20 secondes de gainage sur les avant-bras."],["Bouger un peu plus","Marche 20 minutes d'un bon pas, le jour que tu veux."],["Un ventre qui se tient","Tiens 30 secondes de gainage sur les avant-bras."],["Semaine légère","Allonge-toi et respire par le ventre, 10 fois."],["Le souffle revient","Fais une séance en pouvant encore parler pendant l'effort."],["La dernière ligne droite","Tiens 45 secondes de gainage sur les avant-bras."]]},
pecs:{nom:"Pecs et bras",img:"u06",but:"des pecs et des bras",d:"Des pompes à ton niveau, le dos et les bras.",type:["haut","complet","haut","ventre","cardio"],semaines:[
["Poser les bases","Fais 5 pompes sur les genoux, bien propres.","Tiens le superman 10 secondes, buste décollé."],["Gagner en contrôle","Fais 8 pompes sur les genoux.","Tiens le superman 15 secondes."],["Un cran au-dessus","Essaie une pompe jusqu'au sol, sur les pieds ou sur les genoux.","Tiens le superman 20 secondes."],["Semaine légère","Croise les mains dans le dos et ouvre la poitrine 30 secondes."],["Plus fort","Fais 10 pompes sur les genoux.","Tiens le superman 25 secondes."],["Voir le chemin parcouru","Compte tes pompes d'affilée, sur les pieds ou sur les genoux.","Tiens le superman 30 secondes."]]},
fessiers:{nom:"Fessiers fermes",img:"f13",but:"des fessiers plus fermes",d:"Ponts, squats et jambes, avec le reste du corps.",type:["fessiers","complet","fessiers","ventre","jambes"],semaines:[
["Sentir les bons muscles","Fais 10 ponts fessiers, en serrant bien en haut."],["Tenir plus longtemps","Tiens le pont fessier 20 secondes."],["Une jambe à la fois","Fais 5 ponts sur une jambe, de chaque côté."],["Semaine légère","Étire tes hanches 30 secondes de chaque côté."],["Un peu plus de travail","Tiens le pont fessier 40 secondes."],["Bien solide","Fais 20 ponts fessiers d'affilée."]]},
dos:{nom:"Dos et cou",img:"n07",but:"un dos et un cou qui vont bien",d:"Relâcher la nuque, renforcer le dos et le ventre.",type:["cou","dosgainage","complet","etirement","cou"],semaines:[
["Relâcher","Tourne la tête des deux côtés, lentement. C'est plus souple ?"],["Se tenir droit","Pendant une journée, lève-toi une fois par heure pour bouger."],["Renforcer","Tiens 20 secondes de gainage sur les avant-bras."],["Semaine légère","Choisis ton étirement préféré et fais-le trois jours de suite."]]},
souffle:{nom:"Du souffle",img:"h01",but:"retrouver du souffle",d:"Du cardio par petites touches, de plus en plus long.",type:["cardio","complet","cardio","jambes","cardioventre"],semaines:[
["Trouver ton rythme","Fais une séance en pouvant encore parler pendant l'effort."],["Tenir plus longtemps","Marche vite 10 minutes, sans pause."],["Accélérer","Marche sur place 1 minute en montant bien les genoux."],["Semaine légère","Après un effort, respire lentement jusqu'à retrouver ton souffle."]]},
remise2:{nom:"Remise en forme 2",img:"k01",but:"aller plus loin après la remise en forme",choix:"Passer un cran au-dessus",d:"La suite de « Remise en forme », un cran plus dur.",note:"C'est la suite de « Remise en forme ». Si tu reprends tout juste, commence plutôt par le premier.",cran:1,type:["complet","cardio","jambes","ventre","haut"],semaines:[
["Repartir sur de bonnes bases","Tiens 30 secondes de gainage sur les avant-bras."],["Un peu plus de rythme","Fais 15 squats d'affilée, sans te presser."],["Tenir plus longtemps","Tiens la position du squat 20 secondes, aussi haut que tu veux."],["Semaine légère","Marche 20 minutes tranquillement, le jour que tu veux."],["Un cran plus dur","Tiens 45 secondes de gainage sur les avant-bras."],["Voir le chemin parcouru","Fais 20 squats d'affilée. Pense à ta première séance."]]},
souplesse:{nom:"Souplesse",img:"e02",but:"gagner en souplesse",d:"Étirer les hanches, le dos et le cou, sans forcer.",type:["hanches","cou","etirement","hanches","cou"],semaines:[
["Respirer et relâcher","Penche-toi vers tes pieds, sans forcer, et regarde où arrivent tes mains."],["Ouvrir les hanches","Tiens ton étirement préféré 40 secondes, en soufflant lentement."],["Dérouler le dos","Assis sur une chaise, tourne le buste 5 fois de chaque côté, lentement."],["Mesurer, tout en douceur","Penche-toi de nouveau vers tes pieds. Tes mains vont plus loin ?"]]},
solide:{nom:"Ventre solide",img:"k07",but:"un ventre solide",d:"Gainage et abdos, avec du dos pour équilibrer.",avant:["g01"],type:["ventre","dos","ventre","etirement","complet"],semaines:[
["Trouver la bonne position","Tiens 20 secondes de gainage sur les avant-bras, sans creuser le dos."],["Ajouter du mouvement","Fais 10 crunchs lents, en soufflant quand tu montes."],["Tenir bon","Tiens 40 secondes de gainage sur les avant-bras."],["Récupérer et mesurer","Refais 20 secondes de gainage. C'est plus facile qu'au début ?"]]},
zero:{nom:"Zéro saut",img:"k02",but:"faire du cardio sans sauter",d:"Du cardio sans aucun saut, et sans bruit.",sansSauts:true,avant:["k01","k02","k05","k10"],type:["cardio","jambes","cardio","ventre","complet"],semaines:[
["Bouger sans bruit","Marche sur place 1 minute, en posant les pieds sans bruit."],["Prendre de l'ampleur","Marche vite 10 minutes, en balançant bien les bras."],["Enchaîner","Fais une séance en pouvant encore parler pendant l'effort."],["Semaine légère","Après un effort, respire lentement jusqu'à retrouver ton souffle."]]}};
// si le premier choix n'est pas le bon : ce qui s'en rapproche le plus
const VOISIN={remise:"ventre",ventre:"souffle",pecs:"dos",fessiers:"ventre",dos:"remise",souffle:"ventre",remise2:"remise",souplesse:"dos",solide:"ventre",zero:"souffle",sixmois:"ventre"};
// ce qu'on propose en premier à la fin d'un programme
const SUITE={remise:"remise2"};
// à ménager. Les sauts sont coupés à part pour les genoux et les voisins.
const MENAGER={
genoux:{nom:"Mes genoux",d:"Pas de sauts ni de fentes",dit:"sans sauts ni fentes pour tes genoux",sauts:true,non:["c05","f01","f02","f03","f04","e07","e09","c13","c14","m07","m08"]},
dos:{nom:"Mon dos",d:"Pas de grands relevés de jambes",dit:"sans les exercices durs pour le dos",non:["s01","s02","s03","s06","s07","u01","f12","k06","k07","k11","m14","m15","m16","m17"]},
poignets:{nom:"Mes poignets",d:"Gainage sur les avant-bras, pas de pompes",dit:"sans appui sur les mains pour tes poignets",non:["c02","c09","p05","p06","p11","p14","p15","s17","h04","h05","h07","h08","h09","h12","h13","h14","u01","u02","u06","u13","u14","u15","u16","u17","e04","e05","c15","k02","k03","k04","k09","k10","k11","m10","m11","g01","g04","g05"]},
voisins:{nom:"Mes voisins",d:"Pas de sauts",dit:"sans sauts pour tes voisins",sauts:true,non:[]}};
// exercices qui se ressemblent : le premier passe toujours devant
const SEMBLABLES=[["p02","c07","s04"],["u07","p12","c11"],["p13","c10","s16"],["p14","h14"],["p06","s17","h12"],["p01","c08"],["p10","c03"],["n13","e06"],["n06","e01"],["k07","p04"],["k09","k08"],["f12","m14"],["f11","m16"],["f06","m09"]];
// ce qui fatigue la même chose : [exercices de suite au maximum (un « deux côtés » compte pour un), liste]
const FAMILLES={
appuis:[2,["c02","c09","c10","p05","p06","p07","p11","p13","p14","p15","s10","s11","s12","s13","s14","s15","s16","s17","h04","h05","h07","h08","h09","h12","h13","h14","u01","u02","u06","u13","u14","u15","u16","u17","k02","k03","k04","k08","k09","k10","k11","m10","m11","g01","g02","g03","g04","g05"]],
abdos:[3,["c07","c08","p01","p02","p03","p04","s01","s02","s03","s04","s05","s06","s07","s08","s09","k06","k07"]],
surleventre:[2,["c11","p12","u07","u08","u09","f11","f12","m14","m15","m16","m17"]],
ponts:[2,["f13","f14","f15","f16","f17","f18","m12","m13"]],
debout:[3,["c03","c04","c05","c12","p08","p09","p10","f01","f02","f03","f04","f05","f06","h03","h06","h11","k01","k05","m01","m02","m03","m04","m05","m06","m07","m08","m09"]]};
const POMPES=["u06","p05","p11","u01","u02","u13"],BRAS_ECH=["u03","u04","u05"];
const SAUTS_S2=["h03","h06","h09","h10","h11","m03","g02"],DURS_S3=["u01","u02","k11","m10","m11","g01","g04","g05"];
// un programme par mois a les séances de son premier mois comme base
for(const p of Object.values(PROGRAMMES))if(p.mois)p.type=p.mois[0][1];
