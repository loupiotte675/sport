// Le parcours : 4 saisons de 4 semaines, 4 séances par semaine (dont le défi).
// Tout est calculé ici : l'utilisateur n'a rien à choisir.
(function () {
  "use strict";

  const SAISONS = [
    { n: 1, nom: "Réveil", sous: "On remet la machine en route, en douceur.", couleur: "#ff7a1a" },
    { n: 2, nom: "Fondations", sous: "Des bases solides : jambes, gainage, souffle.", couleur: "#ff4d4d" },
    { n: 3, nom: "Explosivité", sous: "Plus vite, plus fort, plus de cardio.", couleur: "#ff2e7e" },
    { n: 4, nom: "Athlète", sous: "Le physique propre, ça se voit.", couleur: "#b14dff" },
  ];

  // Circuits par type de séance et par saison (index 0 = saison 1).
  const CIRCUITS = {
    A: [
      ["squat", "pompe-genoux", "fente-arriere", "planche", "burpee", "pont-fessier"],
      ["squat-saute", "pompe-genoux", "fente-arriere", "planche-epaules", "burpee", "pont-fessier", "mountain"],
      ["squat-saute", "pompe", "fente-sautee", "planche-epaules", "burpee", "pont-1-jambe", "inchworm"],
      ["squat-saute", "pompe", "fente-sautee", "burpee", "planche-epaules", "pont-1-jambe", "mountain", "inchworm"],
    ],
    B: [
      ["jumping-jack", "squat", "mountain", "genoux-hauts", "burpee"],
      ["jumping-jack", "squat-saute", "mountain", "patineur", "burpee", "genoux-hauts"],
      ["burpee", "mountain", "patineur", "squat-saute", "genoux-hauts", "jumping-jack"],
      ["burpee", "mountain", "fente-sautee", "patineur", "squat-saute", "genoux-hauts", "jumping-jack"],
    ],
    C: [
      ["planche", "dead-bug", "pont-fessier", "superman", "planche-laterale", "mountain"],
      ["planche-epaules", "dead-bug", "pont-1-jambe", "superman", "planche-laterale", "crunch-velo", "mountain"],
      ["planche-epaules", "dead-bug", "chaise", "superman", "planche-laterale", "crunch-velo", "mountain-croise"],
      ["planche-epaules", "crunch-velo", "chaise", "superman", "planche-laterale", "mountain-croise", "inchworm", "mountain"],
    ],
  };

  const TYPES = {
    A: { nom: "Full body", sous: "Tout le corps, de la tête aux pieds", icone: "corps" },
    B: { nom: "Cardio brûle-graisses", sous: "Ça monte, ça transpire, ça brûle", icone: "feu" },
    C: { nom: "Gainage & dos", sous: "Un ventre solide et un dos protégé", icone: "cible" },
    D: { nom: "Défi de la semaine", sous: "Ton score, à battre plus tard", icone: "trophee" },
  };

  // Un défi par semaine. Les mêmes reviennent plus tard pour mesurer le progrès.
  // type "reps" : chrono qui descend, puis tu notes ton nombre de répétitions.
  // type "temps" : chrono qui monte, tu tiens le plus longtemps possible.
  const DEFIS = [
    { exo: "burpee", type: "reps", duree: 120, titre: "Burpees : 2 minutes", but: "Un maximum de burpees propres en 2 minutes." },
    { exo: "planche", type: "temps", titre: "Planche : le plus longtemps", but: "Tiens la planche le plus longtemps possible, dos bien plat." },
    { exo: "squat", type: "reps", duree: 120, titre: "Squats : 2 minutes", but: "Un maximum de squats complets en 2 minutes." },
    { exo: "mountain", type: "reps", duree: 60, titre: "Mountain climbers : 1 minute", but: "Compte chaque genou qui arrive à la poitrine." },
    { exo: "chaise", type: "temps", titre: "La chaise : le plus longtemps", but: "Dos au mur, cuisses à l'horizontale. Tiens bon." },
    { exo: "pompe", type: "reps", duree: 60, titre: "Pompes : 1 minute", but: "Un maximum de pompes en 1 minute (sur les genoux si besoin)." },
    { exo: "burpee", type: "reps", duree: 180, titre: "Burpees : 3 minutes", but: "3 minutes de burpees. Gère ton rythme !" },
    { exo: "superman", type: "temps", titre: "Superman : le plus longtemps", but: "Bras et jambes décollés, tiens le plus longtemps possible." },
    { exo: "jumping-jack", type: "reps", duree: 120, titre: "Jumping jacks : 2 minutes", but: "Un maximum de jumping jacks en 2 minutes." },
    { exo: "fente-arriere", type: "reps", duree: 120, titre: "Fentes : 2 minutes", but: "Un maximum de fentes (chaque jambe compte) en 2 minutes." },
    { exo: "planche", type: "temps", titre: "Planche : le retour", but: "Même défi qu'en semaine 2. Tu vas voir la différence." },
    { exo: "burpee", type: "reps", duree: 120, titre: "Burpees : le retour", but: "Même défi qu'en semaine 1. Bats ton premier score !" },
    { exo: "mountain", type: "reps", duree: 60, titre: "Mountain climbers : le retour", but: "Même défi qu'en semaine 4. Plus vite, toujours propre." },
    { exo: "chaise", type: "temps", titre: "La chaise : le retour", but: "Même défi qu'en semaine 5. Tes cuisses ont changé." },
    { exo: "squat", type: "reps", duree: 120, titre: "Squats : le retour", but: "Même défi qu'en semaine 3. Bats ton record." },
    { exo: "burpee", type: "reps", duree: 300, titre: "Le grand final : 5 minutes", but: "5 minutes de burpees pour clôturer le parcours. Tu l'as mérité." },
  ];

  const ECHAUFFEMENT = ["marche-genoux", "cercles-bras", "rotation-bassin", "talons-fesses", "fente-rotation", "squat", "jumping-jack"];
  const RETOUR_CALME = ["chat-vache", "enfant", "etir-quadri", "etir-ischios", "etir-fessier", "etir-pecs", "respiration"];
  const FLEMME = ["marche-genoux", "squat", "mountain", "pont-fessier", "planche", "respiration"];
  const FINISHER_DEFI = ["planche", "pont-fessier", "dead-bug"];

  const saisonDe = (semaine) => SAISONS[Math.min(4, Math.ceil(semaine / 4)) - 1];
  const defiDe = (semaine) => DEFIS[(semaine - 1) % DEFIS.length];

  // Intensité : un cran de plus chaque semaine du parcours, corrigé par ton ressenti.
  function intensite(semaine, ajust) {
    const p = Math.max(0, semaine - 1 + ajust);
    return {
      cran: p,
      effort: Math.round(Math.min(45, 25 + 1.6 * p)),
      repos: Math.round(Math.max(15, 30 - 1.2 * p)),
      tours: Math.min(4, 2 + Math.floor(p / 4)),
    };
  }

  // Remplace les exercices avec saut si l'option « sans sauts » est active.
  function adapter(id, sauts) {
    const e = window.EXOS[id];
    if (!sauts && e && e.saut && e.sansSaut) return e.sansSaut;
    return id;
  }

  // Construit la liste des étapes (ce que le minuteur va dérouler).
  function construire(type, semaine, ajust, sauts) {
    const etapes = [];
    const ajoute = (kind, exo, duree, extra) => etapes.push(Object.assign({ kind, exo: adapter(exo, sauts), duree }, extra || {}));
    const it = intensite(semaine, ajust);
    const s = saisonDe(semaine).n;

    if (type === "F") {
      ajoute("prep", FLEMME[0], 5, { bloc: "Mini-séance" });
      FLEMME.forEach((x, i) => ajoute(i === FLEMME.length - 1 ? "calme" : "effort", x, 30, { bloc: "Mini-séance" }));
      return { etapes, it };
    }

    ajoute("prep", ECHAUFFEMENT[0], 8, { bloc: "Échauffement" });
    ECHAUFFEMENT.forEach((x) => ajoute("echauffement", x, 30, { bloc: "Échauffement" }));

    if (type === "D") {
      const d = defiDe(semaine);
      ajoute("repos", d.exo, 20, { bloc: "Défi", annonce: "Prépare-toi pour le défi" });
      ajoute(d.type === "reps" ? "defi-reps" : "defi-temps", d.exo, d.type === "reps" ? d.duree : 0, { bloc: "Défi" });
      ajoute("repos", FINISHER_DEFI[0], 45, { bloc: "Finisher" });
      FINISHER_DEFI.forEach((x, i) => {
        ajoute("effort", x, it.effort, { bloc: "Finisher" });
        if (i < FINISHER_DEFI.length - 1) ajoute("repos", FINISHER_DEFI[i + 1], it.repos, { bloc: "Finisher" });
      });
    } else {
      const circuit = CIRCUITS[type][s - 1];
      // Circuits longs : 3 tours maximum, pour rester autour de 30-35 minutes.
      if (circuit.length >= 7) it.tours = Math.min(it.tours, 3);
      for (let t = 1; t <= it.tours; t++) {
        circuit.forEach((x, i) => {
          if (!(t === 1 && i === 0)) ajoute("repos", x, t > 1 && i === 0 ? Math.max(40, it.repos * 2) : it.repos, { bloc: "Circuit", tour: t, tours: it.tours });
          else ajoute("repos", x, 15, { bloc: "Circuit", tour: t, tours: it.tours, annonce: "Le circuit commence" });
          ajoute("effort", x, it.effort, { bloc: "Circuit", tour: t, tours: it.tours });
        });
      }
    }

    RETOUR_CALME.forEach((x) => ajoute("calme", x, 30, { bloc: "Retour au calme" }));
    return { etapes, it };
  }

  function dureeTotale(etapes) {
    return etapes.reduce((s, e) => s + (e.kind === "defi-temps" ? 60 : e.duree), 0);
  }

  window.PROGRAMME = { SAISONS, TYPES, DEFIS, CIRCUITS, ECHAUFFEMENT, RETOUR_CALME, saisonDe, defiDe, intensite, adapter, construire, dureeTotale };
})();
