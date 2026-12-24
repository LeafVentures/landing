import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { TERMS_EN_TITLE, TermsEn } from "@/components/legal/TermsEn";

// Draft: Terms of Use for app users (EN), v0.6, cleaned version from 02_nutzungsbedingungen.
export const Route = createFileRoute("/en/terms")({
  head: () => ({
    meta: [{ title: "Terms of Use – KlimaKarma" }],
  }),
  component: TermsEnPage,
});

function TermsEnPage() {
  return (
    <LegalLayout title={TERMS_EN_TITLE} locale="en">
      <TermsEn />
    </LegalLayout>
  );
}
