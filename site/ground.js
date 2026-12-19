/* GeezerGeek Pilot Apps — shared ground.js v1.0 (19-Dec-2026, Wayne: "let's preview the consistent set of apps").
   Runway grading for the 3-D views, so every Fly view puts its runways on the ground the same way:
   Fly the Approach and Mexican Airstrips (view3d.js) and Fly the Route (route3d.js). Copy it unchanged, byte for byte,
   from the newest app that has it (App Conventions §3s). window.GGP_GROUND.

   profiles(rws, elev) → grades
     rws:  [{ a: [x, z], b: [x, z], width: m, elevA: m | null, elevB: m | null }] (a and b: the runway's two ends, in the view's
           meters; elevA / elevB: published end elevations, e.g. OurAirports, or null)
     elev: (x, z) → the elevation model's height (m) at that point
     From view3d.js v1.52–v1.53 (Wayne, MMLT and KAVX): heights every ~30 m along the centerline, a rolling average over
     ~250 m (a crown or dip the model holds survives, e.g. Catalina's hump; its few-meter noise goes), then, where both end
     elevations are given, tilted to meet them exactly. Runways shorter than 50 m are skipped.
   grade(grades, x, z, h) → h graded: under each runway (plus 30 m each side and 60 m past each end) the ground is the
     runway's profile, blending back to h over the next 120 m. A picture aid only; terrain checks keep the raw model.
   prof(g, x, z) → the profile height (m) of runway g at the point's distance along it (ends held past the ends).
*/
(function(){
  const FLAT = 30, END = 60, BLEND = 120, WIN = 250;
  function profiles(rws, elev){
    const out = [];
    for (const rw of (rws || [])){
      const a = rw.a, b = rw.b; if (!a || !b) continue;
      const len = Math.hypot(b[0] - a[0], b[1] - a[1]); if (!(len >= 50)) continue;
      const ux = (b[0] - a[0]) / len, uz = (b[1] - a[1]) / len;
      const n = Math.max(4, Math.ceil(len / 30)), T = [], H = [];
      for (let i = 0; i <= n; i++){ const t = len * i / n, h = elev(a[0] + ux * t, a[1] + uz * t); if (isFinite(h)){ T.push(t); H.push(h); } }
      if (T.length < 3) continue;
      const S = T.map(t => { let sum = 0, c = 0; T.forEach((u, j) => { if (Math.abs(u - t) <= WIN / 2){ sum += H[j]; c++; } }); return sum / c; });
      const at = t => { if (t <= T[0]) return S[0]; for (let j = 1; j < T.length; j++) if (t <= T[j]){ const f = (t - T[j - 1]) / (T[j] - T[j - 1]); return S[j - 1] + (S[j] - S[j - 1]) * f; } return S[S.length - 1]; };
      const eA = rw.elevA, eB = rw.elevB, pin = eA != null && eB != null && isFinite(eA) && isFinite(eB), dA = pin ? eA - at(0) : 0, dB = pin ? eB - at(len) : 0;
      out.push({ a, ux, uz, len, half: (rw.width || 0) / 2 + FLAT, pinned: pin, prof: t => { const q = Math.max(0, Math.min(len, t)); return at(q) + dA + (dB - dA) * q / len; } });
    }
    return out;
  }
  function grade(grades, x, z, h){
    if (!grades || !grades.length || !isFinite(h)) return h;
    let best = 0, gh = h;
    for (const g of grades){
      const dx = x - g.a[0], dz = z - g.a[1], t = dx * g.ux + dz * g.uz, c = Math.abs(-dx * g.uz + dz * g.ux);
      const out = Math.max(0, c - g.half, -END - t, t - g.len - END); if (out >= BLEND) continue;
      const f = 1 - out / BLEND, w = f * f * (3 - 2 * f), line = g.prof(t);
      if (w > best){ best = w; gh = line; }
    }
    return h + (gh - h) * best;
  }
  const prof = (g, x, z) => g.prof((x - g.a[0]) * g.ux + (z - g.a[1]) * g.uz);
  window.GGP_GROUND = { version: '1.0', profiles, grade, prof, FLAT, END, BLEND, WIN };
})();
