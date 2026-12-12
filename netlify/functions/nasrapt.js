// netlify/functions/nasrapt.js  (Fly the Approach — at any Airport v0.1, 12-Dec-2026, Wayne)
//
// US airports from the FAA's 28-day NASR subscription, APT CSV group (APT_BASE, APT_RWY_END), for what OurAirports lacks:
// right-hand traffic per runway end (RIGHT_HAND_TRAFFIC_PAT_FLAG), the published traffic pattern altitude where NASR
// holds one (the FAA does not publish a TPA for every airport), surveyed runway-end positions and elevations, threshold
// crossing height, visual glide path angle and VGSI type, displaced thresholds, touchdown-zone elevation and gradient.
//
//   ?id=SBA (FAA location id; a K/P-prefixed ICAO code also works) -> { cycle, airport: {...}, ends: [...] }
//   ?action=inspect&id=SBA -> APT_BASE and APT_RWY_END headers and that airport's raw rows (to check columns)
//   ?action=meta           -> stored cycle and counts
//
// Same approach as Fly the Route's nasrfix.js / Clearance Delivery's nasr-freq.js (topics/faa-nasr-data): the current cycle
// from the NASR_Subscription page (fallback 28-day arithmetic), the group zip from nfdc.faa.gov read with Node's zlib (no
// npm), and the built table kept in Netlify Blobs per cycle, split into shards by the id's first character.
// Column names are looked up by header with fallbacks, so a renamed column fails soft.

const zlib = require('zlib');

const STORE_NAME = 'fly-the-approach-nasr';
const SUB_PAGE = 'https://www.faa.gov/air_traffic/flight_info/aeronav/aero_data/NASR_Subscription/';
const MON = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const UA = { 'user-agent': 'Mozilla/5.0 (GeezerGeek Pilot Fly the Approach)' };

/* ---------- Netlify Blobs (edge protocol, as in Weather's hit-counter.js) ---------- */
function getBlobsAuth(event) {
  if (!event || !event.blobs || !event.headers) return {};
  try {
    const data = JSON.parse(Buffer.from(event.blobs, 'base64').toString('utf8'));
    return { siteID: event.headers['x-nf-site-id'], token: data.token, edgeURL: data.url };
  } catch (err) { return {}; }
}
async function blobsRequest(method, { siteID, token, edgeURL }, key, body) {
  const url = new URL(`/${siteID}/${STORE_NAME}/${key}`, edgeURL).toString();
  const res = await fetch(url, { method, headers: { authorization: `Bearer ${token}`, ...(body ? { 'content-type': 'text/plain' } : {}) }, body });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Blobs ${method.toUpperCase()} failed (HTTP ${res.status})`);
  return method === 'get' ? res.text() : null;
}

/* ---------- which cycle is current ---------- */
const ymd = d => d.toISOString().slice(0, 10);
async function currentCycle(now) {
  const today = ymd(now);
  try {
    const res = await fetch(SUB_PAGE, { headers: UA });
    if (res.ok) {
      const html = await res.text();
      const dates = [...new Set([...html.matchAll(/NASR_Subscription\/(\d{4}-\d{2}-\d{2})/g)].map(m => m[1]))].sort();
      const cur = dates.filter(d => d <= today).pop();
      if (cur) return { eff: cur, from: 'page' };
    }
  } catch (e) { /* arithmetic below */ }
  const base = Date.UTC(2026, 9, 1), day = 86400000;
  const n = Math.floor((now.getTime() - base) / (28 * day));
  return { eff: ymd(new Date(base + n * 28 * day)), from: 'arithmetic' };
}
function groupUrl(eff, group) {
  const [y, m, d] = eff.split('-');
  return `https://nfdc.faa.gov/webContent/28DaySub/extra/${d}_${MON[+m - 1]}_${y}_${group}_CSV.zip`;
}

/* ---------- zip: one entry, deflate or stored ---------- */
function unzipEntry(buf, test) {
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 70000); i--) if (buf.readUInt32LE(i) === 0x06054b50) { eocd = i; break; }
  if (eocd < 0) throw new Error('Not a zip file');
  let p = buf.readUInt32LE(eocd + 16);
  const n = buf.readUInt16LE(eocd + 10), names = [];
  for (let k = 0; k < n; k++) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error('Bad zip directory');
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20);
    const nl = buf.readUInt16LE(p + 28), xl = buf.readUInt16LE(p + 30), cl = buf.readUInt16LE(p + 32), off = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nl); names.push(name);
    if (test(name)) {
      const lnl = buf.readUInt16LE(off + 26), lxl = buf.readUInt16LE(off + 28);
      const data = buf.subarray(off + 30 + lnl + lxl, off + 30 + lnl + lxl + csize);
      return { name, text: (method === 0 ? data : zlib.inflateRawSync(data)).toString('latin1') };
    }
    p += 46 + nl + xl + cl;
  }
  throw new Error('CSV not found in zip (found: ' + names.join(', ') + ')');
}
function parseCSV(text) {
  const rows = []; let row = [], f = '', q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; continue; }
    if (c === '"') q = true; else if (c === ',') { row.push(f); f = ''; }
    else if (c === '\n') { row.push(f); rows.push(row); row = []; f = ''; } else if (c !== '\r') f += c;
  }
  if (f || row.length) { row.push(f); rows.push(row); }
  return rows;
}

