import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { APP_PRIVACY_EN_TITLE, AppPrivacyEn } from "@/components/legal/AppPrivacyEn";

// Draft: English privacy policy for the app (store URL /en/privacy).
export const Route = createFileRoute("/en/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy for the KlimaKarma App" }
    ],
  }),
  component: PrivacyEn,
});

function PrivacyEn() {
  return (
    <LegalLayout title={APP_PRIVACY_EN_TITLE} locale="en">
      <AppPrivacyEn />
    </LegalLayout>
  );
}
