# Architektur

Next.js (App Router), TypeScript, Tailwind, ohne eigene Datenbank: Gespeichert wird im internen Wiki. E-Mail über SMTP. Der Stack ist ein Vorschlag aus der Planung (KLI-8), kein Beschluss des Teams.

| Ort | Aufgabe |
|---|---|
| `src/shared/marke/` | Name, Logo, Domain, Kontaktadresse |
| `src/shared/gruppen/` | Zentrale Liste der fünf Gruppen. `einstiege()` liefert die sichtbaren nach Position; Startseite und Menü lesen daraus. Neue Unterseite: `fertig: true` |
| `src/shared/einkaeufe/` | Beispiele für belohnte Einkäufe; Startseite und Unterseite für Nutzer lesen daraus |
| `src/shared/gestaltung/` | Recyclingpapier und Tannengrün: dunkle Flächen tragen die Klasse `tinte`, sie dreht alle Farben um; helle Farbabschnitte tragen `wiese` (beide in `globals.css`); `riss-oben` und `riss-unten` setzen die Risskanten, `bogen` reißt ringsum. `Titel` setzt das Ende einer Überschrift auf den Pinselstrich, `Foto` zeigt Symbolfotos als Abzug. Kopf- und Fußbereich, `Auftakt` und `Schritte` für Unterseiten, `Einstieg` für die Einstiege der Startseite, `Hinweis` für „Geplant“ und „Bald verfügbar“, `Meldeseite` für kurze Seiten hinter Links aus E-Mails |
| `src/shared/gestaltung/material/` | Bilder für Papier, Wiese, Tinte, Risskanten und Pinselstrich; erzeugt von `scripts/material.py` |
| `src/shared/wiki/` | API des internen Wikis (Verträge: Anfragen KLI-19, Warteliste und Newsletter KLI-22). `sendeAnWiki(pfad, daten)` wirft, wenn es die Daten nicht annimmt; `frageWiki` liefert die Antwort und wiederholt einmal |
| `src/shared/mail/` | `sendeMail({ an, betreff, text, antwortAn })`, Absender ist die Kontaktadresse; wirft, wenn der Versand scheitert |
| `src/features/anfrage/` | Formulare Laden und Gespräch, je Gruppe nach `formularart`: prüfen, ans Wiki schicken, dann E-Mail an die Kontaktadresse. Fällt eins aus, steht der Grund im Log; ohne Wiki trägt die E-Mail einen Hinweis. Fällt beides aus, sieht der Absender einen Fehler |
| `src/shared/formular/` | Was alle Formulare brauchen: Grenze je Absender, Prüfung der E-Mail-Adresse |
| `src/shared/double-opt-in/` | Ablauf für Warteliste und Newsletter: `meldeAn` meldet die Adresse beim Wiki an und verschickt die E-Mail, `Bestaetigungsseite` liest den Link, `loeseEin` löst ihn ein |
| `src/features/warteliste/` | Warteliste: Formular, Texte der E-Mails, `einwilligung.ts` mit Wortlaut und Version |
| `src/features/newsletter/` | Newsletter: Formular im Fußbereich jeder Seite, Texte der E-Mails, eigene `einwilligung.ts`, Abmelden unter `/newsletter/abmelden` |
| `src/features/anmeldelink/` | Seite `/auth/callback` für Links aus Auth-Mails der App, wenn die App fehlt: erkennt im Browser die Art des Links und öffnet die App über ihr Schema. Ein Inline-Skript nimmt Tokens aus der Adresse, bevor Next startet; sonst schickt Next sie bei Server Actions mit |
| `src/features/stempelkarte/` | Schaubild der Stempelkarte auf dem Handy |
| `src/features/rechtstexte/` | Impressum, Datenschutz, Nutzungsbedingungen, Konto löschen, Hilfe; Texte als HTML unter `texte/` |
| `public/.well-known/` | App-Link-Dateien für iOS und Android |
| `src/app/api/newsletter/unsubscribe/` | Abmelde-Knopf der Mail-Programme (One-Click nach RFC 8058) für bisherige Newsletter-E-Mails. `POST` meldet ab: 200, auch bei unbekanntem Link; 500, wenn das Wiki ausfällt. `GET` leitet auf `/newsletter/abmelden` weiter |
| `src/app/api/health/` | `GET /api/health`: 200, wenn die Seite läuft; prüft das Wiki nicht |

Umgebungsvariablen: [.env.example](../.env.example).

## Schutz der Formulare

Ein verstecktes Feld fängt Programme ab. Je Absender gehen in zehn Minuten fünf Anfragen, fünf Anmeldungen zur Warteliste und fünf Bestellungen des Newsletters durch; gezählt wird im Arbeitsspeicher, je Serverprozess. Der Absender steht hinter Cloudflare in `CF-Connecting-IP`, sonst im letzten Eintrag von `X-Forwarded-For`. Ist der Server auch an Cloudflare vorbei erreichbar, lässt sich die Grenze mit erfundenen Kopfzeilen umgehen.

## Warteliste und Newsletter

- Zwei getrennte Listen: Wer eines bestellt, bekommt nicht das andere.
- Einträge, Status und Mailbremse liegen im Wiki. Es entscheidet, welche Mail rausgeht: Bestätigung, „schon dabei“ oder keine. Die Webseite erzeugt den Link und schickt dem Wiki nur seinen Hash.
- Die Antwort auf der Seite ist immer gleich, auch wenn die Adresse schon existiert.
- Fällt das Wiki oder der Versand aus, nimmt die Webseite die Anmeldung im Wiki zurück und sagt es dem Besucher.
- Der Link gilt 48 Stunden. Bestätigt wird per Knopf, nicht beim Öffnen: Mail-Programme rufen Links vorab auf.
- Neuer Wortlaut der Einwilligung heißt neue Version in `einwilligung.ts`.
- Jede E-Mail zum Newsletter trägt einen eigenen Abmeldelink, alle bleiben gültig. Er braucht kein Login und läuft nicht ab.
- Das Formular bestellt immer auf Deutsch. Englisch gibt es im Wiki nur bei Einträgen der bisherigen Webseite.

## Fotos

Symbolfotos unter `public/fotos/`, alle CC0. CC0 deckt das Recht am eigenen Bild nicht ab: keine Fotos mit erkennbaren Personen. Die Bilder von Commons stammen aus der Zeit, als Unsplash noch CC0 war (bis Juni 2017).

| Datei | Platz | Quelle |
|---|---|---|
| `tomaten.webp` | Startseite, Auftakt | [Commons, Tomato Garden](https://commons.wikimedia.org/wiki/File:Tomato_Garden_(Unsplash).jpg) |
| `korb.webp` | Startseite, Einkäufe | [Commons, Healthy Grocery Shopping](https://commons.wikimedia.org/wiki/File:Healthy_Grocery_Shopping_(Unsplash).jpg) |
| `runde.webp` | Startseite, Café | [Commons, Coffee and Friends](https://commons.wikimedia.org/wiki/File:Coffee_and_Friends_(Unsplash).jpg) |
| `milchkaffee.webp` | Cafés | [Commons, Making a latte](https://commons.wikimedia.org/wiki/File:Making_a_latte_(Unsplash).jpg) |
| `kleiderstange.webp` | Läden | [Commons, Hangers in a clothes store](https://commons.wikimedia.org/wiki/File:Hangers_in_a_clothes_store_(Unsplash).jpg) |
| `vorrat.webp` | Nutzer | [WordPress 114632348e](https://wordpress.org/photos/photo/114632348e/) |
