import { createFileRoute } from "@tanstack/react-router";
import { getSql } from "@/lib/db";
import { newsletterUnsubscribe } from "@/lib/newsletter-core";

/**
 * One-Click-Abmeldung nach RFC 8058 (List-Unsubscribe-Post). Mail-Clients senden POST
 * mit Body "List-Unsubscribe=One-Click". GET meldet NICHT ab (Scanner), sondern leitet
 * auf die Abmeldeseite mit Klick-Bestätigung weiter.
 */
export const Route = createFileRoute("/api/newsletter/unsubscribe")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const url = new URL(request.url);
        let token = url.searchParams.get("t") ?? "";
        if (!token) {
          try {
            const form = await request.formData();
            const f = form.get("t");
            if (typeof f === "string") token = f;
          } catch {
            /* kein Formular-Body */
          }
        }
        try {
          await newsletterUnsubscribe(await getSql(), token);
        } catch (err) {
          console.error("[newsletter] one-click failed:", err instanceof Error ? err.name : "unknown");
          return new Response(null, { status: 500 });
        }
        // Immer 200, unabhängig davon, ob das Token bekannt war (keine Enumeration).
        return new Response(null, { status: 200, headers: { "Cache-Control": "no-store" } });
      },
      GET: ({ request }) => {
        const t = new URL(request.url).searchParams.get("t") ?? "";
        return new Response(null, {
          status: 303,
          headers: {
            Location:
              "/newsletter/abmelden?t=" + encodeURIComponent(t) +
              (new URL(request.url).searchParams.get("lang") === "en" ? "&lang=en" : ""),
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
