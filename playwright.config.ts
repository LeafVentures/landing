import { defineConfig, devices } from "@playwright/test";

// Start nur über `npm run e2e`: scripts/e2e.sh stellt Datenbank, Postfach und Ports bereit.
const { SITE_URL, OHNE_MAIL_URL } = process.env;
if (!SITE_URL || !OHNE_MAIL_URL) throw new Error("Browser-Tests über `npm run e2e` starten");

const server = (url: string, env: Record<string, string> = {}) => ({
  command: `npx next start --hostname 0.0.0.0 --port ${new URL(url).port}`,
  url,
  env: { SITE_URL: url, ...env },
  reuseExistingServer: false,
});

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
  // Der zweite Server erreicht kein Postfach: so prüfen die Tests den Ausfall des E-Mail-Versands.
  webServer: [server(SITE_URL), server(OHNE_MAIL_URL, { SMTP_URL: "smtp://127.0.0.1:1" })],
});
