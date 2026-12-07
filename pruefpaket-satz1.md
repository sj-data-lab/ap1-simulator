# Prüfauftrag: Fachliche Gegenprüfung einer Übungsprüfung (AP1 Fachinformatiker, inoffiziell)

## Rolle und Ziel
Du bist ein erfahrener IHK-Prüfer für die IT-Berufe und zugleich ein sorgfältiger Fachlektor. Prüfe den unten stehenden Übungsprüfungssatz unabhängig und kritisch. Ziel: Jede Aufgabe muss fachlich richtig, eindeutig lösbar und fair bewertet sein. Finde echte Fehler und Lücken. Formuliere keine Aufgaben aus Stilgründen um.

## Kontext
- Zielgruppe: Prüflinge der Abschlussprüfung Teil 1 (AP1) für Fachinformatiker/-innen. Rechtlicher Rahmen ist § 9 FIAusbV: Der Prüfling bearbeitet schriftlich praxisbezogene Aufgaben, die Prüfungszeit beträgt 90 Minuten. Welche Themen gefragt werden, regelt der bundesweite Prüfungskatalog in der 2. Auflage, gültig seit Frühjahr 2025. Laut IHK Hannover sind SQL und RAID dort nur noch Teil 2, Struktogramm und Programmablaufplan entfallen, KI-Grundlagen sind neu, UML und BPMN kommen schrittweise hinzu.
- Der Satz hat 4 Aufgaben mit je 25 Punkten. Die meisten Aufgaben sind offen (Freitext oder Rechenfelder). Einige Teile nutzen Auswahlfelder (Schutzziele in 3a, Ja/Nein in 3c, UML-Elemente in 4c), weil die Übungsseite diese sicher auswerten kann; das ist eine Vereinfachung der Übungsseite, keine Aussage über das Prüfungsformat.
- Eingabefelder bewertet die Übungsseite automatisch gegen Sollwerte mit Toleranz. Freitext wird nach einem Erwartungshorizont bewertet. Je Kriterium gibt es drei Zustände: erfüllt, offen (die Seite ist unsicher, der Prüfling entscheidet selbst) und nicht erfüllt. Punkte je Kriterium, gedeckelt auf die Teilpunktzahl. Bei „Nennen Sie N …“ zählen nur die ersten N Nennungen. Manche Kriterien zählen nur zusammen mit einem anderen („setzt voraus“) oder gelten als erfüllt, wenn ein anderes erfüllt ist („gilt auch bei“).
- Alle Firmen und Zahlen sind erfunden. Der Satz soll keine IHK-Originalaufgabe nachbilden.

## Arbeitsweise (bitte genau einhalten)
1. **Erst selbst lösen, dann vergleichen.** Lies je Teilaufgabe nur den Aufgabentext und erarbeite eine eigene Lösung. Rechne alle Zahlen Schritt für Schritt nach. Erst danach vergleichst du mit Sollwerten, Erwartungshorizont und Musterlösung. Vertraue der Musterlösung nicht.
2. **Prüfkriterien je Teilaufgabe:**
   - K1 Fachliche Richtigkeit: Stimmen Aufgabe, Sollwerte und Musterlösung fachlich, rechnerisch und nach aktuellem Stand (Normen, Gesetze, Begriffe)?
   - K2 Eindeutigkeit: Fehlen Angaben, oder lässt der Text mehrere vertretbare Lösungen zu, die die Bewertung nicht akzeptiert?
   - K3 Erwartungshorizont: Gibt es fachlich richtige, naheliegende Antworten, die im Erwartungshorizont fehlen und daher zu Unrecht keine Punkte bekämen? Gibt es Aspekte, die zu großzügig sind?
   - K4 Lösbarkeit: Ist die Aufgabe mit AP1-Wissen nach dem Katalog in der verfügbaren Zeit lösbar? Liegt das Thema außerhalb des AP1-Katalogs?
   - K5 Punkte und Zeit: Passt die Punktzahl zum Aufwand? Ist der Satz in 90 Minuten machbar (Faustregel etwa 0,9 Minuten pro Punkt)?
   - K6 Urheberrechtsnähe: Erinnert eine Aufgabe nach Szenario, Zahlen oder Wortlaut auffällig an eine dir bekannte IHK-Prüfungsaufgabe? Nenne dann nur Prüfung und Aufgabe, gib keinen fremden Text wieder. Wenn du es nicht weißt, sag das.
