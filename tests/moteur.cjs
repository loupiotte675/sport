// Vérifie la fabrication des séances sur des milliers de cas. Lancer : node tests/moteur.cjs
const fs=require("fs"),path=require("path"),vm=require("vm"),A=require("assert"),R=path.join(__dirname,"..");
const D={fait:[],non:[],sauts:true,niveau:0,repos:"auto",q:{menager:[]},progs:{}};
const c=vm.createContext({lire:()=>D});vm.runInContext(["data.js","programmes.js","moteur.js"].map(f=>fs.readFileSync(path.join(R,f),"utf8")).join("\n")+";this.M=Moteur(lire);Object.assign(this,{EX,ZONES,MIXTES,PROGRAMMES,MENAGER,DEFIS,SEMBLABLES,FAMILLES})",c);
const{M,EX,ZONES,MIXTES,PROGRAMMES,MENAGER,DEFIS,SEMBLABLES}=c,ids=Object.keys(EX);
A.equal(ids.length,156);for(const i of ids){A(fs.existsSync(path.join(R,"videos",i+".mp4"))&&fs.existsSync(path.join(R,"videos",i+".jpg")),i);if(EX[i].paire)A(EX[EX[i].paire].second)}
A.equal(ids.filter(i=>EX[i].z.includes("fessiers")).length,33);
{const f=Object.values(c.FAMILLES).flatMap(x=>x[1]);A.equal(new Set(f).size,f.length);f.forEach(i=>A(EX[i],i));for(const i of ids)if(EX[i].paire)A.equal(M.famille(i),M.famille(EX[i].paire),i);const sans=ids.filter(i=>EX[i].z[0]!=="etirement"&&!M.famille(i));A.deepEqual(sans.join(" "),"c01 c06 h01 h02 h10 u03 u04 u05 u10 u11 u12 f07 f08 f09 f10","à ranger dans FAMILLES")}
for(const l of[...DEFIS.map(d=>d[1]),...SEMBLABLES,...Object.values(MENAGER).map(m=>m.non)])for(const i of l)A(EX[i],i);
const zones=[...Object.keys(ZONES),...Object.keys(MIXTES)],MEN=[[],["genoux"],["dos"],["poignets"],["voisins"],["genoux","dos","poignets","voisins"]];
let n=0,mini={},ecart=[0,0];
function verifier(L,z,min,sem,men,sauts){n++;const e=M.total(L)-min*60,ou=JSON.stringify([z,min,sem,men,sauts,D.niveau,D.repos,e,L.map(x=>x.id).join(" ")]);
  ecart=[Math.min(ecart[0],e),Math.max(ecart[1],e)];A(Math.abs(e)<30,"durée "+ou);
  L.forEach((x,i)=>{const X=EX[x.id];A(!(X.saut&&(!sauts||men.includes("genoux")||men.includes("voisins"))),"saut "+ou);for(const k of men)A(!MENAGER[k].non.includes(x.id),"interdit "+x.id+ou);
    if(sem<1)A(!["h03","h06","h09","h10","h11","m03","g02"].includes(x.id),ou);if(sem<2||D.doux)A(!["u01","u02","k11","m10","m11","g01","g04","g05"].includes(x.id),ou);
    if(X.paire)A.equal(L[i+1]&&L[i+1].id,X.paire,"côté 2 "+ou);if(X.second)A.equal(EX[L[i-1].id].paire,x.id,"côté 1 "+ou);A(x.s>=20&&x.r>=5,ou);A(x.s<=95,"trop long "+ou);if(i)A(L[i-1].id!==x.id,"répété "+ou)});
  A(!M.tropDeSauts(L),"3 sauts "+ou);A(!M.tropPareil(L),"pas assez alterné "+ou);const k=z+(men.length>1?" tout ménagé":"");mini[k]=Math.min(mini[k]||99,new Set(L.map(x=>x.id)).size)}
