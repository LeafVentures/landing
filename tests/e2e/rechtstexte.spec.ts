import { expect, test } from "@playwright/test";

const seiten = [
  { adresse: "/impressum", titel: "Impressum – KlimaKarma", ueberschrift: "Impressum" },
  { adresse: "/datenschutz", titel: "Datenschutzerklärung für die App – KlimaKarma", ueberschrift: "Datenschutzerklärung für die App „KlimaKarma“" },
  { adresse: "/datenschutz/website", titel: "Datenschutzerklärung für die Website – KlimaKarma", ueberschrift: "Datenschutzerklärung für klimakarma.app" },
  { adresse: "/nutzungsbedingungen", titel: "Nutzungsbedingungen – KlimaKarma", ueberschrift: "Nutzungsbedingungen für die App „KlimaKarma“" },
  { adresse: "/konto-loeschen", titel: "Konto löschen – KlimaKarma", ueberschrift: "KlimaKarma-Konto löschen" },
  { adresse: "/support", titel: "Support – KlimaKarma", ueberschrift: "Support" },
  { adresse: "/en/privacy", titel: "Privacy Policy for the KlimaKarma App", ueberschrift: "Privacy Policy for the “KlimaKarma” App" },
  { adresse: "/en/terms", titel: "Terms of Use – KlimaKarma", ueberschrift: "Terms of Use for the “KlimaKarma” App" },
];

for (const { adresse, titel, ueberschrift } of seiten) {
  test(`${adresse} antwortet mit Titel und Text und passt in die Breite`, async ({ page }) => {
    const antwort = await page.goto(adresse);

    expect(antwort?.status()).toBe(200);
    await expect(page).toHaveTitle(titel);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(ueberschrift);
    await expect(page.getByRole("main")).toContainText("team@klimakarma.app");
    const ueberstand = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(ueberstand).toBeLessThanOrEqual(0);
  });
}

test("/datenschutz/app leitet dauerhaft auf die Datenschutzerklärung der App", async ({ page, request }) => {
  const umleitung = await request.get("/datenschutz/app", { maxRedirects: 0 });
  expect(umleitung.status()).toBe(301);

  const antwort = await page.goto("/datenschutz/app");
  expect(antwort?.status()).toBe(200);
  await expect(page).toHaveURL("/datenschutz");
  await expect(page).toHaveTitle("Datenschutzerklärung für die App – KlimaKarma");
});

for (const adresse of ["/", ...seiten.map((seite) => seite.adresse), "/gibt-es-nicht"]) {
  test(`Impressum und Datenschutz sind von ${adresse} einen Klick entfernt`, async ({ page }) => {
    const fuss = page.getByRole("contentinfo");

    await page.goto(adresse);
    await fuss.getByRole("link", { name: "Impressum", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Impressum");

    await page.goto(adresse);
    await fuss.getByRole("link", { name: "Datenschutz", exact: true }).click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Datenschutzerklärung für klimakarma.app");
  });
}

test("Interne Links in den Rechtstexten führen auf bestehende Seiten", async ({ page, request }) => {
  // Diese Adresse baut KLI-13.
  const spaeter = ["/newsletter/abmelden"];
  const ziele = new Set<string>();
  for (const { adresse } of seiten) {
    await page.goto(adresse);
    for (const ziel of await page.getByRole("main").locator('a[href^="/"]').evaluateAll((links) => links.map((link) => link.getAttribute("href")!))) ziele.add(ziel);
  }

  expect(ziele.size).toBeGreaterThan(0);
  for (const ziel of ziele) {
    if (!spaeter.includes(ziel)) expect((await request.get(ziel)).status(), ziel).toBe(200);
  }
});

test("Die App-Link-Dateien nennen die App und kommen als JSON", async ({ request }) => {
  const apple = await request.get("/.well-known/apple-app-site-association");
  expect(apple.status()).toBe(200);
  expect(apple.headers()["content-type"]).toContain("application/json");
  expect((await apple.json()).applinks.details[0].components).toEqual([{ "/": "/auth/*" }]);

  const android = await request.get("/.well-known/assetlinks.json");
  expect(android.status()).toBe(200);
  expect(android.headers()["content-type"]).toContain("application/json");
  expect((await android.json())[0].target.package_name).toBe("de.klimakarma.klimakarma");
});
