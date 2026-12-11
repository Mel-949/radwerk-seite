# design.md: Designvorgaben Radwerk Mitte

> Fiktive Übungsfirma. Alle Personen, Zahlen und Kunden sind erfunden.
> Datei für den Kurs "KI in Unternehmen: Strategische Anwendung", Business Trends Academy. Legt sie in euren Projektordner, Claude liest sie vor dem Bauen.

Die design.md ist die Design-Spec: Sie sagt Claude, wie die Seite aussieht. PRD = was und warum, tech-spec.md = wie technisch, design.md = wie es aussieht.

## 1. Haltung

Ruhig, klar, ehrlich. Die Seite wirkt wie eine gute Werkstatt: aufgeräumt, nichts Überflüssiges. Kein "KI-Look", keine Effekte um der Effekte willen.

## 2. Farben

| Name | Wert | Einsatz |
|---|---|---|
| Radblau | #1f5fbf | Hausfarbe: Buttons, Links, Logo, Überschriften-Akzente |
| Nachtblau | #0a1424 | Fließtext auf hellem Grund, Grund dunkler Flächen |
| Koralle | #ff6b4a | Akzent, nur als Fläche mit dunklem Text, nie als Schriftfarbe, höchstens ein Element pro Bildschirm |
| Cyan-Strom | #5cc8ff | Nur auf Nachtblau |
| Hell | #ffffff / #f5f7fa | Hintergrund |

- Verhältnis: etwa 80 % hell, 15 % Radblau, 5 % Koralle
- Keine Verläufe, keine Glow-Effekte, keine Schatten mit Farbe
- Kontrast Text zu Hintergrund mindestens 4,5 : 1

## 3. Schrift

- Plus Jakarta Sans (Google Fonts), Schnitte 400 bis 800
- Überschriften 700 bis 800, Fließtext 400, Buttons 600
- Fließtext mindestens 16 px, Zeilenabstand 1,5
- Fallback: system-ui, sans-serif

## 4. Logo

- Nur die Datei `radwerk-mitte-wortmarke-icon.svg` verwenden (liegt im Ordner `bilder/`)
- Nie nachzeichnen, nie aus Text bauen, nie umfärben
- Das Logo hat einen weißen Hintergrund, also nur auf hellem Grund setzen

## 5. Bausteine

- Buttons: Radblau mit weißer Schrift, eckig bis leicht gerundet (4 px), klare Beschriftung mit Verb ("Beratung anfragen")
- Abschnitte: viel Weißraum, abwechselnd weißer und hellgrauer Hintergrund
- Status (z. B. "Geöffnet") immer mit Icon und Wort, nie nur mit Farbe
- Icons als Outline, 24-px-Raster

## 6. Bilder

- Tageslicht, echte Orte, keine Stockfoto-Optik
- Platzhalter erlaubt, mit Alternativtext
- KI-erzeugte Bilder sichtbar als "KI-generiert" kennzeichnen

## 7. Texte

Per Sie, sachlich, hilfsbereit, warm. Ein konkretes Detail statt einer Floskel. Svenjas Streichliste: keine Superlative ohne Beleg, keine absoluten Zusagen wie "wartungsfrei", keine Reichweite ohne Bedingung.
