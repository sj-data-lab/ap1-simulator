// Erzeugt pruefpaket-satz1.md im Hauptordner: Prüfauftrag (werkzeug/paket_kopf.md)
// plus Satz 1 mit Aufgaben, Sollwerten, Bewertungsregeln und Musterlösungen,
// direkt aus ap1-simulator.html. Nach jeder Änderung an Aufgaben neu ausführen:
//   node werkzeug/export.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { DATEI } = require('./lib');

(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage();
  await pg.goto(DATEI);
  const md = await pg.evaluate(() => {
    const st = window.AP1.SAETZE[0];
    const ent = s => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
    const strip0 = h => ent(String(h).replace(/<tr>/g, '\n').replace(/<\/t[dh]>/g, ' | ').replace(/<br\s*\/?>/g, '\n').replace(/<\/p>/g, '\n').replace(/<li>/g, '\n- ').replace(/<[^>]+>/g, '')).replace(/[ \t]+/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
    const strip = h => { const cb = []; let r = String(h || '').replace(/<svg[\s\S]*?<\/svg>/g, '[DIAGRAMM, siehe Beschreibung unten]').replace(/<pre[^>]*>([\s\S]*?)<\/pre>/g, (m, c) => { cb.push(ent(c)); return '@@CB' + (cb.length - 1) + '@@'; }); r = strip0(r); return r.replace(/@@CB(\d+)@@/g, (m, i) => '\n```\n' + cb[i] + '\n```\n'); };
    const komma = x => String(x).replace('.', ',');
    const fv = f => {
      if (f.typ === 'zahl') return komma(f.soll) + (f.einheit ? ' ' + f.einheit : '') + ` (Toleranz ±${komma(f.tol)}${f.einheiten ? '; erlaubte Einheiten: ' + f.einheiten.join(', ') : ''}${f.punkt3 === 'dezimal' ? '; ein einzelner Punkt gilt hier als Dezimalpunkt' : ''})`;
      if (f.typ === 'text') return f.alts.join(' oder ');
      return f.soll;
    };
    let o = `# Prüfungs${st.name.replace(/^Satz/, 'satz')}\n\n## Ausgangssituation\n${strip(st.situation)}\n`;
    for (const a of st.aufgaben) {
      o += `\n## Aufgabe ${a.nr}: ${a.titel} (${a.teile.reduce((s, t) => s + t.p, 0)} Punkte)\n${a.intro}\n`;
      for (const t of a.teile) {
        o += `\n### Teil ${t.id} (${t.p} Punkte)\n**Aufgabentext:**\n${strip(t.frage)}\n`;
        if (t.id === '4c') o += `\n**Beschreibung des Diagramms (im Original als Grafik):** A = ausgefüllter Kreis oben → Pfeil zu B = Rechteck mit runden Ecken „Retoure prüfen“ → Pfeil zu C = Raute mit zwei Ausgängen, beschriftet [beschädigt] (links, zu Aktion „Gutschrift buchen“) und [in Ordnung] (rechts, zu Aktion „Ware einlagern“) → beide Aktionen führen in D = Raute mit zwei Eingängen und einem Ausgang → Pfeil zu E = Kreis mit innerem ausgefülltem Punkt. Auswahlmöglichkeiten je Element: ${t.tabelle.zeilen[0][1].optionen.filter(Boolean).join(', ')}.\n`;
        const fs = [...(t.felder || [])];
        if (t.tabelle) for (const z of t.tabelle.zeilen) for (const c of z) if (c && c.f) fs.push({ ...c, id: c.f, label: (typeof z[0] === 'string' ? z[0] : '') + ' / ' + t.tabelle.kopf[z.indexOf(c)] });
        if (fs.length) {
          const art = fs.some(f => f.typ === 'select' || f.typ === 'janein') ? 'Eingabe- und Auswahlfelder' : 'Eingabefelder';
          o += `\n**${art}, Sollwerte und Punkte (automatisch bewertet):**\n`;
          for (const f of fs) o += `- ${f.label || f.id}: ${fv(f)} → ${f.p} P.${f.folge ? ' (Folgefehler: Entscheidung zählt auch, wenn sie zu den eigenen Nutzwerten passt)' : ''}\n`;
        }
        if (t.text && t.text.p > 0) {
          o += `\n**Erwartungshorizont Freitext (${t.text.p} P. max.${t.text.nennen ? `, gewertet werden nur die ersten ${t.text.nennen} Nennungen, je Nennung höchstens ein Kriterium` : ''}):**\n`;
          for (const x of t.text.aspekte) o += `- ${x.id} (${x.p} P.): ${x.t}${x.requires ? ` (zählt nur zusammen mit ${x.requires})` : ''}${x.oderWenn ? ` (gilt auch als erfüllt, wenn ${x.oderWenn} erfüllt ist)` : ''}\n`;
          o += `Erkennt die Seite ein Kriterium nicht sicher, steht es auf „offen“ und der Prüfling entscheidet selbst.\n`;
        } else if (t.text && t.text.label) {
          o += `\n**${t.text.label}:** wird nicht bewertet.\n`;
        }
        o += `\n**Musterlösung:**\n${strip(t.muster || (t.text && t.text.muster))}\n`;
      }
    }
    return o;
  });
  await b.close();
  const kopf = fs.readFileSync(path.join(__dirname, 'paket_kopf.md'), 'utf8');
  const ziel = path.join(__dirname, '..', 'pruefpaket-satz1.md');
  fs.writeFileSync(ziel, kopf + '\n' + md);
  console.log('geschrieben:', ziel);
})();
