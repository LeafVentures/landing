# Coding Standards

Ermessensregeln für die Review (`code-review`, `/gate`). Mechanisch prüfbare Regeln gehören in die CI.

- **Code je Feature:** ein Ordner je Feature unter `src/features/{name}/` mit UI, Logik und Tests; `{name}` ist ein Begriff aus `GLOSSARY.md`. Andere Features nutzen nur seine Schnittstelle (eine Einstiegsdatei, z.B. `index.ts`). Was mehrere Features brauchen, liegt in `src/shared/`.
- **Begriffe aus dem Glossar:** Domänen-Begriffe aus `GLOSSARY.md` stehen wörtlich in den Namen von Typen, Funktionen, Dateien und Tests; keine Synonyme aus `_Avoid_`.
