/* ==========================================================================
   WORLD PLAYGROUND — 6 · Travel Souvenir Maker
   Four canvas keepsakes: passport stamp, postage stamp, ticket, postcard.
   ========================================================================== */
(function () {
  'use strict';

  var PLACES = window.WPArtIcons.PLACES;

  var KINDS = [
    { id: 'stamp', name: { en: 'Passport stamp', ko: '여권 스탬프' }, w: 1000, h: 1000 },
    { id: 'postage', name: { en: 'Postage stamp', ko: '우표' }, w: 900, h: 1080 },
    { id: 'ticket', name: { en: 'Travel ticket', ko: '여행 티켓' }, w: 1200, h: 720 },
    { id: 'postcard', name: { en: 'Postcard', ko: '엽서' }, w: 1200, h: 800 }
  ];

  var state = { kind: 'stamp', place: 0, date: '', note: '', who: '' };

  function todayISO() {
    var d = new Date();
    var m = ('0' + (d.getMonth() + 1)).slice(-2);
    var day = ('0' + d.getDate()).slice(-2);
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function prettyDate(iso) {
    if (!iso) return '';
    var p = iso.split('-');
    if (p.length !== 3) return iso;
    var months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    var mi = parseInt(p[1], 10) - 1;
    return p[2] + ' ' + (months[mi] || '') + ' ' + p[0];
  }

  function place() { return PLACES[state.place] || PLACES[0]; }

  /* ------------------------------------------------------------ helpers */
  function dotted(ctx, x, y, w, h, color, r) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.setLineDash([7, 7]);
    WP.roundRect(ctx, x, y, w, h, r || 16);
    ctx.stroke();
    ctx.restore();
  }

  function star(ctx, cx, cy, r, color) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.beginPath();
    for (var i = 0; i < 10; i++) {
      var a = (-Math.PI / 2) + i * Math.PI / 5;
      var rad = i % 2 ? r * 0.44 : r;
      ctx[i ? 'lineTo' : 'moveTo'](cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function barcode(ctx, x, y, w, h, color) {
    ctx.save();
    ctx.fillStyle = color;
    var cx = x;
    while (cx < x + w) {
      var bw = 2 + Math.random() * 6;
      if (Math.random() > 0.28) ctx.fillRect(cx, y, bw, h);
      cx += bw + 2 + Math.random() * 4;
    }
    ctx.restore();
  }

  /* ------------------------------------------------------- 1 · stamp */
  function drawStamp(ctx, W, H, p, icon) {
    WP.paper(ctx, W, H, { top: '#FFFDF6', bottom: '#FFF4E6', frame: false });
    ctx.save();
    ctx.strokeStyle = 'rgba(190,150,130,.35)';
    ctx.lineWidth = 3;
    WP.roundRect(ctx, 46, 46, W - 92, H - 92, 28);
    ctx.stroke();
    ctx.restore();

    var accent = p.accent;
    ctx.save();
    ctx.translate(W / 2, H / 2 - 30);
    ctx.rotate(-0.06);
    ctx.globalAlpha = 0.94;

    ctx.strokeStyle = accent;
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(0, 0, 330, 0, Math.PI * 2); ctx.stroke();
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, 0, 296, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.12;
    ctx.beginPath(); ctx.arc(0, 0, 296, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.94;

    WP.text(ctx, WP.tx(p.name).toUpperCase(), 0, -196, { size: 40, weight: 800, align: 'center', color: accent, letter: 3 });
    WP.text(ctx, 'IMMIGRATION', 0, -152, { size: 17, weight: 700, align: 'center', color: accent, letter: 4, alpha: 0.8 });

    if (icon) {
      try { ctx.drawImage(icon, -95, -105, 190, 190); } catch (e) { /* noop */ }
    }

    WP.text(ctx, WP.tx(p.city).toUpperCase(), 0, 128, { size: 34, weight: 800, align: 'center', color: accent, letter: 2.4 });
    WP.text(ctx, WP.tx(p.landmark), 0, 166, { size: 19, weight: 600, align: 'center', color: accent, alpha: 0.85 });
    WP.text(ctx, prettyDate(state.date), 0, 214, { size: 22, weight: 700, align: 'center', color: accent, letter: 1.6 });

    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-150, 246); ctx.lineTo(150, 246); ctx.stroke();

    WP.text(ctx, state.note ? String(state.note).slice(0, 30) : 'ENTRY GRANTED', 0, 282,
      { size: 17, weight: 600, align: 'center', color: accent, alpha: 0.8 });

    ctx.restore();

    star(ctx, 120, 120, 12, hexA(accent, 0.4));
    star(ctx, W - 120, 120, 12, hexA(accent, 0.4));
    star(ctx, 120, H - 120, 12, hexA(accent, 0.4));
    star(ctx, W - 120, H - 120, 12, hexA(accent, 0.4));
  }

  /* ----------------------------------------------------- 2 · postage */
  function drawPostage(ctx, W, H, p, icon) {
    var accent = p.accent, soft = p.soft;
    ctx.fillStyle = '#FFFCF7';
    ctx.fillRect(0, 0, W, H);

    /* perforation: white bites along the edges of the stamp body */
    var m = 54;
    ctx.save();
    ctx.fillStyle = soft;
    WP.roundRect(ctx, m, m, W - m * 2, H - m * 2, 6);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = '#FFFCF7';
    var step = 34, i;
    for (i = 0; i < 40; i++) {
      var x = m + i * step;
      if (x > W - m) break;
      ctx.beginPath(); ctx.arc(x, m, 11, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(x, H - m, 11, 0, Math.PI * 2); ctx.fill();
    }
    for (i = 0; i < 40; i++) {
      var y = m + i * step;
      if (y > H - m) break;
      ctx.beginPath(); ctx.arc(m, y, 11, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(W - m, y, 11, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.fillStyle = accent;
    WP.roundRect(ctx, m + 26, m + 26, W - (m + 26) * 2, H - (m + 26) * 2, 4);
    ctx.clip();
    ctx.globalAlpha = 0.06;
    ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = 1;
    /* art window */
    ctx.fillStyle = '#FFFDF8';
    ctx.fillRect(m + 44, m + 110, W - (m + 44) * 2, 560);
    ctx.restore();

    if (icon) {
      try { ctx.drawImage(icon, W / 2 - 190, m + 150, 380, 380); } catch (e) { /* noop */ }
    }

    WP.text(ctx, WP.tx(p.name).toUpperCase(), W / 2, m + 74, { size: 30, weight: 800, align: 'center', color: accent, letter: 5 });
    WP.text(ctx, WP.tx(p.city), W / 2, m + 640, { size: 26, weight: 700, align: 'center', color: '#5D5057' });

    ctx.strokeStyle = hexA(accent, 0.35);
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(m + 60, m + 690); ctx.lineTo(W - m - 60, m + 690); ctx.stroke();

    WP.text(ctx, WP.tx(p.landmark), m + 60, m + 736, { size: 19, weight: 600, color: '#6E6178' });
    WP.text(ctx, prettyDate(state.date), W - m - 60, m + 736, { size: 19, weight: 600, align: 'right', color: '#6E6178' });

    /* denomination */
    ctx.save();
    ctx.fillStyle = accent;
    WP.roundRect(ctx, m + 44, m + 766, 128, 78, 10);
    ctx.fill();
    ctx.restore();
    WP.text(ctx, '1', m + 108, m + 826, { size: 46, weight: 800, align: 'center', color: '#fff' });
    WP.text(ctx, 'AIR MAIL', W - m - 60, m + 812, { size: 15, weight: 800, align: 'right', color: hexA(accent, 0.7), letter: 3 });

    if (state.note) {
      WP.text(ctx, String(state.note).slice(0, 34), W / 2, m + 690 - 22, { size: 15, weight: 500, align: 'center', color: hexA(accent, 0.75) });
    }
  }

  /* ------------------------------------------------------ 3 · ticket */
  function drawTicket(ctx, W, H, p, icon) {
    var accent = p.accent;
    WP.paper(ctx, W, H, { top: '#FBF7F1', bottom: '#F4EDE4', frame: false });

    var x = 60, y = 60, w = W - 120, h = H - 120;
    ctx.save();
    ctx.shadowColor = 'rgba(120,80,70,.16)';
    ctx.shadowBlur = 30;
    ctx.shadowOffsetY = 10;
    ctx.fillStyle = '#FFFDF8';
    WP.roundRect(ctx, x, y, w, h, 26);
    ctx.fill();
    ctx.restore();

    /* accent band */
    ctx.save();
    WP.roundRect(ctx, x, y, w, 118, 26);
    ctx.clip();
    ctx.fillStyle = accent;
    ctx.fillRect(x, y, w, 118);
    ctx.restore();

    WP.text(ctx, WP.tx(p.name).toUpperCase(), x + 42, y + 74, { size: 40, weight: 800, color: '#fff', letter: 4 });
    WP.text(ctx, 'TRAVEL TICKET  ·  세계 여행 티켓', x + w - 42, y + 70, { size: 15, weight: 600, align: 'right', color: 'rgba(255,255,255,.85)' });

    /* perforation */
    ctx.save();
    ctx.strokeStyle = 'rgba(120,90,100,.28)';
    ctx.lineWidth = 2;
    ctx.setLineDash([9, 9]);
    ctx.beginPath(); ctx.moveTo(x + 300, y + 118); ctx.lineTo(x + 300, y + h); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.fillStyle = '#F6F0E8';
    ctx.beginPath(); ctx.arc(x + 300, y + 118, 15, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(x + 300, y + h, 15, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    /* stub */
    ctx.save();
    ctx.translate(x + 152, y + h / 2 + 30);
    ctx.rotate(-Math.PI / 2);
    WP.text(ctx, 'ADMIT ONE', 0, 0, { size: 30, weight: 800, align: 'center', color: accent, letter: 6 });
    ctx.restore();
    WP.text(ctx, p.code, x + 60, y + 176, { size: 15, weight: 800, color: hexA(accent, 0.8), letter: 3 });

    /* main body */
    if (icon) {
      try { ctx.drawImage(icon, x + 336, y + 150, 130, 130); } catch (e) { /* noop */ }
    }
    WP.text(ctx, WP.tx(p.city), x + 496, y + 208, { size: 52, weight: 800, color: '#3E3346' });
    WP.text(ctx, WP.tx(p.landmark) + '  ·  ' + WP.tx(p.name), x + 498, y + 248, { size: 21, weight: 500, color: '#8E7A8B' });

    ctx.strokeStyle = 'rgba(160,130,140,.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x + 336, y + 286); ctx.lineTo(x + w - 40, y + 286); ctx.stroke();

    var rows = [
      ['PASSENGER', state.who || (WP.lang === 'ko' ? '여행자' : 'TRAVELLER')],
      ['DATE', prettyDate(state.date)],
      ['NOTE', state.note || (WP.lang === 'ko' ? '한 줄 기억을 적어 보세요' : 'a line to remember')]
    ];
    var ry = y + 330;
    rows.forEach(function (r) {
      WP.text(ctx, r[0], x + 336, ry, { size: 12, weight: 800, color: '#B09AA4', letter: 2.4 });
      WP.text(ctx, String(r[1]).slice(0, 46), x + 470, ry, { size: 22, weight: 700, color: '#4C4152' });
      ry += 54;
    });

    barcode(ctx, x + 336, y + h - 108, 380, 60, 'rgba(70,58,70,.75)');
    WP.text(ctx, 'DANBI LAB  ·  WORLD PLAYGROUND', x + w - 42, y + h - 40, { size: 13, weight: 600, align: 'right', color: '#B5A2AD', letter: 1.2 });

    /* corner cut */
    ctx.save();
    ctx.fillStyle = '#F4EDE4';
    ctx.beginPath(); ctx.moveTo(x + w - 90, y); ctx.lineTo(x + w, y + 90); ctx.lineTo(x + w, y); ctx.closePath(); ctx.fill();
    ctx.restore();
  }

  /* ---------------------------------------------------- 4 · postcard */
  function drawPostcard(ctx, W, H, p, icon) {
    var accent = p.accent, soft = p.soft;
    WP.paper(ctx, W, H, { top: '#FFFDF8', bottom: '#FBF3E8', frame: false });

    /* photo side */
    var px = 56, py = 56, pw = 640, ph = H - 112;
    ctx.save();
    WP.roundRect(ctx, px, py, pw, ph, 18);
    ctx.clip();
    var g = ctx.createLinearGradient(px, py, px, py + ph);
    g.addColorStop(0, soft);
    g.addColorStop(1, '#FFFFFF');
    ctx.fillStyle = g;
    ctx.fillRect(px, py, pw, ph);

    /* little hills + sun behind the landmark */
    ctx.fillStyle = hexA(accent, 0.18);
    ctx.beginPath(); ctx.arc(px + pw - 130, py + 140, 68, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = hexA(accent, 0.12);
    ctx.beginPath();
    ctx.moveTo(px, py + ph - 120);
    ctx.bezierCurveTo(px + 160, py + ph - 230, px + 380, py + ph - 190, px + pw, py + ph - 140);
    ctx.lineTo(px + pw, py + ph);
    ctx.lineTo(px, py + ph);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    if (icon) {
      try { ctx.drawImage(icon, px + pw / 2 - 175, py + ph / 2 - 210, 350, 350); } catch (e) { /* noop */ }
    }

    ctx.save();
    ctx.fillStyle = accent;
    WP.roundRect(ctx, px + 28, py + ph - 86, 250, 58, 10);
    ctx.fill();
    ctx.restore();
    WP.text(ctx, WP.tx(p.city).toUpperCase(), px + 48, py + ph - 46, { size: 22, weight: 800, color: '#fff', letter: 2 });

    /* message side */
    var mx = 740;
    ctx.save();
    ctx.strokeStyle = 'rgba(160,130,140,.25)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(724, 96); ctx.lineTo(724, H - 96); ctx.stroke();
    ctx.restore();

    /* stamp box */
    var sx = W - 260, sy = 82, sw = 186, sh = 214;
    ctx.save();
    ctx.strokeStyle = hexA(accent, 0.5);
    ctx.lineWidth = 2.5;
    ctx.setLineDash([8, 6]);
    ctx.strokeRect(sx, sy, sw, sh);
    ctx.restore();
    ctx.save();
    ctx.fillStyle = soft;
    ctx.fillRect(sx + 16, sy + 16, sw - 32, sh - 32);
    ctx.restore();
    if (icon) {
      try { ctx.drawImage(icon, sx + sw / 2 - 52, sy + 34, 104, 104); } catch (e) { /* noop */ }
    }
    WP.text(ctx, WP.tx(p.name).toUpperCase(), sx + sw / 2, sy + sh - 28, { size: 13, weight: 800, align: 'center', color: hexA(accent, 0.85), letter: 1.6 });

    /* note, handwritten-ish */
    ctx.save();
    ctx.font = WP.font(28, 400, '"Gowun Batang",serif');
    ctx.fillStyle = '#5A4A56';
    var lines = WP.wrap(ctx, state.note || (WP.lang === 'ko' ? '오늘의 한 줄을 적어 두세요.' : 'write the line you want to keep.'), 400, 28, 400);
    lines.slice(0, 5).forEach(function (line, i) {
      ctx.fillText(line, mx, 250 + i * 44);
    });
    ctx.restore();

    /* address lines */
    ctx.save();
    ctx.strokeStyle = 'rgba(160,130,140,.3)';
    ctx.lineWidth = 1.5;
    for (var i = 0; i < 4; i++) {
      var ly = H - 300 + i * 58;
      ctx.beginPath(); ctx.moveTo(mx, ly); ctx.lineTo(W - 96, ly); ctx.stroke();
    }
    ctx.restore();
    if (state.who) WP.text(ctx, state.who, mx + 6, H - 308, { size: 22, weight: 700, color: '#4C4152' });

    WP.text(ctx, prettyDate(state.date) + '  ·  ' + WP.tx(p.landmark), W - 96, H - 74, { size: 15, weight: 600, align: 'right', color: '#9A8792' });
    WP.text(ctx, 'DANBI LAB · WORLD PLAYGROUND', 96, H - 74, { size: 13, weight: 600, color: '#B5A2AD', letter: 1 });
  }

  function hexA(hex, a) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return 'rgba(' + parseInt(h.slice(0, 2), 16) + ',' + parseInt(h.slice(2, 4), 16) + ',' + parseInt(h.slice(4, 6), 16) + ',' + a + ')';
  }

  /* --------------------------------------------------------------- paint */
  var current = null;

  async function paint() {
    var stage = WP.q('#souvenirStage');
    if (!stage) return;
    var kind = KINDS.filter(function (k) { return k.id === state.kind; })[0] || KINDS[0];
    var p = place();
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    var cv = WP.canvas(kind.w, kind.h);
    var ctx = cv.getContext('2d');

    var icon = null;
    try {
      icon = await WP.svgToImage(window.WPArtIcons.icon(p.code, p.accent));
    } catch (e) { icon = null; }

    if (state.kind === 'stamp') drawStamp(ctx, kind.w, kind.h, p, icon);
    else if (state.kind === 'postage') drawPostage(ctx, kind.w, kind.h, p, icon);
    else if (state.kind === 'ticket') drawTicket(ctx, kind.w, kind.h, p, icon);
    else drawPostcard(ctx, kind.w, kind.h, p, icon);

    stage.style.aspectRatio = kind.w + ' / ' + kind.h;
    stage.innerHTML = '';
    cv.style.width = '100%';
    cv.style.height = 'auto';
    cv.style.display = 'block';
    stage.appendChild(cv);
    current = { canvas: cv, name: p, kind: kind };
  }

  function paintKinds() {
    var wrap = WP.q('#souvenirKinds');
    wrap.innerHTML = '';
    KINDS.forEach(function (k) {
      var b = WP.el('button', 'chip' + (k.id === state.kind ? ' is-on' : ''));
      b.type = 'button';
      b.textContent = WP.tx(k.name);
      b.addEventListener('click', function () {
        state.kind = k.id;
        paintKinds();
        paint();
      });
      wrap.appendChild(b);
    });
  }

  function paintPlaces() {
    var wrap = WP.q('#souvenirCountries');
    wrap.innerHTML = '';
    PLACES.forEach(function (p, i) {
      var b = WP.el('button', 'chip' + (i === state.place ? ' is-on' : ''));
      b.type = 'button';
      b.innerHTML = '<span class="c-dot" style="--c:' + p.accent + '"></span>' + WP.esc(WP.tx(p.name));
      b.addEventListener('click', function () {
        state.place = i;
        paintPlaces();
        paint();
      });
      wrap.appendChild(b);
    });
  }

  function init() {
    var saved = WP.load('souvenir', null);
    if (saved) state = Object.assign(state, saved);
    if (!state.date) state.date = todayISO();

    paintKinds();
    paintPlaces();
    var dateEl = WP.q('#souvenirDate');
    dateEl.value = state.date;
    WP.q('#souvenirNote').value = state.note || '';
    WP.q('#souvenirWho').value = state.who || '';

    dateEl.addEventListener('change', function () { state.date = this.value; WP.save('souvenir', state); paint(); });
    WP.q('#souvenirNote').addEventListener('input', function () {
      state.note = this.value;
      WP.save('souvenir', state);
      clearTimeout(WP._souvT);
      WP._souvT = setTimeout(paint, 320);
    });
    WP.q('#souvenirWho').addEventListener('input', function () {
      state.who = this.value;
      WP.save('souvenir', state);
      clearTimeout(WP._souvW);
      WP._souvW = setTimeout(paint, 320);
    });

    paint();

    WP.q('#souvenirSave').addEventListener('click', async function () {
      if (!current) return;
      var btn = this;
      btn.disabled = true;
      await WP.download(current.canvas, 'world-souvenir-' + WP.slug(current.kind.id) + '-' + WP.slug(current.name.en) + '.png');
      btn.disabled = false;
      WP.toast(WP.lang === 'ko' ? '기념품을 저장했어요' : 'Souvenir saved');
      WP.track('wp_souvenir_save', { kind: state.kind, place: current.name.code });
    });
    WP.q('#souvenirShare').addEventListener('click', function () {
      WP.share('My ' + WP.tx(current.kind.name) + ' from ' + WP.tx(place().city) + ' — World Playground');
    });
  }

  function lang() {
    paintKinds();
    paintPlaces();
    paint();
  }

  WP.register('souvenir', { init: init, lang: lang });
})();
