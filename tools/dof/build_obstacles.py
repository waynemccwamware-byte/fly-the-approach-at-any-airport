#!/usr/bin/env python3
"""Build site/data/mx-obstacles.json from the FAA Daily Digital Obstacle File (DDOF).

Run weekly by .github/workflows/faa-obstacles.yml (keep this file the same in
airfield-kml-builder and emergency-airstrips-mexico).

Source: https://aeronav.faa.gov/Obst_Data/DAILY_DOF_CSV.ZIP, linked from
https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/DailyDOF/
The FAA's README says Mexico is covered only to a limited extent.

Usage:
  python3 tools/dof/build_obstacles.py              # download from the FAA
  python3 tools/dof/build_obstacles.py PATH.zip     # use a zip already on disk

Output (compact JSON):
  { "src": "FAA Daily Digital Obstacle File", "checked": "YYYY-MM-DD", "n": N,
    "cols": [...], "rows": [[lat, lon, type, agl_ft, amsl_ft, lighting, accuracy, oas, verified, yyyyddd], ...] }
Rows are only those with COUNTRY = MX, sorted by OAS number so a re-run with the same data gives the same file
(apart from "checked").
"""
import csv, datetime, io, json, os, sys, urllib.request, zipfile

URL = 'https://aeronav.faa.gov/Obst_Data/DAILY_DOF_CSV.ZIP'
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.normpath(os.path.join(HERE, '..', '..', 'site', 'data', 'mx-obstacles.json'))
COLS = ['lat', 'lon', 'type', 'agl', 'amsl', 'light', 'acc', 'oas', 'ver', 'jdate']


def load_zip(arg):
    if arg:
        with open(arg, 'rb') as f:
            return f.read()
    req = urllib.request.Request(URL, headers={'User-Agent': 'GeezerGeekPilot-apps/1.0 (weekly obstacle update)'})
    with urllib.request.urlopen(req, timeout=180) as r:
        return r.read()


def main():
    raw = load_zip(sys.argv[1] if len(sys.argv) > 1 else None)
    z = zipfile.ZipFile(io.BytesIO(raw))
    name = next(n for n in z.namelist() if n.upper().endswith('.CSV'))
    rows = []
    with z.open(name) as f:
        for x in csv.DictReader(io.TextIOWrapper(f, encoding='latin-1')):
            if (x.get('COUNTRY') or '').strip() != 'MX':
                continue
            try:
                rows.append([round(float(x['LATDEC']), 6), round(float(x['LONDEC']), 6), x['TYPE'].strip(),
                             int(x['AGL']), int(x['AMSL']), x['LIGHTING'].strip(), x['ACCURACY'].strip(),
                             x['OAS'].strip(), x['VERIFIED STATUS'].strip(), x['JDATE'].strip()])
            except (KeyError, ValueError):
                continue
    if len(rows) < 500:   # Mexico had 2,031 rows on 09-Dec-2026: far fewer means a broken download, keep the old file
        sys.exit(f'only {len(rows)} Mexican rows found; not writing {OUT}')
    rows.sort(key=lambda r: r[7])
    out = {'src': 'FAA Daily Digital Obstacle File', 'url': URL, 'checked': datetime.date.today().isoformat(),
           'n': len(rows), 'cols': COLS, 'rows': rows}
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, 'w') as f:
        json.dump(out, f, separators=(',', ':'))
        f.write('\n')
    print(f'{len(rows)} Mexican obstacles written to {OUT}')


if __name__ == '__main__':
    main()
