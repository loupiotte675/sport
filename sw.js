// Hors ligne : tout le code est mis en cache à l'installation ;
// les vidéos au fur et à mesure qu'on les regarde (cache séparé, gardé d'une version à l'autre).
// Change VERSION à chaque mise à jour de l'appli pour que le téléphone la récupère.
const VERSION = "sport-v1";
const VIDEOS = "sport-videos";
const FICHIERS = [
  "./", "index.html", "style.css",
  "exercices.js", "credits.js", "programme.js", "app.js",
  "manifest.webmanifest",
  "fonts/barlow-600.woff2", "fonts/barlow-800.woff2", "fonts/inter.woff2",
  "icones/icone-180.png", "icones/icone-192.png", "icones/icone-512.png", "icones/icone-maskable-512.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.filter((k) => k !== VERSION && k !== VIDEOS).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  // Vidéos : le navigateur demande des morceaux (Range). On garde le fichier entier en cache
  // et on renvoie le morceau demandé, pour que ça marche aussi hors ligne.
  if (url.pathname.includes("/videos/")) { e.respondWith(video(e.request)); return; }
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then((r) => r || fetch(e.request).then((rep) => {
      if (rep.ok) { const copie = rep.clone(); caches.open(VERSION).then((c) => c.put(e.request, copie)); }
      return rep;
    }))
  );
});

async function video(req) {
  const cache = await caches.open(VIDEOS);
  let rep = await cache.match(req.url);
  if (!rep) {
    try {
      rep = await fetch(req.url);
      if (!rep.ok) return rep;
      await cache.put(req.url, rep.clone());
    } catch (err) { return new Response("", { status: 504 }); }
  }
  const range = req.headers.get("range");
  if (!range) return rep;
  const buf = await rep.arrayBuffer();
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  const debut = m && m[1] ? Number(m[1]) : 0;
  const fin = m && m[2] ? Number(m[2]) : buf.byteLength - 1;
  return new Response(buf.slice(debut, fin + 1), {
    status: 206,
    headers: { "Content-Type": rep.headers.get("Content-Type") || "video/mp4", "Content-Range": `bytes ${debut}-${fin}/${buf.byteLength}`, "Content-Length": String(fin - debut + 1), "Accept-Ranges": "bytes" },
  });
}
