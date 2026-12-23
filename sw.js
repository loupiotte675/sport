// À changer à chaque modification de l'appli, sinon le téléphone garde l'ancienne version.
const VERSION="sport-v18";
// À changer seulement si une vidéo déjà en ligne est remplacée sous le même nom.
const VIDEOS="sport-videos-v1";
const ETAT="sport-etat"; // dernier jour de sport, écrit par l'appli pour le rappel du soir
importScripts("data.js"); // donne EX, la liste des exercices
const BASE=["./","data.js","programmes.js","moteur.js","sons.js","app.js","style.css","police.woff2","manifest.webmanifest","icones/icone-192.png"];
const FILMS=Object.keys(EX).flatMap(i=>[`videos/${i}.jpg`,`videos/${i}.mp4`]);

// ne télécharge que ce qui manque : une coupure de réseau se rattrape à l'ouverture suivante
let cours=null;
const films=()=>cours=cours||(async()=>{const c=await caches.open(VIDEOS);for(const f of FILMS)try{if(!await c.match(f))await c.add(f)}catch(e){}cours=null})();

self.addEventListener("install",e=>e.waitUntil(caches.open(VERSION).then(c=>c.addAll(BASE.map(u=>new Request(u,{cache:"reload"})))).then(()=>self.skipWaiting())));
// « sport- » seulement : les autres applis (cuisine, anglais) partagent la même adresse
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(l=>Promise.all(l.filter(k=>k.startsWith("sport-")&&k!==VERSION&&k!==VIDEOS&&k!==ETAT).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(()=>{films()})));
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

// ───────── rappel du soir ─────────
// Entre 20 h et 22 h, une seule fois, et seulement si je n'ai rien fait aujourd'hui.
const PHRASES=["Trois minutes, et ta journée compte.","Même fatigué, trois minutes, ça passe.","Le mode flemme t'attend, pas besoin de te changer.","Trois minutes sur le tapis, et c'est plié."];
const jourIci=()=>{const d=new Date();return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`};
const montrer=()=>self.registration.showNotification("T'as pas fait ton sport !",{body:PHRASES[new Date().getDate()%PHRASES.length],icon:"icones/icone-192.png",badge:"icones/icone-192.png",tag:"rappel",lang:"fr",vibrate:[60,60,60],actions:[{action:"flemme",title:"Mode flemme, 3 min"}]});
async function rappeler(){const c=await caches.open(ETAT),lire=async k=>{const r=await c.match(k);return r?r.text():""},j=jourIci(),h=new Date().getHours();
  if(h<20||h>=22||await lire("dernier-jour")===j||await lire("dernier-rappel")===j)return false;
  await montrer();await c.put("dernier-rappel",new Response(j));return true}
// Chrome exige une notification à chaque envoi : quand il n'y a rien à rappeler, on l'affiche sans bruit et on la retire aussitôt
self.addEventListener("push",e=>e.waitUntil(rappeler().then(async vu=>{if(vu)return;await self.registration.showNotification("Ma séance",{tag:"rien",silent:true});(await self.registration.getNotifications({tag:"rien"})).forEach(n=>n.close())})));
self.addEventListener("periodicsync",e=>{if(e.tag==="rappel")e.waitUntil(rappeler())});
self.addEventListener("message",e=>{if(e.data==="exemple-rappel")e.waitUntil(montrer())});
self.addEventListener("notificationclick",e=>{e.notification.close();const lien=new URL("./#flemme",self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({type:"window"}).then(async l=>{const f=l.find(x=>x.url.startsWith(self.registration.scope));if(!f)return self.clients.openWindow(lien);await f.focus();return f.navigate(lien).catch(()=>self.clients.openWindow(lien))}))});
