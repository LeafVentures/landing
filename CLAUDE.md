# Klimakarma

Team KLI | Deploy: Coolify (Skill `coolify`; heutige Seite) | Repo: github.com/LeafVentures/landing | Linear: P-KLI-1
Specs: Parent-Issues mit Sub-Issues im Linear-Project. Erkenntnisse, Notizen, Architektur: Documents dort.

`dev` trägt die neue Webseite. `main` trägt die heutige Webseite klimakarma.app, bis der Livegang (KLI-18) freigegeben ist. Vorher kein Ship und kein Push auf `main`.

Das Repo ist öffentlich: keine Server-Adressen, Zugangsdaten oder internen Angaben committen.

## Ablage

Dateien: `/home/habit/projects/klimakarma/daten/` — bleiben auf diesem Rechner, nie nach Linear (dort hoechstens ein Link auf die Datei).

| Was | Wohin |
|---|---|
| Aufgabe, Entscheidung, Status | Linear-Issue |
| Text fuer Menschen (Konzept, Notizen) | Linear-Document |
| Dateien von aussen (Kunde, Exporte, PDFs), Analysen, Auswertungen | `daten/` |

## Dev

- Start: `cp .env.example .env.local`, `npm ci`, `npm run dienste` (Postfach `http://habit:8040`, Test-Empfänger für das Wiki `http://habit:8041`), `npm run dev` → `http://habit:3130`. Worktrees bekommen ihren Port von `cockpit dev up`; dann `SITE_URL` in `.env.local` anpassen.
- Tests: `npm run ci` = Lint, Typprüfung, Build, Browser-Tests. Braucht Docker, keine `.env`.
- `npm run e2e` allein nur nach `npm run build`: startet eigenes Postfach, eigenen Test-Empfänger und `next start` auf freien Ports. Argumente nach `--` gehen an Playwright. Mails im Test liest `mailAn` aus `tests/e2e/postfach.ts`, Anfragen und Einträge im Wiki `imWiki`, `aufDerWarteliste` und `imNewsletter` aus `tests/e2e/wiki.ts`.
- Die Webseite hat keine Datenbank. Die API des Wikis (Verträge: Anfragen KLI-19, Warteliste und Newsletter KLI-22) spielt `tests/e2e/test-wiki.mjs` nach; ändert sich der Vertrag, dort mitziehen.

## Konventionen

- Name, Logo, Domain und Kontaktadresse nur aus `src/shared/marke/`, nie als Text im Code. Ausnahme: die Rechtstexte unter `src/features/rechtstexte/`.
- Farben nur aus `src/app/globals.css`. `gruen-hell` trägt keine Schrift und ist keine Schriftfarbe (Kontrast).
- Rechtstexte der App (`src/features/rechtstexte/texte/`, alles außer `datenschutz-website.html`) sind wortgleich mit klimakarma.app; Wortlaut nur auf Wort des Operators ändern.
