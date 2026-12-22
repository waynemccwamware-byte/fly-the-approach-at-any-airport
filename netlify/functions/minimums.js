// netlify/functions/minimums.js  (Fly the Approach v0.41, 22-Dec-2026, Wayne: DA / MDA as needed)
//
// One FAA approach plate's minimums, read when an approach is picked: the CIFP has none.
//   ?apt=KSBS&type=R&suf=Z&rwy=32  -> { ok, name, pdf, cycle, eff, end, lines:[{label, kind:'DA'|'MDA', cat:{A..D}}], night, ... }
// type = the CIFP route type (site/index.html IAP_TYPE). ok:false still carries pdf (the plate link) when the plate was found.
// Sources: the FAA's d-TPP search page (the plate's address) and the plate itself on aeronav.faa.gov.
// Good answers are kept in Netlify's CDN until the 28-day cycle ends; failures are not kept.
const { read, pageItems } = require('../lib/minimums.js');
const SEARCH = 'https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dtpp/search/results/';
const UA = { 'user-agent': 'Mozilla/5.0 (GeezerGeek Pilot Fly the Approach)' };
const DAY = 86400000, BASE = Date.UTC(2026, 10, 26, 9, 1);   // cycle 2612: 26-Nov-2026 0901Z

function cycle(now) {
  const n = Math.floor((now - BASE) / (28 * DAY)), eff = new Date(BASE + n * 28 * DAY), end = new Date(+eff + 28 * DAY);
  const doy = Math.floor((Date.UTC(eff.getUTCFullYear(), eff.getUTCMonth(), eff.getUTCDate()) - Date.UTC(eff.getUTCFullYear(), 0, 1)) / DAY);
  return { id: String(eff.getUTCFullYear() % 100).padStart(2, '0') + String(Math.floor(doy / 28) + 1).padStart(2, '0'), eff: eff.toISOString().slice(0, 10), end: end.toISOString().slice(0, 10), left: Math.floor((+end - now) / 1000) };
}
const TYPE = { R: /RNAV \(GPS\)/, H: /RNAV \(RNP\)/, I: /\bILS\b/, L: /\bLOC\b(?! BC)/, B: /\bLOC BC\b|BACK ?CRS/, D: /\bVOR\b/, S: /\bVOR\b/, V: /\bVOR\b/, N: /\bNDB\b/, Q: /\bNDB\b/, X: /\bLDA\b/, U: /\bSDF\b/, P: /^GPS\b/, J: /\bGLS\b/, T: /\bTACAN\b/ };
function match(name, type, suf, rwy) {
  const n = name.toUpperCase().replace(/\s+/g, ' ').trim(), T = TYPE[type]; if (!T || !T.test(n)) return false;
  if (/CAT II|SA CAT|CONVERGING|COPTER|^HI-|CONT\.|PRM|CLOSE PARALLEL|VISUAL/.test(n)) return false;
  const r = /RWYS? ([0-9]{1,2})([LRC]?(?:\/[LRC])*)/.exec(n); if (!r) return false;
  const want = /^(\d{1,2})([LRC]?)$/.exec(rwy); if (!want || +want[1] !== +r[1] || !(want[2] ? r[2].split('/').includes(want[2]) : !r[2])) return false;
  const m = n.slice(n.search(T)).match(/^[A-Z() ]*?(?:\/DME)? ([S-Z]) (?=RWY|OR )/);   // the letter right after this approach's own name ("ILS Z OR LOC Z")
  return (m ? m[1] : '') === (suf || '');
}
function rows(html) {
  return [...html.matchAll(/<a\b[^>]*href="([^"]*\/d-tpp\/\d{4}\/[^"#]+\.pdf)[^"]*"[^>]*>([\s\S]*?)<\/a>/gi)]
    .map(m => [m[2].replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim(), m[1]]);
}
async function get(url) { const r = await fetch(url, { headers: UA, signal: AbortSignal.timeout(9000) }); if (!r.ok) throw new Error('FAA HTTP ' + r.status); return r; }

exports.handler = async (event) => {
  const q = (event && event.queryStringParameters) || {}, C = cycle(Date.now());
  const send = (o, keep) => ({ statusCode: 200, headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, keep
    ? { 'Cache-Control': 'public, max-age=' + Math.min(3600, C.left), 'Netlify-CDN-Cache-Control': `public, durable, max-age=${Math.max(60, C.left)}`, 'Netlify-Vary': 'query=apt|type|suf|rwy' }
    : { 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' }), body: JSON.stringify(o) });
  let id = String(q.apt || '').toUpperCase(); const type = String(q.type || '').toUpperCase(), suf = String(q.suf || '').toUpperCase(), rwy = String(q.rwy || '').toUpperCase();
  if (!/^[A-Z0-9]{3,4}$/.test(id) || !TYPE[type] || !/^[A-Z]?$/.test(suf) || !/^\d{1,2}[LRC]?$/.test(rwy)) return { statusCode: 400, headers: { 'Content-Type': 'text/plain' }, body: 'apt, type, suf, rwy' };
  if (/^[KP][A-Z]{3}$/.test(id)) id = id.slice(1);
  const base = { apt: id, cycle: C.id, eff: C.eff, end: C.end };
  let hit = null;
  try {
    const page = async p => (await get(`${SEARCH}?cycle=${C.id}&ident=${id}${p > 1 ? '&page=' + p : ''}`)).text(), first = await page(1);
    const find = h => rows(h).find(([n, u]) => u.includes(`/${C.id}/`) && match(n, type, suf, rwy));
    hit = find(first);
    if (!hit) { const n = Math.min(4, Math.ceil(+((/of\s+(?:<[^>]+>\s*)*(\d+)/.exec(first.slice(Math.max(0, first.search(/Showing/i)))) || [])[1] || 0) / 50)); if (n > 1) for (const h of await Promise.all([...Array(n - 1)].map((_, i) => page(i + 2)))) hit = hit || find(h); }
    if (!hit) return send({ ...base, ok: false, why: 'plate not found' });
    const u = new URL(hit[1], 'https://aeronav.faa.gov/'); if (u.hostname !== 'aeronav.faa.gov') return send({ ...base, ok: false, why: 'plate address' });
    base.name = hit[0]; base.pdf = 'https://aeronav.faa.gov' + u.pathname;
    const buf = Buffer.from(await (await get(base.pdf)).arrayBuffer());
    if (q.dbg) return send({ ...base, items: (await pageItems(buf)).filter(i => i.y > 440).map(i => [i.s, +i.x.toFixed(1), +i.y.toFixed(1), +i.w.toFixed(1), +i.h.toFixed(1), i.flat ? 1 : 0]) });   // TEMPORARY, preview only
    const t = await read(buf);
    if (t.ok && t.dated) { const M = { JAN: '01', FEB: '02', MAR: '03', APR: '04', MAY: '05', JUN: '06', JUL: '07', AUG: '08', SEP: '09', OCT: '10', NOV: '11', DEC: '12' }, d = `${t.dated[2]}-${M[t.dated[1]]}-${t.dated[0]}`; if (d !== C.eff) { t.ok = false; t.why = 'plate dated ' + d; t.lines = []; } }
    return send({ ...base, ...t }, t.ok);
  } catch (e) { return send({ ...base, ok: false, why: String(e.message || e).slice(0, 120) }); }
};
exports._t = { cycle, match, rows };
