import { createServerFn } from "@tanstack/react-start";
import { getRequest } from "@tanstack/react-start/server";
import { getSql } from "@/lib/db";
import { getMailer } from "@/lib/mail";
import {
  newsletterConfirm,
  newsletterSignup,
  newsletterUnsubscribe,
  nlCheckIpLimit,
  newsletterLocaleForToken,
  nlIpHash,
  type NewsletterConfirmResult,
  type NewsletterSignupResult,
  type NewsletterUnsubResult,
} from "@/lib/newsletter-core";

export function newsletterSiteUrl(): string {
  const configured = process.env.SITE_URL?.trim();
  if (configured) return configured;
  if (process.env.NODE_ENV === "production") throw new Error("SITE_URL is not set");
  return "http://localhost:8080";
}

/** Secret zum Hashen der IP. Kein Pflicht-Secret: Fallback nur für lokale Entwicklung. */
function ipSecret(): string {
  return process.env.NEWSLETTER_IP_SECRET?.trim() || "local-dev-only";
}

function clientIp(): string {
  try {
    const h = getRequest().headers;
    const fwd = h.get("cf-connecting-ip") || h.get("x-forwarded-for")?.split(",")[0] || h.get("x-real-ip");
    return fwd?.trim() || "unknown";
  } catch {
    return "unknown";
  }
}

type In = { email?: unknown; website?: unknown; locale?: unknown };
function asObj(d: unknown): In {
  return d && typeof d === "object" ? (d as In) : { email: d };
}
function tokenOf(d: unknown): unknown {
  return d && typeof d === "object" ? (d as { token?: unknown }).token : d;
}

export const subscribeNewsletter = createServerFn({ method: "POST" })
  .validator(asObj)
  .handler(async ({ data }): Promise<{ status: NewsletterSignupResult }> => {
    try {
      const sql = await getSql();
      // IP-Limit: bei Überschreitung gleiche neutrale Antwort, nichts speichern, nichts senden.
      const allowed = await nlCheckIpLimit(sql, nlIpHash(clientIp(), ipSecret()));
      if (!allowed) return { status: "pending" };
      const status = await newsletterSignup(
        { sql, mailer: getMailer(), siteUrl: newsletterSiteUrl() },
        { email: data.email, honeypot: data.website, locale: data.locale },
      );
      return { status };
    } catch (err) {
      console.error("[newsletter] subscribe failed:", err instanceof Error ? err.name : "unknown");
      return { status: "error" };
    }
  });

export const confirmNewsletter = createServerFn({ method: "POST" })
  .validator(tokenOf)
  .handler(async ({ data: token }): Promise<{ status: NewsletterConfirmResult | "error" }> => {
    try {
      return { status: await newsletterConfirm(await getSql(), token) };
    } catch (err) {
      console.error("[newsletter] confirm failed:", err instanceof Error ? err.name : "unknown");
      return { status: "error" };
    }
  });

export const unsubscribeNewsletter = createServerFn({ method: "POST" })
  .validator(tokenOf)
  .handler(async ({ data: token }): Promise<{ status: NewsletterUnsubResult | "error" }> => {
    try {
      return { status: await newsletterUnsubscribe(await getSql(), token) };
    } catch (err) {
      console.error("[newsletter] unsubscribe failed:", err instanceof Error ? err.name : "unknown");
      return { status: "error" };
    }
  });

/** Gespeicherte Sprache zu einem Token, falls die Seite keinen gültigen lang-Parameter hat. */
export const newsletterLocale = createServerFn({ method: "POST" })
  .validator((d: unknown) => {
    const o = d && typeof d === "object" ? (d as { token?: unknown; kind?: unknown }) : {};
    return { token: o.token, kind: o.kind === "unsub" ? ("unsub" as const) : ("confirm" as const) };
  })
  .handler(async ({ data }): Promise<{ locale: "de" | "en" | null }> => {
    try {
      return { locale: await newsletterLocaleForToken(await getSql(), data.kind, data.token) };
    } catch {
      return { locale: null };
    }
  });