3. **Nur belastbare Befunde.** Melde nur, was eine Korrektur wirklich nötig macht oder die Bewertung verfälscht. Wenn eine Teilaufgabe in Ordnung ist, schreibe „keine Beanstandung“. Keine Stilkosmetik, keine Umformulierung ohne fachlichen Grund.
4. **Unsicherheit offenlegen.** Gib bei jedem Befund an, wie sicher du bist (hoch / mittel / niedrig). Nenne Normen, Gesetze oder Quellen nur, wenn du sicher bist, dass sie existieren und das Gesagte enthalten. Sonst schreibe „Quelle unsicher“. Erfinde keine Quellen.
5. **Prüfe dich am Ende selbst:** Gehe jeden Befund noch einmal durch und streiche ihn, wenn er bei genauem Hinsehen nicht trägt.

## Ausgabeformat
**A. Befundtabelle** (nach Schweregrad sortiert):

| Nr. | Fundstelle (Teil, Feld oder Aspekt) | Kriterium (K1–K6) | Schweregrad | Befund | Begründung | Korrekturvorschlag (konkreter Wortlaut oder Wert) | Sicherheit |

Schweregrade:
- **kritisch:** Sollwert oder Musterlösung falsch, oder richtige Antworten verlieren Punkte
- **mittel:** mehrdeutig, fehlende Angabe, Erwartungshorizont lückenhaft
- **gering:** sinnvolle Verbesserung ohne Einfluss auf die Bewertung

**B. Kurzurteil je Teilaufgabe:** eine Zeile pro Teil (1a bis 4e): „OK“ oder Verweis auf Befund-Nummern.

**C. Gesamturteil:** zwei bis drei Sätze, ob der Satz nach den Korrekturen prüfungsnah und fair ist, plus Einschätzung der Bearbeitungszeit.

**D. Offene Punkte:** Was konntest du nicht sicher beurteilen?

---

# Prüfungssatz 1 · Elbkontor Logistik

## Ausgangssituation
Ausgangssituation. Sie arbeiten bei der Kranich IT GmbH, einem IT-Dienstleister in Hamburg. Ihr Team betreut die Elbkontor Logistik GmbH: 60 Mitarbeitende, Lager im Hafengebiet, Versand von Paketen für Online-Händler.
Das Elbkontor plant das Projekt „Elbkontor 2027“: neue Notebooks für die Disposition, ein neu aufgeteiltes Netzwerk, mehr IT-Sicherheit, einen KI-Chatbot für Kundenanfragen und ein barrierefreies Kundenportal. Sie unterstützen in allen Teilen.
Alle Firmen, Personen und Zahlen sind erfunden.

## Aufgabe 1: Projekt und Beschaffung (25 Punkte)
Die Geschäftsführung des Elbkontors möchte die Erneuerung der IT als Projekt durchführen.

### Teil 1a (3 Punkte)
**Aufgabentext:**
Nennen Sie drei Merkmale, die ein Vorhaben zu einem Projekt machen.

**Erwartungshorizont Freitext (3 P. max., gewertet werden nur die ersten 3 Nennungen, je Nennung höchstens ein Kriterium):**
- a (1 P.): Einmaligkeit (der Bedingungen)
- b (1 P.): Klare Zielvorgabe
- c (1 P.): Zeitliche Begrenzung (fester Anfang und fester Endtermin)
- d (1 P.): Begrenzte Ressourcen (Budget, Personal)
- e (1 P.): Eigene Projektorganisation
- f (1 P.): Abgrenzung gegenüber anderen Vorhaben
- g (1 P.): Komplexität, Risiko, fachübergreifend (übliche Lehrbuchmerkmale, nicht Teil der DIN-Definition)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Drei aus: Einmaligkeit der Bedingungen · klare Zielvorgabe · zeitliche Begrenzung (Start und Ende) · begrenzte finanzielle und personelle Mittel · eigene Projektorganisation · Abgrenzung gegenüber anderen Vorhaben. Diese Merkmale nennt die Projektdefinition in DIN 69901-5 (Normtext hier nicht eingesehen, Wortlaut nach Lehrbuchzitaten). Komplexität und Risiko führen viele Lehrbücher zusätzlich an.

### Teil 1b (8 Punkte)
**Aufgabentext:**
Für die 12 Notebooks liegen zwei Angebote vor. Das Team hat sie bewertet (Punkte 1 bis 10, 10 = am besten).
Kriterium | Gewichtung | Angebot A | Angebot B | 
Preis | 40 % | 6 | 8 | 
Leistung | 30 % | 8 | 6 | 
Service und Garantie | 20 % | 7 | 9 | 
Energieverbrauch | 10 % | 9 | 5 | 
Berechnen Sie den Gesamtnutzwert beider Angebote und geben Sie an, welches Angebot gewählt wird.

