(()=>{
const $=(s,r=document)=>r.querySelector(s),app=$("#app"),nav=$("nav"),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const I={ret:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',haut:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',bas:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',av:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'};
// données gardées dans le téléphone
const CLE="ma-seance",DEF={fait:[],plan:0,duree:15,sauts:true,non:[],perso:[],niveau:0,sons:true,son:"cloche",volume:"fort",repos:"auto",prog:"remise",progs:null,q:null,doux:false};let D={...DEF},garde=true;
try{D={...DEF,...JSON.parse(localStorage.getItem(CLE)||"{}")}}catch(e){garde=false}
// l'ancien programme de 28 séances devient « Remise en forme », au même endroit
function migrer(){if(!Sons.NOMS[D.son])D.son="cloche";if(!Sons.VOLUMES[D.volume])D.volume="fort";if(!D.progs||typeof D.progs!=="object"){const n=D.plan||0;D.progs={remise:{n:n%28,tour:Math.floor(n/28),ech:{}}}}for(const k in D.progs)if(!PROGRAMMES[k])delete D.progs[k];if(!PROGRAMMES[D.prog]||!D.progs[D.prog]){D.prog="remise";D.progs.remise=D.progs.remise||{n:0,tour:0,ech:{}}}}
migrer();
// le service worker ne lit pas localStorage : on lui laisse le dernier jour de sport dans un petit cache
const noterJour=()=>{try{caches.open("sport-etat").then(c=>c.put("dernier-jour",new Response(D.fait.map(x=>x.d).sort().pop()||""))).catch(()=>{})}catch(e){}};noterJour();
const sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(D))}catch(e){garde=false}noterJour()};
// vraie date
const iso=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,maj=s=>s[0].toUpperCase()+s.slice(1);
const lundi=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d)};
const numSem=()=>Math.floor((new Date(lundi()+"T12:00")-new Date("2026-01-05T12:00"))/6048e5);
// vidéos
const img=id=>`<div class="media"><img src="videos/${id}.jpg" alt="" loading="lazy" decoding="async"></div>`;
const film=(id,plus="")=>`<div class="media">${plus}<img src="videos/${id}.jpg" alt=""><video data-v="${id}" muted loop playsinline aria-label="${esc(EX[id].nom)}"></video></div>`;
function lancerVideos(r=document){r.querySelectorAll("video[data-v]").forEach(v=>{v.muted=true;v.onerror=()=>v.remove();v.src=`videos/${v.dataset.v}.mp4`;v.play().catch(()=>{})})}
const dlgs=[],dlg=()=>dlgs[dlgs.length-1];
// bouton retour du téléphone : une étape de garde dans l'historique tant qu'il y a un écran à fermer
let lecteur=null,arriere=null,attend=false;
function garder(){if(attend)return;const g=!!(history.state&&history.state.g),b=!!(dlgs.length||lecteur||arriere);if(b&&!g)history.pushState({g:1},"");else if(!b&&g){attend=true;history.back()}}
addEventListener("popstate",()=>{if(attend)attend=false;else{const f=dlg()||lecteur||arriere;f&&f()}garder()});
// fenêtre par-dessus l'écran. annule = ce que fait le bouton retour.
function fenetre(classe,html,annule){const b=document.createElement("div");b.className=classe;b.innerHTML=html;const f=g=>()=>{b.remove();dlgs.splice(dlgs.indexOf(a),1);g&&g();garder()},a=f(annule);dlgs.push(a);document.body.append(b);garder();return{b,f}}
// question en bas de l'écran. Le bouton retour répond comme le 2e bouton, sauf si on donne « annule ».
function question(titre,texte,oui,non,annule){const{b,f}=fenetre("fondq",`<div class="quest" role="dialog" aria-modal="true" aria-label="${esc(titre)}"><h2>${titre}</h2><p class="g">${texte}</p><button class="go">${oui[0]}</button><button class="dou">${non[0]}</button></div>`,annule||non[1]);$(".go",b).onclick=f(oui[1]);$(".dou",b).onclick=f(non[1]);$(".dou",b).focus({preventScroll:true})}
// ───────── programme en cours ─────────
const M=Moteur(()=>D),{tous,total,creer,ok,bloc,repos}=M,mn=s=>Math.max(1,Math.round(s/60)),pl=(n,m)=>`${n} ${m}${n>1?"s":""}`;
const nomBloc=id=>EX[id].paire?EX[id].nom.replace(/, (droite|côté 1|premier côté)$/,""):EX[id].nom;
const prog=()=>D.progs[D.prog],semDe=n=>Math.floor(n/M.parSem(D.prog)),semaine=()=>Math.min(semDe(prog().n),M.nbSem(D.prog)-1),fini=()=>prog().n>=M.nbSeances(D.prog);
const etape=(p,w)=>{const e=PROGRAMMES[p].semaines[w];return e[2]&&M.menage().includes("poignets")?e[2]:e[1]};
function seanceJour(n=prog().n){const P=prog(),{z,m}=n===P.n?M.duJour(D.prog,n,iso()):{z:M.zoneDe(D.prog,n)},S={z,m,titre:M.info(z).nom,prog:D.prog,jour:n,sem:semDe(n)},C=P.cours;
  // une séance où j'ai changé un exercice reste telle quelle jusqu'à ce qu'elle soit faite
  S.L=C&&C.n===n&&C.z===z&&C.duree===D.duree&&C.repos===D.repos&&C.L.every(x=>EX[x.id]&&ok(x.id,S.sem))?C.L:creer(z,D.duree,n*31+5+(P.tour||0)*97,S.sem,D.prog);return S}
const flemme=M.flemme;
// ───────── changer un exercice ─────────
function changer(S,i,apres,annule){
  const L=S.L,pl=M.places(L,i),vieux=L[pl[0]].id,l=M.proposer(L,i,S.z,S.sem||0,Math.floor(Math.random()*9999),S.prog),duree=L[pl[0]].s;
  const{b,f}=fenetre("choix",`<div class="titre"><h1>Changer d'exercice</h1><p class="g">À la place de : ${nomBloc(vieux)}</p></div><p class="mal">Une douleur ? Arrête cet exercice tout de suite et prends-en un autre. Si elle reste, parles-en à un médecin.</p><div class="grille">${l.map((g,k)=>`<button data-k="${k}">${film(g[0])}<h3>${nomBloc(g[0])}</h3><span class="g pt">${g.length>1?`${duree} s de chaque côté`:pl.length>1?`2 fois ${duree} s`:`${duree} s`}</span></button>`).join("")}</div><div class="fixe"><button class="dou" id="garde">Garder l'exercice</button></div>`,annule);
  lancerVideos(b);$("#garde",b).onclick=f(annule);
  b.querySelectorAll("[data-k]").forEach(c=>c.onclick=()=>{const g=l[+c.dataset.k],fin=toujours=>f(()=>{
      S.L=M.mettre(L,pl,g);if(toujours){bloc(vieux).forEach(x=>D.non.includes(x)||D.non.push(x));if(S.perso!=null)D.perso[S.perso].ids=S.L.map(x=>x.id)}
      if(S.prog&&S.prog===D.prog&&S.jour===prog().n)prog().cours={n:S.jour,z:S.z,duree:D.duree,repos:D.repos,L:S.L};sauver();apres(pl)});
    question(`${nomBloc(g[0])} à la place ?`,`« Toujours » retire « ${nomBloc(vieux)} » de tes séances automatiques. Tu peux le remettre depuis sa fiche, dans Exercices.`,["Juste cette fois",fin(false)],["Toujours",fin(true)],()=>{})})}
