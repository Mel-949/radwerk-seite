# CLAUDE.md

Projekt: Website-Überarbeitung für Radwerk Mitte (BTA-Kurs). Stand 15.12.2026: Eine erste Version der Website ist umgesetzt (`index.html`, `css/style.css`, `js/main.js`, `bilder/`). Offene Punkte stehen in `PRD.md` (Abschnitt 6 und 8) und `tech-spec.md` (Abschnitt 7).

## Dateien
- `notizen.md`: Gesprächsnotizen vom 11.12.2026 (Mitschrift vom Kursboard, kein Transkript). Quelle der Wahrheit.
- `protokoll.md`: Kurzprotokoll, getrennt nach festgehaltenen Aussagen und offenen Fragen.
- `PRD.md`: Entwurf mit Ziel, Zielgruppen, Nicht-Zielen und Akzeptanzkriterien. Aussagen sind als [Belegt], [Vorschlag] oder [Offen] gekennzeichnet.
- `tech-spec.md`: technische Vorgaben und Umsetzungsstand (Seitenaufbau, Dateien, Regeln, Anfrageformular, Prüfberichte).
- `design.md`: Designvorgaben (Farben, Schrift, Logo, Einstieg, Bausteine, Mobil).
- `index.html`, `css/style.css`, `js/main.js`, `bilder/`: die Website. Nur diese Dateien liefern die Seite aus, ohne Build-Schritt.

## Arbeitsregeln
- Keine Anforderungen oder Festlegungen erfinden. Was nicht in den Notizen steht, ist ein Vorschlag oder eine offene Frage und wird so gekennzeichnet.
- Die Kennzeichnung [Belegt] / [Vorschlag] / [Offen] in `PRD.md` beibehalten.
- Die Website darf gemäß `PRD.md`, `tech-spec.md` und `design.md` weitergebaut werden. Ungeklärte Punkte (Preise, Kontaktdaten, Versanddienst, Datenschutz, Freigabe durch die Geschäftsführung) bleiben offen und werden nicht erfunden.
- Dokumente sind auf Deutsch.

## Vorgaben für die Umsetzung
- Halte dich an `PRD.md`, `tech-spec.md` und `design.md`.
- Verwende reines HTML, CSS und JavaScript mit einer `index.html` und ohne Build-Schritt (kein Bundler, kein Paketmanager, kein Framework).

## Git
- Nur lokal arbeiten, nichts hochladen (kein `git push`), solange nichts anderes gesagt wird.
- Nur committen, wenn ausdrücklich verlangt.
- Git-Name und -E-Mail sind nur für dieses Repository gesetzt, nie global ändern.
- `.gitignore` schließt `.env`, `node_modules/` und `Thumbs.db` aus.
