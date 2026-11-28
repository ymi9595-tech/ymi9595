/* ==========================================================================
   assets/map3d.js — 입체 한반도 360° 지도 · ten destinations in relief
   --------------------------------------------------------------------------
   · 남한 10개 여행지를 실제 위도·경도에 세우고, 손가락/마우스로 360° 돌립니다.
   · Three.js 는 assets/vendor/three.min.js (r149, MIT) — 필요할 때만 불러옵니다.
   · 해안선 좌표는 assets/map3d-geo.js (Natural Earth 1:10m, public domain).
   · 도시 이름·소개·코스는 기존 assets/data.js 의 CITIES 를 그대로 읽어 씁니다.
     (그래서 KR/EN/JP/CN 네 언어가 사이트와 언제나 같습니다)
   ========================================================================== */
(function () {
  'use strict';

  var SECTION = document.getElementById('map3d');
  if (!SECTION || SECTION.dataset.m3dReady === '1') return;
  SECTION.dataset.m3dReady = '1';

  var $ = function (s, el) { return (el || SECTION).querySelector(s); };

  /* ======================================================================
     1. 지도에 세울 곳 — 실제 위도·경도, 조형물, 라벨 자리
     ====================================================================== */
  /* off: 조형물을 핀에서 얼마나 비껴 둘지(지도 단위), lbl: 라벨을 어느 쪽에 붙일지(px) */
  var PLACES = [
    { id: 'seoul',     lat: 37.5665, lon: 126.9780, model: 'tower',        off: [  1.5, -0.2], lbl: [-56, -6] },
    { id: 'busan',     lat: 35.1796, lon: 129.0756, model: 'bridge',       off: [  1.7,  0.6], lbl: [ 56,  6] },
    { id: 'jeju',      lat: 33.4996, lon: 126.5312, model: 'hallasan',     off: [  1.4,  0.2], lbl: [ -8, 26] },
    { id: 'gyeongju',  lat: 35.8562, lon: 129.2247, model: 'cheomseongdae',off: [  1.5, -0.5], lbl: [ 54, -2] },
    { id: 'gangneung', lat: 37.7519, lon: 128.8761, model: 'lighthouse',   off: [  1.8,  0.2], lbl: [ 58, -8] },
    { id: 'jeonju',    lat: 35.8242, lon: 127.1480, model: 'hanok',        off: [ -1.6,  0.2], lbl: [-56,  4] },
    { id: 'yeosu',     lat: 34.7604, lon: 127.6622, model: 'turtle',       off: [ -1.5,  0.8], lbl: [-54, 12] },
    { id: 'sokcho',    lat: 38.2070, lon: 128.5918, model: 'seorak',       off: [  1.6,  0.2], lbl: [ 56, -4] },
    { id: 'damyang',   lat: 35.3214, lon: 126.9882, model: 'bamboo',       off: [ -1.4, -0.2], lbl: [-50,  8] },
    { id: 'anseong',   lat: 37.0079, lon: 127.2797, model: 'farm',         off: [ -1.5,  0.6], lbl: [ 48, 16] }
  ];

  /* 이 도시에서 함께 볼 만한 테마 (assets/themes.js 의 id) */
  var CITY_THEMES = {
    seoul: ['hanok', 'night', 'beauty'], busan: ['coast', 'night', 'market'],
    jeju: ['coast', 'photo', 'healing'], gyeongju: ['hanok', 'night', 'photo'],
    gangneung: ['coast', 'photo', 'sunrise'], jeonju: ['hanok', 'market', 'retro'],
    yeosu: ['coast', 'sunrise', 'night'], sokcho: ['mountain', 'sunrise', 'coast'],
    damyang: ['healing', 'photo', 'mountain'], anseong: ['farm', 'animal', 'healing']
  };

  /* ======================================================================
     2. 화면 문구 (KR / EN / JP / CN)
     ====================================================================== */
  var I18N = {
    ko: {
      kicker: '360° 3D 지도', title: '입체 한반도 위에서, 열 곳을 손으로 돌려 보세요',
      sub: '남한 열 곳 여행지를 실제 위도·경도 그대로 세운 입체 지도입니다. 옆으로 밀어 360°로 돌리고, 벌려 확대하고, 도시를 누르면 그 동네 하루 코스가 열립니다.',
      hint: '옆으로 밀어 돌리기 · 두 손가락으로 확대 · 도시를 눌러 보세요',
      auto: '자동 회전', reset: '전체 보기', tonight: '밤', today: '낮',
      loading: '입체 지도를 세우는 중…',
      fbTitle: '이 기기에서는 3D 지도를 켤 수 없습니다', fbSub: '아래 도시 칩에서 하루 코스를 바로 열 수 있어요.',
      spots: '이 코스의 명소', course: '하루 코스 보기', themes: '테마로 보기', close: '닫기',
      canvasAria: '입체 한반도 지도 — 화살표 키로 돌리고, 더하기·빼기로 확대합니다.',
      labelAria: function (n) { return n + ' — 지도에서 보기'; }
    },
    en: {
      kicker: '360° 3D map', title: 'Ten Korean destinations, turned in your hand',
      sub: 'A relief map of South Korea with all ten destinations standing at their real latitude and longitude. Swipe to spin it 360°, pinch to zoom, and tap a city to open its one-day course.',
      hint: 'Swipe sideways to spin · pinch to zoom · tap a city',
      auto: 'Auto-spin', reset: 'Whole country', tonight: 'Night', today: 'Day',
      loading: 'Building the relief map…',
      fbTitle: '3D cannot start on this device', fbSub: 'Pick a city below to open its course.',
      spots: 'On this course', course: 'Open the day course', themes: 'By theme', close: 'Close',
      canvasAria: '3D relief map of Korea — arrow keys spin, plus and minus zoom.',
      labelAria: function (n) { return n + ' — show on the map'; }
    },
    ja: {
      kicker: '360° 3Dマップ', title: '立体の半島の上で、10の街を手で回してみてください',
      sub: '韓国の10の旅先を実際の緯度・経度のままに立てた立体地図です。横にスワイプして360°回し、ピンチで拡大、街を押すとその街の1日コースが開きます。',
      hint: '横にスワイプで回転 · ピンチで拡大 · 街をタップ',
      auto: '自動回転', reset: '全体を見る', tonight: '夜', today: '昼',
      loading: '立体地図を組み立てています…',
      fbTitle: 'この端末では3Dを表示できません', fbSub: '下の街からコースを開けます。',
      spots: 'このコースの見どころ', course: '1日コースを見る', themes: 'テーマで見る', close: '閉じる',
      canvasAria: '韓国の立体地図 — 矢印キーで回転、＋・−で拡大。',
      labelAria: function (n) { return n + ' — 地図で見る'; }
    },
    zh: {
      kicker: '360° 3D 地图', title: '在立体半岛上，用手转动十个目的地',
      sub: '把韩国十处旅行地按真实经纬度立起来的立体地图。左右滑动旋转 360°，双指放大，点一下城市就会打开那里的一日路线。',
      hint: '左右滑动旋转 · 双指放大 · 点城市查看',
      auto: '自动旋转', reset: '看全国', tonight: '夜', today: '昼',
      loading: '正在搭建立体地图…',
      fbTitle: '这台设备无法显示 3D', fbSub: '可以从下面的城市打开路线。',
      spots: '这条路线上的看点', course: '打开一日路线', themes: '按主题看', close: '关闭',
      canvasAria: '韩国立体地图 — 方向键旋转，＋、－放大。',
      labelAria: function (n) { return n + ' — 在地图上查看'; }
    }
  };

  var lang = 'ko';
  var TX = function () { return I18N[lang] || I18N.ko; };

  /* ======================================================================
     3. 지도 좌표 — 위경도를 장면 단위로
     ====================================================================== */
  var K = 10.4;                                  /* 위도 1° = 10.4 단위 */
  var LAT0 = 36.40, LON0 = 127.60;
  var KX = K * Math.cos(LAT0 * Math.PI / 180);
  var toX = function (lon) { return (lon - LON0) * KX; };
  var toZ = function (lat) { return (LAT0 - lat) * K; };

  /* 지형을 만드는 산줄기 — [위도, 경도] + 높이·폭(장면 단위) */
  var RIDGES = [
    { p: [[38.45, 128.40], [38.10, 128.60], [37.70, 128.80], [37.30, 128.95], [36.90, 129.05], [36.50, 129.10], [36.10, 129.05]], h: 2.85, w: 3.3 }, /* 태백 */
    { p: [[36.95, 128.45], [36.60, 128.15], [36.25, 127.95], [35.90, 127.80], [35.55, 127.72]], h: 2.55, w: 3.1 },                             /* 소백 */
    { p: [[35.45, 127.72], [35.22, 127.62]], h: 3.00, w: 2.5 },                                                                                  /* 지리산 */
    { p: [[38.25, 128.15], [38.00, 127.90], [37.75, 127.72], [37.50, 127.80], [37.25, 127.86]], h: 2.30, w: 3.0 },                             /* 백두대간 북 */
    { p: [[38.10, 127.35], [37.85, 127.10], [37.62, 127.00], [37.38, 126.92]], h: 1.85, w: 2.5 },                                               /* 북한산·관악 */
    { p: [[36.10, 127.05], [35.85, 126.95], [35.60, 126.90]], h: 1.60, w: 2.7 },                                                                 /* 노령 */
    { p: [[37.10, 127.30], [36.85, 127.15]], h: 1.00, w: 2.3 },                                                                                  /* 차령 */
    { p: [[35.95, 129.18], [35.72, 129.12]], h: 0.86, w: 1.8 },                                                                                  /* 경주·포항 */
    { p: [[35.28, 129.02], [35.10, 128.95]], h: 0.78, w: 1.7 }                                                                                   /* 부산 */
  ];
  /* 이름난 봉우리 — 지도에 또렷한 점처럼 솟습니다 */
  var PEAKS = [
    [35.34, 127.73, 1.30, 0.95], [38.12, 128.46, 1.25, 0.90], [37.10, 128.92, 0.95, 0.80],
    [36.96, 128.48, 0.90, 0.78], [36.54, 127.87, 0.85, 0.75], [35.86, 127.75, 1.05, 0.85],
    [36.88, 128.11, 0.80, 0.72], [37.66, 126.99, 0.55, 0.55], [36.34, 127.21, 0.70, 0.68],
    [35.13, 126.99, 0.60, 0.62], [36.02, 128.69, 0.65, 0.62], [35.60, 128.95, 0.70, 0.66],
    [37.20, 128.90, 0.85, 0.75], [36.78, 127.99, 0.75, 0.66], [37.50, 127.50, 0.62, 0.60]
  ];

  /* 제주 한라산 */
  var HALLASAN = { lat: 33.3617, lon: 126.5292, h: 3.15, w: 2.5 };

  /* ======================================================================
     4. 작은 수학 도구
     ====================================================================== */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smoothstep(a, b, x) { var t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); }
  function segDist(px, pz, ax, az, bx, bz) {
    var dx = bx - ax, dz = bz - az, l = dx * dx + dz * dz;
    var t = l ? clamp(((px - ax) * dx + (pz - az) * dz) / l, 0, 1) : 0;
    var qx = ax + t * dx - px, qz = az + t * dz - pz;
    return Math.sqrt(qx * qx + qz * qz);
  }
  function hash2(x, y) {
    var h = Math.imul(x | 0, 0x27d4eb2d) ^ Math.imul(y | 0, 0x165667b1);
    h = Math.imul(h ^ (h >>> 15), 0x2545f491);
    h ^= h >>> 13;
    return (h >>> 0) / 4294967296;
  }
  function vnoise(x, y) {
    var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    var a = hash2(xi, yi), b = hash2(xi + 1, yi), c = hash2(xi, yi + 1), d = hash2(xi + 1, yi + 1);
    return (a * (1 - u) + b * u) * (1 - v) + (c * (1 - u) + d * u) * v;
  }
  function fbm(x, y) { return vnoise(x, y) * 0.58 + vnoise(x * 2.13 + 5.2, y * 2.13 + 1.3) * 0.28 + vnoise(x * 4.31 + 9.1, y * 4.31 + 7.7) * 0.14; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ======================================================================
     5. 상태
     ====================================================================== */
  var THREE = null, renderer = null, scene = null, camera = null;
  var ready = false, fallback = false, visible = false, inited = false;
  var stage = $('#m3dStage'), canvas = $('#m3dCanvas');
  var labelsBox = $('#m3dLabels'), chipsBox = $('#m3dChips'), cardEl = $('#m3dCard');

  var state = {
    night: 0, nightTarget: 0, auto: true, hover: null, sel: null, engaged: false,
    cam: { theta: -0.62, phi: 0.82, radius: 96, tx: 3.2, ty: 1.0, tz: 6.0 },
    anim: null, used: false, intro: true, t: 0, lastFrame: 0
  };
  var HOME = { theta: -0.62, phi: 0.82, radius: 100, tx: 3.2, ty: 1.0, tz: 7.2 };
  var narrow = function () { return stage.clientWidth < 760; };

  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    state.auto = false;
  }

  /* ======================================================================
     6. 화면 뼈대 — 문구·도시 칩·라벨
     ====================================================================== */
  function cityData(id) {
    if (typeof CITIES === 'undefined') return null;
    for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i];
    return null;
  }
  function placeOf(id) {
    for (var i = 0; i < PLACES.length; i++) if (PLACES[i].id === id) return PLACES[i];
    return null;
  }
  function regionName(c) {
    if (typeof REGIONS === 'undefined' || !c) return '';
    for (var i = 0; i < REGIONS.length; i++) if (REGIONS[i].id === c.region) return REGIONS[i][lang] || REGIONS[i].ko;
    return '';
  }

  function applyText() {
    var t = TX();
    var nodes = SECTION.querySelectorAll('[data-m3d]');
    for (var i = 0; i < nodes.length; i++) {
      var k = nodes[i].getAttribute('data-m3d');
      if (typeof t[k] === 'string') nodes[i].textContent = t[k];
    }
    var cv = canvas;
    if (cv) cv.setAttribute('aria-label', t.canvasAria);
    var hint = $('.m3d-hint');
    if (hint) hint.innerHTML = '<span class="em" aria-hidden="true">🖐️</span>' + esc(t.hint);
    var autoBtn = $('[data-m3d-orbit]');
    if (autoBtn) {
      autoBtn.setAttribute('aria-pressed', String(state.auto));
      autoBtn.innerHTML = '<span class="em" aria-hidden="true">🔄</span><span class="tx">' + esc(t.auto) + '</span>';
    }
    var resetBtn = $('[data-m3d-reset]');
    if (resetBtn) resetBtn.innerHTML = '<span class="em" aria-hidden="true">🗺️</span><span class="tx">' + esc(t.reset) + '</span>';
    var dnBtn = $('[data-m3d-daynight]');
    if (dnBtn) {
      var toNight = state.nightTarget < 0.5;
      dnBtn.innerHTML = '<span class="em" aria-hidden="true">' + (toNight ? '🌙' : '☀️') + '</span><span class="tx">' +
        esc(toNight ? t.tonight : t.today) + '</span>';
      dnBtn.setAttribute('aria-pressed', String(!toNight));
    }
    renderChips();
    renderLabels();
    if (state.sel) openCard(state.sel, true);
  }

  function renderChips() {
    var html = '';
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], c = cityData(p.id);
      if (!c) continue;
      html += '<button type="button" class="m3d-chip" data-city="' + p.id + '" style="--tc:' + c.tint +
        '" aria-pressed="' + (state.sel === p.id) + '"><span class="d" aria-hidden="true"></span>' + esc(c.name[lang]) + '</button>';
    }
    chipsBox.innerHTML = html;
  }

  function renderLabels() {
    var html = '';
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], c = cityData(p.id);
      if (!c) continue;
      html += '<button type="button" class="m3d-lab" data-city="' + p.id + '" style="--tc:' + c.tint +
        '" aria-current="' + (state.sel === p.id) + '" aria-label="' + esc(TX().labelAria(c.name[lang])) + '">' +
        '<span class="dot" aria-hidden="true"></span>' + esc(c.name[lang]) + '</button>';
    }
    labelsBox.innerHTML = html;
    labelEls = {};
    labelW = {}; labelH = {};
    var els = labelsBox.querySelectorAll('.m3d-lab');
    for (var k = 0; k < els.length; k++) labelEls[els[k].getAttribute('data-city')] = els[k];
  }
  var labelEls = {};

  /* ======================================================================
     7. 정보 카드 — 사이트 데이터(CITIES)에서 그대로 만듭니다
     ====================================================================== */
  function cardHTML(c) {
    var t = TX();
    var steps = (c.courses && c.courses[0] ? c.courses[0].steps : []).filter(function (s) {
      return s.phase !== 'start' && s.phase !== 'return';
    }).slice(0, 3);
    var spots = steps.map(function (s) { return '<li>' + esc(s.name[lang]) + '</li>'; }).join('');
    var themes = (CITY_THEMES[c.id] || []).map(function (id) {
      if (typeof THEMES === 'undefined') return '';
      for (var i = 0; i < THEMES.length; i++) {
        if (THEMES[i].id === id) {
          return '<a href="#t-' + id + '"><span aria-hidden="true">' + THEMES[i].emoji + '</span>' + esc(THEMES[i].name[lang]) + '</a>';
        }
      }
      return '';
    }).join('');
    var course = c.courses && c.courses[0];
    return '<button class="m3d-card-x" type="button" data-m3d-close aria-label="' + esc(t.close) + '">✕</button>' +
      '<div class="m3d-card-photo"><img src="images/' + c.id + '-cover.jpg" alt="" loading="lazy" decoding="async">' +
      '<b>' + esc(regionName(c)) + '</b></div>' +
      '<h3>' + esc(c.name[lang]) + '<em>' + esc(c.name[lang === 'ko' ? 'en' : 'ko']) + '</em></h3>' +
      '<p class="tag">' + esc(c.tag[lang]) + '</p>' +
      (spots ? '<span class="lbl">' + esc(t.spots) + '</span><ul class="m3d-spots">' + spots + '</ul>' : '') +
      '<p class="meta"><span>' + esc(c.duration[lang]) + '</span><i>·</i><span>' + esc(c.transport[lang]) + '</span>' +
      (course ? '<i>·</i><span>' + esc(course.meta[lang]) + '</span>' : '') + '</p>' +
      '<a class="m3d-go" href="#' + c.id + '">' + esc(t.course) + '<span class="ar" aria-hidden="true">→</span></a>' +
      (themes ? '<span class="lbl">' + esc(t.themes) + '</span><div class="m3d-themes">' + themes + '</div>' : '');
  }

  function openCard(id, keep) {
    var c = cityData(id);
    if (!c || !cardEl) return;
    cardEl.innerHTML = cardHTML(c);
    cardEl.hidden = false;
    stage.classList.add('is-open');
    state.sel = id;
    var labs = labelsBox.querySelectorAll('.m3d-lab');
    for (var i = 0; i < labs.length; i++) {
      labs[i].setAttribute('aria-current', String(labs[i].getAttribute('data-city') === id));
    }
    var chips = chipsBox.querySelectorAll('.m3d-chip');
    for (var j = 0; j < chips.length; j++) {
      chips[j].setAttribute('aria-pressed', String(chips[j].getAttribute('data-city') === id));
    }
    if (!keep) {
      /* 카드가 열리면 그 도시로 날아갑니다 — 도시가 화면 밖으로 흘러가지 않게 자동 회전은 멈춥니다 */
      state.auto = false;
      syncAuto();
      flyTo(id);
    }
  }

  function closeCard() {
    if (!cardEl) return;
    cardEl.hidden = true;
    cardEl.innerHTML = '';
    stage.classList.remove('is-open');
    state.sel = null;
    var labs = labelsBox.querySelectorAll('.m3d-lab');
    for (var i = 0; i < labs.length; i++) labs[i].setAttribute('aria-current', 'false');
    var chips = chipsBox.querySelectorAll('.m3d-chip');
    for (var j = 0; j < chips.length; j++) chips[j].setAttribute('aria-pressed', 'false');
  }

  /* ======================================================================
     8. Three.js 불러오기 · 장면 만들기
     ====================================================================== */
  function loadThree() {
    return new Promise(function (res, rej) {
      if (window.THREE) return res(window.THREE);
      var s = document.createElement('script');
      s.src = 'assets/vendor/three.min.js';
      s.async = true;
      s.onload = function () { window.THREE ? res(window.THREE) : rej(new Error('no THREE')); };
      s.onerror = function () { rej(new Error('three load failed')); };
      document.head.appendChild(s);
    });
  }

  function support3D() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  function softTex(inner, outer) {
    var c = document.createElement('canvas'); c.width = c.height = 64;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, inner); grd.addColorStop(0.55, inner); grd.addColorStop(1, outer);
    g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
    var t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }

  function cloudTex() {
    var c = document.createElement('canvas'); c.width = 160; c.height = 96;
    var g = c.getContext('2d');
    var puffs = [[46, 58, 30], [80, 46, 34], [116, 58, 26], [70, 66, 24], [104, 68, 20]];
    for (var i = 0; i < puffs.length; i++) {
      var grd = g.createRadialGradient(puffs[i][0], puffs[i][1], 0, puffs[i][0], puffs[i][1], puffs[i][2]);
      grd.addColorStop(0, 'rgba(255,255,255,.95)');
      grd.addColorStop(0.62, 'rgba(255,255,255,.55)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.beginPath(); g.arc(puffs[i][0], puffs[i][1], puffs[i][2], 0, Math.PI * 2); g.fill();
    }
    var t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }

  /* 지형 색 — 낮은 곳은 모래빛, 산은 숲, 꼭대기는 바위와 눈 */
  /* 등고 띠 — 종이 지도처럼 또렷하게 끊어 칠합니다 */
  var STEPS = [0xD8D5A0, 0xC7CC8C, 0xB4C27C, 0xA1B46E, 0x8DA362, 0x7B9258, 0x6C814E, 0xA39B8F, 0xC6C0B6];

  var world = {};   /* 만들어 둔 것들 */
  var PIN_H = 2.15; /* 핀 기둥 높이 */

  function buildScene() {
    var __t0 = performance.now();
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(38, 1, 0.5, 600);

    renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, narrow() ? 1.75 : 2));
    if (THREE.ColorManagement) THREE.ColorManagement.legacyMode = false;
    if ('outputEncoding' in renderer) renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.NoToneMapping;

    /* 조명 — 낮은 따뜻하게, 밤은 푸르게 */
    world.hemi = new THREE.HemisphereLight(0xFFF3E6, 0xC0B0CE, 0.44);
    scene.add(world.hemi);
    world.sun = new THREE.DirectionalLight(0xFFFBF2, 0.88);
    world.sun.position.set(26, 46, 30);
    scene.add(world.sun);
    world.fill = new THREE.DirectionalLight(0xD9E6FF, 0.12);
    world.fill.position.set(-30, 22, -26);
    scene.add(world.fill);
    world.amb = new THREE.AmbientLight(0xFFFFFF, 0.03);
    scene.add(world.amb);

    /* 그림자 — 지형이 지형을 가리는 결을 드러냅니다 (좁은 화면은 끕니다) */
    world.shadow = !narrow();
    renderer.shadowMap.enabled = world.shadow;
    if (world.shadow) {
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      world.sun.castShadow = true;
      world.sun.shadow.mapSize.set(1536, 1536);
      var sc = world.sun.shadow.camera;
      sc.left = -26; sc.right = 26; sc.top = 32; sc.bottom = -32; sc.near = 1; sc.far = 170;
      world.sun.shadow.bias = -0.0016;
      world.sun.shadow.normalBias = 0.03;
      world.sun.target.position.set(2, 0, 4);
      scene.add(world.sun.target);
    }

    world.ground = new THREE.Group();
    scene.add(world.ground);
    world.props = new THREE.Group();
    scene.add(world.props);
    world.sky = new THREE.Group();
    scene.add(world.sky);

    buildSea();
    buildLandmass();
    buildProps();
    buildSky();

    resize();
    world.buildMs = Math.round(performance.now() - __t0);
    ready = true;
    stage.classList.add('is-ready');
    if (/[?&]m3ddebug=1/.test(location.search)) {
      window.__M3D = { THREE: THREE, scene: scene, camera: camera, renderer: renderer, world: world, state: state, groundAt: groundAt };
    }
    startIntro();
    loop();
  }

  /* ---------------------------------------------------------------- 바다 */
  function buildSea() {
    var geo = new THREE.CircleGeometry(150, 96);
    geo.rotateX(-Math.PI / 2);
    var mat = new THREE.ShaderMaterial({
      transparent: true, depthWrite: false,
      uniforms: {
        uTime: { value: 0 }, uNight: { value: 0 },
        uCenter: { value: new THREE.Vector2(4.2, 4.0) }, uR: { value: 96.0 }
      },
      vertexShader: [
        'varying vec2 vP;',
        'void main(){ vec4 wp = modelMatrix * vec4(position,1.0); vP = wp.xz;',
        ' gl_Position = projectionMatrix * viewMatrix * wp; }'
      ].join('\n'),
      fragmentShader: [
        'uniform float uTime, uNight, uR; uniform vec2 uCenter; varying vec2 vP;',
        'void main(){',
        '  float d = length(vP - uCenter) / uR;',
        '  float a = 1.0 - smoothstep(0.62, 1.0, d);',
        '  vec3 dayA = vec3(0.616,0.796,0.933), dayB = vec3(0.427,0.647,0.851);',
        '  vec3 nightA = vec3(0.086,0.116,0.263), nightB = vec3(0.043,0.063,0.157);',
        '  vec3 col = mix(mix(dayA, dayB, smoothstep(0.0,0.9,d)), mix(nightA, nightB, smoothstep(0.0,0.9,d)), uNight);',
        '  float rings = 0.5 + 0.5 * sin(d * 26.0 - uTime * 0.55);',
        '  col += rings * 0.012 * mix(1.0, 2.2, uNight);',
        '  float shimmer = 0.5 + 0.5 * sin(vP.x * 0.9 + uTime * 0.35) * sin(vP.y * 0.8 - uTime * 0.28);',
        '  col += shimmer * 0.008 * mix(1.0, 2.0, uNight);',
        '  float lon = 127.6 + vP.x / 8.371, lat = 36.4 - vP.y / 10.4;',
        '  float gx = abs(fract(lon + 0.5) - 0.5), gy = abs(fract(lat + 0.5) - 0.5);',
        '  float grid = max(1.0 - smoothstep(0.004, 0.012, gx), 1.0 - smoothstep(0.004, 0.012, gy));',
        '  col -= grid * 0.035 * (1.0 - uNight * 0.55);',
        '  gl_FragColor = vec4(col, a * 0.97);',
        '}'
      ].join('\n')
    });
    world.seaMat = mat;
    var sea = new THREE.Mesh(geo, mat);
    sea.position.set(4.2, -1.15, 4.0);
    world.ground.add(sea);
    world.sea = sea;

    /* 물 위에 드리우는 땅 그림자 */
    var shTex = softTex('rgba(60,80,120,0.55)', 'rgba(60,80,120,0)');
    var sh = new THREE.Mesh(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0.5 })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(4.4, -1.12, 6.0);
    sh.scale.set(21, 27, 1);
    world.ground.add(sh);
    world.islandShadow = sh;

    /* 땅 아래 옅은 빛 — 떠 있는 느낌 */
    var glowTex = softTex('rgba(180,225,255,0.55)', 'rgba(180,225,255,0)');
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.2, blending: THREE.AdditiveBlending }));
    sp.scale.set(44, 44, 1);
    sp.position.set(4.2, -1.1, 4.0);
    world.ground.add(sp);
    world.seaGlow = sp;
  }

  /* -------------------------------------------------------------- 지형 */
  function ringPts(ring) {
    var out = [];
    for (var i = 0; i < ring.pts.length; i++) out.push({ x: toX(ring.pts[i][0]), z: toZ(ring.pts[i][1]), lon: ring.pts[i][0], lat: ring.pts[i][1] });
    return out;
  }

  /* 한 고리에 대한 거리 · 가장 가까운 점 (가까운 변만 골라 계산) */
  function distanceFn(pts) {
    var cell = 2.4, map = {};
    function key(i, j) { return i + '|' + j; }
    for (var i = 0; i < pts.length; i++) {
      var a = pts[i], b = pts[(i + 1) % pts.length];
      var i0 = Math.floor(Math.min(a.x, b.x) / cell), i1 = Math.floor(Math.max(a.x, b.x) / cell);
      var j0 = Math.floor(Math.min(a.z, b.z) / cell), j1 = Math.floor(Math.max(a.z, b.z) / cell);
      for (var gx = i0; gx <= i1; gx++) for (var gz = j0; gz <= j1; gz++) {
        var k = key(gx, gz);
        (map[k] || (map[k] = [])).push(a, b);
      }
    }
    var fn = function (x, z) {
      var gx = Math.floor(x / cell), gz = Math.floor(z / cell), best = 1e9;
      for (var r = 1; r <= 3; r++) {
        for (var i2 = gx - r; i2 <= gx + r; i2++) for (var j2 = gz - r; j2 <= gz + r; j2++) {
          var arr = map[key(i2, j2)];
          if (!arr) continue;
          for (var k2 = 0; k2 < arr.length; k2 += 2) {
            var ax = arr[k2].x, az = arr[k2].z, bx = arr[k2 + 1].x, bz = arr[k2 + 1].z;
            var d = segDist(x, z, ax, az, bx, bz);
            if (d < best) {
              best = d;
              var dx = bx - ax, dz = bz - az, ll = dx * dx + dz * dz;
              var tt = ll ? clamp(((x - ax) * dx + (z - az) * dz) / ll, 0, 1) : 0;
              fn.nx = ax + tt * dx; fn.nz = az + tt * dz;
            }
          }
        }
        if (best < r * cell * 0.6) break;
      }
      return best;
    };
    fn.nx = 0; fn.nz = 0;
    return fn;
  }

  function ridgeHeight(x, z) {
    var h = 0;
    for (var q = 0; q < PEAKS.length; q++) {
      var px = toX(PEAKS[q][1]), pz = toZ(PEAKS[q][0]);
      var dd = (x - px) * (x - px) + (z - pz) * (z - pz);
      var vv = PEAKS[q][2] * Math.exp(-dd / (PEAKS[q][3] * PEAKS[q][3]));
      if (vv > h) h = vv;
    }
    for (var r = 0; r < RIDGES.length; r++) {
      var pts = RIDGES[r].p, best = 0;
      for (var i = 0; i < pts.length - 1; i++) {
        var d = segDist(x, z, toX(pts[i][1]), toZ(pts[i][0]), toX(pts[i + 1][1]), toZ(pts[i + 1][0]));
        var v = RIDGES[r].h * Math.exp(-(d * d) / (RIDGES[r].w * RIDGES[r].w) * 1.35);
        if (v > best) best = v;
      }
      if (best > h) h = best;
    }
    return h;
  }

  function hallasanHeight(x, z) {
    var dx = x - toX(HALLASAN.lon), dz = z - toZ(HALLASAN.lat);
    var d = Math.sqrt(dx * dx + dz * dz);
    var h = HALLASAN.h * Math.exp(-(d * d) / (HALLASAN.w * HALLASAN.w) * 1.1);
    h -= 0.45 * Math.exp(-(d * d) / 0.35);            /* 분화구 */
    return Math.max(0, h);
  }

  /* 고도 → 색 */
  var tmpCol = null;
  var cA = null, cB = null;
  function landColor(h, n, dIn) {
    if (!tmpCol) { tmpCol = new THREE.Color(); cA = new THREE.Color(); cB = new THREE.Color(); }
    /* 해안가 모래톱 */
    if (dIn !== undefined && dIn < 0.10) {
      tmpCol.setHex(0xEBDCB8);
      var ks = 0.96 + n * 0.08;
      return [tmpCol.r * ks, tmpCol.g * ks, tmpCol.b * ks];
    }
    var band;
    if (h > 3.40) band = 8;                         /* 아주 높은 바위 */
    else if (h > 2.95) band = 7;                    /* 바위 */
    else band = clamp(Math.floor(h / 0.36), 0, 6);
    tmpCol.setHex(STEPS[band]);
    var k2 = 0.97 + n * 0.06;
    return [tmpCol.r * k2, tmpCol.g * k2, tmpCol.b * k2];
  }

  /* 격자 하나로 지형을 만듭니다 */
  function buildTerrain(pts, dist, bbox, nx, nz, heightOf) {
    var l0 = bbox[0], l1 = bbox[1], b0 = bbox[2], b1 = bbox[3];
    var W = nx + 1, Hh = nz + 1;
    var hgt = new Float32Array(W * Hh);
    var ins = new Uint8Array(W * Hh);
    var ds = new Float32Array(W * Hh);
    var pos = [], col = [], idx = [];

    var cellW = Math.min((l1 - l0) / nx * KX, (b1 - b0) / nz * K);
    for (var j = 0; j <= nz; j++) {
      var z = toZ(b0 + (b1 - b0) * j / nz);
      /* 이 줄에서 고리와 만나는 x 들 */
      var cross = [];
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length];
        if ((a.z > z) !== (b.z > z)) {
          var tt = (z - a.z) / (b.z - a.z);
          cross.push(a.x + tt * (b.x - a.x));
        }
      }
      cross.sort(function (p, q) { return p - q; });
      var ci = 0;
      for (var ii = 0; ii <= nx; ii++) {
        var x = toX(l0 + (l1 - l0) * ii / nx);
        while (ci < cross.length && cross[ci] < x) ci++;
        var inside = (ci % 2) === 1;
        var d = dist(x, z);
        /* 해안선에 딱 붙은 점은 고리 위로 스냅 — 격자 계단을 없앱니다 */
        var snapR = 0.62 * cellW;
        if (d < snapR) {
          var kk = j * W + ii;
          hgt[kk] = 0.05; ins[kk] = 1; ds[kk] = d;
          pos.push(dist.nx, 0.05, dist.nz);
          var cv0 = landColor(0.05, fbm(x * 0.7 + 11.3, z * 0.7 + 2.9), 0);
          col.push(cv0[0], cv0[1], cv0[2]);
          continue;
        }
        var h;
        if (inside) {
          var coast = smoothstep(0, 0.55, d);
          var base = 0.28 + heightOf(x, z, d);
          var n = fbm(x * 0.16 + 3.1, z * 0.16 + 7.7);
          var fine = fbm(x * 0.62 + 1.7, z * 0.62 + 4.3) - 0.5;
          var grain = fbm(x * 1.6 + 8.2, z * 1.6 + 3.4) - 0.5;
          /* 능선은 뾰족하게 — 1-|2n-1| */
          var crest = 1 - Math.abs(fbm(x * 0.34 + 21.3, z * 0.34 + 5.9) * 2 - 1);
          h = 0.055 + coast * Math.max(base + (n - 0.5) * 0.7 * (0.35 + coast)
              + (fine * 0.42 + grain * 0.16) * (0.25 + coast) * (0.35 + base * 0.55)
              + (crest - 0.5) * 0.22 * (0.15 + base * 0.85), 0);
        } else {
          h = -6.0;
        }
        var k = j * W + ii;
        hgt[k] = h; ins[k] = inside ? 1 : 0; ds[k] = d;
        pos.push(x, h, z);
        if (inside) {
          var nv = fbm(x * 0.7 + 11.3, z * 0.7 + 2.9);
          var c = landColor(h, nv, d);
          col.push(c[0], c[1], c[2]);
        } else {
          col.push(0.42, 0.55, 0.62);
        }
      }
    }
    for (var j2 = 0; j2 < nz; j2++) {
      for (var i2 = 0; i2 < nx; i2++) {
        var a1 = j2 * W + i2, b1q = a1 + 1, c1 = a1 + W, d1 = c1 + 1;
        if (!(ins[a1] || ins[b1q] || ins[c1] || ins[d1])) continue;
        /* j 가 커지면 z 가 작아지므로(북쪽), 감는 방향을 뒤집어 위를 향하게 둡니다 */
        idx.push(a1, b1q, c1, b1q, d1, c1);
      }
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    var mat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.94, metalness: 0.0, polygonOffset: true, polygonOffsetFactor: 1.0, polygonOffsetUnits: 1.0 });
    var mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true; mesh.receiveShadow = true;
    world.ground.add(mesh);

    return { hgt: hgt, ins: ins, ds: ds, nx: nx, nz: nz, bbox: bbox, mesh: mesh, mat: mat };
  }

  /* 등고선 — 격자에서 바로 뽑습니다 */
  function buildContours(terrain, levels) {
    var nx = terrain.nx, nz = terrain.nz, W = nx + 1;
    var hgt = terrain.hgt, ins = terrain.ins, bbox = terrain.bbox;
    var segs = [];
    function px(i) { return toX(bbox[0] + (bbox[1] - bbox[0]) * i / nx); }
    function pz(j) { return toZ(bbox[2] + (bbox[3] - bbox[2]) * j / nz); }
    function lerp(a, b, va, vb, lv) { var t = (lv - va) / (vb - va); return a + (b - a) * t; }
    for (var li = 0; li < levels.length; li++) {
      var lv = levels[li];
      for (var j = 0; j < nz; j++) {
        for (var i = 0; i < nx; i++) {
          var k0 = j * W + i, k1 = k0 + 1, k2 = k0 + W, k3 = k2 + 1;
          if (!(ins[k0] && ins[k1] && ins[k2] && ins[k3])) continue;
          var v0 = hgt[k0], v1 = hgt[k1], v2 = hgt[k2], v3 = hgt[k3];
          var n = (v0 > lv ? 1 : 0) | (v1 > lv ? 2 : 0) | (v3 > lv ? 4 : 0) | (v2 > lv ? 8 : 0);
          if (n === 0 || n === 15) continue;
          var x0 = px(i), x1 = px(i + 1), z0 = pz(j), z1 = pz(j + 1);
          var a = null, b = null;
          /* 위, 오른쪽, 아래, 왼쪽 변 */
          if (((n >> 0) & 1) !== ((n >> 1) & 1)) a = [lerp(x0, x1, v0, v1, lv), z0];
          if (((n >> 1) & 1) !== ((n >> 2) & 1)) { var p = [x1, lerp(z0, z1, v1, v3, lv)]; if (!a) a = p; else if (!b) b = p; }
          if (((n >> 2) & 1) !== ((n >> 3) & 1)) { var q = [lerp(x0, x1, v2, v3, lv), z1]; if (!a) a = q; else if (!b) b = q; }
          if (((n >> 3) & 1) !== ((n >> 0) & 1)) { var r = [x0, lerp(z0, z1, v0, v2, lv)]; if (!a) a = r; else if (!b) b = r; }
          if (a && b) {
            segs.push(a[0], lv + 0.035, a[1], b[0], lv + 0.035, b[1]);
          }
        }
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(segs, 3));
    var m = new THREE.LineBasicMaterial({ color: 0x6B5C72, transparent: true, opacity: 0.2, depthWrite: false });
    var line = new THREE.LineSegments(g, m);
    world.ground.add(line);
    return m;
  }

  /* 고리를 바깥 법선 방향으로 조금 부풀립니다 — 격자 계단을 절벽이 덮도록 */
  function offsetRing(pts, off) {
    var out = [], n = pts.length;
    for (var i = 0; i < n; i++) {
      var a = pts[(i - 1 + n) % n], b = pts[i], c = pts[(i + 1) % n];
      var v1x = b.x - a.x, v1z = b.z - a.z, v2x = c.x - b.x, v2z = c.z - b.z;
      var l1 = Math.sqrt(v1x * v1x + v1z * v1z) || 1, l2 = Math.sqrt(v2x * v2x + v2z * v2z) || 1;
      var nx = (v1z / l1 + v2z / l2), nz = -(v1x / l1 + v2x / l2);
      var ln = Math.sqrt(nx * nx + nz * nz) || 1;
      out.push({ x: b.x + nx / ln * off, z: b.z + nz / ln * off });
    }
    return out;
  }

  /* 해안 절벽(두께) 과 테두리 */
  function buildSkirt(pts, top, bottom) {
    var pos = [], col = [], n = pts.length;
    var cTop = new THREE.Color(0xE3CDA4), cBot = new THREE.Color(0x9C8298);
    for (var i = 0; i < n; i++) {
      var a = pts[i], b = pts[(i + 1) % n];
      var quad = [[a.x, top, a.z], [b.x, top, b.z], [a.x, bottom, a.z], [b.x, bottom, b.z]];
      var order = [0, 2, 1, 1, 2, 3];
      for (var k = 0; k < order.length; k++) {
        var vv = quad[order[k]];
        pos.push(vv[0], vv[1], vv[2]);
        var c = (vv[1] === top) ? cTop : cBot;
        col.push(c.r, c.g, c.b);
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    var m = new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.DoubleSide });
    world.ground.add(new THREE.Mesh(g, m));
    (world.skirtMats || (world.skirtMats = [])).push(m);
    return m;
  }

  /* 해안선 — 또렷한 1px 선 */
  function coastLine(pts, y, color, opacity) {
    var arr = [];
    for (var i = 0; i < pts.length; i++) arr.push(pts[i].x, y, pts[i].z);
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
    var m = new THREE.LineBasicMaterial({ color: color, transparent: true, opacity: opacity, depthWrite: false });
    var l = new THREE.LineLoop(g, m);
    world.ground.add(l);
    world.coastMat = m;
    return m;
  }

  /* 작은 섬 — 고리에서 바로 만든 납작한 판 */
  function buildIslet(pts, top) {
    var shape = [];
    for (var i = 0; i < pts.length; i++) shape.push(new THREE.Vector2(pts[i].x, -pts[i].z));
    var tris = THREE.ShapeUtils.triangulateShape(shape, []);
    var pos = [], col = [];
    var c1 = new THREE.Color(0xE4EDC6), c2 = new THREE.Color(0xC9E0AC);
    for (var t = 0; t < tris.length; t++) {
      for (var k = 0; k < 3; k++) {
        var v = shape[tris[t][k]];
        pos.push(v.x, top, -v.y);
        var cc = k === 0 ? c1 : c2;
        col.push(cc.r, cc.g, cc.b);
      }
    }
    var g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    g.computeVertexNormals();
    var m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0, side: THREE.DoubleSide });
    world.ground.add(new THREE.Mesh(g, m));
  }

  function buildLandmass() {
    if (typeof KOREA_GEO === 'undefined') return;
    var geo = {}, i;
    for (i = 0; i < KOREA_GEO.length; i++) geo[KOREA_GEO[i].id] = KOREA_GEO[i];

    var main = geo.main ? ringPts(geo.main) : [];
    var jeju = geo.jeju ? ringPts(geo.jeju) : [];

    /* 본토 */
    if (main.length) {
      var dist = distanceFn(main);
      var t = buildTerrain(main, dist, [126.05, 129.68, 34.22, 38.70], narrow() ? 138 : 206, narrow() ? 174 : 262,
        function (x, z) { return ridgeHeight(x, z); });
      world.main = t;
      world.contour = buildContours(t, [0.36, 0.72, 1.08, 1.44, 1.80, 2.16, 2.52, 3.20]);
      var mainOut = offsetRing(main, 0.06);
      buildSkirt(mainOut, 0.085, -1.55);
      coastLine(mainOut, 0.12, 0xFFFBEE, 0.9);
    }
    /* 제주 */
    if (jeju.length) {
      var d2 = distanceFn(jeju);
      var tj = buildTerrain(jeju, d2, [126.10, 127.02, 33.14, 33.62], narrow() ? 52 : 70, narrow() ? 34 : 46,
        function (x, z) { return hallasanHeight(x, z); });
      world.jeju = tj;
      buildContours(tj, [0.36, 0.72, 1.08, 1.44, 1.80, 2.16, 2.52, 3.20]);
      var jejuOut = offsetRing(jeju, 0.06);
      buildSkirt(jejuOut, 0.085, -1.55);
      coastLine(jejuOut, 0.12, 0xFFFBEE, 0.9);
    }
    /* 작은 섬들 */
    var isl = ['geoje', 'ganghwa', 'jindo', 'wando', 'namhae', 'anmyeon', 'ulleung'];
    for (i = 0; i < isl.length; i++) {
      if (!geo[isl[i]]) continue;
      var p = ringPts(geo[isl[i]]);
      buildIslet(p, 0.09);
      var po = offsetRing(p, 0.05);
      buildSkirt(po, 0.09, -1.5);
      coastLine(po, 0.12, 0xFFFBEE, 0.8);
    }
    /* 울릉도 봉우리 */
    if (geo.ulleung) {
      var up = ringPts(geo.ulleung), cx = 0, cz = 0;
      for (i = 0; i < up.length; i++) { cx += up[i].x; cz += up[i].z; }
      cx /= up.length; cz /= up.length;
      var cone = new THREE.ConeGeometry(0.42, 0.62, 7);
      cone.translate(cx, 0.38, cz);
      var cm = new THREE.MeshStandardMaterial({ color: 0xB9C9AE, roughness: 0.95, flatShading: true });
      world.ground.add(new THREE.Mesh(cone, cm));
    }
  }

  /* ======================================================================
     9. 조형물 — 도시마다 하나씩, 낮은 폴리 스타일
     ====================================================================== */
  function Builder() { this.p = []; this.c = []; }
  Builder.prototype.add = function (g, hex) {
    var geo = g.index ? g.toNonIndexed() : g;
    var pos = geo.attributes.position.array;
    var col = new THREE.Color(hex);
    for (var i = 0; i < pos.length; i += 3) {
      this.p.push(pos[i], pos[i + 1], pos[i + 2]);
      this.c.push(col.r, col.g, col.b);
    }
  };
  Builder.prototype.geo = function () {
    var g = new THREE.BufferGeometry();
    /* 혹시 섞여 들어간 NaN 은 0 으로 — 화면에 긴 자국이 생기는 것을 막습니다 */
    for (var i = 0; i < this.p.length; i++) if (!isFinite(this.p[i])) this.p[i] = 0;
    for (var j = 0; j < this.c.length; j++) if (!isFinite(this.c[j])) this.c[j] = 0.5;
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3));
    g.computeVertexNormals();
    var n = g.attributes.normal.array;
    for (var k = 0; k < n.length; k += 3) {
      if (!isFinite(n[k]) || !isFinite(n[k + 1]) || !isFinite(n[k + 2])) { n[k] = 0; n[k + 1] = 1; n[k + 2] = 0; }
    }
    return g;
  };

  function put(b, geo, hex, x, y, z, rx, ry, rz, s) {
    if (s !== undefined && s !== null) {
      if (typeof s === 'number') geo.scale(s, s, s);
      else geo.scale(s[0], s[1], s[2]);
    }
    if (rx) geo.rotateX(rx);
    if (ry) geo.rotateY(ry);
    if (rz) geo.rotateZ(rz);
    geo.translate(x || 0, y || 0, z || 0);
    b.add(geo, hex);
  }
  var G = {
    box: function (w, h, d) { return new THREE.BoxGeometry(w, h, d); },
    cyl: function (rt, rb, h, s) { return new THREE.CylinderGeometry(rt, rb, h, s || 10); },
    cone: function (r, h, s) { return new THREE.ConeGeometry(r, h, s || 10); },
    sph: function (r, w, h) { return new THREE.SphereGeometry(r, w || 10, h || 8); },
    tor: function (r, t, s, ts) { return new THREE.TorusGeometry(r, t, s || 6, ts || 18); },
    ico: function (r, d) { return new THREE.IcosahedronGeometry(r, d || 0); }
  };

  var MODELS = {
    /* N서울타워 + 남산 + 경복궁 처마 */
    tower: function (b) {
      put(b, G.cyl(0.86, 0.86, 0.05, 16), 0xE9DCBE, 0, 0.02, 0);
      put(b, G.cone(1.0, 0.46, 11), 0xCFDCA6, 0, 0.26, 0);
      /* 경복궁 처마 */
      put(b, G.box(0.72, 0.2, 0.5), 0xF6EBD4, 0, 0.6, 0.1);
      put(b, G.cone(0.55, 0.22, 4), 0x4E4A48, 0, 0.8, 0.1, 0, Math.PI / 4, 0);
      put(b, G.box(0.4, 0.04, 0.07), 0x3C3936, 0, 0.92, 0.1);
      put(b, G.box(0.2, 0.12, 0.06), 0xA8563C, 0, 0.5, 0.36);
      /* N서울타워 */
      put(b, G.cyl(0.14, 0.2, 0.5, 12), 0xF1ECE4, 0, 1.16, -0.1);
      put(b, G.cyl(0.06, 0.11, 1.0, 12), 0xEFE8DF, 0, 1.9, -0.1);
      put(b, G.cyl(0.26, 0.2, 0.14, 14), 0xE6E1EE, 0, 2.46, -0.1);
      put(b, G.cyl(0.19, 0.22, 0.1, 14), 0xDCD6E8, 0, 2.58, -0.1);
      put(b, G.cyl(0.1, 0.14, 0.16, 12), 0xD5CEE4, 0, 2.7, -0.1);
      put(b, G.cyl(0.02, 0.03, 0.46, 6), 0xC9C2D2, 0, 3.0, -0.1);
    },
    /* 광안대교 */
    bridge: function (b) {
      put(b, G.cyl(0.98, 0.98, 0.05, 18), 0xC7E3F4, 0, 0.02, 0);
      put(b, G.box(2.4, 0.05, 0.24), 0xF7F3EC, 0, 0.92, 0, 0, 0, 0.02);
      put(b, G.box(0.06, 1.2, 0.06), 0xFBF7F0, -0.5, 0.6, 0);
      put(b, G.box(0.06, 1.2, 0.06), 0xFBF7F0, 0.5, 0.6, 0);
      for (var i = 0; i < 5; i++) {
        var x = -1.05 + i * 0.44;
        var hgt = 1.15 - Math.abs(x + 0.06) * 0.55;
        put(b, G.box(0.012, hgt, 0.012), 0xEDE7F2, x, 0.95 + hgt / 2 - 0.06, 0, 0, 0, 0.1);
      }
      put(b, G.box(0.36, 0.07, 0.14), 0xE9DCC8, 1.45, 0.42, 0.25, 0, 0.5, 0);
      put(b, G.box(0.14, 0.09, 0.11), 0xFFFFFF, 1.45, 0.5, 0.25, 0, 0.5, 0);
    },
    /* 한라산 · 돌하르방 · 귤나무 */
    hallasan: function (b) {
      put(b, G.cyl(0.82, 0.86, 0.06, 16), 0xE6EDBE, 0, 0.03, 0);
      put(b, G.cyl(0.17, 0.21, 0.5, 12), 0x9E9CA4, 0, 0.3, 0.1);
      put(b, G.sph(0.17, 12, 10), 0xA6A4AB, 0, 0.66, 0.1);
      put(b, G.cone(0.23, 0.11, 12), 0x6F6C74, 0, 0.79, 0.1);
      put(b, G.sph(0.028, 6, 6), 0x4A4750, -0.06, 0.69, 0.24);
      put(b, G.sph(0.028, 6, 6), 0x4A4750, 0.06, 0.69, 0.24);
      var trees = [[0.52, 0.22], [0.62, -0.12], [0.4, 0.5]];
      for (var i = 0; i < trees.length; i++) {
        put(b, G.cyl(0.03, 0.04, 0.3, 6), 0x9A7B5A, trees[i][0], 0.15, trees[i][1]);
        put(b, G.ico(0.24, 1), 0x8FBF7A, trees[i][0], 0.42, trees[i][1], 0, 0, 0, [1, 0.75, 1]);
        put(b, G.sph(0.045, 6, 6), 0xF29A44, trees[i][0] + 0.12, 0.46, trees[i][1] + 0.1);
        put(b, G.sph(0.04, 6, 6), 0xF29A44, trees[i][0] - 0.1, 0.4, trees[i][1] - 0.12);
      }
      put(b, G.tor(0.72, 0.045, 5, 20), 0xB8AD9C, 0, 0.06, 0, Math.PI / 2, 0, 0);
    },
    /* 첨성대 */
    cheomseongdae: function (b) {
      put(b, G.box(0.74, 0.09, 0.74), 0xD9D2C4, 0, 0.05, 0);
      put(b, G.cyl(0.25, 0.27, 0.07, 14), 0xCFC6B6, 0, 0.13, 0);
      put(b, G.cyl(0.13, 0.25, 1.02, 14), 0xDDD5C6, 0, 0.68, 0);
      put(b, G.box(0.42, 0.09, 0.42), 0xD5CCBC, 0, 1.24, 0);
      put(b, G.cone(0.31, 0.13, 4), 0xC9BFAF, 0, 1.34, 0, 0, Math.PI / 4, 0);
      put(b, G.cyl(0.03, 0.04, 0.34, 6), 0x8A7F6D, 0.62, 0.17, -0.4);
      put(b, G.ico(0.26, 1), 0x86B478, 0.62, 0.52, -0.4, 0, 0, 0, [1, 0.8, 1]);
      put(b, G.cyl(0.03, 0.04, 0.3, 6), 0x8A7F6D, -0.55, 0.15, 0.42);
      put(b, G.ico(0.22, 1), 0x8FBF7A, -0.55, 0.45, 0.42, 0, 0, 0, [1, 0.8, 1]);
    },
    /* 강릉 등대 · 커피 · 소나무 */
    lighthouse: function (b) {
      put(b, G.cyl(0.72, 0.72, 0.05, 16), 0xCDE6F3, 0, 0.02, 0);
      put(b, G.cyl(0.13, 0.2, 1.1, 14), 0xFBF7F0, 0, 0.58, 0);
      put(b, G.cyl(0.155, 0.165, 0.17, 14), 0xE8604C, 0, 0.74, 0);
      put(b, G.cyl(0.145, 0.145, 0.18, 12), 0xFFF3C9, 0, 1.24, 0);
      put(b, G.cone(0.21, 0.2, 12), 0xE8604C, 0, 1.43, 0);
      put(b, G.cyl(0.165, 0.165, 0.02, 14), 0xD9D3E0, 0, 1.17, 0);
      put(b, G.cyl(0.17, 0.14, 0.2, 14), 0xFFFFFF, 0.5, 0.14, 0.28);
      put(b, G.tor(0.08, 0.025, 5, 12), 0xFFFFFF, 0.68, 0.16, 0.28, 0, 0, Math.PI / 2);
      put(b, G.cyl(0.26, 0.26, 0.02, 14), 0xF3EFE8, 0.5, 0.03, 0.28);
      put(b, G.cyl(0.03, 0.045, 0.42, 6), 0x8A6A4C, -0.48, 0.22, 0.3);
      put(b, G.cone(0.3, 0.62, 7), 0x6F9E76, -0.48, 0.72, 0.3);
      put(b, G.cyl(0.025, 0.04, 0.3, 6), 0x8A6A4C, -0.75, 0.16, -0.1);
      put(b, G.cone(0.24, 0.5, 7), 0x7BA882, -0.75, 0.56, -0.1);
    },
    /* 전주 한옥 대문 · 비빔밥 */
    hanok: function (b) {
      put(b, G.cyl(0.86, 0.86, 0.05, 16), 0xEBDCBC, 0, 0.02, 0);
      put(b, G.box(1.5, 0.08, 0.9), 0xD8CBB2, 0, 0.07, 0);             /* 돌 기단 */
      put(b, G.box(1.24, 0.42, 0.09), 0xF3E6CC, 0, 0.32, -0.28);       /* 담 */
      put(b, G.box(1.3, 0.07, 0.15), 0x4A4642, 0, 0.55, -0.28);        /* 담 기와 */
      put(b, G.box(0.1, 0.5, 0.1), 0x8A5B44, -0.32, 0.34, 0.2);        /* 기둥 */
      put(b, G.box(0.1, 0.5, 0.1), 0x8A5B44, 0.32, 0.34, 0.2);
      put(b, G.cone(0.8, 0.34, 4), 0x4E4A48, 0, 0.72, -0.02, 0, Math.PI / 4, 0);  /* 팔작지붕 */
      put(b, G.box(0.62, 0.06, 0.1), 0x3C3936, 0, 0.9, -0.02);         /* 용마루 */
      put(b, G.box(0.16, 0.1, 0.16), 0xA8563C, -0.62, 0.63, 0.34);     /* 처마 끝 */
      put(b, G.box(0.16, 0.1, 0.16), 0xA8563C, 0.62, 0.63, 0.34);
      /* 비빔밥 한 그릇 */
      put(b, G.cyl(0.22, 0.14, 0.13, 14), 0xFFFDF7, 0.62, 0.14, 0.5);
      put(b, G.cyl(0.17, 0.13, 0.05, 14), 0xF0E4C8, 0.62, 0.2, 0.5);
      put(b, G.sph(0.05, 6, 6), 0xD9663F, 0.57, 0.22, 0.5);
      put(b, G.sph(0.045, 6, 6), 0x7FA84E, 0.66, 0.22, 0.47);
      put(b, G.sph(0.04, 6, 6), 0xE8C25A, 0.63, 0.22, 0.55);
    },
    /* 여수 거북선 */
    turtle: function (b) {
      put(b, G.cyl(0.76, 0.76, 0.05, 16), 0xC9E4F3, 0, 0.02, 0);
      put(b, G.box(1.0, 0.2, 0.38), 0x6E5B4A, 0, 0.16, 0);
      put(b, G.cone(0.2, 0.3, 6), 0x6E5B4A, 0.63, 0.18, 0, 0, 0, -Math.PI / 2);
      put(b, G.sph(0.34, 12, 10), 0x7E6C58, 0, 0.3, 0, 0, 0, 0, [1.45, 0.72, 0.92]);
      put(b, G.box(1.0, 0.03, 0.04), 0x8C7A63, 0, 0.42, 0);
      put(b, G.cone(0.12, 0.26, 7), 0x8A7256, 0.52, 0.42, 0, Math.PI / 2.6, 0, 0);
      put(b, G.cyl(0.022, 0.022, 0.85, 6), 0x6B5844, -0.1, 0.7, 0);
      put(b, G.box(0.02, 0.42, 0.46), 0xF6EFE4, -0.1, 0.78, 0);
      for (var i = 0; i < 3; i++) {
        put(b, G.box(0.5, 0.02, 0.02), 0x6B5844, -0.2 + i * 0.12, 0.13, 0.26, 0, 0.4, 0.12);
        put(b, G.box(0.5, 0.02, 0.02), 0x6B5844, -0.2 + i * 0.12, 0.13, -0.26, 0, -0.4, 0.12);
      }
    },
    /* 설악산 · 등대 */
    seorak: function (b) {
      put(b, G.cyl(0.86, 0.86, 0.05, 16), 0xE9E7DC, 0, 0.02, 0);
      put(b, G.cone(0.55, 1.85, 7), 0xB9B2C4, 0, 0.93, 0);
      put(b, G.cone(0.42, 1.45, 7), 0xC2BBCB, 0.62, 0.72, 0.12);
      put(b, G.cone(0.36, 1.15, 7), 0xB4ADBF, -0.55, 0.58, -0.08);
      put(b, G.cone(0.2, 0.36, 7), 0xFFF8FF, 0, 1.66, 0);
      put(b, G.cone(0.15, 0.28, 7), 0xFFF8FF, 0.62, 1.32, 0.12);
      put(b, G.cone(0.13, 0.24, 7), 0xFFF8FF, -0.55, 1.03, -0.08);
      put(b, G.cyl(0.08, 0.11, 0.62, 10), 0xFBF7F0, 0.95, 0.32, 0.45);
      put(b, G.cone(0.12, 0.13, 10), 0xE8604C, 0.95, 0.68, 0.45);
      put(b, G.cyl(0.075, 0.075, 0.1, 10), 0xFFF3C9, 0.95, 0.6, 0.45);
    },
    /* 담양 대나무숲 */
    bamboo: function (b) {
      put(b, G.cyl(0.78, 0.78, 0.05, 16), 0xDFEBC8, 0, 0.02, 0);
      var stalks = [[-0.45, 0.2, 1.5], [-0.15, -0.28, 1.75], [0.16, 0.3, 1.4], [0.42, -0.1, 1.62],
        [0.05, -0.02, 1.85], [-0.3, 0.5, 1.3], [0.3, 0.5, 1.25], [-0.05, 0.55, 1.45]];
      for (var i = 0; i < stalks.length; i++) {
        var s = stalks[i];
        put(b, G.cyl(0.032, 0.042, s[2], 6), i % 2 ? 0x8FBE6C : 0x7FAF63, s[0], s[2] / 2 + 0.05, s[1], 0.03 * (i - 3), 0, 0.03 * (i % 3));
        put(b, G.ico(0.22, 1), 0xA9CE7C, s[0] + 0.02 * i, s[2] * 0.92 + 0.1, s[1], 0, 0, 0, [1.15, 0.5, 1.15]);
      }
      put(b, G.tor(0.5, 0.045, 5, 16), 0x9BC47E, 0, 0.95, 0.1, Math.PI / 2, 0, 0);
    },
    /* 안성 농장 — 집 · 사일로 · 포도밭 */
    farm: function (b) {
      put(b, G.cyl(0.9, 0.9, 0.05, 16), 0xE6EFC6, 0, 0.02, 0);
      put(b, G.box(0.68, 0.4, 0.5), 0xF7EEDA, -0.18, 0.26, -0.06);
      put(b, G.cone(0.62, 0.34, 4), 0xC4553C, -0.18, 0.62, -0.06, 0, Math.PI / 4, 0);
      put(b, G.box(0.14, 0.2, 0.02), 0x8A5B44, -0.18, 0.16, 0.2);
      put(b, G.cyl(0.12, 0.12, 0.56, 12), 0xE7E0D2, 0.55, 0.3, -0.22);
      put(b, G.cone(0.14, 0.16, 12), 0xB0A896, 0.55, 0.66, -0.22);
      /* 포도밭 두 줄 + 울타리 */
      for (var r = 0; r < 2; r++) {
        for (var i = 0; i < 3; i++) {
          var x = -0.55 + i * 0.42, z = 0.34 + r * 0.24;
          put(b, G.cyl(0.018, 0.018, 0.26, 5), 0x8A7B5A, x, 0.16, z);
          put(b, G.sph(0.1, 7, 6), 0x7B5AA6, x, 0.34, z, 0, 0, 0, [1, 1.3, 1]);
        }
      }
      for (var f = 0; f < 3; f++) {
        put(b, G.box(0.5, 0.05, 0.04), 0xD9C6A4, -0.6 + f * 0.5, 0.1, 0.72);
        put(b, G.box(0.04, 0.16, 0.04), 0xD9C6A4, -0.82 + f * 0.5, 0.08, 0.72);
      }
    }
  };

  function buildProps() {
    world.pins = {};
    world.glowMats = [];
    var tex = softTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)');

    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], c = cityData(p.id);
      if (!c) continue;
      var x = toX(p.lon), z = toZ(p.lat);
      var y = groundAt(x, z);
      var tint = new THREE.Color(c.tint);

      var grp = new THREE.Group();
      grp.position.set(x, y, z);
      world.props.add(grp);

      /* 조형물 */
      if (MODELS[p.model]) {
        var b = new Builder();
        MODELS[p.model](b);
        var mg = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({
          vertexColors: true, roughness: 0.78, metalness: 0.03, flatShading: true
        }));
        var mgY = groundAt(x + p.off[0], z + p.off[1]) - y;
        mg.position.set(p.off[0], Math.max(mgY, -0.2), p.off[1]);
        mg.castShadow = false; mg.receiveShadow = true;   /* 모형 그림자는 그림자 지도에서 자국을 남겨 끕니다 */
        mg.scale.setScalar(narrow() ? 1.25 : 1.55);
        mg.rotation.y = -0.25;
        grp.add(mg);
      }

      /* 받침 그림자 */
      var sh = new THREE.Sprite(new THREE.SpriteMaterial({
        map: softTex('rgba(120,100,130,0.55)', 'rgba(120,100,130,0)'), transparent: true, depthWrite: false, opacity: 0.5
      }));
      sh.scale.set(2.6, 2.6, 1);
      sh.position.set(0, 0.06, 0);
      sh.center.set(0.5, 0.5);
      grp.add(sh);

      /* 핀 — 고리 · 빛기둥 · 머리 */
      var ring = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.04, 6, 24), new THREE.MeshBasicMaterial({ color: tint, transparent: true, opacity: 0.95 }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.08;
      grp.add(ring);

      var beamH = PIN_H;
      var beamMat = new THREE.MeshBasicMaterial({
        color: tint, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending
      });
      var beam = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.05, beamH, 7), beamMat);
      beam.position.y = beamH / 2 + 0.06;
      grp.add(beam);

      var head = new THREE.Mesh(new THREE.IcosahedronGeometry(0.16, 0), new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
      head.position.y = beamH + 0.1;
      head.userData.city = p.id;
      grp.add(head);

      var halo = new THREE.Sprite(new THREE.SpriteMaterial({
        map: tex, color: tint, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.6
      }));
      halo.scale.set(0.85, 0.85, 1);
      halo.position.y = beamH + 0.1;
      grp.add(halo);

      world.pins[p.id] = { group: grp, ring: ring, beam: beam, head: head, halo: halo, base: y, x: x, z: z, tint: tint };
    }
  }

  /* 땅 높이 — 격자에서 바로 읽습니다 */
  function groundAt(x, z) {
    var t = world.main;
    if (!t) return 0.1;
    var b = t.bbox;
    var fx = (x - toX(b[0])) / (toX(b[1]) - toX(b[0]));
    var fz = (z - toZ(b[2])) / (toZ(b[3]) - toZ(b[2]));
    var i = Math.round(fx * t.nx), j = Math.round(fz * t.nz);
    if (i < 0 || j < 0 || i > t.nx || j > t.nz) return 0.1;
    var h = t.hgt[j * (t.nx + 1) + i];
    return h > 0 ? h : 0.1;
  }

  /* ------------------------------------------------------------- 하늘·물 */
  function buildSky() {
    /* 구름 */
    var ct = cloudTex();
    world.clouds = [];
    var seeds = [[-30, 12, -12, 9], [22, 13, -26, 10], [34, 11, 18, 8], [-22, 14, 28, 9]];
    for (var i = 0; i < seeds.length; i++) {
      var s = new THREE.Sprite(new THREE.SpriteMaterial({ map: ct, transparent: true, depthWrite: false, opacity: 0.42 }));
      s.position.set(seeds[i][0], seeds[i][1], seeds[i][2]);
      s.scale.set(seeds[i][3], seeds[i][3] * 0.62, 1);
      s.userData.speed = 0.25 + (i % 3) * 0.12;
      s.userData.baseX = seeds[i][0];
      world.sky.add(s);
      world.clouds.push(s);
    }
    /* 별 */
    var starPos = [];
    for (var k = 0; k < 320; k++) {
      var a = Math.random() * Math.PI * 2;
      var r = 120 + Math.random() * 60;
      var y = -10 + Math.random() * 150;
      starPos.push(Math.cos(a) * r * 0.8, y, Math.sin(a) * r * 0.8 + 4);
    }
    var sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.Float32BufferAttribute(starPos, 3));
    world.starMat = new THREE.PointsMaterial({
      color: 0xFFFFFF, size: 0.9, sizeAttenuation: true, transparent: true, opacity: 0,
      map: softTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), depthWrite: false, blending: THREE.AdditiveBlending
    });
    world.stars = new THREE.Points(sg, world.starMat);
    world.sky.add(world.stars);

    /* 밤의 도시 불빛 */
    var pts = [], cols = [];
    var cw = new THREE.Color(0xFFD9A6), cc = new THREE.Color(0x9FE8FF);
    function addLight(x, z, big) {
      var y = groundAt(x, z) + 0.09;
      pts.push(x, y, z);
      var cc2 = Math.random() < 0.16 ? cc : cw;
      var k = big ? 1 : 0.75;
      cols.push(cc2.r * k, cc2.g * k, cc2.b * k);
    }
    var n = narrow() ? 420 : 720;
    for (var q = 0; q < n; q++) {
      var pid = PLACES[q % PLACES.length];
      var spread = Math.random() < 0.45 ? 1 : 8;
      var lx = toX(pid.lon) + (Math.random() - 0.5) * spread;
      var lz = toZ(pid.lat) + (Math.random() - 0.5) * spread;
      addLight(lx, lz, spread < 2);
    }
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    lg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    world.cityMat = new THREE.PointsMaterial({
      size: 0.16, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0,
      map: softTex('rgba(255,255,255,1)', 'rgba(255,255,255,0)'), depthWrite: false, blending: THREE.AdditiveBlending
    });
    world.cityLights = new THREE.Points(lg, world.cityMat);
    world.ground.add(world.cityLights);
  }

  /* ======================================================================
     10. 카메라 · 움직임
     ====================================================================== */
  function resize() {
    if (!renderer) return;
    var w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;   /* 숨겨진 동안(상세 보기)에는 그대로 둡니다 */
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }

  function applyCamera() {
    var c = state.cam;
    var sp = Math.sin(c.phi), cp = Math.cos(c.phi);
    camera.position.set(
      c.tx + c.radius * sp * Math.sin(c.theta),
      c.ty + c.radius * cp,
      c.tz + c.radius * sp * Math.cos(c.theta)
    );
    camera.lookAt(c.tx, c.ty, c.tz);
  }

  function startIntro() {
    state.cam.radius = narrow() ? 150 : 140;
    state.cam.phi = 1.12;
    state.cam.theta = HOME.theta - 0.6;
    state.anim = {
      t0: performance.now(), dur: 1900,
      from: { theta: state.cam.theta, phi: state.cam.phi, radius: state.cam.radius, tx: state.cam.tx, ty: state.cam.ty, tz: state.cam.tz },
      to: homeTarget()
    };
  }

  function homeTarget() {
    var h = { theta: HOME.theta, phi: HOME.phi, radius: narrow() ? HOME.radius * 1.12 : HOME.radius, tx: HOME.tx, ty: HOME.ty, tz: HOME.tz };
    return h;
  }

  function flyTo(id) {
    var p = placeOf(id);
    if (!p) return;
    var x = toX(p.lon), z = toZ(p.lat);
    var from = {
      theta: state.cam.theta, phi: state.cam.phi, radius: state.cam.radius,
      tx: state.cam.tx, ty: state.cam.ty, tz: state.cam.tz
    };
    var rad = narrow() ? 40 : 34;
    var th = from.theta, ph = 0.70;
    var sx = Math.sin(th), cx = Math.cos(th), sp = Math.sin(ph), cp = Math.cos(ph);
    var tx = x, ty = groundAt(x, z) + 1.4, tz = z;
    if (narrow()) {
      /* 아래에서 올라오는 카드 — 도시를 화면 위쪽에 (시선을 아래로 내립니다) */
      tx += sx * cp * 7.0; ty -= sp * 7.0; tz += cx * cp * 7.0;
      ty = Math.max(ty, 0.6);
    } else {
      /* 오른쪽 카드 — 도시를 왼쪽에 */
      tx += cx * 6.2; tz += -sx * 6.2;
    }
    state.anim = {
      t0: performance.now(), dur: 1150, from: from,
      to: { theta: th, phi: ph, radius: rad, tx: tx, ty: ty, tz: tz }
    };
    state.intro = false;
  }

  function goHome() {
    closeCard();
    var from = {
      theta: state.cam.theta, phi: state.cam.phi, radius: state.cam.radius,
      tx: state.cam.tx, ty: state.cam.ty, tz: state.cam.tz
    };
    state.anim = { t0: performance.now(), dur: 1200, from: from, to: homeTarget() };
    state.intro = false;
  }

  function stepAnim(now) {
    var a = state.anim;
    if (!a) return;
    var t = clamp((now - a.t0) / a.dur, 0, 1);
    var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    var c = state.cam;
    var dth = a.to.theta - a.from.theta;
    dth = ((dth + Math.PI) % (Math.PI * 2) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    c.theta = a.from.theta + dth * e;
    c.phi = a.from.phi + (a.to.phi - a.from.phi) * e;
    c.radius = a.from.radius + (a.to.radius - a.from.radius) * e;
    c.tx = a.from.tx + (a.to.tx - a.from.tx) * e;
    c.ty = a.from.ty + (a.to.ty - a.from.ty) * e;
    c.tz = a.from.tz + (a.to.tz - a.from.tz) * e;
    if (t >= 1) state.anim = null;
  }

  function markUsed() {
    if (state.used) return;
    state.used = true;
    stage.classList.add('is-used');
  }

  /* ======================================================================
     11. 손가락·마우스
     ====================================================================== */
  var pointers = {}, lastPinch = 0, dragMoved = 0, downAt = 0;

  function bindCanvas() {
    canvas.addEventListener('pointerdown', function (e) {
      if (!ready) return;
      markUsed();
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      dragMoved = 0; downAt = performance.now();
      state.engaged = true;
      state.auto = false; syncAuto();
      state.anim = null;
    });

    canvas.addEventListener('pointermove', function (e) {
      if (!ready) return;
      var prev = pointers[e.pointerId];
      var ids = Object.keys(pointers);
      if (!prev) return;
      var dx = e.clientX - prev.x, dy = e.clientY - prev.y;
      prev.x = e.clientX; prev.y = e.clientY;

      if (ids.length === 1) {
        dragMoved += Math.abs(dx) + Math.abs(dy);
        if (dragMoved > 3) {
          state.cam.theta -= dx * 0.0055;
          state.cam.phi = clamp(state.cam.phi - dy * 0.0042, 0.22, 1.34);
        }
      } else if (ids.length >= 2) {
        var a = pointers[ids[0]], b = pointers[ids[1]];
        var dist = Math.hypot(a.x - b.x, a.y - b.y);
        if (lastPinch) {
          var ratio = dist / lastPinch;
          state.cam.radius = clamp(state.cam.radius / ratio, 24, 170);
        }
        lastPinch = dist;
        dragMoved += Math.abs(dx) + Math.abs(dy);
      }
    });

    function up(e) {
      var was = pointers[e.pointerId];
      delete pointers[e.pointerId];
      if (Object.keys(pointers).length < 2) lastPinch = 0;
      if (!was) return;
      if (dragMoved < 6 && performance.now() - downAt < 700) {
        pickAt(e);
      }
    }
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', function (e) { delete pointers[e.pointerId]; lastPinch = 0; });
    canvas.addEventListener('pointerleave', function () { state.hover = null; });

    canvas.addEventListener('wheel', function (e) {
      if (!ready) return;
      /* 지도를 한 번 눌러 "켠" 뒤에만 휠을 받습니다 — 그 전에는 페이지가 평소처럼 스크롤됩니다 */
      if (!state.engaged && !e.ctrlKey) return;
      e.preventDefault();
      markUsed();
      state.auto = false; syncAuto();
      state.anim = null;
      state.cam.radius = clamp(state.cam.radius * Math.exp(e.deltaY * 0.0012), 24, 170);
    }, { passive: false });

    canvas.addEventListener('pointerenter', function () { if (state.engaged) canvas.style.cursor = 'grab'; });
    stage.addEventListener('pointerleave', function () { state.engaged = false; });

    canvas.addEventListener('dblclick', function (e) {
      state.cam.radius = clamp(state.cam.radius * 0.72, 24, 170);
    });

    canvas.addEventListener('keydown', function (e) {
      if (!ready) return;
      var k = e.key, c = state.cam, hit = true;
      if (k === 'ArrowLeft') c.theta += 0.12;
      else if (k === 'ArrowRight') c.theta -= 0.12;
      else if (k === 'ArrowUp') c.phi = clamp(c.phi - 0.07, 0.22, 1.34);
      else if (k === 'ArrowDown') c.phi = clamp(c.phi + 0.07, 0.22, 1.34);
      else if (k === '+' || k === '=') c.radius = clamp(c.radius * 0.9, 24, 170);
      else if (k === '-' || k === '_') c.radius = clamp(c.radius * 1.1, 24, 170);
      else if (k === 'Home') { goHome(); }
      else hit = false;
      if (hit) { e.preventDefault(); markUsed(); state.anim = null; state.auto = false; syncAuto(); }
    });
  }

  function syncAuto() {
    var b = $('[data-m3d-orbit]');
    if (b) b.setAttribute('aria-pressed', String(state.auto));
  }

  var ray = null;
  function pickAt(e) {
    if (!THREE) return;
    var r = stage.getBoundingClientRect();
    var mx = ((e.clientX - r.left) / r.width) * 2 - 1;
    var my = -((e.clientY - r.top) / r.height) * 2 + 1;
    if (!ray) ray = new THREE.Raycaster();
    ray.setFromCamera({ x: mx, y: my }, camera);
    var hits = [];
    for (var id in world.pins) hits.push(world.pins[id].head);
    var hit = ray.intersectObjects(hits, false);
    if (hit.length) {
      openCard(hit[0].object.userData.city);
      return;
    }
    /* 머리를 못 맞히면 화면에서 가까운 핀을 고릅니다 */
    var best = null, bestD = 0.045;
    for (var id2 in world.pins) {
      var p = world.pins[id2];
      var v = new THREE.Vector3(p.x, p.base + 2.4, p.z).project(camera);
      var sx = (v.x * 0.5 + 0.5), sy = (-v.y * 0.5 + 0.5);
      var d = Math.hypot(sx - (mx * 0.5 + 0.5), sy - (my * 0.5 + 0.5));
      if (d < bestD) { bestD = d; best = id2; }
    }
    if (best) openCard(best);
    else if (state.sel) closeCard();
  }

  /* ======================================================================
     12. 라벨 배치 — 겹치면 다른 자리로, 그래도 안 되면 숨김
     ====================================================================== */
  var CAND = [[0, -14], [58, 0], [-58, 0], [0, 24], [44, -20], [-44, -20], [44, 22], [-44, 22], [0, -34], [78, -6], [-78, -6]];
  var labelW = {}, labelH = {}, labelRects = [];

  function updateLabels() {
    if (!ready || !labelEls) return;
    var w = stage.clientWidth, h = stage.clientHeight;
    var scale = clamp(1.1 - (state.cam.radius - 40) * 0.0032, 0.78, 1.1);
    labelRects.length = 0;

    /* 버튼·카드가 있는 자리는 라벨이 비켜 갑니다 */
    var sr = stage.getBoundingClientRect();
    var blocks = [$('.m3d-tools'), $('.m3d-hint')];
    if (state.sel && cardEl && !cardEl.hidden) blocks.push(cardEl);
    for (var bi = 0; bi < blocks.length; bi++) {
      var be = blocks[bi];
      if (!be) continue;
      var br = be.getBoundingClientRect();
      if (!br.width) continue;
      labelRects.push({ l: br.left - sr.left - 6, r: br.right - sr.left + 6, t: br.top - sr.top - 6, b: br.bottom - sr.top + 6 });
    }

    var order = PLACES.slice();
    order.sort(function (a, b) {
      if (state.sel === a.id) return -1;
      if (state.sel === b.id) return 1;
      return 0;
    });

    for (var i = 0; i < order.length; i++) {
      var p = order[i], el = labelEls[p.id];
      if (!el) continue;
      var pin = world.pins[p.id];
      if (!pin) { el.style.display = 'none'; continue; }
      var v = new THREE.Vector3(pin.x, pin.base + 2.35, pin.z).project(camera);
      if (v.z > 1) { el.style.display = 'none'; continue; }
      var sx = (v.x * 0.5 + 0.5) * w, sy = (-v.y * 0.5 + 0.5) * h;

      var lw = labelW[p.id], lh = labelH[p.id];
      if (lw === undefined) {
        lw = el.offsetWidth || 60;
        lh = el.offsetHeight || 20;
        labelW[p.id] = lw; labelH[p.id] = lh;
      }
      lw *= scale; lh *= scale;

      var pref = p.lbl;
      var tries = [[pref[0] * scale, pref[1] * scale]].concat(CAND.map(function (c) { return [c[0] * scale, c[1] * scale]; }));
      var placed = null;
      for (var k = 0; k < tries.length; k++) {
        var cx = sx + tries[k][0], cy = sy + tries[k][1];
        var box = { l: cx - lw / 2, r: cx + lw / 2, t: cy - lh, b: cy };
        if (box.l < 4 || box.r > w - 4 || box.t < 4 || box.b > h - 4) continue;
        var hit = false;
        for (var q = 0; q < labelRects.length; q++) {
          var o = labelRects[q];
          if (box.l < o.r + 3 && box.r > o.l - 3 && box.t < o.b + 2 && box.b > o.t - 2) { hit = true; break; }
        }
        if (hit) continue;
        placed = { x: cx, y: cy, box: box };
        break;
      }
      if (!placed) { el.style.display = 'none'; continue; }
      labelRects.push(placed.box);
      el.style.display = '';
      el.style.transform = 'translate3d(' + placed.x.toFixed(1) + 'px,' + placed.y.toFixed(1) + 'px,0) translate(-50%,-100%) scale(' + scale.toFixed(3) + ')';
      el.style.opacity = '1';
    }
  }

  /* ======================================================================
     13. 매 프레임
     ====================================================================== */
  var rafId = 0;
  function loop() {
    rafId = requestAnimationFrame(loop);
    var now = performance.now();
    var dt = Math.min(0.06, (now - (state.lastFrame || now)) / 1000);
    state.lastFrame = now;
    if (!visible || document.hidden || !ready) return;

    state.t += dt;
    stepAnim(now);
    if (state.auto && !state.anim) state.cam.theta += dt * 0.075;
    applyCamera();

    /* 낮/밤 전환 */
    var d = state.nightTarget - state.night;
    if (Math.abs(d) > 0.002) {
      state.night += d * Math.min(1, dt * 3.2);
    } else if (state.night !== state.nightTarget) {
      state.night = state.nightTarget;
    }
    var n = state.night;
    if (world.seaMat) { world.seaMat.uniforms.uNight.value = n; world.seaMat.uniforms.uTime.value = state.t; }
    if (world.starMat) world.starMat.opacity = n * 0.95;
    if (world.cityMat) world.cityMat.opacity = n * 0.95;
    if (world.seaGlow) world.seaGlow.material.opacity = 0.2 * (1 - n) + 0.1 * n;
    if (world.islandShadow) world.islandShadow.material.opacity = 0.42 * (1 - n) + 0.28 * n;
    world.hemi.intensity = 0.46 - 0.22 * n;
    world.hemi.color.setHex(n > 0.5 ? 0x3A4478 : 0xE9F1FF);
    world.hemi.groundColor.setHex(n > 0.5 ? 0x14162C : 0xBFAECE);
    world.sun.intensity = 0.88 - 0.52 * n;
    world.sun.color.setHex(n > 0.5 ? 0x8FB2FF : 0xFFFBF2);
    world.fill.intensity = 0.12 + 0.10 * n;
    world.amb.intensity = 0.03 + 0.04 * n;
    if (world.jeju) {
      world.jeju.mat.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
      world.jeju.mat.emissive.setHex(0x1B2450);
      world.jeju.mat.emissiveIntensity = 0.55 * n;
    }
    if (world.main) {
      world.main.mat.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
      world.main.mat.emissive.setHex(0x1B2450);
      world.main.mat.emissiveIntensity = 0.0 + 0.55 * n;
    }
    if (world.contour) world.contour.opacity = 0.2 - 0.09 * n;
    if (world.skirtMats) {
      for (var si = 0; si < world.skirtMats.length; si++) {
        world.skirtMats[si].color.setRGB(1 - 0.55 * n, 1 - 0.57 * n, 1 - 0.42 * n);
      }
    }
    if (world.coastMat) world.coastMat.color.setRGB(1 - 0.3 * n, 1 - 0.36 * n, 1 - 0.15 * n);

    /* 핀들 */
    for (var id in world.pins) {
      var p = world.pins[id];
      var pulse = 1 + Math.sin(state.t * 2.2 + p.x) * 0.06;
      var isSel = state.sel === id;
      p.ring.scale.setScalar((isSel ? 1.35 : 1) * pulse);
      p.beam.material.opacity = (isSel ? 0.42 : 0.2) + n * 0.2;
      p.halo.scale.setScalar((isSel ? 1.35 : 0.85) * (1 + Math.sin(state.t * 1.7 + p.z) * 0.06));
      p.halo.material.opacity = 0.3 + n * 0.35;
      p.head.position.y = PIN_H + 0.1 + Math.sin(state.t * 1.4 + p.x * 0.7) * 0.04;
    }

    /* 구름 */
    for (var i = 0; i < world.clouds.length; i++) {
      var c = world.clouds[i];
      c.position.x += dt * c.userData.speed * 0.5;
      if (c.position.x > 44) c.position.x = -40;
      c.material.opacity = 0.34 - n * 0.16;
      c.material.color.setRGB(1 - n * 0.45, 1 - n * 0.4, 1 - n * 0.2);
    }

    renderer.render(scene, camera);
    updateLabels();
  }

  /* ======================================================================
     14. 이벤트 묶기
     ====================================================================== */
  function bindUI() {
    SECTION.addEventListener('click', function (e) {
      var chip = e.target.closest('[data-city]');
      if (chip) {
        var id = chip.getAttribute('data-city');
        markUsed();
        openCard(id);
        return;
      }
      if (e.target.closest('[data-m3d-close]')) { closeCard(); goHome(); return; }
      var orb = e.target.closest('[data-m3d-orbit]');
      if (orb) {
        state.auto = !state.auto;
        markUsed();
        syncAuto();
        return;
      }
      if (e.target.closest('[data-m3d-reset]')) { goHome(); markUsed(); return; }
      var dn = e.target.closest('[data-m3d-daynight]');
      if (dn) {
        state.nightTarget = state.nightTarget > 0.5 ? 0 : 1;
        stage.classList.toggle('is-night', state.nightTarget > 0.5);
        applyText();
        return;
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && state.sel && visible) { closeCard(); }
    });
  }

  /* ======================================================================
     15. 언어 연동 — 사이트의 KR/EN/JP/CN 버튼을 그대로 따라갑니다
     ====================================================================== */
  function readLang() {
    var l = (document.documentElement.lang || 'ko').toLowerCase();
    if (l.indexOf('zh') === 0) return 'zh';
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('en') === 0) return 'en';
    return 'ko';
  }
  function syncLang() {
    var l = readLang();
    if (l === lang && SECTION.dataset.m3dLang === l) return;
    lang = l;
    SECTION.dataset.m3dLang = l;
    applyText();
  }

  /* ======================================================================
     16. WebGL 이 없을 때 — 같은 해안선으로 그린 납작한 지도
     ====================================================================== */
  function renderFallback() {
    stage.classList.add('is-fallback');
    var box = $('.m3d-fallback');
    if (!box || typeof KOREA_GEO === 'undefined') return;
    var lons = [], lats = [];
    KOREA_GEO.forEach(function (r) { r.pts.forEach(function (p) { lons.push(p[0]); lats.push(p[1]); }); });
    var lonMin = Math.min.apply(null, lons), lonMax = Math.max.apply(null, lons);
    var latMin = Math.min.apply(null, lats), latMax = Math.max.apply(null, lats);
    var W = 420, H = 470, pad = 8;
    var sx = (W - pad * 2) / ((lonMax - lonMin) * 0.8);
    var sy = (H - pad * 2) / (latMax - latMin);
    var s = Math.min(sx, sy);
    var ox = pad + ((W - pad * 2) - (lonMax - lonMin) * 0.8 * s) / 2;
    var oy = pad;
    function X(lon) { return ox + (lon - lonMin) * 0.8 * s; }
    function Y(lat) { return oy + (latMax - lat) * s; }
    var paths = KOREA_GEO.map(function (r) {
      var d = r.pts.map(function (p, i) { return (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1); }).join(' ') + ' Z';
      return '<path d="' + d + '" fill="#E7EFD0" stroke="#BAC9A2" stroke-width="1.1" stroke-linejoin="round"/>';
    }).join('');
    var dots = '';
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], c = cityData(p.id);
      if (!c) continue;
      dots += '<g><circle cx="' + X(p.lon).toFixed(1) + '" cy="' + Y(p.lat).toFixed(1) + '" r="4.6" fill="' + c.tint + '" stroke="#fff" stroke-width="1.6"/>' +
        '<text x="' + (X(p.lon) + 8).toFixed(1) + '" y="' + (Y(p.lat) + 3.6).toFixed(1) + '" font-size="9.5" font-weight="700" fill="#5B4F63">' + esc(c.name[lang]) + '</text></g>';
    }
    box.innerHTML = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="' + esc(TX().canvasAria) + '">' + paths + dots + '</svg>' +
      '<b>' + esc(TX().fbTitle) + '</b><p>' + esc(TX().fbSub) + '</p>';
  }

  /* ======================================================================
     17. 시작
     ====================================================================== */
  function observe() {
    if (!('IntersectionObserver' in window)) { visible = true; start(); return; }
    var io = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible && !inited) start();
    }, { rootMargin: '300px 0px' });
    io.observe(stage);
  }

  function start() {
    if (inited) return;
    inited = true;
    if (!support3D()) { fallback = true; renderFallback(); return; }
    loadThree().then(function (T) {
      THREE = T;
      try {
        buildScene();
        bindCanvas();
        applyText();
      } catch (err) {
        fallback = true;
        try { console.error('[map3d]', err); } catch (e) {}
        renderFallback();
      }
    }).catch(function () {
      fallback = true;
      renderFallback();
    });
  }

  function init() {
    lang = readLang();
    SECTION.dataset.m3dLang = lang;
    applyText();
    bindUI();

    /* 사이트의 언어 버튼을 따라갑니다 (html lang 속성 변화 감시) */
    if (window.MutationObserver) {
      var mo = new MutationObserver(function () { syncLang(); });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.lang button');
      if (b) setTimeout(syncLang, 0);
    }, true);

    observe();

    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(function () { if (ready) resize(); });
      ro.observe(stage);
    } else {
      window.addEventListener('resize', function () { if (ready) resize(); });
    }
    window.addEventListener('resize', function () { if (ready) resize(); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
