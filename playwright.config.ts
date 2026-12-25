import { defineConfig, devices } from "@playwright/test";

// Start nur über `npm run e2e`: scripts/e2e.sh stellt Postfach, Test-Empfänger und Ports bereit.
const { SITE_URL, OHNE_MAIL_URL, OHNE_WIKI_URL, OHNE_BEIDES_URL } = process.env;
if (!SITE_URL || !OHNE_MAIL_URL || !OHNE_WIKI_URL || !OHNE_BEIDES_URL) throw new Error("Browser-Tests über `npm run e2e` starten");

const server = (url: string, env: Record<string, string> = {}) => ({
  command: `npx next start --hostname 0.0.0.0 --port ${new URL(url).port}`,
  url,
  env: { SITE_URL: url, ...env },
  reuseExistingServer: false,
});

const ohneMail = { SMTP_URL: "smtp://127.0.0.1:1" };
// Port 1 sperrt `fetch` selbst, ohne einen Verbindungsversuch.
const ohneWiki = { WIKI_URL: "http://127.0.0.1:2" };

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  timeout: 15_000,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: SITE_URL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "handy", use: { ...devices["Pixel 7"] } },
  ],
  // Die weiteren Server erreichen kein Postfach, kein Wiki oder beides nicht: so prüfen die Tests den Ausfall.
  webServer: [
    server(SITE_URL),
    server(OHNE_MAIL_URL, ohneMail),
    server(OHNE_WIKI_URL, ohneWiki),
    server(OHNE_BEIDES_URL, { ...ohneMail, ...ohneWiki }),
  ],
});
