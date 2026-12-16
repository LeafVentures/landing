import { createServerFn } from "@tanstack/react-start";
import { getSql } from "@/lib/db";
import { getMailer } from "@/lib/mail";
import { confirm, signup, type ConfirmResult, type SignupResult } from "@/lib/waitlist-core";

/** Basis-URL für Links in Mails. Nie aus dem Host-Header der Anfrage ableiten. */
function siteUrl(): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") throw new Error("SITE_URL is not set");
  return "http://localhost:8080";
}

export const joinWaitlist = createServerFn({ method: "POST" })
  .validator((d: unknown) => (d && typeof d === "object" ? (d as { email?: unknown }).email : d))
  .handler(async ({ data: email }): Promise<{ status: SignupResult }> => {
    try {
      const status = await signup(
        { sql: await getSql(), mailer: getMailer(), siteUrl: siteUrl() },
        email,
      );
      return { status };
    } catch (err) {
      console.error("[waitlist] join failed:", err instanceof Error ? err.name : "unknown");
      return { status: "error" };
    }
  });

export const confirmWaitlist = createServerFn({ method: "POST" })
  .validator((d: unknown) => (d && typeof d === "object" ? (d as { token?: unknown }).token : d))
  .handler(async ({ data: token }): Promise<{ status: ConfirmResult | "error" }> => {
    try {
      return { status: await confirm(await getSql(), token, getMailer()) };
    } catch (err) {
      console.error("[waitlist] confirm failed:", err instanceof Error ? err.name : "unknown");
      return { status: "error" };
    }
  });

/** Zähler: nur bestätigte Einträge (Alt-Einträge 'legacy' zählen nicht mit). */
export const waitlistCount = createServerFn({ method: "GET" }).handler(async () => {
  const sql = await getSql();
  const rows = await sql<{
    c: number;
  }>`select count(*)::int as c from waitlist where doi_status = 'confirmed'`;
  return rows[0]?.c ?? 0;
});
