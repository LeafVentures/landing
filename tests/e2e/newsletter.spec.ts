import { createHash, randomInt, randomUUID } from "node:crypto";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { marke } from "@/shared/marke";
import { anzahlMailsAn, mailAn } from "./postfach";
import { aufDerWarteliste, imNewsletter, stelleEintrag, verschluckeAntwort, type Eintrag } from "./wiki";

// Je Test ein eigener Absender, sonst greift die Grenze gegen Massenanfragen zwischen den Tests.
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}` });
});

const neueAdresse = () => `test-${randomUUID().slice(0, 8)}@example.com`;
const hash = (link: string) => createHash("sha256").update(new URL(link).searchParams.get("t")!).digest("hex");
const formular = (page: Page) => page.getByRole("contentinfo").getByRole("region", { name: "Newsletter" });
const feld = (page: Page) => formular(page).getByLabel("E-Mail");
const gesendet = (page: Page) => formular(page).getByText("Schau in dein Postfach.");
const fehler = (page: Page) => page.getByRole("alert").filter({ hasText: marke.kontakt });
const bestaetigen = (page: Page) => page.getByRole("button", { name: "Bestellung bestätigen" });
const abmelden = (page: Page) => page.getByRole("button", { name: "Newsletter abmelden" });
const ueberschrift = (page: Page, name: string) => page.getByRole("heading", { level: 1, name });
const bestellt = (page: Page) => ueberschrift(page, "Du bekommst den Newsletter.");
const abgemeldet = (page: Page) => ueberschrift(page, "Du bist abgemeldet.");
const ungueltig = (page: Page) => ueberschrift(page, "Dieser Link gilt nicht mehr.");
/** Adresse in der Kopfzeile `List-Unsubscribe` bisheriger E-Mails, mit demselben Token wie der sichtbare Abmeldelink. */
const oneClick = (link: string) => `/api/newsletter/unsubscribe${new URL(link).search}`;
/** So meldet ein Mail-Programm nach RFC 8058 ab. */
const alsMailProgramm = { form: { "List-Unsubscribe": "One-Click" }, maxRedirects: 0 };

const stelle = (request: APIRequestContext, email: string, data: Partial<Eintrag>) => stelleEintrag(request, email, data, "newsletter");
const status = async (request: APIRequestContext, email: string) => (await imNewsletter(request, email)).map((eintrag) => eintrag.status);

async function bestelle(page: Page, email: string, seite = "/") {
  await page.goto(seite);
  await feld(page).fill(email);
  await formular(page).getByRole("button", { name: "Newsletter bestellen" }).click();
}

async function linksAus(request: APIRequestContext, email: string) {
  const { Text } = await mailAn(request, email);
  const link = (pfad: string) => Text.match(new RegExp(`https?://\\S+/newsletter/${pfad}\\?t=\\S+`))?.[0] ?? "";
  return { bestaetigen: link("bestaetigen"), abmelden: link("abmelden") };
}

