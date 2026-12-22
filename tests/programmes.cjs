// Questionnaire, programmes et bouton « Changer », en 412 × 915. Lancer : node tests/programmes.cjs [adresse]
const {chromium}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path"),A=require("assert");
const R=path.join(__dirname,".."),CAP=path.join(__dirname,"captures");fs.mkdirSync(CAP,{recursive:true});
const T={html:"text/html",js:"text/javascript",css:"text/css",jpg:"image/jpeg",mp4:"video/mp4",png:"image/png",woff2:"font/woff2"};
const srv=http.createServer((q,r)=>{let f=path.join(R,decodeURIComponent(q.url.split("?")[0]));if(f.endsWith("/"))f+="index.html";fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{"Content-Type":T[f.split(".").pop()]||"text/plain"});r.end(b)})});
const PROFILS=[
 {n:"ventre, 3 séances, 15 min, je reprends, genoux",r:[["Perdre du ventre"],["3 séances"],["15 minutes"],["Je reprends"],["Mes genoux"]],p:"ventre",tot:18},
 {n:"pecs et dos, 4 séances, 20 min, moyen, poignets",r:[["Des pecs et des bras","Un dos et un cou"],["4 séances"],["20 minutes"],["Moyen"],["Mes poignets"]],p:"pecs",tot:24},
 {n:"fessiers, 5 séances, 30 min, en forme, rien",r:[["Des fessiers plus fermes"],["5 séances"],["30 minutes"],["En forme"],["Rien"]],p:"fessiers",tot:30},
 {n:"dos, 2 séances, 10 min, je reprends, tout à ménager",r:[["Un dos et un cou"],["2 séances"],["10 minutes"],["Je reprends"],["Mes genoux","Mon dos","Mes poignets","Mes voisins"]],p:"dos",tot:8},
 {n:"souffle, 5 séances, 15 min, moyen, voisins",r:[["Retrouver du souffle"],["5 séances"],["15 minutes"],["Moyen"],["Mes voisins"]],p:"souffle",tot:20}];
