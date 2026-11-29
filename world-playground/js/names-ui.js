/* ==========================================================================
   WORLD PLAYGROUND — 4b · Name Studio screen and card
   ========================================================================== */
(function () {
  'use strict';

  var state = { raw: '', result: null };
  var fontsLoaded = false;

  var FONTS = [
    'Noto Sans KR:wght@400;700',
    'Noto Sans JP:wght@400;700',
    'Noto Sans SC:wght@400;700',
    'Noto Sans Arabic:wght@400;700',
    'Noto Sans Thai:wght@400;700',
    'Noto Sans Devanagari:wght@400;700'
  ];

  function loadFonts() {
    if (WP.q('#wp-script-fonts')) return;
    var link = document.createElement('link');
    link.id = 'wp-script-fonts';
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?' + FONTS.map(function (f) { return 'family=' + f; }).join('&') + '&display=swap';
    document.head.appendChild(link);
    if (document.fonts) {
      Promise.all([
        document.fonts.load('700 40px "Noto Sans KR"', '가나다'),
        document.fonts.load('700 40px "Noto Sans JP"', 'アイウ'),
        document.fonts.load('700 40px "Noto Sans SC"', '艾米莉'),
        document.fonts.load('700 40px "Noto Sans Arabic"', 'مايكل'),
        document.fonts.load('700 40px "Noto Sans Thai"', 'เอมิลี่'),
        document.fonts.load('700 40px "Noto Sans Devanagari"', 'माइकल')
      ]).then(function () {
        fontsLoaded = true;
        paint();
      }).catch(function () { fontsLoaded = true; });
    }
  }

  function fit(ctx, text, maxW, start, weight, font) {
    var size = start;
    do {
      ctx.font = (weight || 700) + ' ' + size + 'px ' + (font || '"Plus Jakarta Sans",sans-serif');
      if (ctx.measureText(text).width <= maxW) return size;
      size -= 2;
    } while (size > 14);
    return 14;
  }

  function draw(ctx, W, H, res) {
    WP.paper(ctx, W, H, { top: '#FFFDF8', bottom: '#F5EEFF' });

    /* soft blobs */
    ctx.save();
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = '#FFE3D3';
    ctx.beginPath(); ctx.arc(120, 120, 90, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#DCEBFF';
    ctx.beginPath(); ctx.arc(W - 110, 210, 70, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    WP.text(ctx, 'G L O B A L   N A M E   S T U D I O', W / 2, 96, { size: 14, weight: 800, align: 'center', color: '#B0836F', letter: 1.1 });

    var latin = res.name || '—';
    WP.text(ctx, latin, W / 2, 190, { size: fit(ctx, latin, 880, 84, 800), weight: 800, align: 'center', color: '#3E3346' });
    WP.text(ctx, (WP.lang === 'ko' ? '이렇게 읽어요 · ' : 'sounds like · ') + res.roman.toUpperCase(), W / 2, 232,
      { size: 18, weight: 600, align: 'center', color: '#9C8FA6', letter: 1.2 });

    ctx.save();
    ctx.strokeStyle = 'rgba(190,160,180,.35)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(120, 258); ctx.lineTo(W - 120, 258); ctx.stroke();
    ctx.restore();

    var x0 = 46, y0 = 286, tw = 317, th = 322, gap = 18;
    var accents = ['#D8505C', '#B33A3A', '#2F6E5E', '#C0552F', '#6B4E8C', '#B07A16', '#C2185B', '#3D5A80', '#8E5A8C'];

    res.list.forEach(function (item, i) {
      var col = i % 3, row = Math.floor(i / 3);
      var x = x0 + col * (tw + gap);
      var y = y0 + row * (th + gap);
      var accent = accents[i] || '#E8603F';

      ctx.save();
      ctx.fillStyle = '#FFFFFF';
      ctx.shadowColor = 'rgba(140,110,140,.14)';
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
      WP.roundRect(ctx, x, y, tw, th, 22);
      ctx.fill();
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = accent + '55';
      ctx.lineWidth = 1.5;
      WP.roundRect(ctx, x, y, tw, th, 22);
      ctx.stroke();
      ctx.restore();

      WP.text(ctx, WP.tx(item.label).toUpperCase(), x + 20, y + 34, { size: 11, weight: 800, color: '#B09AA4', letter: 1.8 });
      WP.text(ctx, item.native, x + tw - 20, y + 34, { size: 13, weight: 600, align: 'right', color: accent + 'AA', family: item.font });

      var size = fit(ctx, item.text, tw - 40, item.id === 'zh' ? 66 : 62, 700, item.font);
      ctx.save();
      if (item.rtl) ctx.direction = 'rtl';
      WP.text(ctx, item.text, x + tw / 2, y + th / 2 + size * 0.34, { size: size, weight: 700, align: 'center', color: '#2F2536', family: item.font });
      ctx.restore();

      WP.text(ctx, 'sounds-like', x + 20, y + th - 22, { size: 10.5, weight: 600, color: '#C4B4BE', letter: 0.6 });
    });

    WP.text(ctx, WP.lang === 'ko'
      ? '여권 표기가 아니라, 그 나라 말로 읽었을 때의 표기예요.'
      : 'A sounds-like spelling, not an official passport spelling.', W / 2, H - 44,
      { size: 15, weight: 500, align: 'center', color: '#9C8FA6' });
  }

  async function paint() {
    if (!state.result) return;
    var cv = WP.q('#nameCanvas');
    if (!cv) return;
    if (document.fonts && !fontsLoaded) {
      try { await document.fonts.ready; } catch (e) { /* noop */ }
    }
    var ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, cv.width, cv.height);
    draw(ctx, cv.width, cv.height, state.result);
  }

  function update(force) {
    var raw = WP.q('#nameInput').value;
    if (!raw || !raw.trim()) {
      state.result = null;
      var cv = WP.q('#nameCanvas');
      if (cv) {
        var ctx = cv.getContext('2d');
        WP.paper(ctx, cv.width, cv.height, { top: '#FFFDF8', bottom: '#F5EEFF' });
        WP.text(ctx, WP.lang === 'ko' ? '이름을 적어 보세요' : 'Type a name above', cv.width / 2, 640,
          { size: 34, weight: 700, align: 'center', color: '#C4B4BE' });
      }
      WP.q('#nameScripts').innerHTML = '';
      return;
    }
    state.result = window.WPNames.translate(raw);
    WP.save('name', { raw: raw });
    paint();
    paintList();
  }

  function paintList() {
    var wrap = WP.q('#nameScripts');
    if (!wrap) return;
    wrap.innerHTML = '';
    if (!state.result) return;
    state.result.list.forEach(function (item) {
      var b = WP.el('button', 'ing-item');
      b.type = 'button';
      b.style.cursor = 'copy';
      b.innerHTML = '<span class="ing-ico" style="background:rgba(255,240,230,.9);color:#8E5A5A;font-size:10px;font-weight:800">' +
        WP.esc(item.id.toUpperCase()) + '</span>' +
        '<span style="flex:1;min-width:0"><b style="font-size:11px;color:#9C8FA6;letter-spacing:.06em;font-weight:700">' +
        WP.esc(WP.tx(item.label)) + '</b><br>' +
        '<span dir="' + (item.rtl ? 'rtl' : 'ltr') + '" style="font-family:' + item.font + ';font-size:16px;font-weight:600">' +
        WP.esc(item.text) + '</span></span>';
      b.addEventListener('click', function () {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(item.text).then(function () {
            WP.toast(WP.lang === 'ko' ? item.text + ' 복사했어요' : 'Copied ' + item.text);
          });
        }
      });
      wrap.appendChild(b);
    });
  }

  function init() {
    loadFonts();
    var saved = WP.load('name', null);
    var input = WP.q('#nameInput');
    input.value = (saved && saved.raw) || 'Yeong-mi';

    var stage = WP.q('#nameStage');
    stage.innerHTML = '<canvas id="nameCanvas" width="1080" height="1350" style="width:100%;height:auto;display:block"></canvas>';

    update();

    input.addEventListener('input', function () {
      clearTimeout(WP._nameT);
      WP._nameT = setTimeout(update, 260);
    });

    WP.q('#nameSave').addEventListener('click', async function () {
      if (!state.result) { WP.toast(WP.lang === 'ko' ? '이름을 먼저 적어 주세요' : 'Type a name first'); return; }
      var btn = this;
      btn.disabled = true;
      await (document.fonts ? document.fonts.ready : Promise.resolve());
      var cv = WP.q('#nameCanvas');
      var out = WP.canvas(1080, 1350);
      draw(out.getContext('2d'), 1080, 1350, state.result);
      await WP.download(out, 'world-name-' + WP.slug(state.result.name) + '.png');
      btn.disabled = false;
      WP.toast(WP.lang === 'ko' ? '이름 카드를 저장했어요' : 'Name card saved');
      WP.track('wp_name_save', {});
    });
    WP.q('#nameShare').addEventListener('click', function () {
      WP.share(state.result ? 'My name in nine scripts: ' + state.result.list.map(function (l) { return l.text; }).slice(0, 3).join(' · ') : 'World Playground');
    });
  }

  function lang() {
    update();
  }

  WP.register('names', { init: init, lang: lang });
})();