for(const z of zones)for(const min of[10,15,20,30])for(const men of MEN)for(const sauts of[true,false])for(const rp of["auto","court","aucun"])for(const nv of[-2,0,3])for(let sem=0;sem<6;sem++)for(let g=0;g<2;g++){Object.assign(D,{q:{menager:men},sauts,repos:rp,niveau:nv,doux:g===1});verifier(M.creer(z,min,g*31+5+sem*217,sem),z,min,sem,men,sauts)}
console.log(`OK  ${n} séances justes, écart de ${ecart.join(" à ")} s, exercices différents au minimum :`,JSON.stringify(mini));for(const k in mini)A(mini[k]>=7,"trop peu varié : "+k);
// règles de choix
Object.assign(D,{q:{menager:[]},sauts:true,repos:"auto",niveau:0,doux:false});
for(let g=0;g<40;g++){const L=M.creer("haut",15,g*31,0);A(L.slice(0,3).every(x=>["u03","u04","u05"].includes(x.id)));A(L.some(x=>["u06","p05","p11","u13"].includes(x.id)));
  for(const z of zones){const l=M.creer(z,10,g*31,2).map(x=>x.id);A(!l.includes("c07")||l.includes("p02"));A(!l.includes("c11")||l.includes("u07"))}}
let pompe=0;for(let g=0;g<40;g++)pompe+=M.creer("haut",20,g*31,2).some(x=>["u01","u02"].includes(x.id));A(pompe>5);console.log("OK  pompes, échauffement, exercices qui se ressemblent");
// programmes entiers, jour après jour, avec tous les rythmes
let jours=0;const vus={};for(const p in PROGRAMMES)for(const f of[2,3,4,5])for(const men of MEN)for(const min of[10,30]){Object.assign(D,{fait:[],q:{seances:f,menager:men},progs:{[p]:{n:0,ech:{}}}});const P=D.progs[p];let d=new Date("2027-01-04T12:00"),av;
  while(P.n<M.nbSeances(p)){const jour=d.toISOString().slice(0,10),{z,m}=M.duJour(p,P.n,jour);A(!av||!M.memes(av,z),`même zone ${p} ${f} ${P.n} ${av} ${z}`);if(m!=null)P.ech[m]=M.zoneDe(p,P.n);P.ech[P.n]=z;
    const sem=Math.floor(P.n/M.parSem(p)),L=M.creer(z,min,P.n*31+5,sem,p);verifier(L,z,min,sem,men,p!=="zero");if(p==="zero"&&!m)A(z==="etirement"||L.some(x=>PROGRAMMES.zero.avant.includes(x.id))||z==="ventre"||men.includes("poignets"),"zéro saut sans ses exercices "+z);L.forEach(x=>(vus[p]=vus[p]||new Set).add(x.id));D.fait.push({d:jour,z});av=z;P.n++;jours++;d=new Date(+d+864e5)}}
