/* ==========================================================================
   단비 사주·타로 — 화면 동작
   ========================================================================== */
(function () {
  'use strict';
  var C = window.SajuContent, SC = window.SajuCore, W = window.World, T = window.Tarot, PH = window.Physio, IX = window.Insight, LF = window.LifeFortunes;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  var COLOR = { '목': 'var(--emerald)', '화': 'var(--coral)', '토': 'var(--amber)', '금': 'var(--silver)', '수': 'var(--deepblue)' };
  var HEXC = { '목': '#3FA07A', '화': '#E4594F', '토': '#E0A63A', '금': '#C9D3E0', '수': '#4A6FBF' };
  var ADVICE = [
    '오늘은 한 번 더 확인하는 사람이 이깁니다.',
    '먼저 인사한 쪽에 좋은 일이 따라옵니다.',
    '미뤄 둔 연락 한 통이 다음 기회를 엽니다.',
    '결제 전에 장바구니를 한 번만 더 보세요.',
    '물 한 잔과 스트레칭이 판단을 살립니다.',
    '오늘 산 물건 중 하나는 내일 후회할 수 있어요.',
    '말로 다 하지 말고 한 가지는 적어 두세요.',
    '오후에 찾아오는 작은 기회를 놓치지 마세요.',
    '웃는 얼굴이 오늘의 가장 강한 무기입니다.',
    '서두르지 않으면 오히려 빨리 도착합니다.',
    '누군가의 부탁은 한 번 숨 고르고 답하세요.',
    '오늘의 작은 저축이 석 달 뒤의 여유가 됩니다.'
  ];
  var ONE_LINE = [
    '한 걸음만 더 나가면 판이 바뀝니다.', '조용히 준비한 사람이 오늘 이깁니다.', '기분 좋은 소식이 오후에 도착합니다.',
    '지출 한 번을 참으면 복이 두 번 옵니다.', '누군가의 조언이 정확히 답이 됩니다.', '몸이 가벼우면 결정도 가벼워집니다.',
    '오늘은 시작보다 마무리가 이득입니다.', '미소가 오늘의 재물운을 데려옵니다.', '한 번 물러서면 두 걸음 앞서갑니다.',
    '오래 미룬 그 일, 오늘이 가장 쉽습니다.'
  ];

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function todayStr(d) { d = d || new Date(); return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function pick(r, arr) { return arr[Math.floor(r() * arr.length) % arr.length]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  var toastTimer;
  function toast(msg) {
    var t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(function () { toast('복사했어요. 카톡·인스타에 붙여넣기 하세요.'); },
        function () { fallbackCopy(text); });
    }
    fallbackCopy(text);
  }
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); toast('복사했어요. 카톡·인스타에 붙여넣기 하세요.'); } catch (e) { toast('복사가 막혔어요. 길게 눌러 선택해 주세요.'); }
    document.body.removeChild(ta);
  }

  /* ---------------- tabs ---------------- */
  function initTabs() {
    $$('.tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var key = btn.getAttribute('data-tab');
        $$('.tab').forEach(function (b) { b.setAttribute('aria-selected', b === btn ? 'true' : 'false'); });
        $$('.panel').forEach(function (p) { p.classList.toggle('active', p.id === 'panel-' + key); });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        if (history.replaceState) history.replaceState(null, '', '#' + key);
      });
    });
    var h = (location.hash || '').replace('#', '');
    if (h) { var b = $('.tab[data-tab="' + h + '"]'); if (b) b.click(); }
  }

  function weekdayOf(d) {
    var I = window.DANBI_I18N;
    return I && I.weekday ? I.weekday(d.getDay()) : ['일', '월', '화', '수', '목', '금', '토'][d.getDay()];
  }

  function initToday() {
    var d = new Date();
    var wk = weekdayOf(d);
    $('#todayChip').innerHTML = '오늘 <b>' + (d.getMonth() + 1) + '.' + d.getDate() + ' (' + wk + ')</b><span class="chip-sub"> · 매일 0시 갱신</span>';
  }

  document.addEventListener('danbi:lang', function () {
    initToday();
    if (dailyState && dailyState.key) renderDaily();
  });

  /* ---------------- 홈 화면 추가 · 공유 ---------------- */
  var INSTALL_STEPS = {
    android: { t: '안드로이드 · 크롬', d: '오른쪽 위 ⋮ 메뉴 → ‘홈 화면에 추가’ (또는 ‘앱 설치’)를 눌러 주세요.' },
    samsung: { t: '안드로이드 · 삼성 인터넷', d: '아래 ≡ 메뉴 → ‘현재 페이지 추가’ → ‘홈 화면’을 눌러 주세요.' },
    ios: { t: '아이폰 · 사파리', d: '아래 공유 버튼 → ‘홈 화면에 추가’를 눌러 주세요.' },
    desktop: { t: 'PC · 크롬 · 엣지', d: '주소창 오른쪽의 설치 아이콘을 누르거나, 브라우저 메뉴 → ‘앱 설치’를 선택하세요.' },
    inapp: { t: '카카오톡·인스타그램 안에서 열렸다면', d: '오른쪽 위 ⋯ → ‘다른 브라우저로 열기’를 누른 뒤 위 방법대로 추가하세요.' }
  };

  function isStandalone() {
    try {
      if (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) return true;
      if (window.matchMedia && window.matchMedia('(display-mode: fullscreen)').matches) return true;
    } catch (e) { }
    return window.navigator.standalone === true;
  }

  function platform() {
    var ua = navigator.userAgent || '';
    if (/KAKAOTALK|Instagram|FBAN|FBAV|Line\/|NAVER\(inapp|Snapchat/i.test(ua)) return 'inapp';
    if (/iP(hone|ad|od)/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) return 'ios';
    if (/SamsungBrowser/.test(ua)) return 'samsung';
    if (/Android/.test(ua)) return 'android';
    return 'desktop';
  }

  function initPWA() {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(function () { });
    }

    var installBtn = $('#installBtn'), shareBtn = $('#shareBtn');
    var modal = $('#installModal'), stepList = $('#installSteps'), modalBtn = $('#modalInstallBtn');
    var deferred = window.__danbiInstall || null;
    var lastFocus = null;

    function track(name, params) {
      try { if (window.gtag) gtag('event', name, params || {}); } catch (e) { }
    }

    /* ---------- 설치 안내 시트 ---------- */
    function paintSteps() {
      if (!stepList) return;
      var os = platform();
      var order = os === 'ios' ? ['ios', 'android', 'samsung', 'desktop', 'inapp']
        : os === 'samsung' ? ['samsung', 'android', 'ios', 'desktop', 'inapp']
          : os === 'inapp' ? ['inapp', 'android', 'ios', 'samsung', 'desktop']
            : os === 'desktop' ? ['desktop', 'android', 'ios', 'samsung', 'inapp']
              : ['android', 'samsung', 'ios', 'desktop', 'inapp'];
      stepList.innerHTML = order.map(function (k) {
        var s = INSTALL_STEPS[k];
        return '<li class="app-step' + (k === os ? ' is-you' : '') + '"><span class="app-step-k">' +
          (k === os ? '<em>이 기기</em>' : '') + '<b>' + s.t + '</b><span>' + s.d + '</span></span></li>';
      }).join('');
      if (modalBtn) modalBtn.hidden = !(deferred && !isStandalone());
    }

    function openSheet() {
      if (!modal) return;
      lastFocus = document.activeElement;
      paintSteps();
      modal.hidden = false;
      document.body.classList.add('app-lock');
      var x = modal.querySelector('.app-x');
      if (x) x.focus();
      track('install_help', { platform: platform() });
    }

    function closeSheet() {
      if (!modal || modal.hidden) return;
      modal.hidden = true;
      document.body.classList.remove('app-lock');
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function runPrompt() {
      var ev = deferred;
      if (!ev || typeof ev.prompt !== 'function') { openSheet(); return; }
      /* beforeinstallprompt 이벤트는 한 번만 쓸 수 있으므로 즉시 버린다 */
      deferred = window.__danbiInstall = null;
      try {
        ev.prompt();
        var choice = ev.userChoice;
        if (choice && choice.then) {
          choice.then(function (c) {
            if (c && c.outcome === 'accepted') { closeSheet(); toast('홈 화면에 추가했어요! 다음부터 아이콘으로 바로 열립니다.'); }
            else { openSheet(); }   /* 설치 창을 닫았다면 직접 추가하는 방법을 보여준다 */
            track('install_prompt', { result: c ? c.outcome : 'unknown' });
          }, function () { openSheet(); });
        }
      } catch (e) { openSheet(); }
    }

    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      deferred = window.__danbiInstall = e;
      if (modal && !modal.hidden) paintSteps();
    });

    window.addEventListener('appinstalled', function () {
      deferred = window.__danbiInstall = null;
      closeSheet();
      toast('홈 화면에 추가했어요! 다음부터 아이콘으로 바로 열립니다.');
      track('install_done', {});
    });

    if (installBtn) {
      installBtn.addEventListener('click', function () {
        if (isStandalone()) { toast('이미 홈 화면 앱으로 열려 있어요.'); return; }
        if (deferred) { runPrompt(); return; }
        openSheet();
      });
    }

    if (modal) {
      modal.addEventListener('click', function (e) {
        if (e.target.closest('[data-app-close]')) { closeSheet(); return; }
        if (e.target.closest('[data-app-install]')) { runPrompt(); return; }
      });
    }

    document.addEventListener('keydown', function (e) {
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape') { closeSheet(); return; }
      if (e.key !== 'Tab') return;
      var items = Array.prototype.slice.call(modal.querySelectorAll('button:not([tabindex="-1"])'));
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    /* ---------- 공유 ---------- */
    function shareURL() {
      var u = location.origin + location.pathname;
      if (location.hash && location.hash.length > 1) u += location.hash;
      return u;
    }

    function copyLink(url) {
      function legacy() {
        var ta = document.createElement('textarea');
        ta.value = url; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px';
        document.body.appendChild(ta); ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        toast(ok ? '링크가 복사되었어요! 카톡에 붙여넣기 하세요.' : '주소창의 주소를 길게 눌러 복사해 주세요.');
        track('share', { method: ok ? 'copy-legacy' : 'fail' });
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          toast('링크가 복사되었어요! 카톡에 붙여넣기 하세요.');
          track('share', { method: 'copy' });
        }, legacy);
        return;
      }
      legacy();
    }

    function sharePage() {
      var payload = {
        title: '단비 사주·타로 — 무료 사주·별자리·타로·손금관상',
        text: '생년월일 하나로 사주 4주8자·오행·용신부터 타로·룬·주역·손금관상까지. 무료, 회원가입 없음.',
        url: shareURL()
      };
      if (navigator.share) {
        navigator.share(payload).then(function () {
          track('share', { method: 'sheet' });
        }).catch(function (err) {
          if (err && err.name === 'AbortError') return; /* 사용자가 공유 창을 닫음 */
          copyLink(payload.url);
        });
        return;
      }
      copyLink(payload.url);
    }

    if (shareBtn) shareBtn.addEventListener('click', sharePage);
  }

  /* ================= 1. 사주 ================= */
  var sajuState = { cal: 'solar', gender: 'f', last: null };

  function fillSelect(sel, from, to, fmt, def) {
    var html = '';
    for (var v = from; v <= to; v++) html += '<option value="' + v + '"' + (v === def ? ' selected' : '') + '>' + (fmt ? fmt(v) : v) + '</option>';
    sel.innerHTML = html;
  }
  function daysInMonth(y, m, cal, leap) {
    if (cal === 'lunar') {
      try {
        var days = 30;
        for (var d = 30; d >= 29; d--) {
          try { window.Lunar.fromYmd(y, leap ? -m : m, d); return d; } catch (e) { }
        }
        return 29;
      } catch (e2) { return 30; }
    }
    return new Date(y, m, 0).getDate();
  }
  function initSajuForm() {
    var ySel = $('#birthYear'), mSel = $('#birthMonth'), dSel = $('#birthDay');
    var now = new Date();
    fillSelect(ySel, 1920, 2030, function (v) { return v + '년'; }, 1995);
    fillSelect(mSel, 1, 12, function (v) { return v + '월'; }, 1);
    refreshDays();
    var hs = '<option value="-1">시간 모름 (모름으로 풀기)</option>';
    for (var i = 0; i < 12; i++) hs += '<option value="' + i + '">' + SC.ZHI[i] + '시 ' + SC.ZHI_KO[i] + '시 · ' + SC.HOUR_RANGE[i] + '</option>';
    $('#birthHour').innerHTML = hs;
    ySel.addEventListener('change', refreshDays);
    mSel.addEventListener('change', refreshDays);

    $$('#calSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        sajuState.cal = b.getAttribute('data-cal');
        $$('#calSeg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        $('#leapWrap').hidden = sajuState.cal !== 'lunar';
        refreshDays();
      });
    });
    $$('#genderSeg button').forEach(function (b) {
      b.addEventListener('click', function () {
        sajuState.gender = b.getAttribute('data-g');
        $$('#genderSeg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      });
    });
    $('#sajuForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var r = SC.compute({
        cal: sajuState.cal, y: ySel.value, m: mSel.value, d: dSel.value,
        leap: $('#leap').checked, hour: $('#birthHour').value, gender: sajuState.gender, name: $('#nick').value
      });
      if (!r.ok) { toast(r.error); return; }
      sajuState.last = r;
      /* 7번째 탭(AI 성향)이 타고난 기질과 비교할 수 있도록 마지막 사주 결과를 넘긴다 */
      window.SajuLast = r;
      try { document.dispatchEvent(new CustomEvent('danbi:saju', { detail: r })); } catch (err) { }
      renderSaju(r);
      document.getElementById('sajuResult').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  function refreshDays() {
    var y = +$('#birthYear').value, m = +$('#birthMonth').value, leap = $('#leap') && $('#leap').checked;
    var max = daysInMonth(y, m, sajuState.cal, leap);
    var dSel = $('#birthDay'), cur = +dSel.value || 1;
    var html = '';
    for (var d = 1; d <= max; d++) html += '<option value="' + d + '"' + (d === cur ? ' selected' : '') + '>' + d + '일</option>';
    dSel.innerHTML = html;
  }

  function starsEl(n) {
    var s = '';
    for (var i = 1; i <= 5; i++) s += '<span class="' + (i <= n ? '' : 'off') + '">★</span>';
    return '<span class="stars">' + s + '</span>';
  }
  function donut(els) {
    var R = 68, CIRC = 2 * Math.PI * R, acc = 0;
    var out = '<svg viewBox="0 0 180 180" width="180" height="180" aria-hidden="true">' +
      '<circle cx="90" cy="90" r="' + R + '" fill="none" stroke="rgba(255,255,255,.06)" stroke-width="17"/>';
    els.forEach(function (e) {
      if (e.pct <= 0) return;
      var len = e.pct / 100 * CIRC;
      out += '<circle cx="90" cy="90" r="' + R + '" fill="none" stroke="' + HEXC[e.key] + '" stroke-width="17" ' +
        'stroke-dasharray="' + (len - 2).toFixed(1) + ' ' + (CIRC - len + 2).toFixed(1) + '" ' +
        'stroke-dashoffset="' + (-acc).toFixed(1) + '" transform="rotate(-90 90 90)" stroke-linecap="round"/>';
      acc += len;
    });
    return out + '</svg>';
  }

  var EL_TIP = {
    '목': '아침 산책, 새로 배우는 것, 초록을 보는 시간',
    '화': '햇빛 쬐기, 표현하기, 몸을 따뜻하게',
    '토': '규칙적인 식사와 생활 리듬, 오래 가는 자리 만들기',
    '금': '정리하기, 거절 연습, 깊은 호흡',
    '수': '물 충분히 마시기, 푹 자기, 여행과 독서'
  };
  var GROUP_NOTE = {
    '재성': { s: '재성이 두터워 돈을 다루는 감각이 좋습니다. 버는 힘보다 관리가 관건입니다.', w: '재성이 얇아 큰돈을 한 번에 잡기보다 꾸준한 적립과 자동이체가 맞습니다.' },
    '식상': { s: '식상이 강해 표현과 결과물로 인정받습니다. 콘텐츠·영업·강의에서 특히 강합니다.', w: '식상이 약해 표현이 늦지만 완성도는 높은 편입니다. 말보다 결과물로 보여 주세요.' },
    '관성': { s: '관성이 강해 책임과 자리가 따르는 일에 강합니다. 조직·전문직이 잘 맞습니다.', w: '관성이 약해 규칙보다 자율이 편합니다. 프리랜서·1인 사업에서 능력이 살아납니다.' },
    '인성': { s: '인성이 두터워 배움과 문서의 복이 있습니다. 자격·강의·연구로 힘을 냅니다.', w: '인성이 얕아 혼자 익히는 시간이 걸리지만 실전 감각은 빠릅니다.' },
    '비겁': { s: '비겁이 강해 자기 주관이 뚜렷합니다. 동료·친구와의 경쟁이 성장의 연료가 됩니다.', w: '비겁이 약해 혼자 결정하기보다 조언을 구할 때 더 좋은 결과가 나옵니다.' }
  };

  var LOVE_NOTE = {
    '관성': { s: '관성이 있어 인연이 들어오면 관계가 비교적 빨리 정해집니다. 다만 상대에게 맞추느라 나를 잃지 마세요.', w: '관성이 약해 관계의 형태를 스스로 정하는 편입니다. 자유로운 사이에서 오래 갑니다.' },
    '재성': { s: '재성이 있어 좋아하는 사람에게 표현과 물질적 배려가 모두 큽니다. 속도 조절만 하면 좋습니다.', w: '재성이 약해 마음을 표현하는 데 시간이 걸리지만 한 번 정하면 깊고 오래갑니다.' },
    '비겁': { s: '비겁이 강해 친구처럼 편한 연애를 합니다. 선을 넘는 간섭만 주의하세요.', w: '비겁이 약해 상대에게 지나치게 의지하지 않도록 나만의 시간을 꼭 두세요.' }
  };

  function yongsin(r) {
    var de = SC.EL.indexOf(r.dayEl);
    var cands = r.strength.label === '신강' ? [mod(de + 1), mod(de + 2), mod(de + 3)] : [mod(de + 4), de];
    var best = cands.map(function (i) { return { key: SC.EL[i], pct: r.elements[i].pct }; })
      .sort(function (a, b) { return a.pct - b.pct; })[0];
    return { el: best.key, pct: best.pct, dir: r.strength.label === '신강' ? '기운을 덜어내는' : '나를 돕는' };
  }
  function mod(n) { return ((n % 5) + 5) % 5; }

  function sec(num, title, body, tagline, extra) {
    return '<section class="sec"><div class="sec-head"><span class="num">' + num + '</span><h3>' + title + '</h3>' +
      (tagline ? '<span class="tagline">' + tagline + '</span>' : '') + '</div>' + body + (extra || '') + '</section>';
  }
  function secFrom(o) { return o ? sec(o.num, o.title, o.body, o.tagline) : ''; }

  var TG_OF = { '비견': '비겁', '겁재': '비겁', '식신': '식상', '상관': '식상', '편재': '재성', '정재': '재성', '편관': '관성', '정관': '관성', '편인': '인성', '정인': '인성' };

  function renderSaju(r) {
    var dm = r.dayMaster, sign = r.sign;
    var name = (r.input.name || '').trim();
    var today = new Date();
    var dateLabel = today.getFullYear() + '.' + pad(today.getMonth() + 1) + '.' + pad(today.getDate());
    var num = W.lifePath(r.solar.y, r.solar.m, r.solar.d);
    var numInfo = W.NUMERO[num.number];

    /* 오늘의 별자리 한 줄 */
    var seed = T.hash(todayStr() + '|sign|' + sign.key), rr = T.rnd(seed);
    var signLine = pick(rr, ONE_LINE);

    /* 기둥 */
    var pillarHtml = r.pillars.map(function (p) {
      var unknown = p.gan === null || p.gan === undefined;
      if (unknown) {
        return '<div class="pillar" data-unknown="1"><div class="p-label">' + p.label + '</div><div class="p-god">—</div>' +
          '<div class="gz" style="opacity:.4">?</div><div class="note" style="font-size:10.5px;margin-top:6px">시간 모름</div></div>';
      }
      return '<div class="pillar"><div class="p-label">' + p.label + '</div>' +
        '<div class="p-god">' + (p.ganGod || (p.key === 'day' ? '일원' : '')) + '</div>' +
        '<div class="gz-pair">' +
        '<span class="gz el-' + SC.EL[p.ganEl] + '">' + p.ganHan + '<small>' + p.ganKo + '</small></span>' +
        (p.zhi === null || p.zhi === undefined ? '' :
          '<span class="gz el-' + SC.EL[p.zhiEl] + '">' + p.zhiHan + '<small>' + p.zhiKo + '</small></span>') +
        '</div>' +
        '<div class="note" style="font-size:10.5px;margin-top:6px">' + (p.zhiGod || '') + '</div></div>';
    }).join('');

    var bars = r.elements.map(function (e) {
      return '<div class="bar-row"><span class="nm">' + e.key + ' ' + e.hanja + '</span>' +
        '<span class="bar-track"><span class="bar-fill cl-' + e.key + '" style="width:' + Math.min(100, e.pct) + '%"></span></span>' +
        '<span class="pc">' + e.pct + '%</span></div>';
    }).join('');

    var godBars = r.godEntries.map(function (g) {
      var pct = Math.round(g.score / 6 * 100);
      return '<div class="bar-row"><span class="nm">' + g.group + '</span><span class="bar-track">' +
        '<span class="bar-fill cl-토" style="width:' + Math.min(100, pct) + '%;background:linear-gradient(90deg,#8B6BD6,#C8B4F2)"></span></span>' +
        '<span class="pc">' + g.score + '</span></div>';
    }).join('');

    var topGod = r.godEntries[0];

    var dw = r.daewoon;
    var dwHtml = '<div style="display:flex;gap:8px;overflow-x:auto;padding-bottom:6px">' + dw.list.map(function (d2) {
      return '<div style="flex:0 0 auto;min-width:78px;border:1px solid var(--line-2);border-radius:12px;padding:9px 8px;text-align:center;background:rgba(8,11,26,.4)">' +
        '<div class="note" style="font-size:10.5px">' + d2.ageFrom + '–' + (d2.ageFrom + 9) + '세</div>' +
        '<div style="font-family:var(--serif);font-size:16px;color:' + HEXC[d2.el] + ';margin:2px 0">' + d2.gan + d2.zhi + '</div>' +
        '<div class="note" style="font-size:10.5px">' + d2.ganKo + d2.zhiKo + '</div></div>';
    }).join('') + '</div>';

    var synergy = C.SYNERGY[r.dayEl][sign.el];
    var past = r.past;
    var ys = yongsin(r);
    ys.hanja = C.ELEMENT_READING[ys.el].hanja;

    var html = '';

    /* --- 공유 카드 --- */
    html += '<div class="fate-card" id="fateCard">' +
      '<div class="fc-top"><span class="fc-label">My Fate Card</span><span class="fc-date">' + dateLabel + '</span></div>' +
      '<div class="fc-name">' + (name ? '<em>' + esc(name) + '</em> 님의 ' : '') + '운명 요약</div>' +
      '<div class="fc-line"><b>' + r.yearHanja + '년생 ' + r.yearAnimal + '띠</b> · ' + r.dayGanHan + '(' + r.dayGanKo + ')일간<br>' + esc(r.charLine) + '</div>' +
      '<div class="fc-line mt8" style="font-size:12.5px;color:var(--ivory-2)">일주 <b style="font-weight:400">' + r.iljuKey + '</b> · ' + (r.ilju ? r.ilju.img : '') + ' · ' + r.season.ko + ' 태생</div>' +
      '<div class="fc-row">' +
      r.elements.filter(function (e) { return e.pct >= 12; }).slice(0, 3).map(function (e) {
        return '<span class="fc-el"><i style="background:' + HEXC[e.key] + '"></i>' + e.key + ' ' + e.pct + '%</span>';
      }).join('') +
      '<span class="fc-el"><i style="background:#8B6BD6"></i>수비학 ' + num.number + ' · ' + numInfo.title + '</span>' +
      '</div>' +
      '<div class="fc-tags">' + r.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
      '<div class="fc-line mt14" style="font-size:13px;color:var(--ivory-2)">🕰️ 전생 · <b style="font-weight:400">' + esc(past.title) + '</b></div>' +
      '<svg class="fc-moon" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="72" fill="none" stroke="#D4AF37" stroke-opacity=".35" stroke-width="1"/>' +
      '<circle cx="100" cy="100" r="46" fill="none" stroke="#D4AF37" stroke-opacity=".22" stroke-width="1"/>' +
      '<path d="M100 34 L108 92 L166 100 L108 108 L100 166 L92 108 L34 100 L92 92 Z" fill="#D4AF37" fill-opacity=".16" stroke="#D4AF37" stroke-opacity=".4"/>' +
      '<circle cx="100" cy="100" r="3.4" fill="#F1DEA6"/></svg>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Saju &amp; Tarot</span>' +
      '<button class="btn btn-ghost btn-sm" id="copyFate" type="button">📋 결과 복사하기</button></div>' +
      '</div>';

    /* --- 선택형 고민 질문지 (마운트 지점) --- */
    html += '<div id="qnaMount"></div>';

    /* --- 원국 --- */
    html += sec('01', '사주 원국 · 4주 8자',
      '<div class="pillars">' + pillarHtml + '</div>' +
      '<div class="badges mt14">' +
      '<span class="badge gold">' + r.jieqiLabel + '</span>' +
      '<span class="badge">' + r.strength.label + ' (' + r.strength.score + ')</span>' +
      '<span class="badge">대운 ' + dw.dir + ' · ' + dw.startAge + '세 시작</span>' +
      '<span class="badge gold">일주 ' + r.iljuKey + ' · ' + (r.ilju ? r.ilju.k : '') + '</span>' +
      (r.johu ? '<span class="badge">' + r.season.ko + ' 조후 · ' + r.johu.need + ' 보완</span>' : '') +
      '</div>' +
      '<p class="note mt14">' + r.solar.y + '년 ' + r.solar.m + '월 ' + r.solar.d + '일 (' + r.solar.weekday + ') · 음력 ' +
      r.lunar.y + '년 ' + (r.lunar.leap ? '윤' : '') + r.lunar.m + '월 ' + r.lunar.d + '일 · ' + (r.input.hour >= 0 ? SC.ZHI_KO[r.input.hour] + '시' : '시간 모름') + '</p>' +
      (r.warn.length ? '<p class="note" style="color:#E6C88A">※ ' + r.warn.join(' ') + '</p>' : ''),
      '절기 기준 계산');

    /* --- 오행 --- */
    html += sec('02', '오행의 균형',
      '<div class="el-grid"><div class="donut-wrap">' + donut(r.elements) +
      '<div class="donut-center"><b>' + r.maxEl.key + '</b><span>가장 강한 기운</span></div></div>' +
      '<div class="bars">' + bars + '</div></div>' +
      '<div class="divider"></div>' +
      '<div class="prose"><p><b style="color:var(--gold-2)">' + r.maxEl.key + ' ' + r.maxEl.pct + '% — 넘치는 기운.</b> ' + C.ELEMENT_READING[r.maxEl.key].over + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.minEl.key + ' ' + r.minEl.pct + '% — 모자란 기운.</b> ' + C.ELEMENT_READING[r.minEl.key].under + '</p>' +
      '<p class="note">보완 포인트 · ' + EL_TIP[r.minEl.key] + '</p>' +
      '<p><b style="color:var(--gold-2)">용신(用神) 제안 · ' + ys.el + ' ' + ys.hanja + '</b> — ' + r.strength.label + ' 사주라 ' + ys.dir + ' 기운이 지금 필요합니다. ' + EL_TIP[ys.el] + ' 같은 습관으로 그 힘을 채워 보세요. <span class="dim">(참고용 제안입니다)</span></p>' +
      (C.GAN_NUANCE && C.GAN_NUANCE[r.dayGanHan] ? '<p class="note"><b>일간 ' + r.dayGanHan + '에게는 이렇게 다가옵니다</b> — 넘칠 때는 ' + C.GAN_NUANCE[r.dayGanHan].over + ' 모자랄 때는 ' + C.GAN_NUANCE[r.dayGanHan].under + '</p>' : '') +
      '<p class="note">' + (C.ELEMENT_CLOSE ? C.ELEMENT_CLOSE[r.minEl.key] : '') + '</p></div>',
      '천간·지지 장간 가중');

    /* --- 일간 + 60일주 + 조후 --- */
    var il = r.ilju, jh = r.johu;
    var needHan = jh && C.ELEMENT_READING[jh.need] ? C.ELEMENT_READING[jh.need].hanja : '';
    html += sec('03', '일간 — 나를 뜻하는 글자 · 일주 ' + r.iljuKey,
      '<div class="row-between"><div><div class="eyebrow" style="margin:0 0 6px">' + r.dayGanHan + ' ' + r.dayGanKo + ' · ' + dm.image + '</div>' +
      '<div class="kw">' + dm.kw.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div></div>' +
      '<span class="badge gold">' + r.dayEl + ' · ' + (r.strength.label) + '</span></div>' +
      '<div class="prose mt14"><p>' + dm.nature + '</p>' +
      '<p><b style="color:var(--gold-2)">강점</b> ' + dm.strength + '</p>' +
      '<p><b style="color:var(--gold-2)">보완</b> ' + dm.weak + '</p></div>' +
      (il ? '<div class="divider"></div><div class="prose">' +
        '<p><b style="color:var(--gold-2)">일주 ' + r.iljuKey + ' · ' + il.img + '</b> — ' + il.trait + '</p>' +
        '<p><b style="color:var(--gold-2)">일할 때의 강점</b> ' + il.work + '</p>' +
        '<p><b style="color:var(--gold-2)">관계에서의 특징</b> ' + il.love + '</p>' +
        '<p class="note">60갑자 중 ' + r.iljuKey + '일주 — ' + il.k + '의 결을 가진 사람입니다.</p></div>' : '') +
      (jh ? '<div class="divider"></div><div class="prose">' +
        '<p><b style="color:var(--gold-2)">조후(調候) · ' + jh.title + '</b> ' + jh.use + '</p>' +
        '<p>' + jh.fix + '</p>' +
        '<p class="note">' + r.season.ko + '(' + SC.ZHI_KO[r.pillars[1].zhi] + '월)에 태어난 ' + r.dayGanHan + '에게 필요한 기운은 ' + jh.need + ' ' + needHan + ' — 이 기운을 곁에 두면 한결 편안해집니다.</p></div>' : ''),
      '60갑자 일주 · 40계절 조후');

    /* --- 십성 --- */
    var GODS10 = ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'];
    var topSpecific = GODS10.filter(function (g) { return TG_OF[g] === topGod.group; })
      .sort(function (a, b) { return (r.tenGodCount[b] || 0) - (r.tenGodCount[a] || 0); })[0] || GODS10[0];
    html += sec('04', '십성 분포 — 재능의 지도',
      '<div class="bars">' + godBars + '</div>' +
      '<div class="prose mt14"><p><b style="color:var(--gold-2)">' + topGod.group + '이 가장 강합니다.</b> ' + C.TEN_GOD[topSpecific] + '</p>' +
      '<p class="note">' + ['비견', '겁재', '식신', '상관', '편재', '정재', '편관', '정관', '편인', '정인'].filter(function (g) { return r.tenGodCount[g] > 0; }).slice(0, 4).map(function (g) { return g + ' ' + r.tenGodCount[g]; }).join(' · ') + '</p></div>',
      '');

    /* --- 05 재물·직업·연애 --- */
    html += secFrom(IX.secWealth(r));

    /* --- 06 신살 캐릭터 --- */
    html += secFrom(IX.secShinsal(r));

    /* --- 07 2027 신년운세 · 월별 흐름 --- */
    html += secFrom(IX.secYear(r));

    /* --- 08 대운 --- */
    html += sec('08', '대운 — 10년의 흐름',
      dwHtml + '<p class="note mt8">' + dw.dir + '으로 흐르며 ' + dw.startAge + '세에 첫 대운이 시작됩니다(출생에서 절입까지 ' + dw.days + '일 ÷ 3 = ' + dw.ageExact + '년).</p>' +
      '<p class="note" style="margin-top:6px">2026 병오년 · ' + C.YEAR_2026[r.dayGanHan] + '</p>' +
      '<p class="note" style="margin-top:4px">' + yearBranchNote(r, '未', '2027') + '</p>',
      dw.dir + ' 대운');

    /* --- 09~14 6대 심층 운세 (직업·중년·노년·배우자·자녀·부모) --- */
    if (LF) {
      html += secFrom(LF.secCareer(r));
      html += secFrom(LF.secMidlife(r));
      html += secFrom(LF.secElder(r));
      html += secFrom(LF.secSpouse(r));
      html += secFrom(LF.secChild(r));
      html += secFrom(LF.secParent(r));
    }

    /* --- 15 개운법 --- */
    html += secFrom(IX.secGaewoon(r));

    /* --- 16 건강 · 귀인 --- */
    html += secFrom(IX.secHealth(r, IX.shinsal(r)));

    /* --- 17 작명 · 별명 · 브랜드명 --- */
    html += secFrom(IX.secNaming(r));

    /* --- 별자리 --- */
    html += sec('18', '서양 별자리 · ' + sign.name,
      '<div class="row-between"><div><div class="eyebrow" style="margin:0 0 4px">' + sign.en + ' · ' + sign.el + ' · 수호행성 ' + sign.planet + '</div>' +
      '<div class="kw">' + sign.kw.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div></div>' +
      '<span class="badge">탄생석 ' + sign.stone + '</span></div>' +
      '<div class="prose mt14"><p>' + sign.text + '</p>' +
      '<p class="note">오늘의 별자리 한 줄 · <b style="color:var(--gold-2);font-weight:400">' + signLine + '</b></p></div>', '');

    /* --- 수비학 --- */
    html += sec('19', '서양 수비학 · 라이프 패스 ' + num.number,
      '<div class="row-between"><div><div class="eyebrow" style="margin:0 0 4px">Life Path Number</div><h3 style="font-size:20px;color:var(--gold-2)">' + numInfo.title + '</h3></div>' +
      ((num.number === 11 || num.number === 22 || num.number === 33) ? '<span class="badge gold">마스터 넘버</span>' : '<span class="badge">' + num.steps.join(' → ') + '</span>') + '</div>' +
      '<div class="kw mt8">' + numInfo.kw.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div>' +
      '<div class="prose mt14"><p>' + numInfo.text + '</p>' +
      '<p><b style="color:var(--gold-2)">일·재물</b> ' + numInfo.work + ' ' + numInfo.money + '</p>' +
      '<p><b style="color:var(--gold-2)">관계</b> ' + numInfo.love + '</p>' +
      '<p class="note">오늘의 수 ' + num.number + ' · ' + (W.NUM_TODAY[num.number] || '') + '</p></div>', '생년월일 자릿수 합');

    /* --- 시너지 --- */
    html += sec('20', '동양 × 서양 시너지',
      '<div class="prose"><p>' + synergy + '</p>' +
      '<p class="note">사주의 ' + r.dayEl + ' 기운과 ' + sign.name + '의 ' + sign.el + ' 기운이 만나는 지점입니다.</p></div>', '');

    /* --- 전생 --- */
    html += sec('21', '🕰️ 전생 리포트',
      '<div class="row-between"><div><div class="eyebrow" style="margin:0 0 4px">Past Life · 일주 ' + r.iljuKey + ' × ' + r.topGroup + ' × ' + r.strength.label + ' × ' + r.season.ko + '</div><h3 style="font-size:19px;color:var(--gold-2);line-height:1.5">' + esc(past.title) + '</h3></div></div>' +
      '<div class="prose mt14"><p>' + past.one + '</p>' +
      '<p><b style="color:var(--gold-2)">현생으로 이어진 재능</b> ' + past.gift + '</p>' +
      '<p><b style="color:var(--gold-2)">이번 생에 다듬으면 좋은 습관</b> ' + past.habit + '</p>' +
      '<p><b style="color:var(--gold-2)">현생에서 꼭 만날 인연</b> ' + past.match + '</p>' +
      (past.tags ? '<div class="kw mt8">' + past.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' : '') +
      (past.oneLine ? '<p class="note mt8">한 줄 요약 · ' + esc(past.oneLine) + '</p>' : '') +
      '<p class="note">전생은 재미로 읽는 이야기입니다. 지금의 결을 다듬는 데 보탬이 되면 충분합니다.</p></div>',
      '일주 60 × 십성 5 × 강약 3 × 계절 4');

    /* --- 계산 정보 --- */
    html += sec('22', '계산 정보', '<p class="note">만세력 절입은 한국 표준시(KST)로 보정했습니다. 사주는 절기(節氣) 기준, 별자리는 양력 태양궁 기준입니다. 자시(23:00–00:59)는 자정 기준으로 일주를 계산했습니다. 본 리포트는 재미와 참고용입니다.</p>', '');

    var box = $('#sajuResult');
    box.innerHTML = html;
    box.hidden = false;
    if (window.DanbiShare) window.DanbiShare.mount(box, {
      tab: 'saju', eyebrow: '단비 사주·별자리 리포트', tabName: '통합 사주·별자리', fallbackTitle: '사주·별자리 리포트',
      head: ['.fate-card .fc-name'], lines: ['.fate-card .fc-line', '.fc-row .fc-el', '.fc-tags span', '.badge', '.stat .v'], maxLines: 7
    });
    if (IX && IX.mountQna) IX.mountQna($('#qnaMount'), r);
    if (IX && IX.mountNaming) IX.mountNaming($('#nameMount'), r);

    $('#copyFate').addEventListener('click', function () {
      var txt = '[단비 사주·타로] ' + dateLabel + '\n' +
        (name ? name + ' 님 · ' : '') + r.charLine + '\n' +
        '사주 ' + r.yearHanja + ' ' + r.pillars.slice(0, 3).map(function (p) { return p.ganHan + p.zhiHan; }).join(' ') + ' · ' + r.dayGanHan + '일간\n' +
        '오행 ' + r.elements.map(function (e) { return e.key + e.pct + '%'; }).join(' / ') + '\n' +
        sign.name + ' · 수비학 ' + num.number + ' · ' + numInfo.title + '\n' +
        '2027 ' + IX.yearOneLine(r) + '\n' +
        '전생 ' + past.title + '\n' +
        (LF ? '— 6대 운세 —\n' + LF.copyLines(r).join('\n') + '\n' : '') +
        r.tags.join(' ') + '\n' +
        '무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/';
      copyText(txt);
    });
  }

  function lifeTips(r) {
    var gs = r.groupScore, tips = [];
    tips.push({ k: '이직·커리어',
      v: gs['관성'] >= 2.5 ? '조직 안에서 자리를 넓히는 쪽이 유리합니다. 직함이 붙는 자리를 노려 보세요.' :
        '실력으로 평가받는 곳, 프로젝트 단위 일이 맞습니다. 작은 회사·프로젝트 팀에서 더 빨리 큽니다.' });
    tips.push({ k: 'N잡·부업',
      v: gs['식상'] >= 2.5 ? '콘텐츠·강의·제작으로 부업을 키우면 본업보다 커질 수 있습니다.' :
        gs['재성'] >= 2.5 ? '사입·판매·중개처럼 돈이 도는 구조에 손대면 수익이 납니다.' :
          '한 우물을 깊게 파서 단가를 올리는 방식이 안전합니다.' });
    var loveByEl = { '불': '끌리면 바로 표현하는 직진형이 통합니다.', '흙': '천천히 쌓이는 관계가 오래갑니다. 서두르지 마세요.', '공기': '대화가 잘 통하는 사람에게 마음이 열립니다.', '물': '감정을 읽어 주는 사람에게 끌립니다. 혼자 상상하지 마세요.' };
    tips.push({ k: '썸·연애', v: loveByEl[r.sign.el] + ' ' + r.sign.name + '다운 방식이 가장 자연스럽습니다.' });
    return '<div class="stat-grid mt14">' + tips.map(function (t) {
      return '<div class="stat"><div class="k">' + t.k + '</div><div class="v" style="font-size:13px;line-height:1.65">' + t.v + '</div></div>';
    }).join('') + '</div>';
  }

  function yearBranchNote(r, zhi, year) {
    var dayZhi = SC.ZHI[r.pillars[2].zhi];
    var rel = SC.branchRelation(dayZhi, zhi);
    var map = { samhap: '삼합으로 크게 열리는 해', yukhap: '육합으로 인연이 붙는 해', chung: '부딪히며 바뀌는 해', hyung: '서로를 시험하는 해', wonjin: '애증이 오가는 해', hae: '작은 오해를 조심할 해', pa: '작은 균형이 흔들리는 해 — 무리한 확장은 피하세요', same: '기운이 겹쳐 힘이 세지는 해', plain: '무난하게 흐르는 해' };
    return year + '년 지지 ' + zhi + '은 나의 일지 ' + dayZhi + '와 ' + rel.label + ' — ' + (map[rel.type] || '무난하게 흐르는 해') + '입니다.';
  }

  /* ================= 2. 타로 ================= */
  var tarotState = { theme: 'daily', spread: 1, deck: [], picked: [], question: null, themeLabels: { daily: '오늘의 총운', love: '연애·썸', money: '금전·사업', decide: '고민 결정' } };
  /* 2단계 심층 리딩: deepStage 는 null → 'picking' → 'done' */
  tarotState.deepStage = null;
  tarotState.deepPicked = [];
  tarotState.deepIdx = [];
  tarotState.deepText = null;

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  function initTarot() {
    $$('#tarotTheme .chip').forEach(function (b) {
      b.addEventListener('click', function () {
        tarotState.theme = b.getAttribute('data-theme');
        $$('#tarotTheme .chip').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        clearTarotQuestion();
        resetTarot();
      });
    });
    $$('#tarotSpread button').forEach(function (b) {
      b.addEventListener('click', function () {
        tarotState.spread = +b.getAttribute('data-spread');
        $$('#tarotSpread button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        resetTarot();
      });
    });
    $('#tarotReset').addEventListener('click', resetTarot);
    initTarotQuestions();
    resetTarot();
  }

  function initTarotQuestions() {
    var qBox = $('#tarotQuestion'), input = $('#tarotCustom');
    if (!qBox || !IX) return;
    qBox.innerHTML = IX.tarotQuestions.map(function (q) {
      return '<button class="chip" type="button" data-q="' + q.key + '" aria-pressed="false">' + q.emoji + ' ' + q.text + '</button>';
    }).join('') + '<button class="chip" type="button" data-q="__custom" aria-pressed="false">✏️ 직접 질문 입력</button>';

    $$('.chip', qBox).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-q');
        if (k === '__custom') {
          $$('.chip', qBox).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          input.hidden = false;
          input.focus();
          var v = input.value.trim();
          tarotState.question = v ? { key: 'custom', text: v } : null;
          refreshTarotLens();
          return;
        }
        var q = IX.tarotQuestions.filter(function (x) { return x.key === k; })[0];
        if (!q) return;
        input.value = ''; input.hidden = true;
        tarotState.question = { key: q.key, text: q.text };
        tarotState.theme = q.theme;
        $$('#tarotTheme .chip').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-theme') === q.theme ? 'true' : 'false'); });
        $$('.chip', qBox).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        refreshTarotLens();
      });
    });
    if (input) {
      input.addEventListener('input', function () {
        var v = input.value.trim();
        tarotState.question = v ? { key: 'custom', text: v } : null;
        refreshTarotLens();
      });
    }
  }

  function clearTarotQuestion() {
    tarotState.question = null;
    var input = $('#tarotCustom');
    if (input) { input.value = ''; input.hidden = true; }
    $$('#tarotQuestion .chip').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
  }

  function updateTarotHint() {
    var q = tarotState.question ? '「' + tarotState.question.text + '」 — ' : '';
    if (tarotState.deepStage === 'picking') {
      $('#tarotHint').textContent = q + '보조 카드를 세 장 더 골라 주세요. (' + tarotState.deepPicked.length + '/3)';
      return;
    }
    if (tarotState.deepStage === 'done') {
      $('#tarotHint').textContent = q + '여섯 장을 모두 뽑았어요. 아래 심층 리딩을 확인해 보세요.';
      return;
    }
    $('#tarotHint').textContent = q + (tarotState.spread === 1
      ? '마음을 정하고 카드 한 장을 눌러 주세요.'
      : '과거 · 현재 · 미래 순서로 세 장을 눌러 주세요. (' + tarotState.picked.length + '/3)');
  }

  function refreshTarotLens() {
    if (tarotState.lastPicked && tarotState.lastPicked.length && tarotState.lastPicked.length >= tarotState.spread) {
      renderTarot(tarotState.lastPicked);
    } else {
      updateTarotHint();
    }
  }

  function resetTarot() {
    tarotState.deck = shuffle(T.cards);
    tarotState.picked = [];
    tarotState.lastPicked = [];
    tarotState.deepStage = null;
    tarotState.deepPicked = [];
    tarotState.deepIdx = [];
    tarotState.deepText = null;
    var deck = $('#tarotDeck');
    deck.innerHTML = T.cards.map(function (c, i) {
      return '<button class="tcard" data-idx="' + i + '" aria-label="타로 카드 ' + (i + 1) + '번째">' +
        '<span class="tcard-inner"><span class="tface tback"></span><span class="tface tfront">' + tarotState.deck[i].svg + '</span></span></button>';
    }).join('');
    $$('.tcard', deck).forEach(function (btn) {
      btn.addEventListener('click', function () { drawTarot(+btn.getAttribute('data-idx'), btn); });
    });
    $('#tarotOut').innerHTML = '';
    updateTarotHint();
  }

  function drawTarot(idx, btn) {
    var picking = tarotState.deepStage === 'picking';
    var used = picking ? tarotState.picked.concat(tarotState.deepIdx) : tarotState.picked;
    if (used.indexOf(idx) >= 0) return;
    var card = tarotState.deck[idx];
    var reversed = Math.random() < 0.35;
    btn.classList.add('drawn');
    btn.classList.add('flipped');
    setTimeout(function () { btn.querySelector('.tfront').innerHTML = card.svg; }, 120);
    var entry = { card: card, reversed: reversed, idx: idx };

    if (picking) {
      tarotState.deepIdx.push(idx);
      tarotState.deepPicked.push(entry);
      if (tarotState.deepPicked.length >= 3) {
        tarotState.deepStage = 'done';
        renderTarot(tarotState.lastPicked);
        updateTarotHint();
      } else {
        renderTarot(tarotState.lastPicked, { noScroll: true });
        updateTarotHint();
      }
      return;
    }

    tarotState.picked.push(idx);
    tarotState.lastPicked = tarotState.lastPicked || [];
    tarotState.lastPicked.push(entry);
    if (tarotState.picked.length >= tarotState.spread) {
      $('#tarotHint').textContent = '카드를 모두 뽑았어요. 세 장이면 아래에서 보조 카드 세 장을 더 뽑아 심층 리딩을 볼 수 있어요. (다시 섞으려면 "카드 다시 섞기")';
      renderTarot(tarotState.lastPicked);
    } else {
      updateTarotHint();
    }
  }

  /* ---- 2단계: 보조 카드 3장 ---- */
  function startDeepPick() {
    if (tarotState.spread !== 3 || tarotState.lastPicked.length < 3) return;
    tarotState.deepStage = 'picking';
    tarotState.deepPicked = [];
    tarotState.deepIdx = [];
    tarotState.deepText = null;
    renderTarot(tarotState.lastPicked, { noScroll: true });
    updateTarotHint();
    var deck = $('#tarotDeck');
    if (deck && deck.scrollIntoView) deck.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  function drawDeepAuto() {
    if (tarotState.deepStage !== 'picking') return;
    var need = 3 - tarotState.deepPicked.length;
    if (need <= 0) return;
    var used = tarotState.picked.concat(tarotState.deepIdx);
    var pool = [];
    tarotState.deck.forEach(function (c, i) { if (used.indexOf(i) < 0) pool.push(i); });
    shuffle(pool).slice(0, need).forEach(function (idx, k) {
      setTimeout(function () {
        var btns = $$('.tcard', $('#tarotDeck'));
        if (btns[idx]) drawTarot(idx, btns[idx]);
      }, k * 240);
    });
  }

  var POS3 = { daily: ['과거', '현재', '미래'], love: ['첫 만남', '지금', '앞으로'], money: ['지난 흐름', '지금', '앞으로'], decide: ['지금 상황', '선택의 조언', '결과'] };
  var THEME_FRAME = {
    daily: '오늘 하루의 기운으로 읽으면,', love: '연애·썸의 자리에서 이 카드는,',
    money: '금전·사업의 관점에서 보면,', decide: '결정의 갈림길에서 이 카드는,'
  };

  function tarotLine(card, reversed, theme) {
    var c = reversed ? card.rev : card.up;
    if (theme === 'love') return reversed ? card.love : card.up.love;
    if (theme === 'money') return reversed ? card.money : card.up.money;
    if (theme === 'decide') return reversed ? card.decide : card.up.decide;
    return reversed ? c.tail : '';
  }

  function renderTarot(entries, opts) {
    opts = opts || {};
    var theme = tarotState.theme;
    var out = $('#tarotOut');
    out.className = 'tarot-out' + (entries.length === 3 ? ' three' : ' one');
    var cardsHtml = entries.map(function (e, i) {
      var c = e.reversed ? e.card.rev : e.card.up;
      var pos = entries.length === 3 ? POS3[theme][i] : '메시지';
      return '<article class="tcard-big"><div class="art' + (e.reversed ? ' rev' : '') + '">' + e.card.svg + '</div><div class="body">' +
        '<div class="pos">' + pos + '</div><h4>' + e.card.ko + ' · ' + e.card.en + '</h4>' +
        '<div class="ori">' + (e.reversed ? '역방향 (Reversed)' : '정방향 (Upright)') + ' · ' + e.card.roman + '</div>' +
        '<div class="kw">' + c.kw.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div>' +
        '<p>' + c.text + '</p>' +
        (e.reversed ? '<p class="note">💗 역방향은 나쁜 뜻이 아니라, 잠시 속도를 늦추고 한 가지만 정리하면 카드가 제자리로 돌아온다는 다정한 신호입니다.</p>' : '') + '</div></article>';
    }).join('');

    var allRev = entries.every(function (e) { return e.reversed; });
    var allUp = entries.every(function (e) { return !e.reversed; });
    var qa = '';
    var qHtml = '';
    if (tarotState.question && IX) {
      qa = IX.tarotAnswer(tarotState.question, entries, theme);
      qHtml = '<div class="ans-card tarot-q"><div class="ans-head"><span class="ans-q">Q</span><div><h4>' +
        esc(tarotState.question.text) + '</h4><span class="ans-sit">' + tarotState.themeLabels[theme] + ' · ' +
        (entries.length === 3 ? '3장 스프레드' : '원카드') + '</span></div></div>' +
        '<div class="prose"><p>' + qa + '</p></div></div>';
    }    var adviceText;
    if (entries.length === 1) {
      var line = tarotLine(entries[0].card, entries[0].reversed, theme) || entries[0].card.up.decide;
      adviceText = '한 장이 답합니다. ' + line;
    } else {
      var lastE = entries[entries.length - 1];
      var lastTail = tarotLine(lastE.card, lastE.reversed, theme) || (lastE.reversed ? lastE.card.rev.tail : lastE.card.up.decide);
      adviceText = '세 장의 흐름을 보면 ' + (allUp ? '전체적으로 앞으로 나아가는 신호입니다.' : allRev ? '지금은 멈추고 정리하라는 신호입니다.' : '흐름이 바뀌는 중이라는 신호입니다.') + ' ' +
        THEME_FRAME[theme] + ' ' + lastTail;
    }

    var deepReady = entries.length === 3 && tarotState.deepStage === 'done' && tarotState.deepPicked.length === 3 && window.TarotDeep;
    if (deepReady) {
      try { tarotState.deepText = buildDeepText(entries, tarotState.deepPicked); }
      catch (err) { tarotState.deepText = null; if (window.console && console.warn) console.warn('[deep tarot]', err); }
      if (!tarotState.deepText) deepReady = false;
    }

    out.innerHTML = qHtml + cardsHtml +
      '<div class="sec" style="margin-top:4px"><div class="sec-head"><span class="num">Summary</span><h3>' + tarotState.themeLabels[theme] + ' 종합 조언</h3></div>' +
      '<div class="prose"><p>' + adviceText + '</p></div>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Tarot</span><button class="btn btn-ghost btn-sm" id="copyTarot" type="button">📋 결과 복사하기</button></div></div>' +
      deepCtaHtml(entries) + (deepReady ? renderDeepSection() : '');
    if (window.DanbiShare) window.DanbiShare.mount(out, {
      tab: 'tarot', eyebrow: '단비 타로 리포트', tabName: '타로', fallbackTitle: '타로 리딩',
      head: ['.tcard-big h4', '.sec-head h3'], lines: ['.tcard-big .kw span', '.tcard-big .ori', '.sec .prose p'], maxLines: 7
    });

    var deepBtn = $('#tarotDeep');
    if (deepBtn) deepBtn.addEventListener('click', startDeepPick);
    var deepAutoBtn = $('#tarotDeepAuto');
    if (deepAutoBtn) deepAutoBtn.addEventListener('click', drawDeepAuto);

    $('#copyTarot').addEventListener('click', function () {
      var lines = ['[단비 타로] ' + tarotState.themeLabels[theme] + ' · ' + todayStr()];
      if (tarotState.question) lines.push('Q. ' + tarotState.question.text);
      lines.push('[1단계] ' + (entries.length === 3 ? '과거 · 현재 · 미래' : '원카드'));
      entries.forEach(function (e, i) {
        lines.push((entries.length === 3 ? POS3[theme][i] + ' — ' : '') + e.card.ko + ' (' + (e.reversed ? '역방향' : '정방향') + '): ' + (e.reversed ? e.card.rev.kw : e.card.up.kw).join(', '));
      });
      lines.push(adviceText);
      if (qa) lines.push(qa);
      if (deepReady && tarotState.deepText) {
        var d = tarotState.deepText;
        lines.push('');
        lines.push('[2단계] 추가 3장 — 6장 심층 리딩');
        d.pairs.forEach(function (p) {
          lines.push('');
          lines.push('■ ' + p.no + '. ' + p.title + ' — ' + p.a.card.ko + '(' + p.a.orient + ') + ' + p.b.card.ko + '(' + p.b.orient + ')');
          lines.push(p.body);
          lines.push('· ' + p.noteLabel + ': ' + p.note);
        });
        lines.push('');
        lines.push('■ 6장 종합 — ' + tarotState.themeLabels[theme]);
        lines.push(d.fin.open);
        lines.push(d.fin.flow);
        lines.push(d.fin.theme);
        lines.push(d.fin.caution);
        lines.push(d.fin.oneStep);
        lines.push(d.fin.closing);
      }
      lines.push('무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/');
      copyText(lines.join('\n'));
    });
    if (!opts.noScroll) out.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ---- 심층 리딩: 문장 만들기 ---- */
  function buildDeepText(entries, deepEntries) {
    var D = window.TarotDeep;
    if (!D) return null;
    var seed = D.hash(
      entries.map(function (e) { return e.card.key + (e.reversed ? 'R' : 'U'); }).join('|') + '#' +
      deepEntries.map(function (e) { return e.card.key + (e.reversed ? 'R' : 'U'); }).join('|'));
    var pairs = D.roles.map(function (role, i) {
      return D.deepPair(role, entries[i], deepEntries[i], tarotState.theme, seed + i * 13);
    });
    var fin = D.finalReading(entries, deepEntries, tarotState.theme, tarotState.question, seed);
    return { pairs: pairs, fin: fin, seed: seed };
  }

  /* ---- 심층 리딩: 화면 그리기 ---- */
  function deepCtaHtml(entries) {
    if (!window.TarotDeep) return '';
    if (entries.length !== 3) return '';
    if (tarotState.deepStage === 'done') return '';
    if (tarotState.deepStage === 'picking') {
      return '<div class="deep-cta picking">' +
        '<div class="dc-text"><b>🔮 보조 카드를 세 장 더 골라 주세요 (' + tarotState.deepPicked.length + '/3)</b>' +
        '<span>아래 카드 더미에서 직접 눌러도 되고, 한 번에 뽑아도 됩니다. 1단계에서 뽑은 세 장은 자동으로 빠집니다.</span></div>' +
        '<button class="btn btn-primary deep-btn" id="tarotDeepAuto" type="button">🎴 한 번에 세 장 뽑기</button></div>';
    }
    return '<div class="deep-cta">' +
      '<div class="dc-text"><b>🔮 여섯 장 심층 리딩</b>' +
      '<span>1단계 카드에 보조 카드를 한 장씩 짝지어 <em>숨은 원인 · 현실적 돌파구 · 최종 변곡점</em>을 여섯 장으로 깊게 읽어 드립니다.</span></div>' +
      '<button class="btn btn-primary deep-btn" id="tarotDeep" type="button">🔮 추가 3장 더 뽑아 디테일하게 보기</button></div>';
  }

  function renderDeepSection() {
    var d = tarotState.deepText;
    if (!d) return '';
    var pairsHtml = d.pairs.map(function (p) {
      return '<article class="deep-pair">' +
        '<div class="dp-head"><span class="dp-no">' + p.no + '</span><div><h4>' + p.title + '</h4><span class="dp-sub">' + p.sub + ' — ' + p.hint + '</span></div></div>' +
        '<div class="dp-cards">' +
          '<div class="dp-mini"><span class="dp-art' + (p.a.reversed ? ' rev' : '') + '">' + p.a.card.svg + '</span>' +
            '<span class="dp-tag">' + p.a.pos + '</span><b>' + p.a.card.ko + '</b><em>' + p.a.orient + ' · ' + p.a.card.roman + '</em>' +
            '<span class="dp-kw">' + (p.a.reversed ? p.a.card.rev.kw : p.a.card.up.kw).slice(0, 2).join(' · ') + '</span></div>' +
          '<span class="dp-plus">+</span>' +
          '<div class="dp-mini alt"><span class="dp-art' + (p.b.reversed ? ' rev' : '') + '">' + p.b.card.svg + '</span>' +
            '<span class="dp-tag">' + p.b.pos + '</span><b>' + p.b.card.ko + '</b><em>' + p.b.orient + ' · ' + p.b.card.roman + '</em>' +
            '<span class="dp-kw">' + (p.b.reversed ? p.b.card.rev.kw : p.b.card.up.kw).slice(0, 2).join(' · ') + '</span></div>' +
        '</div>' +
        '<p class="dp-read">' + p.body + '</p>' +
        '<div class="dp-note"><b>' + p.noteLabel + '</b><p>' + p.note + '</p></div>' +
        '</article>';
    }).join('');
    var fin = d.fin;
    var count = '정방향 ' + (6 - fin.revCount) + ' · 역방향 ' + fin.revCount;
    return '<section class="deep" id="tarotDeepOut">' +
      '<div class="deep-head"><span class="num">Deep Reading</span>' +
      '<h3>추가 3장 — 여섯 장 심층 리딩</h3>' +
      '<p>1단계 카드에 보조 카드를 1:1로 짝지었습니다. ' + count + ' · 메이저 아르카나 22장 덱' + (tarotState.question ? ' · 「' + esc(tarotState.question.text) + '」' : '') + '</p></div>' +
      '<div class="deep-pairs">' + pairsHtml + '</div>' +
      '<article class="deep-final">' +
        '<div class="df-head"><span class="num">Final</span><h4>여섯 장을 하나로 엮은 심층 종합</h4></div>' +
        '<div class="prose">' +
          '<p><b>전체 흐름</b> ' + fin.open + '</p>' +
          '<p>' + fin.flow + '</p>' +
          '<p><b>주제별 결론</b> ' + fin.theme + '</p>' +
          '<p><b>미리 조심할 것</b> ' + fin.caution + '</p>' +
          '<p><b>오늘의 한 걸음</b> ' + fin.oneStep + '</p>' +
        '</div>' +
        '<p class="df-close">' + fin.closing + '</p>' +
      '</article>' +
    '</section>';
  }

  /* ================= 3. 오늘의 띠·별자리 ================= */
  var dailyState = { mode: 'zodiac', key: null, year: null };
  var DAILY_AGE_MIN = 18, DAILY_AGE_MAX = 80;

  /* 출생 연도 → 60갑자 간지 · 천간 오행 */
  function yearGZ(y) {
    var i = SC.mod(parseInt(y, 10) - 4, 60);
    return { idx: i, gan: SC.GAN[i % 10], zhi: SC.ZHI[i % 12], ganIdx: i % 10, zhiIdx: i % 12, el: SC.EL[SC.EL_GAN[i % 10]], animal: SC.ZHI_ANIMAL[i % 12] };
  }
  /* 같은 띠의 대표 출생 연도 5개 (만 18~80세) */
  function yearsOfBranch(zhiIdx) {
    var now = new Date().getFullYear(), out = [];
    for (var y = now - DAILY_AGE_MIN; y >= now - DAILY_AGE_MAX && out.length < 5; y--) {
      if (SC.mod(y - 4, 60) % 12 === zhiIdx) out.push(y);
    }
    return out;
  }
  function signYears() {
    var now = new Date().getFullYear(), top = now - DAILY_AGE_MIN, out = [];
    for (var y = top; y >= 1930; y--) out.push(y);
    return out;
  }
  function signDecades() {
    var now = new Date().getFullYear(), top = now - DAILY_AGE_MIN, out = [];
    for (var y = Math.floor(top / 10) * 10; y >= 1950; y -= 10) out.push(y);
    return out;
  }

  /* 특정 출생 연도 + 띠/별자리의 오늘 운세 (날짜·연도·대상으로 고정) */
  function yearDailyInfo(y, mode, key) {
    var ds = todayStr(), gz = yearGZ(y);
    var r = T.rnd(T.hash(ds + '|' + mode + '|' + key + '|' + y));
    function star() { return 1 + Math.floor(r() * 5); }
    var total = star(), money = star(), love = star(), health = star(), work = star();
    var color = pick(r, C.LUCKY_COLORS), num = pick(r, C.LUCKY_NUMS), dir = pick(r, C.LUCKY_DIRS);
    var one = pick(r, ONE_LINE), adv = pick(r, ADVICE);
    var close = C.YEAR_CLOSE[Math.floor(r() * C.YEAR_CLOSE.length)];
    return {
      y: y, gz: gz, age: new Date().getFullYear() - y,
      total: total, money: money, love: love, health: health, work: work,
      color: color, num: num, dir: dir, one: one, adv: adv, close: close,
      text: (C.GAN_TONE[gz.gan] || '') + ' ' + (C.BRANCH_TONE[gz.zhi] || '') + ' ' + (C.YEAR_EL_TODAY[gz.el] || '')
    };
  }

  function bindYearCopy(d, title) {
    var btn = $('#copyYear');
    if (!btn) return;
    btn.addEventListener('click', function () {
      copyText('[단비 오늘의 운세 · 연도별] ' + todayStr() + '\n' + title + '\n' +
        d.y + '년 ' + d.gz.gan + d.gz.zhi + '생(' + d.gz.el + ' 기운) · 만 ' + d.age + '세\n' +
        d.text + '\n' +
        '총운 ' + d.total + '/5 · 재물 ' + d.money + '/5 · 연애 ' + d.love + '/5 · 건강 ' + d.health + '/5 · 일 ' + d.work + '/5\n' +
        '행운 ' + d.color + ' · ' + d.num + ' · ' + d.dir + '\n' + d.one + '\n' +
        '무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/#daily');
    });
  }

  function initDaily() {
    $$('#dailyMode button').forEach(function (b) {
      b.addEventListener('click', function () {
        dailyState.mode = b.getAttribute('data-mode');
        dailyState.key = null;
        dailyState.year = null;
        $$('#dailyMode button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        renderDailyPicker();
      });
    });
    renderDailyPicker();
  }

  function renderDailyPicker() {
    var box = $('#dailyPicker'), html = '';
    if (dailyState.mode === 'zodiac') {
      SC.ZHI.forEach(function (z) {
        var info = C.ZODIAC[z];
        html += '<button class="chip" data-key="' + z + '">' + info.emoji + ' ' + info.name + '</button>';
      });
    } else {
      C.SIGN.forEach(function (s) {
        html += '<button class="chip" data-key="' + s.key + '">' + s.symbol + ' ' + s.name + '</button>';
      });
    }
    box.innerHTML = html;
    $$('.chip', box).forEach(function (b) {
      b.addEventListener('click', function () {
        dailyState.key = b.getAttribute('data-key');
        dailyState.year = null;
        $$('.chip', box).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        renderDaily();
      });
    });
    $('#dailyOut').innerHTML = '<p class="note">' + (dailyState.mode === 'zodiac' ? '띠' : '별자리') + '를 고르면 오늘의 운세가 펼쳐집니다. 이어서 태어난 연도별 운세도 함께 볼 수 있어요. 매일 자정에 새로 계산됩니다.</p>';
    if ($('#dailyYears')) $('#dailyYears').innerHTML = '';
    if ($('#dailyBadge')) $('#dailyBadge').textContent = dailyState.mode === 'zodiac' ? '📅 12띠 · 출생 연도별 오늘의 운세' : '📅 12별자리 · 출생 연도별 오늘의 운세';
  }

  function renderDaily() {
    var d = new Date(), ds = todayStr(d);
    var wk = weekdayOf(d);
    var key = dailyState.key;
    var isZodiac = dailyState.mode === 'zodiac';
    var title, base;
    if (isZodiac) { var zi = C.ZODIAC[key]; title = zi.emoji + ' ' + zi.name; base = zi.base; }
    else { var sg = C.SIGN.filter(function (s) { return s.key === key; })[0]; title = sg.symbol + ' ' + sg.name; base = sg.text; }

    var r = T.rnd(T.hash(ds + '|' + dailyState.mode + '|' + key));
    function star() { return 1 + Math.floor(r() * 5); }
    var total = star(), money = star(), love = star(), health = star(), work = star();
    var color = pick(r, C.LUCKY_COLORS), num = pick(r, C.LUCKY_NUMS), dir = pick(r, C.LUCKY_DIRS);
    var luckyTime = ['오전 7–9시', '오전 9–11시', '오전 11시–오후 1시', '오후 1–3시', '오후 3–5시', '오후 5–7시', '저녁 7–9시'][Math.floor(r() * 7)];
    var generalText = C.TODAY_TEXT.general[Math.min(5, Math.max(1, total))][Math.floor(r() * 2)];
    var oneLine = pick(r, ONE_LINE);

    var html = '<div class="fate-card" id="dailyCard">' +
      '<div class="fc-top"><span class="fc-label">Today\'s Fortune</span><span class="fc-date">' + ds + ' (' + wk + ')</span></div>' +
      '<div class="fc-name">' + title + '</div>' +
      '<div class="fc-line">' + generalText + '</div>' +
      '<div class="fc-row">' +
      '<span class="fc-el">총운 ' + starsEl(total) + '</span>' +
      '<span class="fc-el">재물 ' + starsEl(money) + '</span>' +
      '<span class="fc-el">연애 ' + starsEl(love) + '</span>' +
      '<span class="fc-el">건강 ' + starsEl(health) + '</span>' +
      '<span class="fc-el">일·학업 ' + starsEl(work) + '</span>' +
      '</div>' +
      '<div class="fc-line mt14" style="font-size:13px">🍀 행운의 색 <b>' + color + '</b> · 숫자 <b>' + num + '</b> · 방향 <b>' + dir + '</b> · 시간 <b>' + luckyTime + '</b></div>' +
      '<div class="fc-tags"><span>오늘의 한마디 · ' + oneLine + '</span></div>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Daily</span>' +
      '<button class="btn btn-ghost btn-sm" id="copyDaily" type="button">📋 오늘 운세 복사</button></div></div>';

    html += '<div class="sec mt14"><div class="sec-head"><span class="num">Reading</span><h3>' + (isZodiac ? '띠' : '별자리') + ' 기질과 오늘의 흐름</h3></div>' +
      '<div class="prose"><p>' + base + '</p>' +
      '<p>' + (total >= 4 ? '오늘은 흐름이 좋습니다. 미뤄 둔 제안이나 연락을 오늘 처리하면 성과가 남습니다.' : total === 3 ? '무난하게 흐르는 하루입니다. 작은 정리 하나가 다음 기회를 엽니다.' : '조금 천천히 가는 게 좋은 날입니다. 확인과 여유가 실수를 막습니다.') + '</p>' +
      '<p class="note">' + pick(r, ADVICE) + '</p></div></div>';

    var box = $('#dailyOut');
    box.innerHTML = html;
    if (window.DanbiShare) window.DanbiShare.mount(box, {
      tab: 'daily', eyebrow: '단비 오늘의 운세', tabName: '오늘의 띠·별자리', fallbackTitle: '오늘의 운세',
      head: ['.fate-card .fc-name'], lines: ['.fate-card .fc-line', '.fc-row .fc-el', '.fc-tags span', '.sec .prose p'], maxLines: 6
    });
    $('#copyDaily').addEventListener('click', function () {
      copyText('[단비 오늘의 운세] ' + ds + ' (' + wk + ')\n' + title + '\n총운 ' + total + '/5 · 재물 ' + money + '/5 · 연애 ' + love + '/5 · 건강 ' + health + '/5 · 일·학업 ' + work + '/5\n행운 ' + color + ' · ' + num + ' · ' + dir + ' · ' + luckyTime + '\n' + oneLine + '\n무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/#daily');
    });

    renderYears();
  }

  /* ---- 출생 연도별 블록 ---- */
  function renderYears() {
    var box = $('#dailyYears');
    if (!box) return;
    if (!dailyState.key) { box.innerHTML = ''; return; }
    if (dailyState.mode === 'zodiac') renderZodiacYears(box);
    else renderSignYears(box);
  }

  function renderZodiacYears(box) {
    var zi = SC.ZHI.indexOf(dailyState.key);
    var list = yearsOfBranch(zi).map(function (y) { return yearDailyInfo(y, 'zodiac', dailyState.key); });
    var html = '<div class="sec"><div class="sec-head"><span class="num">Years</span><h3>' + C.ZODIAC[dailyState.key].name + ' 출생 연도별 오늘의 운세</h3><span class="tagline">60갑자 간지 · 천간 오행</span></div>' +
      '<p class="note">같은 띠라도 태어난 해의 간지가 달라 오늘의 결이 다릅니다. 카드를 누르면 그 해에 태어난 분의 흐름을 별점과 함께 자세히 보여 드립니다.</p>' +
      '<div class="dyear-grid">' + list.map(function (d) {
        return '<article class="dyear' + (dailyState.year === d.y ? ' active' : '') + '" data-y="' + d.y + '" role="button" tabindex="0" aria-pressed="' + (dailyState.year === d.y ? 'true' : 'false') + '">' +
          '<div class="dy-top"><span class="dy-y">' + d.y + '년생</span><span class="dy-sub">만 ' + d.age + '세</span></div>' +
          '<div class="dy-gz">' + d.gz.gan + d.gz.zhi + '</div>' +
          '<div class="dy-el">' + d.gz.el + ' 기운 · ' + d.gz.animal + '띠</div>' +
          '<div class="mt8">' + starsEl(d.total) + '</div>' +
          '<p>' + d.text + '</p>' +
          '<div class="kw mt8"><span>' + d.color + '</span><span>' + d.num + '</span><span>' + d.dir + '</span></div>' +
          '</article>';
      }).join('') + '</div>' +
      '<div id="dailyFocus" class="mt14"></div>' +
      '<p class="note mt14">내 출생 연도가 없으면 만 나이 18~80세 사이의 같은 띠 해를 보여 드립니다. 띠는 음력 설 기준이라 1~2월 초 출생은 한 해 앞설 수 있어요.</p></div>';
    box.innerHTML = html;

    var cards = $$('.dyear', box);
    cards.forEach(function (c) {
      function choose() {
        var y = +c.getAttribute('data-y');
        dailyState.year = (dailyState.year === y) ? null : y;
        cards.forEach(function (x) {
          var on = +x.getAttribute('data-y') === dailyState.year;
          x.classList.toggle('active', on);
          x.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        renderFocusBox(list);
      }
      c.addEventListener('click', choose);
      c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(); } });
    });
    renderFocusBox(list);
  }

  function renderFocusBox(list) {
    var f = $('#dailyFocus');
    if (!f) return;
    if (!dailyState.year) {
      f.innerHTML = '<p class="note">카드를 누르면 그 해에 태어난 분의 오늘 흐름을 더 자세히 보여 드립니다.</p>';
      return;
    }
    var d = list.filter(function (x) { return x.y === dailyState.year; })[0];
    if (!d) { f.innerHTML = ''; return; }
    f.innerHTML = '<div class="fate-card">' +
      '<div class="fc-top"><span class="fc-label">My Birth Year</span><span class="fc-date">' + todayStr() + '</span></div>' +
      '<div class="fc-name">' + d.y + '년 ' + d.gz.gan + d.gz.zhi + '생 · 만 ' + d.age + '세</div>' +
      '<div class="fc-line">' + d.text + '</div>' +
      '<div class="fc-row">' +
      '<span class="fc-el">총운 ' + starsEl(d.total) + '</span>' +
      '<span class="fc-el">재물 ' + starsEl(d.money) + '</span>' +
      '<span class="fc-el">연애 ' + starsEl(d.love) + '</span>' +
      '<span class="fc-el">건강 ' + starsEl(d.health) + '</span>' +
      '<span class="fc-el">일 ' + starsEl(d.work) + '</span>' +
      '</div>' +
      '<div class="fc-line mt14" style="font-size:13px">🍀 행운의 색 <b>' + d.color + '</b> · 숫자 <b>' + d.num + '</b> · 방향 <b>' + d.dir + '</b></div>' +
      '<div class="fc-tags"><span>오늘의 한마디 · ' + d.one + '</span></div>' +
      '<div class="prose mt14"><p>' + d.adv + ' ' + d.close + '</p></div>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Daily</span>' +
      '<button class="btn btn-ghost btn-sm" id="copyYear" type="button">📋 연도 운세 복사</button></div></div>';
    bindYearCopy(d, C.ZODIAC[dailyState.key].name);
  }

  function renderSignYears(box) {
    var sign = C.SIGN.filter(function (s) { return s.key === dailyState.key; })[0];
    if (!sign) { box.innerHTML = ''; return; }
    var decades = signDecades(), years = signYears();
    var html = '<div class="sec"><div class="sec-head"><span class="num">Year × Sign</span><h3>' + sign.symbol + ' ' + sign.name + ' · 출생 연도별 오늘의 운세</h3><span class="tagline">60갑자 기운 × 별자리 원소</span></div>' +
      '<p class="note">태어난 해의 간지 기운과 ' + sign.name + '의 ' + sign.el + ' 원소가 만나 오늘의 결이 만들어집니다. 연도대를 누르거나 아래에서 정확한 해를 골라 보세요.</p>' +
      '<div class="chip-grid mt8" id="signYearChips">' + decades.map(function (y) {
        return '<button class="chip" type="button" data-y="' + y + '" aria-pressed="' + (dailyState.year === y ? 'true' : 'false') + '">' + y + '년대</button>';
      }).join('') + '</div>' +
      '<div class="mt14" style="max-width:280px"><span class="label">태어난 연도 직접 선택</span>' +
      '<select id="signYearSel" aria-label="태어난 연도 선택" style="width:100%;margin-top:6px;padding:10px;border-radius:10px;background:rgba(8,11,26,.6);color:var(--ivory);border:1px solid var(--line-2)">' +
      '<option value="">연도를 골라 주세요</option>' +
      years.map(function (y) { var gz = yearGZ(y); return '<option value="' + y + '"' + (dailyState.year === y ? ' selected' : '') + '>' + y + '년 (' + gz.gan + gz.zhi + ')</option>'; }).join('') +
      '</select></div><div id="dailyFocus" class="mt14"></div></div>';
    box.innerHTML = html;

    $$('#signYearChips .chip', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var y = +b.getAttribute('data-y');
        dailyState.year = (dailyState.year === y) ? null : y;
        renderYears();
      });
    });
    var sel = $('#signYearSel');
    if (sel) {
      sel.addEventListener('change', function () {
        dailyState.year = sel.value ? +sel.value : null;
        renderYears();
        if (dailyState.year) {
          var f = $('#dailyFocus');
          if (f && f.scrollIntoView) f.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }
      });
    }
    renderSignFocus(sign);
  }

  function renderSignFocus(sign) {
    var f = $('#dailyFocus');
    if (!f) return;
    if (!dailyState.year) {
      f.innerHTML = '<p class="note">연도를 고르면 오늘의 맞춤 운세가 여기에 나타납니다. 기억나지 않으면 가까운 연도대를 눌러도 좋습니다.</p>';
      return;
    }
    var y = dailyState.year, gz = yearGZ(y), d = yearDailyInfo(y, 'sign', sign.key);
    var syn = (C.SYNERGY[gz.el] && C.SYNERGY[gz.el][sign.el]) ? C.SYNERGY[gz.el][sign.el] : '';
    f.innerHTML = '<div class="fate-card">' +
      '<div class="fc-top"><span class="fc-label">Year × Sign</span><span class="fc-date">' + todayStr() + '</span></div>' +
      '<div class="fc-name">' + y + '년 ' + gz.gan + gz.zhi + '생 · ' + sign.name + '</div>' +
      '<div class="fc-line">' + gz.el + ' 기운 × ' + sign.el + ' 원소의 오늘</div>' +
      '<div class="fc-tags"><span>오늘의 한마디 · ' + d.one + '</span></div>' +
      '<div class="fc-row">' +
      '<span class="fc-el">총운 ' + starsEl(d.total) + '</span>' +
      '<span class="fc-el">재물 ' + starsEl(d.money) + '</span>' +
      '<span class="fc-el">연애 ' + starsEl(d.love) + '</span>' +
      '<span class="fc-el">건강 ' + starsEl(d.health) + '</span>' +
      '<span class="fc-el">일 ' + starsEl(d.work) + '</span>' +
      '</div>' +
      '<div class="fc-line mt14" style="font-size:13px">🍀 행운의 색 <b>' + d.color + '</b> · 숫자 <b>' + d.num + '</b> · 방향 <b>' + d.dir + '</b></div>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Daily</span>' +
      '<button class="btn btn-ghost btn-sm" id="copyYear" type="button">📋 연도 운세 복사</button></div></div>' +
      '<div class="sec mt14"><div class="sec-head"><span class="num">Reading</span><h3>' + gz.el + ' 기운 × ' + sign.el + ' 원소</h3></div>' +
      '<div class="prose"><p>' + syn + '</p>' +
      '<p>' + d.text + '</p>' +
      '<p class="note">' + d.adv + '</p>' +
      '<p class="note">💗 ' + d.close + '</p></div></div>';
    bindYearCopy(d, sign.name);
  }

  /* ================= 4. 궁합 ================= */
  var compatGender = { c1: 'f', c2: 'm' };
  function initCompat() {
    ['c1', 'c2'].forEach(function (pre) {
      fillSelect($('#' + pre + 'y'), 1920, 2030, function (v) { return v + '년'; }, pre === 'c1' ? 1995 : 1996);
      fillSelect($('#' + pre + 'm'), 1, 12, function (v) { return v + '월'; }, 1);
      fillSelect($('#' + pre + 'd'), 1, 31, function (v) { return v + '일'; }, 1);
      var g = $('#' + pre + 'gender');
      $$('button', g).forEach(function (b) {
        b.addEventListener('click', function () {
          compatGender[pre] = b.getAttribute('data-g');
          $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        });
      });
    });
    $('#compatForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var A = { cal: 'solar', y: $('#c1y').value, m: $('#c1m').value, d: $('#c1d').value, hour: -1, gender: compatGender.c1, name: $('#c1name').value };
      var B = { cal: 'solar', y: $('#c2y').value, m: $('#c2m').value, d: $('#c2d').value, hour: -1, gender: compatGender.c2, name: $('#c2name').value };
      var res = SC.compatibility(A, B);
      if (!res.ok) { toast(res.error); return; }
      renderCompat(res);
    });
  }

  function scoreRing(score) {
    var R = 56, C2 = 2 * Math.PI * R;
    var len = C2 * score / 100;
    return '<div class="score-ring"><svg viewBox="0 0 132 132" width="132" height="132">' +
      '<circle cx="66" cy="66" r="' + R + '" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="10"/>' +
      '<circle cx="66" cy="66" r="' + R + '" fill="none" stroke="url(#sg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="' + len + ' ' + (C2 - len) + '"/>' +
      '<defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#F1DEA6"/><stop offset="100%" stop-color="#8B6BD6"/></linearGradient></defs></svg>' +
      '<div><b>' + score + '</b><span>점</span></div></div>';
  }

  function josa(name, type) {
    var s = String(name == null ? '' : name).trim();
    if (!s) return type === 'i' ? '이' : type === 'un' ? '은' : type === 'eul' ? '을' : '';
    var code = s.charCodeAt(s.length - 1);
    var hasJong = (code - 0xAC00) % 28 !== 0;
    if (type === 'i') return hasJong ? '이' : '가';
    if (type === 'un') return hasJong ? '은' : '는';
    if (type === 'eul') return hasJong ? '을' : '를';
    return '';
  }

  var EL_COLOR = { '목': '#4FA971', '화': '#E4594F', '토': '#C9A227', '금': '#9AA7B8', '수': '#4A7FC1' };

  function elCompareHtml(A, B, n1, n2) {
    var fs = ['목', '화', '토', '금', '수'];
    return '<div class="el-table"><div class="el-head"><span></span><span>' + esc(n1) + '</span><span>' + esc(n2) + '</span></div>' +
      fs.map(function (k) {
        var a = A.elements.filter(function (x) { return x.key === k; })[0] || { pct: 0 };
        var b = B.elements.filter(function (x) { return x.key === k; })[0] || { pct: 0 };
        var c = EL_COLOR[k];
        return '<div class="el-row"><span class="el-k"><i style="background:' + c + '"></i>' + k + '</span>' +
          '<span class="el-b"><i style="width:' + Math.min(100, a.pct * 2) + '%;background:' + c + '"></i><b>' + a.pct + '%</b></span>' +
          '<span class="el-b"><i style="width:' + Math.min(100, b.pct * 2) + '%;background:' + c + '"></i><b>' + b.pct + '%</b></span></div>';
      }).join('') + '</div>';
  }

  function renderCompat(res) {
    var A = res.A, B = res.B, D = res.detail;
    var n1 = (A.input.name || '나').trim(), n2 = (B.input.name || '상대').trim();
    var html = '<div class="fate-card">' +
      '<div class="fc-top"><span class="fc-label">Compatibility</span><span class="fc-date">' + todayStr() + '</span></div>' +
      '<div class="score-wrap">' + scoreRing(res.score) +
      '<div style="flex:1;min-width:200px"><div class="fc-name" style="margin-bottom:4px">' + esc(n1) + ' × ' + esc(n2) + '</div>' +
      '<div class="fc-line" style="margin-bottom:10px">' + res.headline + '</div>' +
      '<div class="kw"><span>' + A.yearHanja + ' ' + A.yearAnimal + '띠</span><span>' + B.yearHanja + ' ' + B.yearAnimal + '띠</span>' +
      '<span>' + A.dayEl + ' × ' + B.dayEl + '</span><span>' + esc(n1) + '→' + esc(n2) + ' ' + D.tenGod.aToB.name + '</span></div></div></div>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Match</span><button class="btn btn-ghost btn-sm" id="copyCompat" type="button">📋 복사하기</button></div></div>';

    /* 01 세 가지 축 */
    html += '<div class="sec"><div class="sec-head"><span class="num">01</span><h3>겉궁합 · 속궁합 · 일 호흡</h3></div>' +
      '<div class="tri-grid">' +
      '<div class="tri"><div class="tri-k">겉궁합 · 띠(연지)</div><div class="tri-v">' + D.outer.label + '</div><p>' + D.outer.line + '</p></div>' +
      '<div class="tri"><div class="tri-k">속궁합 · 일지</div><div class="tri-v">' + D.inner.label + '</div><p>' + D.inner.line + '</p></div>' +
      '<div class="tri"><div class="tri-k">사회·일 호흡 · 월지</div><div class="tri-v">' + D.social.label + '</div><p>' + D.social.line + '</p></div>' +
      '</div>' +
      '<p class="note">겉궁합은 처음 만났을 때와 주변에서 보는 모습, 속궁합은 가까이 지낼 때의 생활 리듬, 월지는 같이 일하거나 움직일 때의 템포입니다.</p></div>';

    /* 02 오행 비교 */
    html += '<div class="sec"><div class="sec-head"><span class="num">02</span><h3>오행 상호 보완</h3></div>' +
      elCompareHtml(A, B, n1, n2) +
      '<div class="prose mt14">' + D.elements.lines.map(function (l) { return '<p>' + l + '</p>'; }).join('') + '</div></div>';

    /* 03 4대 점수 */
    html += '<div class="sec"><div class="sec-head"><span class="num">03</span><h3>관계 유형별 4대 궁합</h3></div><div class="sc-list">' +
      D.scores.map(function (s) {
        return '<div class="sc"><div class="sc-head"><span>' + s.icon + ' ' + s.label + '</span><b>' + s.score + '<em>/100</em></b></div>' +
          '<div class="bar"><i style="width:' + s.score + '%"></i></div>' +
          '<ul>' + s.lines.map(function (l) { return '<li>' + l + '</li>'; }).join('') + '</ul></div>';
      }).join('') + '</div></div>';

    /* 04 십성 역할 & 화해법 */
    html += '<div class="sec"><div class="sec-head"><span class="num">04</span><h3>십성으로 본 두 사람의 역할</h3></div>' +
      '<div class="duo"><div class="prose"><h4 style="color:var(--gold-2);font-family:var(--serif)">' + esc(n1) + josa(n1, 'i') + ' 보는 ' + esc(n2) + '</h4>' +
      '<p><b style="color:var(--gold-2)">' + D.tenGod.aToB.name + '</b> — ' + esc(n2) + josa(n2, 'un') + ' ' + esc(n1) + '에게 <b>' + D.tenGod.aToB.role + '</b>입니다.</p>' +
      '<p class="note">' + D.tenGod.aToB.look + '</p></div>' +
      '<div class="prose"><h4 style="color:var(--gold-2);font-family:var(--serif)">' + esc(n2) + josa(n2, 'i') + ' 보는 ' + esc(n1) + '</h4>' +
      '<p><b style="color:var(--gold-2)">' + D.tenGod.bToA.name + '</b> — ' + esc(n1) + josa(n1, 'un') + ' ' + esc(n2) + '에게 <b>' + D.tenGod.bToA.role + '</b>입니다.</p>' +
      '<p class="note">' + D.tenGod.bToA.look + '</p></div></div>' +
      '<h4 style="color:var(--gold-2);font-family:var(--serif);margin:18px 0 6px">⚡ 갈등 포인트</h4><div class="prose"><ul>' +
      D.conflict.points.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ul></div>' +
      '<h4 style="color:var(--gold-2);font-family:var(--serif);margin:18px 0 6px">🤝 다툴 때 풀리는 화해법</h4><div class="prose"><ol>' +
      D.conflict.fixes.map(function (p) { return '<li>' + p + '</li>'; }).join('') + '</ol></div></div>';

    /* 05 강점·주의 */
    html += '<div class="sec"><div class="sec-head"><span class="num">05</span><h3>이 관계의 강점과 조심할 점</h3></div>' +
      '<div class="duo"><div class="prose"><h4 style="color:#8FD9BB;font-family:var(--serif)">잘 맞는 점</h4><ul>' +
      res.good.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div>' +
      '<div class="prose"><h4 style="color:#F0A79F;font-family:var(--serif)">주의할 점</h4><ul>' +
      res.care.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ul></div></div></div>';

    /* 06 합운 흐름 + 조언 */
    html += '<div class="sec"><div class="sec-head"><span class="num">06</span><h3>2026 병오년 · 2027 정미년 합운</h3></div>' +
      D.years.map(function (y) {
        return '<div class="yr-block"><h4 style="color:var(--gold-2);font-family:var(--serif);margin:0 0 6px">' + y.label + '</h4>' +
          '<p><b style="color:var(--ivory)">' + esc(n1) + '</b> · ' + y.a.label + ' — ' + y.a.text + '</p>' +
          '<p><b style="color:var(--ivory)">' + esc(n2) + '</b> · ' + y.b.label + ' — ' + y.b.text + '</p>' +
          '<p class="note">' + y.joint + '</p></div>';
      }).join('') +
      '<h4 style="color:var(--gold-2);font-family:var(--serif);margin:18px 0 6px">🍀 핵심 조언 3가지</h4><div class="prose"><ol>' +
      D.advice.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ol></div></div>';

    /* 07 각자의 기질 */
    html += '<div class="sec"><div class="sec-head"><span class="num">07</span><h3>각자의 기질</h3></div>' +
      '<div class="duo"><div class="prose"><h4 style="color:var(--gold-2);font-family:var(--serif)">' + esc(n1) + '</h4><p>' + C.DAY_MASTER[A.dayGanHan].nature + '</p></div>' +
      '<div class="prose"><h4 style="color:var(--gold-2);font-family:var(--serif)">' + esc(n2) + '</h4><p>' + C.DAY_MASTER[B.dayGanHan].nature + '</p></div></div></div>';

    var out = $('#compatOut');
    out.innerHTML = html; out.hidden = false;
    if (window.DanbiShare) window.DanbiShare.mount(out, {
      tab: 'compat', eyebrow: '단비 궁합 리포트', tabName: '사주 궁합', fallbackTitle: '궁합 리포트',
      head: ['.fate-card .fc-name'], lines: ['.fate-card .fc-line', '.stat .v', '.rp-block p'], maxLines: 7
    });
    $('#copyCompat').addEventListener('click', function () {
      var lines = ['[단비 궁합] ' + n1 + ' × ' + n2 + ' · ' + res.score + '점', res.headline, ''];
      lines.push('— 세 가지 축 —');
      lines.push('겉궁합(띠): ' + D.outer.label + ' / 속궁합(일지): ' + D.inner.label + ' / 일 호흡(월지): ' + D.social.label);
      lines.push('');
      lines.push('— 오행 보완 —');
      D.elements.lines.forEach(function (l) { lines.push('· ' + l); });
      lines.push('');
      lines.push('— 4대 궁합 —');
      D.scores.forEach(function (s) {
        lines.push('· ' + s.label + ' ' + s.score + '점');
        s.lines.forEach(function (l) { lines.push('  ' + l); });
      });
      lines.push('');
      lines.push('— 십성 —');
      lines.push(n1 + '→' + n2 + ': ' + D.tenGod.aToB.name + ' · ' + D.tenGod.aToB.role);
      lines.push(n2 + '→' + n1 + ': ' + D.tenGod.bToA.name + ' · ' + D.tenGod.bToA.role);
      lines.push('화해법: ' + D.conflict.fixes.join(' / '));
      lines.push('');
      lines.push('— 합운 —');
      D.years.forEach(function (y) {
        lines.push(y.label + ' · ' + n1 + ': ' + y.a.god + ' / ' + n2 + ': ' + y.b.god);
      });
      lines.push('');
      lines.push('— 조언 —');
      D.advice.forEach(function (a) { lines.push('· ' + a); });
      lines.push('', '무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/#compat');
      copyText(lines.join('\n'));
    });
    out.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* ================= 5. 손금·관상 ================= */
  var physState = {};
  var TYPE_TO_TRAIT = { hand: 'money', face: 'shape', ear: 'size', foot: 'toe' };

  function initPhysio() {
    var wrap = $('#physioParts');
    wrap.innerHTML = PH.PARTS.map(function (part) {
      physState[part.key] = { mode: 'draw', sel: {}, photo: null, side: part.sides ? part.sides[1].id : null };
      return '<section class="part-card" id="part-' + part.key + '">' +
        '<button class="part-head" type="button" data-part="' + part.key + '" aria-expanded="false">' +
        '<span class="ic">' + part.icon + '</span>' +
        '<span class="tt"><h3>' + part.title + '</h3><div class="sub">' + part.sub + '</div></span>' +
        '<span class="st" id="st-' + part.key + '">대기</span><span class="chev">⌄</span></button>' +
        '<div class="part-body">' +
        '<p class="note">' + part.intro + '</p>' +
        (part.sides ? '<div class="side-row"><span class="side-ttl">🖐️ 어느 손으로 볼까요?</span><div class="seg" id="side-' + part.key + '">' +
          part.sides.map(function (s, si) {
            return '<button type="button" data-side="' + s.id + '" aria-pressed="' + (si === 1 ? 'true' : 'false') + '">' + s.label + ' · ' + s.sub + '</button>';
          }).join('') + '</div></div>' : '') +
        '<div class="modes"><div class="seg" id="mode-' + part.key + '">' +
        '<button type="button" data-mode="draw" aria-pressed="true">그림 보고 고르기</button>' +
        '<button type="button" data-mode="photo" aria-pressed="false">사진으로 분석</button></div></div>' +
        '<div id="draw-' + part.key + '">' + part.traits.map(function (tr) {
          return '<div class="trait"><div class="trait-head"><b>' + tr.name + '</b><span>' + tr.hint + '</span></div>' +
            '<div class="opt-grid" data-trait="' + tr.key + '" data-part="' + part.key + '">' +
            tr.options.map(function (o) {
              return '<button type="button" class="opt" data-opt="' + o.id + '" aria-pressed="false">' + o.svg + '<span>' + o.label + '</span></button>';
            }).join('') + '</div></div>';
        }).join('') + '</div>' +
        '<div id="photo-' + part.key + '" hidden>' +
        '<div class="lock-badge">🔒 사진은 서버로 전송·저장되지 않고 내 기기 안에서만 분석됩니다</div>' +
        '<div class="drop" data-drop="' + part.key + '" role="button" tabindex="0">' +
        '<strong>사진 올리기 · 탭해서 선택</strong><span>' + photoHint(part.key) + '</span></div>' +
        '<input type="file" accept="image/*" id="file-' + part.key + '" hidden>' +
        '<div class="photo-preview" id="prev-' + part.key + '"></div>' +
        '<div id="photoOut-' + part.key + '"></div>' +
        '</div>' +
        '<div class="part-read" id="read-' + part.key + '"></div>' +
        '</div></section>';
    }).join('');

    $$('.part-head', wrap).forEach(function (h) {
      h.addEventListener('click', function () {
        var card = h.parentNode;
        card.classList.toggle('open');
        h.setAttribute('aria-expanded', card.classList.contains('open') ? 'true' : 'false');
      });
    });
    $$('.opt', wrap).forEach(function (btn) {
      btn.addEventListener('click', function () {
        var grid = btn.parentNode, partKey = grid.getAttribute('data-part'), traitKey = grid.getAttribute('data-trait');
        $$('.opt', grid).forEach(function (x) { x.setAttribute('aria-pressed', x === btn ? 'true' : 'false'); });
        physState[partKey].sel[traitKey] = btn.getAttribute('data-opt');
        updatePart(partKey);
      });
    });
    $$('[id^="side-"]', wrap).forEach(function (seg) {
      var partKey = seg.id.replace('side-', '');
      $$('button', seg).forEach(function (b) {
        b.addEventListener('click', function () {
          physState[partKey].side = b.getAttribute('data-side');
          $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          updatePart(partKey);
        });
      });
    });
    PH.PARTS.forEach(function (part) {
      $$('#mode-' + part.key + ' button').forEach(function (b) {
        b.addEventListener('click', function () {
          physState[part.key].mode = b.getAttribute('data-mode');
          $$('#mode-' + part.key + ' button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
          $('#draw-' + part.key).hidden = physState[part.key].mode !== 'draw';
          $('#photo-' + part.key).hidden = physState[part.key].mode !== 'photo';
        });
      });
      var drop = $('[data-drop="' + part.key + '"]');
      var input = $('#file-' + part.key);
      drop.addEventListener('click', function () { input.click(); });
      drop.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
      ['dragenter', 'dragover'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('drag'); }); });
      ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('drag'); }); });
      drop.addEventListener('drop', function (e) { if (e.dataTransfer.files && e.dataTransfer.files[0]) handlePhoto(part.key, e.dataTransfer.files[0]); });
      input.addEventListener('change', function () { if (input.files && input.files[0]) handlePhoto(part.key, input.files[0]); });
    });
  }

  function photoHint(k) {
    return { hand: '손바닥을 펴고 손금이 잘 보이게, 단색 배경에서', face: '정면 얼굴, 머리카락을 넘기고 단색 배경에서', ear: '귀 옆면을 가까이, 단색 배경에서', foot: '발바닥 또는 발등을 위에서, 발가락까지 나오게' }[k] || '';
  }

  function handlePhoto(partKey, file) {
    if (!file.type || file.type.indexOf('image') !== 0) { toast('이미지 파일만 올릴 수 있어요.'); return; }
    if (file.size > 12 * 1024 * 1024) { toast('12MB 이하 사진으로 올려 주세요.'); return; }
    PH.loadImageFile(file).then(function (img) {
      var res = PH.analyzeImage(img, partKey);
      var st = physState[partKey];
      st.photo = { url: (img.src || '').slice(0, 0) };
      $('#prev-' + partKey).innerHTML = '<img alt="업로드한 사진 미리보기" src="' + img.src + '">' +
        '<button class="btn btn-ghost btn-sm" type="button" data-clear="' + partKey + '">사진 지우기(초기화)</button>';
      var clearBtn = $('[data-clear="' + partKey + '"]');
      if (clearBtn) clearBtn.addEventListener('click', function () { resetPhoto(partKey); });

      var part = PH.PARTS.filter(function (p) { return p.key === partKey; })[0];
      if (!res.ok) {
        $('#photoOut-' + partKey).innerHTML = '<p class="note mt8">' + res.reason + '</p>' +
          '<button class="btn btn-ghost btn-sm mt8" type="button" data-fallback="' + partKey + '">그림으로 직접 고르기</button>';
        bindFallback(partKey);
        return;
      }
      var filled = [];
      Object.keys(res.traits || {}).forEach(function (k) {
        var tr = part.traits.filter(function (t) { return t.key === k; })[0];
        if (!tr) return;
        var op = tr.options.filter(function (o) { return o.id === res.traits[k]; })[0];
        if (!op) return;
        st.sel[k] = op.id;
        filled.push({ name: tr.name, label: op.label });
      });
      if (!filled.length) {
        $('#photoOut-' + partKey).innerHTML = '<p class="note mt8">사진에서 항목을 읽지 못했어요. 그림으로 직접 골라 주세요.</p>' +
          '<button class="btn btn-ghost btn-sm mt8" type="button" data-fallback="' + partKey + '">그림으로 직접 고르기</button>';
        bindFallback(partKey);
        return;
      }

      $('#photoOut-' + partKey).innerHTML =
        '<div class="result-badge">📷 사진에서 읽은 결과 · ' + filled.length + '개 항목 · 신뢰도 ' + res.confidence + '</div>' +
        '<div class="metrics">' + res.metrics.map(function (m) { return '<span>' + m.k + ' <b style="color:var(--gold-2)">' + m.v + '</b></span>'; }).join('') + '</div>' +
        '<ul class="photo-list">' + filled.map(function (f) {
          return '<li>' + f.name + ' → <b style="color:var(--gold-2)">' + f.label + '</b></li>';
        }).join('') + '</ul>' +
        '<p class="note">사진 한 장에서 ' + filled.length + '개 항목을 한 번에 판정했습니다. 결과가 내 모양과 살짝 다르면 직접 수정할 수 있어요.</p>' +
        '<button class="btn btn-ghost btn-sm mt8" type="button" data-fallback="' + partKey + '">이 분석이 내 모양과 살짝 다르면 직접 수정하기</button>';
      bindFallback(partKey);
      syncOpts(part);
      updatePart(partKey);
    }).catch(function (err) {
      toast(err && err.message ? err.message : '사진을 분석하지 못했어요.');
    });
  }

  function bindFallback(partKey) {
    var b = $('[data-fallback="' + partKey + '"]');
    if (!b) return;
    b.addEventListener('click', function () {
      physState[partKey].mode = 'draw';
      $$('#mode-' + partKey + ' button').forEach(function (x) { x.setAttribute('aria-pressed', x.getAttribute('data-mode') === 'draw' ? 'true' : 'false'); });
      $('#draw-' + partKey).hidden = false;
      $('#photo-' + partKey).hidden = true;
      toast('아래 그림에서 내 모양을 다시 골라 주세요.');
      $('#draw-' + partKey).scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  function resetPhoto(partKey) {
    physState[partKey].photo = null;
    $('#prev-' + partKey).innerHTML = '';
    $('#photoOut-' + partKey).innerHTML = '';
    $('#file-' + partKey).value = '';
    toast('사진을 지웠어요. 기기에도 남지 않습니다.');
  }

  function syncOpts(part) {
    var st = physState[part.key];
    $$('#part-' + part.key + ' .opt').forEach(function (btn) {
      var grid = btn.parentNode, traitKey = grid.getAttribute('data-trait');
      btn.setAttribute('aria-pressed', st.sel[traitKey] === btn.getAttribute('data-opt') ? 'true' : 'false');
    });
  }

  function updatePart(partKey) {
    var part = PH.PARTS.filter(function (p) { return p.key === partKey; })[0];
    var st = physState[partKey];
    var picked = part.traits.filter(function (t) { return st.sel[t.key]; });
    var readEl = $('#read-' + partKey), stEl = $('#st-' + partKey);

    if (!picked.length) {
      readEl.innerHTML = '';
      stEl.textContent = '대기';
      renderPhysSummary();
      return;
    }
    var summary = part.summary(st.sel, st.side);
    var html = '';
    if (part.sides && st.side) html += sideNote(part, st.side);
    html += '<h4>' + summary.headline + '</h4>';
    html += '<ul>' + picked.map(function (t) {
      var o = t.options.filter(function (x) { return x.id === st.sel[t.key]; })[0];
      return '<li><b style="color:var(--ivory)">' + t.name + ' · ' + o.label + '</b> — ' + o.read + '</li>';
    }).join('') + '</ul>';
    if (summary.blocks) {
      html += '<div class="rp-blocks">' + summary.blocks.map(function (b) {
        return '<div class="rp-block"><b>' + b.label + '</b><p>' + b.text + '</p>' +
          (b.ev ? '<span class="ev">' + b.ev + '</span>' : '') + '</div>';
      }).join('') + '</div>';
    }
    html += '<span class="tagline">' + (summary.tags || []).join(' ') + '</span>';
    if (picked.length < part.traits.length) html += '<p class="note mt8">나머지 ' + (part.traits.length - picked.length) + '가지를 고르면 풀이가 더 정확해집니다.</p>';
    readEl.innerHTML = html;
    stEl.textContent = picked.length + '/' + part.traits.length + ' 완료';
    renderPhysSummary();
  }

  function sideNote(part, side) {
    var s = part.sides.filter(function (x) { return x.id === side; })[0] || part.sides[0];
    var txt = side === 'left'
      ? '왼손은 태어날 때 받은 그릇을 봅니다. 타고난 기질과 초년운이 더 그대로 드러납니다.'
      : '오른손은 지금 만들어 가는 흐름을 봅니다. 노력과 선택이 쌓여 선이 진해집니다.';
    return '<p class="side-note">🖐️ ' + s.label + ' (' + s.sub + ') 기준 — ' + txt + '</p>';
  }

  function renderPhysSummary() {
    var done = [], tags = [], handD = null;
    PH.PARTS.forEach(function (p) {
      var st = physState[p.key];
      var picked = p.traits.filter(function (t) { return st.sel[t.key]; });
      if (!picked.length) return;
      var s = p.summary(st.sel, st.side);
      var item = { part: p, headline: s.headline, count: picked.length, summary: s, side: st.side };
      done.push(item);
      if (p.key === 'hand') handD = item;
      tags = tags.concat(s.tags || []);
    });
    var box = $('#physioSummary');
    if (done.length < 1) { box.innerHTML = ''; return; }
    tags = tags.filter(function (t, i, a) { return a.indexOf(t) === i; }).slice(0, 6);

    var handBlocks = '';
    if (handD && handD.summary.blocks) {
      var allB = handD.summary.blocks;
      var areaB = allB.slice(0, Math.max(0, allB.length - 2));
      var tailB = allB.slice(-2);
      handBlocks = '<div class="rp-mini">' + areaB.map(function (b) { return '<span>' + b.label + '</span>'; }).join('') + '</div>' +
        '<div class="rp-blocks">' + tailB.map(function (b) {
          return '<div class="rp-block"><b>' + b.label + '</b><p>' + b.text + '</p></div>';
        }).join('') + '</div>';
    }

    var html = '<div class="sec mt20"><div class="sec-head"><span class="num">Total</span><h3>종합 형상 리포트</h3><span class="tagline">' + done.length + '개 부위 분석</span></div>' +
      '<div class="prose"><ul>' + done.map(function (d2) {
        return '<li><b style="color:var(--gold-2)">' + d2.part.icon + ' ' + d2.part.title + '</b> — ' + d2.headline +
          (d2.part.sides && d2.side ? ' <span class="note">(' + (d2.side === 'left' ? '왼손' : '오른손') + ' 기준)</span>' : '') + '</li>';
      }).join('') + '</ul>' +
      (handBlocks ? '<h4 style="color:var(--gold-2);font-family:var(--serif);margin:14px 0 6px">손금으로 본 5대 운세</h4>' + handBlocks : '') +
      '<p class="mt14">' + totalPhysLine(done) + '</p>' +
      '<div class="kw">' + tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
      '<p class="note mt8">사진 분석은 조도와 각도에 따라 오차가 있습니다. 결과가 다르면 "직접 수정"으로 보완해 주세요.</p></div>' +
      '<div class="fc-foot"><span class="fc-brand">Danbi Lab · Physiognomy</span><button class="btn btn-ghost btn-sm" id="copyPhys" type="button">📋 종합 리포트 복사</button></div></div>';
    box.innerHTML = html;
    if (window.DanbiShare) window.DanbiShare.mount(box, {
      tab: 'physio', eyebrow: '단비 손금·관상 리포트', tabName: '손금·관상', fallbackTitle: '손금·관상 종합 리포트',
      head: ['.sec-head h3'], lines: ['.prose li', '.prose p', '.kw span'], maxLines: 7
    });
    $('#copyPhys').addEventListener('click', function () {
      var lines = ['[단비 손금·관상 종합] ' + todayStr(), ''];
      done.forEach(function (d2) {
        lines.push(d2.part.icon + ' ' + d2.part.title + (d2.part.sides && d2.side ? ' (' + (d2.side === 'left' ? '왼손' : '오른손') + ' 기준)' : '') + ' — ' + d2.headline);
        if (d2.summary && d2.summary.blocks) {
          d2.summary.blocks.forEach(function (b) {
            lines.push('  · ' + b.label + ': ' + b.text + (b.ev ? ' [' + b.ev + ']' : ''));
          });
        }
      });
      lines.push('', tags.join(' '), '무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/#physio');
      copyText(lines.join('\n'));
    });
  }

  function totalPhysLine(done) {
    var keys = done.map(function (d2) { return d2.part.key; });
    var has = function (k) { return keys.indexOf(k) >= 0; };
    if (done.length === 1) {
      if (has('hand')) return '손 하나로도 다섯 영역을 다 봤습니다. 손금은 정해진 운명이 아니라 지금의 습관이 새겨진 지도라, 오늘 하나를 바꾸면 선이 따라 바뀝니다. 얼굴·귀·발까지 올리면 부위끼리 맞춰 보는 종합 리포트가 더 깊어집니다.';
      return '한 부위만으로도 충분히 읽었습니다. 다른 부위까지 보태면 같은 결을 두 번 확인하는 셈이라 해석이 단단해집니다.';
    }
    if (has('hand') && has('face')) return '손과 얼굴이 함께 말하는 것은 "겉으로 드러나는 인상과 실제 성향이 크게 다르지 않다"는 점입니다. 사람을 대할 때 첫인상과 진심이 일치하니, 굳이 꾸미지 않아도 신뢰가 쌓입니다.';
    if (has('hand') && has('foot')) return '손은 하는 일을, 발은 가는 길을 봅니다. 두 부위를 함께 보면 계획과 실행의 간격이 좁은 편입니다. 생각한 것을 비교적 빨리 행동으로 옮기는 사람입니다.';
    if (has('face') && has('ear')) return '관상과 귀상이 함께 좋은 흐름을 보입니다. 사람을 끌어들이는 인상과 소식을 듣는 감각이 맞물려, 인간관계에서 정보와 기회가 자연스럽게 들어옵니다.';
    return '여러 부위가 같은 방향을 가리킵니다. 타고난 기질이 한쪽으로 치우치지 않고 고르게 자리 잡은 편이라, 어떤 환경에서도 자기 자리를 찾는 힘이 있습니다.';
  }

  /* ================= 6. 세계 점술 ================= */
  var runeState = { spread: 1, picked: [], deck: [] };

  function initWorld() {
    /* rune */
    $$('#runeSpread button').forEach(function (b) {
      b.addEventListener('click', function () {
        runeState.spread = +b.getAttribute('data-spread');
        $$('#runeSpread button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        resetRunes();
      });
    });
    $('#runeReset').addEventListener('click', resetRunes);
    resetRunes();

    /* aura */
    $('#auraBtn').addEventListener('click', showAura);

    /* crystal */
    var crystal = $('#crystal');
    crystal.addEventListener('click', askCrystal);
    crystal.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); askCrystal(); } });
    $('#crystalBtn').addEventListener('click', askCrystal);
    initCrystalQuestions();

    /* iching */
    $('#ichingBtn').addEventListener('click', tossIChing);
    drawHex([]);

    /* numerology */
    initNumero();
  }

  function initNumero() {
    if (!$('#nmy')) return;
    fillSelect($('#nmy'), 1920, 2030, function (v) { return v + '년'; }, 1979);
    fillSelect($('#nmm'), 1, 12, function (v) { return v + '월'; }, 1);
    fillSelect($('#nmd'), 1, 31, function (v) { return v + '일'; }, 24);
    $('#numBtn').addEventListener('click', function () {
      var y = +$('#nmy').value, m = +$('#nmm').value, d = +$('#nmd').value;
      var r = W.numeroReading(y, m, d);
      $('#numOut').innerHTML =
        '<div class="fate-card mt14"><div class="fc-top"><span class="fc-label">Life Path ' + r.number + '</span><span class="fc-date">' + y + '.' + pad(m) + '.' + pad(d) + '</span></div>' +
        '<div class="row-between"><div><div class="eyebrow" style="margin:0 0 4px">Life Path Number</div><h3 style="font-size:21px;color:var(--gold-2);font-family:var(--serif)">' + r.title + '</h3></div>' +
        (r.master ? '<span class="badge gold">마스터 넘버</span>' : '<span class="badge">' + r.steps.join(' → ') + '</span>') + '</div>' +
        '<div class="kw mt8">' + r.kw.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div>' +
        '<div class="prose mt14"><p>' + r.text + '</p></div></div>' +
        '<div class="rp-blocks">' +
        '<div class="rp-block"><b>일·직업</b><p>' + r.work + '</p></div>' +
        '<div class="rp-block"><b>재물</b><p>' + r.money + '</p></div>' +
        '<div class="rp-block"><b>연애·관계</b><p>' + r.love + '</p></div>' +
        '<div class="rp-block"><b>' + r.year + '년 · 올해의 개인 수 ' + r.personalYear + ' — ' + r.pyTitle + '</b><p>' + r.pyText + ' ' + r.pyMoney + '</p></div>' +
        '</div>';
      if (window.DanbiShare) window.DanbiShare.mount($('#numOut'), {
        tab: 'world', eyebrow: '단비 세계 점술', tabName: '수비학', fallbackTitle: '라이프 패스 리포트',
        head: ['.fate-card h3'], lines: ['.fate-card .prose p', '.fate-card .kw span', '.rp-block p'], maxLines: 6
      });
      $('#numOut').scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function resetRunes() {
    runeState.deck = shuffle(W.RUNES);
    runeState.picked = [];
    runeState.entry = [];
    var deck = $('#runeDeck');
    deck.innerHTML = W.RUNES.map(function (r, i) {
      return '<button class="stone" data-i="' + i + '" aria-label="룬 돌 ' + (i + 1) + '">✦</button>';
    }).join('');
    $$('.stone', deck).forEach(function (b) {
      b.addEventListener('click', function () { pickRune(+b.getAttribute('data-i'), b); });
    });
    $('#runeOut').innerHTML = '';
  }

  function pickRune(i, btn) {
    btn.classList.add('drawn');
    var rune = runeState.deck[i];
    var reversed = Math.random() < 0.3;
    btn.textContent = rune.s;
    if (reversed) btn.style.transform = 'rotate(180deg)';
    runeState.entry.push({ rune: rune, reversed: reversed });
    if (runeState.entry.length >= runeState.spread) {
      var pos = runeState.entry.length === 3 ? ['과거', '현재', '미래'] : ['오늘의 메시지'];
      var html = runeState.entry.map(function (e, idx) {
        var d = W.runeDeep(e.rune, e.reversed);
        return '<article class="rune-card"><div class="sym">' + e.rune.s + '</div>' +
          '<h4>' + e.rune.ko + ' · ' + e.rune.name + '</h4>' +
          '<div class="sub">' + pos[idx] + ' · ' + (e.reversed ? '메르크스타베(역)' : '정방향') + '</div>' +
          '<div class="kw">' + e.rune.kw.map(function (k) { return '<span>' + k + '</span>'; }).join('') + '</div>' +
          '<p>' + (e.reversed ? e.rune.rev : e.rune.up) + '</p>' +
          '<div class="rp-blocks">' +
          '<div class="rp-block"><b>💼 일·사업</b><p>' + d.work + '</p></div>' +
          '<div class="rp-block"><b>💰 재물</b><p>' + d.money + '</p></div>' +
          '<div class="rp-block"><b>💗 연애·관계</b><p>' + d.love + '</p></div>' +
          '<div class="rp-block act"><b>🌿 오늘의 실천</b><p>' + d.act + '</p></div>' +
          '</div></article>';
      }).join('');
      var sum = '<div class="rune-sum"><b>3장 종합 메시지</b><p>' + W.runeSpreadSummary(runeState.entry) + '</p></div>';
      $('#runeOut').className = 'rune-result' + (runeState.entry.length === 3 ? ' three' : '');
      $('#runeOut').innerHTML = html + sum + '<p class="note">룬은 정답을 주지 않고, 지금 필요한 태도를 비춥니다. 마음에 남는 한 구절만 가져가세요.</p>';
      if (window.DanbiShare) window.DanbiShare.mount($('#runeOut'), {
        tab: 'world', eyebrow: '단비 세계 점술', tabName: '북유럽 룬', fallbackTitle: '룬 리딩',
        head: ['.rune-card h4'], lines: ['.rune-card p', '.rune-card .kw span', '.rune-sum p'], maxLines: 6
      });
    }
  }

  function showAura() {
    var a = W.AURA[Math.floor(Math.random() * W.AURA.length)];
    var d = W.auraDeep(a);
    var orb = $('#auraOrb');
    orb.style.background = 'radial-gradient(circle at 36% 32%, rgba(255,255,255,.75), ' + a.hex + ' 46%, rgba(10,12,30,.9) 100%)';
    orb.style.setProperty('--glow', a.hex + 'aa');
    $('#auraName').innerHTML = '<b style="color:var(--gold-2);font-size:16px;font-family:var(--serif)">' + a.color + '</b> <span class="note">· ' + a.kw.join(' / ') + '</span>';
    $('#auraOut').innerHTML = '<p>' + a.msg + '</p>' +
      '<div class="rp-blocks">' +
      '<div class="rp-block"><b>오늘의 에너지 상태</b><p>' + d.energy + '</p></div>' +
      '<div class="rp-block"><b>일·대인운</b><p>' + d.work + '</p></div>' +
      '<div class="rp-block"><b>재물·컨디션</b><p>' + d.money + '</p></div>' +
      '<div class="rp-block"><b>피해야 할 점</b><p>' + d.avoid + '</p></div>' +
      '<div class="rp-block act"><b>어울리는 행동·아이템</b><p>' + d.item + '</p></div>' +
      '</div>' +
      '<p class="note">오늘의 징조 · ' + a.sign + '</p>';
    if (window.DanbiShare) window.DanbiShare.mount($('#auraOut'), {
      tab: 'world', eyebrow: '단비 세계 점술', tabName: '오라 컬러', fallbackTitle: '오늘의 오라',
      head: ['#auraName b'], lines: ['.rp-block p', '.rp-block b'], maxLines: 6
    });
  }

  var crystalState = { q: null };

  function initCrystalQuestions() {
    var box = $('#crystalQ');
    if (!box || !IX) return;
    box.innerHTML = IX.crystalQuestions.map(function (q) {
      return '<button class="chip" type="button" data-cq="' + q.key + '" aria-pressed="false">' + q.emoji + ' ' + q.text + '</button>';
    }).join('');
    $$('.chip', box).forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-cq');
        crystalState.q = crystalState.q === k ? null : k;
        $$('.chip', box).forEach(function (x) {
          x.setAttribute('aria-pressed', crystalState.q === x.getAttribute('data-cq') ? 'true' : 'false');
        });
      });
    });
  }

  function askCrystal() {
    var c = $('#crystal');
    c.classList.add('glow');
    setTimeout(function () { c.classList.remove('glow'); }, 1200);
    var roll = Math.random();
    var key = roll < 0.45 ? 'yes' : roll < 0.75 ? 'no' : 'maybe';
    var msg = W.CRYSTAL_YESNO[key][Math.floor(Math.random() * 3)];
    var omen = W.CRYSTAL_OMEN[Math.floor(Math.random() * W.CRYSTAL_OMEN.length)];
    var time = W.CRYSTAL_TIME[Math.floor(Math.random() * W.CRYSTAL_TIME.length)];
    var label = key === 'yes' ? 'YES' : key === 'no' ? 'NO' : 'MAYBE';
    var qHtml = (crystalState.q && IX) ? IX.crystalAnswer(crystalState.q, key) : '';
    var det = W.crystalReading(crystalState.q || 'direction', key);
    var head = '<p><b style="color:var(--gold-2);font-family:var(--serif);font-size:16px;letter-spacing:.08em">' + label + '</b></p>';
    var body = qHtml || ('<p>' + msg + '</p>');
    $('#crystalOut').innerHTML = head + body +
      '<div class="rp-blocks">' +
      '<div class="rp-block"><b>왜 이런 흐름인가</b><p>' + det.why + '</p></div>' +
      '<div class="rp-block"><b>타이밍 · 주의점</b><p>때는 <b style="color:var(--gold-2)">' + det.when + '</b>입니다. ' + det.warning + '</p></div>' +
      '<div class="rp-block"><b>행운의 징조</b><p>' + omen + ' ' + det.sign + '</p></div>' +
      '<div class="rp-block act"><b>오늘의 행동 팁</b><p>' + det.action + ' (행운의 시간 ' + time + ')</p></div>' +
      '</div>';
    if (window.DanbiShare) window.DanbiShare.mount($('#crystalOut'), {
      tab: 'world', eyebrow: '단비 세계 점술', tabName: '수정구', fallbackTitle: '수정구의 답',
      head: ['.rp-block b'], lines: ['.rp-block p'], maxLines: 5
    });
  }

  var hexLines = [];
  function drawHex(lines) {
    var box = $('#hexLines');
    var html = '';
    for (var i = 0; i < 6; i++) {
      var v = lines[i];
      var cls = v === undefined ? '' : (v ? '' : ' yin');
      html += '<div class="hex-line' + cls + '" style="' + (v === undefined ? 'opacity:.16' : '') + '"></div>';
    }
    box.innerHTML = html;
    $('#ichingStep').textContent = lines.length + ' / 6 효';
  }

  function tossIChing() {
    var btn = $('#ichingBtn');
    btn.disabled = true;
    hexLines = [];
    var step = 0;
    function one() {
      var coins = [0, 1, 2].map(function (i) {
        var head = Math.random() < 0.5;
        var el = $('#coin' + i);
        el.classList.add('flip');
        setTimeout(function () { el.classList.remove('flip'); }, 520);
        el.textContent = head ? '●' : '○';
        return head ? 3 : 2;
      });
      var sum = coins[0] + coins[1] + coins[2];
      var yang = sum % 2 === 1;
      hexLines.push(yang);
      drawHex(hexLines);
      step++;
      if (step < 6) setTimeout(one, 420);
      else setTimeout(function () { showHex(); btn.disabled = false; }, 460);
    }
    one();
  }

  function showHex() {
    var lower = W.trigramFromBits(hexLines.slice(0, 3));
    var upper = W.trigramFromBits(hexLines.slice(3, 6));
    var h = W.hexagram(upper, lower);
    var R = W.hexReading(h);
    var lines = hexLines.map(function (y, i) { return (i + 1) + '효 ' + (y ? '양(─)' : '음(─ ─)'); }).reverse().join(' · ');
    $('#ichingOut').innerHTML = '<section class="sec"><div class="sec-head"><span class="num">Hexagram ' + h.no + '</span><h3>' + h.name + '괘 · ' + h.hanja + '</h3>' +
      '<span class="tagline">' + h.upper.sym + ' 위 · ' + h.lower.sym + ' 아래</span></div>' +
      '<div class="prose"><p><b style="color:var(--gold-2);font-size:14.5px">' + R.overview + '</b></p>' +
      '<p class="note">' + R.pair + '</p>' +
      '<div class="rp-blocks">' +
      '<div class="rp-block"><b>전체 괘 풀이</b><p>' + h.verdict + '</p></div>' +
      '<div class="rp-block"><b>💼 일·사업운</b><p>' + R.work + '</p></div>' +
      '<div class="rp-block"><b>💰 재물운</b><p>' + R.money + '</p></div>' +
      '<div class="rp-block"><b>💗 인연·대인운</b><p>' + R.love + '</p></div>' +
      '<div class="rp-block"><b>🧭 지금 시기의 태도</b><p>' + R.attitude + '</p></div>' +
      '<div class="rp-block act"><b>✨ 변화 포인트</b><p>' + R.change + '</p></div>' +
      '</div>' +
      '<p class="note">' + lines + '</p>' +
      '<p class="note">괘는 결말이 아니라 지금의 방향을 비추는 거울입니다. 오늘 태도 하나만 바꾸면 흐름은 충분히 좋아집니다.</p></div></section>';
    if (window.DanbiShare) window.DanbiShare.mount($('#ichingOut'), {
      tab: 'world', eyebrow: '단비 세계 점술', tabName: '주역 64괘', fallbackTitle: '주역 괘 풀이',
      head: ['.sec-head h3'], lines: ['.sec .prose p', '.rp-block p'], maxLines: 6
    });
  }

  /* ---------------- boot ---------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initTabs(); initToday(); initPWA();
    initSajuForm(); initTarot(); initDaily(); initCompat(); initPhysio(); initWorld();
    $('#leap').addEventListener('change', refreshDays);
  });
})();
