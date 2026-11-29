#!/usr/bin/env python3
"""일본판 map3d.js 를 대만판으로 바꿔 assets/map3d.js 를 만듭니다 (한 번 쓰는 빌드 스크립트).

  reuses japan-travel/assets/map3d.js machinery (projection, terrain grid, coastline,
  camera, labels, card, day/night) and swaps in Taiwan's places, heights, models and
  landmass.  tools/m3d-*.js 가 바뀌면 이 스크립트를 다시 돌립니다.

  python3 tools/build_map3d.py
"""
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '..', 'japan-travel', 'assets', 'map3d.js')
OUT = os.path.join(ROOT, 'assets', 'map3d.js')
TOOLS = os.path.join(ROOT, 'tools')


def read(p):
    with open(p, encoding='utf-8') as fh:
        return fh.read()


def cut(text, start_marker, end_marker, new, label):
    """start_marker 부터 end_marker 직전까지를 new 로 바꿉니다 (end_marker 는 남깁니다)."""
    i = text.index(start_marker)
    j = text.index(end_marker, i)
    print('  replace %-22s %d chars -> %d' % (label, j - i, len(new)))
    return text[:i] + new.rstrip('\n') + '\n' + text[j:]


src = read(SRC)

# ---------------------------------------------------------------- 머리말
head_old_end = src.index('(function () {')
head_new = '''/* ==========================================================================
   assets/map3d.js — 입체 대만 섬 360° 지도 · five places in relief
   --------------------------------------------------------------------------
   · 타이베이·지우펀·타이중·가오슝·화롄을 실제 위도·경도에 세우고, 손가락/마우스로 360° 돌립니다.
   · Three.js 는 assets/vendor/three.min.js (r149, MIT) — 필요할 때만 불러옵니다.
   · 해안선 좌표는 assets/map3d-geo.js (GADM 4.1).
   · 도시 이름·소개·코스는 assets/data.js 의 CITIES 를 그대로 읽어 씁니다.
     (그래서 KR/EN/JP/CN 네 언어가 사이트와 언제나 같습니다)
   ========================================================================== */
'''
src = head_new + src[head_old_end:]

# ---------------------------------------------------------------- 1. 장소·바다·테마
places = read(os.path.join(TOOLS, 'm3d-places.js'))
src = cut(src, '  /* ======================================================================\n     1. 지도에 세울 곳',
         "  /* ======================================================================\n     2. 화면 문구", places, 'places/seas/themes')

# ---------------------------------------------------------------- 2. 문구
i18n = read(os.path.join(TOOLS, 'm3d-i18n.js'))
src = cut(src, '  /* ======================================================================\n     2. 화면 문구',
         "  var lang = 'ko';", i18n, 'i18n')

# ---------------------------------------------------------------- 3. 좌표계·산줄기
terrain = read(os.path.join(TOOLS, 'm3d-terrain.js'))
src = cut(src, '  var K = 4.2;',
         '  /* ======================================================================\n     4. 작은 수학 도구', terrain, 'projection/ridges')

# ---------------------------------------------------------------- 후지산 → 위산
old_fuji_start = src.index('  /* 후지산 — 부드러운 원뿔과 정상 분화구 */')
old_fuji_end = src.index('  function japanHeight(x, z)')
old_fuji_end = src.index('\n', src.index('return ridgeHeight(x, z) + fujiHeight(x, z);')) + 1
new_yushan = '''  /* 위산 — 대만에서 가장 높은 봉우리, 날카롭게 솟고 정상은 조금 평평합니다 */
  function yushanHeight(x, z) {
    var dx = x - toX(YUSHAN.lon), dz = z - toZ(YUSHAN.lat);
    var d = Math.sqrt(dx * dx + dz * dz);
    var h = YUSHAN.h * Math.exp(-(d * d) / (YUSHAN.w * YUSHAN.w) * 1.15);
    h -= 0.22 * Math.exp(-(d * d) / 0.06);
    return Math.max(0, h);
  }
  function taiwanHeight(x, z) { return ridgeHeight(x, z) + yushanHeight(x, z); }
'''
src = src[:old_fuji_start] + new_yushan + src[old_fuji_end:]

# ---------------------------------------------------------------- 육지 만들기
landmass = read(os.path.join(TOOLS, 'm3d-landmass.js'))
src = cut(src, '  function buildLandmass() {',
         "  /* ======================================================================\n     9. 조형물", landmass, 'buildLandmass')

# ---------------------------------------------------------------- 모델 추가
models = read(os.path.join(TOOLS, 'm3d-models.js'))
mstart = src.index('  var MODELS = {')
mend = src.index('\n  };\n', mstart) + len('\n  };\n')
src = src[:mstart] + '  var MODELS = {\n' + models.rstrip('\n') + '\n  };\n' + src[mend:]

# ---------------------------------------------------------------- 이름 바꾸기
src = src.replace('JAPAN_GEO', 'TAIWAN_GEO')
src = src.replace('japanHeight', 'taiwanHeight')

# ---------------------------------------------------------------- 카메라·바다·크기
src = src.replace("uCenter: { value: new THREE.Vector2(0.6, -1.0) }, uR: { value: 104.0 }",
                  "uCenter: { value: new THREE.Vector2(1.2, 1.0) }, uR: { value: 62.0 }")
