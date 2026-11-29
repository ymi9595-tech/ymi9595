#!/usr/bin/env python3
"""Build singapore-travel/assets/map3d.js from korea-travel's map3d.js.

The Korean file's machinery (projection, terrain grid, coastline, camera,
labels, card, day/night) is reused; the data, heights, models and landmass
are replaced with Singapore's.
"""
import os, re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, "..", "korea-travel", "assets", "map3d.js")
DST = os.path.join(ROOT, "assets", "map3d.js")

s = open(SRC, encoding="utf-8").read()


def swap(pattern, new, flags=re.S):
    global s
    s2, n = re.subn(pattern, lambda m: new, s, count=1, flags=flags)
    if n != 1:
        raise SystemExit("pattern not found exactly once: " + pattern[:60])
    s = s2


header = """/* ==========================================================================
   assets/map3d.js — 입체 싱가포르 섬 360° 지도 · six quarters in relief
   --------------------------------------------------------------------------
   · 마리나 베이, 센토사, 차이나타운, 리틀 인디아, 오차드, 창이를 실제 위경도에 세웁니다.
   · 해안선은 assets/sg-geo.js (GADM 4.1 + OpenStreetMap Sentosa, 단순화).
   · Three.js 는 assets/vendor/three.min.js (r149, MIT) — 필요할 때만 불러옵니다.
   · 이름·소개·코스는 assets/data.js 의 CITIES 를 그대로 읽어 네 언어가 늘 같습니다.
   ========================================================================== */
(function () {"""
s = re.sub(r"/\* =+\n   assets/map3d\.js.*?\n\(function \(\) \{", lambda m: header, s, count=1, flags=re.S)

# ---------------------------------------------------------------- 1. places
places = """  var PLACES = [
    { id: 'marina',    lat: 1.2834, lon: 103.8607, model: 'marina',   off: [-1.55,  0.85], rot:  0.22, lbl: [ 46,   2] },
    { id: 'sentosa',   lat: 1.2492, lon: 103.8300, model: 'sentosa',  off: [ 0.02, -0.34], rot: -0.25, ms: 0.55, lbl: [-48,  16] },
    { id: 'chinatown', lat: 1.2815, lon: 103.8443, model: null, off: [-1.10,  1.05], rot:  0.42, lbl: [-44,  -8] },
    { id: 'kampong',   lat: 1.3050, lon: 103.8540, model: null,  off: [ 1.45,  0.55], rot: -0.36, lbl: [ 44, -20] },
    { id: 'orchard',   lat: 1.3040, lon: 103.8320, model: null,  off: [-1.55,  1.35], rot:  0.28, lbl: [-52, -22] },
    { id: 'changi',    lat: 1.3560, lon: 103.9880, model: 'jewel',    off: [-0.45,  0.12], rot: -0.30, lbl: [ 30, -12] }
  ];"""
swap(r"  var PLACES = \[.*?\n  \];", places)

seas = """  var SEAS = [
    { lat: 1.175, lon: 103.78 },
    { lat: 1.448, lon: 103.585 }
  ];"""
swap(r"  var SEAS = \[.*?\n  \];", seas)

city_themes = """  var CITY_THEMES = {
    marina: ['first', 'night', 'rainy'],
    sentosa: ['universal', 'rainy'],
    chinatown: ['food', 'heritage'],
    kampong: ['food', 'heritage'],
    orchard: ['heritage', 'rainy'],
    changi: ['rainy', 'night']
  };"""
swap(r"  var CITY_THEMES = \{.*?\n  \};", city_themes)

# ------------------------------------------------------------------ 2. i18n
i18n = """  var I18N = {
    ko: {
      kicker: '360° 3D 지도', title: '입체 싱가포르 섬 위에서, 여섯 동네를 손으로 돌려 보세요',
      sub: '실제 해안선 그대로 세운 싱가포르 섬입니다. 옆으로 밀어 360°로 돌리고, 벌려 확대하고, 마리나 베이 샌즈·슈퍼트리·머라이언·센토사 케이블카를 누르면 그 동네 하루 코스가 열립니다.',
      hint: '옆으로 밀어 돌리기 · 두 손가락으로 확대 · 동네를 눌러 보세요',
      auto: '자동 회전', reset: '전체 보기', tonight: '밤', today: '낮',
      seas: ['싱가포르 해협 · SINGAPORE STRAIT', '조호르 해협 · JOHOR STRAIT'],
      loading: '입체 지도를 세우는 중…',
      fbTitle: '이 기기에서는 3D 지도를 켤 수 없습니다', fbSub: '아래 동네 칩에서 하루 코스를 바로 열 수 있어요.',
      spots: '이 코스의 명소', course: '하루 코스 보기', themes: '테마로 보기', close: '닫기',
      canvasAria: '입체 싱가포르 지도 — 화살표 키로 돌리고, 더하기·빼기로 확대합니다.',
      labelAria: function (n) { return n + ' — 지도에서 보기'; }
    },
    en: {
      kicker: '360° 3D map', title: 'Six Singapore quarters, turned in your hand',
      sub: 'A relief model of Singapore built on its real coastline. Swipe to spin it 360°, pinch to zoom, and tap Marina Bay Sands, the Supertrees, the Merlion or the Sentosa cable car to open that quarter\\'s day course.',
      hint: 'Swipe sideways to spin · pinch to zoom · tap a quarter',
      auto: 'Auto-spin', reset: 'Whole island', tonight: 'Night', today: 'Day',
      seas: ['Singapore Strait', 'Johor Strait'],
      loading: 'Building the relief map…',
      fbTitle: '3D cannot start on this device', fbSub: 'Pick a quarter below to open its course.',
      spots: 'On this course', course: 'Open the day course', themes: 'By theme', close: 'Close',
      canvasAria: '3D relief map of Singapore — arrow keys spin, plus and minus zoom.',
      labelAria: function (n) { return n + ' — show on the map'; }
    },
    ja: {
      kicker: '360° 3Dマップ', title: '立体のシンガポール島の上で、六つの街を手で回してみてください',
      sub: '実際の海岸線のままに立てたシンガポール島です。横にスワイプして360°回し、ピンチで拡大、マリーナベイ・サンズやスーパーツリー、マーライオン、セントーサのケーブルカーを押すとその街の1日コースが開きます。',
      hint: '横にスワイプで回転 · ピンチで拡大 · 街をタップ',
      auto: '自動回転', reset: '全体を見る', tonight: '夜', today: '昼',
      seas: ['シンガポール海峡', 'ジョホール海峡'],
      loading: '立体地図を組み立てています…',
      fbTitle: 'この端末では3Dを表示できません', fbSub: '下の街からコースを開けます。',
      spots: 'このコースの見どころ', course: '1日コースを見る', themes: 'テーマで見る', close: '閉じる',
      canvasAria: 'シンガポールの立体地図 — 矢印キーで回転、＋・−で拡大。',
      labelAria: function (n) { return n + ' — 地図で見る'; }
    },
    zh: {
      kicker: '360° 3D 地图', title: '在立体新加坡岛上，用手转动六个街区',
      sub: '按真实海岸线立起来的新加坡岛。左右滑动旋转 360°，双指放大，点一下滨海湾金沙、擎天树、鱼尾狮或圣淘沙缆车，就会打开那个街区的一日路线。',
      hint: '左右滑动旋转 · 双指放大 · 点街区查看',
      auto: '自动旋转', reset: '看全岛', tonight: '夜', today: '昼',
      seas: ['新加坡海峡', '柔佛海峡'],
      loading: '正在搭建立体地图…',
      fbTitle: '这台设备无法显示 3D', fbSub: '可以从下面的街区打开路线。',
      spots: '这条路线上的看点', course: '打开一日路线', themes: '按主题看', close: '关闭',
      canvasAria: '新加坡立体地图 — 方向键旋转，＋、－放大。',
      labelAria: function (n) { return n + ' — 在地图上查看'; }
    }
  };"""
