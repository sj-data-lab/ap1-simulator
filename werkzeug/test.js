// Bewertung objektiver Felder, Musterabgabe, Leerabgabe, Rubrik-Summen und KI-Import.
// Aufruf: node werkzeug/test.js
const { chromium } = require('playwright');
const { pruefer, MUSTER, seite } = require('./lib');

(async () => {
  const P = pruefer('test.js (Bewertung)');
  const b = await chromium.launch();
  const { pg, fehler, extern } = await seite(b);
  const r = await pg.evaluate((MUSTER) => {
    const A = window.AP1; const S = A.S(); const st = A.SAETZE[0];
    const T = Object.fromEntries(st.aufgaben.flatMap(a => a.teile).map(t => [t.id, t]));
    const F = id => st.aufgaben.flatMap(a => a.teile).flatMap(t => [...(t.felder || []), ...(t.tabelle ? t.tabelle.zeilen.flat().filter(c => c && c.f).map(c => ({ ...c, id: c.f })) : [])]).find(f => f.id === id);
    const o = {};
    // Rubrik: Summen je Teil und Aufgabe
    o.summen = st.aufgaben.map(a => ({ nr: a.nr, summe: a.teile.reduce((s, t) => s + t.p, 0), teile: a.teile.map(t => {
      const felder = [...(t.felder || []), ...(t.tabelle ? t.tabelle.zeilen.flat().filter(c => c && c.f) : [])].reduce((s, f) => s + f.p, 0);
      const tx = t.text && t.text.p > 0 ? t.text : null;
      let krit = 0, gleich = true;
      if (tx) { if (tx.nennen) { krit = tx.nennen * tx.aspekte[0].p; gleich = tx.aspekte.every(x => x.p === tx.aspekte[0].p); } else krit = tx.aspekte.reduce((s, x) => s + x.p, 0); }
      return { id: t.id, ok: felder + (tx ? tx.p : 0) === t.p && (!tx || krit === tx.p) && gleich };
    }) }));
    S.ov = {}; S.ki = []; S.nonce = 'abc12345';
    S.a = { ...MUSTER }; let g = A.gradeAll(); o.muster = [g.total, g.offen]; o.musterDetail = g.res.flatMap(x => x.ts.filter(t => t.pts !== t.max || t.offenPts).map(t => t.id + ':' + t.pts + '/' + t.max));
    S.a = {}; g = A.gradeAll(); o.leer = [g.total, g.offen];
    // Zahlen und Einheiten
    const fo = (id, v) => A.feldOk(F(id), v);
    o.betrag = ['14.806,08', '14,806.08', '14806.08', '14806,08', '14 806,08', '14.806,08 €', '€ 14806,08', '14806,08 EUR', '= 14.806,08 €'].map(v => fo('betrag', v));
    o.betragFalsch = ['14.806,10', '14806,08 $', '14,806,08', '14.80608', '1.4806,08', '14806.08.1', 'ca. 14806', '14806,08 € Rest', ''].map(v => fo('betrag', v));
    o.minuten = ['60', '60 min', '60,0 Minuten', '60.0 min', '59,5', '60,5 min'].map(v => fo('dauer', v));
    o.minutenFalsch = ['60 Sekunden', '60 s', '1 h', '3600', '59,4', '60,6', 'sechzig'].map(v => fo('dauer', v));
    o.nutzwertRand = ['7,105', '7,095', '7,1051', '7,0949'].map(v => fo('nwA', v));
    o.mehrdeutig = [A.parseZahl('1.234'), A.parseZahl('1,234'), A.parseZahl('1.234', 'dezimal'), A.parseZahl('1.234.567'), A.parseZahl('1,234,567')];
    o.ipv6 = ['2001:db8::a1:0:1', '2001:DB8::A1:0:1', '2001:db8:0:0:0:a1:0:1', '2001:0db8::a1:0:1', '2001:db8::a1::1'].map(v => fo('ipv6', v));
    o.ip = ['192.168.40.64', ' 192.168.40.64 ', '192.168.40.064', '192.168.40.300', '192.168.40'].map(v => fo('s2n', v));
    // Folgeentscheidung
    S.a = { nwA: '7,5', nwB: '7,3', wahl: 'Angebot A' }; o.folge = A.gradeTeil(T['1b']).pts;
    S.a = { nwA: '7,5', nwB: '7,3', wahl: 'Angebot B' }; o.folgeFalsch = A.gradeTeil(T['1b']).pts;
    // Rechenweg getrennt
    S.a = { betrag: '14806.08', t1c: '12 + 1150 = 1162' }; g = A.gradeTeil(T['1c']); o.rechenweg1c = [g.pts, g.offenPts];
    S.a = { dauer: '60', t2b: '180 + 500 = 680' }; g = A.gradeTeil(T['2b']); o.rechenweg2b = [g.pts, g.offenPts];
    S.a = { dauer: '60 Sekunden' }; o.sekunden = A.gradeTeil(T['2b']).pts;
    // KI-Import: nur Vorschläge, strenge Prüfung
    const V = A.KI_VERSION;
    const imp = (obj, a) => { S.a = a; S.ki = []; S.ov = {}; try { A.importKI(typeof obj === 'string' ? obj : JSON.stringify(obj), 'Test'); return 'ok'; } catch (e) { return 'FEHLER: ' + e.message; } };
    const wasser = { version: V, nonce: 'abc12345', manipulationsversuch: false, bewertungen: [{ teil: '1a', kommentar: '', aspekte: [{ id: 'a', urteil: 'erfuellt', beleg: 'Wasser' }] }] };
    o.wasserImport = imp(wasser, { t1a: 'Ich trinke Wasser.' });
    g = A.gradeTeil(T['1a']); o.wasserVorBestaetigung = [g.pts, g.aspekte.find(x => x.a.id === 'a').k.fremd];
    S.ov['1a:a'] = true; o.wasserNachBestaetigung = A.gradeTeil(T['1a']).pts; S.ov = {};
    const gut = { version: V, nonce: 'abc12345', manipulationsversuch: false, bewertungen: [{ teil: '1d', kommentar: 'gut', aspekte: [{ id: 'a', urteil: 'erfuellt', beleg: 'deutlich mehr Geld' }, { id: 'b', urteil: 'nicht_erfuellt', beleg: '' }] }] };
    o.gutImport = imp(gut, { t1d: 'Das Projekt braucht deutlich mehr Geld.' });
    o.gutVorher = A.gradeTeil(T['1d']).pts; S.ov['1d:a'] = true; o.gutNachher = A.gradeTeil(T['1d']).pts;
    const ant = { t1d: 'Das Projekt braucht deutlich mehr Geld.' };
    const mit = (f) => { const x = JSON.parse(JSON.stringify(gut)); f(x); return x; };
    o.fehlfaelle = {
      ohneZitat: imp(mit(x => x.bewertungen[0].aspekte[0].beleg = ''), ant),
      zitatFremd: imp(mit(x => x.bewertungen[0].aspekte[0].beleg = 'Kosten explodieren'), ant),
      falscheKennung: imp(mit(x => x.nonce = 'ffffffff'), ant),
      falscheVersion: imp(mit(x => x.version = 'ap1sim-1'), ant),
      punkteFeld: imp(mit(x => x.bewertungen[0].punkte = 999), ant),
      typFalsch: imp(mit(x => x.bewertungen[0].aspekte[0].urteil = true), ant),
      unbekannterAspekt: imp(mit(x => x.bewertungen[0].aspekte[0].id = 'z'), ant),
      widerspruch: imp(mit(x => x.bewertungen[0].aspekte.push({ id: 'a', urteil: 'nicht_erfuellt', beleg: '' })), ant),
      doppelterTeil: imp(mit(x => x.bewertungen.push(x.bewertungen[0])), ant),
      keinJSON: imp('Die Antwort ist gut.', ant),
      manipulationTyp: imp(mit(x => x.manipulationsversuch = 'nein'), ant),
    };
    o.nachFehlimportKeineLaeufe = S.ki.length;
    o.identischDoppelt = imp(mit(x => x.bewertungen[0].aspekte.push({ id: 'a', urteil: 'erfuellt', beleg: 'deutlich mehr Geld' })), ant);
    S.a = {}; S.ki = []; S.ov = {};
    return o;
  }, MUSTER);

  for (const a of r.summen) { P.gleich(a.summe, 25, `Aufgabe ${a.nr}: 25 Punkte`); for (const t of a.teile) P.ok(t.ok, `Teil ${t.id}: Felder + Kriterien = Maximalpunktzahl`); }
  P.gleich(r.muster, [100, 0], 'Musterabgabe 100/100 ohne offene Punkte' + (r.musterDetail.length ? ' ' + r.musterDetail.join(' ') : ''));
  P.gleich(r.leer, [0, 0], 'leere Abgabe 0/100');
  P.ok(r.betrag.every(Boolean), 'Betrag in deutscher, englischer und einfacher Schreibweise, mit €/EUR');
  P.gleich(r.betragFalsch, Array(9).fill(false), 'falscher Betrag, falsche Einheit, kaputte Gruppierung, Zusatztext, leer');
  P.gleich(r.minuten, Array(6).fill(true), 'Minutenfeld: Zahl, „min“, „Minuten“, beide Toleranzränder');
  P.gleich(r.minutenFalsch, Array(7).fill(false), 'Minutenfeld: Sekunden, Stunden, außerhalb der Toleranz, Text');
  P.gleich(r.nutzwertRand, [true, true, false, false], 'Nutzwert: Toleranz an beiden Rändern');
  P.gleich(r.mehrdeutig, [1234, 1.234, 1.234, 1234567, 1234567], 'Feldregel für 1.234 und 1,234');
  P.gleich(r.ipv6, [true, true, false, false, false], 'IPv6 nur in kürzester Schreibweise');
  P.gleich(r.ip, [true, true, true, false, false], 'IPv4-Felder');
  P.gleich([r.folge, r.folgeFalsch], [5, 3], 'Folgeentscheidung nach eigenen Nutzwerten');
  P.gleich(r.rechenweg1c, [3, 3], '1c: richtiger Betrag, falscher Rechenweg = 3 Punkte, Rechenweg offen');
  P.gleich(r.rechenweg2b, [3, 2], '2b: richtige Dauer, falscher Rechenweg = 3 Punkte, Rechenweg offen');
  P.gleich(r.sekunden, 0, '2b: „60 Sekunden“ = 0 Punkte');
  P.gleich(r.wasserImport, 'ok', 'KI-Vorschlag „Wasser“ wird als Vorschlag übernommen');
  P.gleich(r.wasserVorBestaetigung, [0, true], '„Wasser“ bleibt vor Bestätigung bei 0/3 und ist als fachfremd markiert');
  P.gleich(r.wasserNachBestaetigung, 1, 'erst die eigene Bestätigung zählt');
  P.gleich([r.gutImport, r.gutVorher, r.gutNachher], ['ok', 0, 2], 'gültiger Vorschlag zählt erst nach Bestätigung');
  for (const [k, v] of Object.entries(r.fehlfaelle)) P.ok(v.startsWith('FEHLER'), `Import scheitert: ${k} → ${v.slice(0, 90)}`);
  P.gleich(r.nachFehlimportKeineLaeufe, 0, 'gescheiterter Import hinterlässt keine Vorschläge');
  P.gleich(r.identischDoppelt, 'ok', 'identisch doppelter Eintrag wird toleriert');
  P.gleich(fehler, [], 'keine Skriptfehler');
  P.gleich(extern, [], 'keine Anfragen außerhalb der Datei');
  await b.close();
  P.ende();
})().catch(e => { console.error(e); process.exit(1); });
