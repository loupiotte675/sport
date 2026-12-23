// Envoie un « réveil » (Web Push sans contenu) au téléphone. Le code RAPPEL vient des Réglages de l'appli.
import { createHash, createPrivateKey, sign } from "node:crypto";
import { writeFileSync } from "node:fs";

if (!process.env.RAPPEL) { console.log("Pas de secret RAPPEL : rien à envoyer."); process.exit(0); }
const { adresse, publique, privee, fuseau } = JSON.parse(Buffer.from(process.env.RAPPEL.trim(), "base64"));

// Heure du rappel : différente chaque soir, entre 20 h 00 et 21 h 40, tirée de la date (et pas la même que l'appli d'anglais).
const p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: fuseau, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
const minute = +p.hour * 60 + +p.minute;
const cible = 20 * 60 + createHash("sha256").update(`sport-${p.year}-${p.month}-${p.day}`).digest().readUInt16BE(0) % 101;
const attente = cible - minute; // GitHub lance ces tâches quand il peut : s'il est un peu en avance, on attend la bonne minute
if (attente > 75 || minute >= 22 * 60) { console.log("Ce n'est pas l'heure."); process.exit(0); }
if (attente > 0) { console.log(`Encore ${attente} minutes d'attente.`); if (!process.env.SANS_ATTENDRE) await new Promise((r) => setTimeout(r, attente * 60000)); }

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const entete = `${b64({ typ: "JWT", alg: "ES256" })}.${b64({ aud: new URL(adresse).origin, exp: Math.floor(Date.now() / 1000) + 3600, sub: "mailto:rappel@example.com" })}`;
const signature = sign("sha256", Buffer.from(entete), { key: createPrivateKey({ key: privee, format: "jwk" }), dsaEncoding: "ieee-p1363" }).toString("base64url");
const r = await fetch(adresse, { method: "POST", headers: { Authorization: `vapid t=${entete}.${signature}, k=${publique}`, TTL: "1200", Urgency: "high" } });
if (r.ok) { console.log("Rappel envoyé."); writeFileSync(".rappel-envoye", "oui"); }
else { console.error(`Envoi refusé (${r.status}). Si c'est 404 ou 410, réactive le rappel dans l'appli et remplace le secret RAPPEL.`); process.exit(1); }
