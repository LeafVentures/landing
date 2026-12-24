import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { appSchemeLink, classifyCallback, type CallbackKind } from "@/lib/auth-callback-fallback";

// Entwurf: Fallback-Seite für https://klimakarma.app/auth/callback (App Links / Universal Links),
// falls die App nicht installiert oder nicht verknüpft ist. Tokens werden weder angezeigt noch
// geloggt, gespeichert oder an einen Server gesendet.
export const Route = createFileRoute("/auth/callback")({
  head: () => ({
    meta: [
      { title: "Anmeldung in der App öffnen – KlimaKarma" },
      { name: "robots", content: "noindex, nofollow" },
      { name: "referrer", content: "no-referrer" },
    ],
  }),
  component: AuthCallbackFallback,
});

const TEXT: Record<CallbackKind, string> = {
  invite:
    "Dieser Einladungslink gehört zur KlimaKarma-App. Öffne ihn auf deinem Handy mit installierter KlimaKarma-App.",
  recovery:
    "Dieser Link zum Zurücksetzen deines Passworts gehört zur KlimaKarma-App. Öffne ihn auf deinem Handy mit installierter KlimaKarma-App.",
  signin:
    "Dieser Anmeldelink gehört zur KlimaKarma-App. Öffne ihn auf deinem Handy mit installierter KlimaKarma-App.",
  error:
    "Der Link ist ungültig, abgelaufen oder wurde bereits verwendet. Fordere in der KlimaKarma-App bitte einen neuen Link an.",
  none: "Diese Seite gehört zu Anmelde-, Einladungs- und Passwort-Links der KlimaKarma-App.",
};

function AuthCallbackFallback() {
  // Erst nach dem Laden im Browser auswerten; serverseitig wird nichts aus der URL gelesen.
  const [kind, setKind] = useState<CallbackKind | null>(null);
  const [appLink, setAppLink] = useState<string | null>(null);

  useEffect(() => {
    const { search, hash, pathname } = window.location;
    setKind(classifyCallback(search, hash));
    setAppLink(appSchemeLink(search, hash));
    // Parameter aus der Adresszeile entfernen (kein Eintrag im Verlauf, keine Weitergabe).
    if (search || hash) window.history.replaceState(window.history.state, "", pathname);
  }, []);

  return (
    <LegalLayout title="Bitte in der KlimaKarma-App öffnen">
      <p role="status">{kind ? TEXT[kind] : "Einen Moment…"}</p>
      {appLink && kind !== "error" && kind !== "none" ? (
        <p>
          <a
            href={appLink}
            rel="noreferrer"
            className="inline-block rounded-md bg-accent px-4 py-2 font-medium text-accent-fg !no-underline"
          >
            In der KlimaKarma-App öffnen
          </a>
        </p>
      ) : null}
      <p>
        Falls sich die App nicht öffnet: Installiere die KlimaKarma-App auf deinem Handy und fordere
        dort einen neuen Link an. Bei Fragen erreichst du uns unter{" "}
        <a href="mailto:team@klimakarma.app">team@klimakarma.app</a> oder auf der{" "}
        <a href="/support">Support-Seite</a>.
      </p>
      <p className="text-xs text-subtle" lang="en">
        English: This link belongs to the KlimaKarma app. Please open it on your phone with the
        KlimaKarma app installed. If the link has expired, request a new one in the app. Contact:{" "}
        <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
      </p>
      <p className="text-xs text-subtle">
        Entwurf – nicht veröffentlicht. Diese Seite zeigt keine Link-Parameter an und sendet sie
        nicht weiter.
      </p>
    </LegalLayout>
  );
}
