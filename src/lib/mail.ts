/**
 * Mail-Versand für die Warteliste (Double-Opt-in).
 *
 * Adapter hinter `ConfirmationMailer`:
 *   resend   Resend REST API (POST https://api.resend.com/emails, fetch, kein SDK).
 *            Aktiv, wenn RESEND_API_KEY gesetzt ist (oder MAIL_PROVIDER=resend).
 *            Ohne RESEND_API_KEY: `delivers: false` -> Anmeldung schlägt sicher fehl,
 *            es wird nichts gespeichert.
 *   noop     Standard ohne Key. Versendet nichts, meldet delivered: false.
 *   console  Nur lokal/Test (in Produktion verweigert), optional MAIL_DEV_OUTBOX.
 *
 * Env: RESEND_API_KEY, SITE_URL, WAITLIST_NOTIFY_TO (Standard: team.klimakarma@gmail.com).
 * Abhängigkeit: Die Domain klimakarma.app muss in Resend verifiziert sein,
 * sonst lehnt Resend den Absender "KlimaKarma <team@klimakarma.app>" ab.
 */
import { appendFile } from "node:fs/promises";
import {
  buildConfirmationMail,
  buildNotifyMail,
  DEFAULT_NOTIFY_TO,
} from "./confirmation-mail-template";

export {
  buildConfirmationMail,
  buildNotifyMail,
  CONFIRMATION_MAIL_FROM,
  CONFIRMATION_MAIL_SUBJECT,
} from "./confirmation-mail-template";

export interface ConfirmationMailInput {
  to: string;
  confirmUrl: string;
  /** Zeitpunkt der Eintragung (für den Mailtext). */
  requestedAt: Date;
  expiresAt: Date;
}

export interface SendResult {
  delivered: boolean;
  /** Anbieter-Nachrichten-ID, falls vorhanden (für Nachweise). */
  providerMessageId?: string;
}

export interface ConfirmationMailer {
  readonly name: string;
  /** true, wenn der Adapter wirklich zustellen kann. */
  readonly delivers: boolean;
  sendConfirmationMail(input: ConfirmationMailInput): Promise<SendResult>;
  /** Info-Mail an das Team nach Bestätigung. Fehler dürfen die Bestätigung nicht brechen. */
  sendSignupNotification?(input: { email: string; confirmedAt: Date }): Promise<SendResult>;
  /** Generischer Versand (Newsletter). Optional, damit bestehende Adapter weiter passen. */
  sendMail?(msg: GenericMail): Promise<SendResult>;
}

export interface GenericMail {
  to: string;
  subject: string;
  text: string;
  html?: string;
  headers?: Record<string, string>;
}

export class MailConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "MailConfigError";
  }
}

export const noopMailer: ConfirmationMailer = {
  name: "noop",
  delivers: false,
  async sendConfirmationMail() {
    return { delivered: false };
  },
};

/** m***@e***.org — nie die volle Adresse loggen. */
export function maskEmail(email: string): string {
  const at = email.lastIndexOf("@");
  if (at < 1) return "***";
  const domain = email.slice(at + 1);
  const dot = domain.lastIndexOf(".");
  return `${email[0]}***@${domain[0] ?? ""}***${dot > 0 ? domain.slice(dot) : ""}`;
}

const NEWSLETTER_FROM = "KlimaKarma <team@klimakarma.app>";

export const RESEND_ENDPOINT = "https://api.resend.com/emails";

type FetchLike = typeof fetch;

interface OutgoingMail {
  from: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
  /** Zusätzliche Mail-Header, z. B. List-Unsubscribe (Newsletter). */
  headers?: Record<string, string>;
}

async function resendSend(
  fetchFn: FetchLike,
  apiKey: string,
  msg: OutgoingMail,
): Promise<SendResult> {
  const res = await fetchFn(RESEND_ENDPOINT, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: msg.from,
      to: [msg.to],
      subject: msg.subject,
      text: msg.text,
      ...(msg.html ? { html: msg.html } : {}),
      ...(msg.headers ? { headers: msg.headers } : {}),
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) {
    // Nur Status loggen: der Antworttext kann die Empfängeradresse enthalten.
    console.error(`[mail:resend] rejected status=${res.status}`);
    return { delivered: false };
  }
  let id: string | undefined;
  try {
    const body = (await res.json()) as { id?: string };
    id = typeof body?.id === "string" ? body.id : undefined;
  } catch {
    id = undefined;
  }
  return { delivered: true, providerMessageId: id };
}

