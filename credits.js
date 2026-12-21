// Vidéos de démonstration : vraies vidéos de sportifs, libres de droits.
// Mettre le fichier dans videos/ avec le nom indiqué. S'il manque, l'appli affiche
// une fiche propre à la place (nom, muscles, conseils) : rien ne casse.
// Plusieurs exercices peuvent partager la même vidéo (ex. variante sans saut).
window.MEDIAS = {
  burpee: { src: "videos/burpee.mp4", auteur: "Taco Fleur", source: "Wikimedia Commons, « Burpee.webm »", licence: "CC BY-SA" },
  // Vidéo de Kira (squats) : dès que videos/squat.mp4 est dans le dépôt, enlever les // de la
  // ligne suivante et ajouter video: "squat" à l'exercice « squat » dans exercices.js.
  // squat: { src: "videos/squat.mp4", auteur: "Kira", source: "Vidéo libre de droits", licence: "Libre de droits" },
};

// Photos des exercices (quand il n'y a pas de vidéo) : 2 vraies photos par mouvement,
// position de départ et d'arrivée, qui alternent pour montrer le geste.
// Base libre « free-exercise-db » (domaine public). Le champ `photo` de exercices.js donne le dossier.
window.PHOTOS = {
  base: "https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/",
  auteur: "free-exercise-db",
  licence: "Domaine public",
};
