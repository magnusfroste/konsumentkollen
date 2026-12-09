#!/usr/bin/env node
/* verify.cjs – kontrollerar Jämförprisets data, röst, räkning och regler. Kör: node verify.cjs */
const fs = require("fs");
const path = require("path");
global.window = {};
require("./public/data.js");
const D = window.JAMFOR;
const app = fs.readFileSync(path.join(__dirname, "public/app.js"), "utf8");
const html = fs.readFileSync(path.join(__dirname, "public/index.html"), "utf8");
const css = fs.readFileSync(path.join(__dirname, "public/styles.css"), "utf8");
let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(Array.isArray(D.UPPGIFTER) && D.UPPGIFTER.length === 15, "ska vara 15 uppgifter");
ok(D.NIVÅER.length === 3, "ska vara 3 nivåer");
for (let n = 0; n < 3; n++) {
  const i = D.UPPGIFTER.filter(u => u.niva === n);
  ok(i.length === 5, "nivå " + (n + 1) + " ska ha 5 uppgifter, har " + i.length);
}
const fragor = new Set();
for (const u of D.UPPGIFTER) {
  ok(u.fraga.length > 20, "frågan för kort: " + u.fraga);
  ok(!fragor.has(u.fraga), "dubbel fråga: " + u.fraga); fragor.add(u.fraga);
  ok(Array.isArray(u.noder) && u.noder.length >= 3 && u.noder.length <= 5, "3–5 kort krävs: " + u.fraga);
  ok(u.noder.every(n => n.namn && n.ikon), "kort utan namn/ikon: " + u.fraga);
  ok(u.ratt >= 0 && u.ratt < u.noder.length, "rätt index utanför listan: " + u.fraga);
  ok(u.forklaring.length > 80, "förklaringen för kort: " + u.fraga);
  ok(u.system && u.system.length > 2, "system saknas: " + u.fraga);
  // nivå 1–2 är räkneuppgifter: priset per enhet måste ha ett unikt minimum, och det ska vara rätt kort
  if (u.niva < 2) {
    const per = u.noder.map(n => n.pris / n.mangd);
    ok(per.every(p => isFinite(p) && p > 0), "pris/mängd saknas: " + u.fraga);
    const min = Math.min(...per);
    const minIdx = per.map((p, i) => Math.abs(p - min) < 1e-9 ? i : -1).filter(i => i >= 0);
    ok(minIdx.length === 1, "oavgjort jämförpris: " + u.fraga + " " + per.join("/"));
    ok(minIdx[0] === u.ratt, "rätt kort är inte billigast per enhet: " + u.fraga + " " + per.map(p => p.toFixed(2)).join(" / "));
  }
}
// rösten: varje replik appen säger ska ha en mp3
const lines = JSON.parse(fs.readFileSync(path.join(__dirname, "public/ljud/lines.js"), "utf8")
  .replace(/^window\.__ROST = /, "").replace(/;\s*$/, ""));
const sägs = new Set([D.FEL1, D.FEL2, D.NIVÅ_KLAR, D.ALLA_KLARA, D.ALLA_KLARA + " " + D.SLUT_RAD]);
D.NIVÅER.forEach(n => sägs.add(n.intro));
D.UPPGIFTER.forEach(u => { sägs.add(u.fraga); sägs.add(D.RATT + " " + u.forklaring); });
for (const t of sägs) {
  const h = lines[t];
  if (!h) { fel.push("saknar mp3: " + t.slice(0, 50)); continue; }
  const p = path.join(__dirname, "public/ljud", h + ".mp3");
  if (!fs.existsSync(p) || fs.statSync(p).size < 400) fel.push("mp3-fil saknas/tom: " + h);
}
ok(sägs.size >= 30, "för få repliker: " + sägs.size);
for (const [t, h] of Object.entries(lines)) {
  if (!fs.existsSync(path.join(__dirname, "public/ljud", h + ".mp3"))) fel.push("lines.js pekar på saknad fil: " + h);
}
// regler
ok(!/speechSynthesis/.test(app + html), "speechSynthesis får inte förekomma");
ok(/kotten\.js/.test(html), "kodsnutten kotten.js saknas");
ok(/lang="sv"/.test(html), "html lang=sv saknas");
ok(/viewport-fit=cover/.test(html), "viewport-fit=cover saknas");
ok(/prefers-reduced-motion/.test(css), "prefers-reduced-motion saknas i css");
ok(/aria-label/.test(html + app), "aria-label saknas");
ok(!/<a\s+href="http/i.test(html), "inga länkar ut");
ok(/skolappar\.event\("level"/.test(app), "level-event saknas");
ok(/round_start/.test(app) && /round_done/.test(app), "round-event saknas");

if (fel.length) {
  console.log("FEL (" + fel.length + "):");
  fel.forEach(f => console.log("  - " + f));
  process.exit(1);
}
console.log("OK: 15 uppgifter, 3 nivåer, " + sägs.size + " repliker med mp3, jämförpris räknat, inga speechSynthesis, inga länkar ut.");
