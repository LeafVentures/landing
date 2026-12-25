import { randomInt, randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { datenbank } from "@/shared/datenbank";
import { marke } from "@/shared/marke";
import { mailMitBetreff } from "./postfach";

// Je Test ein eigener Absender, sonst greift die Grenze gegen Massenanfragen zwischen den Tests.
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}` });
});

function neueAngaben() {
  const kennung = randomUUID().slice(0, 8);
  return { name: "[TEST] Kim Muster", laden: `[TEST] Café ${kennung}`, ort: "Musterstadt", email: `test-${kennung}@example.com` };
}
type Angaben = ReturnType<typeof neueAngaben>;

async function fuelleAus(page: Page, angaben: Angaben) {
  await page.getByLabel("Dein Name").fill(angaben.name);
  await page.getByLabel("Name des Ladens").fill(angaben.laden);
  await page.getByLabel("Ort").fill(angaben.ort);
  await page.getByLabel("E-Mail").fill(angaben.email);
}
const sende = (page: Page) => page.getByRole("button", { name: "Mitmachen" }).click();
const bestaetigung = (page: Page) => page.getByRole("heading", { name: "Danke, deine Anfrage ist da." });
const gespeichert = (angaben: Angaben) => datenbank().anfrage.findMany({ where: { laden: angaben.laden } });

test("Von der Startseite zur Anfrage: gespeichert und mit Gruppe beim Team", async ({ page, request }) => {
  const angaben = neueAngaben();
  await page.goto("/");
  await page.getByRole("region", { name: "Wer bist du?" }).getByRole("link", { name: /Cafés und Gastro/ }).click();
  await expect(page).toHaveURL(/\/cafes$/);
  await fuelleAus(page, angaben);
  await page.getByLabel("Telefon").fill("0123 456789");
  await sende(page);
  await expect(bestaetigung(page)).toBeFocused();

  const anfragen = await gespeichert(angaben);
  expect(anfragen).toHaveLength(1);
  expect(anfragen[0]).toMatchObject({ ...angaben, gruppe: "cafes", telefon: "0123 456789", mailFehler: null });
  expect(anfragen[0].mailVersendetAm).not.toBeNull();

  const mail = await mailMitBetreff(request, angaben.laden);
  expect(mail.Subject).toContain("Cafés und Gastro");
  expect(mail.To[0].Address).toBe(marke.kontakt);
  expect(mail.ReplyTo[0].Address).toBe(angaben.email);
  for (const text of ["Cafés und Gastro", angaben.name, angaben.ort, "0123 456789"]) expect(mail.Text).toContain(text);
});

test("Ein leeres Pflichtfeld zeigt den Fehler am Feld, die übrigen Eingaben bleiben", async ({ page }) => {
  const angaben = neueAngaben();
  await page.goto("/cafes");
  await fuelleAus(page, { ...angaben, ort: "" });
  await sende(page);

  const ort = page.getByLabel("Ort");
  await expect(ort).toHaveAccessibleDescription("Bitte gib den Ort an.");
  await expect(ort).toHaveAttribute("aria-invalid", "true");
  await expect(ort).toBeFocused();
  await expect(page.getByLabel("Dein Name")).toHaveValue(angaben.name);
  await expect(page.getByLabel("Name des Ladens")).toHaveValue(angaben.laden);
  await expect(page.getByLabel("E-Mail")).toHaveValue(angaben.email);
  expect(await gespeichert(angaben)).toEqual([]);
});

test("Der Datenschutzhinweis führt zur Erklärung der Webseite", async ({ page }) => {
  await page.goto("/cafes");
  await page.getByRole("main").getByRole("link", { name: "Datenschutzerklärung" }).click();
  await expect(page).toHaveURL(/\/datenschutz\/website$/);
  await expect(page.getByRole("main")).toContainText("Anfragen von Läden, Ketten und Marken");
});

test("Eine falsche E-Mail-Adresse zeigt den Fehler am Feld", async ({ page }) => {
  await page.goto("/cafes");
  await fuelleAus(page, { ...neueAngaben(), email: "kim@muster" });
  await sende(page);
  await expect(page.getByLabel("E-Mail")).toHaveAccessibleDescription(/vollständige E-Mail-Adresse/);
  await expect(page.getByLabel("E-Mail")).toHaveValue("kim@muster");
});

test("Fällt der E-Mail-Versand aus, ist die Anfrage gespeichert und der Fehler protokolliert", async ({ page }) => {
  const angaben = neueAngaben();
  await page.goto(`${process.env.OHNE_MAIL_URL}/cafes`);
  await fuelleAus(page, angaben);
  await sende(page);
  await expect(bestaetigung(page)).toBeVisible();

  const anfragen = await gespeichert(angaben);
  expect(anfragen).toHaveLength(1);
  expect(anfragen[0].mailVersendetAm).toBeNull();
  expect(anfragen[0].mailFehler).toContain("ECONNREFUSED");
});

test("Das versteckte Feld hält Spam ab", async ({ page }) => {
  const angaben = neueAngaben();
  await page.goto("/cafes");
  await fuelleAus(page, angaben);
  await page.locator("[name=zusatz]").evaluate((feld: HTMLInputElement) => (feld.value = "Spam"));
  await sende(page);
  await expect(page.getByRole("alert").filter({ hasText: marke.kontakt })).toBeVisible();
  expect(await gespeichert(angaben)).toEqual([]);
});

test("Nach fünf Anfragen eines Absenders ist vorerst Schluss", async ({ page }) => {
  const angaben = neueAngaben();
  for (let anfrage = 1; anfrage <= 5; anfrage++) {
    await page.goto("/cafes");
    await fuelleAus(page, angaben);
    await sende(page);
    await expect(bestaetigung(page)).toBeVisible();
  }
  await page.goto("/cafes");
  await fuelleAus(page, angaben);
  await sende(page);
  await expect(page.getByRole("alert").filter({ hasText: "zu viele Anfragen" })).toBeVisible();
  await expect(page.getByLabel("Name des Ladens")).toHaveValue(angaben.laden);
  expect(await gespeichert(angaben)).toHaveLength(5);
});

test("Von der Startseite bis zur Anfrage reicht die Tastatur", async ({ page }) => {
  const angaben = neueAngaben();
  const tabBis = async (ziel: ReturnType<Page["getByLabel"]>) => {
    for (let schritt = 0; schritt < 30; schritt++) {
      await page.keyboard.press("Tab");
      if (await ziel.evaluate((element) => element === document.activeElement)) return;
    }
    throw new Error("Ziel per Tab nicht erreicht");
  };
  await page.goto("/");
  await tabBis(page.getByRole("region", { name: "Wer bist du?" }).getByRole("link", { name: /Cafés und Gastro/ }));
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/\/cafes$/);
  await expect(page.getByLabel("Dein Name")).toBeVisible();
  for (const [feld, wert] of [["Dein Name", angaben.name], ["Name des Ladens", angaben.laden], ["Ort", angaben.ort], ["E-Mail", angaben.email]]) {
    await tabBis(page.getByLabel(feld));
    await page.keyboard.type(wert);
  }
  await tabBis(page.getByRole("button", { name: "Mitmachen" }));
  await page.keyboard.press("Enter");
  await expect(bestaetigung(page)).toBeFocused();
  expect(await gespeichert(angaben)).toHaveLength(1);
});