// ───────── écrans ─────────
let onglet="jour";
function vue(h,o,ret,plein){app.innerHTML=h;document.body.classList.toggle("plein",!!plein);arriere=ret||(o&&o!=="jour"?jour:null);garder();if(o)onglet=o;nav.querySelectorAll("button").forEach(b=>b.dataset.o===onglet?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));scrollTo(0,0);lancerVideos(app)}
const clic=(s,f)=>app.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
const choixDuree=()=>`<div class="durees" role="group" aria-label="Durée">${[10,15,20,30].map(m=>`<button data-m="${m}" aria-pressed="${D.duree===m}">${m} <small>min</small></button>`).join("")}</div>`;
const grille=(p,w0,w1)=>{const F=M.parSem(p),n=D.progs[p]?D.progs[p].n:0,P=D.progs[p]||{};return`<div class="plan" style="grid-template-columns:repeat(${F},1fr)">${Array.from({length:F*(w1-w0)},(_,k)=>{const i=w0*F+k,z=(P.ech||{})[i]||M.typeDe(p,i);return`<button data-n="${i}" class="${i<n?"f":i===n?"a":""} ${["etirement","cou","hanches"].includes(z)?"l":""}" aria-label="Séance ${i+1}, ${M.info(z).nom}${i<n?", faite":""}">${i+1}</button>`}).join("")}</div>`};
function defi(){// un défi impossible avec mes réglages laisse sa place au suivant
  let k=(numSem()+4)%DEFIS.length;for(let t=0;t<DEFIS.length&&!DEFIS[k][1].some(i=>ok(i));t++)k=(k+1)%DEFIS.length;
  const df=DEFIS[k],l=lundi(),fs=D.fait.filter(x=>x.d>=l).reduce((a,x)=>a+Object.entries(x.ex||{}).reduce((b,[i,s])=>b+(df[1].includes(i)?s:0),0),0);
  return`<section class="bloc"><h2>Le défi de la semaine</h2><div class="defi"><h3>${df[0]}</h3><div class="barre"><i style="width:${Math.min(100,fs/df[2]*100)}%"></i></div><p class="g pt">${fs>=df[2]?"Réussi. Un nouveau défi arrive lundi.":`${Math.floor(fs/60)} min ${String(fs%60).padStart(2,"0")} sur ${df[2]/60} min`}</p></div></section>`}
