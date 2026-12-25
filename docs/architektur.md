# Architektur

Next.js (App Router), TypeScript, Tailwind, Postgres über Prisma. E-Mail über SMTP. Der Stack ist ein Vorschlag aus der Planung (KLI-8), kein Beschluss des Teams.

| Ort | Aufgabe |
|---|---|
| `src/shared/marke/` | Name, Logo, Domain, Kontaktadresse |
| `src/shared/gestaltung/` | Kopf- und Fußbereich |
| `src/shared/datenbank/` | `datenbank()` liefert den Prisma-Client; verbindet erst beim ersten Zugriff |
| `src/shared/mail/` | `sendeMail({ an, betreff, text })`, Absender ist die Kontaktadresse; wirft, wenn der Versand scheitert |
| `src/features/rechtstexte/` | Impressum, Datenschutz, Nutzungsbedingungen, Konto löschen, Hilfe; Texte als HTML unter `texte/` |
| `public/.well-known/` | App-Link-Dateien für iOS und Android |
| `src/app/api/health/` | `GET /api/health`: 200, wenn die Datenbank antwortet, sonst 503 |

Umgebungsvariablen: [.env.example](../.env.example).
