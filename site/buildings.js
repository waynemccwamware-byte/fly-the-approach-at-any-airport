/* GeezerGeek Pilot — shared 3-D buildings (site/buildings.js), window.GGP_BLD.
   v1.0 (15-Dec-2026, Wayne, Fly the Approach at 0Q5 Shelter Cove: cottages and small motels were drawn as office blocks).
   Copy this file unchanged between apps (like obstacles.js / pfd.js); never edit a copy in place.

   What it does
   - fema(lat, lon, km): FEMA USA Structures footprints (US only; public domain) with their occupancy fields OCC_CLS / PRIM_OCC
     and FEMA's HEIGHT where measured. Queried straight from the page (no key), 2,000 a page.
   - join(fema, other): FEMA has no height at many places (0Q5: none of 572); Microsoft's machine-estimated heights are joined
     onto FEMA footprints whose box holds the Microsoft footprint's centre.
   - kind(props, area, dims): a building type — house, mobile, lodging, apartments, commercial, civic, industrial, farm, shed —
     from FEMA's occupancy, else the OpenStreetMap building tag, else size and shape.
   - build(THREE, features, { toXZ, hAt, Y, dof }): merged meshes — walls by facade (house siding with windows, motel doors
     and windows, apartment windows, storefront, office ribbon windows, metal), roofs by type (gable, hip, low gable, flat).
     The ridge (or roof) sits at the data height; the eaves are lower. Heights are true size, not terrain-exaggerated.
     dof: FAA DOF building obstacles. Each one inside or within 8 m of a footprint is "absorbed": that building is drawn at
     the FAA's height (the tallest absorbed point, measured from the ground at the point) and the obstacle's own box is
     dropped (returned in .absorbed) — the FAA height stays the one used for clearance and labels.
   - single(THREE, { seed, h }): one stand-alone building (base 0, top h) for an FAA building with no footprint near it,
     styled by height (house-like with a hip roof up to ~12 m, then apartments, then offices). obstacles.js v1.6 uses it.
   v1.1 (15-Dec-2026, Wayne, KSMO: a building on the RWY 21 threshold): opt.keepOff = runway polygons (x/z); a footprint with its
   centre or any corner on one is left out.
   v1.2 (15-Dec-2026, Wayne, Fly the Route at KHPN: pitched roofs sunk into the ground): heights are measured from the highest
   ground under the footprint (houses, small buildings) or its middle (large ones), not the lowest, so the uphill walls show; and
   opt.lift = how far the app draws its ground above the terrain model (Fly the Route's airport imagery +2 m, Fly the Approach's
   inner ring +1.2 m), so buildings stand on the ground as drawn.
   A picture aid only: the FAA obstacles stay the only obstacles checked. */