swap(r"  var I18N = \{.*?\n  \};\n\n  var lang = 'ko';", i18n + "\n\n  var lang = 'ko';")

# ------------------------------------------------------------ 3. projection
proj = """  var K = 52;                                    /* 위도 1° = 52 단위 */
  var LAT0 = 1.34, LON0 = 103.82;
  var KX = K * Math.cos(LAT0 * Math.PI / 180);
  var toX = function (lon) { return (lon - LON0) * KX; };
  var toZ = function (lat) { return (LAT0 - lat) * K; };"""
swap(r"  var K = 10\.4;.*?var toZ = function \(lat\) \{ return \(LAT0 - lat\) \* K; \};", proj, flags=re.S)

hills = """  /* 낮은 구릉 — 부킷 티마(163m)와 중앙 집수림, 마운트 페이버 */
  var RIDGES = [
    { p: [[1.404, 103.785], [1.385, 103.800], [1.366, 103.812], [1.348, 103.820]], h: 0.30, w: 1.25 },  /* 중앙 집수림 */
    { p: [[1.360, 103.748], [1.352, 103.765]], h: 0.42, w: 1.05 },                                      /* 부킷 티마·바톡 */
    { p: [[1.287, 103.803], [1.276, 103.818]], h: 0.16, w: 0.85 }                                       /* 마운트 페이버 */
  ];
  /* 이름난 봉우리 */
  var PEAKS = [
    [1.3546, 103.7764, 0.34, 0.95],   /* 부킷 티마 */
    [1.3490, 103.7490, 0.26, 0.80],   /* 부킷 바톡 */
    [1.3590, 103.7510, 0.28, 0.78],   /* 부킷 곰박 */
    [1.4030, 103.7880, 0.20, 0.90],   /* 만다이 */
    [1.2745, 103.8190, 0.14, 0.62],   /* 마운트 페이버 */
    [1.2937, 103.8460, 0.07, 0.42]    /* 포트 캐닝 */
  ];

  /* (한라산 자리는 싱가포르에서 쓰지 않습니다 — buildTerrain 이 무시합니다) */
  var HALLASAN = { lat: 1.30, lon: 103.82, h: 0.0, w: 0.5 };"""
swap(r"  /\* 지형을 만드는 산줄기.*?var HALLASAN = \{ lat: 33\.3617, lon: 126\.5292, h: 3\.55, w: 2\.45 \};", hills, flags=re.S)

band = """  var BAND = [
    [0.060, 0xE9DEC2], [0.090, 0xD3DFA9], [0.120, 0xBBD194], [0.165, 0xA6C07F],
    [0.230, 0x94B272], [0.330, 0x84A665], [0.470, 0x769A5B], [0.700, 0x6B8D52]
  ];"""
swap(r"  var BAND = \[.*?\n  \];", band)

# --------------------------------------------------------------- 4. camera
s = s.replace("cam: { theta: -0.56, phi: 0.88, radius: 82, tx: 2.6, ty: 1.3, tz: 3.0 },",
              "cam: { theta: 0.02, phi: 0.84, radius: 34, tx: 0.4, ty: 1.0, tz: 0.4 },")
s = s.replace("var HOME = { theta: -0.56, phi: 0.88, radius: 82, tx: 2.6, ty: 1.3, tz: 3.0 };",
              "var HOME = { theta: 0.02, phi: 0.84, radius: 34, tx: 0.4, ty: 1.0, tz: 0.4 };")
s = s.replace("var PIN_H = 2.05; /* 핀 기둥 높이 */", "var PIN_H = 1.10; /* 핀 기둥 높이 */")

# shadow camera scale
s = s.replace("sc.left = -26; sc.right = 26; sc.top = 32; sc.bottom = -32; sc.near = 1; sc.far = 170;",
              "sc.left = -18; sc.right = 18; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 110;")
s = s.replace("world.sun.position.set(26, 46, 30);", "world.sun.position.set(17, 30, 20);")
s = s.replace("world.sun.target.position.set(2, 0, 4);", "world.sun.target.position.set(0, 0, 0);")

# sea centre / sizes
s = s.replace("uCenter: { value: new THREE.Vector2(4.2, 4.0) }, uR: { value: 96.0 }",
              "uCenter: { value: new THREE.Vector2(0.4, 0.4) }, uR: { value: 52.0 }")
s = s.replace("sea.position.set(4.2, -1.15, 4.0);", "sea.position.set(0.4, -1.15, 0.4);")
s = s.replace("sh.position.set(4.4, -1.12, 6.0);", "sh.position.set(0.5, -1.12, 1.2);")
s = s.replace("sh.scale.set(21, 27, 1);", "sh.scale.set(12.0, 8.2, 1);")
s = s.replace("sp.scale.set(44, 44, 1);", "sp.scale.set(28, 28, 1);")
s = s.replace("sp.position.set(4.2, -1.1, 4.0);", "sp.position.set(0.4, -1.1, 0.4);")

