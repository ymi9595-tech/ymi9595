/* ==========================================================================
   assets/map3d.js — 입체 싱가포르 섬 360° 지도 · six quarters in relief
   --------------------------------------------------------------------------
   · 마리나 베이, 센토사, 차이나타운, 리틀 인디아, 오차드, 창이를 실제 위경도에 세웁니다.
   · 해안선은 assets/sg-geo.js (GADM 4.1 + OpenStreetMap Sentosa, 단순화).
   · Three.js 는 assets/vendor/three.min.js (r149, MIT) — 필요할 때만 불러옵니다.
   · 이름·소개·코스는 assets/data.js 의 CITIES 를 그대로 읽어 네 언어가 늘 같습니다.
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
    { id: 'marina',    lat: 1.2834, lon: 103.8607, model: 'marina',   off: [-1.55,  0.85], rot:  0.22, lbl: [ 46,   2] },
    { id: 'sentosa',   lat: 1.2492, lon: 103.8300, model: 'sentosa',  off: [ 0.02, -0.34], rot: -0.25, ms: 0.55, lbl: [-48,  16] },
    { id: 'chinatown', lat: 1.2815, lon: 103.8443, model: null, off: [-1.10,  1.05], rot:  0.42, lbl: [-44,  -8] },
    { id: 'kampong',   lat: 1.3050, lon: 103.8540, model: null,  off: [ 1.45,  0.55], rot: -0.36, lbl: [ 44, -20] },
    { id: 'orchard',   lat: 1.3040, lon: 103.8320, model: null,  off: [-1.55,  1.35], rot:  0.28, lbl: [-52, -22] },
    { id: 'changi',    lat: 1.3560, lon: 103.9880, model: 'jewel',    off: [-0.45,  0.12], rot: -0.30, lbl: [ 30, -12] }
  ];

  /* 바다 이름 — 지도 여백을 채우는 지명 (동·서·남) */
  var SEAS = [
    { lat: 1.175, lon: 103.78 },
    { lat: 1.448, lon: 103.585 }
  ];

  /* 이 도시에서 함께 볼 만한 테마 (assets/themes.js 의 id) */
  var CITY_THEMES = {
    marina: ['first', 'night', 'rainy'],
    sentosa: ['universal', 'rainy'],
    chinatown: ['food', 'heritage'],
    kampong: ['food', 'heritage'],
    orchard: ['heritage', 'rainy'],
    changi: ['rainy', 'night']
  };

  /* ======================================================================
     2. 화면 문구 (KR / EN / JP / CN)
     ====================================================================== */
  var I18N = {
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
      sub: 'A relief model of Singapore built on its real coastline. Swipe to spin it 360°, pinch to zoom, and tap Marina Bay Sands, the Supertrees, the Merlion or the Sentosa cable car to open that quarter\'s day course.',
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
  };

  var lang = 'ko';
  var TX = function () { return I18N[lang] || I18N.ko; };

  /* ======================================================================
     3. 지도 좌표 — 위경도를 장면 단위로
     ====================================================================== */
  var K = 52;                                    /* 위도 1° = 52 단위 */
  var LAT0 = 1.34, LON0 = 103.82;
  var KX = K * Math.cos(LAT0 * Math.PI / 180);
  var toX = function (lon) { return (lon - LON0) * KX; };
  var toZ = function (lat) { return (LAT0 - lat) * K; };

  /* 낮은 구릉 — 부킷 티마(163m)와 중앙 집수림, 마운트 페이버 */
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
  var HALLASAN = { lat: 1.30, lon: 103.82, h: 0.0, w: 0.5 };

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
    cam: { theta: 0.02, phi: 0.84, radius: 34, tx: 0.4, ty: 1.0, tz: 0.4 },
    anim: null, used: false, intro: true, t: 0, lastFrame: 0
  };
  /* HOME 은 지형을 만든 뒤 실제 해안선에 맞춰 다시 계산합니다(computeHome) */
  var HOME = { theta: 0.02, phi: 0.84, radius: 34, tx: 0.4, ty: 1.0, tz: 0.4 };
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
  var SHORT = {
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
    var seas = SECTION.querySelectorAll('.m3d-sea');
    for (var sj = 0; sj < seas.length; sj++) {
      seas[sj].textContent = (t.seas && t.seas[sj]) || '';
    }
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
        '" aria-pressed="' + (state.sel === p.id) + '"><span class="d" aria-hidden="true"></span>' + esc(shortName(c)) + '</button>';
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
        '<span class="dot" aria-hidden="true"></span>' + esc(shortName(c)) + '</button>';
    }
    labelsBox.innerHTML = html;
    labelEls = {};
    labelW = {}; labelH = {};
    var els = labelsBox.querySelectorAll('.m3d-lab');
    for (var k = 0; k < els.length; k++) {
      var elx = els[k], idk = elx.getAttribute('data-city');
      labelEls[idk] = elx;
      elx.style.display = '';
      labelW[idk] = elx.offsetWidth || 60;
      labelH[idk] = elx.offsetHeight || 20;
    }
    renderLeads();
  }
  var labelEls = {};

  /* 라벨과 핀을 잇는 가는 지시선 (SVG) */
  var SVGNS = 'http://www.w3.org/2000/svg';
  var leadSvg = null, leadEls = {};
  function ensureLeads() {
    if (leadSvg || !stage || !labelsBox) return;
    leadSvg = document.createElementNS(SVGNS, 'svg');
    leadSvg.setAttribute('class', 'm3d-leads');
    leadSvg.setAttribute('aria-hidden', 'true');
    stage.insertBefore(leadSvg, labelsBox);
  }
  function renderLeads() {
    ensureLeads();
    if (!leadSvg) return;
    while (leadSvg.firstChild) leadSvg.removeChild(leadSvg.firstChild);
    leadEls = {};
    for (var i = 0; i < PLACES.length; i++) {
      var p = PLACES[i], c = cityData(p.id);
      if (!c) continue;
      var ln = document.createElementNS(SVGNS, 'line');
      ln.setAttribute('stroke', c.tint);
      ln.setAttribute('stroke-width', '1.15');
      ln.setAttribute('stroke-linecap', 'round');
      ln.setAttribute('vector-effect', 'non-scaling-stroke');
      ln.style.display = 'none';
      leadSvg.appendChild(ln);
      leadEls[p.id] = ln;
    }
  }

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
  var PIN_H = 1.10; /* 핀 기둥 높이 */

  /* ------------------------------------------------------------ 구도 맞춤
     해안선 점들을 화면 투영해 보고, 여백 안에 다 들어오는 가장 가까운
     카메라 거리를 이분 탐색으로 찾습니다. 화면비가 달라도 늘 꽉 차게. */
  var fitTmp = null;
  function fitBox() {
    /* NDC 기준 여백 — 위는 버튼, 아래는 안내·카드 자리를 비워 둡니다 */
    return narrow()
      ? { x0: -0.94, x1: 0.94, y0: -0.80, y1: 0.84 }
      : { x0: -0.94, x1: 0.94, y0: -0.86, y1: 0.87 };
  }
  function collectFitPoints() {
    var out = [];
    var mnx = 1e9, mxx = -1e9, mnz = 1e9, mxz = -1e9;
    function addRing(ring, step, y, weigh) {
      for (var k = 0; k < ring.pts.length; k += step) {
        var x = toX(ring.pts[k][0]), z = toZ(ring.pts[k][1]);
        var yy = y !== undefined ? y : groundAt(x, z) + 0.9;
        out.push(new THREE.Vector3(x, yy, z));
        if (weigh) {
          if (x < mnx) mnx = x; if (x > mxx) mxx = x;
          if (z < mnz) mnz = z; if (z > mxz) mxz = z;
        }
      }
    }
    var mainRing = { pts: SG_GEO.main };
    addRing(mainRing, 4, undefined, true);
    addRing({ pts: SG_GEO.sentosa }, 3, 0.5, false);
    addRing({ pts: SG_GEO.ubin }, 2, 0.5, false);
    addRing({ pts: SG_GEO.tekong }, 2, 0.5, false);
    world.fitCenter = { x: (mnx + mxx) / 2, z: (mnz + mxz) / 2 };
    return out;
  }
  function fitsAt(r, theta, box) {
    var sp = Math.sin(HOME.phi), cp = Math.cos(HOME.phi);
    camera.position.set(
      HOME.tx + r * sp * Math.sin(theta),
      HOME.ty + r * cp,
      HOME.tz + r * sp * Math.cos(theta)
    );
    camera.lookAt(HOME.tx, HOME.ty, HOME.tz);
    camera.updateMatrixWorld();
    for (var i = 0; i < world.fitPts.length; i++) {
      fitTmp.copy(world.fitPts[i]).project(camera);
      if (fitTmp.z > 1) return false;
      if (fitTmp.x < box.x0 || fitTmp.x > box.x1 || fitTmp.y < box.y0 || fitTmp.y > box.y1) return false;
    }
    return true;
  }
  function computeHome() {
    if (!THREE || !world.main) return;
    fitTmp = new THREE.Vector3();
    world.fitPts = collectFitPoints();
    if (!world.fitPts.length) return;
    HOME.tx = world.fitCenter.x;
    HOME.tz = world.fitCenter.z;
    HOME.ty = 1.35;
    /* 자동 회전으로 조금 돌아간 각도에서도 잘리지 않도록, 이웃한 다섯 각도에서
       필요한 거리 중 가장 먼 것을 고릅니다 */
    var box = fitBox(), need = 0;
    for (var ti = -1; ti <= 1; ti++) {
      var th = HOME.theta + ti * 0.34;
      var lo = 12, hi = 280;
      for (var k = 0; k < 24; k++) {
        var mid = (lo + hi) / 2;
        if (fitsAt(mid, th, box)) hi = mid; else lo = mid;
      }
      if (hi > need) need = hi;
    }
    HOME.radius = homeRadius();
    if (!state.anim) {
      state.cam.theta = HOME.theta; state.cam.phi = HOME.phi;
      state.cam.radius = HOME.radius; state.cam.tx = HOME.tx; state.cam.ty = HOME.ty; state.cam.tz = HOME.tz;
    }
  }

  function buildScene() {
    var __t0 = performance.now();
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(26, 1, 0.5, 900);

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
    world.sun.position.set(17, 30, 20);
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
      sc.left = -18; sc.right = 18; sc.top = 16; sc.bottom = -16; sc.near = 1; sc.far = 110;
      world.sun.shadow.bias = -0.0016;
      world.sun.shadow.normalBias = 0.03;
      world.sun.target.position.set(0, 0, 0);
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
    computeHome();
    world.buildMs = Math.round(performance.now() - __t0);
    ready = true;
    stage.classList.add('is-ready');
    /* 안내 문구는 잠깐만 — 제주 위를 가리지 않도록 스스로 사라집니다 */
    setTimeout(function () { if (!state.used) stage.classList.add('is-used'); }, 9000);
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
        uCenter: { value: new THREE.Vector2(0.4, 0.4) }, uR: { value: 52.0 }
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
        '  float a = 1.0 - smoothstep(0.60, 1.0, d);',
        '  vec3 dayA = vec3(0.631,0.812,0.945), dayB = vec3(0.365,0.588,0.812);',
        '  vec3 nightA = vec3(0.086,0.116,0.263), nightB = vec3(0.031,0.051,0.137);',
        '  vec3 col = mix(mix(dayA, dayB, smoothstep(0.0,0.9,d)), mix(nightA, nightB, smoothstep(0.0,0.9,d)), uNight);',
        '  float swell = 0.5 + 0.5 * sin(vP.x * 0.42 + uTime * 0.30) * sin(vP.y * 0.50 - uTime * 0.26);',
        '  col += (swell - 0.5) * 0.014 * mix(1.0, 1.4, uNight);',
        '  vec2 cell = floor(vP * 2.6 + vec2(uTime * 0.30, -uTime * 0.24));',
        '  float hh = fract(sin(dot(cell, vec2(12.9898, 78.233))) * 43758.5453);',
        '  float hh2 = fract(sin(dot(cell + 1.7, vec2(4.898, 7.23))) * 23421.631);',
        '  float sparkle = smoothstep(0.972, 1.0, hh) * (0.55 + 0.45 * sin(uTime * 2.1 + hh2 * 6.283));',
        '  col += sparkle * mix(0.035, 0.09, uNight);',
        '  float rings = 0.5 + 0.5 * sin(d * 34.0 - uTime * 0.42);',
        '  col += rings * 0.004 * mix(1.0, 1.8, uNight);',
        '  gl_FragColor = vec4(col, a * 0.97);',
        '}'
      ].join('\n')
    });
    world.seaMat = mat;
    var sea = new THREE.Mesh(geo, mat);
    sea.position.set(0.4, -1.15, 0.4);
    world.ground.add(sea);
    world.sea = sea;

    /* 물 위에 드리우는 땅 그림자 */
    var shTex = softTex('rgba(60,80,120,0.55)', 'rgba(60,80,120,0)');
    var sh = new THREE.Mesh(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0.5 })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(0.5, -1.12, 1.2);
    sh.scale.set(12.0, 8.2, 1);
    world.ground.add(sh);
    world.islandShadow = sh;

    /* 땅 아래 옅은 빛 — 떠 있는 느낌 */
    var glowTex = softTex('rgba(180,225,255,0.55)', 'rgba(180,225,255,0)');
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.2, blending: THREE.AdditiveBlending }));
    sp.scale.set(28, 28, 1);
    sp.position.set(0.4, -1.1, 0.4);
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

  /* 고도 → 색 — 해안 모래 · 평야 · 구릉 · 산 · 바위 · 눈, 경사면은 바위빛 */
  var BAND = [
    [0.060, 0xE9DEC2], [0.090, 0xD3DFA9], [0.120, 0xBBD194], [0.165, 0xA6C07F],
    [0.230, 0x94B272], [0.330, 0x84A665], [0.470, 0x769A5B], [0.700, 0x6B8D52]
  ];
  var tmpCol = null, cA = null, cB = null, cC = null, sandCol = null, rockCol = null;
  function terrainColor(h, d, slope, n, x, z) {
    if (!tmpCol) {
      tmpCol = new THREE.Color(); cA = new THREE.Color(); cB = new THREE.Color();
      cC = new THREE.Color(); sandCol = new THREE.Color(0xF4E8CB); rockCol = new THREE.Color(0xAFAE94);
    }
    var i = 0;
    while (i < BAND.length - 2 && h > BAND[i + 1][0]) i++;
    var a = BAND[i], b = BAND[i + 1];
    var t = clamp((h - a[0]) / (b[0] - a[0]), 0, 1);
    cA.setHex(a[1]); cB.setHex(b[1]);
    var c = tmpCol.copy(cA).lerp(cB, t);

    /* 해안 모래톱 */
    var sandK = 1 - smoothstep(0.03, 0.14, d);
    if (sandK > 0) c.lerp(sandCol, sandK * 0.82);

    /* 경사가 급한 곳만 살짝 돌빛 — 산줄기의 결이 드러나는 정도로 */
    var rockK = smoothstep(1.85, 3.20, slope) * 0.16;
    if (rockK > 0) c.lerp(rockCol, rockK);

    /* 낮은 평야는 논밭처럼 잘게 얼룩 */
    if (h < 1.10 && slope < 0.55) {
      var q = hash2(Math.floor(x * 1.35), Math.floor(z * 1.35)) - 0.5;
      var q2 = hash2(Math.floor(z * 0.9) + 77, Math.floor(x * 0.9) + 31) - 0.5;
      c.offsetHSL(q * 0.012, q2 * 0.05, q * 0.035);
    }
    var k2 = 0.965 + n * 0.07;
    return [c.r * k2, c.g * k2, c.b * k2];
  }

  /* 격자 하나로 지형을 만듭니다 */
  function buildTerrain(pts, dist, bbox, nx, nz, heightOf) {
    var l0 = bbox[0], l1 = bbox[1], b0 = bbox[2], b1 = bbox[3];
    var W = nx + 1, Hh = nz + 1;
    var hgt = new Float32Array(W * Hh);
    var ins = new Uint8Array(W * Hh);
    var ds = new Float32Array(W * Hh);
    var px = new Float32Array(W * Hh);
    var pz = new Float32Array(W * Hh);
    var pos = [], idx = [];

    var cellW = Math.min((l1 - l0) / nx * KX, (b1 - b0) / nz * K);
    var dxw = (l1 - l0) / nx * KX || 1;
    var dzw = (b1 - b0) / nz * K || 1;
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
        var snapR = 0.18 * cellW;
        var h, vx = x, vz = z;
        if (d < snapR) {
          h = 0.05; inside = true;
          vx = dist.nx; vz = dist.nz;
        } else if (inside) {
          var coast = smoothstep(0, 0.55, d);
          var base = 0.115 + heightOf(x, z, d);
          var n = fbm(x * 0.16 + 3.1, z * 0.16 + 7.7);
          var fine = fbm(x * 0.62 + 1.7, z * 0.62 + 4.3) - 0.5;
          var grain = fbm(x * 1.6 + 8.2, z * 1.6 + 3.4) - 0.5;
          /* 능선은 뾰족하게 — 1-|2n-1| */
          var crest = 1 - Math.abs(fbm(x * 0.34 + 21.3, z * 0.34 + 5.9) * 2 - 1);
          h = 0.050 + coast * Math.max(base + (n - 0.5) * 0.16 * (0.35 + coast)
              + (fine * 0.10 + grain * 0.045) * (0.25 + coast) * (0.35 + base * 0.55)
              + (crest - 0.5) * 0.05 * (0.15 + base * 0.85), 0);
        } else {
          h = -6.0;
        }
        var k = j * W + ii;
        px[k] = x; pz[k] = z;
        hgt[k] = h; ins[k] = inside ? 1 : 0; ds[k] = d;
        pos.push(vx, h, vz);
      }
    }

    /* 색 — 높이·해안 거리·경사·잡음을 함께 봅니다 */
    var col = new Float32Array(W * Hh * 3);
    for (var j3 = 0; j3 <= nz; j3++) {
      for (var i3 = 0; i3 <= nx; i3++) {
        var k3 = j3 * W + i3, c3 = k3 * 3;
        if (!ins[k3]) { col[c3] = 0.42; col[c3 + 1] = 0.55; col[c3 + 2] = 0.62; continue; }
        var hv = hgt[k3], dv = ds[k3];
        var hL = (i3 > 1) ? hgt[k3 - 2] : hv;
        var hR = (i3 < nx - 1) ? hgt[k3 + 2] : hv;
        var hU = (j3 > 1) ? hgt[k3 - W * 2] : hv;
        var hD = (j3 < nz - 1) ? hgt[k3 + W * 2] : hv;
        var gx = (hR - hL) / (4 * dxw);
        var gz = (hD - hU) / (4 * dzw);
        var slope = Math.sqrt(gx * gx + gz * gz);
        var nn = fbm(px[k3] * 0.55 + 4.1, pz[k3] * 0.55 + 2.3);
        var cc = terrainColor(hv, dv, slope, nn, px[k3], pz[k3]);
        col[c3] = cc[0]; col[c3 + 1] = cc[1]; col[c3 + 2] = cc[2];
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
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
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

  /* 해안 물보라 — 해안선을 따라 옅게 번지는 세 겹의 물결 */
  function buildFoam(ring) {
    world.foam = world.foam || [];
    var specs = [
      { off: 0.20, y: 0.060, op: 0.30, col: 0xFFFFFF },
      { off: 0.52, y: 0.048, op: 0.16, col: 0xF2FBFF },
      { off: 0.95, y: 0.036, op: 0.09, col: 0xEAF7FF }
    ];
    for (var s = 0; s < specs.length; s++) {
      var sp = specs[s];
      var pts = offsetRing(ring, sp.off);
      var arr = [];
      for (var i = 0; i < pts.length; i++) arr.push(pts[i].x, sp.y, pts[i].z);
      var g = new THREE.BufferGeometry();
      g.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      var m = new THREE.LineBasicMaterial({ color: sp.col, transparent: true, opacity: sp.op, depthWrite: false });
      world.ground.add(new THREE.LineLoop(g, m));
      world.foam.push({ mat: m, base: sp.op, ph: s * 1.7 });
    }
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
    if (typeof SG_GEO === 'undefined') return;

    var main = ringPts({ pts: SG_GEO.main });
    if (main.length) {
      var dist = distanceFn(main);
      var t = buildTerrain(main, dist, [103.596, 104.044, 1.216, 1.474], narrow() ? 200 : 320, narrow() ? 124 : 196,
        function (x, z) { return ridgeHeight(x, z); });
      world.main = t;
      world.contour = null;   /* 낮은 섬이라 등고선은 두지 않습니다 */
      var mainOut = offsetRing(main, 0.16);
      buildSkirt(mainOut, 0.105, -1.15);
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

  /* 조형물 — 도시마다 하나씩. put(b, 기하, 색, x,y,z, rx,ry,rz, 크기)
     L 에는 밤에 켜질 불빛 자리([x,y,z,색,크기])를 담아 둡니다. */
  function tree(b, x, z, s, hex, y) {
    var yy = y || 0;
    put(b, G.cyl(0.020 * s, 0.030 * s, 0.15 * s, 5), 0x9A7B58, x, yy + 0.08 * s, z);
    put(b, G.ico(0.21 * s, 1), hex || 0x86B478, x, yy + 0.27 * s, z, 0, 0, 0, [1, 0.78, 1]);
    put(b, G.ico(0.13 * s, 1), 0x9ECB84, x + 0.05 * s, yy + 0.36 * s, z + 0.04 * s, 0, 0, 0, [1, 0.8, 1]);
  }

  var MODELS = {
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
  };

  function buildProps() {
    world.pins = {};
    world.glowMats = [];
    world.lamps = [];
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
        var L = [];
        MODELS[p.model](b, L);
        var mg = new THREE.Mesh(b.geo(), new THREE.MeshStandardMaterial({
          vertexColors: true, roughness: 0.74, metalness: 0.04, flatShading: true
        }));
        var mgY = groundAt(x + p.off[0], z + p.off[1]) - y;
        mg.position.set(p.off[0], Math.max(mgY, -0.22), p.off[1]);
        mg.castShadow = false; mg.receiveShadow = true;   /* 모형 그림자는 그림자 지도에서 자국을 남겨 끕니다 */
        mg.scale.setScalar((narrow() ? 0.74 : 0.90) * (p.ms || 1));
        mg.rotation.y = p.rot !== undefined ? p.rot : -0.25;
        (world.modelMats || (world.modelMats = [])).push(mg.material);
        grp.add(mg);

        /* 밤에 켜지는 불빛 */
        for (var li = 0; li < L.length; li++) {
          var lm = new THREE.Sprite(new THREE.SpriteMaterial({
            map: tex, color: L[li][3] !== undefined ? L[li][3] : 0xFFE0A8,
            transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0
          }));
          var ls = L[li][4] || 1;
          lm.scale.set(ls * 0.45, ls * 0.45, 1);
          lm.position.set(L[li][0], L[li][1], L[li][2]);
          lm.userData.ph = Math.random() * 6.28;
          mg.add(lm);
          world.lamps.push(lm);
        }
      }

      /* 받침 그림자 */
      var sh = new THREE.Sprite(new THREE.SpriteMaterial({
        map: softTex('rgba(120,100,130,0.55)', 'rgba(120,100,130,0)'), transparent: true, depthWrite: false, opacity: 0.46
      }));
      sh.scale.set(2.6, 2.6, 1);
      sh.position.set(0, 0.06, 0);
      sh.center.set(0.5, 0.5);
      sh.material.opacity = 0.3;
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
    var seeds = [[-24, 9, -14, 6.5], [18, 10, -20, 7], [25, 8, 15, 5.5], [-19, 10, 21, 6]];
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
      var r = 70 + Math.random() * 45;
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
      var gy = groundAt(x, z);
      if (gy < 0.16) return;                 /* 바다 위에는 불을 켜지 않습니다 */
      var y = gy + 0.09;
      pts.push(x, y, z);
      var cc2 = Math.random() < 0.16 ? cc : cw;
      var k = big ? 1 : 0.75;
      cols.push(cc2.r * k, cc2.g * k, cc2.b * k);
    }
    var n = narrow() ? 520 : 900;
    for (var q = 0; q < n; q++) {
      var pid = PLACES[q % PLACES.length];
      var spread = Math.random() < 0.45 ? 0.9 : 4.2;
      var lx = toX(pid.lon) + (Math.random() - 0.5) * spread;
      var lz = toZ(pid.lat) + (Math.random() - 0.5) * spread;
      addLight(lx, lz, spread < 2);
    }
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    lg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    world.cityMat = new THREE.PointsMaterial({
      size: 0.13, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0,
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
    /* 아직 손대지 않았으면 새 화면비에 맞춰 전체 보기를 다시 맞춥니다 */
    if (world.fitPts && !state.used && !state.anim) computeHome();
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
    state.cam.radius = HOME.radius * 1.55;
    state.cam.phi = 1.14;
    state.cam.theta = HOME.theta - 0.55;
    state.anim = {
      t0: performance.now(), dur: 1900,
      from: { theta: state.cam.theta, phi: state.cam.phi, radius: state.cam.radius, tx: state.cam.tx, ty: state.cam.ty, tz: state.cam.tz },
      to: homeTarget()
    };
  }

  function homeRadius() {
    var fr = camera.fov * Math.PI / 360;
    var hw = 12.6, hd = 8.4;
    return Math.max(hw / (Math.tan(fr) * camera.aspect), hd / Math.tan(fr)) * (narrow() ? 1.02 : 1.02);
  }

  function homeTarget() {
    return {
      theta: HOME.theta, phi: HOME.phi,
      radius: homeRadius() * (narrow() ? 1.02 : 1.0),
      tx: HOME.tx, ty: HOME.ty, tz: HOME.tz
    };
  }

  function flyTo(id) {
    var p = placeOf(id);
    if (!p) return;
    var x = toX(p.lon), z = toZ(p.lat);
    var from = {
      theta: state.cam.theta, phi: state.cam.phi, radius: state.cam.radius,
      tx: state.cam.tx, ty: state.cam.ty, tz: state.cam.tz
    };
    var rad = narrow() ? 24 : 21;
    var th = from.theta, ph = narrow() ? 0.80 : 0.76;
    var sx = Math.sin(th), cx = Math.cos(th), sp = Math.sin(ph), cp = Math.cos(ph);
    var tx = x, ty = groundAt(x, z) + 1.5, tz = z;
    if (narrow()) {
      /* 아래에서 올라오는 카드 — 도시를 화면 위쪽에 (시선을 아래로 내립니다) */
      tx += sx * cp * 2.2; ty -= sp * 2.2; tz += cx * cp * 2.2;
      ty = Math.max(ty, 0.7);
    } else {
      /* 오른쪽 카드 — 도시를 왼쪽에 */
      tx += cx * 3.0; tz += -sx * 3.0;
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
          state.cam.radius = clamp(state.cam.radius / ratio, 20, 300);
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
      state.cam.radius = clamp(state.cam.radius * Math.exp(e.deltaY * 0.0012), 20, 300);
    }, { passive: false });

    canvas.addEventListener('pointerenter', function () { if (state.engaged) canvas.style.cursor = 'grab'; });
    stage.addEventListener('pointerleave', function () { state.engaged = false; });

    canvas.addEventListener('dblclick', function (e) {
      state.cam.radius = clamp(state.cam.radius * 0.72, 20, 300);
    });

    canvas.addEventListener('keydown', function (e) {
      if (!ready) return;
      var k = e.key, c = state.cam, hit = true;
      if (k === 'ArrowLeft') c.theta += 0.12;
      else if (k === 'ArrowRight') c.theta -= 0.12;
      else if (k === 'ArrowUp') c.phi = clamp(c.phi - 0.07, 0.22, 1.34);
      else if (k === 'ArrowDown') c.phi = clamp(c.phi + 0.07, 0.22, 1.34);
      else if (k === '+' || k === '=') c.radius = clamp(c.radius * 0.9, 20, 300);
      else if (k === '-' || k === '_') c.radius = clamp(c.radius * 1.1, 20, 300);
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
  var CAND = [
    [0, -18], [30, -16], [32, 0], [-30, -16], [-32, 0],
    [0, 18], [26, 20], [-26, 20], [0, -34], [44, -10], [-44, -10],
    [38, 18], [-38, 18], [0, 34], [54, 2], [-54, 2], [22, 34], [-22, 34], [70, -6], [-70, -6], [0, -46]
  ];
  var labelW = {}, labelH = {}, labelRects = [];
  var tmp3 = null, tmp4 = null;

  function updateLabels() {
    if (!ready || !labelEls) return;
    if (!tmp3) { tmp3 = new THREE.Vector3(); tmp4 = new THREE.Vector3(); }
    var w = stage.clientWidth, h = stage.clientHeight;
    var scale = clamp(1.05 - (state.cam.radius - 34) * 0.0022, 0.80, 1.06);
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
      var lead = leadEls[p.id];
      if (!pin) { el.style.display = 'none'; if (lead) lead.style.display = 'none'; continue; }

      /* 핀 머리의 화면 좌표 — 라벨은 언제나 이 점에 매답립니다 */
      var v = new THREE.Vector3(pin.x, pin.base + PIN_H + 0.1, pin.z).project(camera);
      if (v.z > 1) { el.style.display = 'none'; if (lead) lead.style.display = 'none'; continue; }
      var sx = (v.x * 0.5 + 0.5) * w, sy = (-v.y * 0.5 + 0.5) * h;
      if (sx < -40 || sx > w + 40 || sy < -40 || sy > h + 40) {
        el.style.display = 'none'; if (lead) lead.style.display = 'none'; continue;
      }

      var lw = labelW[p.id], lh = labelH[p.id];
      if (lw === undefined) {
        lw = el.offsetWidth || 60;
        lh = el.offsetHeight || 20;
        labelW[p.id] = lw; labelH[p.id] = lh;
      }
      lw *= scale; lh *= scale;

      var tries = [[p.lbl[0] * scale, p.lbl[1] * scale]];
      for (var ci = 0; ci < CAND.length; ci++) tries.push([CAND[ci][0] * scale, CAND[ci][1] * scale]);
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
        /* 핀 머리를 라벨이 덮지 않도록 */
        if (sx > box.l - 3 && sx < box.r + 3 && sy > box.t - 3 && sy < box.b + 3) continue;
        placed = { x: cx, y: cy, box: box };
        break;
      }
      if (!placed) {
        /* 자리가 없으면 겹쳐 쓰지 않고 잠시 감춥니다 — 아래 칩에 모두 있습니다 */
        el.style.display = 'none';
        if (lead) lead.style.display = 'none';
        continue;
      }
      labelRects.push(placed.box);
      el.style.display = '';
      el.style.transform = 'translate3d(' + placed.x.toFixed(1) + 'px,' + placed.y.toFixed(1) + 'px,0) translate(-50%,-100%) scale(' + scale.toFixed(3) + ')';
      el.style.opacity = '1';

      /* 지시선 — 핀 머리에서 라벨 가장 가까운 변까지 */
      if (lead) {
        var b2 = placed.box;
        var ax = clamp(sx, b2.l, b2.r), ay = clamp(sy, b2.t, b2.b);
        var dd = Math.hypot(ax - sx, ay - sy);
        if (dd < 2 || dd > 150) { lead.style.display = 'none'; }
        else {
          lead.setAttribute('x1', sx.toFixed(1)); lead.setAttribute('y1', sy.toFixed(1));
          lead.setAttribute('x2', ax.toFixed(1)); lead.setAttribute('y2', ay.toFixed(1));
          lead.style.display = '';
        }
      }
    }

    /* 바다 이름 — 지구본과 함께 돌아갑니다 */
    var seaEls = stage.querySelectorAll('.m3d-sea');
    for (var sk = 0; sk < SEAS.length && sk < seaEls.length; sk++) {
      tmp3.set(toX(SEAS[sk].lon), 0.25, toZ(SEAS[sk].lat)).project(camera);
      var px2 = (tmp3.x * 0.5 + 0.5) * w, py2 = (-tmp3.y * 0.5 + 0.5) * h;
      var on = tmp3.z < 1 && px2 > 26 && px2 < w - 26 && py2 > 26 && py2 < h - 26;
      seaEls[sk].style.opacity = on ? '' : '0';
      seaEls[sk].style.transform = 'translate3d(' + px2.toFixed(1) + 'px,' + py2.toFixed(1) + 'px,0) translate(-50%,-50%)';
    }

    /* 나침반 바늘 — 화면 위의 북쪽 방향 */
    var comp = stage.querySelector('.m3d-compass');
    if (comp) {
      tmp3.set(HOME.tx, 0, HOME.tz).project(camera);
      tmp4.set(HOME.tx, 0, HOME.tz - 2).project(camera);
      var dxn = (tmp4.x - tmp3.x) * 0.5 * w;
      var dyn = -(tmp4.y - tmp3.y) * 0.5 * h;
      var ang = Math.atan2(dxn, -dyn) * 180 / Math.PI;
      comp.style.setProperty('--rot', ang.toFixed(1) + 'deg');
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
    if (state.auto && !state.anim) state.cam.theta += dt * 0.052;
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
    if (world.cityMat) world.cityMat.opacity = n * 0.60;
    if (world.seaGlow) world.seaGlow.material.opacity = 0.2 * (1 - n) + 0.1 * n;
    if (world.islandShadow) world.islandShadow.material.opacity = 0.42 * (1 - n) + 0.28 * n;
    world.hemi.intensity = 0.46 - 0.17 * n;
    world.hemi.color.setHex(n > 0.5 ? 0x3A4478 : 0xE9F1FF);
    world.hemi.groundColor.setHex(n > 0.5 ? 0x14162C : 0xBFAECE);
    world.sun.intensity = 0.88 - 0.52 * n;
    world.sun.color.setHex(n > 0.5 ? 0x8FB2FF : 0xFFFBF2);
    world.fill.intensity = 0.12 + 0.10 * n;
    world.amb.intensity = 0.03 + 0.04 * n;
    if (world.main) {
      world.main.mat.color.setRGB(1 - 0.38 * n, 1 - 0.36 * n, 1 - 0.22 * n);
      world.main.mat.emissive.setHex(0x1B2450);
      world.main.mat.emissiveIntensity = 0.0 + 0.55 * n;
    }
    if (world.contour) world.contour.opacity = 0.24 - 0.10 * n;
    if (world.foam) {
      for (var fi = 0; fi < world.foam.length; fi++) {
        var f = world.foam[fi];
        f.mat.opacity = f.base * (0.72 + 0.28 * Math.sin(state.t * 0.75 + f.ph)) * (1 - 0.28 * n);
      }
    }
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
      p.beam.material.opacity = (isSel ? 0.34 : 0.12) + n * 0.10;
      p.halo.scale.setScalar((isSel ? 1.15 : 0.65) * (1 + Math.sin(state.t * 1.7 + p.z) * 0.06));
      p.halo.material.opacity = 0.26 + n * 0.10;
      p.ring.material.opacity = 0.95 - 0.28 * n;
      p.head.position.y = PIN_H + 0.1 + Math.sin(state.t * 1.4 + p.x * 0.7) * 0.04;
    }

    /* 조형물의 밤 불빛 */
    if (world.lamps) {
      for (var lq = 0; lq < world.lamps.length; lq++) {
        var lp = world.lamps[lq];
        lp.material.opacity = n * (0.12 + 0.16 * (0.5 + 0.5 * Math.sin(state.t * 1.7 + lp.userData.ph)));
      }
    }
    if (world.modelMats) {
      for (var mq = 0; mq < world.modelMats.length; mq++) {
        world.modelMats[mq].emissive.setHex(0x1E2244);
        world.modelMats[mq].emissiveIntensity = 0.22 * n;
      }
    }

    /* 구름 */
    for (var i = 0; i < world.clouds.length; i++) {
      var c = world.clouds[i];
      c.position.x += dt * c.userData.speed * 0.5;
      if (c.position.x > 30) c.position.x = -26;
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
        window.__m3dError = (err && err.stack) || String(err);
        try { console.error('[map3d]', err); } catch (e) {}
        renderFallback();
      }
    }).catch(function (e) {
      window.__m3dError = (e && e.stack) || String(e);
      fallback = true;
      renderFallback();
    });
  }

  function init() {
    lang = readLang();
    SECTION.dataset.m3dLang = lang;
    applyText();
    bindUI();
    if (narrow()) {
      state.auto = false;
      var ob = $('[data-m3d-orbit]');
      if (ob) { ob.setAttribute('aria-pressed', 'false'); ob.classList.remove('is-on'); }
    }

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
