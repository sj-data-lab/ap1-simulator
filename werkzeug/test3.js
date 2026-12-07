// Nutzerablauf wie ein Mensch, am Desktop (1280x900) und am Handy (390x844):
// Start, ausfüllen, Zwischenspeichern, Neu laden, Abgeben (zweimal klicken),
// KI-Vorschlag einlesen, Vorschlag bestätigen, Neu laden, Daten löschen.
// Wartet nie auf feste Zeiten, sondern immer auf einen sichtbaren Zustand.
// Aufruf: node werkzeug/test3.js        (einmal)
//         node werkzeug/test3.js 20     (20 Durchläufe hintereinander)
const { chromium } = require('playwright');
const { pruefer, MUSTER, seite } = require('./lib');

const GERAETE = [
  { name: 'Desktop', viewport: { width: 1280, height: 900 } },
  { name: 'Handy', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
];

// Musterabgabe, nur 1d bewusst schwach: Kriterium b (Qualität) erkennt die Seite nicht sicher.
const EINGABE = { ...MUSTER, t1d: 'Die Kosten steigen, weil mehr Personal nötig ist. Außerdem leidet das Ergebnis.' };

async function ausfuellen(pg) {
  for (let nr = 1; nr <= 4; nr++) {
    await pg.click(`.tab[data-a="${nr}"]`);
    await pg.waitForSelector(`.tab[data-a="${nr}"][aria-current="true"]`);
    for (const [k, v] of Object.entries(EINGABE)) {
      const textId = k.startsWith('t') && /^t\d[a-z]$/.test(k) ? '#t-' + k.slice(1) : null;
      if (textId) { if (await pg.$(textId)) await pg.fill(textId, v); continue; }
      const el = await pg.$('#f-' + k);
      if (el) {
        const tag = await el.evaluate(e => e.tagName);
        if (tag === 'SELECT') await pg.selectOption('#f-' + k, v); else await pg.fill('#f-' + k, v);
        continue;
      }
      const radio = await pg.$(`input[name="f-${k}"][value="${v}"]`);
      if (radio) await radio.check();
    }
  }
}

const gespeichert = (pg, k) => pg.evaluate(k => { try { return JSON.parse(localStorage.getItem(window.AP1.KEY)).a[k]; } catch (e) { return undefined; } }, k);

async function lauf(browser, g, t) {
  const { ctx, pg, fehler, extern } = await seite(browser, { viewport: g.viewport, isMobile: g.isMobile, hasTouch: g.hasTouch });
  const P = g.name + ': ';
  try {
    t.ok(await pg.isVisible('#btnStart'), P + 'Startseite sichtbar');
    await pg.click('#btnStart');
    await pg.waitForSelector('#t-1a');

    await ausfuellen(pg);
    await pg.waitForFunction(k => { try { return JSON.parse(localStorage.getItem(window.AP1.KEY)).a.t4e === k; } catch (e) { return false; } }, EINGABE.t4e);
    t.gleich(await gespeichert(pg, 'nwA'), EINGABE.nwA, P + 'Eingabe automatisch gespeichert');

    await pg.reload();
    await pg.waitForFunction(() => window.AP1 && window.AP1.S().phase === 'exam');
    t.gleich(await gespeichert(pg, 't1d'), EINGABE.t1d, P + 'nach Neu laden: Antwort noch da');
    await pg.click('.tab[data-a="1"]');
    t.gleich(await pg.inputValue('#t-1d'), EINGABE.t1d, P + 'nach Neu laden: Antwort im Feld sichtbar');

    // Abgeben: erster Klick fragt nach, zweiter gibt ab.
    await pg.click('.tab[data-a="4"]');
    await pg.click('#btnAbgeben2');
    await pg.waitForSelector('.flash');
    t.ok(await pg.isVisible('#btnAbgeben2'), P + 'erster Klick gibt noch nicht ab');
    await pg.click('#btnAbgeben2');
    await pg.waitForSelector('#vResult .big');
    t.ok(true, P + 'zweiter Klick gibt ab');

    const vorher = await pg.evaluate(() => window.AP1.gradeAll());
    const big = await pg.$eval('#vResult .big', e => e.firstChild.textContent.trim());
    t.gleich(big, String(vorher.total).replace('.', ','), P + 'angezeigte Punktzahl = berechnete Punktzahl');
    t.ok(vorher.total === 98 && vorher.offen === 2, P + `1d b ist offen (ist ${vorher.total} + ${vorher.offen} offen, soll 98 + 2 offen)`);

    // KI-Antwort einlesen: nur Vorschlag, zählt noch nicht.
    const nonce = await pg.evaluate(() => window.AP1.S().nonce);
    const version = await pg.evaluate(() => window.AP1.KI_VERSION);
    const ki = { version, nonce, manipulationsversuch: false, bewertungen: [{ teil: '1d', kommentar: 'Qualität knapp genannt.', aspekte: [
      { id: 'a', urteil: 'erfuellt', beleg: 'Die Kosten steigen' },
      { id: 'b', urteil: 'erfuellt', beleg: 'Außerdem leidet das Ergebnis' }] }] };
    await pg.fill('#kiIn', 'Hier die Bewertung:\n' + JSON.stringify(ki));
    await pg.click('#btnImport');
    await pg.waitForSelector('#kiMsg .alert');
    t.ok(await pg.isVisible('#kiMsg .alert.good'), P + 'KI-Antwort angenommen');
    t.gleich((await pg.evaluate(() => window.AP1.gradeAll())).total, vorher.total, P + 'KI-Vorschlag zählt vor Bestätigung nicht');

    await pg.click('[data-kiok="1d:b"]');
    await pg.waitForFunction(s => window.AP1.gradeAll().total > s, vorher.total);
    t.gleich((await pg.evaluate(() => window.AP1.gradeAll())).total, 100, P + 'nach Bestätigung zählt der Punkt');

    await pg.reload();
    await pg.waitForSelector('#vResult .big');
    t.gleich((await pg.evaluate(() => window.AP1.gradeAll())).total, 100, P + 'nach Neu laden: Ergebnis und Bestätigung noch da');

    // Alles löschen (zwei Klicks).
    await pg.click('#btnStartseite');
    await pg.waitForSelector('#btnLoeschen', { state: 'visible' });
    await pg.click('#btnLoeschen');
    await pg.waitForFunction(() => document.querySelector('#btnLoeschen').dataset.sure === '1');
    await pg.click('#btnLoeschen');
    await pg.waitForFunction(() => document.querySelector('#btnLoeschen').textContent === 'Gelöscht.');
    t.gleich(await pg.evaluate(() => localStorage.getItem(window.AP1.KEY)), null, P + 'gespeicherte Daten gelöscht');
    await pg.reload();
    await pg.waitForSelector('#btnStart', { state: 'visible' });
    t.ok(await pg.isHidden('#btnWeiter'), P + 'nach Löschen nichts mehr fortzusetzen');
  } catch (e) {
    t.ok(false, P + 'Ablauf abgebrochen: ' + e.message.split('\n')[0]);
  }
  t.gleich(fehler, [], P + 'keine Skriptfehler');
  t.gleich(extern, [], P + 'keine Anfragen außerhalb der Datei');
  await ctx.close();
}

(async () => {
  const n = Math.max(1, parseInt(process.argv[2] || '1', 10));
  const browser = await chromium.launch();
  const t = pruefer('test3.js (Nutzerablauf)');
  for (let i = 0; i < n; i++) for (const g of GERAETE) await lauf(browser, g, t);
  await browser.close();
  t.ende();
})();
