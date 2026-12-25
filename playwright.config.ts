import { defineConfig, devices } from "@playwright/test";

// Start nur über `npm run e2e`: scripts/e2e.sh stellt Datenbank, Postfach und Ports bereit.
const { SITE_URL, E2E_PORT } = process.env;
if (!SITE_URL || !E2E_PORT) throw new Error("Browser-Tests über `npm run e2e` starten");

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: SITE_URL, trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "handy", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npx next start --hostname 0.0.0.0 --port ${E2E_PORT}`,
    url: SITE_URL,
    reuseExistingServer: false,
  },
});