(function(){
  const VERSION = '1.2';
  const FEMA = 'https://services2.arcgis.com/FiaPA4ga0iQKduv3/ArcGIS/rest/services/USA_Structures_View/FeatureServer/0';
  const hash = s => { s = String(s); let h = 2166136261; for (let i = 0; i < s.length; i++){ h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return ((h >>> 0) % 100003) / 100003; };
  const pick = (arr, r) => arr[Math.min(arr.length - 1, Math.floor(r * arr.length))];

  /* ---------------- data ---------------- */
  // FEMA within km of a point, at most `cap` buildings: the box shrinks (2 → 1.4 → 1 → 0.7 km) until FEMA's count fits, then
  // the pages (2,000 each) are fetched 3 at a time. Dense fields (KSMO ~37,000 within 1.5 NM) would otherwise bog phones down.
  async function fema(lat, lon, km, opt){
    opt = opt || {}; const cap = opt.cap || 12000, where = opt.where || '1=1';
    const tm = (url, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); return fetch(url, { signal: c.signal }).then(r => r.ok ? r.json() : null).catch(() => null).finally(() => clearTimeout(t)); };
    const env = k => { const dLat = k / 111.32, dLon = dLat / Math.max(.2, Math.cos(lat * Math.PI / 180)); return [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map(v => v.toFixed(5)).join(','); };
    const base = k => ({ where, geometry: env(k), geometryType: 'esriGeometryEnvelope', inSR: '4326', spatialRel: 'esriSpatialRelIntersects' });
    let k = km, n = null;
    for (const kk of [km, km * .7, km * .5, km * .35]){ k = kk; const j = await tm(FEMA + '/query?' + new URLSearchParams(Object.assign(base(kk), { returnCountOnly: 'true', f: 'json' })), 15000);
      if (!j || j.count == null) return []; n = j.count; if (n <= cap) break; }
    n = Math.min(n, cap); const offs = []; for (let off = 0; off < n; off += 2000) offs.push(off);
    const out = [];
    for (let i = 0; i < offs.length; i += 3){
      const got = await Promise.all(offs.slice(i, i + 3).map(off => tm(FEMA + '/query?' + new URLSearchParams(Object.assign(base(k), {
        outFields: 'OBJECTID,HEIGHT,OCC_CLS,PRIM_OCC,SQMETERS', outSR: '4326', geometryPrecision: '6', orderByFields: 'OBJECTID', resultOffset: String(off), resultRecordCount: '2000', f: 'geojson' })), 25000)));
      got.forEach(j => ((j && j.features) || []).forEach(x => { x.properties = Object.assign({ SRC: 'FEMA' }, x.properties || {}); out.push(x); }));
    }
    out.km = k; return out;
  }
  const ringOf = f => { const g = f && f.geometry; if (!g) return null; return g.type === 'Polygon' ? g.coordinates[0] : g.type === 'MultiPolygon' ? g.coordinates[0][0] : null; };
  // Microsoft heights onto FEMA footprints: a 0.0005° grid of FEMA boxes; the Microsoft footprint's vertex mean must fall in one
  function join(base, other){
    const G = new Map(), K = (x, y) => Math.floor(x / .0005) + ',' + Math.floor(y / .0005), boxes = [];
    base.forEach(f => { const r = ringOf(f); if (!r) return; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; r.forEach(([x, y]) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); });
      const b = { f, r, x0, y0, x1, y1 }; boxes.push(b);
      for (let i = Math.floor(x0 / .0005); i <= Math.floor(x1 / .0005); i++) for (let k = Math.floor(y0 / .0005); k <= Math.floor(y1 / .0005); k++){ const key = i + ',' + k; (G.get(key) || G.set(key, []).get(key)).push(b); } });
    let n = 0;
    (other || []).forEach(m => { const pr = m.properties || {}; if (!(pr.HEIGHT > 0)) return; const r = ringOf(m); if (!r) return;
      let cx = 0, cy = 0; const L = r.length - 1 || 1; for (let i = 0; i < L; i++){ cx += r[i][0]; cy += r[i][1]; } cx /= L; cy /= L;
      const hit = (G.get(K(cx, cy)) || []).find(b => cx >= b.x0 && cx <= b.x1 && cy >= b.y0 && cy <= b.y1 && inPoly([cx, cy], b.r));
      if (hit){ const p = hit.f.properties; if (!(p.HEIGHT > 0)){ p.HEIGHT_EST = Math.max(p.HEIGHT_EST || 0, pr.HEIGHT); n++; } } });
    return n;
  }
  function inPoly(p, ring){ let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++){ const a = ring[i], b = ring[j];
    if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1] || 1e-12) + a[0]) c = !c; } return c; }

  /* ---------------- types ---------------- */
  const TAGS = [
    [/^(hotel|motel|hostel|guest_house)$/, 'lodging'],
    [/^(static_caravan|caravan|mobile_home)$/, 'mobile'],
    [/^(house|detached|semidetached_house|terrace|bungalow|cabin|hut|farmhouse|villa)$/, 'house'],
    [/^(apartments|residential|dormitory)$/, 'apartments'],
    [/^(commercial|retail|office|supermarket|kiosk|shop)$/, 'commercial'],
    [/^(school|university|college|kindergarten|church|cathedral|chapel|mosque|temple|civic|public|government|hospital|fire_station|police|sports_hall)$/, 'civic'],
    [/^(industrial|warehouse|hangar|factory|manufacture|service|transportation|storage_tank)$/, 'industrial'],
    [/^(farm|barn|farm_auxiliary|greenhouse|stable|cowshed)$/, 'farm'],
    [/^(garage|garages|shed|carport|roof)$/, 'shed'],
  ];
  // area m², dims { L, W } of the oriented box, ht m or null
  function kind(pr, area, dims, ht){
    const P = String(pr.PRIM_OCC || ''), O = String(pr.OCC_CLS || ''), T = String(pr.TAG || '');
    const tag = T && (TAGS.find(([re]) => re.test(T)) || [])[1];
    if (/Temporary Lodging/i.test(P)) return 'lodging';
    if (/Manufactured/i.test(P)) return 'mobile';
    if (/Single Family/i.test(P)) return area > 650 ? 'apartments' : area < 25 ? 'shed' : 'house';
    if (/Multi/i.test(P)) return area > 260 || ht > 8.5 ? 'apartments' : 'house';
    if (O === 'Residential') return area < 25 ? 'shed' : area > 320 || ht > 9 ? 'apartments' : 'house';
    if (tag) return tag === 'house' && area > 650 ? 'apartments' : tag;
    if (O === 'Commercial') return 'commercial';
    if (O === 'Industrial') return 'industrial';
    if (O === 'Agriculture') return 'farm';
    if (/Education|Government|Assembly/.test(O)) return 'civic';
    if (O === 'Utility and Misc') return area < 80 ? 'shed' : 'industrial';
    // no type: size and shape (most Microsoft and untagged OSM footprints)
    if (area < 30) return 'shed';
    if (area <= 320 && !(ht > 9.5)) return 'house';
    if (area > 1500 && !(ht > 14)) return 'industrial';
    return ht > 9.5 ? 'apartments' : 'commercial';
  }
  const DEF_H = { house: 6, mobile: 4.2, lodging: 7, apartments: 10, commercial: 4.5, civic: 8, industrial: 8, farm: 7, shed: 3.5 };
  const FLOOR = { house: 3, mobile: 3, lodging: 3, apartments: 3.1, commercial: 3.8, civic: 3.6, industrial: 5, farm: 5, shed: 3 };
  const WALLS = {
    house: ['#f2efe6', '#e8dcc3', '#d9cbb0', '#c9d3d6', '#b8c4b0', '#a88c6e', '#ece6dc', '#9fb0bd', '#d8c6a6', '#c2b6a3'],
    mobile: ['#eef0ee', '#e4e0d4', '#cfd8dc'], lodging: ['#efe8d8', '#e6d2b5', '#d8e2e2', '#f1e3c8', '#c9b99c'],
    apartments: ['#e9e4da', '#d8cbb5', '#cfd6da', '#e2d4bf'], commercial: ['#e3e0da', '#d6cfc2', '#c9c6bf', '#e8e1d0'],
    civic: ['#e4ddcf', '#d9d2c4', '#cfc6b4'], industrial: ['#c9ccd0', '#dcdfe2', '#b7bcc2', '#c7c1b5'], farm: ['#9b3b2f', '#d7d2c7', '#8b8f94', '#a9a08f'], shed: ['#c8c2b6', '#a9a394', '#d9d4ca'] };
  const ROOFS = { pitched: ['#4a4d52', '#5b4a3f', '#6b5f55', '#3d4046', '#7a5a48', '#58606a', '#6a4436'], metal: ['#9aa0a6', '#7e858c', '#b2b6ba', '#6f7a72'], flat: ['#8f8d88', '#a3a19b', '#7d7b77'] };

  /* ---------------- textures (white with dark glass; vertex colours tint the walls) ---------------- */
  const TEX = new WeakMap();
  function textures(THREE){
    if (TEX.has(THREE)) return TEX.get(THREE);
    const mk = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); draw(x, w, h);
      const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; return t; };
    const glass = '#3e4a55', trim = '#f7f7f4';
    // canvas top = the top of a floor (just under the eaves or the floor above); windows in the upper middle
    const win = (x, X, Y, W, H) => { x.fillStyle = trim; x.fillRect(X - 2, Y - 2, W + 4, H + 4); x.fillStyle = glass; x.fillRect(X, Y, W, H); x.fillStyle = '#56636f'; x.fillRect(X, Y, W, H * .3); };
    const T = {
      // house: one floor 3 m, a tile 4.5 m wide: faint lap siding and one window 1.2 × 1.3 m
      res: { tex: mk(96, 64, (x, w, h) => { x.fillStyle = 'rgba(0,0,0,.07)'; for (let y = 3; y < h; y += 5) x.fillRect(0, y, w, 1); win(x, 36, 14, 26, 28); }), w: 4.5 },
      // motel: tile 4 m: a door and a window
      motel: { tex: mk(96, 64, (x, w, h) => { x.fillStyle = 'rgba(0,0,0,.05)'; for (let y = 4; y < h; y += 6) x.fillRect(0, y, w, 1);
        x.fillStyle = '#6b5446'; x.fillRect(12, 12, 18, 52); x.fillStyle = trim; x.fillRect(10, 10, 22, 2); win(x, 50, 16, 30, 22); }), w: 4 },
      // apartments / civic: tile 3.5 m × one floor, a wide window
      punch: { tex: mk(64, 64, (x) => { win(x, 12, 14, 40, 26); }), w: 3.5 },
      // storefront: tile 6 m, glass across most of the floor
      store: { tex: mk(128, 64, (x) => { x.fillStyle = glass; x.fillRect(6, 14, 116, 46); x.fillStyle = '#56636f'; x.fillRect(6, 14, 116, 10); x.fillStyle = trim; for (let c = 6; c <= 122; c += 29) x.fillRect(c, 14, 3, 46); }), w: 6 },
      // offices: ribbon windows (the look obstacles.js v1.5 gave every FAA building)
      office: { tex: mk(64, 64, (x, w) => { x.fillStyle = glass; x.fillRect(0, 12, w, 30); x.fillStyle = '#5d6b78'; x.fillRect(0, 12, w, 9); x.fillStyle = '#e0ddd6'; for (let c = 0; c < 4; c++) x.fillRect(c * 16, 12, 2, 30); }), w: 8 },
      // metal: vertical ribs, no windows
      metal: { tex: mk(64, 64, (x, w, h) => { x.fillStyle = 'rgba(0,0,0,.10)'; for (let c = 0; c < w; c += 8) x.fillRect(c, 0, 2, h); }), w: 2 },
    };
    TEX.set(THREE, T); return T;
  }
  const FACADE = (k, floors) => k === 'house' || k === 'mobile' ? 'res' : k === 'lodging' ? (floors <= 3 ? 'motel' : 'punch') : k === 'apartments' || k === 'civic' ? 'punch'
    : k === 'commercial' ? (floors <= 1 ? 'store' : floors <= 3 ? 'punch' : 'office') : 'metal';

  /* ---------------- geometry helpers (x/z metres, y up) ---------------- */
  const area2 = pts => { let a = 0; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) a += (pts[j][0] + pts[i][0]) * (pts[j][1] - pts[i][1]); return Math.abs(a / 2); };
  // the smallest box lined up with one of the footprint's edges: centre, unit axis u (long side), L ≥ W
  function obb(pts){
    let best = null;
    for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz); if (l < .5) continue;
      const u = [dx / l, dz / l], v = [-u[1], u[0]]; let u0 = 1e9, u1 = -1e9, v0 = 1e9, v1 = -1e9;
      for (const p of pts){ const s = p[0] * u[0] + p[1] * u[1], t = p[0] * v[0] + p[1] * v[1]; u0 = Math.min(u0, s); u1 = Math.max(u1, s); v0 = Math.min(v0, t); v1 = Math.max(v1, t); }
      const A = (u1 - u0) * (v1 - v0); if (!best || A < best.A) best = { A, u, v, u0, u1, v0, v1 }; }
    if (!best) return null;
    const cs = (best.u0 + best.u1) / 2, ct = (best.v0 + best.v1) / 2, c = [best.u[0] * cs + best.v[0] * ct, best.u[1] * cs + best.v[1] * ct];
    let L = best.u1 - best.u0, W = best.v1 - best.v0, u = best.u; if (W > L){ const t = L; L = W; W = t; u = best.v; }
    return { c, u, v: [-u[1], u[0]], L, W, A: best.A };
  }

  /* ---------------- build ---------------- */
  function build(THREE, feats, opt){
    const { toXZ, hAt } = opt, Y = opt.Y || (h => h), T = textures(THREE);
    const B = {}; Object.keys(T).forEach(k => { B[k] = { pos: [], uv: [], col: [] }; });
    const R = { pos: [], col: [] }, tmp = new THREE.Color(), counts = {}; let n = 0;
    // FAA building obstacles: which footprint each falls in (or within 8 m of)
    const dof = (opt.dof || []).map(o => ({ o, P: toXZ([o.lat, o.lon]) }));
    const absorbed = new Set();
    const wall = (F, a, b, y0, y1, col, eave, fh, tw, u0) => {   // one quad; v counts floors down from the eaves
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]); if (L < .05) return;
      const ua = u0 / tw, ub = (u0 + L) / tw, va0 = (y0 - eave) / fh, va1 = (y1 - eave) / fh;
      F.pos.push(a[0], y0, a[1], b[0], y0, b[1], b[0], y1, b[1], a[0], y0, a[1], b[0], y1, b[1], a[0], y1, a[1]);
      F.uv.push(ua, va0, ub, va0, ub, va1, ua, va0, ub, va1, ua, va1);
      for (let k = 0; k < 6; k++) F.col.push(col.r, col.g, col.b);
    };
    const tri = (A, Bp, C, col) => { R.pos.push(A[0], A[1], A[2], Bp[0], Bp[1], Bp[2], C[0], C[1], C[2]); for (let k = 0; k < 3; k++) R.col.push(col.r, col.g, col.b); };
    const quad = (A, Bp, C, D, col) => { tri(A, Bp, C, col); tri(A, C, D, col); };
    const gableTri = (F, A, Bp, C, col, eave, fh, tw) => {   // triangle wall at a gable end (A, B on the eaves, C the ridge)
      const L = Math.hypot(Bp[0] - A[0], Bp[2] - A[2]) || 1;
      F.pos.push(A[0], A[1], A[2], Bp[0], Bp[1], Bp[2], C[0], C[1], C[2]); F.uv.push(0, (A[1] - eave) / fh, L / tw, (Bp[1] - eave) / fh, L / 2 / tw, (C[1] - eave) / fh);
      for (let k = 0; k < 3; k++) F.col.push(col.r, col.g, col.b);
    };

    for (const f of feats){
      const ring = ringOf(f); if (!ring || ring.length < 4) continue;
      const pr = f.properties || {}, id = f.id != null ? f.id : pr.OBJECTID != null ? pr.OBJECTID : ring[0].join(',');
      const pts = ring.map(([lon, lat]) => toXZ([lat, lon])); if (pts.length > 1 && pts[0][0] === pts[pts.length - 1][0] && pts[0][1] === pts[pts.length - 1][1]) pts.pop(); if (pts.length < 3) continue;
      const area = area2(pts); if (area < 6) continue;
      if (opt.keepOff && opt.keepOff.length){ let cx = 0, cz = 0; pts.forEach(p => { cx += p[0]; cz += p[1]; }); const cen = [cx / pts.length, cz / pts.length];
        if (opt.keepOff.some(R => inPoly(cen, R) || pts.some(p => inPoly(p, R)))){ counts.offRunway = (counts.offRunway || 0) + 1; continue; } }
      const box = obb(pts); if (!box) continue;
      const LIFT = opt.lift || 0, gs = pts.map(p => hAt(p[0], p[1])), gMin = Math.min(...gs), gMax = Math.max(...gs);
      // FAA points that belong to this building
      let dofTop = null;
      if (dof.length){ const rr = Math.hypot(box.L, box.W) / 2 + 8;
        for (const d of dof){ if (absorbed.has(d.o)) continue; const dx = d.P[0] - box.c[0], dz = d.P[1] - box.c[1]; if (dx * dx + dz * dz > rr * rr) continue;
          let ok = inPoly(d.P, pts); if (!ok){ let m = Infinity; for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length], vx = b[0] - a[0], vz = b[1] - a[1], L2 = vx * vx + vz * vz || 1,
              k = Math.max(0, Math.min(1, ((d.P[0] - a[0]) * vx + (d.P[1] - a[1]) * vz) / L2)); m = Math.min(m, Math.hypot(d.P[0] - a[0] - k * vx, d.P[1] - a[1] - k * vz)); } ok = m <= 8; }
          if (ok){ absorbed.add(d.o); const t = Y(hAt(d.P[0], d.P[1])) + LIFT + d.o.agl / 3.28084; dofTop = dofTop == null ? t : Math.max(dofTop, t); } } }
      const hData = pr.HEIGHT > 0 ? Math.min(450, pr.HEIGHT) : pr.HEIGHT_EST > 0 ? Math.min(450, pr.HEIGHT_EST) : null;
      const k = kind(pr, area, box, hData); counts[k] = (counts[k] || 0) + 1; n++;
      const r = hash(id), r2 = hash(id + 'b'), r3 = hash(id + 'c');
      const base = Y(gMin) - 1, g0 = Y(area <= 600 ? gMax : (gMin + gMax) / 2) + LIFT;   // v1.2: height from the high side (small) or the middle (large)
      let top = g0 + Math.max(2.6, hData || DEF_H[k]);
      if (dofTop != null) top = Math.max(top, dofTop);   // the FAA's surveyed height wins upward
      const H = top - g0;
      // roof
      const rect = area / box.A, maxW = k === 'industrial' || k === 'farm' ? 45 : 22;
      let roof = 'flat', tanP = 0;
      if (rect >= .72 && box.W <= maxW && box.W >= 3){
        if (k === 'house') { roof = r2 < .55 ? 'gable' : 'hip'; tanP = Math.tan((22 + 10 * r3) * Math.PI / 180); }
        else if (k === 'mobile' || k === 'shed') { roof = 'gable'; tanP = Math.tan((k === 'shed' ? 18 : 12) * Math.PI / 180); }
        else if (k === 'lodging' && box.W <= 18) { roof = r2 < .6 ? 'hip' : 'gable'; tanP = Math.tan(24 * Math.PI / 180); }
        else if (k === 'apartments' && box.W <= 18) { roof = 'hip'; tanP = Math.tan(24 * Math.PI / 180); }
        else if (k === 'civic' && box.W <= 18 && r2 < .4) { roof = 'hip'; tanP = Math.tan(22 * Math.PI / 180); }
        else if (k === 'farm') { roof = 'gable'; tanP = Math.tan(30 * Math.PI / 180); }
        else if (k === 'industrial') { roof = 'gable'; tanP = Math.tan(8 * Math.PI / 180); }
      }
      let rise = roof === 'flat' ? 0 : box.W / 2 * tanP;
      const minEave = k === 'industrial' || k === 'farm' ? 3.5 : 2.5;
      if (roof !== 'flat' && H - rise < minEave){ rise = H - minEave; tanP = rise / (box.W / 2); if (tanP < Math.tan(7 * Math.PI / 180)){ roof = 'flat'; rise = 0; } }
      const eave = top - rise, fh = FLOOR[k], floors = Math.max(1, Math.round((eave - g0) / fh));
      const fac = FACADE(k, floors), F = B[fac], tw = T[fac].w;
      const wc = tmp.set(pick(WALLS[k], r)).clone();
      for (let i = 0; i < pts.length; i++){ const a = pts[i], b = pts[(i + 1) % pts.length], L = Math.hypot(b[0] - a[0], b[1] - a[1]);
        wall(F, a, b, base, eave, wc, eave, fh, tw, -((L % tw) / 2)); }
      // roof surfaces
      if (roof === 'flat'){
        const rc = tmp.set(pick(k === 'house' || k === 'lodging' ? ROOFS.pitched : ROOFS.flat, r3)).clone();
        let tr; try { tr = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(p[0], p[1])), []); } catch (e){ tr = []; }
        tr.forEach(t => tri([pts[t[0]][0], top, pts[t[0]][1]], [pts[t[1]][0], top, pts[t[1]][1]], [pts[t[2]][0], top, pts[t[2]][1]], rc));
      } else {
        const rc = tmp.set(pick(k === 'industrial' || k === 'farm' || k === 'mobile' || k === 'shed' ? ROOFS.metal : ROOFS.pitched, r3)).clone();
        const o = k === 'industrial' ? .3 : .45, hl = box.L / 2, hw = box.W / 2, eo = eave - o * tanP;
        const at = (s, t, y) => [box.c[0] + box.u[0] * s + box.v[0] * t, y, box.c[1] + box.u[1] * s + box.v[1] * t];
        if (roof === 'gable'){
          const a1 = at(-hl - o, -hw - o, eo), a2 = at(hl + o, -hw - o, eo), r1 = at(-hl - o, 0, top), r2p = at(hl + o, 0, top), b1 = at(-hl - o, hw + o, eo), b2 = at(hl + o, hw + o, eo);
          quad(a1, a2, r2p, r1, rc); quad(b2, b1, r1, r2p, rc);
          gableTri(F, at(-hl, -hw, eave), at(-hl, hw, eave), at(-hl, 0, top), wc, eave, fh, tw);
          gableTri(F, at(hl, hw, eave), at(hl, -hw, eave), at(hl, 0, top), wc, eave, fh, tw);
        } else {
          const rl = Math.max(0, hl - hw), c1 = at(-hl - o, -hw - o, eo), c2 = at(hl + o, -hw - o, eo), c3 = at(hl + o, hw + o, eo), c4 = at(-hl - o, hw + o, eo), p1 = at(-rl, 0, top), p2 = at(rl, 0, top);
          quad(c1, c2, p2, p1, rc); quad(c3, c4, p1, p2, rc); tri(c2, c3, p2, rc); tri(c4, c1, p1, rc);
        }
        // close the top of the walls under the roof (seen through the eaves gap from low angles)
        let tr; try { tr = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(p[0], p[1])), []); } catch (e){ tr = []; }
        const dk = wc.clone().multiplyScalar(.55); tr.forEach(t => tri([pts[t[0]][0], eave - .02, pts[t[0]][1]], [pts[t[1]][0], eave - .02, pts[t[1]][1]], [pts[t[2]][0], eave - .02, pts[t[2]][1]], dk));
      }
    }

    const group = new THREE.Group(), mats = [];
    Object.keys(B).forEach(key => { const F = B[key]; if (!F.pos.length) return;
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(F.pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(F.uv, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(F.col, 3)); g.computeVertexNormals();
      const m = new THREE.MeshLambertMaterial({ map: T[key].tex, vertexColors: true, side: THREE.DoubleSide }); mats.push(m);
      const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; mesh.userData.bld = key; group.add(mesh); });
    if (R.pos.length){ const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(R.pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(R.col, 3)); g.computeVertexNormals();
      const m = new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide }); mats.push(m); const mesh = new THREE.Mesh(g, m); mesh.castShadow = mesh.receiveShadow = true; mesh.userData.bld = 'roof'; group.add(mesh); }
    return { group, absorbed, counts, n, dispose(){ group.traverse(c => { if (c.geometry) c.geometry.dispose(); }); mats.forEach(m => m.dispose()); } };
  }

  // one building, base at y = 0, top at h (FAA building with no footprint nearby); square-ish, sized by height
  function single(THREE, o){
    const h = Math.max(3, o.h), r = o.seed != null ? o.seed : .5, k = h <= 12 ? 'house' : h <= 24 ? 'apartments' : 'commercial';
    const W = k === 'house' ? 8 + 4 * r : Math.max(14, Math.min(50, h * (.5 + .3 * r))), L = W * (1.2 + .5 * ((r * 7) % 1));
    const pts = [[-L / 2, -W / 2], [L / 2, -W / 2], [L / 2, W / 2], [-L / 2, W / 2]];
    // reuse build() with a flat local frame: toXZ passes metres straight through, ground at 0
    const f = { type: 'Feature', id: 'faa-' + r, geometry: { type: 'Polygon', coordinates: [pts.concat([pts[0]]).map(p => [p[0], p[1]])] },
      properties: { HEIGHT: h, TAG: k === 'house' ? 'house' : k === 'apartments' ? 'apartments' : 'office' } };
    const b = build(THREE, [f], { toXZ: p => [p[1], p[0]], hAt: () => 0, Y: y => y });
    b.group.userData.mats = []; b.group.traverse(c => { if (c.material) b.group.userData.mats.push(c.material); });
    return b.group;
  }

  window.GGP_BLD = { version: VERSION, fema, join, kind, build, single, FEMA };
})();
