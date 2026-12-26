import { randomInt, randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { marke } from "@/shared/marke";

const seite = "/auth/callback";
const geheim = "GEHEIM-abc_123";
const knopf = (page: Page) => page.getByRole("main").getByRole("link", { name: `In der ${marke.name}-App öffnen` });
const meldung = (page: Page) => page.getByRole("main").getByRole("status");

const mitKnopf = [
  { fall: "Einladung", link: `?token_hash=${geheim}&type=invite`, text: "Dieser Einladungslink gehört zur" },
  { fall: "Passwort-Reset", link: `?token_hash=${geheim}&type=recovery`, text: "Dieser Link zum Zurücksetzen deines Passworts" },
  { fall: "Anmeldung per E-Mail-Link", link: `?token_hash=${geheim}&type=magiclink`, text: "Dieser Anmeldelink gehört zur" },
  { fall: "Anmeldung per Code", link: `?code=${geheim}`, text: "Dieser Anmeldelink gehört zur" },
  {
    fall: "Einladung im Fragment",
    link: `#access_token=${geheim}&expires_in=3600&refresh_token=${geheim}2&token_type=bearer&type=invite`,
    text: "Dieser Einladungslink gehört zur",
  },
];

for (const { fall, link, text } of mitKnopf) {
  test(`${fall}: Knopf öffnet die App mit dem Link, das Token steht weder im Text noch in der Adresse`, async ({ page }) => {
    await page.goto(seite + link);

    await expect(meldung(page)).toContainText(text);
    await expect(knopf(page)).toHaveAttribute("href", `klimakarma://auth-callback${link}`);
    await expect(page).toHaveURL(seite);
    await expect(page.locator("body")).not.toContainText(geheim);
  });
}

for (const link of [
  `?error=access_denied&error_code=otp_expired&error_description=${geheim}`,
  `#error=access_denied&error_code=otp_expired&error_description=${geheim}`,
  `?error=access_denied&token_hash=${geheim}&type=invite`,
]) {
  test(`Fehler (${link.slice(0, 20)}…, ${link.includes("type") ? "mit" : "ohne"} Token): neuer Link nötig, kein Knopf`, async ({ page }) => {
    await page.goto(seite + link);

    await expect(meldung(page)).toContainText("Der Link ist ungültig, abgelaufen oder wurde bereits verwendet.");
    await expect(knopf(page)).toHaveCount(0);
    await expect(page).toHaveURL(seite);
    await expect(page.locator("body")).not.toContainText(geheim);
  });
}

for (const link of ["", "?utm_source=test"]) {
  test(`Ohne Anmeldelink (${link || "leer"}): die Seite erklärt sich, kein Knopf`, async ({ page }) => {
    expect((await page.goto(seite + link))?.status()).toBe(200);

    await expect(meldung(page)).toContainText("Diese Seite gehört zu Anmelde-, Einladungs- und Passwort-Links");
    await expect(knopf(page)).toHaveCount(0);
    await expect(page).toHaveURL(seite);
  });
}

test("Unbekannte Parameter kommen nicht in den Link zur App", async ({ page }) => {
  await page.goto(`${seite}?token_hash=${geheim}&type=invite&redirect_to=https://example.com&next=//example.com#fremd=1&refresh_token=r1`);
  await expect(knopf(page)).toHaveAttribute("href", `klimakarma://auth-callback?token_hash=${geheim}&type=invite#refresh_token=r1`);
});

test("Nach dem ersten Aufruf geht das Token an niemanden, auch nicht mit dem Newsletter-Formular", async ({ page, baseURL }) => {
  await page.setExtraHTTPHeaders({ "x-forwarded-for": `10.${randomInt(256)}.${randomInt(256)}.${randomInt(256)}` });
  const anfragen: { url: string; inhalt: Promise<string> }[] = [];
  page.on("request", (anfrage) => {
    const inhalt = anfrage.allHeaders().then((kopfzeilen) => JSON.stringify(kopfzeilen) + (anfrage.postData() ?? ""));
    anfragen.push({ url: anfrage.url(), inhalt });
  });
  const konsole: string[] = [];
  page.on("console", (eintrag) => konsole.push(eintrag.text()));

  const antwort = await page.goto(`${seite}?token_hash=${geheim}&type=invite#refresh_token=${geheim}`);
  expect(await antwort!.text()).not.toContain(geheim);
  await expect(knopf(page)).toBeVisible();

  const fuss = page.getByRole("contentinfo");
  await fuss.getByLabel("E-Mail für den Newsletter").fill(`test-${randomUUID().slice(0, 8)}@example.com`);
  await fuss.getByRole("button", { name: "Newsletter bestellen" }).click();
  await expect(fuss.getByText("Schau in dein Postfach.")).toBeVisible();
  await expect(page).toHaveURL(seite);

  await page.getByRole("main").getByRole("link", { name: "Support-Seite" }).click();
  await expect(page).toHaveURL("/support");
  await page.goBack();
  await expect(page).toHaveURL(seite);

  const [erste, ...weitere] = anfragen;
  expect(erste.url).toContain(geheim);
  expect(weitere.length).toBeGreaterThan(0);
  for (const { url, inhalt } of weitere) {
    expect(new URL(url).origin).toBe(baseURL);
    expect(url).not.toContain(geheim);
    expect(await inhalt, url).not.toContain(geheim);
  }
  expect(konsole.join("\n")).not.toContain(geheim);
  expect(await page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }, document.cookie]))).not.toContain(geheim);
});

test("Suchmaschinen und andere Seiten erfahren nichts von der Adresse", async ({ page }) => {
  const antwort = await page.goto(seite);
  expect(antwort!.headers()).toMatchObject({ "referrer-policy": "no-referrer", "cache-control": "no-store" });
  await expect(page).toHaveTitle(`Anmeldung in der App öffnen – ${marke.name}`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex, nofollow");
  await expect(page.locator('meta[name="referrer"]')).toHaveAttribute("content", "no-referrer");
});

test("Die Seite passt ohne seitliches Scrollen in die Breite", async ({ page }) => {
  await page.goto(`${seite}?token_hash=${geheim}&type=invite`);
  await expect(knopf(page)).toBeVisible();
  const ueberstand = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(ueberstand).toBeLessThanOrEqual(0);
});
