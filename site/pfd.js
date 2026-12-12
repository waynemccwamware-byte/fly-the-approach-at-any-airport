/* GeezerGeek Pilot — shared pseudo-PFD (synthetic-vision style) for the "Pilot" view of Fly the approach / Fly the route.
   v1.0 (12-Dec-2026, Wayne: drop the cockpit/panel, show a FlySto-style PFD over the 3-D view instead).
   Drawn on one transparent canvas laid over the 3-D view; the 3-D camera itself is the "synthetic vision" background.
   - Attitude: conformal with the 3-D camera (pitch ladder and horizon line placed with the camera's own field of view, so the
     drawn horizon sits on the 3-D horizon), roll scale turning with the horizon and a fixed roll pointer, yellow aircraft
     symbol, green flight path marker (calm wind: no drift, so it sits on the centerline at the climb/descent angle).
   - Speed tape: GROUNDSPEED (the apps model no wind and no airspeed), so no V-speed color bands.
   - Altitude tape: MSL, cyan target-altitude bug and box, VSI scale beside it, AGL and load factor (1/cos bank) below it.
     No baro box (a fixed 29.92 would be decoration).
   - HSI: compass card on magnetic heading, magenta course pointer and CDI on the active leg, mode label (e.g. GPS TERM).
   v1.1 (12-Dec-2026, Wayne: subdue it so the terrain stays the focus): the scales (ladder, roll scale, horizon line, tape
   ticks and numbers, VSI, compass card) drawn at reduced opacity and lighter weight, tapes and boxes more see-through;
   only the live readouts (speed, altitude, heading, target) stay full white. Title line can sit below a banner (s.top).
   v1.2 (12-Dec-2026): the GS box under the speed tape is left out when it would run into a bar or profile strip (short views).
   Advisory only: a picture for getting to know the route or airstrip, not an instrument.
   API: const pfd = GGP_PFD.make(hostElement); pfd.show(true|false); const layout = pfd.draw(state);
   state = { fovDeg (camera's vertical field of view), pitchDeg, bankDeg (+ right), fpaDeg (flight path angle) | null,
     gsKt, altFt, vsFpm, tgtAltFt | null, aglFt | null, hdgMag, crsMag | null, dev (-1..1, + = aircraft right of course) | null,
     mode: ['GPS', 'TERM'], wpt: 'RWY 13', dist: '2.4 NM', title: 'RWY 13 · left traffic · downwind', bottom (px kept clear at
     the bottom, e.g. for a playback bar), lang: 'en' | 'es' }
   draw() returns { miniRoom, miniMaxW }: the free box at the lower left (height, width) for an inset map, or 0. */