async function aptRows(eff) {
  const url = groupUrl(eff, 'APT');
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`FAA download failed (HTTP ${res.status}) for ${url}`);
  const buf = Buffer.from(await res.arrayBuffer());
  const base = unzipEntry(buf, n => /(^|\/)APT_BASE\.csv$/i.test(n));
  const ends = unzipEntry(buf, n => /(^|\/)APT_RWY_END\.csv$/i.test(n));
  return { url, base: parseCSV(base.text), ends: parseCSV(ends.text) };
}
const colOf = H => (...names) => { for (const n of names) { const i = H.indexOf(n); if (i >= 0) return i; } return -1; };
const num = v => { const s = String(v || '').trim(); if (!s) return null; const x = +s; return isFinite(x) ? x : null; };
function buildShards(rows) {
  const HB = rows.base[0].map(h => h.trim().toUpperCase()), cb = colOf(HB);
  const B = { site: cb('SITE_NO'), id: cb('ARPT_ID'), icao: cb('ICAO_ID'), name: cb('ARPT_NAME'), elev: cb('ELEV'), tpa: cb('TPA'), lat: cb('LAT_DECIMAL'), lon: cb('LONG_DECIMAL'), type: cb('SITE_TYPE_CODE') };
  if (B.site < 0 || B.id < 0) throw new Error('APT_BASE columns not found; header: ' + HB.join(','));
  const HE = rows.ends[0].map(h => h.trim().toUpperCase()), ce = colOf(HE);
  const E = { site: ce('SITE_NO'), rwy: ce('RWY_ID'), end: ce('RWY_END_ID'), lat: ce('LAT_DECIMAL'), lon: ce('LONG_DECIMAL'), elev: ce('RWY_END_ELEV'),
    rt: ce('RIGHT_HAND_TRAFFIC_PAT_FLAG'), tch: ce('THR_CROSSING_HGT'), vgpa: ce('VISUAL_GLIDE_PATH_ANGLE'), vgsi: ce('VGSI_CODE'),
    dlat: ce('LAT_DISPLACED_THR_DECIMAL'), dlon: ce('LONG_DISPLACED_THR_DECIMAL'), delev: ce('DISPLACED_THR_ELEV'), dlen: ce('DISPLACED_THR_LEN'),
    tdz: ce('TDZ_ELEV'), grad: ce('RWY_GRAD'), gdir: ce('RWY_GRAD_DIRECTION'), mark: ce('RWY_MARKING_TYPE_CODE') };
  if (E.site < 0 || E.end < 0) throw new Error('APT_RWY_END columns not found; header: ' + HE.join(','));
  const g = (r, i) => (i >= 0 ? (r[i] || '').trim() : '');
  const bySite = {}, shards = {};
  for (const r of rows.base.slice(1)) {
    const site = g(r, B.site); if (!site) continue;
    const a = { id: g(r, B.id).toUpperCase(), icao: g(r, B.icao).toUpperCase(), name: g(r, B.name), elev: num(g(r, B.elev)), tpa: num(g(r, B.tpa)), lat: num(g(r, B.lat)), lon: num(g(r, B.lon)), type: g(r, B.type), ends: [] };
    if (!a.id) continue;
    bySite[site] = a;
  }
  for (const r of rows.ends.slice(1)) {
    const a = bySite[g(r, E.site)]; if (!a) continue;
    a.ends.push({ rwy: g(r, E.rwy), end: g(r, E.end), lat: num(g(r, E.lat)), lon: num(g(r, E.lon)), elev: num(g(r, E.elev)), rt: g(r, E.rt).toUpperCase() === 'Y',
      tch: num(g(r, E.tch)), vgpa: num(g(r, E.vgpa)), vgsi: g(r, E.vgsi), dlat: num(g(r, E.dlat)), dlon: num(g(r, E.dlon)), delev: num(g(r, E.delev)), dlen: num(g(r, E.dlen)),
      tdz: num(g(r, E.tdz)), grad: num(g(r, E.grad)), gdir: g(r, E.gdir), mark: g(r, E.mark) });
  }
  const put = (key, a) => { const s = (key[0] || '_'); (shards[s] = shards[s] || {})[key] = a; };
  for (const a of Object.values(bySite)) { put(a.id, a); if (a.icao && a.icao !== a.id) put(a.icao, { alias: a.id }); }
  return { shards, n: Object.keys(bySite).length, columns: { base: HB, ends: HE } };
}
async function ensure(auth, haveBlobs) {
  const cyc = await currentCycle(new Date());
  const pre = 'apt-' + cyc.eff + '-';
  if (haveBlobs) { try { const m = await blobsRequest('get', auth, pre + 'meta'); if (m) return { cyc, pre, meta: JSON.parse(m) }; } catch (e) { /* rebuild */ } }
  const rows = await aptRows(cyc.eff);
  const { shards, n, columns } = buildShards(rows);
  const until = ymd(new Date(Date.parse(cyc.eff + 'T00:00:00Z') + 28 * 86400000));
  const meta = { effective: cyc.eff, until, cycleFrom: cyc.from, source: groupUrl(cyc.eff, 'APT'), airports: n, shards: Object.keys(shards).length, tpaColumn: columns.base.includes('TPA') };
  if (haveBlobs) {
    await Promise.all(Object.entries(shards).map(([k, v]) => blobsRequest('put', auth, pre + 's-' + encodeURIComponent(k), JSON.stringify(v)).catch(() => {})));
    await blobsRequest('put', auth, pre + 'meta', JSON.stringify(meta)).catch(() => {});
  }
  return { cyc, pre, meta, shards };
}
async function lookup(auth, haveBlobs, st, id) {
  const get = async k => { if (st.shards) return (st.shards[k[0]] || {})[k] || null;
    const s = await blobsRequest('get', auth, st.pre + 's-' + encodeURIComponent(k[0])); return s ? (JSON.parse(s)[k] || null) : null; };
  let a = await get(id);
  if (a && a.alias) a = await get(a.alias);
  if (!a && /^K[A-Z0-9]{3}$/.test(id)) a = await get(id.slice(1));
  return a;
}

