// Fabrication des séances. Aucun affichage ici. lire() rend les réglages et la progression.
const Moteur=(lire=>{
const tous=Object.keys(EX),total=L=>L.reduce((a,x)=>a+x.s+x.r,0);
const info=z=>ZONES[z]||MIXTES[z];
function melange(t,g){t=[...t];for(let i=t.length-1;i>0;i--){g=(g*1103515245+12345)&0x7fffffff;const j=g%(i+1);[t[i],t[j]]=[t[j],t[i]]}return t}
// ── ce qui est permis ──
const menage=()=>((lire().q||{}).menager||[]).filter(k=>MENAGER[k]);
// le programme en train d'être fabriqué : certains ont leurs propres règles (sansSauts, avant, cran)
let enCours=null;const pour=(p,f)=>{const a=enCours;enCours=PROGRAMMES[p]||null;try{return f()}finally{enCours=a}};
const sansSauts=()=>!lire().sauts||!!(enCours&&enCours.sansSauts)||menage().some(k=>MENAGER[k].sauts);
// les interdits (ménager, sauts, semaine) ne cèdent jamais
const permis=(id,sem=9)=>!(EX[id].saut&&sansSauts())&&!menage().some(k=>MENAGER[k].non.includes(id))&&(sem>=1||!SAUTS_S2.includes(id))&&(sem>=2&&!lire().doux||!DURS_S3.includes(id));
const ok=(id,sem)=>permis(id,sem)&&!lire().non.includes(id);
// un exercice en deux côtés est un seul bloc : [côté 1, côté 2]
const bloc=id=>EX[id].paire?[id,EX[id].paire]:[id];
function blocs(ids,sem,test=ok){return ids.filter(i=>!EX[i].second).map(bloc).filter(b=>b.every(i=>test(i,sem)))}
// si trop d'exercices sont retirés, on reprend parmi eux plutôt que de tomber à court (jamais parmi les interdits)
function choisir(filtre,sem,mini=1){const t=tous.filter(filtre),a=blocs(t,sem);return a.length>=mini?a:blocs(t,sem,permis)}
// ── ordre ──
const alterne=(...l)=>{const r=[],n=Math.max(...l.map(x=>x.length));for(let i=0;i<n;i++)l.forEach(x=>x[i]&&r.push(x[i]));return r};
const mele=(a,b,n)=>{const r=[],B=[...b];a.forEach((x,i)=>{r.push(x);if((i+1)%n===0&&B.length)r.push(B.shift())});return[...r,...B]};
// deux exercices qui se ressemblent : le préféré prend la première place, l'autre passe à la fin
function trier(p){const o=[...p],fin=[];for(const f of SEMBLABLES){const k=o.map((b,i)=>f.includes(b[0])?i:-1).filter(i=>i>=0);if(k.length<2)continue;const m=k.map(i=>o[i]).sort((a,b)=>f.indexOf(a[0])-f.indexOf(b[0]));o[k[0]]=m[0];fin.push(...m.slice(1));k.slice(1).reverse().forEach(i=>o.splice(i,1))}return[...o,...fin]}
const DOS=["u07","p12","c11","u08","u09","u10","p07","m14","m16","m17","f18"];
const HANCHES=["e02","e06","e07","e08","e11","c13","c15","e04","n08","n10","n13","n14"];
function reserve(zone,sem,g){
  const m=(f,k=0)=>melange(choisir(i=>!BRAS_ECH.includes(i)&&f(EX[i],i),sem),g+k),z0=z=>x=>x.z[0]===z;
  if(zone==="complet")return alterne(m(z0("jambes")),m(z0("haut"),1),m(z0("ventre"),2));
  // sans sauts ni appui sur les mains, il reste peu de cardio : des mouvements amples prennent le relais
  const cardio=()=>{const a=m(z0("cardio")),b=m((x,i)=>x.z[0]!=="cardio"&&x.z.includes("cardio"),1),c=mele(a,b,3);return c.length>=6?c:alterne(c,m((x,i)=>["f05","c03","p09","f17","p13","p08","p02"].includes(i),2))};
  if(zone==="cardio")return cardio();
  if(zone==="cardioventre")return alterne(cardio().filter(b=>EX[b[0]].z[0]!=="ventre"),m(z0("ventre"),1));
  if(zone==="dosgainage")return alterne(m((x,i)=>["c11","p12","u07","u08","u09","u10","p07"].includes(i)),m((x,i)=>["c10","p13","p14","s10","s11","s12","s16","h14","p15","k03","k08"].includes(i),1));
  if(zone==="dos")return m((x,i)=>DOS.includes(i));
  if(zone==="haut")return mele(alterne(m((x,i)=>POMPES.includes(i)),m((x,i)=>x.z[0]==="haut"&&!POMPES.includes(i),1)),m(x=>x.z[0]!=="haut"&&x.z.includes("haut"),2),4);
  if(zone==="fessiers")return m(x=>x.z.includes("fessiers"));
  return mele(m(z0(zone)),m(x=>x.z[0]!==zone&&x.z.includes(zone),1),3)}
// ── durée ──
// repos réglé dans Suivi. « Aucun » garde 5 secondes pour changer de position.
const repos=r=>{const k=lire().repos;return k==="aucun"?5:k==="court"?Math.max(5,Math.round(r/2)):r};
// semaine 1 facile, puis un peu plus d'effort ou un peu moins de repos. La 4e est plus légère.
const EFFORT=[30,35,35,30,40,40],REPOS=[20,20,15,20,15,12];
const charge=sem=>{const n=lire().niveau,s=Math.min(sem,5);
  // plan de plusieurs mois : l'effort monte et le repos baisse du début à la fin, jamais l'inverse
  const c=enCours&&enCours.cran&&s!==3?enCours.cran:0,w=Math.min(sem,23),[e,r]=enCours&&enCours.mois?[30+5*Math.floor(w/5),20-Math.round(w*8/23)]:[EFFORT[s],REPOS[s]];
  return{eff:Math.max(20,e+(n+c)*5),rep:repos(Math.max(10,r-(n+c)*3))}};
// le temps qui reste est rendu aux exercices, 5 secondes à la fois (pareil des deux côtés), pour tomber juste
function caler(L,T,ph){let g=T-total(L),avant;do{avant=g;for(let i=0;i<L.length;i++){if(L[i].ph!==ph)continue;const n=L[i+1]&&EX[L[i].id].paire===L[i+1].id?2:1;if(g>=5*n)for(let k=0;k<n;k++){L[i+k].s+=5;g-=5}i+=n-1}}while(g<avant);return L}
const sautsFin=L=>{let n=0;while(n<L.length&&EX[L[L.length-1-n].id].saut)n++;return n};
// ── alterner : jamais trop d'exercices de suite sur les mêmes muscles ──
const famille=id=>Object.keys(FAMILLES).find(f=>FAMILLES[f][1].includes(id));
const alterneBien=(L,b)=>{const f=famille(b[0]);if(!f)return true;let n=0,k=L.length;while(k&&famille(L[k-1].id)===f){k--;if(!EX[L[k].id].second)n++}return n<FAMILLES[f][0]&&L.length-k+b.length<=FAMILLES[f][0]+1};
const tropPareil=L=>L.some((x,i)=>!EX[x.id].second&&x.ph==="Séance"&&!alterneBien(L.slice(0,i),EX[x.id].paire?[x.id,EX[x.id].paire]:[x.id]));
const creer=(zone,min,graine,sem=0,p=null)=>pour(p,()=>fabriquer(zone,min,graine,sem));
function fabriquer(zone,min,graine,sem){
  const T=min*60,{eff,rep}=charge(sem),r8=repos(8),L=[];let t=0;
  const met=(b,s,r,ph)=>b.forEach(id=>{L.push({id,s,r,ph});t+=s+r});
  if(zone==="etirement"||zone==="cou"||zone==="hanches"){
    const[deb,fin]=zone==="cou"?["n06","n13"]:zone==="hanches"?["n07","e13"]:["e01","e13"],P=melange(choisir(i=>(zone==="hanches"?HANCHES.includes(i)||HANCHES.some(h=>EX[h].paire===i):EX[i].z.includes(zone))&&i!==deb&&i!==fin,sem,4),graine+7);
    const unDe=(id)=>ok(id,sem);if(unDe(deb))met([deb],30,repos(10),"Échauffement");
    const Tf=unDe(fin)?30+r8:0;for(;;){const k=P.findIndex(b=>t+b.length*(35+r8)+Tf<=T+5);if(k<0)break;const[b]=P.splice(k,1);met(b,35,r8,"Étirements");P.push(b)}
    if(Tf)met([fin],30,r8,"Étirements");return caler(L,T,"Étirements")}
  const base=melange(["c12","c04","c02","c01","h01"],graine),ech=(zone==="haut"||zone==="dosgainage"||zone==="dos"?[...melange(BRAS_ECH,graine),"e01",...base]:["e01",...base]).filter(i=>ok(i,sem)).slice(0,min<=10?2:min<=15?3:4);
  met(ech,30,r8,"Échauffement");
  // place réservée aux étirements de fin
  const nEt=min<=10?2:min<=15?3:5,fin=[];for(const b of trier(melange(choisir(i=>EX[i].z[0]==="etirement"&&!["e01","e13","n06"].includes(i),sem,4),graine+7)))if(fin.length+b.length<=nEt)fin.push(...b);
  const Tf=fin.length*(30+r8);
  let P=trier(reserve(zone,sem,graine));const dehors=b=>!ech.includes(b[0]);if(P.filter(dehors).length>3)P=P.filter(dehors);
  if(enCours&&enCours.avant){const a=b=>enCours.avant.includes(b[0]);P=zone==="complet"?mele(P.filter(b=>!a(b)),melange(blocs(enCours.avant,sem),graine),2):[...P.filter(a),...P.filter(b=>!a(b))]}
  // de quoi souffler quand il ne reste que des sauts
  const pause=["jambes","fessiers"].includes(zone)?"abdos":"debout",calmes=melange(choisir(i=>!EX[i].saut&&!BRAS_ECH.includes(i)&&EX[i].z[0]!=="etirement",sem),graine+3).sort((a,b)=>(famille(b[0])===pause)-(famille(a[0])===pause));if(!P.length)P=[...calmes];
  const va=b=>t+b.length*(eff+rep)+Tf<=T+15&&!(EX[b[0]].saut&&sautsFin(L)>=2)&&!(P.length>1&&L.length&&L[L.length-1].id===b[b.length-1]);
  // d'abord du neuf qui alterne bien dans la zone, puis un exercice d'ailleurs pour reposer ce qui vient de travailler
  const neuf=b=>!L.some(x=>x.id===b[0]),bien=b=>va(b)&&alterneBien(L,b);
  for(;;){const b=P.find(b=>neuf(b)&&bien(b))||calmes.find(b=>neuf(b)&&bien(b))||P.find(bien)||calmes.find(bien)||P.find(va)||calmes.find(va);if(!b)break;
    const k=P.indexOf(b);if(k>=0)P.push(P.splice(k,1)[0]);met(b,eff,rep,"Séance")}
  met(fin,30,r8,"Étirements");return caler(L,T,"Séance")}
function flemme(){const c=["e01","c03","p01","c12","c15","c10","e04","f13","u07"].filter(i=>ok(i,0)),l=c.length>=4?c:["e01","c03","p01","c12","c10","f13"].filter(i=>permis(i,0));return{titre:"Mode flemme",L:l.slice(0,4).map(id=>({id,s:38-repos(8),r:repos(8),ph:"Mode flemme"}))}}
// ── changer un exercice ──
// les places occupées par l'exercice i : une, ou deux pour un exercice en deux côtés
function places(L,i){const e=EX[L[i].id];if(e.second&&i&&EX[L[i-1].id].paire===L[i].id)return[i-1,i];if(e.paire&&L[i+1]&&L[i+1].id===e.paire)return[i,i+1];return[i]}
function mettre(L,pl,b){return L.map((x,j)=>pl.includes(j)?{...x,id:b[pl.indexOf(j)]||b[0]}:x)}
const tropDeSauts=L=>L.some((x,i)=>i>1&&[0,1,2].every(k=>EX[L[i-k].id].saut));
// 5 exercices de la même zone. Une place simple reçoit un exercice simple, pour garder la même durée.
const proposer=(L,i,zone,sem,g=1,p=null)=>pour(p,()=>remplacants(L,i,zone,sem,g));
function remplacants(L,i,zone,sem,g){const pl=places(L,i),e=EX[L[pl[0]].id],z=e.z.includes(zone)?zone:e.z[0],ech=L[i].ph==="Échauffement"&&e.z[0]!=="etirement"||L[i].id==="e01";
  const dedans=b=>L.some(x=>x.id===b[0]),bon=b=>b[0]!==e.id&&b.length<=pl.length&&!tropDeSauts(mettre(L,pl,b)),deux=b=>pl.length-b.length,pareil=b=>tropPareil(mettre(L,pl,b));
  const pris=[],ajoute=l=>melange(l.filter(bon),g).sort((a,b)=>dedans(a)-dedans(b)||pareil(a)-pareil(b)||deux(a)-deux(b)).forEach(b=>{if(pris.length<5&&!pris.some(p=>p[0]===b[0]))pris.push(b)});
  if(ech)ajoute(blocs(["e01","c12","c04","c02","c01","h01",...BRAS_ECH],sem));
  if(zone==="dos"&&!ech&&DOS.includes(e.id))ajoute(blocs(DOS,sem));
  ajoute(blocs(tous.filter(k=>EX[k].z.includes(z)&&(ech||!BRAS_ECH.includes(k))),sem));
  if(pris.length<4)ajoute(blocs(tous.filter(k=>EX[k].z[0]!=="etirement"===(e.z[0]!=="etirement")&&!BRAS_ECH.includes(k)),sem));
  return pris}
// ── programmes ──
const nbSem=p=>PROGRAMMES[p].semaines.length,parSem=p=>PROGRAMMES[p].fixe?PROGRAMMES[p].type.length:Math.min(PROGRAMMES[p].type.length,(lire().q||{}).seances||PROGRAMMES[p].type.length);
const nbSeances=p=>nbSem(p)*parSem(p);
const typeDe=(p,n)=>{const G=PROGRAMMES[p],F=parSem(p),m=G.mois&&G.mois[Math.min(Math.floor(n/F)>>2,G.mois.length-1)];return(m?m[1]:G.type)[n%F]};
const zoneDe=(p,n)=>(lire().progs[p].ech||{})[n]||typeDe(p,n);
// deux jours de suite, jamais la même zone (sauf étirements et cou)
const MUSCLES={jambes:["jambes"],fessiers:["jambes"],ventre:["ventre"],haut:["haut"],cardio:["cardio"],cardioventre:["cardio","ventre"],dosgainage:["haut","ventre"],complet:["complet"],etirement:[],cou:[],hanches:[],dos:["haut"]};
const memes=(a,b)=>MUSCLES[a].some(m=>MUSCLES[b].includes(m));
const zoneFaite=x=>x.z||(x.n==="Jambes et fessiers"?"jambes":Object.keys(ZONES).find(z=>ZONES[z].nom===x.n));
function duJour(p,n,jour){const z=zoneDe(p,n),f=lire().fait,h=new Date(jour+"T12:00").getTime();
  const rec=f.filter(x=>zoneFaite(x)&&Math.round((h-new Date(x.d+"T12:00"))/864e5)<=1).slice(-1).map(zoneFaite);
  if(!rec.some(r=>memes(r,z)))return{z};
  for(let m=n+1;m<Math.min(n+7,nbSeances(p));m++)if(!rec.some(r=>memes(r,zoneDe(p,m))))return{z:zoneDe(p,m),m};
  return{z:rec.includes("complet")?"etirement":"complet"}}
// le nombre de séances par semaine change : on garde la même semaine et ce qui y est déjà fait
const recaler=(n,av,ap)=>Math.floor(n/av)*ap+Math.min(n%av,ap);
return{tous,total,info,menage,sansSauts,permis,ok,bloc,creer,flemme,repos,places,mettre,proposer,tropDeSauts,tropPareil,famille,nbSem,parSem,nbSeances,typeDe,zoneDe,duJour,memes,recaler}});
