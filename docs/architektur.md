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
| `src/features/stempelkarte/` | Schaubild der Stempelkarte |
| `src/features/rechtstexte/` | Impressum, Datenschutz, Nutzungsbedingungen, Konto löschen, Hilfe; Texte als HTML unter `texte/` |
| `public/.well-known/` | App-Link-Dateien für iOS und Android |
| `src/app/api/health/` | `GET /api/health`: 200, wenn die Seite läuft; prüft das Wiki nicht |

Umgebungsvariablen: [.env.example](../.env.example).

## Schutz der Formulare

Ein verstecktes Feld fängt Programme ab. Je Absender gehen fünf Anfragen in zehn Minuten durch; gezählt wird im Arbeitsspeicher, je Serverprozess. Der Absender steht hinter Cloudflare in `CF-Connecting-IP`, sonst im letzten Eintrag von `X-Forwarded-For`. Ist der Server auch an Cloudflare vorbei erreichbar, lässt sich die Grenze mit erfundenen Kopfzeilen umgehen.

## Fotos

Symbolfotos unter `public/fotos/`, beide CC0:

| Datei | Quelle |
|---|---|
| `markt.webp` | [rawpixel 447819](https://www.rawpixel.com/image/447819/free-photo-image-supermarket-produce-farmers-market), Jakub Kapusnak |
| `cafe.webp` | [rawpixel 6038978](https://www.rawpixel.com/image/6038978/photo-image-public-domain-wooden-glass) |
