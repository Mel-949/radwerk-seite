# design.md: Designvorgaben Radwerk Mitte

> Fiktive Übungsfirma. Alle Personen, Zahlen und Kunden sind erfunden.
> Datei für den Kurs "KI in Unternehmen: Strategische Anwendung", Business Trends Academy. Legt sie in euren Projektordner, Claude liest sie vor dem Bauen.

Die design.md ist die Design-Spec: Sie sagt Claude, wie die Seite aussieht. PRD = was und warum, tech-spec.md = wie technisch, design.md = wie es aussieht.

## 1. Haltung

Die Seite wirkt wie der Auftritt eines regionalen Fahrradfachhändlers: klar, freundlich, aufgeräumt wie eine gute Werkstatt. Der erkennbare Schwerpunkt ist das Dienstrad für Unternehmen. Kein "KI-Look", keine Effekte um der Effekte willen.

## 2. Farben

| Name | Wert | Einsatz |
|---|---|---|
| Radblau | #1f5fbf | Hausfarbe: Hauptaktion (Button), Links, Überschriften-Akzente |
| Nachtblau | #0a1424 | Fließtext auf hellem Grund, klarer Rahmen (Kopfbereich, Einstieg, Fußbereich), Grund dunkler Flächen |
| Koralle | #ff6b4a | Akzent, nur als Fläche mit dunklem Text, nie als Schriftfarbe, höchstens ein Element pro Bildschirm |
| Cyan-Strom | #5cc8ff | Nur auf Nachtblau |
| Hell | #ffffff / #f5f7fa | Hintergrund |

- Verhältnis: etwa 80 % hell, 15 % Radblau, 5 % Koralle
- Nachtblau als klarer Rahmen (Linien, Kanten, dunkle Fußfläche), Radblau für die Hauptaktion
- Keine Verläufe, keine Glow-Effekte, keine Schatten mit Farbe
- Kontrast Text zu Hintergrund mindestens 4,5 : 1

## 3. Schrift

- Plus Jakarta Sans (Google Fonts), Schnitte 400 bis 800. Bis zur Klärung externer Schriften gilt die Systemschrift.
- Fallback: system-ui, sans-serif
- Fließtext 400, mindestens 16 px, Zeilenabstand 1,5; Buttons 600
- Gewichtung der Überschriften:
  - Die Einstiegsüberschrift „Dienstrad für Unternehmen" ist die größte und kräftigste Schrift der Seite (800, deutlich größer als alle anderen Überschriften).
  - Abschnittsüberschriften (h2) 700, klar kleiner als die Einstiegsüberschrift.
  - Zwischenüberschriften (h3) 700, nochmals kleiner.
  - Es gibt genau eine h1.

## 4. Logo und Name

- Zielzustand: nur die Datei `radwerk-mitte-wortmarke-icon.svg` verwenden (liegt im Ordner `bilder/`).
- Nie nachzeichnen, nie umfärben. Das Logo hat einen weißen Hintergrund, also nur auf hellem Grund setzen.
- **Übergang bis zum Vorliegen des Logos:** Der Name „Radwerk Mitte" steht als einfacher Text in der Systemschrift (fett), ohne Nachbau eines Logos. Diese Ausnahme gilt nur, bis die Datei vorliegt; danach wird der Text durch das Logo ersetzt.

## 5. Kopf und Einstieg

