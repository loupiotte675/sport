// Vérifie le rappel du soir sans attendre le soir : l'envoi (GitHub), puis la décision du téléphone (sw.js).
const { execFile } = require("node:child_process");
const fs = require("node:fs");
const http = require("node:http");
const vm = require("node:vm");
const path = require("node:path");
const { webcrypto } = require("node:crypto");
const RACINE = path.join(__dirname, "..");
const ok = (nom, c) => { console.log(`${c ? "✓" : "✗"} ${nom}`); if (!c) process.exitCode = 1; };

(async () => {
// 1. L'envoi : un faux service de notifications vérifie la signature.
const recu = []; const s = http.createServer((q, r) => { recu.push(q.headers); r.writeHead(201); r.end(); }); await new Promise((r) => s.listen(0, r));
const cles = await webcrypto.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
const publique = Buffer.from(await webcrypto.subtle.exportKey("raw", cles.publicKey)).toString("base64url"), privee = await webcrypto.subtle.exportKey("jwk", cles.privateKey);
const enUTC = new Date(), fuseau = Array.from({ length: 27 }, (_, i) => i - 12).map((d) => `Etc/GMT${d >= 0 ? "+" : ""}${d}`).find((f) => { try { const h = +new Intl.DateTimeFormat("en-GB", { timeZone: f, hour: "2-digit", hourCycle: "h23" }).format(enUTC); return h === 21; } catch { return false; } });
const lancer = (fz) => new Promise((r) => execFile("node", [path.join(RACINE, ".github/rappel.mjs")], { cwd: fs.mkdtempSync("/tmp/rappel-"), env: { ...process.env, NO_PROXY: "localhost", SANS_ATTENDRE: "1", RAPPEL: btoa(JSON.stringify({ adresse: `http://localhost:${s.address().port}/x`, publique, privee, fuseau: fz })) } }, (e, so) => r(so.trim())));
const midi = fuseau.replace(/[+-]?\d+$/, (n) => { const x = +n + 9; return x > 12 ? `${x - 24}` : `+${x}`; });
ok("le soir, le rappel part", /Rappel envoyé/.test(await lancer(fuseau)) && recu.length === 1);
ok("à midi, rien ne part", /pas l'heure/.test(await lancer(midi)) && recu.length === 1);
const [, t] = recu[0].authorization.match(/t=([^,]+)/), [a, b, c] = t.split(".");
ok("la signature est juste", await webcrypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, cles.publicKey, Buffer.from(c, "base64url"), Buffer.from(`${a}.${b}`)));
s.close();

// 2. Le téléphone : on rejoue sw.js avec une fausse heure.
async function telephone(heure, dernierJour, fois = 1) {
  const boite = new Map(dernierJour ? [["dernier-jour", dernierJour]] : []), ecoutes = {}, notifs = [];
  const c = { match: async (k) => (boite.has(k) ? { text: async () => boite.get(k) } : undefined), put: async (k, v) => { boite.set(k, await v.text()); } };
  class Heure extends Date { constructor(...x) { super(...(x.length ? x : [2026, 11, 22, heure, 15])); } }
  const self = { addEventListener: (n, f) => { ecoutes[n] = f; }, registration: { scope: "http://x/", showNotification: async (t) => { notifs.push(t); }, getNotifications: async () => [] } };
  vm.runInNewContext(fs.readFileSync(path.join(RACINE, "sw.js"), "utf8"), { importScripts() {}, EX: {}, self, caches: { open: async () => c }, Date: Heure, Response, Request, URL, location: { origin: "http://x" }, Promise });
  for (let i = 0; i < fois; i++) { let p; ecoutes.push({ waitUntil: (x) => { p = x; } }); await p; }
  return notifs.filter((x) => /sport !/.test(x)).length;
}
ok("rien fait, 20 h 15 : une notification", await telephone(20, "2026-12-21") === 1);
ok("déjà pratiqué aujourd'hui : aucune", await telephone(20, "2026-12-22") === 0);
ok("deux réveils le même soir : une seule", await telephone(21, "2026-12-21", 2) === 1);
ok("19 h 15 ou 22 h 15 : aucune", await telephone(19, "") + await telephone(22, "") === 0);
})();
