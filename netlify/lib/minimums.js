// Reads the minimums table of an FAA approach plate (d-TPP PDF) from its text and the text's positions.
// Fly the Approach v0.41 (22-Dec-2026, Wayne). Never guesses: a line is returned only when every altitude in it agrees with
// the height printed beside it (altitude - height = the plate's TDZE, or airport elevation for circling) and with the
// ceiling in parentheses; a visibility is returned only when it agrees with the one in parentheses. Else: "see the plate".
// pdf.js 3.11.174 (Mozilla, Apache-2.0) is kept in ./pdfjs, so there is still no npm install.
global.pdfjsWorker = require('./pdfjs/pdf.worker.min.js');
const pdfjs = require('./pdfjs/pdf.min.js');

const FRAC = { '1/2': '½', '1/4': '¼', '3/4': '¾', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞' }, FR = '½¼¾⅛⅜⅝⅞';
const CW = c => /[0-9A-Z]/.test(c) ? .56 : c === ' ' ? .28 : /[().\-\/,]/.test(c) ? .33 : .5;
// RVR (hundreds of ft) -> the statute-mile values the FAA prints in parentheses beside it
const RVR = { 18: ['½', '⅜'], 20: ['½'], 24: ['½'], 26: ['½'], 30: ['⅝'], 35: ['⅝'], 40: ['¾'], 45: ['⅞'], 50: ['1'], 55: ['1'], 60: ['1¼', '1'] };

async function pageItems(buf) {
  const doc = await pdfjs.getDocument({ data: new Uint8Array(buf), isEvalSupported: false, disableFontFace: true, useSystemFonts: false, verbosity: 0 }).promise;
  try {
    const pg = await doc.getPage(1), vp = pg.getViewport({ scale: 1 }), tc = await pg.getTextContent();
    return tc.items.filter(i => i.str && i.str.trim()).map(i => {
      const m = pdfjs.Util.transform(vp.transform, i.transform), h = Math.hypot(m[2], m[3]);
      return { s: i.str, x: m[4], y: m[5], w: i.width, h, flat: Math.abs(m[1]) < .05 * h && m[0] > 0 };
    });
  } finally { doc.destroy(); }
}
// one character each, with its estimated x (pdf.js gives the run's width, not each letter's)
function chars(it) {
  const tot = [...it.s].reduce((a, c) => a + CW(c), 0) || 1, k = it.w / tot; let x = it.x;
  return [...it.s].map(c => { const w = CW(c) * k, o = { c, x, w, y: it.y, h: it.h }; x += w; return o; });
}
// characters -> lines of text (same baseline), left to right; a gap becomes a space, a wide one three
function lines(cs, tol) {
  const L = [];
  [...cs].sort((a, b) => a.y - b.y).forEach(c => { const l = L.find(q => Math.abs(q.y - c.y) <= tol); if (l) l.cs.push(c); else L.push({ y: c.y, cs: [c] }); });
  L.forEach(l => { l.cs.sort((a, b) => a.x - b.x); const out = []; let e = null;
    l.cs.forEach(c => { if (e != null) { const g = c.x - e; if (g > 2 * c.h) out.push(' ', ' ', ' '); else if (g > .22 * c.h) out.push(' '); } out.push(c); e = c.x + c.w; });
    l.m = out.map(c => c === ' ' ? null : c); l.s = out.map(c => c === ' ' ? ' ' : c.c).join(''); });
  return L.sort((a, b) => a.y - b.y);
}
const span = (l, i, n) => { const q = l.m.slice(i, i + n).filter(c => c && c.c !== ' '); return [q[0].x, q[q.length - 1].x + q[q.length - 1].w]; };

// which of A-D each cell of a row covers: the run of blocks A..D whose centers fit the cells' centers best
function columns(cx, col, w) {
  const n = cx.length; let best = null, second = 1e9;
  const go = (from, k, acc) => {
    if (k === n) { if (from !== 4) return; const e = Math.max(...acc.map(([i, j], q) => Math.abs((col[i] + col[j]) / 2 - cx[q]))); if (!best || e < best.e) { second = best ? best.e : 1e9; best = { e, acc }; } else second = Math.min(second, e); return; }
    for (let j = from; j <= 4 - (n - k); j++) go(j + 1, k + 1, acc.concat([[from, j]]));
  };
  if (n >= 1 && n <= 4) go(0, 0, []);
  return best && best.e < .3 * w && second - best.e > .1 * w ? best.acc : null;
}

function readTable(items) {
  const flat = items.filter(i => i.flat), why = m => ({ ok: false, why: m });
  const dated = items.map(i => i.s).join(' ').match(/(\d{2}) ([A-Z]{3}) (\d{4}) to (\d{2}) ([A-Z]{3}) (\d{4})/);
  const all = lines(flat.flatMap(chars), 1.2), num = re => [...new Set(all.flatMap(l => [...l.s.matchAll(re)].map(m => +m[1])))];
  const tdze = num(/\b(?:TDZE|THRE)\s+(-?\d{1,5})(?![\d.])/g), elev = num(/\b(?:ELEV|Apt Elev)\s+(-?\d{1,5})(?![\d.])/g);
  const head = all.find(l => /CATEGORY/.test(l.s) && /CATEGORY\s+A\s+B\s+C\s+D/.test(l.s));
  if (!head) return why('no category header');
  const at = head.s.search(/CATEGORY/), col = []; let p = at + 8;
  for (const c of 'ABCD') { p = head.s.indexOf(c, p); const [a, b] = span(head, p, 1); col.push((a + b) / 2); p++; }
  const w = (col[3] - col[0]) / 3, xa = col[0] - w / 2, cat0 = span(head, at, 8), L0 = cat0[0] - Math.max(4, xa - cat0[1]) - 3, xd = col[3] + w / 2;
  if (!(w > 10) || [1, 2, 3].some(i => Math.abs(col[i] - col[i - 1] - w) > .15 * w)) return why('category columns');
  const inT = flat.filter(i => i.y > head.y + 1 && i.x + i.w > L0 && i.x < xd + 2 && !/^[A-Z .'\/-]{3,}, [A-Z ]{2,}$/.test(i.s) && !/^\d?\d:\d\d/.test(i.s.trim()));
  const big = inT.filter(i => /\d{2,}\s*[-\/(]/.test(i.s)).map(i => i.h).sort((a, b) => a - b), H = big[big.length >> 1];
  if (!H) return why('no values');
  // fractions are drawn as two small digits, the lower one down and to the right (some straight below); put each back where its number has the gap for it
  const tiny = i => i.h < .85 * H && /^[\d\s]+$/.test(i.s);
  const small = inT.filter(tiny).flatMap(chars).filter(c => c.c !== ' ').sort((a, b) => a.y - b.y), used = new Set(), fr = [];
  small.forEach(a => { if (used.has(a)) return; const h = a.h, b = small.filter(q => q !== a && !used.has(q) && Math.abs(q.h - h) < .15 * h && q.y - a.y > .35 * h && q.y - a.y < 1.5 * h && q.x - a.x > -.4 * h && q.x - a.x < 1.5 * h && FRAC[a.c + '/' + q.c]).sort((p, q) => Math.hypot(p.x - a.x, p.y - a.y) - Math.hypot(q.x - a.x, q.y - a.y))[0];
    if (b) { used.add(a); used.add(b); fr.push({ c: FRAC[a.c + '/' + b.c], x: (a.x + b.x) / 2, w: (a.w + b.w) / 2, y: (a.y + b.y) / 2, h: H }); } });
  const body = inT.filter(i => !tiny(i)).flatMap(chars).filter(c => c.x + c.w / 2 > L0 && c.x < xd);
  const rows0 = lines(body, .3 * H); const lost = small.filter(c => !used.has(c));   // small digits that make no fraction: no visibility for the cell they sit in
  fr.forEach(f => {
    let best = null;
    rows0.forEach(l => { if (Math.abs(l.y - f.y) > .5 * H) return;
      for (const m of l.s.matchAll(/\d-(\d?)(?=\s|\)|$|[*#])/g)) { const k = m.index + m[0].length - 1, c = l.m[k]; if (!c) continue; const d = Math.abs(c.x + c.w - f.x) + .3 * Math.abs(l.y - f.y); if (d < 1.1 * H && (!best || d < best.d)) best = { d, l, c }; } });
    if (best) best.l.add = (best.l.add || []).concat({ ...f, y: best.l.y, x: best.c.x + best.c.w + .01, w: .3 * H }); else lost.push(f);
  });
  const rowsL = rows0.flatMap(l => l.add ? lines(l.cs.concat(l.add), 1e9) : [l]);
  // cells: "9100-1¼" or "213/24", then "2219 (2300-1¼)" beside or under it
  const mains = [], subs = [], nas = [], secs = [];
  rowsL.forEach(l => {
    for (const m of l.s.matchAll(new RegExp(`(?<![\\d(\\-.])(\\d{2,5})(?:\\/(\\d{2})|-(\\d?\\s?[${FR}]?))([*#]?)(?![\\d.])`, 'g'))) { if (!m[2] && !(m[3] || '').trim()) m[3] = ''; const [a, b] = span(l, m.index, m[0].length); if (a > xa - 2) mains.push({ alt: +m[1], rvr: m[2] ? +m[2] : null, vis: m[2] ? null : (m[3] || '').replace(/\s/g, ''), star: !!m[4], a, b, y: l.y }); }
    for (const m of l.s.matchAll(new RegExp(`(\\d{2,5})\\s*\\((\\d{2,5})-(\\d?\\s?[${FR}]?)(\\s*)\\)`, 'g'))) { const [a, b] = span(l, m.index, m[0].length); subs.push({ ht: +m[1], ceil: +m[2], vis: /\s$/.test(m[3] + m[4]) && !new RegExp(`[${FR}]\\s*$`).test(m[3]) ? '' : m[3].replace(/\s/g, ''), a, b, y: l.y }); }   // a gap before the bracket = a fraction that wasn't read
    for (const m of l.s.matchAll(/(?<![A-Z])NA(?![A-Z])/g)) { const [a, b] = span(l, m.index, 2); if (a > xa) nas.push({ na: true, a, b, y: l.y }); }
    if (/MINIMUMS/.test(l.s)) secs.push({ y: l.y, s: l.s.replace(/\s+/g, ' ').trim() });
  });
  const cells = [];
  mains.sort((p, q) => p.y - q.y || p.a - q.a).forEach(m => {
    const same = subs.filter(s => !s.used && Math.abs(s.y - m.y) < .4 * H && s.a > m.b - 1).sort((p, q) => p.a - q.a)[0], nextM = mains.filter(q => Math.abs(q.y - m.y) < .4 * H && q.a > m.b).sort((p, q) => p.a - q.a)[0];
    let s = same && (!nextM || same.a < nextM.a) ? same : null;
    if (!s) s = subs.filter(q => !q.used && q.y - m.y > .4 * H && q.y - m.y < 2 * H && Math.abs((q.a + q.b - m.a - m.b) / 2) < .3 * w).sort((p, q) => p.y - q.y)[0];
    if (s) s.used = true; cells.push({ ...m, sub: s || null, cx: s ? (Math.min(m.a, s.a) + Math.max(m.b, s.b)) / 2 : (m.a + m.b) / 2, y0: m.y, y1: s ? s.y : m.y });
  });
  const rows = [];
  cells.forEach(c => { const r = rows.find(q => c.y0 <= q.y1 + .5 * H && c.y1 >= q.y0 - .5 * H); if (r) { r.cells.push(c); r.y0 = Math.min(r.y0, c.y0); r.y1 = Math.max(r.y1, c.y1); } else rows.push({ y0: c.y0, y1: c.y1, cells: [c] }); });
  nas.forEach(n => { const r = rows.find(q => n.y > q.y0 - .8 * H && n.y < q.y1 + .8 * H); if (r) r.cells.push({ ...n, cx: (n.a + n.b) / 2 }); else { const q = rows.find(z => z.na && Math.abs(z.y0 - n.y) < .4 * H); if (q) q.cells.push({ ...n, cx: (n.a + n.b) / 2 }); else rows.push({ y0: n.y, y1: n.y, na: true, cells: [{ ...n, cx: (n.a + n.b) / 2 }] }); } });
  rows.sort((p, q) => p.y0 - q.y0);
  // the row labels, left of column A, each to the nearest row
  const lab = lines(body.filter(c => c.x + c.w / 2 < xa), .3 * H).filter(l => !/MINIMUMS/.test(l.s));
  rows.forEach(r => r.lab = []);
  lab.forEach(l => { const r = [...rows].sort((p, q) => Math.abs((p.y0 + p.y1) / 2 - l.y) - Math.abs((q.y0 + q.y1) / 2 - l.y))[0]; if (r && l.y > r.y0 - 1.6 * H && l.y < r.y1 + 1.6 * H) r.lab.push(l.s); });
  const out = [], bad = [];
  rows.forEach(r => {
    const raw = r.lab.join(' ').replace(/\s+/g, ' ')
      .replace(/\/ /g, '/').replace(/(^|\s)[°.]+(?=\s|$)/g, ' ').trim(), name = raw.replace(/[*#]/g, '').replace(/^C CIRCLING/, 'CIRCLING').replace(/^LNAV\/(?: ?DA)? ?VNAV(?: DA)?$/, 'LNAV/VNAV DA').trim();
    let kind = null, label = name, m;
    if (/^(LPV|GLS|LNAV\/VNAV|RNP [\d.]+) DA$/.test(name)) { kind = 'DA'; label = name.replace(/ DA$/, ''); }
    else if (/^(LNAV|LP) MDA$/.test(name)) { kind = 'MDA'; label = name.replace(/ MDA$/, ''); }
    else if ((m = /^S-(ILS|GLS|LDA\/GS)\b/.exec(name))) kind = 'DA';
    else if (/^S-/.test(name)) kind = 'MDA';
    else if (/^CIRCLING$/.test(name)) { kind = 'MDA'; label = 'Circling'; }
    if (!kind) { bad.push(raw || '(no label)'); return; }
    r.cells.sort((p, q) => p.cx - q.cx); const cols = columns(r.cells.map(c => c.cx), col, w); if (!cols) { bad.push(raw + ': columns ' + r.cells.map(c => c.na ? 'NA' : c.alt).join(',')); return; }
    const ref = label === 'Circling' ? elev : tdze, cat = {}; let fine = true;
    r.cells.forEach((c, i) => {
      if (cols[i][0] === 3) return;   // Category D alone: not used (Wayne: piston GA, A to C)
      let v = 'NA';
      if (!c.na) {
        const s = c.sub, ok = s && ref.includes(c.alt - s.ht) && Math.abs(s.ceil - s.ht) < 100 && s.ceil % 100 === 0; if (!ok) { fine = false; r.no = (r.no || '') + ` ${c.alt}/${s ? s.ht + '(' + s.ceil + ')' : 'no height'}`; return; }
        const near = lost.some(z => z.y > c.y0 - 1.2 * H && z.y < c.y1 + 1.2 * H && z.x > Math.min(c.a, s.a) - 2 && z.x < Math.max(c.b, s.b) + 2 * H), visOk = !near && s.vis && (c.rvr ? (RVR[c.rvr] || []).includes(s.vis) : c.vis === s.vis);
        v = { alt: c.alt, ht: s.ht, vis: visOk ? s.vis : null, rvr: visOk && c.rvr ? c.rvr * 100 : null }; if (c.star) v.star = 1;
      }
      for (let k = cols[i][0]; k <= Math.min(2, cols[i][1]); k++) cat['ABCD'[k]] = v;
    });
    if (!fine) { bad.push(raw + ': height check' + r.no); return; }
    const sec = secs.filter(s => s.y < r.y0).pop(); out.push({ label, kind, cat, star: /[*#]/.test(raw) || undefined, sec: sec ? sec.s : undefined });
  });
  // "... NA at night" notes, whole sentences: the notes are a column of short lines, so join the line with the lines right above it in
  // the same column. If any mention isn't caught whole, nightMore says the plate has more
  const seg = all.flatMap(l => { const o = []; let k = 0; l.s.split(/ {3,}/).forEach(t => { const at = l.s.indexOf(t, k); k = at + t.length; if (t.trim()) { const [a, b] = span(l, at, t.length); o.push({ y: l.y, x: a, x1: b, s: t.trim(), h: l.cs[0].h }); } }); return o; }), night = [];
  const wallS = seg.filter(q => /^MISSED APPROACH:/.test(q.s))[0], wall = wallS ? wallS.x - 2 : 1e9;
  const row = y => seg.filter(z => Math.abs(z.y - y) < 1.5 && z.x < wall).sort((a, b) => a.x - b.x);
    [...new Set(seg.filter(q => /at night/i.test(q.s)).map(q => q.y))].forEach(y => { let c = row(y), t = c.map(z => z.s).join(' ');
    for (let k = 0; k < 4 && c.length; k++) { const h = c[0].h, up = seg.filter(z => z.x < wall && c[0].y - z.y > .5 * h && c[0].y - z.y < 2.4 * h).sort((a, b) => b.y - a.y)[0]; if (!up) break; c = row(up.y); if (/Rwy Ldg|APP CRS|TDZE|Elev\b|AL-\d/.test(c.map(z => z.s).join(' '))) break; t = c.map(z => z.s).join(' ') + ' ' + t; }
    t.replace(/\*? ?-?\d+°C/g, ' ').replace(/ [A-Z] \d (?=[A-Z])/g, ' ').replace(/\s+/g, ' ').split(/\.\s+/).forEach(z => { z = z.replace(/\.$/, '').trim().replace(/^(?:[A-Z] )+/, ''); if (/NA at night$/i.test(z) && z.length < 130 && /^(Straight-in|Circling|Procedure|Rwys? |Night|[A-Z][a-z]+ )/.test(z) && !night.includes(z)) night.push(z); }); });
  const nightMore = night.reduce((n, z) => n + (z.match(/NA at night/gi) || []).length, 0) < (all.map(l => l.s).join(' ').match(/at night/gi) || []).length || undefined;
  return { ok: out.length > 0, why: out.length ? undefined : 'no line passed the checks', lines: out, unread: bad, tdze, elev, night, nightMore, dated: dated ? dated.slice(1) : null, lostFrac: lost.length || undefined };
}
module.exports = { pageItems, readTable, read: async buf => readTable(await pageItems(buf)) };
