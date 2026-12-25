import { expect, test } from "@playwright/test";
import { marke } from "@/shared/marke";

test("Startseite zeigt Logo und Namen in Kopf, Fuß und Seitentitel", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(marke.name);
  const kopf = page.getByRole("banner");
  await expect(kopf.getByRole("link", { name: marke.name, exact: true })).toBeVisible();
  await expect(page.getByRole("contentinfo")).toContainText(marke.name);
  await expect(page.getByRole("contentinfo").getByRole("link", { name: marke.kontakt })).toBeVisible();

  const logo = kopf.locator("img");
  await expect(logo).toBeVisible();
  expect(await logo.evaluate((bild: HTMLImageElement) => bild.naturalWidth)).toBeGreaterThan(0);
});

test("Startseite passt ohne seitliches Scrollen in die Breite", async ({ page }) => {
  await page.goto("/");
  const ueberstand = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ueberstand).toBeLessThanOrEqual(0);
});

test("Die Seite erreicht die Test-Datenbank", async ({ request }) => {
  const antwort = await request.get("/api/health");
  expect(antwort.status()).toBe(200);
  expect(await antwort.json()).toEqual({ datenbank: "ok" });
});
