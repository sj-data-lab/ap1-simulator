# AP1-Simulator: Wie bewertet wird und warum

Stand 05.12.2026 · inoffiziell · CC BY-SA 4.0

## Prüfungsrahmen
§ 9 FIAusbV legt für die AP1 fest: schriftliche, praxisbezogene Aufgaben, 90 Minuten. Er schreibt weder eine Punkteverteilung noch ausschließlich offene Aufgaben vor. Die Themen regelt der bundesweite Prüfungskatalog (2. Auflage, seit Frühjahr 2025).

Der Simulator nutzt 4 Aufgaben zu je 25 Punkten. Die meisten Teile sind offen (Freitext oder Rechenfelder). 3a (Schutzziele), 3c (Ja/Nein) und 4c (UML-Elemente) nutzen Auswahlfelder, weil die Seite sie sicher auswerten kann. Das ist eine Vereinfachung der Übungsseite, keine Aussage über die echte Prüfung.

## Ablauf
1. Nach „Abgeben“ bewertet die Seite sofort selbst.
2. Freiwillig: Korrekturpaket in die eigene KI geben, Antwort zurück einfügen. Die KI liefert nur Vorschläge.
3. Jedes Kriterium lässt sich selbst auf „ja“ oder „nein“ setzen. Reihenfolge: eigene Entscheidung > bestätigter KI-Vorschlag > automatische Bewertung.

## Felder (Zahlen, IP-Adressen, Auswahl)
- Sollwert mit Toleranz je Feld. Beide Toleranzgrenzen zählen noch als richtig.
- Zahlen werden nur als ganze Eingabe gelesen, nicht aus einem Satz herausgesucht:
  - Komma und Punkt zusammen: das letzte Zeichen trennt die Dezimalstellen (14.806,08 und 14,806.08).
  - Nur Komma: ein Komma ist Dezimalkomma (7,1), mehrere gruppieren Tausender.
  - Nur Punkt: ein einzelner Punkt vor genau drei Ziffern gilt als Tausenderpunkt (1.234 = 1234), sonst als Dezimalpunkt (14806.08). Ein Feld kann das umstellen.
  - Leerzeichen und Apostroph nur als Tausendertrenner in Dreiergruppen.
- Einheiten: Jedes Feld kennt seine erlaubten Einheiten (z. B. €, EUR, Euro). Eine andere Einheit („60 Sekunden“ statt Minuten) gibt 0 Punkte.
- IPv6 wird normalisiert verglichen (Kurzform und Langform gelten gleich).
- Folgefehler: Die Entscheidung in 1b zählt auch, wenn sie zu den eigenen, falsch gerechneten Nutzwerten passt.
- Ergebnis und Rechenweg werden getrennt bewertet (1c, 2b). Ein richtiges Ergebnis ersetzt keinen Rechenweg.

## Freitext
- Jede Teilaufgabe hat einen Erwartungshorizont mit Kriterien und festen Punkten. Die Summe der regulär erreichbaren Punkte entspricht der Teilpunktzahl.
- Die Seite sucht je Kriterium nach Begriffsgruppen. Sie ist tolerant bei Wortformen, Umlauten und kleinen Tippfehlern und verlangt bei mehrteiligen Kriterien, dass die Begriffe im selben Satz stehen.
- **Drei Zustände:** erfüllt, offen, nicht erfüllt. „Offen“ heißt: Die Seite ist unsicher (zum Beispiel bei Verneinung, Frageform, Widerspruchsbegriffen oder einer Nennung, die keinem Kriterium sicher zuzuordnen ist). Offene Punkte zählen nicht, werden aber getrennt angezeigt („+ bis zu X Punkte offen“). Du entscheidest selbst.
- „Nennen Sie N …“: Nur die ersten N Nennungen zählen, jede Nennung höchstens für ein Kriterium. Spätere Nennungen werden als „über der Anzahl“ angezeigt.
- Abhängige Kriterien: Manche zählen nur zusammen mit einem anderen (3d b setzt a voraus) oder gelten als erfüllt, wenn ein anderes erfüllt ist (3f a bei b).
- Grenze: Die Stichworterkennung prüft Begriffe, nicht die Logik einer Begründung. Gemessen ist nur, dass sie die Proben in `werkzeug/proben.csv` wie erwartet einordnet (49 Proben, davon die Gegenproben aus dem Audit). Über andere Antworten sagt das nichts.

## KI-Korrektur (freiwillig)
- Das Paket enthält Aufgabe, Erwartungshorizont, Musterlösung und deine Antworten zwischen Markierungen mit einer Kennung je Abgabe.
- Die KI urteilt nur „erfuellt“ oder „nicht_erfuellt“ je Kriterium und muss jedes „erfuellt“ mit einem wörtlichen Zitat aus deiner Antwort belegen. Punkte rechnet die Seite.
- Beim Einlesen prüft die Seite streng: genau die erwarteten Felder, richtige Version und Kennung, nur bekannte Teile und Kriterien, kein „erfuellt“ ohne Zitat, Zitat muss in der Antwort stehen, keine widersprüchlichen Doppelungen. Sonst wird die ganze Antwort abgelehnt.
- Eingelesene Urteile sind **nur Vorschläge**. Sie zählen erst, wenn du sie bei der Teilaufgabe bestätigst. Zitate ohne Fachbegriff des Kriteriums werden besonders markiert.
- Vor dem Export weist die Seite darauf hin, dass selbst eingegebene Namen oder persönliche Daten im Paket landen.

