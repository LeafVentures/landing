import { createFileRoute } from "@tanstack/react-router";
import { NavBar } from "@/components/landing/NavBar";
import { Hero } from "@/components/landing/Hero";
import { PageSections } from "@/components/landing/PageSections";

const SITE_URL = "https://klimakarma.app/";

// JSON-LD: nur belegte Angaben (Name, URL). Kein MobileApplication, solange kein
// Store-Eintrag existiert; kein Logo, keine sameAs-Profile (SEO-Paket 07 §4.6).
const JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://klimakarma.app/#organization",
      name: "KlimaKarma",
      url: SITE_URL,
    },
    {
      "@type": "WebSite",
      "@id": "https://klimakarma.app/#website",
      name: "KlimaKarma",
      url: SITE_URL,
      inLanguage: "de",
      publisher: { "@id": "https://klimakarma.app/#organization" },
    },
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    links: [
      { rel: "canonical", href: SITE_URL },
      // hreflang Phase 1: /en liefert live 404, daher nur de + x-default.
      { rel: "alternate", hrefLang: "de", href: SITE_URL },
      { rel: "alternate", hrefLang: "x-default", href: SITE_URL },
    ],
    scripts: [
      { type: "application/ld+json", children: JSON.stringify(JSON_LD) },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <main className="relative min-h-screen bg-bg text-fg">
      <div className="atmosphere" aria-hidden />
      <NavBar />
      <Hero />
      <PageSections />
    </main>
  );
}
