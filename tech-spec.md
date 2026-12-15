# Tech-Spec: Website Radwerk Mitte (Entwurf)

Stand: 11.12.2026, ergänzt am 15.12.2026 um den Anfragebereich (Abschnitt 7) · Quelle: `PRD.md`

Die Kennzeichnung aus dem PRD gilt weiter.
- **[Belegt]** steht im PRD als belegt, oder der Auftrag für diese Spec legt es fest.
- **[Vorschlag]** ist technisch naheliegend, aber nicht beschlossen.
- **[Offen]** ist ungeklärt und wird hier nicht entschieden.

Stand 15.12.2026: Eine erste Version der Website ist umgesetzt. Die Abschnitte 1 bis 6 beschreiben die ursprüngliche Planung, Abschnitt 7 den Umsetzungsstand und die Prüfungen.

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
| K9 bis K14 | Anfragebereich und Einstieg, siehe Abschnitt 7.4 | am 15.12.2026 geprüft, mit Einschränkungen |

## 6. Offene technische Fragen

- Soll der B2B-Bereich ein Abschnitt auf `index.html` oder eine eigene Datei sein?
- Wie lautet die URL des externen B2C-Shops, und wie soll er eingebunden werden (Link, neues Fenster, Einbettung)? Die Einbettung hängt davon ab, was das externe Werkzeug erlaubt.
- Welche bestehenden Funktionen sind zu erhalten? Technisch können sie erst bewertet werden, wenn die Liste da ist.
- Braucht die Seite ein Kontaktformular? Wenn ja: Wohin gehen die Anfragen (E-Mail, CRM, externer Dienst)? Ohne Server-Anteil kann eine reine HTML-Seite keine Formulare selbst verarbeiten. *Seit 15.12.2026: Das Formular ist gewünscht (PRD A7). Die Frage nach Versandweg und Zielpostfach bleibt offen, siehe Abschnitt 7.3.*
- Welche Systemanbindungen (Bestellungen, CRM) sind tatsächlich nötig? Sie sprengen ggf. die Vorgabe „ohne Build" bzw. „nur statische Dateien" und das Budget.
- Wo wird gehostet, und wer verwaltet Domain und Zugang?
- Wer pflegt die Seite später, und mit welchem Kenntnisstand? Das beeinflusst, wie die Inhalte aufgebaut werden.
- Welche Inhalte, Texte, Bilder, Logo und Corporate-Design-Vorgaben stellt Radwerk bereit?
- Welche Pflichtangaben (Impressum, Datenschutzerklärung) sind einzubinden, und wer liefert sie? Rechtliche Fragen sind vor Veröffentlichung zu klären.
- Werden Besucherzahlen oder Anfragen gemessen (K8)? Wenn ja: mit welchem Werkzeug, und wie wird das datenschutzkonform eingebunden?
- Welche Browser und Geräte sind zu unterstützen?
- Was gehört verbindlich zur ersten Ausbaustufe, und was folgt später?

## 7. Änderung vom 15.12.2026: Einstieg und Anfragebereich (Branch `pflege-einstieg`)

Quelle: PRD Abschnitt 8 (A5 bis A8, V4 bis V7). Bleibt bei einer `index.html` ohne Build-Schritt. Der Dienstrad-Bereich `#b2b` bleibt eine Annahme für die Kursversion.

### 7.1 Umgesetzt
**Belegt (laut Ticket)**
- Hauptnavigation: „Für Unternehmen" (statt „Dienstrad") springt zu `#b2b`. Dasselbe gilt für die Fußnavigation.
- Einstieg auf der Startseite: der Button „Dienstrad entdecken" führt zu `#b2b`, also ein Klick.
- Dienstrad-Bereich: Kennzeichnung „Dienstrad für Unternehmen", Überschrift „Angebot und Ablauf im Überblick", zusammenhängender Einleitungstext, Zielgruppen, Ablauf in vier Schritten, Kosten und Wartung, Button „Angebot anfragen". Seit der Überarbeitung vom 15.12.2026 stehen keine „Offen"- oder Entwurfshinweise mehr im sichtbaren Text (PRD A9). Der Freigabehinweis steht als HTML-Kommentar im Quelltext und in Abschnitt 7.5.
- Anfragebereich `#anfrage` am Ende von `#b2b` mit den Feldern Firma, Ansprechperson, E-Mail, Telefonnummer (freiwillig), ungefähre Beschäftigtenzahl und Nachricht.
- Es gab vorher kein Kontaktformular (Suche nach `form`, `input`, `mailto:` in HTML, CSS und JS ohne Treffer).

