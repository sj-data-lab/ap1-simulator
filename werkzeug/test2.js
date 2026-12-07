// Freitext-Bewertung gegen den Abnahmekatalog werkzeug/proben.csv.
// art=exakt: automatische Punkte müssen genau stimmen.
// art=manuell: automatisch höchstens die Sollpunkte; der Rest muss als „offen“ zur
// manuellen Entscheidung angezeigt werden.
// Aufruf: node werkzeug/test2.js
const { chromium } = require('playwright');
const { pruefer, csv, seite, fs, path } = require('./lib');

(async () => {
  const P = pruefer('test2.js (Freitext-Proben)');
  const proben = csv(fs.readFileSync(path.join(__dirname, 'proben.csv'), 'utf8'));
  const b = await chromium.launch();
  const { pg, fehler } = await seite(b);
  const erg = await pg.evaluate((proben) => {
    const A = window.AP1; const T = Object.fromEntries(A.SAETZE[0].aufgaben.flatMap(a => a.teile).map(t => [t.id, t]));
    return proben.map(p => { const S = A.S(); S.ov = {}; S.ki = [];
      S.a = p.eingabe.trim().startsWith('{') ? JSON.parse(p.eingabe) : { ['t' + p.teil]: p.eingabe };
      const g = A.gradeTeil(T[p.teil]);
      return { pts: g.pts, offen: g.offenPts, ja: g.aspekte.filter(a => a.st === 'ja').map(a => a.a.id).join(','), offenA: g.aspekte.filter(a => a.st === 'offen').map(a => a.a.id).join(',') }; });
  }, proben);
  proben.forEach((p, i) => {
    const e = erg[i], soll = Number(p.erwartete_punkte);
    const kurz = p.eingabe.replace(/\s+/g, ' ').slice(0, 60);
    if (p.art === 'exakt') P.ok(e.pts === soll, `${p.teil} exakt ${e.pts}/${soll} [ja ${e.ja || '–'}] „${kurz}“`);
    else P.ok(e.pts <= soll && soll <= e.pts + e.offen && e.offen > 0, `${p.teil} manuell: automatisch ${e.pts}, offen ${e.offen}, Soll ${soll} „${kurz}“`);
  });
  P.gleich(fehler, [], 'keine Skriptfehler');
  await b.close();
  P.ende();
})().catch(e => { console.error(e); process.exit(1); });
