// À changer à chaque modification de l'appli, sinon le téléphone garde l'ancienne version.
const VERSION="sport-v15";
// À changer seulement si une vidéo déjà en ligne est remplacée sous le même nom.
const VIDEOS="sport-videos-v1";
importScripts("data.js"); // donne EX, la liste des exercices
const BASE=["./","data.js","programmes.js","moteur.js","sons.js","app.js","style.css","police.woff2","manifest.webmanifest","icones/icone-192.png"];
const FILMS=Object.keys(EX).flatMap(i=>[`videos/${i}.jpg`,`videos/${i}.mp4`]);

// ne télécharge que ce qui manque : une coupure de réseau se rattrape à l'ouverture suivante
let cours=null;
const films=()=>cours=cours||(async()=>{const c=await caches.open(VIDEOS);for(const f of FILMS)try{if(!await c.match(f))await c.add(f)}catch(e){}cours=null})();

self.addEventListener("install",e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
// « sport- » seulement : les autres applis (cuisine, anglais) partagent la même adresse
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith("sport-")&&k!==VERSION&&k!==VIDEOS).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>{films()})));
self.addEventListener("message",e=>{if(e.data==="videos")e.waitUntil(films())});

// Chrome demande les vidéos par morceaux
async function morceau(rep,range){const b=await rep.blob(),m=/bytes=(\d*)-(\d*)/.exec(range),t=b.size;
  const d=m[1]?+m[1]:Math.max(0,t-+m[2]),f=m[1]&&m[2]?Math.min(+m[2],t-1):t-1;
  if(d>=t)return new Response(null,{status:416,headers:{"Content-Range":`bytes */${t}`}});
  return new Response(b.slice(d,f+1),{status:206,headers:{"Content-Type":"video/mp4","Accept-Ranges":"bytes","Content-Length":f-d+1,"Content-Range":`bytes ${d}-${f}/${t}`}})}
self.addEventListener("fetch",e=>{const q=e.request,u=new URL(q.url);if(q.method!=="GET"||u.origin!==location.origin)return;
  e.respondWith((async()=>{
    const film=u.pathname.includes("/videos/"),c=await caches.open(film?VIDEOS:VERSION);
    const r=await c.match(q.mode==="navigate"?"./":u.href,{ignoreSearch:true});
    if(!r)return fetch(q);
    const g=q.headers.get("range");return g&&film?morceau(r,g):r})())});
