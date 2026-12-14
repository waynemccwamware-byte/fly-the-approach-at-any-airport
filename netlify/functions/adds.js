// Shared by Fly the Route, Fly the Approach and Mexican Airstrips (keep the three identical; App Conventions §3m).
// v0.3 (14-Dec-2026, Wayne: the FAA's "Too many requests"): good answers kept in Netlify's CDN for a day (durable, shared by everyone,
// stale for up to a week while refreshing, cleared by a deploy); errors, including the FAA's 200-with-error-body, never kept.
// v0.2 (14-Dec-2026) adds ?meta=1 (the layer's own description, for its last-edit date),
// used by the shared site/obstacles.js. Fly the Route — v0.1 (10-Dec-2026): pass-through to the FAA's Aeronautical Data Delivery Service (ADDS) open-data
// feature services (Fly the Route sends every FAA query through here since its v1.20). Read-only; a fixed list of services.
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
    let good = res.ok; if (good){ try { good = !JSON.parse(body).error; } catch (e){ good = false; } }
    return {
      statusCode: res.status,
      headers: good
        ? { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=3600',
            'Netlify-CDN-Cache-Control': 'public, durable, max-age=86400, stale-while-revalidate=604800', 'Netlify-Vary': 'query' }
        : { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'Netlify-CDN-Cache-Control': 'no-store' },
      body,
    };
  } catch (e) {
    return { statusCode: 502, headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }, body: 'ADDS unavailable: ' + e.message };
  }
};