**Vorschläge (umgesetzt, nicht beschlossen)**
- Pflichtfelder: Firma, Ansprechperson, E-Mail. Übrige Felder freiwillig (PRD V4).
- Das Formular ist per Attribut `hidden` ausgeblendet und wird erst durch JavaScript sichtbar (V5). Ohne JavaScript erscheint stattdessen ein Hinweis.
- Prüfung im Browser durch `js/main.js` mit `novalidate` und eigenen deutschen Meldungen (V6): leere Pflichtfelder; E-Mail nach Muster `a@b.cc`; Telefonnummer nur Ziffern und `+ ( ) / . -` mit mindestens 4 Ziffern; Beschäftigtenzahl ganze Zahl ab 1. Fehler stehen am Feld (`aria-invalid`, `aria-describedby`), in einer Übersicht (`role="alert"`), und der Fokus springt in das erste fehlerhafte Feld.
- Statusmeldungen in `role="status"`. Fehler mit Wort „Fehler:" und dicker Umrandung, nie nur Farbe.

### 7.2 Versandverhalten
- `data-endpoint` am Formular ist **leer**. Es gibt keinen Versanddienst.
- Gültige Eingabe ohne Endpoint: Meldung „Nicht gesendet. … weder übermittelt noch gespeichert." Es erfolgt kein Netzwerkaufruf, und die Eingaben bleiben stehen.
- Mit gesetztem Endpoint: `fetch` per POST mit `FormData`. Die Erfolgsmeldung „Anfrage gesendet" erscheint nur bei einer Antwort mit `ok`. Bei Fehler oder Netzausfall erscheint „Nicht gesendet", die Eingaben bleiben erhalten.
- Einziger sichtbarer Hinweis im Anfragebereich: „Kursvorschau: In dieser Vorschau werden noch keine Anfragen versendet." Nach gültigem Absenden meldet die Seite „Nicht gesendet. In dieser Kursvorschau werden Anfragen noch nicht versendet …"
- Es gibt keine Einwilligungs- oder Datenschutzformulierung. Sie wurde nicht erfunden und ist offen.

### 7.3 Offene technische Fragen
- Welcher Versandweg? Ein Formulardienst eines Drittanbieters (Datenschutz, Auftragsverarbeitung, Rücksprache nach Abschnitt 4) oder ein eigener Server-Anteil. Beides geht über die reine statische Seite hinaus. Zu klären ist auch, ob der Dienst Browseranfragen von der Seitendomain zulässt (CORS).
- Welches Postfach empfängt Anfragen, und wer überwacht es?
- Spam-Schutz (z. B. Honeypot-Feld oder Dienst-Funktion). Nicht umgesetzt.
- Datenschutzerklärung und Hinweistext am Formular. Pflichtangaben fehlen weiterhin.
- Der Versandweg mit gesetztem Endpoint ist bisher nur mit simulierter Antwort geprüft, nicht gegen einen echten Dienst.
- Die Texte im Bereich bleiben Entwurf. Die Freigabe durch die Geschäftsführung steht aus.

### 7.4 Prüfung am 15.12.2026
Geprüft mit Microsoft Edge (Chromium) ohne Fenster. Ein Testskript hat `index.html` in einem 375 px breiten Rahmen geladen und Ereignisse ausgelöst. Zusätzlich zwei Bildschirmfotos bei 375 px.

**Geprüft und bestanden**
- 375 px: kein seitlicher Überlauf, kein Element über dem Rand. Überschrift und Hauptbutton stehen vor dem Bild.
- Navigation: Menü öffnet und schließt per Klick und Escape, schließt nach Linkauswahl. Punkte „Für Unternehmen", „Werkstatt", „Fahrradshop".
- „Dienstrad entdecken" zeigt auf `#b2b`, „Angebot anfragen" auf `#anfrage`. Beide Ziele existieren.
- Formular: sechs Felder mit Label, Pflichtfelder gesetzt, Felder und Button mindestens 44 px hoch.
- Validierung: leer (3 Fehler, Fokus auf Firma), ungültige E-Mail (`abc`, `a@b`), ungültige Telefonnummer (`abc`), ungültige Beschäftigtenzahl (`0`, `12.5`, `-3`), gültige Eingaben ohne Fehler.
- Versandlogik: ohne Endpoint „Nicht gesendet" und kein Netzwerkaufruf. Mit simuliertem Endpoint: Netzausfall und Antwort 500 ergeben keine Erfolgsmeldung, Antwort 200 ergibt die Erfolgsmeldung.
- Kontrast ausgewählter Texte mindestens 5,68 : 1 (Radblau-Eyebrow auf Hellgrau am niedrigsten).
- Kein `tabindex` größer als 0. Alle geprüften Bedienelemente sind per Fokus erreichbar (Menü geöffnet), die Reihenfolge im Formular entspricht der Anzeige.

