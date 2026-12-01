/* ==========================================================================
   단비 사주·타로 — 결과 카드 공유 · 이미지 저장
   · 결과 카드 하단에 [친구에게 공유] [이미지 저장] 버튼을 붙입니다.
   · 공유: 요약 텍스트 + 현재 탭·언어 주소를 navigator.share 로 넘기고,
     지원하지 않거나 실패하면 클립보드에 복사한 뒤 토스트로 알립니다.
   · 이미지: 1080×1350 남색·금빛 카드 PNG 로 저장합니다(카톡·인스타에 바로 첨부 가능).
   · 모든 문구는 현재 언어(ko/en/ja/zh)에 맞춰 나갑니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var T = function (s) {
    var f = global.DANBI_I18N_TR;
    return typeof f === 'function' ? f(s) : s;
  };
  var SERIF = '"Noto Serif KR","Noto Serif JP","Noto Serif SC","Hiragino Mincho ProN","Yu Mincho","Songti SC",Georgia,serif';
  var SANS = '"Noto Sans KR","Noto Sans JP","Noto Sans SC","Hiragino Sans","Yu Gothic","Microsoft YaHei",system-ui,-apple-system,sans-serif';
  var LAT = '"Cormorant Garamond",Georgia,serif';

  var SEQ = 0;
  var reg = {};

  function langParam() {
    try {
      var l = global.DANBI_I18N && global.DANBI_I18N.lang ? global.DANBI_I18N.lang() : 'ko';
      return l;
    } catch (e) { return 'ko'; }
  }

  function pageURL(tab) {
    var base = location.origin + location.pathname;
    var l = langParam();
    var q = l && l !== 'ko' ? '?lang=' + l : '';
    var h = tab ? '#' + tab : (location.hash || '');
    return base + q + h;
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove('show'); }, 2800);
  }

  function txt(el) { return el ? (el.textContent || '').replace(/\s+/g, ' ').trim() : ''; }

  function clip(s, n) {
    s = String(s || '').replace(/\s+/g, ' ').trim();
    return s.length > n ? s.slice(0, n - 1).trim() + '…' : s;
  }

  function packOf(root, cfg) {
    var title = '';
    (cfg.head || []).some(function (sel) {
      var el = root.querySelector(sel);
      if (el && txt(el)) { title = txt(el); return true; }
      return false;
    });
    var lines = [];
    (cfg.lines || []).forEach(function (sel) {
      Array.prototype.forEach.call(root.querySelectorAll(sel), function (el) {
        var s = txt(el);
        if (!s || s.length < 2) return;
        if (lines.indexOf(s) >= 0) return;
        lines.push(s);
      });
    });
    return { title: title, lines: lines.slice(0, cfg.maxLines || 7) };
  }

  function summaryText(cfg, pack) {
    var out = [];
    if (pack.title) out.push('✨ ' + pack.title);
    pack.lines.forEach(function (l) { out.push('· ' + clip(l, 120)); });
    if (!out.length) out.push('✨ ' + T(cfg.fallbackTitle || '단비 사주·타로 결과'));
    out.push('');
    out.push(T('단비 사주·타로 — 무료 사주·타로·손금관상'));
    out.push(pageURL(cfg.tab));
    return out.join('\n');
  }

  function copy(text, okMsg) {
    function done(ok) {
      toast(ok ? (okMsg || T('결과와 링크가 복사되었어요!')) : T('복사가 막혔어요. 길게 눌러 선택해 주세요.'));
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(); });
      return;
    }
    fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
  }

  function share(cfg, pack) {
    var text = summaryText(cfg, pack);
    var url = pageURL(cfg.tab);
    var payload = {
      title: pack.title ? pack.title + ' · ' + T('단비 사주·타로') : T('단비 사주·타로 — 무료 사주·타로'),
      text: text.replace('\n' + url, ''),
      url: url
    };
    if (navigator.share) {
      navigator.share(payload).then(function () {
        try { if (global.gtag) gtag('event', 'share_card', { method: 'sheet', tab: cfg.tab }); } catch (e) { }
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;
        copy(text);
      });
      return;
    }
    copy(text);
  }

  /* ---------------- PNG 카드 ---------------- */
  function wrap(ctx, text, maxW) {
    var words = String(text || '').split(' '), lines = [], cur = '';
    words.forEach(function (w) {
      var t = cur ? cur + ' ' + w : w;
      if (ctx.measureText(t).width > maxW && cur) { lines.push(cur); cur = w; }
      else cur = t;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function todayLabel() {
    var d = new Date();
    var l = langParam();
    if (l === 'en') return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    if (l === 'ja') return d.toLocaleDateString('ja-JP', { year: 'numeric', month: 'long', day: 'numeric' });
    if (l === 'zh') return d.toLocaleDateString('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' });
    return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate();
  }

  function drawCard(cfg, pack) {
    var W = 1080, H = 1350;
    var cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var x = cv.getContext('2d');

    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#0B0E1F'); g.addColorStop(.55, '#121834'); g.addColorStop(1, '#0A0D1D');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    var rg = x.createRadialGradient(880, 110, 20, 880, 110, 600);
    rg.addColorStop(0, 'rgba(139,107,214,.32)'); rg.addColorStop(1, 'rgba(139,107,214,0)');
    x.fillStyle = rg; x.fillRect(0, 0, W, H);
    var rg2 = x.createRadialGradient(120, 1200, 20, 120, 1200, 560);
    rg2.addColorStop(0, 'rgba(212,175,55,.18)'); rg2.addColorStop(1, 'rgba(212,175,55,0)');
    x.fillStyle = rg2; x.fillRect(0, 0, W, H);

    var seed = 7;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }
    for (var i = 0; i < 110; i++) {
      var sx = rnd() * (W - 80) + 40, sy = rnd() * (H - 80) + 40, rr = .8 + rnd() * 1.3;
      x.beginPath(); x.arc(sx, sy, rr, 0, Math.PI * 2);
      x.fillStyle = 'rgba(245,238,220,' + (0.10 + rnd() * 0.35).toFixed(2) + ')';
      x.fill();
    }

    x.strokeStyle = 'rgba(212,175,55,.42)'; x.lineWidth = 3;
    roundRect(x, 44, 44, W - 88, H - 88, 34); x.stroke();
    x.strokeStyle = 'rgba(212,175,55,.14)'; x.lineWidth = 1;
    roundRect(x, 62, 62, W - 124, H - 124, 26); x.stroke();

    x.textAlign = 'center';
    x.fillStyle = '#D4AF37'; x.font = '500 25px ' + LAT;
    x.fillText('D A N B I   F O R T U N E', W / 2, 136);
    x.fillStyle = 'rgba(207,201,188,.78)'; x.font = '300 24px ' + SANS;
    x.fillText(T(cfg.eyebrow || '단비 사주·타로') + ' · ' + T(cfg.tabName || '결과'), W / 2, 182);

    var y = 268;
    x.fillStyle = '#F5EEDC'; x.font = '600 56px ' + SERIF;
    var title = clip(pack.title || T(cfg.fallbackTitle || '단비 사주·타로 결과'), 48);
    if (title) title = title.charAt(0).toUpperCase() + title.slice(1);
    wrap(x, title, 860).slice(0, 2).forEach(function (ln) {
      x.fillText(ln, W / 2, y); y += 74;
    });

    y += 8;
    var dg = x.createLinearGradient(340, 0, 740, 0);
    dg.addColorStop(0, 'rgba(212,175,55,0)'); dg.addColorStop(.5, 'rgba(212,175,55,.75)'); dg.addColorStop(1, 'rgba(212,175,55,0)');
    x.fillStyle = dg; x.fillRect(340, y, 400, 2); y += 54;

    var maxY = 1090;
    x.textAlign = 'left';
    var lines = pack.lines.slice(0, 8);
    lines.forEach(function (line) {
      if (y > maxY) return;
      x.fillStyle = '#D4AF37'; x.font = '400 26px ' + SANS;
      x.fillText('·', 96, y);
      x.fillStyle = '#E7E1D3'; x.font = '300 28px ' + SANS;
      var parts = wrap(x, clip(line, 150), 810);
      parts.slice(0, 3).forEach(function (ln, k) {
        x.fillText(ln, 122, y + k * 40);
      });
      y += parts.slice(0, 3).length * 40 + 22;
    });

    x.textAlign = 'center';
    x.fillStyle = 'rgba(207,201,188,.7)'; x.font = '300 21px ' + SANS;
    x.fillText(todayLabel() + ' · ' + 'danbilab', W / 2, 1160);
    x.fillStyle = '#D4AF37'; x.font = '500 24px ' + LAT;
    x.fillText(T('단비 사주·타로') + '  ·  DanbiLab', W / 2, 1200);
    x.fillStyle = 'rgba(156,153,172,.86)'; x.font = '300 18px ' + SANS;
    var dy = 1246;
    wrap(x, T('재미와 참고로 보는 무료 운세입니다. 입력한 정보는 서버로 전송되지 않습니다.'), 820).forEach(function (ln) {
      x.fillText(ln, W / 2, dy); dy += 26;
    });
    return cv;
  }

  function savePNG(cfg, pack) {
    var cv = drawCard(cfg, pack);
    try {
      var url = cv.toDataURL('image/png');
      var a = document.createElement('a');
      a.href = url;
      a.download = 'danbi-' + (cfg.tab || 'result') + '-' + new Date().toISOString().slice(0, 10) + '.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      toast(T('이미지를 저장했어요. 카톡·인스타에 사진으로 붙여넣기 하세요.'));
      try { if (global.gtag) gtag('event', 'save_card', { tab: cfg.tab }); } catch (e) { }
    } catch (e) {
      toast(T('이미지를 만들지 못했어요. 잠시 뒤 다시 시도해 주세요.'));
    }
  }

  /* ---------------- 카드 하단 버튼 ---------------- */
  function btnsHtml(cfg) {
    var png = cfg && cfg.onlyShare ? '' :
      '<button class="btn btn-ghost btn-sm" type="button" data-share-act="png">🖼️ ' + T('이미지 저장') + '</button>';
    return '<span class="share-btns">' +
      '<button class="btn btn-ghost btn-sm" type="button" data-share-act="share">📤 ' + T('친구에게 공유') + '</button>' + png +
      '</span>';
  }

  function mount(root, cfg) {
    if (!root || !cfg) return;
    var prev = root.querySelector('[data-share-id]');
    while (prev) { prev.parentNode.removeChild(prev); prev = root.querySelector('[data-share-id]'); }
    var id = 'sf' + (++SEQ);
    reg[id] = { cfg: cfg, root: root };
    var host = root.querySelector('.fc-foot');
    if (host) {
      host.setAttribute('data-share-id', id);
      host.classList.add('has-share');
      if (!host.querySelector('.fc-brand')) {
        var brand = document.createElement('span');
        brand.className = 'fc-brand';
        brand.textContent = 'Danbi Fortune';
        host.insertBefore(brand, host.firstChild);
      }
      var old = host.querySelector('.share-btns');
      if (old) old.parentNode.removeChild(old);
      host.insertAdjacentHTML('beforeend', btnsHtml(cfg));
      return;
    }
    var box = document.createElement('div');
    box.className = 'share-foot fc-foot';
    box.setAttribute('data-share-id', id);
    box.innerHTML = '<span class="fc-brand">Danbi Fortune</span>' + btnsHtml(cfg);
    root.appendChild(box);
  }

  function mountAll() {
    Object.keys(reg).forEach(function (id) {
      var r = reg[id];
      if (!document.body.contains(r.root)) { delete reg[id]; }
    });
  }

  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest ? e.target.closest('[data-share-act]') : null;
    if (!btn) return;
    var foot = btn.closest('[data-share-id]');
    if (!foot) return;
    var rec = reg[foot.getAttribute('data-share-id')];
    if (!rec) return;
    var pack = packOf(rec.root, rec.cfg);
    e.preventDefault();
    if (btn.getAttribute('data-share-act') === 'png') savePNG(rec.cfg, pack);
    else share(rec.cfg, pack);
  });

  global.DanbiShare = {
    mount: mount,
    share: share,
    savePNG: savePNG,
    packOf: packOf,
    summaryText: summaryText
  };
})(window);
