// Vérifie les sons et leurs réglages. Lancer : node tests/sons.cjs [adresse]
const {chromium}=require("playwright"),http=require("http"),fs=require("fs"),path=require("path"),A=require("assert"),R=path.join(__dirname,"..");
const srv=http.createServer((q,r)=>{let f=path.join(R,q.url.split("?")[0]);if(f.endsWith("/"))f+="index.html";fs.readFile(f,(e,b)=>{r.writeHead(e?404:200,{"Content-Type":{html:"text/html",js:"text/javascript",css:"text/css"}[f.split(".").pop()]||"application/octet-stream"});r.end(b)})});
(async()=>{await new Promise(o=>srv.listen(8096,o));const b=await chromium.launch(),c=await b.newContext({viewport:{width:412,height:915},isMobile:true,hasTouch:true,serviceWorkers:"block"}),p=await c.newPage(),err=[],bien=n=>console.log("OK  "+n);p.setDefaultTimeout(5000);p.on("pageerror",e=>err.push(e.message));
  await p.addInitScript(()=>{if(!localStorage.getItem("ma-seance"))localStorage.setItem("ma-seance",JSON.stringify({fait:[],plan:0,duree:10,non:[],perso:[],sauts:true,sons:true,niveau:0,q:{}}));window.joues=[];const o=AudioBufferSourceNode.prototype.start;AudioBufferSourceNode.prototype.start=function(t){joues.push({d:this.buffer.duration,etat:this.context.state,t});return o.call(this,t)}});
  await p.goto(process.argv[2]||"http://localhost:8096/");
  // le son lui-même
  const m=await p.evaluate(()=>{const o={},T=48000;for(const s of["cloche","bol","bip"])for(const t of["debut","fin","bravo"]){const x=Sons.calculer(s,t,T);let max=0,e=0,nan=0;for(const v of x){max=Math.max(max,Math.abs(v));e+=v*v;if(v!==v)nan++}
    // part de l'énergie par bande (transformée directe, pas de 20 Hz)
    let tot=0,hp=0,aigu=0;for(let f=200;f<9000;f+=20){let a=0,b=0;for(let i=0;i<x.length;i+=2){a+=x[i]*Math.cos(6.28318*f*i/T);b+=x[i]*Math.sin(6.28318*f*i/T)}const q=a*a+b*b;tot+=q;if(f>=500)hp+=q;if(f>=4000)aigu+=q}
    o[s+" "+t]={duree:+(x.length/T).toFixed(2),max:+max.toFixed(3),moyen:+Math.sqrt(e/x.length).toFixed(3),debut:Math.abs(x[0]),fin:+Math.abs(x[x.length-1]).toFixed(5),plus500:+(hp/tot).toFixed(2),plus4000:+(aigu/tot).toFixed(3),nan}}
    let e=0;for(let i=0;i<T*.35;i++){const v=.3*Math.exp(-i/T/.35*Math.log(300))*Math.sin(6.28318*880*i/T);e+=v*v}o.ancien={moyen:+Math.sqrt(e/T/.35).toFixed(3)};return o});
  console.table(m);for(const k in m)if(k!=="ancien"){const x=m[k];A(x.max<=.95&&x.max>.9,k);A.equal(x.nan,0);A(x.debut<.01&&x.fin<.01,k+" claque");A(x.plus4000<.06,k+" strident");A(x.plus500>.5,k+" trop grave")}
  A(m["cloche debut"].duree>.5&&m["cloche debut"].duree<.75);A(Math.abs(m["cloche fin"].duree-1)<.15);bien("durées, aucune saturation, aucun claquement, pas strident");
  const D=()=>p.evaluate(()=>JSON.parse(localStorage.getItem("ma-seance")));
  // réglages
  await p.click('[data-o="suivi"]');A.equal(await p.getAttribute('[data-son="cloche"]',"aria-pressed"),"true");A.equal(await p.getAttribute('[data-vol="fort"]',"aria-pressed"),"true");A((await p.textContent(".sons")).includes("Pas de son ? Monte le volume multimédia"));
  await p.locator(".sons").scrollIntoViewIfNeeded();await p.evaluate(()=>scrollBy(0,250));await p.screenshot({path:path.join(__dirname,"captures","son-reglages.png")});
  for(const k of["cloche","bol","bip"]){await p.evaluate(()=>joues=[]);await p.click(`[data-ec="${k}"]`);await p.waitForFunction(()=>joues.length===2);A.equal((await p.evaluate(()=>joues))[0].d.toFixed(2),m[k+" debut"].duree.toFixed(2))}
  await p.click('[data-son="bol"]');await p.click('[data-vol="doux"]');A.deepEqual([(await D()).son,(await D()).volume],["bol","doux"]);await p.reload();await p.click('[data-o="suivi"]');A.equal(await p.getAttribute('[data-son="bol"]',"aria-pressed"),"true");await p.click('[data-son="cloche"]');await p.click('[data-vol="fort"]');bien("choix du son, Écouter, volume, gardés après fermeture");
  // audio en veille
  await p.click('[data-o="jour"]');await p.click("#go");await p.waitForFunction(()=>Sons.contexte&&Sons.contexte.state==="running");await p.evaluate(async()=>{joues=[];await Sons.contexte.suspend()});A.equal(await p.evaluate(()=>Sons.contexte.state),"suspended");
  await p.evaluate(()=>document.querySelector("#passe").click());await p.waitForFunction(()=>joues.length===1);A.equal((await p.evaluate(()=>joues))[0].etat,"running");bien("audio en veille : réveillé avant de jouer");
  const veille=()=>p.evaluate(()=>Sons.contexte.suspend()),reveil=()=>p.waitForFunction(()=>Sons.contexte.state==="running");
  await p.evaluate(()=>document.querySelector("#pa").click());await veille();await p.evaluate(()=>document.querySelector("#pa").click());await reveil();bien("réveillé par « Reprendre »");
  await veille();await p.evaluate(()=>document.dispatchEvent(new Event("visibilitychange")));await reveil();bien("réveillé au retour dans l'appli");
  // sons coupés
  await p.evaluate(()=>{__t.D.sons=false;joues=[];document.querySelector("#su").click()});await p.waitForTimeout(200);A.equal(await p.evaluate(()=>joues.length),0);bien("Bips coupés : aucun son");
  A.equal(await p.evaluate(()=>[...document.querySelectorAll("video")].every(v=>v.muted)&&!document.querySelector("audio")),true);bien("rien qui prenne la main sur la musique (vidéos muettes, aucun lecteur audio)");
  await b.close();srv.close();A.deepEqual(err,[]);process.exit(0)})().catch(e=>{console.error(e);process.exit(1)});
