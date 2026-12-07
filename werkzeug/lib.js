// Gemeinsame Hilfen für die Tests. Alle Tests laden die echte ap1-simulator.html
// direkt als Datei (file://) und schlagen mit Exitcode 1 fehl, sobald eine
// Erwartung nicht erfüllt ist.
const path = require('path');
const fs = require('fs');
const DATEI = 'file://' + path.resolve(__dirname, '..', 'ap1-simulator.html');

function pruefer(name) {
  let fehler = 0, n = 0;
  return {
    ok(bed, text) { n++; if (!bed) fehler++; console.log(`${bed ? 'OK    ' : 'FEHLER'} ${text}`); },
    gleich(ist, soll, text) { this.ok(JSON.stringify(ist) === JSON.stringify(soll), `${text} (ist ${JSON.stringify(ist)}, soll ${JSON.stringify(soll)})`); },
    ende() { console.log(`\n${name}: ${n - fehler} von ${n} Prüfungen bestanden.`); process.exitCode = fehler ? 1 : 0; return fehler; },
  };
}

function csv(t) {
  const rows = []; let r = [], f = '', q = false;
  t = t.replace(/^﻿/, '');
  for (let i = 0; i < t.length; i++) {
    const c = t[i];
    if (q) { if (c === '"' && t[i + 1] === '"') { f += '"'; i++; } else if (c === '"') q = false; else f += c; }
    else if (c === '"') q = true;
    else if (c === ',') { r.push(f); f = ''; }
    else if (c === '\n') { r.push(f); rows.push(r); r = []; f = ''; }
    else if (c !== '\r') f += c;
  }
  if (f || r.length) { r.push(f); rows.push(r); }
  const kopf = rows.shift();
  return rows.map(z => Object.fromEntries(kopf.map((k, i) => [k, z[i]])));
}

// Musterabgabe: soll 100 von 100 Punkten ergeben, ohne offene Punkte.
const MUSTER = {
  nwA: '7,1', nwB: '7,30', wahl: 'Angebot B', betrag: '14.806,08 €', t1c: '12 x 1150 = 13800, -8% = 12696, -2% = 12442,08, +19% = 14806,08',
  t1a: '- einmalig\n- klare Zielvorgabe\n- zeitlich begrenzt',
  t1d: 'Die Kosten steigen, weil mehr Personal nötig ist. Außerdem kann die Qualität sinken, weil weniger getestet wird.',
  t1e: 'Das Lastenheft wird vom Auftraggeber erstellt und enthält die Anforderungen. Das Pflichtenheft erstellt der Auftragnehmer, es beschreibt wie die Umsetzung erfolgt.',
  maske: '255.255.255.192', hosts: '62', s1n: '192.168.40.0', s1e: '192.168.40.1', s1l: '192.168.40.62', s1b: '192.168.40.63', s2n: '192.168.40.64', s2e: '192.168.40.65', s2l: '192.168.40.126', s2b: '192.168.40.127',
  dauer: '60', t2b: '180*8=1440 Gbit; 500*0,8=400 Mbit/s; 1440000/400=3600s',
  t2c: 'Ein Switch arbeitet auf Schicht 2 und nutzt MAC-Adressen. Ein Router arbeitet auf Schicht 3 und leitet nach IP-Adressen zwischen Netzen weiter.',
  ipv6: '2001:DB8::A1:0:1', t2e: 'zentrale Datenhaltung für alle\nzentrales Backup',
  z1: 'Vertraulichkeit', z2: 'Integrität', z3: 'Verfügbarkeit', z4: 'Vertraulichkeit', z5: 'Verfügbarkeit', z6: 'Integrität',
  t3b: 'Absender ist gefälscht\nZeitdruck\nAufforderung das Passwort einzugeben', p1: 'ja', p2: 'nein', p3: 'ja', p4: 'ja',
  t3d: 'Das Modell erfindet falsche Fakten, die aber plausibel klingen.', t3e: 'Ein Mensch prüft kritische Antworten. Der Bot wird als KI gekennzeichnet.',
  t3f: 'Man braucht zwei verschiedene Faktoren, z.B. Passwort (Wissen) und Smartphone (Besitz).',
  k1: '4,50', k2: '7,90', zk3: '3', k3: '9,40',
  t4b: 'FUNKTION durchschnitt(werte)\n summe <- 0\n anzahl <- 0\n FÜR JEDEN w IN werte\n  WENN w > 0 DANN\n   summe <- summe + w\n   anzahl <- anzahl + 1\n WENN anzahl = 0 DANN RÜCKGABE 0\n RÜCKGABE summe / anzahl',
  uA: 'Startknoten', uB: 'Aktion', uC: 'Verzweigung (Entscheidungsknoten)', uD: 'Zusammenführung', uE: 'Aktivitätsende (Endknoten)',
  t4d: 'Alternativtexte für Bilder\nguter Kontrast',
  t4e: 'Black-Box: Testfälle aus der Spezifikation, nur Ein- und Ausgaben. White-Box: Testfälle aus dem Quellcode, alle Zweige.',
};

async function seite(browser, opts = {}) {
  const ctx = await browser.newContext(opts);
  const pg = await ctx.newPage();
  pg.setDefaultTimeout(15000);
  const fehler = [], extern = [];
  pg.on('pageerror', e => fehler.push(e.message));
  pg.on('console', m => { if (m.type() === 'error') fehler.push(m.text()); });
  await ctx.route('**/*', r => { const u = r.request().url(); if (!u.startsWith('file:') && !u.startsWith('data:') && !u.startsWith('blob:')) { extern.push(u); return r.abort(); } return r.continue(); });
  await pg.goto(DATEI, { waitUntil: 'load' });
  await pg.waitForFunction(() => window.AP1 && document.querySelector('#btnStart'));
  return { ctx, pg, fehler, extern };
}

module.exports = { DATEI, pruefer, csv, MUSTER, seite, fs, path };