**Eingabe- und Auswahlfelder, Sollwerte und Punkte (automatisch bewertet):**
- Nutzwert Angebot A: 7,1 (Toleranz ±0,005) → 3 P.
- Nutzwert Angebot B: 7,3 (Toleranz ±0,005) → 3 P.
- Gewählt wird: Angebot B → 2 P. (Folgefehler: Entscheidung zählt auch, wenn sie zu den eigenen Nutzwerten passt)

**Rechenweg (freiwillig):** wird nicht bewertet.

**Musterlösung:**
A: 6·0,4 + 8·0,3 + 7·0,2 + 9·0,1 = 2,4 + 2,4 + 1,4 + 0,9 = 7,1
B: 8·0,4 + 6·0,3 + 9·0,2 + 5·0,1 = 3,2 + 1,8 + 1,8 + 0,5 = 7,3
Gewählt wird Angebot B (höherer Nutzwert). Wer sich verrechnet, aber passend zu den eigenen Werten entscheidet, bekommt die Punkte für die Entscheidung trotzdem (Folgefehler).

### Teil 1c (6 Punkte)
**Aufgabentext:**
Das Elbkontor bestellt Angebot B: 12 Notebooks zu je 1.150,00 € netto. Der Händler gewährt 8 % Rabatt. Bei Zahlung innerhalb von 10 Tagen gewährt er zusätzlich 2 % Skonto auf den Rechnungsbetrag nach Rabatt. Es gilt 19 % Umsatzsteuer.
Berechnen Sie den Überweisungsbetrag bei Zahlung mit Skonto, auf den Cent gerundet. Geben Sie den Rechenweg an.

**Eingabefelder, Sollwerte und Punkte (automatisch bewertet):**
- Überweisungsbetrag: 14806,08 € (Toleranz ±0,01; erlaubte Einheiten: €, eur, euro) → 3 P.

**Erwartungshorizont Freitext (3 P. max.):**
- a (1 P.): Listenpreis 12 × 1.150 € = 13.800 €
- b (1 P.): Rabatt abgezogen: 13.800 € − 8 % = 12.696 €
- c (1 P.): Skonto und Umsatzsteuer richtig verrechnet (z. B. 12.442,08 € netto nach Skonto oder 15.108,24 € brutto vor Skonto)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
12 × 1.150,00 € = 13.800,00 €
− 8 % Rabatt (1.104,00 €) = 12.696,00 €
− 2 % Skonto (253,92 €) = 12.442,08 €
+ 19 % USt (2.364,00 €) = 14.806,08 €
Ungerundet 14.806,0752 €. Die Reihenfolge von Skonto und Umsatzsteuer ändert das Ergebnis nicht. Betrag (3 P.) und Rechenweg (3 P.) werden getrennt bewertet: Ein richtiger Betrag mit falschem Rechenweg ergibt 3 Punkte. Folgefehler im Rechenweg entscheidest du selbst anhand der Musterlösung.

### Teil 1d (4 Punkte)
**Aufgabentext:**
Die Geschäftsführung möchte die neuen Notebooks zwei Wochen früher als geplant im Einsatz haben. Erläutern Sie anhand des magischen Dreiecks, wie sich das auf die beiden anderen Größen auswirken kann.

**Erwartungshorizont Freitext (4 P. max.):**
- a (2 P.): Kosten steigen (z. B. mehr Personal, Überstunden, Expresslieferung)
- b (2 P.): Qualität/Leistung kann sinken (z. B. weniger Tests, weniger Umfang)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Im magischen Dreieck hängen Zeit, Kosten und Leistung/Qualität voneinander ab. Wird die Zeit verkürzt, steigen meist die Kosten (mehr Personal, Überstunden, Expresslieferung) und/oder es sinken Leistung bzw. Qualität (weniger Tests, kleinerer Umfang beim Rollout). Verneinte Aussagen („die Kosten steigen nicht“) erfüllen ein Kriterium nicht.

### Teil 1e (4 Punkte)
**Aufgabentext:**
Für das Projekt sollen ein Lastenheft und ein Pflichtenheft erstellt werden. Beschreiben Sie für beide Dokumente, wer es im Projekt Elbkontor 2027 erstellt und was es enthält.

**Erwartungshorizont Freitext (4 P. max.):**
- a (1 P.): Lastenheft: erstellt vom Auftraggeber (Elbkontor)
- b (1 P.): Lastenheft: enthält die Anforderungen, also WAS gewünscht ist
- c (1 P.): Pflichtenheft: erstellt vom Auftragnehmer (Kranich IT)
- d (1 P.): Pflichtenheft: beschreibt, WIE die Anforderungen umgesetzt werden
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Lastenheft: erstellt der Auftraggeber, hier das Elbkontor. Es beschreibt die Anforderungen, also was erreicht werden soll.
Pflichtenheft: erstellt der Auftragnehmer, hier Kranich IT, auf Basis des Lastenhefts. Es beschreibt, wie die Anforderungen umgesetzt werden. Die Rollen dürfen auch mit den Firmennamen angegeben werden. Vertauschte Rollen ergeben keine Punkte.

