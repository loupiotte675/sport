// Parcours complet en 412 × 915. Lancer : node tests/parcours.cjs [adresse]
// L'horloge est accélérée pour faire une vraie séance de 10 minutes en entier.
const {chromium}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path"),A=require("assert");
const R=path.join(__dirname,".."),CAP=path.join(__dirname,"captures");fs.mkdirSync(CAP,{recursive:true});
const T={html:"text/html",js:"text/javascript",css:"text/css",jpg:"image/jpeg",mp4:"video/mp4",png:"image/png",woff2:"font/woff2",webmanifest:"application/manifest+json"};
const srv=http.createServer((q,r)=>{let f=path.join(R,decodeURIComponent(q.url.split("?")[0]));if(f.endsWith("/"))f+="index.html";fs.readFile(f,(e,b)=>{if(e){r.writeHead(404);return r.end()}r.writeHead(200,{"Content-Type":T[f.split(".").pop()]||"text/plain"});r.end(b)})});
(async()=>{
  await new Promise(o=>srv.listen(8099,o));const url=process.argv[2]||"http://localhost:8099/";
  const b=await chromium.launch(),err=[];
  const nouveau=async(sw)=>{const c=await b.newContext({viewport:{width:412,height:915},hasTouch:true,isMobile:true,locale:"fr-FR",timezoneId:"Europe/Paris",serviceWorkers:sw?"allow":"block",acceptDownloads:true});const p=await c.newPage();p.setDefaultTimeout(6000);p.on("pageerror",e=>err.push(e.message));p.on("console",m=>m.type()==="error"&&err.push(m.text()));p.on("response",r=>r.status()>=400&&err.push(r.status()+" "+r.url()));return p};
  const cap=(p,n)=>p.screenshot({path:path.join(CAP,n+".png")}),D=p=>p.evaluate(()=>JSON.parse(localStorage.getItem("ma-seance")||"{}"));
  const bien=n=>console.log("OK  "+n);

  // 1. séance complète de 10 minutes, avec pause et retour en arrière
  let p=await nouveau();await p.clock.install({time:new Date("2026-12-22T19:00:00")});
  await p.addInitScript(()=>{window.bips=0;const o=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(...a){window.bips++;return o.apply(this,a)}});
  await p.goto(url);await p.click("#tard");await p.clock.runFor(500);await p.waitForTimeout(500);await cap(p,"01-accueil");
  A((await p.textContent(".haut")).includes("Mardi 22 décembre"));await p.click('[data-m="10"]');
  const nb=await p.evaluate(()=>+document.querySelector("#voir").textContent.match(/\d+/)[0]);
  await p.click("#voir");await p.clock.runFor(300);await p.waitForTimeout(300);await cap(p,"02-detail");await p.click("#go");await p.clock.runFor(300);await p.waitForTimeout(400);await cap(p,"03-prepare");
  const t=async()=>+await p.textContent(".temps"),et=()=>p.textContent("#et");
  await p.clock.runFor(10500);A((await et()).includes("1 sur "+nb));await p.waitForTimeout(400);await cap(p,"04-effort");
  await p.click("#pa");const t0=await t();await p.clock.runFor(8000);A.equal(await t(),t0);await cap(p,"05-pause");await p.click("#pa");await p.clock.runFor(3000);A(await t()<t0);bien("pause et reprise");
  await p.click("#su");A((await et()).includes("Repos"));A.equal(await p.textContent("#passe"),"Passer le repos");await p.waitForTimeout(400);await cap(p,"20-repos");
  const r0=await t();await p.click("#plus");A.equal(await t(),r0+15);await p.click("#pp");const r1=await t();await p.clock.runFor(5000);A.equal(await t(),r1);A.equal(await p.textContent("#pp"),"Reprendre");await cap(p,"21-repos-pause");await p.click("#pp");await p.clock.runFor(2000);A(await t()<r1);await p.click("#pp");await p.click("#passe");A((await et()).includes("2 sur"));const r2=await t();await p.clock.runFor(2000);A(await t()<r2);bien("repos : passer, +15 s, pause");
  await p.click("#pr");A((await et()).includes("Prépare-toi"));await p.clock.runFor(5500);A((await et()).includes("1 sur "+nb));bien("exercice précédent");
  // bouton retour : il demande, puis on continue
  await p.goBack();await p.waitForSelector(".quest");await cap(p,"06-retour-question");const t1=await t();await p.clock.runFor(4000);A.equal(await t(),t1);await p.click(".quest .dou");await p.clock.runFor(2000);A(await t()<t1);bien("bouton retour pendant la séance : demande, puis continue");
  const b0=await p.evaluate(()=>bips);let i=0;while(!await p.$("#fin")&&i++<1000)await p.clock.runFor(1000);
  A(await p.$("#fin"));A.equal(await p.evaluate(()=>bips)-b0,2*(nb-1)+1);await p.waitForTimeout(400);await cap(p,"07-bilan");
  await p.click('[data-q="1"]');await cap(p,"08-avis");await p.click("#fin");let d=await D(p);A.equal(d.fait.length,1);A.equal(d.progs.remise.n,1);A.equal(d.niveau,1);await p.clock.runFor(300);await p.waitForTimeout(300);await cap(p,"09-accueil-apres");bien(`séance de 10 minutes complète (${nb} exercices, ${d.fait[0].t} s d'effort), un son au début et un à la fin`);

  await p.click("#autre");A.equal(await p.textContent("h1"),"Mes séances");await p.click('[data-o="jour"]');bien("choisir une autre séance");

  // 2. mode flemme
  await p.click("#fl");await p.clock.runFor(11000);A((await et()).includes("Mode flemme, 1 sur 4"));await p.waitForTimeout(300);await cap(p,"10-flemme");i=0;while(!await p.$("#fin")&&i++<400)await p.clock.runFor(1000);await p.click("#fin");d=await D(p);A.equal(d.fait.length,2);A.equal(d.progs.remise.n,1);bien("mode flemme");

  // 3. séance composée
  await p.click('[data-o="seances"]');await p.clock.runFor(300);await p.waitForTimeout(500);await cap(p,"11-seances");await p.click("#new");await p.fill("#nom","Midi <express>");for(const e of["c03","p01","c10"]){const c=p.locator(`[data-a="${e}"]`);await c.scrollIntoViewIfNeeded();const y=(await c.boundingBox()).y;await c.click();const y2=(await c.boundingBox()).y;A(Math.abs(y2-y)<3||e==="c03","l'écran saute de "+(y2-y))}await cap(p,"12-composer");
  await p.click('[data-c="s"][data-v="40"]');await p.click('[data-c="r"][data-v="10"]');await p.click("#ord");await p.click('#ordre [data-o="-1"][data-n="2"]');await p.waitForTimeout(200);await cap(p,"22-ordre");await p.evaluate(()=>scrollTo(0,0));await cap(p,"23-composer-haut");await p.click("#ok");await p.locator("[data-p]").scrollIntoViewIfNeeded();await p.waitForTimeout(300);await cap(p,"13-mes-seances");
  await p.click("[data-p]");await p.waitForTimeout(300);await cap(p,"14-composee");await p.click("#go");i=0;while(!await p.$("#fin")&&i++<400)await p.clock.runFor(1000);await p.click("#fin");d=await D(p);A.equal(d.fait[2].n,"Midi <express>");A.deepEqual(d.fait[2].ex,{c03:40,c10:40,p01:40});A.deepEqual(d.perso[0],{nom:"Midi <express>",ids:["c03","c10","p01"],s:40,r:10});bien("séance composée");

  // 4. exercices, fiche, retour du téléphone
  await p.click('[data-o="exercices"]');await p.waitForTimeout(500);await cap(p,"15-exercices");await p.click('[data-e="e02"]');await p.waitForTimeout(400);await cap(p,"16-fiche");await p.click("label.regle");A.deepEqual((await D(p)).non,["e02","e03"]);
  await p.goBack();await p.waitForSelector(".filtres");await p.goBack();await p.waitForSelector("#fl");A.equal(await p.evaluate(()=>history.state&&history.state.g||0),0);bien("bouton retour : fiche, liste, accueil");
  await p.click('[data-o="seances"]');await p.click('[data-o="jour"]');await p.waitForTimeout(200);A.equal(await p.evaluate(()=>history.state&&history.state.g||0),0);bien("aucune étape fantôme dans l'historique");

  // 5. suivi, sauvegarde et remise
  await p.click('[data-o="suivi"]');await cap(p,"17-suivi");await p.evaluate(()=>scrollTo(0,9e9));await cap(p,"18-reglages");
  const[tel]=await Promise.all([p.waitForEvent("download"),p.click("#ex")]),f=await tel.path();A.equal(tel.suggestedFilename(),"ma-seance-2026-12-22.json");
  await p.evaluate(()=>localStorage.clear());await p.reload();await p.click("#tard");await p.click('[data-o="suivi"]');await p.setInputFiles("#fi",f);await p.waitForFunction(()=>document.querySelector("#msg").textContent.includes("remise"));A.equal((await D(p)).fait.length,3);bien("sauvegarde téléchargée puis remise");
  await p.click("#sa");A.equal(await p.evaluate(()=>["complet","jambes","cardio"].flatMap(z=>__t.creer(z,30,3)).filter(x=>__t.EX[x.id].saut).length),0);bien("option sans sauts");
  const dur=await p.evaluate(()=>{const o=[],D=__t.D;for(const r of["auto","court","aucun"])for(const z of Object.keys(ZONES))for(const m of[10,15,20,30])for(let n=-2;n<4;n++)for(let s=0;s<4;s++)for(let g=0;g<9;g++){D.repos=r;D.niveau=n;D.non=[];const L=__t.creer(z,m,g*31+5,s),e=__t.total(L)-m*60;if(Math.abs(e)>=30)o.push([r,z,m,n,s,g,e]);if(r==="aucun"&&L.some(x=>x.r!==5))o.push("repos")}return o});A.deepEqual(dur,[]);
  for(const k of["court","aucun"]){await p.click(`[data-r="${k}"]`);A.equal((await D(p)).repos,k)}await p.evaluate(()=>scrollTo(0,9e9));await cap(p,"24-reglage-repos");bien("réglage du repos, durée juste sur toutes les séances");
  await p.context().close();

  // 6. raccourci flemme, puis hors ligne avec les vidéos
  p=await nouveau(true);await p.goto(url+"#flemme");A(await p.$(".lect"));bien("raccourci mode flemme");
  const total=await p.evaluate(()=>Object.keys(EX).length*2);let n=0;for(let k=0;k<240&&n<total;k++){await p.waitForTimeout(500);n=await p.evaluate(async()=>(await(await caches.open("sport-videos-v1")).keys()).length)}A.equal(n,total);
  if(!process.argv[2]){srv.close();srv.closeAllConnections()}await p.context().setOffline(true);await p.goto(url);await p.reload();await p.click("#tard");
  await p.waitForFunction(()=>{const v=document.querySelector("video");return v&&v.currentTime>.3&&v.videoWidth>0},null,{timeout:15000});await cap(p,"19-hors-ligne");bien(`hors ligne : appli et ${total/2} vidéos`);
  await b.close();srv.close();A.deepEqual(err,[]);bien("aucune erreur");process.exit(0);
})().catch(e=>{console.error(e);process.exit(1)});
