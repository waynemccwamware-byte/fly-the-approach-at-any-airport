// Mexican Airstrips — v1.42 (10-Dec-2026, Wayne): OpenStreetMap buildings around an airstrip for the 3-D view and Fly the approach
// (copied from Fly the Route's osmbld.js v0.79 — keep the two in step). Read from the OSM main API one box per airport (about 2 km each way, smaller if OSM says the box holds too much),
// the same way Mexican Airstrips' osm.js reads aeroway features; Netlify's CDN keeps each airport's answer for a week, so each
// airport costs OSM one request a week at most. Overpass is not used (overpass-api.de answered "permanently banned" on
// 10-Dec-2026 and its mirrors returned error pages). No npm packages (App Conventions §1). Data © OpenStreetMap contributors, ODbL.
//
// GET /.netlify/functions/osmbld?lat=24.07272&lon=-110.36250   (rounded to 4 decimals = the cache key)
// → GeoJSON polygons: properties { id, HEIGHT (m, from height or building:levels × 3.2, else null), OCC_CLS (FEMA-style use) }

const UA = 'GeezerGeekPilot-AirfieldKML/1.42 (+https://airfield-kml-builder.netlify.app)';
const USE = [
  [/^(house|residential|apartments|detached|semidetached_house|terrace|bungalow|dormitory|cabin|hut)$/, 'Residential'],
  [/^(commercial|retail|office|hotel|supermarket|kiosk|shop)$/, 'Commercial'],
  [/^(industrial|warehouse|hangar|factory|manufacture|storage_tank|service|transportation)$/, 'Industrial'],
  [/^(school|university|college|kindergarten)$/, 'Education'],
  [/^(church|cathedral|chapel|mosque|temple|stadium|sports_hall|civic|public)$/, 'Assembly'],
  [/^(government|hospital|fire_station|police)$/, 'Government'],
  [/^(farm|barn|farm_auxiliary|greenhouse|stable|cowshed)$/, 'Agriculture'],
  [/^(garage|garages|shed|roof|carport)$/, 'Utility and Misc'],
];
const reply = (code, obj, cache) => ({
  statusCode: code,
  headers: Object.assign({ 'Content-Type': 'application/json; charset=utf-8' }, cache ? {
    'Cache-Control': 'public, max-age=3600', 'Netlify-CDN-Cache-Control': 'public, durable, s-maxage=604800', 'Netlify-Vary': 'query=lat|lon',
  } : { 'Cache-Control': 'no-store' }),
  body: JSON.stringify(obj),
});

async function box(lat, lon, km){
  const dLat = km / 111.32, dLon = dLat / Math.cos(lat * Math.PI / 180);
  const bbox = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map(v => v.toFixed(5)).join(',');
  const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 20000);
  try { return await fetch(`https://api.openstreetmap.org/api/0.6/map.json?bbox=${bbox}`, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: ctl.signal }); }
  finally { clearTimeout(t); }
}

exports.handler = async (event) => {
  const q = (event && event.queryStringParameters) || {};
  const lat = Math.round(+q.lat * 1e4) / 1e4, lon = Math.round(+q.lon * 1e4) / 1e4;
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 85) return reply(400, { error: 'lat, lon' });
  let res = null, used = 0;
  try {
    for (const km of [2, 1.2, 0.6]){ res = await box(lat, lon, km); used = km; if (res.ok) break; if (res.status !== 400 && res.status !== 509) break; }   // 400 = too many nodes in the box
    if (!res.ok) return reply(502, { error: 'OpenStreetMap answered ' + res.status });
    const j = await res.json(), els = j.elements || [], nodes = new Map();
    els.forEach(e => { if (e.type === 'node') nodes.set(e.id, [e.lon, e.lat]); });
    const features = [];
    els.forEach(e => {
      if (e.type !== 'way' || !e.tags || !e.tags.building || !e.nodes || e.nodes.length < 4) return;
      const ring = e.nodes.map(id => nodes.get(id)).filter(Boolean); if (ring.length < 4) return;
      const t = e.tags, h = parseFloat(String(t.height || '').replace(',', '.')), lv = parseFloat(t['building:levels']);
      const HEIGHT = h > 0 ? Math.min(450, h) : lv > 0 ? Math.min(450, lv * 3.2) : null;
      const use = (USE.find(([re]) => re.test(t.building)) || [])[1] || null;
      features.push({ type: 'Feature', id: 'osm-' + e.id, geometry: { type: 'Polygon', coordinates: [ring.map(c => [+c[0].toFixed(6), +c[1].toFixed(6)])] }, properties: { HEIGHT, OCC_CLS: use, TAG: t.building } });   // v0.17 (15-Dec-2026): TAG = OSM building=* for buildings.js types
    });
    return reply(200, { type: 'FeatureCollection', km: used, features }, true);
  } catch (e){
    return reply(502, { error: 'OpenStreetMap unavailable: ' + e.message });
  }
};
