#!/usr/bin/env python3
"""assets/vn-geo.js 를 만듭니다 — 3D 입체 베트남 지도(assets/map3d.js)가 쓰는 해안선 좌표.

자료: Natural Earth 1:10m Admin 0 Countries (public domain)
      ne_10m_admin_0_countries.geojson → 베트남(VNM) MultiPolygon

  curl -sL -o ne10.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
  python3 tools/geo_build.py ne10.geojson
"""
import json, sys, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'ne10.geojson')
OUT = os.path.join(HERE, '..', 'assets', 'vn-geo.js')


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
        if p.get('ADM0_A3') == 'VNM' or p.get('ISO_A3') == 'VNM':
            feat = f
            break
    if not feat:
        sys.exit('Vietnam not found in %s' % SRC)
    g = feat['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]

    rings = []
    for poly in polys:
        outer = list(poly[0])
        if len(outer) > 2 and outer[0] == outer[-1]:
            outer = outer[:-1]
        lons = [p[0] for p in outer]
        lats = [p[1] for p in outer]
        rings.append({
            'pts': [(round(x, 4), round(y, 4)) for x, y in outer],
            'bbox': (min(lons), min(lats), max(lons), max(lats)),
            'area': ring_area(outer),
        })

    # 이름, 중심이 들어와야 하는 경도·위도 범위, 단순화 허용오차
    specs = [
        ('main',     102.0, 8.3, 109.7, 23.6, 0.0045),
        ('phuquoc',  103.78, 9.90, 104.15, 10.55, 0.0030),
        ('catba',    106.85, 20.62, 107.18, 20.95, 0.0022),
        ('condao',   106.45, 8.55, 106.75, 8.90, 0.0022),
        ('hontre',   109.20, 12.15, 109.42, 12.30, 0.0020),
        ('halong',   107.40, 20.80, 107.62, 21.00, 0.0020),
    ]
    out = []
    used = set()
    for name, l0, b0, l1, b1, tol in specs:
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

    lines = ['/* 3D 입체 베트남 지도용 해안선 — tools/geo_build.py 가 만듭니다. 직접 고치지 마세요.']
    lines.append('   자료: Natural Earth 1:10m Admin 0 Countries (public domain, naturalearthdata.com)')
    lines.append('   형식: [경도, 위도] 의 배열. 닫힌 고리입니다. */')
    lines.append('const VIETNAM_GEO = [')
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
