import { createFileRoute } from "@tanstack/react-router";
import { LegalLayout } from "@/components/legal/LegalLayout";

export const Route = createFileRoute("/datenschutz_/website")({
  head: () => ({
    meta: [{ title: "Datenschutzerklärung für die Website – KlimaKarma" }],
  }),
  component: Datenschutz,
});

const mail = <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>;

function Datenschutz() {
  return (
    <LegalLayout title="Datenschutzerklärung für klimakarma.app">
      <p className="text-xs text-subtle">
        Stand: 18.12.2026. Gilt nur für die Website klimakarma.app. Für die App gilt die{" "}
        <a href="/datenschutz">Datenschutzerklärung für die App</a>. English:{" "}
        <a href="/en/privacy" hrefLang="en">Privacy Policy (EN)</a>.
      </p>

      <h2>1. Verantwortlicher</h2>
      <p>
        Esmail &amp; Bross GbR
        <br />
        Elfriede-Bial-Strasse 1, 40476 Düsseldorf, Deutschland
        <br />
        Vertreten durch die Gesellschafter: Timo Bross, Jalal Esmail, Gent Cungu
        <br />
        E-Mail: {mail}
      </p>

      <h2>2. Hosting, Content Delivery Network (CDN) und Server-Logdateien</h2>
      <h3>2.1 Hosting (Hetzner / Coolify)</h3>
      <p>
        Unsere Website wird auf einem eigenen Server bei der Hetzner Online GmbH, Industriestr. 25,
        91710 Gunzenhausen, Deutschland, am Serverstandort Helsinki (Finnland, EU) gehostet und dort
        über die selbst gehostete Plattform Coolify betrieben. Bei jedem Aufruf unserer Website werden
        automatisch Server-Logdateien mit folgenden Daten verarbeitet:
      </p>
      <ul>
        <li>IP-Adresse</li>
        <li>Datum und Uhrzeit des Aufrufs</li>
        <li>aufgerufene Seite bzw. Datei</li>
        <li>Referrer-URL</li>
        <li>Browsertyp und -version, Betriebssystem</li>
        <li>übertragene Datenmenge und HTTP-Statuscode</li>
      </ul>
      <p>
        <strong>Zweck:</strong> Auslieferung der Website, Gewährleistung von Stabilität und Sicherheit
        sowie Abwehr von Angriffen.
        <br />
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an einem
        sicheren und funktionsfähigen Webauftritt). Soweit dafür auf dein Endgerät zugegriffen wird,
        ist dies technisch unbedingt erforderlich (§ 25 Abs. 2 Nr. 2 TDDDG).
        <br />
        <strong>Speicherdauer:</strong> Server-Logdaten werden spätestens nach 3 Monaten gelöscht oder
        anonymisiert. Daten, die als Nachweis für einen Sicherheitsvorfall erforderlich sind, werden
        erst nach abschließender Klärung gelöscht.
        <br />
        <strong>Empfänger:</strong> Hetzner Online GmbH als Auftragsverarbeiter (Art. 28 DSGVO). Die
        Verarbeitung findet innerhalb der EU/des EWR statt.
      </p>

      <h3>2.2 Content Delivery Network, TLS und DDoS-Schutz (Cloudflare)</h3>
      <p>
        Dem Server ist das Content Delivery Network (CDN) und der Sicherheitsdienst
        (TLS-Verschlüsselung, DDoS-Schutz) der Cloudflare, Inc., 101 Townsend St., San Francisco, CA
        94107, USA, als Proxy vorgeschaltet. Sämtliche Anfragen an klimakarma.app laufen über die
        Infrastruktur von Cloudflare. Dabei verarbeitet Cloudflare insbesondere deine IP-Adresse sowie
        technische Verbindungs-, Routing- und Sicherheitsdaten (Logdaten).
      </p>
      <p>
        <strong>Zweck:</strong> Sichere und schnelle Auslieferung der Website, Verschlüsselung der
        Verbindung sowie Erkennung und Abwehr von Angriffen (insbesondere DDoS-Angriffen).
        <br />
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an
        Sicherheit, Verfügbarkeit und Performance der Website) sowie § 25 Abs. 2 Nr. 2 TDDDG, soweit
        technisch zwingend erforderlich.
        <br />
        <strong>Speicherdauer:</strong> Log- und Sicherheitsdaten werden spätestens nach 3 Monaten
        gelöscht, soweit sie nicht zur Aufklärung eines Sicherheitsvorfalls benötigt werden.
        <br />
        <strong>Empfänger:</strong> Cloudflare, Inc. als Auftragsverarbeiter (Art. 28 DSGVO).
        <br />
        <strong>Drittland:</strong> Eine Übermittlung von Daten in die USA ist möglich (Art. 44 ff.
        DSGVO). Cloudflare nimmt am EU-US Data Privacy Framework teil; ergänzend gelten die
        Standardvertragsklauseln der EU-Kommission.
      </p>

      <h2>3. Schriftarten</h2>
      <p>
        Unsere Website nutzt die auf deinem Gerät vorhandenen Systemschriften. Wir laden keine
        Schriftarten von externen Servern, daher werden dafür keine personenbezogenen Daten an Dritte
        übertragen.
      </p>

      <h2>4. Kontakt per E-Mail</h2>
      <p>
        Wenn du uns eine E-Mail schreibst (z. B. an {mail}), verarbeiten wir deine E-Mail-Adresse und
        den Inhalt deiner Nachricht, um dein Anliegen zu bearbeiten.
        <br />
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO, sofern es um einen Vertrag oder
        vorvertragliche Anfragen geht; im Übrigen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse
        an der Beantwortung deiner Anfrage).
        <br />
        <strong>Speicherdauer:</strong> Wir löschen die Daten spätestens 3 Monate, nachdem die Anfrage
        abschließend erledigt ist, sofern keine gesetzlichen Aufbewahrungspflichten entgegenstehen.
      </p>

      <h2>5. Warteliste (Double-Opt-in)</h2>
      <p>
        Wenn du dich auf unsere Warteliste einträgst, speichern wir deine E-Mail-Adresse, um dich zu
        informieren, sobald KlimaKarma startet bzw. in deiner Stadt verfügbar ist. Werbung für andere
        Angebote schicken wir dir über die Warteliste nicht.
      </p>
      <p>
        <strong>Ablauf (Double-Opt-in):</strong> Nach dem Eintragen senden wir dir eine E-Mail mit
        einem Bestätigungslink über unseren Versanddienstleister Resend (Absender: {mail}). Erst nach
        dem Klick auf den Link nehmen wir dich auf die Warteliste auf. Unbestätigte Adressen löschen
        wir spätestens nach 3 Monaten.
        <br />
        <strong>Nachweis:</strong> Zum Nachweis deiner Einwilligung speichern wir den Zeitpunkt der
        Eintragung und der Bestätigung sowie die Version und den Wortlaut des Hinweistextes. Deine
        IP-Adresse speichern wir dafür nicht.
        <br />
        <strong>Rechtsgrundlage:</strong> Deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Für die
        Nachweispflicht: Art. 6 Abs. 1 lit. c i. V. m. Art. 7 Abs. 1 DSGVO.
        <br />
        <strong>Widerruf / Abmeldung:</strong> Du kannst deine Einwilligung jederzeit für die Zukunft
        widerrufen, indem du uns eine formlose E-Mail an {mail} sendest. Die Rechtmäßigkeit der bis
        zum Widerruf erfolgten Verarbeitung bleibt davon unberührt.
        <br />
        <strong>Speicherdauer:</strong> Bis zu deinem Widerruf oder bis wir dich über den Start
        informiert haben. Danach löschen wir deine Daten spätestens nach 3 Monaten. Auch die Nachweise
        der Einwilligung bewahren wir längstens 3 Monate nach Widerruf bzw. nach Erfüllung des Zwecks
        auf.
        <br />
        <strong>Datenbank:</strong> Deine Daten werden in einer Datenbank auf unserem eigenen
        Server bei der Hetzner Online GmbH, Industriestr. 25, 91710 Gunzenhausen, Deutschland, am
        Serverstandort Helsinki (Finnland, EU) gespeichert. Bis zum Abschluss des Umzugs auf diesen
        Server werden die Daten noch kurzzeitig in einer Datenbank bei Neon, LLC, USA, in der
        AWS-Region us-east-1 (USA) gespeichert; Neon arbeitet dabei für uns als Auftragsverarbeiter
        (Art. 28 DSGVO). Soweit dabei Daten in die USA übermittelt werden (Art. 44 ff. DSGVO), stützt
        sich dies auf das EU-US Data Privacy Framework, für das Neon, LLC zertifiziert ist. Nach dem
        Umzug wird Neon nicht mehr verwendet.
        <br />
        <strong>E-Mail-Versand (Resend):</strong> Für den Versand der Bestätigungs- und
        Informations-E-Mails nutzen wir den Dienst Resend der Plus Five Five, Inc., USA, konfiguriert
        in der Versandregion Irland (EU). Resend arbeitet für uns als Auftragsverarbeiter (Art. 28
        DSGVO). Soweit im Rahmen des Betriebs oder Supports dennoch Daten in die USA übermittelt
        werden (Art. 44 ff. DSGVO), stützt sich dies auf die Standardvertragsklauseln der
        EU-Kommission, die Bestandteil des Auftragsverarbeitungsvertrags von Resend sind.
        <br />
        <strong>Bereitstellung:</strong> Die Angabe deiner E-Mail-Adresse ist freiwillig. Ohne sie
        können wir dich nicht über den Start informieren.
      </p>

      <h2>6. KlimaKarma-Newsletter (Double-Opt-in)</h2>
      <p>
        Wenn du unseren KlimaKarma-Newsletter abonnierst, verarbeiten wir deine E-Mail-Adresse, um dir
        einmal pro Woche den KlimaKarma-Newsletter mit Umwelt-News und Neuigkeiten zu KlimaKarma
        zuzusenden. Der Newsletter erscheint auf Deutsch oder Englisch; dafür speichern wir die von
        dir gewählte Sprache. Der Newsletter ist von der Warteliste getrennt: Adressen von der
        Warteliste werden nicht automatisch in den Newsletter übernommen.
      </p>
      <p>
        <strong>Ablauf (Double-Opt-in):</strong> Nach deiner Anmeldung erhältst du eine E-Mail mit
        einem Bestätigungslink über Resend (Absender: {mail}). Erst nach dem Klick auf den Link wirst
        du in den Newsletter-Verteiler aufgenommen. Unbestätigte Anmeldungen löschen wir spätestens
        nach 3 Monaten.
        <br />
        <strong>Nachweis:</strong> Zum Nachweis deiner Einwilligung speichern wir Zeitpunkt der
        Anmeldung und Bestätigung sowie die Version und den Wortlaut des Einwilligungstextes. Deine
        IP-Adresse speichern wir dafür nicht.
        <br />
        <strong>Widerruf / Abmeldung:</strong> Du kannst den Newsletter jederzeit für die Zukunft
        abbestellen – über den Abmeldelink am Ende jeder Newsletter-E-Mail, über die Seite{" "}
        <a href="/newsletter/abmelden">klimakarma.app/newsletter/abmelden</a> oder per Nachricht an{" "}
        {mail}. Die Abmeldung vom Newsletter berührt deine Wartelisten-Anmeldung nicht und umgekehrt.
        Die Rechtmäßigkeit der bis zum Widerruf erfolgten Verarbeitung bleibt unberührt.
        <br />
        <strong>Rechtsgrundlage:</strong> Deine Einwilligung (Art. 6 Abs. 1 lit. a DSGVO). Für die
        Dokumentation der Einwilligung: Art. 6 Abs. 1 lit. c i. V. m. Art. 7 Abs. 1 DSGVO.
        <br />
        <strong>Speicherdauer:</strong> Bis zu deiner Abmeldung. Nach der Abmeldung entfernen wir
        deine Adresse aus dem aktiven Verteiler und löschen deine Daten spätestens nach 3 Monaten; das
        gilt auch für die Nachweise der Einwilligung.
        <br />
        <strong>Spam-Schutz:</strong> Zur Abwehr von Missbrauch speichern wir die IP-Adresse von
        Anmeldeversuchen nur als nicht rückrechenbaren Hash. Diese Einträge werden spätestens nach 24
        Stunden gelöscht.
        <br />
        <strong>Speicherung und Versand:</strong> Die Newsletter-Anmeldungen werden in unserer
        Datenbank gespeichert (siehe Abschnitt 5). Der Versand erfolgt über Resend (Plus
        Five Five, Inc.) in der Versandregion Irland (EU) mit der Absenderadresse {mail}.
        <br />
        <strong>Bereitstellung:</strong> Die Angabe ist freiwillig; ohne E-Mail-Adresse ist ein
        Versand des Newsletters nicht möglich.
      </p>

      <h2>7. Cookies, Session Storage und eingebundene Skripte</h2>
      <h3>7.1 Keine Cookies, kein Tracking</h3>
      <p>Unsere Website setzt keine Cookies und nutzt keine Analyse- oder Werbe-Tracking-Dienste.</p>
      <p>
        Im Sitzungsspeicher deines Browsers (Session Storage) legen wir nur ab, was für die Funktion
        der Seite nötig ist: die Scroll-Position und – falls du dich anmeldest – das Anmelde-Token.
        Diese Daten verlassen dein Gerät nicht und werden gelöscht, sobald du den Tab schließt.
        Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG (technisch unbedingt erforderlich).
      </p>
      <h3>7.2 Eingebundenes Baukasten-Skript (extensions.js)</h3>
      <p>
        Unsere Website bindet das technische Skript{" "}
        <span>https://grok.com/grok-app-builder/extensions.js</span> des Website-Baukastens ein, mit
        dem die Website erstellt wurde (Anbieter: Betreiber von grok.com, USA). Beim Aufruf der
        Website lädt dein Browser diese Datei direkt vom Server des Anbieters; dabei werden technisch
        bedingt deine IP-Adresse sowie allgemeine Browser- und Verbindungsdaten an den Anbieter in die
        USA übertragen.
      </p>
      <p>
        <strong>Zweck:</strong> Technische Bereitstellung der Website.
        <br />
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
        technischen Bereitstellung der Website).
        <br />
        <strong>Drittland:</strong> USA (Art. 44 ff. DSGVO). Informationen zum Datenschutz beim
        Anbieter findest du unter{" "}
        <a href="https://x.ai/legal/privacy-policy" rel="noopener noreferrer">
          https://x.ai/legal/privacy-policy
        </a>
        .
      </p>

      <h2>8. Deine Rechte</h2>
      <p>Du hast nach der DSGVO das Recht:</p>
      <ul>
        <li>auf Auskunft über deine bei uns gespeicherten Daten (Art. 15 DSGVO),</li>
        <li>auf Berichtigung unrichtiger Daten (Art. 16 DSGVO),</li>
        <li>auf Löschung (Art. 17 DSGVO),</li>
        <li>auf Einschränkung der Verarbeitung (Art. 18 DSGVO),</li>
        <li>auf Datenübertragbarkeit (Art. 20 DSGVO),</li>
        <li>
          erteilte Einwilligungen jederzeit für die Zukunft zu widerrufen (Art. 7 Abs. 3 DSGVO).
        </li>
      </ul>
      <p>
        <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Verarbeiten wir Daten aufgrund eines
        berechtigten Interesses (Art. 6 Abs. 1 lit. f DSGVO), kannst du aus Gründen, die sich aus
        deiner besonderen Situation ergeben, jederzeit Widerspruch einlegen.
      </p>
      <p>Für alle Anliegen genügt eine Nachricht an {mail}.</p>

      <h2>9. Beschwerderecht</h2>
      <p>
        Du kannst dich bei einer Datenschutz-Aufsichtsbehörde beschweren, insbesondere in dem
        Mitgliedstaat deines gewöhnlichen Aufenthalts, deines Arbeitsplatzes oder des Orts des
        mutmaßlichen Verstoßes. Für uns zuständig ist: Landesbeauftragte für Datenschutz und
        Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestr. 2-4, 40213 Düsseldorf,{" "}
        <a href="https://www.ldi.nrw.de" rel="noopener noreferrer">
          https://www.ldi.nrw.de
        </a>
        .
      </p>

      <h2>10. Automatisierte Entscheidungen</h2>
      <p>
        Auf dieser Website treffen wir keine automatisierten Entscheidungen und betreiben kein
        Profiling im Sinne von Art. 22 DSGVO.
      </p>

      <h2>11. Änderungen</h2>
      <p>
        Wir passen diese Datenschutzerklärung an, wenn sich unsere Website, die eingesetzten Dienste
        oder die Rechtslage ändern. Stand: 18.12.2026.
      </p>
    </LegalLayout>
  );
}
