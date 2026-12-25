// Ersetzt das interne Wiki in Tests und Dev. Prüft jede Anfrage streng nach dem API-Vertrag: Anfragen aus KLI-19,
// Warteliste aus KLI-22. Adressen unter `/empfangen` gibt es nur hier: Damit sehen und stellen Tests, was angekommen ist.
import { createServer } from "node:http";

const TOKEN = process.env.WEBSEITE_API_TOKEN;
if (!TOKEN) throw new Error("WEBSEITE_API_TOKEN fehlt");

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const HASH = /^[0-9a-f]{64}$/;
// Wie im Wiki (zod): strenger als manche Formulare, zum Beispiel ohne Umlaute.
const EMAIL = /^(?!\.)(?!.*\.\.)([A-Za-z0-9_'+\-.]*)[A-Za-z0-9_+-]@([A-Za-z0-9][A-Za-z0-9-]*\.)+[A-Za-z]{2,}$/;
const ZEITPUNKT = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(\.\d+)?(Z|[+-]\d\d:\d\d)$/;
const MAIL_ABSTAND = 10 * 60_000;

const istText = (wert, hoechstens) => typeof wert === "string" && wert.trim() !== "" && wert.length <= hoechstens;
const istObjekt = (wert) => typeof wert === "object" && wert !== null;
const ungueltig = (fehler) => [422, { fehler }];

/** Verstöße gegen `regeln` (Feld → Prüfung). Felder in `freiwillig` dürfen fehlen, unbekannte nie vorkommen. */
function verstoesse(angaben, regeln, freiwillig = []) {
  if (!istObjekt(angaben)) return ["kein JSON-Objekt"];
  return [
    ...Object.keys(angaben).filter((feld) => !Object.hasOwn(regeln, feld)).map((feld) => `${feld} gehört nicht dazu`),
    ...Object.entries(regeln)
      .filter(([feld, gilt]) => (angaben[feld] === undefined ? !freiwillig.includes(feld) : !gilt(angaben[feld])))
      .map(([feld]) => `${feld} fehlt oder ist ungültig`),
  ];
}

const kurz = (wert) => istText(wert, 200);
const laden = { laden: kurz, ort: kurz, telefon: kurz };
const gespraech = { firma: kurz, nachricht: (wert) => istText(wert, 2000) };
const gruppen = { cafes: laden, laeden: laden, ketten: gespraech, marken: gespraech };
const anfragen = new Map();

function nimmAnfrageAn(anfrage) {
  if (!Object.hasOwn(gruppen, anfrage?.gruppe)) return ungueltig(["gruppe unbekannt"]);
  const regeln = { id: (wert) => UUID.test(wert), gruppe: kurz, name: kurz, email: kurz, ...gruppen[anfrage.gruppe] };
  const fehler = verstoesse(anfrage, regeln, ["telefon"]);
  if (fehler.length > 0) return ungueltig(fehler);
  if (anfragen.has(anfrage.id)) return [200, {}];
  anfragen.set(anfrage.id, anfrage);
  return [201, {}];
}

/** Einträge der Warteliste je E-Mail-Adresse. */
const warteliste = new Map();
const mitLink = (linkHash) => [...warteliste.values()].find((eintrag) => eintrag.linkHash === linkHash);
const gilt = (eintrag) => Date.parse(eintrag?.linkLaeuftAb) > Date.now();

const anmeldung = {
  id: (wert) => UUID.test(wert),
  email: (wert) => istText(wert, 254) && EMAIL.test(wert),
  einwilligung: (wert) => verstoesse(wert, { version: (v) => istText(v, 100), text: (t) => istText(t, 5000) }).length === 0,
  linkHash: (wert) => HASH.test(wert),
  linkLaeuftAb: (wert) => ZEITPUNKT.test(wert) && Date.parse(wert) > Date.now(),
  plz: (wert) => /^\d{5}$/.test(wert),
};

function trageEin({ id, email, ...angaben }) {
  const adresse = email.toLowerCase();
  const vorher = warteliste.get(adresse);
  const mail = vorher?.status === "bestaetigt" ? "schon_dabei" : "bestaetigen";
  if (vorher?.versandId === id) return { mail };
  if (vorher && Date.now() - vorher.letzteMailAm < MAIL_ABSTAND) return { mail: "keine" };
  warteliste.set(adresse, {
    email: adresse,
    status: "offen",
    ...vorher,
    ...(mail === "bestaetigen" && angaben),
    versandId: id,
    letzteMailAm: Date.now(),
    vorher,
  });
  return { mail };
}

function nimmZurueck({ id }) {
  const eintrag = [...warteliste.values()].find(({ versandId }) => versandId === id);
  if (eintrag?.vorher) warteliste.set(eintrag.email, eintrag.vorher);
  else if (eintrag) warteliste.delete(eintrag.email);
  return { ok: true };
}

function bestaetige({ linkHash }) {
  const eintrag = mitLink(linkHash);
  if (eintrag?.gestoert) return undefined;
  if (eintrag?.status !== "bestaetigt" && gilt(eintrag)) eintrag.status = "bestaetigt";
  return { stand: eintrag?.status === "bestaetigt" ? "bestaetigt" : "ungueltig" };
}

function linkstand({ linkHash }) {
  const eintrag = mitLink(linkHash);
  if (eintrag?.status === "bestaetigt") return { stand: "bestaetigt" };
  return { stand: gilt(eintrag) ? "offen" : "ungueltig" };
}

const nachVertrag = (regeln, freiwillig, arbeit) => (angaben) => {
  const fehler = verstoesse(angaben, regeln, freiwillig);
  if (fehler.length > 0) return ungueltig(fehler);
  const antwort = arbeit(angaben);
  return antwort ? [200, antwort] : [500, {}];
};
const nurLink = { linkHash: anmeldung.linkHash };

const api = {
  anfragen: nimmAnfrageAn,
  warteliste: nachVertrag(anmeldung, ["plz"], trageEin),
  "warteliste/link": nachVertrag(nurLink, [], linkstand),
  "warteliste/bestaetigen": nachVertrag(nurLink, [], bestaetige),
  "warteliste/versand-gescheitert": nachVertrag({ id: anmeldung.id }, [], nimmZurueck),
};

/** Adressen, deren nächste Anmeldung ankommt, aber ohne Antwort bleibt. */
const ohneAntwort = new Set();

/** Nur für Tests: lesen, einen Eintrag ändern oder anlegen (PATCH), die nächste Antwort verschlucken (DELETE). */
function fuerTests(methode, liste, email, angaben) {
  if (methode === "PATCH") warteliste.set(email, { email, status: "offen", letzteMailAm: 0, ...warteliste.get(email), ...angaben });
  if (methode === "DELETE") ohneAntwort.add(email);
  const eintraege = liste === "warteliste" ? warteliste : anfragen;
  return [200, [...eintraege.values()].filter((eintrag) => eintrag.email === email)];
}

async function lies(request) {
  let text = "";
  for await (const teil of request.setEncoding("utf8")) text += teil;
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

createServer(async (request, response) => {
  const { pathname, searchParams } = new URL(request.url, "http://test-wiki");
  const angaben = await lies(request);
  const [, bereich, liste] = pathname.match(/^\/(empfangen)(?:\/(warteliste))?$/) ?? [];
  const pfad = pathname.replace("/api/webseite/", "");

  let antwort = [404, {}];
  if (bereich) antwort = fuerTests(request.method, liste, searchParams.get("email"), angaben);
  else if (request.method === "POST" && Object.hasOwn(api, pfad)) {
    antwort =
      request.headers.authorization === `Bearer ${TOKEN}` ? api[pfad](angaben) : [401, { fehler: "Token falsch oder fehlt" }];
    if (pfad === "warteliste" && ohneAntwort.delete(angaben?.email)) return request.socket.destroy();
  }
  response.writeHead(antwort[0], { "content-type": "application/json" }).end(JSON.stringify(antwort[1]));
}).listen(8080);
