import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";
import { SupportContent } from "@/components/legal/SupportContent";

// Entwurf: Support-Seite (Apple-Pflicht „Support URL“). Inhalt siehe SupportContent.tsx.
export const Route = createFileRoute("/support")({
  head: () => ({
    meta: [{ title: "Support – KlimaKarma" }],
  }),
  component: Support,
});

function Support() {
  return (
    <LegalLayout title="Support">
      <SupportContent />
    </LegalLayout>
  );
}
