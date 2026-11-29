#!/usr/bin/env python3
"""한국 map3d.js 를 일본판으로 바꿔 assets/map3d.js 를 만듭니다 (한 번만 쓰는 빌드 스크립트)."""
import os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, '..', 'korea-travel', 'assets', 'map3d.js')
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
   assets/map3d.js — 입체 일본 열도 360° 지도 · five cities in relief
   --------------------------------------------------------------------------
   · 도쿄·오사카·교토·후쿠오카·삿포로를 실제 위도·경도에 세우고, 손가락/마우스로 360° 돌립니다.
   · Three.js 는 assets/vendor/three.min.js (r149, MIT) — 필요할 때만 불러옵니다.
   · 해안선 좌표는 assets/map3d-geo.js (Natural Earth 1:10m, public domain).
   · 도시 이름·소개·코스는 assets/data.js 의 CITIES 를 그대로 읽어 씁니다.
     (그래서 KR/EN/JP/CN 네 언어가 사이트와 언제나 같습니다)
   ========================================================================== */
'''
src = head_new + src[head_old_end:]

# ---------------------------------------------------------------- 1. 장소·바다·테마
places = read(os.path.join(TOOLS, 'm3d-places.js'))
src = cut(src, '  /* ======================================================================\n     1. 지도에 세울 곳',
          "  /* ======================================================================\n     2. 화면 문구", places.rstrip('\n'), 'places/seas/themes')

# ---------------------------------------------------------------- 2. 문구
i18n = read(os.path.join(TOOLS, 'm3d-i18n.js'))
src = cut(src, '  /* ======================================================================\n     2. 화면 문구',
          "  var lang = 'ko';", i18n.rstrip('\n'), 'i18n')
# 위 cut 은 2번 문구 블록의 끝(};)을 포함해 바꿨지만, 뒤에 붙은 var lang 줄은 남겨야 하므로 다시 붙임
if "var lang = 'ko';" not in src:
    src = src.replace("  var TX = function () {", "  var lang = 'ko';\n  var TX = function () {", 1)

# ---------------------------------------------------------------- 3. 좌표계·산줄기
terrain = read(os.path.join(TOOLS, 'm3d-terrain.js'))
src = cut(src, '  var K = 10.4;',
          '  /* ======================================================================\n     4. 작은 수학 도구', terrain.rstrip('\n'), 'projection/ridges')

# ---------------------------------------------------------------- 한라산 → 후지산
src = src.replace('''  function hallasanHeight(x, z) {
    var dx = x - toX(HALLASAN.lon), dz = z - toZ(HALLASAN.lat);
    var d = Math.sqrt(dx * dx + dz * dz);
    var h = HALLASAN.h * Math.exp(-(d * d) / (HALLASAN.w * HALLASAN.w) * 1.1);
    h -= 0.45 * Math.exp(-(d * d) / 0.35);            /* 분화구 */
    return Math.max(0, h);
  }''', '''  /* 후지산 — 부드러운 원뿔과 정상 분화구 */
  function fujiHeight(x, z) {
    var dx = x - toX(FUJI.lon), dz = z - toZ(FUJI.lat);
    var d = Math.sqrt(dx * dx + dz * dz);
    var h = FUJI.h * Math.exp(-(d * d) / (FUJI.w * FUJI.w) * 1.45);
    h -= 0.30 * Math.exp(-(d * d) / 0.16);            /* 분화구 */
    return Math.max(0, h);
  }
  function japanHeight(x, z) { return ridgeHeight(x, z) + fujiHeight(x, z); }''')

# ---------------------------------------------------------------- 육지 만들기
landmass = read(os.path.join(TOOLS, 'm3d-landmass.js'))
src = cut(src, '  function buildLandmass() {',
          "      world.ground.add(new THREE.Mesh(cone, cm));\n    }\n  }", landmass.rstrip('\n'), 'buildLandmass')

# 남은 옛 buildLandmass 꼬리 제거
src = src.replace('''  }
      world.ground.add(new THREE.Mesh(cone, cm));
    }
  }
''', '''  }
''', 1)

# ---------------------------------------------------------------- 모델 추가
models = read(os.path.join(TOOLS, 'm3d-models.js'))
anchor = '''      L.push([0.62, 0.15, 0.52, 0xFFC98A, 0.65]);
    }
  };'''
src = src.replace(anchor, '''      L.push([0.62, 0.15, 0.52, 0xFFC98A, 0.65]);
    },