## Aufgabe 2: Netzwerk und Speicher (25 Punkte)
Das Lagernetz des Elbkontors wird neu aufgeteilt und um zentrale Speicher ergänzt.

### Teil 2a (10 Punkte)
**Aufgabentext:**
Das Netz 192.168.40.0/24 soll in vier gleich große Subnetze aufgeteilt werden. Ergänzen Sie die Angaben und die Tabelle für die beiden Subnetze mit den niedrigsten Netzadressen.

**Eingabefelder, Sollwerte und Punkte (automatisch bewertet):**
- Neue Subnetzmaske: 255.255.255.192 → 1 P.
- Nutzbare Hosts je Subnetz: 62 (Toleranz ±0; erlaubte Einheiten: hosts, host, adressen) → 1 P.
- Subnetz 1 / Netzadresse: 192.168.40.0 → 1 P.
- Subnetz 1 / Erster Host: 192.168.40.1 → 1 P.
- Subnetz 1 / Letzter Host: 192.168.40.62 → 1 P.
- Subnetz 1 / Broadcast: 192.168.40.63 → 1 P.
- Subnetz 2 / Netzadresse: 192.168.40.64 → 1 P.
- Subnetz 2 / Erster Host: 192.168.40.65 → 1 P.
- Subnetz 2 / Letzter Host: 192.168.40.126 → 1 P.
- Subnetz 2 / Broadcast: 192.168.40.127 → 1 P.

**Musterlösung:**
Vier Subnetze brauchen 2 zusätzliche Bits: /24 → /26, Maske 255.255.255.192. Jedes Subnetz hat 2⁶ = 64 Adressen, davon 62 nutzbar.
Subnetz 1: .0 / .1 / .62 / .63 · Subnetz 2: .64 / .65 / .126 / .127

### Teil 2b (5 Punkte)
**Aufgabentext:**
Jede Nacht werden 180 GB Daten über eine Leitung mit 500 Mbit/s auf einen Sicherungsserver übertragen. Erfahrungsgemäß wird die Leitung nur zu 80 % ausgelastet. Rechnen Sie mit Dezimalpräfixen (1 GB = 1.000 MB).
Berechnen Sie die Übertragungsdauer in Minuten. Geben Sie den Rechenweg an.

**Eingabefelder, Sollwerte und Punkte (automatisch bewertet):**
- Übertragungsdauer: 60 Minuten (Toleranz ±0,5; erlaubte Einheiten: min, minute, minuten) → 3 P.

**Erwartungshorizont Freitext (2 P. max.):**
- a (1 P.): Datenmenge in Bit: 180 GB × 8 = 1.440 Gbit (= 1.440.000 Mbit)
- b (1 P.): Effektive Rate 500 Mbit/s × 0,8 = 400 Mbit/s, Dauer 3.600 s
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
180 GB × 8 = 1.440 Gbit = 1.440.000 Mbit
500 Mbit/s × 0,8 = 400 Mbit/s
1.440.000 Mbit ÷ 400 Mbit/s = 3.600 s = 60 Minuten
Ergebnis (3 P.) und Rechenweg (2 P.) werden getrennt bewertet. Eine Angabe in einer anderen Einheit als Minuten (z. B. „60 Sekunden“) zählt im Ergebnisfeld nicht.

### Teil 2c (4 Punkte)
**Aufgabentext:**
Im Lager werden reine Layer-2-Switches und ein Router eingesetzt. Beschreiben Sie den Unterschied zwischen einem solchen Switch und einem Router. Gehen Sie dabei auf die OSI-Schicht und die verwendeten Adressen ein.

**Erwartungshorizont Freitext (4 P. max.):**
- a (1 P.): Switch: arbeitet auf OSI-Schicht 2 (Sicherungsschicht)
- b (1 P.): Switch: leitet anhand von MAC-Adressen weiter
- c (1 P.): Router: arbeitet auf OSI-Schicht 3 (Vermittlungsschicht)
- d (1 P.): Router: leitet anhand von IP-Adressen zwischen Netzen weiter
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Switch: OSI-Schicht 2, verbindet Geräte innerhalb eines Netzes und leitet Frames anhand der MAC-Adressen weiter.
Router: OSI-Schicht 3, verbindet unterschiedliche Netze und leitet Pakete anhand der IP-Adressen weiter.
Je ein Punkt für jede richtig zugeordnete Schicht und Adressart. Vertauschte Zuordnungen zählen nicht.

