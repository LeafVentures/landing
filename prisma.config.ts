import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: { path: "prisma/migrations" },
  // `prisma generate` (postinstall) läuft ohne Datenbank, darum kein Pflichtwert.
  datasource: { url: process.env.DATABASE_URL ?? "" },
});