# terrain base height / gentler noise
s = s.replace("var base = 0.28 + heightOf(x, z, d);", "var base = 0.115 + heightOf(x, z, d);")
s = s.replace("""          h = 0.055 + coast * Math.max(base + (n - 0.5) * 0.7 * (0.35 + coast)
              + (fine * 0.42 + grain * 0.16) * (0.25 + coast) * (0.35 + base * 0.55)
              + (crest - 0.5) * 0.22 * (0.15 + base * 0.85), 0);""",
"""          h = 0.050 + coast * Math.max(base + (n - 0.5) * 0.16 * (0.35 + coast)
              + (fine * 0.10 + grain * 0.045) * (0.25 + coast) * (0.35 + base * 0.55)
              + (crest - 0.5) * 0.05 * (0.15 + base * 0.85), 0);""")

# contours levels for low relief
s = s.replace("buildContours(t, [0.30, 0.60, 0.90, 1.20, 1.55, 1.90, 2.25, 2.60, 3.00, 3.40]);",
              "buildContours(t, [0.14, 0.20, 0.28, 0.38, 0.50]);")

# ------------------------------------------------------------- 5. landmass
landmass = """  function buildLandmass() {
    if (typeof SG_GEO === 'undefined') return;

    var main = ringPts({ pts: SG_GEO.main });
    if (main.length) {
      var dist = distanceFn(main);
      var t = buildTerrain(main, dist, [103.596, 104.044, 1.216, 1.474], narrow() ? 200 : 320, narrow() ? 124 : 196,
        function (x, z) { return ridgeHeight(x, z); });
      world.main = t;
      world.contour = null;   /* 낮은 섬이라 등고선은 두지 않습니다 */
      var mainOut = offsetRing(main, 0.06);
      buildSkirt(mainOut, 0.070, -1.15);
      coastLine(mainOut, 0.115, 0xFFFBEE, 0.9);
      buildFoam(main);
    }

    /* 센토사 — 조금 더 두툼하게, 해변 빛으로 */
    var sent = ringPts({ pts: SG_GEO.sentosa });
    if (sent.length) {
      buildIslet(sent, 0.115);
      var so = offsetRing(sent, 0.045);
      buildSkirt(so, 0.115, -1.12);
      coastLine(so, 0.125, 0xFFFBEE, 0.85);
      buildFoam(sent);
    }

    /* 우빈 섬 · 테콩 섬 · 남쪽 작은 섬들 */
    var others = [SG_GEO.ubin, SG_GEO.tekong];
    for (var i = 0; i < others.length; i++) {
      var p = ringPts({ pts: others[i] });
      if (p.length < 3) continue;
      buildIslet(p, 0.095);
      var po = offsetRing(p, 0.035);
      buildSkirt(po, 0.095, -1.10);
      coastLine(po, 0.115, 0xFFFBEE, 0.7);
    }
  }"""
swap(r"  function buildLandmass\(\) \{.*?\n  \}\n\n  /\* =+\n     9\. 조형물", landmass + "\n\n  /* ======================================================================\n     9. 조형물")

