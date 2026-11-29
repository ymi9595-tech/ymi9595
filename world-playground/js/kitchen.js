/* ==========================================================================
   WORLD PLAYGROUND — 2 · World Kitchen
   ========================================================================== */
(function () {
  'use strict';

  var DISHES = window.WPArtFood.DISHES;
  var state = { dish: 0, added: [] };

  function dish() { return DISHES[state.dish]; }

  function isOn(id) { return state.added.indexOf(id) !== -1; }
  function complete() { return state.added.length === dish().layers.length; } 

  function buildSVG(opts) {
    opts = opts || {};
    var d = dish();
    var out = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="500" height="500">';
    out += '<defs><radialGradient id="wp-plate" cx=".5" cy=".2" r=".9">' +
      '<stop offset="0" stop-color="#FFFDF8"/><stop offset="1" stop-color="#FFEFDF"/></radialGradient></defs>';
    out += '<rect width="500" height="500" fill="' + (opts.plain ? '#FFFDF8' : 'url(#wp-plate)') + '"/>';
    if (!opts.plain) {
      out += '<circle cx="250" cy="252" r="212" fill="#FFFBF4" opacity=".7"/>' +
        '<g fill="#F2C6A8" opacity=".4"><circle cx="72" cy="86" r="7"/><circle cx="430" cy="120" r="5"/><circle cx="392" cy="58" r="4"/><circle cx="96" cy="404" r="5"/><circle cx="424" cy="396" r="6"/></g>';
    }
    out += '<g transform="translate(0 -26)">' + d.vessel;
    d.layers.forEach(function (l) {
      if (isOn(l.id)) out += '<g class="wp-pop">' + l.svg + '</g>';
    });
    out += '</g>';
    if (complete() && !opts.plain) {
      out += '<g class="wp-steam" fill="none" stroke="#C9A79A" stroke-width="5" stroke-linecap="round" opacity=".55">' +
        '<path d="M206 168c-12-18 12-26 0-44"/><path d="M250 152c-12-18 12-26 0-44"/><path d="M294 168c-12-18 12-26 0-44"/></g>';
    }
    out += '</svg>';
    return out;
  }

  function paint(keepList) {
    var stage = WP.q('#kitchenStage');
    if (!stage) return;
    stage.innerHTML = buildSVG();
    var d = dish();
    WP.q('#kitchenCount').textContent = state.added.length + ' / ' + d.layers.length;
    WP.q('#kitchenNote').textContent = complete()
      ? (WP.lang === 'ko' ? '완성! 아래 레시피 카드를 확인하세요.' : 'Done! The recipe card is below.')
      : WP.tx(d.tag) + ' · ' + WP.tx(d.time);
    if (!keepList) paintList();
    var rec = WP.q('#kitchenRecipe');
    if (complete()) {
      rec.hidden = false;
      rec.innerHTML = recipeHTML(d);
    } else {
      rec.hidden = true;
      rec.innerHTML = '';
    }
    WP.save('kitchen', state);
  }

  function recipeHTML(d) {
    var steps = d.steps.map(function (s) { return '<li>' + WP.esc(WP.tx(s)) + '</li>'; }).join('');
    return '<h3><span class="r-flag">' + d.code + '</span>' + WP.esc(WP.tx(d.name)) + ' — ' +
      WP.esc(WP.lang === 'ko' ? '레시피' : 'the recipe') + '</h3>' +
      '<p class="r-note">' + WP.esc(WP.tx(d.note)) + '</p>' +
      '<ol>' + steps + '</ol>' +
      '<p class="r-meta">' + WP.esc(WP.tx(d.time)) + '</p>';
  }

  function paintList() {
    var wrap = WP.q('#kitchenIngredients');
    wrap.innerHTML = '';
    dish().layers.forEach(function (l) {
      var b = WP.el('button', 'ing-item' + (isOn(l.id) ? ' is-on' : ''));
      b.type = 'button';
      b.innerHTML = '<span class="ing-ico">' + l.icon + '</span><span>' + WP.esc(WP.tx(l.name)) + '</span>' +
        '<span class="ing-tick">✓</span>';
      b.addEventListener('click', function () {
        var i = state.added.indexOf(l.id);
        if (i === -1) state.added.push(l.id);
        else state.added.splice(i, 1);
        b.classList.toggle('is-on', i === -1);
        paint(true);
      });
      wrap.appendChild(b);
    });
  }

  function paintDishes() {
    var wrap = WP.q('#kitchenDishes');
    wrap.innerHTML = '';
    DISHES.forEach(function (d, i) {
      var b = WP.el('button', 'chip' + (i === state.dish ? ' is-on' : ''));
      b.type = 'button';
      b.innerHTML = '<b>' + WP.esc(WP.tx(d.name)) + '</b><small>' + WP.esc(WP.tx(d.country)) + ' · ' + WP.esc(WP.tx(d.tag)) + '</small>';
      b.addEventListener('click', function () {
        state.dish = i;
        state.added = [];
        paintDishes();
        paint();
      });
      wrap.appendChild(b);
    });
  }

  /* ------------------------------------------------------------------ card */
  async function makeCard() {
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    var d = dish();
    var W = 1080, H = 1350;
    var cv = WP.canvas(W, H);
    var ctx = cv.getContext('2d');
    WP.paper(ctx, W, H, { top: '#FFFDF8', bottom: '#FFF2E6', frameColor: 'rgba(200,160,130,.4)' });

    WP.text(ctx, 'W O R L D   K I T C H E N', W / 2, 92, { size: 15, weight: 800, align: 'center', color: '#B0836F', letter: 1.2 });
    WP.text(ctx, '단비 세계 부엌', W / 2, 122, { size: 13, weight: 600, align: 'center', color: '#BFA697', family: '"Gowun Batang",serif' });

    WP.text(ctx, WP.tx(d.name), W / 2, 208, { size: 62, weight: 800, align: 'center', color: '#3E3346' });
    WP.text(ctx, WP.tx(d.country) + ' · ' + WP.tx(d.tag), W / 2, 252, { size: 21, weight: 500, align: 'center', color: '#8E7A8B' });

    /* the dish */
    try {
      var img = await WP.svgToImage(buildSVG({ plain: true }));
      var px = 130, py = 282, pw = 820, ph = 820;
      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, py + ph / 2, pw / 2 - 10, 0, Math.PI * 2); ctx.clip();
      ctx.fillStyle = '#FFF9F1'; ctx.fillRect(px, py, pw, ph);
      ctx.drawImage(img, px, py, pw, ph);
      ctx.restore();
      ctx.save();
      ctx.beginPath(); ctx.arc(W / 2, py + ph / 2, pw / 2 - 10, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(190,150,130,.35)'; ctx.lineWidth = 2; ctx.stroke();
      ctx.restore();
    } catch (e) { /* noop */ }

    /* ingredient line */
    var names = d.layers.map(function (l) { return WP.tx(l.name); }).join('  ·  ');
    var inLines = WP.wrap(ctx, names, 860, 17, 600);
    inLines.slice(0, 2).forEach(function (line, i) {
      WP.text(ctx, line, W / 2, 1146 + i * 26, { size: 17, weight: 600, align: 'center', color: '#A08D99' });
    });

    /* steps */
    var startY = 1218;
    WP.text(ctx, WP.lang === 'ko' ? '만드는 법' : 'HOW IT IS MADE', 120, startY - 22, { size: 12, weight: 800, color: '#C08F76', letter: 1.4 });
    var y = startY;
    d.steps.slice(0, 3).forEach(function (s, i) {
      var lines = WP.wrap(ctx, WP.tx(s), 700, 17, 500);
      WP.text(ctx, String(i + 1), 128, y, { size: 15, weight: 800, color: '#E8603F' });
      lines.slice(0, 2).forEach(function (line, k) {
        WP.text(ctx, line, 160, y + k * 22, { size: 17, weight: 500, color: '#6E6178' });
      });
      y += 26;
    });

    WP.text(ctx, WP.tx(d.time) + '   ·   DANBI LAB', W / 2, H - 58,
      { size: 13, weight: 600, align: 'center', color: '#B5A2AD', letter: 0.5 });

    return { canvas: cv, name: d };
  }

  function init() {
    var saved = WP.load('kitchen', null);
    if (saved && DISHES[saved.dish]) state = { dish: saved.dish, added: saved.added || [] };
    paintDishes();
    paint();

    WP.q('#kitchenShare').addEventListener('click', function () {
      WP.share('I built a bowl of ' + WP.tx(dish().name) + ' — World Kitchen, World Playground');
    });
    WP.q('#kitchenReset').addEventListener('click', function () {
      state.added = [];
      paint();
    });
    WP.q('#kitchenSave').addEventListener('click', async function () {
      var btn = this;
      btn.disabled = true;
      var r = await makeCard();
      await WP.download(r.canvas, 'world-kitchen-' + WP.slug(r.name.id) + '.png');
      btn.disabled = false;
      WP.toast(WP.lang === 'ko' ? '레시피 카드를 저장했어요' : 'Recipe card saved');
      WP.track('wp_kitchen_save', { dish: r.name.id });
    });
  }

  function lang() {
    paintDishes();
    paint();
  }

  WP.register('kitchen', { init: init, lang: lang });
})();