**Nicht geprüft oder offen**
- Keine echte Tab-Taste und kein Screenreader. Die Tastaturbedienung ist nur über Fokus und Reihenfolge im Code belegt.
- Nur Edge/Chromium. Firefox, Safari und echte Mobilgeräte nicht.
- Desktopansicht und Fahrradfoto-Layout nur gesichtet, nicht systematisch geprüft.
- Kein Versand an einen echten Dienst. Ohne Versanddienst gibt es keinen Beleg, dass Anfragen ankommen.
- Die Erfolgsmeldung nach echtem Versand ist noch nicht gegen einen echten Dienst geprüft.
- Kein Test mit ausgeschaltetem JavaScript (nur aus dem Code abgeleitet: Formular bleibt ausgeblendet, Hinweis erscheint).

### 7.5 Gebündelte interne Klärungspunkte (Stand 15.12.2026)
Diese Punkte standen vorher als „Offen"- oder Entwurfshinweise auf der Seite. Sie sind nicht mehr sichtbar und werden hier geführt. Zu jedem gilt: Die Seite nennt nichts, was nicht belegt ist.
- **Freigabe:** Die Texte im Dienstrad-Bereich sind Entwurf. Die Freigabe durch die Geschäftsführung steht aus (Kommentar im Quelltext von `index.html` am Bereich `#b2b`).
- **Preise und Konditionen:** nicht festgelegt, daher nicht auf der Seite. Die Kosten-Kachel nennt nur die zwei üblichen Modelle und verweist auf die persönliche Beratung.
- **Leasingpartner und genauer Ablauf:** offen. Die Seite beschreibt den Ablauf in vier Schritten aus den vorhandenen Inhalten.
- **Wartungsleistungen im Einzelnen:** offen. Die Seite beschreibt nur Werkstatt und Vorgehen („zuerst ansehen, dann besprechen").
- **Kontaktdaten:** offen, es steht keine Telefonnummer, E-Mail- oder Postadresse auf der Seite.
- **Versanddienst, Zielpostfach, Spam-Schutz, Datenschutzhinweis am Formular:** siehe 7.3. Auf der Seite steht nur der Hinweis, dass in der Kursvorschau keine Anfragen versendet werden.
- **Außerhalb des Unternehmensbereichs unverändert:** Der Hinweis „Noch zu ergänzen" am Seitenende und die „Offen"-Angabe zur Shop-Adresse im Bereich Fahrradshop sind nicht angepasst.

### 7.6 Prüfung der Sprungziele am 15.12.2026
Mit Edge ohne Fenster bei 375, 768 und 1280 px, jeweils Klick auf „Für Unternehmen" (bei 375 px über das geöffnete Menü) und auf „Angebot anfragen".
- Adresse wird `#b2b`. Der Abschnitt beginnt 72 px unter der Oberkante, der feste Kopfbereich ist 63 px hoch.
- Eyebrow und Überschrift „Angebot und Ablauf im Überblick" liegen vollständig im sichtbaren Bereich, mit 105 bis 157 px Abstand unter dem Kopfbereich (375 px: 106, 768 px: 111, 1280 px: 157).
- „Angebot anfragen" springt zu `#anfrage`, der Titel liegt unter dem Kopfbereich.
- Die Navigation markiert den aktuellen Bereich, sobald ein Scroll-Ereignis eintrifft. Im Testbrowser musste das Ereignis von Hand ausgelöst werden, weil er keine eigenen Scroll-Ereignisse sendet.
- Einschränkung: Das weiche Scrollen (`scroll-behavior: smooth`) lief im Testbrowser nicht ab. Die Zielposition habe ich deshalb mit abgeschaltetem weichem Scrollen gemessen. Sie ist durch `scroll-padding-top` (4,5 rem) festgelegt und gilt gleich. Die Animation selbst ist nicht geprüft.
- Text: Der sichtbare Bereich enthält die Wörter „Offen", „Entwurf", „Platzhalter" und „Freigabe" nicht mehr. Im Formular steht genau ein Hinweis. Keine Preisangaben im Bereich.