export function resendMailer(
  env: NodeJS.ProcessEnv = process.env,
  fetchFn: FetchLike = fetch,
): ConfirmationMailer {
  const apiKey = env.RESEND_API_KEY?.trim() || "";
  if (!apiKey) {
    // Sicher scheitern wie bisher: nichts zustellbar.
    return { ...noopMailer, name: "resend-unconfigured" };
  }
  const notifyTo = env.WAITLIST_NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO;
  return {
    name: "resend",
    delivers: true,
    async sendConfirmationMail(input) {
      try {
        return await resendSend(fetchFn, apiKey, { ...buildConfirmationMail(input), to: input.to });
      } catch (err) {
        console.error("[mail:resend] send failed:", err instanceof Error ? err.name : "unknown");
        return { delivered: false };
      }
    },
    async sendSignupNotification(input) {
      try {
        const siteUrl = env.SITE_URL?.trim() || undefined;
        return await resendSend(fetchFn, apiKey, {
          ...buildNotifyMail({ ...input, siteUrl }),
          to: notifyTo,
        });
      } catch (err) {
        console.error("[mail:resend] notify failed:", err instanceof Error ? err.name : "unknown");
        return { delivered: false };
      }
    },
    async sendMail(msg) {
      try {
        return await resendSend(fetchFn, apiKey, { ...msg, from: NEWSLETTER_FROM });
      } catch (err) {
        console.error("[mail:resend] send failed:", err instanceof Error ? err.name : "unknown");
        return { delivered: false };
      }
    },
  };
}

function consoleMailer(env: NodeJS.ProcessEnv): ConfirmationMailer {
  if (env.NODE_ENV === "production") {
    throw new MailConfigError("MAIL_PROVIDER=console is not allowed in production");
  }
  const outbox = env.MAIL_DEV_OUTBOX?.trim() || "";
  const write = async (entry: Record<string, unknown>) => {
    if (outbox) {
      await appendFile(outbox, JSON.stringify({ at: new Date().toISOString(), ...entry }) + "\n", {
        mode: 0o600,
      });
    }
  };
  return {
    name: "console",
    delivers: true,
    async sendConfirmationMail(input) {
      const msg = buildConfirmationMail(input);
      console.log(
        `[mail:console] to=${maskEmail(input.to)} subject=${JSON.stringify(msg.subject)}`,
      );
      await write({ kind: "confirm", to: input.to, confirmUrl: input.confirmUrl, ...msg });
      return { delivered: true };
    },
    async sendSignupNotification(input) {
      const msg = buildNotifyMail({ ...input, siteUrl: env.SITE_URL?.trim() || undefined });
      const to = env.WAITLIST_NOTIFY_TO?.trim() || DEFAULT_NOTIFY_TO;
      console.log(`[mail:console] notify subject=${JSON.stringify(msg.subject)}`);
      await write({ kind: "notify", to, ...msg });
      return { delivered: true };
    },
    async sendMail(msg) {
      console.log("[mail:console] generic to=" + maskEmail(msg.to) + " subject=" + JSON.stringify(msg.subject));
      await write({ kind: "generic", from: NEWSLETTER_FROM, ...msg });
      return { delivered: true };
    },
  };
}

export function getMailer(
  env: NodeJS.ProcessEnv = process.env,
  fetchFn: FetchLike = fetch,
): ConfirmationMailer {
  const requested = env.MAIL_PROVIDER?.trim().toLowerCase();
  if (requested === "console") return consoleMailer(env);
  if (requested === "noop") return noopMailer;
  if (requested && requested !== "resend") {
    throw new MailConfigError(`unknown MAIL_PROVIDER "${requested}"`);
  }
  // Standard: Resend, sobald ein Key da ist; sonst noop (sicher scheitern).
  return resendMailer(env, fetchFn);
}