function jour(){
  const p=D.prog,G=PROGRAMMES[p],P=prog(),h=new Date().getHours(),auj=D.fait.some(x=>x.d===iso());
  const haut=`<div class="haut"><b>${h<18?"Bonjour":"Bonsoir"}</b><span class="g">${maj(new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}))}</span></div>`,autres=`<button class="dou" id="autre">Choisir une autre séance</button>`,fl=`<button class="dou" id="fl">J'ai la flemme, 3 minutes</button>`;
  if(fini()||P.pause){
    vue(`${haut}${film(G.img)}<section class="jour"><p class="nomp">${G.nom}</p><h1>${fini()?"Programme terminé":"Programme en pause"}</h1><p class="g" style="margin-bottom:18px">${fini()?"Bravo, tu as tenu jusqu'au bout. Regarde ton bilan et choisis la suite.":`Il t'attend à la séance ${P.n+1}. Tu reprends quand tu veux.`}</p><button class="go" id="go">${fini()?"Voir mon bilan":"Reprendre mon programme"}</button>${autres}${fl}</section>${defi()}`,"jour");
    $("#go").onclick=()=>{if(fini())return bilanProg();P.pause=false;sauver();jour()}}
  else{
    const S=seanceJour(),f=S.L.find(x=>x.ph==="Séance")||S.L[Math.min(1,S.L.length-1)],w=semaine();
    vue(`${haut}${film(f.id)}<section class="jour"><p class="nomp">${G.nom}</p><h1>${S.titre}</h1><p class="g">${auj?"Déjà bougé aujourd'hui, bravo. Voilà la prochaine. Elle":`Séance ${P.n+1} sur ${M.nbSeances(p)}. Elle`} travaille ${M.info(S.z).t}.</p>${S.z!==M.zoneDe(p,P.n)?`<p class="g pt">Ordre changé pour ne pas travailler la même chose deux jours de suite.</p>`:""}${choixDuree()}
  <button class="go" id="go">Commencer</button>${autres}<button class="dou" id="voir">Voir les ${S.L.length} exercices</button>${fl}</section>
  <section class="bloc"><h2>${G.mois?`Mois ${(w>>2)+1}, semaine ${w%4+1}`:`Semaine ${w+1}`} : ${G.semaines[w][0]}</h2>${G.mois?grille(p,w-w%4,w-w%4+4):grille(p,0,M.nbSem(p))}<p class="g pt" style="margin-top:10px">Il avance quand tu fais une séance. Un jour sans, et tu reprends là où tu en étais.</p><button class="dou" id="prog">Voir mon programme</button></section>${defi()}`,"jour");
    clic("[data-m]",b=>{const y=scrollY;D.duree=+b.dataset.m;sauver();jour();scrollTo(0,y)});$("#go").onclick=()=>jouer(S);$("#voir").onclick=()=>detail(S,jour);$("#prog").onclick=()=>pageProg(jour);clic("[data-n]",b=>detail(seanceJour(+b.dataset.n),jour))}
  $("#fl").onclick=()=>jouer(flemme());$("#autre").onclick=seances}
// ───────── programmes ─────────
// un plan de plusieurs mois : le mois en cours est ouvert, les autres se déplient
const parMois=(G,l,m)=>G.mois?G.mois.map(([t],k)=>`<details class="mois" ${k===m?"open":""}><summary><span><b>Mois ${k+1}</b><br>${t}</span></summary>${l.slice(k*4,k*4+4).join("")}</details>`).join(""):l.join("");
function pageProg(retour){
  const p=D.prog,G=PROGRAMMES[p],P=prog(),F=M.parSem(p);
  vue(`<div style="position:relative"><button class="ret" id="ret" aria-label="Retour">${I.ret}</button>${film(G.img)}</div><div class="titre"><h1>${G.nom}</h1><p class="g">${pl(P.n,"séance")} sur ${M.nbSeances(p)}${P.pause?", en pause":""}. ${G.d}</p></div>${G.note?`<p class="mal">${G.note}</p>`:""}
  ${parMois(G,G.semaines.map((w,k)=>`<section class="bloc sem"><h2>Semaine ${G.mois?k%4+1:k+1} : ${w[0]}</h2>${grille(p,k,k+1)}<p class="pt etape ${P.n>=(k+1)*F?"ok":""}"><b>${P.n>=(k+1)*F?"Semaine faite. Étape":"Étape"} :</b> ${etape(p,k)}</p></section>`),Math.min(semaine(),M.nbSem(p)-1)>>2)}
  <section class="bloc"><button class="${fini()||P.pause?"go":"dou"}" id="pause">${fini()?"Voir mon bilan":P.pause?"Reprendre mon programme":"Mettre en pause"}</button><button class="dou" id="chp">Changer de programme</button><button class="dou" id="rec">Recommencer depuis le début</button></section>`,"",retour);
  $("#ret").onclick=retour;$("#pause").onclick=()=>{if(fini())return bilanProg();P.pause=!P.pause;sauver();jour()};$("#chp").onclick=()=>listeProg(()=>pageProg(retour));
  $("#rec").onclick=()=>question("Recommencer ce programme ?","Il repart à la séance 1. Tes séances faites restent dans Suivi.",["Recommencer",()=>{recommencer();jour()}],["Annuler",()=>{}]);clic("[data-n]",b=>detail(seanceJour(+b.dataset.n),()=>pageProg(retour)))}
const recommencer=()=>{const P=prog();D.progs[D.prog]={n:0,tour:(P.tour||0)+1,ech:{}};sauver()};
function prendre(p){D.prog=p;if(!D.progs[p])D.progs[p]={n:0,tour:0,ech:{}};if(fini())recommencer();prog().pause=false;sauver();jour()}
const carteProg=(p,plus="")=>{const P=D.progs[p],n=P?P.n:0;return`<button class="zone" data-g="${p}">${img(PROGRAMMES[p].img)}<span><h3>${PROGRAMMES[p].nom}</h3><span class="g pt">${plus||PROGRAMMES[p].d}</span>${n?`<br><span class="puce">${p===D.prog?"En cours":"Commencé"}, ${n} sur ${M.nbSeances(p)}</span>`:""}</span></button>`};
function listeProg(retour){vue(`<div class="titre"><h1>Les programmes</h1><p class="g">Tu peux en changer quand tu veux. Chacun garde sa progression.</p></div>${Object.keys(PROGRAMMES).map(p=>carteProg(p)).join("")}<div class="p"><button class="dou" id="qz">Trouver le bon en 5 questions</button><button class="dou" id="ret">Retour</button></div>`,"",retour);
  $("#ret").onclick=retour;$("#qz").onclick=()=>quest(0,null,retour);clic("[data-g]",b=>prendre(b.dataset.g))}
function bilanProg(){
  const p=D.prog,t=prog().tour||0,F=D.fait.filter(x=>x.p===p?(x.tour||0)===t:p==="remise"&&!t&&x.p===undefined&&x.n!=="Mode flemme"),ex={};F.forEach(x=>Object.entries(x.ex||{}).forEach(([i,s])=>{const k=EX[i]&&EX[i].second?tous.find(j=>EX[j].paire===i):i;if(EX[k])ex[k]=(ex[k]||0)+s}));
  const top=Object.entries(ex).sort((a,b)=>b[1]-a[1]).slice(0,3),min=mn(F.reduce((a,x)=>a+x.t,0)),n=F.length||M.nbSeances(p);
  vue(`${film(PROGRAMMES[p].img)}<div class="titre"><p class="phrase"><b>${PROGRAMMES[p].nom}</b>, c'est fait : <b>${pl(n,"séance")}</b> et <b>${pl(min,"minute")}</b> d'effort.</p></div>${top.length?`<h2 class="p" style="margin-bottom:8px">Tes exercices les plus faits</h2>${top.map(([i,s])=>`<div class="ligne">${img(i)}<h3>${nomBloc(i)}</h3><span class="g">${mn(s)} min</span></div>`).join("")}`:""}
  <section class="bloc" style="padding:0"><h2 class="p">Et maintenant ?</h2>${suite(p).map(x=>carteProg(x)).join("")}</section><div class="p"><button class="dou" id="rec">Refaire le même programme</button><button class="dou" id="tous">Voir tous les programmes</button></div>`,"",jour);
  clic("[data-g]",b=>prendre(b.dataset.g));$("#rec").onclick=()=>{recommencer();jour()};$("#tous").onclick=()=>listeProg(bilanProg)}
const suite=p=>[...new Set([SUITE[p],...((D.q||{}).buts||[]),VOISIN[p],VOISIN[VOISIN[p]],"remise","pecs"])].filter(x=>x&&x!==p).slice(0,2);
// ───────── questionnaire ─────────
const QUESTIONS=[
{k:"buts",t:"Qu'est-ce que tu veux d'abord ?",d:"Un ou deux choix, le premier compte le plus. Descends pour voir les 11.",max:2,c:["ventre","pecs","fessiers","dos","souffle","remise","remise2","souplesse","solide","zero","sixmois"].map(p=>[p,PROGRAMMES[p].choix||maj(PROGRAMMES[p].but)])},
{k:"seances",t:"Combien de séances par semaine ?",d:"Vise bas : tu peux toujours en faire plus.",c:[2,3,4,5].map(n=>[n,n+" séances"])},
{k:"duree",t:"Combien de temps à chaque fois ?",d:"Tu pourras changer chaque jour.",c:[10,15,20,30].map(n=>[n,n+" minutes"])},
{k:"niveau",t:"Tu en es où ?",d:"Ton avis après chaque séance corrigera.",c:[[-1,"Je reprends"],[0,"Moyen"],[1,"En forme"]]},
{k:"menager",t:"Qu'est-ce qu'il faut ménager ?",d:"Plusieurs choix possibles.",max:9,c:[...Object.entries(MENAGER).map(([k,m])=>[k,m.nom,m.d]),["rien","Rien"]]}];
function quest(k,r,fin){
  const old=D.q||{};r=r||{buts:[...(old.buts||[])],seances:old.seances,duree:old.seances?D.duree:null,niveau:old.niveau,menager:old.menager?(old.menager.length?[...old.menager]:["rien"]):[]};
  const Q=QUESTIONS[k],avant=()=>k?quest(k-1,r,fin):quitter(),quitter=()=>{if(!D.q){D.q={};sauver()}(fin||jour)()},va=()=>k<4?quest(k+1,r,fin):resultat(r,fin),est=v=>Q.max?r[Q.k].includes(v):r[Q.k]===v;
  vue(`<div class="qz"><div class="qtete"><button class="ret" id="ret" aria-label="Retour">${I.ret}</button><span class="g">Question ${k+1} sur 5</span></div><div class="barre"><i style="width:${(k+1)*20}%"></i></div><h1>${Q.t}</h1><p class="g">${Q.d}</p><div class="rep5">${Q.c.map(([v,n,d],i)=>`<button data-v="${i}" aria-pressed="${est(v)}"><span><b>${n}</b>${d?`<br><span class="pt">${d}</span>`:""}</span><i></i></button>`).join("")}</div>${Q.max?`<button class="go" id="ok">Continuer</button>`:""}${k?"":`<button class="dou" id="tard">Plus tard, garder mon programme</button>`}</div>`,"",avant,true);
  const maj3=()=>{app.querySelectorAll("[data-v]").forEach((b,i)=>{const v=Q.c[i][0];b.setAttribute("aria-pressed",est(v));$("i",b).textContent=est(v)?(Q.k==="buts"?r.buts.indexOf(v)+1:"✓"):""});if($("#ok"))$("#ok").disabled=!r[Q.k].length};
  clic("[data-v]",b=>{const v=Q.c[+b.dataset.v][0];if(!Q.max){r[Q.k]=v;maj3();return va()}
    let l=r[Q.k];if(l.includes(v))l=l.filter(x=>x!==v);else if(v==="rien")l=["rien"];else{l=l.filter(x=>x!=="rien");if(l.length>=Q.max)l.pop();l.push(v)}r[Q.k]=l;maj3()});
  maj3();$("#ret").onclick=avant;if($("#ok"))$("#ok").onclick=va;if($("#tard"))$("#tard").onclick=quitter}
function appliquer(r){const old=D.q||{},men=r.menager.filter(x=>x!=="rien"),sauts=l=>(l||[]).some(k=>MENAGER[k]&&MENAGER[k].sauts),F={};for(const p in D.progs)F[p]=M.parSem(p);
  if(old.niveau!==r.niveau)D.niveau=r.niveau;if(sauts(men))D.sauts=false;else if(sauts(old.menager))D.sauts=true;
  D.duree=r.duree;D.q={buts:r.buts,seances:r.seances,niveau:r.niveau,menager:men};
  // le rythme change : chaque programme garde sa semaine
  for(const p in D.progs){const ap=M.parSem(p),P=D.progs[p];if(ap!==F[p]){P.n=M.recaler(P.n,F[p],ap);P.ech={};delete P.cours}}sauver()}
function resultat(r,fin){
  appliquer(r);const b=r.buts,un=b[0],l=[...new Set([un,b[1],VOISIN[un],VOISIN[VOISIN[un]],"remise","souffle"].filter(Boolean))].slice(0,3),G=PROGRAMMES[un],men=M.menage().map(k=>MENAGER[k].dit);
  const F=M.parSem(un),dit=(men.length?", "+men.join(", "):"");
  vue(`${film(G.img)}<div class="titre"><p class="nomp">Ton programme</p><h1>${G.nom}</h1><p style="margin-top:10px">Tu veux d'abord ${G.but}${b[1]?`, puis ${PROGRAMMES[b[1]].but}`:""}. Voilà ${M.nbSem(un)} semaines de séances de ${r.duree} minutes${G.fixe?", à ton rythme":`, ${r.seances} par semaine`}${dit}.${r.niveau<0?" Ça commence tout doucement.":""}</p></div>${G.note?`<p class="mal">${G.note}</p>`:""}<div class="p"><p class="g pt" style="margin-bottom:12px">${G.mois?"Au menu le premier mois":"Au menu"} : ${[...new Set(G.type.slice(0,F))].map(z=>M.info(z).nom.toLowerCase()).join(", ")}.</p><button class="go" id="go">${D.progs[un]&&D.progs[un].n?"Continuer ce programme":"Commencer ce programme"}</button></div><section class="bloc" style="padding:0"><h2 class="p">Ou plutôt</h2>${l.slice(1).map(p=>carteProg(p)).join("")}</section><p class="g pt p" style="margin-top:14px">Tu peux en changer quand tu veux, rien n'est perdu.</p>`,"",fin||jour,true);
  $("#go").onclick=()=>prendre(un);clic("[data-g]",x=>prendre(x.dataset.g))}
function detail(S,retour,extra=""){
  let ph="";vue(`<div style="position:relative"><button class="ret" id="ret" aria-label="Retour">${I.ret}</button>${film((S.L.find(x=>x.ph==="Séance")||S.L[0]).id)}</div><div class="titre"><h1>${esc(S.titre)}</h1><p class="g">${mn(total(S.L))} minutes, ${S.L.length} exercices</p></div>${S.regl?`<div class="p">${choixDuree()}</div>`:""}
  ${S.L.map((x,i)=>{const t=x.ph!==ph?`<h2 class="p" style="margin:22px 0 8px">${ph=x.ph}</h2>`:"";return t+`<div class="rang2"><button class="ligne" data-e="${x.id}">${img(x.id)}<span><h3>${EX[x.id].nom}</h3><span class="g pt">${x.s} s</span></span></button><button class="chg" data-x="${i}" aria-label="Changer ${EX[x.id].nom}">Changer</button></div>`}).join("")}<div class="fixe"><button class="go" id="go">Commencer</button>${extra}</div>`,"",retour);
  $("#ret").onclick=retour;$("#go").onclick=()=>jouer(S);const ici=(y,T=S)=>{detail(T,retour,extra);if(T.lier)T.lier();scrollTo(0,y)};
  // au retour d'une fiche, la séance n'est refaite que si un de ses exercices vient d'être retiré
  clic("[data-e]",b=>{const y=scrollY;fiche(b.dataset.e,()=>S.perso!=null||S.L.every(x=>ok(x.id,S.sem||0))?ici(y):S.regl?zone(S.z,S.regl):ici(y,S.jour!=null?seanceJour(S.jour):S))});
  clic("[data-x]",b=>{const y=scrollY;changer(S,+b.dataset.x,()=>ici(y),()=>{})});if(S.regl)clic("[data-m]",b=>{D.duree=+b.dataset.m;sauver();zone(S.z,S.regl)})}
function zone(z,g){detail({z,titre:ZONES[z].nom,L:creer(z,D.duree,g,semaine()),sem:semaine(),regl:g},seances)}
const listePerso=s=>s.ids.map(id=>({id,s:s.s||30,r:s.r||repos(EX[id].z[0]==="etirement"?8:15),ph:"Séance"}));
const combien=s=>{const m=mn(total(listePerso(s)));return`${s.ids.length} exercice${s.ids.length>1?"s":""}, ${m} minute${m>1?"s":""}`};
function seances(){
  vue(`<div class="titre"><h1>Mes séances</h1>${D.perso.length?"":`<p class="g">Compose la tienne avec seulement les exercices que tu aimes.</p>`}</div>${D.perso.map((s,i)=>`<button class="ligne" data-p="${i}">${img(s.ids[0])}<span><h3>${esc(s.nom)}</h3><span class="g pt">${combien(s)}</span></span>${I.av}</button>`).join("")}<div class="p"><button class="dou" id="new">Composer une séance</button></div>
  <section class="bloc"><h2>Choisis ta séance</h2><p class="g">Échauffement et étirements sont toujours compris.</p></section>${Object.entries(ZONES).map(([k,z])=>`<button class="zone" data-z="${k}">${img(z.img)}<span><h3>${z.nom}</h3><span class="g pt">${z.d}</span></span></button>`).join("")}`,"seances");
  clic("[data-z]",b=>zone(b.dataset.z,1+Math.floor(Math.random()*9999)));$("#new").onclick=()=>composer();
  clic("[data-p]",b=>{const i=+b.dataset.p,s=D.perso[i],S={titre:s.nom,perso:i,L:listePerso(s),lier:()=>{$("#mod").onclick=()=>composer(i)}};detail(S,seances,`<button class="dou" id="mod">Modifier</button>`);S.lier()})}
const rayon=id=>["fessiers","cou"].find(z=>EX[id].z.includes(z))||EX[id].z[0];
const enBlocs=ids=>{const r=[];for(let i=0;i<ids.length;i++)r.push(EX[ids[i]].paire&&ids[i+1]===EX[ids[i]].paire?[ids[i],ids[++i]]:[ids[i]]);return r};
function composer(i){
  const s=i!=null?{...D.perso[i],ids:[...D.perso[i].ids]}:{nom:"",ids:[]};s.s=s.s||30;s.r=s.r||15;
  const choix=(k,t,v)=>`<h2 class="p" style="margin-top:22px">${t}</h2><div class="p"><div class="durees" style="grid-template-columns:repeat(${v.length},1fr);margin:4px 0 0" role="group" aria-label="${t}">${v.map(n=>`<button data-c="${k}" data-v="${n}">${n} <small>s</small></button>`).join("")}</div></div>`;
  vue(`<div class="titre"><h1>${i!=null?"Modifier la séance":"Composer une séance"}</h1><p class="g">Touche les exercices que tu veux faire.</p></div><div class="p"><label class="pt" for="nom">Nom de la séance</label><input class="nom" id="nom" maxlength="30" placeholder="Ma séance du midi" value="${esc(s.nom)}"></div>${choix("s","Effort par exercice",[20,30,40,50,60])}${choix("r","Repos entre les exercices",[5,10,15,20,30])}<section id="ordre"></section><div style="height:14px"></div>${Object.keys(ZONES).filter(z=>z!=="complet").map(z=>`<h2 class="p" style="margin:18px 0 6px">${ZONES[z].nom}</h2>${tous.filter(id=>rayon(id)===z&&!EX[id].second).map(id=>`<button class="ligne" data-a="${id}">${img(id)}<span><h3>${nomBloc(id)}</h3>${EX[id].paire?`<span class="g pt">Les deux côtés</span>`:""}</span><span class="num"></span></button>`).join("")}`).join("")}<div class="fixe"><button class="go" id="ok"></button><div class="deux"><button class="dou" id="ord">Changer l'ordre</button>${i!=null?`<button class="dou" id="sup">Supprimer</button>`:`<button class="dou" id="ann">Annuler</button>`}</div></div>`,"",seances);
  const maj2=()=>{app.querySelectorAll("[data-a]").forEach(b=>{const n=enBlocs(s.ids).findIndex(g=>g[0]===b.dataset.a),e=$(".num",b);e.textContent=n<0?"":n+1;e.classList.toggle("on",n>=0);b.setAttribute("aria-pressed",n>=0)});app.querySelectorAll("[data-c]").forEach(b=>b.setAttribute("aria-pressed",s[b.dataset.c]===+b.dataset.v));$("#ok").disabled=!s.ids.length;$("#ord").disabled=enBlocs(s.ids).length<2;$("#ok").textContent=s.ids.length?`Enregistrer ${combien(s).replace(/minutes?/,"min")}`:"Choisis au moins un exercice"};
  // la liste est au-dessus des exercices : on garde l'écran immobile quand elle grandit
  const ordre=()=>{const o=$("#ordre"),h=o.offsetHeight,y=scrollY,haut=o.getBoundingClientRect().bottom<0,B=enBlocs(s.ids);o.style.overflowAnchor="none";o.innerHTML=s.ids.length?`<h2 class="p" style="margin-top:26px">L'ordre de ta séance</h2><p class="g pt p" style="margin-bottom:6px">Les flèches font monter ou descendre un exercice.</p>${B.map(([id,deux],n)=>`<div class="rang"><b>${n+1}</b>${img(id)}<h3>${deux?nomBloc(id):EX[id].nom}</h3><button data-o="-1" data-n="${n}" aria-label="Monter ${EX[id].nom}" ${n?"":"disabled"}>${I.haut}</button><button data-o="1" data-n="${n}" aria-label="Descendre ${EX[id].nom}" ${n<B.length-1?"":"disabled"}>${I.bas}</button></div>`).join("")}`:"";if(haut)scrollTo(0,y+o.offsetHeight-h);
    clic("#ordre [data-o]",b=>{const n=+b.dataset.n,v=n+ +b.dataset.o;[B[n],B[v]]=[B[v],B[n]];s.ids=B.flat();ordre();maj2()})};
  clic("[data-a]",b=>{const n=s.ids.indexOf(b.dataset.a);const g=bloc(b.dataset.a);n<0?s.ids.push(...g.filter(x=>!s.ids.includes(x))):s.ids=s.ids.filter(x=>!g.includes(x));ordre();maj2()});clic("[data-c]",b=>{s[b.dataset.c]=+b.dataset.v;maj2()});$("#ord").onclick=()=>$("#ordre").scrollIntoView({block:"start"});ordre();maj2();
  $("#ok").onclick=()=>{s.nom=$("#nom").value.trim()||"Ma séance";i!=null?D.perso[i]=s:D.perso.push(s);sauver();seances()};if($("#ann"))$("#ann").onclick=seances;if($("#sup"))$("#sup").onclick=()=>{D.perso.splice(i,1);sauver();seances()}}
let filtre="tous";
function exercices(){
  const F=[["tous","Tous"],["jambes","Jambes"],["ventre","Ventre"],["haut","Pecs et bras"],["fessiers","Fessiers"],["cardio","Cardio"],["cou","Cou et posture"],["etirement","Étirements"]],l=tous.filter(i=>filtre==="tous"||EX[i].z.includes(filtre));
  vue(`<div class="titre"><h1>${l.length} exercices</h1><p class="g">Touche un exercice pour voir le mouvement.</p></div><div class="filtres">${F.map(([k,n])=>`<button data-f="${k}" aria-pressed="${filtre===k}">${n}</button>`).join("")}</div>${l.map(i=>`<button class="ligne ${D.non.includes(i)?"non":""}" data-e="${i}">${img(i)}<span><h3>${EX[i].nom}</h3>${D.non.includes(i)?`<span class="puce">Retiré de tes séances</span>`:EX[i].saut?`<span class="g pt">Avec sauts</span>`:""}</span>${I.av}</button>`).join("")}`,"exercices");
  clic("[data-f]",b=>{const x=$(".filtres").scrollLeft;filtre=b.dataset.f;exercices();$(".filtres").scrollLeft=x});clic("[data-e]",b=>{const y=scrollY;fiche(b.dataset.e,()=>{exercices();scrollTo(0,y)})})}
function fiche(id,retour){const e=EX[id];
  vue(`<div style="position:relative"><button class="ret" id="ret" aria-label="Retour">${I.ret}</button>${film(id)}</div><div class="titre" style="padding-bottom:0"><h1>${e.nom}</h1></div><div class="p"><dl><dt>Au départ</dt><dd>${e.a}</dd><dt>Le mouvement</dt><dd>${e.b}</dd><dt>À éviter</dt><dd>${e.c}</dd></dl><label class="regle"><span><b>Le garder dans mes séances</b><br><span class="g pt">Décoche si tu ne l'aimes pas${EX[id].paire||EX[id].second?". Les deux côtés vont ensemble":""}</span></span><input type="checkbox" id="g" ${D.non.includes(id)?"":"checked"}></label>${M.permis(id)?"":`<p class="g pt" style="padding-bottom:16px">Il n'est pas dans tes séances en ce moment, à cause de ce que tu ménages ou des sauts coupés.</p>`}</div>`,"",retour);
  $("#ret").onclick=retour;$("#g").onchange=ev=>{const g=bloc(EX[id].second?tous.find(x=>EX[x].paire===id):id);D.non=D.non.filter(x=>!g.includes(x));if(!ev.target.checked)D.non.push(...g);sauver()}}
function chaine(){const j=[...new Set(D.fait.map(x=>x.d))].sort().reverse();if(!j.length)return 0;const e=(a,b)=>Math.round((new Date(a+"T12:00")-new Date(b+"T12:00"))/864e5);if(e(iso(),j[0])>3)return 0;let n=1;for(let i=1;i<j.length&&e(j[i-1],j[i])<=3;i++)n++;return n}
function suivi(){
  const d=new Date(),a=d.getFullYear(),m=d.getMonth(),dec=(new Date(a,m,1).getDay()+6)%7,nb=new Date(a,m+1,0).getDate(),f=new Set(D.fait.map(x=>x.d)),Mo=D.fait.filter(x=>x.d.startsWith(iso().slice(0,7))),min=mn(Mo.reduce((s,x)=>s+x.t,0)),n=chaine(),bloqueSauts=M.menage().filter(k=>MENAGER[k].sauts).map(k=>k==="genoux"?"tes genoux":"tes voisins").join(" et ");
  vue(`<div class="titre"><p class="phrase">${Mo.length?`<b>${pl(Mo.length,"séance")}</b> et <b>${min} minute${min>1?"s":""}</b> de sport ce mois-ci.`:"Ta première séance s'affichera ici."}</p>${n>1?`<p class="g">${n} jours de sport dans ta série. Deux jours de pause ne la cassent pas.</p>`:""}</div>
  <section class="p"><h2 style="margin-bottom:12px">${maj(d.toLocaleDateString("fr-FR",{month:"long",year:"numeric"}))}</h2><div class="cal">${["lu","ma","me","je","ve","sa","di"].map(x=>`<span class="t">${x}</span>`).join("")}${"<span></span>".repeat(dec)}${Array.from({length:nb},(_,i)=>{const k=iso(new Date(a,m,i+1));return`<span class="${f.has(k)?"f":""} ${k===iso()?"a":""} ${k>iso()?"v":""}">${i+1}</span>`}).join("")}</div></section>
  <section class="bloc"><h2>Mon programme</h2><p>${PROGRAMMES[D.prog].nom}, ${prog().n} sur ${pl(M.nbSeances(D.prog),"séance")}${prog().pause?", en pause":""}</p><div class="barre" style="margin:10px 0 4px"><i style="width:${prog().n/M.nbSeances(D.prog)*100}%"></i></div><button class="dou" id="mp">Voir mon programme</button><button class="dou" id="qz">${D.q&&D.q.buts?"Changer mes réponses":"Trouver mon programme en 5 questions"}</button>${M.menage().length?`<p class="g pt" style="margin-top:10px">On ménage : ${M.menage().map(k=>MENAGER[k].nom.toLowerCase().replace("mes ","tes ").replace("mon ","ton ")).join(", ")}.</p>`:""}</section>
  <section class="bloc"><h2>Réglages</h2><label class="regle"><span><b>Exercices avec sauts</b><br><span class="g pt">${bloqueSauts?"Coupés pour ménager "+bloqueSauts+". Ça se change dans tes réponses":"Coupe-les pour les voisins ou les genoux"}</span></span><input type="checkbox" id="sa" ${D.sauts&&!bloqueSauts?"checked":""} ${bloqueSauts?"disabled":""}></label><label class="regle"><span><b>Bips</b><br><span class="g pt">Au début et à la fin de chaque exercice</span></span><input type="checkbox" id="so" ${D.sons?"checked":""}></label>
  <div class="sons">${Object.entries(Sons.NOMS).map(([k,n])=>`<div><button class="chx" data-son="${k}"><i></i>${n}</button><button class="chg" data-ec="${k}" aria-label="Écouter ${n}">Écouter</button></div>`).join("")}<b>Volume</b><div class="durees" role="group" aria-label="Volume des sons">${Object.entries(Sons.VOLUMES).map(([k,n])=>`<button data-vol="${k}">${n}</button>`).join("")}</div><p class="g pt">Pas de son ? Monte le volume multimédia</p></div>
  <div class="regle rep"><span><b>Repos entre les exercices</b><br><span class="g pt" id="rt"></span></span><div class="durees" role="group" aria-label="Repos entre les exercices">${[["auto","Automatique"],["court","Court"],["aucun","Aucun"]].map(([k,n])=>`<button data-r="${k}">${n}</button>`).join("")}</div></div>
  <div class="regle rap" id="rappel"></div>
  <div class="regle"><span><b>Sauvegarde</b><br><span class="g pt">${garde?"Utile si tu changes de téléphone":"Ce navigateur ne garde pas ta progression : pense à la sauvegarder"}</span></span></div><button class="dou" id="ex">Télécharger ma sauvegarde</button><button class="dou" id="im">Remettre une sauvegarde</button><input type="file" id="fi" accept=".json,application/json" hidden><p class="g pt" id="msg" role="status" style="margin-top:10px"></p></section>`,"suivi");
  rappel();$("#mp").onclick=()=>pageProg(suivi);$("#qz").onclick=()=>quest(0,null,suivi);
  const majR=()=>{app.querySelectorAll("[data-r]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.r===D.repos));$("#rt").textContent={court:"Deux fois plus court, avec plus d'exercices pour la même durée",aucun:"Juste 5 secondes pour changer de position, avec plus d'exercices pour la même durée"}[D.repos]||"Il s'adapte à ton niveau et à la semaine"};majR();clic("[data-r]",b=>{D.repos=b.dataset.r;sauver();majR()});
  // on écoute le début, puis la fin d'un exercice
  const ecouter=k=>Sons.jouer([["debut",0],["fin",1]],k,D.volume),majS=()=>{app.querySelectorAll("[data-son]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.son===D.son));app.querySelectorAll("[data-vol]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.vol===D.volume))};majS();
  clic("[data-son]",b=>{D.son=b.dataset.son;sauver();majS()});clic("[data-ec]",b=>ecouter(b.dataset.ec));clic("[data-vol]",b=>{D.volume=b.dataset.vol;sauver();majS();ecouter(D.son)});
  $("#sa").onchange=e=>{D.sauts=e.target.checked;sauver()};$("#so").onchange=e=>{D.sons=e.target.checked;sauver();sonner("debut")};
  $("#ex").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:"application/json"}));l.download=`ma-seance-${iso()}.json`;l.click()};$("#im").onclick=()=>$("#fi").click();
  $("#fi").onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(!Array.isArray(j.fait)||!Array.isArray(j.non)||!Array.isArray(j.perso))throw 0;j.non=j.non.filter(i=>EX[i]);j.perso=j.perso.map(s=>({...s,ids:s.ids.filter(i=>EX[i])})).filter(s=>s.ids.length);D={...DEF,...j};migrer();sauver();suivi();$("#msg").textContent="Sauvegarde remise en place."}catch(x){$("#msg").textContent="Ce fichier n'est pas une sauvegarde de l'appli. Choisis un fichier ma-seance."}}}