# ---------------------------------------------------------------- 6. models
models = r"""  var MODELS = {
    /* 마리나 베이 — 샌즈 세 기둥과 배 모양 전망대, 슈퍼트리, 플라이어 */
    marina: function (b, L) {
      /* 세 기둥 */
      put(b, G.box(0.20, 0.92, 0.15), 0xD8CFE8, -0.40, 0.53, -0.03, 0, 0, -0.045);
      put(b, G.box(0.20, 0.92, 0.15), 0xE2DAF0, 0.00, 0.53, -0.03);
      put(b, G.box(0.20, 0.92, 0.15), 0xD8CFE8, 0.40, 0.53, -0.03, 0, 0, 0.045);
      /* 기둥 사이 유리 */
      put(b, G.box(0.16, 0.70, 0.02), 0x9FB8D8, -0.20, 0.44, 0.05);
      put(b, G.box(0.16, 0.70, 0.02), 0x9FB8D8, 0.20, 0.44, 0.05);
      /* 배 모양 스카이파크 */
      put(b, G.box(1.24, 0.10, 0.30), 0xFFFFFF, 0, 1.02, -0.03);
      put(b, G.box(1.18, 0.028, 0.10), 0xBFE6DD, 0, 1.055, 0.035);
      put(b, G.box(0.94, 0.03, 0.30), 0xFFFFFF, 0, 1.062, -0.05);
      /* 로비 */
      put(b, G.box(1.30, 0.05, 0.34), 0xF2EDE2, 0, 0.095, 0.16);
      /* 슈퍼트리 세 그루 */
      var sx = [-0.92, -0.70, -1.06], sz = [0.55, 0.78, 0.86], sh = [0.58, 0.46, 0.40];
      for (var i = 0; i < 3; i++) {
        put(b, G.cyl(0.018, 0.032, sh[i], 6), 0xB79AC4, sx[i], 0.12 + sh[i] / 2, sz[i]);
        put(b, G.cone(0.135, 0.20, 9), i === 1 ? 0xE7A9C6 : 0xA9C9D8, sx[i], 0.15 + sh[i] + 0.06, sz[i]);
        put(b, G.sph(0.045, 6, 5), 0xFFF0B8, sx[i], 0.15 + sh[i] + 0.18, sz[i]);
        L.push([sx[i], 0.15 + sh[i] + 0.10, sz[i], i === 1 ? 0xFFB6D8 : 0xB8E6FF, 0.55]);
      }
      /* 플라이어 */
      put(b, G.tor(0.30, 0.022, 5, 22), 0xF1F0FA, 0.90, 0.48, 0.42, 0, 0.35, 0);
      put(b, G.box(0.035, 0.46, 0.035), 0xE4E2EE, 0.78, 0.25, 0.34);
      put(b, G.box(0.035, 0.46, 0.035), 0xE4E2EE, 1.02, 0.25, 0.50);
      for (var k = 0; k < 6; k++) {
        var ang = k * Math.PI / 3;
        put(b, G.box(0.008, 0.008, 0.52), 0xDCD8EA, 0.90, 0.48, 0.42, 0, ang, 0);
      }
      L.push([-0.40, 0.95, -0.03, 0xFFD9A0, 1.0]);
      L.push([0.40, 0.95, -0.03, 0xFFD9A0, 1.0]);
      L.push([0.90, 0.48, 0.42, 0xBFE8FF, 0.9]);
      L.push([0, 1.06, -0.02, 0xFFC9A0, 1.2]);
    },

    /* 센토사 — 케이블카와 야자수, 해변 */
    sentosa: function (b, L) {
      /* 언덕 */
      put(b, G.cone(0.58, 0.26, 10), 0xB9D19A, -0.30, 0.17, -0.12);
      /* 케이블카 두 다리 */
      put(b, G.cyl(0.028, 0.040, 0.72, 6), 0xE9E4D8, -0.70, 0.40, 0.10);
      put(b, G.cyl(0.028, 0.040, 0.72, 6), 0xE9E4D8, 0.72, 0.40, 0.10);
      put(b, G.box(1.48, 0.012, 0.012), 0xD8D2C6, 0.01, 0.74, 0.10);
      for (var i = 0; i < 3; i++) {
        var cx = -0.44 + i * 0.44;
        put(b, G.box(0.11, 0.09, 0.09), i === 1 ? 0xF2B36A : 0xE9EDF2, cx, 0.64, 0.10);
        put(b, G.box(0.008, 0.06, 0.008), 0xB8B2A6, cx, 0.71, 0.10);
        L.push([cx, 0.64, 0.10, 0xFFE2B0, 0.45]);
      }
      /* 해변 */
      put(b, G.box(1.30, 0.018, 0.26), 0xF7E7C2, 0, 0.075, 0.55);
      put(b, G.box(1.30, 0.010, 0.10), 0x9CD3E2, 0, 0.070, 0.78);
      /* 야자수 */
      for (var t = 0; t < 4; t++) {
        var px = -0.62 + t * 0.42, pz = 0.50 + (t % 2) * 0.10;
        put(b, G.cyl(0.014, 0.022, 0.30, 5), 0xB08A62, px, 0.22, pz);
        put(b, G.cone(0.16, 0.10, 6), 0x7FB56E, px, 0.40, pz, 0, 0, 0, [1, 0.55, 1]);
      }
      put(b, G.tor(0.13, 0.018, 5, 14), 0xF4A26A, 0.05, 0.20, -0.02, 0, 0.3, 0);
      L.push([0.05, 0.22, -0.02, 0xFFD1A0, 0.7]);
    },

    /* 차이나타운 — 셔터하우스와 사원 */
    chinatown: function (b, L) {
      var cols = [0xE8B7A2, 0xE7D3A8, 0xC8D9C0, 0xE3C3CE];
      for (var i = 0; i < 4; i++) {
        var x = -0.60 + i * 0.36;
        put(b, G.box(0.30, 0.30, 0.36), cols[i], x, 0.20, 0.30);
        put(b, G.box(0.30, 0.05, 0.38), 0xF6EFE2, x, 0.365, 0.30);
        put(b, G.cone(0.24, 0.12, 4), 0xB4795F, x, 0.44, 0.30, 0, Math.PI / 4, 0, [1, 1, 0.8]);
        put(b, G.box(0.03, 0.18, 0.02), 0x8C6B4E, x - 0.07, 0.16, 0.485);
        put(b, G.box(0.03, 0.18, 0.02), 0x8C6B4E, x + 0.07, 0.16, 0.485);
      }
      /* 불치사원 — 기단·홍기둥·겹지붕 */
      put(b, G.box(0.56, 0.07, 0.44), 0xE6DCC8, -0.20, 0.09, -0.28);
      put(b, G.box(0.40, 0.22, 0.30), 0xE8D9C0, -0.20, 0.24, -0.28);
      put(b, G.box(0.34, 0.16, 0.025), 0x9E3A2C, -0.20, 0.20, -0.10);
      put(b, G.cone(0.34, 0.13, 4), 0x7A3B2E, -0.20, 0.45, -0.28, 0, Math.PI / 4, 0, [1, 1, 0.82]);
      put(b, G.box(0.30, 0.10, 0.24), 0xF2E6CE, -0.20, 0.52, -0.28);
      put(b, G.cone(0.30, 0.11, 4), 0x8A4234, -0.20, 0.62, -0.28, 0, Math.PI / 4, 0, [1, 1, 0.80]);
      put(b, G.sph(0.035, 6, 5), 0xE6B85C, -0.20, 0.70, -0.28);
      /* 홍등 */
      for (var k = 0; k < 3; k++) {
        put(b, G.sph(0.045, 7, 6), 0xD6453A, 0.30 + k * 0.16, 0.30, 0.48);
        L.push([0.30 + k * 0.16, 0.30, 0.48, 0xFF7A5A, 0.45]);
      }
      L.push([-0.20, 0.60, -0.28, 0xFFC98A, 0.8]);
    },

    /* 캄퐁 글램 — 술탄 모스크와 셔터하우스 */
    kampong: function (b, L) {
      /* 모스크 */
      put(b, G.box(0.62, 0.24, 0.46), 0xF1E8D4, 0, 0.18, -0.10);
      put(b, G.box(0.70, 0.05, 0.52), 0xFBF4E4, 0, 0.32, -0.10);
      put(b, G.sph(0.19, 12, 9), 0xE0B25A, 0, 0.45, -0.10, 0, 0, 0, [1, 0.92, 1]);
      put(b, G.sph(0.035, 6, 5), 0xC9962F, 0, 0.61, -0.10);
      put(b, G.cyl(0.035, 0.045, 0.44, 8), 0xF6EEDC, -0.36, 0.25, -0.10);
      put(b, G.cyl(0.035, 0.045, 0.44, 8), 0xF6EEDC, 0.36, 0.25, -0.10);
      put(b, G.cone(0.055, 0.08, 8), 0xD9AC55, -0.36, 0.51, -0.10);
      put(b, G.cone(0.055, 0.08, 8), 0xD9AC55, 0.36, 0.51, -0.10);
      put(b, G.box(0.12, 0.16, 0.02), 0x7A5C3E, 0, 0.14, 0.135);
      /* 아랍 스트리트 셔터하우스 */
      var cols = [0xD9A2A0, 0xE3D2AC, 0xB9CFC4];
      for (var i = 0; i < 3; i++) {
        var x = -0.55 + i * 0.30;
        put(b, G.box(0.26, 0.24, 0.30), cols[i], x, 0.16, 0.46);
        put(b, G.cone(0.21, 0.10, 4), 0xA9745C, x, 0.33, 0.46, 0, Math.PI / 4, 0, [1, 1, 0.8]);
      }
      /* 하지 레인 벽화 건물 */
      put(b, G.box(0.26, 0.30, 0.26), 0xC9B7D8, 0.55, 0.19, 0.42);
      put(b, G.box(0.02, 0.16, 0.02), 0x7FB56E, 0.55, 0.38, 0.42);
      L.push([0, 0.47, -0.10, 0xFFD9A0, 1.1]);
      L.push([-0.36, 0.53, -0.10, 0xFFE7C0, 0.45]);
      L.push([0.36, 0.53, -0.10, 0xFFE7C0, 0.45]);
      L.push([0.55, 0.28, 0.42, 0xFFB6C8, 0.5]);
    },

    /* 오차드 — 유리 타워와 가로수 */
    orchard: function (b, L) {
      /* ION — 둥근 타워 */
      put(b, G.cyl(0.26, 0.30, 0.72, 14), 0xC9D6E4, -0.15, 0.40, -0.05);
      put(b, G.cyl(0.27, 0.31, 0.06, 14), 0xE8EEF5, -0.15, 0.79, -0.05);
      put(b, G.cone(0.24, 0.16, 14), 0xB9CADC, -0.15, 0.90, -0.05);
      /* 유리 빌딩 */
      put(b, G.box(0.26, 1.00, 0.24), 0xBFD2E2, 0.42, 0.54, 0.10, 0, 0, 0.02);
      put(b, G.box(0.28, 0.04, 0.26), 0xEDF3F8, 0.42, 1.05, 0.10);
      put(b, G.box(0.22, 0.62, 0.20), 0xD8D2E4, 0.74, 0.35, -0.18);
      /* 가로수 */
      for (var i = 0; i < 5; i++) {
        tree(b, -0.62 + i * 0.28, 0.40, 0.62, i % 2 ? 0x7FB56E : 0x8EC27A);
      }
      /* 에메랄드 힐 셔터하우스 */
      put(b, G.box(0.30, 0.22, 0.22), 0xE4C4B0, 0.15, 0.15, 0.52);
      put(b, G.cone(0.24, 0.09, 4), 0x8C5B46, 0.15, 0.30, 0.52, 0, Math.PI / 4, 0, [1, 1, 0.8]);
      L.push([-0.15, 0.84, -0.05, 0xBFE8FF, 1.2]);
      L.push([0.42, 1.02, 0.10, 0xFFD9A0, 0.9]);
      L.push([0.15, 0.24, 0.52, 0xFFC9A0, 0.5]);
    },

    /* 주얼 창이 — 유리 돔과 폭포, 관제탑 */
    jewel: function (b, L) {
      /* 유리 돔 — 가운데가 뚫린 도넛 모양 */
      put(b, G.tor(0.34, 0.16, 10, 30), 0xC6DFEC, 0, 0.30, 0.02, Math.PI / 2, 0, 0, [1.18, 1.0, 0.88]);
      put(b, G.tor(0.34, 0.155, 10, 30), 0xD8ECF4, 0, 0.30, 0.02, Math.PI / 2, 0, 0, [1.10, 1.0, 0.82]);
      /* 안쪽 숲과 폭포 */
      put(b, G.cyl(0.10, 0.10, 0.06, 12), 0x8FBE78, 0, 0.10, 0.02);
      put(b, G.cyl(0.035, 0.040, 0.50, 10), 0xE8FAFF, 0, 0.34, 0.02);
      put(b, G.cyl(0.11, 0.11, 0.015, 14), 0xA9DCEB, 0, 0.075, 0.02);
      /* 숲 */
      for (var i = 0; i < 6; i++) {
        var a = i * 1.05, r = 0.30;
        tree(b, Math.cos(a) * r * 1.1, 0.02 + Math.sin(a) * r * 0.8, 0.45, i % 2 ? 0x86BE72 : 0x9ACB84);
      }
      /* 관제탑 */
      put(b, G.cyl(0.045, 0.075, 0.52, 8), 0xEDE8DE, 0.56, 0.29, -0.26);
      put(b, G.cyl(0.11, 0.08, 0.10, 8), 0xCFE2EA, 0.56, 0.59, -0.26);
      put(b, G.cyl(0.02, 0.02, 0.10, 6), 0xD9D3C8, 0.56, 0.69, -0.26);
      /* 비행기 */
      put(b, G.cyl(0.015, 0.015, 0.30, 6), 0xFAFAFA, -0.52, 0.52, -0.30, 0, 0, Math.PI / 2.2);
      put(b, G.box(0.16, 0.008, 0.018), 0xF2F6FA, -0.52, 0.52, -0.30);
      L.push([0, 0.42, 0.02, 0xBFEAFF, 1.3]);
      L.push([0.56, 0.60, -0.26, 0xFFD9A0, 0.6]);
      L.push([-0.52, 0.54, -0.30, 0xFF8A6A, 0.35]);
    }
  };"""
