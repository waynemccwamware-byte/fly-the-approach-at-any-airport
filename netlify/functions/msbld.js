// Mexican Airstrips — v1.42 (10-Dec-2026, Wayne): Microsoft's Global ML Building Footprints around an airstrip, for the 3-D view
// (machine-detected from imagery; covers towns OpenStreetMap hasn't mapped). Data: Microsoft, CDLA Permissive 2.0,
// https://github.com/microsoft/GlobalMLBuildingFootprints — files by country and Bing level-9 quadkey, gzipped GeoJSON lines,
// listed in dataset-links.csv. Each record: footprint polygon, height (m, -1 = no estimate), confidence.
// This function reads the one level-9 tile holding the airstrip (Node's own zlib, no npm packages, App Conventions §1),
// keeps the buildings within about 2 km, and Netlify's CDN keeps each airstrip's answer for a week.
//
// GET /.netlify/functions/msbld?lat=29.2976&lon=-109.7374   → GeoJSON polygons, properties { HEIGHT (m or null), OCC_CLS: null }

const zlib = require('zlib');
const LINKS = 'https://bfppub.blob.core.windows.net/%24web/2026-08-13/dataset-links.csv';
let linksCache = null;   // { at, rows: [[location, quadkey, url]] }

const reply = (code, obj, cache) => ({
  statusCode: code,
  headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cache ? {
    'Cache-Control': 'public, max-age=3600', 'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=604800', 'Netlify-Vary': 'query=lat|lon',
  } : { 'Cache-Control': 'no-store' }),
  body: JSON.stringify(obj),
});
function quadkey(lat, lon, z){
  const n = 2 ** z, x = Math.floor((lon + 180) / 360 * n), s = Math.log(Math.tan(lat * Math.PI / 180) + 1 / Math.cos(lat * Math.PI / 180)), y = Math.floor((1 - s / Math.PI) / 2 * n);
  let q = ''; for (let i = z; i > 0; i--){ let d = 0; const m = 1 << (i - 1); if (x & m) d += 1; if (y & m) d += 2; q += d; } return q;
}
async function links(){
  if (linksCache && Date.now() - linksCache.at < 24 * 3600e3) return linksCache.rows;
  const r = await fetch(LINKS); if (!r.ok) throw new Error('dataset-links.csv answered ' + r.status);
  const rows = (await r.text()).split(/\r?\n/).slice(1).map(l => l.split(',')).filter(c => c.length >= 3);
  linksCache = { at: Date.now(), rows }; return rows;
}

exports.handler = async (event) => {
  const q = (event && event.queryStringParameters) || {};
  const lat = Math.round(+q.lat * 1e4) / 1e4, lon = Math.round(+q.lon * 1e4) / 1e4;
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 85) return reply(400, { error: 'lat, lon' });
  try {
    const qk = quadkey(lat, lon, 9), urls = (await links()).filter(c => c[1] === qk).map(c => c[2]);
    if (!urls.length) return reply(200, { type: 'FeatureCollection', quadkey: qk, files: 0, features: [] }, true);
    const km = 2, dLat = km / 111.32, dLon = dLat / Math.cos(lat * Math.PI / 180), w = lon - dLon, e = lon + dLon, s = lat - dLat, n = lat + dLat;
    const features = []; let bytes = 0;
    for (const u of urls.slice(0, 6)){
      const r = await fetch(u); if (!r.ok) continue;
      const buf = Buffer.from(await r.arrayBuffer()); bytes += buf.length;
      const text = zlib.gunzipSync(buf).toString('utf8');
      for (const line of text.split('\n')){
        if (!line) continue; let f; try { f = JSON.parse(line); } catch (err){ continue; }
        const ring = f.geometry && f.geometry.type === 'Polygon' && f.geometry.coordinates[0]; if (!ring || ring.length < 4) continue;
        const c = ring[0]; if (c[0] < w || c[0] > e || c[1] < s || c[1] > n) continue;
        const h = f.properties && +f.properties.height;
        features.push({ type: 'Feature', geometry: { type: 'Polygon', coordinates: [ring.map(p => [+p[0].toFixed(6), +p[1].toFixed(6)])] }, properties: { HEIGHT: h > 0 ? Math.min(450, h) : null, OCC_CLS: null } });
        if (features.length >= 20000) break;
      }
    }
    return reply(200, { type: 'FeatureCollection', quadkey: qk, files: urls.length, bytes, features }, true);
  } catch (e){
    return reply(502, { error: 'Microsoft building data unavailable: ' + e.message });
  }
};
