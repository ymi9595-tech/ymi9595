/* ==========================================================================
   WORLD PLAYGROUND — 1 · World Dress-Up
   Eight painted models, eight wardrobes, three colourways, four rooms.
   Each model is a transparent cut-out (img/dress/models/{country}-{n}.webp);
   the room is a painted backdrop, and the card is composed on a canvas.
   ========================================================================== */
(function () {
  'use strict';

  var DIR = 'img/dress/models/';

  var SCENES = [
    { id: 'palace', name: { en: 'Palace', ko: '궁궐' } },
    { id: 'garden', name: { en: 'Garden', ko: '정원' } },
    { id: 'night',  name: { en: 'Night', ko: '밤' } },
    { id: 'studio', name: { en: 'Studio', ko: '스튜디오' } }
  ];

  /* ------------------------------------------------------------- countries */
  var COUNTRIES = [
    {
      code: 'kr',
      name: { en: 'Korea', ko: '대한민국' },
      garment: { en: 'Hanbok', ko: '한복' },
      note: {
        en: 'A short jeogori over a wide chima, gathered at the chest and closed with one goreum ribbon.',
        ko: '짧은 저고리 위에 넓게 퍼지는 치마. 가슴에서 여며 고름 하나로 매듭을 짓습니다.'
      },
      palettes: [
        { a: '#A8C8B8', b: '#E08090', c: '#E9808C', name: { en: 'Mint & rose', ko: '민트 저고리 · 로즈 치마' } },
        { a: '#CFE0D5', b: '#22375A', c: '#B08A3E', name: { en: 'Jade & indigo', ko: '옥빛 저고리 · 쪽빛 치마' } },
        { a: '#F2EBDD', b: '#B0A0C0', c: '#8A6FA8', name: { en: 'Ivory & lilac', ko: '아이보리 · 라일락' } }
      ]
    },
    {
      code: 'jp',
      name: { en: 'Japan', ko: '일본' },
      garment: { en: 'Kimono', ko: '기모노' },
      note: {
        en: 'A kimono wraps left over right and is held by an obi sash — the bow belongs at the back, never the front.',
        ko: '기모노는 왼쪽 자락을 위로 여미고 오비로 허리를 잡습니다. 매듭은 앞이 아니라 뒤에 옵니다.'
      },
      palettes: [
        { a: '#33436B', b: '#EFC3CC', c: '#D9A441', name: { en: 'Indigo & sakura', ko: '쪽빛 · 벚꽃' } },
        { a: '#8E2B33', b: '#E3C079', c: '#3A4A78', name: { en: 'Red & gold', ko: '홍색 · 금색' } },
        { a: '#93A48A', b: '#EFE2CE', c: '#C4675A', name: { en: 'Sage & cream', ko: '세이지 · 크림' } }
      ]
    },
    {
      code: 'vn',
      name: { en: 'Vietnam', ko: '베트남' },
      garment: { en: 'Áo dài', ko: '아오자이' },
      note: {
        en: 'Áo dài: a long tunic with side slits, worn over white silk trousers — made for a bicycle, not a ballroom.',
        ko: '아오자이: 옆이 갈라진 긴 저고리에 흰 비단 바지를 받쳐 입어요. 무도회보다 자전거에 어울리는 옷입니다.'
      },
      palettes: [
        { a: '#FBFBF8', b: '#D9E4EE', c: '#2E6E8E', name: { en: 'White silk', ko: '흰 비단' } },
        { a: '#98151A', b: '#EFE0CC', c: '#E2B65C', name: { en: 'Lotus red', ko: '연꽃 붉은빛' } },
        { a: '#B0D0F0', b: '#F7F8F5', c: '#4E7CA8', name: { en: 'Sky blue', ko: '하늘빛' } }
      ]
    },
    {
      code: 'tw',
      name: { en: 'Taiwan', ko: '대만' },
      garment: { en: 'Qipao', ko: '치파오' },
      note: {
        en: 'The qipao is cut from one piece, with a mandarin collar and a slit that starts at the knee.',
        ko: '치파오는 한 폭으로 재단하고 만다린 칼라를 세웁니다. 옆트임은 무릎부터 시작해요.'
      },
      palettes: [
        { a: '#8E1B2A', b: '#DDB86E', c: '#C9A05C', name: { en: 'Crimson & gold', ko: '진홍 · 금빛' } },
        { a: '#20604E', b: '#EFE0C9', c: '#B99A55', name: { en: 'Jade', ko: '옥색' } },
        { a: '#502A48', b: '#D8A8B0', c: '#8E5068', name: { en: 'Plum', ko: '자두빛' } }
      ]
    },
    {
      code: 'in',
      name: { en: 'India', ko: '인도' },
      garment: { en: 'Sari', ko: '사리' },
      note: {
        en: 'A sari is six metres of unstitched cloth — pleated at the waist, thrown over the left shoulder.',
        ko: '사리는 박지 않은 여섯 미터의 천이에요. 허리에서 주름을 잡아 왼쪽 어깨로 넘깁니다.'
      },
      palettes: [
        { a: '#E07010', b: '#D96A86', c: '#EFC978', name: { en: 'Marigold', ko: '메리골드' } },
        { a: '#B01040', b: '#E0BE6E', c: '#F2DCA8', name: { en: 'Magenta & gold', ko: '마젠타 · 금빛' } },
        { a: '#106058', b: '#C9AE55', c: '#EFD9A0', name: { en: 'Teal', ko: '청록' } }
      ]
    },
    {
      code: 'uk',
      name: { en: 'Scotland', ko: '스코틀랜드' },
      garment: { en: 'Kilt', ko: '킬트' },
      note: {
        en: 'A kilt is pleated at the back and flat at the front, with a sporran where the pockets would be.',
        ko: '킬트는 뒤는 주름, 앞은 평평하게. 주머니 자리에는 스포런을 답니다.'
      },
      palettes: [
        { a: '#35543F', b: '#8E3B3B', c: '#D8B96A', name: { en: 'Green tartan', ko: '초록 타탄' } },
        { a: '#7E2F33', b: '#22304A', c: '#E6C46A', name: { en: 'Red tartan', ko: '붉은 타탄' } },
        { a: '#6A6E72', b: '#3A4750', c: '#D9C8A9', name: { en: 'Grey tartan', ko: '회색 타탄' } }
      ]
    },
    {
      code: 'ma',
      name: { en: 'Morocco', ko: '모로코' },
      garment: { en: 'Kaftan', ko: '카프탄' },
      note: {
        en: 'The kaftan falls to the floor in one line, its centre band of embroidery called sfifa.',
        ko: '카프탄은 발목까지 한 줄로 떨어지고, 가운데 자수 띠를 스피파라고 불러요.'
      },
      palettes: [
        { a: '#24387F', b: '#D3AF62', c: '#E8CF98', name: { en: 'Cobalt & gold', ko: '코발트 · 금빛' } },
        { a: '#10604A', b: '#D3AF62', c: '#E8CF98', name: { en: 'Emerald', ko: '에메랄드' } },
        { a: '#B05030', b: '#E6C79E', c: '#C99060', name: { en: 'Terracotta', ko: '테라코타' } }
      ]
    },
    {
      code: 'mx',
      name: { en: 'Mexico', ko: '멕시코' },
      garment: { en: 'Folkloric dress', ko: '민속 의상' },
      note: {
        en: 'The folkloric dress carries ribbons at the hem, so the skirt flares wider every time it turns.',
        ko: '민속 의상의 치맛단에는 리본이 달려 있어, 돌 때마다 치마가 크게 휘어져요.'
      },
      palettes: [
        { a: '#F0E0C8', b: '#B02020', c: '#2E8B57', name: { en: 'Folkloric', ko: '민속 빛' } },
        { a: '#F2C6D2', b: '#4A2C60', c: '#F2A03D', name: { en: 'Fiesta', ko: '피에스타' } },
        { a: '#EFE3CE', b: '#104060', c: '#E4A11B', name: { en: 'Coast', ko: '해안' } }
      ]
    }
  ];

  var state = { country: 'kr', pal: 0, scene: 'palace' };

  function country(code) {
    for (var i = 0; i < COUNTRIES.length; i++) if (COUNTRIES[i].code === code) return COUNTRIES[i];
    return COUNTRIES[0];
  }
  function palette(d, i) { return d.palettes[i] || d.palettes[0]; }
  function src(d, i) { return DIR + d.code + '-' + ((i || 0) + 1) + '.webp'; }

  /* ---------------------------------------------------------------- cache */
  var cache = {};
  function preload(path) {
    if (!path || cache[path]) return;
    var im = new Image();
    im.decoding = 'async';
    im.src = path;
    cache[path] = im;
  }

  /* --------------------------------------------------------------- shadow */
  function layoutShadow() {
    var fig = WP.q('#dressFig'), sh = WP.q('#dressShadow');
    if (!fig || !sh || !fig.naturalWidth) return;
    var r = fig.getBoundingClientRect();
    if (!r.width) return;
    sh.style.width = Math.round(r.width * 0.68) + 'px';
    sh.style.height = Math.round(Math.max(9, r.width * 0.055)) + 'px';
  }

  /* --------------------------------------------------------------- render */
  function paint() {
    var stage = WP.q('#dressStage');
    if (!stage) return;
    var d = country(state.country);
    var p = palette(d, state.pal);

    stage.style.backgroundImage = 'url("img/dress/bg-' + state.scene + '.jpg")';
    stage.dataset.scene = state.scene;

    var fig = WP.q('#dressFig');
    var want = src(d, state.pal);
    if (fig.getAttribute('src') !== want) {
      fig.classList.remove('is-in');
      fig.onload = function () {
        fig.classList.add('is-in');
        layoutShadow();
      };
      fig.src = want;
    } else if (fig.complete) {
      fig.classList.add('is-in');
      layoutShadow();
    }
    fig.alt = WP.tx(d.name) + ' · ' + WP.tx(d.garment) + ' — ' + WP.tx(p.name);

    var stage2 = WP.q('#dressNote');
    if (stage2) stage2.textContent = WP.tx(d.name) + ' · ' + WP.tx(d.garment) + ' — ' + WP.tx(d.note);
    var cn = WP.q('#dressColorName');
    if (cn) cn.textContent = WP.tx(p.name);

    preload(src(d, 0)); preload(src(d, 1)); preload(src(d, 2));
    WP.save('dress', state);
  }

  function paintControls() {
    var wrap = WP.q('#dressCountries');
    wrap.innerHTML = '';
    COUNTRIES.forEach(function (d) {
      var b = WP.el('button', 'chip' + (d.code === state.country ? ' is-on' : ''));
      b.type = 'button';
      b.innerHTML = '<span class="c-dot" style="--c:' + d.palettes[0].b + '"></span>' +
        '<span class="c-tx">' + WP.esc(WP.tx(d.name)) + '<small>' + WP.esc(WP.tx(d.garment)) + '</small></span>';
      b.addEventListener('click', function () {
        state.country = d.code;
        state.pal = 0;
        paintControls();
        paint();
      });
      b.addEventListener('mouseenter', function () { preload(src(d, 0)); });
      b.addEventListener('focus', function () { preload(src(d, 0)); });
      wrap.appendChild(b);
    });

    var sw = WP.q('#dressColors');
    sw.innerHTML = '';
    country(state.country).palettes.forEach(function (p, i) {
      var b = WP.el('button', 'swatch' + (i === state.pal ? ' is-on' : ''));
      b.type = 'button';
      b.style.setProperty('--sw', p.b);
      b.style.setProperty('--sw2', p.a);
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
  }

  /* ------------------------------------------------------------------ card */
  function loadImg(path) {
    return new Promise(function (resolve, reject) {
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { reject(new Error('missing ' + path)); };
      im.src = path;
    });
  }

  async function makeCard() {
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    var d = country(state.country);
    var p = palette(d, state.pal);
    var W = 1080, H = 1350;
    var cv = WP.canvas(W, H);
    var ctx = cv.getContext('2d');

    /* painted room, full bleed */
    var bg = null;
    try { bg = await loadImg('img/dress/bg-' + state.scene + '.jpg'); } catch (e) { /* paper fallback */ }
    if (bg) {
      var r = Math.max(W / bg.width, H / bg.height);
      var bw = bg.width * r, bh = bg.height * r;
      ctx.drawImage(bg, (W - bw) / 2, (H - bh) / 2, bw, bh);
    } else {
      WP.paper(ctx, W, H, { top: '#FFFDF8', bottom: '#FFF1E4' });
    }

    /* paper veils so the type stays readable */
    var top = ctx.createLinearGradient(0, 0, 0, 400);
    top.addColorStop(0, 'rgba(255,252,246,.94)');
    top.addColorStop(.55, 'rgba(255,252,246,.70)');
    top.addColorStop(1, 'rgba(255,252,246,0)');
    ctx.fillStyle = top; ctx.fillRect(0, 0, W, 400);
    var bot = ctx.createLinearGradient(0, H - 250, 0, H);
    bot.addColorStop(0, 'rgba(255,252,246,0)');
    bot.addColorStop(.55, 'rgba(255,252,246,.74)');
    bot.addColorStop(1, 'rgba(255,252,246,.95)');
    ctx.fillStyle = bot; ctx.fillRect(0, H - 250, W, 250);

    /* the model, feet on the floor line */
    var feet = 1200;
    try {
      var img = await loadImg(src(d, state.pal));
      var fh = 980;
      var fw = fh * img.naturalWidth / img.naturalHeight;
      var figTop = feet - fh * (1 - 40 / 1500);

      /* contact shadow — a soft pool, no wider than the feet are apart */
      ctx.save();
      var srx = Math.max(64, fw * 0.27), sry = Math.max(13, fw * 0.034);
      var g = ctx.createRadialGradient(W / 2, feet - 6, 2, W / 2, feet - 6, srx);
      g.addColorStop(0, 'rgba(52,34,44,.22)');
      g.addColorStop(.5, 'rgba(52,34,44,.10)');
      g.addColorStop(1, 'rgba(52,34,44,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(W / 2, feet - 6, srx, sry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.save();
      if (state.scene === 'night' && 'filter' in ctx) ctx.filter = 'brightness(.94) saturate(.97)';
      ctx.drawImage(img, (W - fw) / 2, figTop, fw, fh);
      ctx.restore();
    } catch (e) { /* keep the room */ }

    /* header */
    WP.text(ctx, 'W O R L D   P L A Y G R O U N D', W / 2, 86, { size: 15, weight: 800, align: 'center', color: '#A98D7E', letter: 1.4 });
    WP.text(ctx, '단비 세계 놀이터', W / 2, 116, { size: 14, weight: 600, align: 'center', color: '#BCA695', family: '"Gowun Batang",serif' });

    WP.text(ctx, WP.tx(d.name) + ' · ' + WP.tx(d.garment), W / 2, 190, { size: 56, weight: 800, align: 'center', color: '#3B3040' });
    WP.text(ctx, WP.tx(p.name), W / 2, 230, { size: 21, weight: 500, align: 'center', color: '#8B7688' });

    /* footer note */
    var note = WP.tx(d.note);
    var lines = WP.wrap(ctx, note, 830, 22, 500);
    lines.slice(0, 2).forEach(function (line, i) {
      WP.text(ctx, line, W / 2, 1244 + i * 31, { size: 22, weight: 500, align: 'center', color: '#6B5E75' });
    });

    WP.text(ctx, 'DANBI LAB  ·  ymi9595-tech.github.io/ymi9595/world-playground', W / 2, H - 50,
      { size: 13, weight: 600, align: 'center', color: '#A693A0', letter: 0.6 });

    return { canvas: cv, name: d, pal: p };
  }

  /* ------------------------------------------------------------------ init */
  function init() {
    var stage = WP.q('#dressStage');
    if (stage) {
      stage.innerHTML =
        '<span class="dress-shadow" id="dressShadow" aria-hidden="true"></span>' +
        '<img class="dress-fig" id="dressFig" alt="" decoding="async">';
    }

    var saved = WP.load('dress', null);
    if (saved && country(saved.country).code === saved.country) {
      state.country = saved.country;
      state.pal = Math.min(2, Math.max(0, saved.pal | 0));
      state.scene = saved.scene || 'palace';
    }

    paintControls();
    paint();

    window.addEventListener('resize', layoutShadow);

    WP.q('#dressRandom').addEventListener('click', function () {
      state.country = COUNTRIES[Math.floor(Math.random() * COUNTRIES.length)].code;
      state.pal = Math.floor(Math.random() * 3);
      var sc = SCENES[Math.floor(Math.random() * SCENES.length)];
      state.scene = sc.id;
      paintControls();
      paint();
    });

    WP.q('#dressSave').addEventListener('click', async function () {
      var btn = this;
      btn.disabled = true;
      try {
        var r = await makeCard();
        await WP.download(r.canvas, 'world-dress-' + r.name.code + '-' + WP.slug(r.pal.name.en) + '.png');
        WP.toast(WP.lang === 'ko' ? '카드를 저장했어요' : 'Card saved');
        WP.track('wp_dress_save', { country: state.country, palette: state.pal });
      } catch (e) {
        WP.toast(WP.lang === 'ko' ? '저장하지 못했어요' : 'Could not save');
      }
      btn.disabled = false;
    });

    WP.q('#dressShare').addEventListener('click', function () {
      var d = country(state.country);
      WP.share('I dressed a ' + WP.tx(d.garment) + ' — World Playground');
    });

    /* warm the rest of the wardrobe once the page is quiet */
    setTimeout(function () {
      COUNTRIES.forEach(function (d) { preload(src(d, 0)); });
    }, 2600);
  }

  function lang() {
    paintControls();
    paint();
  }

  WP.register('dress', { init: init, lang: lang });
})();
