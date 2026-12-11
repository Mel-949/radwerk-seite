# Tech-Spec: Website Radwerk Mitte (Entwurf)

Stand: 11.12.2026 · Quelle: `PRD.md`

Die Kennzeichnung aus dem PRD gilt weiter.
- **[Belegt]** steht im PRD als belegt, oder der Auftrag für diese Spec legt es fest.
- **[Vorschlag]** ist technisch naheliegend, aber nicht beschlossen.
- **[Offen]** ist ungeklärt und wird hier nicht entschieden.

Diese Spec beschreibt nur die Planung. Es wird noch keine Website gebaut.

---

## 1. Technische Eckpunkte

**Belegt**
- Umsetzung mit HTML, CSS und JavaScript.
- Es gibt eine `index.html`.
- Kein Build-Schritt: Die Dateien werden direkt im Browser geöffnet bzw. ausgeliefert, ohne Compiler, Bundler oder Paketmanager.
- Der B2C-Shop bleibt beim externen Werkzeug (PRD A2) und wird nicht nachgebaut.

**Offen**
- Hosting und Domain: Wo wird die Seite veröffentlicht? Das ist im PRD nicht genannt.
- Wie sieht die bestehende Seite technisch aus, und was ist zu übernehmen? Das Protokoll beschreibt sie nicht.

## 2. Seitenaufbau

Der Aufbau folgt den belegten Anforderungen A1, A2 und A4. Inhalte und Texte stehen noch nicht fest. Abschnittsnamen sind Arbeitstitel.

### Belegt (aus dem PRD ableitbar)
| Bereich | Zweck | Quelle |
|---|---|---|
| B2B-Bereich | Erste Informationen zu Dienstradleasing, Kosten und Wartungsangeboten, je ein eigener Abschnitt | A1, K1 |
| Zugang zum B2C-Shop | Verweis auf den bestehenden externen Shop | A2, K2 |

### Vorschläge
| Bereich | Zweck | Quelle |
|---|---|---|
| Kopfbereich mit Navigation | Orientierung zwischen Startbereich, B2B-Bereich und Shop-Verweis | V2 |
| Startbereich | Einstieg für B2B- und Privatkundschaft | Ziele im PRD |
| Zielgruppen im B2B-Bereich | Firmen, Kliniken und Kommunen ausdrücklich nennen | V1 |
| Kontaktmöglichkeit | Nur, falls die Seite Anfragen aufnehmen soll | V3, noch offen |
| Fußbereich | Platz für Pflichtangaben, siehe offene technische Fragen | – |

### Offen
- **B2B-"Unterseite":** Das PRD nennt eine Unterseite. Bei nur einer `index.html` gibt es zwei Möglichkeiten: ein Abschnitt auf derselben Seite mit Anker-Link (z. B. `#b2b`) oder eine zusätzliche Datei. Das ist noch zu entscheiden. Diese Spec geht vorläufig vom Abschnitt mit Anker aus.
- Bestehende Funktionen (A3): nicht aufführbar, solange die Funktionsliste fehlt.
- Ob die Seite informiert, Anfragen aufnimmt oder Bestellungen ermöglicht, ist offen. Davon hängt ab, ob es ein Formular braucht.

## 3. Benötigte Dateien

**Vorschlag** (Mindestumfang für HTML, CSS, JavaScript ohne Build)

```
radwerk-seite/
├── index.html        Seitenstruktur und Inhalte
├── css/
│   └── style.css     Gestaltung
├── js/
│   └── main.js       Skripte der Seite
└── assets/           Bilder, Logo, Schriften (erst bei Bedarf)
```

- Das Anlegen von `style.css`, `main.js` und `assets/` ist ein Vorschlag. Die Spec legt nur `index.html` verbindlich fest. Wenn nur wenig JavaScript nötig wird, kann `main.js` entfallen.
- Weitere HTML-Dateien (z. B. `b2b.html`) entstehen nur, wenn die B2B-Frage oben entschieden ist.
- Bestehende Dateien und Inhalte von Radwerk werden erst eingeplant, wenn feststeht, welche Inhalte Radwerk bereitstellt.

## 4. Technische Regeln