### Teil 2d (2 Punkte)
**Aufgabentext:**
Ein Drucker im Lager hat die IPv6-Adresse 2001:0db8:0000:0000:0000:00a1:0000:0001. Geben Sie die Adresse in der kürzesten zulässigen Schreibweise an.

**Eingabefelder, Sollwerte und Punkte (automatisch bewertet):**
- Gekürzte Adresse: 2001:db8::a1:0:1 → 2 P.

**Musterlösung:**
2001:db8::a1:0:1 — führende Nullen je Block entfallen, die längste Folge von Null-Blöcken wird einmal durch :: ersetzt.

### Teil 2e (4 Punkte)
**Aufgabentext:**
Bisher speichern die Mitarbeitenden Dateien auf den lokalen Festplatten ihrer Rechner. Künftig soll ein NAS eingesetzt werden. Nennen Sie zwei Vorteile eines NAS gegenüber der bisherigen Lösung.

**Erwartungshorizont Freitext (4 P. max., gewertet werden nur die ersten 2 Nennungen, je Nennung höchstens ein Kriterium):**
- a (2 P.): Zentrale Ablage, gemeinsamer Zugriff aus dem Netzwerk
- b (2 P.): Zentrale, einfachere Datensicherung
- c (2 P.): Zentrale Rechteverwaltung (wenn eingerichtet)
- d (2 P.): Höhere Ausfallsicherheit, wenn die Platten redundant (RAID) eingerichtet sind
- e (2 P.): Speicher je nach Gerät erweiterbar
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Zwei aus: zentrale Ablage mit gemeinsamem Zugriff · zentrale Datensicherung · zentrale Rechteverwaltung, wenn sie eingerichtet wird · höhere Ausfallsicherheit, wenn mehrere Platten redundant (RAID) laufen · je nach Gerät erweiterbare Kapazität. Bloße Eigenschaften wie „steht im Netzwerk“ oder „hat eine Kapazität“ sind keine Vorteile.

## Aufgabe 3: IT-Sicherheit, Datenschutz und KI (25 Punkte)
Das Elbkontor will Sicherheit und Datenschutz verbessern und einen KI-Chatbot einführen.

### Teil 3a (6 Punkte)
**Aufgabentext:**
Ordnen Sie jede Maßnahme dem Schutzziel zu, das sie vorrangig unterstützt.

**Eingabe- und Auswahlfelder, Sollwerte und Punkte (automatisch bewertet):**
- Festplatten der Notebooks werden verschlüsselt. / Schutzziel: Vertraulichkeit → 1 P.
- Updates werden vor der Installation per Hashwert mit dem Referenzwert verglichen, den der Hersteller über einen vertrauenswürdigen Weg veröffentlicht. / Schutzziel: Integrität → 1 P.
- Der Server hängt an einer USV. / Schutzziel: Verfügbarkeit → 1 P.
- Zugriffsrechte werden nach dem Need-to-know-Prinzip vergeben. / Schutzziel: Vertraulichkeit → 1 P.
- Das Lager erhält einen zweiten Internetanschluss eines anderen Anbieters. / Schutzziel: Verfügbarkeit → 1 P.
- Rechnungen werden digital signiert. / Schutzziel: Integrität → 1 P.

**Musterlösung:**
Verschlüsselung → Vertraulichkeit · Hashwert (Vergleich mit einem vertrauenswürdigen Referenzwert) → Integrität · USV → Verfügbarkeit · Need-to-know → Vertraulichkeit · zweiter Anschluss → Verfügbarkeit · digitale Signatur → Integrität (und Authentizität).

### Teil 3b (6 Punkte)
**Aufgabentext:**
Mehrere Mitarbeitende haben Phishing-Mails erhalten. Nennen Sie drei Merkmale, an denen man eine Phishing-Mail erkennen kann.

**Erwartungshorizont Freitext (6 P. max., gewertet werden nur die ersten 3 Nennungen, je Nennung höchstens ein Kriterium):**
- a (2 P.): Gefälschter oder abweichender Absender bzw. Domain
- b (2 P.): Zeitdruck oder Drohung (z. B. Kontosperrung)
- c (2 P.): Aufforderung zur Eingabe von Zugangs- oder Bankdaten
- d (2 P.): Verdächtige Links oder Anhänge (Linkziel weicht ab)
- e (2 P.): Unpersönliche Anrede
- f (2 P.): Auffällige Sprach- oder Rechtschreibfehler
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Drei aus: gefälschter oder leicht abgewandelter Absender · Zeitdruck oder Drohung · Aufforderung, Passwort oder Bankdaten einzugeben · Links, deren Ziel nicht zur angezeigten Adresse passt, oder unerwartete Anhänge · unpersönliche Anrede · auffällige Sprachfehler.
Das sind Indizien, keine Beweise: Auch eine sprachlich saubere Mail mit persönlicher Anrede kann Phishing sein. Ein bloßes Stichwort wie „Link“, „Anrede“ oder „Passwort“ ohne Auffälligkeit erfüllt kein Merkmal.

