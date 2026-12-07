# Technik: Aufbau und Tests

Diese Seite ist für alle, die den Simulator ändern oder die Tests selbst laufen lassen wollen. Zum Üben braucht man sie nicht.

## Aufbau
```
ap1-simulator.html      der Simulator (Aufgaben, Musterlösungen, Bewertung)
BEWERTUNG.md            wie bewertet wird, mit Quellen und Grenzen
pruefpaket-satz1.md     Satz 1 als Text für eine fachliche Gegenprüfung
werkzeug/lib.js         gemeinsame Hilfsfunktionen der Tests
werkzeug/test.js        Bewertung: Summen, Zahlenformate, Einheiten, Toleranzen, KI-Import
werkzeug/test2.js       Freitext-Proben aus werkzeug/proben.csv
werkzeug/test3.js       Nutzerablauf am Desktop (1280×900) und am Handy (390×844)
werkzeug/proben.csv     49 Beispielantworten mit erwarteter Punktzahl
werkzeug/export.js      erzeugt pruefpaket-satz1.md (Kopf: werkzeug/paket_kopf.md)
```

## Tests ausführen
Einmalig `npm install playwright` und `npx playwright install chromium`, dann:
```
node werkzeug/test.js
node werkzeug/test2.js
node werkzeug/test3.js        (oder: node werkzeug/test3.js 20  für 20 Durchläufe)
```
Jeder Test endet mit „X von Y Prüfungen bestanden“ und bricht mit Exitcode 1 ab, sobald eine Erwartung nicht stimmt.

Stand 07.12.2026: `test.js` 58/58, `test2.js` 50/50, `test3.js` 32/32.

## Nach Änderungen an Aufgaben
1. `node werkzeug/export.js` ausführen und das neue `pruefpaket-satz1.md` mit einchecken.
2. Neue Grenzfälle der Bewertung als Zeile in `werkzeug/proben.csv` ergänzen (Teil, Eingabe, erwartete Punkte, Quelle).
3. Alle drei Tests laufen lassen.
