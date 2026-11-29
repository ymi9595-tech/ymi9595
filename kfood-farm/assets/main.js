/* K푸드농장 — main.js
   메뉴 · 스크롤 · 아코디언 · 갤러리 · 예약 문의 폼 */
(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* ---------------------------------------------------------------- header */
  var header = $('#siteHeader');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
 onScroll();

  /* ----------------------------------------------------------- mobile menu */
  var toggle = $('#menuToggle');
  var mobileNav = $('#mobileNav');

  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    if (toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (toggle) {
      var label = toggle.querySelector('.sr-only');
      if (label) label.textContent = open ? '메뉴 닫기' : '메뉴 열기';
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
  }

  if (mobileNav) {
    mobileNav.addEventListener('click', function (e) {
      var link = e.target.closest('a[href^="#"]');
      if (!link) return;
      var target = document.querySelector(link.getAttribute('href'));
      setMenu(false);
      if (target) {
        e.preventDefault();
        window.setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) {
      setMenu(false);
      if (toggle) toggle.focus();
    }
  });

  /* --------------------------------------------------------------- reveal */
  var revealEls = $$('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 90 + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ------------------------------------------------------------- calendar */
  var cal = $('#seasonCalendar');
  if (cal) {
    var month = Number(new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Seoul', month: 'numeric'
    }).format(new Date()));
    var current = cal.querySelector('[data-month="' + month + '"]');
    if (current) current.classList.add('is-current');
  }

  /* ------------------------------------------------------------ accordion */
  $$('.acc-q').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.acc-item');
      var panel = item ? item.querySelector('.acc-a') : null;
      var open = btn.getAttribute('aria-expanded') === 'true';

      // 한 번에 하나만 열리도록
      $$('.acc-q').forEach(function (other) {
        if (other !== btn) {
          other.setAttribute('aria-expanded', 'false');
          var p = other.closest('.acc-item').querySelector('.acc-a');
          if (p) p.style.maxHeight = '';
        }
      });

      btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      if (panel) panel.style.maxHeight = open ? '' : panel.scrollHeight + 'px';
    });
  });

  /* -------------------------------------------------------------- lightbox */
  var lb = $('#lightbox');
  var lbImg = $('#lbImg');
  var lbCap = $('#lbCap');
  var lbClose = $('#lbClose');
  var lastFocused = null;

  function openLightbox(figure) {
    if (!lb || !lbImg) return;
    lastFocused = document.activeElement;
    lbImg.src = figure.getAttribute('data-src') || '';
    lbImg.alt = (figure.querySelector('img') || {}).alt || '';
    if (lbCap) lbCap.textContent = figure.getAttribute('data-cap') || '';
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
    if (lbClose) lbClose.focus();
  }

  function closeLightbox() {
    if (!lb) return;
    lb.hidden = true;
    document.body.style.overflow = '';
    if (lbImg) lbImg.src = '';
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  $$('.gal-item').forEach(function (fig) {
    fig.setAttribute('tabindex', '0');
    fig.setAttribute('role', 'button');
    fig.style.cursor = 'zoom-in';
    fig.addEventListener('click', function () { openLightbox(fig); });
    fig.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(fig);
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lb) {
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLightbox();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lb && !lb.hidden) closeLightbox();
  });

  /* -------------------------------------------------------- privacy dialog */
  var dialog = $('#privacyDialog');
  function openPrivacy() {
    if (!dialog) return;
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }
  ['#openPrivacy', '#openPrivacy2'].forEach(function (sel) {
    var b = $(sel);
    if (b) b.addEventListener('click', openPrivacy);
  });
  var pClose = $('#privacyClose');
  if (pClose) {
    pClose.addEventListener('click', function () {
      if (dialog && typeof dialog.close === 'function') dialog.close();
    });
  }
  if (dialog) {
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog && typeof dialog.close === 'function') dialog.close();
    });
  }

  /* ------------------------------------------------------------------ form */
  var form = $('#reserveForm');
  if (!form) return;

  var dateInput = $('#rfDate');
  var todayISO = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date());
  if (dateInput) dateInput.min = todayISO;

  var errorBox = $('#formError');
  var resultBox = $('#formResult');
  var resultBody = $('#resultBody');
  var copyBtn = $('#copyBody');

  function fmtDate(value) {
    if (!value) return '';
    try {
      var d = new Date(value + 'T00:00:00');
      return new Intl.DateTimeFormat('ko-KR', {
        year: 'numeric', month: 'long', day: 'numeric', weekday: 'short'
      }).format(d);
    } catch (err) { return value; }
  }

  function showError(msg, field) {
    if (errorBox) {
      errorBox.textContent = msg;
      errorBox.hidden = false;
    }
    if (field) {
      field.setAttribute('aria-invalid', 'true');
      field.focus({ preventScroll: false });
    }
  }

  function clearError() {
    if (errorBox) { errorBox.hidden = true; errorBox.textContent = ''; }
    $$('[aria-invalid]', form).forEach(function (el) { el.removeAttribute('aria-invalid'); });
  }

  form.addEventListener('input', function (e) {
    if (e.target && e.target.getAttribute) e.target.removeAttribute('aria-invalid');
  });

  /* 모바일에서 입력 중에는 하단 고정 바를 숨겨 가림을 막습니다 */
  if (form) {
    form.addEventListener('focusin', function () { document.body.classList.add('form-focused'); });
    form.addEventListener('focusout', function () {
      window.setTimeout(function () {
        if (!form.contains(document.activeElement)) document.body.classList.remove('form-focused');
      }, 60);
    });
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearError();

    var program = $('#rfProgram');
    var name = $('#rfName');
    var phone = $('#rfPhone');
    var agree = $('#rfAgree');

    if (!program || !program.value) { showError('희망 프로그램을 선택해 주세요.', program); return; }
    if (!dateInput || !dateInput.value) { showError('희망 날짜를 선택해 주세요.', dateInput); return; }
    if (dateInput.value < todayISO) { showError('오늘 이후의 날짜를 선택해 주세요.', dateInput); return; }
    if (!name || !name.value.trim()) { showError('예약자 성함을 적어 주세요.', name); return; }

    var digits = phone ? phone.value.replace(/[^0-9]/g, '') : '';
    if (digits.length < 9 || digits.length > 11) {
      showError('연락처를 정확히 적어 주세요. (예: 휴대폰 번호)', phone);
      return;
    }
    if (!agree || !agree.checked) { showError('개인정보 수집·이용에 동의해 주세요.', agree); return; }

    var adults = $('#rfCount') ? $('#rfCount').value || '0' : '0';
    var kids = $('#rfKids') ? $('#rfKids').value || '0' : '0';
    var email = $('#rfEmail') ? $('#rfEmail').value.trim() : '';
    var msg = $('#rfMsg') ? $('#rfMsg').value.trim() : '';
    var time = $('#rfTime') ? $('#rfTime').value : '';

    var lines = [
      '[K푸드농장 체험 예약 문의]',
      '',
      '희망 프로그램 : ' + program.value,
      '희망 날짜 : ' + fmtDate(dateInput.value),
      '희망 회차 : ' + time,
      '인원 : 성인 ' + adults + '명, 어린이 ' + kids + '명',
      '이름 : ' + name.value.trim(),
      '연락처 : ' + (phone ? phone.value.trim() : ''),
      '이메일 : ' + (email || '없음'),
      '',
      '문의사항 :',
      (msg || '없음'),
      '',
      '— 위 내용은 K푸드농장 홈페이지 예약 문의 폼에서 작성되었습니다.'
    ];
    var body = lines.join('\n');

    if (resultBody) resultBody.textContent = body;

    if (resultBox) {
      resultBox.hidden = false;
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  /* ------------------------------------------------------ 내용 복사 버튼 */
  function copyText(text, done) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.top = '-1000px';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (err) { /* 복사 실패 시 조용히 넘어감 */ }
    document.body.removeChild(area);
  }

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = resultBody ? resultBody.textContent : '';
      if (!text) return;
      var done = function () {
        copyBtn.textContent = '복사되었습니다';
        window.setTimeout(function () { copyBtn.textContent = '내용 복사'; }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { copyText(text, done); });
      } else {
        copyText(text, done);
      }
    });
  }
})();
