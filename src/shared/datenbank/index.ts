import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "./generated/client";

// Next lädt Module im Dev-Betrieb neu; ohne globalen Halter entstünde je Neuladen ein weiterer Verbindungspool.
const halter = globalThis as unknown as { datenbank?: PrismaClient };

/** Erst beim ersten Zugriff verbinden: `next build` läuft ohne Datenbank. */
export function datenbank(): PrismaClient {
  if (!halter.datenbank) {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error("DATABASE_URL fehlt (siehe .env.example)");
    halter.datenbank = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });
  }
  return halter.datenbank;
}
