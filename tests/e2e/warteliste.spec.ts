import { createHash, randomInt, randomUUID } from "node:crypto";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { marke } from "@/shared/marke";
import { anzahlMailsAn, mailAn } from "./postfach";
import { aufDerWarteliste, stelleEintrag, verschluckeAntwort } from "./wiki";

// Je Test ein eigener Absender, sonst greift die Grenze gegen Massenanfragen zwischen den Tests.
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}` });
});

const neueAdresse = () => `test-${randomUUID().slice(0, 8)}@example.com`;
/** Die Mailbremse des Wikis (zehn Minuten je Adresse) ist vorbei. */
const wartezeitVorbei = { letzteMailAm: 0 };
const postfachHinweis = (page: Page) => page.getByRole("heading", { name: "Schau in dein Postfach." });
const erfolg = (page: Page) => page.getByRole("heading", { name: "Du stehst auf der Warteliste." });
const gestoert = (page: Page) => page.getByRole("heading", { name: "Das hat gerade nicht geklappt." });
const ungueltig = (page: Page) => page.getByRole("heading", { name: "Dieser Link gilt nicht mehr." });

async function trageEin(page: Page, email: string, plz = "", basis = "") {
  await page.goto(`${basis}/nutzer`);
  await page.getByLabel("E-Mail", { exact: true }).fill(email);
  await page.getByLabel("Postleitzahl").fill(plz);
  await page.getByRole("button", { name: "Auf die Warteliste" }).click();
}

async function linkAus(request: APIRequestContext, email: string): Promise<string> {
  const link = (await mailAn(request, email)).Text.match(/https?:\/\/\S+\/bestaetigen\?t=\S+/)?.[0];
  expect(link, "Bestätigungslink in der Mail").toBeDefined();
  return link!;
}

test("Von der Startseite auf die Warteliste: eintragen, Link aus der Mail öffnen, bestätigt", async ({ page, request }) => {
  const email = neueAdresse();
  await page.goto("/");
  await page.getByRole("region", { name: "Wer bist du?" }).getByRole("link", { name: /Nutzer/ }).click();
  await expect(page).toHaveURL(/\/nutzer$/);
  const hinweis = await page.getByTestId("einwilligung").innerText();
  await page.getByLabel("E-Mail", { exact: true }).fill(` ${email.toUpperCase()} `);
  await page.getByLabel("Postleitzahl").fill("40476");
  await page.getByRole("button", { name: "Auf die Warteliste" }).click();
  await expect(postfachHinweis(page)).toBeFocused();

  const [vorher] = await aufDerWarteliste(request, email);
  expect(vorher).toMatchObject({ plz: "40476", status: "offen", einwilligung: { text: hinweis } });
  expect(vorher.einwilligung?.version).toBeTruthy();

  const link = await linkAus(request, email);
  // Das Wiki kennt nur den Hash, der Link selbst steht nur in der E-Mail.
  expect(vorher.linkHash).toBe(createHash("sha256").update(new URL(link).searchParams.get("t")!).digest("hex"));
  await page.goto(link);
  // Das Öffnen allein bestätigt nicht: Mail-Programme rufen Links vorab auf.
  expect((await aufDerWarteliste(request, email))[0].status).toBe("offen");
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(erfolg(page)).toBeVisible();

  const nachher = await aufDerWarteliste(request, email);
  expect(nachher).toHaveLength(1);
  expect(nachher[0].status).toBe("bestaetigt");

  await page.goto(link);
  await expect(erfolg(page)).toBeVisible();
});

test.describe("Ohne JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("Eintragen und bestätigen gehen auch ohne JavaScript", async ({ page, request }) => {
    const email = neueAdresse();
    await trageEin(page, email);
    await expect(postfachHinweis(page)).toBeVisible();
    await page.goto(await linkAus(request, email));
    await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
    await expect(erfolg(page)).toBeVisible();
    expect((await aufDerWarteliste(request, email))[0].status).toBe("bestaetigt");
  });
});

test("Ein abgelaufener Link bestätigt nichts und führt zurück zum Formular", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  const link = await linkAus(request, email);
  const laeuftAb = (wann: number) => stelleEintrag(request, email, { linkLaeuftAb: new Date(wann).toISOString() });

  await laeuftAb(Date.now() - 1000);
  await page.goto(link);
  await expect(ungueltig(page)).toBeVisible();
  await expect(page.getByRole("button", { name: "Anmeldung bestätigen" })).toHaveCount(0);

  // Läuft der Link erst zwischen Öffnen und Klick ab, gilt dasselbe.
  await laeuftAb(Date.now() + 60_000);
  await page.goto(link);
  await expect(page.getByRole("button", { name: "Anmeldung bestätigen" })).toBeVisible();
  await laeuftAb(Date.now() - 1000);
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(ungueltig(page)).toBeVisible();
  expect((await aufDerWarteliste(request, email))[0]).toMatchObject({ status: "offen" });

  await page.getByRole("link", { name: "Neu eintragen" }).click();
  await expect(page).toHaveURL(/\/nutzer#warteliste$/);
});

for (const [art, anhang] of [["falscher", `?t=${"x".repeat(43)}`], ["verstümmelter", "?t=abc"], ["leerer", ""]]) {
  test(`Ein ${art} Link erklärt den nächsten Schritt`, async ({ page }) => {
    await page.goto(`/bestaetigen${anhang}`);
    await expect(ungueltig(page)).toBeVisible();
    await expect(page.getByRole("link", { name: "Neu eintragen" })).toBeVisible();
  });
}

test("Eine zweite Anmeldung erzeugt keinen zweiten Eintrag und sieht gleich aus", async ({ page, request }) => {
  const email = neueAdresse();
  const antwort = async () => {
    await expect(postfachHinweis(page)).toBeVisible();
    return page.getByRole("main").innerText();
  };
  await trageEin(page, email);
  const erste = await antwort();
  const link = await linkAus(request, email);

  // Direkt danach: gleiche Antwort, keine weitere Mail, der erste Link gilt weiter.
  await trageEin(page, email.toUpperCase());
  expect(await antwort()).toBe(erste);
  expect(await anzahlMailsAn(request, email)).toBe(1);
  await page.goto(link);
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(erfolg(page)).toBeVisible();

  // Schon bestätigt und die Wartezeit vorbei: gleiche Antwort. Nur die Mail sagt der Person, dass sie dabei ist.
  await stelleEintrag(request, email, wartezeitVorbei);
  await trageEin(page, email, "99999");
  expect(await antwort()).toBe(erste);
  await expect.poll(() => anzahlMailsAn(request, email)).toBe(2);
  expect((await mailAn(request, email)).Text).toContain("schon auf der Warteliste");

  const alle = await aufDerWarteliste(request, email);
  expect(alle).toHaveLength(1);
  expect(alle[0].status).toBe("bestaetigt");
  expect(alle[0].plz).toBeUndefined();
});

test("Ein alter Eintrag ohne Double-Opt-in bleibt markiert, bis die Person bestätigt", async ({ page, request }) => {
  const email = neueAdresse();
  await stelleEintrag(request, email, { status: "ohne_double_opt_in" });
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  expect((await aufDerWarteliste(request, email))[0].status).toBe("ohne_double_opt_in");

  await page.goto(await linkAus(request, email));
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(erfolg(page)).toBeVisible();
  const alle = await aufDerWarteliste(request, email);
  expect(alle).toHaveLength(1);
  expect(alle[0].status).toBe("bestaetigt");
});

test("Falsche Eingaben zeigen den Fehler am Feld und bleiben stehen", async ({ page }) => {
  await trageEin(page, "kim@muster", "4047");
  await expect(page.getByLabel("E-Mail", { exact: true })).toHaveAccessibleDescription(/vollständige E-Mail-Adresse/);
  await expect(page.getByLabel("E-Mail", { exact: true })).toBeFocused();
  await expect(page.getByLabel("E-Mail", { exact: true })).toHaveValue("kim@muster");
  await expect(page.getByLabel("Postleitzahl")).toHaveAccessibleDescription(/fünf Ziffern/);
  await expect(page.getByLabel("Postleitzahl")).toHaveValue("4047");
});

test("Fällt der E-Mail-Versand aus, sagt die Seite es und der Eintrag ist wieder weg", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email, "", process.env.OHNE_MAIL_URL);
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  await expect(page.getByLabel("E-Mail", { exact: true })).toHaveValue(email);
  expect(await aufDerWarteliste(request, email)).toEqual([]);

  // Ein neuer Versuch geht sofort, ohne die Wartezeit zwischen zwei E-Mails.
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  await linkAus(request, email);
});

test("Ist das Wiki nicht erreichbar, sagt die Seite es und verschickt keine E-Mail", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email, "40476", process.env.OHNE_WIKI_URL);
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  await expect(page.getByLabel("E-Mail", { exact: true })).toHaveValue(email);
  await expect(page.getByLabel("Postleitzahl")).toHaveValue("40476");
  expect(await anzahlMailsAn(request, email)).toBe(0);

  await page.goto(`${process.env.OHNE_WIKI_URL}/bestaetigen?t=${"x".repeat(43)}`);
  await expect(gestoert(page)).toBeVisible();
});

test("Geht die Antwort des Wikis verloren, kommt trotzdem genau eine E-Mail mit gültigem Link", async ({ page, request }) => {
  const email = neueAdresse();
  await verschluckeAntwort(request, email);
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  await page.goto(await linkAus(request, email));
  await expect(page.getByRole("button", { name: "Anmeldung bestätigen" })).toBeVisible();
  expect(await anzahlMailsAn(request, email)).toBe(1);
  expect(await aufDerWarteliste(request, email)).toHaveLength(1);
});

test("Scheitert das Bestätigen im Wiki, sagt die Seite es und der Knopf bleibt", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  await page.goto(await linkAus(request, email));
  await stelleEintrag(request, email, { gestoert: true });
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  expect((await aufDerWarteliste(request, email))[0].status).toBe("offen");

  await stelleEintrag(request, email, { gestoert: false });
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(erfolg(page)).toBeVisible();
});

test("Eine Adresse, die das Wiki ablehnt, zeigt den Fehler am Feld", async ({ page, request }) => {
  const email = `jürgen-${neueAdresse()}`;
  await trageEin(page, email);
  await expect(page.getByLabel("E-Mail", { exact: true })).toHaveAccessibleDescription(/E-Mail-Adresse/);
  await expect(page.getByLabel("E-Mail", { exact: true })).toHaveValue(email);
  expect(await aufDerWarteliste(request, email)).toEqual([]);
});

test("Fällt der Versand bei einer zweiten Anmeldung aus, gilt der erste Link weiter", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  const link = await linkAus(request, email);
  await stelleEintrag(request, email, wartezeitVorbei);
  await trageEin(page, email, "", process.env.OHNE_MAIL_URL);
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  await page.goto(link);
  await expect(page.getByRole("button", { name: "Anmeldung bestätigen" })).toBeVisible();
});

test("Das versteckte Feld hält Spam von der Warteliste ab", async ({ page, request }) => {
  const email = neueAdresse();
  await page.goto("/nutzer");
  await page.getByLabel("E-Mail", { exact: true }).fill(email);
  await page.getByRole("main").locator("[name=zusatz]").evaluate((feld: HTMLInputElement) => (feld.value = "Spam"));
  await page.getByRole("button", { name: "Auf die Warteliste" }).click();
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  expect(await aufDerWarteliste(request, email)).toEqual([]);
});

test("Nach fünf Anmeldungen eines Absenders ist vorerst Schluss", async ({ page, request }) => {
  for (let anmeldung = 1; anmeldung <= 5; anmeldung++) {
    await trageEin(page, neueAdresse());
    await expect(postfachHinweis(page)).toBeVisible();
  }
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(page.getByRole("alert").filter({ hasText: "zu viele Anmeldungen" })).toBeVisible();
  expect(await aufDerWarteliste(request, email)).toEqual([]);
});

test("Die App ist angekündigt, aber nicht zum Herunterladen", async ({ page }) => {
  await page.goto("/nutzer");
  const inhalt = page.getByRole("main");
  await expect(inhalt.getByText("Bald verfügbar", { exact: true })).toBeVisible();
  await expect(inhalt.getByText("Geplant", { exact: true }).first()).toBeVisible();
  await expect(inhalt.getByRole("link", { name: /App Store|Google Play|herunterladen/i })).toHaveCount(0);
});