// ───────── rappel du soir ─────────
const CLER="ma-seance-rappel"; // à part : ce code est propre à ce téléphone, il ne va pas dans la sauvegarde
const b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
async function activerRappel(){const non=t=>()=>{throw new Error(t)};
  if(!("Notification"in window)||!("serviceWorker"in navigator))non("Ce navigateur ne gère pas les notifications. Ouvre l'appli avec Chrome.")();
  if(await Notification.requestPermission()!=="granted")non("Les notifications sont bloquées pour l'appli. Autorise-les dans les paramètres de Chrome, puis réessaie.")();
  const reg=await Promise.race([navigator.serviceWorker.ready,new Promise((_,r)=>setTimeout(r,8000))]).catch(non("Ouvre l'appli en ligne une première fois pour activer le rappel."));
  try{await reg.periodicSync.register("rappel",{minInterval:432e5})}catch(e){}
  if(!reg.pushManager)non("Ce navigateur ne gère pas les rappels. Ouvre l'appli avec Chrome.")();
  const k=await crypto.subtle.generateKey({name:"ECDSA",namedCurve:"P-256"},true,["sign","verify"]),pub=await crypto.subtle.exportKey("raw",k.publicKey),vieux=await reg.pushManager.getSubscription();if(vieux)await vieux.unsubscribe();
  const a=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pub}).catch(non("Le téléphone n'a pas pu s'abonner au rappel. Vérifie la connexion et réessaie."));
  localStorage.setItem(CLER,btoa(JSON.stringify({adresse:a.endpoint,publique:b64(pub),privee:await crypto.subtle.exportKey("jwk",k.privateKey),fuseau:Intl.DateTimeFormat().resolvedOptions().timeZone})))}
