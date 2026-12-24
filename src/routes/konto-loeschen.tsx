import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";

// Entwurf: öffentliche Web-Kontolösch-URL (Google Play Pflicht).
// Diese Seite führt KEINE Löschung aus und ruft kein Backend auf. Löschanfragen laufen per E-Mail an
// team@klimakarma.app oder direkt in der App (Profil > Konto löschen).
export const Route = createFileRoute("/konto-loeschen")({
  head: () => ({
    meta: [
      { title: "Konto löschen – KlimaKarma" }
    ],
  }),
  component: KontoLoeschen,
});

const MAIL_DE =
  "mailto:team@klimakarma.app?subject=" +
  encodeURIComponent("Löschung meines KlimaKarma-Kontos") +
  "&body=" +
  encodeURIComponent(
    "Hallo KlimaKarma-Team,\n\nbitte löscht mein KlimaKarma-Konto und die zugehörigen Daten.\n\nE-Mail-Adresse meines Kontos: \n\nDanke!",
  );
const MAIL_PARTNER =
  "mailto:team@klimakarma.app?subject=" +
  encodeURIComponent("Kontolöschung als Partner-Inhaber") +
  "&body=" +
  encodeURIComponent(
    "Hallo KlimaKarma-Team,\n\nich bin Inhaber eines Partnerstandorts und möchte mein KlimaKarma-Konto löschen. Bitte klärt mit mir die Übergabe des Partnerstandorts.\n\nE-Mail-Adresse meines Kontos: \nPartnerstandort: \n\nDanke!",
  );
const MAIL_EN =
  "mailto:team@klimakarma.app?subject=" +
  encodeURIComponent("Delete my KlimaKarma account") +
  "&body=" +
  encodeURIComponent(
    "Hello KlimaKarma team,\n\nplease delete my KlimaKarma account and the associated data.\n\nEmail address of my account: \n\nThank you!",
  );

const mail = <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>;

function KontoLoeschen() {
  return (
    <LegalLayout title="KlimaKarma-Konto löschen">
      <p className="rounded-md border border-line px-3 py-2 text-xs text-subtle" role="note">
        Diese Seite löscht selbst kein Konto und
        ist an kein Backend angebunden. Die Löschung erfolgt in der App oder nach einer Anfrage per
        E-Mail durch unser Team.
      </p>

      <p>
        Hier erfährst du, wie du dein Konto in der KlimaKarma-App (Entwickler: Esmail &amp; Bross
        GbR) und die zugehörigen Daten löschen kannst – auch ohne die App.
      </p>

      <h2>Möglichkeit 1: In der App löschen</h2>
      <ol className="list-decimal space-y-1 pl-5 [&_li]:ml-0 [&_li]:list-decimal">
        <li>Öffne die KlimaKarma-App und melde dich an.</li>
        <li>
          Gehe zu <strong>Profil &gt; Konto löschen</strong>.
        </li>
        <li>
          Melde dich erneut an, falls deine letzte Anmeldung länger als 15 Minuten zurückliegt, und
          bestätige mit der Eingabe von <strong>LÖSCHEN</strong>.
        </li>
      </ol>

      <h2>Möglichkeit 2: Ohne App per E-Mail anfragen</h2>
      <p>
        Schreibe uns von der E-Mail-Adresse deines Kontos an {mail} mit dem Betreff „Löschung meines
        KlimaKarma-Kontos“. Wir prüfen, dass die Anfrage von dir stammt, und löschen dein Konto
        anschließend.
      </p>
      <p>
        <a
          href={MAIL_DE}
          className="inline-block rounded-md bg-accent px-4 py-2 font-medium text-accent-fg !no-underline"
        >
          Löschung per E-Mail anfragen
        </a>
      </p>
      <p className="text-xs text-subtle">
        Der Link öffnet dein E-Mail-Programm mit einer vorbereiteten Nachricht. Es wird nichts
        automatisch gesendet oder gelöscht.
      </p>

      <h2>Was wird gelöscht, was bleibt?</h2>
      <p>Bei der Kontolöschung werden gelöscht:</p>
      <ul>
        <li>
          dein Anmeldekonto, dein Profil und alle damit verknüpften App-Daten (unter anderem
          Aktionen, Besuche, Leaves-Konto, Einlösungen, Quests, Einstellungen und verknüpfte
          Missbrauchssignale),
        </li>
        <li>alle von dir hochgeladenen Dateien (Nachweisfotos und Profilbild).</li>
      </ul>
      <p>
        Soweit ein rein pseudonymer technischer Löschnachweis (gehashte Kennung ohne E-Mail-Adresse
        und ohne Profildaten) gespeichert wird, lässt dieser ohne internen Schlüssel keinen
        Rückschluss auf deine Person zu. Weitere Angaben zu Aufbewahrung und deinen Rechten findest
        du in der <a href="/datenschutz">Datenschutzerklärung für die App</a>, Abschnitt 14.
      </p>
      <p className="text-xs text-subtle">
        Löschanfragen per E-Mail bearbeiten wir innerhalb von 14 Tagen.
      </p>

      <h2>Sonderfall: Du bist Inhaber eines Partnerstandorts</h2>
      <p>
        Wenn dein Konto Inhaber eines Partnerstandorts ist, kann die Löschung nicht sofort
        ausgeführt werden. Die App meldet dann: „Du bist noch Inhaber eines Partnerstandorts. Bitte
        zuerst die Übergabe mit dem Support klären.“ (technisch:{" "}
        <code>partner_transfer_required</code>).
      </p>
      <p>
        So geht es weiter: Schreibe uns an {mail} mit dem Betreff „Kontolöschung als
        Partner-Inhaber“. Wir klären mit dir die Übergabe des Partnerstandorts an eine andere Person
        oder dessen Beendigung. Nach der Übergabe kannst du dein Konto in der App löschen oder wir
        löschen es auf deine Anfrage.
      </p>
      <p>
        <a href={MAIL_PARTNER}>E-Mail als Partner-Inhaber schreiben</a>
      </p>

      <hr className="border-line" />

      <div lang="en">
        <h2>Delete your KlimaKarma account (English)</h2>
        <p>
          <strong>In the app:</strong> open <strong>Profile &gt; Delete account</strong>, sign in
          again if your last sign-in was more than 15 minutes ago, and confirm by typing{" "}
          <strong>DELETE</strong>.
        </p>
        <p>
          <strong>Without the app:</strong> email us from the email address of your account at{" "}
          {mail} with the subject “Delete my KlimaKarma account”. We verify that the request comes
          from you and then delete your account. <a href={MAIL_EN}>Request deletion by email</a> We
          process deletion requests by email within 14 days.
        </p>
        <p>
          Deletion removes your sign-in account, your profile, all linked app data and the files you
          uploaded (proof photos and profile picture). A purely pseudonymous technical deletion
          record (a hashed identifier without email address or profile data) may be kept; without an
          internal key it cannot be linked back to you. See the{" "}
          <a href="/en/privacy">Privacy Policy (EN)</a>, section 14.
        </p>
        <p>
          <strong>If you own a partner location:</strong> your account cannot be deleted until the
          partner location has been handed over (“You still own a partner location. Please arrange
          the handover with support first.”). Please email {mail} with the subject “Account deletion
          as partner owner”.
        </p>
      </div>
    </LegalLayout>
  );
}