swap(r"  var MODELS = \{.*?\n  \};\n\n  function buildProps", models + "\n\n  function buildProps")

# scale of models
s = s.replace("mg.scale.setScalar((narrow() ? 2.30 : 2.62) * (p.ms || 1));",
              "mg.scale.setScalar((narrow() ? 0.74 : 0.90) * (p.ms || 1));")

# extra landmark props (Merlion) after buildProps loop
extra = """      world.pins[p.id] = { group: grp, ring: ring, beam: beam, head: head, halo: halo, base: y, x: x, z: z, tint: tint };
    }

    /* 머라이언 — 마리나 베이 핀 바깥, 머라이언 파크 자리 */
    var mx = toX(103.8545), mz = toZ(1.2868);
    var mb = new Builder();
    put(mb, G.box(0.34, 0.10, 0.34), 0xF0EADF, 0, 0.05, 0);
    put(mb, G.cyl(0.10, 0.13, 0.22, 8), 0xF7F3E9, 0, 0.21, 0);
    put(mb, G.sph(0.09, 9, 7), 0xFBF7EE, 0, 0.38, 0.02);
    put(mb, G.cone(0.055, 0.16, 6), 0xF7F3E9, 0, 0.30, -0.10, -0.5, 0, 0);
    put(mb, G.sph(0.035, 6, 5), 0xF0B46A, 0, 0.40, 0.11);
    var mm = new THREE.Mesh(mb.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.8, metalness: 0, flatShading: true }));
    mm.scale.setScalar(narrow() ? 0.95 : 1.15);
    mm.position.set(mx, groundAt(mx, mz), mz);
    world.props.add(mm);
    (world.modelMats || (world.modelMats = [])).push(mm.material);
  }"""
