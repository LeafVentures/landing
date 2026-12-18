import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const Route = createFileRoute("/impressum")({
  head: () => ({
    meta: [{ title: "Impressum – KlimaKarma" }, { name: "robots", content: "noindex" }],
  }),
  component: Impressum,
});

function Impressum() {
  return (
    <LegalLayout title="Impressum">
      <p className="text-xs text-subtle">Stand: 18.12.2026. Gilt für die Website klimakarma.app.</p>

      <h2>Angaben gemäß § 5 DDG</h2>
      <p>
        Esmail &amp; Bross GbR
        <br />
        Elfriede-Bial-Strasse 1
        <br />
        40476 Düsseldorf
        <br />
        Deutschland
      </p>
      <p>
        <strong>Vertreten durch die Gesellschafter:</strong>
        <br />
        Timo Bross
        <br />
        Jalal Esmail
        <br />
        Gent Cungu
      </p>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        <br />
        Telefon: <a href="tel:+4917642683196">017642683196</a>
      </p>

      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>
        Timo Bross, Jalal Esmail, Gent Cungu
        <br />
        Elfriede-Bial-Strasse 1
        <br />
        40476 Düsseldorf
      </p>

      <h2>Verbraucherstreitbeilegung</h2>
      <p>
        Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
        Verbraucherschlichtungsstelle teilzunehmen.
      </p>
    </LegalLayout>
  );
}