''' + models.rstrip('\n') + '''
  };''')

# ---------------------------------------------------------------- 이름 바꾸기
src = src.replace('KOREA_GEO', 'JAPAN_GEO')

# ---------------------------------------------------------------- 땅 높이: 모든 섬
src = src.replace('''  function groundAt(x, z) {
    var t = world.main;
    if (!t) return 0.1;
    var b = t.bbox;
    var fx = (x - toX(b[0])) / (toX(b[1]) - toX(b[0]));
    var fz = (z - toZ(b[2])) / (toZ(b[3]) - toZ(b[2]));
    var i = Math.round(fx * t.nx), j = Math.round(fz * t.nz);
    if (i < 0 || j < 0 || i > t.nx || j > t.nz) return 0.1;
    var h = t.hgt[j * (t.nx + 1) + i];
    return h > 0 ? h : 0.1;
  }''', '''  function groundAt(x, z) {
    var list = world.terrains || (world.main ? [world.main] : []);
    for (var k = 0; k < list.length; k++) {
      var t = list[k], b = t.bbox;
      var fx = (x - toX(b[0])) / (toX(b[1]) - toX(b[0]));
      var fz = (z - toZ(b[2])) / (toZ(b[3]) - toZ(b[2]));
      if (fx < 0 || fx > 1 || fz < 0 || fz > 1) continue;
      var i = Math.round(fx * t.nx), j = Math.round(fz * t.nz);
      var h = t.hgt[j * (t.nx + 1) + i];
      if (h > 0) return h;
    }
    return 0.1;
  }''')

# ---------------------------------------------------------------- 구도 맞춤: 모든 섬
src = src.replace('''    if (geo.main) addRing(geo.main, 5, undefined, true);
    if (geo.jeju) addRing(geo.jeju, 2, 0.9, true);
    if (geo.ulleung) addRing(geo.ulleung, 2, 0.9, false);''',
'''    for (i = 0; i < JAPAN_GEO.length; i++) addRing(JAPAN_GEO[i], 4, undefined, true);''')

# ---------------------------------------------------------------- 밤: 모든 섬
src = src.replace('''    if (world.jeju) {
      world.jeju.mat.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
      world.jeju.mat.emissive.setHex(0x1B2450);
      world.jeju.mat.emissiveIntensity = 0.55 * n;
    }
    if (world.main) {
      world.main.mat.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
      world.main.mat.emissive.setHex(0x1B2450);
      world.main.mat.emissiveIntensity = 0.0 + 0.55 * n;
    }''', '''    if (world.terrains) {
      for (var ti = 0; ti < world.terrains.length; ti++) {
        var tm = world.terrains[ti].mat;
        tm.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
        tm.emissive.setHex(0x1B2450);
        tm.emissiveIntensity = 0.55 * n;
      }
    }''')

# ---------------------------------------------------------------- 바다 중심
src = src.replace("uCenter: { value: new THREE.Vector2(4.2, 4.0) }, uR: { value: 96.0 }",
                  "uCenter: { value: new THREE.Vector2(0.6, -1.0) }, uR: { value: 104.0 }")
src = src.replace("sea.position.set(4.2, -1.15, 4.0);", "sea.position.set(0.6, -1.15, -1.0);")
src = src.replace("sh.position.set(4.4, -1.12, 6.0);\n    sh.scale.set(21, 27, 1);",
                  "sh.position.set(0.9, -1.12, -0.4);\n    sh.scale.set(30, 34, 1);")
src = src.replace("sp.scale.set(44, 44, 1);\n    sp.position.set(4.2, -1.1, 4.0);",
                  "sp.scale.set(56, 56, 1);\n    sp.position.set(0.6, -1.1, -1.0);")
src = src.replace("world.sun.target.position.set(2, 0, 4);", "world.sun.target.position.set(0.5, 0, -1);")
src = src.replace("sc.left = -26; sc.right = 26; sc.top = 32; sc.bottom = -32;",
                  "sc.left = -34; sc.right = 34; sc.top = 40; sc.bottom = -40;")
src = src.replace("state.cam = { theta: -0.56, phi: 0.88, radius: 82, tx: 2.6, ty: 1.3, tz: 3.0 }",
                  "state.cam = { theta: -0.56, phi: 0.88, radius: 96, tx: 0.5, ty: 1.3, tz: -1.0 }")
src = src.replace("var HOME = { theta: -0.56, phi: 0.88, radius: 82, tx: 2.6, ty: 1.3, tz: 3.0 };",
                  "var HOME = { theta: -0.56, phi: 0.88, radius: 96, tx: 0.5, ty: 1.3, tz: -1.0 };")
src = src.replace("seeds = [[-48, 17, -22, 10], [36, 19, -40, 11], [50, 16, 28, 9], [-38, 20, 42, 10]]",
                  "seeds = [[-60, 20, -30, 13], [46, 22, -50, 14], [62, 19, 34, 12], [-48, 23, 52, 13]]")

# ---------------------------------------------------------------- 납작한 지도(폴백)
src = src.replace("var W = 420, H = 470, pad = 8;", "var W = 440, H = 470, pad = 10;")
src = src.replace("var sx = (W - pad * 2) / ((lonMax - lonMin) * 0.8);",
                  "var COSX = 0.786;\n    var sx = (W - pad * 2) / ((lonMax - lonMin) * COSX);")
src = src.replace("var ox = pad + ((W - pad * 2) - (lonMax - lonMin) * 0.8 * s) / 2;",
                  "var ox = pad + ((W - pad * 2) - (lonMax - lonMin) * COSX * s) / 2;")
src = src.replace("function X(lon) { return ox + (lon - lonMin) * 0.8 * s; }",
                  "function X(lon) { return ox + (lon - lonMin) * COSX * s; }")

with open(OUT, 'w', encoding='utf-8') as fh:
    fh.write(src)
print('wrote', OUT, os.path.getsize(OUT), 'bytes')
