# Fly the Approach — at any Airport* (GeezerGeek Pilot)

\* Pattern and visual approaches, at any ICAO airport worldwide. Advisory only: not for navigation or training.

Pick an airport, see its traffic pattern and visual approaches in 2-D and 3-D, and fly the approach.
Derived on 12-Dec-2026 from [Mexican Airstrips for your EFB and Sim](https://github.com/waynemccwamware-byte/airfield-kml-builder)
v1.54, whose ICAO preview mode became this whole app.

- `site/index.html` — the app. It still carries the parent page's AFAC / ForeFlight / X-Plane code paths, which never run
  here (`html.icao` is always set); to be trimmed.
- `site/view3d.js`, `site/pfd.js` — shared with Mexican Airstrips (and pfd.js with Fly the Route); keep in step (App Conventions §3g).
- `netlify/functions/apt.js` — airports and runways from OurAirports (public domain), `?id=` and `?q=` name search.
- `netlify/functions/nasrapt.js` — US airports from the FAA's 28-day NASR APT group: right-hand traffic per runway end,
  TPA where published, surveyed runway ends and elevations, displaced thresholds, VGSI angle and TCH.
  `?id=SBA`, `?action=meta`, `?action=inspect&id=SBA`. Built tables live in Netlify Blobs (store `fly-the-approach-nasr`).
- `netlify/functions/osm.js`, `osmbld.js`, `msbld.js`, `terrain.js` — OpenStreetMap shapes, 3-D buildings, terrain tiles (as in Mexican Airstrips).
- Instrument approaches (v0.27, US): `site/data/cifp/<IDENT>.json` per airport plus `meta.json`, built from the FAA's
  Coded Instrument Flight Procedures (ARINC 424-18) by `tools/cifp/build_cifp.py`, run daily by `.github/workflows/faa-cifp.yml`
  (it does nothing until a new 28-day cycle is in effect; only changed airports are committed). Raw records for a few airports
  are kept in `tools/cifp/sample/` for checking the decode. The page turns them into flyable starts (`iapList`); `view3d.js`
  flies them (v1.75). Phase 1: straight-in transitions and vectors to final; phase 2: course reversals and missed approaches.
- Minimums (v0.41): `netlify/functions/minimums.js` finds the picked approach's plate through the FAA's d-TPP search page and
  `netlify/lib/minimums.js` reads its table by text position (pdf.js kept in `netlify/lib/pdfjs`, no npm). Categories A to C. A line is
  returned only when each altitude agrees with the height printed beside it; otherwise the page says to see the current chart.
- Obstacles: `site/data/mx-obstacles.json` (FAA DOF, Mexico rows only) — outside Mexico the app says none are loaded.

Deep link: `?icao=KSBA[&rwy=25][&view=3d][&embed=1]`.

Shared approach (v0.6, the Fly panel's **Share the approach**): `?icao=KTEX&rwy=09&fly=R&entry=45&ac=low&gs=90[&patw=0.75][&final=5]`
— `fly` = `L` / `R` (pattern), `5` / `3` / `1` (NM straight-in) or `I` (instrument, v0.27: `&iap=R32-Z&tr=ROUTT`, `tr=VTF` = vectors to final); `entry` = `45` or `mid` (pattern only); `ac` = `low` / `high`;
`gs` = 90 / 120 / 140 (approach categories A / B / C; old links' 75 / 100 / 125 go to the nearest). Opens in 3-D with the aircraft paused at the start of that approach, one Fly button away, once the
terrain checks are in; if something can't be followed as sent, the Fly panel opens with a note. Nothing is saved on the
visitor's device and their language is kept.