async function arreterRappel(){localStorage.removeItem(CLER);const reg=await navigator.serviceWorker.getRegistration();if(!reg)return;try{await reg.periodicSync.unregister("rappel")}catch(e){}const a=reg.pushManager&&await reg.pushManager.getSubscription();if(a)await a.unsubscribe()}
function rappel(dit=""){const b=$("#rappel");if(!b)return;let code=null;try{code=localStorage.getItem(CLER)}catch(e){}
  b.innerHTML=`<span><b>Rappel du soir</b><br><span class="g pt">Entre 20 h et 22 h, seulement si tu n'as rien fait dans la journée. Il ouvre le mode flemme.</span></span>${code?`<p class="pt"><b>Dernière étape, une seule fois :</b> copie le code, puis colle-le sur GitHub dans un secret nommé <b>RAPPEL</b>. Garde ce code pour toi.</p><button class="dou" id="rc">1. Copier le code</button><a class="dou" href="https://github.com/loupiotte675/sport/settings/secrets/actions/new" target="_blank" rel="noopener">2. Ouvrir GitHub</a><button class="dou" id="rt2">Voir un exemple</button><button class="dou" id="rn">Arrêter le rappel</button>`:`<button class="dou" id="ro">Activer le rappel</button>`}<p class="g pt" role="status">${esc(dit)}</p>`;
  const c=(s,f)=>{const x=$(s,b);if(x)x.onclick=async()=>{x.disabled=true;try{await f()}catch(e){return rappel(e.message||"Ça n'a pas marché. Réessaie.")}x.disabled=false}};
  c("#ro",async()=>{await activerRappel();rappel()});c("#rn",async()=>{await arreterRappel();rappel("Rappel arrêté.")});c("#rc",async()=>{await navigator.clipboard.writeText(code);rappel("Code copié. Colle-le sur GitHub, dans « Secret ».")});c("#rt2",async()=>{(await navigator.serviceWorker.ready).active.postMessage("exemple-rappel")})}
