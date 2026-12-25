// Ersetzt das interne Wiki in Tests und Dev. Prüft jede Anfrage streng nach dem API-Vertrag: Anfragen aus KLI-19,
// Warteliste und Newsletter aus KLI-22. Adressen unter `/empfangen` gibt es nur hier: Damit sehen und stellen Tests, was angekommen ist.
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

/** Einträge je Liste und E-Mail-Adresse. Wer in der einen steht, steht nicht in der anderen. */
const listen = { warteliste: new Map(), newsletter: new Map() };
/** Hash des Abmeldelinks → E-Mail-Adresse. Jede E-Mail trägt einen eigenen, alle bleiben gültig. */
const abmeldelinks = new Map();
const mitLink = (liste, linkHash) => [...liste.values()].find((eintrag) => eintrag.linkHash === linkHash);
const gilt = (eintrag) => Date.parse(eintrag?.linkLaeuftAb) > Date.now();

const istHash = (wert) => HASH.test(wert);
const anmeldung = {
  id: (wert) => UUID.test(wert),
  email: (wert) => istText(wert, 254) && EMAIL.test(wert),
  einwilligung: (wert) => verstoesse(wert, { version: (v) => istText(v, 100), text: (t) => istText(t, 5000) }).length === 0,
  linkHash: istHash,
  linkLaeuftAb: (wert) => ZEITPUNKT.test(wert) && Date.parse(wert) > Date.now(),
};
const fuerWarteliste = { ...anmeldung, plz: (wert) => /^\d{5}$/.test(wert) };
const fuerNewsletter = { ...anmeldung, sprache: (wert) => ["de", "en"].includes(wert), abmeldeLinkHash: istHash };

const trageEin = (liste) => ({ id, email, abmeldeLinkHash, ...angaben }) => {
  const adresse = email.toLowerCase();
  const vorher = liste.get(adresse);
  const mail = vorher?.status === "bestaetigt" ? "schon_dabei" : "bestaetigen";
  if (vorher?.versandId === id) return { mail };
  if (vorher && Date.now() - vorher.letzteMailAm < MAIL_ABSTAND) return { mail: "keine" };
  liste.set(adresse, {
    email: adresse,
    status: "offen",
    ...vorher,
    ...(mail === "bestaetigen" && angaben),
    versandId: id,
    letzteMailAm: Date.now(),
    vorher,
  });
  if (abmeldeLinkHash) abmeldelinks.set(abmeldeLinkHash, adresse);
  return { mail };
};

const nimmZurueck = (liste) => ({ id }) => {
  const eintrag = [...liste.values()].find(({ versandId }) => versandId === id);
  if (eintrag?.vorher) liste.set(eintrag.email, eintrag.vorher);
  else if (eintrag) liste.delete(eintrag.email);
  return { ok: true };
};

const bestaetige = (liste) => ({ linkHash }) => {
  const eintrag = mitLink(liste, linkHash);
  if (eintrag?.gestoert) return undefined;
  if (eintrag?.status !== "bestaetigt" && gilt(eintrag)) Object.assign(eintrag, { status: "bestaetigt", versandId: undefined });
  return { stand: eintrag?.status === "bestaetigt" ? "bestaetigt" : "ungueltig" };
};

const linkstand = (liste) => ({ linkHash }) => {
  const eintrag = mitLink(liste, linkHash);
  if (eintrag?.status === "bestaetigt") return { stand: "bestaetigt" };
  return { stand: gilt(eintrag) ? "offen" : "ungueltig" };
};

/** Danach gilt auch ein offener Bestätigungslink nicht mehr. */
function meldeAb({ linkHash }) {
  const eintrag = listen.newsletter.get(abmeldelinks.get(linkHash));
  if (eintrag?.gestoert) return undefined;
  if (!eintrag) return { stand: "ungueltig" };
  Object.assign(eintrag, { status: "abgemeldet", linkHash: undefined, linkLaeuftAb: undefined, versandId: undefined });
  return { stand: "abgemeldet" };
}

const nachVertrag = (regeln, freiwillig, arbeit) => (angaben) => {
  const fehler = verstoesse(angaben, regeln, freiwillig);
  if (fehler.length > 0) return ungueltig(fehler);
  const antwort = arbeit(angaben);
  return antwort ? [200, antwort] : [500, {}];
};
const nurLink = { linkHash: istHash };

const fuerListe = (name, regeln, freiwillig) => ({
  [name]: nachVertrag(regeln, freiwillig, trageEin(listen[name])),
  [`${name}/link`]: nachVertrag(nurLink, [], linkstand(listen[name])),
  [`${name}/bestaetigen`]: nachVertrag(nurLink, [], bestaetige(listen[name])),
  [`${name}/versand-gescheitert`]: nachVertrag({ id: anmeldung.id }, [], nimmZurueck(listen[name])),
});

const api = {
  anfragen: nimmAnfrageAn,
  ...fuerListe("warteliste", fuerWarteliste, ["plz"]),
  ...fuerListe("newsletter", fuerNewsletter, []),
  "newsletter/abmelden": nachVertrag(nurLink, [], meldeAb),
};

/** `{liste} {adresse}`, deren nächste Anmeldung ankommt, aber ohne Antwort bleibt. */
const ohneAntwort = new Set();

/** Nur für Tests: lesen, einen Eintrag ändern oder anlegen (PATCH), die nächste Antwort verschlucken (DELETE). */
function fuerTests(methode, name, email, angaben) {
  const eintraege = listen[name] ?? anfragen;
  if (methode === "PATCH") eintraege.set(email, { email, status: "offen", letzteMailAm: 0, ...eintraege.get(email), ...angaben });
  if (methode === "DELETE") ohneAntwort.add(`${name} ${email}`);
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
  const [, bereich, liste] = pathname.match(/^\/(empfangen)(?:\/(warteliste|newsletter))?$/) ?? [];
  const pfad = pathname.replace("/api/webseite/", "");

  let antwort = [404, {}];
  if (bereich) antwort = fuerTests(request.method, liste, searchParams.get("email"), angaben);
  else if (request.method === "POST" && Object.hasOwn(api, pfad)) {
    antwort =
      request.headers.authorization === `Bearer ${TOKEN}` ? api[pfad](angaben) : [401, { fehler: "Token falsch oder fehlt" }];
    if (ohneAntwort.delete(`${pfad} ${angaben?.email}`)) return request.socket.destroy();
  }
  response.writeHead(antwort[0], { "content-type": "application/json" }).end(JSON.stringify(antwort[1]));
}).listen(8080);