### Optionale Browser-KI
Manche Chrome-Versionen haben eine eingebaute KI (Prompt API). Ist sie vorhanden, bietet die Seite „Lokal bewerten“ an. Das läuft auf dem Gerät und erzeugt dieselben Vorschläge. Diese Funktion ist **nicht Teil des getesteten Standardablaufs**: Im Audit und in unseren Tests war kein lokales Modell verfügbar.

## Gestaltung und Belege
| Entscheidung | Beleg | Stand |
|---|---|---|
| Aufgabenspezifischer Erwartungshorizont, Urteil je Kriterium, feste Gewichte, Summe im Code | Nagl, arXiv 2610.19992 (für juristische Freitextprüfungen untersucht) | im Volltext geprüft (Audit). Übertragbarkeit auf IHK-Aufgaben nicht untersucht |
| Binäre Kriterien plus eigener Zustand für Unsicherheit („offen“) | Nagl, arXiv 2610.19992, Abschnitt „Granularity and scale“ | im Volltext geprüft (Audit) |
| Musterlösung als Referenz | Nagl, arXiv 2610.19992: Vergleichsverfahren ohne Referenz korrelieren schwach | im Volltext geprüft (Audit) |
| Pflicht-Zitat, Kennung je Abgabe, strenges Schema, KI nur als Vorschlag | eigene Gestaltung | kein Forschungsbeleg |
| Antworten als Daten markieren, Anweisungen darin melden | Grundsätzliche Anfälligkeit von KI-Bewertungen für eingebettete Anweisungen: Nagl, arXiv 2610.19992, mit Verweis auf Li et al., arXiv 2606.03090 | Grundsatz belegt. Erfolgsquoten, Einfluss der Modellgröße und Wirkung einzelner Schutzmaßnahmen **nicht geprüft** |
| Ein fachfremdes Kalibrierungsbeispiel | eigene Gestaltung | kein Forschungsbeleg |
| Längere Antworten nicht bevorzugen | Nagl verweist auf Saito et al. (Präferenzbewertungen) | nur für diesen Bereich belegt |
| „Nur die ersten N Nennungen zählen“ | übliche Korrekturpraxis | keine amtliche Quelle |

Die Browser-KI läuft mit niedriger Temperatur. Das ist unsere eigene Einstellung, kein Forschungsergebnis.

## Grenzen
- Auch gute KI-Bewerter treffen menschliche Punktzahlen oft nicht exakt. Eine Sekundärquelle nennt für Byun et al. (arXiv 2511.10819) 55 % exakte Übereinstimmung bei einer Korrelation bis 0,98. Den Originaltext haben wir nicht geprüft.
- Jade & Yartsev (arXiv 2505.04645) fanden laut Sekundärangabe eine im Mittel strengere KI-Bewertung, untersucht an Kurzantworten zur mechanischen Beatmung. Übertragbarkeit offen.
- Ein Vergleich verschiedener KI-Modelle mit diesem Simulator wurde nicht durchgeführt.
- Die eigene Korrektur mit der Musterlösung bleibt immer möglich und hat Vorrang.

## Datenschutz
Die Datei lädt nichts nach und sendet nichts. Gemessen im getesteten Ablauf (Start, Eingabe, Abgabe, KI-Import, Neu laden, Löschen): keine Anfrage außerhalb der Datei. Antworten liegen nur im lokalen Speicher des Browsers und lassen sich auf der Startseite löschen. Das Korrekturpaket gibst du selbst und freiwillig an eine KI deiner Wahl. Es enthält alles, was du in die Antworten geschrieben hast, also auch Namen, falls du welche eingibst.

## Urheberrecht
Alle Aufgaben, Szenarien, Firmen, Zahlen und Grafiken sind eigene Inhalte. Es wurden keine IHK-Prüfungen, Bücher, Kursunterlagen oder Lernportale als Vorlage genutzt. Recherchiert wurden nur Rahmendaten des Formats, die nicht geschützt sind.

## Quellen
- § 9 FIAusbV: https://www.gesetze-im-internet.de/fiausbv/__9.html
- IHK Schwaben, Fachinformatiker ab 2020: https://www.ihk.de/schwaben/produktmarken/meine-pruefung/ausbildungspruefungen/pruefungen-a-z/fachinformatiker-ab-2020-5113338
- Nagl, SoK Grading Open-Text Legal Answers: https://arxiv.org/abs/2610.19992
- Byun et al., LLM-as-a-Grader: https://arxiv.org/abs/2511.10819 (nur Sekundärangabe geprüft)
- Li et al., Prompt Injection gegen Bewertungssysteme: https://arxiv.org/abs/2606.03090 (Zahlen nicht geprüft)
- Maiorano, Prompt-Injection-Abwehr für Tutoren: https://arxiv.org/abs/2605.06669 (bibliografisch belegt, Übertragbarkeit offen)
- Jade & Yartsev, ChatGPT für Kurzantworten: https://arxiv.org/abs/2505.04645 (nur Sekundärangabe geprüft)
- Li et al., LLM-as-a-judge Survey: https://arxiv.org/abs/2411.16594 (Überblick, kein Test dieses Simulators)
