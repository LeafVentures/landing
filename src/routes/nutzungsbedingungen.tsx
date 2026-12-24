import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { TERMS_DE_TITLE, TermsDe } from "@/components/legal/TermsDe";

// Entwurf: Nutzungsbedingungen für App-Nutzer (DE), v0.6, bereinigte Fassung aus 02_nutzungsbedingungen.
export const Route = createFileRoute("/nutzungsbedingungen")({
  head: () => ({
    meta: [
      { title: "Nutzungsbedingungen – KlimaKarma" }
    ],
  }),
  component: Nutzungsbedingungen,
});

function Nutzungsbedingungen() {
  return (
    <LegalLayout title={TERMS_DE_TITLE}>
      <TermsDe />
    </LegalLayout>
  );
}
