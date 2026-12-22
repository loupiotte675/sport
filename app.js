(()=>{
const $=(s,r=document)=>r.querySelector(s),app=$("#app"),nav=$("nav"),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const I={ret:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',haut:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',bas:'<svg viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',av:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7"/></svg>'};
// données gardées dans le téléphone
const CLE="ma-seance",DEF={fait:[],plan:0,duree:15,sauts:true,non:[],perso:[],niveau:0,sons:true,repos:"auto"};let D={...DEF},garde=true;
try{D={...DEF,...JSON.parse(localStorage.getItem(CLE)||"{}")}}catch(e){garde=false}
const sauver=()=>{try{localStorage.setItem(CLE,JSON.stringify(D))}catch(e){garde=false}};
// vraie date
const iso=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`,maj=s=>s[0].toUpperCase()+s.slice(1);
const lundi=()=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return iso(d)};
const numSem=()=>Math.floor((new Date(lundi()+"T12:00")-new Date("2026-01-05T12:00"))/6048e5);
// vidéos
const img=id=>`<div class="media"><img src="videos/${id}.jpg" alt="" loading="lazy"></div>`;
const film=(id,plus="")=>`<div class="media">${plus}<img src="videos/${id}.jpg" alt=""><video data-v="${id}" muted loop playsinline aria-label="${esc(EX[id].nom)}"></video></div>`;
function lancerVideos(r=document){r.querySelectorAll("video[data-v]").forEach(v=>{v.muted=true;v.onerror=()=>v.remove();v.src=`videos/${v.dataset.v}.mp4`;v.play().catch(()=>{})})}
// bouton retour du téléphone : une étape de garde dans l'historique tant qu'il y a un écran à fermer
let lecteur=null,arriere=null,dlg=null,attend=false;
function garder(){if(attend)return;const g=!!(history.state&&history.state.g),b=!!(dlg||lecteur||arriere);if(b&&!g)history.pushState({g:1},"");else if(!b&&g){attend=true;history.back()}}
addEventListener("popstate",()=>{if(attend)attend=false;else{const f=dlg||lecteur||arriere;f&&f()}garder()});
// question en bas de l'écran. Le bouton retour répond comme le 2e bouton.
function question(titre,texte,oui,non){const b=document.createElement("div");b.className="fondq";b.innerHTML=`<div class="quest" role="dialog" aria-modal="true" aria-label="${esc(titre)}"><h2>${titre}</h2><p class="g">${texte}</p><button class="go">${oui[0]}</button><button class="dou">${non[0]}</button></div>`;const f=g=>()=>{b.remove();dlg=null;g();garder()};dlg=f(non[1]);$(".go",b).onclick=f(oui[1]);$(".dou",b).onclick=dlg;document.body.append(b);$(".dou",b).focus({preventScroll:true});garder()}
// ───────── fabrication des séances ─────────
// si presque tout est retiré, on garde quand même de quoi faire une séance
const ok=id=>(D.non.length>tous.length-10||!D.non.includes(id))&&(D.sauts||!EX[id].saut);
const tous=Object.keys(EX);
function melange(t,g){t=[...t];for(let i=t.length-1;i>0;i--){g=(g*1103515245+12345)&0x7fffffff;const j=g%(i+1);[t[i],t[j]]=[t[j],t[i]]}return t}
function paires(ids){return ids.filter(i=>!EX[i].second).map(i=>EX[i].paire&&ok(EX[i].paire)?[i,EX[i].paire]:[i])}
// repos réglé dans Suivi. « Aucun » garde 5 secondes pour changer de position.
const repos=r=>D.repos==="aucun"?5:D.repos==="court"?Math.max(5,Math.round(r/2)):r;
// le temps qui reste est rendu aux exercices, 5 secondes à la fois (pareil des deux côtés), pour tomber juste
function caler(L,T,ph){let g=T-total(L),avant;do{avant=g;for(let i=0;i<L.length;i++){if(L[i].ph!==ph)continue;const n=L[i+1]&&EX[L[i].id].paire===L[i+1].id?2:1;if(g>=5*n)for(let k=0;k<n;k++){L[i+k].s+=5;g-=5}i+=n-1}}while(g<avant);return L}
function creer(zone,min,graine,sem=0){
  const T=min*60,eff=Math.max(20,30+sem*4+D.niveau*5),rep=repos(Math.max(10,20-Math.floor(sem/2)*5-D.niveau*3)),r8=repos(8),L=[];let t=0;
  const met=(id,s,r,ph)=>{L.push({id,s,r,ph});t+=s+r};
  const et=paires(melange(tous.filter(i=>EX[i].z[0]==="etirement"&&!["e01","e13"].includes(i)&&ok(i)),graine+7));
  if(zone==="etirement"){if(ok("e01"))met("e01",30,repos(10),"Échauffement");let k=0,tour=0;while(et.length&&tour<6){const p=et[k];if(t+p.length*(35+r8)+30+r8>T)break;p.forEach(i=>met(i,35,r8,"Étirements"));if(++k>=et.length){k=0;tour++}}if(ok("e13"))met("e13",30,r8,"Étirements");return caler(L,T,"Étirements")}
  const ech=["e01",...melange(["c12","c04","c02","c01"],graine)].filter(ok).slice(0,min<=10?2:min<=15?3:4);ech.forEach(i=>met(i,30,r8,"Échauffement"));
  // place réservée aux étirements de fin
  const nEt=min<=10?2:min<=15?3:5,fin=[];let n=0;for(const p of et){if(n+p.length>nEt)continue;fin.push(...p);n+=p.length;if(n>=nEt)break}
  const Tf=fin.length*(30+r8);
  let pool;if(zone==="complet"){const a=["jambes","haut","ventre"].map((z,k)=>melange(tous.filter(i=>EX[i].z[0]===z&&ok(i)&&!ech.includes(i)),graine+k));pool=[];for(let i=0;i<12;i++)a.forEach(x=>x[i]&&pool.push(x[i]))}
  else pool=melange(tous.filter(i=>EX[i].z.includes(zone)&&ok(i)&&!(ech.includes(i)&&zone!=="cardio")),graine);
  if(!pool.length)pool=tous.filter(i=>EX[i].z[0]!=="etirement"&&ok(i));
  let k=0;while(pool.length&&t+eff+rep+Tf<=T+15){met(pool[k%pool.length],eff,rep,"Séance");k++}
  fin.forEach(i=>met(i,30,r8,"Étirements"));return caler(L,T,"Séance")}
const total=L=>L.reduce((a,x)=>a+x.s+x.r,0),mn=s=>Math.max(1,Math.round(s/60));
const seanceJour=(n=D.plan)=>{const z=SEMAINE[n%7],s=Math.floor(n/7)%4;return{z,titre:ZONES[z].nom,L:creer(z,D.duree,n*31+5,s),jour:n}};
function flemme(){const c=["e01","c03","p01","c12","c15","c10","e04"].filter(ok);return{titre:"Mode flemme",L:(c.length?c:tous.slice(0,4)).slice(0,4).map(id=>({id,s:38-repos(8),r:repos(8),ph:"Mode flemme"}))}}
// ───────── écrans ─────────
let onglet="jour",pile=null;
function vue(h,o,ret){app.innerHTML=h;arriere=ret||(o&&o!=="jour"?jour:null);garder();if(o)onglet=o;nav.querySelectorAll("button").forEach(b=>b.dataset.o===onglet?b.setAttribute("aria-current","page"):b.removeAttribute("aria-current"));scrollTo(0,0);lancerVideos(app)}
const clic=(s,f)=>app.querySelectorAll(s).forEach(b=>b.onclick=()=>f(b));
const choixDuree=()=>`<div class="durees" role="group" aria-label="Durée">${[10,15,20,30].map(m=>`<button data-m="${m}" aria-pressed="${D.duree===m}">${m} <small>min</small></button>`).join("")}</div>`;
function jour(){
  const S=seanceJour(),f=S.L.find(x=>x.ph==="Séance")||S.L[Math.min(1,S.L.length-1)],h=new Date().getHours(),auj=D.fait.some(x=>x.d===iso()),sem=Math.floor(D.plan/7)%4,deb=D.plan-D.plan%28;
  const df=DEFIS[numSem()%DEFIS.length],l=lundi(),fs=D.fait.filter(x=>x.d>=l).reduce((a,x)=>a+Object.entries(x.ex||{}).reduce((b,[i,s])=>b+(df[1].includes(i)?s:0),0),0);
  vue(`<div class="haut"><b>${h<18?"Bonjour":"Bonsoir"}</b><span class="g">${maj(new Date().toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"}))}</span></div>
  ${film(f.id)}<section class="jour"><h1>${S.titre}</h1><p class="g">${auj?"Déjà bougé aujourd'hui, bravo. Voilà la prochaine.":`Séance ${D.plan%28+1} sur 28, semaine ${sem+1}`}</p>${choixDuree()}
  <button class="go" id="go">Commencer</button><button class="dou" id="autre">Choisir une autre séance</button><button class="dou" id="voir">Voir les ${S.L.length} exercices</button><button class="dou" id="fl">J'ai la flemme, 3 minutes</button></section>
  <section class="bloc"><h2>Ton programme de 4 semaines</h2><div class="plan">${Array.from({length:28},(_,i)=>{const n=deb+i;return`<button data-n="${n}" class="${n<D.plan?"f":n===D.plan?"a":""} ${SEMAINE[i%7]==="etirement"?"l":""}" aria-label="Séance ${i+1}, ${ZONES[SEMAINE[i%7]].nom}${n<D.plan?", faite":""}">${i+1}</button>`}).join("")}</div><p class="g pt" style="margin-top:10px">Il avance quand tu fais une séance. Un jour sans, et tu reprends là où tu en étais.</p></section>
  <section class="bloc"><h2>Le défi de la semaine</h2><div class="defi"><h3>${df[0]}</h3><div class="barre"><i style="width:${Math.min(100,fs/df[2]*100)}%"></i></div><p class="g pt">${fs>=df[2]?"Réussi. Un nouveau défi arrive lundi.":`${Math.floor(fs/60)} min ${String(fs%60).padStart(2,"0")} sur ${df[2]/60} min`}</p></div></section>`,"jour");
  clic("[data-m]",b=>{const y=scrollY;D.duree=+b.dataset.m;sauver();jour();scrollTo(0,y)});$("#go").onclick=()=>jouer(S);$("#fl").onclick=()=>jouer(flemme());$("#autre").onclick=seances;$("#voir").onclick=()=>detail(S,jour);clic("[data-n]",b=>detail(seanceJour(+b.dataset.n),jour))}
function detail(S,retour,extra=""){
  let ph="";vue(`<div style="position:relative"><button class="ret" id="ret" aria-label="Retour">${I.ret}</button>${film((S.L.find(x=>x.ph==="Séance")||S.L[0]).id)}</div><div class="titre"><h1>${esc(S.titre)}</h1><p class="g">${mn(total(S.L))} minutes, ${S.L.length} exercices</p></div>${S.regl?`<div class="p">${choixDuree()}</div>`:""}
  ${S.L.map((x,i)=>{const t=x.ph!==ph?`<h2 class="p" style="margin:22px 0 8px">${ph=x.ph}</h2>`:"";return t+`<button class="ligne" data-e="${x.id}">${img(x.id)}<h3>${EX[x.id].nom}</h3><span class="g">${x.s} s</span></button>`}).join("")}<div class="fixe"><button class="go" id="go">Commencer</button>${extra}</div>`,"",retour);
  $("#ret").onclick=retour;$("#go").onclick=()=>jouer(S);clic("[data-e]",b=>fiche(b.dataset.e,()=>S.regl?zone(S.z,S.regl):detail(S.jour!=null?seanceJour(S.jour):S,retour,extra)));if(S.regl)clic("[data-m]",b=>{D.duree=+b.dataset.m;sauver();zone(S.z,S.regl)})}
function zone(z,g){detail({z,titre:ZONES[z].nom,L:creer(z,D.duree,g,Math.floor(D.plan/7)%4),regl:g},seances)}
const listePerso=s=>s.ids.map(id=>({id,s:s.s||30,r:s.r||repos(EX[id].z[0]==="etirement"?8:15),ph:"Séance"}));
const combien=s=>{const m=mn(total(listePerso(s)));return`${s.ids.length} exercice${s.ids.length>1?"s":""}, ${m} minute${m>1?"s":""}`};
function seances(){
  vue(`<div class="titre"><h1>Mes séances</h1>${D.perso.length?"":`<p class="g">Compose la tienne avec seulement les exercices que tu aimes.</p>`}</div>${D.perso.map((s,i)=>`<button class="ligne" data-p="${i}">${img(s.ids[0])}<span><h3>${esc(s.nom)}</h3><span class="g pt">${combien(s)}</span></span>${I.av}</button>`).join("")}<div class="p"><button class="dou" id="new">Composer une séance</button></div>
  <section class="bloc"><h2>Choisis ta séance</h2><p class="g">Échauffement et étirements sont toujours compris.</p></section>${Object.entries(ZONES).map(([k,z])=>`<button class="zone" data-z="${k}">${img(z.img)}<span><h3>${z.nom}</h3><span class="g pt">${z.d}</span></span></button>`).join("")}`,"seances");
  clic("[data-z]",b=>zone(b.dataset.z,1+Math.floor(Math.random()*9999)));$("#new").onclick=()=>composer();
  clic("[data-p]",b=>{const i=+b.dataset.p,s=D.perso[i];detail({titre:s.nom,L:listePerso(s)},seances,`<button class="dou" id="mod">Modifier</button>`);$("#mod").onclick=()=>composer(i)})}
function composer(i){
  const s=i!=null?{...D.perso[i],ids:[...D.perso[i].ids]}:{nom:"",ids:[]};s.s=s.s||30;s.r=s.r||15;
  const choix=(k,t,v)=>`<h2 class="p" style="margin-top:22px">${t}</h2><div class="p"><div class="durees" style="grid-template-columns:repeat(${v.length},1fr);margin:4px 0 0" role="group" aria-label="${t}">${v.map(n=>`<button data-c="${k}" data-v="${n}">${n} <small>s</small></button>`).join("")}</div></div>`;
  vue(`<div class="titre"><h1>${i!=null?"Modifier la séance":"Composer une séance"}</h1><p class="g">Touche les exercices que tu veux faire.</p></div><div class="p"><label class="pt" for="nom">Nom de la séance</label><input class="nom" id="nom" maxlength="30" placeholder="Ma séance du midi" value="${esc(s.nom)}"></div>${choix("s","Effort par exercice",[20,30,40,50,60])}${choix("r","Repos entre les exercices",[5,10,15,20,30])}<section id="ordre"></section><div style="height:14px"></div>${Object.keys(ZONES).filter(z=>z!=="complet").map(z=>`<h2 class="p" style="margin:18px 0 6px">${ZONES[z].nom}</h2>${tous.filter(id=>EX[id].z[0]===z).map(id=>`<button class="ligne" data-a="${id}">${img(id)}<h3>${EX[id].nom}</h3><span class="num"></span></button>`).join("")}`).join("")}<div class="fixe"><button class="go" id="ok"></button><div class="deux"><button class="dou" id="ord">Changer l'ordre</button>${i!=null?`<button class="dou" id="sup">Supprimer</button>`:`<button class="dou" id="ann">Annuler</button>`}</div></div>`,"",seances);
  const maj2=()=>{app.querySelectorAll("[data-a]").forEach(b=>{const n=s.ids.indexOf(b.dataset.a),e=$(".num",b);e.textContent=n<0?"":n+1;e.classList.toggle("on",n>=0);b.setAttribute("aria-pressed",n>=0)});app.querySelectorAll("[data-c]").forEach(b=>b.setAttribute("aria-pressed",s[b.dataset.c]===+b.dataset.v));$("#ok").disabled=!s.ids.length;$("#ord").disabled=s.ids.length<2;$("#ok").textContent=s.ids.length?`Enregistrer ${combien(s).replace(/minutes?/,"min")}`:"Choisis au moins un exercice"};
  // la liste est au-dessus des exercices : on garde l'écran immobile quand elle grandit
  const ordre=()=>{const o=$("#ordre"),h=o.offsetHeight,y=scrollY,haut=o.getBoundingClientRect().bottom<0;o.style.overflowAnchor="none";o.innerHTML=s.ids.length?`<h2 class="p" style="margin-top:26px">L'ordre de ta séance</h2><p class="g pt p" style="margin-bottom:6px">Les flèches font monter ou descendre un exercice.</p>${s.ids.map((id,n)=>`<div class="rang"><b>${n+1}</b>${img(id)}<h3>${EX[id].nom}</h3><button data-o="-1" data-n="${n}" aria-label="Monter ${EX[id].nom}" ${n?"":"disabled"}>${I.haut}</button><button data-o="1" data-n="${n}" aria-label="Descendre ${EX[id].nom}" ${n<s.ids.length-1?"":"disabled"}>${I.bas}</button></div>`).join("")}`:"";if(haut)scrollTo(0,y+o.offsetHeight-h);
    clic("#ordre [data-o]",b=>{const n=+b.dataset.n,v=n+ +b.dataset.o;[s.ids[n],s.ids[v]]=[s.ids[v],s.ids[n]];ordre();maj2()})};
  clic("[data-a]",b=>{const n=s.ids.indexOf(b.dataset.a);n<0?s.ids.push(b.dataset.a):s.ids.splice(n,1);ordre();maj2()});clic("[data-c]",b=>{s[b.dataset.c]=+b.dataset.v;maj2()});$("#ord").onclick=()=>$("#ordre").scrollIntoView({block:"start"});ordre();maj2();
  $("#ok").onclick=()=>{s.nom=$("#nom").value.trim()||"Ma séance";i!=null?D.perso[i]=s:D.perso.push(s);sauver();seances()};if($("#ann"))$("#ann").onclick=seances;if($("#sup"))$("#sup").onclick=()=>{D.perso.splice(i,1);sauver();seances()}}
let filtre="tous";
function exercices(){
  const F=[["tous","Tous"],["jambes","Jambes"],["ventre","Ventre"],["haut","Pecs et bras"],["cardio","Cardio"],["etirement","Étirements"]],l=tous.filter(i=>filtre==="tous"||EX[i].z.includes(filtre));
  vue(`<div class="titre"><h1>${l.length} exercices</h1><p class="g">Touche un exercice pour voir le mouvement.</p></div><div class="filtres">${F.map(([k,n])=>`<button data-f="${k}" aria-pressed="${filtre===k}">${n}</button>`).join("")}</div>${l.map(i=>`<button class="ligne ${D.non.includes(i)?"non":""}" data-e="${i}">${img(i)}<span><h3>${EX[i].nom}</h3>${D.non.includes(i)?`<span class="puce">Retiré de tes séances</span>`:EX[i].saut?`<span class="g pt">Avec sauts</span>`:""}</span>${I.av}</button>`).join("")}`,"exercices");
  clic("[data-f]",b=>{const x=$(".filtres").scrollLeft;filtre=b.dataset.f;exercices();$(".filtres").scrollLeft=x});clic("[data-e]",b=>{const y=scrollY;fiche(b.dataset.e,()=>{exercices();scrollTo(0,y)})})}
function fiche(id,retour){const e=EX[id];
  vue(`<div style="position:relative"><button class="ret" id="ret" aria-label="Retour">${I.ret}</button>${film(id)}</div><div class="titre" style="padding-bottom:0"><h1>${e.nom}</h1></div><div class="p"><dl><dt>Au départ</dt><dd>${e.a}</dd><dt>Le mouvement</dt><dd>${e.b}</dd><dt>À éviter</dt><dd>${e.c}</dd></dl><label class="regle"><span><b>Le garder dans mes séances</b><br><span class="g pt">Décoche si tu ne l'aimes pas</span></span><input type="checkbox" id="g" ${D.non.includes(id)?"":"checked"}></label></div>`,"",retour);
  $("#ret").onclick=retour;$("#g").onchange=ev=>{D.non=D.non.filter(x=>x!==id);if(!ev.target.checked)D.non.push(id);sauver()}}
function chaine(){const j=[...new Set(D.fait.map(x=>x.d))].sort().reverse();if(!j.length)return 0;const e=(a,b)=>Math.round((new Date(a+"T12:00")-new Date(b+"T12:00"))/864e5);if(e(iso(),j[0])>3)return 0;let n=1;for(let i=1;i<j.length&&e(j[i-1],j[i])<=3;i++)n++;return n}
function suivi(){
  const d=new Date(),a=d.getFullYear(),m=d.getMonth(),dec=(new Date(a,m,1).getDay()+6)%7,nb=new Date(a,m+1,0).getDate(),f=new Set(D.fait.map(x=>x.d)),M=D.fait.filter(x=>x.d.startsWith(iso().slice(0,7))),min=mn(M.reduce((s,x)=>s+x.t,0)),n=chaine();
  vue(`<div class="titre"><p class="phrase">${M.length?`<b>${M.length} séance${M.length>1?"s":""}</b> et <b>${min} minute${min>1?"s":""}</b> de sport ce mois-ci.`:"Ta première séance s'affichera ici."}</p>${n>1?`<p class="g">${n} jours de sport dans ta série. Deux jours de pause ne la cassent pas.</p>`:""}</div>
  <section class="p"><h2 style="margin-bottom:12px">${maj(d.toLocaleDateString("fr-FR",{month:"long",year:"numeric"}))}</h2><div class="cal">${["lu","ma","me","je","ve","sa","di"].map(x=>`<span class="t">${x}</span>`).join("")}${"<span></span>".repeat(dec)}${Array.from({length:nb},(_,i)=>{const k=iso(new Date(a,m,i+1));return`<span class="${f.has(k)?"f":""} ${k===iso()?"a":""} ${k>iso()?"v":""}">${i+1}</span>`}).join("")}</div></section>
  <section class="bloc"><h2>Réglages</h2><label class="regle"><span><b>Exercices avec sauts</b><br><span class="g pt">Coupe-les pour les voisins ou les genoux</span></span><input type="checkbox" id="sa" ${D.sauts?"checked":""}></label><label class="regle"><span><b>Bips</b><br><span class="g pt">Au début et à la fin de chaque exercice</span></span><input type="checkbox" id="so" ${D.sons?"checked":""}></label>
  <div class="regle rep"><span><b>Repos entre les exercices</b><br><span class="g pt" id="rt"></span></span><div class="durees" role="group" aria-label="Repos entre les exercices">${[["auto","Automatique"],["court","Court"],["aucun","Aucun"]].map(([k,n])=>`<button data-r="${k}">${n}</button>`).join("")}</div></div>
  <div class="regle"><span><b>Sauvegarde</b><br><span class="g pt">${garde?"Utile si tu changes de téléphone":"Ce navigateur ne garde pas ta progression : pense à la sauvegarder"}</span></span></div><button class="dou" id="ex">Télécharger ma sauvegarde</button><button class="dou" id="im">Remettre une sauvegarde</button><input type="file" id="fi" accept=".json,application/json" hidden><p class="g pt" id="msg" role="status" style="margin-top:10px"></p></section>`,"suivi");
  const majR=()=>{app.querySelectorAll("[data-r]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.r===D.repos));$("#rt").textContent={court:"Deux fois plus court, avec plus d'exercices pour la même durée",aucun:"Juste 5 secondes pour changer de position, avec plus d'exercices pour la même durée"}[D.repos]||"Il s'adapte à ton niveau et à la semaine"};majR();clic("[data-r]",b=>{D.repos=b.dataset.r;sauver();majR()});
  $("#sa").onchange=e=>{D.sauts=e.target.checked;sauver()};$("#so").onchange=e=>{D.sons=e.target.checked;sauver();if(D.sons)bip(880,.3)};
  $("#ex").onclick=()=>{const l=document.createElement("a");l.href=URL.createObjectURL(new Blob([JSON.stringify(D)],{type:"application/json"}));l.download=`ma-seance-${iso()}.json`;l.click()};$("#im").onclick=()=>$("#fi").click();
  $("#fi").onchange=async e=>{try{const j=JSON.parse(await e.target.files[0].text());if(!Array.isArray(j.fait)||!Array.isArray(j.non)||!Array.isArray(j.perso))throw 0;j.non=j.non.filter(i=>EX[i]);j.perso=j.perso.map(s=>({...s,ids:s.ids.filter(i=>EX[i])})).filter(s=>s.ids.length);D={...DEF,...j};sauver();suivi();$("#msg").textContent="Sauvegarde remise en place."}catch(x){$("#msg").textContent="Ce fichier n'est pas une sauvegarde de l'appli. Choisis un fichier ma-seance."}}}
// ───────── lecteur ─────────
let ac;function bip(f,d){if(!D.sons)return;try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume();const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.frequency.value=f;g.gain.setValueAtTime(.3,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start();o.stop(t+d)}catch(e){}}
const vib=x=>{try{navigator.vibrate&&navigator.vibrate(x)}catch(e){}};
function jouer(S){
  if(lecteur)return;app.querySelectorAll("video").forEach(v=>v.pause());
  const L=S.L,box=document.createElement("div");box.className="lect";document.body.append(box);document.body.style.overflow="hidden";
  let i=0,ph="repos",reste=10,der=performance.now(),pause=false,fini=false,verrou,fait={},timer;
  const veille=async()=>{try{verrou=await navigator.wakeLock.request("screen")}catch(e){}};veille();const vis=()=>document.visibilityState==="visible"&&!fini&&veille();document.addEventListener("visibilitychange",vis);
  // bouton retour : on demande avant d'arrêter
  lecteur=()=>{if(fini)return fermer();const av=pause,v=$("video",box);pause=true;v&&v.pause();dessine();question("Arrêter la séance ?","Ce que tu as déjà fait compte quand même.",["Arrêter",()=>arret()],["Continuer",()=>{pause=av;der=performance.now();if(!av&&v)v.play().catch(()=>{});dessine()}])};garder();
  if(D.sons){try{ac=ac||new(window.AudioContext||webkitAudioContext)();ac.resume()}catch(e){}}
  const fermer=()=>{fini=true;lecteur=null;clearInterval(timer);document.removeEventListener("visibilitychange",vis);try{verrou&&verrou.release()}catch(e){}box.remove();document.body.style.overflow="";jour()};
  const pauser=()=>{pause=!pause;der=performance.now();const v=$("video",box);v&&(pause?v.pause():v.play().catch(()=>{}));dessine()};
  let idv;function dessine(){const x=L[i],e=EX[x.id],r=ph==="repos";box.classList.toggle("repos",r);
    if(idv!==x.id){idv=x.id;box.innerHTML=`<div class="prog"><i></i></div>${film(x.id,`<button class="ret" aria-label="Arrêter la séance">${I.x}</button><button class="pau" id="pp"></button>`)}<div class="bas"><p class="g" id="et"></p><h2 id="no"></h2><div class="temps" role="timer"></div><p class="cons" id="co"></p><div class="ctl"></div></div>`;lancerVideos(box);
      $(".ret",box).onclick=()=>arret();$("#pp",box).onclick=pauser}
    // repos : passer ou rallonger. Effort : pause, précédent, suivant.
    $("#pp",box).hidden=!r;$("#pp",box).textContent=pause?"Reprendre":"Pause";$("#pp",box).classList.toggle("on",pause);
    $(".ctl",box).innerHTML=`<button id="pr" ${i?"":"disabled"}>${I.ret}Précédent</button>`+(r?`<button class="m" id="passe">${i?"Passer le repos":"Commencer"}</button><button class="q" id="plus" aria-label="Ajouter 15 secondes de repos">+15 s</button>`:`<button class="m" id="pa">${pause?"Reprendre":"Pause"}</button><button id="su">${I.av}Suivant</button>`);
    $("#pr",box).onclick=()=>{if(i)i--;ph="repos";reste=5;der=performance.now();dessine()};
    if(r){$("#passe",box).onclick=()=>{if(pause)pauser();debut()};$("#plus",box).onclick=()=>{reste+=15;tic0()}}else{$("#pa",box).onclick=pauser;$("#su",box).onclick=()=>suite()}
    $("#et",box).textContent=r?(i?"Repos. Ensuite :":"Prépare-toi :"):`${x.ph}, ${i+1} sur ${L.length}`;$("#no",box).textContent=e.nom;$("#co",box).textContent=r?e.a:e.b;if(pause)$("video",box)&&$("video",box).pause();tic0()}
  const tic0=()=>{$(".temps",box).textContent=Math.ceil(reste);$(".prog i",box).style.width=(i+(ph==="repos"?0:1-reste/L[i].s))/L.length*100+"%"};
  function debut(){ph="effort";reste=L[i].s;der=performance.now();bip(880,.35);vib(120);dessine()}
  function note(){const x=L[i],s=Math.round(x.s-Math.max(0,reste));if(s>4)fait[x.id]=(fait[x.id]||0)+s}
  function suite(){note();bip(520,.55);vib([80,60,80]);if(i>=L.length-1)return bilan(true);reste=L[i].r;i++;ph="repos";der=performance.now();dessine()}
  function arret(){pause=true;if(ph==="effort")note();const s=Object.values(fait).reduce((a,b)=>a+b,0);if(s<30)return fermer();bilan(false)}
  function bilan(tout){fini=true;clearInterval(timer);const s=Object.values(fait).reduce((a,b)=>a+b,0);if(s<5)return fermer();
    D.fait.push({d:iso(),t:s,n:S.titre,ex:fait});if(S.jour===D.plan&&s>=L.reduce((a,x)=>a+x.s,0)*.6)D.plan++;sauver();box.classList.remove("repos");
    box.innerHTML=`${film("e13")}<div class="bas"><h1>${tout?"Séance terminée":"Séance arrêtée, elle compte"}</h1><p class="g" style="margin:8px 0 22px;font-size:18px">${s<60?s+" secondes":mn(s)+" minute"+(mn(s)>1?"s":"")} d'effort, ${Object.keys(fait).length} exercice${Object.keys(fait).length>1?"s":""} différents.</p><h3>C'était comment ?</h3><div class="avis"><button data-q="1">Trop facile</button><button data-q="0">Bien</button><button data-q="-1">Trop dur</button></div><p class="g" id="rq" role="status"></p><button class="go" id="fin" style="margin-top:auto">Terminer</button></div>`;lancerVideos(box);const n0=D.niveau;
    box.querySelectorAll("[data-q]").forEach(b=>b.onclick=()=>{box.querySelectorAll("[data-q]").forEach(x=>x.setAttribute("aria-pressed",x===b));D.niveau=Math.max(-2,Math.min(3,n0+ +b.dataset.q));sauver();$("#rq",box).textContent=b.dataset.q==="1"?"Noté. Un peu plus d'effort la prochaine fois.":b.dataset.q==="-1"?"Noté. Plus de repos la prochaine fois.":"Parfait, on garde ce rythme."});$("#fin",box).onclick=fermer}
  timer=setInterval(()=>{if(fini)return;const n=performance.now();if(!pause){reste-=(n-der)/1000}der=n;if(reste<=0){reste=0;ph==="repos"?debut():suite()}else tic0()},100);dessine()}
nav.querySelectorAll("button").forEach(b=>b.onclick=()=>({jour,seances,exercices,suivi})[b.dataset.o]());jour();
// raccourci « Mode flemme » de l'icône
if(location.hash==="#flemme"){history.replaceState(null,"",location.pathname);jouer(flemme())}
// hors ligne : l'appli et toutes les vidéos sont gardées dans le téléphone
if("serviceWorker"in navigator){navigator.serviceWorker.register("sw.js").catch(()=>{});navigator.serviceWorker.ready.then(r=>r.active.postMessage("videos"));navigator.storage&&navigator.storage.persist&&navigator.storage.persist().catch(()=>{})}
window.__t={creer,total,EX,get D(){return D}};
})();