### Teil 3c (4 Punkte)
**Aufgabentext:**
Kreuzen Sie an, ob es sich um personenbezogene Daten im Sinne der DSGVO handelt.

**Eingabe- und Auswahlfelder, Sollwerte und Punkte (automatisch bewertet):**
- Personalnummer eines Lagermitarbeiters / Personenbezogen?: ja → 1 P.
- Durchschnittliche Lieferzeit aller Sendungen im März / Personenbezogen?: nein → 1 P.
- IP-Adresse, mit der sich eine Kundin im Portal angemeldet hat / Personenbezogen?: ja → 1 P.
- Kfz-Kennzeichen des Privatwagens eines Fahrers / Personenbezogen?: ja → 1 P.

**Musterlösung:**
Personenbezogen sind alle Angaben, die sich auf eine identifizierte oder identifizierbare Person beziehen (Art. 4 Nr. 1 DSGVO): Personalnummer ja, IP-Adresse ja: Das Portal kann sie über das Kundenkonto und den Zeitpunkt der Anmeldung der Kundin zuordnen, sie ist also identifizierbar (vgl. Art. 4 Nr. 1 DSGVO, auch bei dynamischer IP-Adresse, wenn eine Zuordnung mit vertretbarem Aufwand möglich ist). Kennzeichen ja. Die Durchschnittszeit aller Sendungen ist nein, sie lässt keinen Rückschluss auf eine Person zu.

### Teil 3d (3 Punkte)
**Aufgabentext:**
Der geplante KI-Chatbot beruht auf einem großen Sprachmodell. Erklären Sie, was man bei Sprachmodellen unter einer „Halluzination“ versteht.

**Erwartungshorizont Freitext (3 P. max.):**
- a (2 P.): Das Modell gibt falsche oder erfundene Inhalte aus
- b (1 P.): … die trotzdem überzeugend bzw. plausibel klingen (zählt nur zusammen mit a)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Eine Halluzination ist eine Ausgabe, die falsch oder erfunden ist (2 P.), aber überzeugend und plausibel formuliert wird (1 P.), etwa eine nicht existierende Quelle oder eine falsche Lieferzeit. Der zweite Punkt setzt den ersten voraus.
Zum Hintergrund (nicht gefragt, nicht bewertet): Das Modell erzeugt wahrscheinliche Wortfolgen und prüft dabei keine Fakten.

### Teil 3e (4 Punkte)
**Aufgabentext:**
Nennen Sie zwei Maßnahmen, mit denen das Elbkontor die Risiken des Chatbots begrenzen kann.

**Erwartungshorizont Freitext (4 P. max., gewertet werden nur die ersten 2 Nennungen, je Nennung höchstens ein Kriterium):**
- a (2 P.): Menschliche Kontrolle: Übergabe an Mitarbeitende, Freigabe kritischer Antworten
- b (2 P.): Antworten auf geprüfte eigene Wissensbasis beschränken
- c (2 P.): Transparenz: Chatbot als KI kennzeichnen, auf mögliche Fehler hinweisen
- d (2 P.): Datenschutz: keine unnötigen personenbezogenen Daten verarbeiten
- e (2 P.): Vor dem Start testen und im Betrieb überwachen
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Zwei aus: menschliche Kontrolle und Übergabe an Mitarbeitende · Antworten auf eine geprüfte Wissensbasis beschränken · Chatbot klar als KI kennzeichnen · keine unnötigen personenbezogenen Daten verarbeiten · vor dem Start testen und im Betrieb regelmäßig überwachen.
Gefragt ist eine konkrete Handlung mit Bezug zum Risiko. Gleichwertige Maßnahmen zählen ebenfalls. Bloße Nennungen wie „Datenbank“ oder „Mitarbeitende“ sind keine Maßnahme.

### Teil 3f (2 Punkte)
**Aufgabentext:**
Für den Zugang zum Kundenportal wird Zwei-Faktor-Authentifizierung eingeführt. Erläutern Sie das Prinzip.