s = s.replace("""      world.pins[p.id] = { group: grp, ring: ring, beam: beam, head: head, halo: halo, base: y, x: x, z: z, tint: tint };
    }
  }""", extra, 1)

# sky seeds / light spread
s = s.replace("var seeds = [[-48, 17, -22, 10], [36, 19, -40, 11], [50, 16, 28, 9], [-38, 20, 42, 10]];",
              "var seeds = [[-24, 9, -14, 6.5], [18, 10, -20, 7], [25, 8, 15, 5.5], [-19, 10, 21, 6]];")
s = s.replace("var r = 120 + Math.random() * 60;", "var r = 70 + Math.random() * 45;")
s = s.replace("var lx = toX(pid.lon) + (Math.random() - 0.5) * spread;",
              "var lx = toX(pid.lon) + (Math.random() - 0.5) * spread;")
s = s.replace("var spread = Math.random() < 0.45 ? 1.4 : 9;", "var spread = Math.random() < 0.45 ? 0.9 : 4.2;")
s = s.replace("c.position.x += dt * c.userData.speed * 0.5;\n      if (c.position.x > 58) c.position.x = -52;",
              "c.position.x += dt * c.userData.speed * 0.5;\n      if (c.position.x > 30) c.position.x = -26;")

# flyTo
s = s.replace("var rad = narrow() ? 38 : 34;", "var rad = narrow() ? 24 : 21;")
s = s.replace("var tx = x, ty = groundAt(x, z) + 2.1, tz = z;", "var tx = x, ty = groundAt(x, z) + 1.5, tz = z;")
s = s.replace("tx += sx * cp * 3.4; ty -= sp * 3.4; tz += cx * cp * 3.4;", "tx += sx * cp * 2.2; ty -= sp * 2.2; tz += cx * cp * 2.2;")
s = s.replace("tx += cx * 4.7; tz += -sx * 4.7;", "tx += cx * 3.0; tz += -sx * 3.0;")

# fit points
s = s.replace("""    var geo = {}, i;
    for (i = 0; i < KOREA_GEO.length; i++) geo[KOREA_GEO[i].id] = KOREA_GEO[i];
    if (geo.main) addRing(geo.main, 5, undefined, true);
    if (geo.jeju) addRing(geo.jeju, 2, 0.9, true);
    if (geo.ulleung) addRing(geo.ulleung, 2, 0.9, false);""",
"""    var mainRing = { pts: SG_GEO.main };
    addRing(mainRing, 4, undefined, true);
    addRing({ pts: SG_GEO.sentosa }, 3, 0.5, false);
    addRing({ pts: SG_GEO.ubin }, 2, 0.5, false);
    addRing({ pts: SG_GEO.tekong }, 2, 0.5, false);""")

# fallback map
swap(r"  function renderFallback\(\) \{.*?\n  \}\n\n  /\* =+\n     17\. 시작",
"""  function renderFallback() {
    stage.classList.add('is-fallback');
    var box = $('.m3d-fallback');
    if (!box || typeof SG_GEO === 'undefined') return;
    var lons = [], lats = [];
    SG_GEO.main.forEach(function (p) { lons.push(p[0]); lats.push(p[1]); });
    var lonMin = Math.min.apply(null, lons), lonMax = Math.max.apply(null, lons);
    var latMin = Math.min.apply(null, lats), latMax = Math.max.apply(null, lats);
    var W = 440, H = 330, pad = 10;
    var sx = (W - pad * 2) / (lonMax - lonMin);
    var sy = (H - pad * 2) / (latMax - latMin);
    var sc = Math.min(sx, sy);
    var ox = pad + ((W - pad * 2) - (lonMax - lonMin) * sc) / 2;
    var oy = pad + ((H - pad * 2) - (latMax - latMin) * sc) / 2;
    function X(lon) { return ox + (lon - lonMin) * sc; }
    function Y(lat) { return oy + (latMax - lat) * sc; }
    function pathOf(ring) {
      return ring.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ') + ' Z';
    }
    var paths = '<path d="' + pathOf(SG_GEO.main) + '" fill="#E7EFD0" stroke="#BAC9A2" stroke-width="1.1" stroke-linejoin="round"/>' +
      '<path d="' + pathOf(SG_GEO.sentosa) + '" fill="#F3E7CC" stroke="#C3B08A" stroke-width="1"/>';
    var dots = '';
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], c = cityData(p.id);
      if (!c) continue;
      dots += '<g><circle cx="' + X(p.lon).toFixed(1) + '" cy="' + Y(p.lat).toFixed(1) + '" r="4.2" fill="' + c.tint + '" stroke="#fff" stroke-width="1.5"/>' +
        '<text x="' + (X(p.lon) + 7).toFixed(1) + '" y="' + (Y(p.lat) + 3.4).toFixed(1) + '" font-size="9" font-weight="700" fill="#5B4F63">' + esc(c.name[lang]) + '</text></g>';
    }
    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(TX().canvasAria) + '">' + paths + dots + '</svg>' +
      '<b>' + esc(TX().fbTitle) + '</b><p>' + esc(TX().fbSub) + '</p>';
  }

  /* ======================================================================
     17. 시작""")

# remove Jeju blocks in loop
s = s.replace("""    if (world.jeju) {
      world.jeju.mat.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
      world.jeju.mat.emissive.setHex(0x1B2450);
      world.jeju.mat.emissiveIntensity = 0.55 * n;
    }
""", "")