test("Bestellen, bestätigen, abmelden: der Status stimmt nach jedem Schritt", async ({ page, request, browser }) => {
  const email = neueAdresse();
  await bestelle(page, ` ${email.toUpperCase()} `);
  await expect(gesendet(page)).toBeFocused();
  expect(await status(request, email)).toEqual(["offen"]);

  const links = await linksAus(request, email);
  const [eintrag] = await imNewsletter(request, email);
  expect(eintrag).toMatchObject({ sprache: "de", linkHash: hash(links.bestaetigen) });
  expect(eintrag.einwilligung?.version).toBeTruthy();

  // Öffnen allein ändert nichts: Mail-Programme rufen Links vorab auf.
  await page.goto(links.bestaetigen);
  await expect(bestaetigen(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["offen"]);
  await bestaetigen(page).click();
  await expect(bestellt(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["bestaetigt"]);

  // Ein frischer Browser ohne Cookies: Der Abmeldelink braucht kein Login.
  const fremd = await browser.newContext();
  const seite = await fremd.newPage();
  await seite.goto(links.abmelden);
  await expect(abmelden(seite)).toBeVisible();
  expect(await status(request, email)).toEqual(["bestaetigt"]);
  await abmelden(seite).click();
  await expect(abgemeldet(seite)).toBeVisible();
  expect(await status(request, email)).toEqual(["abgemeldet"]);
  expect(await fremd.cookies()).toEqual([]);
  await fremd.close();

  // Der alte Bestätigungslink meldet niemanden wieder an.
  await page.goto(links.bestaetigen);
  await expect(ungueltig(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["abgemeldet"]);
  expect(await aufDerWarteliste(request, email)).toEqual([]);
});

test("Der Hinweis am Formular ist der gespeicherte Wortlaut", async ({ page, request }) => {
  const email = neueAdresse();
  await page.goto("/");
  const hinweis = await formular(page).getByTestId("einwilligung-newsletter").innerText();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  expect((await imNewsletter(request, email))[0].einwilligung?.text).toBe(hinweis);
});

test("Wer sich auf die Warteliste setzt, bekommt keinen Newsletter-Eintrag", async ({ page, request }) => {
  const email = neueAdresse();
  await page.goto("/nutzer");
  await page.getByLabel("E-Mail", { exact: true }).fill(email);
  await page.getByRole("button", { name: "Auf die Warteliste" }).click();
  await expect(page.getByRole("heading", { name: "Schau in dein Postfach." })).toBeVisible();
  const link = (await mailAn(request, email)).Text.match(/https?:\/\/\S+\/bestaetigen\?t=\S+/)![0];
  await page.goto(link);
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(ueberschrift(page, "Du stehst auf der Warteliste.")).toBeVisible();

  expect((await aufDerWarteliste(request, email))[0].status).toBe("bestaetigt");
  expect(await imNewsletter(request, email)).toEqual([]);
});

test("Abmelden vom Newsletter lässt die Warteliste stehen", async ({ page, request }) => {
  const email = neueAdresse();
  await stelleEintrag(request, email, { status: "bestaetigt" });
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  await page.goto((await linksAus(request, email)).abmelden);
  await abmelden(page).click();
  await expect(abgemeldet(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["abgemeldet"]);
  expect((await aufDerWarteliste(request, email))[0].status).toBe("bestaetigt");
});

for (const adresse of ["/", "/cafes", "/laeden", "/ketten", "/marken", "/nutzer", "/datenschutz/website", "/gibt-es-nicht"]) {
  test(`Der Newsletter lässt sich auf ${adresse} bestellen`, async ({ page, request }) => {
    const email = neueAdresse();
    await bestelle(page, email, adresse);
    await expect(gesendet(page)).toBeVisible();
    expect(await status(request, email)).toEqual(["offen"]);
  });
}

test("Abgemeldete können neu bestellen und bleiben bis zum Bestätigen abgemeldet", async ({ page, request }) => {
  const email = neueAdresse();
  await stelle(request, email, { status: "abgemeldet", sprache: "en" });
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["abgemeldet"]);
  await page.goto((await linksAus(request, email)).bestaetigen);
  await bestaetigen(page).click();
  await expect(bestellt(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["bestaetigt"]);
});

test("Eine zweite Bestellung verrät nicht, dass es die Adresse schon gibt", async ({ page, request }) => {
  const email = neueAdresse();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  const erste = await formular(page).innerText();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  expect(await formular(page).innerText()).toBe(erste);
  expect(await anzahlMailsAn(request, email)).toBe(1);

  await stelle(request, email, { status: "bestaetigt", letzteMailAm: 0 });
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  expect(await formular(page).innerText()).toBe(erste);
  await expect.poll(() => anzahlMailsAn(request, email)).toBe(2);
  const mail = await mailAn(request, email);
  expect(mail.Text).toContain("bekommst den Newsletter schon");

  // Auch der Abmeldelink aus dieser E-Mail gilt.
  await page.goto((await linksAus(request, email)).abmelden);
  await abmelden(page).click();
  await expect(abgemeldet(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["abgemeldet"]);
});

test("Ein abgelaufener Bestätigungslink bestätigt nichts und führt zum Formular", async ({ page, request }) => {
  const email = neueAdresse();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  const links = await linksAus(request, email);
  await stelle(request, email, { linkLaeuftAb: new Date(Date.now() - 1000).toISOString() });
  await page.goto(links.bestaetigen);
  await expect(ungueltig(page)).toBeVisible();
  await expect(bestaetigen(page)).toHaveCount(0);
  await page.getByRole("link", { name: "Neu bestellen" }).click();
  await expect(feld(page)).toBeInViewport();
  expect(await status(request, email)).toEqual(["offen"]);
});

test.describe("Ohne JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("Bestellen, bestätigen und abmelden gehen auch ohne JavaScript", async ({ page, request }) => {
    const email = neueAdresse();
    await bestelle(page, email, "/cafes");
    await expect(gesendet(page)).toBeVisible();
    const links = await linksAus(request, email);
    await page.goto(links.bestaetigen);
    await bestaetigen(page).click();
    await expect(bestellt(page)).toBeVisible();
    expect(await status(request, email)).toEqual(["bestaetigt"]);
    await page.goto(links.abmelden);
    await abmelden(page).click();
    await expect(abgemeldet(page)).toBeVisible();
    expect(await status(request, email)).toEqual(["abgemeldet"]);
  });
});

test("Ein falscher oder fehlender Abmeldelink erklärt den nächsten Schritt", async ({ page }) => {
  await page.goto(`/newsletter/abmelden?t=${"x".repeat(43)}`);
  await abmelden(page).click();
  await expect(ueberschrift(page, "Dieser Abmeldelink ist ungültig.")).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: marke.kontakt })).toBeVisible();

  await page.goto("/newsletter/abmelden");
  await expect(abmelden(page)).toHaveCount(0);
  await expect(page.getByRole("main")).toContainText("am Ende jeder Newsletter-E-Mail");
  await expect(page.getByRole("main").getByRole("link", { name: marke.kontakt })).toBeVisible();
});

