# Architektur

Next.js (App Router), TypeScript, Tailwind, ohne eigene Datenbank: Gespeichert wird im internen Wiki. E-Mail über SMTP. Der Stack ist ein Vorschlag aus der Planung (KLI-8), kein Beschluss des Teams.

| Ort | Aufgabe |
|---|---|
| `src/shared/marke/` | Name, Logo, Domain, Kontaktadresse |
| `src/shared/gruppen/` | Zentrale Liste der fünf Gruppen. `einstiege()` liefert die sichtbaren nach Position; Startseite und Menü lesen daraus. Neue Unterseite: `fertig: true` |
| `src/shared/gestaltung/` | Kopf- und Fußbereich, `Auftakt` und `Schritte` für Unterseiten, `Hinweis` für „Geplant“ und „Bald verfügbar“ |
| `src/shared/wiki/` | `sendeAnWiki(pfad, daten)` ruft die API des internen Wikis auf (Vertrag: KLI-19); wirft, wenn es die Daten nicht annimmt |
| `src/shared/mail/` | `sendeMail({ an, betreff, text, antwortAn })`, Absender ist die Kontaktadresse; wirft, wenn der Versand scheitert |
| `src/features/anfrage/` | Formulare Laden und Gespräch, je Gruppe nach `formularart`: prüfen, ans Wiki schicken, dann E-Mail an die Kontaktadresse. Fällt eins aus, steht der Grund im Log; ohne Wiki trägt die E-Mail einen Hinweis. Fällt beides aus, sieht der Absender einen Fehler |
| `src/shared/formular/` | Was alle Formulare brauchen: Grenze je Absender, Prüfung der E-Mail-Adresse |
| `src/features/warteliste/` | Warteliste mit Double-Opt-in: `eintragen.ts` meldet dem Wiki die Anmeldung und verschickt die E-Mail, `link.ts` prüft und bestätigt, `einwilligung.ts` trägt Wortlaut und Version |
| `src/features/stempelkarte/` | Schaubild der Stempelkarte |
| `src/features/rechtstexte/` | Impressum, Datenschutz, Nutzungsbedingungen, Konto löschen, Hilfe; Texte als HTML unter `texte/` |
| `public/.well-known/` | App-Link-Dateien für iOS und Android |
| `src/app/api/health/` | `GET /api/health`: 200, wenn die Seite läuft; prüft das Wiki nicht |

Umgebungsvariablen: [.env.example](../.env.example).

## Schutz der Formulare

Ein verstecktes Feld fängt Programme ab. Je Absender gehen fünf Anfragen und fünf Anmeldungen zur Warteliste in zehn Minuten durch; gezählt wird im Arbeitsspeicher, je Serverprozess. Der Absender steht hinter Cloudflare in `CF-Connecting-IP`, sonst im letzten Eintrag von `X-Forwarded-For`. Ist der Server auch an Cloudflare vorbei erreichbar, lässt sich die Grenze mit erfundenen Kopfzeilen umgehen.

## Warteliste

- Je Adresse ein Eintrag. Die Antwort auf der Seite ist immer gleich, auch wenn die Adresse schon existiert; Bestätigte bekommen eine Mail, die ihnen das sagt.
- Je Adresse höchstens eine Mail in zehn Minuten und fünf in 24 Stunden.
- Scheitert die Mail, wird nichts gespeichert und die Seite sagt es.
- Der Link gilt 48 Stunden. Bestätigt wird per Knopf, nicht beim Öffnen: Mail-Programme rufen Links vorab auf.
- Neuer Wortlaut der Einwilligung heißt neue Version in `einwilligung.ts`.
- Einträge der bisherigen Webseite ohne Double-Opt-in tragen `ohneDoubleOptIn`, bis die Person selbst bestätigt.

## Fotos

Symbolfotos unter `public/fotos/`, beide CC0:

| Datei | Quelle |
|---|---|
| `markt.webp` | [rawpixel 447819](https://www.rawpixel.com/image/447819/free-photo-image-supermarket-produce-farmers-market), Jakub Kapusnak |
| `cafe.webp` | [rawpixel 6038978](https://www.rawpixel.com/image/6038978/photo-image-public-domain-wooden-glass) |
