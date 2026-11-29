#!/usr/bin/env python3
"""assets/map3d-geo.js 를 만듭니다 — 3D 입체 대만 섬 지도가 쓰는 해안선 좌표.

자료: GADM 4.1 대만 국가 경계 (gadm41_TWN_0.json, 비상업·교육용 무료 배포)
      curl -sL -o tools/gadm_twn0.json https://geodata.ucdavis.edu/gadm/gadm4.1/json/gadm41_TWN_0.json
      (Natural Earth 1:10m ne10.geojson 도 받아들입니다 — 좌표가 훨씬 성깁니다.)

  1) 본섬 · 펑후(澎湖) · 치진(旗津) · 샤오류치우(小琉球) · 뤼다오(綠島) · 란위(蘭嶼) 고리를 뽑습니다.
     진먼(金門)·마쭈(馬祖)는 본섬에서 200km 넘게 떨어져 있어 지도 구도에서 뺍니다.
  2) Douglas–Peucker 로 단순화합니다.
  3) assets/map3d-geo.js 에 TAIWAN_GEO = [{ id, pts:[[lon,lat],…] }…] 로 씁니다.

  python3 tools/geo_build_tw.py
"""
import json, sys, math, os

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'gadm_twn0.json')
OUT = os.path.join(HERE, '..', 'assets', 'map3d-geo.js')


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


def load_rings(path):
    with open(path, encoding='utf-8') as fh:
        data = json.load(fh)
    if data.get('type') == 'FeatureCollection':
        feat = data['features'][0]
        if len(data['features']) > 1:
            for f in data['features']:
                p = f['properties']
                if p.get('ADM0_A3') == 'TWN' or p.get('ISO_A3') == 'TWN' or p.get('GID_0') == 'TWN':
                    feat = f
                    break
        g = feat['geometry']
    else:
        g = data['geometry']
    polys = g['coordinates'] if g['type'] == 'MultiPolygon' else [g['coordinates']]
    rings = []
    for poly in polys:
        outer = list(poly[0])
        if len(outer) > 2 and outer[0] == outer[-1]:
            outer = outer[:-1]          # 닫힌 고리의 중복 끝점은 DP 전에 뺍니다
        lons = [p[0] for p in outer]
        lats = [p[1] for p in outer]
        rings.append({
            'pts': [(round(x, 4), round(y, 4)) for x, y in outer],
            'bbox': (min(lons), min(lats), max(lons), max(lats)),
            'area': ring_area(outer),
        })
    return rings


def main():
    rings = load_rings(SRC)

    # name, lon0, lat0, lon1, lat1, tol, n번째로 큰 고리(0=가장 큰)
    specs = [
        ('main',       120.00, 21.80, 122.20, 25.40, 0.0035, 0),
        ('penghu',     119.45, 23.40, 119.80, 23.80, 0.0020, 0),
        ('penghu2',    119.45, 23.40, 119.80, 23.80, 0.0018, 1),
        ('cijin',      120.24, 22.53, 120.34, 22.64, 0.0012, 0),
        ('xiaoliuqiu', 120.33, 22.30, 120.42, 22.38, 0.0012, 0),
        ('green',      121.44, 22.61, 121.53, 22.70, 0.0010, 0),
        ('orchid',     121.47, 21.98, 121.62, 22.11, 0.0010, 0),
    ]
    used = set()
    out = []
    for name, l0, b0, l1, b1, tol, nth in specs:
        cands = []
        for cand in rings:
            if id(cand) in used:
                continue
            cx = (cand['bbox'][0] + cand['bbox'][2]) / 2
            cy = (cand['bbox'][1] + cand['bbox'][3]) / 2
            if l0 <= cx <= l1 and b0 <= cy <= b1:
                cands.append(cand)
        cands.sort(key=lambda c: c['area'], reverse=True)
        if len(cands) <= nth:
            print('!! missing', name)
            continue
        r = cands[nth]
        used.add(id(r))
        pts = dp(r['pts'], tol)
        if pts[0] != pts[-1]:
            pts.append(pts[0])
        out.append((name, pts))
        print('%-11s %5d pts  bbox %s' % (name, len(pts), tuple(round(v, 2) for v in r['bbox'])))

    lines = ['/* 3D 입체 대만 섬 지도용 해안선 — tools/geo_build_tw.py 가 만듭니다. 직접 고치지 마세요.']
    lines.append('   자료: GADM 4.1 (gadm.org) — 대만 국가 경계. 본섬·펑후·치진·샤오류치우·뤼다오·란위.')
    lines.append('   형식: [경도, 위도] 의 배열. 닫힌 고리입니다. */')
    lines.append('const TAIWAN_GEO = [')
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
