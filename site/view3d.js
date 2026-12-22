/* Mexican Airstrips for your EFB and Sim — 3-D view.
   v1.94 (22-Dec-2026, Wayne): Open the plate, to the right of the Minimums row's button too (it was only on the minimums card).
   v1.93 (22-Dec-2026, Wayne, iPhone: a flutter while an airport loads, then "3-D view unavailable: null is not an object"): data that
   arrives while the view is still loading no longer throws it away and starts over, it joins the load; a graphics context that comes
   back dead (memory short) is asked for again; one lost later rebuilds the view once; else a Try again button. Tiles of the last
   airport are dropped when another is opened, and the old canvases are emptied at once.
   v1.92 (22-Dec-2026, Wayne): Straight-in opens the longest final that passes the terrain checks instead of dropping back to
   Pattern; the path-conflict card lists every conflict, the worst first, and the strip names the worst.
   v1.91 (22-Dec-2026, Wayne): the minimums card tells "no answer" (with Try again) from "could not be read".
   v1.90 (22-Dec-2026, Wayne): instrument approach minimums (DA / MDA) from the FAA plate, as needed, through the page's
   data.mins (no-op without it): a Minimums button and card in the Fly panel, the line you choose in the readout and on the PFD
   title. The three groundspeeds are 90 / 120 / 140 kt, the tops of approach
   categories A / B / C (14 CFR 97.3), and pick the category.
   At DA / MDA the flight pauses on a card with Continue (or keeps flying, a row in the panel).
   v1.88 (21-Dec-2026, Wayne, from Fly the Route): a moving sharp patch rides ahead of the aircraft beyond the field's sharp
   rings and squares (zoom 15/14/13 by height; 4 NM, 8 NM on computers), feathered, built over several frames, with its tiles
   prefetched along the path; imagery tiles decoded off the main thread.
   v1.87 (21-Dec-2026, Wayne): Auto camera: each clear stretch gets one fitted Chase-Orbit-Chase-Pilot-Chase in five equal parts (6–20 s,
   repeating on longer ones; Chase-Orbit-Chase for 18–30 s); Orbit and Pilot only from and back to Chase (≥3 s of Chase between); Orbit
   starts and ends on the Chase view, with no dissolve, and sways once over its shot, wider the longer it is (3°/s, 15–45°).
   v1.86 (21-Dec-2026, Wayne, preview): in videos the readout's text shrinks to the inset map's width; box and map share one width.
   v1.85 (21-Dec-2026, Wayne): Auto camera rotates on long clear stretches (Chase ~8 s, Orbit ~12 s, Chase ~8 s, Pilot ~8 s, repeating;
   only stretches of 20 s or more on screen); a flight with none keeps the one Orbit on its longest straight leg.
   v1.84 (21-Dec-2026, Wayne): in Auto camera, Orbit sways behind the aircraft (center-left-center-right-center, the view within
   45° of the course) instead of circling; Orbit picked by hand still circles all the way round. Auto camera never changes view in a turn (a switch moves to 2 s before the roll-in or 1 s
   after the rollout; the pattern's Pilot shot now starts on base, 2 s before the turn onto final).
   (Looking back had shown the coarser imagery behind the aircraft.)
   v1.83 (21-Dec-2026, Wayne): Auto camera (Fly panel Camera row: Auto camera / Fixed, on by default; Auto button in the flight bar's
   views): Chase, dissolving to Orbit on the longest straight leg and to Pilot on the final, back to Chase on short final; live and in videos.
   v1.88 (21-Dec-2026, Wayne): a moving sharp patch with prefetch beyond the field's sharp rings (from Fly the Route); Auto camera
   Pilot shots at most 5 s on screen (a third of their slot at most; the final's Pilot is its last 5 s); the readout moves below the red strip.
   v1.82 (21-Dec-2026, Wayne, KSBS RNAV (GPS) Z video): the path-conflict strip is red with white text, on screen and in the video; in the
   video the inset map keeps the share of the frame it has on screen (capped at a third of the height) instead of filling the readout's width.
   v1.81 (19-Dec-2026, Wayne): Record a video in the Fly panel (ported from Fly the Route v0.61–v1.02): 16:9 YouTube or 9:16 Shorts, With overlays
   (advisory bar, readout and inset map, PFD in the Pilot view, credit) or Clean map, the engine sound; fades in and out; MP4 where the browser can, else WebM.
   v1.80 (19-Dec-2026, Wayne): runway profile and grading moved to the shared site/ground.js (GGP_GROUND v1.0), the same code Fly the Route now uses; no change in how runways look here.
   v1.79 (17-Dec-2026, Wayne): tap the path in the inset map to jump the flight there; elsewhere still folds the map.
   v1.78 (17-Dec-2026, Wayne, KPRB VOR RWY 19): DME arcs and RF legs flown as one arc at a steady bank (not 25° turns at each 4° point); PFD distance on an arc is to the named fix. With approach data, the finals squares are one grid over the centerlines and each instrument final.
   v1.77 (17-Dec-2026, Wayne, KSMX RWY 30): sharp imagery squares along each instrument approach's own final (out to ~6.5 NM), not only the extended centerlines.
   v1.76 (17-Dec-2026, Wayne, KTRK: "odd terrain textures"): the 20 NM base ring keeps its full detail; approaches reaching farther get a coarser outer ring around it (was: the whole base ring grew and went coarse past 26 NM).
   v1.75 (17-Dec-2026, Wayne, Fly the Approach v0.27): instrument approaches from the FAA CIFP (data.iaps from the page; no-op
   without it, so Mexican Airstrips is unchanged). Phase 1: straight-in transitions from an IAF, or vectors to final from the
   IF; course reversals (HILPT, procedure turns) and the missed approach come in phase 2. Continuous descent: at or above
   every coded altitude to the FAF, then the coded vertical angle (else a constant angle the app works out) to the threshold
   crossing height. Lowest clearance over terrain / FAA obstacles shown in the Fly panel. Minimums: see the current chart.
   v0.72 (19-Nov-2026, from the approved SQA mockup); v0.77 pattern without AFAC elevation; v0.82 north-up start.
   v1.74 (16-Dec-2026, Wayne, Punta Chivato: trees in the water; computers can take more): trees.js v0.8 (blue-above-red = water,
   sea level rechecked when drawn); computers 40,000 trees on a 5 m grid (was 16,000 / 7 m); phones unchanged (6,000 / 7 m).
   v1.73 (15-Dec-2026, Wayne, prototype on a preview): simple 3-D trees and bushes (site/trees.js), placed from the imagery, look by region; ?trees=0 to compare.
   v1.72 (15-Dec-2026, Wayne, SQA: buildings gone): v1.71's comment swallowed over.add, so buildings were built but never shown.
   v1.71 (15-Dec-2026, Wayne; Fly the Route at KHPN: roofs sunk into the ground): buildings.js v1.2, buildings stand on the ground as
   drawn (lift 1.2 m) and take their height from the high side of the footprint.
   v1.70 (15-Dec-2026, Wayne, preview; KSMO): ramps and taxiways no longer veiled in tan (faint tint, thin edge lines, yellow taxiway
   centerlines); no buildings on runway pavement (buildings.js v1.1 keepOff).
   v1.69 (15-Dec-2026, Wayne, preview; 0Q5 Shelter Cove): buildings from the shared site/buildings.js — FEMA USA Structures in the US
   (building types) with Microsoft heights joined on, pitched roofs and facades by type; FAA buildings on a footprint raise it to the
   FAA height and lose their own box (obstacles.js v1.6).
   v1.68 (14-Dec-2026, Wayne, preview): sharper short finals: z17 imagery on z14 terrain from each threshold out to about 1 NM.
   v1.67 (14-Dec-2026, Wayne): labels a fixed 18 px tall on screen in any window (were 3.6% of the view height).
   v1.66 (14-Dec-2026, Wayne): Labels on / off in the flight bar (3-D labels and the obstacles' distance symbols), before Change and End (App Conventions §3n); v1.65 had it after End.
   v1.64 (14-Dec-2026, Wayne, KSAN RWY 27): each end's glidepath from data.gp — angle and TCH (FAA published or chosen, else 3° / 50 ft),
   aimed at the landing (displaced) threshold — for the visual-approach lines, Fly the approach's descent and flare, PFD targets and labels.
   v1.63 (14-Dec-2026, Wayne): tighter — 0.2 NM and 200 ft, closest 3 labeled.
   v1.62 (14-Dec-2026, Wayne): only obstacles within 0.3 NM of the finals / pattern legs and within 300 ft of the path get symbols and labels (closest 5).
   v1.61 (14-Dec-2026, Wayne): obstacle labels only for the closest few to the final or pattern (at most 5 plus the tallest), shorter text.
   v1.60 (14-Dec-2026, Wayne): obstacles drawn by FAA type from the shared site/obstacles.js (GGP_OBS.scene): lattice masts, pylons and
   wires, stacks, buildings, wind turbines, tanks …, paint and lights from the FAA codes; barber pole only if obstacles.js is missing.
   v1.59 (14-Dec-2026, Wayne): a shared approach's engine sound starts in the Fly tap (silent on iPhone in v1.58).
   v1.58 (14-Dec-2026, Wayne): Share the approach: View3D.setShare(fn) adds a Share button to the Fly panel; View3D.preset({rwy,kind,entry,ac,gs})
   opens a shared approach armed at its start (paused, one Fly button), or the panel with a note when it can't be followed as sent. No-ops unless the page calls them.
   v1.57 (12-Dec-2026, Wayne): Fly panel's Left / Right traffic buttons outlined dashed (published) or dotted (not published) when data.patPub is given; closing the view stops its engine sound.
   v1.56 (12-Dec-2026, Wayne): optional data.pattern.pub and data.patPub {AL,AR,BL,BR: pub|other|none} (Fly the Approach): unpublished pattern legs drawn as darker-cyan dots, Fly panel says published or ATC-only.
   v1.53 (12-Dec-2026, Wayne): runway profile smoothed over ~250 m (not a straight line) and pinned to published end elevations
   where given; painted threshold stripes (paved) and runway numbers/letters at each threshold.
   v1.52 (12-Dec-2026, Wayne, MMLT / MMTJ): terrain graded under every runway (line fit along the centerline, blended back over
   120 m); obstacle towers all drawn but only key ones labeled (near or above TPA, under a 3° final, or the tallest).
   v1.12 (02-Dec-2026, from the approved SBY mockup, Wayne: "the ramp view is awesome"):
   - three nested rings instead of one: the base ±20 NM (Esri z12 imagery, terrain z12), a middle ring ±3.9 km (Esri z15,
     terrain z13) and an inner ring ±580 m (Esri at the airfield's own depth, up to z18 ≈ 0.6 m/pixel; terrain z14). The
     base shows first; the two inner rings load after it and cut their own hole in the ring outside them. Their outer cells
     blend to the parent's heights so the rings meet without a step. Tiles are cached for the page, so reopening is quick.
   - sun shading (Lambert, low sun from the south-west) and object shadows near the ramp.
   - runways draped on the terrain in the 2-D map's surface colors with edge lines and a dashed centerline (was a black quad);
     OpenStreetMap ramp/taxiways draped; OSM hangar outlines raised to an assumed 5 m.
   - X-Plane tab (data.xp): the added ramp, tie-downs, windsock and every placed object as a simple shape at its catalog
     footprint and heading; heights and roof lines measured from the models in Wayne's X-Plane 12 install (02-Dec-2026).
     A "Ramp" view turns around the ramp. Pattern and visual approaches stay on the ForeFlight tab (as on the 2-D map, v0.84).
   - open() on the same runway only redraws the overlays (tab switch, objects added or turned), keeping the camera.
   Terrain: Terrain Tiles on AWS via netlify/functions/terrain.js. Imagery: Esri World Imagery. three.js r128 + OrbitControls.
   v1.25 (09-Dec-2026, Wayne): Fly the approach — straight-in 5 / 3 / 1 NM or left / right pattern from the 45° entry, low- or
   high-wing aircraft, groundspeed 75 / 100 / 125 kt, playback 1× / 2× / 4×, chase / orbit / pilot views, readout (see flyStep).
   v1.26 (09-Dec-2026): sharper finals: z16 imagery / z14 terrain patches along each extended centerline from 2.1 to about 5.2 NM.
   Advisory only: a picture, not for navigation.
   window.View3D.open(box, data) / close(). data = { a, b, labA, labB, widthM, rwys:[{poly, color}], aprons:[pts],
   taxi:[{pts, closed}], hangars:[pts], satZ, pattern, visuals, obstacles:[{lat, lon, agl, msl, type}] (v1.33), xp: null | { spot, ramp, objs:[{id, lat, lon, hdg, box}],
   ties:[{lat, lon, hdg}], sock } }  (points are [lat, lon]) */