console.log(`OK  ${jours} séances de programme enchaînées, jamais deux jours sur la même zone`);
// chaque programme se sert des 28 ajoutés avant les gainages g01 à g05 exercices (Souplesse : que des étirements, aucun des 28 n'en est un)
const NEUFS=ids.slice(-33,-5);A.equal(NEUFS[0],"k01");for(const p in PROGRAMMES){const k=NEUFS.filter(i=>vus[p].has(i)).length;console.log(`    ${PROGRAMMES[p].nom} : ${k} des 28 nouveaux`);A(p==="souplesse"?k===0:k>=5,p)}
{const u=new Set(Object.values(vus).flatMap(s=>[...s]));A.deepEqual([...NEUFS,"g01","g02","g03","g04","g05"].filter(i=>!u.has(i)),[],"jamais proposés")}
// Zéro saut : aucun saut, même permis dans les réglages, y compris avec « Changer »
{let k=0;Object.assign(D,{q:{menager:[]},sauts:true,non:[],niveau:3,progs:{}});for(const z of zones)for(const min of[10,15,20,30])for(let sem=0;sem<4;sem++)for(let g=0;g<12;g++){const L=M.creer(z,min,g*31+5,sem,"zero");A(!L.some(x=>EX[x.id].saut));k++;if(g<2)L.forEach((x,i)=>A(!M.proposer(L,i,z,sem,g,"zero").flat().some(o=>EX[o].saut)))}
A(M.creer("cardio",30,5,2).some(x=>EX[x.id].saut));console.log(`OK  zéro saut : ${k} séances et leurs remplacements, sauts permis dans les réglages`);D.niveau=0}
// Ventre solide : la planche commando dès la semaine 3, jamais avant
{Object.assign(D,{q:{menager:[]},doux:false});let k=0;for(const min of[10,15,20,30])for(let g=0;g<20;g++)for(let sem=0;sem<4;sem++){const a=M.creer("ventre",min,g*31+5,sem,"solide").some(x=>x.id==="g01");A.equal(a,sem>=2);k+=a}console.log(`OK  planche commando dans ${k} séances de ventre sur ${k}, à partir de la semaine 3`)}
// plan de 6 mois : l'effort ne redescend jamais, thèmes différents
{const G=PROGRAMMES.sixmois;A.equal(G.semaines.length,24);A.equal(G.mois.length,6);A.equal(new Set(G.mois.map(m=>m[1].join())).size,6);const e=w=>{const l=M.creer("jambes",20,5,w,"sixmois").filter(x=>x.ph==="Séance");return l.reduce((a,x)=>a+x.s,0)/l.reduce((a,x)=>a+x.s+x.r,0)},v=[...Array(24).keys()].map(e);
for(let w=1;w<24;w++)A(v[w]>=v[w-1]-1e-9,"ça redescend semaine "+(w+1));A(v[23]>v[0]+.15);A(!JSON.stringify(G).includes("légère"));D.q={seances:4,menager:[]};A.equal(M.nbSeances("sixmois"),96);D.progs={sixmois:{n:0,ech:{}}};A.equal(M.zoneDe("sixmois",16),"cardio");A.equal(M.zoneDe("sixmois",95),"cardio");D.q={menager:[]};D.progs={};console.log("OK  plan de 6 mois, part d'effort par semaine :",v.map(x=>Math.round(x*100)).join(" "))}
// un cran plus dur, sauf la semaine légère
{const s=(p,w)=>M.creer("jambes",20,5,w,p).filter(x=>x.ph==="Séance"),e=l=>l.reduce((a,x)=>a+x.s,0)/l.reduce((a,x)=>a+x.s+x.r,0);for(const w of[0,1,2,4,5])A(e(s("remise2",w))>e(s("remise",w)),"cran "+w);A(e(s("remise2",3))<e(s("remise2",2)));console.log("OK  Remise en forme 2 : plus dur, semaine 4 légère")}
{let k=0;for(let g=0;g<60;g++)k+=M.creer("jambes",10,g*31+5,1).some(x=>["m01","m02"].includes(x.id));A(k>12);console.log(`OK  mollets dans ${k} séances « Jambes » de 10 minutes sur 60`)}
// changer
let ch=0,peu=99;for(const men of MEN)for(const z of zones)for(const min of[10,30])for(let g=0;g<3;g++){Object.assign(D,{q:{menager:men}});const L=M.creer(z,min,g*31+5,1);L.forEach((x,i)=>{const pl=M.places(L,i),b=M.proposer(L,i,z,1,g);peu=Math.min(peu,b.length);A(b.length>=4,`peu de choix ${z} ${x.id} ${men} ${b}`);for(const o of b){const N=M.mettre(L,pl,o);A.equal(M.total(N),M.total(L));A(!M.tropDeSauts(N));A(o.every(k=>M.permis(k,1)));ch++}})}
console.log(`OK  ${ch} remplacements possibles, au moins ${peu} choix à chaque fois`);
// presque tout retiré : il reste toujours de quoi faire, sans interdit
D.non=ids.slice(0,115);D.q={menager:["genoux","poignets"]};for(const z of zones)for(const m of[10,30])verifier(M.creer(z,m,5,0),z,m,0,D.q.menager,true);
A.equal(M.recaler(7,5,3),5);A.equal(M.recaler(10,5,3),6);console.log("OK  presque tout retiré, et changement de rythme");
