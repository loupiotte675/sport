// Les sons, calculés dans l'appli (aucun fichier audio). Chaque son est préparé une fois, à un volume maximum sans saturation.
const Sons=(()=>{
// une note = des harmoniques [rapport, force, durée relative]. att = attaque en secondes, bat = léger battement
const TIMBRES={
cloche:{att:.004,h:[[1,1,1],[2,.62,.75],[3,.34,.5],[4.16,.13,.28],[5.43,.05,.16]]},
bol:{att:.022,bat:2.6,h:[[1,1,1],[2.01,.3,.8],[2.71,.5,.7],[4.1,.12,.35],[5.2,.08,.25]]},
bip:{att:.004,h:[[1,1,1]]}};
// [fréquence, départ, durée, force]
const SONS={
cloche:{debut:[[784,0,.42,.8],[1046.5,.16,.5,1]],fin:[[523.3,0,1.05,1]],bravo:[[784,0,.7,.8],[1046.5,.18,.8,.85],[1318.5,.36,1.2,1]]},
bol:{debut:[[587.3,0,.45,.8],[880,.2,.5,1]],fin:[[523.3,0,1.2,1]],bravo:[[587.3,0,.9,.8],[740,.24,.95,.85],[880,.48,1.3,1]]},
bip:{debut:[[880,0,.35,1]],fin:[[520,0,.55,1]],bravo:[[660,0,.2,1],[784,.2,.2,1],[1046.5,.4,.4,1]]}};
const VOLUMES={doux:.25,normal:.5,fort:1};
function calculer(son,type,taux){
  const T=TIMBRES[son],notes=SONS[son][type],duree=Math.max(...notes.map(n=>n[1]+n[2])),N=Math.ceil(duree*taux),x=new Float32Array(N);
  for(const[f,dep,d,force]of notes){const n0=Math.round(dep*taux),n=Math.min(N-n0,Math.round(d*taux));
    for(const[r,a,k]of T.h){const w=2*Math.PI*f*r/taux,b=T.bat?2*Math.PI*T.bat/taux:0,chute=5.2/(d*k*taux);
      for(let i=0;i<n;i++){const t=i/taux,entree=t<T.att?.5-.5*Math.cos(Math.PI*t/T.att):1,sortie=Math.min(1,(n-i)/(.05*taux));
        x[n0+i]+=force*a*entree*sortie*Math.exp(-i*chute)*Math.sin(w*i)*(b?.85+.15*Math.cos(b*i):1)}}}
  // un peu plus dense, pour porter sur un petit haut-parleur, puis calé juste sous le maximum
  let m=0;for(const v of x)m=Math.max(m,Math.abs(v));let p=0;for(let i=0;i<N;i++){x[i]=Math.tanh(1.5*x[i]/m);p=Math.max(p,Math.abs(x[i]))}for(let i=0;i<N;i++)x[i]*=.94/p;return x}
let ac=null;const pret={},encours=new Set();
function contexte(){if(!ac||ac.state==="closed"){
  // « ambient » : se mélange à la musique déjà en cours, là où le téléphone le permet
  try{if(navigator.audioSession)navigator.audioSession.type="ambient"}catch(e){}
  ac=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"})}return ac}
const tampon=(son,type)=>pret[son+type]||(pret[son+type]=(()=>{const x=calculer(son,type,ac.sampleRate),b=ac.createBuffer(1,x.length,ac.sampleRate);b.copyToChannel(x,0);return b})());
// Chrome peut avoir mis le son en veille : on attend son vrai réveil
async function reveiller(){try{const c=contexte();if(c.state!=="running")await c.resume();return c.state==="running"}catch(e){return false}}
// suite = [[type, décalage en secondes]]
async function jouer(suite,son,volume){try{
  const demande=performance.now();if(!await reveiller())return false;
  if(performance.now()-demande>1500)return false; // trop tard, il tomberait au mauvais moment
  if(!SONS[son])son="cloche";const t=ac.currentTime+.01;
  // le son d'avant s'efface en douceur : deux sons empilés satureraient
  for(const g of encours){g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+.04)}encours.clear();
  for(const[type,dec]of suite){const s=ac.createBufferSource(),g=ac.createGain();s.buffer=tampon(son,type);g.gain.value=VOLUMES[volume]||1;s.connect(g).connect(ac.destination);encours.add(g);s.onended=()=>{encours.delete(g);g.disconnect()};s.start(t+dec)}
  return true}catch(e){return false}}
const rappeler=()=>{if(ac&&document.visibilityState==="visible")reveiller()};
document.addEventListener("visibilitychange",rappeler);addEventListener("pageshow",rappeler);addEventListener("focus",rappeler);addEventListener("pointerup",rappeler);
return{jouer,reveiller,calculer,NOMS:{cloche:"Cloche",bol:"Bol tibétain",bip:"Bip classique"},VOLUMES:{doux:"Doux",normal:"Normal",fort:"Fort"},get contexte(){return ac}}})();
