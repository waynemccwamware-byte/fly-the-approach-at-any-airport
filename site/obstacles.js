/* GeezerGeek Pilot apps — shared obstacles (site/obstacles.js) v1.6, 15-Dec-2026 (Wayne)
   v1.6 (0Q5 Shelter Cove: houses drawn as office blocks): FAA buildings drawn by the shared buildings.js when loaded (house-like
         with a hip roof up to ~12 m, then apartments, then offices); scene().absorb(set) hides those the app's footprint buildings take over
   v1.5: FAA error replies retried (3 tries); load() returns addsFailed when only the Mexico file answered
   v1.4: opt.flag(o) lets the app choose which obstacles get the distance symbol and line
   v1.3: chart symbol and ground-to-top line only on thin structures 100 ft AGL or taller; fence, control tower and equipment models
   v1.2: buildings use one material per mesh (a material array broke the 3-D view's overlay rebuild: KLGA showed no obstacles);
         every lit structure keeps a steady red tip light, beside any strobes
   v1.1: thin structures widened with distance to stay ~5 px across; ground-to-top line stronger; chart symbol from ~1.2 km
   Copy this file unchanged between apps (App Conventions §3k); never edit a copy in place.

   Wayne (14-Dec-2026): "as thorough a portrayal of obstacles as possible", and each one drawn as realistically as the
   FAA's data allows, not as a generic barber pole.

   DATA. FAA Digital Obstacle File (DOF) from the FAA's ADDS open-data service (Digital_Obstacle_File), queried around a
   point through the app's own pass-through function (netlify/functions/adds.js). ADDS holds the whole DOF, US and the
   other countries the FAA covers in part (Mexico: 2,031 rows, the same count as the Daily DOF on 12-Dec-2026). ADDS is
   refreshed less often than the Daily DOF, so where an app also has the weekly Daily-DOF file (data/mx-obstacles.json,
   Mexico) the two are merged by FAA obstacle number, the newer FAA date winning; the file alone is used if ADDS fails.
   Codes (FAA DDOF ReadMe, 21-May-2026): lighting R D H M S F C W L N U; marking P W M F S N U; horizontal accuracy 1-9
   (±20 ft … ±1 NM, 9 unknown); vertical A-I (±3 ft … ±1,000 ft, I unknown); verified O / unverified U.

     GGP_OBS.load({ lat, lon, nm, proxy, file })  -> Promise<{ rows, src, edited, checked, failed, addsFailed }>
     GGP_OBS.typeName(t, es) · lightName(c, es) · markName(c, es) · accText(o, es) · jdIso(jd)
     GGP_OBS.tip(o, { es, distNM, fmtDate, note })   -> tooltip HTML for one obstacle
     GGP_OBS.scene(THREE, list, { toXZ, hAt, Y, hPx, flag })   flag(o) -> true: distance symbol + line for o  -> { group, tick(camera, nowMs), dispose(), count }

   3-D. One model per FAA type, at true size (AGL from the FAA; the base stands on the app's terrain model): lattice masts
   (guyed when 400 ft AGL or taller), transmission pylons joined by sagging wires, stacks, buildings, wind turbines with
   turning blades, tanks and water towers, cooling towers, cranes, spires, poles, plants. Paint from the FAA marking code
   (P orange/white bands, W white, otherwise bare steel or concrete); lights from the FAA lighting code (steady red,
   flashing white strobes, synchronized red), drawn as glows that stay a few pixels across at any distance. Thin structures
   vanish from far away, so each obstacle also carries a 1-px line from ground to top and, beyond about 2.5 km, a chart-style
   obstacle symbol at its top that fades in with distance (ForeFlight draws its towers fat for the same reason).
   Paint band counts, light levels and flash rates follow the usual US obstruction practice (FAA AC 70/7460-1) as a picture
   aid only; they are the app's assumptions, not FAA data about that structure, except where the FAA codes say so.
*/
(function(){
  'use strict';
  const NM = 1852, FT = 3.28084;
  const FIELDS = 'OAS_Number,Verified,Country,State,City,Lat_DD,Long_DD,Type_Code,Quantity,AGL,AMSL,Lighting,Horizontal,Vertical,Marking,Study,Date';
  const L2 = (en, es, isEs) => isEs ? es : en;

  /* ---------------- data ---------------- */
  const tm = (url, ms) => { const c = new AbortController(), t = setTimeout(() => c.abort(), ms); return fetch(url, { signal: c.signal }).finally(() => clearTimeout(t)); };
  const s = v => (v == null ? '' : String(v)).trim();
  function fromAdds(q){
    const lat = +q.Lat_DD, lon = +q.Long_DD; if (!isFinite(lat) || !isFinite(lon)) return null;
    const h = s(q.Horizontal), v = s(q.Vertical);
    return { id: s(q.OAS_Number), lat, lon, type: s(q.Type_Code).toUpperCase() || 'OBSTACLE', qty: +q.Quantity || 1, agl: +q.AGL || 0, msl: +q.AMSL || 0,
      light: s(q.Lighting).toUpperCase() || 'U', hacc: h || '9', vacc: v || 'I', acc: (h || '9') + (v || 'I'), mark: s(q.Marking).toUpperCase() || 'U',
      ver: s(q.Verified).toUpperCase(), jd: s(q.Date), study: s(q.Study), city: s(q.City), state: s(q.State), country: s(q.Country) };
  }
  async function adds(lat, lon, nm, proxy){
    const dLat = nm / 60, dLon = dLat / Math.max(.2, Math.cos(lat * Math.PI / 180));
    const env = [lon - dLon, lat - dLat, lon + dLon, lat + dLat].map(x => x.toFixed(5)).join(',');
    const rows = []; let off = 0;
    for (let page = 0; page < 12; page++){
      const p = new URLSearchParams({ svc: 'Digital_Obstacle_File', where: '1=1', geometry: env, geometryType: 'esriGeometryEnvelope', inSR: '4326',
        spatialRel: 'esriSpatialRelIntersects', outFields: FIELDS, returnGeometry: 'false', orderByFields: 'OBJECTID', resultOffset: String(off), resultRecordCount: '2000', f: 'json' });
      // v1.5 (Wayne, KSAN showed no obstacles): the FAA service sometimes answers 200 with an error body; that, like a timeout
      // or an HTTP error, is retried (3 tries, short pauses) before the whole lookup counts as failed
      let j = null;
      for (let tries = 0; tries < 3 && !j; tries++){
        if (tries) await new Promise(ok => setTimeout(ok, 700 * tries));
        try { const r = await tm(proxy + '?' + p, 25000); if (r.ok){ const x = await r.json(); if (x && !x.error && Array.isArray(x.features)) j = x; } } catch (e) { /* retry */ }
      }
      if (!j) throw new Error('ADDS');
      j.features.forEach(f => { const o = fromAdds(f.attributes || f.properties || {}); if (o) rows.push(o); });
      if (!j.exceededTransferLimit || !j.features.length) break; off += j.features.length;
    }
    return rows;
  }
  async function addsEdited(proxy){
    try { const r = await tm(proxy + '?svc=Digital_Obstacle_File&meta=1', 15000); if (!r.ok) return null; const j = await r.json();
      const t = (j.editingInfo && (j.editingInfo.dataLastEditDate || j.editingInfo.lastEditDate)) || null; return t ? new Date(t).toISOString().slice(0, 10) : null; } catch (e) { return null; }
  }
  async function file(url){
    const r = await tm(url, 20000); if (!r.ok) throw new Error('file'); const j = await r.json(), c = j.cols; if (!c) throw new Error('file');
    const ix = k => c.indexOf(k), g = (r, k) => ix(k) >= 0 ? r[ix(k)] : undefined;
    return { checked: j.checked || null, rows: j.rows.map(r => { const acc = s(g(r, 'acc')); return { id: s(g(r, 'oas')), lat: g(r, 'lat'), lon: g(r, 'lon'), type: s(g(r, 'type')).toUpperCase(),
      qty: +g(r, 'qty') || 1, agl: +g(r, 'agl') || 0, msl: +g(r, 'amsl') || 0, light: s(g(r, 'light')) || 'U', hacc: acc[0] || '9', vacc: acc[1] || 'I', acc,
      mark: s(g(r, 'mark')) || 'U', ver: s(g(r, 'ver')), jd: s(g(r, 'jdate')), study: '', city: '', state: '', country: 'MX' }; }) };
  }
  const near = (o, lat, lon, nm) => Math.abs(o.lat - lat) <= nm / 60 && Math.abs(o.lon - lon) <= nm / 60 / Math.max(.2, Math.cos(lat * Math.PI / 180));
  // { lat, lon, nm, proxy: '/.netlify/functions/adds', file: 'data/mx-obstacles.json' (optional), fileArea: (lat, lon) => bool }
  async function load(o){
    const nm = o.nm || 12, useFile = o.file && (!o.fileArea || o.fileArea(o.lat, o.lon));
    const [a, f, ed] = await Promise.all([
      o.proxy ? adds(o.lat, o.lon, nm, o.proxy).catch(() => null) : Promise.resolve(null),
      useFile ? file(o.file).catch(() => null) : Promise.resolve(null),
      o.proxy ? addsEdited(o.proxy) : Promise.resolve(null)]);
    if (!a && !f) return { rows: [], src: '', edited: null, checked: null, failed: true, addsFailed: !!o.proxy };
    const m = new Map(); let k = 0;
    (a || []).forEach(r => m.set(r.id || 'a' + k++, r));
    if (f) f.rows.forEach(r => { if (!near(r, o.lat, o.lon, nm)) return; const id = r.id || 'f' + k++, old = m.get(id);
      if (!old || +r.jd > +old.jd) m.set(id, old ? Object.assign({}, old, r, { study: old.study, city: old.city, state: old.state, mark: r.mark !== 'U' ? r.mark : old.mark }) : r); });
    // v1.5: addsFailed = the FAA service didn't answer, so only the Mexico file's rows are here; outside Mexico the app should
    // treat that as a failed load (KSAN had shown "none" this way), not as "no obstacles"
    return { rows: [...m.values()], src: a && f ? 'adds+file' : a ? 'adds' : 'file', edited: a ? ed : null, checked: f ? f.checked : null, failed: false, addsFailed: !a && !!o.proxy };
  }

  /* ---------------- words ---------------- */
  const TYPES = { 'TOWER':['tower','torre'], 'T-L TWR':['transmission-line tower','torre de línea de transmisión'], 'BLDG':['building','edificio'],
    'BLDG-TWR':['tower on a building','torre sobre edificio'], 'STACK':['stack','chimenea'], 'CATENARY':['catenary (wire span)','catenaria (cable)'],
    'POWER PLANT':['power plant','planta eléctrica'], 'PLANT':['plant','planta'], 'TANK':['tank','tanque'], 'ANTENNA':['antenna','antena'], 'POLE':['pole','poste'],
    'UTILITY POLE':['utility pole','poste de servicio'], 'WINDMILL':['wind turbine','aerogenerador'], 'COOL TWR':['cooling tower','torre de enfriamiento'],
    'BRIDGE':['bridge','puente'], 'SIGN':['sign','anuncio'], 'RIG':['rig','plataforma'], 'CRANE':['crane','grúa'], 'SPIRE':['spire','aguja'], 'STEEPLE':['steeple','campanario'],
    'ELEVATOR':['grain elevator','silo de grano'], 'SILO':['silo','silo'], 'DOME':['dome','cúpula'], 'MONUMENT':['monument','monumento'], 'STADIUM':['stadium','estadio'],
    'LGTHOUSE':['lighthouse','faro'], 'LIGHTHOUSE':['lighthouse','faro'], 'MET':['meteorological tower','torre meteorológica'], 'REFINERY':['refinery','refinería'],
    'DAM':['dam','presa'], 'ARCH':['arch','arco'], 'HANGAR':['hangar','hangar'], 'CTRL TWR':['control tower','torre de control'], 'GEN':['generator','generador'],
    'TRAMWAY':['tramway','teleférico'], 'AMUSEMENT PARK':['amusement park ride','atracción de feria'], 'NAVAID':['navaid','radioayuda'], 'FLARE':['flare stack','quemador'],
    'LANDFILL':['landfill','relleno sanitario'], 'FENCE':['fence','cerca'], 'ELEC SYS':['electrical equipment','equipo eléctrico'], 'GEN UTIL':['utility equipment','equipo de servicios'],
    'AG EQUIP':['farm equipment','equipo agrícola'], 'VERTICAL STRUCTURE':['vertical structure','estructura vertical'], 'BLDG-TWR':['tower on a building','torre sobre edificio'], 'WINDSOCK':['windsock','manga de viento'], 'ELECTRICAL SYSTEM':['electrical system','sistema eléctrico'] };
  const typeName = (t, es) => { const u = s(t).toUpperCase(), x = TYPES[u]; return x ? x[es ? 1 : 0] : u.toLowerCase(); };
  const LIGHT = { R:['red','roja'], D:['medium white strobe and red','estroboscópica blanca media y roja'], H:['high-intensity white strobe and red','estroboscópica blanca de alta intensidad y roja'],
    M:['medium white strobe','estroboscópica blanca media'], S:['high-intensity white strobe','estroboscópica blanca de alta intensidad'], F:['flood','reflector'],
    C:['dual medium catenary','catenaria media doble'], W:['synchronized red','roja sincronizada'], L:['lighted, type unknown','iluminado, tipo desconocido'], N:['none','ninguna'], U:['unknown','desconocida'] };
  const MARK = { P:['orange or orange-and-white paint','pintura naranja o naranja y blanca'], W:['white paint only','solo pintura blanca'], M:['marked','marcado'],
    F:['flag marker','banderola'], S:['spherical marker','esfera de señalización'], N:['none','ninguna'], U:['unknown','desconocida'] };
  const lightName = (c, es) => (LIGHT[s(c).toUpperCase()] || [s(c) || '—', s(c) || '—'])[es ? 1 : 0];
  const markName = (c, es) => (MARK[s(c).toUpperCase()] || [s(c) || '—', s(c) || '—'])[es ? 1 : 0];
  const HACC = { '1':'±20 ft', '2':'±50 ft', '3':'±100 ft', '4':'±250 ft', '5':'±500 ft', '6':'±1,000 ft', '7':'±½ NM', '8':'±1 NM' };
  const VACC = { A:'±3 ft', B:'±10 ft', C:'±20 ft', D:'±50 ft', E:'±125 ft', F:'±250 ft', G:'±500 ft', H:'±1,000 ft' };
  const accText = (o, es) => `${L2('position', 'posición', es)} ${HACC[o.hacc] || L2('unknown', 'desconocida', es)} · ${L2('height', 'altura', es)} ${VACC[o.vacc] || L2('unknown', 'desconocida', es)}`;
  const jdIso = jd => { const m = /^(\d{4})(\d{3})$/.exec(s(jd)); if (!m) return null; return new Date(Date.UTC(+m[1], 0, +m[2])).toISOString().slice(0, 10); };
  const esc = t => s(t).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);
  function tip(o, opt = {}){
    const es = !!opt.es, fd = opt.fmtDate || (x => x), d = jdIso(o.jd), n = x => Number(x).toLocaleString('en-US');
    const qty = o.qty > 1 ? ` (${o.qty})` : '';
    return `<b>${esc(typeName(o.type, es))}${qty}</b>, ${n(o.agl)} ft AGL · ${n(o.msl)} ft MSL` +
      (opt.distNM != null ? `<br>${opt.distNM.toFixed(1)} NM ${L2('from the runway midpoint', 'del centro de la pista', es)}` : '') +
      `<br>${L2('Lighting', 'Iluminación', es)}: ${esc(lightName(o.light, es))} · ${L2('marking', 'marcas', es)}: ${esc(markName(o.mark, es))}` +
      `<br>${L2('Accuracy', 'Precisión', es)}: ${esc(accText(o, es))}` +
      `<br>FAA ${esc(o.id)}, ${o.ver === 'O' ? L2('verified', 'verificado', es) : L2('unverified', 'no verificado', es)}${d ? `, ${L2('last FAA change', 'último cambio FAA', es)} ${esc(fd(d))}` : ''}` +
      (o.study ? ` · ${L2('study', 'estudio', es)} ${esc(o.study)}` : '') + (opt.note ? `<br><b>${opt.note}</b>` : '');
  }

  /* ---------------- 3-D ---------------- */
  // what to draw for an FAA type
  function kindOf(t){
    const u = s(t).toUpperCase();
    if (u === 'T-L TWR' || /TRANS|PYLON/.test(u)) return 'pylon';
    if (u === 'WINDMILL' || /WIND ?TURB|TURBINE/.test(u)) return 'turbine';
    if (/COOL/.test(u)) return 'cooling';
    if (/STACK|CHIMNEY|FLARE/.test(u)) return 'stack';
    if (/POWER PLANT|^PLANT|REFINERY|GEN\b/.test(u)) return 'plant';
    if (/TANK|^SILO|ELEVATOR/.test(u)) return u === 'ELEVATOR' || u === 'SILO' ? 'silo' : 'tank';
    if (/CRANE/.test(u)) return 'crane';
    if (/SPIRE|STEEPLE/.test(u)) return 'spire';
    if (/CATENARY/.test(u)) return 'catenary';
    if (/FENCE|WALL/.test(u)) return 'fence';
    if (u === 'CTRL TWR') return 'ctrltwr';
    if (/ELEC SYS|GEN UTIL|AG EQUIP|EQUIP/.test(u)) return 'equip';
    if (/POLE|SIGN|LGT|WINDSOCK/.test(u)) return 'pole';
    if (u === 'BLDG' || /HANGAR|STADIUM|DOME|DAM|MONUMENT|ARCH/.test(u)) return 'bldg';
    if (/BRIDGE/.test(u)) return 'column';
    return 'mast';   // TOWER, ANTENNA, BLDG-TWR, MET, CTRL TWR, NAVAID, RIG, unknown
  }
  const hash = t => { let h = 2166136261; for (const c of s(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const C_ORANGE = 0xe8622a, C_WHITE = 0xf2f2ee, C_STEEL = 0xb4b9bf, C_CONC = 0xbdb8ae, C_DARK = 0x3a3a3a;
  // paint bands for marking P: about 1/7 of the height each, no wider than ~100 ft, an odd number so both ends are orange (AC 70/7460-1 practice)
  function bands(hM, mark, base){
    if (mark === 'P'){ let n = Math.max(7, Math.ceil(hM * FT / 100)); if (n % 2 === 0) n++; const out = []; for (let i = 0; i < n; i++) out.push([i / n, (i + 1) / n, i % 2 ? C_WHITE : C_ORANGE]); return out; }
    return [[0, 1, mark === 'W' ? C_WHITE : base]];
  }

  const THIN = new Set(['mast', 'pylon', 'pole', 'stack', 'crane', 'turbine', 'spire', 'catenary', 'ctrltwr']);
  function scene(THREE, list, opt){
    const { toXZ, hAt, Y } = opt, hPx = opt.hPx || (() => window.innerHeight || 700), group = new THREE.Group(), lights = [], spinners = [], far = [], tex = {}, mats = [];
    const col = c => new THREE.Color(c);
    /* shared textures */
    const canvasTex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h); const t = new THREE.CanvasTexture(c); return t; };
    // lattice: legs at the edges, X bracing and horizontals; white so vertex colours paint it
    tex.lat = canvasTex(64, 64, (x, w, h) => { x.strokeStyle = '#fff'; x.lineCap = 'square';
      x.lineWidth = 9; x.beginPath(); x.moveTo(3, 0); x.lineTo(3, h); x.moveTo(w - 3, 0); x.lineTo(w - 3, h); x.stroke();
      x.lineWidth = 4; x.beginPath(); x.moveTo(3, 2); x.lineTo(w - 3, 2); x.moveTo(3, 2); x.lineTo(w - 3, h - 2); x.moveTo(w - 3, 2); x.lineTo(3, h - 2); x.stroke(); });
    tex.lat.wrapS = tex.lat.wrapT = THREE.RepeatWrapping;
    // facade: window rows
    // facade: ribbon windows, one floor per half tile (a tile is 7 m tall, 16 m wide)
    tex.fac = canvasTex(64, 64, (x, w, h) => { x.fillStyle = '#d6d1c7'; x.fillRect(0, 0, w, h); x.fillStyle = '#4d5a66';
      for (let r = 0; r < 2; r++){ x.fillRect(0, 6 + r * 32, w, 15); x.fillStyle = '#5d6b78'; x.fillRect(0, 6 + r * 32, w, 5); x.fillStyle = '#4d5a66'; }
      x.fillStyle = '#c3beb4'; for (let c = 0; c < 4; c++) x.fillRect(c * 16, 0, 2, h); });
    tex.fac.wrapS = tex.fac.wrapT = THREE.RepeatWrapping;
    // glow for lights
    tex.glow = canvasTex(64, 64, (x, w) => { const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.25, 'rgba(255,255,255,.85)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
    // chart-style obstacle symbol (inverted V with a dot) for distance
    tex.sym = canvasTex(64, 80, (x) => { x.strokeStyle = 'rgba(10,12,16,.85)'; x.lineWidth = 14; x.lineJoin = 'round'; x.beginPath(); x.moveTo(8, 74); x.lineTo(32, 8); x.lineTo(56, 74); x.stroke();
      x.strokeStyle = '#ff5a4a'; x.lineWidth = 8; x.stroke(); x.fillStyle = '#ff5a4a'; x.beginPath(); x.arc(32, 56, 7, 0, 7); x.fill(); });
    const M = (o) => { const m = new THREE.MeshLambertMaterial(o); mats.push(m); return m; };
    const latMat = M({ map: tex.lat, alphaTest: .45, side: THREE.DoubleSide, vertexColors: true });
    const solid = c => M({ color: c });
    const vcol = M({ vertexColors: true });
    const facMat = M({ map: tex.fac });
    const wireMat = new THREE.LineBasicMaterial({ color: 0x2c2f33, transparent: true, opacity: .85 }); mats.push(wireMat);
    const guyMat = new THREE.LineBasicMaterial({ color: 0x6d737a, transparent: true, opacity: .6 }); mats.push(guyMat);

    // a lattice (or solid) frustum with nSides faces, bottom width w0, top width w1, coloured by bands; UV v repeats every `sec` m
    function frustum(nSides, w0, w1, h, bandList, latticed, sec){
      const P = [], U = [], Cc = [], I = []; const rad = w => w / (2 * Math.sin(Math.PI / nSides));
      bandList.forEach(([f0, f1, c]) => { const cc = col(c);
        for (let k = 0; k < nSides; k++){
          const a0 = k / nSides * Math.PI * 2, a1 = (k + 1) / nSides * Math.PI * 2, y0 = f0 * h, y1 = f1 * h;
          const r0 = rad(w0 + (w1 - w0) * f0), r1 = rad(w0 + (w1 - w0) * f1), b = P.length / 3;
          P.push(Math.cos(a0) * r0, y0, Math.sin(a0) * r0, Math.cos(a1) * r0, y0, Math.sin(a1) * r0, Math.cos(a1) * r1, y1, Math.sin(a1) * r1, Math.cos(a0) * r1, y1, Math.sin(a0) * r1);
          const v0 = y0 / sec, v1 = y1 / sec; U.push(0, v0, 1, v0, 1, v1, 0, v1);
          for (let q = 0; q < 4; q++) Cc.push(cc.r, cc.g, cc.b);
          I.push(b, b + 2, b + 1, b, b + 3, b + 2);
        } });
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2));
      g.setAttribute('color', new THREE.Float32BufferAttribute(Cc, 3)); g.setIndex(I); g.computeVertexNormals();
      const m = new THREE.Mesh(g, latticed ? latMat : vcol); m.castShadow = true; return m;
    }
    const box = (w, h, d, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.castShadow = true; return m; };
    const cyl = (r0, r1, h, mat, seg = 16) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, h, seg), mat); m.castShadow = true; m.position.y = h / 2; return m; };
    // a light: steady or flashing glow; size kept at ~px pixels on screen by tick()
    function light(g, y, color, mode, px, phase){
      const m = new THREE.SpriteMaterial({ map: tex.glow, color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }); mats.push(m);
      const sp = new THREE.Sprite(m); sp.position.y = y; sp.renderOrder = 9; g.add(sp); lights.push({ sp, mode, px, phase: phase || 0 });
    }
    // FAA lighting code -> lights at the top and intermediate levels (about every 350 ft, a picture aid)
    function lightsFor(g, o, hTop){
      const c = o.light, lv = []; const n = Math.max(1, Math.ceil(hTop * FT / 350)); for (let i = n; i >= 1; i--) lv.push(hTop * i / n);
      const add = (y, color, mode, px) => light(g, y, color, mode, px, mode === 'strobe' ? seed(o) : 0);   // strobes on different structures aren't in step
      if (c === 'R' || c === 'L') lv.forEach((y, i) => add(y, 0xff2a1a, 'steady', i ? 6 : 7));
      else if (c === 'D'){ add(hTop, 0xffffff, 'strobe', 10); lv.forEach((y, i) => add(y - 1, 0xff2a1a, 'steady', i ? 5 : 6)); }
      else if (c === 'H' || c === 'S'){ lv.forEach((y, i) => add(y, 0xffffff, 'strobe', i ? 10 : 12)); }
      else if (c === 'M') lv.forEach((y, i) => add(y, 0xffffff, 'strobe', i ? 8 : 10));
      else if (c === 'W') add(hTop, 0xff2a1a, 'sync', 8);
      else if (c === 'C') lv.forEach((y, i) => add(y, 0xffffff, 'seq' + i, 9));
      // v1.2 (Wayne): every lit structure keeps a steady red light at its tip, day and night, beside any strobes (not for N none / U unknown)
      if ('HSMCF'.includes(c) && c) add(hTop + .5, 0xff2a1a, 'steady', 6);
    }
    const seed = o => hash(o.id || (o.lat + ',' + o.lon));

    /* models; each returns a Group with its base at y = 0 and its top at h */
    function mast(o, h){
      const g = new THREE.Group(), guyed = h * FT >= 400, r = seed(o);
      const w0 = guyed ? Math.max(1.2, Math.min(3, h / 90)) : Math.max(3, Math.min(14, h / 7)), w1 = guyed ? w0 : Math.max(1, Math.min(2.4, h / 50));
      const hb = h * .965; g.add(frustum(3, w0, w1, hb, bands(hb, o.mark, C_STEEL), true, Math.max(1.5, (w0 + w1) / 2 * 1.3)));
      const ant = cyl(.18, .12, h - hb, solid(o.mark === 'P' ? C_ORANGE : C_STEEL), 6); ant.position.y = hb + (h - hb) / 2; g.add(ant);
      if (guyed){ const az0 = r * Math.PI * 2, pts = [];
        [.33, .62, .9].forEach((f, li) => { const rr = h * (.32 + .16 * (li > 0)); for (let k = 0; k < 3; k++){ const a = az0 + k * Math.PI * 2 / 3;
          pts.push(new THREE.Vector3(Math.cos(a) * w0 * .3, h * f, Math.sin(a) * w0 * .3), new THREE.Vector3(Math.cos(a) * rr, 0, Math.sin(a) * rr)); } });
        const lg = new THREE.BufferGeometry().setFromPoints(pts); g.add(new THREE.LineSegments(lg, guyMat)); g.userData.groundPts = pts.filter((p, i) => i % 2); }
      return g;
    }
    function pylon(o, h, dir){
      const g = new THREE.Group(), w0 = Math.max(5, Math.min(14, h * .22)), arm = Math.max(6, Math.min(16, h * .3));
      const body = frustum(4, w0, 1.6, h * .92, bands(h * .92, o.mark, C_STEEL), true, 2.5); body.rotation.y = Math.PI / 4; g.add(body);
      const peak = frustum(4, 1.6, .3, h * .08, [[0, 1, o.mark === 'P' ? C_ORANGE : C_STEEL]], true, 2); peak.position.y = h * .92; peak.rotation.y = Math.PI / 4; g.add(peak);
      const mat = solid(C_STEEL), tips = [];
      [.74, .86].forEach((f, i) => { const L = arm * (i ? .8 : 1), b = box(L * 2, 1.2, 1.2, mat); b.position.y = h * f; g.add(b); tips.push([-L, h * f - 1.5], [L, h * f - 1.5]); });
      tips.push([0, h]);   // shield wire on the peak
      g.rotation.y = Math.atan2(dir[0], dir[1]);   // local x (the arms) square to the line
      g.userData.tips = tips; return g;
    }
    function stack(o, h){
      const g = new THREE.Group(), r0 = Math.max(2, Math.min(12, h / 18)), r1 = r0 * .62;
      const bl = o.mark === 'P' ? bands(h, 'P', C_CONC) : [[0, .95, C_CONC], [.95, 1, C_DARK]];
      bl.forEach(([f0, f1, c]) => { const ra = r0 + (r1 - r0) * f0, rb = r0 + (r1 - r0) * f1, m = cyl(ra, rb, (f1 - f0) * h, solid(c), 20); m.position.y = (f0 + f1) / 2 * h; g.add(m); });
      return g;
    }
    function bldg(o, h){
      // v1.6 (Wayne, 0Q5 Shelter Cove): with the shared buildings.js loaded, a house-, apartment- or office-like building by height
      if (window.GGP_BLD && GGP_BLD.single){ try { const g = GGP_BLD.single(THREE, { seed: seed(o), h }); (g.userData.mats || []).forEach(m => mats.push(m)); g.rotation.y = seed(o) * Math.PI; return g; } catch (e){ /* fall back below */ } }
      const g = new THREE.Group(), r = seed(o), sx = Math.max(15, Math.min(60, h * (.45 + .3 * r))), sz = sx * (.55 + .4 * ((r * 7) % 1));
      const geo = new THREE.BoxGeometry(sx, h, sz), uv = geo.attributes.uv;
      for (let i = 0; i < uv.count; i++){ const face = Math.floor(i / 4); const w = face < 2 ? sz : face < 4 ? sx : sx; uv.setXY(i, uv.getX(i) * w / 16, uv.getY(i) * (face === 2 || face === 3 ? sz / 16 : h / 7)); }
      // one material per mesh (v1.2): the apps' 3-D view disposes overlays as mesh.material.dispose(), which a material array breaks
      const m = new THREE.Mesh(geo, facMat); m.castShadow = true; m.position.y = h / 2; g.add(m);
      const roof = box(sx * .98, .6, sz * .98, solid(0x6e6a64)); roof.position.y = h + .3; g.add(roof);
      g.rotation.y = r * Math.PI; return g;
    }
    function turbine(o, h, t0){
      const g = new THREE.Group(), r = seed(o), blade = h * .34, hub = h - blade * .99, white = solid(0xf4f4f2);
      g.add(cyl(Math.max(1.6, h / 55), Math.max(1, h / 90), hub, white, 16));
      const yaw = new THREE.Group(); yaw.position.y = hub; yaw.rotation.y = r * Math.PI * 2; g.add(yaw);
      const nac = box(Math.max(5, h / 12), Math.max(3, h / 36), Math.max(3, h / 38), white); nac.position.x = -nac.geometry.parameters.width * .25; yaw.add(nac);
      const rot = new THREE.Group(); rot.position.x = nac.geometry.parameters.width * .3; yaw.add(rot);
      const hubM = new THREE.Mesh(new THREE.SphereGeometry(Math.max(1.2, h / 70), 12, 8), white); rot.add(hubM);
      for (let k = 0; k < 3; k++){ const bg = new THREE.BoxGeometry(.5, blade, Math.max(1, blade / 13), 1, 6, 1); bg.translate(0, blade / 2, 0);
        { const q = bg.attributes.position; for (let i = 0; i < q.count; i++){ const f = q.getY(i) / blade; q.setZ(i, q.getZ(i) * (1 - .75 * f)); } bg.computeVertexNormals(); }
        const bm = new THREE.Mesh(bg, white); bm.castShadow = true; bm.rotation.x = k * Math.PI * 2 / 3; rot.add(bm); }
      spinners.push({ rot, w: (12 + 6 * r) * Math.PI / 30, a: r * 6 });   // 12-18 rpm
      g.userData.lightY = hub + nac.geometry.parameters.height / 2 + .5; return g;
    }
    function tank(o, h){
      const g = new THREE.Group(), r = seed(o), paint = o.mark === 'P' ? null : solid(r < .5 ? 0xe9ecef : 0xc9d6de);
      if (h < 25 || o.type !== 'TANK' && h < 40){ const rr = Math.max(5, Math.min(30, h * (.6 + .4 * r))); g.add(cyl(rr, rr, h, paint || solid(C_WHITE), 28)); return g; }
      const tr = Math.max(4, Math.min(14, h * .17)), legH = h - tr * 1.6;
      if (r < .5){ for (let k = 0; k < 4; k++){ const a = k * Math.PI / 2 + Math.PI / 4, lg = cyl(.5, .4, legH + tr * .5, solid(C_STEEL), 6); lg.position.x = Math.cos(a) * tr * .8; lg.position.z = Math.sin(a) * tr * .8; g.add(lg); } }
      else g.add(cyl(Math.max(1.5, tr * .3), Math.max(1.5, tr * .3), legH + tr * .5, paint || solid(C_WHITE), 16));
      const sph = new THREE.Mesh(new THREE.SphereGeometry(tr, 20, 14), paint || solid(C_ORANGE)); sph.scale.y = .8; sph.position.y = h - tr * .8; sph.castShadow = true; g.add(sph);
      return g;
    }
    function silo(o, h){ const g = new THREE.Group(), r = Math.max(3, Math.min(8, h / 9)); for (let k = 0; k < 4; k++){ const c = cyl(r, r, h * (k % 2 ? .97 : 1), solid(C_CONC), 18); c.position.x = (k - 1.5) * r * 2.05; g.add(c); } g.rotation.y = seed(o) * Math.PI; return g; }
    function cooling(o, h){
      const pts = []; for (let i = 0; i <= 16; i++){ const f = i / 16, w = .75; const rr = h * (.24 + .14 * Math.pow((f - w) / (f < w ? w : 1 - w), 2)); pts.push(new THREE.Vector2(rr, f * h)); }
      const m = new THREE.Mesh(new THREE.LatheGeometry(pts, 40), M({ color: C_CONC, side: THREE.DoubleSide })); m.castShadow = true; const g = new THREE.Group(); g.add(m); return g;
    }
    function crane(o, h){
      const g = new THREE.Group(), yel = 0xf2c12e, w = Math.max(1.6, Math.min(2.4, h / 30));
      g.add(frustum(4, w, w, h * .9, [[0, 1, yel]], true, w * 1.2));
      const jib = box(h * .62, w * .8, w * .8, solid(yel)); jib.position.set(h * .2, h * .9, 0); g.add(jib);
      const cw = box(w * 2.5, w * 1.6, w * 1.6, solid(0x7a7a7a)); cw.position.set(-h * .1, h * .88, 0); g.add(cw);
      const top = cyl(.3, .2, h * .1, solid(yel), 6); top.position.y = h * .95; g.add(top); g.rotation.y = seed(o) * Math.PI * 2; return g;
    }
    function spire(o, h){
      const g = new THREE.Group(), w = Math.max(6, Math.min(20, h / 4)), body = box(w, h * .45, w, solid(0xcfc6b8)); body.position.y = h * .225; g.add(body);
      const cone = new THREE.Mesh(new THREE.ConeGeometry(w * .45, h * .55, 4), solid(0x5f6b6e)); cone.position.y = h * .45 + h * .275; cone.rotation.y = Math.PI / 4; cone.castShadow = true; g.add(cone);
      g.rotation.y = seed(o) * Math.PI; return g;
    }
    function pole(o, h){
      const g = new THREE.Group(), r = Math.max(.15, Math.min(.5, h / 80)); g.add(cyl(r * 1.3, r, h, solid(o.mark === 'P' ? C_ORANGE : /UTILITY/.test(o.type) ? 0x6b5640 : C_STEEL), 8));
      if (/UTILITY|POLE/.test(o.type)){ const b = box(2.4, .2, .2, solid(0x6b5640)); b.position.y = h * .93; g.add(b); } return g;
    }
    function fence(o, h){ const g = new THREE.Group(), L = 40, b = box(L, h, .3, M({ color: 0x8d9296, transparent: true, opacity: .75 })); b.position.y = h / 2; g.add(b); g.rotation.y = seed(o) * Math.PI; return g; }
    function ctrltwr(o, h){
      const g = new THREE.Group(), cab = Math.max(4, Math.min(8, h * .1)), shaft = h - cab * 1.3;
      g.add(cyl(Math.max(3, h / 14), Math.max(2.5, h / 18), shaft, solid(C_CONC), 16));
      const c = cyl(cab * .9, cab * 1.1, cab, M({ color: 0x3e5566 }), 8); c.position.y = shaft + cab / 2; g.add(c);
      const roof = cyl(cab * 1.15, cab * .3, cab * .3, solid(0x5a5f63), 8); roof.position.y = shaft + cab + cab * .15; g.add(roof); return g;
    }
    function equip(o, h){ const g = new THREE.Group(), w = Math.max(3, Math.min(12, h * .5)), b = box(w, h, w * .7, solid(0x9a9a92)); b.position.y = h / 2; g.add(b); g.rotation.y = seed(o) * Math.PI; return g; }
    function column(o, h){ const g = new THREE.Group(), w = Math.max(3, Math.min(10, h / 10)); const b = box(w, h, w * .7, solid(C_CONC)); b.position.y = h / 2; g.add(b); return g; }
    function plant(o, h){
      const g = new THREE.Group(), r = seed(o), sw = Math.max(25, Math.min(90, h * .7));
      const hall = box(sw, Math.max(10, h * .25), sw * .6, facMat); hall.position.y = hall.geometry.parameters.height / 2; g.add(hall);
      const hall2 = box(sw * .5, Math.max(8, h * .18), sw * .4, solid(0xa9a39a)); hall2.position.set(sw * .6, hall2.geometry.parameters.height / 2, sw * .2); g.add(hall2);
      const st = stack(o, h); st.position.set(-sw * .35, 0, -sw * .45); g.add(st);
      g.rotation.y = r * Math.PI; return g;
    }

    /* transmission lines: join pylons into chains (≤ 2 neighbours each, nearly straight, spans ≤ 700 m) */
    const items = list.map(o => { const P = toXZ([o.lat, o.lon]); return { o, P, g: hAt(P[0], P[1]), h: Math.max(3, o.agl / FT), kind: kindOf(o.type) }; });
    const pyl = items.filter(it => it.kind === 'pylon'); pyl.forEach(it => { it.nb = []; });
    { const cand = []; for (let i = 0; i < pyl.length; i++) for (let j = i + 1; j < pyl.length; j++){ const d = Math.hypot(pyl[i].P[0] - pyl[j].P[0], pyl[i].P[1] - pyl[j].P[1]); if (d > 40 && d <= 700) cand.push([d, i, j]); }
      cand.sort((a, b) => a[0] - b[0]);
      const ok = (a, b) => { if (a.nb.length >= 2) return false; if (!a.nb.length) return true; const n = a.nb[0];
        const v1 = [n.P[0] - a.P[0], n.P[1] - a.P[1]], v2 = [b.P[0] - a.P[0], b.P[1] - a.P[1]];
        return (v1[0] * v2[0] + v1[1] * v2[1]) / (Math.hypot(...v1) * Math.hypot(...v2)) < -.6; };   // the two spans at least ~127° apart
      cand.forEach(([d, i, j]) => { const a = pyl[i], b = pyl[j]; if (ok(a, b) && ok(b, a)){ a.nb.push(b); b.nb.push(a); } }); }
    // catenary points pair up the same way (wire between them, marker balls when the FAA says spherical markers or paint)
    const cat = items.filter(it => it.kind === 'catenary'); cat.forEach(it => { it.mate = null; });
    cat.forEach(a => { if (a.mate) return; let best = null, bd = 2500; cat.forEach(b => { if (b === a || b.mate) return; const d = Math.hypot(a.P[0] - b.P[0], a.P[1] - b.P[1]); if (d < bd){ bd = d; best = b; } }); if (best){ a.mate = best; best.mate = a; a.lead = true; } });

    items.forEach(it => {
      const { o, P, g, h, kind } = it; let m;
      if (kind === 'pylon'){ let dir = [1, 0]; if (it.nb.length){ dir = [0, 0]; it.nb.forEach(n => { const v = [n.P[0] - P[0], n.P[1] - P[1]], L = Math.hypot(...v) || 1; const sg = dir[0] * v[0] + dir[1] * v[1] < 0 ? -1 : 1; dir[0] += sg * v[0] / L; dir[1] += sg * v[1] / L; }); }
        m = pylon(o, h, dir); it.rot = m.rotation.y; }
      else if (kind === 'turbine') m = turbine(o, h);
      else if (kind === 'stack') m = stack(o, h);
      else if (kind === 'bldg') m = bldg(o, h);
      else if (kind === 'tank') m = tank(o, h);
      else if (kind === 'silo') m = silo(o, h);
      else if (kind === 'cooling') m = cooling(o, h);
      else if (kind === 'crane') m = crane(o, h);
      else if (kind === 'spire') m = spire(o, h);
      else if (kind === 'pole' || kind === 'catenary') m = pole(o, h);
      else if (kind === 'column') m = column(o, h);
      else if (kind === 'fence') m = fence(o, h);
      else if (kind === 'ctrltwr') m = ctrltwr(o, h);
      else if (kind === 'equip') m = equip(o, h);
      else if (kind === 'plant') m = plant(o, h);
      else m = mast(o, h);
      m.position.set(P[0], Y(g), P[1]); group.add(m); it.m = m;
      // guy anchors follow the ground
      if (m.userData.groundPts){ const pos = m.children.find(c => c.isLineSegments).geometry.attributes.position;
        for (let i = 1; i < pos.count; i += 2){ const wx = P[0] + pos.getX(i), wz = P[1] + pos.getZ(i); pos.setY(i, Y(hAt(wx, wz)) - Y(g)); } pos.needsUpdate = true; }
      // lights
      const lg = new THREE.Group(); lg.position.copy(m.position); group.add(lg);
      lightsFor(lg, o, kind === 'turbine' ? m.userData.lightY : h);
      // distance aids: 1-px line from the ground to the top, and the chart symbol at the top — v1.3 (Wayne, KSBA: a field of
      // red symbols over what are mostly buildings and light poles): only thin structures (masts, pylons, poles, stacks,
      // cranes, turbines, spires, wire spans) 100 ft AGL or taller get them; buildings, tanks and low items read as themselves
      const aid = opt.flag ? !!opt.flag(o) : THIN.has(kind) && o.agl >= 100;   // v1.4: the app may decide (Fly views: near the flight path)
      const lm = new THREE.LineBasicMaterial({ color: 0xff5a4a, transparent: true, opacity: .55, depthWrite: false }); mats.push(lm);
      const ln = new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, h, 0)]), lm); ln.position.copy(m.position); ln.renderOrder = 8; ln.visible = aid; group.add(ln);
      const sm = new THREE.SpriteMaterial({ map: tex.sym, transparent: true, opacity: 0, depthWrite: false, depthTest: false }); mats.push(sm);
      const sy = new THREE.Sprite(sm); sy.center.set(.5, 0); sy.position.set(P[0], Y(g) + h, P[1]); sy.renderOrder = 10; sy.visible = aid; group.add(sy);
      // footprint width of the solid parts (meshes only), so tick() can keep the structure at least a few pixels wide
      let wM = 2; { const bb = new THREE.Box3(); m.updateMatrixWorld(true); m.traverse(c => { if (c.isMesh) bb.expandByObject(c); }); if (!bb.isEmpty()){ const sz = bb.getSize(new THREE.Vector3()); wM = Math.max(.5, Math.min(sz.x, sz.z)); } }
      far.push({ aid, lm, sm, sy, base: m.position.clone(), m, wM, kind, parts: m.children.filter(c => c.isMesh) });   // guy wires and the like aren't widened
    });
    // wires
    const wirePts = [];
    const sag = (a, b, out) => { const span = a.distanceTo(b), d = Math.max(1.5, span * .035); for (let i = 0; i < 14; i++){ const t0 = i / 14, t1 = (i + 1) / 14;
      const p = t => new THREE.Vector3().lerpVectors(a, b, t).add(new THREE.Vector3(0, -d * 4 * t * (1 - t), 0)); out.push(p(t0), p(t1)); } };
    const tipW = (it, tp) => { const c = Math.cos(it.m.rotation.y), sn = Math.sin(it.m.rotation.y); return new THREE.Vector3(it.m.position.x + tp[0] * c, it.m.position.y + tp[1], it.m.position.z - tp[0] * sn); };
    pyl.forEach(a => a.nb.forEach(b => { if (pyl.indexOf(b) < pyl.indexOf(a)) return;
      const ta = a.m.userData.tips, tb = b.m.userData.tips;
      // match each conductor to the one on the same side of the line at the far pylon
      ta.forEach((tp, k) => { const A = tipW(a, tp); let best = null, bd = Infinity; tb.forEach(tq => { const Bq = tipW(b, tq), d = A.distanceTo(Bq) + Math.abs(tp[1] - tq[1]) * 3; if (d < bd){ bd = d; best = Bq; } }); if (best) sag(A, best, wirePts); }); }));
    cat.forEach(a => { if (!a.lead) return; const b = a.mate, A = new THREE.Vector3(a.m.position.x, a.m.position.y + a.h, a.m.position.z), B = new THREE.Vector3(b.m.position.x, b.m.position.y + b.h, b.m.position.z);
      const seg = []; sag(A, B, seg); wirePts.push(...seg);
      if (a.o.mark === 'S' || a.o.mark === 'P' || b.o.mark === 'S'){ const n = Math.max(2, Math.floor(A.distanceTo(B) / 60)); const cols = [C_ORANGE, C_WHITE, 0xf2c12e];
        for (let i = 1; i < n; i++){ const t = i / n, span = A.distanceTo(B), p = new THREE.Vector3().lerpVectors(A, B, t).add(new THREE.Vector3(0, -Math.max(1.5, span * .035) * 4 * t * (1 - t) - .5, 0));
          const ball = new THREE.Mesh(new THREE.SphereGeometry(.9, 10, 8), solid(cols[i % 3])); ball.position.copy(p); group.add(ball); } } });
    if (wirePts.length){ const wl = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(wirePts), wireMat); group.add(wl); }

    const tmp = new THREE.Vector3();
    function tick(camera, now){
      const t = (now || performance.now()) / 1000, fovK = 2 * Math.tan(camera.fov * Math.PI / 360) / Math.max(200, hPx());
      lights.forEach(L => { L.sp.getWorldPosition(tmp); const d = camera.position.distanceTo(tmp), k = d * fovK;
        let on = 1;
        if (L.mode === 'strobe') on = ((t * 40 / 60 + L.phase) % 1) < .12 ? 1 : 0;            // 40 flashes a minute
        else if (L.mode === 'sync') on = ((t * 30 / 60) % 1) < .35 ? 1 : .08;                  // wind-farm red, all together
        else if (L.mode.startsWith('seq')){ const i = +L.mode.slice(3); on = ((t * 60 / 60 - i * .12) % 1 + 1) % 1 < .1 ? 1 : 0; }
        L.sp.material.opacity = on; L.sp.scale.setScalar(Math.max(.8, L.px * k)); });
      spinners.forEach(S => { S.rot.rotation.x = S.a + t * S.w; });
      far.forEach(F => { const d = camera.position.distanceTo(F.base), f = Math.max(0, Math.min(1, (d - 1200) / 2300));
        F.lm.opacity = .55 + .35 * f; F.sm.opacity = f; F.sy.visible = F.aid && f > .01; const sc = 13 * d * fovK; F.sy.scale.set(sc * .8, sc, 1);
        // v1.1 (Wayne, KLGA: "no obstacles at all"): at true size a mast or pole is under a pixel wide a mile or two out. Like
        // ForeFlight, widen it (not taller) so it stays about 5 px across; buildings and other bulky shapes are left alone.
        if (THIN.has(F.kind)){ const px = F.wM / Math.max(1e-6, d * fovK), k = px < 5 ? 5 / px : 1; const s = Math.min(k, 40); F.parts.forEach(c => { c.scale.x = c.scale.z = s; }); } });
    }
    function dispose(){ group.traverse(c => { if (c.geometry) c.geometry.dispose(); }); mats.forEach(m => m.dispose()); Object.values(tex).forEach(t => t.dispose()); }
    // v1.6: the app's footprint buildings (buildings.js) can take over FAA buildings that fall on them: their own box is hidden
    // (lights, distance aids and labels stay); called again with a new set after each buildings rebuild
    function absorb(set){ items.forEach(it => { if (it.kind === 'bldg' && it.m) it.m.visible = !(set && set.has(it.o)); }); }
    return { group, tick, dispose, absorb, count: items.length };
  }

  window.GGP_OBS = { version: '1.6', load, typeName, lightName, markName, accText, jdIso, tip, scene, kindOf };
})();
