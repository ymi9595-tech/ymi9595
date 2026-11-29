/* ==========================================================================
   assets/map3d.js — 입체 베트남 360° 지도 · five cities in relief
   --------------------------------------------------------------------------
   · 하노이·다낭(호이안)·호치민·나트랑·푸꾸옥을 실제 위도·경도에 세우고,
     손가락/마우스로 360° 돌립니다.
   · Three.js 는 assets/vendor/three.min.js (r149, MIT) — 필요할 때만 불러옵니다.
   · 해안선 좌표는 assets/vn-geo.js (Natural Earth 1:10m, public domain).
   · 도시 이름·소개·코스는 assets/data.js 의 CITIES 를 그대로 읽어 씁니다.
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
    { id: 'hanoi',    lat: 21.0285, lon: 105.8542, model: 'hanoi',    off: [ 1.55,  0.55], rot: -0.30, lbl: [ 30,  -10] },
    { id: 'danang',   lat: 16.0544, lon: 108.2022, model: 'danang',   off: [ 1.35, -0.55], rot:  0.26, lbl: [ 28,   14] },
    { id: 'hcmc',     lat: 10.7769, lon: 106.7009, model: 'hcmc',     off: [-1.35,  0.62], rot:  0.34, lbl: [-30,   -6] },
    { id: 'nhatrang', lat: 12.2388, lon: 109.1967, model: 'nhatrang', off: [ 1.30,  0.45], rot: -0.24, lbl: [ 28,    8] },
    { id: 'phuquoc',  lat: 10.2200, lon: 103.9600, model: 'phuquoc',  off: [-1.20,  0.30], rot:  0.18, ms: 0.82, lbl: [-30,   10] }
  ];

  /* 바다 이름 — 지도 여백을 채우는 지명 (동·서·남) */
  var SEAS = [
    { lat: 13.90, lon: 110.40 },
    { lat: 20.55, lon: 103.05 },
    { lat: 7.90, lon: 107.40 },
    { lat: 21.05, lon: 109.75 }
  ];

  /* 이 도시에서 함께 볼 만한 테마 (assets/themes.js 의 id) */
  var CITY_THEMES = {
    hanoi:    ['food', 'cafe', 'night'],
    danang:   ['tour', 'beach', 'night'],
    hcmc:     ['food', 'cafe', 'night'],
    nhatrang: ['beach', 'family', 'healing'],
    phuquoc:  ['beach', 'healing', 'family']
  };
  /* ======================================================================
     2. 화면 문구 (KR / EN / JP / CN)
     ====================================================================== */
  var I18N = {
    ko: {
      kicker: '360° 3D 지도', title: '입체 베트남 지도 위에서, 다섯 도시를 손으로 돌려 보세요',
      sub: '하노이·다낭·호이안·호치민·나트랑·푸꾸옥을 실제 위도·경도 그대로 세운 입체 지도입니다. 옆으로 밀어 360°로 돌리고, 벌려 확대하고, 도시를 누르면 그 도시의 하루 코스가 열립니다.',
      hint: '옆으로 밀어 돌리기 · 두 손가락으로 확대 · 도시를 눌러 보세요',
      auto: '자동 회전', reset: '전체 보기', tonight: '밤', today: '낮',
      seas: ['남중국해 · SOUTH CHINA SEA', '라오스 방향 · INLAND', '남쪽 바다 · SOUTHERN SEA', '통킹만 · GULF OF TONKIN'],
      loading: '입체 지도를 세우는 중…',
      fbTitle: '이 기기에서는 3D 지도를 켤 수 없습니다', fbSub: '아래 도시 칩에서 하루 코스를 바로 열 수 있어요.',
      spots: '이 코스의 명소', course: '하루 코스 보기', themes: '테마로 보기', close: '닫기',
      canvasAria: '입체 베트남 지도 — 화살표 키로 돌리고, 더하기·빼기로 확대합니다.',
      labelAria: function (n) { return n + ' — 지도에서 보기'; }
    },
    en: {
      kicker: '360° 3D map', title: 'Five Vietnamese cities, turned in your hand',
      sub: 'Hanoi, Da Nang and Hoi An, Ho Chi Minh City, Nha Trang and Phu Quoc standing at their real latitude and longitude on a relief map of Vietnam. Swipe to spin it 360°, pinch to zoom, and tap a city to open its one-day course.',
      hint: 'Swipe sideways to spin · pinch to zoom · tap a city',
      auto: 'Auto-spin', reset: 'Whole country', tonight: 'Night', today: 'Day',
      seas: ['South China Sea', 'Inland — Laos', 'Southern Sea', 'Gulf of Tonkin'],
      loading: 'Building the relief map…',
      fbTitle: '3D cannot start on this device', fbSub: 'Pick a city below to open its course.',
      spots: 'On this course', course: 'Open the day course', themes: 'By theme', close: 'Close',
      canvasAria: '3D relief map of Vietnam — arrow keys spin, plus and minus zoom.',
      labelAria: function (n) { return n + ' — show on the map'; }
    },
    ja: {
      kicker: '360° 3Dマップ', title: '立体のベトナム地図の上で、五つの街を手で回してみてください',
      sub: 'ハノイ・ダナンとホイアン・ホーチミン・ニャチャン・フーコックを実際の緯度・経度のままに立てた立体地図です。横にスワイプして360°回し、ピンチで拡大、街を押すとその街の1日コースが開きます。',
      hint: '横にスワイプで回転 · ピンチで拡大 · 街をタップ',
      auto: '自動回転', reset: '全体を見る', tonight: '夜', today: '昼',
      seas: ['南シナ海', '内陸 — ラオス方面', '南の海', 'トンキン湾'],
      loading: '立体地図を組み立てています…',
      fbTitle: 'この端末では3Dを表示できません', fbSub: '下の街からコースを開けます。',
      spots: 'このコースの見どころ', course: '1日コースを見る', themes: 'テーマで見る', close: '閉じる',
      canvasAria: 'ベトナムの立体地図 — 矢印キーで回転、＋・−で拡大。',
      labelAria: function (n) { return n + ' — 地図で見る'; }
    },
    zh: {
      kicker: '360° 3D 地图', title: '在立体的越南地图上，用手转动五座城市',
      sub: '把河内、岘港与会安、胡志明市、芽庄、富国岛按真实经纬度立起来的立体地图。左右滑动旋转 360°，双指放大，点一下城市就会打开那里的一日路线。',
      hint: '左右滑动旋转 · 双指放大 · 点城市查看',
      auto: '自动旋转', reset: '看全国', tonight: '夜', today: '昼',
      seas: ['南海', '内陆 — 老挝方向', '南部海域', '北部湾'],
      loading: '正在搭建立体地图…',
      fbTitle: '这台设备无法显示 3D', fbSub: '可以从下面的城市打开路线。',
      spots: '这条路线上的看点', course: '打开一日路线', themes: '按主题看', close: '关闭',
      canvasAria: '越南立体地图 — 方向键旋转，＋、－放大。',
      labelAria: function (n) { return n + ' — 在地图上查看'; }
    }
  };
  var lang = 'ko';
  var TX = function () { return I18N[lang] || I18N.ko; };

  /* ======================================================================
     3. 지도 좌표 — 위경도를 장면 단위로
     ====================================================================== */
  var K = 4.6;                                   /* 위도 1° = 4.6 단위 */
  var LAT0 = 15.90, LON0 = 106.40;
  var KX = K * Math.cos(LAT0 * Math.PI / 180);
  var toX = function (lon) { return (lon - LON0) * KX; };
  var toZ = function (lat) { return (LAT0 - lat) * K; };

  /* 지형을 만드는 산줄기 — [위도, 경도] + 높이·폭(장면 단위) */
  var RIDGES = [
    { p: [[22.55, 103.55], [22.20, 103.85], [21.85, 104.20], [21.55, 104.60]], h: 2.34, w: 1.55 },  /* 호앙리엔선 */
    { p: [[23.05, 105.05], [22.65, 105.25], [22.20, 105.35]], h: 1.62, w: 1.45 },                    /* 하장 고원 */
    { p: [[21.40, 104.60], [21.10, 105.10], [20.75, 105.55]], h: 1.14, w: 1.30 },                     /* 바비·북부 산지 */
    { p: [[19.10, 104.60], [18.50, 105.10], [18.00, 105.55], [17.55, 105.95]], h: 1.02, w: 1.35 },    /* 라오스 접경 */
    { p: [[17.30, 106.10], [16.80, 106.55], [16.20, 107.20], [15.80, 107.55]], h: 1.26, w: 1.30 },    /* 쯔엉선 북 */
    { p: [[15.40, 107.75], [15.05, 108.00], [14.60, 108.15], [14.10, 108.30]], h: 1.86, w: 1.40 },    /* 응옥린·중부 고원 */
    { p: [[13.70, 108.05], [13.10, 108.25], [12.50, 108.45], [12.00, 108.40]], h: 1.44, w: 1.35 },    /* 꼰뚬·닥락 */
    { p: [[12.10, 108.30], [11.80, 108.20], [11.55, 108.05]], h: 1.14, w: 1.05 },                     /* 다랏 고원 */
    { p: [[11.85, 106.95], [11.50, 106.60], [11.20, 106.20]], h: 0.50, w: 1.20 },                     /* 남동부 */
    { p: [[21.95, 103.30], [21.65, 103.05], [21.35, 102.85]], h: 1.32, w: 1.25 }                      /* 서북 산지 */
  ];
  /* 이름난 봉우리 — 지도에 또렷한 점처럼 솟습니다 */
  var PEAKS = [
    [22.303, 103.775, 1.75, 0.80],   /* 판시판 3,143m */
    [22.50, 103.60, 1.27, 0.72],     /* 푸시룽 */
    [21.65, 104.05, 1.15, 0.72],     /* 따리아 */
    [21.07, 105.36, 0.87, 0.65],     /* 바비 */
    [20.10, 105.10, 0.75, 0.62],     /* 뿌루아 */
    [18.80, 105.20, 0.87, 0.70],     /* 푸싸이라이 */
    [17.55, 106.05, 0.70, 0.62],     /* 라오스 접경 카르스트 */
    [16.19, 107.85, 0.94, 0.66],     /* 바마 */
    [15.06, 107.99, 1.27, 0.72],     /* 응옥린 2,598m */
    [14.65, 108.15, 1.03, 0.68],     /* 응옥판 */
    [12.75, 108.35, 0.87, 0.66],     /* 쭈양신 */
    [12.03, 108.44, 0.80, 0.62],     /* 랑비앙 */
    [11.37, 106.17, 0.51, 0.52]      /* 바덴 */
  ];

  /* 판시판 — 베트남에서 가장 높은 산 (3,143m) */
  var FANSIPAN = { lat: 22.3033, lon: 103.7753, h: 2.15, w: 1.32 };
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
    cam: { theta: -0.56, phi: 0.88, radius: 82, tx: 2.6, ty: 1.3, tz: 3.0 },
    anim: null, used: false, intro: true, t: 0, lastFrame: 0
  };
  /* HOME 은 지형을 만든 뒤 실제 해안선에 맞춰 다시 계산합니다(computeHome) */
  var HOME = { theta: -0.56, phi: 0.88, radius: 82, tx: 2.6, ty: 1.3, tz: 3.0 };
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
  var PIN_H = 1.95; /* 핀 기둥 높이 */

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
    var geo = {}, i;
    for (i = 0; i < VIETNAM_GEO.length; i++) geo[VIETNAM_GEO[i].id] = VIETNAM_GEO[i];
    for (i = 0; i < VIETNAM_GEO.length; i++) addRing(VIETNAM_GEO[i], 4, undefined, true);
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
    HOME.ty = 0.35;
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
    HOME.radius = need * 0.90;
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
      sc.left = -32; sc.right = 32; sc.top = 42; sc.bottom = -42; sc.near = 1; sc.far = 170;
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
        uCenter: { value: new THREE.Vector2(0.0, 1.0) }, uR: { value: 118.0 }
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
    sea.position.set(0.0, -1.15, 1.0);
    world.ground.add(sea);
    world.sea = sea;

    /* 물 위에 드리우는 땅 그림자 */
    var shTex = softTex('rgba(60,80,120,0.55)', 'rgba(60,80,120,0)');
    var sh = new THREE.Mesh(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({ map: shTex, transparent: true, depthWrite: false, opacity: 0.5 })
    );
    sh.rotation.x = -Math.PI / 2;
    sh.position.set(1.4, -1.12, 3.0);
    sh.scale.set(26, 40, 1);
    world.ground.add(sh);
    world.islandShadow = sh;

    /* 땅 아래 옅은 빛 — 떠 있는 느낌 */
    var glowTex = softTex('rgba(180,225,255,0.55)', 'rgba(180,225,255,0)');
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, opacity: 0.2, blending: THREE.AdditiveBlending }));
    sp.scale.set(62, 62, 1);
    sp.position.set(0.0, -1.1, 1.0);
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

  /* 판시판 — 뾰족한 산등성이 하나 */
  function fansipanHeight(x, z) {
    var dx = x - toX(FANSIPAN.lon), dz = z - toZ(FANSIPAN.lat);
    var d = Math.sqrt(dx * dx + dz * dz);
    var h = FANSIPAN.h * Math.exp(-(d * d) / (FANSIPAN.w * FANSIPAN.w) * 1.35);
    h -= 0.12 * Math.exp(-(d * d) / 0.10);            /* 정상의 낮은 봉우리 */
    return Math.max(0, h);
  }
  function vietnamHeight(x, z) { return ridgeHeight(x, z) + fansipanHeight(x, z); }

  /* 고도 → 색 — 해안 모래 · 평야 · 구릉 · 산 · 바위 · 눈, 경사면은 바위빛 */
  var BAND = [
    [0.08, 0xE8DDBE], [0.30, 0xCFD6A2], [0.60, 0xBDCB8A], [1.05, 0xA9C079],
    [1.55, 0x96B26D], [2.05, 0x88A362], [2.55, 0x7E9657], [3.00, 0x868F5C],
    [3.35, 0x9E9384], [3.70, 0xC4BCAE], [3.95, 0xE8E4DB]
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
        var snapR = 0.62 * cellW;
        var h, vx = x, vz = z;
        if (d < snapR) {
          h = 0.05; inside = true;
          vx = dist.nx; vz = dist.nz;
        } else if (inside) {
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
    if (typeof VIETNAM_GEO === 'undefined') return;
    var geo = {}, i;
    for (i = 0; i < VIETNAM_GEO.length; i++) geo[VIETNAM_GEO[i].id] = VIETNAM_GEO[i];

    /* 본토 — 한 덩어리로 길게 뻗은 S 자 */
    var LEVELS = [0.20, 0.40, 0.62, 0.88, 1.18, 1.52, 1.90, 2.30, 2.72, 3.15];
    world.terrains = [];
    if (geo.main) {
      var ring = ringPts(geo.main);
      var lons = [], lats = [];
      for (i = 0; i < geo.main.pts.length; i++) { lons.push(geo.main.pts[i][0]); lats.push(geo.main.pts[i][1]); }
      var bb = [Math.min.apply(null, lons), Math.max.apply(null, lons), Math.min.apply(null, lats), Math.max.apply(null, lats)];
      var dist = distanceFn(ring);
      var t = buildTerrain(ring, dist, bb, narrow() ? 132 : 186, narrow() ? 262 : 368,
        function (x, z) { return vietnamHeight(x, z); });
      world.terrains.push(t);
      world.main = t;
      buildContours(t, LEVELS);
      var out = offsetRing(ring, 0.05);
      buildSkirt(out, 0.085, -1.55);
      coastLine(out, 0.12, 0xFFFBEE, 0.9);
      buildFoam(ring);
    }

    /* 큰 섬 — 푸꾸옥 · 깟바 · 꼰다오 · 혼째 · 하롱 */
    var isl = ['phuquoc', 'catba', 'condao', 'hontre', 'halong'];
    for (i = 0; i < isl.length; i++) {
      if (!geo[isl[i]]) continue;
      var p = ringPts(geo[isl[i]]);
      var lift = isl[i] === 'phuquoc' ? 0.105 : 0.09;
      buildIslet(p, lift);
      var po = offsetRing(p, 0.045);
      buildSkirt(po, lift, -1.5);
      coastLine(po, 0.12, 0xFFFBEE, 0.8);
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
  function tree(b, x, z, s, hex) {
    put(b, G.cyl(0.022 * s, 0.032 * s, 0.24 * s, 5), 0x8A6A4C, x, 0.15 * s, z);
    put(b, G.ico(0.16 * s, 1), hex || 0x86B478, x, 0.40 * s, z, 0, 0, 0, [1, 0.85, 1]);
    put(b, G.ico(0.10 * s, 1), 0x9ECB84, x + 0.05 * s, 0.50 * s, z + 0.04 * s, 0, 0, 0, [1, 0.8, 1]);
  }

  var MODELS = {
    /* 남산 · N서울타워 · 경복궁 */
    tower: function (b, L) {
      put(b, G.cyl(0.70, 0.74, 0.05, 16), 0xDCE4B4, 0, 0.025, 0);
      /* 남산 둔덕 */
      put(b, G.cone(0.70, 0.38, 12), 0xC8DCA4, 0, 0.23, -0.04);
      put(b, G.cone(0.52, 0.22, 10), 0xBACF96, 0, 0.50, -0.04);
      /* 경복궁 — 기단 · 전각 · 처마 · 용마루 */
      put(b, G.box(0.74, 0.05, 0.48), 0xE9DDC4, 0, 0.43, 0.20);
      put(b, G.box(0.52, 0.16, 0.32), 0xF6EBD5, 0, 0.54, 0.20);
      put(b, G.box(0.64, 0.04, 0.42), 0x827868, 0, 0.64, 0.20);
      put(b, G.cone(0.42, 0.16, 4), 0x5B544C, 0, 0.75, 0.20, 0, Math.PI / 4, 0, [1, 1, 0.66]);
      put(b, G.box(0.34, 0.03, 0.04), 0x474139, 0, 0.81, 0.20);
      put(b, G.box(0.11, 0.09, 0.03), 0xB25B3E, -0.14, 0.55, 0.36);
      put(b, G.box(0.11, 0.09, 0.03), 0xB25B3E, 0.14, 0.55, 0.36);
      /* 궁담 */
      put(b, G.box(0.72, 0.10, 0.04), 0xE6D9BE, 0, 0.47, -0.12);
      put(b, G.box(0.76, 0.03, 0.07), 0x6B6459, 0, 0.54, -0.12);
      /* N서울타워 */
      put(b, G.cyl(0.15, 0.21, 0.38, 12), 0xF2EDE6, 0, 1.04, -0.22);
      put(b, G.cyl(0.08, 0.11, 0.86, 12), 0xEDE6DC, 0, 1.60, -0.22);
      put(b, G.cyl(0.26, 0.21, 0.14, 16), 0xE7E2F0, 0, 2.08, -0.22);
      put(b, G.cyl(0.19, 0.23, 0.09, 16), 0xDCD6E8, 0, 2.20, -0.22);
      put(b, G.cyl(0.10, 0.14, 0.16, 12), 0xD5CEE4, 0, 2.33, -0.22);
      put(b, G.cyl(0.022, 0.032, 0.50, 6), 0xC9C2D2, 0, 2.66, -0.22);
      put(b, G.sph(0.045, 6, 6), 0xE8604C, 0, 2.93, -0.22);
      /* 남산 숲 */
      tree(b, -0.62, 0.46, 1.0, 0x7FAF6C); tree(b, 0.66, 0.62, 0.86, 0x8CBB74);
      tree(b, -0.82, -0.34, 0.78, 0x7AA867); tree(b, 0.78, -0.10, 0.72, 0x86B478);
      tree(b, 0.30, 0.60, 0.66, 0x93C07C);
      L.push([0, 2.10, -0.22, 0xFFE6B0, 1.7]);
      L.push([0, 2.95, -0.22, 0xFF6B54, 0.85]);
      L.push([0, 0.70, 0.20, 0xFFD49A, 1.0]);
    },

    /* 광안대교 · 해운대 */
    bridge: function (b, L) {
      /* 다리 본체 — 낮게 깔린 해안 고가교 */
      put(b, G.box(1.70, 0.07, 0.26), 0xF8F4EC, 0, 0.72, 0);
      put(b, G.box(1.70, 0.03, 0.32), 0xDCE9F4, 0, 0.67, 0);
      /* 주탑 두 기 */
      put(b, G.box(0.065, 0.96, 0.065), 0xFDFAF3, -0.40, 0.48, 0);
      put(b, G.box(0.065, 0.96, 0.065), 0xFDFAF3, 0.40, 0.48, 0);
      put(b, G.box(0.085, 0.05, 0.085), 0xFFD7A8, -0.40, 0.98, 0);
      put(b, G.box(0.085, 0.05, 0.085), 0xFFD7A8, 0.40, 0.98, 0);
      /* 케이블 */
      for (var i = 0; i < 6; i++) {
        var fx = -0.78 + i * 0.31;
        var hh = 0.10 + 0.24 * (1 - Math.abs(fx) / 0.86);
        put(b, G.box(0.011, hh, 0.011), 0xF0EAF4, fx, 0.78 + hh / 2, 0, 0, 0, 0.05);
      }
      /* 다리 기둥 */
      for (var pi = 0; pi < 3; pi++) {
        put(b, G.box(0.045, 0.66, 0.045), 0xE6ECF2, -0.66 + pi * 0.66, 0.33, 0);
      }
      /* 난간 불빛 */
      for (var k = 0; k < 7; k++) {
        L.push([-0.76 + k * 0.25, 0.76, 0, k % 2 ? 0xBFF2FF : 0xFFE2B4, 0.34]);
      }
      /* 해운대 — 작은 빌딩과 파라솔 */
      put(b, G.box(0.15, 0.50, 0.15), 0xE7E4F0, 1.00, 0.25, -0.30);
      put(b, G.box(0.02, 0.22, 0.02), 0x8A6A4C, 1.16, 0.11, 0.36);
      put(b, G.cone(0.16, 0.11, 8), 0xF08C6A, 1.16, 0.26, 0.36);
      L.push([1.00, 0.30, -0.30, 0xFFC98A, 0.6]);
    },

    /* 한라산 · 돌하르방 · 귤나무 */
    hallasan: function (b, L) {
      put(b, G.cyl(0.74, 0.78, 0.05, 18), 0xE4ECC0, 0, 0.025, 0);
      /* 돌하르방 */
      put(b, G.cyl(0.17, 0.22, 0.40, 12), 0x9E9CA4, 0.10, 0.28, 0.30);
      put(b, G.sph(0.17, 12, 10), 0xA6A4AB, 0.10, 0.60, 0.30);
      put(b, G.cone(0.22, 0.10, 12), 0x6F6C74, 0.10, 0.72, 0.30);
      put(b, G.sph(0.028, 6, 6), 0x413E48, 0.04, 0.63, 0.44);
      put(b, G.sph(0.028, 6, 6), 0x413E48, 0.16, 0.63, 0.44);
      put(b, G.box(0.05, 0.10, 0.05), 0x8E8C94, 0.10, 0.38, 0.44);
      /* 귤나무 */
      var trees = [[0.46, -0.24], [0.26, -0.44], [0.54, 0.06], [-0.42, 0.30]];
      for (var i = 0; i < trees.length; i++) {
        var tx = trees[i][0], tz = trees[i][1];
        put(b, G.cyl(0.03, 0.04, 0.30, 6), 0x9A7B5A, tx, 0.15, tz);
        put(b, G.ico(0.23, 1), 0x8FBF7A, tx, 0.42, tz, 0, 0, 0, [1, 0.75, 1]);
        put(b, G.sph(0.05, 6, 6), 0xF29A44, tx + 0.12, 0.46, tz + 0.09);
        put(b, G.sph(0.045, 6, 6), 0xF29A44, tx - 0.10, 0.40, tz - 0.11);
        put(b, G.sph(0.04, 6, 6), 0xF7A94F, tx + 0.02, 0.52, tz - 0.06);
      }
      /* 돌담 */
      put(b, G.tor(0.62, 0.035, 5, 22), 0xB8AD9C, 0, 0.05, 0, Math.PI / 2, 0, 0);
      L.push([0.10, 0.66, 0.44, 0xFFB25C, 0.7]);
      L.push([-0.30, 0.62, -0.20, 0xFFD08A, 0.5]);
    },

    /* 첨성대 · 불국사 */
    cheomseongdae: function (b, L) {
      put(b, G.box(0.90, 0.09, 0.90), 0xD9D2C4, 0, 0.05, 0);
      /* 첨성대 — 27단의 결을 띠로 */
      put(b, G.cyl(0.26, 0.28, 0.07, 14), 0xCFC6B6, 0, 0.13, 0);
      var bands = [[0.24, 0.16], [0.23, 0.16], [0.22, 0.16], [0.21, 0.16], [0.20, 0.16], [0.19, 0.16]];
      var yb = 0.17;
      for (var i = 0; i < bands.length; i++) {
        put(b, G.cyl(bands[i][0], bands[i][0] + 0.01, bands[i][1] - 0.02, 14), i % 2 ? 0xDED6C7 : 0xD3CABA, 0, yb + bands[i][1] / 2, 0);
        yb += bands[i][1];
      }
      put(b, G.box(0.44, 0.09, 0.44), 0xD5CCBC, 0, yb + 0.03, 0);
      put(b, G.cone(0.32, 0.13, 4), 0xC9BFAF, 0, yb + 0.13, 0, 0, Math.PI / 4, 0);
      put(b, G.box(0.20, 0.03, 0.05), 0x8A8270, 0, yb - 0.28, 0.21);
      /* 불국사 다보탑 느낌의 석탑 */
      put(b, G.box(0.42, 0.08, 0.42), 0xD6CEBE, 0.72, 0.09, -0.34);
      put(b, G.cyl(0.12, 0.15, 0.24, 8), 0xDCD4C4, 0.72, 0.25, -0.34);
      put(b, G.box(0.26, 0.04, 0.26), 0xCFC6B5, 0.72, 0.39, -0.34);
      put(b, G.cyl(0.07, 0.09, 0.22, 8), 0xD8D0C0, 0.72, 0.52, -0.34);
      put(b, G.cone(0.10, 0.16, 6), 0xC8BFAE, 0.72, 0.70, -0.34);
      put(b, G.sph(0.035, 6, 6), 0xB8AE9C, 0.72, 0.80, -0.34);
      /* 소나무 · 돌담 */
      tree(b, -0.66, 0.44, 1.05, 0x7AA867);
      tree(b, -0.52, -0.54, 0.86, 0x86B478);
      tree(b, 0.50, 0.50, 0.72, 0x93C07C);
      put(b, G.tor(0.66, 0.04, 5, 20), 0xB3A894, 0, 0.06, 0, Math.PI / 2, 0, 0);
      L.push([0.72, 0.40, -0.34, 0xFFD9A2, 0.55]);
      L.push([0, 0.60, 0.20, 0xFFCE92, 0.55]);
    },

    /* 경포대 · 커피 · 소나무 */
    lighthouse: function (b, L) {
      put(b, G.cyl(0.70, 0.74, 0.05, 20), 0xE2ECF6, 0, 0.025, 0);
      /* 등대 */
      put(b, G.cyl(0.20, 0.30, 0.22, 14), 0xF3EEE6, -0.06, 0.15, 0.02);
      put(b, G.cyl(0.13, 0.21, 1.10, 14), 0xFBF7F0, -0.06, 0.80, 0.02);
      put(b, G.cyl(0.155, 0.165, 0.17, 14), 0xE8604C, -0.06, 0.96, 0.02);
      put(b, G.cyl(0.145, 0.145, 0.18, 12), 0xFFF3C9, -0.06, 1.46, 0.02);
      put(b, G.cone(0.21, 0.20, 12), 0xE8604C, -0.06, 1.65, 0.02);
      put(b, G.cyl(0.165, 0.165, 0.02, 14), 0xD9D3E0, -0.06, 1.39, 0.02);
      put(b, G.box(0.03, 0.03, 0.03), 0xE8604C, -0.06, 1.78, 0.02);
      /* 경포대 — 기둥 위 누각 */
      put(b, G.box(0.56, 0.06, 0.40), 0xE3D3B4, 0.58, 0.09, -0.26);
      for (var c = 0; c < 4; c++) {
        put(b, G.box(0.045, 0.26, 0.045), 0x8A5B44, 0.38 + (c % 2) * 0.40, 0.25, -0.42 + Math.floor(c / 2) * 0.30);
      }
      put(b, G.box(0.50, 0.04, 0.34), 0xD9C8A6, 0.58, 0.40, -0.26);
      put(b, G.cone(0.40, 0.20, 4), 0x4E4A48, 0.58, 0.53, -0.26, 0, Math.PI / 4, 0, [1, 1, 0.74]);
      put(b, G.box(0.30, 0.03, 0.04), 0x3C3936, 0.58, 0.60, -0.26);
      /* 커피 한 잔 + 김이 */
      put(b, G.cyl(0.17, 0.20, 0.03, 14), 0xF3EFE8, 0.50, 0.05, 0.36);
      put(b, G.cyl(0.12, 0.14, 0.17, 14), 0xFFFFFF, 0.50, 0.14, 0.36);
      put(b, G.tor(0.07, 0.02, 5, 12), 0xFFFFFF, 0.66, 0.16, 0.36, 0, 0, Math.PI / 2);
      put(b, G.cyl(0.10, 0.10, 0.01, 12), 0x8A5B3A, 0.50, 0.225, 0.36);
      put(b, G.sph(0.035, 6, 6), 0xF3EFE8, 0.53, 0.30, 0.40);
      put(b, G.sph(0.03, 6, 6), 0xF3EFE8, 0.49, 0.36, 0.33);
      /* 소나무 숲 */
      put(b, G.cyl(0.03, 0.045, 0.40, 6), 0x8A6A4C, -0.62, 0.21, 0.42);
      put(b, G.cone(0.28, 0.60, 7), 0x6F9E76, -0.62, 0.70, 0.42);
      put(b, G.cone(0.22, 0.44, 7), 0x7BA882, -0.62, 0.98, 0.42);
      put(b, G.cyl(0.025, 0.04, 0.30, 6), 0x8A6A4C, -0.78, 0.16, -0.16);
      put(b, G.cone(0.23, 0.48, 7), 0x7BA882, -0.78, 0.56, -0.16);
      put(b, G.cyl(0.022, 0.035, 0.26, 6), 0x8A6A4C, 0.28, 0.14, 0.62);
      put(b, G.cone(0.19, 0.40, 7), 0x86B478, 0.28, 0.47, 0.62);
      L.push([-0.06, 1.48, 0.02, 0xFFF0BE, 1.5]);
      L.push([0.50, 0.24, 0.36, 0xFFCE92, 0.6]);
      L.push([0.58, 0.46, -0.26, 0xFFD9A2, 0.8]);
    },

    /* 전주 한옥 대문 · 비빔밥 */
    hanok: function (b, L) {
      put(b, G.cyl(0.94, 0.96, 0.06, 18), 0xEBDCBC, 0, 0.03, 0);
      put(b, G.box(1.52, 0.08, 0.96), 0xD8CBB2, 0, 0.07, 0);
      /* 행랑채 담 */
      put(b, G.box(1.30, 0.44, 0.10), 0xF3E6CC, 0, 0.33, -0.30);
      put(b, G.box(1.36, 0.06, 0.16), 0x6A6057, 0, 0.57, -0.30);
      put(b, G.box(1.20, 0.03, 0.05), 0x9A8B74, 0, 0.14, -0.24);
      /* 대문 기둥 · 문짝 */
      put(b, G.box(0.11, 0.56, 0.11), 0x8A5B44, -0.34, 0.37, 0.22);
      put(b, G.box(0.11, 0.56, 0.11), 0x8A5B44, 0.34, 0.37, 0.22);
      put(b, G.box(0.30, 0.40, 0.05), 0x7E4A34, -0.16, 0.34, 0.22);
      put(b, G.box(0.30, 0.40, 0.05), 0x7E4A34, 0.16, 0.34, 0.22);
      put(b, G.sph(0.035, 6, 6), 0xD9C06A, 0, 0.34, 0.25);
      /* 팔작지붕 두 겹 */
      put(b, G.box(0.96, 0.05, 0.66), 0x5A5550, 0, 0.68, 0.0);
      put(b, G.cone(0.86, 0.36, 4), 0x6E645B, 0, 0.86, 0.0, 0, Math.PI / 4, 0, [1, 1, 0.70]);
      put(b, G.box(0.70, 0.05, 0.09), 0x574F48, 0, 1.02, 0.0);
      put(b, G.box(0.10, 0.10, 0.14), 0xA8563C, -0.72, 0.66, 0.30);
      put(b, G.box(0.10, 0.10, 0.14), 0xA8563C, 0.72, 0.66, 0.30);
      /* 청사초롱 */
      put(b, G.cyl(0.055, 0.06, 0.14, 8), 0xE05A46, -0.52, 0.48, 0.30);
      put(b, G.cyl(0.055, 0.06, 0.14, 8), 0xE05A46, 0.52, 0.48, 0.30);
      /* 비빔밥 한 그릇 */
      put(b, G.cyl(0.24, 0.15, 0.15, 16), 0xFFFDF7, 0.66, 0.15, 0.52);
      put(b, G.cyl(0.19, 0.14, 0.05, 16), 0xF0E4C8, 0.66, 0.22, 0.52);
      put(b, G.sph(0.055, 6, 6), 0xD9663F, 0.60, 0.24, 0.52);
      put(b, G.sph(0.05, 6, 6), 0x7FA84E, 0.70, 0.24, 0.48);
      put(b, G.sph(0.045, 6, 6), 0xE8C25A, 0.67, 0.24, 0.58);
      put(b, G.sph(0.035, 6, 6), 0x8A5B3A, 0.73, 0.23, 0.55);
      /* 나무 */
      tree(b, -0.72, 0.48, 0.86, 0x86B478);
      tree(b, 0.86, -0.04, 0.7, 0x93C07C);
      L.push([-0.52, 0.48, 0.30, 0xFF8C62, 0.85]);
      L.push([0.52, 0.48, 0.30, 0xFF8C62, 0.85]);
      L.push([0, 0.34, 0.24, 0xFFD9A2, 0.7]);
    },

    /* 여수 거북선 · 돌산대교 */
    turtle: function (b, L) {
      /* 거북선 */
      put(b, G.box(1.06, 0.20, 0.40), 0x8E7760, 0, 0.16, 0.10);
      put(b, G.cone(0.20, 0.30, 6), 0x6E5B4A, 0.66, 0.18, 0.10, 0, 0, -Math.PI / 2);
      put(b, G.sph(0.35, 12, 10), 0x9E8A72, 0, 0.30, 0.10, 0, 0, 0, [1.42, 0.72, 0.9]);
      put(b, G.box(1.04, 0.03, 0.04), 0x8C7A63, 0, 0.42, 0.10);
      /* 용머리 */
      put(b, G.cone(0.12, 0.28, 7), 0x8A7256, 0.56, 0.44, 0.10, Math.PI / 2.6, 0, 0);
      put(b, G.sph(0.045, 6, 6), 0xE8C25A, 0.70, 0.52, 0.10);
      /* 돛 · 깃발 */
      put(b, G.cyl(0.022, 0.022, 0.88, 6), 0x6B5844, -0.12, 0.72, 0.10);
      put(b, G.box(0.02, 0.44, 0.48), 0xF6EFE4, -0.12, 0.80, 0.10);
      put(b, G.box(0.02, 0.10, 0.20), 0xE05A46, -0.12, 1.10, 0.30);
      /* 노 */
      for (var i = 0; i < 3; i++) {
        put(b, G.box(0.54, 0.02, 0.02), 0x6B5844, -0.22 + i * 0.13, 0.13, 0.30, 0, 0.4, 0.12);
        put(b, G.box(0.54, 0.02, 0.02), 0x6B5844, -0.22 + i * 0.13, 0.13, -0.10, 0, -0.4, 0.12);
      }
      /* 돌산대교 — 케이블 한 줄 */
      put(b, G.box(1.10, 0.04, 0.10), 0xF7F3EC, -0.10, 0.52, -0.62, 0, 0.12, 0);
      put(b, G.box(0.05, 0.82, 0.05), 0xFBF7F0, -0.60, 0.44, -0.62);
      put(b, G.box(0.05, 0.82, 0.05), 0xFBF7F0, 0.40, 0.44, -0.62);
      for (var c = 0; c < 5; c++) {
        put(b, G.box(0.010, 0.40, 0.010), 0xEDE7F2, -0.44 + c * 0.20, 0.70, -0.62);
      }
      /* 케이블카 한 칸 */
      put(b, G.box(0.004, 0.55, 0.004), 0x9AA0B0, 0.05, 0.90, -0.62, 0, 0, 0.5);
      put(b, G.box(0.10, 0.10, 0.08), 0xF0A94C, -0.06, 1.00, -0.62);
      L.push([-0.06, 1.00, -0.62, 0xFFD07A, 0.8]);
      L.push([-0.12, 1.02, 0.10, 0xFFF0C2, 0.8]);
      L.push([0.56, 0.52, 0.10, 0xFF6B54, 0.5]);
    },

    /* 설악산 울산바위 */
    seorak: function (b, L) {
      put(b, G.cyl(0.94, 0.98, 0.06, 18), 0xE9E7DC, 0, 0.03, 0);
      /* 울산바위 — 뾰족한 바위 기둥들 */
      put(b, G.cone(0.58, 1.95, 7), 0xB9B2C4, -0.04, 0.98, 0);
      put(b, G.cone(0.44, 1.52, 7), 0xC2BBCB, 0.64, 0.76, 0.14);
      put(b, G.cone(0.38, 1.20, 7), 0xB4ADBF, -0.62, 0.60, -0.10);
      put(b, G.cone(0.30, 0.86, 6), 0xC8C1D2, 0.34, 0.44, -0.52);
      /* 눈 */
      put(b, G.cone(0.21, 0.38, 7), 0xFFFBF6, -0.04, 1.76, 0);
      put(b, G.cone(0.16, 0.30, 7), 0xFFFBF6, 0.64, 1.39, 0.14);
      put(b, G.cone(0.13, 0.24, 7), 0xFFFBF6, -0.62, 1.09, -0.10);
      /* 숲 */
      tree(b, 0.80, 0.52, 0.9, 0x6F9E76);
      tree(b, -0.82, 0.44, 0.8, 0x7AA867);
      tree(b, 0.44, 0.72, 0.66, 0x86B478);
      tree(b, -0.36, 0.70, 0.6, 0x93C07C);
      /* 등산로 표지 */
      put(b, G.cyl(0.02, 0.02, 0.26, 5), 0x8A6A4C, 0.86, 0.13, -0.20);
      put(b, G.box(0.14, 0.06, 0.02), 0xE05A46, 0.86, 0.26, -0.20);
      L.push([0.86, 0.27, -0.20, 0xFF7B62, 0.5]);
    },

    /* 담양 죽녹원 */
    bamboo: function (b, L) {
      put(b, G.cyl(0.92, 0.94, 0.06, 18), 0xDFEBC8, 0, 0.03, 0);
      /* 흙길 */
      put(b, G.cyl(0.44, 0.48, 0.03, 16), 0xCBBE9A, 0, 0.06, 0.10);
      var stalks = [
        [-0.52, 0.26, 1.62], [-0.20, -0.34, 1.86], [0.18, 0.34, 1.50],
        [0.46, -0.16, 1.72], [0.04, -0.04, 1.95], [-0.36, 0.56, 1.38],
        [0.34, 0.56, 1.32], [-0.06, 0.62, 1.55], [0.62, 0.30, 1.44],
        [-0.66, -0.10, 1.30], [0.10, 0.14, 1.70]
      ];
      for (var i = 0; i < stalks.length; i++) {
        var s = stalks[i];
        put(b, G.cyl(0.030, 0.040, s[2], 6), i % 2 ? 0x8FBE6C : 0x7FAF63, s[0], s[2] / 2 + 0.05, s[1], 0.03 * (i - 5), 0, 0.03 * (i % 3));
        /* 마디 */
        put(b, G.cyl(0.036, 0.036, 0.012, 6), 0xA8C980, s[0], s[2] * 0.55, s[1]);
        put(b, G.cyl(0.036, 0.036, 0.012, 6), 0xA8C980, s[0], s[2] * 0.78, s[1]);
        /* 잎 */
        put(b, G.ico(0.24, 1), 0xA9CE7C, s[0] + 0.02 * i, s[2] * 0.94 + 0.08, s[1], 0, 0.4 * i, 0, [1.2, 0.42, 1.2]);
        put(b, G.ico(0.18, 1), 0xBCDB8E, s[0] - 0.06, s[2] * 0.84, s[1] + 0.06, 0, 0, 0, [1.1, 0.4, 1.1]);
      }
      /* 대숲 사이 길 안내 */
      put(b, G.cyl(0.02, 0.02, 0.30, 5), 0x8A6A4C, 0.72, 0.15, 0.56);
      put(b, G.box(0.13, 0.05, 0.02), 0x6E9E5A, 0.72, 0.29, 0.56);
      put(b, G.tor(0.54, 0.04, 5, 16), 0x9BC47E, 0, 0.06, 0.10, Math.PI / 2, 0, 0);
      L.push([0.72, 0.30, 0.56, 0xFFE3A8, 0.5]);
      L.push([-0.30, 1.10, 0.40, 0xFFD08A, 0.45]);
    },

    /* 안성 농장 — 집 · 사일로 · 비닐하우스 · 포도밭 · 남사당 */
    farm: function (b, L) {
      put(b, G.cyl(0.96, 1.00, 0.06, 20), 0xE6EFC6, 0, 0.03, 0);
      /* 농가 */
      put(b, G.box(0.64, 0.40, 0.48), 0xF7EEDA, -0.30, 0.26, -0.14);
      put(b, G.cone(0.60, 0.34, 4), 0xC4553C, -0.30, 0.62, -0.14, 0, Math.PI / 4, 0, [1, 1, 0.82]);
      put(b, G.box(0.12, 0.20, 0.02), 0x8A5B44, -0.30, 0.16, 0.11);
      put(b, G.box(0.08, 0.08, 0.02), 0xBFE4F2, -0.46, 0.32, 0.11);
      put(b, G.box(0.08, 0.08, 0.02), 0xBFE4F2, -0.10, 0.32, 0.11);
      /* 사일로 */
      put(b, G.cyl(0.11, 0.11, 0.54, 12), 0xE7E0D2, 0.46, 0.30, -0.30);
      put(b, G.cone(0.13, 0.16, 12), 0xB0A896, 0.46, 0.65, -0.30);
      put(b, G.cyl(0.112, 0.112, 0.02, 12), 0xC9BFAE, 0.46, 0.44, -0.30);
      /* 비닐하우스 두 동 */
      for (var h = 0; h < 2; h++) {
        var hx = -0.62 + h * 0.30;
        put(b, G.cyl(0.09, 0.09, 0.56, 10), 0xDCEBF2, hx, 0.16, 0.52, Math.PI / 2, 0, 0, [1, 1, 0.62]);
        put(b, G.cyl(0.092, 0.092, 0.02, 10), 0xF2FAFD, hx, 0.20, 0.24);
      }
      /* 포도밭 두 줄 */
      for (var r = 0; r < 2; r++) {
        for (var i = 0; i < 3; i++) {
          var x = 0.10 + i * 0.30, z = 0.16 + r * 0.24;
          put(b, G.cyl(0.016, 0.016, 0.24, 5), 0x8A7B5A, x, 0.14, z);
          put(b, G.sph(0.10, 7, 6), 0x7B5AA6, x, 0.32, z, 0, 0, 0, [1, 1.3, 1]);
          put(b, G.sph(0.035, 6, 6), 0x9A78C4, x + 0.05, 0.36, z + 0.04);
        }
      }
      /* 남사당 장터 천막 + 깃발 */
      put(b, G.cone(0.24, 0.22, 6), 0xF2E3C2, 0.62, 0.14, 0.52);
      put(b, G.cyl(0.02, 0.02, 0.34, 5), 0x8A6A4C, 0.86, 0.17, 0.62);
      put(b, G.box(0.03, 0.10, 0.14), 0xE05A46, 0.86, 0.32, 0.64);
      put(b, G.box(0.03, 0.08, 0.12), 0x4C8BC4, 0.86, 0.40, 0.64);
      /* 울타리 */
      for (var f = 0; f < 3; f++) {
        put(b, G.box(0.44, 0.04, 0.04), 0xD9C6A4, -0.60 + f * 0.46, 0.10, 0.80);
        put(b, G.box(0.04, 0.14, 0.04), 0xD9C6A4, -0.80 + f * 0.46, 0.08, 0.80);
      }
      tree(b, 0.82, 0.10, 0.7, 0x86B478);
      L.push([-0.44, 0.30, 0.12, 0xFFD08A, 0.75]);
      L.push([-0.08, 0.30, 0.12, 0xFFD08A, 0.75]);
      L.push([0.62, 0.15, 0.52, 0xFFC98A, 0.65]);
    },

    /* ───────────────────────── 베트남 5도시 ───────────────────────── */
    /* 하노이 — 호안끼엠 호수의 거북탑 · 성요셉 성당 · 36거리 */
    hanoi: function (b, L) {
      put(b, G.cyl(0.86, 0.90, 0.04, 20), 0xE8EEDC, 0, 0.02, 0);
      /* 호수 */
      put(b, G.cyl(0.46, 0.46, 0.03, 22), 0x9FC9DC, -0.10, 0.055, 0.06);
      put(b, G.cyl(0.05, 0.06, 0.10, 10), 0xE7E1D2, -0.10, 0.12, 0.06);
      /* 거북탑 — 세 층 탑신과 지붕 */
      put(b, G.cyl(0.085, 0.10, 0.16, 8), 0xEFE7D4, -0.10, 0.23, 0.06);
      put(b, G.cone(0.115, 0.07, 8), 0xB05B45, -0.10, 0.35, 0.06);
      put(b, G.cyl(0.060, 0.070, 0.10, 8), 0xF4EDDC, -0.10, 0.44, 0.06);
      put(b, G.cone(0.090, 0.07, 8), 0xB05B45, -0.10, 0.52, 0.06);
      put(b, G.cone(0.030, 0.10, 6), 0x8C4A38, -0.10, 0.60, 0.06);
      /* 다리 — 호수를 가로지르는 붉은 나무다리 */
      put(b, G.box(0.62, 0.014, 0.030), 0xC0705A, 0.10, 0.075, 0.06, 0, 0.22, 0);
      /* 성요셉 성당 — 회색 탑 두 기 */
      put(b, G.box(0.40, 0.26, 0.26), 0xCFC7BC, 0.06, 0.18, -0.42);
      put(b, G.box(0.16, 0.40, 0.16), 0xD8D1C6, -0.10, 0.25, -0.42);
      put(b, G.cone(0.13, 0.30, 4), 0x9E968B, -0.10, 0.60, -0.42, 0, Math.PI / 4, 0, [1, 1, 1]);
      put(b, G.box(0.14, 0.34, 0.14), 0xD8D1C6, 0.22, 0.22, -0.42);
      put(b, G.cone(0.11, 0.26, 4), 0x9E968B, 0.22, 0.52, -0.42, 0, Math.PI / 4, 0, [1, 1, 1]);
      /* 36거리 — 노란 벽 셔터하우스 */
      var cols = [0xE8C878, 0xE3BE6C, 0xD9B483];
      for (var i = 0; i < 3; i++) {
        var x = -0.62 + i * 0.24;
        put(b, G.box(0.19, 0.22, 0.34), cols[i], x, 0.15, 0.50);
        put(b, G.box(0.20, 0.03, 0.36), 0xB89C6A, x, 0.28, 0.50);
        put(b, G.box(0.07, 0.12, 0.02), 0x8A6B46, x, 0.11, 0.675);
      }
      tree(b, 0.54, 0.30, 0.7, 0x8CBB74);
      tree(b, -0.66, 0.10, 0.62, 0x7FB56E);
      L.push([-0.10, 0.40, 0.06, 0xFFD9A0, 0.75]);
      L.push([-0.10, 0.58, 0.06, 0xFFC070, 0.5]);
      L.push([-0.10, 0.62, -0.42, 0xFFE7C0, 0.55]);
      L.push([0.22, 0.54, -0.42, 0xFFE7C0, 0.55]);
      L.push([0.06, 0.20, -0.28, 0xFFF0C8, 0.5]);
    },

    /* 다낭 — 한강의 용다리 · 해변과 호이안 */
    danang: function (b, L) {
      put(b, G.cyl(0.88, 0.92, 0.04, 20), 0xE6EDDC, 0, 0.02, 0);
      /* 한강 */
      put(b, G.box(1.46, 0.03, 0.20), 0x9EC7DB, 0.02, 0.06, 0.02, 0, 0.10, 0);
      /* 용다리 — 노란 몸체와 아치 */
      put(b, G.box(1.10, 0.030, 0.075), 0xE8B84E, 0.02, 0.13, 0.02, 0, 0.10, 0);
      put(b, G.tor(0.42, 0.022, 4, 16), 0xF0C460, 0.02, 0.10, 0.02, 0, 0.10 + Math.PI / 2, 0, [1, 1, 1]);
      /* 용 머리 */
      put(b, G.box(0.16, 0.10, 0.12), 0xD9A63E, 0.56, 0.18, 0.05, 0, 0.10, 0.16);
      put(b, G.cone(0.05, 0.12, 5), 0xC99532, 0.64, 0.26, 0.05, 0, 0.10, -0.5);
      put(b, G.sph(0.022, 5, 5), 0xE8E0B0, 0.62, 0.22, 0.10);
      /* 교각 */
      for (var k = 0; k < 4; k++) {
        put(b, G.box(0.028, 0.10, 0.028), 0xE4DECE, -0.34 + k * 0.26, 0.075, 0.02);
      }
      /* 미케 해변 — 모래와 야자수 */
      put(b, G.box(0.70, 0.014, 0.20), 0xF7E7C2, -0.30, 0.075, 0.52);
      put(b, G.box(0.70, 0.010, 0.08), 0x8FD0DE, -0.30, 0.070, 0.66);
      for (var t = 0; t < 3; t++) {
        var px = -0.58 + t * 0.26;
        put(b, G.cyl(0.012, 0.018, 0.24, 5), 0xB08A62, px, 0.20, 0.50);
        put(b, G.cone(0.13, 0.08, 6), 0x7FB56E, px, 0.34, 0.50, 0, 0, 0, [1, 0.55, 1]);
      }
      /* 호이안 — 노란 셔터하우스와 홍등 */
      var cols = [0xE6B97A, 0xD9A96A, 0xE8C68C];
      for (var i = 0; i < 3; i++) {
        var x = 0.34 + i * 0.20;
        put(b, G.box(0.16, 0.16, 0.26), cols[i], x, 0.12, -0.24);
        put(b, G.cone(0.15, 0.07, 4), 0x9E5B44, x, 0.22, -0.24, 0, Math.PI / 4, 0, [1, 1, 0.8]);
        put(b, G.sph(0.028, 6, 5), 0xD6453A, x, 0.28, -0.10);
        L.push([x, 0.28, -0.10, 0xFF8A5A, 0.35]);
      }
      L.push([0.02, 0.20, 0.02, 0xFFE6A8, 0.9]);
      L.push([0.60, 0.26, 0.05, 0xFFC070, 0.6]);
    },

    /* 호치민 — 랜드마크 81 · 비텍스코 타워 · 벤탄시장 */
    hcmc: function (b, L) {
      put(b, G.cyl(0.90, 0.94, 0.04, 20), 0xE6EDDC, 0, 0.02, 0);
      /* 비텍스코 — 둥근 몸체, 비스듬한 헬리패드 */
      put(b, G.cyl(0.10, 0.13, 1.10, 14), 0xC6D8E4, -0.34, 0.58, 0.06);
      put(b, G.cyl(0.13, 0.15, 0.05, 14), 0xE6F0F6, -0.34, 1.16, 0.06);
      put(b, G.box(0.16, 0.018, 0.16), 0xAFC9DA, -0.34, 1.19, 0.06, 0, 0.3, 0.28);
      /* 랜드마크 81 — 위로 갈수록 가늘어지는 세 덩어리 */
      put(b, G.box(0.26, 0.44, 0.24), 0xD3E0EA, 0.20, 0.24, -0.10);
      put(b, G.box(0.21, 0.42, 0.20), 0xDCE8F0, 0.20, 0.66, -0.10);
      put(b, G.box(0.15, 0.44, 0.15), 0xE4EFF5, 0.20, 1.08, -0.10);
      put(b, G.box(0.08, 0.30, 0.08), 0xEDF6FA, 0.20, 1.45, -0.10);
      put(b, G.cyl(0.02, 0.02, 0.16, 5), 0xF2F8FB, 0.20, 1.66, -0.10);
      /* 사이공 강 */
      put(b, G.box(1.40, 0.024, 0.16), 0x9FC7DB, 0.02, 0.055, 0.52, 0, 0.06, 0);
      /* 벤탄시장 — 낮은 지붕 창고 */
      put(b, G.box(0.34, 0.16, 0.24), 0xE3D6BE, -0.52, 0.12, -0.40);
      put(b, G.box(0.36, 0.03, 0.26), 0xC9B896, -0.52, 0.21, -0.40);
      put(b, G.box(0.30, 0.06, 0.02), 0xEFE6D4, -0.52, 0.14, -0.28);
      /* 성당 — 두 첨탑 */
      put(b, G.box(0.30, 0.22, 0.20), 0xD8C9B4, 0.60, 0.16, -0.34);
      put(b, G.cone(0.07, 0.22, 4), 0xB8A78E, 0.54, 0.38, -0.34);
      put(b, G.cone(0.07, 0.22, 4), 0xB8A78E, 0.66, 0.38, -0.34);
      /* 가로수 */
      tree(b, 0.66, 0.34, 0.66, 0x86B478);
      tree(b, -0.70, 0.06, 0.6, 0x7FB56E);
      tree(b, -0.10, 0.30, 0.55, 0x8CBB74);
      L.push([0.20, 1.40, -0.10, 0xBFE8FF, 0.9]);
      L.push([0.20, 1.00, -0.10, 0xFFE0A8, 0.6]);
      L.push([-0.34, 1.14, 0.06, 0xBFE8FF, 0.6]);
      L.push([-0.34, 0.80, 0.06, 0xFFD9A0, 0.5]);
      L.push([-0.52, 0.16, -0.26, 0xFFC98A, 0.5]);
    },

    /* 나트랑 — 포나가르 참 탑 · 만과 섬 · 야자수 해변 */
    nhatrang: function (b, L) {
      put(b, G.cyl(0.88, 0.92, 0.04, 20), 0xE6EDDC, 0, 0.02, 0);
      /* 참 탑 세 기 — 붉은 벽돌과 층층 지붕 */
      var tx = [-0.46, -0.14, 0.18], th = [0.52, 0.40, 0.32], tr = [0.14, 0.115, 0.10];
      for (var i = 0; i < 3; i++) {
        put(b, G.box(tr[i] * 2.3, 0.06, tr[i] * 2.3), 0xC08A6E, tx[i], 0.09, -0.26);
        put(b, G.box(tr[i] * 1.8, th[i], tr[i] * 1.8), 0xB4674A, tx[i], 0.09 + th[i] / 2, -0.26);
        put(b, G.cone(tr[i] * 1.5, 0.20, 4), 0x9C5940, tx[i], 0.09 + th[i] + 0.10, -0.26, 0, Math.PI / 4, 0, [1, 1, 1]);
        put(b, G.sph(0.02, 5, 5), 0xD8B26A, tx[i], 0.09 + th[i] + 0.22, -0.26);
      }
      /* 만 — 잔잔한 물과 섬 하나 */
      put(b, G.box(1.44, 0.022, 0.44), 0x8FD0DE, 0.04, 0.055, 0.26, 0, 0, 0);
      put(b, G.ico(0.10, 0), 0x9CB98A, 0.42, 0.10, 0.30, 0, 0, 0, [1.6, 0.9, 1]);
      put(b, G.ico(0.07, 0), 0xA8C293, 0.12, 0.085, 0.40, 0, 0, 0, [1.4, 0.8, 1]);
      /* 어선 한 척 */
      put(b, G.box(0.13, 0.03, 0.05), 0xE8E2D2, -0.40, 0.075, 0.34);
      put(b, G.box(0.05, 0.06, 0.04), 0xC8DFE8, -0.40, 0.11, 0.34);
      /* 해변 — 야자수 */
      put(b, G.box(1.10, 0.012, 0.16), 0xF8EBCA, 0.02, 0.070, 0.56);
      for (var t = 0; t < 4; t++) {
        var px = -0.52 + t * 0.34;
        put(b, G.cyl(0.012, 0.018, 0.26, 5), 0xB08A62, px, 0.21, 0.52);
        put(b, G.cone(0.14, 0.09, 6), t % 2 ? 0x7FB56E : 0x8CBB74, px, 0.36, 0.52, 0, 0, 0, [1, 0.55, 1]);
      }
      L.push([-0.46, 0.50, -0.26, 0xFFD9A0, 0.6]);
      L.push([-0.14, 0.42, -0.26, 0xFFD9A0, 0.5]);
      L.push([0.18, 0.36, -0.26, 0xFFD9A0, 0.45]);
      L.push([-0.40, 0.14, 0.34, 0xFFC98A, 0.4]);
    },

    /* 푸꾸옥 — 혼톰 케이블카 · 백사장 · 야자수 */
    phuquoc: function (b, L) {
      put(b, G.cyl(0.80, 0.84, 0.04, 18), 0xE8EEDC, 0, 0.02, 0);
      /* 바다 */
      put(b, G.box(1.50, 0.020, 0.50), 0x86CDDC, 0.02, 0.05, 0.20, 0, 0, 0);
      /* 케이블카 — 두 다리와 줄, 그리고 캐빈 셋 */
      put(b, G.cyl(0.030, 0.044, 0.78, 6), 0xEFEADF, -0.58, 0.42, 0.02);
      put(b, G.cyl(0.030, 0.044, 0.78, 6), 0xEFEADF, 0.60, 0.42, 0.02);
      put(b, G.box(1.20, 0.010, 0.010), 0xDCD6C8, 0.01, 0.80, 0.02);
      for (var i = 0; i < 3; i++) {
        var cx = -0.32 + i * 0.32;
        put(b, G.box(0.095, 0.080, 0.080), i === 1 ? 0xF0A85E : 0xE8EDF2, cx, 0.70, 0.02);
        put(b, G.box(0.007, 0.05, 0.007), 0xB8B2A6, cx, 0.77, 0.02);
        L.push([cx, 0.70, 0.02, 0xFFE2B0, 0.4]);
      }
      /* 백사장 — 사오 비치 */
      put(b, G.box(0.86, 0.014, 0.22), 0xFBF0D6, -0.20, 0.075, 0.50);
      /* 야자수 */
      for (var t = 0; t < 3; t++) {
        var px = -0.48 + t * 0.28;
        put(b, G.cyl(0.013, 0.020, 0.28, 5), 0xB08A62, px, 0.22, 0.48);
        put(b, G.cone(0.15, 0.09, 6), 0x7FB56E, px, 0.38, 0.48, 0, 0, 0, [1, 0.55, 1]);
      }
      /* 야시장 천막 — 저녁 장터 */
      for (var k = 0; k < 3; k++) {
        var mx = 0.28 + k * 0.16;
        put(b, G.box(0.12, 0.008, 0.12), 0xE8B04C, mx, 0.16, -0.34, 0, 0.2, 0);
        put(b, G.box(0.006, 0.10, 0.006), 0xC8B89A, mx - 0.05, 0.11, -0.34);
        put(b, G.box(0.006, 0.10, 0.006), 0xC8B89A, mx + 0.05, 0.11, -0.34);
        L.push([mx, 0.15, -0.34, 0xFFC070, 0.45]);
      }
      L.push([-0.58, 0.82, 0.02, 0xFFE0A8, 0.5]);
      L.push([0.60, 0.82, 0.02, 0xFFE0A8, 0.5]);
    },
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
        mg.scale.setScalar((narrow() ? 1.95 : 2.30) * (p.ms || 1));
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
          lm.scale.set(ls, ls, 1);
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
  }

  /* 땅 높이 — 격자에서 바로 읽습니다 */
  function groundAt(x, z) {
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
  }

  /* ------------------------------------------------------------- 하늘·물 */
  function buildSky() {
    /* 구름 */
    var ct = cloudTex();
    world.clouds = [];
    var seeds = [[-56, 20, -34, 13], [44, 22, -52, 14], [58, 19, 40, 12], [-44, 23, 56, 13]];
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
      var spread = Math.random() < 0.45 ? 1.4 : 9;
      var lx = toX(pid.lon) + (Math.random() - 0.5) * spread;
      var lz = toZ(pid.lat) + (Math.random() - 0.5) * spread;
      addLight(lx, lz, spread < 2);
    }
    var lg = new THREE.BufferGeometry();
    lg.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
    lg.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
    world.cityMat = new THREE.PointsMaterial({
      size: 0.20, sizeAttenuation: true, vertexColors: true, transparent: true, opacity: 0,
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

  function homeTarget() {
    return {
      theta: HOME.theta, phi: HOME.phi,
      radius: HOME.radius * (narrow() ? 1.04 : 1.0),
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
    var rad = narrow() ? 38 : 34;
    var th = from.theta, ph = narrow() ? 0.80 : 0.76;
    var sx = Math.sin(th), cx = Math.cos(th), sp = Math.sin(ph), cp = Math.cos(ph);
    var tx = x, ty = groundAt(x, z) + 2.1, tz = z;
    if (narrow()) {
      /* 아래에서 올라오는 카드 — 도시를 화면 위쪽에 (시선을 아래로 내립니다) */
      tx += sx * cp * 3.4; ty -= sp * 3.4; tz += cx * cp * 3.4;
      ty = Math.max(ty, 0.7);
    } else {
      /* 오른쪽 카드 — 도시를 왼쪽에 */
      tx += cx * 4.7; tz += -sx * 4.7;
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
    [0, -15], [24, -13], [26, 0], [-24, -13], [-26, 0],
    [0, 15], [20, 16], [-20, 16], [0, -27], [36, -8], [-36, -8],
    [32, 14], [-32, 14], [0, 28]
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
        /* 마지막으로 지시선 없이 핀 옆에 붙입니다 */
        var fx = clamp(sx + (p.lbl[0] > 0 ? 30 : -30) * scale, lw / 2 + 4, w - lw / 2 - 4);
        var fy = clamp(sy - 12 * scale, lh + 4, h - 4);
        placed = { x: fx, y: fy, box: { l: fx - lw / 2, r: fx + lw / 2, t: fy - lh, b: fy } };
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
      var mx2 = Math.min(140, w * 0.18);
      var on = tmp3.z < 1 && px2 > mx2 && px2 < w - mx2 && py2 > 34 && py2 < h - 34;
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
    if (world.terrains) {
      for (var ti = 0; ti < world.terrains.length; ti++) {
        var tm = world.terrains[ti].mat;
        tm.color.setRGB(1 - 0.58 * n, 1 - 0.55 * n, 1 - 0.36 * n);
        tm.emissive.setHex(0x1B2450);
        tm.emissiveIntensity = 0.55 * n;
      }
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
      p.beam.material.opacity = (isSel ? 0.42 : 0.2) + n * 0.2;
      p.halo.scale.setScalar((isSel ? 1.35 : 0.85) * (1 + Math.sin(state.t * 1.7 + p.z) * 0.06));
      p.halo.material.opacity = 0.3 + n * 0.35;
      p.head.position.y = PIN_H + 0.1 + Math.sin(state.t * 1.4 + p.x * 0.7) * 0.04;
    }

    /* 조형물의 밤 불빛 */
    if (world.lamps) {
      for (var lq = 0; lq < world.lamps.length; lq++) {
        var lp = world.lamps[lq];
        lp.material.opacity = n * (0.55 + 0.45 * (0.5 + 0.5 * Math.sin(state.t * 1.7 + lp.userData.ph)));
      }
    }
    if (world.modelMats) {
      for (var mq = 0; mq < world.modelMats.length; mq++) {
        world.modelMats[mq].emissive.setHex(0x1E2244);
        world.modelMats[mq].emissiveIntensity = 0.55 * n;
      }
    }

    /* 구름 */
    for (var i = 0; i < world.clouds.length; i++) {
      var c = world.clouds[i];
      c.position.x += dt * c.userData.speed * 0.5;
      if (c.position.x > 58) c.position.x = -52;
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
    if (!box || typeof VIETNAM_GEO === 'undefined') return;
    var lons = [], lats = [];
    VIETNAM_GEO.forEach(function (r) { r.pts.forEach(function (p) { lons.push(p[0]); lats.push(p[1]); }); });
    var lonMin = Math.min.apply(null, lons), lonMax = Math.max.apply(null, lons);
    var latMin = Math.min.apply(null, lats), latMax = Math.max.apply(null, lats);
    var W = 380, H = 520, pad = 10;
    var COSX = 0.96;
    var sx = (W - pad * 2) / ((lonMax - lonMin) * COSX);
    var sy = (H - pad * 2) / (latMax - latMin);
    var s = Math.min(sx, sy);
    var ox = pad + ((W - pad * 2) - (lonMax - lonMin) * COSX * s) / 2;
    var oy = pad;
    function X(lon) { return ox + (lon - lonMin) * COSX * s; }
    function Y(lat) { return oy + (latMax - lat) * s; }
    var paths = VIETNAM_GEO.map(function (r) {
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
