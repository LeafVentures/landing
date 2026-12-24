import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { APP_PRIVACY_DE_TITLE, AppPrivacyDe } from "@/components/legal/AppPrivacyDe";

// Entwurf: App-Datenschutzerklärung (DE) unter /datenschutz (Store-Privacy-URL DE).
// Die Website-Datenschutzerklärung liegt unter /datenschutz/website.
export const Route = createFileRoute("/datenschutz")({
  head: () => ({
    meta: [
      { title: "Datenschutzerklärung für die App – KlimaKarma" }
    ],
  }),
  component: DatenschutzApp,
});

function DatenschutzApp() {
  return (
    <LegalLayout title={APP_PRIVACY_DE_TITLE}>
      <AppPrivacyDe />
    </LegalLayout>
  );
}
