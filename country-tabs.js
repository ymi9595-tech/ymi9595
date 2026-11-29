/* ==========================================================================
   단비랩 · 나라별 하루 코스 — 상단 국가 전환 탭 (DanbiLab country tabs)
   --------------------------------------------------------------------------
   korea-travel / japan-travel / singapore-travel 세 사이트가 같은 탭을 씁니다.
   각 페이지에 아래 두 줄을 두면 됩니다.

     <div id="danbi-country-tabs" data-base="../" data-current="japan-travel"></div>
     <script src="../country-tabs.js?v=1" defer></script>

   · 지금 보고 있는 나라는 aria-current="page" 로 표시합니다.
   · 언어는 <html lang> 을 따라갑니다 (사이트의 KR/EN/JP/CN 버튼이 바꿔 줍니다).
   · 사이드바의 다른 나라 링크(<a data-country-link>)도 같은 언어로 채웁니다.
   · 아직 배포되지 않은 사이트는 '준비 중'으로 흐리게 두고 누를 수 없게 합니다.
   ========================================================================== */
(function () {
  'use strict';

  if (window.DanbiCountries) return;

  var SITES = [
    { key: 'korea-travel', folder: 'korea-travel/', flag: '🇰🇷',
      name: { ko: '한국', en: 'Korea', ja: '韓国', zh: '韩国' },
      sub: { ko: '하루 코스', en: 'one-day courses', ja: '日帰りコース', zh: '一日游' } },
    { key: 'japan-travel', folder: 'japan-travel/', flag: '🇯🇵',
      name: { ko: '일본', en: 'Japan', ja: '日本', zh: '日本' },
      sub: { ko: '하루 코스', en: 'one-day courses', ja: '日帰りコース', zh: '一日游' } },
    { key: 'singapore-travel', folder: 'singapore-travel/', flag: '🇸🇬',
      name: { ko: '싱가포르', en: 'Singapore', ja: 'シンガポール', zh: '新加坡' },
      sub: { ko: '하루 코스', en: 'one-day courses', ja: '日帰りコース', zh: '一日游' } }
  ];

  var TX = {
    ko: { aria: '나라별 하루 코스', soon: '준비 중', title: '나라를 골라 보세요' },
    en: { aria: 'Day trips by country', soon: 'Coming soon', title: 'Pick a country' },
    ja: { aria: '国別の日帰りコース', soon: '準備中', title: '国を選んでください' },
    zh: { aria: '按国家的一日游', soon: '准备中', title: '选择国家' }
  };

  var CSS = [
    '#danbi-country-tabs{--ct-ink:#5B4F63;--ct-line:rgba(120,100,130,.16);',
    '  display:flex;justify-content:center;padding:10px 12px 2px;font-family:inherit}',
    '#danbi-country-tabs .ct-in{display:flex;align-items:center;gap:4px;padding:4px;',
    '  background:rgba(255,255,255,.86);border:1px solid var(--ct-line);border-radius:999px;',
    '  box-shadow:0 10px 24px -20px rgba(90,60,90,.9);max-width:100%;overflow-x:auto;',
    '-webkit-overflow-scrolling:touch;scrollbar-width:none}',
    '#danbi-country-tabs .ct-in::-webkit-scrollbar{display:none}',
    '#danbi-country-tabs a,#danbi-country-tabs span.ct-off{display:flex;align-items:center;gap:6px;',
    '  padding:7px 14px;border-radius:999px;text-decoration:none;color:var(--ct-ink);',
    '  font-size:13px;font-weight:700;letter-spacing:-.01em;white-space:nowrap;line-height:1}',
    '#danbi-country-tabs a{transition:background .18s ease,color .18s ease}',
    '#danbi-country-tabs a:hover{background:rgba(255,225,209,.7)}',
    '#danbi-country-tabs a[aria-current="page"]{background:linear-gradient(150deg,#FFA98A,#F0704C);',
    '  color:#fff;box-shadow:0 8px 16px -12px rgba(240,105,72,.95)}',
    '#danbi-country-tabs .ct-f{font-size:15px;line-height:1}',
    '#danbi-country-tabs .ct-s{font-size:10.5px;font-weight:600;opacity:.72}',
    '#danbi-country-tabs span.ct-off{opacity:.45;cursor:default}',
    '#danbi-country-tabs .ct-soon{font-size:9px;font-weight:700;letter-spacing:.04em;',
    '  padding:2px 6px;border-radius:999px;background:rgba(120,100,130,.12)}',
    '.side-country{display:flex;align-items:center;gap:8px;margin:10px 14px 4px;padding:10px 12px;',
    '  border-radius:14px;background:rgba(255,243,233,.92);border:1px solid rgba(240,112,76,.16);',
    '  color:#5B4F63;text-decoration:none;font-size:12.5px;font-weight:700;letter-spacing:-.01em}',
    '.side-country:hover{background:#FFE9DA}',
    '.side-country .ar{margin-left:auto;opacity:.6}',
    '@media (max-width:560px){#danbi-country-tabs{padding:8px 8px 0}',
    '  #danbi-country-tabs a,#danbi-country-tabs span.ct-off{padding:6px 11px;font-size:12px}',
    '  #danbi-country-tabs .ct-s{display:none}}'
  ].join('');

  function native(s) { return typeof s === 'string' ? s : ''; }

  function lang() {
    var l = (document.documentElement.lang || 'ko').toLowerCase();
    if (l.indexOf('zh') === 0) return 'zh';
    if (l.indexOf('ja') === 0) return 'ja';
    if (l.indexOf('en') === 0) return 'en';
    return 'ko';
  }

  function inject() {
    if (document.getElementById('dct-styles')) return;
    var st = document.createElement('style');
    st.id = 'dct-styles';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var host = null, base = '../', current = null, available = {};

  function row(l) {
    var t = TX[l] || TX.ko;
    var html = '';
    for (var i = 0; i < SITES.length; i++) {
      var s = SITES[i];
      var name = native(s.name[l]) || s.name.ko;
      var sub = native(s.sub[l]) || s.sub.ko;
      var label = '<span class="ct-f" aria-hidden="true">' + s.flag + '</span>' +
        '<span class="ct-n">' + name + '</span>' +
        '<span class="ct-s">' + sub + '</span>';
      if (s.key === current) {
        html += '<a href="' + base + s.folder + '" aria-current="page">' + label + '</a>';
      } else if (available[s.key] === false) {
        html += '<span class="ct-off" aria-disabled="true">' + label +
          '<span class="ct-soon">' + t.soon + '</span></span>';
      } else {
        html += '<a href="' + base + s.folder + '">' + label + '</a>';
      }
    }
    return html;
  }

  function draw() {
    inject();
    if (!host) host = document.getElementById('danbi-country-tabs');
    if (!host) {
      /* 탭 자리가 없으면 만들어 맨 위에 둡니다 */
      host = document.createElement('div');
      host.id = 'danbi-country-tabs';
      document.body.insertBefore(host, document.body.firstChild);
    }
    base = host.getAttribute('data-base') || '../';
    current = host.getAttribute('data-current') || '';
    var l = lang();
    var t = TX[l] || TX.ko;
    host.setAttribute('role', 'navigation');
    host.setAttribute('aria-label', t.aria);
    host.innerHTML = '<div class="ct-in">' + row(l) + '</div>';
  }

  /* 사이드바의 다른 나라 링크 — 같은 언어로, 지금 나라는 표시만 */
  function drawLinks() {
    var l = lang();
    var t = TX[l] || TX.ko;
    var others = SITES.filter(function (s) { return s.key !== current && available[s.key] !== false; });
    var list = document.querySelectorAll('[data-country-link]');
    for (var i = 0; i < list.length; i++) {
      var el = list[i];
      var key = el.getAttribute('data-country-link') || (others[0] && others[0].key);
      var site = null;
      for (var j = 0; j < SITES.length; j++) if (SITES[j].key === key) site = SITES[j];
      if (!site) continue;
      el.setAttribute('href', base + site.folder);
      el.setAttribute('aria-label', (native(site.name[l]) || site.name.ko) + ' — ' + t.title);
      el.innerHTML = '<span aria-hidden="true">' + site.flag + '</span>' +
        '<span>' + (native(site.name[l]) || site.name.ko) + ' ' + (native(site.sub[l]) || site.sub.ko) + '</span>' +
        '<span class="ar" aria-hidden="true">→</span>';
    }
  }

  /* 아직 배포되지 않은 사이트는 흐리게 (지금 사이트는 확인하지 않습니다) */
  function check() {
    var todo = SITES.filter(function (s) { return s.key !== current; });
    if (!todo.length || !window.fetch) { finish(); return; }
    var left = todo.length;
    todo.forEach(function (s) {
      var done = function (ok) {
        available[s.key] = ok;
        if (--left === 0) finish();
      };
      try {
        fetch(base + s.folder, { method: 'HEAD', cache: 'no-store' })
          .then(function (r) { done(r.ok); })
          .catch(function () { done(true); });
      } catch (e) { done(true); }
    });
  }

  function finish() { draw(); drawLinks(); }

  function init() {
    draw();
    drawLinks();
    check();

    if (window.MutationObserver) {
      new MutationObserver(function () { draw(); drawLinks(); })
        .observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('.lang button');
      if (b) setTimeout(function () { draw(); drawLinks(); }, 0);
    }, true);
    window.addEventListener('storage', function (e) {
      if (e.key === 'kbc-lang') { draw(); drawLinks(); }
    });
  }

  window.DanbiCountries = { render: draw, sites: SITES };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
