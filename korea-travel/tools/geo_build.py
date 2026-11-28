#!/usr/bin/env python3
"""map3d-geo.js 를 만듭니다 — 3D 입체 한반도 지도(assets/map3d.js)가 쓰는 해안선 좌표.

자료: Natural Earth 1:10m Admin 0 Countries (public domain)
      ne_10m_admin_0_countries.geojson → 대한민국(KOR) MultiPolygon
      https://www.naturalearthdata.com/

하는 일
  1) 본토·제주·울릉도와 큰 섬 몇 개의 고리(ring)를 뽑습니다.
  2) Douglas–Peucker 로 단순화합니다(본토 0.0035°, 섬 0.0025°).
  3) assets/map3d-geo.js 에 KOREA_GEO = [{ id, pts:[[lon,lat],…] }…] 로 씁니다.

다시 만들 때
  curl -sL -o ne10.geojson https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_10m_admin_0_countries.geojson
  python3 tools/geo_build.py ne10.geojson
"""
import json, sys, math, os

SRC = sys.argv[1] if len(sys.argv) > 1 else 'ne10.geojson'
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'assets', 'map3d-geo.js')

# id, 고리 중심이 들어와야 하는 위경도 범위, 단순화 허용오차(deg)
TARGETS = [
    ('main',   (126.0, 34.2, 129.7, 38.7), 0.0035),   # 본토 (경도min, 위도min, 경도max, 위도max)
    ('jeju',   (126.1, 33.1, 127.0, 33.6), 0.0025),   # 제주
    ('geoje',  (128.4, 34.6, 128.8, 35.1), 0.0020),   # 거제
    ('namhae', (127.8, 34.7, 128.1, 35.0), 0.0020),   # 남해
    ('wando',  (126.6, 34.2, 126.9, 34.5), 0.0020),   # 완도
    ('jindo',  (126.0, 34.3, 126.4, 34.6), 0.0020),   # 진도
    ('ganghwa',(126.2, 37.5, 126.6, 37.9), 0.0020),   # 강화
    ('anmyeon',(126.2, 36.4, 126.5, 36.7), 0.0020),   # 안면도
    ('ulleung',(130.7, 37.3, 131.0, 37.6), 0.0012),   # 울릉도
]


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


def main():
    data = json.load(open(SRC))
    geom = None
    for f in data['features']:
        p = f['properties']
        if p.get('ISO_A3') == 'KOR' or p.get('ADMIN') == 'South Korea':
            geom = f['geometry']
            break
    if geom is None:
        raise SystemExit('대한민국 지형을 찾지 못했습니다')

    polys = geom['coordinates'] if geom['type'] == 'MultiPolygon' else [geom['coordinates']]
    out = []
    used = set()
    for tid, (x0, y0, x1, y1), tol in TARGETS:
        best = None
        for k, poly in enumerate(polys):
            if k in used:
                continue
            r = poly[0]
            cx = sum(c[0] for c in r) / len(r)
            cy = sum(c[1] for c in r) / len(r)
            if not (x0 <= cx <= x1 and y0 <= cy <= y1):
                continue
            xs = [c[0] for c in r]
            ys = [c[1] for c in r]
            box = (max(xs) - min(xs)) * (max(ys) - min(ys))
            if best is None or box > best[0]:
                best = (box, k, r)
        if best is None:
            print('!! %s 를 찾지 못했습니다' % tid)
            continue
        used.add(best[1])
        r = best[2]
        pts = r[:-1] if r[0] == r[-1] else r[:]
        simp = dp(pts, tol)          # 고리는 이미 닫혀 있으므로 첫 점을 다시 붙이지 않습니다
        out.append((tid, len(r), simp))
        print('%-8s %5d → %4d 점' % (tid, len(r), len(simp)))

    lines = []
    for tid, _n0, simp in out:
        pts = ','.join('[%.4f,%.4f]' % (p[0], p[1]) for p in simp)
        lines.append('{id:"%s",pts:[%s]}' % (tid, pts))

    js = ('/* 3D 입체 한반도 지도용 해안선 — tools/geo_build.py 가 만듭니다. 직접 고치지 마세요.\n'
          '   자료: Natural Earth 1:10m Admin 0 Countries (public domain, naturalearthdata.com)\n'
          '   형식: [경도, 위도] 의 배열. 닫힌 고리입니다. */\n'
          'const KOREA_GEO = [\n' + ',\n'.join(lines) + '\n];\n')
    open(OUT, 'w').write(js)
    print('→ %s  %d bytes' % (os.path.relpath(OUT), len(js)))


main()