test("Der Abmelde-Knopf im Mail-Programm meldet ab, das Öffnen seiner Adresse nicht", async ({ page, request }) => {
  const email = neueAdresse();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  const links = await linksAus(request, email);
  await page.goto(links.bestaetigen);
  await bestaetigen(page).click();
  await expect(bestellt(page)).toBeVisible();

  const geoeffnet = await request.get(oneClick(links.abmelden), { maxRedirects: 0 });
  expect(geoeffnet.status()).toBe(307);
  expect(geoeffnet.headers().location).toBe(`/newsletter/abmelden${new URL(links.abmelden).search}`);
  await page.goto(oneClick(links.abmelden));
  await expect(page).toHaveURL(links.abmelden);
  await expect(abmelden(page)).toBeVisible();
  expect(await status(request, email)).toEqual(["bestaetigt"]);

  expect((await request.post(oneClick(links.abmelden), alsMailProgramm)).status()).toBe(200);
  expect(await status(request, email)).toEqual(["abgemeldet"]);
});

test("Der Abmelde-Knopf im Mail-Programm verrät keine unbekannten Links und meldet einen Ausfall des Wikis", async ({ page, request }) => {
  const unbekannt = `/api/newsletter/unsubscribe?t=${"x".repeat(43)}`;
  expect((await request.post(unbekannt, alsMailProgramm)).status()).toBe(200);
  expect((await request.post("/api/newsletter/unsubscribe", alsMailProgramm)).status()).toBe(200);
  expect((await request.post(`${process.env.OHNE_WIKI_URL}${unbekannt}`, alsMailProgramm)).status()).toBe(500);

  const email = neueAdresse();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  const { abmelden: link } = await linksAus(request, email);
  await stelle(request, email, { gestoert: true });
  expect((await request.post(oneClick(link), alsMailProgramm)).status()).toBe(500);
  expect(await status(request, email)).toEqual(["offen"]);
});