s = s.replace("    HOME.radius = need;", "    HOME.radius = homeRadius();")
s = s.replace("""        fallback = true;
        try { console.error('[map3d]', err); } catch (e) {}""", """        fallback = true;
        window.__m3dError = (err && err.stack) || String(err);
        try { console.error('[map3d]', err); } catch (e) {}""")
s = s.replace("    }).catch(function () {\n      fallback = true;", "    }).catch(function (e) {\n      window.__m3dError = (e && e.stack) || String(e);\n      fallback = true;")
s = s.replace("var snapR = 0.62 * cellW;", "var snapR = 0.18 * cellW;")
s = s.replace("var mainOut = offsetRing(main, 0.06);", "var mainOut = offsetRing(main, 0.16);")
s = s.replace("buildSkirt(mainOut, 0.070, -1.15);", "buildSkirt(mainOut, 0.105, -1.15);")
s = s.replace("""  function placeOf(id) {""", """  var SHORT = {
    marina:    { ko: '마리나', en: 'Marina Bay', ja: 'マリーナベイ', zh: '滨海湾' },
    sentosa:   { ko: '센토사', en: 'Sentosa', ja: 'セントーサ', zh: '圣淘沙' },
    chinatown: { ko: '차이나타운', en: 'Chinatown', ja: 'チャイナタウン', zh: '牛车水' },
    kampong:   { ko: '리틀 인디아', en: 'Little India', ja: 'リトルインディア', zh: '小印度' },
    orchard:   { ko: '오차드', en: 'Orchard', ja: 'オーチャード', zh: '乌节' },
    changi:    { ko: '창이', en: 'Changi', ja: 'チャンギ', zh: '樟宜' }
  };
  function shortName(c) {
    var r = SHORT[c.id];
    return r ? (r[lang] || r.ko) : c.name[lang];
  }
  function placeOf(id) {""")
s = s.replace("""'\" aria-pressed=\"' + (state.sel === p.id) + '\"><span class=\"d\" aria-hidden=\"true\"></span>' + esc(c.name[lang]) + '</button>';""",
"""'\" aria-pressed=\"' + (state.sel === p.id) + '\"><span class=\"d\" aria-hidden=\"true\"></span>' + esc(shortName(c)) + '</button>';""")
s = s.replace("""'<span class=\"dot\" aria-hidden=\"true\"></span>' + esc(c.name[lang]) + '</button>';""",
"""'<span class=\"dot\" aria-hidden=\"true\"></span>' + esc(shortName(c)) + '</button>';""")

s = s.replace("  function homeTarget() {", """  function homeRadius() {
    var fr = camera.fov * Math.PI / 360;
    var hw = 12.6, hd = 8.4;
    return Math.max(hw / (Math.tan(fr) * camera.aspect), hd / Math.tan(fr)) * (narrow() ? 0.88 : 1.02);
  }

  function homeTarget() {""")
s = s.replace("radius: HOME.radius * (narrow() ? 1.04 : 1.0),", "radius: homeRadius() * (narrow() ? 1.04 : 1.0),")
s = s.replace("""    var els = labelsBox.querySelectorAll('.m3d-lab');
    for (var k = 0; k < els.length; k++) labelEls[els[k].getAttribute('data-city')] = els[k];""",
"""    var els = labelsBox.querySelectorAll('.m3d-lab');
    for (var k = 0; k < els.length; k++) {
      var elx = els[k], idk = elx.getAttribute('data-city');
      labelEls[idk] = elx;
      elx.style.display = '';
      labelW[idk] = elx.offsetWidth || 60;
      labelH[idk] = elx.offsetHeight || 20;
    }""")

# tree() gets a y offset so the same helper can plant forests on the terrain
s = s.replace("  function tree(b, x, z, s, hex) {", "  function tree(b, x, z, s, hex, y) {\n    var yy = y || 0;")
s = s.replace("put(b, G.cyl(0.022 * s, 0.032 * s, 0.24 * s, 5), 0x8A6A4C, x, 0.15 * s, z);",
              "put(b, G.cyl(0.022 * s, 0.032 * s, 0.24 * s, 5), 0x8A6A4C, x, yy + 0.15 * s, z);")
s = s.replace("put(b, G.ico(0.16 * s, 1), hex || 0x86B478, x, 0.40 * s, z, 0, 0, 0, [1, 0.85, 1]);",
              "put(b, G.ico(0.16 * s, 1), hex || 0x86B478, x, yy + 0.40 * s, z, 0, 0, 0, [1, 0.85, 1]);")
s = s.replace("put(b, G.ico(0.10 * s, 1), 0x9ECB84, x + 0.05 * s, 0.50 * s, z + 0.04 * s, 0, 0, 0, [1, 0.8, 1]);",
              "put(b, G.ico(0.10 * s, 1), 0x9ECB84, x + 0.05 * s, yy + 0.50 * s, z + 0.04 * s, 0, 0, 0, [1, 0.8, 1]);")

forest_code = """
    /* 섬 곳곳의 작은 숲 — 낮은 폴리 나무를 한 덩어리로 */
    var fb = new Builder(), sd = 17;
    function rnd() { sd = (sd * 16807) % 2147483647; return sd / 2147483647; }
    for (var ti = 0; ti < 320; ti++) {
      var lon = 103.616 + rnd() * 0.40, lat = 1.236 + rnd() * 0.202;
      var tx2 = toX(lon), tz2 = toZ(lat), gy2 = groundAt(tx2, tz2);
      if (gy2 < 0.185) continue;
      var near = false;
      for (var pj = 0; pj < PLACES.length; pj++) {
        var pdx = tx2 - toX(PLACES[pj].lon), pdz = tz2 - toZ(PLACES[pj].lat);
        if (pdx * pdx + pdz * pdz < 0.95) { near = true; break; }
      }
      if (near) continue;
      tree(fb, tx2, tz2, 1.0 + rnd() * 0.5, [0x7FB56E, 0x8EC27A, 0x9ACB84][ti % 3], gy2);
    }
    var fm = new THREE.Mesh(fb.geo(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.92, metalness: 0, flatShading: true }));
    fm.receiveShadow = true;
    world.props.add(fm);
    (world.modelMats || (world.modelMats = [])).push(fm.material);
"""
s = s.replace("    world.props.add(mm);\n    (world.modelMats || (world.modelMats = [])).push(mm.material);",
              "    world.props.add(mm);\n    (world.modelMats || (world.modelMats = [])).push(mm.material);\n" + forest_code)

