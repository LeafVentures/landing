import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/bestaetigen")({
  validateSearch: (s: Record<string, unknown>) => ({ t: typeof s.t === "string" ? s.t : "" }),
  head: () => ({
    meta: [
      { title: "Anmeldung bestätigen – KlimaKarma" },
      { name: "robots", content: "noindex" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: Confirm,
});

const TEXT = {
  confirmed:
    "Danke! Deine Anmeldung ist bestätigt. Wir melden uns, sobald KlimaKarma in deiner Stadt startet.",
  already: "Deine Anmeldung ist bereits bestätigt. Alles in Ordnung.",
  invalid:
    "Dieser Link ist ungültig oder abgelaufen. Bitte trage dich auf der Startseite erneut ein.",
  error: "Das hat gerade nicht geklappt. Bitte versuche es später noch einmal.",
} as const;

function Confirm() {
  const { t } = Route.useSearch();
  const [state, setState] = useState<"idle" | "pending" | keyof typeof TEXT>("idle");

  // Bestätigung per Klick (POST), nicht schon beim Öffnen des Links, damit
  // Mail-Scanner, die Links vorab laden, nicht stellvertretend bestätigen.
  async function onConfirm() {
    setState("pending");
    try {
      const { confirmWaitlist } = await import("@/lib/waitlist");
      const { status } = await confirmWaitlist({ data: { token: t } });
      setState(status);
    } catch {
      setState("error");
    }
  }

  return (
    <LegalLayout title="Anmeldung bestätigen">
      {state === "idle" || state === "pending" ? (
        <>
          <p>Bitte bestätige mit einem Klick, dass du auf die KlimaKarma-Warteliste möchtest.</p>
          <Button type="button" onClick={onConfirm} disabled={state === "pending" || !t}>
            {state === "pending" ? "Bestätige…" : "Anmeldung bestätigen"}
          </Button>
          {!t ? <p>{TEXT.invalid}</p> : null}
        </>
      ) : (
        <p role="status">{TEXT[state]}</p>
      )}
    </LegalLayout>
  );
}
