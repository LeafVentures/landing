# Architektur

Next.js (App Router), TypeScript, Tailwind, Postgres über Prisma. E-Mail über SMTP. Der Stack ist ein Vorschlag aus der Planung (KLI-8), kein Beschluss des Teams.

| Ort | Aufgabe |
|---|---|
| `src/shared/marke/` | Name, Logo, Domain, Kontaktadresse |
| `src/shared/gruppen/` | Zentrale Liste der fünf Gruppen. `einstiege()` liefert die sichtbaren nach Position; Startseite und Menü lesen daraus. Neue Unterseite: `fertig: true` |
| `src/shared/gestaltung/` | Kopf- und Fußbereich, `Hinweis` für „Geplant“ und „Bald verfügbar“ |
| `src/shared/datenbank/` | `datenbank()` liefert den Prisma-Client; verbindet erst beim ersten Zugriff |
| `src/shared/mail/` | `sendeMail({ an, betreff, text, antwortAn })`, Absender ist die Kontaktadresse; wirft, wenn der Versand scheitert |
| `src/features/anfrage/` | Formular Laden: prüfen, in `Anfrage` speichern, dann E-Mail an die Kontaktadresse. Scheitert sie, steht der Grund in `mailFehler` und im Log |
| `src/features/stempelkarte/` | Schaubild der Stempelkarte |
| `src/features/rechtstexte/` | Impressum, Datenschutz, Nutzungsbedingungen, Konto löschen, Hilfe; Texte als HTML unter `texte/` |
| `public/.well-known/` | App-Link-Dateien für iOS und Android |
| `src/app/api/health/` | `GET /api/health`: 200, wenn die Datenbank antwortet, sonst 503 |

Umgebungsvariablen: [.env.example](../.env.example).

## Schutz der Formulare

Ein verstecktes Feld fängt Programme ab. Je Absender gehen fünf Anfragen in zehn Minuten durch; gezählt wird im Arbeitsspeicher, je Serverprozess. Der Absender steht hinter Cloudflare in `CF-Connecting-IP`, sonst im letzten Eintrag von `X-Forwarded-For`. Ist der Server auch an Cloudflare vorbei erreichbar, lässt sich die Grenze mit erfundenen Kopfzeilen umgehen.

## Fotos

Symbolfotos unter `public/fotos/`, beide CC0:

| Datei | Quelle |
|---|---|
| `markt.webp` | [rawpixel 447819](https://www.rawpixel.com/image/447819/free-photo-image-supermarket-produce-farmers-market), Jakub Kapusnak |
| `cafe.webp` | [rawpixel 6038978](https://www.rawpixel.com/image/6038978/photo-image-public-domain-wooden-glass) |