**Erwartungshorizont Freitext (2 P. max.):**
- a (1 P.): Zwei Nachweise aus verschiedenen Kategorien werden kombiniert (gilt auch als erfüllt, wenn b erfüllt ist)
- b (1 P.): Kategorien: Wissen (Passwort, PIN), Besitz (Smartphone, Sicherheitsschlüssel), Inhärenz (Biometrie)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Bei der Anmeldung müssen zwei unabhängige Nachweise aus verschiedenen Kategorien erbracht werden, z. B. Wissen (Passwort, PIN) und Besitz (Code aus einer App, Sicherheitsschlüssel) oder Inhärenz (Fingerabdruck). Ein gestohlenes Passwort allein reicht dann nicht. Zwei Nachweise derselben Kategorie (z. B. PIN und zweites Passwort) sind keine Zwei-Faktor-Authentifizierung.

## Aufgabe 4: Prozesse, Programmierung und Qualität (25 Punkte)
Für das Kundenportal und die Retouren entstehen kleine Programme und Prozessbeschreibungen.

### Teil 4a (6 Punkte)
**Aufgabentext:**
Die Versandkosten werden mit folgender Funktion berechnet:

```
FUNKTION versandkosten(gewicht)
  WENN gewicht <= 2 DANN
    kosten ← 4,50
  SONST WENN gewicht <= 10 DANN
    kosten ← 7,90
  SONST
    zusatzKg ← AUFRUNDEN(gewicht − 10)
    kosten ← 7,90 + zusatzKg * 0,50
  ENDE WENN
  RÜCKGABE kosten
ENDE FUNKTION
```
Führen Sie einen Schreibtischtest durch und ergänzen Sie die Tabelle.

**Eingabefelder, Sollwerte und Punkte (automatisch bewertet):**
- 1,5 / Rückgabe kosten (€): 4,5 (Toleranz ±0,001) → 2 P.
- 10,0 / Rückgabe kosten (€): 7,9 (Toleranz ±0,001) → 2 P.
- 12,3 / zusatzKg: 3 (Toleranz ±0) → 1 P.
- 12,3 / Rückgabe kosten (€): 9,4 (Toleranz ±0,001) → 1 P.

**Musterlösung:**
1,5 kg → erster Zweig → 4,50 €. 10,0 kg → nicht ≤ 2, aber ≤ 10 → 7,90 € (Grenzwert). 12,3 kg → zusatzKg = AUFRUNDEN(2,3) = 3 → 7,90 + 3 · 0,50 = 9,40 €.

### Teil 4b (6 Punkte)
**Aufgabentext:**
Die Lager-Software liefert eine Liste von Messwerten. Fehlerhafte Messungen sind als negative Zahl oder 0 gespeichert.
Schreiben Sie in Pseudocode eine Funktion durchschnitt(werte), die den Durchschnitt aller positiven Werte zurückgibt. Enthält die Liste keinen positiven Wert, soll 0 zurückgegeben werden. Sie dürfen eine Schleife verwenden oder klar definierte Standardoperationen wie FILTER und MITTELWERT.

**Erwartungshorizont Freitext (6 P. max.):**
- a (2 P.): Alle Elemente werden durchlaufen (Schleife oder gleichwertige Operation wie FILTER)
- b (1 P.): Bedingung: nur Werte größer 0 werden berücksichtigt
- c (1 P.): Summe und Anzahl der positiven Werte werden gebildet (oder MITTELWERT über die gefilterten Werte)
- d (1 P.): Division Summe / Anzahl bzw. Mittelwert wird zurückgegeben
- e (1 P.): Fall „kein positiver Wert“ abgefangen (Division durch 0 vermieden)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**

```
FUNKTION durchschnitt(werte)
  summe ← 0
  anzahl ← 0
  FÜR JEDEN wert IN werte
    WENN wert > 0 DANN
      summe ← summe + wert
      anzahl ← anzahl + 1
    ENDE WENN
  ENDE FÜR
  WENN anzahl = 0 DANN
    RÜCKGABE 0
  ENDE WENN
  RÜCKGABE summe / anzahl
ENDE FUNKTION
```
Gleichwertig ist z. B.: gültig ← FILTER(werte, w ↦ w > 0), bei leerer Liste 0 liefern, sonst MITTELWERT(gültig). Andere Schreibweisen sind richtig, solange Durchlauf oder Filter, Bedingung, Summe und Anzahl (oder Mittelwert), Rückgabe und der Sonderfall enthalten sind. Eine falsch gebildete Summe kostet den Punkt für c.

### Teil 4c (5 Punkte)
**Aufgabentext:**
Der Retourenprozess ist als UML-Aktivitätsdiagramm modelliert. Ordnen Sie den markierten Elementen A bis E die richtige Bezeichnung zu.
[DIAGRAMM, siehe Beschreibung unten]

