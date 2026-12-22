// Les programmes, et ce qu'il faut ménager. Que des textes et des listes : la fabrication est dans moteur.js.
// type = les séances de la semaine, dans l'ordre. semaines = [titre, petite étape, étape si les poignets sont à ménager]
const PROGRAMMES={
remise:{nom:"Remise en forme",img:"c03",but:"me remettre en forme",d:"Tout le corps, à ton rythme.",fixe:true,type:["jambes","ventre","haut","etirement","complet","cardio","etirement"],semaines:[
["Reprendre en douceur","Tiens 20 secondes de gainage sur les avant-bras."],["Prendre le rythme","Fais 10 squats d'affilée, sans te presser."],["Monter d'un cran","Tiens 30 secondes de gainage sur les avant-bras."],["Récupérer et mesurer","Refais 10 squats. C'est plus facile qu'au début ?"]]},
ventre:{nom:"Perdre du ventre",img:"p02",but:"perdre du ventre",d:"Du cardio, tout le corps et des abdos.",note:"Les abdos musclent le ventre, mais c'est bouger tout le corps et bien manger qui le fait diminuer. C'est pour ça qu'il n'y a pas que des abdos ici.",type:["complet","cardio","ventre","jambes","cardioventre"],semaines:[
["Réveiller tout le corps","Tiens 20 secondes de gainage sur les avant-bras."],["Bouger un peu plus","Marche 20 minutes d'un bon pas, le jour que tu veux."],["Un ventre qui se tient","Tiens 30 secondes de gainage sur les avant-bras."],["Semaine légère","Allonge-toi et respire par le ventre, 10 fois."],["Le souffle revient","Fais une séance en pouvant encore parler pendant l'effort."],["La dernière ligne droite","Tiens 45 secondes de gainage sur les avant-bras."]]},
pecs:{nom:"Pecs et bras",img:"u06",but:"des pecs et des bras",d:"Des pompes à ton niveau, le dos et les bras.",type:["haut","complet","haut","ventre","cardio"],semaines:[
["Poser les bases","Fais 5 pompes sur les genoux, bien propres.","Tiens le superman 10 secondes, buste décollé."],["Gagner en contrôle","Fais 8 pompes sur les genoux.","Tiens le superman 15 secondes."],["Un cran au-dessus","Essaie une pompe jusqu'au sol, sur les pieds ou sur les genoux.","Tiens le superman 20 secondes."],["Semaine légère","Croise les mains dans le dos et ouvre la poitrine 30 secondes."],["Plus fort","Fais 10 pompes sur les genoux.","Tiens le superman 25 secondes."],["Voir le chemin parcouru","Compte tes pompes d'affilée, sur les pieds ou sur les genoux.","Tiens le superman 30 secondes."]]},
fessiers:{nom:"Fessiers fermes",img:"f13",but:"des fessiers plus fermes",d:"Ponts, squats et jambes, avec le reste du corps.",type:["fessiers","complet","fessiers","ventre","jambes"],semaines:[
["Sentir les bons muscles","Fais 10 ponts fessiers, en serrant bien en haut."],["Tenir plus longtemps","Tiens le pont fessier 20 secondes."],["Une jambe à la fois","Fais 5 ponts sur une jambe, de chaque côté."],["Semaine légère","Étire tes hanches 30 secondes de chaque côté."],["Un peu plus de travail","Tiens le pont fessier 40 secondes."],["Bien solide","Fais 20 ponts fessiers d'affilée."]]},
dos:{nom:"Dos et cou",img:"n07",but:"un dos et un cou qui vont bien",d:"Relâcher la nuque, renforcer le dos et le ventre.",type:["cou","dosgainage","etirement","cou","complet"],semaines:[
["Relâcher","Tourne la tête des deux côtés, lentement. C'est plus souple ?"],["Se tenir droit","Pendant une journée, lève-toi une fois par heure pour bouger."],["Renforcer","Tiens 20 secondes de gainage sur les avant-bras."],["Semaine légère","Choisis ton étirement préféré et fais-le trois jours de suite."]]},
souffle:{nom:"Du souffle",img:"h01",but:"retrouver du souffle",d:"Du cardio par petites touches, de plus en plus long.",type:["cardio","complet","cardio","jambes","cardioventre"],semaines:[
["Trouver ton rythme","Fais une séance en pouvant encore parler pendant l'effort."],["Tenir plus longtemps","Marche vite 10 minutes, sans pause."],["Accélérer","Marche sur place 1 minute en montant bien les genoux."],["Semaine légère","Après un effort, respire lentement jusqu'à retrouver ton souffle."]]}};
// si le premier choix n'est pas le bon : ce qui s'en rapproche le plus
const VOISIN={remise:"ventre",ventre:"souffle",pecs:"dos",fessiers:"ventre",dos:"remise",souffle:"ventre"};
// à ménager. Les sauts sont coupés à part pour les genoux et les voisins.
const MENAGER={
genoux:{nom:"Mes genoux",d:"Pas de sauts ni de fentes",dit:"sans sauts ni fentes pour tes genoux",sauts:true,non:["c05","f01","f02","f03","f04","e07","e09","c13","c14"]},
dos:{nom:"Mon dos",d:"Pas de grands relevés de jambes",dit:"sans les exercices durs pour le dos",non:["s01","s02","s03","s06","s07","u01","f12"]},
poignets:{nom:"Mes poignets",d:"Gainage sur les avant-bras, pas de pompes",dit:"sans appui sur les mains pour tes poignets",non:["c02","c09","p05","p06","p11","p14","p15","s17","h04","h05","h07","h08","h09","h12","h13","h14","u01","u02","u06","u13","u14","u15","u16","u17","e04","e05","c15"]},
voisins:{nom:"Mes voisins",d:"Pas de sauts",dit:"sans sauts pour tes voisins",sauts:true,non:[]}};
// exercices qui se ressemblent : le premier passe toujours devant
const SEMBLABLES=[["p02","c07","s04"],["u07","p12","c11"],["p13","c10","s16"],["p14","h14"],["p06","s17","h12"],["p01","c08"],["p10","c03"],["n13","e06"],["n06","e01"]];
const POMPES=["u06","p05","p11","u01","u02","u13"],BRAS_ECH=["u03","u04","u05"];
const SAUTS_S2=["h03","h06","h09","h10","h11"],POMPES_S3=["u01","u02"];
