(function () {
  "use strict";

  const app = document.getElementById("app");
  const EX = window.EXOS;
  const P = window.PROGRAMME;
  const MEDIAS = window.MEDIAS || {};
  const PHOTOS = window.PHOTOS || {};

  /* ================= Outils ================= */
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const lire = (cle, defaut) => { try { const v = JSON.parse(localStorage.getItem(cle)); return v == null ? defaut : v; } catch (e) { return defaut; } };
  const ecrire = (cle, v) => localStorage.setItem(cle, JSON.stringify(v));
  const $ = (sel, el) => (el || document).querySelector(sel);
  const $$ = (sel, el) => Array.from((el || document).querySelectorAll(sel));
  const vibrer = (motif) => { if (etat.vibration && navigator.vibrate) navigator.vibrate(motif); };
  const mmss = (s) => { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); };
  const minutes = (s) => Math.max(1, Math.round(s / 60));

  const I = {
    retour: '<svg viewBox="0 0 24 24"><path d="M15 18l-6-6 6-6"/></svg>',
    fermer: '<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    chevron: '<svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
    reglages: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    play: '<svg viewBox="0 0 24 24" class="plein"><path d="M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5z"/></svg>',
    pause: '<svg viewBox="0 0 24 24" class="plein"><rect x="6" y="4" width="4.5" height="16" rx="1.2"/><rect x="13.5" y="4" width="4.5" height="16" rx="1.2"/></svg>',
    suivant: '<svg viewBox="0 0 24 24"><path d="M5 5l9 7-9 7zM19 5v14"/></svg>',
    precedent: '<svg viewBox="0 0 24 24"><path d="M19 5l-9 7 9 7zM5 5v14"/></svg>',
    son: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    muet: '<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/></svg>',
    feu: '<svg viewBox="0 0 24 24"><path d="M12 22c4 0 7-2.7 7-6.8 0-3.6-2.4-5.6-3.6-8.7-.3 2-1.3 3.2-2.4 3.7C13.4 6.6 11.5 3.6 9 2c.3 3.4-1.4 5.6-2.8 7.6C5 11.3 5 12.6 5 15.2 5 19.3 8 22 12 22z"/></svg>',
    eclair: '<svg viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
    trophee: '<svg viewBox="0 0 24 24"><path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>',
    corps: '<svg viewBox="0 0 24 24"><circle cx="12" cy="4.5" r="2"/><path d="M5 9l7 1 7-1M12 10v5M12 15l-3 6M12 15l3 6"/></svg>',
    cible: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
    chrono: '<svg viewBox="0 0 24 24"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2.5M9.5 2h5"/></svg>',
    check: '<svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L20 7"/></svg>',
    canape: '<svg viewBox="0 0 24 24"><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2"/></svg>',
    graphe: '<svg viewBox="0 0 24 24"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    carte: '<svg viewBox="0 0 24 24"><path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/></svg>',
    accueil: '<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7M5 9.5V20h5v-6h4v6h5V9.5"/></svg>',
    mouvement: '<svg viewBox="0 0 24 24"><circle cx="14" cy="4" r="2"/><path d="M6 21l3-6 3 2v4M8 11l3-4 4 2 3 3M11 7l1 6"/></svg>',
  };

  /* ================= Date et heure (celles du téléphone) ================= */
  const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
  const JOURS = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
  const cleJour = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  const depuisCle = (k) => { const [a, m, j] = k.split("-").map(Number); return new Date(a, m - 1, j); };
  const aujourdhui = () => cleJour(new Date());
  const decaler = (k, n) => { const d = depuisCle(k); d.setDate(d.getDate() + n); return cleJour(d); };
  const lundiDe = (k) => { const d = depuisCle(k); const j = (d.getDay() + 6) % 7; d.setDate(d.getDate() - j); return cleJour(d); };
  const dateLongue = (k) => { const d = depuisCle(k); return JOURS[d.getDay()] + " " + d.getDate() + " " + MOIS[d.getMonth()]; };
  const heureCourte = () => { const d = new Date(); return String(d.getHours()).padStart(2, "0") + "h" + String(d.getMinutes()).padStart(2, "0"); };
  function salut() {
    const h = new Date().getHours();
    if (h < 5) return "Encore debout ?";
    if (h < 12) return "Bonjour";
    if (h < 18) return "Bon après-midi";
    return "Bonsoir";
  }

  /* ================= État ================= */
  const DEFAUT = {
    debut: null, semaine: 1, lundi: null, faites: [], ajust: 0,
    sauts: true, son: true, vibration: true, voix: true,
    historique: [], defis: {}, meilleureChaine: 0, poids: [],
  };
  let etat = Object.assign({}, DEFAUT, lire("sport", {}));
  const sauver = () => ecrire("sport", etat);

  // Nouvelle semaine du calendrier : on avance dans le parcours si au moins 2 séances
  // ont été faites. Sinon on reste sur la même semaine, sans reproche.
  function majSemaine() {
    const lundi = lundiDe(aujourdhui());
    if (!etat.debut) { etat.debut = aujourdhui(); etat.lundi = lundi; sauver(); return null; }
    if (etat.lundi === lundi) return null;
    const avance = etat.faites.length >= 2;
    if (avance) etat.semaine += 1;
    etat.faites = [];
    etat.lundi = lundi;
    sauver();
    return avance ? "avance" : "reste";
  }
  let messageSemaine = majSemaine();

  const joursActifs = () => new Set(etat.historique.map((h) => h.date));
  const faitAujourdhui = () => etat.historique.some((h) => h.date === aujourdhui() && !h.flemme);
  const bougeAujourdhui = () => etat.historique.some((h) => h.date === aujourdhui());

  // Chaîne de jours : un jour de repos isolé ne la casse pas (2 jours vides d'affilée, si).
  function chaine() {
    const actifs = joursActifs();
    if (!actifs.size) return 0;
    let k = aujourdhui(), n = 0, vide = 0;
    if (!actifs.has(k)) k = decaler(k, -1);
    const premier = [...actifs].sort()[0];
    while (k >= premier) {
      if (actifs.has(k)) { n++; vide = 0; } else if (++vide >= 2) break;
      k = decaler(k, -1);
    }
    return n;
  }

  function seanceDuJour() {
    const prochaine = ["A", "B", "C", "D"].find((t) => !etat.faites.includes(t));
    return prochaine || "bonus";
  }

  const media = (id) => { const e = EX[id]; return e && e.video && MEDIAS[e.video] ? MEDIAS[e.video] : null; };
  const aVisuel = (id) => !!(media(id) || (EX[id] && EX[id].photo && PHOTOS.base));

  /* ================= Petits composants ================= */
  function toast(txt) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = txt;
    document.body.appendChild(t);
    requestAnimationFrame(() => t.classList.add("vu"));
    setTimeout(() => { t.classList.remove("vu"); setTimeout(() => t.remove(), 300); }, 2200);
  }

  function entete(titre, sous, retour) {
    return `<header class="entete">
      ${retour ? `<a class="bouton-rond" href="${retour}" aria-label="Retour">${I.retour}</a>` : ""}
      <div class="entete-txt"><h1>${titre}</h1>${sous ? `<p>${sous}</p>` : ""}</div>
      ${retour ? "" : `<a class="bouton-rond" href="#/reglages" aria-label="Réglages">${I.reglages}</a>`}
    </header>`;
  }

  // Visuel d'un exercice : vraie vidéo si disponible, sinon fiche typographique soignée.
  function visuel(id, opts) {
    opts = opts || {};
    const e = EX[id];
    const m = media(id);
    const fiche = opts.conseils
      ? `<div class="fiche-visuel gestes ${e.type || "effort"}">
        <span class="fv-muscles">${(e.muscles || []).slice(0, 3).map(esc).join(" · ")}</span>
        <ol>${e.conseils.map((c) => `<li>${esc(c)}</li>`).join("")}</ol>
      </div>`
      : `<div class="fiche-visuel ${e.type || "effort"}">
        <span class="fv-muscles">${(e.muscles || []).slice(0, 2).map(esc).join(" · ")}</span>
        <span class="fv-nom">${esc(e.nom)}</span>
        ${e.saut ? `<span class="fv-tag">Avec sauts</span>` : ""}
      </div>`;
    if (!m && e.photo && PHOTOS.base) {
      // 2 photos (départ / arrivée) qui alternent : on voit le geste. Cartes : photo d'arrivée fixe.
      const src = (n) => esc(PHOTOS.base + e.photo + "/" + n + ".jpg");
      return `<div class="visuel a-photo${opts.auto === false ? " fixe" : ""}">
      ${fiche}
      <img src="${src(0)}" alt="" loading="lazy" decoding="async" onerror="this.remove()" onload="this.classList.add('pret')">
      <img class="arrivee" src="${src(1)}" alt="${esc(e.nom)}" loading="lazy" decoding="async" onerror="this.remove()" onload="this.classList.add('pret')">
      ${opts.credit !== false ? `<span class="credit-video">Photo ${esc(PHOTOS.auteur)} · ${esc(PHOTOS.licence)}</span>` : ""}
    </div>`;
    }
    if (!m) return `<div class="visuel">${fiche}</div>`;
    return `<div class="visuel a-video">
      ${fiche}
      <video src="${esc(m.src)}" muted loop playsinline ${opts.auto === false ? 'preload="metadata"' : "autoplay"} onerror="this.remove()" onloadeddata="this.classList.add('pret')"></video>
      ${opts.credit !== false ? `<span class="credit-video">${esc(m.auteur)} · ${esc(m.licence)}</span>` : ""}
    </div>`;
  }

  /* ================= Accueil ================= */
  function accueil() {
    const sem = etat.semaine;
    const saison = P.saisonDe(sem);
    const semDansSaison = ((sem - 1) % 4) + 1;
    const type = seanceDuJour();
    const fait = faitAujourdhui();
    const ch = chaine();
    const defi = P.defiDe(sem);
    const t = type === "bonus" ? "B" : type;
    const { etapes } = P.construire(t, sem, etat.ajust, etat.sauts);
    const duree = P.dureeTotale(etapes);
    const circuit = [...new Set(etapes.filter((e) => e.kind === "effort" || e.kind.startsWith("defi")).map((e) => e.exo))];

    let titreHero, sousHero, bouton, etiquette;
    if (fait && type !== "bonus") {
      etiquette = "C'est fait pour aujourd'hui";
      titreHero = "Bien joué !";
      sousHero = `Prochaine séance : <b>${P.TYPES[type].nom}</b>. Repose-toi, ou fais-la si tu as la pêche.`;
      bouton = "Faire la suivante quand même";
    } else if (type === "bonus") {
      etiquette = "Semaine bouclée";
      titreHero = "Séance bonus";
      sousHero = "Tes 4 séances sont faites. Celle-ci est en plus, rien d'obligatoire.";
      bouton = "Lancer le bonus";
    } else {
      etiquette = `Séance ${etat.faites.length + 1} sur 4 cette semaine`;
      titreHero = P.TYPES[type].nom;
      sousHero = type === "D" ? esc(defi.titre) : P.TYPES[type].sous;
      bouton = "C'est parti";
    }

    const lundi = lundiDe(aujourdhui());
    const actifs = joursActifs();
    const semaineJours = Array.from({ length: 7 }, (_, i) => {
      const k = decaler(lundi, i);
      const d = depuisCle(k);
      return `<div class="jour ${actifs.has(k) ? "actif" : ""} ${k === aujourdhui() ? "auj" : ""} ${k > aujourdhui() ? "futur" : ""}">
        <span>${JOURS[d.getDay()].slice(0, 1).toUpperCase()}</span><i>${actifs.has(k) ? I.check : d.getDate()}</i></div>`;
    }).join("");

    const msgSemaine = messageSemaine === "avance"
      ? `<div class="bandeau">${I.eclair}<span>Nouvelle semaine : un cran plus dur. Tu progresses !</span></div>`
      : messageSemaine === "reste"
        ? `<div class="bandeau doux">${I.canape}<span>Semaine calme ? Aucun souci. On reprend là où tu en étais.</span></div>`
        : "";

    const rec = recordDefi(defi);

    app.innerHTML = `
      <header class="entete accueil-entete">
        <div class="entete-txt"><p class="date">${dateLongue(aujourdhui()).replace(/^./, (c) => c.toUpperCase())}</p><h1>${salut()}</h1></div>
        <a class="bouton-rond" href="#/reglages" aria-label="Réglages">${I.reglages}</a>
      </header>
      ${msgSemaine}
      <section class="hero ${fait && type !== "bonus" ? "fait" : ""}" style="--saison:${saison.couleur}">
        <div class="hero-haut">
          <span class="pastille">Saison ${saison.n} · ${saison.nom}</span>
          <span class="pastille sombre">Semaine ${semDansSaison}/4</span>
        </div>
        <p class="hero-etiquette">${etiquette}</p>
        <h2 class="hero-titre">${titreHero}</h2>
        <p class="hero-sous">${sousHero}</p>
        <div class="hero-infos">
          <span>${I.chrono}${minutes(duree)} min</span>
          <span>${I.feu}${circuit.length} exercices</span>
          <span class="${etat.sauts ? "" : "vert"}">${etat.sauts ? "Avec sauts" : "Sans sauts"}</span>
        </div>
        <div class="hero-chips">${circuit.slice(0, 6).map((x) => `<span>${esc(EX[x].nom)}</span>`).join("")}</div>
        <a class="gros-bouton blanc" href="#/seance/${t}">${bouton}${I.chevron}</a>
      </section>

      <a class="carte-flemme" href="#/seance/F">
        <div class="cf-icone">${I.canape}</div>
        <div><b>Mode flemme</b><span>3 minutes chrono. La chaîne continue.</span></div>
        <i>${I.chevron}</i>
      </a>

      <section class="tuiles">
        <div class="tuile chaine"><span class="t-ico">${I.feu}</span><b>${ch}</b><span>jour${ch > 1 ? "s" : ""} de chaîne</span></div>
        <div class="tuile"><span class="t-ico">${I.check}</span><b>${etat.historique.filter((h) => !h.flemme).length}</b><span>séances faites</span></div>
        <div class="tuile"><span class="t-ico">${I.chrono}</span><b>${Math.round(etat.historique.reduce((s, h) => s + h.duree, 0) / 60)}</b><span>minutes au total</span></div>
      </section>

      <section class="bloc">
        <div class="titre-bloc"><h3>Ma semaine</h3><span>${etat.faites.length}/4 séances</span></div>
        <div class="semaine-jours">${semaineJours}</div>
        <div class="semaine-seances">${["A", "B", "C", "D"].map((x) => `<span class="${etat.faites.includes(x) ? "ok" : ""} ${x === type && !etat.faites.includes(x) ? "next" : ""}">${etat.faites.includes(x) ? I.check : I[P.TYPES[x].icone]}${P.TYPES[x].nom.split(" ")[0]}</span>`).join("")}</div>
      </section>

      <a class="carte-defi" href="#/seance/D">
        <div class="cd-haut"><span class="pastille or">${I.trophee}Défi de la semaine</span>${etat.faites.includes("D") ? `<span class="pastille sombre">${I.check}Relevé</span>` : ""}</div>
        <h3>${esc(defi.titre)}</h3>
        <p>${esc(defi.but)}</p>
        ${rec ? `<div class="cd-record">Ton record : <b>${formatScore(defi, rec.score)}</b></div>` : `<div class="cd-record">Pas encore de score : à toi de poser la barre.</div>`}
      </a>
      ${bougeAujourdhui() || fait ? "" : `<p class="note-douce">Pas le temps ? Le mode flemme suffit. Un jour sans, c'est pas grave : un seul jour de repos ne casse pas ta chaîne.</p>`}
    `;
    messageSemaine = null;
  }

  /* ================= Défis : scores ================= */
  const cleDefi = (d) => d.exo + "-" + d.type + (d.duree || "") + (etat.sauts ? "" : "-ss");
  function recordDefi(d) {
    const l = etat.defis[cleDefi(d)] || [];
    if (!l.length) return null;
    return l.reduce((a, b) => (b.score > a.score ? b : a));
  }
  const formatScore = (d, s) => (d.type === "temps" ? mmss(s) : s + " rép.");

  /* ================= Aperçu d'une séance ================= */
  function apercu(type) {
    const sem = etat.semaine;
    const { etapes, it } = P.construire(type, sem, etat.ajust, etat.sauts);
    const duree = P.dureeTotale(etapes);
    const titre = type === "F" ? "Mode flemme" : P.TYPES[type].nom;
    const sous = type === "F" ? "3 minutes, sans échauffement compliqué. L'important, c'est de bouger." : type === "D" ? P.defiDe(sem).titre : P.TYPES[type].sous;

    const blocs = [];
    etapes.forEach((e) => {
      if (e.kind === "prep" || e.kind === "repos") return;
      let b = blocs[blocs.length - 1];
      if (!b || b.nom !== e.bloc) { b = { nom: e.bloc, items: [] }; blocs.push(b); }
      if (e.bloc === "Circuit" && e.tour > 1) return;
      b.items.push(e);
    });

    const ligneExo = (e, n) => `<a class="ligne-exo" href="#/mouvement/${e.exo}">
        <div class="le-vis ${aVisuel(e.exo) ? "" : "num " + (EX[e.exo].type || e.kind)}">${aVisuel(e.exo) ? visuel(e.exo, { credit: false, auto: false }) : `<span>${String(n + 1).padStart(2, "0")}</span>`}</div>
        <div class="le-txt"><b>${esc(EX[e.exo].nom)}</b><span>${e.kind === "defi-temps" ? "Le plus longtemps possible" : e.kind === "defi-reps" ? "Max de répétitions · " + mmss(e.duree) : e.duree + " s"}${EX[e.exo].cote ? " · les 2 côtés" : ""}</span></div>
        <i>${I.chevron}</i></a>`;

    app.innerHTML = `
      ${entete(titre, esc(sous), "#/")}
      <section class="resume">
        <div><b>${minutes(duree)}</b><span>minutes</span></div>
        ${type === "F" || type === "D" ? "" : `<div><b>${it.tours}</b><span>tours</span></div><div><b>${it.effort}s</b><span>effort</span></div><div><b>${it.repos}s</b><span>récup</span></div>`}
      </section>
      <section class="bloc">
        <button class="interrupteur ${etat.sauts ? "" : "on"}" id="sauts">
          <span><b>Sans sauts</b><small>${etat.sauts ? "Chaque saut sera remplacé par une version douce" : "Activé : aucun saut dans la séance"}</small></span><i></i>
        </button>
      </section>
      ${blocs.map((b) => `<section class="bloc">
        <div class="titre-bloc"><h3>${esc(b.nom)}</h3><span>${b.nom === "Circuit" ? "× " + it.tours + " tours" : ""}</span></div>
        <div class="liste-exos">${b.items.map(ligneExo).join("")}</div></section>`).join("")}
      <div class="barre-bas"><button class="gros-bouton" id="go">${I.play}Démarrer · ${minutes(duree)} min</button></div>
    `;
    $("#sauts").onclick = () => { etat.sauts = !etat.sauts; sauver(); vibrer(15); garderPosition(() => apercu(type)); };
    $("#go").onclick = () => lecteur(type);
  }

  /* ================= Fiche d'un mouvement ================= */
  function fiche(id) {
    const e = EX[id];
    if (!e) return (location.hash = "#/mouvements");
    const alt = e.sansSaut ? EX[e.sansSaut] : null;
    const avec = Object.keys(EX).find((k) => EX[k].sansSaut === id);
    app.innerHTML = `
      ${entete(esc(e.nom), (e.muscles || []).map(esc).join(" · "), history.length > 1 ? "javascript:history.back()" : "#/mouvements")}
      <section class="fiche-media">${visuel(id)}</section>
      <section class="bloc">
        <div class="titre-bloc"><h3>Les bons gestes</h3></div>
        <ol class="conseils">${e.conseils.map((c) => `<li>${esc(c)}</li>`).join("")}</ol>
        <div class="erreur"><b>L'erreur à éviter</b><p>${esc(e.erreur)}</p></div>
        ${alt ? `<a class="lien-alt" href="#/mouvement/${e.sansSaut}"><span>Version sans saut</span><b>${esc(alt.nom)}</b>${I.chevron}</a>` : ""}
        ${avec ? `<a class="lien-alt" href="#/mouvement/${avec}"><span>Version avec sauts</span><b>${esc(EX[avec].nom)}</b>${I.chevron}</a>` : ""}
      </section>`;
  }

  /* ================= Bibliothèque de mouvements ================= */
  function mouvements() {
    const groupes = [
      ["Cardio", ["burpee", "burpee-pas", "mountain", "mountain-croise", "jumping-jack", "step-jack", "genoux-hauts", "marche-genoux", "patineur", "inchworm"]],
      ["Jambes & fessiers", ["squat", "squat-saute", "squat-pointes", "squat-sumo", "fente-arriere", "fente-sautee", "fente-croisee", "chaise", "pont-fessier", "pont-1-jambe"]],
      ["Haut du corps", ["pompe", "pompe-genoux", "planche-epaules"]],
      ["Gainage", ["planche", "planche-laterale", "dead-bug", "superman", "crunch-velo"]],
      ["Échauffement", ["cercles-bras", "rotation-bassin", "talons-fesses", "fente-rotation"]],
      ["Retour au calme", ["chat-vache", "enfant", "etir-quadri", "etir-ischios", "etir-fessier", "etir-pecs", "cobra", "respiration"]],
    ];
    app.innerHTML = `
      ${entete("Mouvements", "Chaque geste expliqué : posture et erreur à éviter")}
      ${groupes.map(([g, ids]) => `<section class="bloc">
        <div class="titre-bloc"><h3>${g}</h3><span>${ids.length}</span></div>
        <div class="grille-exos">${ids.map((id) => `<a class="carte-exo" href="#/mouvement/${id}">${visuel(id, { credit: false, auto: false })}<b>${esc(EX[id].nom)}</b></a>`).join("")}</div>
      </section>`).join("")}`;
  }

  /* ================= Parcours ================= */
  function parcours() {
    const sem = etat.semaine;
    const saisonCourante = P.saisonDe(sem).n;
    const it = P.intensite(sem, etat.ajust);
    app.innerHTML = `
      ${entete("Parcours", "4 saisons, un défi chaque semaine")}
      <section class="bloc">
        <div class="carte-info">
          <p>Chaque semaine : <b>Full body</b>, <b>Cardio</b>, <b>Gainage</b> et le <b>Défi</b>. Dans l'ordre que tu veux, l'appli te donne toujours la suivante.</p>
          <p>Dès que tu fais au moins 2 séances dans la semaine, le lundi suivant passe un cran au-dessus. Sinon, on garde le même niveau.</p>
          <div class="intensite"><span>Intensité actuelle</span><b>Niveau ${it.cran + 1}</b><small>${it.effort} s d'effort · ${it.repos} s de récup · ${it.tours} tours</small></div>
        </div>
      </section>
      ${P.SAISONS.map((s) => {
        const etatS = s.n < saisonCourante ? "passee" : s.n === saisonCourante ? "courante" : "avenir";
        const semaines = [1, 2, 3, 4].map((w) => {
          const n = (s.n - 1) * 4 + w;
          const d = P.defiDe(n);
          const r = recordDefi(d);
          const statut = n < sem ? "passee" : n === sem ? "courante" : "avenir";
          return `<div class="sem ${statut}">
            <span class="sem-n">S${w}</span>
            <div><b>${esc(d.titre)}</b><small>${statut === "courante" ? etat.faites.length + "/4 séances cette semaine" : statut === "passee" ? (r ? "Record : " + formatScore(d, r.score) : "Semaine passée") : "À venir"}</small></div>
            ${statut === "passee" ? `<i class="ok">${I.check}</i>` : statut === "courante" ? `<i class="live"></i>` : ""}
          </div>`;
        }).join("");
        return `<section class="saison ${etatS}" style="--saison:${s.couleur}">
          <div class="saison-haut"><span class="saison-n">${s.n}</span><div><h3>${s.nom}</h3><p>${s.sous}</p></div></div>
          ${etatS !== "avenir" ? `<div class="semaines">${semaines}</div>` : `<p class="saison-avenir">Se débloque en semaine ${(s.n - 1) * 4 + 1}</p>`}
        </section>`;
      }).join("")}
      ${sem > 16 ? `<section class="bloc"><div class="carte-info"><p><b>Parcours terminé, bravo !</b> Tu es en saison Athlète « plus » : les défis reviennent pour battre tes records, et l'intensité continue de monter doucement.</p></div></section>` : ""}
    `;
  }

  /* ================= Progrès ================= */
  function progres() {
    const h = etat.historique;
    const seances = h.filter((x) => !x.flemme);
    const totalMin = Math.round(h.reduce((s, x) => s + x.duree, 0) / 60);
    const ch = chaine();
    if (ch > (etat.meilleureChaine || 0)) { etat.meilleureChaine = ch; sauver(); }

    // 8 dernières semaines : minutes par semaine
    const lundi = lundiDe(aujourdhui());
    const semaines = Array.from({ length: 8 }, (_, i) => {
      const deb = decaler(lundi, -7 * (7 - i));
      const fin = decaler(deb, 6);
      const min = Math.round(h.filter((x) => x.date >= deb && x.date <= fin).reduce((s, x) => s + x.duree, 0) / 60);
      return { deb, min };
    });
    const max = Math.max(30, ...semaines.map((s) => s.min));
    const W = 320, H = 150, bw = 26, gap = (W - 8 * bw) / 7;
    const barres = semaines.map((s, i) => {
      const bh = s.min ? Math.max(6, (s.min / max) * (H - 30)) : 3;
      const x = i * (bw + gap), y = H - 20 - bh;
      const d = depuisCle(s.deb);
      return `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="6" class="${i === 7 ? "cur" : ""} ${s.min ? "" : "vide"}"/>
        ${s.min ? `<text x="${x + bw / 2}" y="${y - 6}" class="val">${s.min}</text>` : ""}
        <text x="${x + bw / 2}" y="${H - 4}" class="lab">${d.getDate()}/${d.getMonth() + 1}</text>`;
    }).join("");

    // Calendrier des 5 dernières semaines
    const actifs = joursActifs();
    const debutCal = decaler(lundi, -28);
    const cal = Array.from({ length: 35 }, (_, i) => {
      const k = decaler(debutCal, i);
      return `<i class="${actifs.has(k) ? "a" : ""} ${k === aujourdhui() ? "auj" : ""} ${k > aujourdhui() ? "f" : ""}" title="${k}"></i>`;
    }).join("");

    // Défis : premier score et meilleur score
    const defisFaits = P.DEFIS.filter((d, i, arr) => arr.findIndex((x) => cleDefi(x) === cleDefi(d)) === i)
      .map((d) => ({ d, l: etat.defis[cleDefi(d)] || [] })).filter((x) => x.l.length);

    const it = P.intensite(etat.semaine, etat.ajust);
    app.innerHTML = `
      ${entete("Progrès", seances.length ? "Chaque séance compte" : "Tes progrès s'afficheront ici")}
      <section class="tuiles quatre">
        <div class="tuile chaine"><span class="t-ico">${I.feu}</span><b>${ch}</b><span>chaîne actuelle</span></div>
        <div class="tuile"><span class="t-ico">${I.trophee}</span><b>${Math.max(ch, etat.meilleureChaine || 0)}</b><span>meilleure chaîne</span></div>
        <div class="tuile"><span class="t-ico">${I.check}</span><b>${seances.length}</b><span>séances</span></div>
        <div class="tuile"><span class="t-ico">${I.chrono}</span><b>${totalMin}</b><span>minutes</span></div>
      </section>
      <section class="bloc">
        <div class="titre-bloc"><h3>Minutes par semaine</h3></div>
        <div class="carte-graphe"><svg viewBox="-4 -4 ${W + 8} ${H + 8}" class="graphe">${barres}</svg>${h.length ? "" : `<div class="graphe-vide">Ta première séance va remplir ce graphique.</div>`}</div>
      </section>
      <section class="bloc">
        <div class="titre-bloc"><h3>Les 5 dernières semaines</h3><span>${(() => { const n = [...actifs].filter((k) => k >= debutCal).length; return n + " jour" + (n > 1 ? "s" : "") + " actif" + (n > 1 ? "s" : ""); })()}</span></div>
        <div class="calendrier"><div class="cal-tete">${["L", "M", "M", "J", "V", "S", "D"].map((j) => `<span>${j}</span>`).join("")}</div><div class="cal-grille">${cal}</div></div>
      </section>
      <section class="bloc">
        <div class="titre-bloc"><h3>Mon poids</h3><span>${resumePoids()}</span></div>
        <div class="carte-graphe poids">${courbePoids()}
          <form class="poids-form" id="poids-form"><input id="poids-n" type="number" inputmode="decimal" step="0.1" min="30" max="250" placeholder="Poids du jour (kg)" required><button type="submit">Noter</button></form>
        </div>
      </section>
      <section class="bloc">
        <div class="titre-bloc"><h3>Mes défis</h3></div>
        ${defisFaits.length ? `<div class="liste-defis">${defisFaits.map(({ d, l }) => {
          const prem = l[0], best = l.reduce((a, b) => (b.score > a.score ? b : a));
          const gain = best.score - prem.score;
          return `<div class="ligne-defi"><div><b>${esc(EX[P.adapter(d.exo, !cleDefi(d).endsWith("-ss"))].nom)}</b><small>${d.type === "temps" ? "Tenir le plus longtemps" : "Max en " + mmss(d.duree)}</small></div>
            <div class="ld-score"><b>${formatScore(d, best.score)}</b>${l.length > 1 && gain > 0 ? `<small class="plus">+${d.type === "temps" ? gain + " s" : gain} depuis le début</small>` : `<small>${l.length} essai${l.length > 1 ? "s" : ""}</small>`}</div></div>`;
        }).join("")}</div>` : `<div class="carte-info"><p>Ton premier défi t'attend cette semaine. Les mêmes reviennent plus tard : tu verras noir sur blanc ce que tu as gagné.</p></div>`}
      </section>
      <section class="bloc">
        <div class="titre-bloc"><h3>Intensité</h3></div>
        <div class="carte-info"><div class="intensite"><span>Ton niveau actuel</span><b>Niveau ${it.cran + 1}</b><small>${it.effort} s d'effort · ${it.repos} s de récup · ${it.tours} tours. L'appli ajuste selon ton ressenti en fin de séance.</small></div></div>
      </section>
      ${h.length ? `<section class="bloc"><div class="titre-bloc"><h3>Dernières séances</h3></div>
        <div class="liste-histo">${h.slice(-8).reverse().map((x) => `<div class="ligne-histo"><span class="lh-ico ${x.flemme ? "flemme" : ""}">${x.flemme ? I.canape : I[P.TYPES[x.type] ? P.TYPES[x.type].icone : "corps"]}</span>
          <div><b>${x.flemme ? "Mode flemme" : P.TYPES[x.type].nom}</b><small>${dateLongue(x.date)} · ${x.heure}</small></div><span class="lh-min">${minutes(x.duree)} min</span></div>`).join("")}</div></section>` : ""}
    `;
    brancherPoids();
  }

  /* ================= Poids ================= */
  const kg = (v) => v.toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " kg";
  const poidsTries = () => [...(etat.poids || [])].sort((a, b) => a.date.localeCompare(b.date));
  function resumePoids() {
    const p = poidsTries();
    if (!p.length) return "";
    const d = p[p.length - 1].kg - p[0].kg;
    return kg(p[p.length - 1].kg) + (p.length > 1 && d ? ` · ${d > 0 ? "+" : "−"}${kg(Math.abs(d))}` : "");
  }
  function courbePoids() {
    const p = poidsTries();
    if (p.length < 2) return `<div class="poids-vide">${p.length ? "Note ton poids une autre fois pour voir la courbe." : "Une fois par semaine suffit, le matin à jeun. Ici, pas de jugement : juste ta courbe."}</div>`;
    const W = 320, H = 140, g = 28;
    const t = (x) => depuisCle(x.date).getTime();
    const t0 = t(p[0]), t1 = Math.max(t0 + 1, t(p[p.length - 1]));
    const v = p.map((x) => x.kg), lo = Math.floor(Math.min(...v) - 1), hi = Math.ceil(Math.max(...v) + 1);
    const X = (x) => g + ((t(x) - t0) / (t1 - t0)) * (W - g - 8);
    const Y = (k) => 8 + (1 - (k - lo) / (hi - lo)) * (H - 30);
    const pts = p.map((x) => `${X(x).toFixed(1)},${Y(x.kg).toFixed(1)}`).join(" ");
    const lab = (x) => { const d = depuisCle(x.date); return d.getDate() + "/" + (d.getMonth() + 1); };
    return `<svg viewBox="0 0 ${W} ${H}" class="graphe courbe">
      <defs><linearGradient id="gp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c6ff3d" stop-opacity=".32"/><stop offset="1" stop-color="#c6ff3d" stop-opacity="0"/></linearGradient></defs>
      <line x1="${g}" x2="${W - 8}" y1="${Y(hi)}" y2="${Y(hi)}"/><line x1="${g}" x2="${W - 8}" y1="${Y(lo)}" y2="${Y(lo)}"/>
      <text x="0" y="${Y(hi) + 4}" class="lab g">${hi}</text><text x="0" y="${Y(lo) + 4}" class="lab g">${lo}</text>
      <polygon points="${X(p[0])},${Y(lo)} ${pts} ${X(p[p.length - 1])},${Y(lo)}" fill="url(#gp)"/>
      <polyline points="${pts}"/>
      ${p.map((x) => `<circle cx="${X(x).toFixed(1)}" cy="${Y(x.kg).toFixed(1)}" r="3.5"/>`).join("")}
      <text x="${g}" y="${H - 4}" class="lab g">${lab(p[0])}</text><text x="${W - 8}" y="${H - 4}" class="lab d">${lab(p[p.length - 1])}</text>
    </svg>`;
  }
  function brancherPoids() {
    const f = $("#poids-form"); if (!f) return;
    f.onsubmit = (ev) => {
      ev.preventDefault();
      const v = parseFloat(String($("#poids-n").value).replace(",", "."));
      if (!(v >= 30 && v <= 250)) return toast("Un poids entre 30 et 250 kg");
      etat.poids = etat.poids || [];
      const k = aujourdhui(), deja = etat.poids.find((x) => x.date === k);
      if (deja) deja.kg = v; else etat.poids.push({ date: k, kg: v });
      sauver(); toast("Poids noté ✓"); progres();
    };
  }

  /* ================= Réglages ================= */
  function reglages() {
    const inter = (id, titre, sous, on) => `<button class="interrupteur ${on ? "on" : ""}" data-cle="${id}"><span><b>${titre}</b><small>${sous}</small></span><i></i></button>`;
    app.innerHTML = `
      ${entete("Réglages", "", "#/")}
      <section class="bloc pile">
        ${inter("sansSauts", "Sans sauts", "Remplace burpees, jumping jacks… par une version sans saut", !etat.sauts)}
        ${inter("son", "Sons", "Bips aux changements et 3-2-1 avant la fin", etat.son)}
        ${inter("voix", "Voix du coach", "Annonce l'exercice et la récup à voix haute", etat.voix)}
        ${inter("vibration", "Vibrations", "Le téléphone vibre à chaque changement", etat.vibration)}
      </section>
      <section class="bloc pile">
        <div class="titre-bloc"><h3>Mes données</h3></div>
        <p class="petit">Tout reste dans ton téléphone. Fais une sauvegarde pour la garder ou la passer sur un autre appareil.</p>
        <button class="bouton-ligne" id="sauve">Sauvegarder mes données</button>
        <label class="bouton-ligne">Récupérer une sauvegarde<input type="file" accept="application/json,.json" id="restaure" hidden></label>
        <button class="bouton-ligne danger" id="reset">Recommencer le parcours à zéro</button>
      </section>
      <section class="bloc pile">
        <div class="titre-bloc"><h3>Crédits</h3></div>
        <p class="petit">${Object.values(MEDIAS).map((m) => `Vidéo ${esc(m.src.split("/").pop())} : ${esc(m.auteur)} (${esc(m.licence)})`).join("<br>")}<br>Photos des exercices : ${esc(PHOTOS.auteur || "")} (${esc(PHOTOS.licence || "")})<br>Polices : Inter et Barlow Condensed (SIL Open Font License).<br>Zéro pub, aucun compte, aucun pistage.</p>
      </section>`;
    $$(".interrupteur").forEach((b) => (b.onclick = () => {
      const k = b.dataset.cle;
      if (k === "sansSauts") etat.sauts = !etat.sauts; else etat[k] = !etat[k];
      sauver(); vibrer(15);
      b.classList.toggle("on");
    }));
    $("#sauve").onclick = sauvegarder;
    $("#restaure").onchange = (e) => e.target.files[0] && restaurer(e.target.files[0]);
    $("#reset").onclick = () => {
      if (!confirm("Repartir de la saison 1, semaine 1 ? Ton historique sera effacé.")) return;
      const garde = { sauts: etat.sauts, son: etat.son, voix: etat.voix, vibration: etat.vibration, poids: etat.poids };
      etat = Object.assign({}, DEFAUT, garde, { historique: [], defis: {}, faites: [] });
      sauver(); majSemaine(); toast("Nouveau départ ✓"); location.hash = "#/";
    };
  }

  async function sauvegarder() {
    const data = { appli: "sport", version: 1, date: new Date().toISOString(), etat };
    const nom = `sport-sauvegarde-${aujourdhui()}.json`;
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: "application/json" });
    const fichier = new File([blob], nom, { type: "application/json" });
    try {
      if (navigator.canShare && navigator.canShare({ files: [fichier] })) { await navigator.share({ files: [fichier], title: "Sauvegarde Sport" }); toast("Sauvegarde prête ✓"); return; }
    } catch (e) { if (e && e.name === "AbortError") return; }
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = nom;
    document.body.appendChild(a); a.click(); a.remove();
    toast("Sauvegarde téléchargée ✓");
  }
  function restaurer(f) {
    const r = new FileReader();
    r.onload = () => {
      try {
        const d = JSON.parse(r.result);
        if (d.appli !== "sport" || !d.etat) throw new Error();
        if (!confirm(`Remplacer tes données par la sauvegarde du ${new Date(d.date).toLocaleDateString("fr-FR")} ?`)) return;
        etat = Object.assign({}, DEFAUT, d.etat); sauver(); majSemaine(); toast("Données récupérées ✓"); reglages();
      } catch (e) { alert("Ce fichier n'est pas une sauvegarde de l'appli Sport."); }
    };
    r.readAsText(f);
  }

  /* ================= Son, voix, écran allumé ================= */
  let audio = null;
  function bip(freq, dur, vol) {
    if (!etat.son) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === "suspended") audio.resume();
      const o = audio.createOscillator(), g = audio.createGain();
      o.type = "sine"; o.frequency.value = freq;
      const t = audio.currentTime;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(vol || 0.5, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + dur + 0.02);
    } catch (e) {}
  }
  const bipCourt = () => bip(880, 0.12, 0.4);
  const bipGo = () => { bip(1320, 0.35, 0.6); };
  const bipRepos = () => { bip(660, 0.25, 0.5); setTimeout(() => bip(520, 0.3, 0.5), 180); };
  let voixFr = null;
  function parler(txt) {
    if (!etat.voix || !("speechSynthesis" in window)) return;
    try {
      if (!voixFr) voixFr = speechSynthesis.getVoices().find((v) => v.lang && v.lang.startsWith("fr")) || null;
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(txt);
      u.lang = "fr-FR"; u.rate = 1.05; if (voixFr) u.voice = voixFr;
      speechSynthesis.speak(u);
    } catch (e) {}
  }
  if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => (voixFr = null);
  let verrou = null;
  async function ecranAllume(oui) {
    try {
      if (oui && "wakeLock" in navigator && !verrou) { verrou = await navigator.wakeLock.request("screen"); verrou.addEventListener("release", () => (verrou = null)); }
      if (!oui && verrou) { await verrou.release(); verrou = null; }
    } catch (e) {}
  }

  /* ================= Minuteur plein écran ================= */
  let L = null; // séance en cours

  const PHASES = {
    prep: { lib: "Prépare-toi", cls: "prep" },
    echauffement: { lib: "Échauffement", cls: "echauf" },
    effort: { lib: "Effort", cls: "effort" },
    repos: { lib: "Récup", cls: "repos" },
    calme: { lib: "Retour au calme", cls: "calme" },
    "defi-reps": { lib: "Défi", cls: "defi" },
    "defi-temps": { lib: "Défi", cls: "defi" },
  };

  function lecteur(type) {
    const { etapes } = P.construire(type, etat.semaine, etat.ajust, etat.sauts);
    L = { type, etapes, i: 0, debut: 0, pause: null, dernierSec: null, mi: false, score: null, fini: false, tempsEffort: 0, demarre: Date.now() };
    bip(1, 0.01, 0.0001); // débloque le son (geste de l'utilisateur)
    ecranAllume(true);
    const el = document.createElement("div");
    el.id = "lecteur";
    el.innerHTML = `
      <div class="lc-fond"></div>
      <header class="lc-haut">
        <button class="lc-rond" id="lc-quitter" aria-label="Arrêter">${I.fermer}</button>
        <div class="lc-bloc"><span id="lc-bloc"></span><small id="lc-pos"></small></div>
        <button class="lc-rond" id="lc-son" aria-label="Son">${etat.son ? I.son : I.muet}</button>
      </header>
      <div class="lc-progress"><i id="lc-prog"></i></div>
      <div class="lc-media" id="lc-media"></div>
      <div class="lc-centre">
        <span class="lc-phase" id="lc-phase"></span>
        <h2 class="lc-nom" id="lc-nom"></h2>
        <div class="lc-temps" id="lc-temps">0</div>
        <div class="lc-barre"><i id="lc-barre"></i></div>
        <p class="lc-conseil" id="lc-conseil"></p>
      </div>
      <div class="lc-suivant" id="lc-suivant"></div>
      <div class="lc-ctrl">
        <button class="lc-btn" id="lc-prec" aria-label="Précédent">${I.precedent}</button>
        <button class="lc-btn grand" id="lc-pause" aria-label="Pause">${I.pause}</button>
        <button class="lc-btn" id="lc-suiv" aria-label="Suivant">${I.suivant}</button>
      </div>
      <button class="lc-stop" id="lc-stop" hidden>J'arrête là</button>`;
    document.body.appendChild(el);
    document.body.classList.add("en-seance");
    requestAnimationFrame(() => el.classList.add("ouvert"));
    history.pushState({ lecteur: 1 }, "");

    $("#lc-quitter").onclick = quitterSeance;
    $("#lc-son").onclick = () => { etat.son = !etat.son; sauver(); $("#lc-son").innerHTML = etat.son ? I.son : I.muet; };
    $("#lc-pause").onclick = basculerPause;
    $("#lc-suiv").onclick = () => allerA(L.i + 1);
    $("#lc-prec").onclick = () => allerA(Math.max(0, L.i - (Date.now() - L.debut < 2500 ? 1 : 0)));
    $("#lc-stop").onclick = () => finirDefiTemps();
    allerA(0);
    boucle();
  }

  function basculerPause() {
    if (!L) return;
    if (L.pause) { L.debut += Date.now() - L.pause; L.pause = null; $("#lecteur").classList.remove("en-pause"); const v = $("#lc-media video"); if (v) v.play().catch(() => {}); }
    else { L.pause = Date.now(); $("#lecteur").classList.add("en-pause"); const v = $("#lc-media video"); if (v) v.pause(); speechSynthesis && speechSynthesis.cancel(); }
    $("#lc-pause").innerHTML = L.pause ? I.play : I.pause;
    vibrer(20);
  }

  function allerA(i) {
    if (!L) return;
    const prec = L.etapes[L.i];
    if (prec && prec.kind === "effort" && i > L.i) L.tempsEffort += Math.min(prec.duree, (Date.now() - L.debut) / 1000);
    if (i >= L.etapes.length) return terminer();
    L.i = i; L.debut = Date.now(); L.dernierSec = null; L.mi = false;
    if (L.pause) { L.pause = Date.now(); }
    afficherEtape(true);
  }

  function afficherEtape(changement) {
    const e = L.etapes[L.i];
    const ex = EX[e.exo];
    const ph = PHASES[e.kind];
    const lc = $("#lecteur");
    lc.dataset.phase = ph.cls;
    const montrer = e.kind === "repos" || e.kind === "prep";
    $("#lc-phase").textContent = e.kind === "repos" ? (e.annonce || "Récup") : e.kind === "prep" ? "Prépare-toi" : ph.lib;
    $("#lc-nom").innerHTML = (montrer ? `<small>À suivre</small>` : "") + esc(ex.nom);
    $("#lc-bloc").textContent = e.bloc + (e.tour ? ` · Tour ${e.tour}/${e.tours}` : "");
    const nbEx = L.etapes.filter((x) => x.kind !== "repos" && x.kind !== "prep").length;
    const pos = L.etapes.slice(0, L.i + 1).filter((x) => x.kind !== "repos" && x.kind !== "prep").length;
    $("#lc-pos").textContent = `${Math.max(1, pos + (montrer ? 1 : 0))} / ${nbEx}`;
    $("#lc-prog").style.width = (L.i / L.etapes.length) * 100 + "%";
    $("#lc-conseil").innerHTML = e.kind === "defi-reps" ? "Compte tes répétitions dans ta tête !" : e.kind === "defi-temps" ? "Tiens bon, propre jusqu'au bout." : montrer ? "Respire à fond, secoue les bras." : `<b>À éviter :</b> ${esc(ex.erreur)}`;
    $("#lc-stop").hidden = e.kind !== "defi-temps";
    $(".lc-ctrl").classList.toggle("cache", e.kind === "defi-temps");

    // exercice suivant
    let j = L.i + 1;
    while (j < L.etapes.length && L.etapes[j].kind === "repos") j++;
    if (montrer) { j++; while (j < L.etapes.length && L.etapes[j].kind === "repos") j++; }
    const suiv = L.etapes[j];
    $("#lc-suivant").innerHTML = suiv ? `<span>Ensuite</span><b>${esc(EX[suiv.exo].nom)}</b>` : `<span>Ensuite</span><b>C'est la fin !</b>`;

    // média
    const m = $("#lc-media");
    if (m.dataset.exo !== e.exo) {
      m.dataset.exo = e.exo;
      m.innerHTML = visuel(e.exo, { credit: true, conseils: true });
      m.classList.remove("entre"); void m.offsetWidth; m.classList.add("entre");
    }
    const v = $("video", m); if (v && L.pause) v.pause();

    if (changement) {
      $("#lc-temps").classList.remove("pulse"); void $("#lc-temps").offsetWidth; $("#lc-temps").classList.add("pulse");
      if (e.kind === "effort" || e.kind === "defi-reps" || e.kind === "defi-temps") { bipGo(); vibrer([0, 250, 80, 250]); parler(e.kind === "effort" ? `${ex.nom}, ${e.duree} secondes` : `Défi. ${ex.nom}. C'est parti !`); }
      else if (e.kind === "repos") { bipRepos(); vibrer(200); parler(`${e.annonce ? e.annonce + "." : "Récupère."} Ensuite : ${ex.nom}`); }
      else if (e.kind === "prep") { parler(L.type === "F" ? "Mode flemme. Trois minutes, on y va." : "C'est parti. On commence par s'échauffer."); }
      else { bipCourt(); vibrer(120); parler(ex.nom); }
    }
  }

  function boucle() {
    if (!L || L.fini) return;
    const e = L.etapes[L.i];
    const maintenant = L.pause || Date.now();
    const ecoule = (maintenant - L.debut) / 1000;
    if (e.kind === "defi-temps") {
      const s = Math.floor(ecoule);
      if (s !== L.dernierSec) { L.dernierSec = s; $("#lc-temps").textContent = mmss(s); if (s > 0 && s % 15 === 0) bipCourt(); }
      $("#lc-barre").style.width = "100%";
    } else {
      const reste = e.duree - ecoule;
      const s = Math.ceil(reste);
      if (s !== L.dernierSec) {
        L.dernierSec = s;
        $("#lc-temps").textContent = e.duree >= 90 ? mmss(Math.max(0, s)) : Math.max(0, s);
        if (s <= 3 && s >= 1 && !L.pause) { bipCourt(); vibrer(40); }
      }
      $("#lc-barre").style.width = Math.max(0, Math.min(100, (reste / e.duree) * 100)) + "%";
      if (EX[e.exo].cote && !L.mi && ecoule >= e.duree / 2 && (e.kind === "effort" || e.kind === "calme" || e.kind === "echauffement")) {
        L.mi = true; bip(990, 0.2, 0.5); vibrer([0, 120, 60, 120]); parler("Change de côté");
        $("#lc-conseil").textContent = "Change de côté !";
      }
      if (reste <= 0 && !L.pause) {
        if (e.kind === "defi-reps") return demanderScore();
        allerA(L.i + 1);
      }
    }
    requestAnimationFrame(boucle);
  }

  function finirDefiTemps() {
    const s = Math.floor((Date.now() - L.debut) / 1000);
    enregistrerDefi(s);
    bipRepos(); vibrer(300);
    toast(`Score : ${mmss(s)} ✓`);
    allerA(L.i + 1);
  }

  function enregistrerDefi(score) {
    const d = P.defiDe(etat.semaine);
    const cle = cleDefi(d);
    const avant = recordDefi(d);
    (etat.defis[cle] = etat.defis[cle] || []).push({ date: aujourdhui(), score, semaine: etat.semaine });
    sauver();
    L.score = { d, score, record: !avant || score > avant.score, avant: avant ? avant.score : null };
  }

  function demanderScore() {
    L.pause = Date.now();
    bipRepos(); vibrer([0, 300, 100, 300]); parler("Stop ! Combien en as-tu fait ?");
    const d = P.defiDe(etat.semaine);
    const rec = recordDefi(d);
    let n = rec ? rec.score : 20;
    const o = document.createElement("div");
    o.className = "lc-score";
    o.innerHTML = `<div class="sc-carte"><span class="lc-phase">Stop !</span><h2>Combien de répétitions ?</h2>
      <div class="sc-val"><button data-d="-5">−5</button><button data-d="-1">−1</button><input id="sc-n" type="number" inputmode="numeric" value="${n}"><button data-d="1">+1</button><button data-d="5">+5</button></div>
      ${rec ? `<p>Ton record : <b>${rec.score}</b></p>` : `<p>Premier essai : ce score sera ta référence.</p>`}
      <button class="gros-bouton" id="sc-ok">Valider mon score</button></div>`;
    $("#lecteur").appendChild(o);
    const inp = $("#sc-n", o);
    $$("[data-d]", o).forEach((b) => (b.onclick = () => { inp.value = Math.max(0, (parseInt(inp.value, 10) || 0) + Number(b.dataset.d)); vibrer(10); }));
    $("#sc-ok", o).onclick = () => {
      enregistrerDefi(Math.max(0, parseInt(inp.value, 10) || 0));
      o.remove(); L.pause = null; allerA(L.i + 1); requestAnimationFrame(boucle);
    };
  }

  function fermerLecteur() {
    const el = $("#lecteur");
    ecranAllume(false);
    if ("speechSynthesis" in window) speechSynthesis.cancel();
    document.body.classList.remove("en-seance");
    if (el) { el.classList.remove("ouvert"); setTimeout(() => el.remove(), 250); }
    L = null;
  }

  function quitterSeance() {
    if (!L) return;
    const efforts = L.etapes.filter((e) => e.kind === "effort" || e.kind.startsWith("defi"));
    const faits = L.etapes.slice(0, L.i).filter((e) => e.kind === "effort" || e.kind.startsWith("defi")).length;
    const compte = efforts.length && faits / efforts.length >= 0.6;
    const msg = compte ? "Arrêter ici ? Tu as fait l'essentiel : la séance compte." : "Arrêter la séance ? Pas grave, tu reprendras demain.";
    if (!L.pause) basculerPause();
    if (!confirm(msg)) { basculerPause(); return; }
    if (compte) { terminer(); return; }
    fermerLecteur();
    if (history.state && history.state.lecteur) history.back();
  }

  function terminer() {
    if (!L || L.fini) return;
    L.fini = true;
    const duree = Math.round((Date.now() - L.demarre) / 1000);
    const flemme = L.type === "F";
    const type = L.type;
    const entree = { date: aujourdhui(), heure: heureCourte(), type: flemme ? "F" : type, semaine: etat.semaine, duree: Math.max(60, duree), flemme };
    etat.historique.push(entree);
    if (!flemme && ["A", "B", "C", "D"].includes(type) && !etat.faites.includes(type)) etat.faites.push(type);
    const ch = chaine();
    if (ch > (etat.meilleureChaine || 0)) etat.meilleureChaine = ch;
    sauver();
    ecranAllume(false);
    bip(784, 0.15, 0.5); setTimeout(() => bip(988, 0.15, 0.5), 150); setTimeout(() => bip(1319, 0.4, 0.6), 300);
    vibrer([0, 100, 60, 100, 60, 300]);
    parler(flemme ? "Bravo, la chaîne continue !" : "Séance terminée. Bravo !");

    const sc = L.score;
    const lc = $("#lecteur");
    lc.dataset.phase = "fin";
    lc.innerHTML = `
      <div class="lc-fond"></div>
      <div class="confettis">${Array.from({ length: 28 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.12}s;--r:${(i * 53) % 360}deg;--c:${["#ff7a1a", "#c6ff3d", "#2fd5c8", "#ffffff", "#ff3d7f"][i % 5]}"></i>`).join("")}</div>
      <div class="fin">
        <div class="fin-check">${I.check}</div>
        <h2>${flemme ? "Chaîne sauvée !" : "Séance terminée !"}</h2>
        <p>${flemme ? "3 minutes, c'est 3 minutes de plus que rien. Bravo." : "Un pas de plus vers ton meilleur physique."}</p>
        <div class="fin-stats">
          <div><b>${minutes(entree.duree)}</b><span>minute${minutes(entree.duree) > 1 ? "s" : ""}</span></div>
          <div><b>${ch}</b><span>jour${ch > 1 ? "s" : ""} de chaîne</span></div>
          <div><b>${etat.historique.filter((h) => !h.flemme).length}</b><span>séance${etat.historique.filter((h) => !h.flemme).length > 1 ? "s" : ""}</span></div>
        </div>
        ${sc ? `<div class="fin-defi ${sc.record ? "record" : ""}">${I.trophee}<div><b>${sc.record ? (sc.avant == null ? "Premier score posé !" : "Nouveau record !") : "Score enregistré"}</b><span>${formatScore(sc.d, sc.score)}${sc.avant != null ? " · avant : " + formatScore(sc.d, sc.avant) : ""}</span></div></div>` : ""}
        ${flemme ? "" : `<h3>C'était comment ?</h3>
        <div class="ressenti">
          <button data-r="-1"><b>Trop dur</b><span>On allège</span></button>
          <button data-r="0" class="mid"><b>Parfait</b><span>On continue</span></button>
          <button data-r="1"><b>Trop facile</b><span>On corse</span></button>
        </div>`}
        <button class="gros-bouton blanc" id="fin-ok"${flemme ? "" : " hidden"}>Terminer</button>
      </div>`;
    $$(".ressenti button", lc).forEach((b) => (b.onclick = () => {
      const r = Number(b.dataset.r);
      etat.ajust = Math.max(-3, Math.min(6, etat.ajust + r * (r < 0 ? 1.5 : 1)));
      entree.ressenti = r; sauver(); vibrer(20);
      $$(".ressenti button", lc).forEach((x) => x.classList.toggle("choisi", x === b));
      toast(r < 0 ? "Noté : la prochaine sera plus douce" : r > 0 ? "Noté : on monte d'un cran" : "Parfait, on garde ce rythme");
      $("#fin-ok", lc).hidden = false;
    }));
    $("#fin-ok", lc).onclick = () => { fermerLecteur(); if (history.state && history.state.lecteur) history.back(); else route(); };
  }

  // Bouton retour d'Android pendant la séance : on demande avant de quitter.
  window.addEventListener("popstate", () => {
    if (!L) return;
    if (L.fini) { fermerLecteur(); route(); return; }
    history.pushState({ lecteur: 1 }, "");
    quitterSeance();
  });
  document.addEventListener("visibilitychange", () => { if (L && !L.fini && document.visibilityState === "visible") ecranAllume(true); });

  /* ================= Navigation ================= */
  function garderPosition(f) { const y = scrollY; f(); scrollTo(0, y); }
  function route() {
    if (L) return;
    const h = location.hash.replace(/^#\/?/, "");
    const [page, arg] = h.split("/");
    const onglet = { "": "accueil", seance: "accueil", parcours: "parcours", mouvements: "mouvements", mouvement: "mouvements", progres: "progres", reglages: "" }[page || ""];
    $$("#tabbar a").forEach((a) => a.classList.toggle("actif", a.dataset.tab === onglet));
    document.body.classList.toggle("sans-tabbar", page === "seance");
    if (page === "seance" && ["A", "B", "C", "D", "F"].includes(arg)) apercu(arg);
    else if (page === "mouvements") mouvements();
    else if (page === "mouvement") fiche(arg);
    else if (page === "parcours") parcours();
    else if (page === "progres") progres();
    else if (page === "reglages") reglages();
    else accueil();
    app.classList.remove("entree"); void app.offsetWidth; app.classList.add("entree");
    scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  // Si l'appli reste ouverte d'un jour à l'autre, la date se met à jour en revenant dessus.
  let jourAffiche = aujourdhui();
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && !L && jourAffiche !== aujourdhui()) { jourAffiche = aujourdhui(); messageSemaine = majSemaine(); route(); }
  });
  route();

  if ("serviceWorker" in navigator && location.protocol !== "file:") navigator.serviceWorker.register("sw.js").catch(() => {});
})();