(function(){
  const NM = 1852, FT = 3.28084, R = 6371008.8;
  const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
  // CDN fallback (12-Dec-2026, Wayne saw "could not load three.min.js"): jsDelivr now and then drops a request; try cdnjs, then unpkg (same r128 files)
  const THREE_URLS = ['https://cdn.jsdelivr.net/npm/three@0.128.0/build/three.min.js', 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'https://unpkg.com/three@0.128.0/build/three.min.js'];
  const ORBIT_URLS = ['https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js', 'https://unpkg.com/three@0.128.0/examples/js/controls/OrbitControls.js'];
  const ESRI = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/';
  const fmt = n => Math.round(n).toLocaleString('en-US'), r10 = n => Math.round(n / 10) * 10;
  // rings: half-width (m), mesh points per side, terrain zoom, imagery zoom (null = the airfield's own depth, max 18), lift (m)
  const RINGS = [{ half: 20 * NM, N: 321, tz: 12, iz: 12, lift: 0 }, { half: 3900, N: 261, tz: 13, iz: 15, lift: 0.6 }, { half: 580, N: 233, tz: 14, iz: null, lift: 1.2 }];
  let S = null;   // the live scene
  let PRE = null, preTimer = 0, shareFn = null;   // v1.58: a shared approach waiting for its scene; the page's share function
  const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

  const loadScript = src => new Promise((ok, bad) => { const old = [...document.scripts].find(s => s.src === src); if (old) old.remove();   // a failed tag left behind used to make a retry 'succeed' without loading
    const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => bad(new Error('could not load ' + src)); document.head.appendChild(s); });
  const loadAny = async urls => { let err; for (const u of urls){ try { await loadScript(u); return; } catch (e){ err = e; } } throw err; };
  async function libs(){ if (!window.THREE) await loadAny(THREE_URLS); if (!THREE.OrbitControls) await loadAny(ORBIT_URLS); }
  const merc = (lat, lon, z) => { const n = 2 ** z, s = Math.log(Math.tan(rad(lat)) + 1 / Math.cos(rad(lat))); return [(lon + 180) / 360 * n, (1 - s / Math.PI) / 2 * n]; };

  // tile caches for the page (a promise per tile)
  const TT = new Map(), IT = new Map();
  // v1.43 (Wayne; from Fly the Route v0.87, where iPhone Safari ran out of memory in 3-D): on phones imagery mosaics are at most
  // 2,048 px a side and their tile images aren't kept once drawn; every mosaic canvas is emptied once the GPU has it; the WebGL
  // context is released when the view closes
  const PHONE = (() => { try { return matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 520; } catch (e){ return false; } })();
  const MAXPX = PHONE ? 2048 : 4096;
  const freeOnUpload = tex => { tex.onUpdate = () => { tex.onUpdate = null; const c = tex.image; setTimeout(() => { if (c && c.width > 64){ c.width = 1; c.height = 1; } }, 0); }; return tex; };
  function terrainTile(z, x, y){
    const k = z + '/' + x + '/' + y; if (TT.has(k)) return TT.get(k);
    const p = (async () => {
      const res = await fetch(`.netlify/functions/terrain?z=${z}&x=${x}&y=${y}`);
      if (!res.ok) throw new Error('terrain ' + res.status);
      const bmp = await createImageBitmap(await res.blob());
      const cv = document.createElement('canvas'); cv.width = bmp.width; cv.height = bmp.height;
      const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bmp, 0, 0);
      const d = cx.getImageData(0, 0, bmp.width, bmp.height).data, a = new Float32Array(bmp.width * bmp.height);
      for (let i = 0; i < a.length; i++) a[i] = Math.max(0, d[i*4] * 256 + d[i*4+1] + d[i*4+2] / 256 - 32768);   // sea floor drawn at sea level
      return { w: bmp.width, h: bmp.height, a };
    })();
    p.catch(() => TT.delete(k)); TT.set(k, p); return p;
  }
  function imageTile(z, x, y){
    const k = z + '/' + x + '/' + y; if (IT.has(k)) return IT.get(k);
    const p = new Promise(ok => { const im = new Image(); im.crossOrigin = 'anonymous'; im.decoding = 'async';   // v1.88: decoded off the main thread before use
      im.onload = () => { (im.decode ? im.decode() : Promise.resolve()).then(() => ok(im), () => ok(im)); }; im.onerror = () => { IT.delete(k); ok(null); }; im.src = `${ESRI}${z}/${y}/${x}`; });
    IT.set(k, p); return p;
  }
  async function pool(items, n, fn, onEach){ const out = new Array(items.length); let i = 0, done = 0;
    await Promise.all(Array.from({ length: n }, async () => { while (i < items.length){ const k = i++; try { out[k] = await fn(items[k]); } catch (e){ out[k] = null; } onEach && onEach(++done, items.length); } }));
    return out; }
  const tilesFor = (C, half, z) => { const dLat = deg(half / R), dLon = dLat / Math.cos(rad(C[0]));
    const [x0, y0] = merc(C[0] + dLat, C[1] - dLon, z), [x1, y1] = merc(C[0] - dLat, C[1] + dLon, z);
    const r = { tx0: Math.floor(x0), ty0: Math.floor(y0), tx1: Math.floor(x1), ty1: Math.floor(y1), list: [] };
    for (let y = r.ty0; y <= r.ty1; y++) for (let x = r.tx0; x <= r.tx1; x++) r.list.push([x, y]); return r; };

  // one ring's terrain (elevation function) and imagery mosaic
  async function loadRing(C, ring, onProg){
    const T = tilesFor(C, ring.half, ring.tz), I = tilesFor(C, ring.half, ring.iz), n = T.list.length + I.list.length;
    let done = 0; const tick = () => onProg && onProg(++done, n);
    const [tt, ims] = await Promise.all([pool(T.list, 6, ([x, y]) => terrainTile(ring.tz, x, y), tick), pool(I.list, 8, ([x, y]) => imageTile(ring.iz, x, y), tick)]);
    if (tt.some(t => !t)) throw new Error('terrain');
    const TM = {}; T.list.forEach(([x, y], i) => TM[x + '/' + y] = tt[i]);
    const elevM = (lat, lon) => { const [fx, fy] = merc(lat, lon, ring.tz), tx = Math.floor(fx), ty = Math.floor(fy), t = TM[tx + '/' + ty]; if (!t) return 0;
      const px = (fx - tx) * t.w - .5, py = (fy - ty) * t.h - .5, i = Math.max(0, Math.min(t.w - 2, Math.floor(px))), j = Math.max(0, Math.min(t.h - 2, Math.floor(py)));
      const u = Math.max(0, Math.min(1, px - i)), v = Math.max(0, Math.min(1, py - j)), g = (a, b) => t.a[b * t.w + a];
      return g(i,j)*(1-u)*(1-v) + g(i+1,j)*u*(1-v) + g(i,j+1)*(1-u)*v + g(i+1,j+1)*u*v; };
    const W = (I.tx1 - I.tx0 + 1) * 256, H = (I.ty1 - I.ty0 + 1) * 256, cv = document.createElement('canvas');
    const K = Math.min(1, MAXPX / Math.max(W, H)); cv.width = Math.round(W * K); cv.height = Math.round(H * K);
    const cx = cv.getContext('2d'); cx.fillStyle = '#6b6252'; cx.fillRect(0, 0, cv.width, cv.height);
    I.list.forEach(([x, y], i) => { if (ims[i]) cx.drawImage(ims[i], (x - I.tx0) * 256 * K, (y - I.ty0) * 256 * K, 256 * K + 1, 256 * K + 1); });
    if (PHONE) I.list.forEach(([x, y]) => IT.delete(ring.iz + '/' + x + '/' + y));
    return { elevM, cv, I };
  }

  // v1.06: Spanish when the page is in Spanish
  const ES = !!(window.ggpLang && window.ggpLang.es), tx = (en, es) => ES ? es : en;
  const rwyKey = d => [d.a, d.b].map(p => p[0].toFixed(6) + ',' + p[1].toFixed(6)).join('|');

  // v1.40 (Wayne): expand the 3-D view (and Fly the approach) to fill the window, like the 2-D map's expand button; Esc or the
  // same button to come back. The view moves to <body> while expanded (a card above it would hold position:fixed to itself).
  let big3 = false;
  const ICON_B3 = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>';
  const ICON_S3 = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14h6v6M20 10h-6V4M14 10l7-7M3 21l7-7"/></svg>';
  function setBig3(box, on){
    big3 = on;
    if (on && box.parentElement !== document.body){ const ph = document.createElement('div'); ph.id = 'map3dHome'; box.before(ph); document.body.appendChild(box); }
    else if (!on){ const ph = document.getElementById('map3dHome'); if (ph) ph.replaceWith(box); }
    box.classList.toggle('big', on); document.body.classList.toggle('map-big', on);
    const b = box.querySelector('.v3-big'); if (b){ const t = on ? tx('Back to the normal size (Esc)', 'Volver al tamaño normal (Esc)') : tx('Expand to fill the window', 'Expandir a toda la ventana');
      b.innerHTML = on ? ICON_S3 : ICON_B3; b.title = t; b.setAttribute('aria-label', t); b.setAttribute('aria-pressed', String(on)); }
    if (!on) setTimeout(() => box.scrollIntoView({ block: 'nearest' }), 60);
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && big3 && S && !e.defaultPrevented) setBig3(S.box, false); });
  document.addEventListener('keydown', e => { if (S && S.alive && S.space) S.space(e, false); });   // v1.41: Space = pause / resume while flying
  document.addEventListener('keyup', e => { if (S && S.alive && S.space) S.space(e, true); });
  // v1.75 (Wayne, iPhone at TILLI, KSBS: "running out of terrain"; then KTRK: "odd terrain textures"): with instrument approaches that
  // reach past the 20 NM base ring, an OUTER ring (one zoom level coarser: z11 terrain and imagery) covers the farthest fix plus
  // 8 NM, up to 40 NM, under the base ring; the base ring and everything inside it keep their full detail. A scene whose outer
  // ring must grow when the approaches arrive is rebuilt.
  function outerRing(data, C){
    let far = 0; const k = Math.cos(C[0] * Math.PI / 180);
    (data.iaps || []).forEach(a => [a.vtf].concat(a.trs.map(t => t.pts)).forEach(L => (L || []).forEach(q => { far = Math.max(far, Math.abs(q.lat - C[0]) * 60, Math.abs(q.lon - C[1]) * 60 * k); })));
    const half = Math.round(Math.min(40, far + 8));
    return far && half > 20 ? { half: half * NM, N: 241, tz: 11, iz: 11, lift: 0 } : null;
  }
  const CTR = d => [(d.a[0] + d.b[0]) / 2, (d.a[1] + d.b[1]) / 2], M_ = (p, q) => Math.hypot(rad(p[0] - q[0]) * R, rad(p[1] - q[1]) * R * Math.cos(rad(p[0])));
  let lastC = null, lostAt = 0;
  // v1.93: a renderer whose context works; an iPhone short of graphics memory hands back a dead one, and has usually freed the old one a moment later
  async function makeRenderer(my, status){
    for (let k = 0; ; k++){
      let r = null, err = null;
      try { r = new THREE.WebGLRenderer({ antialias: true, logarithmicDepthBuffer: true }); if (r.getContext().isContextLost()) throw new Error('context lost'); return r; }
      catch (e){ err = e; if (r) freeRenderer(r); }
      if (k >= 3) throw err;
      status(tx('Waiting for graphics memory…', 'Esperando memoria gráfica…')); await new Promise(ok => setTimeout(ok, [500, 1200, 2500][k]));
      if (!my.alive) return null;
    }
  }
  function freeRenderer(r){ try { r.dispose(); } catch (e){} try { r.forceContextLoss(); } catch (e){} try { r.domElement.width = r.domElement.height = 0; } catch (e){} }
  const freeRing = L => { try { if (L && L.cv) L.cv.width = L.cv.height = 0; } catch (e){} };
  function open(box, data){
    const OUT = outerRing(data, CTR(data));
    // v1.93: still loading this airport: take the newest data (and a bigger outer ring) into the load under way
    if (S && S.alive && S.loading && S.box === box && M_(CTR(data), S.C) < 150){ S.data = data; S.key = rwyKey(data); if (OUT && (!S.OUT || OUT.half > S.OUT.half)) S.OUT = OUT; return S.p; }
    return open1(box, data);
  }
  async function open1(box, data){
    const C0 = [(data.a[0] + data.b[0]) / 2, (data.a[1] + data.b[1]) / 2], R0 = RINGS[0], OUT = outerRing(data, C0);
    if (S && S.alive && S.box === box && S.key === rwyKey(data) && (!OUT || (S.OUT && S.OUT.half >= OUT.half)) && S.update){ S.update(data); return; }
    const keepBig = big3; close(true);
    box.innerHTML = `<div class="v3-load">${tx('Loading 3-D…', 'Cargando 3-D…')}</div><div class="v3-cau" hidden>${tx('<b>Advisory only</b> · for situational awareness · not for navigation', '<b>Solo orientativa</b> · para conciencia situacional · no apta para navegación')}</div>
      <div class="v3-ctl"><div class="v3-grp" role="group" aria-label="${tx('3-D view', 'Vista 3-D')}"></div><div class="v3-grp" role="group" aria-label="${tx('Relief', 'Relieve')}"><button data-ex="1" aria-pressed="true">1×</button><button data-ex="1.5" aria-pressed="false">1.5×</button><button data-ex="2" aria-pressed="false">2×</button></div></div>
      <div class="v3-hud"></div><button type="button" class="v3-big"></button><button type="button" class="v3-flybtn">${tx('Fly the approach', 'Volar la aproximación')}</button>
      <div class="v3-north" title="${tx('True north', 'Norte verdadero')}" aria-label="${tx('North arrow', 'Flecha del norte')}"><svg viewBox="0 0 40 40" width="40" height="40"><circle cx="20" cy="20" r="18" fill="rgba(16,20,26,.72)" stroke="#3a4454"/><path d="M20 9 L25 24 L20 21.5 L15 24 Z" fill="#ff5a4a"/><text x="20" y="35" text-anchor="middle" font-family="IBM Plex Sans, sans-serif" font-weight="700" font-size="9" fill="#fff">N</text></svg></div>`;
    { const bb = box.querySelector('.v3-big'); bb.addEventListener('click', e => { e.stopPropagation(); setBig3(box, !big3); }); setBig3(box, keepBig);
      box.querySelector('.v3-flybtn').addEventListener('click', e => { e.stopPropagation(); flyPanel(); }); }   // the page's Fly button is out of reach while expanded
    const status = t => { const el = box.querySelector('.v3-load'); if (el){ el.hidden = !t; el.textContent = t || ''; } };
    if (lastC && M_(C0, lastC) > 9000){ TT.clear(); IT.clear(); } lastC = C0;   // v1.93: another airport
    let done_; const my = S = { box, alive: true, key: rwyKey(data), R0, OUT, C: C0, data, loading: true, p: new Promise(ok => done_ = ok) };
    let rdr = null, base = null; const t00 = Date.now();
    try {
      status(tx('Loading 3-D library…', 'Cargando la biblioteca 3-D…')); await libs();
      const C = C0;
      const prog = (d, n) => my.alive && status(ES ? `Cargando terreno e imágenes… ${d} de ${n}` : `Loading terrain and imagery… ${d} of ${n}`);
      base = await loadRing(C, my.R0, prog);
      let got = null; while (my.OUT && my.alive && got !== my.OUT){ got = my.OUT; freeRing(my.outL); my.outL = await loadRing(C, got, prog); }   // v1.75: the outer ring, after the base (v1.93: again if it grew meanwhile)
      if (my.alive && my.data.ready){ const left = 4000 - (Date.now() - t00); if (left > 0) await Promise.race([Promise.resolve().then(() => my.data.ready()).catch(() => {}), new Promise(ok => setTimeout(ok, left))]); }   // v1.93: the page's data still on its way
      while (my.OUT && my.alive && got !== my.OUT){ got = my.OUT; freeRing(my.outL); my.outL = await loadRing(C, got, prog); }
      if (!my.alive){ freeRing(base); freeRing(my.outL); return; }
      status(tx('Building the terrain…', 'Armando el terreno…'));
      rdr = await makeRenderer(my, status); if (!my.alive || !rdr){ if (rdr) freeRenderer(rdr); freeRing(base); freeRing(my.outL); return; }
      rdr.domElement.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!my.alive || S !== my) return;
        const d = my.data, again = Date.now() - lostAt > 60000; lostAt = Date.now();
        if (again){ close(true); open1(box, d); } else fail(my, null); });
      my.loading = false; build(my, my.data, C, base, rdr);
      status('');
    } catch(err){
      if (rdr && !my.dispose) freeRenderer(rdr); freeRing(base); freeRing(my.outL);
      if (my.alive) fail(my, err);
    } finally { my.loading = false; done_(); }
  }

  function fail(my, err){
    const el = my.box.querySelector('.v3-load'); if (!el) return; const gfx = !err || /context|precision|WebGL/i.test(err.message || String(err));
    el.hidden = false; el.innerHTML = `<div>${gfx ? tx('This device ran short of graphics memory for the 3-D view.', 'A este dispositivo le faltó memoria gráfica para la vista 3-D.') : tx('The 3-D view could not load: ', 'No se pudo cargar la vista 3-D: ') + esc(err && err.message || err)}<br><button type="button" class="v3-again">${tx('Try again', 'Intentar de nuevo')}</button><br><small>${gfx ? tx('If it keeps happening, close the app fully and open it again.', 'Si sigue ocurriendo, cierra la app por completo y vuelve a abrirla.') : ''}</small></div>`;
    el.querySelector('.v3-again').addEventListener('click', e => { e.stopPropagation(); const b = my.box, d = my.data; close(true); open1(b, d); });
  }

  function build(my, data0, C, base, renderer){
    const { box } = my; let data = data0;
    const cosC = Math.cos(rad(C[0]));
    const toXZ = p => [rad(p[1] - C[1]) * R * cosC, -rad(p[0] - C[0]) * R];
    const toLL = (x, z) => [C[0] - deg(z / R), C[1] + deg(x / (R * cosC))];

    renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    box.prepend(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(0x7da3c9); scene.fog = new THREE.Fog(0x9db8d4, 45000, 110000);
    const camera = new THREE.PerspectiveCamera(50, 1, 1, 300000);
    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; controls.enablePan = false; controls.maxPolarAngle = Math.PI * 0.48; controls.minDistance = 40; controls.maxDistance = 70000;
    const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

    // light: sky + a low sun from the south-west; its shadows only around the ramp / airstrip middle
    scene.add(new THREE.HemisphereLight(0xffffff, 0x6b5a45, 0.62));
    const sun = new THREE.DirectionalLight(0xfff4e0, 0.62); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0005;
    Object.assign(sun.shadow.camera, { left: -260, right: 260, top: 260, bottom: -260, near: 10, far: 2000 });
    scene.add(sun, sun.target);

    // ---------- terrain rings ----------
    let EX = 1;
    const rings = [];   // { half, N, cell, H, mesh, lift }
    const ringH = (r, x, z) => { if (r.off){ x -= r.off[0]; z -= r.off[1]; } const N = r.N, fi = (x + r.half) / (2 * r.half) * (N - 1), fj = (z + r.half) / (2 * r.half) * (N - 1);
      if (fi < 0 || fj < 0 || fi > N - 1 || fj > N - 1) return null;
      const i = Math.min(N - 2, Math.floor(fi)), j = Math.min(N - 2, Math.floor(fj)), u = fi - i, v = fj - j, H = r.H;
      return H[j*N+i]*(1-u)*(1-v) + H[j*N+i+1]*u*(1-v) + H[(j+1)*N+i]*(1-u)*v + H[(j+1)*N+i+1]*u*v; };
    const hAt = (x, z) => { for (let k = rings.length - 1; k >= 0; k--){ const v = ringH(rings[k], x, z); if (v != null) return v; } return 0; };
    const hAtN = (x, z) => { for (let k = rings.length - 1; k >= 0; k--){ const v = ringH(rings[k], x, z); if (v != null) return v; } return NaN; };   // v1.75: NaN outside the terrain model (an IAF can lie beyond the base ring)
    const Y = h => h * EX;
    // v1.52 (Wayne, MMLT): runways graded in the terrain model (v1.53: smoothed, not a straight line; see below). Under each runway (plus 30 m each side and 60 m past each end)
    // the ground is set to a straight line fitted to the model's heights along the centerline, blending back to the raw model
    // over the next 120 m, so a long runway no longer follows a few meters of elevation-model noise. Fly the approach touches
    // down on the graded surface. A picture aid only; the terrain checks in the page still use the raw model.
    // v1.80 (19-Dec-2026, Wayne): the profile and grading now live in the shared site/ground.js (GGP_GROUND v1.0), the same code
    // Fly the Route uses, so every Fly view puts its runways on the ground the same way; nothing about them changes here
    let grades = null;
    const gradeSetup = L => {
      grades = GGP_GROUND.profiles((data0.rwys || []).map(rw => { const p = rw.poly; if (!p || p.length < 4) return {};
        const mid = (u, v) => [(u[0] + v[0]) / 2, (u[1] + v[1]) / 2];
        return { a: toXZ(mid(p[0], p[3])), b: toXZ(mid(p[1], p[2])), width: Math.hypot(...[0, 1].map(k => toXZ(p[0])[k] - toXZ(p[3])[k])), elevA: rw.elevA, elevB: rw.elevB }; }),
        (x, z) => { const ll = toLL(x, z); return L.elevM(ll[0], ll[1]); });
    };
    const grade = (x, z, h) => GGP_GROUND.grade(grades, x, z, h);
    function addRing(spec, L){
      if (!grades) gradeSetup(L);
      const N = spec.N, half = spec.half, cell = 2 * half / (N - 1), parent = spec.off ? null : rings[rings.length - 1], blend = cell * 4, [ox, oz] = spec.off || [0, 0];
      const under = spec.off ? (() => { const snap = rings.slice(); return (x, z) => { for (let k = snap.length - 1; k >= 0; k--){ const v = ringH(snap[k], x, z); if (v != null) return v; } return null; }; })() : null;
      const H = new Float32Array(N * N), pos = new Float32Array(N * N * 3), uv = new Float32Array(N * N * 2);
      const { tx0, ty0, tx1, ty1 } = L.I, spanX = tx1 - tx0 + 1, spanY = ty1 - ty0 + 1;
      for (let j = 0; j < N; j++) for (let i = 0; i < N; i++){
        const x = -half + i * cell + ox, z = -half + j * cell + oz, k = j * N + i, ll = toLL(x, z);
        let h = grade(x, z, L.elevM(ll[0], ll[1]));   // v1.52
        if (parent || under){ const e = half - Math.max(Math.abs(x - ox), Math.abs(z - oz)); if (e < blend){ const p = parent ? ringH(parent, x, z) : under(x, z); if (p != null){ const w = e / blend; h = p * (1 - w) + h * w; } } }
        H[k] = h; pos[k*3] = x; pos[k*3+2] = z;
        const [mx, my2] = merc(ll[0], ll[1], spec.iz); uv[k*2] = (mx - tx0) / spanX; uv[k*2+1] = 1 - (my2 - ty0) / spanY;
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      const r = { ...spec, cell, H, g, hole: 0 };
      setIndex(r);
      if (TREES_ON && !TREEPTS && !spec.off && spec.half === RINGS[1].half) sampleTrees(spec, L);   // v1.73: before the canvas is freed on upload
      const tex = freeOnUpload(new THREE.CanvasTexture(L.cv)); tex.anisotropy = aniso;
      r.mesh = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ map: tex })); r.mesh.receiveShadow = rings.length > 0;
      scene.add(r.mesh);
      if (parent){ parent.hole = half - 2 * parent.cell; setIndex(parent); }
      else if (spec.off){ const q = rings[(spec.cut || 0) + BI]; (q.holes = q.holes || []).push([ox - half - .01, ox + half + .01, oz - half - .01, oz + half + .01]); setIndex(q); }   // v1.26: a patch cuts its (grid-aligned) hole in the base ring
      rings.push(r); relief(r);
    }
    function setIndex(r){   // skip the cells a finer ring covers
      const N = r.N, idx = [];
      for (let j = 0; j < N - 1; j++) for (let i = 0; i < N - 1; i++){
        const x0 = -r.half + i * r.cell, z0 = -r.half + j * r.cell;
        if (r.hole > 0 && x0 >= -r.hole && x0 + r.cell <= r.hole && z0 >= -r.hole && z0 + r.cell <= r.hole) continue;
        if (r.holes && r.holes.some(h => x0 >= h[0] && x0 + r.cell <= h[1] && z0 >= h[2] && z0 + r.cell <= h[3])) continue;   // under a final-approach patch
        const a = j * N + i, b = a + 1, c = a + N, d = c + 1; idx.push(a, c, b, b, c, d);
      }
      r.g.setIndex(idx);
    }
    function relief(r){ const p = r.g.attributes.position; for (let k = 0; k < r.H.length; k++) p.array[k*3+1] = r.H[k] * EX + r.lift; p.needsUpdate = true; r.g.computeVertexNormals(); r.g.computeBoundingSphere(); }
    // v1.75: the outer ring first (graded from the base ring's data), then the base ring cuts its hole in it; BI = the base ring's index
    if (my.OUT && my.outL){ gradeSetup(base); addRing(my.OUT, my.outL); }
    const BI = rings.length;
    addRing(my.R0, base);
    // v1.88: a rectangle of the base (and outer) ring can be hidden while the moving sharp patch covers it (see "moving sharp patch" below)
    const PHOLE = { value: new THREE.Vector4(1, 1, -1, -1) };
    const holeSh = sh => { sh.uniforms.uPHole = PHOLE;
      sh.vertexShader = 'varying vec2 vPHxz;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vPHxz = position.xz;');
      sh.fragmentShader = 'uniform vec4 uPHole;\nvarying vec2 vPHxz;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n if (vPHxz.x > uPHole.x && vPHxz.x < uPHole.z && vPHxz.y > uPHole.y && vPHxz.y < uPHole.w) discard;'); };
    rings.slice(0, BI + 1).forEach(r => { r.mesh.material.onBeforeCompile = holeSh; r.mesh.material.needsUpdate = true; });

    // ---------- drawing helpers ----------
    const basic = (color, opacity = 1, extra = {}) => new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, side: THREE.DoubleSide, depthWrite: opacity >= 1, ...extra });
    const onTop = { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 };
    const tube = (pts, color, r, opacity = 1) => { const c = new THREE.CatmullRomCurve3(pts.map(p => new THREE.Vector3(p[0], p[1], p[2])), false, 'catmullrom', 0);
      return new THREE.Mesh(new THREE.TubeGeometry(c, Math.max(2, pts.length * 2), r, 6, false), new THREE.MeshBasicMaterial({ color, transparent: opacity < 1, opacity })); };
    const dashed = (p0, p1, on, off, color, r) => { const g = new THREE.Group(), L = Math.hypot(p1[0] - p0[0], p1[2] - p0[2]);
      for (let s = 0; s < L; s += on + off){ const f0 = s / L, f1 = Math.min(1, (s + on) / L), lp = f => [p0[0] + (p1[0] - p0[0]) * f, p0[1] + (p1[1] - p0[1]) * f, p0[2] + (p1[2] - p0[2]) * f]; g.add(tube([lp(f0), lp(f1)], color, r)); }
      return g; };
    // v1.33: diagonal red/white bands for obstacle towers (like ForeFlight's), one shared texture
    let stripeTex = null;
    const stripes = () => { if (stripeTex) return stripeTex; const c = document.createElement('canvas'); c.width = 64; c.height = 64; const x = c.getContext('2d');
      x.fillStyle = '#f2f2f0'; x.fillRect(0, 0, 64, 64); x.fillStyle = '#e8322b';
      for (let k = -64; k < 128; k += 32){ x.beginPath(); x.moveTo(k, 0); x.lineTo(k + 16, 0); x.lineTo(k + 16 - 64, 64); x.lineTo(k - 64, 64); x.closePath(); x.fill(); }
      stripeTex = new THREE.CanvasTexture(c); stripeTex.wrapS = stripeTex.wrapT = THREE.RepeatWrapping; stripeTex.repeat.set(2, 3); return stripeTex; };
    // v1.65 (14-Dec-2026, Wayne, as in Fly the Route v1.19–v1.21): a Labels button in the flight bar shows or hides every 3-D label and
    // the obstacles' distance symbols; remembered on the device (own key, so it is read before the flight settings)
    let LABELS_ON = true; try { LABELS_ON = localStorage.getItem('mxFlyLabels') !== 'off'; } catch (e){}
    let LBL = [];
    // v1.67 (14-Dec-2026, Wayne: labels too big, full screen most of all): labels are a fixed 18 px tall on screen in any window
    // (they were 3.6% of the view's height: ~25 px normal, ~50 px full screen); LBL_K is refitted when the view changes height
    const LBL_PX = 18; let LBL_K = 0.034, LBL_H = 0;
    const fitLabels = (cam, H) => { const q5 = cam.projectionMatrix.elements[5] * H; if (!H || q5 === LBL_H) return; LBL_H = q5; LBL_K = 2 * LBL_PX / q5;   // refit on a new height or field of view (Pilot view: 62°)
     
      LBL = LBL.filter(q => q.parent); LBL.forEach(q => q.scale.set(LBL_K * q.userData.lblAR, LBL_K, 1)); };
    const label = (text, color, x, y, z) => { const s = label0(text, color, x, y, z); s.visible = LABELS_ON; LBL = LBL.filter(q => q.parent); LBL.push(s); return s; };
    const label0 = (text, color, x, y, z) => { const c = document.createElement('canvas'), ctx = c.getContext('2d'), f = 44;
      ctx.font = `600 ${f}px "IBM Plex Mono", monospace`; const w = Math.ceil(ctx.measureText(text).width) + 28; c.width = w; c.height = f + 24;
      ctx.font = `600 ${f}px "IBM Plex Mono", monospace`; ctx.fillStyle = 'rgba(10,12,16,.82)'; ctx.fillRect(0, 0, w, c.height);
      ctx.fillStyle = color; ctx.textBaseline = 'middle'; ctx.fillText(text, 14, c.height / 2 + 2);
      const t = new THREE.CanvasTexture(c); t.minFilter = THREE.LinearFilter;
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, sizeAttenuation: false, depthTest: false, transparent: true }));
      s.userData.lblAR = w / c.height; s.scale.set(LBL_K * s.userData.lblAR, LBL_K, 1); s.center.set(-0.08, 0.5); s.position.set(x, y, z); s.renderOrder = 10; return s; };
    const LIFT = 1.5;   // drapes sit just above the inner ring (1.2 m)
    // a strip along the ground from P to Q (x, z), sampled every `step` m
    function strip(P, Q, width, color, opacity, lift = LIFT, step = 8){
      const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, nx = -uz * width / 2, nz = ux * width / 2;
      const n = Math.max(2, Math.ceil(L / step) + 1), pos = [], idx = [];
      for (let i = 0; i < n; i++){ const t = L * i / (n - 1), cx = P[0] + ux * t, cz = P[1] + uz * t;
        for (const s of [1, -1]){ const x = cx + nx * s, z = cz + nz * s; pos.push(x, Y(hAt(x, z)) + lift, z); }
        if (i){ const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
      return new THREE.Mesh(g, basic(color, opacity, onTop)); }
    // v1.53: white characters painted on the ground, read from the approach: base at C0, running len metres along d, wid wide
    const decalTex = {};
    function decal(C0, d, len, wid, text){
      const key = text + '|' + Math.round(wid / len * 100);
      let tex = decalTex[key];
      if (!tex){ const cw = 256, ch = Math.max(64, Math.round(cw * len / wid)), c = document.createElement('canvas'); c.width = cw; c.height = ch; const g = c.getContext('2d');
        g.fillStyle = '#ffffff'; g.textAlign = 'center'; g.textBaseline = 'middle'; let f = ch; g.font = `700 ${f}px "Arial Narrow", Arial, sans-serif`;
        while (g.measureText(text).width > cw * .95 && f > 10){ f -= 4; g.font = `700 ${f}px "Arial Narrow", Arial, sans-serif`; }
        g.save(); g.translate(cw / 2, ch / 2); g.scale(1, ch / (f * .78)); g.fillText(text, 0, f * .04); g.restore();
        tex = decalTex[key] = new THREE.CanvasTexture(c); tex.anisotropy = aniso; }
      const n = Math.max(2, Math.ceil(len / 4) + 1), pos = [], uv = [], idx = [], r = [-d[1], d[0]];
      for (let i = 0; i < n; i++){ const t = len * i / (n - 1);
        for (const sgn of [-1, 1]){ const x = C0[0] + d[0] * t + r[0] * sgn * wid / 2, z = C0[1] + d[1] * t + r[1] * sgn * wid / 2; pos.push(x, Y(hAt(x, z)) + LIFT + .15, z); uv.push(sgn < 0 ? 0 : 1, t / len); }
        if (i){ const a = (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx);
      over.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, transparent: true, opacity: .92, side: THREE.DoubleSide, depthWrite: false, ...onTop })));
    }
    // a flat-shaded polygon laid on the ground (ramps); each corner at its own terrain height, edges subdivided
    function groundPoly(ptsXZ, color, opacity, lift = LIFT){
      let pts = ptsXZ.slice(); if (pts.length > 2 && Math.hypot(pts[0][0] - pts[pts.length - 1][0], pts[0][1] - pts[pts.length - 1][1]) < .01) pts.pop();
      if (pts.length < 3) return null;
      const dense = []; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length], L = Math.hypot(q[0] - p[0], q[1] - p[1]), n = Math.max(1, Math.ceil(L / 10));
        for (let k = 0; k < n; k++) dense.push([p[0] + (q[0] - p[0]) * k / n, p[1] + (q[1] - p[1]) * k / n]); });
      const tri = THREE.ShapeUtils.triangulateShape(dense.map(p => new THREE.Vector2(p[0], p[1])), []);
      const pos = []; dense.forEach(p => pos.push(p[0], Y(hAt(p[0], p[1])) + lift, p[1]));
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(tri.flat());
      return new THREE.Mesh(g, basic(color, opacity, onTop)); }
    const outline = (ptsXZ, color, w) => { const g = new THREE.Group(); ptsXZ.forEach((p, i) => { const q = ptsXZ[(i + 1) % ptsXZ.length]; if (Math.hypot(q[0] - p[0], q[1] - p[1]) > .5) g.add(strip(p, q, w, color, .95, LIFT + .1, 5)); }); return g; };
    const col = h => new THREE.Color(h || '#6b4a2e');

    // ---------- X-Plane objects as simple shapes (local coordinates = the object's own: x right, z back, y up) ----------
    // Heights and roof lines measured from the models in Wayne's X-Plane 12 install (02-Dec-2026, vertex extents and the
    // roof profile across x). Footprints are the catalog boxes. Colors approximate the models' textures.
    const L_ = (c, o = {}) => new THREE.MeshLambertMaterial({ color: c, ...o });
    const SHAPE = {
      hgr_sm_gray:  { k: 'gable', eave: 4.1, ridge: 5.55, wall: 0xaab1b7, roof: 0x8c949b, door: 'left' },
      hgr_sm_blue:  { k: 'gable', eave: 4.1, ridge: 5.55, wall: 0x4f7fb3, roof: 0x9aa3aa, door: 'left' },
      hgr_sm_brown: { k: 'gable', eave: 4.1, ridge: 5.55, wall: 0x8a6a4e, roof: 0x7a6250, door: 'left' },
      hgr_med_gray: { k: 'gable', eave: 8.5, ridge: 10.2, wall: 0xb2b7bb, roof: 0x8f979e },
      hgr_eu_25:    { k: 'gable', eave: 5.2, ridge: 6.16, wall: 0xbfc3c6, roof: 0x7f8a94 },
      hgr_arch_30:  { k: 'arch', eave: 6.9, ridge: 9.8, wall: 0xc8ccce, roof: 0xb4b9bc },
      shed_tin:     { k: 'gable', eave: 3.8, ridge: 5.44, wall: 0xb9bcbd, roof: 0x9ea3a6 },
      shed_wood:    { k: 'gable', eave: 3.1, ridge: 4.7, wall: 0x8b6a49, roof: 0x6e5a45 },
      site_office:  { k: 'flat', h: 3.68, wall: 0xe2dccb, roof: 0x9a9a95, band: 0x3c4652 },
      office:       { k: 'flat', h: 9.1, wall: 0xd9d4c7, roof: 0x9a9a95, band: 0x3c4652 },
      fuel_station: { k: 'canopy', h: 3.5 },
      fuel_avgas_stn: { k: 'tankH', r: 1.05, cy: 1.25, pump: true },
      fuel_avgas_tank: { k: 'tankH', r: 1.05, cy: 1.25 },
      fuel_avgas_pump: { k: 'box', h: 1.5, wall: 0xf1f1ee },
      fuel_tank:    { k: 'tankV', h: 12.1 },
      fuel_truck:   { k: 'truck', h: 2.4 },
      fuel_drums:   { k: 'drums', h: 0.9 },
      ac_prop:      { k: 'plane', wing: 'low', h: 2.4 },
      ac_c172:      { k: 'plane', wing: 'high', h: 2.8 },
      car:          { k: 'car' },
      potty:        { k: 'box', h: 2.25, wall: 0x2f7d6b },
      picnic:       { k: 'box', h: 0.7, wall: 0x8b6a49 },
      flag:         { k: 'flag', h: 20 },
    };
    const part = (geo, mat, x, y, z) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; return m; };
    function shape(id, b){
      const s = SHAPE[id] || { k: 'box', h: 3, wall: 0xbbbbbb }, g = new THREE.Group();
      const [x0, x1, z0, z1] = b, W = x1 - x0, D = z1 - z0, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
      if (s.k === 'gable' || s.k === 'arch'){   // cross-section across x, extruded along z
        g.add(part(new THREE.BoxGeometry(W, s.eave, D), L_(s.wall), cx, s.eave / 2, cz));
        const sh = new THREE.Shape();
        if (s.k === 'gable'){ sh.moveTo(-W / 2 - .3, 0); sh.lineTo(W / 2 + .3, 0); sh.lineTo(0, s.ridge - s.eave); sh.closePath(); }
        else { sh.moveTo(-W / 2, 0); for (let i = 0; i <= 16; i++){ const t = Math.PI * i / 16; sh.lineTo(-Math.cos(t) * W / 2, Math.sin(t) * (s.ridge - s.eave)); } sh.closePath(); }
        const roof = part(new THREE.ExtrudeGeometry(sh, { depth: D + .4, bevelEnabled: false, curveSegments: 16 }), L_(s.roof), cx, s.eave, z0 - .2); g.add(roof);
        if (s.door === 'left') g.add(part(new THREE.BoxGeometry(.2, s.eave - .5, D * .8), L_(0x3d464f), x0 - .1, (s.eave - .5) / 2, cz));
      } else if (s.k === 'flat'){
        g.add(part(new THREE.BoxGeometry(W, s.h, D), L_(s.wall), cx, s.h / 2, cz));
        g.add(part(new THREE.BoxGeometry(W + .05, Math.min(1.2, s.h * .22), D * .86), L_(s.band), cx, s.h * .55, cz));
        g.add(part(new THREE.BoxGeometry(W + .3, .2, D + .3), L_(s.roof), cx, s.h + .1, cz));
      } else if (s.k === 'canopy'){
        g.add(part(new THREE.BoxGeometry(W, .4, D), L_(0xe9e9e6), cx, s.h - .2, cz));
        for (const [px, pz] of [[x0 + .6, z0 + .6], [x1 - .6, z0 + .6], [x0 + .6, z1 - .6], [x1 - .6, z1 - .6]]) g.add(part(new THREE.BoxGeometry(.25, s.h, .25), L_(0x9a9a9a), px, s.h / 2, pz));
        g.add(part(new THREE.BoxGeometry(.9, 1.6, 1.3), L_(0xd23b2f), cx, .8, cz));
      } else if (s.k === 'tankH'){
        const len = s.pump ? D * .62 : D, tz = s.pump ? z1 - len / 2 : cz;
        const c = part(new THREE.CylinderGeometry(s.r, s.r, len, 18), L_(0xf1f1ee), cx, s.cy, tz); c.rotation.x = Math.PI / 2; g.add(c);
        const band = part(new THREE.CylinderGeometry(s.r + .03, s.r + .03, .5, 18), L_(0x2a5ea8), cx, s.cy, tz + len * .2); band.rotation.x = Math.PI / 2; g.add(band);
        for (const f of [-.3, .3]) g.add(part(new THREE.BoxGeometry(s.r * 1.5, s.cy - s.r * .6, .35), L_(0x6b6b6b), cx, (s.cy - s.r * .6) / 2, tz + len * f));
        if (s.pump) g.add(part(new THREE.BoxGeometry(.9, 1.5, .7), L_(0xf1f1ee), cx, .75, z0 + 1));
      } else if (s.k === 'tankV'){
        g.add(part(new THREE.CylinderGeometry(W / 2, W / 2, s.h, 32), L_(0xe9e9e4), cx, s.h / 2, cz));
        g.add(part(new THREE.ConeGeometry(W / 2 + .1, .6, 32), L_(0xcfcfca), cx, s.h + .3, cz));
      } else if (s.k === 'truck'){
        g.add(part(new THREE.BoxGeometry(W, s.h * .75, D * .66), L_(0xe9e9e4), cx, s.h * .45, z1 - D * .33));
        g.add(part(new THREE.BoxGeometry(W, s.h, D * .3), L_(0xd23b2f), cx, s.h / 2, z0 + D * .15));
      } else if (s.k === 'drums'){
        for (let i = 0; i < 3; i++) g.add(part(new THREE.CylinderGeometry(.29, .29, s.h, 12), L_(i % 2 ? 0x2a5ea8 : 0xc23a2e), x0 + .33 + i * .64, s.h / 2, cz));
      } else if (s.k === 'plane'){   // nose toward -z (the object's heading)
        const w = L_(0xf4f4f2), bl = L_(0x2a5ea8), len = D, span = W, wingY = s.wing === 'high' ? 2.0 : .75, wz = z0 + len * .32;
        const f = part(new THREE.CylinderGeometry(.55, .28, len * .85, 10), w, cx, 1.15, z0 + len * .48); f.rotation.x = Math.PI / 2; g.add(f);
        g.add(part(new THREE.BoxGeometry(1.1, .9, len * .28), w, cx, 1.5, wz));
        g.add(part(new THREE.BoxGeometry(span, .14, 1.5), w, cx, wingY, wz));
        g.add(part(new THREE.BoxGeometry(span * .3, .1, .8), w, cx, 1.35, z1 - .5));
        g.add(part(new THREE.BoxGeometry(.1, s.h - 1.0, 1.0), bl, cx, 1.0 + (s.h - 1.0) / 2, z1 - .5));
        g.add(part(new THREE.BoxGeometry(1.12, .12, len * .7), bl, cx, 1.1, z0 + len * .45));
        for (const sx of [-1.1, 1.1]) g.add(part(new THREE.BoxGeometry(.12, .7, .12), L_(0x333333), cx + sx, .35, wz + .6));
        g.add(part(new THREE.BoxGeometry(.12, .7, .12), L_(0x333333), cx, .35, z0 + .6));
      } else if (s.k === 'car'){
        g.add(part(new THREE.BoxGeometry(W, .75, D), L_(0xb3342b), cx, .6, cz));
        g.add(part(new THREE.BoxGeometry(W * .9, .6, D * .5), L_(0x29313a), cx, 1.25, cz + D * .05));
      } else if (s.k === 'flag'){
        g.add(part(new THREE.CylinderGeometry(.06, .1, s.h, 8), L_(0xdddddd), cx, s.h / 2, cz));
      } else g.add(part(new THREE.BoxGeometry(W, s.h, D), L_(s.wall || 0xbbbbbb), cx, s.h / 2, cz));
      return g;
    }
    const groundAt = p => { const [x, z] = toXZ(p); return [x, Y(hAt(x, z)) + LIFT, z]; };
    function xpGroup(xp){
      const g = new THREE.Group();
      if (xp.ramp){ const P = xp.ramp.map(toXZ), m = groundPoly(P, 0xc8a878, .45); if (m) g.add(m); g.add(outline(P, 0x7fd6ee, .7)); }
      (xp.objs || []).forEach(o => { const s = shape(o.id, o.box), [x, y, z] = groundAt([o.lat, o.lon]); s.position.set(x, y, z); s.rotation.y = -rad(o.hdg || 0); g.add(s); });
      (xp.ties || []).forEach(t => { const [x, y, z] = groundAt([t.lat, t.lon]), tg = new THREE.Group();
        const ring = new THREE.Mesh(new THREE.RingGeometry(2.2, 3, 32), basic(0x3d8fd6)); ring.rotation.x = -Math.PI / 2; ring.position.y = .15; tg.add(ring);
        const ar = new THREE.Mesh(new THREE.ConeGeometry(1.1, 3.6, 12), basic(0x8fd8ff)); ar.rotation.x = -Math.PI / 2; ar.position.set(0, .3, -5.2); tg.add(ar);
        tg.position.set(x, y, z); tg.rotation.y = -rad(t.hdg || 0); g.add(tg); });
      if (xp.sock){ const [x, y, z] = groundAt(xp.sock), sg = new THREE.Group();
        sg.add(part(new THREE.CylinderGeometry(.08, .1, 6, 8), L_(0xcfcfcf), 0, 3, 0));
        const cone = part(new THREE.CylinderGeometry(.45, .2, 3.4, 14, 1, true), L_(0xff7a1a, { side: THREE.DoubleSide }), 0, 5.8, 1.8); cone.rotation.x = Math.PI / 2; sg.add(cone);
        sg.position.set(x, y, z); g.add(sg); }
      return g;
    }

    // ---------- overlays (rebuilt when data, relief or terrain detail change) ----------
    let A, B, len, ux, uz, mid, V = [], over = null, far = null, patDash = [], obs3d = null;   // v1.60: obs3d = shared obstacle models (ticked each frame)
    // v1.25: while flying, the pattern dashes are see-through rods so the aircraft shows inside them (Wayne)
    const altM = (v, d) => (v.thrFt + (v.tch || 50) + d * NM * Math.tan(rad(v.gs || 3)) * FT) / FT;   // v1.64: the end's glidepath (data.visuals[].gs / .tch)
    const ptAt = (v, d) => [v.p[0] - v.dir[0] * d * NM, v.p[1] - v.dir[1] * d * NM];
    function geom(){
      A = toXZ(data.a); B = toXZ(data.b); len = Math.hypot(B[0] - A[0], B[1] - A[1]); ux = (B[0] - A[0]) / len; uz = (B[1] - A[1]) / len;
      mid = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
      V = (data.visuals || []).map(v => ({ ...v, p: toXZ(v.thr), dir: [Math.sin(rad(v.crs)), -Math.cos(rad(v.crs))] }));
    }
    // v1.25: while flying, dashed lines are see-through rods whose thickness follows their distance from the camera (sized each frame in flyStep)
    const rodGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1), rodMat = {};
    function rods(p0, p1, on, off, color){
      const mat = rodMat[color] || (rodMat[color] = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: .5, depthWrite: false }));
      const d = new THREE.Vector3(p1[0] - p0[0], p1[1] - p0[1], p1[2] - p0[2]), L = d.length(); d.normalize();
      const qn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), d);
      for (let t = 0; t < L; t += on + off){ const l = Math.min(on, L - t), c = new THREE.Vector3(p0[0], p0[1], p0[2]).addScaledVector(d, t + l / 2);
        const m = new THREE.Mesh(rodGeo, mat); m.position.copy(c); m.quaternion.copy(qn); m.scale.set(2, l, 2); over.add(m); patDash.push(m); }
    }
    // v1.42 (Wayne): OpenStreetMap buildings within about 2 km of the airstrip (netlify/functions/osmbld.js, a week's cache per
    // airstrip), as boxes on the terrain model: OSM's height or floor count where tagged (rare in Mexico), otherwise a stylized
    // height by use. A picture aid only, like everything else here; FAA obstacles stay the only obstacles checked.
    // v1.73 (15-Dec-2026, Wayne, prototype): simple 3-D trees and bushes from the shared site/trees.js, planted where the middle
    // ring's imagery (z15) looks like vegetation, within 1.5 km of the field and 650 m of each extended centerline out to 2 km past
    // the ends; none on runways (+25 m), ramps or taxiways (15 m). Look by region (Mexican Airstrips' vegetation presets where the
    // page passes data.vegRegion, else GGP_TREES.regionFor). ?trees=0 turns them off, to compare speed.
    var TREEPTS = null, trees3d = null, iapMarks = [];   // v1.75: iapMarks = the instrument approach's fix markers   // var: addRing (above) runs for the base ring before this line; the middle ring comes later
    var TREES_ON = !!window.GGP_TREES && !/[?&]trees=0\b/.test(location.search);
    function sampleTrees(spec, L){
      try {
        const a = toXZ(data.a), b = toXZ(data.b), m0 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz) || 1, ux = dx / len, uz = dz / len;
        const rwP = (data.rwys || []).filter(r => r.poly && r.poly.length >= 4).map(r => r.poly.map(toXZ)), apP = (data.aprons || []).map(p => p.map(toXZ));
        const tx = []; (data.taxi || []).forEach(t => { const P = t.pts.map(toXZ); if (t.closed) apP.push(P); else for (let i = 1; i < P.length; i++) tx.push([P[i - 1], P[i]]); });
        const inP = (p, R) => { let c = false; for (let i = 0, j = R.length - 1; i < R.length; j = i++){ const A = R[i], B = R[j]; if ((A[1] > p[1]) !== (B[1] > p[1]) && p[0] < (B[0] - A[0]) * (p[1] - A[1]) / (B[1] - A[1] || 1e-9) + A[0]) c = !c; } return c; };
        const segD = (p, A, B) => { const vx = B[0] - A[0], vz = B[1] - A[1], L2 = vx * vx + vz * vz || 1, k = Math.max(0, Math.min(1, ((p[0] - A[0]) * vx + (p[1] - A[1]) * vz) / L2)); return Math.hypot(p[0] - A[0] - k * vx, p[1] - A[1] - k * vz); };
        const nearEdge = (p, R, d) => { for (let i = 0; i < R.length; i++) if (segD(p, R[i], R[(i + 1) % R.length]) < d) return true; return false; };
        const keep = (x, z) => { const p = [x, z], t = (x - m0[0]) * ux + (z - m0[1]) * uz, c = Math.abs(-(x - m0[0]) * uz + (z - m0[1]) * ux);
          if (Math.hypot(x - m0[0], z - m0[1]) > 1500 && !(Math.abs(t) < len / 2 + 2000 && c < 650)) return false;
          if (hAt(x, z) < 1.5) return false;   // sea level: water (the terrain model draws the sea floor at 0)
          if (rwP.some(R => inP(p, R) || nearEdge(p, R, 25))) return false;
          if (apP.some(R => inP(p, R) || nearEdge(p, R, 8))) return false;
          return !tx.some(([A, B]) => segD(p, A, B) < 15); };
        const ext = Math.max(1600, len / 2 + 2100), K = L.cv.width / ((L.I.tx1 - L.I.tx0 + 1) * 256);
        const px = ll => { const [mx, my] = merc(ll[0], ll[1], spec.iz); return [(mx - L.I.tx0) * 256 * K, (my - L.I.ty0) * 256 * K]; };
        const c1 = px(toLL(m0[0] - ext, m0[1] - ext)), c2 = px(toLL(m0[0] + ext, m0[1] + ext));
        const rect = [Math.min(c1[0], c2[0]), Math.min(c1[1], c2[1]), Math.abs(c2[0] - c1[0]), Math.abs(c2[1] - c1[1])];
        const t0 = performance.now();
        TREEPTS = GGP_TREES.sample(L.cv, L.I, spec.iz, { toXZ, keep, rect, cap: PHONE ? 6000 : 40000, cell: PHONE ? 7 : 5 });   // v1.74: computers 2.5× (40,000, 5 m grid)
        if (window.GGP_DEBUG) console.log('trees sampled', TREEPTS.length, Math.round(performance.now() - t0) + ' ms');
      } catch (e){ console.warn('trees.js', e); TREEPTS = []; }
    }
    function addTrees(){
      if (trees3d){ if (trees3d.group.parent) trees3d.group.parent.remove(trees3d.group); trees3d.dispose(); trees3d = null; }
      if (!TREEPTS || !TREEPTS.length) return;
      try { const a = toXZ(data.a), b = toXZ(data.b), m0 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
        const elev = hAt(m0[0], m0[1]), region = data.vegRegion || (elev < 1400 && TREEPTS.arid ? 'north' : GGP_TREES.regionFor(C[0], elev));
        trees3d = GGP_TREES.build(THREE, TREEPTS, { hAt, Y, lift: .6, region, seaMin: 1.5 }); over.add(trees3d.group);   // v1.74: sea level rechecked on the final terrain
        if (window.GGP_DEBUG) console.log('trees', region, trees3d.n, trees3d.counts, 'green', TREEPTS.greenFrac && TREEPTS.greenFrac.toFixed(3));
      } catch (e){ console.warn('trees.js', e); trees3d = null; }
    }
    let BLDF = null, BLDSRC = '', bld3d = null;
    const BSTYL = { Residential: 6, Commercial: 10, Industrial: 9, Government: 10, Education: 9, Assembly: 10, Agriculture: 5, 'Utility and Misc': 4 };
    const bC = [(data0.a[0] + data0.b[0]) / 2, (data0.a[1] + data0.b[1]) / 2];
    // v1.42: OpenStreetMap and Microsoft's machine-detected footprints both asked; the one with more buildings is drawn (Wayne, SQA:
    // OpenStreetMap had 18 buildings, the town's houses unmapped)
    // v1.69 (15-Dec-2026, Wayne, 0Q5 Shelter Cove: cottages and motels drawn as office blocks): in the US, FEMA's USA Structures too,
    // for its building types (single-family, manufactured, temporary lodging, retail …); Microsoft's estimated heights are joined onto
    // FEMA's footprints where FEMA has none. FEMA is used when it has at least half as many buildings as the others.
    const getB = fn => fetch(`.netlify/functions/${fn}?lat=${bC[0].toFixed(4)}&lon=${bC[1].toFixed(4)}`).then(r => r.ok ? r.json() : null).catch(() => null);
    const inUS = bC[0] > 17 && bC[0] < 72 && (bC[1] < -64 || bC[1] > 170);
    const getF = () => inUS && window.GGP_BLD ? GGP_BLD.fema(bC[0], bC[1], 2).catch(() => []) : Promise.resolve([]);
    Promise.all([getB('osmbld'), getB('msbld'), getF()]).then(([o, m, fe]) => { if (!my.alive) return; const a = (o && o.features) || [], b = (m && m.features) || [];
      BLDF = b.length > a.length ? b : a; BLDSRC = b.length > a.length ? 'Microsoft' : 'OpenStreetMap';
      if (fe.length && fe.length >= .5 * BLDF.length){ GGP_BLD.join(fe, b); BLDF = fe; BLDSRC = 'FEMA'; }
      if (over && BLDF.length) addBuildings(); });
    // v1.69: shared site/buildings.js (GGP_BLD.build): types, pitched roofs, facades; FAA DOF buildings that fall on a footprint
    // raise it to the FAA's height and their own box is hidden (obstacles.js v1.6 absorb)
    function addBuildings(){
      if (bld3d){ if (bld3d.group.parent) bld3d.group.parent.remove(bld3d.group); bld3d.dispose(); bld3d = null; }
      if (window.GGP_BLD && GGP_BLD.build){
        try { const dof = (data.obstacles || []).filter(o => String(o.type).toUpperCase() === 'BLDG');
          const keepOff = (data.rwys || []).filter(r => r.poly && r.poly.length >= 4).map(r => r.poly.map(toXZ));   // v1.70: no buildings on runway pavement (KSMO RWY 21)
          bld3d = GGP_BLD.build(THREE, BLDF, { toXZ, hAt, Y, dof, keepOff, lift: 1.2 }); over.add(bld3d.group);   // v1.71: the inner ring is drawn 1.2 m up; v1.72: over.add restored (v1.71's comment had swallowed it, so no buildings showed)
          if (obs3d && obs3d.absorb) obs3d.absorb(bld3d.absorbed);
          if (window.GGP_DEBUG) console.log('buildings', BLDSRC, bld3d.n, bld3d.counts, 'FAA absorbed', bld3d.absorbed.size);
          return; } catch (e){ console.warn('buildings.js', e); bld3d = null; } }
      // fallback if buildings.js didn't load: v1.42 boxes
      const pos = [], col = [], cM = new THREE.Color(0xe2ddd2), cS = new THREE.Color(0xc9c2b4);
      for (const f of BLDF){ const ring = f.geometry && f.geometry.coordinates && f.geometry.coordinates[0]; if (!ring || ring.length < 4) continue;
        const pr = f.properties || {}, ht = pr.HEIGHT > 0 ? pr.HEIGHT : (BSTYL[pr.OCC_CLS] || 5), cc = pr.HEIGHT > 0 ? cM : cS;
        const pts = ring.map(([lon, lat]) => toXZ([lat, lon])); pts.pop(); if (pts.length < 3) continue;
        const base = Math.min(...pts.map(p => Y(hAt(p[0], p[1])))) - 1, top = base + 1 + ht;
        for (let i = 0; i < pts.length; i++){ const a2 = pts[i], b3 = pts[(i + 1) % pts.length];
          pos.push(a2[0], base, a2[1], b3[0], base, b3[1], b3[0], top, b3[1], a2[0], base, a2[1], b3[0], top, b3[1], a2[0], top, a2[1]); for (let k = 0; k < 6; k++) col.push(cc.r, cc.g, cc.b); }
        let tri; try { tri = THREE.ShapeUtils.triangulateShape(pts.map(p => new THREE.Vector2(p[0], p[1])), []); } catch (e){ tri = []; }
        tri.forEach(t => t.forEach(k => { pos.push(pts[k][0], top, pts[k][1]); col.push(cc.r, cc.g, cc.b); })); }
      if (!pos.length) return;
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.computeVertexNormals();
      const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ vertexColors: true, side: THREE.DoubleSide })); m.castShadow = true; m.receiveShadow = true; over.add(m);
    }
    function overlays(){
      patDash = []; for (const k in rodMat) delete rodMat[k]; stripeTex = null;   // v1.33: the old overlay's texture is disposed below
      if (over){ scene.remove(over); over.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material){ if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); }
      over = new THREE.Group(); scene.add(over);
      // ramps and taxiways (OpenStreetMap), then runways in their surface colors, edges and dashed centerline
      // v1.70 (15-Dec-2026, Wayne, KSMO: the airport surface blurrier than the neighborhoods): ramps and taxiways were painted over the
      // imagery in tan at 55% (a veil over the sharpest imagery we have). Now: ramps get a faint tint and a thin edge line; OSM
      // taxiway centerlines a thin yellow line like the painted one; the imagery shows through
      const edges = [], cls = [];
      const edge = (P, closed) => { for (let i = 1; i < P.length; i++) edges.push([P[i - 1], P[i]]); if (closed && P.length > 2) edges.push([P[P.length - 1], P[0]]); };
      (data.aprons || []).forEach(p => { const P = p.map(toXZ), m = groundPoly(P, 0xa58a63, .1); if (m) over.add(m); edge(P, true); });
      (data.taxi || []).forEach(t => { const P = t.pts.map(toXZ); if (t.closed){ const m = groundPoly(P, 0xa58a63, .1); if (m) over.add(m); edge(P, true); } else for (let i = 1; i < P.length; i++) cls.push([P[i - 1], P[i]]); });
      const lines = (segs, width, color, op) => { if (!segs.length) return; const pos = [], idx = [];
        for (const [P, Q] of segs){ const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz) || 1, ux = dx / L, uz = dz / L, nx = -uz * width / 2, nz = ux * width / 2, n = Math.max(2, Math.ceil(L / 8) + 1), b = pos.length / 3;
          for (let i = 0; i < n; i++){ const t = L * i / (n - 1), cx = P[0] + ux * t, cz = P[1] + uz * t; for (const sg of [1, -1]){ const x = cx + nx * sg, z = cz + nz * sg; pos.push(x, Y(hAt(x, z)) + LIFT + .05, z); }
            if (i){ const a = b + (i - 1) * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } } }
        const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); over.add(new THREE.Mesh(g, basic(color, op, onTop))); };
      lines(edges, .7, 0xe8dcc0, .55); lines(cls, .5, 0xf2c12e, .75);
      (data.hangars || []).forEach(p => { const P = p.map(toXZ); if (P.length < 3) return; const sh = new THREE.Shape(P.map(q => new THREE.Vector2(q[0], -q[1])));
        const ys = P.map(q => hAt(q[0], q[1])), m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 5 * EX, bevelEnabled: false }), L_(0xd8d4ca));
        m.rotation.x = -Math.PI / 2; m.position.y = Y(Math.min(...ys)) + LIFT; m.castShadow = m.receiveShadow = true; over.add(m); });
      const rws = data.rwys && data.rwys.length ? data.rwys : [{ poly: null, color: '#6b4a2e' }];
      rws.forEach((r, i) => {
        let P, Q, w;
        if (r.poly && r.poly.length >= 4){ const q = r.poly.map(toXZ), m1 = [(q[0][0] + q[3][0]) / 2, (q[0][1] + q[3][1]) / 2], m2 = [(q[1][0] + q[2][0]) / 2, (q[1][1] + q[2][1]) / 2];
          P = m1; Q = m2; w = Math.hypot(q[0][0] - q[3][0], q[0][1] - q[3][1]); }
        else { P = A; Q = B; w = data.widthM || 15; }
        if (!(w > 1)) w = data.widthM || 15;
        const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), u = [(Q[0] - P[0]) / L, (Q[1] - P[1]) / L], n = [-u[1], u[0]];
        over.add(strip(P, Q, w, col(r.color), .72));
        for (const s of [-1, 1]){ const o = [n[0] * s * (w / 2 - .4), n[1] * s * (w / 2 - .4)]; over.add(strip([P[0] + o[0], P[1] + o[1]], [Q[0] + o[0], Q[1] + o[1]], .8, 0xf0e8da, .85, LIFT + .05)); }
        const cl0 = L > 600 ? (r.paved ? 380 : 240) / FT : 30;   // v1.53: the centerline starts past the painted stripes and numbers
        if (i === 0) for (let t = cl0; t < L - cl0; t += 30) over.add(strip([P[0] + u[0] * t, P[1] + u[1] * t], [P[0] + u[0] * (t + 15), P[1] + u[1] * (t + 15)], .9, 0xffffff, .9, LIFT + .1, 5));
        // v1.53 (Wayne): painted markings at each threshold, after FAA AC 150/5340-1 / AIM 2-3-3 — threshold stripes on paved
        // runways (20 ft in, 150 ft long; 4 / 6 / 8 / 12 / 16 by width 60 / 75 / 100 / 150 / 200 ft), then the runway number
        // (60 ft tall, 20 ft past the stripes), with an L / C / R letter between the number and the threshold. Dirt airstrips:
        // number only, 20 ft in. Sizes shrink on narrow runways. A picture aid; not every runway is painted this way.
        if (L > 150) [[P, u, r.labA], [Q, [-u[0], -u[1]], r.labB]].forEach(([T0, d, lab]) => {
          const wf = w * FT, k = Math.min(1, w / 30), at = (t, c) => [T0[0] + d[0] * t - d[1] * c, T0[1] + d[1] * t + d[0] * c];   // c > 0 = pilot's right
          let t0 = 20 / FT;
          if (r.paved){
            const nS = wf >= 195 ? 16 : wf >= 145 ? 12 : wf >= 95 ? 8 : wf >= 70 ? 6 : 4, slots = nS + 1, sw = w * .88 / slots, bl = 150 / FT * Math.max(.5, k);
            for (let j = 0; j < slots; j++){ if (j === nS / 2) continue; const c = -w * .44 + sw * (j + .5); over.add(strip(at(t0, c), at(t0 + bl, c), sw * .55, 0xffffff, .92, LIFT + .12, 6)); }
            t0 += bl + 20 / FT;
          }
          const m = /^(\d{1,2})([LCR]?)/.exec(String(lab || '').trim()); if (!m) return;
          const num = m[1], let_ = m[2], hN = 60 / FT * Math.max(.45, k), gap = 20 / FT * Math.max(.45, k), dw = Math.min(w * .8, hN * .62 * num.length);
          if (let_){ decal(at(t0, 0), d, hN, Math.min(w * .5, hN * .62), let_); t0 += hN + gap; }
          decal(at(t0, 0), d, hN, dw, num);
        });
      });
      // seen from afar the draped runway is only a few pixels wide: a white line marks it until the camera comes within 2 km
      far = tube([A, B].map(p => [p[0], Y(hAt(p[0], p[1])) + 8, p[1]]), 0xffffff, 5, .85); over.add(far);
      if (data.labA) over.add(label(data.labA, '#ffffff', A[0] - ux * 80, Y(hAt(A[0], A[1])) + 60, A[1] - uz * 80));
      if (data.labB) over.add(label(data.labB, '#ffffff', B[0] + ux * 80, Y(hAt(B[0], B[1])) + 60, B[1] + uz * 80));
      if (data.pattern){
        // v0.77: no AFAC elevation: 1,000 ft above the terrain model's runway elevation (mean of the two ends)
        const tpaM = data.pattern.tpaM != null ? data.pattern.tpaM : (hAt(A[0], A[1]) + hAt(B[0], B[1])) / 2 + 1000 / FT;
        const lbl = data.pattern.tpaM != null ? data.pattern.label : `TPA ≈ ${fmt(r10(tpaM * FT))}' (${tx('terrain', 'terreno')})`;
        const y = Y(tpaM);
        // v1.56 (Wayne, Fly the Approach v0.3): with data.pattern.pub, published legs (FAA) stay cyan dashes and the app's
        // default legs are short dots in a darker cyan; without it (Mexican Airstrips) every leg is drawn as before
        const pubL = i => !data.pattern.pub || data.pattern.pub[i];
        if (!my.flying) data.pattern.legs.forEach(([p, q], i) => { const P = toXZ(p), Q = toXZ(q);
          over.add(pubL(i) ? dashed([P[0], y, P[1]], [Q[0], y, Q[1]], 150, 100, 0x33d1ff, 9) : dashed([P[0], y, P[1]], [Q[0], y, Q[1]], 28, 72, 0x1f8fb0, 11)); });
        else data.pattern.legs.forEach(([p, q], i) => { const P = toXZ(p), Q = toXZ(q);
          if (pubL(i)) rods([P[0], y, P[1]], [Q[0], y, Q[1]], 150, 100, 0x33d1ff); else rods([P[0], y, P[1]], [Q[0], y, Q[1]], 28, 72, 0x1f8fb0); });   // v1.25: see-through while flying
        if (lbl && data.pattern.dot){ const D = toXZ(data.pattern.dot); over.add(label(lbl, '#ffffff', D[0], y + 40, D[1])); }
      }
      // v1.75: while flying an instrument approach, its path (magenta, see-through rods at the altitudes flown) and each fix
      // with its coded altitude
      iapMarks = [];
      if (my.flying && F.P && F.P.iap){
        const Q = F.P.P.filter((p, i) => i % 50 === 0 && p.s <= F.P.sT); Q.push(F.P.P.find(p => p.s >= F.P.sT) || F.P.P[F.P.P.length - 1]);
        for (let i = 1; i < Q.length; i++) rods([Q[i - 1].x, Y(Q[i - 1].alt), Q[i - 1].z], [Q[i].x, Y(Q[i].alt), Q[i].z], 150, 100, 0xe86bf0);
        (F.P.fx || []).filter(q => q.fix).forEach(q => { const y = Y(q.alt);
          const o = new THREE.Mesh(new THREE.OctahedronGeometry(14), new THREE.MeshBasicMaterial({ color: 0xe86bf0, transparent: true, opacity: .6, depthWrite: false })); o.position.set(q.P[0], y, q.P[1]); over.add(o); iapMarks.push(o);
          over.add(label(`${q.fix}${q.role ? ' ' + q.role : ''}${altTxt(q) ? ' ' + altTxt(q) : ''}`, '#f3a6f7', q.P[0], y + 30, q.P[1])); });
        // v1.75 (Wayne): as on the visual approaches, a post on each low point — terrain or obstacle, before the FAF and on the final —
        // with less than 300 ft between it and the path (red where the path is below it, amber otherwise), a thin line from its top
        // to the path, and its clearance
        const C = F.P.clr || {};
        ['beforeT', 'beforeO', 'finalT', 'finalO'].forEach(k => { const x = C[k]; if (!x || !(x.c < 300 / FT)) return;
          const red = x.c < 0, col = red ? 0xe0705f : 0xffb000, H = x.H, g = hAt(H[0], H[1]), top = x.top, ft = fmt(r10(Math.abs(x.c) * FT));
          const post = tube([[H[0], Y(Math.min(g, top)) - 5, H[1]], [H[0], Y(Math.max(g, top)) + 40, H[1]]], col, 12), line = tube([[H[0], Y(top), H[1]], [x.path[0], Y(x.path[1]), x.path[2]]], col, 2.5);
          post.userData.c = new THREE.Vector3(H[0], Y(top), H[1]); line.userData.c = new THREE.Vector3((H[0] + x.path[0]) / 2, (Y(top) + Y(x.path[1])) / 2, (H[1] + x.path[2]) / 2);
          over.add(post); over.add(line); iapMarks.push(post, line);   // v1.75 (Wayne, iPhone): thinner, and hidden while the camera is right at them
          const what = x.obs ? tx('obstacle', 'obstáculo') + (x.obs.typeName ? ' (' + x.obs.typeName + ')' : '') : tx('terrain', 'terreno');
          over.add(label(`${what} ${(x.d / NM).toFixed(1)} NM · ${ft}' ${red ? tx('above path', 'sobre la trayectoria') : tx('below path', 'bajo la trayectoria')}`, red ? '#ff8a75' : '#ffb000', H[0], Y(Math.max(g, top)) + 60, H[1])); });
      }
      V.forEach(v => {
        if (v.len){
          const steps = Math.ceil(v.len * 20), path = [], cur = [];
          for (let k = 0; k <= steps; k++){ const d = v.len * k / steps, c = ptAt(v, d); path.push([c[0], Y(altM(v, d)), c[1]]); cur.push([c[0], Y(hAt(c[0], c[1])), c[1]]); }
          if (my.flying) rods(path[0], path[path.length - 1], 400, 220, 0xffb000); else over.add(dashed(path[0], path[path.length - 1], 400, 220, 0xffb000, 14));
          const pts = []; for (let k = 0; k < steps; k++){ const a = path[k], b = path[k + 1], c = cur[k + 1], d = cur[k]; pts.push(...a, ...b, ...c, ...a, ...c, ...d); }
          const cg = new THREE.BufferGeometry(); cg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
          over.add(new THREE.Mesh(cg, new THREE.MeshBasicMaterial({ color: 0xffb000, transparent: true, opacity: .22, side: THREE.DoubleSide, depthWrite: false })));
          v.marks.forEach(m => { const c = ptAt(v, m.d), y = Y(altM(v, m.d));
            const o = new THREE.Mesh(new THREE.OctahedronGeometry(my.flying ? 12 : 40), new THREE.MeshBasicMaterial(my.flying ? { color: 0xffb000, transparent: true, opacity: .5, depthWrite: false } : { color: 0xffb000 })); o.position.set(c[0], y, c[1]); over.add(o);
            over.add(label(`${v.id} ${Number.isInteger(m.d) ? m.d : m.d.toFixed(1)}NM ${fmt(m.alt)}'`, '#ffb000', c[0], y, c[1])); });
        }
        // v0.78: a red post on the actual high point, labeled with the clearance; a thin red line from its top to the path
        // v1.89 (Wayne): while flying, only the runway being flown shows its warning
        const rwO = my.flying && ends()[1 - FP.rw]; if (rwO && rwO.id === v.id) return;   // hides only the opposite end's
        if (v.warn){ const H = toXZ(v.warn.p), top = v.warn.terrFt / FT, g = hAt(H[0], H[1]), c = ptAt(v, v.warn.d), pathY = Y(altM(v, v.warn.d));
          over.add(tube([[H[0], Y(Math.min(g, top)) - 5, H[1]], [H[0], Y(Math.max(g, top)) + 40, H[1]]], 0xe0705f, 18));
          over.add(tube([[H[0], Y(top), H[1]], [c[0], pathY, c[1]]], 0xe0705f, 4));
          over.add(label(v.warn.c >= 0 ? (ES ? `${v.warn.obs ? 'obstáculo' : 'terreno'} ${v.warn.d} NM · ${fmt(r10(v.warn.c))}' bajo la trayectoria` : `${v.warn.obs ? 'obstacle' : 'terrain'} ${v.warn.d} NM · ${fmt(r10(v.warn.c))}' below path`) : (ES ? `${v.warn.obs ? 'obstáculo' : 'terreno'} ${v.warn.d} NM · ${fmt(r10(-v.warn.c))}' sobre la trayectoria` : `${v.warn.obs ? 'obstacle' : 'terrain'} ${v.warn.d} NM · ${fmt(r10(-v.warn.c))}' above path`), '#ff8a75', H[0], Y(Math.max(g, top)) + 60, H[1])); }
        if (v.pen != null){ const c = ptAt(v, v.pen), g = hAt(c[0], c[1]); over.add(tube([[c[0], Y(g) - 5, c[1]], [c[0], Y(g) + 150, c[1]]], 0xe0705f, 18));
          over.add(label(ES ? `terreno ${v.pen} NM: termina la línea` : `terrain ${v.pen} NM: line ends`, '#ff8a75', c[0], Y(g) + 170, c[1])); }
      });
      // v1.33: FAA obstacles (Mexico coverage limited): red/white striped towers from the terrain model's ground to their AGL height,
      // labeled MSL (AGL). The tower stands on the terrain model, so its top may differ from the FAA's MSL by the model's error.
      // v1.40 (Wayne, LCS): in 3-D only the obstacles near where the aircraft flies, at any height: within 3 NM of the runway
      // midpoint (the pattern, 45° entry, midfield crossing), or within 1 NM either side of an extended centerline out to 5 NM
      // (the straight-ins); the rest of the 10 NM list stays in the note under the map
      const iapPts = my.flying && F.P && F.P.iap ? F.P.P.filter((p, i) => i % 20 === 0 && p.ph !== 'rollout') : null;   // v1.75: obstacles along an instrument approach too
      const mid3 = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], nearPath = P => { if (iapPts && iapPts.some(q => Math.hypot(P[0] - q.x, P[1] - q.z) <= .5 * NM)) return true; if (Math.hypot(P[0] - mid3[0], P[1] - mid3[1]) <= 3 * NM) return true;
        const along = (P[0] - mid3[0]) * ux + (P[1] - mid3[1]) * uz, across = Math.abs(-(P[0] - mid3[0]) * uz + (P[1] - mid3[1]) * ux);
        return across <= NM && Math.abs(along) <= len / 2 + 5 * NM; };
      // v1.52 (Wayne, MMTJ: a city's worth of labels): every tower in that area is still drawn, but only the ones that matter
      // carry a label — within 500 ft of TPA or above it, within 300 ft below a 3° final (half a NM either side of an extended
      // centerline, out to 5 NM), or the tallest one drawn. The full list stays in the obstacle note under the map.
      const tpa3 = data.tpaM != null ? data.tpaM : (hAt(A[0], A[1]) + hAt(B[0], B[1])) / 2 + 1000 / FT, tan3 = Math.tan(rad(3));
      const shown = (data.obstacles || []).filter(o => nearPath(toXZ([o.lat, o.lon]))), tallest = shown.reduce((t, o) => !t || o.msl > t.msl ? o : t, null);
      // v1.62/v1.63 (Wayne, KSBA: tighten the vertical and lateral proximity): an obstacle is "near" only when it is within 0.2 NM
      // laterally of where the aircraft flies AND its top comes within 200 ft of that flight path (or above it):
      //   finals — 0.2 NM either side of an extended centerline, out to 5 NM; margin to the 3° path (50 ft over the threshold);
      //   pattern — 0.2 NM of a drawn pattern leg (or 3 NM of the runway midpoint if no pattern is drawn); margin to TPA.
      // Only near obstacles get the distance symbol and ground-to-top line, and the closest 3 of them a label. Every obstacle
      // in the 3-D area is still drawn as its model; the full 10 NM list stays in the note under the map.
      const LAT = .2 * NM, VERT = 200 / FT;   // v1.63 (Wayne: still ~2× too many labels): was 0.3 NM / 300 ft, 5 labels
      const segD = (P, a, b) => { const vx = b[0] - a[0], vz = b[1] - a[1], L2 = vx * vx + vz * vz || 1, k = Math.max(0, Math.min(1, ((P[0] - a[0]) * vx + (P[1] - a[1]) * vz) / L2)); return Math.hypot(P[0] - a[0] - k * vx, P[1] - a[1] - k * vz); };
      const legsXZ = data.pattern && data.pattern.legs ? data.pattern.legs.map(([p, q]) => [toXZ(p), toXZ(q)]) : null;
      const margin = o => { const P = toXZ([o.lat, o.lon]), top = o.msl / FT; let m = Infinity;
        const inPat = legsXZ ? legsXZ.some(([a, b]) => segD(P, a, b) <= LAT) : Math.hypot(P[0] - mid3[0], P[1] - mid3[1]) <= 3 * NM;
        if (inPat && tpa3 - top < VERT) m = tpa3 - top;
        if (iapPts) iapPts.forEach(q => { if (Math.hypot(P[0] - q.x, P[1] - q.z) <= LAT && q.alt - top < VERT) m = Math.min(m, q.alt - top); });   // v1.75
        [[A, -1, data.labA], [B, 1, data.labB]].forEach(([T0, sgn, id]) => { const g = (data.gp || []).find(x => x.id === id), T = g && g.thr ? toXZ(g.thr) : T0, tg = Math.tan(rad(g && g.gs ? g.gs : 3)), tch = (g && g.tch ? g.tch : 50) / FT;   // v1.64: the end's glidepath
          const dx = P[0] - T[0], dz = P[1] - T[1], s = sgn * (dx * ux + dz * uz), c = Math.abs(-dx * uz + dz * ux);
          if (s > 0 && s <= 5 * NM && c <= LAT){ const cl = hAt(T[0], T[1]) + tch + s * tg - top; if (cl < VERT) m = Math.min(m, cl); } });
        return m; };
      const nearSet = new Set(), ranked = [];
      shown.forEach(o => { const m = margin(o); if (isFinite(m)){ nearSet.add(o); ranked.push([o, m]); } });
      const keySet = new Set(ranked.sort((a, b) => a[1] - b[1]).slice(0, 3).map(x => x[0]));
      const keyObs = o => keySet.has(o);
      // v1.60 (14-Dec-2026, Wayne): each obstacle drawn by its FAA type at true size, painted and lit from its FAA codes, with
      // pylons joined by wires and a chart symbol that fades in with distance (shared site/obstacles.js, GGP_OBS.scene).
      // The barber pole below stays only as the fallback if obstacles.js didn't load.
      obs3d = null;
      if (window.GGP_OBS && GGP_OBS.scene){ try { obs3d = GGP_OBS.scene(THREE, shown, { toXZ, hAt, Y, flag: o => nearSet.has(o), hPx: () => renderer.domElement.clientHeight || box.clientHeight }); over.add(obs3d.group); } catch (e) { obs3d = null; console.warn('obstacles.js', e); } }
      shown.forEach(o => { const P = toXZ([o.lat, o.lon]), g = hAt(P[0], P[1]), h = Math.max(10, o.agl / FT), r = Math.max(8, Math.min(14, h / 6));   // drawn fatter than life so it reads at a distance, as ForeFlight does
        if (!obs3d){ const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 12, 1, false), new THREE.MeshLambertMaterial({ map: stripes() }));
          m.position.set(P[0], Y(g) + h / 2, P[1]); m.castShadow = true; over.add(m);
          const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.05, r * 1.05, 1.5, 12), new THREE.MeshBasicMaterial({ color: 0x20242b })); cap.position.set(P[0], Y(g) + h + .75, P[1]); over.add(cap); }
        if (keyObs(o)) over.add(label(`${o.typeName ? o.typeName + ' ' : ''}${fmt(o.msl)}' (${o.agl}' AGL)`, '#ff8a75', P[0], Y(g) + h + 25, P[1])); });
      if (BLDF) addBuildings();
      addTrees();   // v1.73
      if (data.xp){ const g = xpGroup(data.xp); g.scale.y = 1; over.add(g); }
      // sun shadows centered on the ramp (X-Plane tab) or the airstrip middle
      const sc = data.xp && data.xp.spot ? toXZ(data.xp.spot) : mid, sy = Y(hAt(sc[0], sc[1]));
      sun.target.position.set(sc[0], sy, sc[1]); sun.position.set(sc[0] - 520, sy + 600, sc[1] + 440);
    }

    // ---------- views: the airstrip and finals turn around the runway midpoint; Ramp turns around the ramp ----------
    const grp = box.querySelector('.v3-grp');
    let current = 'ov';
    function viewButtons(){
      const views = [['ov', tx('Airstrip', 'Pista')]];
      if (data.xp && data.xp.spot) views.push(['ramp', tx('Ramp', 'Plataforma')]);
      V.forEach((v, i) => views.push(['v' + i, ES ? `final RWY ${v.id}` : `RWY ${v.id} final`]));
      if (!V.length) [data.labA, data.labB].forEach((id, i) => views.push(['r' + i, ES ? `final RWY ${id || (i ? 'extremo B' : 'extremo A')}` : `RWY ${id || (i ? 'end B' : 'end A')} final`]));
      if (!views.some(v => v[0] === current)) current = 'ov';
      grp.innerHTML = views.map(([k, t]) => `<button data-v="${k}" aria-pressed="${k === current}">${t}</button>`).join('');
    }
    function fly(k){
      current = k; grp.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === k)));
      const midH = Y((hAt(A[0], A[1]) + hAt(B[0], B[1])) / 2);
      controls.target.set(mid[0], midH, mid[1]);
      if (k === 'ov'){
        // v0.82: low oblique from due south looking north, so 3-D opens north-up like the 2-D map (Wayne)
        const az = rad(180), hd = 4200;
        camera.position.set(mid[0] + Math.sin(az) * hd, midH + 1120 * EX, mid[1] - Math.cos(az) * hd);
      } else if (k === 'ramp'){
        // v1.12: from the runway side of the ramp, 20° off square, looking across it (the SBY mockup's view)
        const S2 = toXZ(data.xp.spot), sy = Y(hAt(S2[0], S2[1])), t = (S2[0] - A[0]) * ux + (S2[1] - A[1]) * uz, on = [A[0] + ux * t, A[1] + uz * t];
        let dx = on[0] - S2[0], dz = on[1] - S2[1]; const dl = Math.hypot(dx, dz) || 1; dx /= dl; dz /= dl;
        const a = rad(20), cx = dx * Math.cos(a) - dz * Math.sin(a), cz = dx * Math.sin(a) + dz * Math.cos(a);
        const ext = data.xp.ramp ? Math.max(...data.xp.ramp.map(p => { const q = toXZ(p); return Math.hypot(q[0] - S2[0], q[1] - S2[1]); })) : 50;
        const d = Math.max(150, ext * 2.6), hd = d * Math.cos(rad(24));
        controls.target.set(S2[0], sy + 2, S2[1]);
        camera.position.set(S2[0] + cx * hd, sy + d * Math.sin(rad(24)), S2[1] + cz * hd);
      } else if (k[0] === 'v'){
        const v = V[+k.slice(1)], c = ptAt(v, 3);
        camera.position.set(c[0] + v.dir[1] * 250, Y(altM(v, 3)) + 120, c[1] - v.dir[0] * 250);
      } else {   // no visual approaches on: same spot on a plain 3° from the threshold
        const i = +k.slice(1), p = i ? B : A, dir = i ? [-ux, -uz] : [ux, uz], c = [p[0] - dir[0] * 3 * NM, p[1] - dir[1] * 3 * NM];
        camera.position.set(c[0] + dir[1] * 250, Y(hAt(p[0], p[1]) + 15 + 3 * NM * Math.tan(rad(3))) + 120, c[1] - dir[0] * 250);
      }
      clearTerrain(); controls.update();
    }
    // v0.82: lift the camera if terrain sits under it or between it and the target (150 m clear, less on close views)
    function clearTerrain(){
      const c = camera.position, t = controls.target, m = Math.min(150, c.distanceTo(t) * 0.2) * EX; let need = c.y;
      for (let i = 0; i <= 40; i++){ const f = i / 50;
        const x = c.x + (t.x - c.x) * f, z = c.z + (t.z - c.z) * f;
        if (Math.abs(x) > my.R0.half || Math.abs(z) > my.R0.half) continue;
        need = Math.max(need, (Y(hAt(x, z)) + m - t.y * f) / (1 - f)); }
      c.y = need;
    }
    grp.addEventListener('click', e => { const b = e.target.closest('button'); if (b) fly(b.dataset.v); });
    box.querySelectorAll('[data-ex]').forEach(b => b.addEventListener('click', () => {
      box.querySelectorAll('[data-ex]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      EX = +b.dataset.ex; rings.forEach(relief); overlays(); fly(current); }));
    const hud = box.querySelector('.v3-hud'), north = box.querySelector('.v3-north'), cau = box.querySelector('.v3-cau');
    const place = () => { const t = (cau.hidden ? 0 : cau.offsetTop + cau.offsetHeight) + 8; hud.style.top = (t + 4) + 'px'; north.style.top = t + 'px'; const bb = box.querySelector('.v3-big'); if (bb) bb.style.top = (t + 48) + 'px'; const fb = box.querySelector('.v3-flybtn'); if (fb) fb.style.top = (t + 48) + 'px'; };   // v0.83: below the caution banner
    const REC = { on: false };   // v1.81: video recording state; while recording the drawing buffer is the video's size, shown letterboxed
    const size = () => { place(); const w = box.clientWidth, h = box.clientHeight; if (!w || !h) return; const el = renderer.domElement;
      if (REC.on){ renderer.setSize(REC.RW, REC.RH, false); camera.aspect = REC.RW / REC.RH; const k = Math.min(w / REC.RW, h / REC.RH);
        REC.box = { x: (w - REC.RW * k) / 2, y: (h - REC.RH * k) / 2, w: REC.RW * k, h: REC.RH * k };
        Object.assign(el.style, { position: 'absolute', width: Math.round(REC.box.w) + 'px', height: Math.round(REC.box.h) + 'px', left: Math.round(REC.box.x) + 'px', top: Math.round(REC.box.y) + 'px' }); }
      else { Object.assign(el.style, { position: '', width: '', height: '', left: '', top: '' }); renderer.setSize(w, h, false); camera.aspect = w / h; }
      camera.updateProjectionMatrix(); };
    const ro = new ResizeObserver(size); ro.observe(box);
    let sharp = '';
    my.update = d => { if (my.flyEnd) my.flyEnd(); data = d; my.data = d; if (my.terrDone && !my.sqIap && (d.iaps || []).length) my.iapPatches(); geom(); cau.hidden = !V.length; place(); overlays(); const was = current; viewButtons(); if (was !== current) fly(current);  if (my.flyPanelRefresh) my.flyPanelRefresh(); };
    geom(); cau.hidden = !V.length; viewButtons(); overlays(); size(); fly('ov');

    // ---------- v1.25: Fly the approach (Wayne, 09-Dec-2026) ----------
    // A straight-in from 5, 3 or 1 NM on the 3° path, or a left or right pattern from the 45° entry to midfield downwind,
    // flown at a chosen groundspeed (calm wind), with 30° bank turns, a flare and rollout. Chase, orbit and pilot's views.
    // Advisory only: a picture for getting to know the airstrip, not navigation or training.
    const KT = 0.514444, G0 = 9.80665, TAN3 = Math.tan(rad(3));
    const FP = { rw: 0, kind: 'L', entry: '45', ac: 'low', gs: 90, iap: '', tr: '', rec: 'off', vShape: 'wide', vOver: 'hud', acam: 'auto', minp: 'on' };   // v1.83: acam = Auto camera (on by default, remembered)   // v1.75: iap / tr for kind 'I'; v1.81: video
    try { Object.assign(FP, JSON.parse(localStorage.getItem('mxFly') || '{}')); } catch (e){}
    FP.rec = 'off';   // v1.81: recording is chosen each time; shape and overlays are remembered
    const saveFP = () => { try { localStorage.setItem('mxFly', JSON.stringify(FP)); } catch (e){} };
    const F = { look: { yaw: 0, pitch: 0 }, on: false, play: false, t: 0, rate: 1, sel: 0, auto: null, cam: 'chase', P: null, last: 0, model: null, prev: null, drag: false };
    const panel = document.createElement('div'); panel.className = 'v3-fp'; panel.hidden = true; box.appendChild(panel);
    const bar = document.createElement('div'); bar.className = 'v3-fbar'; bar.hidden = true; bar.setAttribute('data-ggp-fab-avoid', ''); box.appendChild(bar);   // the Feedback button lifts clear of it
    const fhud = document.createElement('div'); fhud.className = 'v3-fhud'; fhud.hidden = true; box.appendChild(fhud);
    fhud.innerHTML = '<div class="v3-fh-t" title="Tap to fold the readout"></div><canvas class="v3-mini" width="10" height="10" title="Tap the path to jump there · tap elsewhere to fold the map"></canvas><button type="button" class="v3-mini-tab" hidden title="Show the inset map">Map</button>';   // v1.41: readout, then the north-up inset map
    const fhudT = fhud.querySelector('.v3-fh-t'), mini = fhud.querySelector('.v3-mini');
    // v1.45 (Wayne; from Fly the Route v0.91–v0.93): the readout and the inset map fold separately: a tap folds each to a small tab
    // ("Readout" / "Map"), a tap on the tab brings it back; remembered on this device. On a phone held upright they are two boxes
    // side by side, each sized to what's in it, so the aircraft stays in view.
    const miniTab = fhud.querySelector('.v3-mini-tab'), PORTRAIT = () => matchMedia('(pointer:coarse) and (max-width:560px)').matches;
    const setMini = off => { mini.hidden = off; miniTab.hidden = !off; try { localStorage.setItem('mxMini', off ? 'off' : 'on'); } catch (e){} };
    const setRead = off => { fhudT.classList.toggle('min', off); fhudT.title = off ? 'Show the readout' : 'Tap to fold the readout'; try { localStorage.setItem('mxReadout', off ? 'off' : 'on'); } catch (e){} };
    try { setMini(localStorage.getItem('mxMini') === 'off'); setRead(localStorage.getItem('mxReadout') === 'off'); } catch (e){}
    fhud.addEventListener('click', e => { e.stopPropagation();
      if (e.target.closest('.v3-fh-t')) setRead(!fhudT.classList.contains('min'));
      else if (e.target === mini && miniJump(e)) return;
      else if (e.target === mini || e.target === miniTab) setMini(!mini.hidden); });
    // v1.79 (Wayne): a tap on or near the drawn path in the inset map jumps the flight to that point (playing or paused as it was);
    // a tap anywhere else on the map still folds it
    function miniJump(e){
      const P = F.P, M = P && P.mx; if (!M || !F.on) return false;
      const r = mini.getBoundingClientRect(), px = e.clientX - r.left, pz = e.clientY - r.top, Q = P.P;
      let bi = -1, bd = 1e9; for (let i = 0; i < Q.length; i += 2){ const d = Math.hypot(M.w / 2 + (Q[i].x - M.cx) * M.k - px, M.h / 2 + (Q[i].z - M.cz) * M.k - pz); if (d < bd){ bd = d; bi = i; } }
      if (bi < 0 || bd > 14) return false;
      F.t = Math.min(P.T, Q[bi].t);
      syncBar(); return true;
    }
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(ev => fhud.addEventListener(ev, e => e.stopPropagation()));
    const pit = document.createElement('div'); pit.className = 'v3-pit'; pit.hidden = true; box.appendChild(pit);
    const ctl = box.querySelector('.v3-ctl');
    // v1.64 (Wayne, KSAN RWY 27): each end's glidepath from data.gp (angle, TCH, landing threshold = displaced threshold);
    // T stays the pavement end (the rollout runs to the far one), Tl is where the path crosses at TCH
    const gpOf = id => (data.gp || []).find(g => g.id === id) || null;
    const ends = () => [{ id: data.labA || tx('end A', 'extremo A'), T: A, Tf: B, d: [ux, uz] }, { id: data.labB || tx('end B', 'extremo B'), T: B, Tf: A, d: [-ux, -uz] }]
      .map(e => { const g = gpOf(e.id); return { ...e, g, Tl: g && g.thr ? toXZ(g.thr) : e.T, gs: g && g.gs ? g.gs : 3, tch: (g && g.tch ? g.tch : 50) / FT }; })
      .map(e => ({ ...e, v: V.find(v => v.id === e.id && v.p && Math.hypot(v.p[0] - e.Tl[0], v.p[1] - e.Tl[1]) < 400) || null }));   // v1.64: matched at the landing threshold
    const PH = { vectors: tx('vectors', 'vectores'), initial: tx('initial', 'inicial'), intermediate: tx('intermediate', 'intermedia'), entry: tx('45° entry', 'entrada a 45°'), downwind: tx('downwind', 'tramo a favor del viento'), base: tx('base', 'tramo básico'), final: tx('final', 'final'), flare: tx('flare', 'enderezada'), rollout: tx('rollout', 'carrera de aterrizaje') };
    const fmtT = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
    // v1.75 (Wayne, 17-Dec-2026): instrument approaches (data.iaps, FAA CIFP via the page) for this runway end, the chosen one,
    // and its starts: each straight-in transition (from an IAF) that phase 1 can fly, then vectors to final (from the IF)
    const iapsFor = rw => { const e = ends()[rw]; return e ? (data.iaps || []).filter(a => a.end === e.id) : []; };
    const iapOf = () => FP.kind === 'I' ? iapsFor(FP.rw).find(a => a.id === FP.iap) || null : null;
    const trOpts = a => a ? a.trs.filter(t => t.ok).map(t => t.id).concat('VTF') : [];
    const altTxt = q => q.fl != null && q.ce != null ? (q.fl === q.ce ? fmt(q.fl) : `${fmt(q.fl)}–${fmt(q.ce)}`) : q.fl != null ? fmt(q.fl) + '+' : q.ce != null ? fmt(q.ce) + '−' : '';

    // corners with turns of radius r (smaller where the legs are short): samples every ~5 m
    // v1.78 (Wayne, KPRB VOR RWY 19 from JEBNO): rr[i], when set, is the radius (m) to round corner i at. A DME arc or RF leg reaches
    // here as points every 4° on the arc; rounding each at the arc's own radius makes the corners meet at the chord midpoints, so the
    // flown path is the arc itself at one steady bank, not short 25° turns with wings level between them.
    function samplePath(pts, phases, r, rr){
      const out = [], n = pts.length, U = [];
      for (let i = 0; i < n - 1; i++){ const dx = pts[i+1][0] - pts[i][0], dz = pts[i+1][1] - pts[i][1], L = Math.hypot(dx, dz); U.push({ ux: dx / L, uz: dz / L, L }); }
      const cut = new Array(n).fill(0), arcs = [];
      for (let i = 1; i < n - 1; i++){ const a = U[i-1], b = U[i], cr = a.ux * b.uz - a.uz * b.ux, dt = Math.max(-1, Math.min(1, a.ux * b.ux + a.uz * b.uz)), th = Math.acos(dt);
        if (th < 1e-3){ arcs[i] = null; continue; }
        let t = (rr && rr[i] || r) * Math.tan(th / 2); t = Math.min(t, i - 1 === 0 ? a.L * .9 : a.L / 2, i + 1 === n - 1 ? b.L * .9 : b.L / 2);
        const re = t / Math.tan(th / 2); cut[i] = t; arcs[i] = { th, cr, re, t }; }
      const push = (x, z, ph, re, sg) => out.push({ x, z, ph, bank: re ? sg * Math.atan(1 / re) : 0, re });   // bank finished later with the speed
      for (let i = 0; i < n - 1; i++){
        const u = U[i], s0 = cut[i], s1 = u.L - cut[i+1], m = Math.max(1, Math.ceil((s1 - s0) / 5));
        for (let k = 0; k < m; k++){ const s = s0 + (s1 - s0) * k / m; push(pts[i][0] + u.ux * s, pts[i][1] + u.uz * s, phases[i]); }
        const a = arcs[i+1];
        if (a){ const P = pts[i+1], b = U[i+1], bx = b.ux - u.ux, bz = b.uz - u.uz, bl = Math.hypot(bx, bz), dc = a.re / Math.cos(a.th / 2);
          const c = [P[0] + bx / bl * dc, P[1] + bz / bl * dc], S1 = [P[0] - u.ux * a.t, P[1] - u.uz * a.t], a0 = Math.atan2(S1[1] - c[1], S1[0] - c[0]), sg = Math.sign(a.cr);
          const mm = Math.max(2, Math.ceil(a.re * a.th / 5));
          for (let k = 0; k < mm; k++){ const an = a0 + sg * a.th * k / mm; push(c[0] + Math.cos(an) * a.re, c[1] + Math.sin(an) * a.re, phases[i+1], a.re, sg); } }
      }
      const L = pts[n-1]; push(L[0], L[1], phases[n-2]);
      let s = 0; out.forEach((p, i) => { if (i) s += Math.hypot(p.x - out[i-1].x, p.z - out[i-1].z); p.s = s; });
      return out;
    }

    // v1.38 (Wayne): a third pattern entry, crossing midfield at TPA perpendicular to the runway from the non-pattern side and
    // turning straight onto downwind (the FAA's "cross midfield at pattern altitude, then turn to join the downwind").
    // The crossing starts as far out on the other side as the downwind is on its side.
    const tpaOf = () => data.tpaM != null ? data.tpaM : (hAt(A[0], A[1]) + hAt(B[0], B[1])) / 2 + 1000 / FT;
    function crossGeo(rw, kind){
      const E = ends()[rw] || ends()[0], T = E.T, d = E.d, W = (data.patW || .75) * NM, sgn = kind === 'L' ? 1 : -1, n = [d[1] * sgn, -d[0] * sgn];
      const at = (k, w) => [T[0] + d[0] * k + n[0] * w, T[1] + d[1] * k + n[1] * w];
      return { S0: at(len / 2, -W), M: at(len / 2, W), at, W, n, d };
    }
    // the crossing leg (other side to the downwind) must clear terrain and FAA obstacles by 300 ft at TPA, like the pattern check
    const midCache = {};
    function midCheck(rw, kind){
      const E_ = ends()[rw] || ends()[0], key = rw + kind + E_.T.map(v => v.toFixed(1)).join(',') + (data.patW || .75); if (midCache[key]) return midCache[key];
      const { at, W } = crossGeo(rw, kind), tpa = tpaOf(), need = 300 / FT, obs = (data.obstacles || []).map(o => ({ P: toXZ([o.lat, o.lon]), top: o.msl / FT }));
      let worst = 1e9, wobs = false;
      for (let w = -W; w <= W; w += 50) for (const k of [-60, 0, 60]){ const q = at(len / 2 + k, w), c = tpa - hAt(q[0], q[1]); if (c < worst){ worst = c; wobs = false; } }
      obs.forEach(o => { for (let w = -W; w <= W; w += 50){ const q = at(len / 2, w); if (Math.hypot(o.P[0] - q[0], o.P[1] - q[1]) <= 150){ const c = tpa - o.top; if (c < worst){ worst = c; wobs = true; } break; } } });
      return midCache[key] = { ok: worst >= need, why: worst >= need ? '' : (ES ? `el cruce a TPA pasa a ${fmt(r10(worst * FT))} ft del ${wobs ? 'obstáculo' : 'terreno'} (se piden 300)` : `the crossing at TPA comes within ${fmt(r10(worst * FT))} ft of ${wobs ? 'an obstacle' : 'terrain'} (300 needed)`) };
    }

    function buildFlight(){
      const E = ends()[FP.rw] || ends()[0], T = E.Tl, d = E.d, v = FP.gs * KT, IA = iapOf();
      const r = v * v / (G0 * Math.tan(rad(IA ? 25 : 30)));   // v1.75: 25° bank on an instrument approach
      let TANG = Math.tan(rad(E.gs));   // v1.64: this end's glidepath (was 3° everywhere); T = the landing (displaced) threshold
      const thrH = hAt(T[0], T[1]), refH = IA && IA.thrFt != null ? IA.thrFt / FT : E.v && E.v.thrFt != null ? E.v.thrFt / FT : thrH;
      const RL = Math.hypot(E.Tf[0] - T[0], E.Tf[1] - T[1]), at = (k, n = [0, 0], w = 0) => [T[0] + d[0] * k + n[0] * w, T[1] + d[1] * k + n[1] * w];
      const xTD = Math.min(300, RL * .3), xStop = Math.max(xTD + 20, RL - 30);
      let pts, ph, sAbeamPt = null, tpaM = tpaOf(), FX = null, TR = null;
      const straight = !IA && !(FP.kind === 'L' || FP.kind === 'R');
      if (IA){
        // v1.75: the chosen start (a transition's fixes through the final, or the final alone from the IF), then the landing
        // threshold, touchdown and rollout. A missed approach point within 0.3 NM of the threshold (usually the runway itself)
        // is dropped; one well off the extended centerline gets a joining point 0.5 NM out so the last turn is before the threshold.
        TR = FP.tr === 'VTF' ? null : IA.trs.find(t => t.id === FP.tr && t.ok) || null;
        FX = (TR ? TR.pts : IA.vtf).map(q => ({ ...q, P: toXZ([q.lat, q.lon]) }));
        if (!TR && FX.length > 1){
          // v1.75 (Wayne, like the 45° pattern entry): vectors to final join the course 30° to it, on a 2 NM leg ending at the IF,
          // level at the IF's altitude; from the side the first IAF lies on (else the right of the course)
          const a = FX[0].P, b = FX[1].P, L0 = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = [(b[0] - a[0]) / L0, (b[1] - a[1]) / L0], n = [-u[1], u[0]];
          const iaf = (IA.trs.find(t => t.ok && t.pts.length) || {}).pts, ip = iaf ? toXZ([iaf[0].lat, iaf[0].lon]) : null;
          const sd = ip ? (Math.sign((ip[0] - a[0]) * n[0] + (ip[1] - a[1]) * n[1]) || 1) : 1, Lv = 2 * NM, c30 = Math.cos(rad(30)), s30 = Math.sin(rad(30));
          FX.unshift({ fix: '', role: '', fl: FX[0].fl, ce: null, vec: true, P: [a[0] - Lv * (u[0] * c30 - n[0] * sd * s30), a[1] - Lv * (u[1] * c30 - n[1] * sd * s30)] });
        }
        while (FX.length > 1 && Math.hypot(FX[FX.length - 1].P[0] - T[0], FX[FX.length - 1].P[1] - T[1]) < .3 * NM) FX.pop();
        const last = FX[FX.length - 1].P, off = Math.abs((last[0] - T[0]) * -d[1] + (last[1] - T[1]) * d[0]), back = -((last[0] - T[0]) * d[0] + (last[1] - T[1]) * d[1]);
        pts = FX.map(q => q.P); if (off > 60 && back > .8 * NM) pts.push(at(-.5 * NM));
        pts.push(at(0), at(xTD), at(xStop));
        const iIF = Math.max(0, FX.findIndex(q => q.role === 'IF')), iF = FX.findIndex(q => q.role === 'FAF');
        ph = pts.slice(1).map((q, i) => i >= pts.length - 3 ? (i === pts.length - 3 ? 'flare' : 'rollout') : (iF >= 0 && i >= iF) ? 'final' : i >= iIF ? 'intermediate' : 'initial');
        ph[pts.length - 4] = 'final';   // the leg into the threshold
        if (FX[0].vec) ph[0] = 'vectors';
      } else if (straight){
        const k = +FP.kind * NM; pts = [at(-k), at(0), at(xTD), at(xStop)]; ph = ['final', 'flare', 'rollout'];
      } else {
        const W = (data.patW || .75) * NM, sgn = FP.kind === 'L' ? 1 : -1, n = [d[1] * sgn, -d[0] * sgn];   // left of the landing direction: (uz, -ux)
        // v1.64: the pattern itself is laid out from the pavement end (as the 2-D map draws it); only the final runs on to the landing threshold
        const dP = Math.hypot(E.T[0] - T[0], E.T[1] - T[1]), atP = (k, nn, w) => at(k - dP, nn, w);
        const M = atP(len / 2, n, W), c45 = Math.SQRT1_2, e = [-d[0] * c45 - n[0] * c45, -d[1] * c45 - n[1] * c45], L45 = r * Math.tan(rad(22.5)) + v * 5,   /* the 45° leg starts about 5 s before the roll into the downwind turn (Wayne) */ Fd = 1.33 * W;   // base 1.33 pattern widths past the threshold (1 NM at ¾ NM), on the drawn (cyan) pattern legs
        const E0 = FP.entry === 'mid' ? crossGeo(FP.rw, FP.kind).S0 : [M[0] - e[0] * L45, M[1] - e[1] * L45];   // midfield crossing: from the other side, straight across
        pts = [E0, M, atP(-Fd, n, W), atP(-Fd, [0, 0], 0), at(0), at(xTD), at(xStop)]; ph = ['entry', 'downwind', 'base', 'final', 'flare', 'rollout'];
        sAbeamPt = atP(0, n, W);
      }
      const P = samplePath(pts, ph, r, IA ? FX.map(q => q.arc ? q.arc * NM : null) : null);
      // where the threshold, touchdown and the abeam point fall on the path
      const near = (Q, from = 0) => { let b = from, bd = 1e12; for (let i = from; i < P.length; i++){ const dd = Math.hypot(P[i].x - Q[0], P[i].z - Q[1]); if (dd < bd){ bd = dd; b = i; } } return b; };
      const iTurn = P.findIndex(p => p.ph === 'final'), sTurn = !straight && iTurn > 0 ? P[iTurn].s : 0;   // where the turn from base to final begins
      const iT = near(T), sT = P[iT].s, iTD = near(at(xTD), iT), sTD = P[iTD].s, sAb = sAbeamPt ? P[near(sAbeamPt)].s : 0;
      let tch = E.tch, sF = 0, knots = null;
      if (IA){
        // v1.75: where each fix falls on the flown path; the final's angle (coded, else the shallowest constant angle from the
        // threshold crossing height that is at or above every altitude from the FAF in, not under 2.75°); before the FAF a
        // continuous descent, raised to pass each fix at or above its altitude (a coded altitude bounds the segment that ends there)
        if (IA.tch) tch = IA.tch / FT;
        let from = 0; FX.forEach(q => { from = near(q.P, from); q.s = P[from].s; });
        const iF = FX.findIndex(q => q.role === 'FAF'), fafI = iF >= 0 ? iF : FX.length - 1; sF = Math.min(FX[fafI].s, sT);
        if (IA.va) TANG = Math.tan(rad(IA.va));
        else { let tg = Math.tan(rad(2.75)); FX.slice(fafI).forEach(q => { if (q.fl != null && q.role !== 'MAP' && sT - q.s > 100) tg = Math.max(tg, (q.fl / FT - refH - tch) / (sT - q.s)); }); TANG = tg; }
        const glide = s => refH + tch + (sT - s) * TANG, firstFl = (FX.find(q => q.fl != null && q.s < sF) || {}).fl;
        const a0 = Math.max(FX[0].fl != null ? FX[0].fl / FT : firstFl != null ? firstFl / FT : glide(sF), glide(sF));
        knots = [[0, a0], [sF, glide(sF)]];
        const kAt = s => { for (let i = 1; i < knots.length; i++) if (s <= knots[i][0]){ const [s0, h0] = knots[i - 1], [s1, h1] = knots[i]; return h0 + (h1 - h0) * (s - s0) / Math.max(1, s1 - s0); } return knots[knots.length - 1][1]; };
        for (let it = 0; it < 20; it++){ let worst = null, wv = 1 / FT;
          FX.forEach(q => { if (!(q.s > 1 && q.s < sF - 1)) return; const h = kAt(q.s);
            if (q.fl != null && q.fl / FT - h > wv){ wv = q.fl / FT - h; worst = [q.s, q.fl / FT]; }
            if (q.ce != null && h - q.ce / FT > wv){ wv = h - q.ce / FT; worst = [q.s, q.ce / FT]; } });
          if (!worst) break; knots.push(worst); knots.sort((a, b) => a[0] - b[0]); }
        FX.forEach(q => { q.alt = q.s <= sF ? kAt(q.s) : glide(q.s); });
        knots.kAt = kAt;
      }
      const hTD = hAt(at(xTD)[0], at(xTD)[1]), hermite = x => { const u = Math.max(0, Math.min(1, x / xTD)), m0 = -TANG * xTD; return (2*u**3 - 3*u**2 + 1) * tch + (u**3 - 2*u**2 + u) * m0; };
      P.forEach(p => {
        const toThr = sT - p.s, gnd = hAt(p.x, p.z);
        if (p.s <= sT){
          const blend = Math.max(0, Math.min(1, 1 - toThr / NM)) * (thrH - refH);
          if (IA) p.alt = p.s <= sF ? knots.kAt(p.s) + blend : refH + tch + toThr * TANG + blend;   // v1.75
          else if (straight) p.alt = refH + tch + toThr * TANG + blend;
          // pattern (Wayne): TPA (1,000 ft AGL) on the 45° entry and downwind to abeam the threshold; 500 ft AGL where the turn
          // from base to final begins; then down to the threshold crossing height
          // (the 500 ft and the crossing height are above the runway as drawn, the terrain model's threshold height)
          else { const h500 = thrH + 500 / FT;
            p.alt = p.s <= sAb ? tpaM : p.s <= sTurn ? tpaM + (h500 - tpaM) * (p.s - sAb) / Math.max(1, sTurn - sAb) : h500 + (thrH + tch - h500) * (p.s - sTurn) / Math.max(1, sT - sTurn); }
        } else if (p.s <= sTD){ const u = (p.s - sT) / Math.max(1, sTD - sT); p.alt = thrH + (hTD - thrH) * u + hermite(p.s - sT); }   // flare over a straight line threshold → touchdown (no terrain-model bumps)
        else p.alt = gnd;
        p.gnd = IA ? hAtN(p.x, p.z) : gnd; p.toThr = toThr;   // v1.75: NaN where the terrain model doesn't reach
      });
      // speed: the chosen groundspeed to the threshold, 90 % of it at touchdown, then braking to a stop near the far end
      const vTD = v * .9, aB = Math.max(1.2, vTD * vTD / (2 * Math.max(30, P[P.length - 1].s - sTD)));
      P.forEach(p => { p.v = p.s <= sT ? v : p.s <= sTD ? v - (v - vTD) * (p.s - sT) / Math.max(1, sTD - sT) : Math.max(1.5, Math.sqrt(Math.max(0, vTD * vTD - 2 * aB * (p.s - sTD)))); });
      // stop the run once the aircraft is down to a walking pace (no long creep on a long runway)
      const iStop = P.findIndex(p => p.s > sTD && p.v <= 2.5); if (iStop > 0) P.length = iStop + 1;
      let t = 0; P.forEach((p, i) => { if (i){ const q = P[i-1]; t += (p.s - q.s) / ((p.v + q.v) / 2); } p.t = t; });
      // heading (unwrapped), bank (coordinated: tan φ = v² / g r, eased in and out over about a second), climb angle, vertical speed
      let prevH = null; P.forEach((p, i) => { const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)]; let h = Math.atan2(q.x - o.x, -(q.z - o.z));
        if (prevH != null){ while (h - prevH > Math.PI) h -= 2 * Math.PI; while (h - prevH < -Math.PI) h += 2 * Math.PI; } p.h = prevH = h;
        p.bank0 = p.re ? Math.sign(p.bank) * Math.atan(p.v * p.v / (G0 * p.re)) : 0; });
      const win = Math.max(2, Math.round(v * 1.0 / 5));
      P.forEach((p, i) => { let s = 0, c = 0; for (let k = i - win; k <= i + win; k++){ if (k >= 0 && k < P.length){ s += P[k].bank0; c++; } } p.bank = s / c; });
      P.forEach((p, i) => { const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)], ds = Math.max(.1, q.s - o.s), dtt = Math.max(.01, q.t - o.t);
        p.gam = Math.atan2(q.alt - o.alt, ds);
        let j0 = i, j1 = i; while (j0 > 0 && p.t - P[j0].t < 1) j0--; while (j1 < P.length - 1 && P[j1].t - p.t < 1) j1++;
        p.vs = p.ph === 'rollout' ? 0 : (P[j1].alt - P[j0].alt) / Math.max(.05, P[j1].t - P[j0].t) * FT * 60;   // averaged over about 2 s
        const fl = p.s > sT && p.s <= sTD ? (p.s - sT) / Math.max(1, sTD - sT) : 0;
        p.pitch = p.s > sTD ? rad(1) : p.gam + rad(2 + 5 * fl); });
      P.forEach((p, i) => { const q = P[Math.min(P.length - 1, i + 1)], o = P[Math.max(0, i - 1)]; p.br = (q.bank - o.bank) / Math.max(.01, q.t - o.t); });   // roll rate, for the ailerons
      // v1.32 flaps (notches 0-3: up, 10°, middle, full): pattern 10° abeam the threshold, the middle notch on base, full on final;
      // straight-in 10° from the start and full from 3 NM out
      const tAt = f => { const p = P.find(f); return p ? p.t : null; }, ev = [];
      if (IA){ ev.push({ t: 0, n: 0 }); const ti = tAt(p => p.ph === 'intermediate' || p.ph === 'final'), tf = tAt(p => p.s >= sF - NM), t3 = tAt(p => p.toThr <= 3 * NM + 1);   // v1.75: clean, 10° from the IF, middle a mile before the FAF, full from 3 NM
        if (ti != null && ti > 0) ev.push({ t: ti, n: 1 }); if (tf != null && tf > (ti || 0)) ev.push({ t: tf, n: 2 }); if (t3 != null) ev.push({ t: Math.max(t3, (tf || 0) + 1), n: 3 }); }
      else if (straight){ ev.push({ t: 0, n: 1 }); const t3 = tAt(p => p.toThr <= 3 * NM + 1); if (t3 != null) ev.push({ t: t3, n: 3 }); }
      else { const ta = tAt(p => p.s >= sAb), tb = tAt(p => p.ph === 'base'), tf = tAt(p => p.ph === 'final');
        if (ta != null) ev.push({ t: ta, n: 1 }); if (tb != null) ev.push({ t: tb, n: 2 }); if (tf != null) ev.push({ t: tf, n: 3 }); }
      const name = IA ? IA.short + ' · ' + (TR ? TR.id : tx('vectors', 'vectores')) : straight ? (ES ? `final de ${FP.kind} NM` : `${FP.kind} NM final`) : (FP.kind === 'L' ? tx('left traffic', 'tránsito por la izquierda') : tx('right traffic', 'tránsito por la derecha')) + '';
      // v1.33 engine power (rpm) for the sound: pattern 2,300 on the entry and downwind, 1,700 abeam the threshold,
      // 1,550 on base, 1,500 on final; straight-in 1,700, 1,600 from 3 NM; idle (900) by touchdown, 800 on the rollout
      const pw = [];
      if (IA){ pw.push({ t: 0, r: 2300 }); const ti = tAt(p => p.ph === 'intermediate' || p.ph === 'final'), tf = tAt(p => p.s >= sF);
        if (ti != null && ti > 0) pw.push({ t: ti, r: 1900 }); if (tf != null) pw.push({ t: tf, r: 1650 }); }
      else if (straight){ pw.push({ t: 0, r: 1700 }); const t3 = tAt(p => p.toThr <= 3 * NM + 1); if (t3 != null && t3 > 0) pw.push({ t: t3, r: 1600 }); }
      else { pw.push({ t: 0, r: 2300 }); const ta = tAt(p => p.s >= sAb), tb = tAt(p => p.ph === 'base'), tf = tAt(p => p.ph === 'final');
        if (ta != null) pw.push({ t: ta, r: 1700 }); if (tb != null) pw.push({ t: tb, r: 1550 }); if (tf != null) pw.push({ t: tf, r: 1500 }); }
      const tThr = P[iT].t, tTD = P[iTD].t;
      // v1.46 (Wayne): for the Pilot view's PFD — the legs (for the HSI's course and CDI) and the target altitudes (the
      // altitude tape's cyan bug): pattern TPA to abeam the threshold, 500 ft AGL to the turn to final, then 50 ft over the
      // threshold; straight-in the visual approach's 3° path altitudes at 3, 2 and 1 NM (those inside the start), then the threshold
      let legs = ph.map((name, i) => ({ ph: name, a: pts[i], b: pts[i + 1] }));
      if (IA){   // v1.75: one leg per pair of fixes (by distance flown), then the threshold; targets at each fix
        legs = FX.slice(1).map((q, i) => ({ ph: q.s <= sF + 1 ? (FX[i + 1].role === 'FAF' || q.s < sF ? 'intermediate' : 'final') : 'final', a: FX[i].P, b: q.P, s0: FX[i].s, s1: q.s, sTo: (FX.slice(i + 1).find(z => z.fix) || {}).s, name: q.fix || (FX.slice(i + 2).find(z => z.fix) || {}).fix || 'RWY ' + E.id }));   // arc and course-from-fix points carry the next fix's name
        legs.push({ ph: 'final', a: FX[FX.length - 1].P, b: T, s0: FX[FX.length - 1].s, s1: 1e12, name: 'RWY ' + E.id }); }
      const tgts = IA ? FX.filter(q => q.s > 1).map(q => ({ s: q.s, ft: q.alt * FT })) : straight ? [3, 2, 1].filter(n => n < +FP.kind).map(n => ({ s: sT - n * NM, ft: (refH + tch + n * NM * TANG) * FT }))
        : [{ s: sAb, ft: tpaM * FT }, { s: sTurn, ft: (thrH + 500 / FT) * FT }];
      tgts.push({ s: sT, ft: (thrH + tch) * FT });
      return { P, T: P[P.length - 1].t, sT, E, name, straight, ev, pw, tThr, tTD, mid: !straight && !IA && FP.entry === 'mid', legs, tgts, iap: IA, fx: FX, tr: TR, sF, ang: deg(Math.atan(TANG)) };
    }

    // v1.32 (Wayne): detailed aircraft at real size, nose toward -z, wheels at y = 0, x to the right.
    // Low wing after a PA-28-181 Archer (35 ft 6 in span, 24 ft long, flaps 10/25/40); high wing after a 182S/T
    // (36 ft span, 29 ft long, flaps 10/20/FULL 38°). Lofted fuselage with windows and a two-colour cheatline, wings with
    // dihedral, flaps, ailerons and elevator / stabilator that move, nav lights, strobes, landing light, prop, and a
    // cockpit (glareshield, panel with a live attitude display, windshield posts, side windows) for the Pilot view.
    // Generic livery, no makers' names or logos; made-up registration XB-GGP.
    const AC = {
      low: { // PA-28-181-like
        fus: [[-3.20, .36, .92, 1.44, 2.2, 0], [-2.95, .48, .80, 1.54, 2.5, 0], [-2.05, .57, .68, 1.58, 2.7, .05], [-1.85, .59, .64, 1.72, 2.8, .12], [-1.33, .60, .62, 1.99, 2.8, .25],
              [0.30, .60, .63, 1.99, 2.8, .25], [0.95, .55, .72, 1.76, 2.7, .2], [1.40, .48, .82, 1.57, 2.5, .1], [2.60, .28, 1.02, 1.46, 2.3, 0], [3.60, .10, 1.18, 1.41, 2.2, 0], [3.77, .03, 1.27, 1.36, 2, 0]],
        fw: -2.05, thrustY: 1.20, spinner: [-3.20, -3.55, .22], propZ: -3.27, propR: .965,
        // v1.06 (Wayne): the same glass panes as the high wing, on this model's own window layout (painting off)
        glass: () => false,
        panes: { side: [[[-1.25, 1.51], [-1.21, 1.47], [-0.39, 1.47], [-0.35, 1.51], [-0.35, 1.82], [-0.39, 1.86], [-1.21, 1.86], [-1.25, 1.82]], [[-0.25, 1.51], [-0.21, 1.47], [0.26, 1.47], [0.3, 1.51], [0.3, 1.82], [0.26, 1.86], [-0.21, 1.86], [-0.25, 1.82]], [[.42, 1.51], [.46, 1.47], [.82, 1.47], [.86, 1.51], [.86, 1.60], [.82, 1.635], [.46, 1.84], [.42, 1.82]]],
                 top: [{ z0: -2.03, z1: -1.36, lo: [[-2.03, 1.60], [-1.36, 1.50]] }], lines: [] },
        stripes: [[-.06, .07, 0], [-.17, -.11, 1]], colors: [0x1f4e8c, 0xb3352c],
        wing: { y: .74, dih: 7, cam: .02, st: [[0, -1.55, .05, .15], [2.70, -1.55, .05, .15], [5.30, -1.02, .05, .12], [5.41, -.98, .02, .10]],
                flap: [.62, 2.70, .38], ail: [2.95, 5.05, .32], walk: [.62, 1.25] },
        stab: { y: 1.18, piv: 3.15, all: true, st: [[0, 2.95, 3.73, .09], [1.80, 2.95, 3.73, .09]] },
        fin: [[1.36, 2.30, 3.78], [1.62, 2.88, 3.78], [2.21, 3.30, 3.80]], finBand: [1.98, 2.08], reg: [1.75, 3.40, .62],
        gear: { main: [1.55, -.35, .27, .86], nose: [-2.75, .23, .86], leg: 'oleo' },
        struts: null,
        cab: { w: .60, floor: .80, sill: 1.46, roof: 1.97, glZ: -2.02, glY: 1.56, glD: .26, wsTop: [-1.33, 1.97], rear: .92, posts: [-.30, .36], winTop: 1.87, eye: [-.28, 1.80, -.72] },
        flaps: [0, 10, 25, 40] },
      high: { // v1.05 (Wayne): Cessna 182 lines from the Owner's Manual "Principal Dimensions" drawing: length 28 ft 0.5 in, span 36 ft 2 in,
              // height 8 ft 10.5 in, stabilizer span 11 ft 8 in, main track 7 ft 11.5 in, prop 6 ft 10 in. Side view levelled and traced
              // (196.8 px/m along, 187.4 px/m up, from the length and height dimensions), z = 0 kept 1.75 m aft of the wing's leading edge
        fus: [[-3.38, .30, 1.04, 1.52, 2.2, 0], [-3.20, .45, .81, 1.56, 2.4, 0], [-2.89, .53, .67, 1.60, 2.6, .05], [-2.44, .57, .58, 1.64, 2.8, .12],
              [-1.76, .58, .51, 1.86, 2.8, .3], [-0.12, .58, .51, 1.80, 2.8, .3], [0.16, .56, .52, 1.60, 2.7, .25], [0.61, .50, .55, 1.41, 2.6, .18],
              [1.22, .40, .59, 1.34, 2.4, .08], [1.68, .33, .62, 1.30, 2.3, 0], [2.75, .20, .69, 1.18, 2.2, 0], [3.51, .11, .76, 1.09, 2.2, 0], [3.99, .04, .90, 1.02, 2, 0]],
        fw: -2.44, thrustY: 1.34, spinner: [-3.38, -3.80, .17], propZ: -3.69, propR: 1.04,
        // windshield; door window and the tapered rear side window; the rear ("omni-vision") window over the tail cone, aft of the wing
        glass: (x, y, z, t) => false && (z > -2.40 && z < -1.77 && y > 1.66) || (Math.abs(x) > .3 && ((z > -1.55 && z < -.76 && y > 1.32 && y < 1.71) || (z > -.68 && z < .08 && y > 1.30 && y < 1.62 - (z + .68) * .26)))
          || (z > -.06 && z < .55 && t > .5),
        // v1.05: real glass panes instead of painted squares: outlines traced from the drawing as [z, y] (side windows), and the
        // windshield and rear window as bands over the top, between z0 and z1 above a lower edge [[z, y], ...]
        panes: { side: [[[-1.537, 1.685], [-1.52, 1.745], [-1.47, 1.742], [-.83, 1.668], [-.79, 1.64], [-.785, 1.36], [-.82, 1.307], [-1.48, 1.384], [-1.53, 1.40]],
                         [[-.673, 1.62], [-.64, 1.646], [-.30, 1.608], [-.10, 1.56], [.02, 1.45], [.06, 1.24], [.03, 1.208], [-.64, 1.286], [-.673, 1.31]]],
                 top: [{ z0: -2.36, z1: -1.775, lo: [[-2.36, 1.654], [-1.775, 1.414]] }, { z0: -.04, z1: .58, lo: [[-.04, 1.72], [.15, 1.60], [.38, 1.47], [.58, 1.43]], wide: .7 }],
                 lines: [[[-1.55, 1.75], [-.74, 1.66], [-.72, 1.0], [-.76, .655], [-.86, .62], [-1.55, .64]], [[-.15, 1.23], [.30, 1.23], [.33, .68], [.29, .615], [-.11, .61], [-.15, .67]]] },
        stripes: [[-.05, .06, 0], [-.15, -.10, 1]], colors: [0x7a1f2b, 0xc9a24a],
        wing: { y: 1.98, dih: 1.7, cam: .02, st: [[0, -1.75, -.12, .15], [2.55, -1.75, -.12, .15], [5.40, -1.75, -.63, .12], [5.51, -1.73, -.68, .10]],
                flap: [.62, 2.55, .45], ail: [2.80, 5.00, .30], walk: null },
        stab: { y: 1.02, piv: 3.47, all: false, st: [[0, 2.72, 4.02, .09], [1.78, 3.05, 3.94, .09]] },
        fin: [[1.25, 1.60, 4.12], [1.51, 2.75, 4.27], [1.72, 3.20, 4.39], [2.01, 3.51, 4.56], [2.33, 3.82, 4.74], [2.55, 4.15, 4.84]], finBand: [2.05, 2.15], reg: [1.72, 3.90, .55],
        gear: { main: [1.21, -1.04, .22, .50], nose: [-2.74, .19, .65], leg: 'spring' },
        struts: [[.50, .62, -1.83], [2.54, 0, -1.52]],
        cab: { w: .58, floor: .62, sill: 1.32, roof: 1.84, glZ: -2.40, glY: 1.64, glD: .28, wsTop: [-1.77, 1.86], rear: .55, posts: [-.72], winTop: 1.70, eye: [-.28, 1.62, -1.12] },
        flaps: [0, 10, 20, 38] }
    };
    const AF_U = [0, .015, .05, .12, .22, .35, .5, .65, .8, .92, 1];
    const yt = u => 5 * (0.2969 * Math.sqrt(u) - 0.126 * u - 0.3516 * u * u + 0.2843 * u ** 3 - 0.1036 * u ** 4);
    // a closed airfoil loop for the part of the chord from u0 to u1: [thicknessAxis, chordAxis] pairs
    function foil(c, t, cam, u0, u1){
      const up = [], lo = [];
      for (const k of AF_U){ const u = u0 + (u1 - u0) * k, yc = cam * 4 * u * (1 - u) * c, h = t * c * yt(u); up.push([yc + h, u * c]); lo.push([yc - h, u * c]); }
      return up.concat(lo.reverse());
    }
    // join equal-length closed loops into a mesh (and close the ends); colorFn(x, y, z) paints each triangle
    function loft(rings, mat, colorFn, caps = true){
      const n = rings[0].length, pos = [], idx = [];
      rings.forEach(r => r.forEach(p => pos.push(p[0], p[1], p[2])));
      for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < n; j++){
        const a = i * n + j, b = i * n + (j + 1) % n, c = (i + 1) * n + (j + 1) % n, d = (i + 1) * n + j; idx.push(a, b, c, a, c, d); }
      if (caps) for (const i of [0, rings.length - 1]){ const r = rings[i], b0 = pos.length / 3; let cx = 0, cy = 0, cz = 0;
        r.forEach(p => { pos.push(p[0], p[1], p[2]); cx += p[0]; cy += p[1]; cz += p[2]; }); const ci = pos.length / 3; pos.push(cx / n, cy / n, cz / n);
        for (let j = 0; j < n; j++) idx.push(ci, b0 + j, b0 + (j + 1) % n); }
      let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      if (colorFn){ g = g.toNonIndexed(); const P = g.attributes.position, col = new Float32Array(P.count * 3), cc = new THREE.Color(), nq = (rings.length - 1) * n;
        // one colour per quad (both its triangles), so stripes and window edges come out square, not saw-toothed
        for (let k = 0; k < P.count; ){ const nv = k < nq * 6 ? 6 : 3; let x = 0, y = 0, z = 0; for (let q = 0; q < nv; q++){ x += P.getX(k + q); y += P.getY(k + q); z += P.getZ(k + q); }
          cc.set(colorFn(x / nv, y / nv, z / nv)); for (let q = 0; q < nv; q++){ col[(k + q) * 3] = cc.r; col[(k + q) * 3 + 1] = cc.g; col[(k + q) * 3 + 2] = cc.b; } k += nv; }
        g.setAttribute('color', new THREE.BufferAttribute(col, 3)); }
      const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m;
    }
    const lerpK = (K, z) => { let i = 0; while (i < K.length - 2 && K[i + 1][0] < z) i++; const a = K[i], b = K[i + 1], f = Math.max(0, Math.min(1, (z - a[0]) / (b[0] - a[0])));
      return a.map((v, j) => v + (b[j] - v) * f); };
    const FUS_T0 = Array.from({ length: 15 }, (_, i) => -Math.cos(Math.PI * i / 14));
    function fusRing(z, K, FUS_T){ const [, w, bot, top, p, tum] = lerpK(K, z), mid = (top + bot) / 2, hh = (top - bot) / 2, R = [];
      for (const t of FUS_T) R.push([Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), p)), 1 / p) * w * (1 - tum * Math.max(0, t)), mid + t * hh, z]);
      return R.concat(R.slice(1, -1).reverse().map(q => [-q[0], q[1], q[2]])); }
    let glowTex = null;
    const glow = (color, size) => { if (!glowTex){
        // v1.05 (Wayne: coloured speckles in the light glows on iPhone): Safari adds random noise to canvas pixels (its anti-fingerprinting
        // protection), which showed in these smooth gradients; the glow is now computed directly, with no canvas
        const N = 64, d = new Uint8Array(N * N * 4);
        for (let j = 0; j < N; j++) for (let i = 0; i < N; i++){ const r = Math.hypot(i + .5 - N / 2, j + .5 - N / 2) / (N / 2), a = r >= 1 ? 0 : r < .25 ? 1 - r / .25 * .4 : .6 * (1 - (r - .25) / .75), k = (j * N + i) * 4;
          d[k] = d[k + 1] = d[k + 2] = 255; d[k + 3] = Math.round(255 * a); }
        glowTex = new THREE.DataTexture(d, N, N, THREE.RGBAFormat); glowTex.magFilter = glowTex.minFilter = THREE.LinearFilter; glowTex.needsUpdate = true; }
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, color, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); s.scale.setScalar(size); return s; };
    const rod = (a, b, r, mat, flat = 1) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), L = A.distanceTo(B);
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, L, 10), mat); m.position.copy(A).add(B).multiplyScalar(.5);
      m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.clone().sub(A).normalize()); if (flat !== 1) m.scale.set(1, 1, flat); m.castShadow = true; return m; };

    window.__ftrAircraft = k => aircraft(k);   // v1.05: lets a developer look at the model on its own (no effect on the app)
    function aircraft(kind){
      const D = AC[kind] || AC.low, g = new THREE.Group(), ext = new THREE.Group(), cock = new THREE.Group(), DS = THREE.DoubleSide;
      const WHITE = 0xf3f3ef, GLASS = 0x223040, col = L_(0xffffff, { vertexColors: true, side: DS, emissive: 0x1c1c1c }), wm = L_(WHITE, { side: DS, emissive: 0x262626 }), dk = L_(0x2c3036, { side: DS }), tire = L_(0x1b1b1b);
      const C1 = D.colors[0], C2 = D.colors[1], U = { flaps: [], ails: [], strobes: [], kind, D };
      // fuselage: cowling (always shown) and cabin + tail cone (hidden in the Pilot view)
      const K = D.fus, tOf = (y, z) => { const [, , bot, top] = lerpK(K, z); return (y - (top + bot) / 2) / ((top - bot) / 2); };
      const paint = (x, y, z) => { const t = tOf(y, z); if (D.glass(x, y, z, t)) return GLASS;
        for (const [a, b, c] of D.stripes) if (t > a && t < b) return D.colors[c]; return WHITE; };
      const TT = [...new Set(FUS_T0.concat(...D.stripes.map(q => [q[0], q[1]])).map(t => +t.toFixed(4)))].sort((a, b) => a - b);
      const zs = []; for (let z = K[0][0]; z < K[K.length - 1][0]; z += .12) zs.push(z); zs.push(K[K.length - 1][0]); K.forEach(k => zs.push(k[0]));
      const zz = [...new Set(zs.map(z => +z.toFixed(3)))].sort((a, b) => a - b);
      g.add(loft(zz.filter(z => z <= D.fw + 1e-6).map(z => fusRing(z, K, TT)), col, paint));
      // v1.05: glass panes and panel lines, laid on the fuselage surface (the cabin's, so hidden with it in the Pilot view)
      if (D.panes){ const surfX = (y, z) => { const [, w, bot, top, p, tum] = lerpK(K, z), mid = (top + bot) / 2, hh = (top - bot) / 2, t = Math.max(-1, Math.min(1, (y - mid) / hh));
          return Math.pow(Math.max(0, 1 - Math.pow(Math.abs(t), p)), 1 / p) * w * (1 - tum * Math.max(0, t)); };
        const glassM = new THREE.MeshPhongMaterial({ color: 0x1f3246, specular: 0x4a5866, shininess: 40, emissive: 0x081018, side: DS });
        const inside = (P, z, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++){ const [zi, yi] = P[i], [zj, yj] = P[j];
          if ((yi > y) !== (yj > y) && z < (zj - zi) * (y - yi) / (yj - yi) + zi) c = !c; } return c; };
        // Sutherland-Hodgman: a polygon clipped to a convex outline
        const clipCvx = (poly, C) => { let ar = 0; for (let i = 0; i < C.length; i++){ const [a, b] = C[i], [c, d] = C[(i + 1) % C.length]; ar += a * d - c * b; } const sg = Math.sign(ar);
          let out = poly; for (let i = 0; i < C.length && out.length; i++){ const A = C[i], B = C[(i + 1) % C.length], inp = out; out = [];
            const side = q => sg * ((B[0] - A[0]) * (q[1] - A[1]) - (B[1] - A[1]) * (q[0] - A[0])) >= 0;
            const X = (p1, p2) => { const dx = p2[0] - p1[0], dy = p2[1] - p1[1], ex = B[0] - A[0], ey = B[1] - A[1], den = dx * ey - dy * ex; const t = ((A[0] - p1[0]) * ey - (A[1] - p1[1]) * ex) / den; return [p1[0] + t * dx, p1[1] + t * dy]; };
            for (let k = 0; k < inp.length; k++){ const cur = inp[k], prv = inp[(k + inp.length - 1) % inp.length], ci = side(cur), pi = side(prv);
              if (ci){ if (!pi) out.push(X(prv, cur)); out.push(cur); } else if (pi) out.push(X(prv, cur)); } }
          return out; };
        const mesh = (pos) => { const gm = new THREE.BufferGeometry(); gm.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); gm.computeVertexNormals(); return new THREE.Mesh(gm, glassM); };
        // side windows: a fine grid of the outline's inside, each vertex put on the surface just outside it
        D.panes.side.forEach(P => { const zs_ = P.map(q => q[0]), ys_ = P.map(q => q[1]), z0 = Math.min(...zs_), z1 = Math.max(...zs_), y0 = Math.min(...ys_), y1 = Math.max(...ys_), h = .015;
          for (const sx of [-1, 1]){ const pos = [], V = (z, y) => [sx * (surfX(y, z) + .012), y, z];
            // each grid cell is clipped to the (convex) outline, so the edges are exact, not stepped (Wayne: the pointed tip looked ragged)
            for (let z = z0; z < z1; z += h) for (let y = y0; y < y1; y += h){ const Q = clipCvx([[z, y], [z + h, y], [z + h, y + h], [z, y + h]], P); if (Q.length < 3) continue;
              const A = V(...Q[0]); for (let i = 1; i < Q.length - 1; i++) pos.push(...A, ...V(...Q[i]), ...V(...Q[i + 1])); }
            ext.add(mesh(pos));
            const fr = new THREE.Line(new THREE.BufferGeometry().setFromPoints(P.concat([P[0]]).map(([z, y]) => new THREE.Vector3(sx * (surfX(y, z) + .016), y, z))), new THREE.LineBasicMaterial({ color: 0x3a3f46 })); ext.add(fr); } });
        // windshield and rear window: bands over the top from one side's lower edge to the other's
        D.panes.top.forEach(B => { const pos = [], nz = 14, nt = 24, row = []; const lo = z => lerpK(B.lo.map(q => [q[0], q[1]]), z)[1];
          for (let i = 0; i <= nz; i++){ const z = B.z0 + (B.z1 - B.z0) * i / nz, [, , bot, top] = lerpK(K, z), r = []; let yb = Math.min(lo(z), top - .01);
            // v1.05 (Wayne): 'wide' narrows the band side to side: its lower edge moves up until the band is that share of its width
            if (B.wide){ const want = B.wide * surfX(yb, z); let a = yb, c = top; for (let q = 0; q < 30; q++){ const m = (a + c) / 2; if (surfX(m, z) > want) a = m; else c = m; } yb = a; }
            for (let k = 0; k <= nt; k++){ const u = k / nt, side = u < .5 ? -1 : 1, f = Math.abs(u - .5) * 2, y = top - (top - yb) * f;   // f: 0 at the crown, 1 at the lower edge
              r.push([side * (surfX(y, z) + .012), y + .008, z]); } row.push(r); }
          for (let i = 0; i < nz; i++) for (let k = 0; k < nt; k++){ const a = row[i][k], b = row[i + 1][k], c = row[i + 1][k + 1], d = row[i][k + 1]; pos.push(...a, ...b, ...c, ...a, ...c, ...d); }
          ext.add(mesh(pos)); });
        // door and baggage door outlines
        D.panes.lines.forEach(P => { for (const sx of [-1, 1]) ext.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(P.concat([P[0]]).map(([z, y]) => new THREE.Vector3(sx * (surfX(y, z) + .006), y, z))), new THREE.LineBasicMaterial({ color: 0x9aa0a8 }))); }); }
      ext.add(loft(zz.filter(z => z >= D.fw - 1e-6).map(z => fusRing(z, K, TT)), col, paint));
      // spinner, inlets, prop (blurred disc plus two faint blades)
      const [zb, zt, rs] = D.spinner, sp = new THREE.Mesh(new THREE.ConeGeometry(rs, zb - zt, 16), wm); sp.rotation.x = -Math.PI / 2; sp.position.set(0, D.thrustY, (zb + zt) / 2); g.add(sp);
      for (const sx of [-1, 1]){ const inl = new THREE.Mesh(new THREE.CircleGeometry(.085, 12), L_(0x15181c, { side: DS })); inl.position.set(sx * .2, D.thrustY - .1, zb - .005); g.add(inl); }
      const disc = new THREE.Mesh(new THREE.CircleGeometry(D.propR, 32), new THREE.MeshBasicMaterial({ color: 0x1e1e1e, transparent: true, opacity: .16, side: DS, depthWrite: false }));
      disc.position.set(0, D.thrustY, D.propZ); g.add(disc); U.disc = disc;
      const blades = new THREE.Group(); blades.position.set(0, D.thrustY, D.propZ);
      for (const s of [-1, 1]){ const b = new THREE.Mesh(new THREE.BoxGeometry(.09, D.propR - .12, .02), new THREE.MeshBasicMaterial({ color: 0x202020, transparent: true, opacity: .45 })); b.position.y = s * (D.propR + .12) / 2; blades.add(b); }
      g.add(blades); U.blades = blades;
      // wings: left and right halves, each in a frame tilted by the dihedral; flaps and ailerons on hinges
      const W = D.wing, wst = s => lerpK(W.st, s), WS = W.st[W.st.length - 1][0];
      for (const side of [-1, 1]){
        const half = new THREE.Group(); half.position.y = W.y; half.rotation.z = side * rad(W.dih); g.add(half);
        const ring = (s, cut) => { const [, zl, zte, t] = wst(s), c = zte - zl, u1 = cut ? (c - cut) / c : 1;
          return foil(c, t, W.cam, 0, u1).map(([y, z]) => [side * s, y, zl + z]); };
        const wpaint = (x, y, z) => { const s = Math.abs(x); if (W.walk && side > 0 && s > W.walk[0] && s < W.walk[1] && y > .02) return 0x4a4f55;
          return WHITE; };
        const seg = (s0, s1, cut) => { const rr = []; const n = Math.max(2, Math.ceil((s1 - s0) / .5)); for (let i = 0; i <= n; i++) rr.push(ring(s0 + (s1 - s0) * i / n, cut)); half.add(loft(rr, col, wpaint)); };
        const [f0, f1, fw] = W.flap, [a0, a1, aw] = W.ail;
        seg(0, f0, 0); seg(f0, f1, fw); seg(f1, a0, 0); seg(a0, a1, aw); seg(a1, WS - .02, 0);
        // rounded tip
        { const r0 = ring(WS - .02, 0), [, zl, zte] = wst(WS), r1 = r0.map(([x, y, z]) => [side * WS, y * .35, zl + (z - zl) * .9 + (zte - zl) * .05]); half.add(loft([r0, r1], col, wpaint)); }
        const surf = (s0, s1, w, into) => { const [, zl0, zte0] = wst(s0), hz = zte0 - w, piv = new THREE.Group(); piv.position.set(side * s0, 0, hz); half.add(piv);
          const rr = []; for (const s of [s0, (s0 + s1) / 2, s1]){ const [, zl, zte, t] = wst(s), c = zte - zl;
            rr.push(foil(c, t, W.cam, (c - w) / c, 1).map(([y, z]) => [side * (s - s0), y, zl + z - hz])); }
          piv.add(loft(rr, wm)); into.push({ piv, side }); };
        surf(f0 + .02, f1, fw, U.flaps); surf(a0 + .02, a1, aw, U.ails);
        // nav lights and strobes at the tip
        const [, zl, zte] = wst(WS), tipZ = zl + (zte - zl) * .3, nav = side < 0 ? 0xff2a2a : 0x2aff5a;
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(.05, 8, 6), new THREE.MeshBasicMaterial({ color: nav })); bulb.position.set(side * (WS + .02), .02, tipZ); half.add(bulb);
        const gl = glow(nav, .9); gl.position.copy(bulb.position); half.add(gl);
        const st = glow(0xffffff, 3.2); st.position.set(side * (WS + .03), .02, tipZ + .25); st.visible = false; half.add(st); U.strobes.push(st);
      }
      // wing struts (high wing)
      if (D.struts) for (const sx of [-1, 1]){ const [a, b] = D.struts; const yb = W.y + b[0] * Math.tan(rad(W.dih)) - .1; g.add(rod([sx * a[0], a[1], a[2]], [sx * b[0], yb, b[2]], .055, wm, .35)); }
      // tail: horizontal surface (all-moving stabilator, or fixed stabilizer with elevator), swept fin, registration
      { const S = D.stab, sw = (s, u0, u1, zoff) => { const [, zl, zte, t] = lerpK(S.st, s), c = zte - zl; return foil(c, t, 0, u0, u1); };
        const SP = S.st[S.st.length - 1][0];
        const elevPiv = new THREE.Group(); elevPiv.position.set(0, S.y, S.piv); ext.add(elevPiv); U.elev = elevPiv;
        for (const side of [-1, 1]){
          if (S.all){ const rr = [0, SP / 2, SP].map(s => { const [, zl] = lerpK(S.st, s); return sw(s, 0, 1).map(([y, z]) => [side * s, y, zl + z - S.piv]); }); elevPiv.add(loft(rr, wm)); }
          else { const fix = [0, SP / 2, SP].map(s => { const [, zl, zte] = lerpK(S.st, s), c = zte - zl, u1 = (S.piv - zl) / c; return sw(s, 0, u1).map(([y, z]) => [side * s, S.y + y, zl + z]); }); ext.add(loft(fix, wm));
            const mov = [0, SP / 2, SP].map(s => { const [, zl, zte] = lerpK(S.st, s), c = zte - zl, u0 = (S.piv - zl) / c; return sw(s, u0, 1).map(([y, z]) => [side * s, y, zl + z - S.piv]); }); elevPiv.add(loft(mov, wm)); } }
        const F_ = D.fin, finRings = F_.map(([y, zl, zte]) => foil(zte - zl, .09, 0, 0, 1).map(([x, z]) => [x, y, zl + z]));
        ext.add(loft(finRings, col, (x, y) => y > D.finBand[0] && y < D.finBand[1] ? C1 : y >= D.finBand[1] ? C2 : WHITE));
        const top = F_[F_.length - 1], tl = new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffffff })); tl.position.set(0, top[0] - .05, top[2] + .02); ext.add(tl);
        const tg = glow(0xffffff, .7); tg.position.copy(tl.position); ext.add(tg);
        const cv = document.createElement('canvas'); cv.width = 256; cv.height = 64; const cx = cv.getContext('2d'); cx.fillStyle = '#20262d'; cx.font = 'bold 50px Arial, Helvetica, sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText('XB-GGP', 128, 34);
        const tex = new THREE.CanvasTexture(cv), [ry, rz, rw] = D.reg;
        for (const sx of [-1, 1]){ const pl = new THREE.Mesh(new THREE.PlaneGeometry(rw, rw / 4), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
          const [, zl, zte] = lerpK(F_.map(f => [f[0], f[1], f[2]]), ry), th = .09 * (zte - zl) * .55; pl.position.set(sx * (th + .006), ry, rz); pl.rotation.y = sx * Math.PI / 2; ext.add(pl); } }
      // landing gear with wheel fairings
      { const G = D.gear, pant = L_(WHITE, { emissive: 0x262626 }), wheel = (x, z, r) => { const w = new THREE.Mesh(new THREE.CylinderGeometry(r, r, .14, 16), tire); w.rotation.z = Math.PI / 2; w.position.set(x, r, z); g.add(w);
          const p = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 10), pant); p.scale.set(.11, r * .95, r * 1.65); p.position.set(x, r + .03, z + .04); p.castShadow = true; g.add(p); };
        const [mx, mz, mr, my] = G.main;
        for (const sx of [-1, 1]){ wheel(sx * mx, mz, mr);
          if (G.leg === 'oleo') g.add(rod([sx * mx, mr + .1, mz], [sx * mx, my, mz], .045, L_(0xb8bcc2)));
          else g.add(rod([sx * .48, my, mz - .05], [sx * (mx - .06), mr + .12, mz], .05, wm, .3)); }
        const [nz, nr, ny] = G.nose; wheel(0, nz, nr); g.add(rod([0, nr + .1, nz + .02], [0, ny, nz + .22], .04, L_(0xb8bcc2))); }
      // landing light: in the cowling (low wing) or the left wing's leading edge (high wing)
      { const ll = glow(0xfff6d8, 2); if (kind === 'low') ll.position.set(0, D.thrustY - .18, D.spinner[0] - .02); else ll.position.set(-1.9, W.y - .12 + 1.9 * Math.tan(rad(W.dih)), W.st[0][1] - .12);
        ll.visible = false; g.add(ll); U.land = ll; }
      // cockpit for the Pilot view
      { const B = D.cab, trim = L_(0x7a7d82, { side: DS, emissive: 0x1e2024 }), head = L_(0xcfcac0, { side: DS, emissive: 0x403c36 }), panelM = L_(0x2b2f35, { side: DS }), frame = L_(0x5d6168, { side: DS });
        const box = (w, h, d, x, y, z, m) => { const q = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); q.position.set(x, y, z); cock.add(q); return q; };
        const zp = B.glZ + B.glD;   // panel face
        box(B.w * 2, .07, B.glD, 0, B.glY - .035, B.glZ + B.glD / 2, panelM);   // glareshield
        box(B.w * 2, .52, .06, 0, B.glY - .33, zp + .02, panelM);                 // panel
        box(B.w * 2, .03, B.rear - zp, 0, B.floor, (zp + B.rear) / 2, trim);      // floor
        box(B.w * 2 + .04, .03, B.rear - B.wsTop[0], 0, B.roof + .02, (B.wsTop[0] + B.rear) / 2, head);   // headliner
        box(B.w * 2, B.roof - B.floor, .04, 0, (B.roof + B.floor) / 2, B.rear, trim);   // rear bulkhead
        box(B.w * 2, .05, .06, 0, B.wsTop[1] - .01, B.wsTop[0], frame);   // windshield header
        for (const sx of [-1, 1]){
          box(.04, B.sill - B.floor, B.rear - B.glZ, sx * B.w, (B.sill + B.floor) / 2, (B.glZ + B.rear) / 2, trim);   // side wall below the windows
          box(.04, B.roof - B.winTop + .04, B.rear - B.wsTop[0], sx * B.w, (B.roof + B.winTop) / 2, (B.wsTop[0] + B.rear) / 2, trim);   // above the windows
          cock.add(rod([sx * (B.w - .04), B.glY + .02, B.glZ + .02], [sx * (B.w - .08), B.wsTop[1] - .02, B.wsTop[0]], .03, frame));   // windshield posts
          box(.035, B.roof - B.sill, .05, sx * (B.w - .01), (B.roof + B.sill) / 2, B.wsTop[0] + .04, frame);   // door's front frame
          for (const pz of B.posts) box(.05, B.winTop - B.sill + .02, .08, sx * B.w, (B.winTop + B.sill) / 2, pz, frame);
          }   // no yokes: they wouldn't move (Wayne)
        // panel screens: a live attitude display in front of the pilot, a simple map display beside it
        const scr = (x, w, h, ch = 192, y = B.glY - .15) => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = ch; const tex = new THREE.CanvasTexture(cv);
          const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex })); m.position.set(x, y, zp + .055); cock.add(m); return { cv, ctx: cv.getContext('2d'), tex }; };
        U.pfd = scr(-.28, .25, .344, 352, B.glY - .055 - .172); const mfd = scr(.06, .25, .19), mc = mfd.ctx;   // v1.41: PFD taller, same top edge: attitude above, HSI below (Wayne)
        mc.fillStyle = '#16222c'; mc.fillRect(0, 0, 256, 192); mc.strokeStyle = 'rgba(120,160,190,.25)'; mc.lineWidth = 1;
        for (let i = 0; i < 256; i += 32){ mc.beginPath(); mc.moveTo(i, 0); mc.lineTo(i, 192); mc.stroke(); } for (let i = 0; i < 192; i += 32){ mc.beginPath(); mc.moveTo(0, i); mc.lineTo(256, i); mc.stroke(); }
        mc.strokeStyle = '#d14fd1'; mc.lineWidth = 4; mc.beginPath(); mc.moveTo(128, 180); mc.lineTo(128, 20); mc.stroke();
        mc.fillStyle = '#fff'; mc.beginPath(); mc.moveTo(128, 92); mc.lineTo(120, 112); mc.lineTo(128, 106); mc.lineTo(136, 112); mc.closePath(); mc.fill(); mfd.tex.needsUpdate = true;
        cock.visible = false; }
      g.add(ext, cock); U.ext = ext; U.cock = cock; U.eye = D.cab.eye; U.flapDeg = D.flaps;
      g.userData = U; g.rotation.order = 'YXZ'; return g;
    }
    // v1.46 (Wayne, 12-Dec-2026): the Pilot view is a pseudo-PFD over the 3-D view (shared site/pfd.js, FlySto / G1000
    // synthetic-vision style) in place of the cockpit and panel. Groundspeed tape (no wind or airspeed is modeled), MSL tape
    // with the target-altitude bug and VSI, AGL, conformal attitude with the flight path marker, HSI on magnetic heading
    // (WMM-2025 at the airstrip, from the page) with the course and CDI on the active leg. Advisory only.
    function drawPfd(s){
      if (!F.pfd) return;
      const P = F.P, mv = data.magVar || 0, mag = t => ((t - mv) % 360 + 360) % 360;
      const phN = s.ph === 'flare' || s.ph === 'rollout' ? 'final' : s.ph, leg = P.iap ? (P.legs.find(l => s.s < l.s1) || P.legs[P.legs.length - 1]) : (P.legs.find(l => l.ph === phN) || P.legs[P.legs.length - 1]);   // v1.75: by distance flown
      const dx = leg.b[0] - leg.a[0], dz = leg.b[1] - leg.a[1], Ll = Math.hypot(dx, dz) || 1, u = [dx / Ll, dz / Ll];
      const xt = (s.x - leg.a[0]) * -u[1] + (s.z - leg.a[1]) * u[0];   // + = right of the leg
      const fin = P.iap ? leg.s1 > 1e11 : phN === 'final', fsc = (fin ? (s.toThr > 2 * NM ? 1 : .3 + .7 * Math.max(0, s.toThr) / (2 * NM)) : 1) * NM;
      const toEnd = Math.max(0, (leg.b[0] - s.x) * u[0] + (leg.b[1] - s.z) * u[1]);
      const tg = P.tgts.find(t => t.s > s.s + 1);
      const phase = s.ph === 'entry' && P.mid ? tx('crossing midfield', 'cruce a medio campo') : (PH[s.ph] || s.ph);
      F.pfdL = F.pfd.draw({ fovDeg: camera.fov, pitchDeg: deg(s.pitch), bankDeg: deg(s.bank), fpaDeg: s.ph === 'rollout' ? null : deg(s.gam || 0),
        gsKt: s.v / KT, altFt: s.alt * FT, vsFpm: s.vs, tgtAltFt: tg ? r10(tg.ft) : null, aglFt: s.ph === 'rollout' ? 0 : isFinite(s.gnd) ? (s.alt - s.gnd) * FT : null,
        hdgMag: mag(deg(s.h)), crsMag: mag(deg(Math.atan2(u[0], -u[1]))), dev: Math.max(-1, Math.min(1, xt / fsc)), mode: ['GPS', P.iap && s.s >= P.sF - 2 * NM ? 'APR' : 'TERM'],
        wpt: fin ? 'RWY ' + P.E.id : P.iap ? leg.name : (PH[phN] || phN).toUpperCase(), dist: fin ? (s.toThr > 30 ? (s.toThr / NM).toFixed(1) + ' NM' : '') : ((P.iap && leg.sTo != null ? Math.max(0, leg.sTo - s.s) : toEnd) / NM).toFixed(1) + ' NM',   // v1.78: on an arc, the distance flown to the named fix, not to the next arc point
        title: (q => q && q.short ? (box.clientWidth < 560 ? `RWY ${P.E.id} · ${q.short}` : `RWY ${P.E.id} · ${P.name} · ${phase} · ${q.short}`) : `RWY ${P.E.id} · ${P.name} · ${phase}`)(minFly(s)),   // v1.90: DA / MDA
         top: (cau.hidden ? 0 : cau.offsetTop + cau.offsetHeight) + 6, bottom: (bar.hidden ? 0 : bar.offsetHeight + 8) + 8, lang: ES ? 'es' : 'en' });
      fhud.style.bottom = ((bar.hidden ? 0 : bar.offsetHeight + 8) + 8) + 'px';
    }

    // v1.27 (Wayne, LCS): only what passes the terrain checks can be flown: straight-ins out to the visual-approach check's
    // limit for that end, pattern quadrants that pass the pattern check (data.gate from the page); the rest greyed out
    const KINDS = ['L', 'R', '5', '3', '1'], AB = i => i ? 'B' : 'A';
    const allowed = (rw, kind) => { const g = data.gate; if (!g) return true;
      if (kind === 'L' || kind === 'R'){ const q = g.pats[AB(rw) + kind]; return !q || q.ok; }
      const e = g.ends[AB(rw)]; return !e || e.max >= +kind; };
    const whyNot = (rw, kind) => { const g = data.gate; if (!g) return '';
      if (kind === 'L' || kind === 'R'){ const q = g.pats[AB(rw) + kind]; return q && !q.ok ? q.why : ''; }
      const e = g.ends[AB(rw)]; return e && e.max < +kind ? e.why : ''; };
    const rwOk = rw => KINDS.some(k => allowed(rw, k)) || iapsFor(rw).length > 0;   // v1.75: or an instrument approach
    const midOk = () => /^[LR]$/.test(FP.kind) && midCheck(FP.rw, FP.kind).ok;
    // v1.90 (Wayne, 22-Dec-2026): the three speeds are the tops of approach categories A / B / C, for every type (were 75 / 100 / 125);
    // a remembered or shared old speed goes to the nearest one
    const GSI = [90, 120, 140], CATS = 'ABC';
    const fixGs = () => { if (!GSI.includes(FP.gs)) FP.gs = GSI.reduce((p, q) => Math.abs(q - FP.gs) < Math.abs(p - FP.gs) ? q : p); };
    const catNow = () => CATS[Math.max(0, GSI.indexOf(FP.gs))];
    function fixChoice(){ fixKind(); fixGs(); }
    function fixKind(){
      if (FP.kind === 'I'){   // v1.75: keep a known approach and start; else fall back to the visual choices
        const L = iapsFor(FP.rw), a = L.find(x => x.id === FP.iap || (x.alias || []).includes(FP.iap)) || L[0];   // v1.75: alias = a merged LOC
        if (a){ FP.iap = a.id; if (!trOpts(a).includes(FP.tr)) FP.tr = trOpts(a)[0]; return; }
        FP.kind = '5'; }
      if (FP.entry === 'mid' && /^[LR]$/.test(FP.kind) && allowed(FP.rw, FP.kind) && !midCheck(FP.rw, FP.kind).ok) FP.entry = '45';
      if (!allowed(FP.rw, FP.kind)){ if (!rwOk(FP.rw)){ const r = ends().findIndex((e, i) => rwOk(i)); if (r >= 0) FP.rw = r; }
      const same = k => /[LR]/.test(k) === /^[LR]$/.test(FP.kind);   // v1.92 (Wayne, KSBA 15L): stay in the type picked where any of it passes (5 NM blocked -> 1 NM), before trying the other
      const k = KINDS.find(k => same(k) && allowed(FP.rw, k)) || KINDS.find(k => allowed(FP.rw, k)); if (k) FP.kind = k; } }
    function panelHtml(){
      fixChoice();
      const pc = val => data.patPub ? (data.patPub[AB(FP.rw) + val] === 'pub' ? ' class="pat-pub"' : ' class="pat-np"') : '';   // v1.57: dashed / dotted outline like the map (Fly the Approach)
      const E = ends(), bt = (k, val, t, why) => { const dis = why ? true : k === 'rw' ? !rwOk(+val) : k === 'kind' ? !allowed(FP.rw, val) : k === 'entry' ? (val === 'mid' && /^[LR]$/.test(FP.kind) && !midOk()) : false;
        const on = !dis && String(FP[k]) === String(val) && (k !== 'iap' && k !== 'tr' || FP.kind === 'I');   // v1.75: an approach / start shows pressed only while an instrument approach is chosen
        return `<button type="button"${k === 'kind' && /^[LR]$/.test(val) ? pc(val) : ''} data-k="${k}" data-val="${esc(String(val))}" aria-pressed="${on}"${dis ? ` disabled aria-label="${t} (${why || tx('not available', 'no disponible')})" title="${why || ''}"` : ''}>${dis ? '<span class="nx" aria-hidden="true">✕</span>' : ''}${t}</button>`; };   // v1.41: an ✕ as well as dimming, so it reads as not available on iOS (no hover) (Wayne)
      const anyOk = E.some((x, i) => rwOk(i)), why = [];
      { const seen = {}; ['L', 'R', '5', '3', '1'].forEach(k => { const w = whyNot(FP.rw, k); if (!w) return;
        const lab = k === 'L' ? tx('Left traffic', 'Izquierda') : k === 'R' ? tx('Right traffic', 'Derecha') : k + ' NM';
        (seen[w] = seen[w] || []).push(lab); }); Object.entries(seen).forEach(([w, l]) => why.push(`${l.join(', ')}: ${w}`));
        if (/^[LR]$/.test(FP.kind) && allowed(FP.rw, FP.kind) && !midOk()) why.push(`${tx('Midfield crossing', 'Cruce a medio campo')}: ${midCheck(FP.rw, FP.kind).why}`); }
      const kLab = k => k === 'L' ? tx('left traffic', 'circuito por la izquierda') : k === 'R' ? tx('right traffic', 'circuito por la derecha') : tx('straight-in', 'directa');
      E.forEach((x, i) => { if (rwOk(i)) return; const r = []; ['L', 'R', '5'].forEach(k => { const w = whyNot(i, k === '5' ? '1' : k) || whyNot(i, k); if (w) r.push(`${kLab(k)}: ${w}`); });
        why.unshift(`<b>RWY ${x.id}</b> ${tx('not offered', 'no se ofrece')} · ${r.join(' · ')}`); });
      if (FP.kind === 'I' && why.length){ const w = why.slice(); why.length = 0; F.patWhy = w; } else F.patWhy = null;   // v1.75: the pattern / straight-in checks go into Approach details then
      const e = E[FP.rw] || E[0], warn = (why.length ? `<p class="v3-fp-warn">${tx('Terrain checks', 'Revisión de terreno')}:<br>${why.join('<br>')}</p>` : '')
        + (!anyOk ? `<p class="v3-fp-warn">${tx('No approach at this airstrip passes the terrain checks.', 'Ninguna aproximación a esta pista pasa la revisión de terreno.')}</p>` : '')
        + (data.gate && !data.gate.ready ? `<p class="v3-fp-note">${tx('Terrain checks still loading or unavailable: choices may change.', 'La revisión de terreno aún carga o no está disponible: las opciones pueden cambiar.')}</p>` : '');
      const shared = F.note && F.note.length ? `<p class="v3-fp-shared">${F.note.join('<br>')}</p>` : '';   // v1.58: a shared link that couldn't be followed as sent
      return `<div class="v3-fp-box"><h3>${tx('Fly the approach', 'Volar la aproximación')}</h3>${shared}
        <div class="v3-fp-row"><span>${tx('Runway', 'Pista')}</span>${E.map((x, i) => bt('rw', i, 'RWY ' + x.id)).join('')}</div>
        ${typeRow(bt)}
        ${/^[LR]$/.test(FP.kind) ? `<div class="v3-fp-row"><span>${tx('Traffic', 'Tránsito')}</span>${bt('kind', 'L', tx('Left traffic', 'Izquierda'))}${bt('kind', 'R', tx('Right traffic', 'Derecha'))}</div>
        ${data.patPub && /^[LR]$/.test(FP.kind) ? (st => `<p class="v3-fp-note">${st === 'pub' ? tx('Pattern side: published (FAA).', 'Lado del circuito: publicado (FAA).') : st === 'other' ? tx('Not the published side: fly it only when ATC assigns or approves it.', 'No es el lado publicado: vuélalo solo si el ATC lo asigna o lo aprueba.') : tx('Pattern not published: fly it only when ATC assigns or approves it, or as the AIP / Chart Supplement says.', 'Circuito no publicado: vuélalo solo si el ATC lo asigna o lo aprueba, o según el AIP / Chart Supplement.')}</p>`)(data.patPub[AB(FP.rw) + FP.kind]) : ''}
        <div class="v3-fp-row"><span>${tx('Entry', 'Entrada')}</span>${bt('entry', '45', tx('45° to downwind', '45° a favor del viento'))}${bt('entry', 'mid', tx('Cross midfield', 'Cruce a medio campo'))}</div>` : ''}
        ${/^[531]$/.test(FP.kind) ? `<div class="v3-fp-row"><span>${tx('Final', 'Final')}</span>${bt('kind', '5', tx('5 NM final', 'Final 5 NM'))}${bt('kind', '3', tx('3 NM', '3 NM'))}${bt('kind', '1', tx('1 NM', '1 NM'))}</div>` : ''}
        ${iapRows(bt)}
        <div class="v3-fp-row"><span>${tx('Aircraft', 'Avión')}</span>${bt('ac', 'low', tx('Low-wing', 'Ala baja'))}${bt('ac', 'high', tx('High-wing', 'Ala alta'))}</div>
        <div class="v3-fp-row"><span>${tx('Speed · Cat', 'Vel. · Cat')}</span>${GSI.map((g, i) => bt('gs', g, `${g} kt · ${CATS[i]}`)).join('')}</div>
        <div class="v3-fp-row"><span>${tx('Camera', 'Cámara')}</span>${bt('acam', 'auto', tx('Auto camera', 'Cámara auto'))}${bt('acam', 'fixed', tx('Fixed', 'Fija'))}</div>
        <div class="v3-fp-row"><span>${tx('Video', 'Video')}</span>${bt('rec', 'off', tx('No video', 'Sin video'))}${bt('rec', 'on', tx('Record a video', 'Grabar un video'))}</div>
        ${FP.rec === 'on' ? `<div class="v3-fp-row"><span>${tx('Shape', 'Formato')}</span>${bt('vShape', 'wide', tx('16:9 YouTube', '16:9 YouTube'))}${bt('vShape', 'tall', tx('9:16 Shorts', '9:16 Shorts'))}</div>
        <div class="v3-fp-row"><span>${tx('Overlays', 'Superpuestos')}</span>${bt('vOver', 'hud', tx('With overlays', 'Con superpuestos'))}${bt('vOver', 'clean', tx('Clean map', 'Mapa limpio'))}</div>
        <p class="v3-fp-note">${tx(`The approach plays at Auto speed and records as it goes, with the camera views (Auto camera or the ones you pick) and the engine sound; at the end you get a ${FP.vShape === 'tall' ? '1080×1920' : '1920×1080'} video to download. Keep this tab in front while it records.`, `La aproximación se reproduce a velocidad Auto y se graba mientras vuela, con las vistas de cámara (cámara auto o las que elijas) y el sonido del motor; al final obtienes un video de ${FP.vShape === 'tall' ? '1080×1920' : '1920×1080'} para descargar. Mantén esta pestaña al frente mientras graba.`)}</p>` : ''}
        ${warn}<p class="v3-fp-adv">${tx('<b>Advisory only:</b> not for navigation or training.', '<b>Solo orientativa:</b> no para navegación ni entrenamiento.')}</p>
        <details class="v3-fp-more"><summary>${tx('How it flies', 'Cómo vuela')}</summary><p class="v3-fp-note">${tx('Calm wind, 30° bank turns (steeper where a fast pattern would not fit otherwise). Straight-in: the visual approach\'s 3° path to 50 ft over the threshold. Pattern: from the 45° entry, or crossing midfield at TPA from the other side and turning onto downwind; TPA (1,000 ft AGL) to abeam the threshold, 500 ft AGL starting the turn to final, 50 ft over the threshold. Instrument (US, FAA CIFP): 25° bank turns, the coded fixes, a continuous descent at or above every coded altitude to the FAF, then the coded vertical angle (or the app\'s own constant angle where none is coded) to the threshold crossing height, and a landing. Minimums are read from the FAA plate for the category of the speed you pick; the flight continues to a landing. Phase 1 does not fly circling approaches, course reversals (hold-in-lieu, procedure turn) or missed approaches yet. <b>Advisory only:</b> a picture for getting to know the airstrip, not for navigation or training. Terrain and imagery are approximate.<br>Auto camera: mostly Chase, with dissolves to short Orbit and Pilot views on long straight legs (or one Orbit on a pattern) and to Pilot on the final, back to Chase on short final. Tap Chase, Orbit or Pilot while flying to take over; Auto in the flight bar hands it back.', 'Viento en calma, virajes a 30° de inclinación (más cerrados si un circuito rápido no cabe). Directa: la trayectoria de 3° de la aproximación visual hasta 50 ft sobre el umbral. Circuito: desde la entrada a 45°, o cruzando a medio campo a TPA desde el otro lado y virando al tramo a favor del viento; TPA (1,000 ft AGL) hasta el través del umbral, 500 ft AGL al iniciar el viraje a final, 50 ft sobre el umbral. Instrumentos (EE. UU., FAA CIFP): virajes a 25°, los fijos codificados, descenso continuo a o por encima de cada altitud codificada hasta el FAF, luego el ángulo vertical codificado (o uno constante propio de la app si no hay) a la altura de cruce del umbral, y aterrizaje. Los mínimos se leen de la carta de la FAA para la categoría de la velocidad elegida; el vuelo continúa hasta aterrizar. La fase 1 aún no vuela aproximaciones en circuito, inversiones de rumbo (espera, viraje de procedimiento) ni aproximaciones frustradas. <b>Solo orientativa:</b> una imagen para conocer la pista, no para navegación ni entrenamiento. Terreno e imágenes son aproximados.<br>Cámara auto: casi siempre Seguir, con transiciones breves a Orbitar y Piloto en los tramos rectos largos (o una a Orbitar en el circuito) y a Piloto en la final, de vuelta a Seguir en la final corta. Toca Seguir, Orbitar o Piloto en vuelo para tomar el control; Auto en la barra lo devuelve.')}</p></details>
        ${F.shareUrl ? `<p class="v3-fp-link">${tx('Copy this link:', 'Copia este enlace:')}<input type="text" readonly value="${F.shareUrl.replace(/"/g, '&quot;')}" aria-label="${tx('Link to this approach', 'Enlace a esta aproximación')}"></p>` : ''}
        <div class="v3-fp-act">${shareFn && anyOk ? `<button type="button" class="share" data-share="1">${tx('Share the approach', 'Compartir la aproximación')}</button>` : ''}<button type="button" class="go" data-go="1"${anyOk ? '' : ' disabled'}>${FP.rec === 'on' ? tx('Fly and record', 'Volar y grabar') : tx('Fly', 'Volar')}</button><button type="button" data-go="0">${tx('Cancel', 'Cancelar')}</button></div></div>`;
    }
    // v1.75 (Wayne, 17-Dec-2026): the instrument approaches for this runway end (FAA CIFP), where to start, and what the app
    // works out for the chosen one: the final's angle and the lowest clearance over the terrain model and FAA obstacles along
    // the path flown (initial / intermediate segments and the final to 0.5 NM out). Minimums are not in the FAA data.
    const clrCache = {};
    function iapClear(FL){
      const out = {}, obs = (data.obstacles || []).map(o => ({ P: toXZ([o.lat, o.lon]), top: o.msl / FT, o })), lat = .2 * NM;
      let beyond = false;
      // v1.75 (Wayne, KSBS: "a flag like the visual approaches' on the mountain we flew through"): per segment, the least clearance over
      // terrain (under the path and 0.2 NM either side) and, separately, over FAA obstacles within 0.2 NM; each keeps where it is (H),
      // its top and the path point, for the 3-D flag
      const put = (seg, kind, c, p, H, top, o) => { const k = seg + kind, cur = out[k] || (out[k] = { c: 1e9 }); if (c < cur.c) Object.assign(cur, { c, d: p.toThr, t: p.t, s: p.s, obs: o || null, H, top, path: [p.x, p.alt, p.z] }); };
      FL.P.forEach((p, i) => { if (!/^(vectors|initial|intermediate|final)$/.test(p.ph) || p.toThr < .5 * NM) return;
        const seg = p.ph === 'final' ? 'final' : 'before';
        if (!isFinite(p.gnd)) beyond = true; else put(seg, 'T', p.alt - p.gnd, p, [p.x, p.z], p.gnd);
        if (i % 4 === 0){ const nx = Math.cos(p.h), nz = Math.sin(p.h);   // across the track (heading h: x = sin h, z = -cos h along)
          for (const w of [-lat, -lat / 2, lat / 2, lat]){ const x = p.x + nx * w, z = p.z + nz * w, g = hAtN(x, z); if (isFinite(g)) put(seg, 'T', p.alt - g, p, [x, z], g); } }
        if (i % 8 === 0) obs.forEach(q => { if (Math.hypot(q.P[0] - p.x, q.P[1] - p.z) <= lat) put(seg, 'O', p.alt - q.top, p, q.P, q.top, q.o); }); });
      ['before', 'final'].forEach(seg => { const t = out[seg + 'T'], o = out[seg + 'O']; out[seg] = !t ? o : !o ? t : (o.c < t.c ? o : t); });   // the worse one, for the panel line
      out.beyond = beyond; return out;
    }
    // v1.75 (Wayne, 17-Dec-2026: "a cleaner layout"): one Type row — Pattern · Straight-in · Instrument (where the FAA has one for this
    // runway end) — and only the rows for the chosen type; each type comes back to the choice last made in it (this visit)
    const typeOf = k => k === 'I' ? 'I' : /^[LR]$/.test(k) ? 'P' : 'S';
    function typeRow(bt){
      const tb = (t, lab, ok) => `<button type="button" data-k="type" data-val="${t}" aria-pressed="${ok && typeOf(FP.kind) === t}"${ok ? '' : ` disabled aria-label="${lab} (${tx('not available', 'no disponible')})"`}>${ok ? '' : '<span class="nx" aria-hidden="true">✕</span>'}${lab}</button>`;
      return `<div class="v3-fp-row"><span>${tx('Type', 'Tipo')}</span>${tb('P', tx('Pattern', 'Circuito'), ['L', 'R'].some(k => allowed(FP.rw, k)))}${tb('S', tx('Straight-in', 'Directa'), ['5', '3', '1'].some(k => allowed(FP.rw, k)))}${iapsFor(FP.rw).length ? tb('I', tx('Instrument', 'Instrumentos'), true) : ''}</div>`;
    }
    function iapRows(bt){
      const L = iapsFor(FP.rw), circ = data.iapsCircle || [];
      // v1.75 (Wayne): say what phase 1 doesn't fly yet, wherever the airport has FAA approaches
      const notYet = (L.length || circ.length) ? `<p class="v3-fp-note">${tx('Not flown yet (phase 1)', 'Aún no se vuelan (fase 1)')}: ${circ.length ? tx(`circling approaches (here: ${circ.map(esc).join(', ')}), `, `aproximaciones en circuito (aquí: ${circ.map(esc).join(', ')}), `) : tx('circling approaches, ', 'aproximaciones en circuito, ')}${tx('course reversals (hold-in-lieu, procedure turn), missed approaches, and approaches to runways other than the one shown in 3-D.', 'inversiones de rumbo (espera, viraje de procedimiento), aproximaciones frustradas y aproximaciones a pistas distintas de la que se ve en 3-D.')}</p>` : '';
      if (!L.length || FP.kind !== 'I') return '';   // v1.75: only with the Instrument type
      const on = FP.kind === 'I', a = on ? iapOf() : null;
      let h = `<div class="v3-fp-row"><span>${tx('Approach', 'Aproximación')}</span>${L.map(x => bt('iap', x.id, esc(x.short))).join('')}</div>`;
      if (!a) return h;
      h += `<div class="v3-fp-row"><span>${tx('Start', 'Inicio')}</span>${a.trs.map(t => bt('tr', t.id, esc(t.id) + (t.iaf ? ' (IAF)' : ''), t.ok ? '' : t.why)).join('')}${bt('tr', 'VTF', tx('Vectors to final', 'Vectores a final'))}</div>`;
      let FL = null; const key = [FP.rw, FP.iap, FP.tr, FP.gs].join('|');
      try { FL = clrCache[key] ? clrCache[key].FL : buildFlight(); } catch (e){ FL = null; }
      const notes = [], warnI = [], start = FP.tr === 'VTF' ? (a.vtf[0] || {}) : ((a.trs.find(t => t.id === FP.tr) || {}).pts || [])[0] || {};
      const head = `<b>${esc(a.name)}</b>${data.mins ? '' : ' · ' + tx('minimums: see the current chart', 'mínimos: ver la carta vigente')}`;
      notes.push(`FAA CIFP${data.cifpEff ? ' ' + esc(data.cifpEff) : ''}.`);
      if (FL){
        const c = clrCache[key] || (clrCache[key] = { FL, C: iapClear(FL) }), C = c.C, fx = FL.fx || [];
        notes.push(tx(`Starts at ${esc(start.fix || '')}${FP.tr === 'VTF' ? ' (vectors: joining the course 30° to it, 2 NM before)' : ''}, ${fmt(r10(fx[0].alt * FT))} ft. `, `Empieza en ${esc(start.fix || '')}${FP.tr === 'VTF' ? ' (vectores: incorporándose al rumbo a 30°, 2 NM antes)' : ''}, ${fmt(r10(fx[0].alt * FT))} ft. `)
          + (a.va ? tx(`Final: the coded ${a.va.toFixed(2)}° path to ${fmt(Math.round(FL.E.tch * FT))} ft over the threshold.`, `Final: la trayectoria codificada de ${a.va.toFixed(2)}° a ${fmt(Math.round(FL.E.tch * FT))} ft sobre el umbral.`)
            : tx(`No vertical angle in the FAA data: the app flies a constant ${FL.ang.toFixed(2)}° from the FAF to the threshold crossing height (its own, not a published path).`, `Sin ángulo vertical en los datos de la FAA: la app vuela un ángulo constante de ${FL.ang.toFixed(2)}° del FAF a la altura de cruce del umbral (propio, no publicado).`)));
        const part = x => { const ft = r10(x.c * FT), cls = ft < 0 ? 'bad' : ft < 300 ? 'low' : '';
          return `<span class="${cls}">${ft < 0 ? tx(`${fmt(-ft)} ft below`, `${fmt(-ft)} ft por debajo de`) : fmt(ft) + ' ft ' + tx('over', 'sobre')} ${x.obs ? tx('an obstacle', 'un obstáculo') + ` (${esc(x.obs.typeName || '')} ${fmt(x.obs.msl)}')` : tx('terrain', 'el terreno')}</span> ${(x.d / NM).toFixed(1)} NM ${tx('out', 'antes')}`; };
        const one = (k, lab) => { const L = [C[k + 'T'], C[k + 'O']].filter(x => x && x.c < 1e8).sort((a, b) => a.c - b.c); return L.length ? `${lab}: ${L.map(part).join('; ')}` : ''; };   // v1.75: terrain and obstacles each
        const lines = [one('before', tx('Before the FAF', 'Antes del FAF')), one('final', tx('Final (to 0.5 NM)', 'Final (hasta 0.5 NM)'))].filter(Boolean);
        // v1.75 (Wayne, 17-Dec-2026: the panel got busy): clearances under 300 ft stay in sight; the rest folds into Approach details
        ['before', 'final'].forEach(k => { const L = [C[k + 'T'], C[k + 'O']].filter(x => x && x.c < 300 / FT).sort((p, q) => p.c - q.c);
          if (L.length) warnI.push(`⚠ ${k === 'final' ? tx('Final', 'Final') : tx('Before the FAF', 'Antes del FAF')}: ${L.map(part).join('; ')}`); });
        if (lines.length) notes.push(tx('Lowest clearance on this path', 'Menor margen en esta trayectoria') + ' — ' + lines.join(' · ') + (C.beyond ? tx(' (part of the path is beyond the terrain model, about 20 NM)', ' (parte de la trayectoria queda fuera del modelo de terreno, unas 20 NM)') : ''));
      }
      if (F.patWhy && F.patWhy.length) notes.push(`<span class="v3-fp-warn">${tx('Pattern and straight-in terrain checks', 'Revisión de terreno de circuitos y directas')}: ${F.patWhy.join(' · ')}</span>`);
      if (a.trs.some(t => !t.ok)) notes.push(tx('✕ starts have a course reversal (hold-in-lieu or procedure turn).', 'Los inicios con ✕ tienen inversión de rumbo (espera o viraje de procedimiento).'));
      return h + minRow(a) + `<p class="v3-fp-note v3-fp-iap">${head}${warnI.length ? '<br>' + warnI.join('<br>') : ''}</p>`
        + `<details class="v3-fp-more v3-fp-det"${F.detOpen ? ' open' : ''}><summary>${tx('Approach details', 'Detalles de la aproximación')}</summary><p class="v3-fp-note v3-fp-iap">${notes.join('<br>')}</p>${notYet}</details>`;
    }
    // ---------- v1.90 (Wayne, 22-Dec-2026): minimums, as needed ----------
    // data.mins(a) (the page) -> the plate's lines, each checked against the heights printed beside it; asked for once per approach.
    const MINS = {}, minBox = document.createElement('div'); minBox.className = 'v3-fp v3-min'; minBox.hidden = true; box.appendChild(minBox);
    let minSel = {};   // approach -> the line chosen (this visit)
    const minKey = a => (data.apt || '') + '|' + a.end + '|' + a.id;
    const minRefresh = a => { const cur = iapOf(); if (!cur || minKey(cur) !== minKey(a)) return;
      if (!panel.hidden){ const q = panel.querySelector('.v3-fp-box'), y = q ? q.scrollTop : 0; panel.innerHTML = panelHtml(); const n = panel.querySelector('.v3-fp-box'); if (n) n.scrollTop = y; }
      if (!minBox.hidden) minBox.innerHTML = minHtml(a); };
    function minOf(a){
      if (!data.mins || !a) return null; const k = minKey(a); if (MINS[k]) return MINS[k];
      const m = MINS[k] = { st: 'load', r: null };
      Promise.resolve().then(() => data.mins(a)).then(r => { m.r = r || {}; m.st = r && r.ok && r.lines.length ? 'ok' : 'no'; }, () => { m.r = {}; m.st = 'no'; m.retry = true; }).then(() => minRefresh(a));
      return m;
    }
    const minLine = (a, m) => { const c = catNow(), L = m.r.lines; const can = L.filter(l => l.cat[c] && l.cat[c] !== 'NA'), g = can.filter(l => l.label === can[0].label), p = g.filter(l => !l.star);   // several sets of the same line depend on plate notes: the plain one, else the highest, comes first
      const d = (p.length ? p : g).sort((x, y) => y.cat[c].alt - x.cat[c].alt)[0];
      return L[minSel[minKey(a)]] || d || L[0]; };
    const minLab = l => l.label.replace(/^S-(ILS|LOC|LDA\/GS|LDA|GLS|VOR|NDB).*$/, '$1').replace(/^S-\d.*$/, tx('Straight-in', 'Directa')).replace(/^Circling$/, tx('Circling', 'En circuito'));
    // the current FAA plate's link: only an aeronav.faa.gov d-TPP file
    const plateA = r => /^https:\/\/aeronav\.faa\.gov\/d-tpp\/\d{4}\/[\w.-]+$/i.test(r && r.pdf || '') ? `<a class="minpdf" href="${esc(r.pdf)}" target="_blank" rel="noopener">${tx('Open the plate', 'Abrir la carta')}</a>` : '';
    function minRow(a){
      const m = minOf(a); if (!m) return ''; let t;
      if (m.st === 'load') t = tx('Reading the FAA plate…', 'Leyendo la carta de la FAA…');
      else if (m.st === 'no') t = tx('See the current chart', 'Ver la carta vigente');
      else { const l = minLine(a, m), v = l.cat[catNow()]; t = `${esc(minLab(l))} · ${v && v !== 'NA' ? `${l.kind} ${fmt(v.alt)}` : `Cat ${catNow()} ` + tx('not authorized', 'no autorizada')}`; }
      return `<div class="v3-fp-row"><span>${tx('Minimums', 'Mínimos')}</span><button type="button" class="minb" data-min="1" aria-haspopup="dialog">${t} <i aria-hidden="true">›</i></button>${plateA(m.r)}</div>`;
    }
    const dmy = iso => { const q = /^(\d{4})-(\d\d)-(\d\d)/.exec(iso || ''); return q ? `${q[3]}-${(ES ? ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'] : ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'])[+q[2] - 1]}-${q[1]}` : ''; };
    function minHtml(a){
      const m = minOf(a), r = m.r || {}, c = catNow(), i0 = CATS.indexOf(c), sel = m.st === 'ok' ? minLine(a, m) : null;
      const vis = v => !v.vis ? tx('visibility: see the plate', 'visibilidad: ver la carta') : (v.rvr ? `RVR ${v.rvr} (${v.vis} SM)` : tx('vis ', 'vis. ') + v.vis + ' SM');
      let h = `<div class="v3-fp-box" role="dialog" aria-modal="true" aria-label="${tx('Minimums', 'Mínimos')}"><button type="button" class="minx" data-mx="1" aria-label="${tx('Close', 'Cerrar')}">✕</button><h3>${esc(data.apt || '')} ${esc(a.name)}</h3>`;
      if (m.st === 'load') h += `<p class="v3-fp-note">${tx('Reading the FAA plate…', 'Leyendo la carta de la FAA…')}</p>`;
      else if (m.st === 'no' && (m.retry || !r.pdf)) h += `<p class="v3-min-no">${tx('The app could not get this plate from the FAA just now. See the current chart, or try again.', 'La app no pudo obtener esta carta de la FAA en este momento. Ver la carta vigente o intentar de nuevo.')}</p><p><button type="button" data-mr="1">${tx('Try again', 'Intentar de nuevo')}</button></p>`;
      else if (m.st === 'no') h += `<p class="v3-min-no">${tx('The app could not read these minimums reliably, so it shows none. See the current chart.', 'La app no pudo leer estos mínimos de forma fiable, así que no muestra ninguno. Ver la carta vigente.')}</p>`;
      else { h += `<p class="v3-min-cat"><b>Cat ${c}</b> · ${['< 91', '91–120', '121–140'][i0]} kt · ${tx(`from the ${FP.gs} kt speed`, `por la velocidad de ${FP.gs} kt`)}</p>`;
        let sec = ''; r.lines.forEach((l, i) => { const v = l.cat[c], ok = v && v !== 'NA'; if ((l.sec || '') !== sec){ sec = l.sec || ''; if (sec) h += `<p class="v3-min-sec">${esc(sec)}</p>`; }
          h += `<button type="button" class="v3-min-l" data-ml="${i}" aria-pressed="${l === sel}"${ok ? '' : ' disabled'}><span class="nm">${esc(minLab(l))}</span><span class="al">${ok ? `${l.kind} ${fmt(v.alt)}${l.star || v.star ? '*' : ''}` : tx('Not authorized', 'No autorizada')}</span>${ok ? `<span class="dt">${fmt(v.ht)} ft ${l.label === 'Circling' ? tx('above the airport', 'sobre el aeródromo') : tx('above touchdown', 'sobre la zona de toque')} · ${vis(v)}</span>` : ''}</button>`; });
        h += `<div class="v3-fp-row v3-min-p"><span>${tx('At ', 'En ') + sel.kind}</span>${['on', 'off'].map(v => `<button type="button" data-mp="${v}" aria-pressed="${FP.minp === v}">${v === 'on' ? tx('Pause', 'Pausar') : tx('Keep flying', 'Seguir volando')}</button>`).join('')}</div>`;
        const n = []; (r.night || []).forEach(t => n.push(`<b>${esc(t)}.</b>`)); if (r.nightMore) n.push(`<b>${tx('The plate has more about night use: check its notes.', 'La carta dice más sobre el uso nocturno: revisa sus notas.')}</b>`);
        if (r.lines.some(l => l.star || (l.cat[c] || {}).star)) n.push(tx('* See the note on the plate.', '* Ver la nota en la carta.'));
        if (r.lines.some((l, i) => r.lines.some((z, k) => k !== i && z.label === l.label))) n.push(tx('The plate has more than one set for the same line: its notes say which applies. The app starts with the more restrictive.', 'La carta tiene más de un juego para la misma línea: sus notas dicen cuál aplica. La app empieza por el más restrictivo.'));
        if ((r.unread || []).length) n.push(tx('The plate has other lines the app could not verify, so they are not shown.', 'La carta tiene otras líneas que la app no pudo verificar; no se muestran.'));
        n.push(tx('Tap a line to show it in flight. The category comes from the speed picked, not your aircraft: use its certified category or higher.', 'Toca una línea para verla en vuelo. La categoría viene de la velocidad elegida, no de tu avión: usa su categoría certificada o una superior.'));
        n.push(tx('Notes on the plate and NOTAMs can change these minimums: check both.', 'Las notas de la carta y los NOTAM pueden cambiar estos mínimos: revisa ambos.'));
        h += `<p class="v3-fp-note">${n.join('<br>')}</p>`; }
      if (r.eff) h += `<p class="v3-fp-note">${tx('FAA plate, cycle', 'Carta de la FAA, ciclo')} ${dmy(r.eff)} ${tx('to', 'a')} ${dmy(r.end)}. <b>${tx('Not for navigation.', 'No para navegación.')}</b></p>`;
      return h + `<div class="v3-fp-act">${plateA(r)}<button type="button" class="go" data-mx="1">${tx('Done', 'Listo')}</button></div></div>`;
    }
    const minClose = () => { minBox.hidden = true; const b = panel.querySelector('.minb'); if (b) b.focus({ preventScroll: true }); };
    minBox.addEventListener('click', e => { e.stopPropagation(); if (e.target === minBox){ minClose(); return; } const b = e.target.closest('button'), a = iapOf(); if (!b) return;
      if (b.dataset.mx || !a){ minClose(); return; }
      if (b.dataset.mr){ delete MINS[minKey(a)]; minOf(a); minRefresh(a); return; }
      if (b.dataset.mp){ FP.minp = b.dataset.mp; saveFP(); minRefresh(a); return; }
      if (b.dataset.ml != null){ minSel[minKey(a)] = +b.dataset.ml; minRefresh(a); } });
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(ev => minBox.addEventListener(ev, e => e.stopPropagation()));
    minBox.addEventListener('keydown', e => { if (e.key === 'Escape'){ e.stopPropagation(); minClose(); } });
    // in flight: the chosen line, until the threshold; amber from 100 ft above it, then the question to answer there
    function minFly(s){
      const a = F.P && F.P.iap; if (!a || s.toThr <= 30) return null; const m = MINS[minKey(a)]; if (!m || m.st !== 'ok') return null;
      const l = minLine(a, m), v = l.cat[catNow()], nm = minLab(l); if (!v || v === 'NA') return { cls: 'low', t: `${nm}: Cat ${catNow()} ${tx('not authorized', 'no autorizada')}`, short: '' };
      const d = s.alt * FT - v.alt, x = `${l.kind} ${fmt(v.alt)}`;
      return { cls: d <= 100 ? 'low' : '', t: d < -1 ? `${tx('Below', 'Bajo')} ${x}` : `${nm} ${x}`, short: x, kind: l.kind, alt: v.alt, nm, v };
    }
    function openPanel(){ if (F.on) flyEnd(); minBox.hidden = true; for (const k in clrCache) delete clrCache[k]; if (FP.rw >= ends().length) FP.rw = 0; panel.innerHTML = panelHtml(); panel.hidden = false; }
    panel.addEventListener('click', async e => { const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.share){ shareNow(b); return; }
      if (b.dataset.min){ const a = iapOf(), k = a && minKey(a); if (!a) return; if (MINS[k] && MINS[k].retry) delete MINS[k]; minBox.innerHTML = minHtml(a); minBox.hidden = false; minBox.querySelector('.minx').focus({ preventScroll: true }); return; }   // v1.90
      F.note = null; F.shareUrl = '';
      if (b.dataset.go){ panel.hidden = true; if (b.dataset.go === '1') flyStart(); return; }
      const k = b.dataset.k, v = b.dataset.val;
      if (k === 'type'){ FP.kind = v === 'I' ? 'I' : v === 'P' ? (FP.pk || 'L') : (FP.sk || '5'); }   // v1.75: back to the last choice of that type
      else { FP[k] = k === 'rw' || k === 'gs' ? +v : v; if (k === 'iap') FP.kind = 'I'; else if (k === 'rw' && /^[531]$/.test(FP.kind)) FP.kind = FP.sk || FP.kind; }   // v1.92: another runway end goes back to the final length you picked
      if (/^[LR]$/.test(FP.kind)) FP.pk = FP.kind; else if (/^[531]$/.test(FP.kind)) FP.sk = FP.kind;
      saveFP(); fixChoice(); panel.innerHTML = panelHtml(); });
    panel.addEventListener('toggle', e => { if (e.target.matches && e.target.matches('.v3-fp-det')) F.detOpen = e.target.open; }, true);   // v1.75: remembered while the page is open
    panel.addEventListener('focusin', e => { if (e.target.matches('.v3-fp-link input')) e.target.select(); });
    // v1.58 (Wayne, 14-Dec-2026): Share the approach. The page hands View3D a share function (View3D.setShare); it gets the
    // runway end's label and the panel's choices, builds the link and shares it (share sheet, else copy). Pages that don't
    // set one (Mexican Airstrips) show no Share button.
    const fpNow = () => { fixChoice(); const e = ends()[FP.rw] || ends()[0], a = iapOf(); return { rwy: String(e.id), kind: FP.kind, entry: FP.entry, ac: FP.ac, gs: FP.gs, iap: FP.iap, tr: FP.tr, iapName: a ? a.name : '' }; };
    async function shareNow(b){
      if (!shareFn || b.dataset.busy) return; b.dataset.busy = '1';
      let r = null; try { r = await shareFn(fpNow()); } catch (err){ r = null; }
      delete b.dataset.busy;
      if (r && r.how === 'copied'){ const t = b.textContent; b.textContent = tx('Link copied ✓', 'Enlace copiado ✓'); setTimeout(() => { if (b.isConnected) b.textContent = t; }, 2200); }
      else if (r && r.how === 'show'){ F.shareUrl = r.url; panel.innerHTML = panelHtml(); const i = panel.querySelector('.v3-fp-link input'); if (i){ i.focus(); i.select(); } }
    }

    // v1.48 (Wayne, 12-Dec-2026): Auto playback, as in Fly the Route: 4× on the straight legs; eases to 1× about 8 s (flight time)
    // before each turn rolls in and stays 1× until the wings are level; 1× from 0.25 NM final through the flare and the whole
    // rollout (no trims here). Turns are found from the bank in the flight itself, so the 45° entry, the midfield crossing and the
    // straight-ins all work alike. Auto is chosen afresh on every Fly (not remembered).
    function autoPlan(FL){
      const P = FL.P, turns = []; let cur = null;
      P.forEach(p => { const inT = Math.abs(p.bank || 0) > rad(3) && p.ph !== 'flare' && p.ph !== 'rollout';
        if (inT && !cur) cur = { t0: p.t, t1: p.t }; else if (inT) cur.t1 = p.t; else if (cur){ turns.push(cur); cur = null; } });
      if (cur) turns.push(cur);
      const tSlow = (P.find(p => p.ph === 'flare' || p.ph === 'rollout' || (p.ph === 'final' && p.toThr <= .25 * NM)) || P[P.length - 1]).t;
      const tFaf = FL.iap ? (P.find(p => p.s >= FL.sF) || P[P.length - 1]).t : null;
      return { turns, tSlow, tFaf };
    }
    // v1.75 (Wayne: the distances are longer): an instrument approach's Auto runs 16× on the straight legs to the FAF, 4× from the
    // FAF, 2× through the turns (eased in about 8 s of flight time before each), 1× from 0.25 NM final; 8× and 16× buttons too
    const autoRate = t => { const A = F.auto; if (!A) return 1; if (t >= A.tSlow) return 1;
      if (F.P && (F.P.cfl || []).some(c => c.red && t >= c.t - 10 && t <= c.t + 3)) return 1;   // v1.75: 1× around a path conflict
      const inTurn = A.turns.some(q => t >= q.t0 - 8 && t <= q.t1 + .5);
      if (A.tFaf != null) return inTurn ? 2 : t < A.tFaf ? 16 : 4;
      return inTurn ? 1 : 4; };
    // v1.83 (Wayne, 21-Dec-2026): Auto camera, live and in videos. Chase by default (start, every turn, around a path conflict, the
    // flare and rollout); a dissolve to Orbit on the longest straight leg before the final that gives at least 8 s on screen at Auto
    // speed (in after the wings are level, out when Auto slows for the next turn); a dissolve to Pilot (PFD) on the final, from the
    // FAF (instrument), the turn onto final (pattern) or 2 NM (straight-in), back to Chase at 0.3 NM. Orbit runs at most ~15 s on
    // screen; Pilot gives way to Chase around a red path conflict; a shot shorter than 6 s on screen is left out. The shots are in flight time, so a scrub or a jump lands in the right view.
    const scrT = (t0, t1) => { let sum = 0; const P = F.P.P; for (let i = 1; i < P.length; i++){ const a = Math.max(t0, P[i - 1].t), b = Math.min(t1, P[i].t); if (b > a) sum += (b - a) / Math.max(1, autoRate((a + b) / 2)); } return sum; };
    function camPlan(FL, A){
      const P = FL.P, T = FL.T, shots = [{ t: 0, cam: 'chase' }], NMm = NM;
      // screen time, summed once along the flight (v1.85): scrT(a, b) and adv(t, d, end) = when d more seconds on screen have passed
      const CUM = [0]; for (let i = 1; i < P.length; i++) CUM.push(CUM[i - 1] + (P[i].t - P[i - 1].t) / Math.max(1, autoRate((P[i].t + P[i - 1].t) / 2)));
      const Sat = t => { let lo = 0, hi = P.length - 1; if (t <= P[0].t) return 0; if (t >= P[hi].t) return CUM[hi]; while (hi - lo > 1){ const m = (lo + hi) >> 1; if (P[m].t <= t) lo = m; else hi = m; } const f = (t - P[lo].t) / ((P[hi].t - P[lo].t) || 1); return CUM[lo] + (CUM[hi] - CUM[lo]) * f; };
      const scrT = (a, b) => Math.max(0, Sat(b) - Sat(a));
      const adv = (t, d, end) => { const goal = Sat(t) + d; if (Sat(end) < goal) return null; let lo = t, hi = end; for (let k = 0; k < 30; k++){ const m = (lo + hi) / 2; if (Sat(m) < goal) lo = m; else hi = m; } return hi; };
      const tAt = f => { const p = P.find(f); return p ? p.t : null; };
      const tHand = tAt(p => p.ph === 'flare' || p.ph === 'rollout' || (p.ph === 'final' && p.toThr <= .3 * NMm)) ?? T;
      let tFin = null;
      if (FL.iap) tFin = A.tFaf;
      else if (FL.straight) tFin = tAt(p => p.toThr <= 2 * NMm);
      else { const f0 = tAt(p => p.ph === 'final'); if (f0 != null){ const tr = A.turns.find(q => q.t1 >= f0 - 1 && q.t0 <= f0 + 30); tFin = tr ? tr.t0 - 2 : f0 + 1; } }   // pattern: Pilot from 2 s before rolling into the turn onto final (the PFD shows the bank)
      const red = (FL.cfl || []).filter(c => c.red), hitsCf = (a, b) => red.some(c => b >= c.t - 10 && a <= c.t + 3);
      // Orbit: the straight legs between turns (from 1 s after a turn ends to 2 s before the next rolls in), before the final
      const legs = [], tEnd = tFin != null ? tFin - 2 : tHand - 8; let a = 4;
      A.turns.concat([{ t0: tEnd + 2, t1: T }]).forEach(q => { const b = Math.min(q.t0 - 2, tEnd); if (b > a) legs.push([a, b]); a = Math.max(a, q.t1 + 1); });
      // v1.87 (Wayne, 21-Dec-2026): each clear stretch (conflict windows split one) gets one fitted sequence, Chase-Orbit-Chase-Pilot-Chase,
      // in five equal parts of 6–20 s on screen (a longer stretch repeats it, sharing the Chases); 18–30 s gets Chase-Orbit-Chase in thirds;
      // shorter stays in Chase. No Pilot part ending within 20 s of the final's own Pilot shot (it stays Chase).
      const segs = []; legs.forEach(([a, b]) => { let x = a; red.filter(c => c.t + 3 > a && c.t - 10 < b).sort((p, q) => p.t - q.t).forEach(c => { if (c.t - 10 > x) segs.push([x, c.t - 10]); x = Math.max(x, c.t + 3); }); if (b > x) segs.push([x, b]); });
      let rot = 0, lastEnd = null;
      const pushSeq = (a, b, seq) => { const d = scrT(a, b) / seq.length; let t = a;
        seq.forEach((cam, i) => { const e = i === seq.length - 1 ? b : (adv(t, d, b) ?? b);
          if (cam !== 'chase' && !(cam === 'pilot' && tFin != null && scrT(e, tFin) < 20)){ let t0 = t, t1 = e; if (cam === 'pilot'){ const len = Math.min(5, d / 3); t0 = adv(t, (d - len) / 2, e) ?? t; t1 = adv(t0, len, e) ?? e; } shots.push({ t: t0, cam }, { t: t1, cam: 'chase' }); rot++; lastEnd = t1; }
          t = e; }); };
      segs.forEach(([a, b]) => { const L = scrT(a, b);
        if (L >= 30){ const k = Math.max(1, Math.ceil((L / 20 - 1) / 4)), seq = ['chase']; for (let i = 0; i < k; i++) seq.push('orbit', 'chase', 'pilot', 'chase'); pushSeq(a, b, seq); }
        else if (L >= 18) pushSeq(a, b, ['chase', 'orbit', 'chase']); });
      // with no such stretch (a pattern, a short approach): one Orbit on the longest straight leg, at least 2 s of Chase before and after, at most 20 s
      if (!rot){ let best = null; legs.forEach(([a, b]) => { if (hitsCf(a, b)) return; const d = scrT(a, b); if (d >= 10 && (!best || d > best.d)) best = { a, b, d }; });
        if (best){ const len = Math.min(20, best.d - 4), o0 = adv(best.a, (best.d - len) / 2, best.b), o1 = o0 != null ? adv(o0, len, best.b) : null;
          if (o0 != null && o1 != null){ shots.push({ t: o0, cam: 'orbit' }, { t: o1, cam: 'chase' }); lastEnd = o1; } } }
      if (tFin != null && tFin < tHand){ let a0 = tFin; if (lastEnd != null) a0 = Math.max(a0, adv(lastEnd, 3, tHand) ?? tHand);   // at least 3 s of Chase before Pilot
        // Pilot from tFin to tHand, with Chase around each red path conflict (10 s before to 3 s after); pieces under 6 s on screen are left out
        const cuts = red.filter(c => c.t + 3 > a0 && c.t - 10 < tHand).sort((x, y) => x.t - y.t); let a = a0; let pcs = null;
        cuts.concat([{ t: tHand + 10, end: true }]).forEach(c => { const b = c.end ? tHand : Math.min(tHand, c.t - 10);
          if (b > a && scrT(a, b) >= 3) pcs = [a, b];
          if (!c.end) a = Math.max(a, c.t + 3); });
        if (pcs){ const L = scrT(pcs[0], pcs[1]); const p0 = L > 5 ? (adv(pcs[0], L - 5, pcs[1]) ?? pcs[0]) : pcs[0]; shots.push({ t: p0, cam: 'pilot' }, { t: pcs[1], cam: 'chase' }); } }
      // v1.84 (Wayne): no view change in a turn: a switch that would fall in one (or within 2 s before it, while the dissolve
      // runs) moves to 2 s before the roll-in, or, if that would pass the shot before it, to 1 s after the rollout
      shots.sort((x, y) => x.t - y.t);
      for (let i = 1; i < shots.length; i++){ const q = A.turns.find(q => shots[i].t > q.t0 - 2 && shots[i].t < q.t1 + 1);
        if (q) shots[i].t = q.t0 - 2 > shots[i - 1].t + 1 ? q.t0 - 2 : q.t1 + 1; }
      shots.sort((x, y) => x.t - y.t);
      // v1.87: Orbit and Pilot only ever come from Chase and go back to Chase, with at least 3 s of Chase on screen between them
      const out = [shots[0]];
      for (let i = 1; i < shots.length; i++){ const q = shots[i], L = out[out.length - 1];
        if (q.cam === L.cam) continue;
        if (q.cam !== 'chase' && (L.cam !== 'chase' || (out.length > 1 && scrT(L.t, q.t) < 3))) continue;
        out.push(q); }
      out.S = Sat; return out;
    }
    const ORB_A = Math.PI / 4;   // v1.84: Orbit's swing, each side of straight behind
    const camAt = t => { let c = 'chase'; (F.cplan || []).forEach(q => { if (t >= q.t) c = q.cam; }); return c; };
    // the dissolve: the last frame of the old view, kept in a canvas over the 3-D view, fades out over the new one (and into the video)
    const XF = { cv: null, t0: 0, ms: 800, want: null };
    function camCut(c, fade){
      if (F.on && F.camAuto && ((F.cam === 'chase' && c === 'orbit') || (F.cam === 'orbit' && c === 'chase'))){   // v1.87: one continuous camera move, no dissolve
        if (c === 'chase'){ const off = camera.position.clone().sub(controls.target), hd = Math.hypot(off.x, off.z), s = state(), tail = Math.atan2(Math.cos(s.h), -Math.sin(s.h)); off.x = hd * Math.cos(tail); off.z = hd * Math.sin(tail); camera.position.copy(controls.target).add(off); }
        F.cam = c; controls.autoRotate = false; F.orbBlend = 0; syncBar(); return; }
      if (fade === false || !F.on){ setCam(c); if (F.on) syncBar(); return; } XF.want = c; }   // the swap itself happens right after the next render
    function xfAfterRender(now){
      const el = renderer.domElement;
      if (XF.want){ if (!XF.cv){ XF.cv = document.createElement('canvas'); XF.cv.className = 'v3-xf'; Object.assign(XF.cv.style, { position: 'absolute', pointerEvents: 'none', left: 0, top: 0, width: '100%', height: '100%' }); el.after(XF.cv); }
        const c = XF.cv; c.width = el.width; c.height = el.height; c.getContext('2d').drawImage(el, 0, 0);
        const r = el.getBoundingClientRect(), bb = box.getBoundingClientRect();
        Object.assign(c.style, { left: (r.left - bb.left) + 'px', top: (r.top - bb.top) + 'px', width: r.width + 'px', height: r.height + 'px', opacity: 1, display: '' });
        XF.t0 = now; setCam(XF.want); XF.want = null; if (bar && !bar.hidden){ bar.innerHTML = barHtml(); syncBar(); } return; }
      if (XF.cv && XF.cv.style.display !== 'none'){ const f = Math.min(1, (now - XF.t0) / XF.ms); XF.cv.style.opacity = String(1 - f * f * (3 - 2 * f)); if (f >= 1) XF.cv.style.display = 'none'; }
    }
    const xfAlpha = () => XF.cv && XF.cv.style.display !== 'none' ? +XF.cv.style.opacity : 0;
    function barHtml(){
      const b = (k, v, t) => `<button type="button" data-${k}="${v}" aria-pressed="${String(F[k]) === String(v)}">${t}</button>`;
      return `<div class="v3-grp"><button type="button" class="pp" data-pp="1">${F.play ? '❚❚' : '►'}</button></div>
        <span class="v3-rng"><input type="range" min="0" max="1000" step="1" value="0" aria-label="${tx('Position along the approach', 'Posición en la aproximación')}">${(F.P && F.P.cfl || []).map(c => `<i class="v3-tick${c.red ? '' : ' amb'}" style="left:${(c.t / F.P.T * 100).toFixed(2)}%" title="${esc(c.short)}"></i>`).join('')}</span><span class="v3-ft">0:00</span>
        <div class="v3-grp rates">${b('sel', 0, 'Auto')}${b('sel', 1, '1×')}${b('sel', 2, '2×')}${b('sel', 4, '4×')}${F.P && F.P.iap ? b('sel', 8, '8×') + b('sel', 16, '16×') : ''}</div>
        <div class="v3-grp"><button type="button" class="snd" data-snd="1" aria-pressed="${SND.on}" aria-label="${SND.on ? tx('Engine sound on: tap to mute', 'Sonido del motor encendido: toca para silenciar') : tx('Engine sound muted: tap to turn on', 'Sonido del motor silenciado: toca para encender')}" title="${SND.on ? tx('Mute engine sound', 'Silenciar el motor') : tx('Turn on engine sound', 'Encender el sonido del motor')}">${SPK(SND.on)}</button></div>
        <div class="v3-grp cams"><button type="button" data-acam="1" aria-pressed="${!!F.camAuto}" title="${tx('Auto camera: the app picks Chase, Orbit and Pilot', 'Cámara auto: la app elige Seguir, Orbitar y Piloto')}">${tx('Auto', 'Auto')}</button>${b('cam', 'chase', tx('Chase', 'Seguir'))}${b('cam', 'orbit', tx('Orbit', 'Orbitar'))}${b('cam', 'pilot', tx('Pilot', 'Piloto'))}</div>
        <div class="v3-grp"><button type="button" data-labels="1" aria-pressed="${LABELS_ON}" title="${tx('Show or hide the labels in the 3-D view and the obstacle markers', 'Mostrar u ocultar las etiquetas de la vista 3-D y las marcas de obstáculos')}">${tx('Labels', 'Etiquetas')}</button></div>
        <div class="v3-grp"><button type="button" data-redo="1">${tx('Change', 'Cambiar')}</button><button type="button" data-end="1">${tx('End', 'Terminar')}</button></div>`;
    }
    bar.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      if (F.armed) disarm();
      if (b.dataset.pp){ if (!F.play && F.t >= F.P.T) F.t = 0; F.play = !F.play; sndInit(); }
      else if (b.dataset.snd){ SND.on = !SND.on; try { localStorage.setItem('mxFlySnd', SND.on ? 'on' : 'off'); } catch (e){} sndInit(); }
      else if (b.dataset.sel != null) F.sel = +b.dataset.sel;
      else if (b.dataset.cam){ F.camAuto = false; setCam(b.dataset.cam); }   // v1.83: a view picked by hand takes over from Auto camera
      else if (b.dataset.acam){ F.camAuto = !F.camAuto; if (F.camAuto && F.cplan){ const w = camAt(F.t); if (w !== F.cam) camCut(w); } }
      else if (b.dataset.end){ flyEnd(); return; }
      else if (b.dataset.labels){ LABELS_ON = !LABELS_ON; try { localStorage.setItem('mxFlyLabels', LABELS_ON ? 'on' : 'off'); } catch (e){} LBL = LBL.filter(q => q.parent); LBL.forEach(q => { q.visible = LABELS_ON; }); }
      else if (b.dataset.redo){ openPanel(); return; }
      bar.innerHTML = barHtml(); syncBar(); });
    bar.addEventListener('input', e => { if (e.target.type === 'range'){ F.t = +e.target.value / 1000 * F.P.T; F.drag = true; } });
    bar.addEventListener('change', e => { if (e.target.type === 'range') F.drag = false; });
    const syncBar = () => { const r = bar.querySelector('input[type=range]'); if (r && !F.drag) r.value = Math.round(F.t / F.P.T * 1000);
      const s = bar.querySelector('.v3-ft'); if (s) s.textContent = `${fmtT(F.t)} / ${fmtT(F.P.T)}` + (F.sel ? '' : ' · ' + Math.round(F.rate || 1) + '×') + (REC.on ? ' · ● REC' : '');
      const pp = bar.querySelector('.pp'); if (pp) pp.textContent = F.play ? '❚❚' : '►';
      bar.querySelectorAll('[data-cam]').forEach(q => { const v = String(q.dataset.cam === F.cam); if (q.getAttribute('aria-pressed') !== v) q.setAttribute('aria-pressed', v); });   // v1.85: a view switched by Auto camera on a scrub shows pressed too
      { const ab = bar.querySelector('[data-acam]'); if (ab && ab.getAttribute('aria-pressed') !== String(!!F.camAuto)) ab.setAttribute('aria-pressed', String(!!F.camAuto)); } };

    function setCam(c){
      F.cam = c; F.snap = true;
      camera.fov = c === 'pilot' ? 62 : 50; camera.updateProjectionMatrix();
      pit.hidden = true;   // v1.32: the cockpit is now 3-D, part of the aircraft
      camera.near = c === 'pilot' ? .05 : 1; camera.updateProjectionMatrix();
      if (F.model){ const U = F.model.userData; F.model.visible = c !== 'pilot'; U.ext.visible = true; U.cock.visible = false; U.blades.visible = true; U.disc.material.opacity = .16; F.model.scale.setScalar(1); }
      // v1.46: Pilot = the PFD over the 3-D view (no aircraft, no cockpit); the inset map moves to the lower left
      if (!F.pfd && window.GGP_PFD) F.pfd = window.GGP_PFD.make(box);
      if (F.pfd) F.pfd.show(c === 'pilot'); box.classList.toggle('pfd', c === 'pilot'); if (c !== 'pilot') fhud.style.bottom = '';
      if (F.P) F.P.mw = 0;
      if (!cfBox.hidden) requestAnimationFrame(() => requestAnimationFrame(fitCard));   // v1.90
      controls.enabled = c !== 'pilot'; controls.minDistance = 12;   // chase and orbit both take drag (rotate) and scroll / pinch (zoom)
      // v1.84 (Wayne, 21-Dec-2026): in Auto camera, Orbit no longer circles all the way round. Looking back, the view showed the coarser terrain
      // imagery behind the aircraft, so the camera now swings slowly from side to side behind it, the view kept within 45° of the
      // course (a sway center-left-center-right-center, about 20 s, easing at each side); a drag still turns it, and the swing picks up from there
      // Orbit picked by hand still circles all the way round (Wayne): the sway is Auto camera's only
      controls.autoRotate = c === 'orbit' && !F.camAuto; controls.autoRotateSpeed = 3;
      if (!F.orbHook){ F.orbHook = true; controls.addEventListener('start', () => { F.camDrag = true; }); controls.addEventListener('end', () => { F.camDrag = false; F.orbSync = true; }); }
      F.orbPh = 0; F.orbSync = false;   // starts straight behind: center, left, center, right, center (Wayne)
      F.look = { yaw: 0, pitch: 0 };   // pilot's view: drag to look around; recentered each time Pilot is chosen
      const s = state(), hz = [Math.sin(s.h), -Math.cos(s.h)];
      controls.target.set(s.x, s.y + 1.5, s.z); F.prev = new THREE.Vector3(s.x, s.y, s.z); F.prevH = s.h;
      if (c === 'orbit' && F.camAuto){ camera.position.set(s.x - hz[0] * 42, s.y + 11, s.z - hz[1] * 42); F.orbBlend = 1; }   // v1.87: Auto camera's Orbit is the Chase view, swaying   // Auto: starts straight behind, higher and farther back than Chase
      else if (c === 'orbit') camera.position.set(s.x + Math.cos(s.h) * 70, s.y + 28, s.z + Math.sin(s.h) * 70);   // by hand: from the side, circling
      else if (c === 'chase') camera.position.set(s.x - hz[0] * 42, s.y + 11, s.z - hz[1] * 42);
      if (c !== 'pilot') controls.update();
    }
    // v1.33 (Wayne): engine sound, made in the browser (Web Audio, no sound files): the same for both aircraft, kept low,
    // building up over a couple of seconds; power follows the approach and eases to idle through the flare and touchdown.
    // On by default; the speaker button mutes it (remembered on this device). 2× and 4× don't change the pitch.
    const SND = { on: (() => { try { return localStorage.getItem('mxFlySnd') !== 'off'; } catch (e){ return true; } })(), ctx: null, g: 0, rpm: 1500 };
    function sndInit(){
      try {
        if (SND.ctx){ if (SND.ctx.state === 'suspended') SND.ctx.resume(); return; }
        const AC_ = window.AudioContext || window.webkitAudioContext; if (!AC_) return;
        const c = new AC_(), master = c.createGain(); master.gain.value = 0; master.connect(c.destination);
        const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; lp.Q.value = .8; lp.connect(master);
        const eg = c.createGain(); eg.gain.value = .55; eg.connect(lp);
        const o1 = c.createOscillator(); o1.type = 'sawtooth'; o1.connect(eg);
        const sg = c.createGain(); sg.gain.value = .5; sg.connect(lp);
        const o2 = c.createOscillator(); o2.type = 'triangle'; o2.connect(sg);   // a lower rumble, half the firing rate
        const lfo = c.createOscillator(), lg = c.createGain(); lfo.type = 'sine'; lg.gain.value = .2; lfo.connect(lg); lg.connect(eg.gain);   // the beat of the cylinders
        const nb = c.createBuffer(1, c.sampleRate * 2, c.sampleRate), d = nb.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        const ns = c.createBufferSource(); ns.buffer = nb; ns.loop = true;
        const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = .5;
        const ng = c.createGain(); ng.gain.value = 0; ns.connect(bp); bp.connect(ng); ng.connect(master);   // wind
        [o1, o2, lfo, ns].forEach(n => n.start());
        Object.assign(SND, { ctx: c, master, lp, o1, o2, lfo, ng });
        document.addEventListener('visibilitychange', () => { if (!SND.ctx) return; if (document.hidden) SND.ctx.suspend(); else if (F.on) SND.ctx.resume(); });
      } catch (e){ SND.ctx = null; }
    }
    function rpmAt(t){
      const P = F.P, ev = P.pw || []; let r = ev.length ? ev[0].r : 1500;
      for (let i = 1; i < ev.length; i++){ const e = ev[i]; if (t <= e.t) break; const u = Math.min(1, (t - e.t) / 2); r = ev[i - 1].r + (e.r - ev[i - 1].r) * u; if (u < 1) break; r = e.r; }   // 2 s power changes
      if (P.tThr != null && t > P.tThr){ const rT = r, u = Math.min(1, (t - P.tThr) / Math.max(.5, P.tTD - P.tThr)); r = rT + (900 - rT) * u;
        if (t > P.tTD) r = 900 - 100 * Math.min(1, (t - P.tTD) / 2); }
      return r;
    }
    function sndStep(s, dt){
      if (!SND.ctx) return; const c = SND.ctx, ct = c.currentTime, playing = F.on && F.play && SND.on;
      const rpm = rpmAt(F.t), p = Math.max(0, Math.min(1, (rpm - 800) / 1500)), f = rpm / 60 * 2 * (1 + (Math.random() - .5) * .004);
      const tgt = playing ? .073 * (.4 + .6 * p) : 0;   // kept low overall (Wayne: 2/3 of the first level)
      SND.g += (tgt - SND.g) * (1 - Math.exp(-dt / (tgt > SND.g ? .8 : .15)));   // up over about 2 s, down quickly
      SND.master.gain.setTargetAtTime(SND.g, ct, .03);
      SND.o1.frequency.setTargetAtTime(f, ct, .05); SND.o2.frequency.setTargetAtTime(f / 2, ct, .05); SND.lfo.frequency.setTargetAtTime(f / 4, ct, .05);
      SND.lp.frequency.setTargetAtTime(380 + 900 * p, ct, .1);
      SND.ng.gain.setTargetAtTime(.35 * Math.min(1, (s.v / 64) ** 2), ct, .2);
    }
    const sndOff = () => { if (SND.ctx){ SND.g = 0; SND.master.gain.setTargetAtTime(0, SND.ctx.currentTime, .12); } };
    const SPK = on => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor" stroke="none"/>${on ? '<path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/>' : '<path d="M16 9l5 6M21 9l-5 6"/>'}</svg>`;

    // v1.75 (Wayne, 17-Dec-2026, KSBS): path conflicts on an instrument approach, from iapClear: red where the path is below terrain or
    // an FAA obstacle (tick on the scrub bar, Auto 1× around it, one pause with a note, then a strip), amber under 300 ft (tick only)
    function conflicts(FL){
      const C = FL.clr || {}, out = [], noVa = FL.iap && !FL.iap.va;
      ['beforeT', 'beforeO', 'finalT', 'finalO'].forEach(k => { const x = C[k]; if (!x || !(x.c < 300 / FT)) return;
        const red = x.c < 0, ft = fmt(Math.max(10, r10(Math.abs(x.c) * FT))), nm = (x.d / NM).toFixed(1);   // never "0 ft": at least 10
        const what = x.obs ? tx(`an obstacle (${x.obs.typeName || 'FAA'} ${fmt(x.obs.msl)}' MSL)`, `un obstáculo (${x.obs.typeName || 'FAA'} ${fmt(x.obs.msl)}' MSL)`) : tx('terrain', 'el terreno');
        out.push({ t: x.t, s: x.s, red,
          short: red ? tx(`${x.obs ? 'obstacle' : 'terrain'} ${ft}' above the path`, `${x.obs ? 'obstáculo' : 'terreno'} ${ft}' sobre la trayectoria`) : tx(`${x.obs ? 'obstacle' : 'terrain'} ${ft}' below the path`, `${x.obs ? 'obstáculo' : 'terreno'} ${ft}' bajo la trayectoria`),
          ft: x.path[1] * FT,
          note: tx(`${ft} ft below ${what} within 0.2 NM of the path, ${nm} NM from the threshold.`, `${ft} ft por debajo de ${what} a menos de 0.2 NM de la trayectoria, a ${nm} NM del umbral.`),
          depth: -x.c, own: ''
            + (noVa && k[0] === 'f' ? tx(`No vertical angle is coded for this approach: the descent is the app's own, not a published path.`, `Esta aproximación no tiene ángulo vertical codificado: el descenso es propio de la app, no una trayectoria publicada.`) : ''),
          strip: tx(`Path conflict at ${nm} NM: ${x.obs ? 'obstacle' : 'terrain'} ${ft} ft above the path`, `Conflicto en la trayectoria a ${nm} NM: ${x.obs ? 'obstáculo' : 'terreno'} ${ft} ft sobre la trayectoria`) });
      });
      return out.sort((a, b) => a.t - b.t);
    }
    my.reclear = () => { for (const k in clrCache) delete clrCache[k];
      if (!F.on || !F.P || !F.P.iap) return;
      F.P.P.forEach(p => { if (p.ph !== 'flare' && p.ph !== 'rollout') p.gnd = hAtN(p.x, p.z); });
      F.P.clr = iapClear(F.P); F.P.cfl = conflicts(F.P); F.auto = autoPlan(F.P); F.cplan = camPlan(F.P, F.auto); bar.innerHTML = barHtml(); syncBar(); overlays(); };
    const cfBox = document.createElement('div'); cfBox.className = 'v3-arm v3-cf'; cfBox.hidden = true; box.appendChild(cfBox);
    const cStrip = document.createElement('div'); cStrip.className = 'v3-cstrip'; cStrip.hidden = true; box.appendChild(cStrip);
    // v1.88 (Wayne, iPhone): the red strip never covers the readout: where they overlap, the readout moves down below the strip
    const fitHud = () => { fhud.style.marginTop = ''; if (cStrip.hidden || fhud.hidden) return;
      const a = cStrip.getBoundingClientRect(), b = fhud.getBoundingClientRect();
      if (a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom) fhud.style.marginTop = Math.ceil(a.bottom + 6 - b.top) + 'px'; };
    // v1.90 (Wayne): at DA / MDA the flight pauses on a card with Continue (the Fly panel's row turns it off); once missed approaches
    // are flown (phase 2), Go missed joins Continue here
    function minShow(q, s){
      cfBox.classList.add('min');
      cfBox.innerHTML = `<div class="v3-arm-box"><div class="v3-cf-t">${q.kind} ${fmt(q.alt)} · ${esc(q.nm)}</div><div class="v3-cf-s"><b>${tx('Runway in sight?', '¿Pista a la vista?')}</b><br>${(s.toThr / NM).toFixed(1)} NM ${tx('to threshold', 'al umbral')}${q.v.vis ? `<br>${tx('Min vis', 'Vis. mín.')} ${q.v.rvr ? `RVR ${q.v.rvr} (${q.v.vis} SM)` : q.v.vis + ' SM'}` : ''}</div>
        <button type="button" class="go" data-cf="go">► ${tx('Continue', 'Continuar')}</button>
        <div class="v3-arm-a">${tx('<b>Advisory only:</b> not for navigation or training.', '<b>Solo orientativa:</b> no para navegación ni entrenamiento.')}</div></div>`;
      cfBox.hidden = false; syncBar(); fitCard();
    }
    // the moment the path first goes down through the chosen DA / MDA (null: none, or not authorized for this category)
    function minAt(){
      const P = F.P, a = P && P.iap, m = a && MINS[minKey(a)]; if (!m || m.st !== 'ok' || FP.minp === 'off') return null;
      const v = minLine(a, m).cat[catNow()]; if (!v || v === 'NA') return null;
      if (!P.minT || P.minT.alt !== v.alt){ const i = P.P.findIndex(p => p.toThr > 30 && p.s >= P.sF && p.alt * FT <= v.alt); P.minT = { alt: v.alt, t: i < 0 ? null : i ? P.P[i - 1].t + (P.P[i].t - P.P[i - 1].t) * Math.max(0, Math.min(1, (P.P[i - 1].alt * FT - v.alt) / Math.max(.01, (P.P[i - 1].alt - P.P[i].alt) * FT))) : 0 }; }
      return P.minT.t;
    }
    // v1.90 (Wayne, KSBS): how far below the chosen DA / MDA the conflict is
    const belowMin = ft => { const a = F.P && F.P.iap, m = a && MINS[minKey(a)]; if (!m || m.st !== 'ok') return ''; const l = minLine(a, m), v = l.cat[catNow()]; if (!v || v === 'NA') return '';
      const d = r10(v.alt - ft); return d > 0 ? `<br><b>${tx(`${fmt(d)} ft below ${l.kind} ${fmt(v.alt)}`, `${fmt(d)} ft por debajo de ${l.kind} ${fmt(v.alt)}`)}</b>` : ''; };
    // v1.90 (Wayne, iPhone): the pause cards stay clear of the readout, the inset map and the Pilot view's title, above the flight bar
    function fitCard(){ cfBox.style.top = ''; if (cfBox.hidden) return;
      const B = box.getBoundingClientRect(), c = cfBox.getBoundingClientRect(); let top = c.top - B.top;
      const under = (cau.hidden ? 0 : cau.offsetTop + cau.offsetHeight) + (box.classList.contains('pfd') ? 34 : 6); top = Math.max(top, under);
      if (!box.classList.contains('pfd')) [fhudT, mini].forEach(e => { if (fhud.hidden || e.hidden) return; const r = e.getBoundingClientRect(); if (r.width && r.left < c.right && r.right > c.left && r.top - B.top < top + c.height && r.bottom - B.top + 6 > top) top = r.bottom - B.top + 6; });
      const max = (bar.hidden ? B.height : bar.offsetTop) - c.height - 6; cfBox.style.top = Math.round(Math.max(under, Math.min(top, max))) + 'px'; }
    function cfShow(c){
      cfBox.classList.remove('min');
      const reds = (F.P.cfl || []).filter(r => r.red).sort((a, b) => b.depth - a.depth), own = (reds.find(r => r.own) || {}).own;   // v1.92 (KSBS): every conflict on the path, the worst first
      cfBox.innerHTML = `<div class="v3-arm-box"><div class="v3-cf-t">⚠ ${tx('Path conflict', 'Conflicto en la trayectoria')}</div><div class="v3-cf-s">${reds.map(r => esc(r.note)).join('<br>')}${belowMin(c.ft)}${own ? `<br>${esc(own)}` : ''}</div>
        <button type="button" class="go" data-cf="go">► ${tx('Continue', 'Continuar')}</button> <button type="button" class="end" data-cf="end">${tx('End', 'Terminar')}</button>
        <div class="v3-arm-a">${tx('<b>Advisory only:</b> not for navigation or training.', '<b>Solo orientativa:</b> no para navegación ni entrenamiento.')}</div></div>`;
      cfBox.hidden = false; syncBar(); fitCard();
    }
    cfBox.addEventListener('click', e => { const b = e.target.closest('button[data-cf]'); if (!b) return; e.stopPropagation(); cfBox.hidden = true;
      if (b.dataset.cf === 'end'){ flyEnd(); return; } F.play = true; sndInit(); syncBar(); });
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(ev => cfBox.addEventListener(ev, e => e.stopPropagation()));
    // v1.81 (Wayne): Record a video (from Fly the Route v0.61–v1.02): the 3-D view and, if chosen, the overlays drawn into a 1920×1080
    // or 1080×1920 canvas with the engine sound, through the browser's MediaRecorder (MP4 where it can, else WebM); download at the end
    const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const recMsg = document.createElement('div'); recMsg.className = 'v3-recmsg'; recMsg.hidden = true; box.appendChild(recMsg);
    const recApp = () => data.appName || (document.title || '').split(/\s+[—–-]\s+/)[0] || 'GeezerGeek Pilot';
    function recStart(){
      const tall = FP.vShape === 'tall', RW = tall ? 1080 : 1920, RH = tall ? 1920 : 1080;
      const types = ['video/mp4;codecs=avc1.640028,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
      const mime = window.MediaRecorder && types.find(t => MediaRecorder.isTypeSupported(t));
      const fail = m => { recMsg.innerHTML = `<b>${m}</b> <button type="button" data-x="ok">OK</button>`; recMsg.hidden = false; };
      if (!mime){ fail(tx('This browser can\'t record video.', 'Este navegador no puede grabar video.')); return; }
      const cv = document.createElement('canvas'); cv.width = RW; cv.height = RH; const cx = cv.getContext('2d');
      const stream = cv.captureStream(30); let dst = null;
      // an audio track from a suspended AudioContext (no tap yet, iPhone) stalls the MP4 writer: then the video records without sound
      sndInit(); if (SND.ctx && SND.ctx.state === 'running'){ try { dst = SND.ctx.createMediaStreamDestination(); SND.master.connect(dst); dst.stream.getAudioTracks().forEach(t => stream.addTrack(t)); } catch (e){ dst = null; } }
      let mr; try { mr = new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 8e6 }); } catch (e){ fail(tx('Couldn\'t start the recording.', 'No se pudo iniciar la grabación.')); return; }
      const chunks = []; mr.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
      const madeBig = !big3; if (madeBig) setBig3(box, true);
      Object.assign(REC, { on: true, RW, RH, cv, cx, mr, chunks, mime, dst, madeBig, ext: /mp4/.test(mime) ? 'mp4' : 'webm', t0: performance.now(), pausedMs: 0, pauseAt: 0, endT: 0,
        fade: { dir: 'in', t0: performance.now(), ms: 900 }, black: 1, pr: renderer.getPixelRatio() });
      renderer.setPixelRatio(1); size();
      const e = ends()[FP.rw] || {}, what = (F.P && F.P.name) || '';
      mr.onstop = () => { const blob = new Blob(chunks, { type: mime.split(';')[0] }), url = URL.createObjectURL(blob), d = new Date();
        const name = `${recApp()} ${data.recName ? data.recName + ' ' : ''}RWY ${e.id || ''} ${what} ${String(d.getDate()).padStart(2, '0')}-${MON[d.getMonth()]}-${d.getFullYear()}${tall ? ' Shorts' : ''}.${REC.ext}`.replace(/[^\w .()-]+/g, ' ').replace(/\s+/g, ' ');
        recMsg.innerHTML = `<b>${tx('Video ready', 'Video listo')}</b> · ${REC.ext.toUpperCase()}, ${(blob.size / 1048576).toFixed(0)} MB${REC.dst ? '' : ' · ' + tx('no sound', 'sin sonido')} <a class="go" href="${url}" download="${name}">${tx('Download video', 'Descargar video')}</a> <button type="button" data-x="ok">${tx('Close', 'Cerrar')}</button>`; recMsg.hidden = false; };
      F.t = 0; F.play = true;
      try { mr.start(1000); } catch (e){ REC.on = false; }
    }
    function recStop(){
      if (!REC.on) return; REC.on = false;
      try { if (REC.mr.state !== 'inactive') REC.mr.stop(); } catch (e){}
      if (REC.dst){ try { SND.master.disconnect(REC.dst); } catch (e){} }
      renderer.setPixelRatio(REC.pr || Math.min(2, window.devicePixelRatio || 1)); size();
      if (REC.madeBig && big3) setBig3(box, false);
    }
    recMsg.addEventListener('click', e => { if (e.target.closest('[data-x]')){ e.stopPropagation(); recMsg.hidden = true; return; }
      if (e.target.closest('a[download]')){ e.stopPropagation(); setTimeout(() => { recMsg.hidden = true; }, 400); } });
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup'].forEach(ev => recMsg.addEventListener(ev, e => e.stopPropagation()));
    // each frame while recording: the 3-D view, then the overlays (if chosen), then the fade
    function recFrame(){
      const { cx, RW, RH } = REC; cx.drawImage(renderer.domElement, 0, 0, RW, RH);
      { const a = xfAlpha(); if (a > 0){ cx.globalAlpha = a; cx.drawImage(XF.cv, 0, 0, RW, RH); cx.globalAlpha = 1; } }   // v1.83: the dissolve
      if (FP.vOver === 'hud'){
        const k = Math.min(RW, RH) / 1080, pad = 24 * k, rr = (x, y, w, h, r) => { cx.beginPath(); if (cx.roundRect) cx.roundRect(x, y, w, h, r); else cx.rect(x, y, w, h); };
        if (F.pfd && !F.pfd.el.hidden && REC.box && F.pfd.el.width){ const c = F.pfd.el, q = c.width / box.clientWidth, B = REC.box;   // the PFD's part over the letterboxed view
          cx.drawImage(c, B.x * q, B.y * q, B.w * q, B.h * q, 0, 0, RW, RH); }
        cx.fillStyle = 'rgba(244,180,60,.94)'; cx.fillRect(0, 0, RW, 40 * k); cx.fillStyle = '#1a1200'; cx.font = `600 ${20 * k}px "IBM Plex Sans", sans-serif`; cx.textBaseline = 'middle'; cx.textAlign = 'left';
        cx.fillText(tx('Advisory only · for getting to know the airport · not for navigation or training', 'Solo orientativa · para conocer el aeródromo · no para navegación ni entrenamiento'), pad, 20 * k);
        const showRead = !fhud.hidden && !fhudT.classList.contains('min');
        const L = showRead ? fhudT.innerHTML.split(/<br\s*\/?>/i).map(h => { const t = document.createElement('div'); t.innerHTML = h; const b = t.querySelector('b'), sp = t.querySelector('span[style]');
          return { text: t.textContent, bold: b ? b.textContent : '', col: sp ? sp.style.color : t.querySelector('.mut') ? '#9aa3b1' : '#fff' }; }).filter(l => l.text.trim()) : [];
        const bCol = (() => { const b = fhudT.querySelector('b'); return b ? getComputedStyle(b).color : '#33d1ff'; })();
        // v1.86 (Wayne, 21-Dec-2026): the readout's text shrinks (to 15–22 px at 1080p) so it is no wider than the inset map under it,
        // and box and map share one width: the map keeps its on-screen share of the frame, capped at a third of the frame's height
        let mw = 0, mh = 0; const mOn = !fhud.hidden && mini.width && !mini.hidden && mini.style.visibility !== 'hidden', mr0 = mOn ? mini.getBoundingClientRect() : null;
        if (mOn && mr0.width && mr0.height){ const s = RH / ((REC.box && REC.box.h) || box.clientHeight || RH); mw = mr0.width * s; mh = mr0.height * s; const f = Math.min(1, RH * .32 / mh, RW * .3 / mw); mw *= f; mh *= f; }
        let fs = 22 * k; cx.font = `600 ${fs}px "IBM Plex Mono", monospace`; const tw0 = Math.max(...L.map(l => cx.measureText(l.text).width), 0);
        if (mw && tw0 > mw - 2 * pad * .7 + 16 * k) fs = Math.max(15 * k, fs * (mw - 2 * pad * .7 + 16 * k) / tw0);
        cx.font = `600 ${fs}px "IBM Plex Mono", monospace`;
        const tw = Math.max(...L.map(l => cx.measureText(l.text).width), 0), bw = Math.max(mw ? mw + 16 * k : 320 * k, tw + 2 * pad * .7), lh = fs * 1.41, bx = RW - pad - bw, by = 40 * k + pad;
        if (mw && bw - 16 * k > mw){ const g = Math.min((bw - 16 * k) / mw, RH * .32 / mh); mw *= g; mh *= g; }   // the map fills the box's width where the height cap allows
        const bh = L.length * lh + 18 * k + (mh ? mh + 12 * k : 0);
        if (L.length || mh){ rr(bx, by, bw, bh, 14 * k); cx.fillStyle = 'rgba(10,12,16,.72)'; cx.fill();
          L.forEach((l, i) => { const y = by + 9 * k + lh * (i + .5); let x = bx + pad * .7;
            if (l.bold && l.text.startsWith(l.bold)){ cx.fillStyle = bCol; cx.fillText(l.bold, x, y); x += cx.measureText(l.bold).width; cx.fillStyle = '#fff'; cx.fillText(l.text.slice(l.bold.length), x, y); }
            else { cx.fillStyle = l.col; cx.fillText(l.text, x, y); } });
          if (mh){ const mx = bx + (bw - mw) / 2, my = by + L.length * lh + 18 * k; cx.save(); rr(mx, my, mw, mh, 9 * k); cx.fillStyle = 'rgba(8,10,14,.92)'; cx.fill(); cx.clip(); cx.drawImage(mini, mx, my, mw, mh); cx.restore(); } }
        if (!cStrip.hidden && cStrip.textContent){ cx.font = `600 ${22 * k}px "IBM Plex Sans", sans-serif`; const t = cStrip.textContent, w = Math.min(RW - 2 * pad, cx.measureText(t).width + 30 * k);
          rr((RW - w) / 2, 52 * k, w, 40 * k, 12 * k); cx.fillStyle = '#d32f2f'; cx.fill(); cx.fillStyle = '#fff';   /* v1.82: red, white text (Wayne) */ cx.textAlign = 'center'; cx.fillText(t, RW / 2, 72 * k, w - 20 * k); cx.textAlign = 'left'; }
        cx.fillStyle = 'rgba(255,255,255,.75)'; cx.font = `600 ${18 * k}px "IBM Plex Sans", sans-serif`; cx.textAlign = 'right';
        cx.fillText('GeezerGeek Pilot · ' + recApp(), RW - pad, RH - pad); cx.textAlign = 'left';
      }
      if (REC.black > 0){ cx.fillStyle = `rgba(0,0,0,${Math.min(1, REC.black).toFixed(3)})`; cx.fillRect(0, 0, RW, RH); }
    }
    // the recording's timeline: pauses with the flight (a path-conflict card, a tap), fades in at the start and out at the end, then stops
    function recStep(now){
      if (!REC.on) return; const mr = REC.mr;
      if (!REC.endT){ const want = F.play || REC.fade ? 'recording' : 'paused';
        if (mr.state === 'recording' && want === 'paused'){ mr.pause(); REC.pauseAt = now; } else if (mr.state === 'paused' && want === 'recording'){ mr.resume(); REC.pausedMs += now - REC.pauseAt; } }
      if (!REC.endT && F.t >= Math.min(F.P.T, F.P.tTD != null ? F.P.tTD + 10 : F.P.T)){ /* ends 10 s after touchdown: the rest of the rollout is trimmed */ REC.endT = now; REC.fade = { dir: 'out', t0: now, ms: 1000 }; if (mr.state === 'paused'){ mr.resume(); REC.pausedMs += now - REC.pauseAt; } }
      if (REC.fade){ const f = Math.min(1, (now - REC.fade.t0) / REC.fade.ms); REC.black = REC.fade.dir === 'out' ? f : 1 - f; if (f >= 1 && REC.fade.dir === 'in') REC.fade = null; }
      if (REC.endT && now - REC.endT > 1200) recStop();
    }
    function flyStart(armed){
      F.P = buildFlight(); if (F.P.iap) minOf(F.P.iap);   // v1.90: a shared link never opened the panel, so ask now
      if (F.P.iap){ F.P.clr = iapClear(F.P); F.P.cfl = conflicts(F.P); } F.auto = autoPlan(F.P); F.camAuto = FP.acam !== 'fixed'; F.cplan = camPlan(F.P, F.auto); XF.want = null; if (XF.cv) XF.cv.style.display = 'none'; F.cfShown = false; F.minShown = false; cfBox.hidden = true; cStrip.hidden = true; F.t = 0; F.play = true; F.on = true; F.sel = 0; F.rate = 1; SND.g = 0;
      if (!armed) sndInit();   // v1.59: armed (shared link): the sound starts in the Fly tap (§8b; iPhone stays silent for an AudioContext made outside a tap)
      if (F.model){ scene.remove(F.model); F.model.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); }
      F.model = aircraft(FP.ac); scene.add(F.model);
      ctl.hidden = true; hud.hidden = true; bar.hidden = false; fhud.hidden = false; bar.innerHTML = barHtml();
      my.flying = true; box.classList.add('flying'); overlays(); setCam(F.camAuto ? camAt(0) : (F.cam || 'chase')); syncBar(); F.last = performance.now(); window.dispatchEvent(new Event('resize'));
      if (FP.rec === 'on' && !armed) recStart();   // v1.81
      if (my.detStart) my.detStart();   // v1.88: moving sharp patch and its prefetch
    }
    function flyEnd(){
      if (F.armed) disarm();
      if (!F.on) return; if (my.detEnd) my.detEnd(); if (REC.on) recStop(); XF.want = null; if (XF.cv) XF.cv.style.display = 'none'; F.on = false; F.play = false; my.flying = false; box.classList.remove('flying'); overlays(); sndOff();
      if (F.model){ scene.remove(F.model); F.model.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose(); }); F.model = null; }
      bar.hidden = true; fhud.hidden = true; pit.hidden = true; ctl.hidden = false; hud.hidden = false; cfBox.hidden = true; cStrip.hidden = true;
      if (F.pfd) F.pfd.show(false); box.classList.remove('pfd'); fhud.style.bottom = '';
      controls.enabled = true; controls.autoRotate = false; controls.minDistance = 40; camera.fov = 50; camera.near = 1; camera.updateProjectionMatrix(); fly(current);
    }
    // the aircraft's state at time F.t, interpolated between samples
    function state(){
      const P = F.P.P, t = Math.max(0, Math.min(F.P.T, F.t)); let lo = 0, hi = P.length - 1;
      while (hi - lo > 1){ const m = (lo + hi) >> 1; if (P[m].t <= t) lo = m; else hi = m; }
      const a = P[lo], b = P[hi], f = b.t > a.t ? (t - a.t) / (b.t - a.t) : 0, l = (k) => a[k] + (b[k] - a[k]) * f;
      return { x: l('x'), z: l('z'), alt: l('alt'), y: Y(l('alt')) + LIFT, h: l('h'), bank: l('bank'), pitch: l('pitch'), v: l('v'), vs: l('vs'), toThr: l('toThr'), gnd: l('gnd'), ph: (f < .5 ? a : b).ph || 'final', s: l('s'), gam: l('gam'), br: l('br') };
    }
    const tmpQ = new THREE.Quaternion(), tmpE = new THREE.Euler(0, 0, 0, 'YXZ'), V3 = (x, y, z) => new THREE.Vector3(x, y, z);
    function flyStep(now){
      const dt = Math.min(.1, (now - F.last) / 1000); F.last = now;
      { const tgt = F.sel || autoRate(F.t); if (F.drag || !F.rate) F.rate = tgt; else F.rate += (tgt - F.rate) * (1 - Math.exp(-dt / .45)); }   // v1.48: eases between speeds
      if (F.armed && F.play) disarm();   // v1.58: any way of starting (▶, a tap on the view, Space) clears the shared-link start card
      const t0c = F.t;
      if (F.play && !F.drag){ F.t += dt * F.rate; if (F.t >= F.P.T){ F.t = F.P.T; F.play = false; } }
      // v1.75 (Wayne): the first red path conflict pauses the flight once, with a note (Continue / End); from there on a reverse-amber
      // strip under the Advisory banner names it through the landing
      if (F.camAuto && F.cplan && !XF.want){ const w = camAt(F.t); if (w !== F.cam) camCut(w, !F.drag && Math.abs(F.t - t0c) < 5); }   // v1.83: Auto camera; a scrub cuts without a dissolve
      const cf1 = (F.P.cfl || []).find(c => c.red);
      if (cf1){ if (!F.cfShown && F.play && !F.drag && t0c < cf1.t && F.t >= cf1.t){ F.t = cf1.t; F.play = false; F.cfShown = true; cfShow(cf1); }
        const on = F.t >= cf1.t - .01 && cfBox.hidden; if (cStrip.hidden === on){ cStrip.hidden = !on; if (on){ cStrip.textContent = F.P.cfl.filter(c => c.red).sort((a, b) => b.depth - a.depth)[0].strip; cStrip.style.top = ((cau.hidden ? 0 : cau.offsetTop + cau.offsetHeight) + 6) + 'px'; } fitHud(); F.hudCam = F.cam; } else if (on && F.hudCam !== F.cam){ F.hudCam = F.cam; requestAnimationFrame(fitHud); } }
      { const tm = minAt(), up = !cfBox.hidden && cfBox.classList.contains('min');   // v1.90 (Wayne): one pause at DA / MDA
        if (up && (F.play || tm == null || Math.abs(F.t - tm) > .5)) cfBox.hidden = true;   // ▶ or a scrub elsewhere also clears it
        if (tm != null && !F.minShown && F.play && !F.drag && cfBox.hidden && t0c < tm && F.t >= tm){ F.t = tm; F.play = false; F.minShown = true; const s0 = state(), q = minFly(s0); if (q && q.kind) minShow(q, s0); } }
      const s = state(), m = F.model; if (my.detStep) my.detStep(s);   // v1.88: moving sharp patch
      m.position.set(s.x, s.y, s.z); m.rotation.set(s.pitch, -s.h, -s.bank);
      { // v1.32: flaps, ailerons, elevator, prop, lights, attitude display
        const U = m.userData, fd = U.flapDeg, ev = F.P.ev; let a = 0;
        for (let i = 0; i < ev.length; i++){ const e = ev[i]; if (e.t > F.t) break; const tgt = fd[e.n], t1 = Math.min(F.t, i + 1 < ev.length ? ev[i + 1].t : F.t);
          a = e.t <= .01 ? tgt : a + Math.sign(tgt - a) * Math.min(Math.abs(tgt - a), 8 * (t1 - e.t)); }   // flaps run at about 8°/s
        U.flaps.forEach(f => { f.piv.rotation.x = rad(a); });
        const da = Math.max(-.26, Math.min(.26, (s.br || 0) * .35)); U.ails.forEach(f => { f.piv.rotation.x = -f.side * da; });
        U.elev.rotation.x = -Math.max(0, Math.min(rad(14), ((s.pitch - (s.gam || 0)) - rad(2)) * 2.5));
        U.blades.rotation.z += dt * 31;
        const ms = now % 1200; U.strobes.forEach(o => { o.visible = ms < 60 || (ms > 150 && ms < 210); });
        U.land.visible = F.cam !== 'pilot' && (s.toThr <= 3 * NM || (!F.P.straight && s.ph !== 'entry' && s.ph !== 'downwind'));
        if (F.cam === 'pilot') drawPfd(s);
        sndStep(s, dt); }
      tmpE.set(s.pitch, -s.h, -s.bank, 'YXZ'); tmpQ.setFromEuler(tmpE);
      const fwd = V3(0, 0, -1).applyQuaternion(tmpQ), k = F.snap ? 1 : 1 - Math.exp(-dt * 3.5); F.snap = false;
      if (F.cam !== 'pilot'){
        // chase: the camera rides with the aircraft and turns with its heading (drag to look from another side, scroll to zoom);
        // orbit: the camera rides with the aircraft but keeps its own direction over the ground
        const p = V3(s.x, s.y, s.z); if (F.prev){ const dv = p.clone().sub(F.prev); camera.position.add(dv); controls.target.add(dv); } F.prev = p;
        if (F.cam === 'chase' && F.prevH != null){ const off = camera.position.clone().sub(controls.target).applyAxisAngle(V3(0, 1, 0), -(s.h - F.prevH)); camera.position.copy(controls.target).add(off); }
        F.prevH = s.h;
        const sway = F.cam === 'orbit' && F.camAuto; controls.autoRotate = F.cam === 'orbit' && !F.camAuto;   // Auto on/off in Orbit switches between the sway and the full circle
        if (sway && !F.swayOn) F.orbBlend = 1; F.swayOn = sway; if (F.orbSync){ F.orbBlend = 1; F.orbSync = false; }
        if (sway && !F.camDrag){   // v1.87: one full sway (center-left-center-right-center) over the Orbit shot, in screen time; ±3° per second of the shot, 15–45°
          const off = camera.position.clone().sub(controls.target), hd = Math.hypot(off.x, off.z), tail = Math.atan2(Math.cos(s.h), -Math.sin(s.h));
          let a = tail; const P = F.cplan, S = P && P.S; let k0 = -1; if (P) P.forEach((q, i) => { if (F.t >= q.t) k0 = i; });
          if (S && k0 >= 0 && P[k0].cam === 'orbit'){ const t0 = P[k0].t, t1 = k0 + 1 < P.length ? P[k0 + 1].t : F.P.T, d = Math.max(.5, S(t1) - S(t0)), f = Math.max(0, Math.min(1, (S(F.t) - S(t0)) / d));
            a = tail + rad(Math.max(15, Math.min(45, 3 * d))) * Math.sin(2 * Math.PI * f); }
          if (F.orbBlend > 0){ let cur = Math.atan2(off.z, off.x), dd = Math.atan2(Math.sin(a - cur), Math.cos(a - cur)); a = cur + dd * Math.min(1, dt * 4); F.orbBlend -= dt; }   // eases in after a drag or a jump
          off.x = hd * Math.cos(a); off.z = hd * Math.sin(a); camera.position.copy(controls.target).add(off); }
        controls.update(); const gy = Y(hAt(camera.position.x, camera.position.z)) + 4; if (camera.position.y < gy) camera.position.y = gy;
        m.scale.setScalar(Math.max(1, camera.position.distanceTo(p) / 220));
      } else if (F.cam === 'pilot'){
        m.scale.setScalar(1); const eye = V3(...m.userData.eye).applyQuaternion(tmpQ); camera.position.set(s.x + eye.x, s.y + eye.y, s.z + eye.z);
        tmpE.set(s.pitch, -s.h, -s.bank, 'YXZ'); camera.quaternion.setFromEuler(tmpE);   // v1.46: on the aircraft's own axes, so the PFD's horizon and ladder sit on the 3-D horizon
      }
      for (const d of patDash){ const dc = camera.position.distanceTo(d.position), r = Math.max(.7, Math.min(9, dc * .006)); d.scale.x = d.scale.z = r;
        if (F.P.iap) d.visible = dc > 260; }
      for (const o of iapMarks) o.visible = camera.position.distanceTo(o.userData.c || o.position) > (o.userData.c ? 350 : 600);   // v1.75: a fix marker at the camera hides   // v1.75: an instrument approach's path passes the chase camera; hide the dashes right at it
      const agl = (s.alt - s.gnd) * FT, P = F.P;
      const nf = P.iap ? (P.fx || []).find(q => q.s > s.s + 1 && q.fix) : null;   // v1.75: the next fix and its coded altitude
      const cfNear = (P.cfl || []).find(c => c.red && Math.abs(c.s - s.s) < .15 * NM);
      const mf = minFly(s);   // v1.90: DA / MDA
      const next = (mf ? `<br><span class="${mf.cls}">${esc(mf.t)}</span>` : '') + (cfNear ? `<br><span class="bad">⚠ ${esc(cfNear.short)}</span>` : '') + (nf ? `<br>→ ${esc(nf.fix)}${nf.role ? ' ' + nf.role : ''}${altTxt(nf) ? ' · ' + altTxt(nf) : ''} · ${((nf.s - s.s) / NM).toFixed(1)} NM` : '');
      const where = s.toThr > 30 ? `${(s.toThr / NM).toFixed(1)} NM ${tx('to threshold', 'al umbral')}` : tx('on the runway', 'en la pista');
      const aglCls = agl < -1 ? 'bad' : (agl < 300 && s.toThr > NM) ? 'low' : '';
      fhudT.innerHTML = `<b>RWY ${P.E.id} · ${P.name}</b> · ${s.ph === 'entry' && P.mid ? tx('crossing midfield', 'cruce a medio campo') : (PH[s.ph] || s.ph)}<br>GS ${Math.round(s.v / KT)} kt · VS ${s.vs > -20 && s.vs < 20 ? 0 : fmt(r10(s.vs))} fpm<br>${fmt(r10(s.alt * FT))}' MSL · <span class="${aglCls}">${!isFinite(agl) ? "—' AGL" : agl < -1 ? tx('TERRAIN', 'TERRENO') : fmt(r10(Math.max(0, agl))) + "' AGL"}</span><br>${where}${next}`;
      drawMini(s); syncBar();
    }
    // v1.41 (Wayne): a north-up inset map under the readout: the runway, the planned path dashed (light blue for a pattern,
    // amber for a straight-in, as in the scene), the track flown so far solid white, and the aircraft pointing along its heading
    function drawMini(s){
      const P = F.P; if (!P || mini.hidden) return;
      const port = PORTRAIT(); if (!fhudT.classList.contains('min')) P.lastW = fhudT.offsetWidth;
      const pfdOn = box.classList.contains('pfd'), L = F.pfdL;
      if (pfdOn && (!L || L.miniRoom < 64 || L.miniMaxW < 80)){ mini.style.visibility = 'hidden'; return; }   // v1.46: no room beside the PFD (short screens)
      mini.style.visibility = '';
      const dpr = Math.min(2, window.devicePixelRatio || 1), w = pfdOn ? Math.round(Math.min(150, L.miniMaxW, L.miniRoom * 1.3)) : port ? Math.round(Math.min(130, box.clientWidth * .3)) : Math.max(120, P.lastW || 0);
      if (!P.mb){ let x0 = 1e12, x1 = -1e12, z0 = 1e12, z1 = -1e12; const add = (x, z) => { x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z); };
        P.P.forEach(p => add(p.x, p.z)); add(A[0], A[1]); add(B[0], B[1]); P.mb = { x0, x1, z0, z1 }; }
      const b = P.mb, dx = Math.max(200, b.x1 - b.x0), dz = Math.max(200, b.z1 - b.z0);
      const h = pfdOn ? Math.round(Math.min(w * .9, L.miniRoom)) : port ? w : Math.round(Math.min(w * 1.0, Math.max(w * .55, w * dz / dx), box.clientHeight * .32));
      if (P.mw !== w || P.mh !== h || P.md !== dpr){ P.mw = w; P.mh = h; P.md = dpr; mini.width = w * dpr; mini.height = h * dpr; mini.style.height = h + 'px'; mini.style.width = port || pfdOn ? w + 'px' : ''; P.bg = null; }
      const pad = 16, k = Math.min((w - 2 * pad) / dx, (h - 2 * pad) / dz), cx = (b.x0 + b.x1) / 2, cz = (b.z0 + b.z1) / 2;
      P.mx = { w, h, k, cx, cz }; const X = x => w / 2 + (x - cx) * k, Z = z => h / 2 + (z - cz) * k, hue = P.iap ? '#e86bf0' : P.straight ? '#ffb000' : '#33d1ff';   // v1.75: magenta for an instrument approach
      if (!P.bg){   // the parts that don't move, drawn once per size
        const cv = document.createElement('canvas'); cv.width = mini.width; cv.height = mini.height; const c = cv.getContext('2d'); c.scale(dpr, dpr);
        c.lineCap = 'round'; c.strokeStyle = '#c8ced6'; c.lineWidth = Math.max(3, (data.widthM || 15) * k);
        c.beginPath(); c.moveTo(X(A[0]), Z(A[1])); c.lineTo(X(B[0]), Z(B[1])); c.stroke();
        c.strokeStyle = hue; c.globalAlpha = .9; c.lineWidth = 1.5; c.setLineDash([5, 4]); c.beginPath();
        P.P.forEach((p, i) => i ? c.lineTo(X(p.x), Z(p.z)) : c.moveTo(X(p.x), Z(p.z))); c.stroke(); c.setLineDash([]); c.globalAlpha = 1;
        c.font = '600 10px "IBM Plex Mono", monospace'; c.fillStyle = '#e6ebf0'; c.textAlign = 'center'; c.textBaseline = 'middle';
        ends().forEach(e => { const q = [e.T[0] - e.d[0] * 9 / k, e.T[1] - e.d[1] * 9 / k]; c.fillText(e.id, X(q[0]), Z(q[1])); });   // each end's number just off its threshold
        if (P.iap){   // v1.75 (Wayne): the approach's fixes, a magenta dot and the name beside it (to the side away from the runway)
          const mx = (A[0] + B[0]) / 2, mz = (A[1] + B[1]) / 2;
          (P.fx || []).filter(q => q.fix && !/^RW/.test(q.fix)).forEach(q => { const x = X(q.P[0]), z = Z(q.P[1]), left = q.P[0] < mx;
            c.fillStyle = '#e86bf0'; c.beginPath(); c.arc(x, z, 2.6, 0, 2 * Math.PI); c.fill();
            c.fillStyle = '#f3c6f6'; c.font = '600 9.5px "IBM Plex Mono", monospace'; c.textAlign = left ? 'right' : 'left'; c.textBaseline = 'middle';
            c.fillText(q.fix, x + (left ? -5 : 5), z); });
          c.fillStyle = '#e6ebf0'; c.font = '600 10px "IBM Plex Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; }
        c.fillStyle = '#9fb0c2'; c.textAlign = 'left'; c.fillText('N', 7, 15); c.beginPath(); c.moveTo(10, 2); c.lineTo(6, 9); c.lineTo(14, 9); c.closePath(); c.fill();
        const nm = [.25, .5, 1, 2, 5].find(n => n * NM * k >= 28) || 5, L = nm * NM * k;   // scale bar
        c.strokeStyle = '#9fb0c2'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(w - 7 - L, h - 6); c.lineTo(w - 7, h - 6); c.moveTo(w - 7 - L, h - 9); c.lineTo(w - 7 - L, h - 3); c.moveTo(w - 7, h - 9); c.lineTo(w - 7, h - 3); c.stroke();
        c.textAlign = 'right'; c.textBaseline = 'bottom'; c.fillText(nm + ' NM', w - 7, h - 10);
        P.bg = cv; }
      const c = mini.getContext('2d'); c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, mini.width, mini.height); c.drawImage(P.bg, 0, 0); c.scale(dpr, dpr);
      // flown so far: every sample up to now, then the aircraft itself
      const Q = P.P; let lo = 0, hi = Q.length - 1; while (hi - lo > 1){ const m = (lo + hi) >> 1; if (Q[m].t <= F.t) lo = m; else hi = m; }
      c.strokeStyle = '#fff'; c.lineWidth = 2.5; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(X(Q[0].x), Z(Q[0].z));
      for (let i = 1; i <= lo; i++) c.lineTo(X(Q[i].x), Z(Q[i].z)); c.lineTo(X(s.x), Z(s.z)); c.stroke();
      c.save(); c.translate(X(s.x), Z(s.z)); c.rotate(s.h);   // heading 0 = north = up; clockwise on screen
      c.beginPath(); c.moveTo(0, -8); c.lineTo(1.6, -3); c.lineTo(8, 0); c.lineTo(8, 2); c.lineTo(1.6, 1); c.lineTo(1, 5); c.lineTo(3.5, 7); c.lineTo(3.5, 8.5); c.lineTo(-3.5, 8.5); c.lineTo(-3.5, 7); c.lineTo(-1, 5); c.lineTo(-1.6, 1); c.lineTo(-8, 2); c.lineTo(-8, 0); c.lineTo(-1.6, -3); c.closePath();
      c.fillStyle = '#ffd200'; c.strokeStyle = 'rgba(0,0,0,.85)'; c.lineWidth = 1.2; c.stroke(); c.fill(); c.restore();
    }
    { let drag = null; const el = renderer.domElement;
      el.addEventListener('pointerdown', e => { if (F.on && F.cam === 'pilot' && !F.pfd){ drag = { x: e.clientX, y: e.clientY }; el.setPointerCapture(e.pointerId); } });
      el.addEventListener('pointermove', e => { if (!drag) return; const k = rad(camera.fov) / el.clientHeight;
        F.look.yaw = Math.max(-Math.PI, Math.min(Math.PI, F.look.yaw + (e.clientX - drag.x) * k)); F.look.pitch = Math.max(rad(-60), Math.min(rad(45), F.look.pitch + (e.clientY - drag.y) * k));
        drag = { x: e.clientX, y: e.clientY }; });
      const up = () => { drag = null; }; el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); }
    { // v1.25: a tap (no drag) on the view pauses or resumes the flight (Wayne)
      let t0 = null; const el = renderer.domElement;
      el.addEventListener('pointerdown', e => { t0 = F.on ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
      el.addEventListener('pointerup', e => { if (!t0 || !F.on) return; const moved = Math.hypot(e.clientX - t0.x, e.clientY - t0.y), dt = performance.now() - t0.t; t0 = null;
        if (moved < 8 && dt < 350){ if (!F.play && F.t >= F.P.T) F.t = 0; F.play = !F.play; sndInit(); syncBar(); } }); }
    // v1.41 (Wayne): Space pauses / resumes while flying, as on YouTube (not while typing in a box or with the Fly panel open;
    // the key's own press of a focused button is cancelled so it doesn't toggle twice)
    my.space = (e, up) => { if (!F.on || !panel.hidden || e.key !== ' ' || e.ctrlKey || e.metaKey || e.altKey) return false;
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && t.type !== 'range')) return false;
      e.preventDefault(); if (up || e.repeat) return true;
      if (!F.play && F.t >= F.P.T) F.t = 0; F.play = !F.play; sndInit(); syncBar(); return true; };
    my.flyPanel = openPanel; my.flyEnd = flyEnd; my.flyPanelRefresh = () => { if (!panel.hidden) panel.innerHTML = panelHtml(); };
    if (my.wantFly){ my.wantFly = false; openPanel(); }

    // ---------- v1.58 (Wayne, 14-Dec-2026): a shared approach link ----------
    // View3D.preset({ rwy, kind, entry, ac, gs }) sets the Fly panel's choices for this visit only (not saved on this device),
    // once the terrain checks are in (or after 30 s without them). If every choice still passes, the aircraft is put at the
    // start of that approach, paused, with one Fly button ("armed"): nothing plays or sounds until it's tapped. If anything
    // can't be followed as sent (runway not found, a choice the terrain checks turn down), the panel opens instead, saying what
    // changed. A redraw of the same runway while armed (late imagery, a check finishing) puts it back at the start.
    const arm = document.createElement('div'); arm.className = 'v3-arm'; arm.hidden = true; box.appendChild(arm);
    function disarm(){ F.armed = null; arm.hidden = true; }
    arm.addEventListener('click', e => { if (!e.target.closest('button.go')) return; e.stopPropagation(); disarm(); F.play = true; sndInit(); syncBar(); });
    const kindLab = k => k === 'I' ? (iapOf() ? iapOf().name + ' · ' + (FP.tr === 'VTF' ? tx('vectors to final', 'vectores a final') : FP.tr) : tx('Instrument approach', 'Aproximación por instrumentos')) : k === 'L' ? tx('Left traffic', 'Circuito por la izquierda') : k === 'R' ? tx('Right traffic', 'Circuito por la derecha') : tx(`${k} NM straight-in`, `Directa desde ${k} NM`);
    my.applyPre = () => {
      if (!PRE || !my.alive || !my.flyPanel) return;
      const late = PRE.late, ready = data.gate && data.gate.ready;
      if (!ready && !late) return;
      const p = PRE; PRE = null; clearTimeout(preTimer); F.req = p;
      const E = ends(), notes = [], rq = String(p.rwy || '').toUpperCase();
      const want = { rw: E.findIndex(x => String(x.id).toUpperCase() === rq), kind: KINDS.includes(p.kind) || p.kind === 'I' ? p.kind : null,
        entry: p.entry === 'mid' ? 'mid' : '45', ac: p.ac === 'high' ? 'high' : 'low', gs: [75, 100, 125].concat(GSI).includes(+p.gs) ? +p.gs : 90 };
      if (want.rw < 0) notes.push(tx(`RWY ${esc(rq)} isn't on this airport's runway now (the runway data may have changed).`, `La RWY ${esc(rq)} no está ahora en este aeropuerto (los datos de pista pueden haber cambiado).`));
      if (!want.kind) notes.push(tx('The approach in the link wasn\'t recognized.', 'No se reconoció la aproximación del enlace.'));
      FP.rw = want.rw >= 0 ? want.rw : 0; if (want.kind) FP.kind = want.kind; FP.entry = want.entry; FP.ac = want.ac; FP.gs = want.gs;   // not saveFP(): this visit only
      if (want.kind === 'I'){ FP.iap = String(p.iap || ''); FP.tr = String(p.tr || ''); }   // v1.75
      fixChoice();
      if (want.kind === 'I' && FP.kind === 'I' && FP.iap !== String(p.iap || '') && !((iapOf() || {}).alias || []).includes(String(p.iap || ''))) notes.push(tx(`${esc(p.iap || 'The approach')} isn't in the current FAA data for RWY ${esc(E[FP.rw].id)}; ${esc(iapOf().name)} is set instead.`, `${esc(p.iap || 'La aproximación')} no está en los datos vigentes de la FAA para la RWY ${esc(E[FP.rw].id)}; se puso ${esc(iapOf().name)}.`));
      else if (want.kind === 'I' && FP.kind === 'I' && FP.tr !== String(p.tr || '')) notes.push(tx(`The start ${esc(p.tr || '')} can't be flown here; ${FP.tr === 'VTF' ? 'vectors to final' : esc(FP.tr)} is set instead.`, `El inicio ${esc(p.tr || '')} no se puede volar aquí; se puso ${FP.tr === 'VTF' ? 'vectores a final' : esc(FP.tr)}.`));
      if (want.rw >= 0 && FP.rw !== want.rw) notes.push(tx(`RWY ${esc(E[want.rw].id)} isn't offered: it doesn't pass the terrain checks.`, `No se ofrece la RWY ${esc(E[want.rw].id)}: no pasa la revisión de terreno.`));
      else if (want.kind && FP.kind !== want.kind){ const w = whyNot(FP.rw, want.kind); notes.push(tx(`${kindLab(want.kind)} isn't offered on RWY ${esc(E[FP.rw].id)}`, `No se ofrece ${kindLab(want.kind).toLowerCase()} en la RWY ${esc(E[FP.rw].id)}`) + (w ? ': ' + w : '') + '.'); }
      else if (/^[LR]$/.test(FP.kind) && FP.entry !== want.entry) notes.push(tx('The midfield crossing isn\'t offered here; the 45° entry is set instead.', 'Aquí no se ofrece el cruce a medio campo; se puso la entrada a 45°.'));
      if (!ready) notes.push(tx('The terrain checks hadn\'t finished loading, so the choices may still change.', 'La revisión de terreno no terminó de cargar, así que las opciones aún pueden cambiar.'));
      const anyOk = E.some((x, i) => rwOk(i));
      if (notes.length && anyOk && (FP.rw !== want.rw || FP.kind !== want.kind)) notes.push(tx(`Set instead: RWY ${esc(E[FP.rw].id)}, ${kindLab(FP.kind).toLowerCase()}. Pick another below, or tap Fly.`, `Se puso en su lugar: RWY ${esc(E[FP.rw].id)}, ${kindLab(FP.kind).toLowerCase()}. Elige otra abajo o toca Volar.`));
      if (notes.length || !anyOk){
        F.note = [`<b>${tx('Shared approach', 'Aproximación compartida')}:</b> ` + (notes.length ? notes[0] : '')].concat(notes.slice(1));
        if (!notes.length) F.note = null;
        openPanel(); return;
      }
      F.note = null; panel.hidden = true;
      flyStart(true); F.play = false; F.armed = p; F.t = 0; syncBar();
      const e = E[FP.rw], sum = [`RWY ${esc(e.id)}`, kindLab(FP.kind) + (/^[LR]$/.test(FP.kind) ? ' · ' + (FP.entry === 'mid' ? tx('cross midfield', 'cruce a medio campo') : tx('45° to downwind', '45° a favor del viento')) : ''),
        FP.ac === 'high' ? tx('High-wing', 'Ala alta') : tx('Low-wing', 'Ala baja'), FP.gs + ' kt'].join(' · ');
      arm.innerHTML = `<div class="v3-arm-box"><div class="v3-arm-t">${tx('Shared approach', 'Aproximación compartida')}</div><div class="v3-arm-s">${sum}</div>
        <button type="button" class="go">► ${tx('Fly', 'Volar')}</button><div class="v3-arm-a">${tx('<b>Advisory only:</b> not for navigation or training.', '<b>Solo orientativa:</b> no para navegación ni entrenamiento.')}</div></div>`;
      arm.hidden = false;
    };
    { const upd0 = my.update;
      my.update = d => { const re = F.on && F.armed ? F.armed : null; upd0(d); if (re && !PRE) preset(re); else my.applyPre(); }; }
    my.armedReq = () => (F.on && F.armed) || (F.note && !panel.hidden) ? F.req : null;   // close() hands it on when the scene is rebuilt (e.g. the FAA's runway ends arrive)
    my.applyPre();

    let raf = 0;
    // ---------- v1.88 (Wayne, 21-Dec-2026; from Fly the Route v1.18–v1.42): moving sharp patch ----------
    // Outside the sharp rings and squares around the field, the ground was the base ring's zoom 12 (~30 m a pixel), soft on instrument
    // approaches' initial legs and long finals. While flying, a square of sharp imagery rides just ahead of the aircraft along the
    // path: zoom 15 below 2,500 ft AGL (4 NM across; 8 NM on computers), zoom 14 to 6,000 ft, 13 above; terrain two zooms coarser.
    // Its outer 15% fades into the base ring; it is not drawn over the field's own sharper rings and squares; it is built over
    // several frames (phones: at most 1,536 px). The tiles it will need along the path are prefetched into the browser's cache when
    // the flight starts (phones: the next 15 NM, 2 at a time), and the prefetch follows a jump.
    const DETK = PHONE ? 1 : 2, detHS = z => 2 * NM * 2 ** (15 - z) * DETK, DET = { cur: null, busy: false };
    const SKIP = { value: Array.from({ length: 40 }, () => new THREE.Vector4(1, 1, -1, -1)) };   // the field's sharper rings and squares: the patch isn't drawn there
    const skipSh = sh => { sh.uniforms.uSkip = SKIP;
      sh.vertexShader = 'varying vec2 vSKxz;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vSKxz = position.xz;');
      sh.fragmentShader = 'uniform vec4 uSkip[40];\nvarying vec2 vSKxz;\n' + sh.fragmentShader.replace('void main() {', 'void main() {\n for (int q = 0; q < 40; q++) if (vSKxz.x > uSkip[q].x && vSKxz.x < uSkip[q].z && vSKxz.y > uSkip[q].y && vSKxz.y < uSkip[q].w) discard;'); };
    const skipSync = () => { const L = []; rings.slice(BI + 1).forEach(r => { const o = r.off || [0, 0]; L.push([o[0] - r.half + r.cell, o[1] - r.half + r.cell, o[0] + r.half - r.cell, o[1] + r.half - r.cell]); });
      for (let i = 0; i < 40; i++){ const q = L[i]; if (q) SKIP.value[i].set(q[0], q[1], q[2], q[3]); else SKIP.value[i].set(1, 1, -1, -1); } };
    const zFor = p => { const agl = (p.alt - p.gnd) * FT; return agl < 2500 ? 15 : agl < 6000 ? 14 : 13; };
    const atS = sv => { const P = F.P.P; let lo = 0, hi = P.length - 1; while (hi - lo > 1){ const m = (lo + hi) >> 1; if (P[m].s <= sv) lo = m; else hi = m; } return P[lo]; };
    const bbOf = (cx, cz, HS) => { const L = [toLL(cx - HS, cz - HS), toLL(cx + HS, cz - HS), toLL(cx - HS, cz + HS), toLL(cx + HS, cz + HS)];
      return { n: Math.max(...L.map(q => q[0])), s: Math.min(...L.map(q => q[0])), w: Math.min(...L.map(q => q[1])), e: Math.max(...L.map(q => q[1])) }; };
    const tileList = (bb, z) => { const [x0, y0] = merc(bb.n, bb.w, z), [x1, y1] = merc(bb.s, bb.e, z), r = { tx0: Math.floor(x0), ty0: Math.floor(y0), tx1: Math.floor(x1), ty1: Math.floor(y1), list: [] };
      for (let y = r.ty0; y <= r.ty1; y++) for (let x = r.tx0; x <= r.tx1; x++) r.list.push([x, y]); return r; };
    const inField = (cx, cz, HS) => Math.max(Math.abs(cx), Math.abs(cz)) + HS <= RINGS[1].half;   // wholly inside the middle ring: nothing to add
    const nextFrame = () => new Promise(ok => requestAnimationFrame(() => ok()));
    async function detBuild(cx, cz, z){
      const HS = detHS(z), r = [cx - HS, cz - HS, cx + HS, cz + HS], bb = bbOf(cx, cz, HS);
      const I = tileList(bb, z), ims = await pool(I.list, 8, ([x, y]) => imageTile(z, x, y));
      if (!my.alive) return null;
      const W = (I.tx1 - I.tx0 + 1) * 256, Hh = (I.ty1 - I.ty0 + 1) * 256, K = Math.min(1, (PHONE ? 1536 : MAXPX) / Math.max(W, Hh)), cv = document.createElement('canvas');
      cv.width = Math.round(W * K); cv.height = Math.round(Hh * K); const g = cv.getContext('2d'); g.fillStyle = '#6b6252'; g.fillRect(0, 0, cv.width, cv.height);
      for (let i = 0; i < I.list.length; i++){ const [x, y] = I.list[i]; if (ims[i]) g.drawImage(ims[i], (x - I.tx0) * 256 * K, (y - I.ty0) * 256 * K, 256 * K + 1, 256 * K + 1); if (i % 8 === 7){ await nextFrame(); if (!my.alive) return null; } }
      if (PHONE) I.list.forEach(([x, y]) => IT.delete(z + '/' + x + '/' + y));
      const tz = Math.max(10, z - 2), T = tileList(bb, tz), tt = await pool(T.list, 6, ([x, y]) => terrainTile(tz, x, y)), TM = {};
      T.list.forEach(([x, y], i) => { TM[x + '/' + y] = tt[i]; });
      const elevM = (lat, lon) => { const [fx, fy] = merc(lat, lon, tz), tx = Math.floor(fx), ty = Math.floor(fy), t = TM[tx + '/' + ty]; if (!t) return null;
        const px = (fx - tx) * t.w - .5, py = (fy - ty) * t.h - .5, i = Math.max(0, Math.min(t.w - 2, Math.floor(px))), j = Math.max(0, Math.min(t.h - 2, Math.floor(py)));
        const u = Math.max(0, Math.min(1, px - i)), v = Math.max(0, Math.min(1, py - j)), q = (a, b) => t.a[b * t.w + a];
        return q(i,j)*(1-u)*(1-v) + q(i+1,j)*u*(1-v) + q(i,j+1)*(1-u)*v + q(i+1,j+1)*u*v; };
      await nextFrame(); if (!my.alive) return null;
      const cell = (PHONE ? 45 : 30) * 2 ** (15 - z) * DETK, n = Math.ceil(2 * HS / cell) + 1, st = 2 * HS / (n - 1), BW = .12 * 2 * HS, FW = .15 * 2 * HS;
      const ps = new Float32Array(n * n * 3), pu = new Float32Array(n * n * 2), pc = new Float32Array(n * n * 4).fill(1), span = [I.tx1 - I.tx0 + 1, I.ty1 - I.ty0 + 1];
      for (let j = 0; j < n; j++) for (let i = 0; i < n; i++){
        const x = r[0] + i * st, zz = r[1] + j * st, k = j * n + i, ll = toLL(x, zz), hc = hAt(x, zz), ef = Math.min(i, n - 1 - i, j, n - 1 - j) * st;
        const w = Math.min(1, ef / BW), hf = elevM(ll[0], ll[1]), h = hf == null ? hc : hc + w * (hf - hc);
        ps[k*3] = x; ps[k*3+1] = Y(h) + .3; ps[k*3+2] = zz;
        const f = Math.min(1, ef / FW); pc[k*4+3] = f * f * (3 - 2 * f);
        const [mx, my2] = merc(ll[0], ll[1], z); pu[k*2] = (mx - I.tx0) / span[0]; pu[k*2+1] = 1 - (my2 - I.ty0) / span[1]; }
      const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(ps, 3)); geo.setAttribute('uv', new THREE.BufferAttribute(pu, 2)); geo.setAttribute('color', new THREE.BufferAttribute(pc, 4));
      { const idx = []; for (let j = 0; j < n - 1; j++) for (let i = 0; i < n - 1; i++){ const q = j * n + i; idx.push(q, q + n, q + 1, q + 1, q + n, q + n + 1); } geo.setIndex(idx); }
      geo.computeVertexNormals();
      const t = freeOnUpload(new THREE.CanvasTexture(cv)); t.anisotropy = aniso;
      const mat = new THREE.MeshLambertMaterial({ map: t, vertexColors: true, transparent: true, opacity: 0, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
      mat.onBeforeCompile = skipSh;
      const mesh = new THREE.Mesh(geo, mat); mesh.renderOrder = 1; scene.add(mesh);
      return { mesh, mat, r, c: [cx, cz], HS, z, fw: FW, cell: st, ex: EX };
    }
    const detDrop = q => { if (!q) return; scene.remove(q.mesh); q.mesh.geometry.dispose(); if (q.mat.map) q.mat.map.dispose(); q.mat.dispose(); };
    const detClear = () => { detDrop(DET.cur); DET.cur = null; PHOLE.value.set(1, 1, -1, -1); };
    function detTick(s){
      if (DET.cur && DET.cur.ex !== EX) detClear();   // the relief changed: rebuild at the new height
      if (DET.busy || !my.alive || !F.P) return;
      const z = zFor(s), HS = detHS(z), a = atS(Math.min(F.P.P[F.P.P.length - 1].s, s.s + .9 * HS)), cur = DET.cur;
      if (inField(a.x, a.z, HS)){ if (cur) detClear(); return; }
      if (cur && cur.z === z && Math.hypot(a.x - cur.c[0], a.z - cur.c[1]) < .4 * HS) return;
      if (cur && cur.z !== z && Math.hypot(a.x - cur.c[0], a.z - cur.c[1]) < .5 * HS && Math.abs((s.alt - s.gnd) * FT - (cur.z === 15 ? 2500 : 6000)) < 300) return;
      DET.busy = true; skipSync();
      detBuild(a.x, a.z, z).then(q => { if (!q){ DET.busy = false; return; }
        const t0 = performance.now(), fade = () => { if (!my.alive) return; const f = Math.min(1, (performance.now() - t0) / 600); q.mat.opacity = f;
          if (f < 1){ requestAnimationFrame(fade); return; }
          q.mat.polygonOffsetFactor = q.mat.polygonOffsetUnits = -1; q.mat.needsUpdate = true;
          const old = DET.cur; DET.cur = q; detDrop(old); const e = q.fw + q.cell; PHOLE.value.set(q.r[0] + e, q.r[1] + e, q.r[2] - e, q.r[3] - e); DET.busy = false; };
        fade(); }).catch(() => { DET.busy = false; });
    }
    const PFX = { list: null, i: 0, busy: 0, on: false, lastS: null };
    function preList(){
      const L = [], seen = new Set(), P = F.P.P, end = P[P.length - 1].s;
      for (let sv = 0; sv <= end; sv += .5 * NM){
        const p = atS(sv), z = zFor(p), HS = detHS(z), a = atS(Math.min(end, sv + .9 * HS)); if (inField(a.x, a.z, HS)) continue;
        const bb = bbOf(a.x, a.z, HS);
        tileList(bb, z).list.forEach(([x, y]) => { const k = 'i' + z + '/' + x + '/' + y; if (!seen.has(k)){ seen.add(k); L.push({ s: sv, u: `${ESRI}${z}/${y}/${x}` }); } });
        const tz = Math.max(10, z - 2); tileList(bb, tz).list.forEach(([x, y]) => { const k = 't' + tz + '/' + x + '/' + y; if (!seen.has(k)){ seen.add(k); L.push({ s: sv, u: `.netlify/functions/terrain?z=${tz}&x=${x}&y=${y}` }); } });
      }
      return L;
    }
    function preTick(sNow){
      if (!PFX.on || !PFX.list) return;
      if (PFX.lastS != null && Math.abs(sNow - PFX.lastS) > NM){ let k = PFX.list.findIndex(it => it.s >= sNow - .5 * NM); if (k < 0) k = PFX.list.length; if (k > PFX.i || sNow < PFX.lastS) PFX.i = k; }
      PFX.lastS = sNow; const ahead = PHONE ? 15 * NM : Infinity;
      while (PFX.busy < (PHONE ? 2 : 6) && PFX.i < PFX.list.length){
        const it = PFX.list[PFX.i]; if (it.s < sNow - 2 * NM){ PFX.i++; continue; } if (it.s > sNow + ahead) break;
        PFX.i++; PFX.busy++; fetch(it.u, { mode: 'cors', credentials: 'omit' }).then(r => r.ok ? r.blob() : null).catch(() => {}).finally(() => { PFX.busy--; });
      }
    }
    my.detStart = () => { detClear(); PFX.list = preList(); PFX.i = 0; PFX.busy = 0; PFX.lastS = null; PFX.on = !/[?&]pre=0\b/.test(location.search); };
    my.detEnd = () => { PFX.on = false; detClear(); };
    my.detStep = s => { preTick(s.s); detTick(s); };
    const loop = (now) => { if (!my.alive) return;
      if (F.on) flyStep(now || performance.now());
      else { controls.update(); const g = Y(hAt(camera.position.x, camera.position.z)) + 8; if (camera.position.y < g) camera.position.y = g; }   // never under the ground
      if (far) far.visible = Math.hypot(camera.position.x - mid[0], camera.position.z - mid[1]) > 2000;
      if (obs3d) obs3d.tick(camera, now || performance.now());   // v1.60: strobes, turning blades, distance symbols
      fitLabels(camera, renderer.domElement.clientHeight);   // v1.67
      if (obs3d && !LABELS_ON) obs3d.group.children.forEach(c => { if (c.isSprite && c.renderOrder === 10) c.visible = false; });   // v1.65: Labels off hides the distance symbols too
      hud.textContent = `${tx('eye', 'ojo')} ${fmt(camera.position.y / EX * FT)}' MSL${sharp}`;
      { const dir = new THREE.Vector3(); camera.getWorldDirection(dir); north.style.transform = `rotate(${(-Math.atan2(dir.x, -dir.z)) * 180 / Math.PI}deg)`; }
      renderer.render(scene, camera);
      if (F.on) xfAfterRender(now || performance.now());   // v1.83: Auto camera's dissolve
      if (REC.on){ const n = now || performance.now(); recStep(n); if (REC.on) recFrame(); }   // v1.81
      raf = requestAnimationFrame(loop); };
    loop();
    // v1.57 (Wayne): switching airports mid-flight left the old engine running alongside the new one; closing the view now stops its sound
    my.dispose = () => { try { if (SND.ctx){ SND.ctx.close(); SND.ctx = null; } } catch (e){} cancelAnimationFrame(raf); ro.disconnect(); controls.dispose(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material){ if (o.material.map) o.material.map.dispose(); o.material.dispose(); } }); freeRenderer(renderer); };

    // v1.77 (Wayne, KSMX RWY 30: sharp and blurry squares on an instrument final): each instrument approach's own final, out to
    // about 6.5 NM from the field, also gets the sharp squares (z16 imagery, z15 on phones), on a fixed grid so they tile without
    // overlapping; squares already there (the extended centerlines) are kept and not doubled. At most 10 more per airport.
    my.sq = []; my.sqIap = false;
    my.iapPatches = async () => {
      if (my.sqIap || !(data.iaps || []).length || !rings[BI]) return; my.sqIap = true;
      // one grid of squares (14 base cells each, so their holes in the base ring are exact) covering every point within 0.3 NM of the
      // extended centerlines (2 to 5.6 NM out, as before) and of each instrument final (out to 12 km from the field): they tile, so a
      // diagonal course has no gaps; nearest first, at most 22
      const R0 = rings[BI], h7 = 7 * R0.cell, G = 2 * h7, gc = v => Math.round((v + R0.half - h7) / G) * G - R0.half + h7, want = new Map();
      const add = (x, z) => { const dm = Math.hypot(x - mid[0], z - mid[1]); if (dm > 12500) return; const c = [gc(x), gc(z)];
        if (Math.max(Math.abs(c[0] - mid[0]), Math.abs(c[1] - mid[1])) + h7 <= RINGS[1].half) return;   // inside the middle ring
        const key = c.join(','); if (!want.has(key) || want.get(key).dm > dm) want.set(key, { c, dm }); };
      const line = (P, Q) => { const L = Math.hypot(Q[0] - P[0], Q[1] - P[1]), n = Math.max(1, Math.ceil(L / 150)), u = [(Q[0] - P[0]) / (L || 1), (Q[1] - P[1]) / (L || 1)];
        for (let k = 0; k <= n; k++){ const x = P[0] + (Q[0] - P[0]) * k / n, z = P[1] + (Q[1] - P[1]) * k / n; for (const w of [-550, 0, 550]) add(x - u[1] * w, z + u[0] * w); } };
      const out = RINGS[1].half + 4 * h7;
      line([mid[0] - ux * RINGS[1].half, mid[1] - uz * RINGS[1].half], [mid[0] - ux * out, mid[1] - uz * out]);
      line([mid[0] + ux * RINGS[1].half, mid[1] + uz * RINGS[1].half], [mid[0] + ux * out, mid[1] + uz * out]);
      (data.iaps || []).forEach(a => { const P = (a.vtf || []).map(q => toXZ([q.lat, q.lon])); for (let i = 1; i < P.length; i++) line(P[i - 1], P[i]); });
      const list = [...want.values()].filter(w => !my.sq.some(o => Math.max(Math.abs(o[0] - w.c[0]), Math.abs(o[1] - w.c[1])) < G - 1)).sort((a, b) => a.dm - b.dm).slice(0, 22);
      for (const w of list){ if (!my.alive) return;
        const spec = { half: h7, N: 151, tz: 14, iz: PHONE ? 15 : 16, lift: .9, off: w.c };
        try { const L = await loadRing(toLL(w.c[0], w.c[1]), spec); if (!my.alive) return; addRing(spec, L); my.sq.push(w.c); if (my.sq.length % 4 === 0) overlays(); } catch (e){}   // overlays every 4 squares (it redraws a lot)
      }
      overlays();
      if (my.reclear) my.reclear();
    };
    // the two inner rings, after the first picture is up
    (async () => {
      for (let i = 1; i < RINGS.length; i++){
        const spec = { ...RINGS[i], iz: RINGS[i].iz || Math.max(15, Math.min(18, data.satZ || 18)) };
        sharp = tx(' · sharpening…', ' · afinando…');
        try { const L = await loadRing(C, spec); if (!my.alive) return; addRing(spec, L); overlays(); }   // the camera stays where the pilot put it
        catch (e){ break; }   // keep what's loaded
      }
      // v1.68 (14-Dec-2026, Wayne: on short final the ground under the aircraft was much blurrier than abeam the threshold): the inner
      // ring (±580 m, up to z18) is centered on the field and stops near the thresholds, so the last mile of each final sat on the middle
      // ring's z15 (~4 m a pixel). Each final now gets two 900 m squares from its threshold out to about 1 NM: z17 imagery (~1 m a pixel)
      // on z14 terrain, cut exactly into the middle ring's 30 m grid (lifted 0.9 m, under the inner ring's 1.2 m where they overlap).
      if (rings[BI + 1] && !rings[BI + 1].off){ const R1 = rings[BI + 1], h15 = 15 * R1.cell, snap1 = v => Math.round((v + R1.half) / R1.cell) * R1.cell - R1.half;
        const fz = Math.max(16, Math.min(17, data.satZ || 17));
        for (const [T, d] of [[A, [-ux, -uz]], [B, [ux, uz]]]) for (const k of [0, 1]){
          if (!my.alive) return;
          const c = [T[0] + d[0] * (h15 + k * 2 * h15), T[1] + d[1] * (h15 + k * 2 * h15)], off = [snap1(c[0]), snap1(c[1])];
          if (Math.max(Math.abs(off[0]), Math.abs(off[1])) + h15 > R1.half - 2 * R1.cell) continue;   // stays inside the middle ring
          const spec = { half: h15, N: 113, tz: 14, iz: fz, lift: .9, off, cut: 1 };
          try { const L = await loadRing(toLL(off[0], off[1]), spec); if (!my.alive) return; addRing(spec, L); overlays(); }
          catch (e){}
        }
      }
      // v1.26 (Wayne, ALA): the finals beyond the middle ring (2.1 NM) out to about 5.2 NM get finer detail (z16 imagery, about 2 m/pixel;
      // z14 terrain): two 3 km squares along each extended centerline, so a flown 3 or 5 NM final isn't over the 33 m/pixel base ring
      // Each square is 7 base-ring cells either side of a base-ring grid node, so the hole it cuts in the base ring is exact; the first
      // starts where the middle ring (3.9 km from the runway midpoint) ends.
      const R0 = rings[BI], h7 = 7 * R0.cell, snap = v => Math.round((v + R0.half) / R0.cell) * R0.cell - R0.half;
      if (!(data.iaps || []).length) for (const d of [[-ux, -uz], [ux, uz]]) for (const k of [0, 1]){   // v1.77: with instrument approaches, my.iapPatches lays these too, on its grid
        if (!my.alive) return;
        const dm = RINGS[1].half + h7 + k * 2 * h7, off = [snap(mid[0] + d[0] * dm), snap(mid[1] + d[1] * dm)], spec = { half: h7, N: 151, tz: 14, iz: 16, lift: .9, off };
        try { const L = await loadRing(toLL(off[0], off[1]), spec); if (!my.alive) return; addRing(spec, L); overlays(); my.sq.push(off); }
        catch (e){}
      }
      await my.iapPatches();
      sharp = '';
      // v1.75 (Wayne, iPhone: the card said 0 ft where the panel said 90): the finer terrain is in now, so an instrument approach being
      // flown gets its ground heights, clearances, conflicts and scrub-bar ticks again; the Fly panel's numbers are rebuilt on opening
      if (my.alive && my.reclear) my.reclear();
      if (my.alive) my.terrDone = true;
    })();
  }

  function close(keepBig){ if (!keepBig && big3 && S) setBig3(S.box, false); if (!S) return;
    if (keepBig && !PRE && S.armedReq){ const r = S.armedReq(); if (r) preset(r, true); }   // v1.58: a rebuild (not a close) keeps a shared approach armed
    S.alive = false; try { S.dispose && S.dispose(); } catch(e){} S.box.innerHTML = ''; S = null; }
  // v1.25: open the Fly the approach panel (after open() has built the scene, or as soon as it does)
  function flyPanel(){ if (S && S.flyPanel) S.flyPanel(); else if (S) S.wantFly = true; }
  // v1.58: a shared approach (see applyPre) and the page's share function
  function preset(p, later){ clearTimeout(preTimer); PRE = p ? { ...p, late: false } : null;
    if (PRE) preTimer = setTimeout(() => { if (PRE){ PRE.late = true; if (S && S.applyPre) S.applyPre(); } }, 30000);
    if (PRE && !later && S && S.applyPre) S.applyPre(); }   // later: the scene is being rebuilt; the new one applies it
  function setShare(fn){ shareFn = typeof fn === 'function' ? fn : null; }
  window.View3D = { open, close, flyPanel, preset, setShare };
})();
