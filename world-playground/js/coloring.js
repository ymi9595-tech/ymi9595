/* ==========================================================================
   WORLD PLAYGROUND — 3 · World City Coloring
   ========================================================================== */
(function () {
  'use strict';

  var CITIES = window.WPArtCity.CITIES;

  var PALETTE = [
    '#FFFFFF', '#F7E8D5', '#FFD3B6', '#FF9E7D', '#F4704C', '#D94F5C',
    '#C0302A', '#E4574B', '#F2C14E', '#F5B32D', '#E9C46A', '#D9B26A',
    '#B7D968', '#7BB661', '#2F7A46', '#8FCFB0', '#2EC4B6', '#5FC0D8',
    '#7FC8F8', '#3E7BBB', '#2F4270', '#B9A0E8', '#E9A8C9', '#3B3038'
  ];

  var state = { city: 0, color: 3 };
  var history = [];
  var painting = false;

  function prep(inner) {
    return inner
      .replace(/class="rg"/g, 'class="rg" data-rg="1" fill="#FFFFFF" stroke="#3B3038" stroke-width="3.4" stroke-linejoin="round"')
      .replace(/class="bgr"/g, 'class="rg" data-rg="1" fill="#FFFFFF" stroke="none"')
      .replace(/class="ln"/g, 'class="ln" fill="none" stroke="#3B3038" stroke-width="2.6" stroke-linecap="round"');
  }

  function svgDoc() {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">' +
      '<rect width="600" height="600" fill="#FFFFFF"/>' + prep(CITIES[state.city].svg) + '</svg>';
  }

  function paint() {
    var stage = WP.q('#colorStage');
    if (!stage) return;
    stage.innerHTML = svgDoc();
    stage.querySelector('svg').removeAttribute('width');
    stage.querySelector('svg').removeAttribute('height');
    stage.querySelector('svg').style.width = '100%';
    stage.querySelector('svg').style.height = 'auto';
    stage.querySelector('svg').style.display = 'block';
    var d = CITIES[state.city];
    WP.q('#colorNote').textContent = WP.tx(d.city) + ' · ' + WP.tx(d.name);
    WP.save('color', state);
  }

  function currentColor() { return PALETTE[state.color]; }

  function applyFill(el) {
    if (!el || !el.getAttribute('data-rg')) return;
    var prev = el.getAttribute('fill');
    var next = currentColor();
    if (prev === next) return;
    history.push([el, prev]);
    if (history.length > 400) history.shift();
    el.setAttribute('fill', next);
  }

  function paintCities() {
    var wrap = WP.q('#colorCities');
    wrap.innerHTML = '';
    CITIES.forEach(function (d, i) {
      var b = WP.el('button', 'chip' + (i === state.city ? ' is-on' : ''));
      b.type = 'button';
      b.innerHTML = '<span class="c-dot" style="--c:' + ['#D8505C', '#B33A3A', '#1F7A8C', '#2F6E5E', '#C0552F', '#3D5A80'][i] + '"></span>' +
        '<span class="c-tx"><b>' + WP.esc(WP.tx(d.city)) + '</b><small>' + WP.esc(WP.tx(d.name)) + '</small></span>';
      b.addEventListener('click', function () {
        state.city = i;
        history = [];
        paintCities();
        paint();
      });
      wrap.appendChild(b);
    });
  }

  function paintPalette() {
    var wrap = WP.q('#colorPalette');
    wrap.innerHTML = '';
    PALETTE.forEach(function (hex, i) {
      var b = WP.el('button', 'pal-tile' + (i === state.color ? ' is-on' : ''));
      b.type = 'button';
      b.style.setProperty('--p', hex);
      b.setAttribute('aria-label', hex);
      if (hex === '#FFFFFF') b.classList.add('is-eraser');
      b.addEventListener('click', function () {
        state.color = i;
        paintPalette();
      });
      wrap.appendChild(b);
    });
    WP.q('#colorSwatchName').textContent = PALETTE[state.color].toUpperCase();
  }

  /* ------------------------------------------------------------------ card */
  async function makeCard() {
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    var d = CITIES[state.city];
    var W = 1080, H = 1350;
    var cv = WP.canvas(W, H);
    var ctx = cv.getContext('2d');
    WP.paper(ctx, W, H, { top: '#FFFFFF', bottom: '#FFF8F1' });

    WP.text(ctx, 'W O R L D   C I T Y   C O L O R I N G', W / 2, 92, { size: 14, weight: 800, align: 'center', color: '#B0836F', letter: 1.1 });
    WP.text(ctx, WP.tx(d.city) + ' · ' + WP.tx(d.name), W / 2, 152, { size: 42, weight: 800, align: 'center', color: '#3E3346' });

    try {
      var img = await WP.svgToImage(svgDoc());
      ctx.drawImage(img, 90, 196, 900, 900);
      ctx.save();
      ctx.strokeStyle = 'rgba(150,110,120,.28)';
      ctx.lineWidth = 2;
      ctx.strokeRect(90, 196, 900, 900);
      ctx.restore();
    } catch (e) { /* noop */ }

    var lines = WP.wrap(ctx, WP.tx(d.note), 860, 19, 500);
    lines.slice(0, 3).forEach(function (line, i) {
      WP.text(ctx, line, W / 2, 1152 + i * 27, { size: 19, weight: 500, align: 'center', color: '#6E6178' });
    });

    WP.text(ctx, 'DANBI LAB  ·  WORLD PLAYGROUND', W / 2, H - 58,
      { size: 13, weight: 600, align: 'center', color: '#B5A2AD', letter: 0.6 });

    return { canvas: cv, name: d };
  }

  /* ----------------------------------------------------------------- init */
  function init() {
    var saved = WP.load('color', null);
    if (saved && CITIES[saved.city]) state = Object.assign(state, saved);

    paintCities();
    paintPalette();
    paint();

    var stage = WP.q('#colorStage');
    stage.addEventListener('pointerdown', function (e) {
      var el = e.target;
      if (el && el.getAttribute && el.getAttribute('data-rg')) {
        painting = true;
        applyFill(el);
        e.preventDefault();
      }
    });
    stage.addEventListener('pointerover', function (e) {
      if (!painting) return;
      var el = e.target;
      if (el && el.getAttribute && el.getAttribute('data-rg')) applyFill(el);
    });
    window.addEventListener('pointerup', function () { painting = false; });
    window.addEventListener('pointercancel', function () { painting = false; });

    WP.q('#colorShare').addEventListener('click', function () {
      WP.share('I coloured ' + WP.tx(CITIES[state.city].name) + ' — World City Coloring, World Playground');
    });
    WP.q('#colorUndo').addEventListener('click', function () {
      var last = history.pop();
      if (!last) { WP.toast(WP.lang === 'ko' ? '되돌릴 것이 없어요' : 'Nothing to undo'); return; }
      last[0].setAttribute('fill', last[1]);
    });
    WP.q('#colorClear').addEventListener('click', function () {
      history = [];
      paint();
    });
    WP.q('#colorRandom').addEventListener('click', function () {
      history = [];
      var soft = PALETTE.slice(1, 23);
      WP.qa('#colorStage [data-rg]').forEach(function (el) {
        var c = soft[Math.floor(Math.random() * soft.length)];
        el.setAttribute('fill', c);
      });
    });
    WP.q('#colorSave').addEventListener('click', async function () {
      var btn = this;
      btn.disabled = true;
      var r = await makeCard();
      await WP.download(r.canvas, 'world-coloring-' + WP.slug(r.name.id) + '.png');
      btn.disabled = false;
      WP.toast(WP.lang === 'ko' ? '컬러링을 저장했어요' : 'Coloring saved');
      WP.track('wp_color_save', { city: r.name.id });
    });
  }

  function lang() {
    paintCities();
    paint();
  }

  WP.register('color', { init: init, lang: lang });
})();
