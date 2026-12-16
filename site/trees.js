/* GeezerGeek Pilot — simple 3-D trees and bushes (site/trees.js), window.GGP_TREES.
   v0.8 (16-Dec-2026, Wayne, Punta Chivato: trees in the water): any pixel with blue above red is water; build(opt.seaMin) drops spots
         at sea level on the final terrain. Apps raise their computer caps (2.5×) and plant on a finer grid there; phones unchanged.
   v0.7 (15-Dec-2026, MMLT had pines): 'warm' region for latitudes 23.5–35° below 1,400 m: broadleaf with some palms.
   v0.6 (15-Dec-2026, MMLT: a desert carpeted with 16,000 plants): stricter green test (green clearly above red, or a dark green canopy);
         arid areas (under 8% clearly green) keep about a third of their plants.
   v0.5 (15-Dec-2026): sample() also reports greenFrac / arid, so an app without a region can pick desert scrub ('north').
   v0.4 (15-Dec-2026): unlit cards (lit double-sided cards went black on their back faces).
   v0.3 (15-Dec-2026): bush picture fills its card; colours blended with a foliage base (near trees were black).
   v0.2 (15-Dec-2026, 0Q5: bushes on the sea): blue-dominant pixels skipped as water.
   v0.1 (15-Dec-2026, Wayne, prototype on a preview): trees planted where the satellite imagery looks like vegetation.
   Copy unchanged between apps once adopted; never edit a copy in place.

   sample(canvas, tiles, zoom, opt): reads the imagery mosaic the 3-D view already has (before the view frees it) and returns tree
     spots { x, z, kind: 'tree' | 'bush', h, col } in the view's metres. opt: { toXZ, keep(x, z) → bool, cap, cell (m) }.
     A pixel counts as vegetation when it is clearly greener than red and blue, or dark with green at least equal to red
     (canopy and its shadow); darker, greener pixels make trees, paler ones bushes. Water, bare soil, roofs and pavement are not
     green, so they stay bare. Deterministic (no Math.random), so the same airport always gets the same trees.
   build(THREE, spots, { hAt, Y, lift }): two instanced meshes (trees, bushes), each two crossed cards with a drawn tree picture,
     hard-edged (alphaTest, no blending) to keep iPhones fast, tinted per tree with the imagery colour under it. Heights are true size.
   Regions (opt.region in build): the same keys as Mexican Airstrips' X-Plane vegetation presets (veg.js autoPreset: AFAC state,
     1,400 m and up = highlands) — baja (desert scrub, no trees), north (scrub, small dry-country trees), tropdry (broadleaf with
     some palms), humid (taller broadleaf, palms), high (pines with some broadleaf); outside Mexico regionFor(lat, elevM): highlands
     from 1,400 m, tropdry inside the tropics, warm to 35°, else temperate (broadleaf with some conifers).
   A picture aid only: trees are not obstacles here. */
