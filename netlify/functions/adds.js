// Copied from Fly the Route (keep in step), 14-Dec-2026; v0.2 adds ?meta=1 (the layer's own description, for its last-edit date),
// used by the shared site/obstacles.js. Fly the Route — v0.1 (10-Dec-2026): pass-through to the FAA's Aeronautical Data Delivery Service (ADDS) open-data
// feature services, used only if the browser can't query them directly (CORS). Read-only; a fixed list of services.
// Source: FAA AIS on ArcGIS Online, https://adds-faa.opendata.arcgis.com (public, no key).
// No npm packages (App Conventions §1).
//
// GET /.netlify/functions/adds?svc=Class_Airspace&<the ArcGIS query parameters>

const BASE = 'https://services6.arcgis.com/ssFJjBXIUyZDrSYZ/arcgis/rest/services/';
const OK = new Set(['Class_Airspace', 'Special_Use_Airspace', 'US_Airport', 'NAVAIDSystem', 'DesignatedPoints', 'Runways', 'Digital_Obstacle_File', 'ATS_Route']);   // v0.77: airways

exports.handler = async (event) => {
  const q = Object.assign({}, (event && event.queryStringParameters) || {});
  const svc = q.svc; delete q.svc;
  if (!OK.has(svc)) return { statusCode: 400, headers: { 'Content-Type': 'text/plain; charset=utf-8' }, body: 'Unknown service' };
  const url = q.meta ? BASE + svc + '/FeatureServer/0?f=json' : BASE + svc + '/FeatureServer/0/query?' + new URLSearchParams(q).toString();
  try {
    const res = await fetch(url);
    const body = await res.text();
    return {
      statusCode: res.status,
      headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': res.ok ? 'public, max-age=21600' : 'no-store' },
      body,
    };
  } catch (e) {
    return { statusCode: 502, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }, body: 'ADDS unavailable: ' + e.message };
  }
};