(async()=>{
  await new Promise(o=>srv.listen(8097,o));const url=process.argv[2]||"http://localhost:8097/",b=await chromium.launch(),err=[],bien=n=>console.log("OK  "+n);
  const nouveau=async etat=>{const c=await b.newContext({viewport:{width:412,height:915},hasTouch:true,isMobile:true,locale:"fr-FR",timezoneId:"Europe/Paris",serviceWorkers:"block"}),p=await c.newPage();p.setDefaultTimeout(5000);p.on("pageerror",e=>err.push(e.message));p.on("response",r=>r.status()>=400&&err.push(r.url()));await p.clock.install({time:new Date("2026-12-22T19:00:00")});if(etat)await p.addInitScript(e=>{if(!localStorage.getItem("ma-seance"))localStorage.setItem("ma-seance",e)},JSON.stringify(etat));await p.goto(url);return p};
  const cap=async(p,n,plein)=>{await p.waitForTimeout(350);await p.screenshot({path:path.join(CAP,n+".png"),fullPage:!!plein})},D=p=>p.evaluate(()=>JSON.parse(localStorage.getItem("ma-seance")));
  const finir=async p=>{for(let k=0;k<1200&&!await p.$("#fin");k++)await p.clock.runFor(2000)};

  // 1. les profils
  let k=0;for(const f of PROFILS){k++;const p=await nouveau();for(let q=0;q<5;q++){for(const t of f.r[q])await p.locator("[data-v]",{hasText:t}).first().click();if(k===1||q===4&&k===4)await cap(p,`p${k}-question${q+1}`);if(q===0||q===4)await p.click("#ok")}
    await cap(p,`p${k}-resultat`,true);const txt=await p.textContent("main");if(f.p==="ventre")A(txt.includes("bien manger"));A(!/calorie|kilo/i.test(txt));await p.click("#go");const d=await D(p);A.equal(d.prog,f.p);
    const pb=await p.evaluate(tot=>{const{M,creer,EX,total,D}=__t,p=D.prog,o=[];if(M.nbSeances(p)!==tot)o.push("total "+M.nbSeances(p));for(let n=0;n<tot;n++){const L=creer(M.zoneDe(p,n),D.duree,n*31+5,Math.floor(n/M.parSem(p)));if(Math.abs(total(L)-D.duree*60)>=30)o.push("durée");for(const x of L)if(!M.permis(x.id,Math.floor(n/M.parSem(p))))o.push(x.id);if(L.length<10)o.push("court")}return o},f.tot);A.deepEqual(pb,[]);
    await cap(p,`p${k}-accueil`,k===1);await p.context().close();bien("profil "+f.n)}

  // 2. mon téléphone aujourd'hui : la progression passe dans « Remise en forme »
  const avant={fait:[{d:"2026-12-21",t:400,n:"Pecs, bras et dos",ex:{p05:60}}],plan:10,duree:15,sauts:true,non:["c08"],perso:[{nom:"Midi",ids:["c03","p01"],s:40,r:10}],niveau:1,sons:true,repos:"court"};
  let p=await nouveau(avant);await cap(p,"m1-premiere-ouverture");await p.click("#tard");let d=await D(p);A.equal(d.progs.remise.n,10);A.deepEqual([d.non,d.perso,d.repos,d.niveau,d.fait.length],[["c08"],avant.perso,"court",1,1]);A((await p.textContent("main")).includes("Séance 11 sur 28"));await cap(p,"m2-accueil",true);await p.reload();A(!await p.$(".qz"));bien("progression, réglages et séances perso gardés");
  await p.click("#prog");await cap(p,"m3-programme",true);await p.click("#pause");await cap(p,"m4-pause");A((await p.textContent("h1")).includes("pause"));await p.click("#go");await p.click("#prog");await p.click("#chp");await cap(p,"m5-liste",true);await p.click('[data-g="fessiers"]');A.equal((await D(p)).prog,"fessiers");await p.click("#prog");await p.click("#chp");await p.click('[data-g="remise"]');A((await p.textContent("main")).includes("Séance 11 sur 28"));bien("pause, changement et retour sans rien perdre");

  // 3. changer dans la liste
  await p.click("#voir");await cap(p,"c1-liste");const noms=()=>p.$$eval("[data-e]",l=>l.map(x=>x.dataset.e)),dur=()=>p.$$eval("[data-e] .pt",l=>l.map(x=>x.textContent).join());let n0=await noms(),d0=await dur();const seul=await p.evaluate(()=>Object.values(__t.EX).filter(x=>!x.paire&&!x.second).map(x=>x.id));
  const i=n0.findIndex((x,j)=>j>1&&seul.includes(x));await p.click(`[data-x="${i}"]`);await p.waitForTimeout(500);await cap(p,"c2-choix");A((await p.$$("[data-k]")).length>=4);await p.click('[data-k="1"]');await cap(p,"c3-toujours");await p.locator(".quest .go").click();let n1=await noms();A.notEqual(n1[i],n0[i]);A.equal(await dur(),d0);A.equal(n1.filter((x,j)=>x!==n0[j]).length,1);A(!(await D(p)).non.includes(n0[i]));
  await p.goBack();await p.waitForSelector("#fl");await p.click("#voir");A.deepEqual(await noms(),n1);bien("changer juste cette fois, gardé en revenant");
  const j=n1.findIndex((x,z)=>z>i&&seul.includes(x));await p.click(`[data-x="${j}"]`);await p.click('[data-k="0"]');await p.goBack();await p.waitForTimeout(100);A(await p.$(".choix"));A(!await p.$(".quest"));await p.click('[data-k="0"]');await p.locator(".quest .dou").click();A((await D(p)).non.includes(n1[j]));
  await p.click('[data-o="exercices"]');await p.click(`[data-e="${n1[j]}"]`);await p.click("label.regle");A(!(await D(p)).non.includes(n1[j]));bien("changer pour toujours, et remise depuis la fiche");
  // en deux côtés
  await p.click('[data-o="seances"]');await p.click('[data-z="fessiers"]');n0=await noms();const paire=await p.evaluate(l=>l.findIndex(x=>__t.EX[x].paire&&__t.EX[x].z.includes("fessiers")),n0);A(paire>=0);await p.click(`[data-x="${paire+1}"]`);await cap(p,"c4-deux-cotes");await p.click('[data-k="0"]');await p.locator(".quest .go").click();n1=await noms();A.notEqual(n1[paire],n0[paire]);A.notEqual(n1[paire+1],n0[paire+1]);A.equal(n1.filter((x,z)=>x!==n0[z]).length,2);bien("deux côtés changés ensemble");
  // pendant la séance
  await p.click("#go");await p.clock.runFor(16000);await cap(p,"c5-lecteur");const t=()=>p.textContent(".temps"),t0=await t(),nom=await p.textContent("#no");await p.click("#ch");await p.clock.runFor(9000);A.equal(await t(),t0);await cap(p,"c6-lecteur-choix");await p.goBack();await p.waitForTimeout(100);A(!await p.$(".choix"));await p.clock.runFor(2000);A(+await t()<+t0);
  await p.click("#ch");await p.click('[data-k="0"]');await p.locator(".quest .go").click();A.notEqual(await p.textContent("#no"),nom);A((await p.textContent("#et")).includes("Prépare-toi"));await p.clock.runFor(6000);A((await p.textContent("#et")).includes("1 sur"));bien("changer pendant la séance : chrono en pause, puis le nouveau");
  await p.click(".lect .ret");if(await p.$("#fin"))await p.click("#fin");await p.context().close();

  // 4. fin de semaine, avis « trop dur », fin de programme
  p=await nouveau({fait:[],plan:0,duree:10,sauts:true,non:[],perso:[],niveau:0,sons:false,prog:"souffle",progs:{remise:{n:3,tour:0,ech:{}},souffle:{n:4,tour:0,ech:{}}},q:{buts:["souffle"],seances:5,niveau:0,menager:[]}});
  await p.click("#go");await finir(p);await cap(p,"f1-semaine");A((await p.textContent(".lect")).includes("Semaine 1 bouclée"));await p.click('[data-q="-1"]');await p.click("#fin");d=await D(p);A.equal(d.progs.souffle.n,5);A.equal(d.doux,true);A.equal(d.fait[0].p,"souffle");bien("fin de semaine et étape");
  const z0=d.fait[0].z,h=await p.textContent("h1");A.notEqual(h,"Cardio");await cap(p,"f2-ordre-change");bien(`pas deux fois la même zone (${z0}, puis ${h})`);
  await p.click("#fl");await finir(p);await p.click("#fin");A.equal((await D(p)).progs.souffle.n,5);bien("le mode flemme compte, sans avancer le programme");
  await p.evaluate(()=>{const D=__t.D;D.progs.souffle.n=19;__t.sauver();__t.jour()});await p.click("#go");await finir(p);A.equal(await p.textContent("#fin"),"Voir mon bilan");await p.click("#fin");await cap(p,"f3-bilan",true);await p.click('[data-o="jour"]');A.equal(await p.textContent("h1"),"Programme terminé");await cap(p,"f4-termine");await p.click("#go");await p.locator("[data-g]").first().click();A.notEqual((await D(p)).prog,"souffle");bien("bilan de fin et suite");
  // 5. les réponses se changent dans Suivi
  await p.click('[data-o="suivi"]');await cap(p,"s1-suivi",true);await p.click("#qz");A.equal(await p.getAttribute('[data-v="4"]',"aria-pressed"),"true");await p.goBack();await p.waitForSelector("#mp");bien("réponses modifiables dans Suivi");
  await p.click('[data-o="exercices"]');A.equal(await p.textContent("h1"),"123 exercices");await p.click('[data-f="cou"]');A.equal(await p.textContent("h1"),"14 exercices");await cap(p,"s2-cou");await p.click('[data-o="seances"]');await cap(p,"s3-seances",true);await p.click("#new");await p.click('[data-a="s10"]');await p.click('[data-a="p01"]');await p.click("#ord");await cap(p,"s4-composer");await p.click('#ordre [data-o="1"][data-n="0"]');await p.click("#ok");A.deepEqual((await D(p)).perso[0].ids,["p01","s10","s13"]);bien("composer garde les deux côtés ensemble");
  await b.close();srv.close();A.deepEqual(err,[]);bien("aucune erreur");process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