**Belegt**
- Kein Build-Schritt, kein Bundler, kein Paketmanager für die Auslieferung.
- Der B2C-Shop wird verlinkt, nicht nachgebaut.

**Vorschläge**
- HTML: semantische Elemente (`header`, `nav`, `main`, `section`, `footer`), eine Seitenüberschrift `h1`, Sprachangabe `lang="de"`, `meta viewport`.
- CSS: eine Datei, Farben und Abstände als CSS-Variablen an einer Stelle, mobil zuerst (Mobile First) mit Anpassungen für größere Bildschirme.
- JavaScript: schlicht und ohne Framework. Die Seite bleibt ohne JavaScript lesbar; JavaScript ergänzt nur (z. B. Menü auf kleinen Bildschirmen).
- Relative Pfade, damit die Seite lokal wie auf dem Server funktioniert.
- Keine Zugangsdaten, Schlüssel oder `.env`-Inhalte im Code (`.env` ist per `.gitignore` ausgeschlossen).
- Externe Ressourcen (Schriften, Skripte von Dritten) nur nach Rücksprache. Damit bleiben Datenschutz und Ladezeit im Blick.
- Bilder mit `alt`-Text, ausreichender Farbkontrast, bedienbar per Tastatur.
- Links zum externen Shop und zu anderen Seiten: Ziel-URL muss vor Auslieferung geprüft werden.

**Offen**
- Browser- und Geräteumfang: Welche Browser müssen unterstützt werden?

## 5. Prüfung gegen die Akzeptanzkriterien

| Kriterium | Technische Prüfung | Status |
|---|---|---|
| K1 | B2B-Bereich aufrufbar, drei Abschnitte (Dienstradleasing, Kosten, Wartung) vorhanden | prüfbar, sobald gebaut |
| K2 | Link zum externen Shop vorhanden und funktioniert | Shop-URL fehlt (offen) |
| K3 | Gesamtkosten höchstens 6.000 Euro | organisatorisch, nicht technisch prüfbar |
| K4 | Fertigstellung Ende Q1 | Jahr offen |
| K5 | Funktionen der Funktionsliste vorhanden | Liste fehlt |
| K6 | Design-Bestätigung durch Merle und ihren Vater | kein Maßstab vereinbart |
| K7 | Link von der Startseite zum B2B-Bereich | abhängig von der Entscheidung zur Unterseite |
| K8 | Anfragen nach sechs Monaten vergleichen | Ausgangswert und Zielzahl fehlen |

## 6. Offene technische Fragen

- Soll der B2B-Bereich ein Abschnitt auf `index.html` oder eine eigene Datei sein?
- Wie lautet die URL des externen B2C-Shops, und wie soll er eingebunden werden (Link, neues Fenster, Einbettung)? Die Einbettung hängt davon ab, was das externe Werkzeug erlaubt.
- Welche bestehenden Funktionen sind zu erhalten? Technisch können sie erst bewertet werden, wenn die Liste da ist.
- Braucht die Seite ein Kontaktformular? Wenn ja: Wohin gehen die Anfragen (E-Mail, CRM, externer Dienst)? Ohne Server-Anteil kann eine reine HTML-Seite keine Formulare selbst verarbeiten.
- Welche Systemanbindungen (Bestellungen, CRM) sind tatsächlich nötig? Sie sprengen ggf. die Vorgabe „ohne Build" bzw. „nur statische Dateien" und das Budget.
- Wo wird gehostet, und wer verwaltet Domain und Zugang?
- Wer pflegt die Seite später, und mit welchem Kenntnisstand? Das beeinflusst, wie die Inhalte aufgebaut werden.
- Welche Inhalte, Texte, Bilder, Logo und Corporate-Design-Vorgaben stellt Radwerk bereit?
- Welche Pflichtangaben (Impressum, Datenschutzerklärung) sind einzubinden, und wer liefert sie? Rechtliche Fragen sind vor Veröffentlichung zu klären.
- Werden Besucherzahlen oder Anfragen gemessen (K8)? Wenn ja: mit welchem Werkzeug, und wie wird das datenschutzkonform eingebunden?
- Welche Browser und Geräte sind zu unterstützen?
- Was gehört verbindlich zur ersten Ausbaustufe, und was folgt später?
