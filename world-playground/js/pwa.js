/* ==========================================================================
   WORLD PLAYGROUND — 홈 화면에 추가 (앱처럼 설치) + 공유하기
   --------------------------------------------------------------------------
   · 안드로이드 크롬: beforeinstallprompt 가 잡혀 있으면 브라우저 기본 설치 창을
     바로 띄우고, 그 밖의 브라우저(아이폰 사파리·삼성 인터넷·카카오톡 인앱)에서는
     손으로 추가하는 방법을 언어(KO/EN)에 맞춰 안내합니다.
   · 공유: navigator.share 가 있으면 공유 시트로, 없으면 링크를 복사하고
     토스트로 알려 줍니다. 코너 안의 카드 공유(WP.share)와는 따로 동작합니다.
   ========================================================================== */
(function () {
  'use strict';

  var NAME = { ko: '세계 놀이터', en: 'World Playground' };

  var T = {
    ko: {
      installBtn: '홈 화면 추가',
      installAria: '홈 화면에 추가 — 세계 놀이터',
      shareBtn: '공유하기',
      shareAria: '이 페이지 공유하기 — 세계 놀이터',
      kicker: '홈 화면에 추가',
      sub: '앱처럼 바로 열립니다 · 무료 · 회원가입 없음',
      lead: '바탕화면에 아이콘을 두면 다음부터는 브라우저를 거치지 않고, 이 놀이터가 앱처럼 바로 열립니다.',
      install: '지금 바로 추가',
      now: '이 기기',
      s_android_t: '안드로이드 · 크롬',
      s_android_d: '오른쪽 위 ⋮ 메뉴 → 홈 화면에 추가 (또는 앱 설치)',
      s_desktop_t: 'PC · 크롬 · 엣지',
      s_desktop_d: '주소창 오른쪽의 설치 아이콘 → 설치 (또는 브라우저 메뉴 → 앱 설치)',
      s_samsung_t: '안드로이드 · 삼성 인터넷',
      s_samsung_d: '아래 ≡ 메뉴 → 현재 페이지 추가 → 홈 화면',
      s_ios_t: '아이폰 · 사파리',
      s_ios_d: '아래 공유 버튼 → 홈 화면에 추가',
      s_inapp_t: '카카오톡·인스타그램 안에서 열렸다면',
      s_inapp_d: '오른쪽 위 ⋯ → 다른 브라우저로 열기 → 위 방법대로 추가',
      note: '아이콘과 이름은 위 그림과 같습니다. 지우고 싶을 때는 아이콘을 길게 눌러 삭제하세요.',
      done: '홈 화면에 추가했어요',
      added: '홈 화면에 넣었어요! 다음부터 아이콘으로 바로 열려요',
      already: '지금 앱처럼 열려 있어요',
      fail: '브라우저 메뉴에서 직접 추가해 주세요',
      close: '닫기',
      copied: '링크가 복사되었어요!',
      copyFail: '주소창의 주소를 복사해 주세요',
      shareText: '한복 입히기, 비빔밥 만들기, 궁궐 색칠하기, 아홉 글자로 내 이름 쓰기 — 무료, 가입 없이.',
      shareTitle: '세계 놀이터 · 단비랩'
    },
    en: {
      installBtn: 'Add to Home',
      installAria: 'Add to home screen — World Playground',
      shareBtn: 'Share',
      shareAria: 'Share this page — World Playground',
      kicker: 'Add to home screen',
      sub: 'Opens like an app · free · no sign-up',
      lead: 'Keep the icon on your home screen and this playground opens straight away, with no address bar.',
      install: 'Add it now',
      now: 'This device',
      s_android_t: 'Android · Chrome',
      s_android_d: 'Top-right ⋮ menu → Add to Home screen (or Install app)',
      s_desktop_t: 'Desktop · Chrome · Edge',
      s_desktop_d: 'Install icon at the right of the address bar → Install (or browser menu → Install app)',
      s_samsung_t: 'Android · Samsung Internet',
      s_samsung_d: '≡ menu at the bottom → Add page to → Home screen',
      s_ios_t: 'iPhone · Safari',
      s_ios_d: 'Share button at the bottom → Add to Home Screen',
      s_inapp_t: 'Opened inside KakaoTalk or Instagram?',
      s_inapp_d: 'Top-right ⋯ → Open in browser, then follow the steps above',
      note: 'The icon and name are the ones shown above. To remove it later, long-press the icon and delete it.',
      done: 'Added to your home screen',
      added: 'Added! Open it from the icon from now on',
      already: 'Already running like an app',
      fail: 'Please add it from your browser menu',
      close: 'Close',
      copied: 'Link copied!',
      copyFail: 'Please copy the address from the address bar',
      shareText: 'Dress a hanbok, cook bibimbap, colour a palace, write your name in nine scripts — free, no sign-up.',
      shareTitle: 'World Playground · Danbi Lab'
    }
  };

  var installBtn = document.getElementById('pwaBtn');
  var shareBtn = document.getElementById('shareBtn');
  var modal = document.getElementById('appModal');
  if (!installBtn && !shareBtn) return;

  var deferred = window.__wpInstall || null;
  var lastFocus = null;

  function lang() {
    var l = (document.documentElement.lang || 'en').toLowerCase();
    return l.indexOf('ko') === 0 ? 'ko' : 'en';
  }
  function t() { return T[lang()]; }

  function media(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  function isStandalone() {
    return media('(display-mode: standalone)') || media('(display-mode: fullscreen)') ||
      window.navigator.standalone === true;
  }

  function platform() {
    var ua = navigator.userAgent || '';
    if (/KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|Snapchat/i.test(ua)) return 'inapp';
    if (/iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/SamsungBrowser/.test(ua)) return 'samsung';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  }

  function track(name, params) {
    try { if (window.WP && WP.track) WP.track(name, params); } catch (e) { /* noop */ }
  }

  /* ------------------------------------------------------------- toast */
  var toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.id = 'appToast';
      toastEl.className = 'toast toast--up';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2600);
  }

  /* ------------------------------------------------------------- labels */
  function paintButtons() {
    var x = t();
    if (installBtn) {
      installBtn.setAttribute('aria-label', x.installAria);
      installBtn.hidden = isStandalone();
    }
    if (shareBtn) shareBtn.setAttribute('aria-label', x.shareAria);
  }

  /* -------------------------------------------------------------- modal */
  function stepsHTML() {
    var x = t();
    var os = platform();
    var order = ['android', 'samsung', 'ios', 'inapp'];
    if (os === 'ios') order = ['ios', 'android', 'samsung', 'inapp'];
    else if (os === 'samsung') order = ['samsung', 'android', 'ios', 'inapp'];
    else if (os === 'inapp') order = ['inapp', 'android', 'ios', 'samsung'];
    else if (os === 'desktop') order = ['desktop', 'android', 'ios', 'inapp'];
    return order.map(function (key) {
      return '<li class="app-step' + (key === os ? ' is-you' : '') + '">' +
        '<span class="app-step-k">' + (key === os ? '<em>' + x.now + '</em>' : '') +
        '<b>' + x['s_' + key + '_t'] + '</b>' +
        '<span>' + x['s_' + key + '_d'] + '</span></span></li>';
    }).join('');
  }

  function paintModal() {
    if (!modal) return;
    var x = t();
    modal.innerHTML =
      '<button class="app-backdrop" type="button" data-app-close tabindex="-1" aria-hidden="true"></button>' +
      '<div class="app-sheet" role="document">' +
        '<button class="app-x" type="button" data-app-close aria-label="' + x.close + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<div class="app-head">' +
          '<img class="app-ic" src="icons/icon-192.png" width="64" height="64" alt="">' +
          '<div class="app-hd-tx">' +
            '<p class="app-kicker">' + x.kicker + '</p>' +
            '<h2 id="appModalTitle">' + NAME[lang()] + '</h2>' +
            '<p class="app-sub">' + x.sub + '</p>' +
          '</div>' +
        '</div>' +
        '<p class="app-lead">' + x.lead + '</p>' +
        (deferred && !isStandalone() ? '<button class="app-now" type="button" data-app-install>' + x.install + '</button>' : '') +
        '<ul class="app-steps">' + stepsHTML() + '</ul>' +
        '<p class="app-note">' + x.note + '</p>' +
      '</div>';
  }

  function openModal() {
    if (!modal) return;
    lastFocus = document.activeElement;
    paintModal();
    modal.hidden = false;
    document.body.classList.add('app-lock');
    var x = modal.querySelector('.app-x');
    if (x) x.focus();
    track('wp_install_help', { platform: platform() });
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('app-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function promptInstall() {
    var ev = deferred;
    deferred = null;
    window.__wpInstall = null;
    if (!ev || typeof ev.prompt !== 'function') { openModal(); return; }
    try {
      ev.prompt();
      var choice = ev.userChoice;
      if (choice && choice.then) {
        choice.then(function (c) {
          if (c && c.outcome === 'accepted') { closeModal(); toast(t().done); track('wp_install', { result: 'accepted' }); }
          else { openModal(); track('wp_install', { result: 'dismissed' }); }
        }, function () { openModal(); });
      }
    } catch (e) { openModal(); }
  }

  /* -------------------------------------------------------------- share */
  function pageURL() {
    var u = location.origin + location.pathname;
    if (location.hash && location.hash.length > 1) u += location.hash;
    return u;
  }

  function copyLink(url) {
    function legacy() {
      var ta = document.createElement('textarea');
      ta.value = url;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      ta.remove();
      toast(ok ? t().copied : t().copyFail);
      track('wp_share', { method: ok ? 'copy-legacy' : 'fail' });
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        toast(t().copied);
        track('wp_share', { method: 'copy' });
      }).catch(legacy);
      return;
    }
    legacy();
  }

  function sharePage() {
    var x = t();
    var payload = { title: x.shareTitle, text: x.shareText, url: pageURL() };
    if (navigator.share) {
      navigator.share(payload).then(function () {
        track('wp_share', { method: 'sheet' });
      }).catch(function (err) {
        if (err && err.name === 'AbortError') return;      /* the visitor closed the sheet */
        copyLink(payload.url);
      });
      return;
    }
    copyLink(payload.url);
  }

  /* ------------------------------------------------------------- events */
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    window.__wpInstall = e;
    if (modal && !modal.hidden) paintModal();
    paintButtons();
  });

  window.addEventListener('appinstalled', function () {
    deferred = null;
    window.__wpInstall = null;
    closeModal();
    toast(t().added);
    paintButtons();
  });

  if (installBtn) {
    installBtn.addEventListener('click', function () {
      if (isStandalone()) { toast(t().already); return; }
      if (deferred) { promptInstall(); return; }
      openModal();
    });
  }

  if (shareBtn) shareBtn.addEventListener('click', sharePage);

  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-app-close]')) { closeModal(); return; }
      if (e.target.closest('[data-app-install]')) { promptInstall(); return; }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    var items = Array.prototype.slice.call(
      modal.querySelectorAll('button:not([tabindex="-1"]), a[href], input, [tabindex]:not([tabindex="-1"])'));
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  var mo = null;
  if (window.MutationObserver) {
    mo = new MutationObserver(function () {
      paintButtons();
      if (modal && !modal.hidden) paintModal();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }
  document.addEventListener('wp:lang', function () {
    paintButtons();
    if (modal && !modal.hidden) paintModal();
  });

  paintButtons();

  /* Service worker — only so the browser will offer Install. Nothing is cached. */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () { /* noop */ });
    });
  }
})();
