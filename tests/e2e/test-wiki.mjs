// Ersetzt das interne Wiki in Tests und Dev. Prüft jede Anfrage streng nach dem API-Vertrag aus KLI-19.
// `GET /empfangen?email=…` gibt es nur hier: Damit sehen Tests, was angekommen ist.
import { createServer } from "node:http";

const TOKEN = process.env.WEBSEITE_API_TOKEN;
if (!TOKEN) throw new Error("WEBSEITE_API_TOKEN fehlt");

const laden = { pflicht: ["laden", "ort"], freiwillig: ["telefon"] };
const gespraech = { pflicht: ["firma", "nachricht"], freiwillig: [] };
const gruppen = { cafes: laden, laeden: laden, ketten: gespraech, marken: gespraech };
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

const anfragen = new Map();

function verstoesse(anfrage) {
  if (typeof anfrage !== "object" || anfrage === null) return ["kein JSON-Objekt"];
  if (!Object.hasOwn(gruppen, anfrage.gruppe)) return ["gruppe unbekannt"];
  const { pflicht, freiwillig } = gruppen[anfrage.gruppe];
  const pflichtfelder = ["id", "gruppe", "name", "email", ...pflicht];
  const erlaubt = [...pflichtfelder, ...freiwillig];
  return [
    ...pflichtfelder.filter((feld) => !anfrage[feld]).map((feld) => `${feld} fehlt`),
    ...Object.keys(anfrage).filter((feld) => !erlaubt.includes(feld)).map((feld) => `${feld} gehört nicht zur Gruppe`),
    ...Object.entries(anfrage)
      .filter(([feld, wert]) => typeof wert !== "string" || wert.length > (feld === "nachricht" ? 2000 : 200))
      .map(([feld]) => `${feld} ist kein Text oder zu lang`),
    ...(UUID.test(anfrage.id) ? [] : ["id ist keine UUID"]),
  ];
}

async function nimmAn(request) {
  if (request.headers.authorization !== `Bearer ${TOKEN}`) return [401, { fehler: "Token falsch oder fehlt" }];
  let text = "";
  for await (const teil of request.setEncoding("utf8")) text += teil;
  let anfrage;
  try {
    anfrage = JSON.parse(text);
  } catch {
    return [422, { fehler: ["kein JSON"] }];
  }
  const fehler = verstoesse(anfrage);
  if (fehler.length > 0) return [422, { fehler }];
  if (anfragen.has(anfrage.id)) return [200, {}];
  anfragen.set(anfrage.id, anfrage);
  return [201, {}];
}

createServer(async (request, response) => {
  const { pathname, searchParams } = new URL(request.url, "http://test-wiki");
  let antwort = [404, {}];
  if (request.method === "POST" && pathname === "/api/webseite/anfragen") antwort = await nimmAn(request);
  else if (request.method === "GET" && pathname === "/empfangen") {
    antwort = [200, [...anfragen.values()].filter((anfrage) => anfrage.email === searchParams.get("email"))];
  }
  response.writeHead(antwort[0], { "content-type": "application/json" }).end(JSON.stringify(antwort[1]));
}).listen(8080);
