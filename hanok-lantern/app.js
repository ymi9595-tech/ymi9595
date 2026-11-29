/* ===================================================================
   Wish Before It Flies · 한옥 소원 풍등
   A cinematic lantern sky: layered mountains, a hanok village,
   a river that holds the moon, and wishes you can send up.
   Vanilla canvas + Web Audio. No libraries, no network after load.
   =================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------- text */
  var T = {
    en: {
      brandSub: '한옥 소원 풍등 · Danbi Lab',
      eyebrow: 'A night for one wish',
      title: 'Send a wish<br><em>over the water</em>',
      lede: 'The lamps of the village are lit and the river is holding the moon. Write what you are hoping for, tie it to a lantern, and let it go. Then touch the lanterns drifting by — every one is carrying somebody\'s words.',
      cta: 'Write my wish',
      note: 'No sign-up. Nothing leaves this browser — the sky is yours.',
      write: 'Write a wish', journal: 'My lanterns', snapshot: 'Save the sky',
      hintLine: 'Tap a lantern to read its wish · drag to look around',
      composeEyebrow: 'Before it flies',
      composeTitle: 'What are you hoping for?',
      composeSub: 'One wish, written lightly. The paper takes 140 characters.',
      wishPlaceholder: 'A wish for this year…',
      inspire: 'Inspire me',
      previewNote: 'This is the lantern that will carry it.',
      cancel: 'Not yet', send: 'Let it go',
      keepWish: 'Save this card',
      journalEyebrow: 'Lantern journal', journalTitle: 'Wishes you have sent',
      journalEmpty: 'Nothing yet. The first lantern is the hardest — and the lightest.',
      from: 'from',
      dokkaebi: 'a dokkaebi, in disguise',
      you: 'your wish',
      toastSent: 'Off it goes — look up',
      toastSaved: 'The sky is saved to your downloads',
      toastCardSaved: 'The card is saved to your downloads',
      toastInspire: 'A wish borrowed for a moment — change it as you like',
      toastEmpty: 'Write a few words first',
      toastSound: 'Sound on',
      toastMute: 'Sound off',
      themes: { hope: 'Hope', love: 'Love', peace: 'Peace', dream: 'Dream', fortune: 'Fortune' },
      wishes: [
        'A year of small mornings, coffee and no rush.',
        'May my daughter laugh louder than the city.',
        'A room of my own, with one good window.',
        'Let me be brave on the days it matters.',
        'A table where everyone fits.',
        'That the sea stays kind to my brother.',
        'Somewhere quiet, a garden I can keep.'
      ],
      inspireList: [
        'That the small things stay small.',
        'Courage for the letter I have not sent.',
        'A slow year, with room to breathe.',
        'That my people sleep well tonight.',
        'To keep one promise to myself this time.',
        'More dinners that run long and happy.',
        'For the strength to begin again, gently.'
      ]
    },
    ko: {
      brandSub: '한옥 소원 풍등 · 단비랩',
      eyebrow: '소원 하나를 위한 밤',
      title: '소원을 <em>물 위로</em><br>띄워 보내세요',
      lede: '마을의 등불이 켜지고 강물이 달을 안고 있습니다. 바라는 마음을 적어 풍등에 매달아 보내세요. 그리고 스쳐 가는 풍등을 눌러 보세요 — 하나하나가 누군가의 문장을 싣고 있습니다.',
      cta: '소원 적기',
      note: '가입 없이, 이 브라우저 안에서만. 하늘은 당신의 것입니다.',
      write: '소원 적기', journal: '내 풍등', snapshot: '하늘 저장',
      hintLine: '풍등을 누르면 소원이 열립니다 · 끌어서 둘러보세요',
      composeEyebrow: '띄우기 전에',
      composeTitle: '무엇을 바라고 있나요?',
      composeSub: '가볍게 적어 주세요. 한지 한 장에 140자까지.',
      wishPlaceholder: '올해의 소원…',
      inspire: '영감 받기',
      previewNote: '이 풍등이 소원을 싣고 떠납니다.',
      cancel: '아직은', send: '띄워 보내기',
      keepWish: '카드로 저장',
      journalEyebrow: '풍등 일지', journalTitle: '내가 띄운 소원',
      journalEmpty: '아직 없어요. 첫 풍등이 가장 어렵고, 가장 가볍습니다.',
      from: '보낸 이',
      dokkaebi: '정체를 숨긴 도깨비',
      you: '나의 소원',
      toastSent: '떠났어요 — 고개를 들어 보세요',
      toastSaved: '하늘을 사진으로 저장했어요',
      toastCardSaved: '카드를 저장했어요',
      toastInspire: '잠시 빌려 온 소원이에요 — 마음대로 고치세요',
      toastEmpty: '먼저 몇 글자 적어 주세요',
      toastSound: '소리를 켰어요',
      toastMute: '소리를 껐어요',
      themes: { hope: '소망', love: '사랑', peace: '평온', dream: '꿈', fortune: '행운' },
      wishes: [
        '작은 아침들이 오래 이어지기를.',
        '우리 딸이 도시보다 크게 웃기를.',
        '좋은 창문 하나 있는 내 방을.',
        '중요한 날에 용감할 수 있기를.',
        '모두가 앉을 수 있는 식탁을.',
        '동생에게 바다가 늘 다정하기를.',
        '조용한 곳에 내가 가꿀 정원 하나를.'
      ],
      inspireList: [
        '작은 일들이 작게만 남기를.',
        '아직 부치지 못한 편지에 용기를.',
        '숨 쉴 틈이 있는 느린 한 해를.',
        '내 사람들이 오늘 밤 편히 자기만을.',
        '이번엔 나와의 약속 하나는 지키기를.',
        '길고 즐거운 저녁 식사가 더 많기를.',
        '다시 시작할 힘을, 다정하게.'
      ]
    }
  };

  var THEMES = [
    { id: 'hope', color: '#f2b24a', deep: '#b96a24', glow: '255,178,86' },
    { id: 'love', color: '#f0929e', deep: '#a94c5b', glow: '255,150,164' },
    { id: 'peace', color: '#7fc6b4', deep: '#357f72', glow: '128,214,196' },
    { id: 'dream', color: '#a38be0', deep: '#5e4a99', glow: '170,150,240' },
    { id: 'fortune', color: '#e06a4e', deep: '#96331f', glow: '230,120,90' }
  ];

  var LANG = 'en';
  try { if (localStorage.getItem('wl_lang') === 'ko') LANG = 'ko'; } catch (e) {}
  function t(k) { var d = T[LANG]; return d[k] !== undefined ? d[k] : T.en[k]; }

  var SEEDS = [
    { wish: 'A year of small mornings, coffee and no rush.', from: 'Mia · Lisbon', theme: 'hope', alt: 0.72, x: 0.22, depth: 0.55, days: 2 },
    { wish: '건강하게, 오래 함께하기.', from: '지우 · 서울', theme: 'peace', alt: 0.55, x: 0.44, depth: 0.3, days: 1 },
    { wish: 'May my daughter laugh louder than the city.', from: 'Hana · Osaka', theme: 'love', alt: 0.83, x: 0.68, depth: 0.7, days: 4 },
    { wish: 'A room of my own, with one good window.', from: 'Sofia · Milan', theme: 'dream', alt: 0.4, x: 0.78, depth: 0.25, days: 1 },
    { wish: '엄마가 오늘은 편안하게 주무시길.', from: '민수 · 부산', theme: 'peace', alt: 0.62, x: 0.88, depth: 0.5, days: 3 },
    { wish: 'Let me be brave on the days it matters.', from: 'Daniel · Dublin', theme: 'fortune', alt: 0.3, x: 0.16, depth: 0.15, days: 2 },
    { wish: '오늘 밤, 웃음 한 번은 꼭.', from: '도깨비 · 어딘가', theme: 'fortune', alt: 0.47, x: 0.58, depth: 0.4, days: 0, dokkaebi: true },
    { wish: 'A table where everyone fits.', from: 'Amara · Lagos', theme: 'love', alt: 0.68, x: 0.34, depth: 0.62, days: 5 },
    { wish: '새벽 다섯 시의 고요함을 잃지 않기를.', from: '수연 · 안성', theme: 'dream', alt: 0.9, x: 0.5, depth: 0.8, days: 2 },
    { wish: 'That the sea stays kind to my brother.', from: 'Luis · Manila', theme: 'hope', alt: 0.2, x: 0.66, depth: 0.1, days: 1 },
    { wish: 'Somewhere quiet, a garden I can keep.', from: 'Yuki · Sapporo', theme: 'dream', alt: 0.76, x: 0.1, depth: 0.66, days: 6 }
  ];

  /* ------------------------------------------------------------ canvas */
  var cv = document.getElementById('sky');
  var ctx = cv.getContext('2d');
  var vw = 1, vh = 1, dpr = 1;
  var waterY = 1;
  var skyCache = null;
  var refBuf = document.createElement('canvas');
  var refCtx = refBuf.getContext('2d');

  var lanterns = [];
  var stars = [];
  var embers = [];
  var sparks = [];
  var shooting = null, nextShooting = 4 + Math.random() * 6;
  var bokeh = [], glints = [];
  var moon = { x: 0.76, y: 0.2, r: 0.052 };
  var look = 0, lookTarget = 0;
  var time = 0;
  var last = 0;
  var wind = 0;
  var sprites = {};
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var el = {};
  var composer = { theme: 'hope' };
  var cardWish = null;
  var journal = [];
  var audio = { on: false, ctx: null };
  var toastTimer = null;
  var soundTimer = null;

  function rand(a, b) { return a + Math.random() * (b - a); }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }

  /* ------------------------------------------------------------ sprites */
  function makeLanternSprite(theme) {
    var th = THEMES.filter(function (x) { return x.id === theme; })[0] || THEMES[0];
    var S = 2.4;
    var W = Math.round(160 * S), H = Math.round(210 * S);
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    var bw = W * 0.7, bh = H * 0.78;
    var cx = W / 2, top = H * 0.11;
    var tw = bw * 0.72, botw = bw * 0.5;

    function bodyPath() {
      g.beginPath();
      g.moveTo(cx - tw / 2, top + bh * 0.08);
      g.bezierCurveTo(cx - bw * 0.58, top + bh * 0.34, cx - bw * 0.5, top + bh * 0.74, cx - botw / 2, top + bh * 0.93);
      g.quadraticCurveTo(cx, top + bh * 1.01, cx + botw / 2, top + bh * 0.93);
      g.bezierCurveTo(cx + bw * 0.5, top + bh * 0.74, cx + bw * 0.58, top + bh * 0.34, cx + tw / 2, top + bh * 0.08);
      g.quadraticCurveTo(cx, top, cx - tw / 2, top + bh * 0.08);
      g.closePath();
    }

    /* paper, lit from the flame below */
    bodyPath();
    var grd = g.createLinearGradient(0, top, 0, top + bh);
    grd.addColorStop(0, th.deep);
    grd.addColorStop(0.28, th.color);
    grd.addColorStop(0.62, th.color);
    grd.addColorStop(0.88, '#ffe9b8');
    grd.addColorStop(1, '#fff6de');
    g.fillStyle = grd;
    g.fill();

    g.save();
    bodyPath();
    g.clip();
    /* soft roundness at the two sides */
    var side = g.createLinearGradient(cx - bw * 0.5, 0, cx + bw * 0.5, 0);
    side.addColorStop(0, 'rgba(40,16,6,.42)');
    side.addColorStop(0.18, 'rgba(40,16,6,.06)');
    side.addColorStop(0.5, 'rgba(255,255,255,.05)');
    side.addColorStop(0.82, 'rgba(40,16,6,.08)');
    side.addColorStop(1, 'rgba(40,16,6,.44)');
    g.fillStyle = side;
    g.fillRect(0, 0, W, H);
    /* paper grain */
    for (var i = 0; i < 1400; i++) {
      g.fillStyle = 'rgba(255,255,255,' + (Math.random() * 0.05) + ')';
      g.fillRect(Math.random() * W, Math.random() * H, 1.2 * S, 1.2 * S);
    }
    /* ribs */
    g.strokeStyle = 'rgba(70,32,14,.16)';
    g.lineWidth = 1.3 * S;
    for (var r = -3; r <= 3; r++) {
      var off = r / 3.3;
      g.beginPath();
      g.moveTo(cx + off * tw * 0.44, top + bh * 0.02);
      g.bezierCurveTo(cx + off * bw * 0.56, top + bh * 0.3,
                      cx + off * bw * 0.5, top + bh * 0.7,
                      cx + off * botw * 0.44, top + bh * 0.97);
      g.stroke();
    }
    /* the seam where the paper folds onto the mouth ring */
    g.strokeStyle = 'rgba(70,32,14,.2)';
    g.lineWidth = 1.4 * S;
    g.beginPath();
    g.moveTo(cx - botw * 0.53, top + bh * 0.84);
    g.quadraticCurveTo(cx, top + bh * 0.9, cx + botw * 0.53, top + bh * 0.84);
    g.stroke();
    /* a little printed plum blossom */
    g.fillStyle = 'rgba(60,26,10,.15)';
    var petals = 5, pr = bw * 0.035, prr = bw * 0.062;
    for (var k = 0; k < petals; k++) {
      var pa = (k / petals) * Math.PI * 2 - Math.PI / 2;
      g.beginPath();
      g.ellipse(cx + Math.cos(pa) * prr, top + bh * 0.58 + Math.sin(pa) * prr, pr, pr * 0.8, pa, 0, Math.PI * 2);
      g.fill();
    }
    /* inner light pooling at the mouth */
    var pool = g.createRadialGradient(cx, top + bh * 0.88, 1, cx, top + bh * 0.88, bw * 0.56);
    pool.addColorStop(0, 'rgba(255,252,236,.95)');
    pool.addColorStop(0.4, 'rgba(255,228,168,.5)');
    pool.addColorStop(1, 'rgba(255,200,120,0)');
    g.fillStyle = pool;
    g.fillRect(0, top + bh * 0.5, W, bh * 0.55);
    g.restore();

    /* edge, so the paper reads as a shape against the dark sky */
    bodyPath();
    g.strokeStyle = 'rgba(46,20,8,.55)';
    g.lineWidth = 1.3 * S;
    g.stroke();

    /* mouth and head rings */
    g.fillStyle = '#2a160b';
    g.beginPath();
    g.ellipse(cx, top + bh * 0.965, botw * 0.5, bh * 0.032, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,214,150,.9)';
    g.beginPath();
    g.ellipse(cx, top + bh * 0.955, botw * 0.36, bh * 0.018, 0, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = 'rgba(30,16,8,.95)';
    g.beginPath();
    g.ellipse(cx, top + bh * 0.05, tw * 0.47, bh * 0.03, 0, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = 'rgba(255,230,180,.25)';
    g.beginPath();
    g.ellipse(cx, top + bh * 0.035, tw * 0.4, bh * 0.016, 0, 0, Math.PI * 2);
    g.fill();

    /* the candle, seen through the mouth */
    var flame = g.createRadialGradient(cx, top + bh * 1.0, 1, cx, top + bh * 1.0, bw * 0.34);
    flame.addColorStop(0, 'rgba(255,248,214,1)');
    flame.addColorStop(0.35, 'rgba(255,190,96,.7)');
    flame.addColorStop(1, 'rgba(255,150,70,0)');
    g.fillStyle = flame;
    g.beginPath(); g.arc(cx, top + bh * 1.0, bw * 0.34, 0, Math.PI * 2); g.fill();

    sprites[theme] = c;
    return c;
  }

  function glowSprite(color, size) {
    var key = 'glow' + color + size;
    if (sprites[key]) return sprites[key];
    var c = document.createElement('canvas');
    c.width = c.height = size;
    var g = c.getContext('2d');
    var grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grd.addColorStop(0, 'rgba(' + color + ',.55)');
    grd.addColorStop(0.25, 'rgba(' + color + ',.26)');
    grd.addColorStop(0.55, 'rgba(' + color + ',.09)');
    grd.addColorStop(1, 'rgba(' + color + ',0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, size, size);
    sprites[key] = c;
    return c;
  }

  /* ------------------------------------------------------------- setup */
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    cv.width = Math.round(vw * dpr);
    cv.height = Math.round(vh * dpr);
    cv.style.width = vw + 'px';
    cv.style.height = vh + 'px';
    waterY = Math.round(vh * 0.7);
    buildStars();
    buildSky();
    buildBokeh();
    buildEmbers();
  }

  function buildStars() {
    stars = [];
    var n = Math.round((vw * vh) / 9000);
    for (var i = 0; i < n; i++) {
      stars.push({
        x: Math.random(), y: Math.pow(Math.random(), 1.25) * 0.9,
        r: rand(0.5, 1.7), ph: Math.random() * Math.PI * 2, sp: rand(0.4, 1.6)
      });
    }
  }

  function buildBokeh() {
    bokeh = [];
    for (var i = 0; i < 16; i++) {
      bokeh.push({
        x: Math.random(), y: rand(0.05, 0.62), r: rand(1.6, 4.6),
        ph: Math.random() * 6.28, sp: rand(0.15, 0.5),
        theme: THEMES[Math.floor(Math.random() * THEMES.length)]
      });
    }
    glints = [];
    for (var g = 0; g < 46; g++) {
      glints.push({ x: Math.random(), y: Math.random(), w: rand(3, 14), ph: Math.random() * 6.28, sp: rand(0.6, 1.8) });
    }
  }

  function buildEmbers() {
    embers = [];
    for (var i = 0; i < 22; i++) {
      embers.push({ x: Math.random(), y: rand(0.74, 1), r: rand(0.6, 1.8), sp: rand(0.01, 0.05), ph: Math.random() * 6 });
    }
  }

  function ridge(seed, baseY, amp, color, step, jag) {
    var g = skyCache.getContext('2d');
    g.save();
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(-20, vh);
    var y = baseY;
    for (var x = -20; x <= vw + 40; x += step) {
      seed += jag;
      var n = Math.sin(seed) * 0.5 + Math.sin(seed * 2.3) * 0.28 + Math.sin(seed * 5.1) * 0.12;
      y = baseY - Math.abs(n) * amp;
      g.lineTo(x, y);
    }
    g.lineTo(vw + 40, vh);
    g.closePath();
    g.fill();
    g.restore();
    return g;
  }

  function drawHanok(g, x, y, w, h, color, lit) {
    /* a low hanok house: plaster wall, wide tiled roof with upturned tips, paper windows */
    g.save();
    /* wall */
    g.fillStyle = color;
    g.fillRect(x - w * 0.38, y - h * 0.72, w * 0.76, h * 0.74);
    /* roof — a shallow curved band, tips turned up (a shade lighter so it reads against the sky) */
    g.fillStyle = 'rgba(24,36,56,1)';
    g.beginPath();
    g.moveTo(x - w * 0.68, y - h * 0.68);
    g.quadraticCurveTo(x - w * 0.64, y - h * 0.8, x - w * 0.42, y - h * 0.86);
    g.quadraticCurveTo(x, y - h * 0.95, x + w * 0.42, y - h * 0.86);
    g.quadraticCurveTo(x + w * 0.64, y - h * 0.8, x + w * 0.68, y - h * 0.68);
    g.quadraticCurveTo(x + w * 0.42, y - h * 0.76, x, y - h * 0.76);
    g.quadraticCurveTo(x - w * 0.42, y - h * 0.76, x - w * 0.68, y - h * 0.68);
    g.closePath();
    g.fill();
    /* a hairline of moonlight along the eave */
    g.strokeStyle = 'rgba(160,180,215,.38)';
    g.lineWidth = Math.max(1.2, h * 0.022);
    g.beginPath();
    g.moveTo(x - w * 0.66, y - h * 0.69);
    g.quadraticCurveTo(x - w * 0.42, y - h * 0.765, x, y - h * 0.765);
    g.quadraticCurveTo(x + w * 0.42, y - h * 0.765, x + w * 0.66, y - h * 0.69);
    g.stroke();
    /* the ridge line, a touch lighter than the roof */
    g.strokeStyle = 'rgba(120,140,175,.18)';
    g.lineWidth = Math.max(1, h * 0.02);
    g.beginPath();
    g.moveTo(x - w * 0.52, y - h * 0.73);
    g.quadraticCurveTo(x, y - h * 0.9, x + w * 0.52, y - h * 0.73);
    g.stroke();
    if (lit) {
      g.fillStyle = 'rgba(255,192,112,.7)';
      g.fillRect(x - w * 0.24, y - h * 0.56, w * 0.1, h * 0.34);
      g.fillRect(x + w * 0.04, y - h * 0.56, w * 0.1, h * 0.34);
      g.fillStyle = 'rgba(255,180,96,.16)';
      g.fillRect(x - w * 0.3, y - h * 0.56, w * 0.5, h * 0.32);
    }
    g.restore();
  }

  function buildSky() {
    skyCache = document.createElement('canvas');
    skyCache.width = Math.round(vw * dpr);
    skyCache.height = Math.round(vh * dpr);
    var g = skyCache.getContext('2d');
    g.setTransform(dpr, 0, 0, dpr, 0, 0);

    var sky = g.createLinearGradient(0, 0, 0, waterY);
    sky.addColorStop(0, '#050a18');
    sky.addColorStop(0.34, '#0b1730');
    sky.addColorStop(0.62, '#16294a');
    sky.addColorStop(0.84, '#2a3f60');
    sky.addColorStop(1, '#4b4a5c');
    g.fillStyle = sky;
    g.fillRect(0, 0, vw, waterY + 2);

    /* faint milky band */
    var band = g.createLinearGradient(vw * 0.2, 0, vw * 0.9, waterY);
    band.addColorStop(0, 'rgba(120,150,220,0)');
    band.addColorStop(0.45, 'rgba(130,160,230,.07)');
    band.addColorStop(1, 'rgba(120,150,220,0)');
    g.fillStyle = band;
    g.fillRect(0, 0, vw, waterY);

    /* moon + halo */
    var mx = moon.x * vw, my = moon.y * waterY, mr = moon.r * Math.min(vw, vh);
    var halo = g.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 7);
    halo.addColorStop(0, 'rgba(255,238,200,.28)');
    halo.addColorStop(0.35, 'rgba(240,215,170,.08)');
    halo.addColorStop(1, 'rgba(240,215,170,0)');
    g.fillStyle = halo;
    g.beginPath(); g.arc(mx, my, mr * 7, 0, Math.PI * 2); g.fill();
    var disk = g.createRadialGradient(mx - mr * 0.25, my - mr * 0.3, mr * 0.1, mx, my, mr);
    disk.addColorStop(0, '#fffdf2');
    disk.addColorStop(0.7, '#f7eccf');
    disk.addColorStop(1, '#e8d8b2');
    g.fillStyle = disk;
    g.beginPath(); g.arc(mx, my, mr, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(190,170,140,.16)';
    g.beginPath(); g.arc(mx - mr * 0.28, my - mr * 0.18, mr * 0.24, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(mx + mr * 0.3, my + mr * 0.22, mr * 0.16, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(mx + mr * 0.05, my + mr * 0.5, mr * 0.1, 0, Math.PI * 2); g.fill();

    /* mountain layers, far to near */
    ridge(12.3, waterY - vh * 0.02, vh * 0.12, 'rgba(28,42,70,.9)', 26, 0.21);
    ridge(48.7, waterY + 2, vh * 0.09, 'rgba(20,32,56,.95)', 22, 0.33);
    ridge(91.1, waterY + 4, vh * 0.055, 'rgba(13,22,40,.98)', 18, 0.55);

    /* a few pines at the edges only, so the village stays readable */
    g.fillStyle = 'rgba(8,13,24,1)';
    [[0, 0.22], [0.03, 0.18], [0.97, 0.2], [1, 0.24], [0.08, 0.14], [0.93, 0.15]].forEach(function (p) {
      var tx = p[0] * vw, th2 = vh * p[1] * 0.16;
      g.beginPath();
      g.moveTo(tx - th2 * 0.7, waterY + 4);
      g.quadraticCurveTo(tx - th2 * 0.26, waterY + 4 - th2 * 0.55, tx, waterY + 4 - th2);
      g.quadraticCurveTo(tx + th2 * 0.26, waterY + 4 - th2 * 0.55, tx + th2 * 0.7, waterY + 4);
      g.closePath();
      g.fill();
    });

    /* the hanok village along the water */
    var villageY = waterY + 3;
    drawHanok(g, vw * 0.12, villageY + vh * 0.002, vw * 0.2, vh * 0.075, 'rgba(10,17,30,1)', false);
    drawHanok(g, vw * 0.34, villageY + vh * 0.002, vw * 0.16, vh * 0.062, 'rgba(10,17,30,1)', true);
    drawHanok(g, vw * 0.53, villageY + vh * 0.002, vw * 0.17, vh * 0.066, 'rgba(10,17,30,1)', true);
    drawHanok(g, vw * 0.72, villageY + vh * 0.002, vw * 0.22, vh * 0.08, 'rgba(10,17,30,1)', true);
    drawHanok(g, vw * 0.9, villageY + vh * 0.002, vw * 0.15, vh * 0.058, 'rgba(10,17,30,1)', false);
    /* a low stone wall between the houses */
    g.fillStyle = 'rgba(6,10,18,1)';
    g.fillRect(0, waterY - vh * 0.006, vw, vh * 0.012);

    /* village lamps */
    [[0.6, 0.9], [0.66, 0.6], [0.75, 1], [0.83, 0.8], [0.35, 0.7], [0.18, 0.6], [0.9, 0.75]].forEach(function (p) {
      var lx = p[0] * vw, ly = waterY - vh * 0.012 * p[1];
      var lg = g.createRadialGradient(lx, ly, 0, lx, ly, 17);
      lg.addColorStop(0, 'rgba(255,190,110,.4)');
      lg.addColorStop(1, 'rgba(255,170,90,0)');
      g.fillStyle = lg;
      g.beginPath(); g.arc(lx, ly, 17, 0, Math.PI * 2); g.fill();
    });
  }

  /* ---------------------------------------------------------- lanterns */
  function makeLantern(o) {
    return {
      x: o.x, alt: o.alt, depth: o.depth,
      theme: o.theme || 'hope',
      wish: o.wish || '', from: o.from || '', date: o.date || new Date().toISOString().slice(0, 10),
      mine: !!o.mine, dokkaebi: !!o.dokkaebi,
      phase: Math.random() * Math.PI * 2,
      swayAmp: rand(0.004, 0.012),
      speed: rand(0.012, 0.028) * (1 - o.depth * 0.35),
      flick: Math.random() * 10,
      wobble: 0,
      born: performance.now()
    };
  }

  function seedSky() {
    lanterns = SEEDS.map(function (s) {
      return makeLantern({
        x: s.x, alt: s.alt, depth: s.depth, theme: s.theme, wish: s.wish, from: s.from,
        dokkaebi: s.dokkaebi,
        date: new Date(Date.now() - s.days * 86400000).toISOString().slice(0, 10)
      });
    });
  }

  function lanternScreen(l) {
    var scale = 1 - l.depth * 0.55;
    var h = vh * 0.14 * scale;
    var w = h * 0.78;
    var y = waterY - l.alt * (waterY * 0.94);
    var x = l.x * vw + look * (6 + 22 * (1 - l.depth));
    return { x: x, y: y, w: w, h: h };
  }

  /* -------------------------------------------------------------- audio */
  function ensureAudio() {
    if (audio.ctx) return audio.ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    try { audio.ctx = new AC(); } catch (e) { return null; }
    return audio.ctx;
  }
  function chime(freqs, gainVal) {
    if (!audio.on) return;
    var ac = ensureAudio();
    if (!ac) return;
    if (ac.state === 'suspended') ac.resume();
    var now = ac.currentTime;
    freqs.forEach(function (f, i) {
      var o = ac.createOscillator();
      var g = ac.createGain();
      o.type = 'sine';
      o.frequency.value = f;
      var start = now + i * 0.11;
      g.gain.setValueAtTime(0, start);
      g.gain.linearRampToValueAtTime(gainVal || 0.055, start + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 2.6);
      o.connect(g);
      g.connect(ac.destination);
      o.start(start);
      o.stop(start + 2.8);
    });
  }
  function whoosh() {
    if (!audio.on) return;
    var ac = ensureAudio();
    if (!ac) return;
    var len = 0.9, sr = ac.sampleRate;
    var buf = ac.createBuffer(1, sr * len, sr);
    var data = buf.getChannelData(0);
    for (var i = 0; i < data.length; i++) {
      var k = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 2.2) * 0.35;
    }
    var src = ac.createBufferSource();
    var bp = ac.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 0.7;
    var g = ac.createGain(); g.gain.value = 0.12;
    src.buffer = buf;
    src.connect(bp); bp.connect(g); g.connect(ac.destination);
    src.start();
  }

  /* ---------------------------------------------------------- particles */
  function burstSparks(x, y, count) {
    for (var i = 0; i < count; i++) {
      sparks.push({
        x: x, y: y,
        vx: rand(-26, 26), vy: rand(-12, 40),
        life: rand(0.6, 1.4), age: 0,
        r: rand(0.8, 2.2),
        c: Math.random() < 0.55 ? '255,200,120' : '255,240,210'
      });
    }
  }

  /* ------------------------------------------------------------- render */
  function drawStars(now) {
    var g = ctx;
    for (var i = 0; i < stars.length; i++) {
      var s = stars[i];
      var tw = 0.45 + 0.55 * Math.pow(Math.sin(now * s.sp + s.ph) * 0.5 + 0.5, 1.6);
      g.globalAlpha = tw * (reduceMotion ? 0.7 : 1);
      g.fillStyle = '#f6f0e0';
      g.beginPath();
      g.arc(s.x * vw + look * 4, s.y * waterY, s.r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
  }

  function drawShooting(dt) {
    nextShooting -= dt;
    if (!shooting && nextShooting <= 0) {
      shooting = {
        x: rand(vw * 0.1, vw * 0.8), y: rand(vh * 0.05, waterY * 0.5),
        vx: rand(80, 160), vy: rand(40, 80), age: 0, life: rand(0.8, 1.5)
      };
      nextShooting = rand(7, 16);
    }
    if (!shooting) return;
    shooting.age += dt;
    shooting.x += shooting.vx * dt;
    shooting.y += shooting.vy * dt;
    var k = shooting.age / shooting.life;
    if (k >= 1) { shooting = null; return; }
    var len = 110 * (1 - k);
    var ang = Math.atan2(shooting.vy, shooting.vx);
    var g = ctx;
    var grd = g.createLinearGradient(shooting.x, shooting.y, shooting.x - Math.cos(ang) * len, shooting.y - Math.sin(ang) * len);
    grd.addColorStop(0, 'rgba(255,248,225,' + (0.9 * (1 - k)) + ')');
    grd.addColorStop(1, 'rgba(255,248,225,0)');
    g.strokeStyle = grd;
    g.lineWidth = 1.6;
    g.beginPath();
    g.moveTo(shooting.x, shooting.y);
    g.lineTo(shooting.x - Math.cos(ang) * len, shooting.y - Math.sin(ang) * len);
    g.stroke();
  }

  function drawLantern(l, now) {
    var p = lanternScreen(l);
    var th = THEMES.filter(function (x) { return x.id === l.theme; })[0] || THEMES[0];
    var flick = 0.86 + 0.14 * Math.sin(now * 7 + l.flick) + 0.05 * Math.sin(now * 17 + l.flick * 2);
    var rot = Math.sin(now * 0.7 + l.phase) * 0.045 + wind * 0.13 + l.wobble;
    var sprite = sprites[l.theme] || makeLanternSprite(l.theme);
    var w = p.w, h = p.h;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(rot);
    /* halo */
    var glow = glowSprite(l.dokkaebi ? '150,230,180' : th.glow, 256);
    var gs = w * 3.6;
    ctx.globalAlpha = 0.9 * flick;
    ctx.drawImage(glow, -gs / 2, -gs / 2 + h * 0.15, gs, gs);
    /* body */
    ctx.globalAlpha = 1;
    ctx.drawImage(sprite, -w / 2, -h / 2, w, h);
    /* candle flicker overlay */
    var fg = ctx.createRadialGradient(0, h * 0.3, 0, 0, h * 0.3, w * 0.5);
    fg.addColorStop(0, 'rgba(255,244,210,' + (0.28 * flick) + ')');
    fg.addColorStop(1, 'rgba(255,220,150,0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(0, h * 0.3, w * 0.5, 0, Math.PI * 2);
    ctx.fill();
    /* wish calligraphy on lantern paper */
    if (l.wish && (l.mine ? w >= 18 : w >= 36)) {
      drawLanternWishText(ctx, 0, -h * 0.05, w, h, l.wish, l.mine ? 0.86 : 0.62);
    }
    ctx.restore();

    l._box = { x: p.x, y: p.y, w: w * 0.9, h: h * 0.95 };
  }

  function drawWater(now) {
    var wh = vh - waterY;
    /* copy the sky above the waterline into a small buffer */
    var bw = Math.max(120, Math.round(vw * 0.7));
    var bh = Math.max(60, Math.round(waterY * 0.7));
    if (refBuf.width !== bw || refBuf.height !== bh) { refBuf.width = bw; refBuf.height = bh; }
    refCtx.setTransform(1, 0, 0, 1, 0, 0);
    refCtx.clearRect(0, 0, bw, bh);
    try { refCtx.filter = 'blur(2px)'; } catch (err) {}
    refCtx.drawImage(cv, 0, 0, vw * dpr, waterY * dpr, 0, 0, bw, bh);
    refCtx.filter = 'none';

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, waterY, vw, wh);
    ctx.clip();

    var base = ctx.createLinearGradient(0, waterY, 0, vh);
    base.addColorStop(0, '#0b1526');
    base.addColorStop(0.5, '#081020');
    base.addColorStop(1, '#04070f');
    ctx.fillStyle = base;
    ctx.fillRect(0, waterY, vw, wh);

    var N = 62;
    var sliceSrc = bh / N;
    var sliceDst = wh / N;
    for (var i = 0; i < N; i++) {
      var d = i / N;
      var srcY = bh - (i + 1) * sliceSrc;
      var dstY = waterY + i * sliceDst;
      var amp = (1.0 + d * 3.2) * (reduceMotion ? 0.3 : 1);
      var off = Math.sin(now * (0.9 + d * 0.7) + i * 0.55) * amp;
      ctx.globalAlpha = (0.5 - d * 0.34) * (0.92 + 0.08 * Math.sin(now * 2 + i));
      ctx.drawImage(refBuf, 0, srcY, bw, sliceSrc, off - 4, dstY, vw + 8, sliceDst + 1.2);
    }
    ctx.globalAlpha = 1;

    /* each lantern leaves a soft wavering column of light in the water */
    for (var li = 0; li < lanterns.length; li++) {
      var ln = lanterns[li];
      var lp = lanternScreen(ln);
      var th = THEMES.filter(function (x) { return x.id === ln.theme; })[0] || THEMES[0];
      var fade = 1 - ln.depth * 0.45;
      var colH = Math.min(vh - waterY - 8, lp.h * (2.4 + 1.8 * fade));
      var glow = glowSprite(th.glow, 256);
      var topW = lp.w * 2.2 * fade;
      for (var q = 0; q < 6; q++) {
        var gy = waterY + 6 + q * (colH / 6) + colH / 12;
        var gw = topW * (1 - q * 0.06);
        var gh = colH / 3.4;
        var offq = Math.sin(now * 1.35 + q * 0.7 + ln.phase) * (1.5 + q * 1.1);
        ctx.globalAlpha = (0.5 - q * 0.07) * fade;
        ctx.drawImage(glow, lp.x - gw / 2 + offq, gy - gh / 2, gw, gh);
      }
    }
    ctx.globalAlpha = 1;

    /* fine ripples across the river */
    ctx.strokeStyle = 'rgba(180,200,230,.05)';
    ctx.lineWidth = 1;
    for (var rp = 0; rp < 26; rp++) {
      var ry = waterY + (rp + 1) * (wh / 27);
      ctx.beginPath();
      for (var rx = 0; rx <= vw; rx += 22) {
        var wy = ry + Math.sin(rx * 0.02 + now * 0.9 + rp) * 2.2;
        if (rx === 0) ctx.moveTo(rx, wy); else ctx.lineTo(rx, wy);
      }
      ctx.stroke();
    }

    /* little glints riding on the water */
    for (var gi = 0; gi < glints.length; gi++) {
      var gl = glints[gi];
      var gy2 = waterY + 8 + gl.y * (wh - 16);
      var gx2 = ((gl.x + Math.sin(time * 0.05 + gl.ph) * 0.01) % 1) * vw;
      ctx.globalAlpha = (0.06 + 0.14 * Math.abs(Math.sin(time * gl.sp + gl.ph))) * (1 - gl.y * 0.6);
      ctx.fillStyle = '#ffeec8';
      ctx.fillRect(gx2, gy2, gl.w, 1.2);
    }
    ctx.globalAlpha = 1;

    /* water tint over the reflection */
    var veil = ctx.createLinearGradient(0, waterY, 0, vh);
    veil.addColorStop(0, 'rgba(10,18,34,.12)');
    veil.addColorStop(0.45, 'rgba(6,11,22,.3)');
    veil.addColorStop(1, 'rgba(3,6,12,.62)');
    ctx.fillStyle = veil;
    ctx.fillRect(0, waterY, vw, wh);

    /* moonpath shimmer */
    var mx = moon.x * vw;
    for (var k = 0; k < 22; k++) {
      var yy = waterY + (k + 1) * (wh / 24);
      var wob = Math.sin(now * 1.3 + k) * (3 + k * 0.8);
      var wwid = (26 + k * 3.4) * (1 - k / 30);
      ctx.globalAlpha = 0.3 * (1 - k / 26) * (0.6 + 0.4 * Math.sin(now * 2 + k));
      ctx.fillStyle = '#ffe9bd';
      ctx.fillRect(mx - wwid / 2 + wob, yy, wwid, 1.6);
    }
    ctx.globalAlpha = 1;

    /* a low mist where the water meets the village */
    var mist = ctx.createLinearGradient(0, waterY - vh * 0.05, 0, waterY + vh * 0.04);
    mist.addColorStop(0, 'rgba(150,175,210,0)');
    mist.addColorStop(0.5, 'rgba(165,185,215,.13)');
    mist.addColorStop(1, 'rgba(150,175,210,0)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, waterY - vh * 0.05, vw, vh * 0.09);

    /* waterline highlight */
    var line = ctx.createLinearGradient(0, waterY - 3, 0, waterY + 10);
    line.addColorStop(0, 'rgba(180,200,230,0)');
    line.addColorStop(0.5, 'rgba(200,215,240,.22)');
    line.addColorStop(1, 'rgba(160,180,210,0)');
    ctx.fillStyle = line;
    ctx.fillRect(0, waterY - 3, vw, 13);

    /* embers drifting on the near water */
    for (var e = 0; e < embers.length; e++) {
      var em = embers[e];
      var ey = waterY + (em.y - 0.74) / 0.26 * wh;
      var ex = em.x * vw + Math.sin(now * 0.6 + em.ph) * 14;
      ctx.globalAlpha = 0.25 + 0.35 * Math.abs(Math.sin(now * 1.2 + em.ph));
      ctx.fillStyle = 'rgba(255,200,130,.9)';
      ctx.beginPath();
      ctx.arc(ex, ey, em.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    /* the near bank: a dark strip of stones */
    ctx.fillStyle = 'rgba(4,7,13,.9)';
    ctx.beginPath();
    ctx.moveTo(0, vh);
    for (var sx = 0; sx <= vw + 20; sx += 40) {
      ctx.lineTo(sx, vh - 13 - Math.sin(sx * 0.031) * 5 - Math.sin(sx * 0.11) * 2);
    }
    ctx.lineTo(vw, vh);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawSparks(dt) {
    for (var i = sparks.length - 1; i >= 0; i--) {
      var s = sparks[i];
      s.age += dt;
      if (s.age > s.life) { sparks.splice(i, 1); continue; }
      s.x += s.vx * dt;
      s.y += s.vy * dt - 12 * dt;
      s.vx *= 0.98;
      var k = 1 - s.age / s.life;
      ctx.globalAlpha = k * 0.9;
      ctx.fillStyle = 'rgba(' + s.c + ',1)';
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r * (0.6 + k * 0.6), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  function frame(ts) {
    var dt = Math.min(0.05, (ts - (last || ts)) / 1000);
    last = ts;
    time += dt;

    wind = Math.sin(time * 0.23) * 0.6 + Math.sin(time * 0.07 + 2) * 0.4;
    look += (lookTarget - look) * Math.min(1, dt * 5);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, vw, vh);

    /* night sky, mountains and the village */
    if (skyCache) ctx.drawImage(skyCache, 0, 0, vw, vh);
    /* a soft vignette above the water */
    var vg = ctx.createRadialGradient(vw * 0.5, waterY * 0.55, vw * 0.2, vw * 0.5, waterY * 0.55, vw * 0.9);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(2,4,10,.45)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, vw, waterY);

    drawStars(time);
    drawShooting(dt);

    /* far-away lanterns, just warm dots in the haze */
    for (var b = 0; b < bokeh.length; b++) {
      var bk = bokeh[b];
      var bx = ((bk.x + time * 0.0025 * (0.4 + bk.sp)) % 1) * vw + look * 6;
      var by = bk.y * waterY + Math.sin(time * 0.4 + bk.ph) * 3;
      var bg = ctx.createRadialGradient(bx, by, 0, bx, by, bk.r * 6);
      bg.addColorStop(0, 'rgba(' + bk.theme.glow + ',.5)');
      bg.addColorStop(0.4, 'rgba(' + bk.theme.glow + ',.16)');
      bg.addColorStop(1, 'rgba(' + bk.theme.glow + ',0)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(bx, by, bk.r * 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,240,214,.8)';
      ctx.beginPath(); ctx.arc(bx, by, bk.r * 0.5, 0, Math.PI * 2); ctx.fill();
    }

    /* lanterns, far to near */
    var sorted = lanterns.slice().sort(function (a, b) { return b.depth - a.depth; });
    for (var i = 0; i < sorted.length; i++) {
      var l = sorted[i];
      l.alt += l.speed * dt * (1 - l.alt * 0.55);
      l.x += (wind * 0.007 + Math.sin(time * 0.6 + l.phase) * l.swayAmp) * dt;
      l.wobble *= 0.92;
      if (l.x < -0.08) l.x = 1.08;
      if (l.x > 1.08) l.x = -0.08;
      if (l.mine && l.alt > 1.02) {
        /* the wish leaves the sky gently */
        l.alt = 1.02;
        l.speed = 0;
        l.faded = (l.faded || 0) + dt;
        if (l.faded > 1.6) { lanterns.splice(lanterns.indexOf(l), 1); continue; }
      }
      drawLantern(l, time);
    }

    /* keep the sky from emptying out: a new stranger drifts in now and then */
    if (lanterns.length < 9 && Math.random() < dt * 0.55) {
      var s0 = SEEDS[Math.floor(Math.random() * SEEDS.length)];
      var nl = makeLantern({
        x: rand(0.08, 0.92), alt: 0.02, depth: rand(0.15, 0.8),
        theme: s0.theme, wish: s0.wish, from: s0.from, dokkaebi: s0.dokkaebi,
        date: new Date().toISOString().slice(0, 10)
      });
      lanterns.push(nl);
    }

    drawWater(time);
    drawSparks(dt);

    requestAnimationFrame(frame);
  }

  /* ------------------------------------------------------------ pointer */
  var drag = { on: false, x: 0, y: 0, moved: 0, start: null };

  function pointFrom(e) {
    var r = cv.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function hitLantern(p) {
    var sorted = lanterns.slice().sort(function (a, b) { return a.depth - b.depth; });
    for (var i = 0; i < sorted.length; i++) {
      var l = sorted[i];
      var b = l._box;
      if (!b) continue;
      var dx = (p.x - b.x) / (b.w * 0.75);
      var dy = (p.y - b.y) / (b.h * 0.9);
      if (dx * dx + dy * dy <= 1) return l;
    }
    return null;
  }

  cv.addEventListener('pointerdown', function (e) {
    drag.on = true;
    drag.x = e.clientX; drag.y = e.clientY;
    drag.moved = 0;
    drag.start = pointFrom(e);
    cv.classList.add('is-dragging');
    try { cv.setPointerCapture(e.pointerId); } catch (err) {}
  });
  cv.addEventListener('pointermove', function (e) {
    if (!drag.on) return;
    var dx = e.clientX - drag.x;
    drag.moved += Math.abs(dx) + Math.abs(e.clientY - drag.y);
    drag.x = e.clientX; drag.y = e.clientY;
    lookTarget = clamp(lookTarget + dx * 0.0016, -1, 1);
  });
  function endDrag(e) {
    if (!drag.on) return;
    drag.on = false;
    cv.classList.remove('is-dragging');
    if (drag.moved < 10 && drag.start) {
      var hit = hitLantern(drag.start);
      if (hit) {
        hit.wobble = 0.24 * (Math.random() < 0.5 ? 1 : -1);
        openCard(hit);
        chime([880, 1174], 0.03);
      }
    }
    drag.start = null;
    try { cv.releasePointerCapture(e.pointerId); } catch (err) {}
  }
  cv.addEventListener('pointerup', endDrag);
  cv.addEventListener('pointercancel', endDrag);

  /* --------------------------------------------------------------- cards */
  function openCard(l) {
    cardWish = l;
    el.cardTheme.textContent = t('themes')[l.theme] || 'Hope';
    el.cardDate.textContent = l.date;
    el.cardWish.textContent = l.wish;
    el.cardFrom.textContent = l.dokkaebi ? '— ' + t('dokkaebi') : (l.mine ? '— ' + t('you') : '— ' + t('from') + ' ' + l.from);
    el.cardOverlay.hidden = false;
    el.cardWish.style.color = l.dokkaebi ? '#3a2d22' : '#33281f';
  }
  function closeCard() { el.cardOverlay.hidden = true; }

  function drawCardPng(l) {
    var W = 900, H = 1200;
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    var grd = g.createLinearGradient(0, 0, W, H);
    grd.addColorStop(0, '#f8efdc');
    grd.addColorStop(0.7, '#efe2c8');
    grd.addColorStop(1, '#e9d9ba');
    g.fillStyle = grd;
    g.fillRect(0, 0, W, H);
    for (var i = 0; i < 2600; i++) {
      g.fillStyle = 'rgba(120,96,60,' + (Math.random() * 0.045) + ')';
      g.fillRect(Math.random() * W, Math.random() * H, 1.3, 1.3);
    }
    g.strokeStyle = 'rgba(58,45,34,.18)';
    g.lineWidth = 1.5;
    g.strokeRect(26.5, 26.5, W - 53, H - 53);
    g.strokeRect(38.5, 38.5, W - 77, H - 77);
    g.fillStyle = '#8a7358';
    g.font = '500 17px "Plus Jakarta Sans", sans-serif';
    g.fillText('WISH BEFORE IT FLIES', 66, 96);
    g.textAlign = 'right';
    g.fillText((t('themes')[l.theme] || 'Hope').toUpperCase(), W - 66, 96);
    g.textAlign = 'left';

    var fs = 44;
    g.fillStyle = '#33281f';
    g.font = '400 ' + fs + 'px "Gowun Batang", serif';
    var words = l.wish.split(/\s+/);
    var lines = [], line = '';
    for (var w = 0; w < words.length; w++) {
      var test = line ? line + ' ' + words[w] : words[w];
      if (g.measureText(test).width > W - 150 && line) { lines.push(line); line = words[w]; }
      else line = test;
    }
    if (line) lines.push(line);
    var y = 280;
    for (var li = 0; li < lines.length && li < 10; li++) {
      g.fillText(lines[li], 72, y + li * fs * 1.6);
    }
    var afterY = y + Math.min(lines.length, 10) * fs * 1.6 + 30;
    g.fillStyle = '#8a7358';
    g.font = '400 20px "Plus Jakarta Sans", sans-serif';
    g.fillText(l.dokkaebi ? '— ' + t('dokkaebi') : (l.mine ? '— ' + t('you') : '— ' + t('from') + ' ' + l.from), 72, afterY);
    g.fillText(l.date, 72, afterY + 34);

    /* the lantern itself, small, at the bottom */
    var sprite = makeLanternSprite(l.theme);
    g.drawImage(sprite, W / 2 - 90, H - 300, 180, 228);
    var glow = glowSprite((THEMES.filter(function (x) { return x.id === l.theme; })[0] || THEMES[0]).glow, 256);
    g.globalAlpha = 0.55;
    g.drawImage(glow, W / 2 - 190, H - 400, 380, 380);
    g.globalAlpha = 1;

    /* seal */
    g.fillStyle = '#B4402F';
    g.fillRect(W - 118, H - 118, 44, 44);
    g.fillStyle = '#FBF2E4';
    g.font = '700 18px "Malgun Gothic", sans-serif';
    g.textAlign = 'center';
    g.fillText('단', W - 96, H - 96);
    g.fillText('비', W - 96, H - 78);
    g.textAlign = 'left';
    return c;
  }

  /* --------------------------------------------------------------- save */
  function saveCanvas(c, name) {
    c.toBlob(function (b) {
      if (!b) return;
      var url = URL.createObjectURL(b);
      var a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
    }, 'image/png');
  }

  function saveSky() {
    var out = document.createElement('canvas');
    out.width = cv.width;
    out.height = cv.height;
    var g = out.getContext('2d');
    g.drawImage(cv, 0, 0);
    g.scale(dpr, dpr);
    /* title, quietly */
    g.fillStyle = 'rgba(255,246,230,.86)';
    g.font = '400 22px "Gowun Batang", serif';
    g.fillText('Wish Before It Flies', 28, vh - 58);
    g.fillStyle = 'rgba(255,238,210,.5)';
    g.font = '400 12px "Plus Jakarta Sans", sans-serif';
    var d = new Date();
    g.fillText('한옥 소원 풍등 · danbi lab · ' + d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0'), 28, vh - 38);
    saveCanvas(out, 'danbi-lantern-sky-' + d.toISOString().slice(0, 10) + '.png');
    toast(t('toastSaved'));
  }

  /* ------------------------------------------------------------ journal */
  function loadJournal() {
    try { journal = JSON.parse(localStorage.getItem('wl_journal') || '[]') || []; } catch (e) { journal = []; }
    renderJournal();
  }
  function saveJournal() {
    try { localStorage.setItem('wl_journal', JSON.stringify(journal.slice(0, 60))); } catch (e) {}
    renderJournal();
  }
  function renderJournal() {
    el.journalCount.textContent = journal.length;
    el.journalEmpty.hidden = journal.length > 0;
    el.journalList.innerHTML = journal.map(function (j, i) {
      var th = THEMES.filter(function (x) { return x.id === j.theme; })[0] || THEMES[0];
      return '<li><button class="journal-item" data-i="' + i + '">' +
        '<i style="background:' + th.color + ';color:' + th.color + '"></i>' +
        '<span><b>' + escapeHtml(j.wish) + '</b><small>' + (t('themes')[j.theme] || '') + ' · ' + j.date + '</small></span>' +
        '<span aria-hidden="true">↗</span></button></li>';
    }).join('');
  }
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ------------------------------------------------------------ sending */
  function sendWish() {
    var text = el.wishInput.value.trim();
    if (!text) { toast(t('toastEmpty')); return; }
    var theme = composer.theme;
    var d = new Date().toISOString().slice(0, 10);
    var l = makeLantern({
      x: clamp(0.5 + rand(-0.06, 0.06), 0.1, 0.9), alt: 0.02, depth: 0.12,
      theme: theme, wish: text, from: '', mine: true, date: d
    });
    l.speed = 0.026;
    lanterns.push(l);
    journal.unshift({ wish: text, theme: theme, date: d });
    saveJournal();

    var p = lanternScreen(l);
    burstSparks(p.x, p.y + p.h * 0.35, 26);
    whoosh();
    chime([523.25, 659.25, 783.99, 1046.5], 0.045);

    closeCompose();
    el.hero.classList.add('is-gone');
    toast(t('toastSent'));
    el.wishInput.value = '';
    updateCounter();
  }

  /* ----------------------------------------------------------- composer */
  function openCompose() {
    el.composeSheet.hidden = false;
    setTimeout(function () { el.wishInput.focus(); }, 120);
    drawPreviewLamp();
  }
  function closeCompose() { el.composeSheet.hidden = true; }
  function drawLanternWishText(g, cx, cy, w, h, text, alpha) {
    if (!text) return;
    var clean = String(text).replace(/\s+/g, ' ').trim();
    if (!clean) return;
    var maxW = w * 0.64;
    var fs = Math.max(7, Math.min(13, w * 0.135));
    g.save();
    g.font = '700 ' + fs.toFixed(1) + 'px "Gowun Batang", Georgia, serif';
    g.fillStyle = 'rgba(46, 28, 12, ' + (alpha || 0.82) + ')';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    var lines = [];
    var cur = '';
    for (var i = 0; i < clean.length; i++) {
      var ch = clean[i];
      if (g.measureText(cur + ch).width > maxW && cur.length > 0) {
        lines.push(cur);
        cur = ch;
        if (lines.length >= 3) break;
      } else {
        cur += ch;
      }
    }
    if (lines.length < 3 && cur) lines.push(cur);
    if (lines.length === 3 && clean.length > lines.join('').length) {
      lines[2] = lines[2].slice(0, -1) + '…';
    }
    var lh = fs * 1.25;
    var startY = cy - ((lines.length - 1) * lh) / 2;
    for (var j = 0; j < lines.length; j++) {
      g.fillText(lines[j], cx, startY + j * lh);
    }
    g.restore();
  }
  function updateCounter() {
    el.charCount.textContent = el.wishInput.value.length;
    el.sendBtn.disabled = !el.wishInput.value.trim();
    drawPreviewLamp();
  }
  function drawPreviewLamp() {
    var c = el.previewLamp;
    var g = c.getContext('2d');
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, c.width, c.height);
    var sprite = makeLanternSprite(composer.theme);
    var th = THEMES.filter(function (x) { return x.id === composer.theme; })[0] || THEMES[0];
    var glow = glowSprite(th.glow, 256);
    g.globalAlpha = 0.85;
    g.drawImage(glow, 10, 20, 200, 200);
    g.globalAlpha = 1;
    g.drawImage(sprite, 58, 22, 104, 132);
    drawLanternWishText(g, 110, 82, 104, 132, el.wishInput.value, 0.86);
  }
  function renderThemes() {
    el.themeRow.innerHTML = THEMES.map(function (th) {
      return '<button type="button" class="theme' + (th.id === composer.theme ? ' on' : '') + '" data-theme="' + th.id + '">' +
        '<i style="background:' + th.color + ';color:' + th.color + '"></i>' + (t('themes')[th.id]) + '</button>';
    }).join('');
  }
  function inspire() {
    var list = t('inspireList');
    var pick = list[Math.floor(Math.random() * list.length)];
    el.wishInput.value = pick;
    updateCounter();
    toast(t('toastInspire'));
  }

  /* ---------------------------------------------------------------- i18n */
  function applyLang() {
    document.documentElement.lang = LANG;
    var d = T[LANG];
    document.querySelectorAll('[data-i18n]').forEach(function (n) {
      var k = n.getAttribute('data-i18n');
      if (d[k] !== undefined) n.textContent = d[k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (n) {
      var k = n.getAttribute('data-i18n-html');
      if (d[k] !== undefined) n.innerHTML = d[k];
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (n) {
      var k = n.getAttribute('data-i18n-ph');
      if (d[k] !== undefined) n.placeholder = d[k];
    });
    document.querySelectorAll('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === LANG ? 'true' : 'false');
    });
    renderThemes();
    renderJournal();
    document.title = LANG === 'ko' ? '한옥 소원 풍등 · WISH BEFORE IT FLIES' : 'Wish Before It Flies · 한옥 소원 풍등';
  }

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('is-on'); }, 2800);
  }

  /* ---------------------------------------------------------------- init */
  function bind() {
    el = {
      hero: document.getElementById('hero'),
      composeSheet: document.getElementById('composeSheet'),
      wishInput: document.getElementById('wishInput'),
      charCount: document.getElementById('charCount'),
      themeRow: document.getElementById('themeRow'),
      previewLamp: document.getElementById('previewLamp'),
      sendBtn: document.getElementById('sendBtn'),
      cardOverlay: document.getElementById('cardOverlay'),
      cardTheme: document.getElementById('cardTheme'),
      cardDate: document.getElementById('cardDate'),
      cardWish: document.getElementById('cardWish'),
      cardFrom: document.getElementById('cardFrom'),
      journal: document.getElementById('journal'),
      journalList: document.getElementById('journalList'),
      journalEmpty: document.getElementById('journalEmpty'),
      journalCount: document.getElementById('journalCount'),
      toast: document.getElementById('toast'),
      hintLine: document.getElementById('hintLine')
    };

    document.getElementById('writeBtn').addEventListener('click', openCompose);
    document.getElementById('beginBtn').addEventListener('click', openCompose);
    document.getElementById('closeCompose').addEventListener('click', closeCompose);
    document.getElementById('cancelBtn').addEventListener('click', closeCompose);
    document.getElementById('inspireBtn').addEventListener('click', inspire);
    document.getElementById('sendBtn').addEventListener('click', sendWish);
    el.wishInput.addEventListener('input', updateCounter);
    el.wishInput.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') sendWish();
    });
    el.themeRow.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.theme') : null;
      if (!b) return;
      composer.theme = b.getAttribute('data-theme');
      renderThemes();
      drawPreviewLamp();
    });

    document.getElementById('closeCard').addEventListener('click', closeCard);
    el.cardOverlay.addEventListener('click', function (e) { if (e.target === el.cardOverlay) closeCard(); });
    document.getElementById('cardKeep').addEventListener('click', function () {
      if (!cardWish) return;
      saveCanvas(drawCardPng(cardWish), 'danbi-wish-card-' + cardWish.date + '.png');
      toast(t('toastCardSaved'));
    });

    document.getElementById('journalBtn').addEventListener('click', function () {
      el.journal.hidden = false;
    });
    document.getElementById('closeJournal').addEventListener('click', function () { el.journal.hidden = true; });
    el.journal.addEventListener('click', function (e) {
      if (e.target === el.journal) { el.journal.hidden = true; return; }
      var b = e.target.closest ? e.target.closest('.journal-item') : null;
      if (!b) return;
      var j = journal[Number(b.getAttribute('data-i'))];
      if (!j) return;
      el.journal.hidden = true;
      openCard({ wish: j.wish, theme: j.theme, date: j.date, mine: true, from: '' });
    });

    document.getElementById('shotBtn').addEventListener('click', saveSky);

    var soundBtn = document.getElementById('soundBtn');
    function paintSound() {
      soundBtn.setAttribute('aria-pressed', audio.on ? 'true' : 'false');
      soundBtn.setAttribute('aria-label', audio.on ? 'Sound on' : 'Sound off');
    }
    soundBtn.addEventListener('click', function () {
      audio.on = !audio.on;
      paintSound();
      if (audio.on) {
        ensureAudio();
        chime([659.25, 987.77], 0.03);
        toast(t('toastSound'));
      } else toast(t('toastMute'));
      try { localStorage.setItem('wl_sound', audio.on ? '1' : '0'); } catch (e) {}
    });
    try { audio.on = localStorage.getItem('wl_sound') === '1'; } catch (e) {}
    paintSound();

    document.querySelectorAll('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        LANG = b.getAttribute('data-lang');
        try { localStorage.setItem('wl_lang', LANG); } catch (e) {}
        applyLang();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeCompose(); closeCard();
        el.journal.hidden = true;
      }
    });

    window.addEventListener('resize', function () {
      resize();
      buildSky();
    });
  }

  function boot() {
    bind();
    resize();
    seedSky();
    loadJournal();
    applyLang();
    /* a lantern sprite per theme is made up front so the first rise is smooth */
    THEMES.forEach(function (th) { makeLanternSprite(th.id); glowSprite(th.glow, 256); });
    requestAnimationFrame(frame);
    setTimeout(function () {
      if (el.hintLine) el.hintLine.classList.add('is-faint');
    }, 9000);
    window.__lanternReady = true;
    window.__lanternDebug = { sprite: makeLanternSprite, glow: glowSprite, THEMES: THEMES, lanterns: function () { return lanterns; } };
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
