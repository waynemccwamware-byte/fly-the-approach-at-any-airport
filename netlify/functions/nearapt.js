// Fly the Approach — at any Airport v0.25 (16-Dec-2026, Wayne): "Nearby airports" for the airport in card 2.
//
// Airports within 100 NM of an OurAirports airport, nearest first, with each one's longest open runway. Same data and
// same mirror as apt.js (OurAirports, public domain); heliports, balloonports and closed airports are left out; seaplane
// bases come back marked (the page hides them unless asked). No npm packages (App Conventions §1).
//
// GET /.netlify/functions/nearapt?id=MROC&v=1   (id: OurAirports ident, as apt.js returns it)
// → { id, found, home: { lat, lon }, more (true when over 200 were in range), rows: [ { ident, code, name, type, lat, lon, elev_ft, country, nm, len_ft, surface } ] }

const { load, parseLine } = require('./apt');
const MAX_NM = 100, MAX_ROWS = 200;
let ix = null;   // built once per warm instance: airports with positions, and each airport's longest open runway

function build(c) {
  const aL = c.apt.split('\n'), H = parseLine(aL[0].trim()), k = n => H.indexOf(n);
  const I = { ident: k('ident'), type: k('type'), name: k('name'), lat: k('latitude_deg'), lon: k('longitude_deg'), elev: k('elevation_ft'),
    country: k('iso_country'), icao: k('icao_code'), gps: k('gps_code'), local: k('local_code') };
  const apts = [];
  for (const l of aL.slice(1)) {
    if (!l || /heliport|balloonport|"closed"/.test(l)) continue;
    const r = parseLine(l.trim()), type = r[I.type];
    if (!/_airport$|^seaplane_base$/.test(type || '')) continue;
    const lat = +r[I.lat], lon = +r[I.lon];
    if (!isFinite(lat) || !isFinite(lon)) continue;
    const country = r[I.country], local = r[I.local];
    // the code a pilot knows: ICAO, else the FAA (local) code in the US, else GPS code, else local, else OurAirports' ident
    const code = r[I.icao] || (country === 'US' && local) || r[I.gps] || local || r[I.ident];
    apts.push({ ident: r[I.ident], code, name: r[I.name], type, lat, lon, elev_ft: r[I.elev] === '' ? null : +r[I.elev], country });
  }
  const rL = c.rwy.split('\n'), RH = parseLine(rL[0].trim()), rk = n => RH.indexOf(n);
  const R = { apt: rk('airport_ident'), len: rk('length_ft'), surf: rk('surface'), closed: rk('closed'), le: rk('le_ident') }, best = new Map();
  for (const l of rL.slice(1)) {
    if (!l) continue;
    const r = parseLine(l.trim());
    if (r[R.closed] === '1' || /^H/i.test(r[R.le] || '')) continue;   // closed runways and helipads don't count
    const len = +r[R.len]; if (!(len > 0)) continue;
    const b = best.get(r[R.apt]);
    if (!b || len > b.len_ft) best.set(r[R.apt], { len_ft: len, surface: r[R.surf] || '' });
  }
  for (const a of apts) { const b = best.get(a.ident); a.len_ft = b ? b.len_ft : null; a.surface = b ? b.surface : ''; }
  return { at: c.at, apts, byIdent: new Map(apts.map(a => [a.ident, a])) };
}

function nmBetween(a, b) {
  const R = 3440.065, k = Math.PI / 180, p1 = a.lat * k, p2 = b.lat * k, dl = (b.lon - a.lon) * k;
  return 2 * R * Math.asin(Math.sqrt(Math.sin((p2 - p1) / 2) ** 2 + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) ** 2));
}

const json = (code, body, cache) => ({
  statusCode: code,
  headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cache ? {
    'Cache-Control': 'public, max-age=3600',
    'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=604800',
    'Netlify-Vary': 'query=id|v',
  } : { 'Cache-Control': 'no-store' }),
  body: JSON.stringify(body),
});

exports.handler = async (event) => {
  const qs = (event && event.queryStringParameters) || {};
  const id = String(qs.id || '').trim().toUpperCase();
  if (!/^[A-Z0-9-]{2,10}$/.test(id)) return json(400, { error: 'bad id' });
  try {
    const c = await load();
    if (!ix || ix.at !== c.at) ix = build(c);
    const home = ix.byIdent.get(id);
    if (!home) return json(200, { id, found: false }, false);
    const dLat = MAX_NM / 60, dLon = MAX_NM / 60 / Math.max(0.05, Math.cos(home.lat * Math.PI / 180));
    const rows = [];
    for (const a of ix.apts) {
      if (a.ident === home.ident || Math.abs(a.lat - home.lat) > dLat) continue;
      let dl = Math.abs(a.lon - home.lon); if (dl > 180) dl = 360 - dl;
      if (dl > dLon) continue;
      const nm = nmBetween(home, a);
      if (nm <= MAX_NM) rows.push(Object.assign({ nm: Math.round(nm * 10) / 10 }, a));
    }
    rows.sort((x, y) => x.nm - y.nm);
    return json(200, { id, found: true, home: { lat: home.lat, lon: home.lon }, rows: rows.slice(0, MAX_ROWS), more: rows.length > MAX_ROWS }, true);
  } catch (e) {
    return json(502, { error: String(e.message || e) });
  }
};
