// Automatisch aus 04-legal-app/datenschutzerklaerung_app_de.md erzeugt (Entwurf; § 9.2 nach v0.2 vom 23.12.2026; Mindestalter, Leaves-Verfall, 14-Tage-Frist und Rechtsversion nach v0.3 vom 23.12.2026, ohne interne Prüfhinweise).
export const APP_PRIVACY_DE_TITLE = "Datenschutzerklärung für die App „KlimaKarma“";

export function AppPrivacyDe() {
  return (
    <>
      <p className="text-xs text-subtle">
        Für die Website gilt die{" "}
        <a href="/datenschutz/website">Datenschutzerklärung für klimakarma.app</a>. English version:{" "}
        <a href="/en/privacy" hrefLang="en">
          Privacy Policy (EN)
        </a>
        .
      </p>

      <h2>1. Verantwortlicher</h2>

      <p>
        <strong>Esmail &amp; Bross GbR</strong>
        <br />
        Elfriede-Bial-Strasse 1<br />
        40476 Düsseldorf
        <br />
        Deutschland
      </p>

      <p>
        <strong>Vertretungsberechtigte Gesellschafter:</strong> Timo Bross, Jalal Esmail, Gent Cungu
        <br />
        <strong>Rechtsform:</strong> Gesellschaft bürgerlichen Rechts (keine eingetragene
        Gesellschaft bürgerlichen Rechts / keine eGbR; keine Umsatzsteuer-Identifikationsnummer
        vorhanden)
        <br />
        <strong>E-Mail:</strong> <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
      </p>

      <p>
        Ein Datenschutzbeauftragter ist mangels gesetzlicher Benennungspflicht (§ 38 BDSG, Art. 37
        DSGVO) derzeit nicht bestellt. Bei allen Fragen zum Datenschutz erreichst du uns jederzeit
        unter{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        .
      </p>

      <h2>2. Überblick über die Datenverarbeitung</h2>

      <p>
        In der KlimaKarma-App sammelst du „Leaves“ für bestätigte nachhaltige Aktionen und Einkäufe
        bei teilnehmenden Partnern (z. B. Cafés und lokale Läden) und kannst diese Leaves bei
        Partnern als Prämie bzw. Rabatt einlösen. Dabei verarbeiten wir nur die Daten, die für den
        Betrieb deines Kontos, die Gutschrift und Einlösung von Leaves, die Missbrauchsprävention
        sowie die von dir optional aktivierten Funktionen erforderlich sind.
      </p>

      <p>
        Partner erhalten von uns im Rahmen der Partner-Auswertungen zusammengefasste Statistiken.
        Einzelne personenbezogene Profildaten werden Partnern nicht pauschal offengelegt; bei einem
        Einkauf oder einer Einlösung vor Ort wird lediglich dein persönlicher Mitgliedscode bzw.
        Einlösecode zur Verbuchung verarbeitet (siehe Abschnitt 5).
      </p>

      <h2>3. Technische Infrastruktur und Hosting (Supabase)</h2>

      <p>
        Für Datenbank, Authentifizierung, Dateispeicher (Storage) und serverseitige Funktionen (Edge
        Functions) nutzen wir die Plattform <strong>Supabase</strong> (Vertragspartner:{" "}
        <strong>Supabase Pte. Ltd.</strong>, 65 Chulia Street #38-02/03, OCBC Centre, Singapore
        049513; technischer Support u. a. über die verbundene Gesellschaft{" "}
        <strong>Supabase, Inc.</strong>, USA) als Auftragsverarbeiter gemäß Art. 28 DSGVO.
      </p>

      <ul>
        <li>
          <strong>Datenstandort:</strong> EU-Region <code>eu-central-1</code> (Frankfurt am Main,
          Deutschland).
        </li>
        <li>
          <strong>Drittlandhinweis:</strong> Die Anwendungsdaten werden in der Europäischen Union
          gespeichert. Da die Vertragspartnerin ihren Sitz in Singapur hat und im Rahmen von
          Support, Infrastrukturbetrieb oder Unterauftragsverarbeitern Zugriffe aus Drittländern
          (insbesondere Singapur und USA) nicht ausgeschlossen sind, stützt sich eine etwaige
          Drittlandübermittlung auf <strong>EU-Standardvertragsklauseln (SCCs)</strong> gemäß Art.
          46 Abs. 2 lit. c DSGVO in Verbindung mit einer Transfer-Folgenabschätzung (TIA) sowie
          ergänzenden technischen und organisatorischen Schutzmaßnahmen.
        </li>
        <li>
          <strong>Server- und Gateway-Protokolle:</strong> Beim Abruf unserer Schnittstellen
          protokolliert das API-Gateway technisch bedingt Verbindungsdaten (insbesondere IP-Adresse,
          Zeitstempel, abgerufener Endpunkt, Statuscode sowie ggf. grobe Herkunftsdaten wie Land,
          Stadt oder Postleitzahl auf Basis der IP-Adresse). Diese Protokolle dienen der
          Betriebssicherheit und Fehleranalyse und werden kurzfristig nach den technischen Vorgaben
          der Plattform automatisch gelöscht.
        </li>
      </ul>

      <h2>4. Konto, Anmeldung und E-Mail-Versand</h2>

      <h3>4.1 Verarbeitete Daten</h3>

      <ul>
        <li>
          <strong>Mindestalter:</strong> Das Mindestalter für die Nutzung der App beträgt{" "}
          <strong>16 Jahre</strong>. Personen unter 16 Jahren dürfen die App nicht selbst nutzen. 16
          Jahre ist das Alter, ab dem man in Deutschland selbst in die Verarbeitung personenbezogener
          Daten bei Diensten der Informationsgesellschaft einwilligen kann (Art. 8 DSGVO).
        </li>
        <li>
          <strong>Anmeldedaten:</strong> E-Mail-Adresse, Passwort (ausschließlich verschlüsselt als
          kryptografischer Hash gespeichert) bzw. einmaliger Anmeldelink (Magic Link / OTP),
          Zeitpunkte der Registrierung und E-Mail-Bestätigung.
        </li>
        <li>
          <strong>Profildaten:</strong> Anzeigename (<code>display_name</code>, Standardwert
          „KlimaHeld“), optional Profilbild (<code>avatar_url</code>), gewählte Stadt (
          <code>city</code>), optional Stadtteil (<code>neighborhood</code>) und Postleitzahl (
          <code>postal_code</code>), persönliche Mitgliedskennung (<code>member_code</code>) sowie
          deine Spracheinstellung (Deutsch/Englisch).
        </li>
        <li>
          <strong>Nachweis über Nutzungsbedingungen und Datenschutzhinweise:</strong> Wir speichern
          den Zeitpunkt und die jeweilige Dokumentenversion, zu der du den Nutzungsbedingungen
          zugestimmt und diese Datenschutzerklärung zur Kenntnis genommen hast (
          <code>consent_events</code>, <code>gdpr_consent_at</code>).
        </li>
        <li>
          <strong>Zwei-Faktor-Authentifizierung (nur Partner- und Admin-Zugänge):</strong> Für
          Partner- und Admin-Konten ist zusätzlich eine Zwei-Faktor-Bestätigung über eine
          Authenticator-App (TOTP) erforderlich.
        </li>
      </ul>

      <h3>4.2 Zweck und Rechtsgrundlage</h3>

      <ul>
        <li>
          Bereitstellung deines Benutzerkontos und der vertraglichen App-Funktionen:{" "}
          <strong>Art. 6 Abs. 1 lit. b DSGVO</strong> (Vertragserfüllung).
        </li>
        <li>
          Protokollierung der Kenntnisnahme bzw. Zustimmung zu rechtlichen Dokumenten:{" "}
          <strong>Art. 6 Abs. 1 lit. c und lit. f DSGVO</strong> (Erfüllung der Rechenschaftspflicht
          nach Art. 5 Abs. 2 DSGVO sowie Nachweisinteresse).
        </li>
      </ul>

      <h3>4.3 System-E-Mails</h3>

      <p>
        Registrierungs-, Bestätigungs-, Magic-Link- und Passwort-Zurücksetzen-E-Mails werden über
        die Authentifizierungs-Infrastruktur (Supabase Auth in Verbindung mit dem dort angebundenen
        SMTP-/E-Mail-Versanddienstleister als Auftragsverarbeiter gemäß Art. 28 DSGVO) versendet.
        Die E-Mail-Adresse wird ausschließlich für den Versand dieser angeforderten
        Systemnachrichten verwendet. Soweit der eingesetzte E-Mail-Versanddienstleister Daten
        außerhalb des EWR (z. B. in den USA) verarbeitet, erfolgt dies auf Grundlage geeigneter
        Garantien nach Art. 44 ff. DSGVO (insbesondere EU-Standardvertragsklauseln).
      </p>

      <h3>4.4 Speicherdauer</h3>

      <p>
        Deine Konto- und Profildaten werden gespeichert, solange dein Konto besteht, und bei einer
        Kontolöschung entfernt (siehe Abschnitt 14).
      </p>

      <h2>5. Leaves, Einkäufe, Einlösungen und Foto-/Beleg-Nachweise</h2>

      <h3>5.1 Leaves-Konto und Fortschritt</h3>

      <p>
        Wir führen ein Buchungskonto (<code>leaf_ledger</code>) über gutgeschriebene und eingelöste
        Leaves (mit Zeitpunkt, Anlass, Partner und Betrag) sowie deine Aktionsprotokolle (
        <code>action_logs</code>, <code>action_submissions</code>), Serien (Streaks), Quests,
        Abzeichen und Level. Ungenutzte Leaves verfallen nicht, solange dein Konto besteht.
      </p>

      <h3>5.2 Einkauf und Einlösung beim Partner (QR-Code an der Kasse)</h3>

      <ul>
        <li>
          <strong>Einkauf:</strong> Wenn dein persönlicher Mitglieds-QR-Code (
          <code>member_code</code>) an der Kasse eines Partners gescannt wird, speichern wir
          Partner, Zeitpunkt, Belegkennung, Einkaufsbetrag sowie den Anteil nachhaltiger Produkte (
          <code>purchase_receipts</code>), um deine Leaves zu berechnen. Gutschriften aus Einkäufen
          können für eine Prüffrist von standardmäßig <strong>24 Stunden</strong> (
          <code>payback_hold_hours</code>) zurückgehalten werden, bevor sie einlösbar sind.
        </li>
        <li>
          <strong>Einlösung:</strong> Wenn du Leaves für eine Prämie bei einem Partner einlöst,
          speichern wir Partner, Prämie, Zeitpunkt, Status und Leaves-Betrag (
          <code>redemptions</code>).
        </li>
      </ul>

      <h3>5.3 Foto- und Beleg-Nachweise</h3>

      <p>
        Für bestimmte nachhaltige Aktionen kannst du ein Foto oder einen Beleg über die Kamera oder
        deine Fotomediathek hochladen (Bucket <code>proof-photos</code>, maximal 5 MB, JPEG/PNG).
      </p>

      <ul>
        <li>
          <strong>Entfernung von Bild-Metadaten (EXIF):</strong> Vor dem Upload entfernt die App bei
          JPEG-Bildern automatisch eingebettete Metadaten, insbesondere EXIF-Daten mit
          GPS-Koordinaten, Aufnahmezeitpunkt, Kameramodell und Kommentaren. Erhalten bleibt
          lediglich die Bildausrichtung.
        </li>
        <li>
          <strong>Prüfung:</strong> Hochgeladene Nachweise werden nicht automatisch gutgeschrieben,
          sondern vor einer Gutschrift manuell durch autorisierte Prüfer (Team bzw. zuständiger
          Partner) kontrolliert.
        </li>
      </ul>

      <h3>5.4 Zweck, Rechtsgrundlage und Speicherdauer</h3>

      <ul>
        <li>
          <strong>Zweck:</strong> Gutschrift, Prüfung und Einlösung von Leaves gemäß den
          Nutzungsbedingungen.
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> <strong>Art. 6 Abs. 1 lit. b DSGVO</strong>{" "}
          (Vertragserfüllung). Der Zugriff auf Kamera oder Fotomediathek erfolgt nur nach deiner
          aktiven Auslösung und Betriebssystem-Freigabe.
        </li>
        <li>
          <strong>Speicherdauer:</strong> Buchungs-, Einlöse- und Aktionsdaten werden bis zur
          Löschung deines Kontos gespeichert (siehe Abschnitt 14). Hochgeladene Nachweisfotos und
          Profilbilder werden bei einer Kontolöschung ebenfalls gelöscht. Soweit im Einzelfall
          gesetzliche Aufbewahrungspflichten (z. B. nach HGB/AO für abrechnungsrelevante
          Partnerbelege) eingreifen, werden die betreffenden Daten nach Ablauf der jeweiligen
          gesetzlichen Frist gelöscht.
        </li>
      </ul>

      <h2>6. Kamera, QR-Scan und einmalige Standortprüfung (Plakat-Modus)</h2>

      <h3>6.1 Kamerazugriff</h3>

      <p>
        Die Kamera wird ausschließlich genutzt, wenn du aktiv den QR-Scanner öffnest oder ein
        Nachweisfoto aufnimmst. Das Live-Kamerabild des QR-Scanners wird nur kurzzeitig zur
        Erkennung des Codes verarbeitet und nicht gespeichert.
      </p>

      <h3>6.2 Einmalige Standortprüfung beim Plakat-QR-Scan</h3>

      <p>
        Manche Partner hängen ein KlimaKarma-Plakat mit einem Plakat-QR-Code aus. Wenn du ein
        solches Plakat scannst, prüft die App einmalig, ob du dich am Standort des Partners
        befindest:
      </p>

      <ul>
        <li>
          <strong>Nur im Vordergrund, kein Tracking:</strong> Der Standort wird ausschließlich in
          diesem Moment und nur bei geöffneter App abgefragt. Die App nutzt{" "}
          <strong>keinen Hintergrund-Standort</strong> (<code>ACCESS_BACKGROUND_LOCATION</code> ist
          unter Android ausdrücklich entfernt; unter iOS wird ausschließlich „Beim Verwenden der
          App“ angefragt).
        </li>
        <li>
          <strong>Vorherige Information:</strong> Vor der Betriebssystem-Abfrage erklärt dir die App
          den Zweck in einem eigenen Hinweisdialog. Lehnst du ab, findet keine Standortabfrage
          statt; du kannst stattdessen den QR-Code an der Kasse nutzen.
        </li>
        <li>
          <strong>Serverseitiger Abgleich ohne dauerhafte Koordinatenspeicherung:</strong> Die App
          übermittelt deine aktuellen Koordinaten sowie die Messgenauigkeit einmalig an unseren
          Server. Dort werden sie mit den hinterlegten Koordinaten des Partners abgeglichen
          (Entfernung sowie geforderte Genauigkeit von höchstens 75 Metern). Erkannte simulierte
          Standorte (Mock-Location-Apps) werden abgelehnt.
        </li>
        <li>
          <strong>Keine Speicherung deiner Gerätekoordinaten:</strong> Deine Gerätekoordinaten
          werden in unseren Anwendungstabellen <strong>nicht gespeichert</strong>. Gespeichert
          werden ausschließlich der bestätigte Besuch (Partner, Zeitpunkt, gutgeschriebene Leaves)
          sowie bei auffälligen Scans ggf. ein Missbrauchssignal ohne Koordinaten (siehe Abschnitt
          7). Unberührt bleiben die allgemeinen, kurzfristigen Server-/Gateway-Protokolle
          (IP-Adresse, siehe Abschnitt 3).
        </li>
      </ul>

      <h3>6.3 Zweck, Rechtsgrundlage und Deaktivierung</h3>

      <ul>
        <li>
          <strong>Zweck:</strong> Bestätigung der Anwesenheit beim Partner für Plakat-Codes und
          Schutz vor Missbrauch.
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> Für die Verarbeitung der Daten{" "}
          <strong>Art. 6 Abs. 1 lit. b DSGVO</strong> (Erfüllung des von dir ausgelösten
          Plakat-Scans) und <strong>Art. 6 Abs. 1 lit. f DSGVO</strong> (Missbrauchsprävention). Für
          den Zugriff auf Standortinformationen deines Endgeräts stützen wir uns auf{" "}
          <strong>§ 25 Abs. 2 Nr. 2 TDDDG</strong> (unbedingt erforderlich für den von dir
          ausdrücklich gewünschten Plakat-Scan-Dienst) bzw. deine über das Betriebssystem erteilte
          Freigabe (<strong>§ 25 Abs. 1 TDDDG</strong>).
        </li>
        <li>
          <strong>Widerruf / Deaktivierung:</strong> Die Standortfreigabe ist freiwillig und
          jederzeit in den Systemeinstellungen deines Geräts deaktivierbar:
          <ul>
            <li>
              <em>iOS:</em> Einstellungen &gt; Datenschutz &amp; Sicherheit &gt; Ortungsdienste &gt;
              KlimaKarma
            </li>
            <li>
              <em>Android:</em> Einstellungen &gt; Apps &gt; KlimaKarma &gt; Berechtigungen &gt;
              Standort
            </li>
          </ul>
          <p>
            Ohne Standortzugriff ist lediglich der Plakat-QR-Modus nicht nutzbar; alle übrigen
            Funktionen einschließlich des QR-Codes an der Kasse bleiben uneingeschränkt verfügbar.
          </p>
        </li>
      </ul>

      <h2>7. Betrugsprävention, Missbrauchssignale und Aufbewahrungsfristen</h2>

      <h3>7.1 Verarbeitete Daten</h3>

      <p>
        Um das Leaves-Programm, teilnehmende Partner und ehrliche Nutzer vor Missbrauch zu schützen,
        werten wir serverseitig technische Auffälligkeiten aus und speichern Missbrauchssignale (
        <code>kk_private.fraud_signals</code>, z. B. Überschreitung von Tages-, Wochen- oder
        Partnerlimits, wiederholte oder ungültige QR-Token-Nutzungen, erkannte Selbstgutschriften
        durch Partnerpersonal, unplausible Scan-Häufungen oder Standortabweichungen bei
        Plakat-Scans) sowie kurzzeitige QR-Token-Nutzungsnachweise zur Replay-Abwehr (
        <code>kk_private.qr_token_uses</code>).
      </p>

      <h3>7.2 Zweck und Rechtsgrundlage</h3>

      <ul>
        <li>
          <strong>Zweck:</strong> Schutz vor Manipulation, Mehrfacheinlösungen und Missbrauch des
          Prämienprogramms.
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> <strong>Art. 6 Abs. 1 lit. f DSGVO</strong>{" "}
          (berechtigtes Interesse an der Betrugs- und Missbrauchsprävention, vgl. Erwägungsgrund 47
          DSGVO). Du kannst dieser Verarbeitung gemäß Art. 21 DSGVO aus Gründen deiner besonderen
          Situation widersprechen.
        </li>
      </ul>

      <h3>7.3 Aufbewahrungsfrist (3 Monate / 90 Tage)</h3>

      <ul>
        <li>
          <strong>
            Missbrauchssignale (<code>fraud_signals</code>):
          </strong>{" "}
          Die Aufbewahrungsfrist beträgt <strong>3 Monate (90 Tage)</strong> ab Entstehung. Nach
          Ablauf dieser Frist werden die Signale gelöscht.
        </li>
        <li>
          <strong>
            QR-Token-Replay-Schutz (<code>qr_token_uses</code>):
          </strong>{" "}
          Kurzfristige Speicherung nur zur Verhinderung doppelter Token-Einlösungen; Löschung
          erfolgt nach Ablauf der Token-Gültigkeit zuzüglich eines Sicherheitsabstands von 24
          Stunden.
        </li>
        <li>
          <strong>Kontolöschung:</strong> Wenn du dein Konto löschst, werden die mit deinem Profil
          verknüpften Missbrauchssignale und Besuchsdaten mitgelöscht (siehe Abschnitt 14).
        </li>
      </ul>

      <h3>7.4 Automatisierte Ablehnungen und menschliche Überprüfung</h3>

      <p>
        Gutschriften können automatisch abgelehnt oder zurückgehalten werden, wenn technische
        Voraussetzungen nicht erfüllt sind (z. B. Standortgenauigkeit über 75 m, erkannte
        Standortsimulation, erreichte Tages- oder Wochenlimits, ungültiger oder bereits genutzter
        QR-Code). Hältst du eine Ablehnung für fehlerhaft, wende dich jederzeit an{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>{" "}
        — wir prüfen den Fall dann manuell.
      </p>

      <h2>8. Ranglisten und Community-Challenges</h2>

      <ul>
        <li>
          <strong>Rangliste (freiwilliges Opt-in):</strong> Die Teilnahme an öffentlichen Ranglisten
          ist freiwillig und standardmäßig deaktiviert (<code>leaderboard_opt_in</code>). Nur wenn
          du die Teilnahme aktiv einschaltest und einen Ranglisten-Alias (
          <code>leaderboard_name</code>) festlegst, sehen andere Nutzer in der Rangliste deinen
          gewählten Alias, deinen Rang, deinen Punktestand und deine aktuelle Serie (Streak). Deine
          E-Mail-Adresse und dein Profilbild werden in der Rangliste nicht angezeigt. Du kannst das
          Opt-in jederzeit in den App-Einstellungen widerrufen.
        </li>
        <li>
          <strong>Social Challenges:</strong> Wenn du aktiv an einer Challenge teilnimmst, speichern
          wir deine Teilnahme und den Prüfstatus zur Gutschrift der Leaves.
        </li>
        <li>
          <strong>Rechtsgrundlage:</strong> <strong>Art. 6 Abs. 1 lit. b DSGVO</strong>{" "}
          (Bereitstellung der von dir aktiv genutzten Funktion) bzw.{" "}
          <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> (freiwillige Sichtbarkeit in der Rangliste).
        </li>
      </ul>

      <h2>9. Benachrichtigungen (lokal und Push über OneSignal)</h2>

      <h3>9.1 Lokale Erinnerungen</h3>

      <p>
        Du kannst in der App lokale Erinnerungen (z. B. tägliche Erinnerungen an deine Serie)
        aktivieren. Diese werden direkt auf deinem Gerät über das Betriebssystem geplant, ohne Daten
        an Dritte zu übertragen.
      </p>

      <h3>9.2 Push-Benachrichtigungen (OneSignal, optional)</h3>

      <p>
        Push-Benachrichtigungen über OneSignal sind für V1 vorgesehen. Wenn du
        Push-Benachrichtigungen aktivierst und ihnen im Betriebssystem zustimmst, nutzen wir für den
        Versand den Dienst <strong>OneSignal</strong> (OneSignal, Inc., 2850 S Delaware St, Suite
        201, San Mateo, CA 94403, USA) als Auftragsverarbeiter gemäß Art. 28 DSGVO.
      </p>

      <ul>
        <li>
          <strong>Verarbeitete Daten:</strong> Gerätetoken (Push-Token), deine pseudonyme
          KlimaKarma-Nutzer-ID (zur gezielten Zustellung über <code>OneSignal.login</code>) sowie
          deine gewählte App-Sprache. Die Nutzer-ID wird erst mit OneSignal verknüpft, nachdem du
          die Push-Berechtigung im Betriebssystem erteilt hast. Die technische Zustellung erfolgt
          über den Apple Push Notification Service (APNs) bzw. Firebase Cloud Messaging (FCM). Bei
          deiner Abmeldung hebt <code>OneSignal.logout()</code> die Verknüpfung nur auf dem Gerät
          auf, auf dem du dich abmeldest.
        </li>
        <li>
          <strong>Löschung beim Kontolöschen:</strong> Löschst du dein Konto in der App, löscht
          unser Server den bei OneSignal hinterlegten Nutzerdatensatz serverseitig über deine
          pseudonyme Nutzer-ID (<code>external_id</code>). Das geschieht in der Kontolöschung (
          <code>delete-account</code>), bevor dein Anmeldekonto gelöscht wird. Ein Fehler bei
          OneSignal hält die Löschung deines Kontos nicht auf.
        </li>
        <li>
          <strong>Nachlauf bei fehlgeschlagener OneSignal-Löschung:</strong> Nur wenn diese
          serverseitige Löschung fehlschlägt oder OneSignal serverseitig nicht vollständig
          eingerichtet ist, speichern wir deine pseudonyme Nutzer-ID vorübergehend in einer
          Nachlauf-Tabelle (<code>kk_private.onesignal_deletion_retry</code>). Darin stehen die
          Nutzer-ID, der Zeitpunkt des fehlgeschlagenen Versuchs, die Zahl der Versuche, der
          Zeitpunkt des letzten Versuchs und der letzte Status. E-Mail-Adresse, Push-Token und
          Profildaten werden dort nicht gespeichert. Der Eintrag wird gelöscht, sobald ein erneuter
          Löschversuch gelingt, spätestens nach <strong>7 Tagen</strong>. Gelingt die Löschung bei
          OneSignal sofort, wird kein Eintrag angelegt.
        </li>
        <li>
          <strong>Drittlandtransfer:</strong> USA, gestützt auf EU-Standardvertragsklauseln (Art. 46
          Abs. 2 lit. c DSGVO) bzw. das EU-US Data Privacy Framework, sofern anwendbar.
        </li>
        <li>
          <strong>Rechtsgrundlage &amp; Widerruf:</strong> Einwilligung gemäß{" "}
          <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> und <strong>§ 25 Abs. 1 TDDDG</strong>. Du
          kannst Push-Benachrichtigungen jederzeit in den App-Einstellungen oder den
          Systemeinstellungen deines Geräts deaktivieren.
        </li>
      </ul>

      <h2>10. Freiwillige Absturz- und Leistungsberichte (Sentry)</h2>

      <p>
        Standardmäßig sendet die App <strong>keine</strong> Absturz- oder Leistungsberichte. Nur
        wenn du die Option „Absturzberichte senden“ in den Datenschutz-Einstellungen der App aktiv
        einschaltest (und die Funktion im jeweiligen App-Build konfiguriert ist), übermittelt die
        App technische Fehler- und Ladezeitdaten an <strong>Sentry</strong> (Functional Software,
        Inc., 45 Fremont Street, 8th Floor, San Francisco, CA 94105, USA) als Auftragsverarbeiter
        gemäß Art. 28 DSGVO.
      </p>

      <ul>
        <li>
          <strong>Datensparsamkeit und Filterung:</strong> <code>sendDefaultPii</code> ist
          deaktiviert. Vor jeder Übermittlung entfernt ein clientseitiger Filter (
          <code>beforeSend</code> / <code>beforeBreadcrumb</code>) E-Mail-Adressen, JWTs,
          Zugriffstoken, Passwörter, UUIDs sowie URL-Parameter und Fragmente. Name, E-Mail-Adresse
          und Gerätestandort werden nicht übermittelt.
        </li>
        <li>
          <strong>Drittlandtransfer:</strong> Soweit Daten in die USA übermittelt werden, erfolgt
          dies auf Grundlage geeigneter Garantien nach Art. 44 ff. DSGVO (EU-US Data Privacy
          Framework bzw. EU-Standardvertragsklauseln).
        </li>
        <li>
          <strong>Rechtsgrundlage &amp; Widerruf:</strong> Einwilligung gemäß{" "}
          <strong>Art. 6 Abs. 1 lit. a DSGVO</strong> und <strong>§ 25 Abs. 1 TDDDG</strong>. Du
          kannst deine Einwilligung jederzeit unter <em>Profil &gt; Datenschutz</em> mit Wirkung für
          die Zukunft widerrufen; das Sentry-SDK wird daraufhin unmittelbar gestoppt.
        </li>
        <li>
          <strong>Speicherdauer:</strong> Technische Fehlerberichte werden nach den
          Aufbewahrungsfristen des Dienstleisters (maximal 3 Monate / 90 Tage) automatisch gelöscht.
        </li>
      </ul>

      <h2>11. Kartenansicht (CARTO)</h2>

      <p>
        Die Partner-Karte in der App nutzt <code>flutter_map</code> und lädt Kartenkacheln (Tiles)
        über den Dienst <strong>CARTO</strong> (<code>basemaps.cartocdn.com</code>, CARTO / CartoDB
        Inc.).
      </p>

      <ul>
        <li>
          <strong>Verarbeitete Daten:</strong> Beim Abruf der Kartenkacheln wird technisch bedingt
          deine IP-Adresse sowie der App-User-Agent (<code>de.klimakarma.app</code>) an die Server
          bzw. das CDN von CARTO übermittelt. Dein GPS-Gerätestandort wird <strong>nicht</strong> an
          CARTO gesendet.
        </li>
        <li>
          <strong>Schriftarten:</strong> Die in der App verwendeten Schriftarten (Noto Sans, Noto
          Emoji) sind lokal in die App eingebettet; es erfolgt kein Abruf externer
          Schriftarten-Server (z. B. Google Fonts).
        </li>
        <li>
          <strong>Zweck und Rechtsgrundlage:</strong> Darstellung der interaktiven Partner-Karte in
          der gewählten Stadt auf Grundlage von <strong>Art. 6 Abs. 1 lit. f DSGVO</strong>{" "}
          (berechtigtes Interesse an einer nutzerfreundlichen, stabilen Kartenanzeige). Soweit dabei
          Server außerhalb des EWR angesprochen werden, erfolgt dies technisch bedingt über das
          globale CDN des Anbieters.
        </li>
      </ul>

      <h2>12. Lokale Speicherung auf deinem Endgerät</h2>

      <p>
        Die App speichert lokale Einstellungen (z. B. gewählte Sprache, Benachrichtigungswahl,
        Opt-in-Status für Absturzberichte), deinen Anmeldestatus (Sitzungstoken) sowie bei fehlender
        Internetverbindung zwischengespeicherte Aktionen lokal auf deinem Gerät (
        <code>SharedPreferences</code> sowie — ab Integrationsstand PR #29 — geschützter lokaler
        Speicher über <code>flutter_secure_storage</code> für Sitzungsdaten). Diese Speicherung ist
        für die Bereitstellung der von dir genutzten App unbedingt erforderlich (
        <strong>§ 25 Abs. 2 Nr. 2 TDDDG</strong>).
      </p>

      <h2>13. Empfänger von Daten</h2>

      <p>
        Wir geben deine personenbezogenen Daten nicht an Dritte zu Werbezwecken weiter und verkaufen
        keine Daten. Empfänger sind ausschließlich:
      </p>

      <ol className="list-decimal space-y-1 pl-5 [&_li]:ml-0 [&_li]:list-decimal">
        <li>
          <strong>Supabase Pte. Ltd. (Singapur) / Supabase, Inc. (USA)</strong> (Hosting, Datenbank,
          Authentifizierung, Storage, Edge Functions — Datenregion Frankfurt am Main, EU;
          Drittlandabsicherung über EU-Standardvertragsklauseln + TIA) als Auftragsverarbeiter.
        </li>
        <li>
          <strong>E-Mail-/SMTP-Versanddienstleister</strong> für transaktionale Anmelde- und
          Bestätigungs-E-Mails als Auftragsverarbeiter.
        </li>
        <li>
          <strong>OneSignal, Inc. (USA)</strong> für optionale Push-Benachrichtigungen (nur bei
          Aktivierung und Einwilligung) sowie Zustellung über Apple (APNs) / Google (FCM).
        </li>
        <li>
          <strong>Functional Software, Inc. / Sentry (USA)</strong> für freiwillige,
          pseudonymisierte Absturzberichte (nur bei aktiver Einwilligung).
        </li>
        <li>
          <strong>CARTO</strong> beim Laden von Kartenkacheln in der Kartenansicht (technisch
          bedingte Übermittlung der IP-Adresse).
        </li>
        <li>
          <strong>Teilnehmende Partner</strong> erhalten zusammengefasste Statistiken; beim
          Kassen-Scan bzw. bei Einlösungen wird die jeweilige Transaktion dem Partner zugeordnet.
        </li>
        <li>
          <strong>Behörden und Gerichte</strong>, sofern wir im Einzelfall gesetzlich zur Herausgabe
          verpflichtet sind (Art. 6 Abs. 1 lit. c DSGVO).
        </li>
      </ol>

      <h2>14. Datenexport und Kontolöschung in der App</h2>

      <h3>14.1 Datenexport (Art. 15 und Art. 20 DSGVO)</h3>

      <p>
        Unter <strong>Profil &gt; Meine Daten exportieren (JSON)</strong> kannst du jederzeit eine
        maschinenlesbare Datei mit deinen gespeicherten Kontodaten herunterladen. Der Export umfasst
        (mit dem Launch-Integrationsstand PR #29 inkl. Paket-2-Migration) 30 Datenbereiche, darunter
        deine Auth- und Profildaten, dein Leaves-Konto, Aktionen, Besuche, Einlösungen, Quests,
        Abzeichen, hochgeladene Dateimetadaten, Einwilligungsnachweise,
        Benachrichtigungseinstellungen, Kaufbelege, Ranglisten-Snapshots, QR-Token-Nutzungen sowie
        die zu deinem Konto gespeicherten Missbrauchssignale (<code>fraud_signals</code>: Art, Tag,
        Anzahl, Markierung). Für weitergehende Auskunftsersuchen nach Art. 15 DSGVO kannst du dich
        jederzeit an{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>{" "}
        wenden.
      </p>

      <h3>14.2 Kontolöschung (Art. 17 DSGVO)</h3>

      <p>
        Du kannst dein Konto jederzeit direkt in der App unter{" "}
        <strong>Profil &gt; Konto löschen</strong> (nach erneuter Authentifizierung innerhalb der
        letzten 15 Minuten und Bestätigung mit „LÖSCHEN“) vollständig löschen. Dabei werden:
      </p>

      <ul>
        <li>
          dein Authentifizierungskonto, dein Profil und alle damit verknüpften App-Tabellen
          (einschließlich Aktionen, Besuche, Leaves-Konto, Einlösungen, Quests, Einstellungen und
          verknüpfter Missbrauchssignale) gelöscht, sowie
        </li>
        <li>
          alle von dir hochgeladenen Dateien (Nachweisfotos im Bucket <code>proof-photos</code> und
          Profilbild im Bucket <code>avatars</code>) entfernt.
        </li>
      </ul>

      <p>
        Soweit im Rahmen der Kontolöschung ein rein pseudonymer technischer Löschnachweis (gehashte
        Kennung ohne E-Mail-Adresse und ohne Profildaten) zur Dokumentation der Erfüllung deines
        Löschantrags nach Art. 5 Abs. 2 DSGVO gespeichert wird, lässt dieser ohne internen Schlüssel
        keinen Rückschluss auf deine Person zu. Alternativ kannst du die Löschung deines Kontos auch
        außerhalb der App per E-Mail an{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>{" "}
        veranlassen. Eine per E-Mail beantragte Kontolöschung erfolgt innerhalb von{" "}
        <strong>14 Tagen</strong>.
      </p>

      <h2>15. Deine Betroffenenrechte</h2>

      <p>Dir stehen nach der DSGVO folgende Rechte zu:</p>

      <ul>
        <li>
          <strong>Auskunft</strong> (Art. 15 DSGVO)
        </li>
        <li>
          <strong>Berichtigung</strong> unrichtiger Daten (Art. 16 DSGVO)
        </li>
        <li>
          <strong>Löschung</strong> (Art. 17 DSGVO)
        </li>
        <li>
          <strong>Einschränkung der Verarbeitung</strong> (Art. 18 DSGVO)
        </li>
        <li>
          <strong>Datenübertragbarkeit</strong> (Art. 20 DSGVO)
        </li>
        <li>
          <strong>Widerruf erteilter Einwilligungen</strong> jederzeit mit Wirkung für die Zukunft
          (Art. 7 Abs. 3 DSGVO)
        </li>
        <li>
          <strong>Widerspruchsrecht (Art. 21 DSGVO):</strong> Gegen Verarbeitungen, die wir auf
          unser berechtigtes Interesse gemäß Art. 6 Abs. 1 lit. f DSGVO stützen (z. B.
          Betrugsprävention oder Kartenabruf), kannst du aus Gründen, die sich aus deiner besonderen
          Situation ergeben, jederzeit Widerspruch einlegen.
        </li>
      </ul>

      <p>
        Zur Ausübung deiner Rechte genügt eine formlose E-Mail an{" "}
        <strong>
          <a href="mailto:team@klimakarma.app">team@klimakarma.app</a>
        </strong>
        .
      </p>

      <h2>16. Beschwerderecht bei einer Aufsichtsbehörde</h2>

      <p>
        Du hast das Recht, dich bei einer Datenschutz-Aufsichtsbehörde über die Verarbeitung deiner
        personenbezogenen Daten durch uns zu beschweren (Art. 77 DSGVO). Die für unseren Sitz in
        Düsseldorf zuständige Aufsichtsbehörde ist:
      </p>

      <p>
        <strong>
          Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)
        </strong>
        <br />
        Kavalleriestraße 2–4
        <br />
        40213 Düsseldorf
        <br />
        Website:{" "}
        <a href="https://www.ldi.nrw.de" rel="noopener noreferrer">
          https://www.ldi.nrw.de
        </a>
      </p>

      <h2>17. Pflicht zur Bereitstellung von Daten</h2>

      <p>
        Für die Erstellung und Nutzung eines Kontos ist die Angabe einer gültigen E-Mail-Adresse
        erforderlich; ohne sie kann die App nicht genutzt werden. Die Freigabe von Standort, Kamera,
        Fotomediathek, Push-Benachrichtigungen, Ranglisten-Sichtbarkeit und Absturzberichten ist
        freiwillig. Wenn du diese Freigaben nicht erteilst, stehen lediglich die jeweiligen
        Einzelfunktionen nicht zur Verfügung.
      </p>

      <h2>18. Änderungen dieser Datenschutzerklärung</h2>

      <p>
        Wir passen diese Datenschutzerklärung an, wenn sich Funktionen der App, eingesetzte
        Dienstleister oder rechtliche Vorgaben ändern. Über wesentliche Änderungen informieren wir
        dich direkt in der App und stellen die aktuelle Fassung jederzeit unter{" "}
        <em>Profil &gt; Datenschutz</em> bereit.
      </p>

      <p>
        <strong>Rechtsversion:</strong> 2026-12-23
      </p>
    </>
  );
}