(function(){
  const VERSION = '0.8';
  const hash = (a, b) => { let h = (Math.imul(a | 0, 73856093) ^ Math.imul(b | 0, 19349663)) >>> 0; h = Math.imul(h ^ (h >>> 13), 1274126177) >>> 0; return (h % 100003) / 100003; };

  function sample(cv, I, z, opt){
    const { toXZ, keep } = opt, cap = opt.cap || 12000, cell = opt.cell || 7;
    const n = 2 ** z, Kx = cv.width / ((I.tx1 - I.tx0 + 1) * 256), Ky = cv.height / ((I.ty1 - I.ty0 + 1) * 256);
    const ll = (px, py) => { const fx = I.tx0 + px / (256 * Kx), fy = I.ty0 + py / (256 * Ky); return [Math.atan(Math.sinh(Math.PI * (1 - 2 * fy / n))) * 180 / Math.PI, fx / n * 360 - 180]; };
    // metres per pixel at this latitude, from two neighbouring pixels
    const a = toXZ(ll(0, cv.height / 2)), b = toXZ(ll(1, cv.height / 2)), mpp = Math.hypot(b[0] - a[0], b[1] - a[1]) || 4;
    const step = Math.max(1, Math.round(cell / mpp));
    // only the part of the canvas the caller wants (opt.rect in pixels), to keep getImageData small
    const r = opt.rect || [0, 0, cv.width, cv.height];
    const x0 = Math.max(0, Math.floor(r[0])), y0 = Math.max(0, Math.floor(r[1])), w = Math.min(cv.width - x0, Math.ceil(r[2])), h = Math.min(cv.height - y0, Math.ceil(r[3]));
    if (w <= 0 || h <= 0) return [];
    let d; try { d = cv.getContext('2d').getImageData(x0, y0, w, h).data; } catch (e){ return []; }
    const out = []; let nAll = 0, nVeg = 0, nGreen = 0;
    for (let py = 0; py < h; py += step) for (let px = 0; px < w; px += step){
      const jx = Math.min(w - 1, px + Math.floor(hash(px, py) * step)), jy = Math.min(h - 1, py + Math.floor(hash(py, px + 7) * step));
      const i = (jy * w + jx) * 4, R = d[i], G = d[i + 1], B = d[i + 2], lum = .3 * R + .59 * G + .11 * B, exg = 2 * G - R - B;
      // water (sea, lakes, pools): more blue than red. v0.8 (Punta Chivato: trees on shallow teal water, e.g. 60,122,102, which the
      // v0.2 rule let through and the terrain model put 15 m above the sea): foliage, lit or shaded, almost never has blue above red
      if (B > R + 6) continue;
      // v0.6 (Loreto: desert soil and olive scrub passed as green): vegetation needs green clearly above red, or a dark canopy pixel
      // that is still greener than red and blue; tan soil, grey rock and olive desert scrub (green ≈ red) mostly don't pass
      const gr = G / (R + G + B + 1), green = G > R + 6 && gr > .36;
      nAll++; if (green) nGreen++;
      let s = 0;
      if (green) s = Math.min(1, (G - R - 6) / 30 + (gr - .36) * 6);
      if (lum < 80 && G >= R + 2 && G > B + 4) s = Math.max(s, Math.min(1, (80 - lum) / 45));
      if (s > 0) nVeg++;
      if (s <= 0 || hash(jx + x0, jy + y0 + 3) > s) continue;
      const p = toXZ(ll(jx + x0, jy + y0)); if (keep && !keep(p[0], p[1])) continue;
      const dark = lum < 85, kind = dark && exg > -2 ? 'tree' : 'bush', rr = hash(jx, jy + 11);
      out.push({ x: p[0], z: p[1], kind, h: kind === 'tree' ? 6 + 10 * rr * (dark ? 1 : .6) : 1.2 + 2.3 * rr, col: [R, G, B] });
    }
    let res = out;
    const greenFrac = nAll ? nGreen / nAll : 0;
    if (greenFrac < .08) res = res.filter((t, i) => hash(i, 17) < .35);   // arid: sparse scrub, not a carpet
    if (res.length > cap){ const k = cap / res.length; res = res.filter((t, i) => hash(i, 5) < k); }
    // v0.5: how green the land is — little clear green = arid (desert scrub look when no region is given)
    res.greenFrac = greenFrac; res.vegFrac = nAll ? nVeg / nAll : 0; res.arid = greenFrac < .08;
    return res;
  }

  // outside Mexico (no AFAC state): by field elevation and latitude
  const regionFor = (lat, elevM) => elevM != null && elevM >= 1400 ? 'high' : Math.abs(lat) < 23.5 ? 'tropdry' : Math.abs(lat) < 35 ? 'warm' : 'temperate';
  // per region: share of trees drawn as conifer / palm (the rest broadleaf), tree height scale, and whether trees become scrub
  const REG = { baja: { scrub: true, hs: .35 }, north: { hs: .55, con: .1 }, tropdry: { palm: .25, hs: .85 }, humid: { palm: .3, hs: 1.15 },
    high: { con: .7, hs: 1.1 }, warm: { palm: .15, hs: .8 }, temperate: { con: .25, hs: 1 } };   // v0.7: warm = subtropical lowlands (no pines)

  const TEX = new WeakMap();
  function textures(THREE){
    if (TEX.has(THREE)) return TEX.get(THREE);
    const mk = draw => { const c = document.createElement('canvas'); c.width = 64; c.height = 128; const x = c.getContext('2d'); draw(x); const t = new THREE.CanvasTexture(c); t.anisotropy = 2; return t; };
    const blob = (x, cx, cy, r, shade) => { const g = x.createRadialGradient(cx - r * .35, cy - r * .4, r * .1, cx, cy, r); g.addColorStop(0, `rgb(${235 * shade | 0},${240 * shade | 0},${225 * shade | 0})`); g.addColorStop(1, `rgb(${150 * shade | 0},${160 * shade | 0},${145 * shade | 0})`); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fill(); };
    const T = {
      // a broad tree: trunk, then a crown of overlapping lit blobs (light greys, tinted per tree by the imagery colour)
      tree: mk(x => { x.fillStyle = '#6b5440'; x.fillRect(29, 78, 6, 50);
        [[32, 58, 22, .85], [20, 66, 14, .8], [44, 66, 14, .8], [26, 40, 16, .95], [40, 42, 15, .92], [32, 26, 13, 1]].forEach(([cx, cy, r, s]) => blob(x, cx, cy, r, s)); }),
      // a conifer: narrow cone of stacked tiers
      conifer: mk(x => { x.fillStyle = '#5e4a38'; x.fillRect(30, 104, 4, 24);
        for (let k = 0; k < 6; k++){ const y = 108 - k * 17, hw = 24 - k * 3.6, s = .8 + k * .04; x.fillStyle = `rgb(${200 * s | 0},${212 * s | 0},${196 * s | 0})`; x.beginPath(); x.moveTo(32 - hw, y); x.lineTo(32 + hw, y); x.lineTo(32, y - 30); x.closePath(); x.fill(); } }),
      // a palm: thin curved trunk and a crown of fronds
      palm: mk(x => { x.strokeStyle = '#8a7356'; x.lineWidth = 4; x.beginPath(); x.moveTo(30, 128); x.quadraticCurveTo(36, 80, 32, 34); x.stroke();
        x.strokeStyle = '#d8e2cc'; x.lineWidth = 5; x.lineCap = 'round'; [[-26, 14], [26, 12], [-18, -8], [20, -10], [-30, 26], [30, 28], [0, -16]].forEach(([dx, dy]) => { x.beginPath(); x.moveTo(32, 34); x.quadraticCurveTo(32 + dx * .6, 22 + dy * .3, 32 + dx, 34 + dy); x.stroke(); }); }),
      // a low bush: wide, ground-hugging blobs
      // v0.3: fills the whole card (v0.2's bush sat in the bottom third, so it read as a thin dark sliver)
      bush: mk(x => { [[18, 92, 26, .85], [46, 92, 26, .85], [32, 66, 30, 1], [12, 112, 16, .8], [52, 112, 16, .8], [32, 104, 26, .9]].forEach(([cx, cy, r, s]) => blob(x, cx, cy, r, s)); }),
    };
    TEX.set(THREE, T); return T;
  }
  // two crossed unit cards, base at y = 0, up to y = 1; normals point up so both faces light like foliage, not like walls
  function cards(THREE){
    const P = [], U = [], N = [], I = [];
    for (const [cx, cz] of [[1, 0], [0, 1]]){ const b = P.length / 3;
      P.push(-.5 * cx, 0, -.5 * cz, .5 * cx, 0, .5 * cz, .5 * cx, 1, .5 * cz, -.5 * cx, 1, -.5 * cz); U.push(0, 0, 1, 0, 1, 1, 0, 1);
      for (let k = 0; k < 4; k++) N.push(0, 1, 0); I.push(b, b + 1, b + 2, b, b + 2, b + 3); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
  }

  function build(THREE, spots, opt){
    const { hAt } = opt, Y = opt.Y || (h => h), lift = opt.lift || 0, T = textures(THREE), group = new THREE.Group(), mats = [], geos = [];
    const R = REG[opt.region] || REG.temperate;
    // the region decides each spot's look and height; the imagery already decided where and tree vs bush
    // v0.8: sea level checked again on the final terrain (the spots were placed on a coarser ring), when the app asks (opt.seaMin, m)
    if (opt.seaMin != null) spots = spots.filter(s => hAt(s.x, s.z) >= opt.seaMin);
    const looks = spots.map((s, i) => { let k = s.kind, h = s.h;
      if (k === 'tree'){ if (R.scrub){ k = 'bush'; h = 1.5 + 2.5 * hash(i, 9); } else { h *= R.hs; const r = hash(i, 13); k = r < (R.con || 0) ? 'conifer' : r < (R.con || 0) + (R.palm || 0) ? 'palm' : 'tree'; if (k === 'conifer') h *= 1.25; if (k === 'palm') h = Math.max(7, h); } }
      return { s, k, h }; });
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0), pos = new THREE.Vector3(), scl = new THREE.Vector3(), col = new THREE.Color();
    for (const kind of ['tree', 'conifer', 'palm', 'bush']){
      const L = looks.filter(l => l.k === kind); if (!L.length) continue;
      const g = cards(THREE); geos.push(g);
      const mat = new THREE.MeshBasicMaterial({ map: T[kind], alphaTest: .5, side: THREE.DoubleSide }); mats.push(mat);   // v0.4: unlit (a double-sided lit card goes black on its back face; also cheaper on phones)
      const im = new THREE.InstancedMesh(g, mat, L.length);
      L.forEach(({ s, h }, i) => { const w = kind === 'bush' ? h * (1.6 + .6 * hash(i, 2)) : kind === 'conifer' ? h * (.4 + .12 * hash(i, 1)) : kind === 'palm' ? h * .55 : h * (.55 + .25 * hash(i, 1));
        q.setFromAxisAngle(up, hash(i, 3) * Math.PI); pos.set(s.x, Y(hAt(s.x, s.z)) + lift - .3, s.z); scl.set(w, h, w);
        im.setMatrixAt(i, m4.compose(pos, q, scl));
        // the imagery colour under the tree, lifted so the light-grey picture comes out near it
        // v0.3: blended with a foliage base colour, so trees on dark shadow pixels don't come out black
        const base = kind === 'bush' ? [.55, .55, .4] : kind === 'conifer' ? [.3, .42, .28] : [.36, .5, .3];
        col.setRGB(...[0, 1, 2].map(c => .85 * Math.min(1, .5 * base[c] + .5 * Math.min(1, s.col[c] / 255 * 1.8 + .05)))); im.setColorAt(i, col); });
      im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true;
      im.frustumCulled = false; group.add(im);
    }
    const counts = {}; looks.forEach(l => { counts[l.k] = (counts[l.k] || 0) + 1; });
    return { group, n: spots.length, counts, dispose(){ geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); } };
  }

  window.GGP_TREES = { version: VERSION, sample, build, regionFor, REG };
})();