s = s.replace("""  var CAND = [
    [0, -15], [24, -13], [26, 0], [-24, -13], [-26, 0],
    [0, 15], [20, 16], [-20, 16], [0, -27], [36, -8], [-36, -8],
    [32, 14], [-32, 14], [0, 28]
  ];""", """  var CAND = [
    [0, -18], [30, -16], [32, 0], [-30, -16], [-32, 0],
    [0, 18], [26, 20], [-26, 20], [0, -34], [44, -10], [-44, -10],
    [38, 18], [-38, 18], [0, 34], [54, 2], [-54, 2], [22, 34], [-22, 34], [70, -6], [-70, -6], [0, -46]
  ];""")
s = s.replace("""      if (!placed) {
        /* 마지막으로 지시선 없이 핀 옆에 붙입니다 */
        var fx = clamp(sx + (p.lbl[0] > 0 ? 30 : -30) * scale, lw / 2 + 4, w - lw / 2 - 4);
        var fy = clamp(sy - 12 * scale, lh + 4, h - 4);
        placed = { x: fx, y: fy, box: { l: fx - lw / 2, r: fx + lw / 2, t: fy - lh, b: fy } };
      }""", """      if (!placed) {
        /* 자리가 없으면 겹쳐 쓰지 않고 잠시 감춥니다 — 아래 칩에 모두 있습니다 */
        el.style.display = 'none';
        if (lead) lead.style.display = 'none';
        continue;
      }""")

# night: softer lamps, readable land
s = s.replace("lp.material.opacity = n * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(state.t * 1.7 + lp.userData.ph)));",
              "lp.material.opacity = n * (0.22 + 0.18 * (0.5 + 0.5 * Math.sin(state.t * 1.7 + lp.userData.ph)));")
s = s.replace("lm.scale.set(ls, ls, 1);", "lm.scale.set(ls * 0.55, ls * 0.55, 1);")
s = s.replace("world.modelMats[mq].emissiveIntensity = 0.55 * n;", "world.modelMats[mq].emissiveIntensity = 0.30 * n;")
s = s.replace("world.main.mat.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);",
              "world.main.mat.color.setRGB(1 - 0.44 * n, 1 - 0.42 * n, 1 - 0.26 * n);")
s = s.replace("world.hemi.intensity = 0.46 - 0.22 * n;", "world.hemi.intensity = 0.46 - 0.17 * n;")
# trees: lower trunk, wider crown so they read as canopy, not sticks
s = s.replace("put(b, G.cyl(0.022 * s, 0.032 * s, 0.24 * s, 5), 0x8A6A4C, x, yy + 0.15 * s, z);",
              "put(b, G.cyl(0.020 * s, 0.030 * s, 0.15 * s, 5), 0x9A7B58, x, yy + 0.08 * s, z);")
s = s.replace("put(b, G.ico(0.16 * s, 1), hex || 0x86B478, x, yy + 0.40 * s, z, 0, 0, 0, [1, 0.85, 1]);",
              "put(b, G.ico(0.21 * s, 1), hex || 0x86B478, x, yy + 0.27 * s, z, 0, 0, 0, [1, 0.78, 1]);")
s = s.replace("put(b, G.ico(0.10 * s, 1), 0x9ECB84, x + 0.05 * s, yy + 0.50 * s, z + 0.04 * s, 0, 0, 0, [1, 0.8, 1]);",
              "put(b, G.ico(0.13 * s, 1), 0x9ECB84, x + 0.05 * s, yy + 0.36 * s, z + 0.04 * s, 0, 0, 0, [1, 0.8, 1]);")

# night: calmer city lights and pins
s = s.replace("size: 0.20, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0,",
              "size: 0.13, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0,")
s = s.replace("if (world.cityMat) world.cityMat.opacity = n * 0.95;", "if (world.cityMat) world.cityMat.opacity = n * 0.60;")
s = s.replace("p.beam.material.opacity = (isSel ? 0.42 : 0.2) + n * 0.2;",
              "p.beam.material.opacity = (isSel ? 0.34 : 0.12) + n * 0.10;")
s = s.replace("p.halo.scale.setScalar((isSel ? 1.35 : 0.85) * (1 + Math.sin(state.t * 1.7 + p.z) * 0.06));",
              "p.halo.scale.setScalar((isSel ? 1.15 : 0.65) * (1 + Math.sin(state.t * 1.7 + p.z) * 0.06));")
s = s.replace("p.halo.material.opacity = 0.3 + n * 0.35;", "p.halo.material.opacity = 0.26 + n * 0.10;\n      p.ring.material.opacity = 0.95 - 0.28 * n;")
s = s.replace("lp.material.opacity = n * (0.22 + 0.18 * (0.5 + 0.5 * Math.sin(state.t * 1.7 + lp.userData.ph)));",
              "lp.material.opacity = n * (0.12 + 0.16 * (0.5 + 0.5 * Math.sin(state.t * 1.7 + lp.userData.ph)));")
s = s.replace("lm.scale.set(ls * 0.55, ls * 0.55, 1);", "lm.scale.set(ls * 0.45, ls * 0.45, 1);")
s = s.replace("world.modelMats[mq].emissiveIntensity = 0.30 * n;", "world.modelMats[mq].emissiveIntensity = 0.22 * n;")
s = s.replace("world.main.mat.color.setRGB(1 - 0.44 * n, 1 - 0.42 * n, 1 - 0.26 * n);",
              "world.main.mat.color.setRGB(1 - 0.38 * n, 1 - 0.36 * n, 1 - 0.22 * n);")

# mobile: no drift at first, and a little air around the island
s = s.replace("    bindUI();", """    bindUI();
    if (narrow()) {
      state.auto = false;
      var ob = $('[data-m3d-orbit]');
      if (ob) { ob.setAttribute('aria-pressed', 'false'); ob.classList.remove('is-on'); }
    }""")
s = s.replace("(narrow() ? 0.88 : 1.02)", "(narrow() ? 1.02 : 1.02)")
s = s.replace("radius: homeRadius() * (narrow() ? 1.04 : 1.0),", "radius: homeRadius() * (narrow() ? 1.02 : 1.0),")
open(DST, "w", encoding="utf-8").write(s)
print("wrote", DST, len(s) // 1024, "KB")