**Beschreibung des Diagramms (im Original als Grafik):** A = ausgefüllter Kreis oben → Pfeil zu B = Rechteck mit runden Ecken „Retoure prüfen“ → Pfeil zu C = Raute mit zwei Ausgängen, beschriftet [beschädigt] (links, zu Aktion „Gutschrift buchen“) und [in Ordnung] (rechts, zu Aktion „Ware einlagern“) → beide Aktionen führen in D = Raute mit zwei Eingängen und einem Ausgang → Pfeil zu E = Kreis mit innerem ausgefülltem Punkt. Auswahlmöglichkeiten je Element: Startknoten, Aktion, Verzweigung (Entscheidungsknoten), Zusammenführung, Gabelung (Fork), Synchronisation (Join), Aktivitätsende (Endknoten), Ablaufende.

**Eingabe- und Auswahlfelder, Sollwerte und Punkte (automatisch bewertet):**
- A / Bezeichnung: Startknoten → 1 P.
- B / Bezeichnung: Aktion → 1 P.
- C / Bezeichnung: Verzweigung (Entscheidungsknoten) → 1 P.
- D / Bezeichnung: Zusammenführung → 1 P.
- E / Bezeichnung: Aktivitätsende (Endknoten) → 1 P.

**Musterlösung:**
A Startknoten · B Aktion · C Verzweigung (Entscheidungsknoten, Bedingungen in eckigen Klammern) · D Zusammenführung · E Aktivitätsende (Endknoten, Kreis mit Punkt). Das Ablaufende wäre ein Kreis mit X. Gabelung und Synchronisation wären Balken für parallele Abläufe.

### Teil 4d (4 Punkte)
**Aufgabentext:**
Das Kundenportal zur Sendungsverfolgung soll barrierefrei werden. Nennen Sie zwei konkrete Maßnahmen für die Gestaltung der Webseite.

**Erwartungshorizont Freitext (4 P. max., gewertet werden nur die ersten 2 Nennungen, je Nennung höchstens ein Kriterium):**
- a (2 P.): Textalternativen für informative Bilder und Grafiken (dekorative Bilder entsprechend auszeichnen)
- b (2 P.): Ausreichender Farbkontrast, Information nicht nur über Farbe
- c (2 P.): Vollständig mit der Tastatur bedienbar
- d (2 P.): Schrift skalierbar, Zoom ohne Funktionsverlust
- e (2 P.): Saubere Struktur für Screenreader (Überschriften, Labels)
- f (2 P.): Leicht verständliche Sprache
- g (2 P.): Untertitel für Videos mit Ton, Textalternative (z. B. Transkript) für reine Audioinhalte
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Zwei aus: Textalternativen für informative Bilder (dekorative Bilder so auszeichnen, dass Screenreader sie überspringen) · ausreichender Kontrast und Information nicht nur über Farbe · vollständige Tastaturbedienung · skalierbare Schrift · klare Struktur für Screenreader (Überschriften, beschriftete Formularfelder) · verständliche Sprache · Untertitel für aufgezeichnete Videos mit Ton (WCAG 1.2.2), für reine Audioaufnahmen eine Textalternative wie ein Transkript (WCAG 1.2.1). Ein Transkript allein ersetzt bei Videos keine Untertitel.

### Teil 4e (4 Punkte)
**Aufgabentext:**
Das Portal wird vor dem Start getestet. Beschreiben Sie den Unterschied zwischen einem Black-Box-Test und einem White-Box-Test.

**Erwartungshorizont Freitext (4 P. max.):**
- a (2 P.): Black-Box: Testfälle werden aus der Spezifikation bzw. dem äußeren Verhalten abgeleitet, ohne die innere Struktur zu betrachten
- b (2 P.): White-Box: Testfälle werden aus der inneren Struktur abgeleitet (z. B. Anweisungen, Zweige, Pfade im Code)
Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.

**Musterlösung:**
Black-Box-Test: Die Testfälle werden aus der Spezifikation abgeleitet, also aus dem erwarteten äußeren Verhalten (Eingaben und Ausgaben). Die innere Struktur spielt dafür keine Rolle.
White-Box-Test: Die Testfälle werden aus der inneren Struktur abgeleitet, etwa so, dass alle Anweisungen oder Zweige mindestens einmal durchlaufen werden.
Maßgeblich ist die Grundlage, aus der die Testfälle abgeleitet werden, nicht, ob die testende Person den Code kennt (vgl. ISTQB-Lehrplan Foundation Level 4.0, Volltext hier nicht eingesehen). Vertauschte Zuordnungen ergeben keine Punkte.
