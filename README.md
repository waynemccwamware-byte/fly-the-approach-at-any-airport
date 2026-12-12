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
- Obstacles: `site/data/mx-obstacles.json` (FAA DOF, Mexico rows only) — outside Mexico the app says none are loaded.

Deep link: `?icao=KSBA[&rwy=25][&view=3d][&embed=1]`.