// ───────── lecteur ─────────
const sonner=type=>{if(D.sons)Sons.jouer([[type,0]],D.son,D.volume)};
const vib=x=>{try{navigator.vibrate&&navigator.vibrate(x)}catch(e){}};
function jouer(S){
  if(lecteur)return;app.querySelectorAll("video").forEach(v=>v.pause());
  let L=S.L;const box=document.createElement("div");box.className="lect";document.body.append(box);document.body.style.overflow="hidden";
  let i=0,ph="repos",reste=10,der=performance.now(),pause=false,fini=false,verrou,fait={},timer;
  const veille=async()=>{try{verrou=await navigator.wakeLock.request("screen")}catch(e){}};veille();const vis=()=>document.visibilityState==="visible"&&!fini&&veille();document.addEventListener("visibilitychange",vis);
  // bouton retour : on demande avant d'arrêter
  lecteur=()=>{if(fini)return fermer();const av=pause,v=$("video",box);pause=true;v&&v.pause();dessine();question("Arrêter la séance ?","Ce que tu as déjà fait compte quand même.",["Arrêter",()=>arret()],["Continuer",()=>{pause=av;der=performance.now();if(!av&&v)v.play().catch(()=>{});dessine()}])};garder();
  if(D.sons)Sons.reveiller();
  const fermer=()=>{fini=true;lecteur=null;clearInterval(timer);document.removeEventListener("visibilitychange",vis);try{verrou&&verrou.release()}catch(e){}box.remove();document.body.style.overflow="";jour()};
  const pauser=()=>{pause=!pause;if(!pause&&D.sons)Sons.reveiller();der=performance.now();const v=$("video",box);v&&(pause?v.pause():v.play().catch(()=>{}));dessine()};
  let idv;function dessine(){const x=L[i],e=EX[x.id],r=ph==="repos";box.classList.toggle("repos",r);
    if(idv!==x.id){idv=x.id;box.innerHTML=`<div class="prog"><i></i></div>${film(x.id,`<button class="ret" aria-label="Arrêter la séance">${I.x}</button><button class="pau" id="pp"></button><button class="pau chv" id="ch">Changer</button>`)}<div class="bas"><p class="g" id="et"></p><h2 id="no"></h2><div class="temps" role="timer"></div><p class="cons" id="co"></p><p class="g pt" id="ma">Ça fait mal ? Arrête et touche « Changer ».</p><div class="ctl"></div></div>`;lancerVideos(box);
      $("#ch",box).onclick=()=>{const av=pause;pause=true;dessine();const reprendre=()=>{pause=av;der=performance.now();const v=$("video",box);if(!av&&v)v.play().catch(()=>{});dessine()};
        changer(S,i,pl=>{if(ph==="effort"){note();ph="repos";reste=5}reste=Math.max(5,reste);i=pl[0];L=S.L;idv=null;pause=false;der=performance.now();dessine()},reprendre)};
      $(".ret",box).onclick=()=>arret();$("#pp",box).onclick=pauser}
    // repos : passer ou rallonger. Effort : pause, précédent, suivant.
    $("#pp",box).hidden=!r;$("#ma",box).hidden=r;$("#pp",box).textContent=pause?"Reprendre":"Pause";$("#pp",box).classList.toggle("on",pause);
    $(".ctl",box).innerHTML=`<button id="pr" ${i?"":"disabled"}>${I.ret}Précédent</button>`+(r?`<button class="m" id="passe">${i?"Passer le repos":"Commencer"}</button><button class="q" id="plus" aria-label="Ajouter 15 secondes de repos">+15 s</button>`:`<button class="m" id="pa">${pause?"Reprendre":"Pause"}</button><button id="su">${I.av}Suivant</button>`);
    $("#pr",box).onclick=()=>{if(i)i--;ph="repos";reste=5;der=performance.now();dessine()};
    if(r){$("#passe",box).onclick=()=>{if(pause)pauser();debut()};$("#plus",box).onclick=()=>{reste+=15;tic0()}}else{$("#pa",box).onclick=pauser;$("#su",box).onclick=()=>suite()}
    $("#et",box).textContent=r?(i?"Repos. Ensuite :":"Prépare-toi :"):`${x.ph}, ${i+1} sur ${L.length}`;$("#no",box).textContent=e.nom;$("#co",box).textContent=r?e.a:e.b;if(pause)$("video",box)&&$("video",box).pause();tic0()}
  const tic0=()=>{$(".temps",box).textContent=Math.ceil(reste);$(".prog i",box).style.width=(i+(ph==="repos"?0:1-reste/L[i].s))/L.length*100+"%"};
  function debut(){ph="effort";reste=L[i].s;der=performance.now();sonner("debut");vib(120);dessine()}
  function note(){const x=L[i],s=Math.round(x.s-Math.max(0,reste));if(s>4)fait[x.id]=(fait[x.id]||0)+s}
  function suite(){note();const dernier=i>=L.length-1;sonner(dernier?"bravo":"fin");vib([80,60,80]);if(dernier)return bilan(true);reste=L[i].r;i++;ph="repos";der=performance.now();dessine()}
  function arret(){pause=true;if(ph==="effort")note();const s=Object.values(fait).reduce((a,b)=>a+b,0);if(s<30)return fermer();bilan(false)}
  const fini2=()=>S.prog===D.prog&&prog().n>=M.nbSeances(D.prog);
  function bilan(tout){fini=true;clearInterval(timer);const s=Object.values(fait).reduce((a,b)=>a+b,0);if(s<5)return fermer();
    const P=prog(),duProg=S.prog&&S.prog===D.prog&&S.jour===P.n;D.fait.push({d:iso(),t:s,n:S.titre,ex:fait,z:S.z,p:duProg?S.prog:null,tour:duProg?P.tour||0:undefined});
    let boucle=-1;if(duProg&&s>=L.reduce((a,x)=>a+x.s,0)*.6){P.ech=P.ech||{};if(S.m!=null)P.ech[S.m]=M.zoneDe(D.prog,P.n);P.ech[P.n]=S.z;P.n++;delete P.cours;if(P.n%M.parSem(D.prog)===0)boucle=P.n/M.parSem(D.prog)-1}sauver();box.classList.remove("repos");
    box.innerHTML=`${film("e13")}<div class="bas"><h1>${tout?"Séance terminée":"Séance arrêtée, elle compte"}</h1><p class="g" style="margin:8px 0 22px;font-size:18px">${s<60?s+" secondes":mn(s)+" minute"+(mn(s)>1?"s":"")} d'effort, ${Object.keys(fait).length} exercice${Object.keys(fait).length>1?"s":""} différents.</p><h3>C'était comment ?</h3><div class="avis"><button data-q="1">Trop facile</button><button data-q="0">Bien</button><button data-q="-1">Trop dur</button></div><p class="g" id="rq" role="status"></p>${boucle>=0?`<div class="defi fin"><h3>${PROGRAMMES[D.prog].mois?`Mois ${(boucle>>2)+1}, semaine ${boucle%4+1}`:`Semaine ${boucle+1}`} bouclée : ${PROGRAMMES[D.prog].semaines[boucle][0]}</h3><p class="g pt">Ta petite étape, quand tu veux : ${etape(D.prog,boucle)}</p></div>`:""}<button class="go" id="fin" style="margin-top:auto">${fini2()?"Voir mon bilan":"Terminer"}</button></div>`;lancerVideos(box);const n0=D.niveau;
    box.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-q]").forEach(x=>x.setAttribute("aria-pressed",x===b));D.niveau=Math.max(-2,Math.min(3,n0+ +b.dataset.q));if(+b.dataset.q)D.doux=b.dataset.q==="-1";sauver();$("#rq",box).textContent=b.dataset.q==="1"?"Noté. Un peu plus d'effort la prochaine fois.":b.dataset.q==="-1"?"Noté. Plus de repos la prochaine fois.":"Parfait, on garde ce rythme."});$("#fin",box).onclick=()=>{const b=fini2();fermer();if(b)bilanProg()}}
  timer=setInterval(()=>{if(fini)return;const n=performance.now();if(!pause){reste-=(n-der)/1000}der=n;if(reste<=0){reste=0;ph==="repos"?debut():suite()}else tic0()},100);dessine()}
nav.querySelectorAll("button").forEach(b=>b.onclick=()=>({jour,seances,exercices,suivi})[b.dataset.o]());jour();
// raccourci « Mode flemme » de l'icône
if(location.hash==="#flemme"){history.replaceState(null,"",location.pathname);jouer(flemme())}else if(!D.q)quest(0);
addEventListener("hashchange",()=>{if(location.hash==="#flemme"){history.replaceState(history.state,"",location.pathname);if(!lecteur&&!dlgs.length)jouer(flemme())}}); // rappel touché, appli déjà ouverte
// hors ligne : l'appli et toutes les vidéos sont gardées dans le téléphone
if("serviceWorker"in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{});navigator.serviceWorker.ready.then(r=>r.active.postMessage("videos"));navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}
window.__t={creer,total,EX,M,sauver,jour,get D(){return D}};
})();
