import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { Button } from "@/components/ui/button";
import { CONFIRM_PAGE, pageLocale } from "@/lib/newsletter-page-text";

export const Route = createFileRoute("/newsletter/bestaetigen")({
  validateSearch: (s: Record<string, unknown>) => ({
    t: typeof s.t === "string" ? s.t : "",
    lang: pageLocale(s.lang) ?? undefined,
  }),
  head: () => ({
    meta: [
      { title: "Newsletter-Anmeldung bestätigen – KlimaKarma" },
      { name: "robots", content: "noindex" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: Page,
});

function Page() {
  const { t, lang } = Route.useSearch();
  // Sprache: Query-Param lang=en|de, sonst gespeicherte Sprache zum Token, sonst de.
  const [stored, setStored] = useState<"de" | "en" | null>(null);
  const locale: "de" | "en" = lang ?? stored ?? "de";
  const L = CONFIRM_PAGE[locale];
  const [state, setState] = useState<"idle" | "pending" | "confirmed" | "already" | "invalid" | "error">("idle");

  useEffect(() => {
    if (lang || !t) return;
    let active = true;
    import("@/lib/newsletter")
      .then((m) => m.newsletterLocale({ data: { token: t, kind: "confirm" } }))
      .then(({ locale: l }) => {
        if (active && l) setStored(l);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [lang, t]);

  // Aktion per Klick (POST), nicht schon beim Öffnen des Links, damit Mail-Scanner
  // nichts stellvertretend bestätigen oder abmelden.
  async function onClick() {
    setState("pending");
    try {
      const mod = await import("@/lib/newsletter");
      const { status } = await mod.confirmNewsletter({ data: { token: t } });
      setState(status as "confirmed" | "already" | "invalid" | "error");
    } catch {
      setState("error");
    }
  }

  return (
    <div lang={locale}>
      <LegalLayout title={L.title}>
        {state === "idle" || state === "pending" ? (
          <>
            <p>{L.intro}</p>
            <Button type="button" onClick={onClick} disabled={state === "pending" || !t}>
              {state === "pending" ? L.wait : L.button}
            </Button>
            {!t ? <p>{L.invalid}</p> : null}
          </>
        ) : (
          <p role="status">{L[state]}</p>
        )}
      </LegalLayout>
    </div>
  );
}
