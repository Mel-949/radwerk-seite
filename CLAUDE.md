# CLAUDE.md

Projekt: Website-Überarbeitung für Radwerk Mitte (BTA-Kurs). Aktuell Planungsphase, es gibt noch keinen Code und keine Website.

## Dateien
- `notizen.md`: Gesprächsnotizen vom 11.12.2026 (Mitschrift vom Kursboard, kein Transkript). Quelle der Wahrheit.
- `protokoll.md`: Kurzprotokoll, getrennt nach festgehaltenen Aussagen und offenen Fragen.
- `PRD.md`: Entwurf mit Ziel, Zielgruppen, Nicht-Zielen und Akzeptanzkriterien. Aussagen sind als [Belegt], [Vorschlag] oder [Offen] gekennzeichnet.

## Arbeitsregeln
- Keine Anforderungen oder Festlegungen erfinden. Was nicht in den Notizen steht, ist ein Vorschlag oder eine offene Frage und wird so gekennzeichnet.
- Die Kennzeichnung [Belegt] / [Vorschlag] / [Offen] in `PRD.md` beibehalten.
- Noch keine Website bauen, solange nichts anderes vereinbart ist. Die offenen Fragen in `PRD.md` (Abschnitt 6) sind noch nicht geklärt.
- Dokumente sind auf Deutsch.

## Vorgaben für die Umsetzung
- Halte dich an `PRD.md`, `tech-spec.md` und `design.md`.
- Verwende reines HTML, CSS und JavaScript mit einer `index.html` und ohne Build-Schritt (kein Bundler, kein Paketmanager, kein Framework).

## Git
- Nur lokal arbeiten, nichts hochladen (kein `git push`), solange nichts anderes gesagt wird.
- Nur committen, wenn ausdrücklich verlangt.
- Git-Name und -E-Mail sind nur für dieses Repository gesetzt, nie global ändern.
- `.gitignore` schließt `.env`, `node_modules/` und `Thumbs.db` aus.