test("Scheitert Bestätigen oder Abmelden im Wiki, sagt die Seite es und der Knopf bleibt", async ({ page, request }) => {
  const email = neueAdresse();
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  const links = await linksAus(request, email);
  for (const [link, knopf, erfolg] of [
    [links.bestaetigen, bestaetigen, bestellt],
    [links.abmelden, abmelden, abgemeldet],
  ] as const) {
    await page.goto(link);
    await stelle(request, email, { gestoert: true });
    await knopf(page).click();
    await expect(fehler(page)).toBeVisible();
    await stelle(request, email, { gestoert: false });
    await knopf(page).click();
    await expect(erfolg(page)).toBeVisible();
  }
});

test("Falsche Eingaben zeigen den Fehler am Feld und bleiben stehen", async ({ page }) => {
  await bestelle(page, "kim@muster");
  await expect(feld(page)).toHaveAccessibleDescription(/vollständige E-Mail-Adresse/);
  await expect(feld(page)).toBeFocused();
  await expect(feld(page)).toHaveValue("kim@muster");
});

test("Fällt der E-Mail-Versand aus, sagt die Seite es und der Eintrag ist wieder weg", async ({ page, request }) => {
  const email = neueAdresse();
  await bestelle(page, email, process.env.OHNE_MAIL_URL);
  await expect(fehler(page)).toBeVisible();
  await expect(feld(page)).toHaveValue(email);
  expect(await imNewsletter(request, email)).toEqual([]);
});

test("Ist das Wiki nicht erreichbar, sagt die Seite es und verschickt keine E-Mail", async ({ page, request }) => {
  const email = neueAdresse();
  await bestelle(page, email, process.env.OHNE_WIKI_URL);
  await expect(fehler(page)).toBeVisible();
  expect(await anzahlMailsAn(request, email)).toBe(0);
  await page.goto(`${process.env.OHNE_WIKI_URL}/newsletter/bestaetigen?t=${"x".repeat(43)}`);
  await expect(ueberschrift(page, "Das hat gerade nicht geklappt.")).toBeVisible();
  await page.goto(`${process.env.OHNE_WIKI_URL}/newsletter/abmelden?t=${"x".repeat(43)}`);
  await abmelden(page).click();
  await expect(fehler(page)).toBeVisible();
});

test("Geht die Antwort des Wikis verloren, kommt trotzdem genau eine E-Mail mit gültigen Links", async ({ page, request }) => {
  const email = neueAdresse();
  await verschluckeAntwort(request, email, "newsletter");
  await bestelle(page, email);
  await expect(gesendet(page)).toBeVisible();
  const links = await linksAus(request, email);
  expect(await anzahlMailsAn(request, email)).toBe(1);
  await page.goto(links.bestaetigen);
  await expect(bestaetigen(page)).toBeVisible();
  await page.goto(links.abmelden);
  await abmelden(page).click();
  await expect(abgemeldet(page)).toBeVisible();
});

test("Das versteckte Feld hält Spam ab, und nach fünf Bestellungen ist vorerst Schluss", async ({ page, request }) => {
  const spam = neueAdresse();
  await page.goto("/");
  await feld(page).fill(spam);
  await formular(page).locator("[name=zusatz]").evaluate((element: HTMLInputElement) => (element.value = "Spam"));
  await formular(page).getByRole("button", { name: "Newsletter bestellen" }).click();
  await expect(fehler(page)).toBeVisible();
  expect(await imNewsletter(request, spam)).toEqual([]);

  for (let bestellung = 1; bestellung <= 5; bestellung++) {
    await bestelle(page, neueAdresse());
    await expect(gesendet(page)).toBeVisible();
  }
  const email = neueAdresse();
  await bestelle(page, email);
  await expect(page.getByRole("alert").filter({ hasText: "zu viele Bestellungen" })).toBeVisible();
  expect(await imNewsletter(request, email)).toEqual([]);
});