(function(){
  const rad = d => d * Math.PI / 180;
  const n360 = a => (((Math.round(a) % 360) + 360) % 360) || 360;
  const pad3 = a => String(n360(a)).padStart(3, '0');
  const fmt = n => Math.round(n).toLocaleString('en-US');
  const FONT = 'Arial, Helvetica, sans-serif';
  const C = { mag: '#e14fe1', cyan: '#33e0ff', yel: '#ffd200', grn: '#1fe04a', tape: 'rgba(28,36,46,.3)', box: 'rgba(8,10,14,.8)', box2: 'rgba(8,10,14,.6)', dim: '#b8c4d0' };

  function make(host){
    const cv = document.createElement('canvas'); cv.className = 'ggp-pfd'; cv.hidden = true;
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:2';
    host.appendChild(cv);
    const x = cv.getContext('2d'); let W = 0, H = 0, D = 1;
    const fit = () => { const d = Math.min(2, window.devicePixelRatio || 1), w = host.clientWidth, h = host.clientHeight;
      if (w !== W || h !== H || d !== D){ W = w; H = h; D = d; cv.width = Math.max(1, Math.round(w * d)); cv.height = Math.max(1, Math.round(h * d)); } };
    const txt = (t, px, py, size, color, align = 'center', weight = 'bold', base = 'middle') => {
      x.font = `${weight} ${size}px ${FONT}`; x.textAlign = align; x.textBaseline = base; x.fillStyle = color; x.fillText(t, px, py); };
    const shadowOn = () => { x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 2; }, shadowOff = () => { x.shadowColor = 'transparent'; x.shadowBlur = 0; };

    function draw(s){
      fit(); x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      const ES = s.lang === 'es', narrow = W < 560, short = H < 460;
      const bot = Math.max(8, s.bottom || 8);
      const cx = W / 2, cy = H / 2;                       // the 3-D camera's center = the attitude reference
      const f = (H / 2) / Math.tan(rad((s.fovDeg || 60) / 2));   // px per unit tangent (conformal)
      const yOf = p => -f * Math.tan(rad(Math.max(-80, Math.min(80, p - s.pitchDeg))));   // world elevation p → y (pre-roll)
      const fs = narrow ? .86 : 1;                          // type scale on phones

      // ---- layout ----
      const sideL = narrow ? 56 : Math.max(62, W * .08), sideR = narrow ? 6 : Math.max(16, W * .06);
      const spdW = narrow ? 50 : 68, altW = narrow ? 60 : 80, vsiW = narrow ? 18 : 24;
      const xs = sideL, xa = W - sideR - vsiW - altW;
      const midW = xa - (xs + spdW);
      // HSI below the attitude: its heading box clear of the attitude's middle; on short screens (phone on its side) only
      // the top of the card shows above the bottom bar
      const Rfit = (H - bot - 6 - 36 - (cy + 70)) / 2, arc = Rfit < 46;
      const R = arc ? Math.max(48, Math.min(90, midW * .3)) : Math.max(46, Math.min(112, Rfit, midW * .36));
      const hcy = arc ? H - bot + R * .4 : H - bot - R - 6;   // HSI center
      const topLim = 44;
      let half = Math.min(narrow ? 150 : 190, H * .3, cy - topLim - 26);
      half = Math.max(60, Math.min(half, (H - bot - 34) - cy));
      const ty0 = cy - half, ty1 = cy + half;
      const gsBoxY = ty1 + 6;                               // GS box under the speed tape
      const miniTop = gsBoxY + 30, miniRoom = Math.max(0, Math.round(H - bot - 8 - miniTop));
      const miniMaxW = Math.max(0, Math.round(cx - R - 22 - 8));

      // ---- horizon line, pitch ladder, roll scale (turn with the bank) ----
      const rl = Math.max(70, Math.min(midW * .42, half * 1.05, 190));   // ladder half-height (clip radius)
      const ra = Math.min(rl + 16, cy - 30);                // roll scale radius
      x.save(); x.translate(cx, cy); x.rotate(-rad(s.bankDeg));
      shadowOn(); x.globalAlpha = .62;
      x.strokeStyle = '#fff'; x.lineWidth = 1.2; x.beginPath(); x.moveTo(-2 * W, yOf(0)); x.lineTo(2 * W, yOf(0)); x.stroke();   // horizon
      x.save(); x.beginPath(); x.arc(0, 0, rl, 0, 2 * Math.PI); x.clip();
      for (let p = -30; p <= 30; p += 2.5){ if (!p) continue; const y = yOf(p); if (Math.abs(y) > rl + 10) continue;
        const ten = p % 10 === 0, five = p % 5 === 0, w = (ten ? .34 : five ? .2 : .1) * rl;
        x.lineWidth = ten ? 1.4 : 1.1; x.beginPath(); x.moveTo(-w, y); x.lineTo(w, y); x.stroke();
        if (five){ const lab = String(Math.abs(p)); txt(lab, -w - 8, y, 13 * fs, '#fff', 'right'); txt(lab, w + 8, y, 13 * fs, '#fff', 'left'); } }
      x.restore();
      // roll scale: arc with ticks at 10, 20, 30 (long), 45, 60 (long), zero index triangle
      x.strokeStyle = '#fff'; x.fillStyle = '#fff'; x.lineWidth = 1.8;
      x.beginPath(); x.arc(0, 0, ra, rad(-90 - 60), rad(-90 + 60)); x.stroke();
      [10, 20, 30, 45, 60].forEach(a => [-1, 1].forEach(sg => { x.save(); x.rotate(rad(sg * a));
        const L = a === 30 || a === 60 ? 14 : 8; x.beginPath(); x.moveTo(0, -ra); x.lineTo(0, -ra - L); x.stroke(); x.restore(); }));
      x.beginPath(); x.moveTo(0, -ra - 2); x.lineTo(-8, -ra - 15); x.lineTo(8, -ra - 15); x.closePath(); x.fill();
      // flight path marker
      x.globalAlpha = .9;
      if (s.fpaDeg != null){ const y = yOf(s.fpaDeg), r = 8;
        if (Math.abs(y) < rl){ x.strokeStyle = C.grn; x.lineWidth = 2.4; x.beginPath(); x.arc(0, y, r, 0, 2 * Math.PI);
          x.moveTo(-r, y); x.lineTo(-r - 10, y); x.moveTo(r, y); x.lineTo(r + 10, y); x.moveTo(0, y - r); x.lineTo(0, y - r - 7); x.stroke(); } }
      shadowOff(); x.restore();
      // fixed roll pointer (just inside the arc)
      x.save(); x.translate(cx, cy); x.globalAlpha = .7; x.fillStyle = '#fff'; x.strokeStyle = '#000'; x.lineWidth = 1;
      x.beginPath(); x.moveTo(0, -ra + 3); x.lineTo(-8, -ra + 15); x.lineTo(8, -ra + 15); x.closePath(); x.fill(); x.stroke();
      // aircraft symbol (yellow delta) and level bars
      x.globalAlpha = .88;
      const L = Math.min(92, rl * .62);
      x.fillStyle = C.yel; x.strokeStyle = '#000'; x.lineWidth = 1.2;
      [-1, 1].forEach(sg => { x.beginPath(); x.moveTo(0, 0); x.lineTo(sg * L, 17); x.lineTo(sg * L * .55, 17); x.lineTo(0, 7); x.closePath(); x.fill(); x.stroke();
        const bx = sg * Math.min(rl + 12, midW / 2 - 50); x.beginPath(); x.rect(sg > 0 ? bx : bx - 40, -4, 40, 8); x.fill(); x.stroke(); });
      x.restore();

      // ---- speed tape (groundspeed) ----
      { const ppk = (2 * half) / 60, v = s.gsKt;
        x.fillStyle = C.tape; x.fillRect(xs, ty0, spdW, ty1 - ty0);
        x.save(); x.beginPath(); x.rect(xs, ty0, spdW, ty1 - ty0); x.clip(); shadowOn(); x.globalAlpha = .68;
        x.strokeStyle = '#fff'; x.lineWidth = 1.5;
        for (let k = Math.floor((v - 35) / 5) * 5; k <= v + 35; k += 5){ if (k < 0) continue; const y = cy - (k - v) * ppk;
          x.beginPath(); x.moveTo(xs + spdW, y); x.lineTo(xs + spdW - (k % 10 ? 7 : 12), y); x.stroke();
          if (k % 10 === 0) txt(String(k), xs + spdW - 16, y, 15 * fs, '#fff', 'right'); }
        shadowOff(); x.restore();
        // current value box with a pointer
        const bh = 30, bw = spdW - 4; x.fillStyle = C.box; x.strokeStyle = '#fff'; x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(xs, cy - bh / 2); x.lineTo(xs + bw, cy - bh / 2); x.lineTo(xs + bw, cy - 6); x.lineTo(xs + bw + 8, cy); x.lineTo(xs + bw, cy + 6);
        x.lineTo(xs + bw, cy + bh / 2); x.lineTo(xs, cy + bh / 2); x.closePath(); x.fill(); x.stroke();
        txt(String(Math.round(v)), xs + bw - 6, cy + 1, 20 * fs, '#fff', 'right');
        if (gsBoxY + 22 <= H - bot){ x.fillStyle = C.box2; x.fillRect(xs, gsBoxY, spdW, 22); x.strokeStyle = '#4a5462'; x.strokeRect(xs + .5, gsBoxY + .5, spdW - 1, 21);
        txt('GS', xs + 5, gsBoxY + 11.5, 10 * fs, C.dim, 'left'); txt(narrow ? String(Math.round(v)) : `${Math.round(v)} KT`, xs + spdW - 5, gsBoxY + 11.5, 12 * fs, '#fff', 'right'); } }

      // ---- altitude tape, target bug, VSI ----
      { const ppf = (2 * half) / 600, a = s.altFt, yA = ft => cy - (ft - a) * ppf;
        x.fillStyle = C.tape; x.fillRect(xa, ty0, altW, ty1 - ty0); x.fillRect(xa + altW + 2, ty0 + half * .1, vsiW - 2, (ty1 - ty0) - half * .2);
        x.save(); x.beginPath(); x.rect(xa, ty0, altW, ty1 - ty0); x.clip(); shadowOn(); x.globalAlpha = .68;
        x.strokeStyle = '#fff'; x.lineWidth = 1.5;
        for (let k = Math.floor((a - 360) / 20) * 20; k <= a + 360; k += 20){ const y = yA(k);
          x.beginPath(); x.moveTo(xa, y); x.lineTo(xa + (k % 100 ? 6 : 12), y); x.stroke();
          if (k % 100 === 0) txt(fmt(k).replace(',', ''), xa + 16, y, 15 * fs, '#fff', 'left'); }
        shadowOff();
        if (s.tgtAltFt != null){ const y = Math.max(ty0 + 6, Math.min(ty1 - 6, yA(s.tgtAltFt)));   // the bug, parked at the tape's end when off scale
          x.globalAlpha = 1; x.fillStyle = C.cyan; x.beginPath(); x.moveTo(xa, y - 10); x.lineTo(xa + 9, y - 10); x.lineTo(xa + 9, y - 4); x.lineTo(xa + 4, y); x.lineTo(xa + 9, y + 4); x.lineTo(xa + 9, y + 10); x.lineTo(xa, y + 10); x.closePath(); x.fill(); }
        x.restore();
        // target altitude box above the tape
        x.fillStyle = C.box2; x.fillRect(xa, ty0 - 26, altW + vsiW, 24); x.strokeStyle = '#4a5462'; x.strokeRect(xa + .5, ty0 - 25.5, altW + vsiW - 1, 23);
        if (s.tgtAltFt != null){ x.fillStyle = C.cyan; x.fillRect(xa + 6, ty0 - 20, 8, 12); txt(String(Math.round(s.tgtAltFt)), xa + altW + vsiW - 6, ty0 - 13.5, 16 * fs, C.cyan, 'right'); }
        else txt('- - - -', xa + (altW + vsiW) / 2, ty0 - 13.5, 14 * fs, C.dim);
        // current value box with a pointer
        const bh = 30; x.fillStyle = C.box; x.strokeStyle = '#fff'; x.lineWidth = 1.2;
        x.beginPath(); x.moveTo(xa + 2, cy - bh / 2); x.lineTo(xa + altW, cy - bh / 2); x.lineTo(xa + altW, cy + bh / 2); x.lineTo(xa + 2, cy + bh / 2);
        x.lineTo(xa + 2, cy + 6); x.lineTo(xa - 6, cy); x.lineTo(xa + 2, cy - 6); x.closePath(); x.fill(); x.stroke();
        txt(fmt(Math.round(a / 10) * 10).replace(',', ''), xa + altW - 5, cy + 1, 19 * fs, '#fff', 'right');
        // VSI: ±2,000 fpm
        const vx = xa + altW + 2, vh = half * .8, yV = fpm => cy - Math.max(-1, Math.min(1, fpm / 2000)) * vh;
        x.save(); x.globalAlpha = .68; x.strokeStyle = '#fff'; x.lineWidth = 1.2; shadowOn();
        [-2000, -1500, -1000, -500, 500, 1000, 1500, 2000].forEach(k => { const y = yV(k), big = k % 1000 === 0;
          x.beginPath(); x.moveTo(vx, y); x.lineTo(vx + (big ? 8 : 5), y); x.stroke(); if (big) txt(String(Math.abs(k / 1000)), vx + 10, y, 11 * fs, '#fff', 'left'); });
        shadowOff(); x.restore();
        const vs = s.vsFpm || 0, yv = yV(vs); x.fillStyle = C.box; x.strokeStyle = '#fff';
        const vbw = vsiW + (narrow ? 22 : 26), vfit = vx + vbw <= W - 2;
        if (Math.abs(vs) >= 100 && vfit){ const bw = vbw; x.beginPath(); x.moveTo(vx, yv); x.lineTo(vx + 7, yv - 9); x.lineTo(vx + bw, yv - 9); x.lineTo(vx + bw, yv + 9); x.lineTo(vx + 7, yv + 9); x.closePath(); x.fill(); x.stroke();
          txt(String(Math.round(vs / 50) * 50), vx + bw - 3, yv + 1, 11 * fs, '#fff', 'right'); }
        else { x.beginPath(); x.moveTo(vx, yv); x.lineTo(vx + 8, yv - 6); x.lineTo(vx + 8, yv + 6); x.closePath(); x.fill(); x.stroke(); }
        // AGL and load factor under the tape
        const by = ty1 + 6, bw2 = altW + vsiW, bh2 = vfit ? 40 : 58; x.fillStyle = C.box2; x.fillRect(xa, by, bw2, bh2); x.strokeStyle = '#4a5462'; x.strokeRect(xa + .5, by + .5, bw2 - 1, bh2 - 1);
        if (!vfit){ txt('VS', xa + 6, by + 47, 11 * fs, C.dim, 'left'); txt(Math.abs(vs) < 100 ? '0' : String(Math.round(vs / 50) * 50), xa + bw2 - 6, by + 47, 13 * fs, '#fff', 'right'); }
        const agl = s.aglFt;
        txt('AGL', xa + 6, by + 11, 11 * fs, C.dim, 'left');
        if (agl != null) txt(agl < -1 ? (ES ? 'TERRENO' : 'TERRAIN') : fmt(Math.round(Math.max(0, agl) / 10) * 10), xa + bw2 - 6, by + 11, 13 * fs, agl < -1 ? '#ff5a4a' : agl < 500 ? '#ffb000' : '#fff', 'right');
        const g = 1 / Math.cos(rad(Math.min(80, Math.abs(s.bankDeg || 0))));
        txt('G', xa + 6, by + 29, 11 * fs, C.dim, 'left'); txt(g.toFixed(1), xa + bw2 - 6, by + 29, 13 * fs, C.dim, 'right'); }

      // ---- HSI ----
      { const hdg = s.hdgMag;
        x.save(); if (arc){ x.beginPath(); x.rect(0, 0, W, H - bot - 2); x.clip(); } x.translate(cx, hcy);
        x.fillStyle = 'rgba(8,12,18,.22)'; x.beginPath(); x.arc(0, 0, R + 2, 0, 2 * Math.PI); x.fill();
        shadowOn();
        x.save(); x.globalAlpha = .62; x.rotate(rad(-hdg));
        x.strokeStyle = '#fff'; x.lineWidth = 1.3;
        for (let a = 0; a < 360; a += 5){ x.save(); x.rotate(rad(a)); x.lineWidth = a % 10 ? 1 : 1.7; x.beginPath(); x.moveTo(0, -R); x.lineTo(0, -R + (a % 10 ? 6 : 11)); x.stroke();
          if (a % 30 === 0) txt(a % 90 ? String(a / 10) : 'NESW'[a / 90], 0, -R + (R > 60 ? 22 : 18), (a % 90 ? 13 : 15) * fs * (R > 60 ? 1 : .85), '#fff');
          x.restore(); }
        x.restore();
        x.globalAlpha = .8;
        if (s.mode){ const my = -R * .3; txt(s.mode[0], -R * .42, my, 12 * fs, C.mag); txt(s.mode[1] || '', R * .42, my, 12 * fs, C.mag); }
        if (s.crsMag != null){
          x.save(); x.globalAlpha = .85; x.rotate(rad(s.crsMag - hdg));
          x.fillStyle = 'rgba(255,255,255,.75)'; [-2, -1, 1, 2].forEach(i => { x.beginPath(); x.arc(i * R * .2, 0, 2.6, 0, 2 * Math.PI); x.fill(); });
          x.strokeStyle = C.mag; x.fillStyle = C.mag; x.lineWidth = 4; x.lineCap = 'butt';
          x.beginPath(); x.moveTo(0, -R + 14); x.lineTo(0, -R * .45); x.moveTo(0, R * .45); x.lineTo(0, R - 6); x.stroke();
          x.beginPath(); x.moveTo(0, -R + 4); x.lineTo(-7, -R + 16); x.lineTo(7, -R + 16); x.closePath(); x.fill();
          const d = Math.max(-1, Math.min(1, s.dev || 0)) * R * .4;   // right of course: the bar shows the course to the left
          x.beginPath(); x.moveTo(-d, -R * .42); x.lineTo(-d, R * .42); x.stroke();
          x.restore(); }
        shadowOff();
        // own aircraft
        x.globalAlpha = .85; x.fillStyle = '#fff'; x.beginPath(); x.moveTo(0, -10); x.lineTo(2, -3); x.lineTo(10, 1); x.lineTo(10, 3); x.lineTo(2, 2); x.lineTo(1.5, 7); x.lineTo(4.5, 9); x.lineTo(-4.5, 9); x.lineTo(-1.5, 7); x.lineTo(-2, 2); x.lineTo(-10, 3); x.lineTo(-10, 1); x.lineTo(-2, -3); x.closePath(); x.fill();
        x.restore();
        // lubber line and heading box
        x.fillStyle = 'rgba(255,255,255,.8)'; x.beginPath(); x.moveTo(cx, hcy - R + 3); x.lineTo(cx - 6, hcy - R - 6); x.lineTo(cx + 6, hcy - R - 6); x.closePath(); x.fill();
        const hb = narrow ? 50 : 58; x.fillStyle = C.box; x.fillRect(cx - hb / 2, hcy - R - 32, hb, 24); x.strokeStyle = '#fff'; x.lineWidth = 1; x.strokeRect(cx - hb / 2 + .5, hcy - R - 31.5, hb - 1, 23);
        txt(pad3(hdg) + '°', cx, hcy - R - 19.5, 17 * fs, '#fff');
        // course (right of the heading box) and next point (left)
        const ly = hcy - R - 20;
        if (s.crsMag != null){ x.fillStyle = C.box2; const t = `${pad3(s.crsMag)}°`;
          x.font = `bold ${15 * fs}px ${FONT}`; const w = x.measureText(t).width + (narrow ? 34 : 40);
          x.fillRect(cx + hb / 2 + 6, ly - 12, w, 24); txt('CRS', cx + hb / 2 + 11, ly, 11 * fs, C.dim, 'left'); txt(t, cx + hb / 2 + 6 + w - 5, ly, 15 * fs, C.mag, 'right'); }
        if (s.wpt){ x.font = `bold ${12 * fs}px ${FONT}`; const t = s.wpt + (s.dist ? '  ' + s.dist : ''), w = x.measureText(t).width + 12;
          x.fillStyle = C.box2; x.fillRect(cx - hb / 2 - 6 - w, ly - 12, w, 24); txt(t, cx - hb / 2 - 12, ly, 12 * fs, C.mag, 'right'); } }

      // ---- title line (what's being flown) ----
      if (s.title){ const t0 = s.top || 10; x.font = `600 ${12 * fs}px ${FONT}`; const w = Math.min(W - 120, x.measureText(s.title).width + 16);
        x.fillStyle = C.box2; x.fillRect(cx - w / 2, t0, w, 20); txt(s.title, cx, t0 + 10.5, 12 * fs, C.dim, 'center', '600'); }

      return { miniRoom, miniMaxW };
    }
    return { el: cv, draw, show(on){ cv.hidden = !on; if (!on){ x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); } } };
  }
  window.GGP_PFD = { make, version: '1.2' };
})();
