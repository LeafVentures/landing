/**
 * Inhalt der Support-Seite /support.
 * Quelle: 01_pflichtseiten/support_inhalt.md (B2C Kundensupport, Stand 23.12.2026, ENTWURF).
 * Abschnitt 4 (intern) wurde nicht übernommen. Kontakt ausschließlich team@klimakarma.app.
 */
export const SUPPORT_CONTENT_IS_PLACEHOLDER = false;

export function SupportContent() {
  return (
    <>
      <p className="text-xs text-subtle">
        <a href="#support-en" hrefLang="en">
          English version
        </a>
      </p>

      <p>
        Du hast eine Frage zu KlimaKarma oder etwas funktioniert nicht? Hier findest du Antworten
        auf häufige Fragen. Wenn dir das nicht weiterhilft, schreib uns einfach eine E-Mail.
      </p>
      <h2>So erreichst du uns</h2>
      <p>
        Schreib uns an{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        .
      </p>
      <p>Damit wir dir gut helfen können, schreib bitte dazu:</p>
      <ul>
        <li>dein Gerät (z. B. iPhone oder Android-Handy) und die Version des Betriebssystems</li>
        <li>die Version der App, falls du sie kennst</li>
        <li>was du gemacht hast und was passiert ist – gern mit Screenshot</li>
        <li>bei Fragen zu Leaves oder zum QR-Scan: Datum und Partner</li>
      </ul>
      <p>Bitte schick uns keine Passwörter.</p>
      <h2>Häufige Fragen</h2>
      <h3>Allgemeines</h3>
      <p className="font-semibold text-fg">Was ist KlimaKarma?</p>
      <p>
        KlimaKarma ist eine App für klimafreundliche Alltagsaktionen. Wenn eine Aktion bestätigt
        ist, bekommst du Leaves, die du bei lokalen Partnern einlösen kannst. Dein eigener Baum
        wächst dabei mit. 🌱
      </p>
      <p className="font-semibold text-fg">Was sind Leaves?</p>
      <p>
        Leaves sind die Punkte in KlimaKarma. Du bekommst sie für bestätigte Aktionen. Leaves sind
        kein Geld und können nicht ausgezahlt werden.
      </p>
      <p className="font-semibold text-fg">Was kostet die App?</p>
      <p>Die App ist für Nutzer kostenlos.</p>
      <p className="font-semibold text-fg">In welchen Städten startet KlimaKarma?</p>
      <p>
        Wir starten in Stuttgart, Düsseldorf, Berlin und Mannheim. Was du einlösen kannst, hängt von
        den teilnehmenden Partnern vor Ort ab.
      </p>
      <h3>So funktioniert's</h3>
      <p className="font-semibold text-fg">Wie bekomme ich Leaves?</p>
      <p>Du scannst im Laden oder Café den QR-Code des Partners.</p>
      <ul>
        <li>
          <strong>QR-Code an der Kasse:</strong> Der Partner bestätigt deinen Besuch. Danach werden
          die Leaves gebucht.
        </li>
        <li>
          <strong>QR-Code auf einem Plakat:</strong> Die App prüft einmal, ob du beim Partner bist.
          Stimmt das, werden die Leaves direkt gebucht.
        </li>
      </ul>
      <p>Kassenbon- und Foto-Nachweise sind in der aktuellen Version der App nicht verfügbar.</p>
      <p className="font-semibold text-fg">
        Mein Besuch wurde nicht gutgeschrieben. Was kann ich tun?
      </p>
      <p>
        Schreib uns an <a href="mailto:team@klimakarma.app">team@klimakarma.app</a> und nenne Datum,
        Partner und – falls vorhanden – einen Screenshot.
      </p>
      <p className="font-semibold text-fg">
        Der QR-Code lässt sich nicht scannen. Was kann ich tun?
      </p>
      <p>
        Prüfe, ob die App die Kamera nutzen darf und ob der Code gut beleuchtet und vollständig im
        Bild ist. Beim Plakat-Modus fragt die App deinen Standort ab, um zu prüfen, ob du beim
        Partner bist. Ohne Standortfreigabe kannst du den QR-Code an der Kasse nutzen. Klappt es
        weiterhin nicht, schreib uns an <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>{" "}
        mit Gerät, App-Version und einem Screenshot.
      </p>
      <p className="font-semibold text-fg">Wo und wie löse ich Leaves ein?</p>
      <p>
        Bei verfügbaren Angeboten teilnehmender Partner. Welche Angebote es gibt, entscheiden die
        Partner vor Ort, und die Angebote können sich ändern.
      </p>
      <p className="font-semibold text-fg">Mein Einlöse-Code ist abgelaufen. Was kann ich tun?</p>
      <p>
        Schreib uns an <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>. Nenne bitte den
        Partner, das Datum und – falls vorhanden – einen Screenshot. Wir schauen uns das an.
      </p>
      <h3>Datenschutz &amp; Konto</h3>
      <p className="font-semibold text-fg">
        Welche Daten braucht die App – und wann nutzt sie Kamera und Standort?
      </p>
      <p>
        Die Kamera nutzt die App, wenn du einen QR-Code scannst. Den Standort fragt sie beim Scannen
        eines Plakat-QR-Codes ab, um zu prüfen, ob du beim Partner bist.
      </p>
      <p className="font-semibold text-fg">
        Ich komme nicht in mein Konto oder bekomme keine Bestätigungs-Mail.
      </p>
      <p>
        Prüfe deinen Spam-Ordner. Auf der Anmeldeseite kannst du dir einen Anmelde-Link per E-Mail
        schicken lassen oder „Passwort vergessen?“ nutzen. Klappt es nicht, schreib uns an{" "}
        <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>.
      </p>
      <p className="font-semibold text-fg">Mein Konto ist gesperrt – was nun?</p>
      <p>
        Schreib uns an <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>, dann schauen
        wir uns das an.
      </p>
      <p className="font-semibold text-fg">
        Kann ich meine Daten exportieren oder mein Konto löschen?
      </p>
      <p>
        Ja. Deine Daten exportierst du unter Profil → „Meine Daten exportieren (JSON)“, dein Konto
        löschst du unter Profil → „Konto löschen“. Die Kontolöschung ist endgültig.
      </p>
      <h3>Feedback &amp; Partner</h3>
      <p className="font-semibold text-fg">Ich habe eine Idee oder Feedback.</p>
      <p>
        Wir freuen uns darüber! Schreib uns an{" "}
        <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>.
      </p>
      <p className="font-semibold text-fg">
        Ich bin ein Café oder Laden und möchte Partner werden.
      </p>
      <p>
        Schön! Wir starten in Stuttgart, Düsseldorf, Berlin und Mannheim. Partner bestätigen Besuche
        per QR-Code an der Kasse oder über ein Plakat. Schreib uns an{" "}
        <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>.
      </p>

      <p className="text-xs text-subtle">
        Konto löschen ohne App: <a href="/konto-loeschen">/konto-loeschen</a>
      </p>

      <hr className="border-line" />

      <div lang="en" id="support-en">
        <h2>Support (English)</h2>

        <p>
          Got a question about KlimaKarma, or is something not working? Here you'll find answers to
          common questions. If that doesn't help, just send us an email.
        </p>
        <h2>How to reach us</h2>
        <p>
          Write to us at{" "}
          <strong>
            <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
          </strong>
          .
        </p>
        <p>To help us help you, please include:</p>
        <ul>
          <li>your device (e.g. iPhone or Android phone) and your operating system version</li>
          <li>the app version, if you know it</li>
          <li>what you did and what happened – ideally with a screenshot</li>
          <li>for questions about Leaves or QR scans: the date and the partner</li>
        </ul>
        <p>Please don't send us any passwords.</p>
        <h2>Frequently asked questions</h2>
        <h3>General</h3>
        <p className="font-semibold text-fg">What is KlimaKarma?</p>
        <p>
          KlimaKarma is an app for climate-friendly everyday actions. When an action is confirmed,
          you earn Leaves that you can redeem with local partners. Your own tree grows along the
          way. 🌱
        </p>
        <p className="font-semibold text-fg">What are Leaves?</p>
        <p>
          Leaves are the points in KlimaKarma. You earn them for confirmed actions. Leaves are not
          money and cannot be paid out.
        </p>
        <p className="font-semibold text-fg">How much does the app cost?</p>
        <p>The app is free for users.</p>
        <p className="font-semibold text-fg">Which cities is KlimaKarma launching in?</p>
        <p>
          We're starting in Stuttgart, Düsseldorf, Berlin and Mannheim. What you can redeem depends
          on the participating partners near you.
        </p>
        <h3>How it works</h3>
        <p className="font-semibold text-fg">How do I earn Leaves?</p>
        <p>In the shop or café, scan the partner's QR code.</p>
        <ul>
          <li>
            <strong>QR code at the register:</strong> The partner confirms your visit. Your Leaves
            are added afterwards.
          </li>
          <li>
            <strong>QR code on a poster:</strong> The app checks once that you are at the partner.
            If so, your Leaves are added right away.
          </li>
        </ul>
        <p>Receipt and photo proofs are not available in the current version of the app.</p>
        <p className="font-semibold text-fg">My visit wasn't credited. What can I do?</p>
        <p>
          Write to us at <a href="mailto:team@klimakarma.app">team@klimakarma.app</a> and include
          the date, the partner and – if you have one – a screenshot.
        </p>
        <p className="font-semibold text-fg">The QR code won't scan. What can I do?</p>
        <p>
          Check that the app is allowed to use your camera and that the code is well lit and fully
          in frame. In poster mode, the app asks for your location to check that you're at the
          partner. If you don't allow location access, you can use the QR code at the register
          instead. If it still doesn't work, write to us at{" "}
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a> with your device, the app
          version and a screenshot.
        </p>
        <p className="font-semibold text-fg">Where and how do I redeem Leaves?</p>
        <p>
          With available offers from participating partners. Partners decide which offers they
          provide locally, and offers may change.
        </p>
        <p className="font-semibold text-fg">My redemption code has expired. What can I do?</p>
        <p>
          Write to us at <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>. Please
          include the partner, the date and – if you have one – a screenshot. We'll look into it.
        </p>
        <h3>Privacy &amp; account</h3>
        <p className="font-semibold text-fg">
          What data does the app need – and when does it use the camera and location?
        </p>
        <p>
          The app uses the camera when you scan a QR code. It asks for your location when you scan a
          poster QR code, to check that you're at the partner.
        </p>
        <p className="font-semibold text-fg">
          I can't log in to my account or I'm not receiving the confirmation email.
        </p>
        <p>
          Check your spam folder. On the login screen, you can have a login link sent to you by
          email or use “Forgot password?”. If it still doesn't work, write to us at{" "}
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>.
        </p>
        <p className="font-semibold text-fg">My account is locked – what now?</p>
        <p>
          Write to us at <a href="mailto:team@klimakarma.app">team@klimakarma.app</a> and we'll look
          into it.
        </p>
        <p className="font-semibold text-fg">Can I export my data or delete my account?</p>
        <p>
          Yes. You can export your data under Profile → “Export my data (JSON)” and delete your
          account under Profile → “Delete account”. Deleting your account is permanent.
        </p>
        <h3>Feedback &amp; partners</h3>
        <p className="font-semibold text-fg">I have an idea or feedback.</p>
        <p>
          We'd love to hear it! Write to us at{" "}
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>.
        </p>
        <p className="font-semibold text-fg">
          I run a café or shop and would like to become a partner.
        </p>
        <p>
          Great! We're starting in Stuttgart, Düsseldorf, Berlin and Mannheim. Partners confirm
          visits with a QR code at the register or on a poster. Write to us at{" "}
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>.
        </p>

        <p className="text-xs text-subtle">
          Delete your account without the app: <a href="/konto-loeschen">/konto-loeschen</a> ·{" "}
          <a href="/en/privacy">Privacy Policy (EN)</a>
        </p>
      </div>
    </>
  );
}
