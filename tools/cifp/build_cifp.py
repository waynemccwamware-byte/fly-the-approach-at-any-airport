#!/usr/bin/env python3
"""Build site/data/cifp/ from the FAA's Coded Instrument Flight Procedures (CIFP), one JSON file per airport.

Fly the Approach v0.27 (17-Dec-2026, Wayne): instrument approaches, phase 1. Run by .github/workflows/faa-cifp.yml
(daily; does nothing unless the FAA's current cycle is newer than the one built). Claude's workspace can't reach
faa.gov, the GitHub runner can (as for tools/dof/build_obstacles.py).

Source: https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/cifp/download/
        -> https://aeronav.faa.gov/Upload_313-d/cifp/CIFP_YYMMDD.zip (FAACIFP18: ARINC 424-18, 132-column records)
The FAA supplies no data dictionary; the column positions below are ARINC 424-18's, checked against the raw records
this script saves for a few airports in tools/cifp/sample/ (see SAMPLES).

Usage:
  python3 tools/cifp/build_cifp.py                 # current cycle from the FAA, skip if already built
  python3 tools/cifp/build_cifp.py --force         # rebuild even if the cycle is the same
  python3 tools/cifp/build_cifp.py PATH.zip        # a zip already on disk (cycle read from the file)

Output:
  site/data/cifp/meta.json  {"src": ..., "eff": "2026-11-26", "zip": "CIFP_261126.zip", "built": "...", "n": N}
  site/data/cifp/<IDENT>.json per airport with approaches (IDENT as CIFP spells it: KSBA, PHNL, L52 ...):
    {"apt": "KSBA", "rw": {"RW25": [lat, lon, thrElevFt|null, tchFt|null, dispFt|null], ...},
     "fx": {"FIX": [lat, lon], ...},            every fix the approaches name (legs, arc centres, recommended navaids)
     "ap": [{"id": "R25", "rt": "R", "rwy": "25", "suf": "", "fin": [leg, ...], "tr": {"TRANS": [leg, ...]}, "ma": [leg, ...]}]}
  leg = {"f": fix, "d": 4-char waypoint description, "pt": path terminator, "td": turn dir, "nav": recommended navaid,
         "rho": NM, "th": theta deg, "crs": course deg (magnetic; true if "crsT"), "dst": NM, "min": minutes (holds),
         "ad": altitude description, "a1": ft, "a2": ft, "spd": kt, "va": vertical angle deg (negative = descending),
         "cf": arc centre fix, "r": arc radius NM}  (keys left out when empty)
  Files are only rewritten when their content changes, and the cycle lives only in meta.json, so a new cycle
  commits just the airports whose procedures changed.
"""
import datetime, io, json, os, re, sys, urllib.request, zipfile

PAGE = 'https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/cifp/download/'
ZIP_URL = 'https://aeronav.faa.gov/Upload_313-d/cifp/CIFP_{}.zip'
UA = {'User-Agent': 'GeezerGeekPilot-apps/1.0 (Fly the Approach CIFP update)'}
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.normpath(os.path.join(HERE, '..', '..'))
OUT = os.path.join(ROOT, 'site', 'data', 'cifp')
SAMPLE_DIR = os.path.join(HERE, 'sample')
SAMPLES = ['KSBS', 'KSBA', 'KSAN', 'KTEX', 'KEGE', 'KASE']   # raw records kept for checking the decode


def get(url, timeout=180):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read()


def current_cycle(today):
    """The newest CIFP_yymmdd.zip on the FAA's download page that is already in effect."""
    try:
        html = get(PAGE, 60).decode('utf-8', 'replace')
        ds = sorted(set(re.findall(r'CIFP_(\d{6})\.zip', html)))
        ok = [d for d in ds if datetime.date(2000 + int(d[:2]), int(d[2:4]), int(d[4:])) <= today]
        if ok:
            return ok[-1], 'page'
    except Exception as e:  # fall back to 28-day arithmetic from a known cycle
        print('download page not read:', e)
    base = datetime.date(2026, 11, 26)
    n = (today - base).days // 28
    d = base + datetime.timedelta(days=28 * n)
    return d.strftime('%y%m%d'), 'arithmetic'


# ---------- ARINC 424 helpers (1-based columns as in the spec) ----------
def col(line, a, b=None):
    return line[a - 1:(b if b else a)]


def latlon(s):
    """'N34253085W119504020' style: N DD MM SS ss / W DDD MM SS ss -> (lat, lon) or None"""
    m = re.match(r'([NS])(\d{2})(\d{2})(\d{4})([EW])(\d{3})(\d{2})(\d{4})', s)
    if not m:
        return None
    la = int(m[2]) + int(m[3]) / 60 + int(m[4]) / 360000
    lo = int(m[6]) + int(m[7]) / 60 + int(m[8]) / 360000
    return [round(-la if m[1] == 'S' else la, 6), round(-lo if m[5] == 'W' else lo, 6)]


