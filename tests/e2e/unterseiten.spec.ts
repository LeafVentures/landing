import { randomInt, randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { einstiege } from "@/shared/gruppen";
import { marke } from "@/shared/marke";
import { mailMitBetreff } from "./postfach";
import { imWiki } from "./wiki";

// Je Test ein eigener Absender, sonst greift die Grenze gegen Massenanfragen zwischen den Tests.
test.beforeEach(async ({ page }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}` });
});

const einstiegsbereich = "Wer bist du?";
const danke = "Danke, deine Anfrage ist da.";

test("Kleine Läden: Anfrage im Wiki, E-Mail nennt die Gruppe", async ({ page, request }) => {
  const kennung = randomUUID().slice(0, 8);
  const angaben = { name: "[TEST] Kim Muster", laden: `[TEST] Laden ${kennung}`, ort: "Musterstadt", email: `test-${kennung}@example.com` };
  await page.goto("/");
  await page.getByRole("region", { name: einstiegsbereich }).getByRole("link", { name: /Kleine Läden/ }).click();
  await expect(page).toHaveURL(/\/laeden$/);
  await page.getByLabel("Dein Name").fill(angaben.name);
  await page.getByLabel("Name des Ladens").fill(angaben.laden);
  await page.getByLabel("Ort").fill(angaben.ort);
  await page.getByLabel("E-Mail", { exact: true }).fill(angaben.email);
  await page.getByRole("button", { name: "Mitmachen" }).click();
  await expect(page.getByRole("heading", { name: danke })).toBeFocused();

  expect(await imWiki(request, angaben.email)).toEqual([{ ...angaben, id: expect.any(String), gruppe: "laeden" }]);
  const mail = await mailMitBetreff(request, angaben.laden);
  expect(mail.Subject).toContain("Kleine Läden");
  expect(mail.Text).toContain("Gruppe: Kleine Läden");
});

for (const { gruppe, titel } of [
  { gruppe: "ketten", titel: "Ketten" },
  { gruppe: "marken", titel: "Marken" },
]) {
  test(`${titel}: Anfrage im Wiki, E-Mail nennt die Gruppe`, async ({ page, request }) => {
    const kennung = randomUUID().slice(0, 8);
    const angaben = {
      name: "[TEST] Kim Muster",
      firma: `[TEST] Firma ${kennung}`,
      email: `test-${kennung}@example.com`,
      nachricht: "Guten Tag,\n\nwir möchten mehr erfahren.",
    };
    await page.goto("/");
    await page.getByRole("region", { name: einstiegsbereich }).getByRole("link", { name: titel }).click();
    await expect(page).toHaveURL(new RegExp(`/${gruppe}$`));
    await page.getByLabel("Dein Name").fill(angaben.name);
    await page.getByLabel("Firma").fill(angaben.firma);
    await page.getByLabel("E-Mail", { exact: true }).fill(angaben.email);
    await page.getByLabel("Nachricht").fill(angaben.nachricht);
    await page.getByRole("button", { name: "Gespräch anfragen" }).click();
    await expect(page.getByRole("heading", { name: danke })).toBeFocused();

    expect(await imWiki(request, angaben.email)).toEqual([{ ...angaben, id: expect.any(String), gruppe }]);
    const mail = await mailMitBetreff(request, angaben.firma);
    expect(mail.Subject).toContain(titel);
    expect(mail.To[0].Address).toBe(marke.kontakt);
    expect(mail.ReplyTo[0].Address).toBe(angaben.email);
    for (const text of [`Gruppe: ${titel}`, angaben.name, angaben.firma, "wir möchten mehr erfahren."]) expect(mail.Text).toContain(text);
  });

  test(`${titel}: Eine leere Nachricht zeigt den Fehler am Feld, die übrigen Eingaben bleiben`, async ({ page, request }) => {
    const email = `test-${randomUUID().slice(0, 8)}@example.com`;
    await page.goto(`/${gruppe}`);
    await page.getByLabel("Dein Name").fill("[TEST] Kim Muster");
    await page.getByLabel("Firma").fill("[TEST] Firma");
    await page.getByLabel("E-Mail", { exact: true }).fill(email);
    await page.getByRole("button", { name: "Gespräch anfragen" }).click();
    const nachricht = page.getByLabel("Nachricht");
    await expect(nachricht).toHaveAccessibleDescription("Bitte schreib uns kurz, worum es geht.");
    await expect(nachricht).toBeFocused();
    await expect(page.getByLabel("Firma")).toHaveValue("[TEST] Firma");
    await expect(page.getByLabel("E-Mail", { exact: true })).toHaveValue(email);
    expect(await imWiki(request, email)).toEqual([]);
  });
}

for (const breite of [390, 1440]) {
  test(`Alle Einstiege sind bei ${breite} px sichtbar und gleich groß`, async ({ page }) => {
    await page.setViewportSize({ width: breite, height: 900 });
    await page.goto("/");
    const bereich = page.getByRole("region", { name: einstiegsbereich });
    for (const titel of ["Kleine Läden", "Ketten", "Marken"]) await expect(bereich.getByRole("heading", { name: titel })).toBeVisible();
    const masse = await bereich.getByRole("link").evaluateAll((links) =>
      links.map((link) => {
        const { width, height } = link.getBoundingClientRect();
        return `${Math.round(width)}x${Math.round(height)}`;
      }),
    );
    expect(masse).toHaveLength(einstiege().length);
    expect(new Set(masse).size).toBe(1);
  });
}

test("Keine Seite nennt Cashback, Leaf-Werte, Gebühren, Laufzeiten oder Preise", async ({ page }) => {
  for (const adresse of ["/", "/cafes", "/laeden", "/ketten", "/marken"]) {
    expect((await page.goto(adresse))?.status(), adresse).toBe(200);
    const text = await page.getByRole("main").innerText();
    expect(text, adresse).not.toMatch(/cashback|gebühr|provision|laufzeit|vertragsdauer|€|\beuro\b|\bcent\b|%|prozent|\d+\s*(leaf|leaves|tage?|wochen?|monate?|jahre?)\b/i);
  }
});

test("Jede Unterseite hat eigenen Titel und eigene Beschreibung", async ({ page }) => {
  const titel = new Set<string>();
  const beschreibungen = new Set<string>();
  const adressen = ["/", "/cafes", "/laeden", "/ketten", "/marken"];
  for (const adresse of adressen) {
    await page.goto(adresse);
    titel.add(await page.title());
    const beschreibung = await page.locator('meta[name="description"]').getAttribute("content");
    expect(beschreibung, adresse).toBeTruthy();
    beschreibungen.add(beschreibung!);
  }
  expect(titel.size).toBe(adressen.length);
  expect(beschreibungen.size).toBe(adressen.length);
});
