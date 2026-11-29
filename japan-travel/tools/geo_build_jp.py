#!/usr/bin/env python3
"""map3d-geo.js 를 만듭니다 — 3D 입체 일본 열도 지도(assets/map3d.js)가 쓰는 해안선 좌표.

자료: Natural Earth 1:10m Admin 0 Countries (public domain)
      ne_10m_admin_0_countries.geojson → 일본(JPN) MultiPolygon

하는 일
  1) 혼슈·홋카이도·규슈·시코쿠·사도·아와지의 고리(ring)를 뽑습니다.
  2) Douglas–Peucker 로 단순화합니다.
  3) assets/map3d-geo.js 에 JAPAN_GEO = [{ id, pts:[[lon,lat],…] }…] 로 씁니다.

  curl -sL -o ne10.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
  python3 tools/geo_build_jp.py ne10.geojson
"""
import json, sys, math, os

SRC = sys.argv[1] if len(sys.argv) > 1 else 'ne10.geojson'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'map3d-geo.js')


def dp(pts, tol):
    """Douglas–Peucker (열린 폴리라인)."""
    if len(pts) < 3:
        return pts
    keep = [False] * len(pts)
    keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        if b <= a + 1:
            continue
        ax, ay = pts[a]
        bx, by = pts[b]
        dx, dy = bx - ax, by - ay
        L = math.hypot(dx, dy) or 1e-12
        best, idx = -1.0, -1
        for i in range(a + 1, b):
            px, py = pts[i]
            d = abs(dy * (px - ax) - dx * (py - ay)) / L
            if d > best:
                best, idx = d, i
        if best > tol:
            keep[idx] = True
            stack.append((a, idx))
            stack.append((idx, b))
    return [p for p, k in zip(pts, keep) if k]


def ring_area(r):
    s = 0.0
    for i in range(len(r)):
        x1, y1 = r[i]
        x2, y2 = r[(i + 1) % len(r)]
        s += x1 * y2 - x2 * y1
    return abs(s) / 2


def main():
    with open(SRC, encoding='utf-8') as fh:
        data = json.load(fh)
    feat = None
    for f in data['features']:
        p = f['properties']
        if p.get('ADM0_A3') == 'JPN' or p.get('ISO_A3') == 'JPN':
            feat = f
            break
    if not feat:
        sys.exit('Japan not found in %s' % SRC)
    g = feat['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]

    rings = []
    for poly in polys:
        outer = list(poly[0])
        if len(outer) > 2 and outer[0] == outer[-1]:
            outer = outer[:-1]          # 닫힌 고리의 중복 끝점은 DP 전에 뺍니다
        lons = [p[0] for p in outer]
        lats = [p[1] for p in outer]
        bbox = (min(lons), min(lats), max(lons), max(lats))
        rings.append({'pts': [(round(x, 4), round(y, 4)) for x, y in outer], 'bbox': bbox, 'area': ring_area(outer)})

    def _unused(name, lo_lon, lo_lat, hi_lon, hi_lat, close=None):
        best = None
        for r in rings:
            cx = (r['bbox'][0] + r['bbox'][2]) / 2
            cy = (r['bbox'][1] + r['bbox'][3]) / 2
            if not (lo_lon <= cx <= hi_lon and lo_lat <= cy <= hi_lat):
                continue
            if close and not (abs(cx - close[0]) < 0.6 and abs(cy - close[1]) < 0.6):
                continue
            if best is None or r['area'] > best['area']:
                best = r
        return best

    out = []
    specs = [
        ('honshu',  129.5, 33.0, 142.5, 41.7, None, 0.0060),
        ('hokkaido', 139.5, 41.3, 146.0, 45.8, None, 0.0060),
        ('kyushu',  129.0, 30.9, 132.2, 34.2, None, 0.0050),
        ('shikoku', 132.0, 32.4, 134.8, 34.5, None, 0.0045),
        ('sado',    138.1, 37.7, 138.6, 38.4, None, 0.0030),
        ('awaji',   134.6, 34.1, 135.1, 34.7, None, 0.0025),
        ('tsushima', 129.0, 34.0, 129.6, 34.8, None, 0.0030),
    ]
    used = set()
    for name, l0, b0, l1, b1, close, tol in specs:
        r = None
        for cand in rings:
            if id(cand) in used:
                continue
            cx = (cand['bbox'][0] + cand['bbox'][2]) / 2
            cy = (cand['bbox'][1] + cand['bbox'][3]) / 2
            if not (l0 <= cx <= l1 and b0 <= cy <= b1):
                continue
            if r is None or cand['area'] > r['area']:
                r = cand
        if not r:
            print('!! missing', name)
            continue
        used.add(id(r))
        pts = dp(r['pts'], tol)
        if pts[0] != pts[-1]:
            pts.append(pts[0])
        out.append((name, pts))
        print('%-9s %5d pts  area %.3f  bbox %s' % (name, len(pts), r['area'], tuple(round(v, 2) for v in r['bbox'])))

    lines = ['/* 3D 입체 일본 열도 지도용 해안선 — tools/geo_build_jp.py 가 만듭니다. 직접 고치지 마세요.']
    lines.append('   자료: Natural Earth 1:10m Admin 0 Countries (public domain, naturalearthdata.com)')
    lines.append('   형식: [경도, 위도] 의 배열. 닫힌 고리입니다. */')
    lines.append('const JAPAN_GEO = [')
    body = []
    for name, pts in out:
        body.append('{id:"%s",pts:[%s]}' % (name, ','.join('[%.4f,%.4f]' % p for p in pts)))
    lines.append(',\n'.join(body))
    lines.append('];')
    with open(OUT, 'w', encoding='utf-8') as fh:
        fh.write('\n'.join(lines) + '\n')
    print('wrote', OUT, os.path.getsize(OUT), 'bytes')


if __name__ == '__main__':
    main()