exports.handler = async (event) => {
  const q = (event && event.queryStringParameters) || {};
  const H = { 'Access-Control-Allow-Origin': '*', 'Content-Type': 'application/json' };
  const reply = (code, obj, cache) => ({ statusCode: code, headers: { ...H, 'Cache-Control': cache || 'no-store' }, body: JSON.stringify(obj) });
  try {
    const auth = getBlobsAuth(event), haveBlobs = !!(auth.siteID && auth.token && auth.edgeURL);
    const id = String(q.id || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 5);
    if (q.action === 'inspect') {
      const cyc = await currentCycle(new Date()), rows = await aptRows(cyc.eff);
      const HB = rows.base[0].map(h => h.trim().toUpperCase()), iId = HB.indexOf('ARPT_ID'), iSite = HB.indexOf('SITE_NO');
      const b = rows.base.slice(1).filter(r => (r[iId] || '').trim().toUpperCase() === id).slice(0, 3), sites = new Set(b.map(r => r[iSite]));
      const HE = rows.ends[0].map(h => h.trim().toUpperCase()), eSite = HE.indexOf('SITE_NO');
      return reply(200, { cycle: cyc, baseHeader: HB, base: b, endsHeader: HE, ends: rows.ends.slice(1).filter(r => sites.has(r[eSite])).slice(0, 12) });
    }
    const st = await ensure(auth, haveBlobs);
    if (q.action === 'meta') return reply(200, { meta: st.meta, stored: haveBlobs });
    if (q.action === 'tpastats') {   // how NASR's TPA relates to field elevation (MSL or above the field?)
      const keys = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''); let n = 0, withTpa = 0, below = 0, near1000 = 0; const sample = [];
      for (const k of keys) { let sh = st.shards ? st.shards[k] : null;
        if (!sh && haveBlobs) { const t = await blobsRequest('get', auth, st.pre + 's-' + k).catch(() => null); sh = t ? JSON.parse(t) : null; }
        for (const a of Object.values(sh || {})) { if (a.alias) continue; n++; if (a.tpa == null) continue; withTpa++;
          if (a.elev != null && a.tpa < a.elev) below++; if (a.elev != null && Math.abs(a.tpa - a.elev - 1000) <= 60) near1000++;
          if (sample.length < 40 && a.elev > 1500) sample.push([a.id, a.elev, a.tpa]); } }
      return reply(200, { n, withTpa, tpaBelowField: below, tpaAbout1000AboveField: near1000, highFieldSample: sample });
    }
    if (!id) return reply(400, { error: 'Give id' });
    const a = await lookup(auth, haveBlobs, st, id);
    return reply(200, { cycle: { effective: st.meta.effective, until: st.meta.until }, found: !!a, airport: a }, 'public, max-age=3600, s-maxage=86400');
  } catch (err) {
    return reply(502, { error: err.message });
  }
};