### Kopfbereich
- Kompakt, einzeilig, heller Grund, unten eine Nachtblau-Linie als Rahmen.
- Links „Radwerk Mitte" (bis zum Logo als Text), rechts die kurze Navigation.
- Navigationspunkte: Dienstrad (führt zu #b2b), Privatkundschaft (Shop-Bereich). Nicht mehr als drei Punkte.

### Einstieg (zweigeteilt)
- **Links:** große Überschrift „Dienstrad für Unternehmen" und ein kurzer Satz für Firmen, Kliniken und Kommunen. Der Satz enthält keine Superlative und keine absoluten Zusagen.
- **Rechts:** ein großzügiges Fahrradmotiv, siehe Abschnitt 7.
- **Hauptaktion:** „Dienstrad entdecken" ist der einzige hervorgehobene Button (Radblau, weiße Schrift) und führt zu `#b2b`.
- **Zweitaktion:** „Zum Fahrradshop" ist ein sichtbarer Textlink neben dem Button, kein zweiter Button.
- **Offen-Kennzeichnung:** Solange die Shop-Adresse fehlt, ist der Shop-Einstieg als offen gekennzeichnet, mit Icon und Wort „Offen" (nie nur Farbe).
- **Ohne Foto:** Fehlt das Fahrradfoto, bleibt der Einstieg ein kompaktes, vollständiges Textlayout. Die Textspalte nutzt dann die volle Breite, der Bildplatz entfällt ohne Lücke und ohne leeren Rahmen.

## 6. Dienstrad-Bereich (`#b2b`)

`#b2b` bleibt eine Annahme für die Kursversion: Der Bereich ist ein Abschnitt auf `index.html`.

Gliederung in drei Teile mit klaren Zwischenüberschriften:
1. **„So funktioniert das Leasing"**: der größte Teil mit dem meisten Platz, volle Breite oder doppelte Gewichtung gegenüber den anderen.
2. **„Was kostet es?"**: kürzer.
3. **„Wartung und Service"**: kürzer.

Regeln:
- Kurze Absätze, ein Gedanke pro Absatz, unterschiedliche Gewichtung statt drei gleich großer Kacheln.
- Fehlende Preise und Leistungen bleiben knapp und sichtbar als offen gekennzeichnet (Wort „Offen" plus Rahmen oder Icon, nie nur Farbe). Keine erfundenen Zahlen.
- Zielgruppen Firmen, Kliniken und Kommunen werden genannt.

## 7. Bilder

- Ein einzelnes, passendes Fahrradfoto im Einstieg. Weitere Bilder nur bei Bedarf.
- Tageslicht, echte Orte, keine Stockfoto-Optik.
- Immer mit Alternativtext. Platzhalter sind erlaubt, aber als solche gekennzeichnet.
- KI-erzeugte Bilder sichtbar als "KI-generiert" kennzeichnen.
- Das Foto darf nie Text oder Hauptbutton verdrängen oder überdecken.

## 8. Bausteine

- Buttons: Radblau mit weißer Schrift, eckig bis leicht gerundet (4 px), klare Beschriftung mit Verb. Es gibt je Bildschirm höchstens einen hervorgehobenen Button.
- Abschnitte: viel Weißraum, abwechselnd weißer und hellgrauer Hintergrund.
- Status (z. B. "Offen", "Geöffnet") immer mit Icon und Wort, nie nur mit Farbe.
- Icons als Outline, 24-px-Raster.

## 9. Mobil und Bedienung

- Auf dem Handy stehen Einstiegsüberschrift, Satz und Hauptbutton vor dem Bild. Das Bild folgt darunter.
- Die Navigation ist per Tastatur bedienbar: sinnvolle Reihenfolge, sichtbarer Fokus, Menü ohne Maus auf- und zuklappbar.
- Interaktive Elemente mindestens 44 px hoch.

### Prüfung beim späteren Bau
- Bei 375 px Breite läuft nichts seitlich über (kein horizontales Scrollen).
- „Dienstrad entdecken" springt zum Abschnitt `#b2b`.
- Text und Links sind gut lesbar (Kontrast mindestens 4,5 : 1, Schrift mindestens 16 px).
- Mit der Tastatur lassen sich Navigation, Hauptbutton und Shop-Link erreichen und auslösen.
- Der Einstieg wirkt auch ohne Foto vollständig.

## 10. Texte

Per Sie, sachlich, hilfsbereit, warm. Ein konkretes Detail statt einer Floskel. Svenjas Streichliste: keine Superlative ohne Beleg, keine absoluten Zusagen wie "wartungsfrei", keine Reichweite ohne Bedingung.