src = src.replace("sea.position.set(0.6, -1.15, -1.0);", "sea.position.set(1.2, -1.15, 1.0);")
src = src.replace("sh.position.set(0.9, -1.12, -0.4);\n    sh.scale.set(30, 34, 1);",
                  "sh.position.set(1.4, -1.12, 0.6);\n    sh.scale.set(24, 30, 1);")
src = src.replace("sp.scale.set(56, 56, 1);\n    sp.position.set(0.6, -1.1, -1.0);",
                  "sp.scale.set(38, 38, 1);\n    sp.position.set(1.2, -1.1, 1.0);")
src = src.replace("world.sun.target.position.set(0.5, 0, -1);", "world.sun.target.position.set(1.2, 0, 1.0);")
src = src.replace("world.sun.position.set(26, 46, 30);", "world.sun.position.set(30, 50, 34);")
src = src.replace("sc.left = -34; sc.right = 34; sc.top = 40; sc.bottom = -40;",
                  "sc.left = -30; sc.right = 30; sc.top = 30; sc.bottom = -30;")
src = src.replace("state.cam = { theta: -0.56, phi: 0.88, radius: 96, tx: 0.5, ty: 1.3, tz: -1.0 }",
                  "state.cam = { theta: -0.24, phi: 0.86, radius: 68, tx: 1.2, ty: 1.4, tz: 1.2 }")
src = src.replace("var HOME = { theta: -0.56, phi: 0.88, radius: 96, tx: 0.5, ty: 1.3, tz: -1.0 };",
                  "var HOME = { theta: -0.24, phi: 0.86, radius: 68, tx: 1.2, ty: 1.4, tz: 1.2 };")
src = src.replace("seeds = [[-60, 20, -30, 13], [46, 22, -50, 14], [62, 19, 34, 12], [-48, 23, 52, 13]]",
                  "seeds = [[-44, 16, -24, 10], [36, 18, -38, 11], [46, 15, 26, 9], [-36, 18, 40, 10]]")
src = src.replace("var PIN_H = 2.05; /* 핀 기둥 높이 */", "var PIN_H = 1.8; /* 핀 기둥 높이 */")
src = src.replace("mg.scale.setScalar((narrow() ? 2.30 : 2.62) * (p.ms || 1));",
                  "mg.scale.setScalar((narrow() ? 1.95 : 2.25) * (p.ms || 1));")
src = src.replace("var rad = narrow() ? 38 : 34;", "var rad = narrow() ? 26 : 23;")
src = src.replace("var tx = x, ty = groundAt(x, z) + 2.1, tz = z;",
                  "var tx = x, ty = groundAt(x, z) + 1.6, tz = z;")

# 홈 구도 — 섬의 세로 길이에 맞춰
src = src.replace("  function homeTarget() {", '''  function homeRadius() {
    var fr = camera.fov * Math.PI / 360;
    var hw = 13.2, hd = 21.6;
    return Math.max(hw / (Math.tan(fr) * camera.aspect), hd / Math.tan(fr)) * (narrow() ? 1.02 : 1.0);
  }

  function homeTarget() {''', 1)

src = src.replace('''  function homeRadius() {
    var fr = camera.fov * Math.PI / 360;
    var hw = 12.6, hd = 8.4;''', '''  function homeRadius() {
    var fr = camera.fov * Math.PI / 360;
    var hw = 13.2, hd = 21.6;''')
src = src.replace("radius: HOME.radius * (narrow() ? 1.04 : 1.0),", "radius: homeRadius() * (narrow() ? 1.04 : 1.0),")
src = src.replace("radius: homeRadius() * (narrow() ? 1.02 : 1.0),", "radius: homeRadius() * (narrow() ? 1.06 : 1.02),")

# ---------------------------------------------------------------- 납작한 지도(폴백)
src = src.replace("var W = 440, H = 470, pad = 10;", "var W = 380, H = 520, pad = 10;")
src = src.replace("var COSX = 0.786;", "var COSX = 0.916;")


# ---------------------------------------------------------------- 오류를 남깁니다
src = src.replace('''      } catch (err) {
        fallback = true;
        try { console.error('[map3d]', err); } catch (e) {}
        renderFallback();''', '''      } catch (err) {
        fallback = true;
        window.__m3dError = (err && err.stack) || String(err);
        try { console.error('[map3d]', err); } catch (e) {}
        renderFallback();''')
src = src.replace('''    }).catch(function () {
      fallback = true;
      renderFallback();''', '''    }).catch(function (e) {
      window.__m3dError = (e && e.stack) || String(e);
      fallback = true;
      renderFallback();''')

# ---------------------------------------------------------------- 모바일: 처음엔 멈춰 있기
src = src.replace("    bindUI();", """    bindUI();
    if (narrow()) {
      state.auto = false;
      var ob = $('[data-m3d-orbit]');
      if (ob) { ob.setAttribute('aria-pressed', 'false'); ob.classList.remove('is-on'); }
    }""")

with open(OUT, 'w', encoding='utf-8') as fh:
    fh.write(src)
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