def num(s, scale=1.0):
    s = s.strip()
    if not s or not re.fullmatch(r'[+-]?\d+', s):
        return None
    return int(s) / scale


def alt(s):
    s = s.strip()
    if not s:
        return None
    if s.startswith('FL') and s[2:].isdigit():
        return int(s[2:]) * 100
    return int(s) if re.fullmatch(r'-?\d+', s) else None


def course(s):
    """'2530' = 253.0 magnetic; '253T' = 253 true"""
    s = s.strip()
    if re.fullmatch(r'\d{4}', s):
        return int(s) / 10, False
    if re.fullmatch(r'\d{3}T', s):
        return float(s[:3]), True
    return None, False


def parse_leg(L):
    leg = {
        'f': col(L, 30, 34).strip(), 'fs': col(L, 37, 38), 'd': col(L, 40, 43), 'td': col(L, 44).strip(),
        'pt': col(L, 48, 49).strip(), 'nav': col(L, 51, 54).strip(), 'navs': col(L, 79, 80),
        'r': num(col(L, 57, 62), 1000), 'th': num(col(L, 63, 66), 10), 'rho': num(col(L, 67, 70), 10),
        'ad': col(L, 83).strip(), 'a1': alt(col(L, 85, 89)), 'a2': alt(col(L, 90, 94)),
        'spd': num(col(L, 100, 102)), 'va': num(col(L, 103, 106), 100),
        'cf': col(L, 107, 111).strip(), 'cfs': col(L, 115, 116),
    }
    if not leg['va']:
        leg['va'] = None              # '000' or blank: no vertical angle coded
    if leg['pt'] != 'RF':
        leg['cf'] = ''                # cols 107-111 carry other things on non-arc legs (e.g. the MAP on a FAF record)
    c, true = course(col(L, 71, 74))
    if c is not None:
        leg['crs'] = c
        if true:
            leg['crsT'] = 1
    ds = col(L, 75, 78).strip()
    if ds.startswith('T') and ds[1:].isdigit():
        leg['min'] = int(ds[1:]) / 10
    elif ds.isdigit():
        leg['dst'] = int(ds) / 10
    return leg


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    force = '--force' in sys.argv
    today = datetime.datetime.now(datetime.timezone.utc).date()
    meta_path = os.path.join(OUT, 'meta.json')
    old = {}
    if os.path.exists(meta_path):
        with open(meta_path) as f:
            old = json.load(f)
    if args:
        with open(args[0], 'rb') as f:
            raw = f.read()
        cyc = re.search(r'(\d{6})', os.path.basename(args[0]))
        yymmdd, how = (cyc[1] if cyc else '000000'), 'file'
    else:
        yymmdd, how = current_cycle(today)
        if old.get('zip') == 'CIFP_%s.zip' % yymmdd and not force:
            print('CIFP_%s already built; nothing to do' % yymmdd)
            return
        print('downloading CIFP_%s (%s)' % (yymmdd, how))
        raw = get(ZIP_URL.format(yymmdd), 600)
    z = zipfile.ZipFile(io.BytesIO(raw))
    name = next(n for n in z.namelist() if 'FAACIFP' in n.upper())
    text = z.read(name).decode('latin-1')
    lines = text.splitlines()
    print(name, len(lines), 'records')

    wp_e, wp_t, vor, ndb, ndb_t, rwy, procs, samples = {}, {}, {}, {}, {}, {}, {}, {}
    for L in lines:
        if len(L) < 132 or L[0] not in 'ST':
            continue
        sec, sub = L[4], L[5]
        if sec == 'P':
            apt, sub = col(L, 7, 10).strip(), L[12]
            if apt in SAMPLES and sub in 'CFGIPN':
                samples.setdefault(apt, []).append(L)
            if sub == 'F':           # approach procedure leg
                if col(L, 39) not in '01':
                    continue          # continuation records
                pid, rt, tr = col(L, 14, 19).strip(), col(L, 20), col(L, 21, 25).strip()
                procs.setdefault(apt, {}).setdefault(pid, []).append((rt, tr, int(col(L, 27, 29)), parse_leg(L)))
            elif sub == 'C':         # terminal waypoint
                if col(L, 22) in '01':
                    p = latlon(col(L, 33, 51))
                    if p:
                        wp_t[(apt, col(L, 14, 18).strip())] = p
            elif sub == 'G':         # runway
                if col(L, 22) in '01':
                    p = latlon(col(L, 33, 51))
                    if p:
                        rwy[(apt, col(L, 14, 18).strip())] = p + [num(col(L, 67, 71)), num(col(L, 76, 77)), num(col(L, 72, 75))]
            elif sub == 'N':         # terminal NDB
                if col(L, 22) in '01':
                    p = latlon(col(L, 33, 51))
                    if p:
                        ndb_t[(apt, col(L, 14, 17).strip())] = p
        elif sec == 'E' and sub == 'A':
            if col(L, 22) in '01':
                p = latlon(col(L, 33, 51))
                if p:
                    wp_e[(col(L, 14, 18).strip(), col(L, 20, 21))] = p
        elif sec == 'D':
            if col(L, 22) in '01':
                p = latlon(col(L, 33, 51)) or latlon(col(L, 56, 74))   # VOR position, else DME position
                if p:
                    (ndb if sub == 'B' else vor)[(col(L, 14, 17).strip(), col(L, 20, 21))] = p

    # lookups by ident alone as a fallback (the ICAO region on the leg can differ from the fix record's)
    by_id = {}
    for d in (wp_e, vor, ndb):
        for (i, _), p in d.items():
            by_id.setdefault(i, p)

    def fix_pos(apt, ident, sect):
        if not ident:
            return None
        s0, s1 = sect[0], sect[1]
        if s0 == 'P' and s1 == 'C':
            return wp_t.get((apt, ident)) or by_id.get(ident)
        if s0 == 'P' and s1 == 'G':
            r = rwy.get((apt, ident))
            return r[:2] if r else None
        if s0 == 'P' and s1 == 'N':
            return ndb_t.get((apt, ident)) or by_id.get(ident)
        if s0 == 'D' and s1 == 'B':
            return next((p for (i, _), p in ndb.items() if i == ident), None) or by_id.get(ident)
        if s0 == 'D':
            return next((p for (i, _), p in vor.items() if i == ident), None) or by_id.get(ident)
        return by_id.get(ident) or wp_t.get((apt, ident))

    os.makedirs(OUT, exist_ok=True)
    keep, written, unresolved = set(), 0, 0
    for apt, pp in sorted(procs.items()):
        fx, aps = {}, []
        for pid, rows in sorted(pp.items()):
            rows.sort(key=lambda r: (r[1] != '', r[1], r[2]))
            fin_rt = next((r[0] for r in rows if r[0] != 'A'), None)
            if not fin_rt:
                continue
            m = re.match(r'^[A-Z](\d{2}[LRC]?)(?:-?([A-Z]))?$', pid)   # e.g. R25, I07, R32-Z, L16R
            ap = {'id': pid, 'rt': fin_rt, 'rwy': m[1] if m else '', 'suf': (m[2] or '') if m else '', 'fin': [], 'tr': {}, 'ma': []}
            for rt, tr, seq, leg in rows:
                for key, sk in (('f', 'fs'), ('cf', 'cfs'), ('nav', 'navs')):
                    if leg.get(key) and leg[key] not in fx:
                        p = fix_pos(apt, leg[key], leg[sk])
                        if p:
                            fx[leg[key]] = p
                        elif key == 'f':
                            unresolved += 1
                clean = {k: v for k, v in leg.items() if k not in ('fs', 'cfs', 'navs') and v not in (None, '', '    ')}
                if rt == 'A':
                    ap['tr'].setdefault(tr or '-', []).append(clean)
                else:
                    ap['fin'].append(clean)
            # missed approach: the legs after the missed approach point (4th description character 'M')
            iM = next((i for i, l in enumerate(ap['fin']) if l.get('d', '    ')[3:4] == 'M'), None)
            if iM is not None:
                ap['fin'], ap['ma'] = ap['fin'][:iM + 1], ap['fin'][iM + 1:]
            aps.append(ap)
        if not aps:
            continue
        rws = {k[1]: v for k, v in rwy.items() if k[0] == apt}
        doc = {'apt': apt, 'rw': rws, 'fx': fx, 'ap': aps}
        body = json.dumps(doc, separators=(',', ':'), sort_keys=True)
        path = os.path.join(OUT, apt + '.json')
        keep.add(apt + '.json')
        if not os.path.exists(path) or open(path).read() != body:
            with open(path, 'w') as f:
                f.write(body)
            written += 1
    removed = 0
    for fn in os.listdir(OUT):
        if fn.endswith('.json') and fn != 'meta.json' and fn not in keep:
            os.remove(os.path.join(OUT, fn))
            removed += 1
    eff = datetime.date(2000 + int(yymmdd[:2]), int(yymmdd[2:4]), int(yymmdd[4:])).isoformat() if yymmdd != '000000' else ''
    meta = {'src': 'FAA Coded Instrument Flight Procedures (CIFP), ARINC 424-18', 'eff': eff,
            'zip': 'CIFP_%s.zip' % yymmdd, 'built': today.isoformat(), 'n': len(keep)}
    with open(meta_path, 'w') as f:
        json.dump(meta, f, separators=(',', ':'))
    os.makedirs(SAMPLE_DIR, exist_ok=True)
    for apt, ls in samples.items():
        with open(os.path.join(SAMPLE_DIR, apt + '.txt'), 'w') as f:
            f.write('\n'.join(ls) + '\n')
    print('airports with approaches: %d, files written: %d, removed: %d, unresolved fixes: %d' % (len(keep), written, removed, unresolved))


if __name__ == '__main__':
    main()
