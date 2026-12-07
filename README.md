# AP1-Simulator (inoffiziell)

Eine Übungsprüfung für die **Abschlussprüfung Teil 1 (AP1)** der IT-Berufe: 90 Minuten, 100 Punkte, 4 Aufgaben. Nach dem Abgeben bewertet die Seite deine Antworten und zeigt die Musterlösung.

**Direkt starten:** [sj-data-lab.github.io/ap1-simulator/ap1-simulator.html](https://sj-data-lab.github.io/ap1-simulator/ap1-simulator.html)

Keine Anmeldung, kein Installieren, deine Antworten verlassen den Rechner nicht.

> **Inoffiziell, mit KI erstellt und in Arbeit.** Aufgaben, Bewertung und Texte wurden mit KI-Modellen erstellt und geprüft, u. a. mit Claude (Anthropic). Keine IHK-Aufgaben. Bisher gibt es **einen Prüfungssatz** (Satz 1), weitere folgen.

## So benutzt du den Simulator

Den **[Link oben](https://sj-data-lab.github.io/ap1-simulator/ap1-simulator.html)** im Browser öffnen, fertig. Am Handy geht es auch, mit einem Laptop oder PC ist das Schreiben aber angenehmer.

**Ohne Internet üben:** Die Seite ist eine einzige Datei. In der Dateiliste oben auf **`ap1-simulator.html`** klicken, rechts oben auf das **Download-Symbol** („Download raw file“) und die Datei per Doppelklick im Browser öffnen.

## So wird bewertet

- **Zahlen, IP-Adressen und Auswahlfelder** bewertet die Seite selbst, mit kleiner Toleranz bei Zahlen.
- **Freitext** vergleicht die Seite mit einer Liste erwarteter Punkte (Erwartungshorizont). Ist sie sich unsicher, steht das Kriterium auf **„offen“**. Dann entscheidest du selbst mit der Musterlösung, ob der Punkt zählt.
- **Du hast immer das letzte Wort:** Jedes Kriterium kannst du selbst auf „ja“ oder „nein“ setzen.
- **Optional mit KI:** Die Seite erstellt ein Korrekturpaket, das du in eine KI deiner Wahl (z. B. ChatGPT) kopieren kannst. Die Antwort der KI fügst du wieder ein. Sie zählt erst, wenn du jeden Vorschlag bestätigst. Achtung: Alles, was du in die Antworten geschrieben hast, landet dann bei dieser KI.

Genauer erklärt: [BEWERTUNG.md](BEWERTUNG.md).

## Wie zuverlässig ist der Simulator?

**Wie geprüft wurde**

- **Aufgaben und Musterlösungen** von Satz 1 hat ein Audit fachlich geprüft. Die Befunde sind eingearbeitet. Den ganzen Satz gibt es zusätzlich als Text mit Prüfauftrag ([`pruefpaket-satz1.md`](pruefpaket-satz1.md)), damit jede weitere Person oder KI ihn unabhängig nachrechnen kann.
- **Die Bewertung** wird mit 140 automatischen Prüfungen getestet, darunter 49 Beispielantworten mit vorher festgelegter Punktzahl, auch absichtlich knifflige Fälle aus dem Audit. Dazu kommen Zahlenformate, Einheiten, Toleranzen und der komplette Ablauf am PC und am Handy. Zuletzt nachgeprüft am 07.12.2026: alle 140 bestanden.
- **Datenschutz:** Im getesteten Ablauf hat die Seite keine einzige Verbindung nach außen aufgebaut.

**Grenzen**

- **Die Freitext-Bewertung sucht nach Fachbegriffen, sie versteht keine Begründung.** Eine richtige Antwort mit anderen Worten kann zu wenig Punkte bekommen, eine Antwort mit den richtigen Wörtern, aber falscher Logik zu viele. Deshalb immer selbst mit der Musterlösung vergleichen.
- **Die 49 Beispielantworten zeigen nur, dass genau diese richtig bewertet werden.** Über andere Antworten sagt das nichts.
- **Bisher hat keine Lehrkraft und kein IHK-Prüfer den Satz durchgesehen.**
- **Nicht genau wie die echte Prüfung:** Einige Teile nutzen Auswahlfelder, weil die Seite sie sicher auswerten kann. Ob die Zeit realistisch ist, wurde noch nicht mit Lernenden gemessen.
- **KI-Korrektur:** Auch gute KI-Modelle treffen die Punktzahl eines Menschen oft nicht genau. Verschiedene KI-Modelle wurden mit diesem Simulator nicht verglichen. Die eingebaute Browser-KI mancher Chrome-Versionen ist nicht getestet.

## Fehler gefunden?

Am einfachsten: **im Kurs Bescheid sagen.** Mit einem kostenlosen GitHub-Konto geht es auch über **[Issues](../../issues/new)**. Hilfreich sind Aufgabe, deine Antwort und die Punkte, die du erwartet hättest.

## Beispiele für gute Erweiterungen

- **Neue Beispielantworten:** Antworten, die die Seite falsch bewertet, mit der richtigen Punktzahl in `werkzeug/proben.csv` eintragen. Jede neue Probe macht die Bewertung überprüfbarer.
- **Begründungsfeld bei Auswahlaufgaben:** Zu 3a, 3c und 4c ein kurzes Freitextfeld „Begründen Sie Ihre Zuordnung“, das man selbst mit der Musterlösung bewertet.
- **Musterlösung erst nach der eigenen Entscheidung zeigen:** Bei „offenen“ Kriterien die Musterlösung erst aufklappbar machen, wenn man selbst „ja“ oder „nein“ gewählt hat.
- **Fachliche Gegenprüfung:** [`pruefpaket-satz1.md`](pruefpaket-satz1.md) durchrechnen, z. B. als Lehrkraft, und Befunde melden.

## Rechtliches

- **Prüfungsrahmen:** Format nach § 9 der Ausbildungsverordnung (FIAusbV): schriftliche, praxisbezogene Aufgaben, 90 Minuten. Die Punkteverteilung schreibt die Verordnung nicht vor, 4 × 25 Punkte ist eine eigene Festlegung.
- **KI-Transparenz:** Aufgaben, Musterlösungen, Bewertungslogik und Doku sind KI-generiert. Praktisch alle Commits in diesem Repository wurden von KI erstellt, auch die unter dem Konto des Inhabers. Neue KI-Commits tragen den Autor „Claude (KI)“.
- **Urheberrecht:** Alle Aufgaben, Firmen, Zahlen und Grafiken sind neu erstellt. Es wurden keine IHK-Prüfungen, Bücher, Kursunterlagen oder Lernportale als Vorlage genutzt.
- **Datenschutz:** Die Seite lädt nichts nach und sendet nichts. Antworten bleiben im Speicher deines Browsers und lassen sich auf der Startseite löschen. Nur wenn du selbst das Korrekturpaket an eine KI gibst, landet dein Text dort.
- **Lizenz:** [CC BY-SA 4.0](LICENSE). Teilen und Verändern erlaubt, mit Quellenangabe und unter derselben Lizenz.

## Für Interessierte

Aufbau, Tests und wie man Änderungen prüft: [TECHNIK.md](TECHNIK.md).

