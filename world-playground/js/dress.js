/* ==========================================================================
   WORLD PLAYGROUND — 1 · World Dress-Up
   ========================================================================== */
(function () {
  'use strict';

  var A = window.WPArtDress;
  var DRESS = A.DRESS;
  var CODES = A.CODES;

  var HAIR = { kr: '#3B2A26', jp: '#2E2422', vn: '#2B2222', tw: '#2A2220', in: '#2A1F1C', uk: '#96552F', ma: '#3A2A24', mx: '#3B2A22' };

  var SCENES = [
    { id: 'palace', name: { en: 'Palace', ko: '궁궐' }, accent: '#E8B98A' },
    { id: 'garden', name: { en: 'Garden', ko: '정원' }, accent: '#8FCFB0' },
    { id: 'night',  name: { en: 'Night', ko: '밤' }, accent: '#8E7BC0' },
    { id: 'studio', name: { en: 'Studio', ko: '스튜디오' }, accent: '#C9B8E8' }
  ];

  var NOTES = {
    kr: {
      en: 'A short jeogori over a wide chima, gathered at the chest and closed with one goreum ribbon.',
      ko: '짧은 저고리 위에 넓게 퍼지는 치마. 가슴에서 여며 고름 하나로 매듭을 짓습니다.'
    },
    jp: {
      en: 'A kimono wraps left over right and is held by an obi sash — the bow belongs at the back, never the front.',
      ko: '기모노는 왼쪽 자락을 위로 여미고 오비로 허리를 잡습니다. 매듭은 앞이 아니라 뒤에 옵니다.'
    },
    vn: {
      en: 'Áo dài: a long tunic with side slits, worn over white silk trousers — made for a bicycle, not a ballroom.',
      ko: '아오자이: 옆이 갈라진 긴 저고리에 흰 비단 바지를 받쳐 입어요. 무도회보다 자전거에 어울리는 옷입니다.'
    },
    tw: {
      en: 'The qipao is cut from one piece, with a mandarin collar and a slit that starts at the knee.',
      ko: '치파오는 한 폭으로 재단하고 만다린 칼라를 세웁니다. 옆트임은 무릎부터 시작해요.'
    },
    in: {
      en: 'A sari is six metres of unstitched cloth — pleated at the waist, thrown over the left shoulder.',
      ko: '사리는 박지 않은 여섯 미터의 천이에요. 허리에서 주름을 잡아 왼쪽 어깨로 넘깁니다.'
    },
    uk: {
      en: 'A kilt is pleated at the back and flat at the front, with a sporran where the pockets would be.',
      ko: '킬트는 뒤는 주름, 앞은 평평하게. 주머니 자리에는 스포런을 답니다.'
    },
    ma: {
      en: 'The kaftan falls to the floor in one line, its centre band of embroidery called sfifa.',
      ko: '카프탄은 발목까지 한 줄로 떨어지고, 가운데 자수 띠를 스피파라고 불러요.'
    },
    mx: {
      en: 'The folkloric dress carries ribbons at the hem, so the skirt flares wider every time it turns.',
      ko: '민속 의상의 치맛단에는 리본이 달려 있어, 돌 때마다 치마가 크게 휘어져요.'
    }
  };

  var state = { country: 'kr', pal: 0, skin: 1, scene: 'palace', hat: true, prop: true };

  function accent() {
    return DRESS[state.country].palettes[state.pal].c;
  }

  function buildSVG() {
    var d = DRESS[state.country];
    var c = d.palettes[state.pal] || d.palettes[0];
    var skin = A.SKINS[state.skin] ? A.SKINS[state.skin].hex : A.SKINS[1].hex;
    var hs = A.hair(d.hairStyle, HAIR[state.country] || '#3B2A26');
    var parts = d.art(c, skin);
    var scene = A.scene(state.scene, c.c);

    var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 620" width="400" height="620">';
    out += scene;
    out += hs.back;
    out += parts.back || '';
    out += parts.main || '';
    out += parts.front || '';
    out += A.head(skin);
    out += hs.front;
    if (state.hat) out += d.headwear(c);
    if (state.prop) out += d.prop(c, skin);
    out += '</svg>';
    return out;
  }

  /* ---------------------------------------------------------------- render */
  function paint() {
    var stage = WP.q('#dressStage');
    if (!stage) return;
    stage.innerHTML = buildSVG();
    var d = DRESS[state.country];
    var c = d.palettes[state.pal];
    WP.q('#dressNote').textContent = WP.tx(d.name) + ' · ' + WP.tx(d.garment) + ' — ' + WP.tx(NOTES[state.country]);
    WP.q('#dressColorName').textContent = WP.tx(c.name);
    WP.save('dress', state);
  }

  function paintControls() {
    var wrap = WP.q('#dressCountries');
    wrap.innerHTML = '';
    CODES.forEach(function (code) {
      var d = DRESS[code];
      var b = WP.el('button', 'chip' + (code === state.country ? ' is-on' : ''));
      b.type = 'button';
      b.innerHTML = '<span class="c-dot" style="--c:' + d.palettes[0].c + '"></span>' +
        '<span class="c-tx">' + WP.esc(WP.tx(d.name)) + '<small>' + WP.esc(WP.tx(d.garment)) + '</small></span>';
      b.addEventListener('click', function () {
        state.country = code;
        state.pal = 0;
        paintControls();
        paint();
      });
      wrap.appendChild(b);
    });

    var sw = WP.q('#dressColors');
    sw.innerHTML = '';
    DRESS[state.country].palettes.forEach(function (p, i) {
      var b = WP.el('button', 'swatch' + (i === state.pal ? ' is-on' : ''));
      b.type = 'button';
      b.style.setProperty('--sw', p.a);
      b.style.setProperty('--sw2', p.b);
      b.setAttribute('aria-label', WP.tx(p.name));
      b.title = WP.tx(p.name);
      b.innerHTML = '<span></span>';
      b.addEventListener('click', function () {
        state.pal = i;
        paintControls();
        paint();
      });
      sw.appendChild(b);
    });

    var sk = WP.q('#dressSkin');
    sk.innerHTML = '';
    A.SKINS.forEach(function (s, i) {
      var b = WP.el('button', 'dot' + (i === state.skin ? ' is-on' : ''));
      b.type = 'button';
      b.style.setProperty('--sk', s.hex);
      b.setAttribute('aria-label', s.id);
      b.addEventListener('click', function () {
        state.skin = i;
        paintControls();
        paint();
      });
      sk.appendChild(b);
    });

    var sc = WP.q('#dressScenes');
    sc.innerHTML = '';
    SCENES.forEach(function (s) {
      var b = WP.el('button', 'chip' + (s.id === state.scene ? ' is-on' : ''));
      b.type = 'button';
      b.textContent = WP.tx(s.name);
      b.addEventListener('click', function () {
        state.scene = s.id;
        paintControls();
        paint();
      });
      sc.appendChild(b);
    });

    var hat = WP.q('#dressHat'), prop = WP.q('#dressProp');
    hat.setAttribute('aria-pressed', state.hat ? 'true' : 'false');
    prop.setAttribute('aria-pressed', state.prop ? 'true' : 'false');
  }

  /* ------------------------------------------------------------------ card */
  async function makeCard() {
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    var d = DRESS[state.country];
    var c = d.palettes[state.pal];
    var W = 1080, H = 1350;
    var cv = WP.canvas(W, H);
    var ctx = cv.getContext('2d');
    WP.paper(ctx, W, H, { top: '#FFFDF8', bottom: '#FFF1E4' });

    var accent = c.c;

    /* corner sticker dots */
    ctx.save();
    ctx.globalAlpha = 0.5;
    [[92, 92], [W - 92, 92], [92, H - 92], [W - 92, H - 92]].forEach(function (p, i) {
      ctx.fillStyle = i % 2 ? c.b : c.a;
      ctx.beginPath(); ctx.arc(p[0], p[1], 7, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    /* header */
    WP.text(ctx, 'W O R L D   P L A Y G R O U N D', W / 2, 96, { size: 15, weight: 800, align: 'center', color: '#B0836F', letter: 1.2 });
    WP.text(ctx, '단비 세계 놀이터', W / 2, 126, { size: 13, weight: 600, align: 'center', color: '#BFA697', family: '"Gowun Batang",serif' });

    var title = WP.tx(d.name) + ' · ' + WP.tx(d.garment);
    WP.text(ctx, title, W / 2, 212, { size: 58, weight: 800, align: 'center', color: '#3E3346' });

    var palLine = WP.tx(c.name);
    WP.text(ctx, palLine, W / 2, 254, { size: 20, weight: 500, align: 'center', color: '#8E7A8B' });

    /* art panel */
    var ax = 250, ay = 292, aw = 580, ah = 899;
    ctx.save();
    WP.roundRect(ctx, ax, ay, aw, ah, 34);
    ctx.clip();
    try {
      var img = await WP.svgToImage(buildSVG());
      ctx.drawImage(img, ax, ay, aw, ah);
    } catch (e) { /* keep blank paper */ }
    ctx.restore();
    ctx.save();
    WP.roundRect(ctx, ax, ay, aw, ah, 34);
    ctx.strokeStyle = 'rgba(150,110,120,.28)';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    /* stamp */
    ctx.save();
    ctx.translate(W - 150, 210);
    ctx.rotate(-0.16);
    ctx.strokeStyle = hexA(accent, 0.85);
    ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(0, 0, 66, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();
    WP.text(ctx, d.flag, 0, -6, { size: 30, weight: 800, align: 'center', color: hexA(accent, 1) });
    WP.text(ctx, String(new Date().getFullYear()), 0, 30, { size: 16, weight: 700, align: 'center', color: hexA(accent, 0.9) });
    ctx.restore();

    /* footer note */
    var note = WP.tx(NOTES[state.country]);
    var lines = WP.wrap(ctx, note, 780, 21, 500);
    lines.slice(0, 2).forEach(function (line, i) {
      WP.text(ctx, line, W / 2, 1236 + i * 30, { size: 21, weight: 500, align: 'center', color: '#6E6178' });
    });

    WP.text(ctx, 'DANBI LAB  ·  ymi9595-tech.github.io/ymi9595/world-playground', W / 2, H - 62,
      { size: 13, weight: 600, align: 'center', color: '#B5A2AD', letter: 0.6 });

    return { canvas: cv, name: d };
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }

  /* ------------------------------------------------------------------ init */
  function init() {
    var saved = WP.load('dress', null);
    if (saved && DRESS[saved.country]) state = Object.assign(state, saved);

    paintControls();
    paint();

    WP.q('#dressHat').addEventListener('click', function () {
      state.hat = !state.hat;
      this.setAttribute('aria-pressed', state.hat ? 'true' : 'false');
      paint();
    });
    WP.q('#dressProp').addEventListener('click', function () {
      state.prop = !state.prop;
      this.setAttribute('aria-pressed', state.prop ? 'true' : 'false');
      paint();
    });
    WP.q('#dressRandom').addEventListener('click', function () {
      state.country = CODES[Math.floor(Math.random() * CODES.length)];
      state.pal = Math.floor(Math.random() * 3);
      state.skin = Math.floor(Math.random() * A.SKINS.length);
      var sc = SCENES[Math.floor(Math.random() * SCENES.length)];
      state.scene = sc.id;
      state.hat = Math.random() > 0.3;
      state.prop = Math.random() > 0.3;
      paintControls();
      paint();
    });
    WP.q('#dressSave').addEventListener('click', async function () {
      var btn = this;
      btn.disabled = true;
      var r = await makeCard();
      await WP.download(r.canvas, 'world-dress-' + WP.slug(r.name.en) + '-' + WP.slug(WP.tx(r.name.garment)) + '.png');
      btn.disabled = false;
      WP.toast(WP.lang === 'ko' ? '카드를 저장했어요' : 'Card saved');
      WP.track('wp_dress_save', { country: state.country });
    });
    WP.q('#dressShare').addEventListener('click', function () {
      WP.share('I dressed a ' + WP.tx(DRESS[state.country].garment) + ' — World Playground');
    });
  }

  function lang() {
    paintControls();
    paint();
  }

  WP.register('dress', { init: init, lang: lang });
})();
