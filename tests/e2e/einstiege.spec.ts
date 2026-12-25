import { expect, test } from "@playwright/test";
import { einstiege, gruppen } from "@/shared/gruppen";

test("Startseite und Menü zeigen die Einstiege in der Reihenfolge der zentralen Liste", async ({ page }) => {
  await page.goto("/");
  const erwartet = einstiege().map((gruppe) => gruppe.titel);
  await expect(page.getByRole("navigation", { name: "Hauptmenü" }).getByRole("link")).toHaveText(erwartet);
  await expect(page.getByRole("region", { name: "Wer bist du?" }).getByRole("heading", { level: 3 })).toHaveText(erwartet);
});

test("Eine geänderte Position ändert die Reihenfolge der Einstiege", () => {
  const fertig = gruppen.map((gruppe) => ({ ...gruppe, fertig: true }));
  const vorher = einstiege(fertig).map((gruppe) => gruppe.adresse);
  const umgedreht = fertig.map((gruppe) => ({ ...gruppe, position: -gruppe.position }));
  expect(vorher).toHaveLength(5);
  expect(einstiege(umgedreht).map((gruppe) => gruppe.adresse)).toEqual(vorher.toReversed());
});

test("Gruppen ohne fertige Unterseite sind kein Einstieg", () => {
  expect(einstiege().map((gruppe) => gruppe.adresse)).toEqual(gruppen.filter((g) => g.fertig).map((g) => g.adresse));
  expect(einstiege(gruppen.map((gruppe) => ({ ...gruppe, fertig: false })))).toEqual([]);
});

test("Alle fünf Einstiege sind auf der Startseite sichtbar und gleich groß", async ({ page }) => {
  await page.goto("/");
  const links = page.getByRole("region", { name: "Wer bist du?" }).getByRole("listitem").getByRole("link");
  await expect(links).toHaveCount(5);
  for (const link of await links.all()) await expect(link).toBeVisible();
  const masse = await links.evaluateAll((alle) =>
    alle.map((link) => link.getBoundingClientRect()).map(({ width, height }) => `${Math.round(width)}x${Math.round(height)}`),
  );
  expect(new Set(masse).size).toBe(1);
});

for (const breite of [390, 1440]) {
  for (const adresse of ["/", "/cafes", "/laeden", "/ketten", "/marken", "/nutzer", "/bestaetigen"]) {
    test(`${adresse} passt bei ${breite} px ohne seitliches Scrollen`, async ({ page }) => {
      await page.setViewportSize({ width: breite, height: 900 });
      const antwort = await page.goto(adresse);
      expect(antwort?.status()).toBe(200);
      const ueberstand = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(ueberstand).toBeLessThanOrEqual(0);
    });
  }
}
