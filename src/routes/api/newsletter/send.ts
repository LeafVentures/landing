import { createFileRoute } from "@tanstack/react-router";
import { getSql } from "@/lib/db";
import { getMailer } from "@/lib/mail";
import { handleNewsletterSend } from "@/lib/newsletter-send";

/**
 * Geschützter Massenversand des Newsletters (nur mit "Authorization: Bearer <NEWSLETTER_SEND_SECRET>").
 * Body: { editionKey, de: { subject, html, text? }, en: { subject, html, text? }, dryRun? }.
 * dryRun=true zählt nur die bestätigten Abonnenten und versendet nichts.
 */
export const Route = createFileRoute("/api/newsletter/send")({
  server: {
    handlers: {
      POST: ({ request }) =>
        handleNewsletterSend(request, { getSql, getMailer: () => getMailer() }),
    },
  },
});
