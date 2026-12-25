import { randomInt, randomUUID } from "node:crypto";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { datenbank } from "@/shared/datenbank";
import { marke } from "@/shared/marke";
import { anzahlMailsAn, mailAn } from "./postfach";

// Je Test ein eigener Absender, sonst greift die Grenze gegen Massenanfragen zwischen den Tests.
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}` });
});

const neueAdresse = () => `test-${randomUUID().slice(0, 8)}@example.com`;
const eintraege = (email: string) => datenbank().wartelisteneintrag.findMany({ where: { email } });
const postfachHinweis = (page: Page) => page.getByRole("heading", { name: "Schau in dein Postfach." });
const erfolg = (page: Page) => page.getByRole("heading", { name: "Du stehst auf der Warteliste." });
const ungueltig = (page: Page) => page.getByRole("heading", { name: "Dieser Link gilt nicht mehr." });

async function trageEin(page: Page, email: string, plz = "", basis = "") {
  await page.goto(`${basis}/nutzer`);
  await page.getByLabel("E-Mail").fill(email);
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
  await page.getByLabel("E-Mail").fill(` ${email.toUpperCase()} `);
  await page.getByLabel("Postleitzahl").fill("40476");
  await page.getByRole("button", { name: "Auf die Warteliste" }).click();
  await expect(postfachHinweis(page)).toBeFocused();

  const [vorher] = await eintraege(email);
  expect(vorher).toMatchObject({ plz: "40476", status: "unbestaetigt", bestaetigtAm: null, einwilligungText: hinweis });
  expect(vorher.einwilligungVersion).toBeTruthy();
  expect(vorher.einwilligungAm).not.toBeNull();

  const link = await linkAus(request, email);
  expect(vorher.linkHash).not.toContain(new URL(link).searchParams.get("t"));
  await page.goto(link);
  // Das Öffnen allein bestätigt nicht: Mail-Programme rufen Links vorab auf.
  expect((await eintraege(email))[0].status).toBe("unbestaetigt");
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(erfolg(page)).toBeVisible();

  const nachher = await eintraege(email);
  expect(nachher).toHaveLength(1);
  expect(nachher[0].status).toBe("bestaetigt");
  expect(nachher[0].bestaetigtAm).not.toBeNull();

  await page.goto(link);
  await expect(erfolg(page)).toBeVisible();
});

test("Ein abgelaufener Link bestätigt nichts und führt zurück zum Formular", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  const link = await linkAus(request, email);
  const laeuftAb = (wann: number) => datenbank().wartelisteneintrag.update({ where: { email }, data: { linkLaeuftAb: new Date(wann) } });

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
  expect((await eintraege(email))[0]).toMatchObject({ status: "unbestaetigt", bestaetigtAm: null });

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
  await datenbank().wartelisteneintrag.update({ where: { email }, data: { letzteMailAm: new Date(Date.now() - 11 * 60_000) } });
  await trageEin(page, email, "99999");
  expect(await antwort()).toBe(erste);
  await expect.poll(() => anzahlMailsAn(request, email)).toBe(2);
  expect((await mailAn(request, email)).Text).toContain("schon auf der Warteliste");

  const alle = await eintraege(email);
  expect(alle).toHaveLength(1);
  expect(alle[0]).toMatchObject({ status: "bestaetigt", plz: null });
});

test("Je Adresse gehen höchstens fünf Mails am Tag raus", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  await linkAus(request, email);
  await datenbank().wartelisteneintrag.update({
    where: { email },
    data: { letzteMailAm: new Date(Date.now() - 11 * 60_000), mailsImFenster: 5 },
  });
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  expect(await anzahlMailsAn(request, email)).toBe(1);
});

test("Ein alter Eintrag ohne Double-Opt-in bleibt markiert, bis die Person bestätigt", async ({ page, request }) => {
  const email = neueAdresse();
  await datenbank().wartelisteneintrag.create({ data: { email, status: "ohneDoubleOptIn", eingetragenAm: new Date("2026-06-01") } });
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  expect((await eintraege(email))[0].status).toBe("ohneDoubleOptIn");

  await page.goto(await linkAus(request, email));
  await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
  await expect(erfolg(page)).toBeVisible();
  const alle = await eintraege(email);
  expect(alle).toHaveLength(1);
  expect(alle[0]).toMatchObject({ status: "bestaetigt", eingetragenAm: new Date("2026-06-01") });
});

test("Falsche Eingaben zeigen den Fehler am Feld und bleiben stehen", async ({ page }) => {
  await trageEin(page, "kim@muster", "4047");
  await expect(page.getByLabel("E-Mail")).toHaveAccessibleDescription(/vollständige E-Mail-Adresse/);
  await expect(page.getByLabel("E-Mail")).toBeFocused();
  await expect(page.getByLabel("E-Mail")).toHaveValue("kim@muster");
  await expect(page.getByLabel("Postleitzahl")).toHaveAccessibleDescription(/fünf Ziffern/);
  await expect(page.getByLabel("Postleitzahl")).toHaveValue("4047");
});

test("Fällt der E-Mail-Versand aus, sagt die Seite es und speichert nichts", async ({ page }) => {
  const email = neueAdresse();
  await trageEin(page, email, "", process.env.OHNE_MAIL_URL);
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  await expect(page.getByLabel("E-Mail")).toHaveValue(email);
  expect(await eintraege(email)).toEqual([]);
});

test("Fällt der Versand bei einer zweiten Anmeldung aus, gilt der erste Link weiter", async ({ page, request }) => {
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(postfachHinweis(page)).toBeVisible();
  const link = await linkAus(request, email);
  await datenbank().wartelisteneintrag.update({ where: { email }, data: { letzteMailAm: new Date(Date.now() - 11 * 60_000) } });
  await trageEin(page, email, "", process.env.OHNE_MAIL_URL);
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  await page.goto(link);
  await expect(page.getByRole("button", { name: "Anmeldung bestätigen" })).toBeVisible();
});

test("Das versteckte Feld hält Spam von der Warteliste ab", async ({ page }) => {
  const email = neueAdresse();
  await page.goto("/nutzer");
  await page.getByLabel("E-Mail").fill(email);
  await page.locator("[name=zusatz]").evaluate((feld: HTMLInputElement) => (feld.value = "Spam"));
  await page.getByRole("button", { name: "Auf die Warteliste" }).click();
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  expect(await eintraege(email)).toEqual([]);
});

test("Nach fünf Anmeldungen eines Absenders ist vorerst Schluss", async ({ page }) => {
  for (let anmeldung = 1; anmeldung <= 5; anmeldung++) {
    await trageEin(page, neueAdresse());
    await expect(postfachHinweis(page)).toBeVisible();
  }
  const email = neueAdresse();
  await trageEin(page, email);
  await expect(page.getByRole("alert").filter({ hasText: "zu viele Anmeldungen" })).toBeVisible();
  expect(await eintraege(email)).toEqual([]);
});

test("Die App ist angekündigt, aber nicht zum Herunterladen", async ({ page }) => {
  await page.goto("/nutzer");
  const inhalt = page.getByRole("main");
  await expect(inhalt.getByText("Bald verfügbar", { exact: true })).toBeVisible();
  await expect(inhalt.getByText("Geplant", { exact: true }).first()).toBeVisible();
  await expect(inhalt.getByRole("link", { name: /App Store|Google Play|herunterladen/i })).toHaveCount(0);
});
