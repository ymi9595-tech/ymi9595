/* STUDYCAFE OG — interactions */
(function () {
  'use strict';

  var header = document.getElementById('header');
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  var PHONE = '01031092428';

  /* ── header state ───────────────────────────────────────────────────── */
  var lastSolid = null;
  function onScroll() {
    var solid = window.scrollY > 40;
    if (solid !== lastSolid) {
      header.classList.toggle('is-solid', solid);
      lastSolid = solid;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── mobile nav ─────────────────────────────────────────────────────── */
  function setNav(open) {
    document.body.classList.toggle('nav-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    navToggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
  }
  navToggle.addEventListener('click', function () {
    setNav(!document.body.classList.contains('nav-open'));
  });
  Array.prototype.forEach.call(nav.querySelectorAll('a'), function (a) {
    a.addEventListener('click', function () { setNav(false); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-open')) setNav(false);
  });

  /* ── reveal on scroll ───────────────────────────────────────────────── */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('in'); });
  }

  /* ── gallery lightbox ───────────────────────────────────────────────── */
  var shots = Array.prototype.slice.call(document.querySelectorAll('.shot'));
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lbImg');
  var lbCap = document.getElementById('lbCap');
  var current = 0;

  function show(i) {
    if (!shots.length) return;
    current = (i + shots.length) % shots.length;
    var shot = shots[current];
    var img = shot.querySelector('img');
    lbImg.src = shot.getAttribute('data-src') || img.src;
    lbImg.alt = img.alt || '';
    lbCap.textContent = shot.getAttribute('data-cap') || '';
  }
  function openLb(i) {
    show(i);
    lb.classList.add('on');
    document.body.style.overflow = 'hidden';
    document.getElementById('lbClose').focus();
  }
  function closeLb() {
    lb.classList.remove('on');
    document.body.style.overflow = '';
    lbImg.removeAttribute('src');
  }
  shots.forEach(function (shot, i) {
    shot.setAttribute('tabindex', '0');
    shot.setAttribute('role', 'button');
    shot.addEventListener('click', function () { openLb(i); });
    shot.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLb(i); }
    });
  });
  document.getElementById('lbClose').addEventListener('click', closeLb);
  document.getElementById('lbPrev').addEventListener('click', function (e) { e.stopPropagation(); show(current - 1); });
  document.getElementById('lbNext').addEventListener('click', function (e) { e.stopPropagation(); show(current + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (!lb.classList.contains('on')) return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowRight') show(current + 1);
    if (e.key === 'ArrowLeft') show(current - 1);
  });

  /* ── inquiry: sms + copy ────────────────────────────────────────────── */
  var toast = document.getElementById('toast');
  var toastTimer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('on'); }, 2600);
  }

  var nameEl = document.getElementById('f-name');
  var phoneEl = document.getElementById('f-phone');
  var typeEl = document.getElementById('f-type');
  var bodyEl = document.getElementById('f-body');

  function compose() {
    var lines = ['[스터디카페 OG 문의]'];
    if (nameEl.value.trim()) lines.push('이름: ' + nameEl.value.trim());
    if (phoneEl.value.trim()) lines.push('연락처: ' + phoneEl.value.trim());
    lines.push('문의 유형: ' + typeEl.value);
    lines.push('');
    lines.push(bodyEl.value.trim());
    return lines.join('\n');
  }

  document.getElementById('btn-sms').addEventListener('click', function () {
    if (!bodyEl.value.trim()) {
      bodyEl.focus();
      say('문의 내용을 먼저 적어 주세요.');
      return;
    }
    window.location.href = 'sms:' + PHONE + '?&body=' + encodeURIComponent(compose());
    say('문자 앱에 내용을 채웠습니다. 전송 버튼을 눌러 주세요.');
  });

  document.getElementById('btn-copy').addEventListener('click', function () {
    if (!bodyEl.value.trim()) {
      bodyEl.focus();
      say('문의 내용을 먼저 적어 주세요.');
      return;
    }
    var text = compose();
    var done = function () { say('복사했습니다. 문자나 SNS로 보내 주세요.'); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text, done); });
    } else {
      fallbackCopy(text, done);
    }
  });

  function fallbackCopy(text, done) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.top = '-1000px';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); }
    catch (err) { say('복사가 되지 않았습니다. 내용을 길게 눌러 복사해 주세요.'); }
    document.body.removeChild(ta);
  }
})();
