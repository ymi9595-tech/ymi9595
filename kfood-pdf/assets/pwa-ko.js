/* ==========================================================================
   단비랩 농사달력·손질카드 — 바탕화면(홈 화면) 아이콘 추가
   · 안드로이드 크롬: beforeinstallprompt 가 있으면 브라우저 기본 설치 창
   · 그 밖(삼성 인터넷·아이폰 사파리·카카오톡/피클 안 브라우저): 손으로 추가하는 방법 안내
   ========================================================================== */
(function () {
  'use strict';

  var NAME = '단비랩 농사달력·손질카드';

  var T = {
    kicker: '홈 화면에 추가',
    sub: '달력과 손질 카드를 앱처럼 한 번에',
    lead: '바탕화면에 아이콘을 두면 주소를 찾지 않고 바로 열립니다. 앱처럼 전체 화면으로 뜨고, 로그인도 광고도 없습니다.',
    install: '지금 추가하기',
    now: '이 기기',
    s_android_t: '안드로이드 · 크롬',
    s_android_d: '오른쪽 위 <i class="kbd">⋮</i> 메뉴 → <b>홈 화면에 추가</b> (또는 「앱 설치」)',
    s_samsung_t: '안드로이드 · 삼성 인터넷',
    s_samsung_d: '아래 <i class="kbd">≡</i> 메뉴 → 페이지 추가 → <b>홈 화면</b>',
    s_ios_t: '아이폰 · 사파리',
    s_ios_d: '아래 공유 버튼 <i class="kbd">□↑</i> → <b>홈 화면에 추가</b>',
    s_inapp_t: '카카오톡·피클 등 앱 안에서 열렸나요?',
    s_inapp_d: '오른쪽 위 <i class="kbd">⋯</i> → <b>다른 브라우저로 열기</b> 후 위 방법을 따라 주세요',
    s_desktop_t: 'PC · 크롬·엣지',
    s_desktop_d: '주소창 오른쪽 <b>설치 아이콘</b>을 누르거나 메뉴 → 앱 설치',
    note: '아이콘 이름은 「농사달력」으로 표시될 수 있습니다. 지우고 싶으면 아이콘을 길게 눌러 삭제하면 됩니다.',
    done: '홈 화면에 추가되었습니다',
    already: '이미 앱처럼 열려 있습니다',
    close: '닫기'
  };

  var btn = document.getElementById('pwaBtn');
  var modal = document.getElementById('pwaModal');
  if (!btn || !modal) return;

  var deferred = window.__pwaInstall || null;
  var lastFocus = null;

  function media(q) { return !!(window.matchMedia && window.matchMedia(q).matches); }
  function isStandalone() {
    return media('(display-mode: standalone)') || media('(display-mode: fullscreen)') ||
      window.navigator.standalone === true;
  }
  function platform() {
    var ua = navigator.userAgent || '';
    if (/KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|Snapchat|Pickle/i.test(ua)) return 'inapp';
    if (/iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/SamsungBrowser/.test(ua)) return 'samsung';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  }

  function toast(msg) {
    var el = document.getElementById('dhToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'dhToast';
      el.className = 'dh-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 2600);
  }

  function stepsHTML() {
    var os = platform();
    var order = ['android', 'samsung', 'ios', 'desktop', 'inapp'];
    if (os === 'ios') order = ['ios', 'android', 'samsung', 'desktop', 'inapp'];
    else if (os === 'samsung') order = ['samsung', 'android', 'ios', 'desktop', 'inapp'];
    else if (os === 'inapp') order = ['inapp', 'android', 'samsung', 'ios', 'desktop'];
    else if (os === 'desktop') order = ['desktop', 'android', 'samsung', 'ios', 'inapp'];
    return order.map(function (key) {
      return '<li class="pwa-step' + (key === os ? ' is-you' : '') + '">' +
        '<span class="pwa-step-k">' + (key === os ? '<em>' + T.now + '</em>' : '') +
        '<b>' + T['s_' + key + '_t'] + '</b>' +
        '<span>' + T['s_' + key + '_d'] + '</span></span></li>';
    }).join('');
  }

  function paintModal() {
    modal.innerHTML =
      '<button class="pwa-back" type="button" data-pwa-close tabindex="-1" aria-hidden="true"></button>' +
      '<div class="pwa-sheet" role="document">' +
        '<button class="pwa-x" type="button" data-pwa-close aria-label="' + T.close + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>' +
        '</button>' +
        '<div class="pwa-head">' +
          '<img class="pwa-ic" src="icons/icon-192.png" width="60" height="60" alt="">' +
          '<div><p class="pwa-kicker">' + T.kicker + '</p>' +
            '<h2 id="pwaTitle">' + NAME + '</h2>' +
            '<p class="pwa-sub">' + T.sub + '</p></div>' +
        '</div>' +
        '<p class="pwa-lead">' + T.lead + '</p>' +
        (deferred && !isStandalone() ? '<button class="pwa-now" type="button" data-pwa-install>' + T.install + '</button>' : '') +
        '<ul class="pwa-steps">' + stepsHTML() + '</ul>' +
        '<p class="pwa-note">' + T.note + '</p>' +
      '</div>';
  }

  function openModal() {
    lastFocus = document.activeElement;
    paintModal();
    modal.hidden = false;
    document.body.classList.add('pwa-lock');
    var x = modal.querySelector('.pwa-x');
    if (x) x.focus();
  }
  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('pwa-lock');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  function promptInstall() {
    var ev = deferred;
    deferred = null;
    window.__pwaInstall = null;
    if (!ev || typeof ev.prompt !== 'function') { openModal(); return; }
    try {
      ev.prompt();
      if (ev.userChoice && ev.userChoice.then) {
        ev.userChoice.then(function (c) {
          if (c && c.outcome === 'accepted') { closeModal(); toast(T.done); }
          else { openModal(); }
        }, function () { openModal(); });
      } else { closeModal(); }
    } catch (e) { openModal(); }
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferred = e;
    window.__pwaInstall = e;
    btn.classList.add('is-ready');
    if (!modal.hidden) paintModal();
  });

  window.addEventListener('appinstalled', function () {
    deferred = null;
    window.__pwaInstall = null;
    btn.classList.remove('is-ready');
    closeModal();
    toast(T.done);
  });

  btn.addEventListener('click', function () {
    if (isStandalone()) { toast(T.already); return; }
    if (deferred) { promptInstall(); return; }
    openModal();
  });

  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-pwa-close]')) { closeModal(); return; }
    if (e.target.closest('[data-pwa-install]')) { promptInstall(); return; }
  });

  document.addEventListener('keydown', function (e) {
    if (modal.hidden) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (e.key !== 'Tab') return;
    var items = Array.prototype.slice.call(
      modal.querySelectorAll('button:not([tabindex="-1"]), a[href], [tabindex]:not([tabindex="-1"])'));
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  btn.setAttribute('aria-haspopup', 'dialog');

  /* 서비스 워커 — 홈 화면 설치 조건을 채우는 통과 전용 워커 (캐시 없음) */
  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () { });
    });
  }
})();
