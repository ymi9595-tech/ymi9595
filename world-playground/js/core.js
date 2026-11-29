/* ==========================================================================
   WORLD PLAYGROUND — core
   Tabs, language, little helpers, and the card factory that turns an SVG
   stage into a PNG the visitor keeps.
   ========================================================================== */
(function () {
  'use strict';

  var WP = {};
  var LANG_KEY = 'danbi-lang';

  /* ------------------------------------------------------------- language */
  WP.lang = 'en';
  WP.dict = window.WP_LANG || { ko: {} };

  WP.tx = function (obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return (WP.lang !== 'en' && obj[WP.lang]) || obj.en || '';
  };

  function applyStatic() {
    var d = WP.lang === 'en' ? null : WP.dict[WP.lang];
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var n = nodes[i], k = n.getAttribute('data-i18n');
      var v = d && d[k];
      if (v == null) v = n.getAttribute('data-en') || n.__en || n.textContent;
      if (!n.__en) n.__en = n.textContent;
      n.textContent = v;
    }
    var html = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < html.length; j++) {
      var h = html[j], hk = h.getAttribute('data-i18n-html');
      if (!h.__en) h.__en = h.innerHTML;
      var hv = (d && d[hk]) || h.__en;
      h.innerHTML = hv;
    }
    var ph = document.querySelectorAll('[data-i18n-ph]');
    for (var p = 0; p < ph.length; p++) {
      var f = ph[p], pk = f.getAttribute('data-i18n-ph');
      if (!f.__enPh) f.__enPh = f.getAttribute('placeholder') || '';
      f.setAttribute('placeholder', (d && d[pk]) || f.__enPh);
    }
    document.documentElement.lang = WP.lang === 'ko' ? 'ko' : 'en';
    var btn = document.querySelectorAll('.lang button');
    for (var b = 0; b < btn.length; b++) {
      btn[b].setAttribute('aria-pressed', btn[b].getAttribute('data-lang') === WP.lang ? 'true' : 'false');
    }
    if (WP.lang === 'ko') {
      document.title = '세계 놀이터 · 세계의 옷·음식·도시를 놀이로 · 단비랩';
    } else {
      document.title = 'World Playground · dress, cook, colour and keep the world · Danbi Lab';
    }
  }

  WP.setLang = function (l, silent) {
    if (l !== 'ko') l = 'en';
    if (l === WP.lang && !silent) return;
    WP.lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) { /* private mode */ }
    applyStatic();
    if (!silent) document.dispatchEvent(new CustomEvent('wp:lang', { detail: { lang: l } }));
  };

  /* ---------------------------------------------------------------- utils */
  WP.q = function (sel, root) { return (root || document).querySelector(sel); };
  WP.qa = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  WP.el = function (tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  };

  WP.on = function (node, ev, fn, opt) {
    if (node) node.addEventListener(ev, fn, opt || false);
  };

  WP.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  WP.toast = function (msg) {
    var t = WP.q('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-on');
    clearTimeout(WP._toastT);
    WP._toastT = setTimeout(function () { t.classList.remove('is-on'); }, 2400);
  };

  WP.track = function (name, params) {
    try { if (window.gtag) window.gtag('event', name, params || {}); } catch (e) { /* noop */ }
  };

  /* --------------------------------------------------------------- storage */
  WP.save = function (key, val) {
    try { localStorage.setItem('wp-' + key, JSON.stringify(val)); } catch (e) { /* noop */ }
  };
  WP.load = function (key, fallback) {
    try {
      var raw = localStorage.getItem('wp-' + key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
  };

  /* ------------------------------------------------------------ svg + png */
  WP.svgToImage = function (svg) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.decoding = 'sync';
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error('svg failed')); };
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    });
  };

  WP.canvas = function (w, h) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c;
  };

  WP.roundRect = function (ctx, x, y, w, h, r) {
    if (ctx.roundRect) { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); return; }
    var rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  };

  WP.font = function (size, weight, family) {
    return (weight || 600) + ' ' + size + 'px ' + (family || '"Plus Jakarta Sans","Pretendard",system-ui,sans-serif');
  };

  WP.text = function (ctx, str, x, y, o) {
    o = o || {};
    ctx.save();
    ctx.font = WP.font(o.size || 20, o.weight || 600, o.family);
    ctx.fillStyle = o.color || '#3E3346';
    ctx.textAlign = o.align || 'left';
    ctx.textBaseline = o.baseline || 'alphabetic';
    if (o.alpha != null) ctx.globalAlpha = o.alpha;
    if (o.letter) {
      /* manual letter-spacing — Safari still needs it for canvas text */
      var chars = String(str).split('');
      var total = 0, i;
      for (i = 0; i < chars.length; i++) total += ctx.measureText(chars[i]).width + o.letter;
      total -= o.letter;
      var cx = o.align === 'center' ? x - total / 2 : o.align === 'right' ? x - total : x;
      for (i = 0; i < chars.length; i++) {
        ctx.textAlign = 'left';
        ctx.fillText(chars[i], cx, y);
        cx += ctx.measureText(chars[i]).width + o.letter;
      }
    } else {
      ctx.fillText(String(str), x, y);
    }
    ctx.restore();
  };

  /* Wrap a string to lines that fit maxW */
  WP.wrap = function (ctx, str, maxW, size, weight) {
    ctx.save();
    ctx.font = WP.font(size, weight);
    var words = String(str).split(/\s+/), lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var t = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(t).width > maxW && line) { lines.push(line); line = words[i]; }
      else line = t;
    }
    if (line) lines.push(line);
    ctx.restore();
    return lines;
  };

  /* The shared paper: cream card, thin frame, soft corner marks. */
  WP.paper = function (ctx, w, h, opts) {
    opts = opts || {};
    var g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, opts.top || '#FFFCF7');
    g.addColorStop(1, opts.bottom || '#FFF4EA');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    /* paper grain */
    ctx.save();
    ctx.globalAlpha = 0.05;
    for (var i = 0; i < 380; i++) {
      ctx.fillStyle = i % 3 ? '#8A6A7A' : '#FFFFFF';
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.6, 1.6);
    }
    ctx.restore();

    if (opts.frame !== false) {
      ctx.save();
      ctx.strokeStyle = opts.frameColor || 'rgba(180,140,120,.38)';
      ctx.lineWidth = opts.frameWidth || 2;
      WP.roundRect(ctx, 26, 26, w - 52, h - 52, 22);
      ctx.stroke();
      ctx.restore();
    }
  };

  WP.download = function (canvas, filename) {
    return new Promise(function (resolve) {
      function done(url) {
        var a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { a.remove(); }, 400);
        resolve(filename);
      }
      canvas.toBlob(function (blob) {
        if (!blob) { done(canvas.toDataURL('image/png')); return; }
        var url = URL.createObjectURL(blob);
        done(url);
        setTimeout(function () { URL.revokeObjectURL(url); }, 8000);
      }, 'image/png');
    });
  };

  WP.slug = function (s) {
    return String(s || 'world').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'world';
  };

  WP.share = function (text) {
    var url = location.href.split('#')[0];
    var payload = {
      title: 'World Playground · 단비 세계 놀이터',
      text: text || 'Dress, cook and colour the world — free, no sign-up.',
      url: url
    };
    if (navigator.share) {
      navigator.share(payload).catch(function () { /* cancelled */ });
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        WP.toast(WP.lang === 'ko' ? '링크를 복사했어요' : 'Link copied!');
      }).catch(function () {
        WP.toast(url);
      });
    } else {
      WP.toast(url);
    }
  };

  WP.ready = function (fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  };

  /* ---------------------------------------------------------------- tabs */
  WP.modules = {};

  WP.register = function (name, mod) {
    WP.modules[name] = mod;
  };

  var booted = {};

  function showTab(name) {
    var tabs = WP.qa('.tab');
    for (var i = 0; i < tabs.length; i++) {
      var on = tabs[i].getAttribute('data-tab') === name;
      tabs[i].classList.toggle('is-on', on);
      tabs[i].setAttribute('aria-selected', on ? 'true' : 'false');
    }
    var panels = WP.qa('.panel');
    for (var p = 0; p < panels.length; p++) {
      var is = panels[p].getAttribute('data-panel') === name;
      panels[p].classList.toggle('is-on', is);
      panels[p].hidden = !is;
    }
    var m = WP.modules[name];
    if (m && !booted[name]) {
      booted[name] = true;
      try { m.init(); } catch (err) { console.error('[wp]', name, err); }
    } else if (m && m.show) {
      m.show();
    }
    if (history.replaceState) history.replaceState(null, '', '#' + name);
    WP.track('wp_tab', { tab: name });
  }
  WP.showTab = showTab;

  WP.ready(function () {
    /* language: follow whatever the playground remembers */
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) { /* noop */ }
    if (!saved) {
      var nav = (navigator.language || 'en').toLowerCase();
      saved = nav.indexOf('ko') === 0 ? 'ko' : 'en';
    }
    WP.lang = saved === 'ko' ? 'ko' : 'en';
    applyStatic();

    WP.qa('.lang button').forEach(function (b) {
      b.addEventListener('click', function () { WP.setLang(b.getAttribute('data-lang')); });
    });
    WP.qa('.tab').forEach(function (t) {
      t.addEventListener('click', function () { showTab(t.getAttribute('data-tab')); });
    });

    /* deep link */
    var hash = (location.hash || '').replace('#', '');
    var first = WP.q('.tab[data-tab="' + hash + '"]') ? hash : 'dress';
    var t = WP.q('.tab[data-tab="' + first + '"]');
    if (t) t.click();

    document.addEventListener('wp:lang', function () {
      for (var k in WP.modules) {
        if (booted[k] && WP.modules[k].lang) {
          try { WP.modules[k].lang(); } catch (e) { /* noop */ }
        }
      }
    });
  });

  window.WP = WP;
})();
