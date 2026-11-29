/* 단비랩 AI 가이드 — 🏛️ 3D AI 종합 체험관
   ────────────────────────────────────────────────────────────────
   · 로그인 · API 키 · 결제 없이 브라우저 안에서만 동작합니다.
     바깥으로 나가는 요청은 3D 라이브러리(assets/vendor/three.min.js, 이 사이트 안) 하나뿐입니다.
     입력한 글은 어디로도 보내지 않고 저장하지도 않습니다.
   · 소품을 누르면 3D AI 비서가 그쪽을 바라보고 반응한 뒤, 오른쪽 패널에
     "대충 말한 한 줄 → 제대로 된 프롬프트 → AI의 답"이 채팅처럼 타이핑됩니다.
   · three.js 는 이 화면에 처음 들어올 때만 불러옵니다(다른 화면은 그대로 가볍게).
     WebGL 이 없거나 라이브러리를 못 읽으면 가벼운 2D 버전으로 자동 전환합니다. */
(function () {
  'use strict';
  if (typeof HALL === 'undefined') return;

  var LANGS = ['ko', 'en', 'jp', 'cn'];

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pick(o, lang) { return (o && (o[lang] || o.en || o.ko)) || ''; }
  function U(lang) { return HALL.ui[lang] || HALL.ui.en; }
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function reduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function byId(id) {
    for (var i = 0; i < HALL.scenes.length; i++) if (HALL.scenes[i].id === id) return HALL.scenes[i];
    return null;
  }

  /* 사이드바·첫 화면이 쓰는 짧은 이름을 앱의 문구 사전(UI)에 넣습니다. */
  (function injectNav() {
    if (typeof UI === 'undefined') return;
    var nav = {
      ko: { hallNav: '3D AI 체험관', hallSub: '로그인 없이 소품을 눌러 보세요' },
      en: { hallNav: '3D AI Hall', hallSub: 'Tap a prop, no sign-up' },
      jp: { hallNav: '3D AI体験ホール', hallSub: 'ログインなしで小物をタップ' },
      cn: { hallNav: '3D AI 体验馆', hallSub: '无需登录，点一下小物' }
    };
    Object.keys(nav).forEach(function (l) {
      if (!UI[l]) return;
      for (var k in nav[l]) UI[l][k] = nav[l][k];
    });
  })();

  /* ───────── 첫 화면 안내 카드 ───────── */
  function teaser(lang) {
    var u = U(lang);
    var orbit = HALL.scenes.map(function (s) { return s.emoji; });
    return '<section class="block hall-teaser" aria-labelledby="hallTeaserT">' +
      '<div class="ht-art" aria-hidden="true">' +
        '<div class="ht-floor"></div>' +
        '<div class="ht-bot">🤖</div>' +
        '<div class="ht-orb">' + orbit.map(function (e, i) {
          return '<span class="ht-p ht-p' + i + '">' + e + '</span>';
        }).join('') + '</div>' +
      '</div>' +
      '<div class="ht-txt">' +
        '<p class="ht-kick">' + esc(u.teaserKicker) + '</p>' +
        '<h2 id="hallTeaserT">' + esc(u.title) + '</h2>' +
        '<p class="ht-lead">' + esc(u.teaserLead) + '</p>' +
        '<div class="ht-chips">' + u.teaserBullets.map(function (b) {
          return '<span class="ht-chip">' + esc(b) + '</span>';
        }).join('') + '</div>' +
        '<a class="ht-cta" href="#hall">' + esc(u.teaserCta) + ' <span aria-hidden="true">→</span></a>' +
      '</div></section>';
  }

  /* ───────── 화면 틀 ───────── */
  function shell(lang) {
    var u = U(lang);
    var chips = HALL.scenes.map(function (s, i) {
      return '<button type="button" class="hall-chip" data-hs="' + s.id + '" aria-pressed="false">' +
        '<span class="hc-n" aria-hidden="true">' + (i + 1) + '</span>' +
        '<span class="hc-em" aria-hidden="true">' + s.emoji + '</span>' +
        '<span class="hc-tx">' + esc(pick(s.name, lang)) + '</span></button>';
    }).join('');
    var presets = u.presets.map(function (p, i) {
      return '<button type="button" class="try-chip" data-preset="' + i + '">' + esc(p) + '</button>';
    }).join('');
    return '<div class="hall-wrap">' +
      '<div class="hall-left">' +
        '<div class="hall-stage" id="hallStage" role="group" aria-label="' + esc(u.stageAria) + '">' +
          '<div class="hall-loading" id="hallLoading"><span class="hl-dot" aria-hidden="true"></span>' + esc(u.loading) + '</div>' +
          '<div class="hall-tools">' +
            '<button type="button" class="htool" data-act="rot" aria-pressed="true" aria-label="' + esc(u.rotateOn) + '" title="' + esc(u.rotateOn) + '">↻</button>' +
            '<button type="button" class="htool" data-act="zoomout" aria-label="' + esc(u.zoomOut) + '" title="' + esc(u.zoomOut) + '">−</button>' +
            '<button type="button" class="htool" data-act="zoomin" aria-label="' + esc(u.zoomIn) + '" title="' + esc(u.zoomIn) + '">＋</button>' +
            '<button type="button" class="htool" data-act="reset" aria-label="' + esc(u.reset) + '" title="' + esc(u.reset) + '">⌂</button>' +
          '</div>' +
          '<p class="hall-hint" id="hallHint">' + esc(u.hintDrag) + '</p>' +
        '</div>' +
        '<p class="hall-chips-lab">' + esc(u.chipsLabel) + '</p>' +
        '<div class="hall-chips" id="hallChips">' + chips + '</div>' +
      '</div>' +
      '<div class="hall-right">' +
        '<div class="hall-panel" id="hallPanel" aria-live="polite"></div>' +
        '<div class="hall-trybox">' +
          '<p class="htb-lab">' + esc(u.tryTitle) + '</p>' +
          '<form class="hall-try" id="hallTry" autocomplete="off">' +
            '<label class="sr-only" for="hallInput">' + esc(u.tryTitle) + '</label>' +
            '<input id="hallInput" type="text" maxlength="120" placeholder="' + esc(u.tryPlaceholder) + '">' +
            '<button type="submit" class="try-send">' + esc(u.trySend) + '</button>' +
          '</form>' +
          '<div class="try-chips">' + presets + '</div>' +
        '</div>' +
        '<p class="hall-note">' + esc(u.note) + '</p>' +
      '</div>' +
      '</div>';
  }

  function panelHTML(s, lang, userText) {
    var u = U(lang);
    return '<div class="hp-head">' +
        '<p class="hp-kick">' + esc(pick(s.tag, lang)) + '</p>' +
        '<h3 class="hp-title">' + s.emoji + ' ' + esc(pick(s.name, lang)) + '</h3>' +
      '</div>' +
      '<div class="hall-chat" id="hallChat">' +
        '<div class="msg msg-me">' +
          '<p class="msg-lab">' + esc(u.chatMe) + '</p>' +
          '<p class="bubble">' + esc(userText) + '</p>' +
        '</div>' +
        '<div class="msg msg-ai">' +
          '<p class="msg-lab">' + esc(u.chatAI) + '</p>' +
          '<div class="bubble bubble-ai">' +
            '<p class="thinking" id="hallThink"><i></i><i></i><i></i> ' + esc(u.thinking) + '</p>' +
            '<p class="typed" id="hallTyped" aria-hidden="true"></p>' +
            '<p class="sr-only" id="hallTypedSr"></p>' +
            '<p class="typing-dots" id="hallDots" aria-hidden="true"><i></i><i></i><i></i></p>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<div class="hall-actions">' +
        '<button type="button" class="hbtn hbtn-main" data-act="copy">📋 <span>' + esc(u.copyPrompt) + '</span></button>' +
        '<button type="button" class="hbtn" data-act="replay">↻ ' + esc(u.replay) + '</button>' +
        '<button type="button" class="hbtn hbtn-skip" data-act="skip" hidden>' + esc(u.skip) + '</button>' +
      '</div>' +
      '<a class="hall-learn" href="#' + esc(s.link || 'prompts') + '">' + esc(u.learnMore) + ' <span aria-hidden="true">→</span></a>';
  }

  /* ───────── 상태 ───────── */
  var st = null;

  function destroyCurrent() {
    if (!st) return;
    st.token++;
    clearTimeout(st.timer);
    clearTimeout(st.boot);
    if (st.api && st.api.destroy) st.api.destroy();
    if (st.two && st.two.destroy) st.two.destroy();
    st = null;
  }

  function mount(host, lang) {
    var root = typeof host === 'string' ? document.querySelector(host) : host;
    if (!root) return;
    destroyCurrent();
    lang = LANGS.indexOf(lang) === -1 ? 'ko' : lang;
    st = { root: root, lang: lang, scene: null, userText: '', prompt: '', full: '', token: 0, timer: 0, boot: 0, api: null, two: null };
    root.innerHTML = shell(lang);

    var stage = $('#hallStage', root);
    var onPick = function (id) { playScene(id); };

    /* 칩 · 도구 · 입력 */
    root.addEventListener('click', function (e) {
      var chip = e.target.closest ? e.target.closest('[data-hs]') : null;
      if (chip && !stage.contains(chip)) { e.preventDefault(); playScene(chip.dataset.hs); return; }

      var act = e.target.closest ? e.target.closest('[data-act]') : null;
      if (act) {
        var k = act.dataset.act;
        if (k === 'zoomin' && st.api) st.api.zoom(-0.9);
        else if (k === 'zoomout' && st.api) st.api.zoom(0.9);
        else if (k === 'reset') { if (st.api) st.api.reset(); else if (st.two) st.two.reset(); flashHint(); }
        else if (k === 'rot') {
          var on = act.getAttribute('aria-pressed') !== 'true';
          act.setAttribute('aria-pressed', String(on));
          var u = U(st.lang);
          act.setAttribute('aria-label', on ? u.rotateOn : u.rotateOff);
          act.setAttribute('title', on ? u.rotateOn : u.rotateOff);
          if (st.api) st.api.setAuto(on);
        }
        else if (k === 'copy') copyCurrent(act);
        else if (k === 'replay') playScene(st.scene || HALL.scenes[0].id, st.scene === 'generic' ? st.userText : null);
        else if (k === 'skip') finishTyping();
        return;
      }

      var pre = e.target.closest ? e.target.closest('[data-preset]') : null;
      if (pre) {
        var idx = parseInt(pre.dataset.preset, 10) || 0;
        var ids = ['cafe', 'doc', 'plant', 'mail'];
        var line = U(st.lang).presets[idx] || '';
        var input = $('#hallInput', st.root);
        if (input) input.value = line;
        playScene(ids[idx] || HALL.scenes[0].id, line);
        return;
      }
    });

    var form = $('#hallTry', root);
    if (form) form.addEventListener('submit', function (e) {
      e.preventDefault();
      var input = $('#hallInput', st.root);
      var q = input ? input.value.trim() : '';
      if (!q) { if (input) input.focus(); return; }
      var hit = matchScene(q);
      if (hit) playScene(hit, q);
      else playScene('generic', q);
    });

    /* 3D 준비 */
    var fail = function () {
      if (!st) return;
      var l = $('#hallLoading', st.root);
      if (l) l.remove();
      var note = document.createElement('p');
      note.className = 'hall-fallback-note';
      note.textContent = U(st.lang).fallbackNote;
      stage.appendChild(note);
      st.two = build2D(stage, st.lang, onPick);
      if (!st.scene) st.boot = setTimeout(function () { if (st && !st.scene) playScene(HALL.scenes[0].id, null, true); }, 500);
    };

    if (!hasWebGL()) { fail(); }
    else {
      loadThree().then(function () {
        if (!st) return;
        var api = null;
        try { api = build3D(stage, st.lang, onPick); } catch (e) { api = null; }
        if (!api) { fail(); return; }
        var l = $('#hallLoading', st.root);
        if (l) l.remove();
        st.api = api;
        if (!st.scene) st.boot = setTimeout(function () { if (st && !st.scene) playScene(HALL.scenes[0].id, null, true); }, 650);
      }, fail);
    }
  }

  /* ───────── 한 장면 재생 ───────── */
  function genericScene(lang) {
    var u = U(lang);
    var nm = {}, tg = {};
    LANGS.forEach(function (l) { nm[l] = u.myLine; tg[l] = '✍️ ' + u.myLine; });
    return { id: 'generic', emoji: '✍️', link: 'prompts', name: nm, tag: tg, prompt: HALL.generic.prompt, out: HALL.generic.out };
  }
  function withLine(p, text) { return String(p).replace(/\[[^\]]*\]\s*$/, text); }

  function playScene(id, textOverride, noScroll) {
    if (!st) return;
    var lang = st.lang, u = U(lang);
    var gen = id === 'generic';
    var s = gen ? genericScene(lang) : byId(id);
    if (!s) return;
    st.scene = id;
    st.userText = textOverride || (gen ? '' : pick(s.user, lang));
    st.prompt = gen ? withLine(pick(HALL.generic.prompt, lang), st.userText) : pick(s.prompt, lang);
    st.full = pick(s.out, lang);
    st.token++;
    clearTimeout(st.timer);

    $$('[data-hs]', st.root).forEach(function (b) {
      var on = b.dataset.hs === id;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });

    var panel = $('#hallPanel', st.root);
    if (!panel) return;
    panel.innerHTML = panelHTML(s, lang, st.userText);
    var chatBox = $('#hallChat', panel);
    if (chatBox) chatBox.scrollTop = 0;

    var think = $('#hallThink', panel);
    var typed = $('#hallTyped', panel);
    var sr = $('#hallTypedSr', panel);
    var dots = $('#hallDots', panel);
    var skipBtn = $('[data-act="skip"]', panel);
    if (skipBtn) skipBtn.hidden = reduced();

    if (st.api && st.api.focus) st.api.focus(id);
    else if (st.two && st.two.focus) st.two.focus(id);

    st.timer = setTimeout(function () {
      if (!st) return;
      if (think) think.hidden = true;
      if (dots) dots.hidden = false;
      typeText(typed, sr, st.full, function () {
        if (skipBtn) skipBtn.hidden = true;
        if (dots) dots.hidden = true;
      });
      if (reduced()) { if (dots) dots.hidden = true; if (skipBtn) skipBtn.hidden = true; }
    }, reduced() ? 0 : 760);

    if (!noScroll && window.innerWidth < 880) {
      setTimeout(function () {
        if (!st) return;
        var r = panel.getBoundingClientRect();
        if (r.top > window.innerHeight - 120 || r.top < 0) {
          panel.scrollIntoView({ block: 'start', behavior: reduced() ? 'auto' : 'smooth' });
        }
      }, 60);
    }
  }

  /* 타이핑 */
  function typeText(el, sr, text, done) {
    if (!el) { if (done) done(); return; }
    var my = ++st.token;
    if (reduced()) {
      el.textContent = text;
      if (sr) sr.textContent = text;
      scrollChat();
      if (done) done();
      return;
    }
    el.textContent = '';
    var i = 0;
    function step() {
      if (!st || my !== st.token) return;
      i++;
      el.textContent = text.slice(0, i);
      if (i % 3 === 0) scrollChat();
      if (i >= text.length) {
        if (sr) sr.textContent = text;
        if (done) done();
        return;
      }
      var ch = text.charAt(i - 1);
      var d = 11;
      if (ch === '\n') d = 85;
      else if ('.!?。！？'.indexOf(ch) !== -1) d = 105;
      else if (',·、，'.indexOf(ch) !== -1) d = 45;
      st.timer = setTimeout(step, d);
    }
    st.timer = setTimeout(step, 60);
  }
  function finishTyping() {
    if (!st) return;
    st.token++;
    clearTimeout(st.timer);
    var el = $('#hallTyped', st.root), sr = $('#hallTypedSr', st.root);
    if (el) el.textContent = st.full;
    if (sr) sr.textContent = st.full;
    var t = $('#hallThink', st.root); if (t) t.hidden = true;
    var d = $('#hallDots', st.root); if (d) d.hidden = true;
    var s = $('[data-act="skip"]', st.root); if (s) s.hidden = true;
    scrollChat();
  }
  function scrollChat() {
    if (!st) return;
    var c = $('#hallChat', st.root);
    if (!c) return;
    if (c.scrollHeight > c.clientHeight + 4) c.scrollTop = c.scrollHeight;
  }

  function matchScene(q) {
    var low = String(q).toLowerCase();
    var best = null, bestN = 0;
    HALL.scenes.forEach(function (s) {
      var n = 0;
      s.kw.forEach(function (k) { if (low.indexOf(String(k).toLowerCase()) !== -1) n += Math.min(6, k.length); });
      if (n > bestN) { bestN = n; best = s.id; }
    });
    return best;
  }

  function copyCurrent(btn) {
    if (!st) return;
    var u = U(st.lang);
    var span = btn.querySelector('span');
    var old = span ? span.textContent : '';
    function done(ok) {
      btn.classList.toggle('ok', ok);
      if (span) span.textContent = ok ? u.copied : u.copyFail;
      setTimeout(function () {
        btn.classList.remove('ok');
        if (span) span.textContent = old;
      }, 2600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(st.prompt).then(function () { done(true); }, function () { fb(); });
    } else fb();
    function fb() {
      try {
        var ta = document.createElement('textarea');
        ta.value = st.prompt;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        done(!!ok);
      } catch (e) { done(false); }
    }
  }

  function flashHint() {
    if (!st) return;
    var h = $('#hallHint', st.root);
    if (!h) return;
    h.classList.add('on');
    setTimeout(function () { if (h) h.classList.remove('on'); }, 2200);
  }

  /* ───────── three.js 불러오기 ───────── */
  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }
  var threeP = null;
  function loadThree() {
    if (window.THREE) return Promise.resolve(window.THREE);
    if (threeP) return threeP;
    threeP = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = 'assets/vendor/three.min.js?v=1';
      s.async = true;
      s.onload = function () { window.THREE ? res(window.THREE) : rej(new Error('no THREE')); };
      s.onerror = function () { rej(new Error('load failed')); };
      document.head.appendChild(s);
      setTimeout(function () { if (!window.THREE) rej(new Error('timeout')); }, 9000);
    });
    return threeP;
  }

  /* ───────── 2D 대체 화면 (WebGL 없음 · 라이브러리 실패) ───────── */
  function build2D(stage, lang, onPick) {
    var n = HALL.scenes.length;
    var el = document.createElement('div');
    el.className = 'h2d';
    el.innerHTML = '<div class="h2d-plat" aria-hidden="true"></div>' +
      '<div class="h2d-bot" aria-hidden="true"><i></i><i></i></div>' +
      HALL.scenes.map(function (s, i) {
        var ang = -90 + i * (360 / n);
        return '<button type="button" class="h2d-prop" data-hs="' + s.id + '" style="--a:' + ang + 'deg">' +
          '<span class="h2d-em" aria-hidden="true">' + s.emoji + '</span>' +
          '<span class="h2d-tx">' + esc(pick(s.name, lang)) + '</span></button>';
      }).join('');
    stage.insertBefore(el, stage.firstChild);
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hs]');
      if (b) onPick(b.dataset.hs);
    });
    return {
      focus: function (id) {
        $$('.h2d-prop', el).forEach(function (b) {
          b.classList.toggle('on', b.dataset.hs === id);
        });
      },
      reset: function () {},
      destroy: function () { if (el.parentNode) el.parentNode.removeChild(el); }
    };
  }

  /* ───────── 3D 무대 ───────── */
  function build3D(stage, lang, onPick) {
    var THREE = window.THREE;
    if (!THREE) return null;

    var canvas = document.createElement('canvas');
    canvas.className = 'hall-canvas';
    stage.insertBefore(canvas, stage.firstChild);

    var renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'default' });
    } catch (e) {
      if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearAlpha(0);
    if ('outputEncoding' in renderer && THREE.sRGBEncoding) renderer.outputEncoding = THREE.sRGBEncoding;
    if (THREE.ACESFilmicToneMapping) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 0.82;
    }
    if (renderer.shadowMap) {
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      renderer.shadowMap.autoUpdate = false;
      renderer.shadowMap.needsUpdate = true;
    }

    var G = [], M = [], TX = [];
    function geo(g) { G.push(g); return g; }
    function mat(c, o) {
      var m = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.86, metalness: 0.02 }, o || {}));
      M.push(m); return m;
    }
    function basic(c, o) {
      var m = new THREE.MeshBasicMaterial(Object.assign({ color: c }, o || {}));
      M.push(m); return m;
    }
    function texture(w, h, draw, rx, ry) {
      var cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      draw(cv.getContext('2d'), w, h);
      var t = new THREE.CanvasTexture(cv);
      if ('encoding' in t && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
      t.anisotropy = 4;
      if (rx || ry) {
        t.wrapS = t.wrapT = THREE.RepeatWrapping;
        t.repeat.set(rx || 1, ry || 1);
      }
      TX.push(t);
      return t;
    }
    function rr(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    /* ── 기하 헬퍼 ── */
    function B(w, h, d) { return geo(new THREE.BoxGeometry(w, h, d)); }
    function CY(rt, rb, h, seg) { return geo(new THREE.CylinderGeometry(rt, rb, h, seg || 16)); }
    function SP(r, s1, s2) { return geo(new THREE.SphereGeometry(r, s1 || 16, s2 || 12)); }
    function CO(r, h, seg) { return geo(new THREE.ConeGeometry(r, h, seg || 16)); }
    function TO(r, t, s1, s2) { return geo(new THREE.TorusGeometry(r, t, s1 || 8, s2 || 24)); }
    function PL(w, h) { return geo(new THREE.PlaneGeometry(w, h)); }
    function put(p, m, x, y, z, rx, ry, rz) {
      m.position.set(x || 0, y || 0, z || 0);
      if (rx) m.rotation.x = rx;
      if (ry) m.rotation.y = ry;
      if (rz) m.rotation.z = rz;
      p.add(m);
      return m;
    }
    function bx(p, w, h, d, m, x, y, z, rx, ry, rz) { return put(p, new THREE.Mesh(B(w, h, d), m), x, y, z, rx, ry, rz); }
    function cy(p, rt, rb, h, seg, m, x, y, z, rx, ry, rz) { return put(p, new THREE.Mesh(CY(rt, rb, h, seg), m), x, y, z, rx, ry, rz); }
    function sp(p, r, m, x, y, z, sx, sy, sz) {
      var o = put(p, new THREE.Mesh(SP(r, 18, 14), m), x, y, z);
      o.scale.set(sx == null ? 1 : sx, sy == null ? 1 : sy, sz == null ? 1 : sz);
      return o;
    }
    function rbox(w, h, d, rad, c, o) {
      rad = Math.max(0.004, Math.min(rad, w / 2 - 0.002, h / 2 - 0.002));
      var s = new THREE.Shape();
      var x = -w / 2, y = -h / 2;
      s.moveTo(x + rad, y);
      s.lineTo(x + w - rad, y); s.quadraticCurveTo(x + w, y, x + w, y + rad);
      s.lineTo(x + w, y + h - rad); s.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
      s.lineTo(x + rad, y + h); s.quadraticCurveTo(x, y + h, x, y + h - rad);
      s.lineTo(x, y + rad); s.quadraticCurveTo(x, y, x + rad, y);
      var bev = Math.min(0.014, d * 0.22);
      var depth = Math.max(0.004, d - bev * 2);
      var g = new THREE.ExtrudeGeometry(s, {
        depth: depth, bevelEnabled: true, bevelSize: bev, bevelThickness: bev,
        bevelSegments: 1, curveSegments: 4
      });
      g.translate(0, 0, -depth / 2);
      return new THREE.Mesh(geo(g), mat(c, o));
    }
    function shadowize(root) {
      root.traverse(function (o) {
        if (!o.isMesh) return;
        var m = o.material;
        if (m && (m.transparent || m.isMeshBasicMaterial || m.opacity < 1)) { o.castShadow = false; return; }
        o.receiveShadow = true;
        /* 작은 소품까지 그림자를 그리면 무거워서, 큰 덩어리만 그림자를 만듭니다. */
        if (!o.geometry) { o.castShadow = false; return; }
        if (!o.geometry.boundingSphere) o.geometry.computeBoundingSphere();
        var sc = o.geometry.boundingSphere ? o.geometry.boundingSphere.radius : 0;
        var sy = Math.max(o.scale.x, o.scale.y, o.scale.z);
        o.castShadow = sc * sy > 0.13;
      });
    }

    /* ── 팔레트 ── */
    var MAT = {
      cream: mat(0xF8EAD7, { roughness: 0.92 }),
      cream2: mat(0xF3E2CC, { roughness: 0.92 }),
      paper: mat(0xFFFDF8, { roughness: 0.96 }),
      wood: mat(0xCE9C6E, { roughness: 0.8 }),
      woodD: mat(0xA9764D, { roughness: 0.82 }),
      woodL: mat(0xE4BE94, { roughness: 0.78 }),
      terra: mat(0xC97E5A, { roughness: 0.94 }),
      terraD: mat(0xAD6647, { roughness: 0.94 }),
      coral: mat(0xE98F72, { roughness: 0.86 }),
      coralD: mat(0xCE7058, { roughness: 0.86 }),
      sage: mat(0x9ECEB6, { roughness: 0.9 }),
      sageD: mat(0x7BB197, { roughness: 0.9 }),
      leaf: mat(0x6FAE63, { roughness: 0.88 }),
      leafD: mat(0x4F8B52, { roughness: 0.88 }),
      soil: mat(0x6B5241, { roughness: 1 }),
      ink: mat(0x4B4453, { roughness: 0.62 }),
      inkSoft: mat(0x6C6478, { roughness: 0.7 }),
      metal: mat(0xC4BCB0, { roughness: 0.32, metalness: 0.62 }),
      brass: mat(0xC9A45E, { roughness: 0.34, metalness: 0.6 }),
      white: mat(0xFBF3E6, { roughness: 0.72 }),
      lilac: mat(0xC7B7E4, { roughness: 0.88 }),
      rose: mat(0xF0B7C2, { roughness: 0.9 }),
      blush: mat(0xF7D3C6, { roughness: 0.92 }),
      mint: mat(0xCDE9DA, { roughness: 0.92 }),
      yellow: mat(0xF6D68A, { roughness: 0.9 }),
      glass: mat(0xE7F2FF, { roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.4 }),
      shade: mat(0xFFE7C4, { roughness: 0.7, emissive: 0xFFC98A, emissiveIntensity: 0.55 })
    };

    /* ── 텍스처 ── */
    var woodTex = texture(1024, 1024, function (c, w, h) {
      var rows = 7, ph = h / rows;
      var tones = ['#C9935F', '#BF8A59', '#D19E6C', '#B9824F', '#C88F5E', '#CE9764', '#BC8654'];
      for (var r = 0; r < rows; r++) {
        c.fillStyle = tones[r % tones.length];
        c.fillRect(0, r * ph, w, ph);
        for (var i = 0; i < 22; i++) {
          c.strokeStyle = 'rgba(122,80,46,' + (0.03 + Math.random() * 0.06) + ')';
          c.lineWidth = 0.8 + Math.random() * 2.4;
          var y0 = r * ph + Math.random() * ph;
          c.beginPath();
          for (var x = 0; x <= w; x += 26) {
            var y = y0 + Math.sin(x / w * Math.PI * (2.4 + Math.random()) + i) * (1 + Math.random() * 2.6);
            if (x === 0) c.moveTo(x, y); else c.lineTo(x, y);
          }
          c.stroke();
        }
        /* 나뭇결 마디 */
        var kx = Math.random() * w, ky = r * ph + ph * (0.25 + Math.random() * 0.5);
        c.strokeStyle = 'rgba(120,76,42,0.16)';
        c.lineWidth = 1.6;
        for (var k = 0; k < 3; k++) {
          c.beginPath(); c.ellipse(kx, ky, 20 + k * 12, 8 + k * 5, 0.2, 0, Math.PI * 2); c.stroke();
        }
        /* 판 이음 */
        c.fillStyle = 'rgba(96,62,36,0.55)';
        c.fillRect(0, r * ph, w, 2.6);
        var jx = (r % 2 ? 0.32 : 0.72) * w;
        c.fillRect(jx, r * ph, 2.2, ph);
      }
    }, 2.4, 2.4);

    var wallTex = texture(512, 512, function (c, w, h) {
      c.fillStyle = '#EBD2B6'; c.fillRect(0, 0, w, h);
      for (var x = 0; x < w; x += 36) {
        c.fillStyle = 'rgba(206,164,126,0.40)';
        c.fillRect(x + 22, 0, 14, h);
      }
      for (var y = 18; y < h; y += 36) {
        for (var x2 = 18; x2 < w; x2 += 36) {
          c.fillStyle = 'rgba(255,255,255,0.5)';
          c.beginPath(); c.arc(x2, y, 1.8, 0, Math.PI * 2); c.fill();
        }
      }
      var g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, 'rgba(255,245,232,0.5)');
      g.addColorStop(1, 'rgba(214,180,150,0.22)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    }, 3, 1);

    var rugTex = texture(1024, 1024, function (c, w, h) {
      var cx = w / 2, cy = h / 2;
      c.clearRect(0, 0, w, h);
      c.beginPath(); c.arc(cx, cy, 500, 0, Math.PI * 2);
      c.fillStyle = '#F3D2B4'; c.fill();
      c.lineWidth = 26; c.strokeStyle = '#DE8F6B'; c.stroke();
      c.beginPath(); c.arc(cx, cy, 430, 0, Math.PI * 2);
      c.lineWidth = 10; c.strokeStyle = 'rgba(214,127,95,0.55)'; c.stroke();
      c.beginPath(); c.arc(cx, cy, 372, 0, Math.PI * 2);
      c.fillStyle = '#FDF1E3'; c.fill();
      /* 가운데 문양 */
      c.save(); c.translate(cx, cy);
      for (var i = 0; i < 12; i++) {
        c.rotate(Math.PI * 2 / 12);
        c.beginPath();
        c.ellipse(0, -190, 42, 96, 0, 0, Math.PI * 2);
        c.fillStyle = i % 2 ? 'rgba(158,206,182,0.75)' : 'rgba(233,165,131,0.6)';
        c.fill();
      }
      c.beginPath(); c.arc(0, 0, 84, 0, Math.PI * 2);
      c.fillStyle = '#F3C6A9'; c.fill();
      c.beginPath(); c.arc(0, 0, 48, 0, Math.PI * 2);
      c.fillStyle = '#FBEDDD'; c.fill();
      c.restore();
      /* 바깥 점 장식 */
      for (var j = 0; j < 40; j++) {
        var a = j / 40 * Math.PI * 2;
        c.beginPath();
        c.arc(cx + Math.cos(a) * 466, cy + Math.sin(a) * 466, 6, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255,248,236,0.9)'; c.fill();
      }
    });

    var glowTex = texture(128, 128, function (c, w, h) {
      var g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.35, 'rgba(255,226,186,0.55)');
      g.addColorStop(1, 'rgba(255,214,170,0)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });

    var dotTex = texture(64, 64, function (c, w, h) {
      var g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.4, 'rgba(255,246,226,0.5)');
      g.addColorStop(1, 'rgba(255,240,210,0)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });

    /* ── 장면 · 카메라 · 조명 ── */
    var ROOM = 2.98, WALL_H = 2.02, BAY = Math.PI / 3;
    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(44, 1, 0.1, 80);
    var target = new THREE.Vector3(0, 0.78, 0);
    var HOME = { az: 0.06, pol: 1.27, dist: 8.35 };
    var view = { az: HOME.az, pol: HOME.pol, dist: HOME.dist };
    var tv = { az: HOME.az, pol: HOME.pol, dist: HOME.dist };

    scene.add(new THREE.HemisphereLight(0xFFF2E0, 0xCEA985, 0.26));
    var sun = new THREE.DirectionalLight(0xFFD79A, 1.15);
    sun.position.set(4.4, 5.6, 3.6);
    try {
      sun.castShadow = true;
      sun.shadow.mapSize.set(1024, 1024);
      var sc = sun.shadow.camera;
      sc.left = -4.6; sc.right = 4.6; sc.top = 4.6; sc.bottom = -4.6;
      sc.near = 0.5; sc.far = 26;
      sun.shadow.bias = -0.0006;
      sun.shadow.normalBias = 0.02;
      if ('radius' in sun.shadow) sun.shadow.radius = 3;
    } catch (e) {}
    scene.add(sun);
    var fill = new THREE.DirectionalLight(0xCFDDFF, 0.16);
    fill.position.set(-4.3, 3.1, -3.4);
    scene.add(fill);
    var warmFill = new THREE.PointLight(0xFFC88E, 0.42, 11, 2);
    warmFill.position.set(0, 1.7, 0.2);
    scene.add(warmFill);

    /* ── 바닥 ── */
    var floor = new THREE.Mesh(geo(new THREE.CircleGeometry(ROOM, 96)), mat(0xFFFFFF, { map: woodTex, roughness: 0.8 }));
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    var skirt = new THREE.Mesh(geo(new THREE.CylinderGeometry(ROOM, ROOM * 0.965, 0.34, 96, 1, true)), mat(0xB8865D, { roughness: 0.85 }));
    skirt.position.y = -0.17;
    scene.add(skirt);
    var skirtBase = new THREE.Mesh(geo(new THREE.CircleGeometry(ROOM * 0.965, 72)), mat(0x9E7048, { roughness: 0.9 }));
    skirtBase.rotation.x = Math.PI / 2;
    skirtBase.position.y = -0.34;
    scene.add(skirtBase);
    var edge = new THREE.Mesh(TO(ROOM - 0.015, 0.028, 8, 96), mat(0xA9764D, { roughness: 0.75 }));
    edge.rotation.x = Math.PI / 2;
    edge.position.y = 0.006;
    scene.add(edge);

    var contactTex = texture(128, 128, function (c, w, h) {
      var g = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(92,58,36,0.85)');
      g.addColorStop(0.55, 'rgba(92,58,36,0.36)');
      g.addColorStop(1, 'rgba(92,58,36,0)');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
    });
    function contact(x, z, r, op) {
      var m = new THREE.Mesh(new THREE.CircleGeometry(r, 28), basic(0x6B4A34, {
        map: contactTex, transparent: true, opacity: op == null ? 0.42 : op, depthWrite: false
      }));
      m.rotation.x = -Math.PI / 2;
      m.position.set(x, 0.021, z);
      m.renderOrder = 1;
      scene.add(m);
      return m;
    }

    /* 러그 */
    var rug = new THREE.Mesh(geo(new THREE.CircleGeometry(1.5, 80)), mat(0xFFFFFF, { map: rugTex, roughness: 0.96 }));
    rug.rotation.x = -Math.PI / 2;
    rug.position.y = 0.014;
    rug.receiveShadow = true;
    scene.add(rug);
    var rugEdge = new THREE.Mesh(TO(1.5, 0.014, 6, 80), mat(0xE7B69A, { roughness: 0.9 }));
    rugEdge.rotation.x = Math.PI / 2;
    rugEdge.position.y = 0.016;
    scene.add(rugEdge);

    /* 햇살이 드는 바닥 무늬 */
    var sunPatch = new THREE.Mesh(geo(new THREE.PlaneGeometry(2.5, 1.7)), basic(0xFFCE96, {
      map: glowTex, transparent: true, opacity: 0.3, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    sunPatch.rotation.x = -Math.PI / 2;
    sunPatch.rotation.z = -0.5;
    sunPatch.position.set(1.35, 0.02, -0.55);
    scene.add(sunPatch);

    /* ── 나뭇잎 · 종이 · 그림 텍스처 ── */
    var leafTexes = [0, 1, 2].map(function (n) {
      return texture(128, 192, function (c, w, h) {
        c.clearRect(0, 0, w, h);
        c.beginPath();
        c.moveTo(w / 2, h - 6);
        c.bezierCurveTo(w * 0.04, h * 0.70, w * 0.11, h * 0.10, w / 2, 3);
        c.bezierCurveTo(w * 0.89, h * 0.10, w * 0.96, h * 0.70, w / 2, h - 6);
        var g = c.createLinearGradient(w * 0.2, 0, w * 0.8, h);
        if (n === 0) { g.addColorStop(0, '#77B96A'); g.addColorStop(1, '#4E8C4E'); }
        else if (n === 1) { g.addColorStop(0, '#8FCB7B'); g.addColorStop(1, '#5F9E57'); }
        else { g.addColorStop(0, '#A5D79A'); g.addColorStop(1, '#6BAE64'); }
        c.fillStyle = g; c.fill();
        c.strokeStyle = 'rgba(244,252,222,0.5)'; c.lineWidth = 2.2; c.lineCap = 'round';
        c.beginPath(); c.moveTo(w / 2, h - 12); c.lineTo(w / 2, 12); c.stroke();
        for (var i = 1; i <= 7; i++) {
          var y = h - 14 - i * (h - 30) / 7.5;
          var spd = (w * 0.46) * (1 - Math.abs(i - 3.4) / 6.2);
          c.lineWidth = 1.2;
          c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 + spd * 0.6, y - 4, w / 2 + spd, y - 12); c.stroke();
          c.beginPath(); c.moveTo(w / 2, y); c.quadraticCurveTo(w / 2 - spd * 0.6, y - 4, w / 2 - spd, y - 12); c.stroke();
        }
      });
    });
    var leafMats = leafTexes.map(function (t) {
      var m = new THREE.MeshStandardMaterial({
        map: t, transparent: true, alphaTest: 0.45, side: THREE.DoubleSide,
        roughness: 0.92, color: 0xffffff
      });
      M.push(m); return m;
    });
    function leafMat(k) { return leafMats[Math.abs(Math.round(k)) % leafMats.length]; }
    var LEAF_G = geo(new THREE.PlaneGeometry(0.22, 0.34));
    LEAF_G.translate(0, 0.17, 0);
    var UP = new THREE.Vector3(0, 1, 0);
    function leaf(p, x, y, z, dir, sc, k) {
      var m = new THREE.Mesh(LEAF_G, leafMat(k));
      m.position.set(x, y, z);
      m.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
      m.rotateY(((k || 0) * 1.7) % 6.283);
      m.scale.setScalar(sc || 1);
      p.add(m);
      return m;
    }

    var mapTex = texture(512, 320, function (c, w, h) {
      c.fillStyle = '#FBEFDD'; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(158,206,182,0.85)';
      function blob(cx, cy, rx, ry, rot) {
        c.beginPath(); c.ellipse(cx, cy, rx, ry, rot || 0, 0, Math.PI * 2); c.fill();
      }
      blob(120, 110, 46, 62, -0.2); blob(96, 176, 30, 40, 0.3);
      blob(190, 220, 26, 52, 0.15);
      blob(268, 96, 44, 34, 0.1); blob(300, 128, 30, 30, 0);
      blob(300, 210, 34, 58, 0); blob(356, 78, 62, 40, -0.1);
      blob(420, 242, 26, 20, 0.2); blob(150, 60, 26, 16, 0);
      c.fillStyle = 'rgba(233,143,114,0.5)';
      c.beginPath(); c.arc(288, 96, 5, 0, 6.3); c.fill();
      c.beginPath(); c.arc(150, 60, 4, 0, 6.3); c.fill();
      c.fillStyle = 'rgba(120,90,70,0.28)';
      for (var y = 24; y < h; y += 40) c.fillRect(0, y, w, 1);
      for (var x = 24; x < w; x += 40) c.fillRect(x, 0, 1, h);
      c.strokeStyle = 'rgba(169,118,77,0.5)'; c.lineWidth = 8;
      c.strokeRect(4, 4, w - 8, h - 8);
    });

    var menuTex = texture(320, 400, function (c, w, h) {
      c.fillStyle = '#3F3B48'; rr(c, 0, 0, w, h, 18); c.fill();
      c.fillStyle = '#F6E7D2';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '46px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
      c.fillText('☕', w / 2, 66);
      c.font = '700 40px Georgia, "Times New Roman", serif';
      c.fillText('MENU', w / 2, 130);
      c.strokeStyle = 'rgba(246,231,210,0.5)'; c.lineWidth = 2;
      c.beginPath(); c.moveTo(60, 158); c.lineTo(w - 60, 158); c.stroke();
      var items = [['AMERICANO', '2.5'], ['CAFE LATTE', '3.5'], ['CAPPUCCINO', '3.5'], ['CROISSANT', '3.0']];
      c.font = '600 21px Georgia, serif'; c.textAlign = 'left';
      items.forEach(function (it, i) {
        var y = 200 + i * 46;
        c.fillStyle = '#F6E7D2';
        c.fillText(it[0], 34, y);
        c.textAlign = 'right';
        c.fillStyle = '#F3C17E';
        c.fillText(it[1], w - 34, y);
        c.textAlign = 'left';
        c.strokeStyle = 'rgba(246,231,210,0.18)';
        c.lineWidth = 1;
        c.beginPath(); c.moveTo(34, y + 18); c.lineTo(w - 34, y + 18); c.stroke();
      });
      c.textAlign = 'center';
      c.fillStyle = '#E98F72';
      c.font = '600 20px Georgia, serif';
      c.fillText('— Danbi Lab Cafe —', w / 2, h - 40);
    });

    var paperTex = texture(512, 384, function (c, w, h) {
      c.fillStyle = '#FFFDF7'; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(120,105,125,0.55)';
      c.font = '700 22px Georgia, serif';
      c.fillText('CONTRACT', 36, 52);
      c.strokeStyle = 'rgba(120,105,125,0.25)'; c.lineWidth = 2;
      c.strokeRect(36, 70, w - 72, 1);
      c.fillStyle = 'rgba(120,105,125,0.30)';
      for (var i = 0; i < 9; i++) {
        var y = 106 + i * 26;
        c.fillRect(36, y, (w - 150) * (0.6 + (i % 4) * 0.1), 7);
      }
      c.fillStyle = 'rgba(120,105,125,0.18)';
      for (var j = 0; j < 6; j++) c.fillRect(36, 118 + j * 52, 44, 7);
      c.strokeStyle = 'rgba(206,112,88,0.85)'; c.lineWidth = 3;
      c.beginPath();
      c.moveTo(w - 210, h - 74);
      c.bezierCurveTo(w - 180, h - 116, w - 150, h - 44, w - 118, h - 84);
      c.bezierCurveTo(w - 96, h - 112, w - 74, h - 66, w - 48, h - 78);
      c.stroke();
      c.fillStyle = 'rgba(206,112,88,0.16)';
      c.beginPath(); c.arc(120, h - 74, 40, 0, Math.PI * 2); c.fill();
      c.strokeStyle = 'rgba(206,112,88,0.55)'; c.lineWidth = 3;
      c.beginPath(); c.arc(120, h - 74, 40, 0, Math.PI * 2); c.stroke();
      c.fillStyle = 'rgba(206,112,88,0.7)';
      c.font = '700 22px Georgia, serif'; c.textAlign = 'center';
      c.fillText('SIGN', 120, h - 68);
    });

    var pageTex = texture(256, 340, function (c, w, h) {
      c.fillStyle = '#FFFDF8'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(158,206,182,0.5)'; c.lineWidth = 1.5;
      for (var x = 34; x < w; x += 26) { c.beginPath(); c.moveTo(x, 24); c.lineTo(x, h - 20); c.stroke(); }
      c.strokeStyle = 'rgba(233,165,131,0.45)';
      for (var y = 44; y < h; y += 26) { c.beginPath(); c.moveTo(24, y); c.lineTo(w - 24, y); c.stroke(); }
      c.fillStyle = 'rgba(75,68,83,0.65)';
      c.font = '700 20px Georgia, serif';
      c.fillText('MONDAY', 40, 32);
      c.fillStyle = 'rgba(75,68,83,0.5)';
      c.fillRect(40, 78, 120, 6); c.fillRect(40, 130, 90, 6); c.fillRect(40, 182, 140, 6);
      c.fillStyle = 'rgba(233,143,114,0.8)';
      c.fillRect(40, 104, 70, 6);
    });

    var clockTex = texture(256, 256, function (c, w, h) {
      c.fillStyle = '#FFFDF7'; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 4, 0, Math.PI * 2); c.fill();
      c.strokeStyle = '#4B4453'; c.lineWidth = 5;
      c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 10, 0, Math.PI * 2); c.stroke();
      c.fillStyle = '#4B4453'; c.font = '700 22px Georgia, serif';
      c.textAlign = 'center'; c.textBaseline = 'middle';
      [[0, -78, '12'], [78, 0, '3'], [0, 78, '6'], [-78, 0, '9']].forEach(function (p) {
        c.fillText(p[2], w / 2 + p[0], h / 2 + p[1]);
      });
      c.strokeStyle = '#4B4453'; c.lineWidth = 6; c.lineCap = 'round';
      c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 - 26, h / 2 - 40); c.stroke();
      c.lineWidth = 4;
      c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 46, h / 2 - 26); c.stroke();
      c.strokeStyle = '#CE7058';
      c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(w / 2, h / 2); c.lineTo(w / 2 + 12, h / 2 + 54); c.stroke();
      c.fillStyle = '#CE7058';
      c.beginPath(); c.arc(w / 2, h / 2, 6, 0, Math.PI * 2); c.fill();
    });

    var calTex = texture(320, 400, function (c, w, h) {
      c.fillStyle = '#FFFDF8'; rr(c, 0, 0, w, h, 14); c.fill();
      c.fillStyle = '#E98F72'; rr(c, 0, 0, w, 74, 14); c.fill();
      c.fillRect(0, 50, w, 26);
      c.fillStyle = '#FFF7EF'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '700 34px Georgia, serif';
      c.fillText('NOVEMBER', w / 2, 38);
      c.fillStyle = '#6C6478'; c.font = '600 15px Georgia, serif';
      c.fillText('2026', w / 2, 96);
      var days = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      c.font = '700 14px Georgia, serif';
      days.forEach(function (d, i) {
        c.fillStyle = i === 0 ? '#CE7058' : '#8A8290';
        c.fillText(d, 30 + i * 44, 126);
      });
      var n = 1;
      for (var r = 0; r < 5; r++) {
        for (var i2 = 0; i2 < 7; i2++) {
          var x = 30 + i2 * 44, y = 160 + r * 46;
          if (n > 30) break;
          c.fillStyle = '#6C6478';
          c.font = '600 17px Georgia, serif';
          c.fillText(String(n), x, y);
          if (n === 18) {
            c.beginPath(); c.arc(x, y, 17, 0, Math.PI * 2);
            c.strokeStyle = '#E98F72'; c.lineWidth = 3; c.stroke();
          }
          n++;
        }
      }
      c.fillStyle = 'rgba(158,206,182,0.28)';
      rr(c, 30, h - 40, w - 60, 6, 3); c.fill();
    });

    var globeTex = texture(512, 256, function (c, w, h) {
      var g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#BBDFF2'); g.addColorStop(1, '#8FC8E0');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(168,205,150,0.95)';
      function blob(cx, cy, rx, ry, rot) { c.beginPath(); c.ellipse(cx, cy, rx, ry, rot || 0, 0, Math.PI * 2); c.fill(); }
      blob(96, 70, 54, 34, -0.2); blob(110, 150, 30, 44, 0.2);
      blob(200, 190, 22, 40, 0.1);
      blob(250, 70, 42, 30, 0.1);
      blob(280, 120, 34, 46, 0);
      blob(330, 64, 56, 32, -0.1);
      blob(390, 190, 26, 22, 0.2);
      blob(430, 90, 30, 20, 0);
      c.fillStyle = 'rgba(255,255,255,0.35)';
      blob(90, 40, 44, 12, 0); blob(300, 30, 60, 10, 0);
      c.strokeStyle = 'rgba(120,150,170,0.28)'; c.lineWidth = 1.6;
      for (var y = 32; y < h; y += 32) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
      for (var x = 32; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); }
    });

    var phoneTex = texture(256, 512, function (c, w, h) {
      c.fillStyle = '#F4F8F4'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, 60);
      c.fillStyle = '#6C6478'; c.font = '700 20px Georgia, serif';
      c.fillText('Danbi', 20, 38);
      c.fillStyle = '#9ECEB6';
      rr(c, 70, 88, 156, 62, 22); c.fill();
      c.fillStyle = '#3F3B48'; c.font = '600 17px "Malgun Gothic", sans-serif';
      c.fillText('Hi! How much', 82, 116); c.fillText('is the latte?', 82, 138);
      c.fillStyle = '#FFE0D3';
      rr(c, 26, 176, 190, 84, 22); c.fill();
      c.fillStyle = '#8A3E28';
      c.fillText('라떼 3,500원입니다 :)', 38, 206);
      c.fillText('Take-out possible!', 38, 232);
      c.fillStyle = '#9ECEB6';
      rr(c, 96, 286, 130, 52, 22); c.fill();
      c.fillStyle = '#3F3B48';
      c.fillText('Thank you!', 110, 316);
      c.fillStyle = '#EDE6DC';
      rr(c, 22, 456, 212, 34, 17); c.fill();
    });

    var coverTex = texture(320, 440, function (c, w, h) {
      var g = c.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, '#F6D9C4'); g.addColorStop(0.55, '#F3C9C9'); g.addColorStop(1, '#D9CBE8');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = 'rgba(255,255,255,0.5)';
      rr(c, 24, 24, w - 48, h - 48, 18); c.fill();
      c.fillStyle = '#8A3E28'; c.textAlign = 'center';
      c.font = '700 21px "Malgun Gothic", sans-serif';
      c.fillText('단비랩 전자책', w / 2, 92);
      c.fillStyle = '#3F3B48';
      c.font = '800 40px "Malgun Gothic", sans-serif';
      c.fillText('AI로 하루', w / 2, 164);
      c.fillText('30분 줄이기', w / 2, 214);
      c.strokeStyle = 'rgba(233,143,114,0.8)'; c.lineWidth = 4;
      c.beginPath(); c.moveTo(70, 244); c.lineTo(w - 70, 244); c.stroke();
      c.fillStyle = '#6C6478'; c.font = '600 19px "Malgun Gothic", sans-serif';
      c.fillText('가게 홍보부터 계약서까지', w / 2, 284);
      c.font = '54px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
      c.fillText('🤖', w / 2, 356);
      c.fillStyle = '#8A3E28'; c.font = '700 20px "Malgun Gothic", sans-serif';
      c.fillText('Danbi Lab', w / 2, 404);
    });

    var artTex1 = texture(256, 192, function (c, w, h) {
      var g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#F7E3C8'); g.addColorStop(1, '#EFC9B4');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      c.fillStyle = '#F6B98F'; c.beginPath(); c.arc(w * 0.68, h * 0.42, 26, 0, 6.3); c.fill();
      c.fillStyle = 'rgba(158,206,182,0.9)';
      c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * 0.7); c.quadraticCurveTo(w * 0.3, h * 0.5, w * 0.55, h * 0.78); c.quadraticCurveTo(w * 0.8, h * 0.62, w, h * 0.82); c.lineTo(w, h); c.fill();
      c.fillStyle = 'rgba(206,160,120,0.5)';
      c.beginPath(); c.moveTo(0, h); c.lineTo(0, h * 0.86); c.quadraticCurveTo(w * 0.5, h * 0.8, w, h * 0.9); c.lineTo(w, h); c.fill();
    });

    var artTex2 = texture(256, 320, function (c, w, h) {
      c.fillStyle = '#FBEFE2'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#E9A583';
      rr(c, 40, 60, 70, 200, 8); c.fill();
      c.fillStyle = '#9ECEB6';
      rr(c, 118, 100, 44, 160, 8); c.fill();
      c.fillStyle = '#C7B7E4';
      rr(c, 170, 130, 46, 130, 8); c.fill();
      c.fillStyle = 'rgba(75,68,83,0.35)';
      c.font = '700 16px Georgia, serif';
      c.fillText('STUDIO', 40, 40);
    });

    /* ── 벽 · 창문 · 선반 ── */
    var ANGLES = [0.52, 1.5708, 2.6216, 3.6724, 4.7232, 5.7740];

    function faceGroup(th, r) {
      var g = new THREE.Group();
      g.position.set(Math.sin(th) * r, 0, Math.cos(th) * r);
      g.rotation.y = th + Math.PI;
      scene.add(g);
      return g;
    }
    function glowSprite(t, sx, sy, op, col) {
      var m = new THREE.SpriteMaterial({
        map: t, color: col == null ? 0xFFFFFF : col, transparent: true, opacity: op,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      M.push(m);
      var s = new THREE.Sprite(m);
      s.scale.set(sx, sy, 1);
      return s;
    }

    var skyTex = texture(256, 256, function (c, w, h) {
      var g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, '#FFF3D6');
      g.addColorStop(0.55, '#FBE4BE');
      g.addColorStop(1, '#EFCFA2');
      c.fillStyle = g; c.fillRect(0, 0, w, h);
      for (var i = 0; i < 26; i++) {
        c.beginPath();
        c.ellipse(Math.random() * w, h * (0.35 + Math.random() * 0.7), 14 + Math.random() * 30, 9 + Math.random() * 18, Math.random() * 3, 0, Math.PI * 2);
        c.fillStyle = 'rgba(150,178,116,' + (0.10 + Math.random() * 0.20) + ')';
        c.fill();
      }
      c.fillStyle = 'rgba(255,255,255,0.7)';
      c.beginPath(); c.arc(w * 0.68, h * 0.18, 30, 0, Math.PI * 2); c.fill();
    });

    var marbleTex = texture(64, 256, function (c, w, h) {
      c.fillStyle = '#F0DFC6'; c.fillRect(0, 0, w, h);
      for (var x = 0; x < w; x += 8) {
        c.fillStyle = x % 16 ? 'rgba(210,183,151,0.34)' : 'rgba(255,250,238,0.42)';
        c.fillRect(x, 0, 4, h);
      }
    }, 4, 1);

    function archShape(w, straight) {
      var s = new THREE.Shape();
      s.moveTo(-w / 2, 0);
      s.lineTo(-w / 2, straight);
      s.absarc(0, straight, w / 2, Math.PI, 0, true);
      s.lineTo(w / 2, 0);
      s.closePath();
      return s;
    }
    function archRing(wOut, strOut, wIn, strIn) {
      var s = archShape(wOut, strOut);
      s.holes.push(archShape(wIn, strIn));
      var bev = 0.008;
      var g = new THREE.ExtrudeGeometry(s, {
        depth: 0.05, bevelEnabled: true, bevelSize: bev, bevelThickness: bev,
        bevelSegments: 1, curveSegments: 18
      });
      G.push(g);
      return g;
    }

    /* 벽 조각은 자기 재료만 페이드시켜야 하므로, 공용 재료는 벽마다 복제해 씁니다. */
    var preBayMats = M.slice();

    var bookCols = [0xE08E7E, 0xF3CF8B, 0x9EC2E0, 0xB7A8DC, 0x8FC7A8, 0xE8B2BE, 0xD9C6A5, 0xA6C6BF];
    var bookMats = bookCols.map(function (c) { return mat(c, { roughness: 0.86 }); });

    function bookRow(p, x0, x1, y, z, maxH, seed) {
      var x = x0, k = seed || 0;
      while (x < x1 - 0.02) {
        var bw = 0.032 + ((k * 37) % 7) * 0.008;
        var hh = maxH * (0.72 + ((k * 53) % 5) * 0.06);
        var lean = ((k * 29) % 9) === 0 ? 0.22 : 0;
        bx(p, bw, hh, 0.15 + (k % 3) * 0.012, bookMats[(k * 3) % bookMats.length], x + bw / 2, y + hh / 2, z, 0, 0, lean);
        if (k % 4 === 0) bx(p, bw * 0.6, hh * 0.045, 0.005, MAT.paper, x + bw / 2, y + hh * 0.8, z + 0.083, 0, 0, lean);
        x += bw + 0.005;
        k++;
      }
    }

    var curtainMat = mat(0xE9A88F, { roughness: 0.94 });
    function makeWindow(g, w, straight, sill, withCurtain) {
      var r = w / 2;
      var zz = 0.02;
      var fr = new THREE.Mesh(archRing(w + 0.12, straight, w, straight), mat(0xF4E3CE, { roughness: 0.7 }));
      fr.position.set(0, sill, zz);
      g.add(fr);
      var glassMat = basic(0xFFFFFF, { map: skyTex, toneMapped: true });
      var gl = new THREE.Mesh(PL(w, straight), glassMat);
      gl.position.set(0, sill + straight / 2, zz - 0.006);
      g.add(gl);
      var gc = new THREE.Mesh(geo(new THREE.CircleGeometry(r, 28, 0, Math.PI)), glassMat);
      gc.position.set(0, sill + straight, zz - 0.006);
      g.add(gc);
      bx(g, 0.02, straight + r * 0.94, 0.012, MAT.woodL, 0, sill + (straight + r * 0.94) / 2, zz + 0.045);
      bx(g, w, 0.02, 0.012, MAT.woodL, 0, sill + straight * 0.55, zz + 0.045);
      bx(g, w + 0.26, 0.05, 0.14, MAT.woodL, 0, sill - 0.03, zz + 0.05);
      var gl2 = glowSprite(glowTex, w * 1.9, (straight + r) * 1.45, 0.3, 0xFFEDC6);
      gl2.position.set(0, sill + straight * 0.55, zz + 0.1);
      g.add(gl2);
      if (withCurtain) {
        bx(g, w + 0.66, 0.022, 0.022, MAT.woodD, 0, sill + 1.26, zz + 0.12);
        [-1, 1].forEach(function (s) {
          var cg = new THREE.Group();
          cg.position.set(s * (w / 2 + 0.17), sill + 0.62, zz + 0.12);
          cg.rotation.z = s * 0.02;
          for (var i = 0; i < 3; i++) {
            bx(cg, 0.072, 1.24 - i * 0.04, 0.05, curtainMat, s * (i * 0.062), 0, 0);
          }
          g.add(cg);
        });
      }
      return fr;
    }

    var bayDefs = [
      { kind: 'window' }, { kind: 'window' }, { kind: 'window' },
      { kind: 'shelves' }, { kind: 'art' }, { kind: 'library' }
    ];
    var bayGroups = [];

    ANGLES.forEach(function (th, i) {
      var panelMat = new THREE.MeshStandardMaterial({
        color: 0xFFFFFF, map: wallTex, roughness: 0.94,
        side: THREE.DoubleSide, transparent: true, opacity: 1
      });
      M.push(panelMat);
      var panel = new THREE.Mesh(geo(new THREE.CylinderGeometry(ROOM, ROOM, WALL_H, 22, 1, true, th - BAY / 2 + 0.012, BAY - 0.024)), panelMat);
      panel.position.y = WALL_H / 2;
      scene.add(panel);

      var crownMat = new THREE.MeshStandardMaterial({ color: 0xF7E7D3, roughness: 0.8, side: THREE.DoubleSide, transparent: true, opacity: 1 });
      M.push(crownMat);
      var crown = new THREE.Mesh(geo(new THREE.CylinderGeometry(ROOM - 0.02, ROOM - 0.02, 0.07, 22, 1, true, th - BAY / 2 + 0.012, BAY - 0.024)), crownMat);
      crown.position.y = WALL_H - 0.035;
      scene.add(crown);

      var baseMat = new THREE.MeshStandardMaterial({ color: 0xF2E0C9, roughness: 0.85, side: THREE.DoubleSide, transparent: true, opacity: 1 });
      M.push(baseMat);
      var base = new THREE.Mesh(geo(new THREE.CylinderGeometry(ROOM - 0.015, ROOM - 0.015, 0.13, 22, 1, true, th - BAY / 2 + 0.012, BAY - 0.024)), baseMat);
      base.position.y = 0.065;
      scene.add(base);

      var g = faceGroup(th, ROOM - 0.03);
      var d = bayDefs[i];
      if (d.kind === 'window') makeWindow(g, 1.12, 0.80, 0.52, i !== 2);
      if (d.kind === 'shelves') {
        [1.02, 1.52].forEach(function (sy, si) {
          bx(g, 1.42, 0.045, 0.24, MAT.woodL, 0, sy, 0.15);
          bx(g, 1.42, 0.03, 0.03, MAT.woodD, 0, sy - 0.02, 0.265);
          [-0.62, 0.62].forEach(function (sx) { bx(g, 0.04, 0.12, 0.2, MAT.woodD, sx, sy - 0.08, 0.12); });
          if (si === 0) {
            bookRow(g, -0.6, -0.14, sy + 0.022, 0.15, 0.28, 3);
            cy(g, 0.055, 0.05, 0.14, 12, MAT.sage, 0.16, sy + 0.09, 0.15);
            cy(g, 0.035, 0.035, 0.05, 12, MAT.woodD, 0.16, sy + 0.18, 0.15);
            cy(g, 0.07, 0.055, 0.13, 14, mat(0xEBD9C1), 0.36, sy + 0.085, 0.15);
            sp(g, 0.045, MAT.coral, 0.36, sy + 0.2, 0.15);
            bx(g, 0.16, 0.2, 0.02, MAT.paper, 0.56, sy + 0.12, 0.12, 0, -0.14, 0);
          } else {
            cy(g, 0.05, 0.06, 0.1, 12, MAT.terra, -0.5, sy + 0.07, 0.15);
            for (var li = 0; li < 5; li++) {
              var aa = li / 5 * Math.PI * 2;
              leaf(g, -0.5 + Math.cos(aa) * 0.02, sy + 0.12, 0.15 + Math.sin(aa) * 0.02,
                new THREE.Vector3(Math.cos(aa) * 0.7, 0.8, Math.sin(aa) * 0.7), 0.5, li);
            }
            bookRow(g, -0.16, 0.5, sy + 0.022, 0.15, 0.26, 7);
            bx(g, 0.1, 0.12, 0.1, MAT.brass, 0.66, sy + 0.06, 0.15);
          }
        });
        bx(g, 0.32, 0.4, 0.03, MAT.woodD, 0, 1.8, 0.02);
        var art = new THREE.Mesh(PL(0.27, 0.35), basic(0xFFFFFF, { map: artTex2, toneMapped: false }));
        art.position.set(0, 1.8, 0.04);
        g.add(art);
      }
      if (d.kind === 'art') {
        bx(g, 1.3, 0.84, 0.05, MAT.woodD, 0, 1.3, 0.02);
        var art2 = new THREE.Mesh(PL(1.22, 0.74), basic(0xFFFFFF, { map: mapTex, toneMapped: false }));
        art2.position.set(0, 1.3, 0.048);
        g.add(art2);
        bx(g, 1.24, 0.06, 0.28, MAT.woodL, 0, 0.62, 0.16);
        [-0.4, 0, 0.4].forEach(function (sx, si) {
          bx(g, 0.34, 0.3, 0.03, [MAT.mint, MAT.blush, MAT.yellow][si], sx, 0.79, 0.04);
          bx(g, 0.28, 0.22, 0.02, MAT.paper, sx, 0.79, 0.058);
        });
        bx(g, 1.24, 0.04, 0.2, MAT.woodD, 0, 0.55, 0.14);
      }
      if (d.kind === 'library') {
        bx(g, 1.62, 1.62, 0.04, MAT.woodD, 0, 0.85, 0.02);
        [0.06, 0.44, 0.82, 1.2, 1.58].forEach(function (sy, si) {
          bx(g, 1.68, 0.05, 0.3, MAT.wood, 0, sy, 0.19);
          if (si < 4) bookRow(g, -0.76, 0.76, sy + 0.026, 0.19, 0.3, si * 5 + 2);
          if (si === 1) {
            cy(g, 0.05, 0.05, 0.12, 12, MAT.coral, 0.64, sy + 0.09, 0.19);
            sp(g, 0.04, MAT.sage, 0.64, sy + 0.18, 0.19);
          }
        });
        [-0.83, 0.83].forEach(function (sx) { bx(g, 0.07, 1.64, 0.32, MAT.woodD, sx, 0.85, 0.19); });
      }

      var mats = [panelMat, crownMat, baseMat];
      g.traverse(function (o) {
        if (!o.isMesh || !o.material) return;
        var m = o.material;
        if (preBayMats.indexOf(m) !== -1) {
          m = m.clone();
          M.push(m);
          o.material = m;
        }
        if (m.userData.baseOp == null) m.userData.baseOp = m.opacity == null ? 1 : m.opacity;
        m.transparent = true;
        if (mats.indexOf(m) === -1) mats.push(m);
      });
      bayGroups.push({ th: th, panel: panel, crown: crown, base: base, decor: g, mats: mats, fade: 1 });
    });

    /* ── 기둥 · 링 · 전구 ── */
    var colGeo = geo(new THREE.CylinderGeometry(0.098, 0.116, 2.02, 18));
    var colMat = mat(0xFFFFFF, { map: marbleTex, roughness: 0.78 });
    var bulbMat = mat(0xFFE6B4, { emissive: 0xFFB863, emissiveIntensity: 0.9, roughness: 0.45 });
    var cords = [];
    var colShared = M.slice();
    var cols = [];
    ANGLES.forEach(function (th, i) {
      var a = th + BAY / 2;
      var g = new THREE.Group();
      g.position.set(Math.sin(a) * (ROOM - 0.24), 0, Math.cos(a) * (ROOM - 0.24));
      scene.add(g);
      contact(g.position.x, g.position.z, 0.32, 0.3);
      bx(g, 0.34, 0.05, 0.34, MAT.cream2, 0, 0.025, 0);
      cy(g, 0.155, 0.185, 0.09, 20, MAT.cream2, 0, 0.09, 0);
      var shaft = new THREE.Mesh(colGeo, colMat);
      shaft.position.y = 1.16;
      g.add(shaft);
      cy(g, 0.15, 0.12, 0.06, 20, MAT.cream2, 0, 2.2, 0);
      bx(g, 0.3, 0.06, 0.3, MAT.cream2, 0, 2.26, 0);
      bx(g, 0.34, 0.035, 0.34, MAT.cream2, 0, 2.3, 0);
      if (i % 2 === 0) {
        cy(g, 0.13, 0.1, 0.16, 14, MAT.terra, 0.22, 0.08, 0.06);
        for (var k = 0; k < 6; k++) {
          var aa = k / 6 * Math.PI * 2;
          leaf(g, 0.22 + Math.cos(aa) * 0.04, 0.15, 0.06 + Math.sin(aa) * 0.04,
            new THREE.Vector3(Math.cos(aa) * 0.8, 0.85, Math.sin(aa) * 0.8), 0.62, k);
        }
      }
      var cmats = [];
      g.traverse(function (o) {
        if (!o.isMesh || !o.material) return;
        var m = o.material;
        if (colShared.indexOf(m) !== -1) { m = m.clone(); M.push(m); o.material = m; }
        if (m.userData.baseOp == null) m.userData.baseOp = m.opacity == null ? 1 : m.opacity;
        m.transparent = true;
        if (cmats.indexOf(m) === -1) cmats.push(m);
      });
      cols.push({ a: a, g: g, mats: cmats, fade: 1 });
    });

    var ringBeam = new THREE.Mesh(TO(ROOM - 0.24, 0.045, 8, 96), MAT.woodD);
    ringBeam.rotation.x = Math.PI / 2;
    ringBeam.position.y = 2.38;
    scene.add(ringBeam);
    var ringInner = new THREE.Mesh(TO(ROOM - 0.29, 0.012, 6, 96), MAT.brass);
    ringInner.rotation.x = Math.PI / 2;
    ringInner.position.y = 2.345;
    scene.add(ringInner);

    ANGLES.forEach(function (th, i) {
      var a = th + BAY / 2;
      var x = Math.sin(a) * (ROOM - 0.32), z = Math.cos(a) * (ROOM - 0.32);
      cy(scene, 0.005, 0.005, 0.26, 6, MAT.ink, x, 2.25, z);
      sp(scene, 0.05, bulbMat, x, 2.1, z, 1, 1.16, 1);
      var gl = glowSprite(glowTex, 0.66, 0.66, 0.45, 0xFFC98A);
      gl.position.set(x, 2.1, z);
      scene.add(gl);
      if (i % 2 === 0) {
        for (var k = 0; k < 7; k++) {
          var t = k / 7;
          leaf(scene, x + Math.sin(k * 1.7) * 0.07, 2.34 - t * 0.33, z + Math.cos(k * 1.3) * 0.07,
            new THREE.Vector3(Math.sin(k * 1.7) * 0.6, -0.75, Math.cos(k * 1.3) * 0.6), 0.5, k);
        }
      }
    });

    /* ── 소품들 ── */
    var ST_R = 1.98;
    var props = [];

    function mug(g, x, y, z, col, ry) {
      var c = col == null ? 0xFFFCF7 : col;
      cy(g, 0.075, 0.065, 0.012, 18, MAT.paper, x, y + 0.006, z);
      cy(g, 0.052, 0.044, 0.075, 16, mat(c), x, y + 0.05, z);
      cy(g, 0.046, 0.046, 0.006, 16, MAT.woodD, x, y + 0.083, z);
      var h = put(g, new THREE.Mesh(TO(0.032, 0.008, 6, 14), mat(c)), x + 0.055, y + 0.05, z, 0, Math.PI / 2, 0);
      return h;
    }
    function bush(p, cx, cy0, cz, count, radius, height, sc, seed) {
      for (var i = 0; i < count; i++) {
        var a = i * 2.399 + (seed || 0);
        var t = i / count;
        var rad = radius * (0.2 + t * 0.85);
        var yy = cy0 + height * (0.2 + Math.max(0, Math.sin(t * Math.PI * 1.05)));
        var dir = new THREE.Vector3(Math.cos(a) * (1 - t * 0.25), 0.8 + (i % 3) * 0.28, Math.sin(a) * (1 - t * 0.25));
        leaf(p, cx + Math.cos(a) * rad * 0.5, yy, cz + Math.sin(a) * rad * 0.5, dir, sc * (0.82 + (i % 3) * 0.14), i + (seed || 0));
      }
      for (var s = 0; s < 5; s++) {
        var aa = s * 1.7 + (seed || 0);
        cy(p, 0.008, 0.012, height * 0.7, 6, MAT.leafD, cx + Math.cos(aa) * 0.05, cy0 + height * 0.35, cz + Math.sin(aa) * 0.05,
          0, 0, 0).rotation.z = Math.cos(aa) * 0.2;
      }
    }

    /* ① 카페 · 가게 홍보 */
    function stCafe(g) {
      /* 테이블 */
      cy(g, 0.5, 0.47, 0.055, 36, MAT.woodL, 0.02, 0.555, 0.04);
      cy(g, 0.055, 0.075, 0.52, 16, MAT.woodD, 0.02, 0.27, 0.04);
      cy(g, 0.23, 0.27, 0.035, 26, MAT.woodD, 0.02, 0.018, 0.04);
      cy(g, 0.33, 0.33, 0.004, 36, MAT.cream, 0.02, 0.585, 0.04);

      /* 에스프레소 머신 */
      var em = new THREE.Group();
      em.position.set(0.04, 0.586, -0.04);
      em.rotation.y = 0.18;
      g.add(em);
      put(em, rbox(0.4, 0.26, 0.28, 0.035, 0xEDE7DE, { roughness: 0.42, metalness: 0.22 }), 0, 0.14, 0);
      bx(em, 0.38, 0.02, 0.26, MAT.metal, 0, 0.275, 0);
      bx(em, 0.4, 0.028, 0.012, MAT.coralD, 0, 0.2, 0.142);
      bx(em, 0.34, 0.022, 0.16, MAT.metal, 0, 0.012, 0.14);
      bx(em, 0.3, 0.008, 0.1, mat(0x8E8578), 0, 0.026, 0.13);
      cy(em, 0.038, 0.042, 0.06, 14, MAT.metal, 0.09, 0.05, 0.1);
      var pf = cy(em, 0.026, 0.026, 0.1, 10, MAT.ink, 0.09, 0.03, 0.15, Math.PI / 2);
      cy(em, 0.014, 0.014, 0.09, 8, MAT.ink, 0.09, 0.03, 0.22, 0, 0, Math.PI / 2);
      /* 두 잔 */
      cy(em, 0.026, 0.02, 0.035, 12, MAT.paper, 0.06, 0.02, 0.13);
      cy(em, 0.026, 0.02, 0.035, 12, MAT.paper, 0.12, 0.02, 0.13);
      /* 스팀 완드 */
      cy(em, 0.008, 0.01, 0.14, 8, MAT.metal, -0.17, 0.05, 0.06, 0, 0, 0.35);
      /* 계기판 · 버튼 */
      cy(em, 0.032, 0.032, 0.014, 16, MAT.metal, 0, 0.2, 0.15, Math.PI / 2);
      cy(em, 0.024, 0.024, 0.004, 16, MAT.paper, 0, 0.2, 0.158, Math.PI / 2);
      var btn = mat(0xE98F72, { emissive: 0xC4553A, emissiveIntensity: 0.5 });
      [0.13, 0.17, 0.21].forEach(function (x, i) { sp(em, 0.009, btn, x, 0.235 - (i === 2 ? 0.02 : 0), 0.141); });
      /* 컵 워머 위 컵 */
      cy(em, 0.03, 0.026, 0.05, 12, MAT.paper, -0.11, 0.31, -0.03);
      cy(em, 0.03, 0.026, 0.05, 12, MAT.paper, -0.02, 0.31, 0.02);

      /* 테이블 위 잔 · 크루아상 */
      mug(g, -0.19, 0.588, 0.19, 0xFFFCF7, 0);
      cy(g, 0.1, 0.1, 0.012, 20, MAT.paper, 0.3, 0.59, 0.19);
      var cr = put(g, new THREE.Mesh(TO(0.06, 0.026, 8, 14, Math.PI), MAT.yellow), 0.3, 0.61, 0.19, -Math.PI / 2, 0, 0.4);
      cr.scale.set(1, 1, 0.8);

      /* 메뉴 입간판 */
      var mb = new THREE.Group();
      mb.position.set(-0.7, 0, 0.12);
      mb.rotation.y = 0.55;
      g.add(mb);
      var bd = put(mb, rbox(0.52, 0.62, 0.035, 0.02, 0x3F3B48), 0, 0.5, 0);
      bd.rotation.x = -0.06;
      var face = new THREE.Mesh(PL(0.46, 0.55), basic(0xFFFFFF, { map: menuTex, toneMapped: false }));
      face.position.set(0, 0.5, 0.025);
      face.rotation.x = -0.06;
      mb.add(face);
      bx(mb, 0.44, 0.03, 0.03, MAT.woodD, 0, 0.19, 0.02);
      [-0.2, 0.2].forEach(function (x) { bx(mb, 0.035, 0.2, 0.035, MAT.woodD, x, 0.09, 0.02); });
      bx(mb, 0.46, 0.03, 0.03, MAT.woodD, 0, 0.86, 0.02);
      [0.07, -0.07].forEach(function (x) {
        bx(mb, 0.035, 0.3, 0.035, MAT.woodD, x, 0.32, -0.1, 0.22);
      });

      /* 카트 · 그라인더 */
      var cart = new THREE.Group();
      cart.position.set(0.78, 0, -0.16);
      cart.rotation.y = -0.35;
      g.add(cart);
      bx(cart, 0.5, 0.04, 0.38, MAT.woodL, 0, 0.44, 0);
      bx(cart, 0.5, 0.04, 0.38, MAT.woodL, 0, 0.16, 0);
      [[-0.21, -0.15], [0.21, -0.15], [-0.21, 0.15], [0.21, 0.15]].forEach(function (p) {
        bx(cart, 0.038, 0.2, 0.038, MAT.woodD, p[0], 0.3, p[1]);
        cy(cart, 0.036, 0.036, 0.03, 10, MAT.ink, p[0], 0.035, p[1], Math.PI / 2, 0, Math.PI / 2);
      });
      cy(cart, 0.075, 0.085, 0.17, 16, MAT.inkSoft, -0.1, 0.55, 0);
      cy(cart, 0.085, 0.028, 0.1, 16, MAT.glass, -0.1, 0.69, 0);
      cy(cart, 0.062, 0.062, 0.02, 14, MAT.ink, -0.1, 0.74, 0);
      cy(cart, 0.02, 0.02, 0.06, 8, MAT.woodD, -0.1, 0.6, 0.08, 0, 0, Math.PI / 2);
      put(cart, rbox(0.14, 0.2, 0.1, 0.02, 0xC9A15E), 0.13, 0.56, 0.02, 0, 0.25, 0);
      put(cart, rbox(0.13, 0.17, 0.09, 0.02, 0xD2765C), 0.13, 0.54, -0.12, 0, 0.4, 0);
      cy(cart, 0.06, 0.06, 0.12, 14, MAT.metal, -0.13, 0.56, 0.16);
      [0, 1, 2].forEach(function (k) {
        cy(cart, 0.05, 0.045, 0.06, 14, MAT.paper, -0.16 + k * 0.07, 0.2, 0.02);
      });
      bx(cart, 0.3, 0.16, 0.22, mat(0xEBD9C1), 0.04, 0.26, 0.02);

      /* 스툴 */
      cy(g, 0.17, 0.16, 0.05, 20, MAT.cream2, -0.16, 0.44, 0.68);
      cy(g, 0.15, 0.15, 0.04, 20, MAT.rose, -0.16, 0.48, 0.68);
      [-1, 0, 1].forEach(function (k) {
        cy(g, 0.018, 0.022, 0.42, 8, MAT.woodD, -0.16 + k * 0.09, 0.21, 0.68, 0, 0, k * 0.12);
      });
      cy(g, 0.13, 0.13, 0.02, 16, MAT.woodD, -0.16, 0.02, 0.68);
    }

    /* ② 어려운 계약서 */
    function stDoc(g) {
      /* 책상 */
      put(g, rbox(1.0, 0.06, 0.52, 0.02, 0xE4BE94), 0.02, 0.54, 0.02);
      [[-0.45, -0.2], [0.45, -0.2], [-0.45, 0.22], [0.45, 0.22]].forEach(function (p) {
        bx(g, 0.055, 0.51, 0.055, MAT.woodD, p[0] + 0.02, 0.255, p[1] + 0.02);
      });
      put(g, rbox(0.32, 0.14, 0.44, 0.015, 0xCE9C6E), -0.26, 0.41, 0.02);
      [-1, 1].forEach(function (s) { sp(g, 0.014, MAT.brass, -0.26 + s * 0.06, 0.41, 0.24); });
      bx(g, 0.5, 0.02, 0.44, MAT.woodD, 0.22, 0.5, 0.02);

      /* 의자 */
      var ch = new THREE.Group();
      ch.position.set(0.1, 0, -0.46);
      ch.rotation.y = -0.12;
      g.add(ch);
      put(ch, rbox(0.42, 0.07, 0.4, 0.03, 0xD2765C), 0, 0.44, 0);
      put(ch, rbox(0.42, 0.4, 0.08, 0.04, 0xE98F72), 0, 0.64, -0.18, -0.12);
      [-0.17, 0.17].forEach(function (x) { bx(ch, 0.05, 0.42, 0.05, MAT.woodD, x, 0.21, 0.16); });
      [-0.17, 0.17].forEach(function (x) { bx(ch, 0.05, 0.42, 0.05, MAT.woodD, x, 0.21, -0.14); });

      /* 서류 */
      var p1 = new THREE.Mesh(PL(0.38, 0.28), basic(0xFFFFFF, { map: paperTex, toneMapped: false }));
      p1.rotation.set(-Math.PI / 2, 0, 0.1);
      p1.position.set(-0.05, 0.574, 0.13);
      g.add(p1);
      var p2 = new THREE.Mesh(PL(0.34, 0.26), basic(0xFFFFFF, { map: paperTex, toneMapped: false }));
      p2.rotation.set(-Math.PI / 2, 0, -0.24);
      p2.position.set(0.02, 0.578, 0.02);
      g.add(p2);
      bx(g, 0.36, 0.012, 0.27, MAT.paper, -0.16, 0.566, -0.1, 0, 0.2, 0);

      /* 만년필 · 잉크 · 안경 */
      var pen = cy(g, 0.011, 0.011, 0.17, 8, MAT.ink, 0.16, 0.59, 0.2, 0, 0, Math.PI / 2 - 0.35);
      put(g, new THREE.Mesh(CO(0.011, 0.03, 8), MAT.brass), 0.245, 0.585, 0.13, 0, 0, Math.PI / 2 + 0.35);
      cy(g, 0.035, 0.04, 0.05, 12, MAT.ink, 0.3, 0.6, 0.03);
      cy(g, 0.03, 0.03, 0.02, 12, MAT.brass, 0.3, 0.63, 0.03);
      [-1, 1].forEach(function (s) {
        put(g, new THREE.Mesh(TO(0.032, 0.006, 6, 16), MAT.ink), -0.02 + s * 0.048, 0.58, 0.21, Math.PI / 2, 0, 0);
      });
      bx(g, 0.02, 0.006, 0.006, MAT.ink, -0.02, 0.58, 0.21);

      /* 서류꽂이 */
      var fh = new THREE.Group();
      fh.position.set(-0.36, 0.57, -0.1);
      fh.rotation.y = 0.2;
      g.add(fh);
      bx(fh, 0.26, 0.02, 0.18, MAT.woodD, 0, 0, 0);
      [-1, 1].forEach(function (s) { bx(fh, 0.02, 0.26, 0.18, MAT.woodD, s * 0.13, 0.13, 0); });
      [MAT.mint, MAT.yellow, MAT.blush].forEach(function (m, i) {
        bx(fh, 0.035, 0.2, 0.16, m, -0.06 + i * 0.06, 0.11, 0, 0, 0, 0.04 * (i - 1));
      });

      /* 스탬프 · 책 */
      cy(g, 0.03, 0.03, 0.05, 12, MAT.coralD, 0.32, 0.59, 0.14);
      cy(g, 0.012, 0.014, 0.05, 8, MAT.woodD, 0.32, 0.64, 0.14);
      bx(g, 0.2, 0.026, 0.14, MAT.lilac, 0.35, 0.575, -0.12, 0, 0.3, 0);
      bx(g, 0.18, 0.022, 0.13, MAT.sage, 0.35, 0.6, -0.12, 0, 0.2, 0);

      /* 스탠드 */
      var lp = new THREE.Group();
      lp.position.set(0.34, 0.57, -0.16);
      g.add(lp);
      cy(lp, 0.07, 0.08, 0.025, 16, MAT.metal, 0, 0.012, 0);
      cy(lp, 0.012, 0.012, 0.3, 8, MAT.metal, 0, 0.17, 0, 0, 0, -0.24);
      cy(lp, 0.012, 0.012, 0.24, 8, MAT.metal, 0.09, 0.4, 0, 0, 0, 0.9);
      var shade = put(lp, new THREE.Mesh(geo(new THREE.ConeGeometry(0.1, 0.11, 18, 1, true)), mat(0xFFF0D2, { side: THREE.DoubleSide, roughness: 0.6, emissive: 0xFFC68E, emissiveIntensity: 0.35 })), 0.17, 0.48, 0, 0, 0, 0.5);
      sp(lp, 0.035, mat(0xFFF6DF, { emissive: 0xFFD08E, emissiveIntensity: 1 }), 0.17, 0.45, 0);
      var deskLight = new THREE.PointLight(0xFFCB92, 0.5, 2.4, 2);
      deskLight.position.set(0.34, 1.02, -0.16);
      g.add(deskLight);
    }

    /* ③ 작물 · 화분 상태 */
    function stPlant(g) {
      cy(g, 0.2, 0.19, 0.34, 26, MAT.terra, 0, 0.19, 0);
      cy(g, 0.3, 0.29, 0.07, 26, MAT.terra, 0, 0.4, 0);
      cy(g, 0.28, 0.28, 0.01, 26, MAT.terraD, 0, 0.44, 0);
      cy(g, 0.27, 0.27, 0.01, 26, MAT.soil, 0, 0.445, 0);
      bush(g, 0, 0.44, 0, 16, 0.3, 0.52, 1.05, 0.4);
      bush(g, 0, 0.5, 0, 7, 0.15, 0.34, 0.8, 2.1);

      /* 물뿌리개 */
      var wc = new THREE.Group();
      wc.position.set(0.68, 0, 0.24);
      wc.rotation.y = -0.45;
      g.add(wc);
      cy(wc, 0.13, 0.115, 0.22, 22, MAT.sage, 0, 0.13, 0);
      cy(wc, 0.135, 0.135, 0.02, 22, MAT.sageD, 0, 0.245, 0);
      var spout = cy(wc, 0.022, 0.045, 0.3, 12, MAT.sage, 0.2, 0.19, 0, 0, 0, -1.02);
      cy(wc, 0.03, 0.03, 0.03, 12, MAT.sageD, 0.32, 0.29, 0);
      put(wc, new THREE.Mesh(TO(0.1, 0.016, 6, 16), MAT.sageD), -0.09, 0.2, 0, 0, Math.PI / 2, 0);
      sp(wc, 0.04, MAT.woodL, 0.02, 0.27, 0);

      /* 나무 상자 · 새싹 */
      var cr = new THREE.Group();
      cr.position.set(-0.64, 0, 0.2);
      cr.rotation.y = 0.35;
      g.add(cr);
      bx(cr, 0.4, 0.2, 0.3, MAT.woodL, 0, 0.1, 0);
      [0.02, 0.1, 0.18].forEach(function (y) { bx(cr, 0.42, 0.022, 0.32, MAT.woodD, 0, y, 0); });
      [-0.14, 0, 0.14].forEach(function (x, i) {
        cy(cr, 0.003, 0.005, 0.12, 6, MAT.leafD, x, 0.24, 0);
        leaf(cr, x, 0.22, 0, new THREE.Vector3(0.4, 1, 0.2), 0.34, i);
        leaf(cr, x, 0.2, 0, new THREE.Vector3(-0.5, 1, -0.2), 0.3, i + 1);
      });

      /* 흙 포대 · 작은 화분 */
      put(g, rbox(0.26, 0.24, 0.2, 0.05, 0xEBD9C1), 0.44, 0.12, -0.34, 0, 0.3, 0);
      bx(g, 0.2, 0.04, 0.14, MAT.soil, 0.44, 0.25, -0.34, 0, 0.3, 0);
      cy(g, 0.1, 0.085, 0.16, 16, MAT.cream2, -0.5, 0.08, -0.2);
      cy(g, 0.08, 0.08, 0.01, 16, MAT.soil, -0.5, 0.16, -0.2);
      bush(g, -0.5, 0.16, -0.2, 5, 0.06, 0.14, 0.5, 1.2);

      /* 모종삽 */
      bx(g, 0.05, 0.012, 0.14, MAT.metal, 0.24, 0.014, 0.46, 0, 0.5, 0);
      cy(g, 0.014, 0.014, 0.1, 8, MAT.woodD, 0.28, 0.014, 0.55, 0, 0, Math.PI / 2);
    }

    /* ④ 일정 메모 · 정리 */
    function stMemo(g) {
      put(g, rbox(0.8, 0.52, 0.34, 0.02, 0xE0B48A), 0, 0.3, -0.04);
      put(g, rbox(0.84, 0.05, 0.38, 0.015, 0xE4BE94), 0, 0.585, -0.04);
      bx(g, 0.7, 0.28, 0.02, MAT.woodD, 0, 0.42, 0.14);
      [-1, 1].forEach(function (s) { sp(g, 0.016, MAT.brass, s * 0.14, 0.45, 0.155); });
      [[-0.36, -0.16], [0.36, -0.16], [-0.36, 0.1], [0.36, 0.1]].forEach(function (p) {
        bx(g, 0.05, 0.1, 0.05, MAT.woodD, p[0], 0.05, p[1]);
      });

      /* 메모판 */
      var bd = new THREE.Group();
      bd.position.set(0, 0.72, -0.2);
      bd.rotation.x = 0.16;
      g.add(bd);
      bx(bd, 0.5, 0.34, 0.03, MAT.cream2, 0, 0.17, 0);
      bx(bd, 0.46, 0.3, 0.01, MAT.woodL, 0, 0.17, 0.02);
      [[-0.14, 0.24, MAT.yellow], [0.1, 0.22, MAT.rose], [-0.02, 0.08, MAT.mint], [0.16, 0.08, MAT.lilac]].forEach(function (n, i) {
        bx(bd, 0.13, 0.12, 0.008, n[2], n[0], n[1], 0.03, 0, 0, (i - 1.5) * 0.06);
      });
      sp(bd, 0.012, MAT.coralD, -0.14, 0.29, 0.04);
      sp(bd, 0.012, MAT.coralD, 0.1, 0.27, 0.04);

      /* 달력 세워 두기 */
      var cal = new THREE.Group();
      cal.position.set(-0.24, 0.61, 0.02);
      cal.rotation.y = 0.16;
      g.add(cal);
      bx(cal, 0.26, 0.34, 0.02, MAT.paper, 0, 0.17, 0, -0.1);
      var cface = new THREE.Mesh(PL(0.24, 0.32), basic(0xFFFFFF, { map: calTex, toneMapped: false }));
      cface.position.set(0, 0.17, 0.012);
      cface.rotation.x = -0.1;
      cal.add(cface);
      bx(cal, 0.20, 0.02, 0.12, MAT.woodD, 0, 0.005, 0.02);

      /* 탁상 시계 */
      var ck = new THREE.Group();
      ck.position.set(0.26, 0.63, 0.02);
      ck.rotation.y = -0.2;
      g.add(ck);
      cy(ck, 0.1, 0.1, 0.06, 24, MAT.coral, 0, 0.1, 0, Math.PI / 2);
      var cface2 = new THREE.Mesh(new THREE.CircleGeometry(0.088, 26), basic(0xFFFFFF, { map: clockTex, toneMapped: false }));
      cface2.position.set(0, 0.1, 0.032);
      ck.add(cface2);
      [-1, 1].forEach(function (s) {
        sp(ck, 0.032, MAT.coralD, s * 0.062, 0.19, 0);
        cy(ck, 0.008, 0.008, 0.05, 6, MAT.brass, s * 0.055, 0.04, 0.01, 0, 0, s * 0.3);
      });
      bx(ck, 0.03, 0.012, 0.02, MAT.ink, 0, 0.222, 0);

      /* 열린 다이어리 · 펜 */
      var pl = new THREE.Mesh(PL(0.36, 0.26), basic(0xFFFFFF, { map: pageTex, toneMapped: false }));
      pl.rotation.set(-Math.PI / 2, 0, 0.06);
      pl.position.set(0.04, 0.616, 0.18);
      g.add(pl);
      bx(g, 0.37, 0.016, 0.27, MAT.paper, 0.04, 0.606, 0.18, 0, 0.06, 0);
      cy(g, 0.008, 0.008, 0.14, 6, MAT.coralD, 0.16, 0.63, 0.24, 0, 0, Math.PI / 2 - 0.2);

      /* 펜꽂이 */
      cy(g, 0.05, 0.045, 0.11, 14, MAT.sage, 0.3, 0.65, -0.12);
      [0, 1, 2].forEach(function (i) {
        cy(g, 0.007, 0.007, 0.19, 6, [MAT.coralD, MAT.ink, MAT.woodD][i], 0.3 + (i - 1) * 0.018, 0.76, -0.12, 0, 0, (i - 1) * 0.16);
      });
    }

    /* ⑤ 외국어 답장 */
    function stMail(g) {
      put(g, rbox(0.94, 0.06, 0.44, 0.02, 0xE4BE94), 0, 0.72, 0);
      [[-0.4, -0.16], [0.4, -0.16], [-0.4, 0.16], [0.4, 0.16]].forEach(function (p) {
        bx(g, 0.05, 0.72, 0.05, MAT.woodD, p[0], 0.36, p[1]);
      });
      bx(g, 0.86, 0.03, 0.36, MAT.woodL, 0, 0.22, 0);
      bx(g, 0.6, 0.02, 0.28, MAT.cream2, 0, 0.245, 0);

      /* 지구본 */
      var gb = new THREE.Group();
      gb.position.set(-0.26, 0.75, -0.02);
      g.add(gb);
      cy(gb, 0.09, 0.11, 0.03, 16, MAT.brass, 0, 0.015, 0);
      cy(gb, 0.014, 0.014, 0.08, 8, MAT.brass, 0, 0.06, 0);
      var globe = new THREE.Mesh(SP(0.155, 32, 24), basic(0xFFFFFF, { map: globeTex, toneMapped: false }));
      globe.position.set(0, 0.24, 0);
      globe.rotation.z = 0.36;
      gb.add(globe);
      var ring = put(gb, new THREE.Mesh(TO(0.17, 0.008, 6, 32), MAT.brass), 0, 0.24, 0);
      ring.rotation.set(0, 0, 0.36 + Math.PI / 2);

      /* 스마트폰 (채팅 화면) */
      var ph = new THREE.Group();
      ph.position.set(0.3, 0.76, 0.04);
      ph.rotation.y = -0.35;
      g.add(ph);
      put(ph, rbox(0.16, 0.025, 0.3, 0.02, 0x3F3B48), 0, 0, 0, 0, 0, 0.03);
      var scr = new THREE.Mesh(PL(0.145, 0.28), basic(0xFFFFFF, { map: phoneTex, toneMapped: false }));
      scr.rotation.set(-Math.PI / 2, 0, 0);
      scr.position.set(0, 0.014, 0);
      ph.add(scr);

      /* 편지 · 우편함 */
      [[0, 0.75, 0.2, 0.1], [0.02, 0.775, 0.18, -0.2], [-0.02, 0.8, 0.19, 0.3]].forEach(function (p, i) {
        bx(g, 0.26, 0.012, 0.17, MAT.paper, p[0], p[1], p[2], 0, p[3], 0);
      });
      var tray = new THREE.Group();
      tray.position.set(0.3, 0.75, -0.16);
      tray.rotation.y = 0.2;
      g.add(tray);
      bx(tray, 0.34, 0.02, 0.22, MAT.woodD, 0, 0, 0);
      [-0.16, 0.16].forEach(function (x) { bx(tray, 0.02, 0.1, 0.22, MAT.woodD, x, 0.05, 0); });
      bx(tray, 0.3, 0.14, 0.015, MAT.cream2, 0, 0.08, -0.1);
      [MAT.mint, MAT.rose].forEach(function (m, i) {
        bx(tray, 0.26, 0.1, 0.012, m, 0, 0.07, -0.02 + i * 0.03, 0, 0, i ? 0.1 : -0.1);
      });

      /* 번역 노트 */
      var nb = new THREE.Group();
      nb.position.set(-0.02, 0.755, 0.2);
      nb.rotation.y = 0.14;
      g.add(nb);
      bx(nb, 0.3, 0.014, 0.22, MAT.sageD, 0, 0, 0);
      var pg = new THREE.Mesh(PL(0.13, 0.2), basic(0xFFFFFF, { map: pageTex, toneMapped: false }));
      pg.rotation.x = -Math.PI / 2;
      pg.position.set(-0.072, 0.01, 0);
      nb.add(pg);
      var pg2 = new THREE.Mesh(PL(0.13, 0.2), basic(0xFFFFFF, { map: pageTex, toneMapped: false }));
      pg2.rotation.set(-Math.PI / 2, 0, -0.1);
      pg2.position.set(0.072, 0.012, 0);
      nb.add(pg2);

      /* 떠 있는 말풍선 */
      var bb = new THREE.Group();
      bb.position.set(0.0, 1.04, 0.16);
      bb.rotation.y = -0.2;
      g.add(bb);
      put(bb, rbox(0.36, 0.22, 0.1, 0.09, 0xFFFFFF, { roughness: 0.5 }), 0, 0, 0);
      put(bb, new THREE.Mesh(CO(0.05, 0.1, 4), MAT.white), -0.09, -0.14, 0, 0, 0.8, 0.1);
      [-0.075, 0, 0.075].forEach(function (x) { sp(bb, 0.022, MAT.sageD, x, 0, 0.052); });
    }

    /* ⑥ 책 소개 · 제목 */
    function stBook(g) {
      /* 책장 */
      var sh = new THREE.Group();
      sh.position.set(0.1, 0, -0.24);
      sh.rotation.y = -0.12;
      g.add(sh);
      bx(sh, 1.02, 0.86, 0.28, MAT.woodD, 0, 0.43, 0);
      [0.04, 0.32, 0.6, 0.86].forEach(function (y, i) {
        bx(sh, 0.98, 0.03, 0.26, MAT.woodL, 0, y, 0.01);
        if (i < 3) bookRow(sh, -0.45, 0.45, y + 0.016, 0.06, 0.24, i * 4 + 1);
      });
      [-0.49, 0.49].forEach(function (x) { bx(sh, 0.04, 0.86, 0.28, MAT.woodD, x, 0.43, 0); });
      /* 꼭대기 소품 · 책 표지 */
      cy(sh, 0.05, 0.045, 0.1, 12, MAT.terra, -0.32, 0.93, 0);
      bush(sh, -0.32, 0.98, 0, 4, 0.05, 0.1, 0.42, 3);
      var cv = new THREE.Group();
      cv.position.set(0.12, 0.87, 0.02);
      cv.rotation.set(-0.14, 0.18, 0);
      sh.add(cv);
      bx(cv, 0.32, 0.42, 0.025, MAT.paper, 0, 0.21, 0);
      var cf = new THREE.Mesh(PL(0.29, 0.39), basic(0xFFFFFF, { map: coverTex, toneMapped: false }));
      cf.position.set(0, 0.21, 0.014);
      cv.add(cf);

      /* 팔걸이 의자 */
      var ac = new THREE.Group();
      ac.position.set(-0.62, 0, 0.3);
      ac.rotation.y = 0.55;
      g.add(ac);
      put(ac, rbox(0.46, 0.1, 0.42, 0.05, 0xD2765C), 0, 0.42, 0);
      put(ac, rbox(0.46, 0.42, 0.12, 0.06, 0xE98F72), 0, 0.62, -0.19, -0.1);
      [-1, 1].forEach(function (s) {
        put(ac, rbox(0.09, 0.2, 0.4, 0.045, 0xD2765C), s * 0.24, 0.53, 0.02);
      });
      put(ac, rbox(0.38, 0.08, 0.34, 0.04, 0xF7D3C6), 0, 0.47, 0.02);
      [[-0.18, -0.16], [0.18, -0.16], [-0.18, 0.16], [0.18, 0.16]].forEach(function (p) {
        bx(ac, 0.045, 0.4, 0.045, MAT.woodD, p[0], 0.2, p[1]);
      });
      bx(ac, 0.34, 0.06, 0.28, MAT.blush, 0, 0.5, 0.22, 0.2, 0.3, 0);

      /* 스탠드 조명 */
      var fl = new THREE.Group();
      fl.position.set(0.72, 0, 0.34);
      g.add(fl);
      cy(fl, 0.13, 0.15, 0.03, 18, MAT.woodD, 0, 0.015, 0);
      cy(fl, 0.014, 0.014, 1.24, 8, MAT.brass, 0, 0.64, 0);
      put(fl, new THREE.Mesh(geo(new THREE.CylinderGeometry(0.11, 0.16, 0.17, 20, 1, true)), mat(0xFFF1D8, { side: THREE.DoubleSide, roughness: 0.7, emissive: 0xFFC98A, emissiveIntensity: 0.3 })), 0, 1.31, 0);
      sp(fl, 0.045, mat(0xFFF8E4, { emissive: 0xFFD79B, emissiveIntensity: 1.1 }), 0, 1.26, 0);
      var lampLight = new THREE.PointLight(0xFFC98A, 0.6, 3, 2);
      lampLight.position.set(0.72, 1.28, 0.34);
      g.add(lampLight);

      /* 곁 탁자 · 머그 · 책 */
      var st = new THREE.Group();
      st.position.set(0.34, 0, 0.6);
      g.add(st);
      cy(st, 0.17, 0.16, 0.04, 20, MAT.woodL, 0, 0.44, 0);
      cy(st, 0.035, 0.045, 0.42, 10, MAT.woodD, 0, 0.22, 0);
      cy(st, 0.11, 0.12, 0.02, 16, MAT.woodD, 0, 0.01, 0);
      mug(st, -0.05, 0.46, 0.03, 0xF7D3C6, 0);
      bx(st, 0.16, 0.03, 0.12, MAT.lilac, 0.07, 0.48, -0.06, 0, 0.4, 0);
      bx(st, 0.14, 0.025, 0.11, MAT.mint, 0.07, 0.5, -0.06, 0, 0.2, 0);
      cy(g, 0.44, 0.44, 0.004, 40, MAT.blush, -0.5, 0.017, 0.34);
    }

    /* ── 소품 배치 ── */
    var stDefs = [
      { id: 'cafe', fn: stCafe, y: 1.62 },
      { id: 'doc', fn: stDoc, y: 1.55 },
      { id: 'plant', fn: stPlant, y: 1.56 },
      { id: 'memo', fn: stMemo, y: 1.5 },
      { id: 'mail', fn: stMail, y: 1.58 },
      { id: 'book', fn: stBook, y: 1.56 }
    ];

    function roundRect(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    function badgeTex(n) {
      return texture(128, 128, function (c, w, h) {
        c.clearRect(0, 0, w, h);
        c.beginPath(); c.arc(64, 64, 50, 0, Math.PI * 2);
        c.fillStyle = 'rgba(255,250,243,0.97)'; c.fill();
        c.lineWidth = 7; c.strokeStyle = '#E07A57'; c.stroke();
        c.fillStyle = '#C4573A';
        c.font = '800 58px Pretendard, -apple-system, "Malgun Gothic", "Noto Sans KR", sans-serif';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText(String(n), 64, 68);
      });
    }

    var lang_now = lang;
    var pillRefs = [];

    function pillSprite(id) {
      var cv = document.createElement('canvas');
      cv.width = 560; cv.height = 150;
      var t = new THREE.CanvasTexture(cv);
      if ('encoding' in t && THREE.sRGBEncoding) t.encoding = THREE.sRGBEncoding;
      t.anisotropy = 4;
      TX.push(t);
      var m = new THREE.SpriteMaterial({ map: t, transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      M.push(m);
      var sp2 = new THREE.Sprite(m);
      sp2.scale.set(1.12, 0.3, 1);
      sp2.userData = { id: id, cv: cv, tex: t };
      sp2.renderOrder = 8;
      pillRefs.push(sp2);
      drawPill(sp2);
      return sp2;
    }
    function drawPill(sp2) {
      var s = byId(sp2.userData.id);
      if (!s) return;
      var cv = sp2.userData.cv, c = cv.getContext('2d'), W = cv.width, H = cv.height;
      var text = pick(s.name, lang_now);
      c.clearRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,252,247,0.97)';
      roundRect(c, 8, 20, W - 16, H - 40, (H - 40) / 2);
      c.fill();
      c.lineWidth = 5;
      c.strokeStyle = 'rgba(224,122,87,0.4)';
      c.stroke();
      c.textBaseline = 'middle';
      c.font = '44px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      c.textAlign = 'left';
      c.fillText(s.emoji, 34, H / 2 + 2);
      var size = 42;
      var avail = W - 146;
      do {
        c.font = '700 ' + size + 'px Pretendard, -apple-system, "Malgun Gothic", "Noto Sans KR", sans-serif';
        size -= 2;
      } while (c.measureText(text).width > avail && size > 18);
      c.fillStyle = '#3F3745';
      c.fillText(text, 94, H / 2 + 2);
      sp2.userData.tex.needsUpdate = true;
    }

    stDefs.forEach(function (def, i) {
      var th = ANGLES[i];
      var g = new THREE.Group();
      g.position.set(Math.sin(th) * ST_R, 0, Math.cos(th) * ST_R);
      g.rotation.y = th;
      g.userData.propId = def.id;
      def.fn(g);
      scene.add(g);
      shadowize(g);
      contact(g.position.x, g.position.z, 0.86, 0.4);
      g.traverse(function (o) { if (o !== g) o.userData.propId = def.id; });

      /* 발밑 반짝 링 */
      var ring = new THREE.Mesh(TO(0.7, 0.028, 8, 48), basic(0xFFC79E, { transparent: true, opacity: 0, depthWrite: false }));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(g.position.x, 0.028, g.position.z);
      ring.renderOrder = 3;
      scene.add(ring);

      var halo = new THREE.Mesh(new THREE.CircleGeometry(0.95, 40), basic(0xFFD9B8, {
        map: glowTex, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false
      }));
      halo.rotation.x = -Math.PI / 2;
      halo.position.set(g.position.x, 0.025, g.position.z);
      halo.renderOrder = 2;
      scene.add(halo);

      var bm = new THREE.SpriteMaterial({ map: badgeTex(i + 1), transparent: true, depthTest: false, depthWrite: false, toneMapped: false });
      M.push(bm);
      var badge = new THREE.Sprite(bm);
      badge.scale.set(0.33, 0.33, 1);
      badge.position.set(g.position.x, def.y, g.position.z);
      badge.renderOrder = 9;
      scene.add(badge);

      var pill = pillSprite(def.id);
      pill.position.set(g.position.x, def.y + 0.32, g.position.z);
      pill.visible = false;
      scene.add(pill);

      props.push({
        id: def.id, node: g, badge: badge, pill: pill, ring: ring, halo: halo,
        baseY: def.y, pulse: 0, hover: 0, sel: 0
      });
    });

    /* ── AI 비서 ── */
    var bot = new THREE.Group();
    bot.scale.setScalar(1.16);
    scene.add(bot);
    var botBody = new THREE.Group();
    bot.add(botBody);

    var bodyMat = mat(0xFFF0DD, { roughness: 0.88, emissive: 0xFFDFC0, emissiveIntensity: 0.14 });
    var body = new THREE.Mesh(SP(0.46, 36, 26), bodyMat);
    body.scale.set(1, 0.98, 0.93);
    body.position.y = 0.54;
    body.castShadow = true;
    botBody.add(body);
    var belly = new THREE.Mesh(SP(0.33, 26, 18), mat(0xFFFCF7, { roughness: 0.96 }));
    belly.scale.set(1, 0.92, 0.52);
    belly.position.set(0, 0.46, 0.235);
    botBody.add(belly);

    var scarf = new THREE.Mesh(TO(0.432, 0.043, 10, 34), mat(0xF0997B, { roughness: 0.88 }));
    scarf.rotation.x = Math.PI / 2;
    scarf.position.set(0, 0.44, 0.005);
    botBody.add(scarf);
    var knot = new THREE.Mesh(B(0.1, 0.12, 0.06), mat(0xF0997B, { roughness: 0.88 }));
    knot.position.set(0.06, 0.33, 0.4);
    knot.rotation.z = 0.2;
    botBody.add(knot);
    var badge2 = new THREE.Mesh(B(0.13, 0.09, 0.02), mat(0x9FD3BE, { roughness: 0.7 }));
    badge2.position.set(-0.09, 0.29, 0.315);
    badge2.rotation.x = -0.15;
    botBody.add(badge2);

    /* 얼굴 (고개 그룹) */
    var head = new THREE.Group();
    head.position.set(0, 0.54, 0);
    botBody.add(head);
    var eyeMat = mat(0x342D3A, { roughness: 0.28 });
    var eyeGeo = SP(0.082, 18, 14);
    var eyeL = new THREE.Mesh(eyeGeo, eyeMat);
    eyeL.position.set(-0.152, 0.22, 0.348);
    head.add(eyeL);
    var eyeR = new THREE.Mesh(eyeGeo, eyeMat);
    eyeR.position.set(0.152, 0.22, 0.348);
    head.add(eyeR);
    var hlGeo = SP(0.024, 10, 8);
    var hlMat = basic(0xFFFFFF);
    var hlL = new THREE.Mesh(hlGeo, hlMat);
    hlL.position.set(-0.126, 0.244, 0.412);
    head.add(hlL);
    var hlR = new THREE.Mesh(hlGeo, hlMat);
    hlR.position.set(0.178, 0.244, 0.412);
    head.add(hlR);
    var mouth = new THREE.Mesh(SP(0.052, 14, 10), eyeMat);
    mouth.scale.set(1.3, 0.6, 0.5);
    mouth.position.set(0, 0.115, 0.40);
    head.add(mouth);
    var blushMat = basic(0xFFB4A6, { transparent: true, opacity: 0.5 });
    var blushGeo = geo(new THREE.CircleGeometry(0.062, 16));
    function blushAt(x, y) {
      var m = new THREE.Mesh(blushGeo, blushMat);
      var r = 0.46, dy = y;
      var z = Math.sqrt(Math.max(0.001, r * r - x * x - dy * dy)) * 0.93;
      m.position.set(x, y, z);
      var n = new THREE.Vector3(x, dy, z / 0.93).normalize();
      m.lookAt(m.position.clone().add(n));
      head.add(m);
    }
    blushAt(-0.252, 0.155);
    blushAt(0.252, 0.155);

    var ant = new THREE.Mesh(CY(0.012, 0.012, 0.17, 8), mat(0xE8CDAC, { roughness: 0.7 }));
    ant.position.set(0, 0.52, 0);
    head.add(ant);
    var tipMat = new THREE.MeshStandardMaterial({ color: 0xFFD589, emissive: 0xF3AE55, emissiveIntensity: 0.75, roughness: 0.35 });
    M.push(tipMat);
    var tip = new THREE.Mesh(SP(0.052, 16, 12), tipMat);
    tip.position.set(0, 0.63, 0);
    head.add(tip);

    var armGeo = geo(new THREE.CapsuleGeometry(0.055, 0.13, 6, 12));
    var pivL = new THREE.Group(); pivL.position.set(-0.4, 0.62, 0.02); botBody.add(pivL);
    var armL = new THREE.Mesh(armGeo, bodyMat); armL.position.set(-0.03, -0.13, 0); armL.rotation.z = 0.55; pivL.add(armL);
    var pivR = new THREE.Group(); pivR.position.set(0.4, 0.62, 0.02); botBody.add(pivR);
    var armR = new THREE.Mesh(armGeo, bodyMat); armR.position.set(0.03, -0.13, 0); armR.rotation.z = -0.55; pivR.add(armR);

    var footGeo = SP(0.085, 14, 10);
    var ftL = new THREE.Mesh(footGeo, bodyMat);
    ftL.scale.set(1, 0.6, 1.3); ftL.position.set(-0.15, 0.055, 0.08); botBody.add(ftL);
    var ftR = new THREE.Mesh(footGeo, bodyMat);
    ftR.scale.set(1, 0.6, 1.3); ftR.position.set(0.15, 0.055, 0.08); botBody.add(ftR);

    contact(0, 0, 0.62, 0.3);
    var botShadow = new THREE.Mesh(new THREE.CircleGeometry(0.9, 30), basic(0x7A5238, { transparent: true, opacity: 0.1, depthWrite: false }));
    botShadow.rotation.x = -Math.PI / 2;
    botShadow.position.y = 0.019;
    scene.add(botShadow);

    var halo2 = new THREE.Mesh(TO(0.98, 0.012, 8, 54), basic(0x9FD3BE, { transparent: true, opacity: 0.6, depthWrite: false }));
    halo2.rotation.x = -Math.PI / 2;
    halo2.position.y = 0.026;
    scene.add(halo2);

    /* ── 바닥 장식 (누를 수 없는 소품) ── */
    (function () {
      /* 잠든 고양이 */
      var cat = new THREE.Group();
      cat.position.set(Math.sin(2.95) * 2.34, 0, Math.cos(2.95) * 2.34);
      cat.rotation.y = -0.7;
      scene.add(cat);
      cy(cat, 0.3, 0.3, 0.02, 20, MAT.blush, 0, 0.01, 0);
      sp(cat, 0.22, mat(0xF6E3D0), 0, 0.15, 0.02, 1.25, 0.75, 1);
      sp(cat, 0.13, mat(0xF6E3D0), 0.19, 0.2, 0.04, 1, 1, 1);
      [-1, 1].forEach(function (s) {
        put(cat, new THREE.Mesh(CO(0.045, 0.09, 4), mat(0xF6E3D0)), 0.19 + s * 0.07, 0.3, 0.04, 0, 0, s * 0.25);
      });
      [-1, 1].forEach(function (s) {
        bx(cat, 0.03, 0.006, 0.012, MAT.ink, 0.24, 0.21, 0.04 + s * 0.05);
      });
      sp(cat, 0.016, MAT.rose, 0.3, 0.19, 0.04);
      var tail = put(cat, new THREE.Mesh(TO(0.1, 0.022, 6, 16, Math.PI * 1.1), mat(0xEED6C0)), -0.22, 0.1, 0.06, 0, 0, 0.8);
      /* 고양이 앞 접시 */
      cy(cat, 0.08, 0.07, 0.03, 16, MAT.paper, 0.36, 0.015, 0.18);
      cy(cat, 0.06, 0.06, 0.008, 16, mat(0xF3D9A8), 0.36, 0.028, 0.18);

      /* 바구니 · 실뭉치 */
      var bk = new THREE.Group();
      bk.position.set(Math.sin(5.15) * 2.42, 0, Math.cos(5.15) * 2.42);
      scene.add(bk);
      cy(bk, 0.22, 0.18, 0.2, 18, mat(0xE3C6A0), 0, 0.1, 0);
      put(bk, new THREE.Mesh(TO(0.21, 0.02, 6, 18), MAT.woodD), 0, 0.2, 0, Math.PI / 2, 0, 0);
      sp(bk, 0.09, MAT.rose, 0.02, 0.22, 0);
      sp(bk, 0.07, MAT.sage, -0.06, 0.24, 0.03);
      bx(bk, 0.02, 0.02, 0.2, MAT.rose, 0.12, 0.16, 0.16, 0, 0.4, 0);

      /* 바닥 책 · 화분 */
      var fbk = new THREE.Group();
      fbk.position.set(Math.sin(0.15) * 2.5, 0, Math.cos(0.15) * 2.5);
      fbk.rotation.y = 0.6;
      scene.add(fbk);
      bx(fbk, 0.3, 0.06, 0.22, MAT.lilac, 0, 0.03, 0, 0, 0.2, 0);
      bx(fbk, 0.28, 0.05, 0.2, MAT.sage, 0.01, 0.085, 0, 0, 0.05, 0);
      cy(fbk, 0.06, 0.05, 0.08, 12, MAT.paper, 0.02, 0.15, 0.02);

      var fp = new THREE.Group();
      fp.position.set(Math.sin(4.2) * 2.46, 0, Math.cos(4.2) * 2.46);
      scene.add(fp);
      cy(fp, 0.16, 0.13, 0.24, 18, MAT.cream2, 0, 0.12, 0);
      cy(fp, 0.15, 0.15, 0.01, 18, MAT.soil, 0, 0.24, 0);
      bush(fp, 0, 0.24, 0, 11, 0.14, 0.4, 0.9, 0.8);
    })();

    /* ── 반짝임 ── */
    var SPK = 40;
    var spkGeo = new THREE.BufferGeometry();
    var spkPos = new Float32Array(SPK * 3);
    spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
    var starTex = texture(64, 64, function (c, w, h) {
      var gd = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gd.addColorStop(0, 'rgba(255,255,255,1)');
      gd.addColorStop(0.35, 'rgba(255,224,170,0.95)');
      gd.addColorStop(1, 'rgba(255,196,120,0)');
      c.fillStyle = gd; c.fillRect(0, 0, w, h);
    });
    var spkMat = new THREE.PointsMaterial({
      size: 0.19, map: starTex, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, opacity: 1
    });
    M.push(spkMat);
    var spk = new THREE.Points(spkGeo, spkMat);
    spk.visible = false;
    spk.frustumCulled = false;
    scene.add(spk);
    var spkVel = [], spkLife = 0;

    function burst(p) {
      spkVel = [];
      for (var i = 0; i < SPK; i++) {
        spkPos[i * 3] = p.x; spkPos[i * 3 + 1] = p.y + 0.1; spkPos[i * 3 + 2] = p.z;
        var a = Math.random() * Math.PI * 2, sp2 = 0.6 + Math.random() * 1.5;
        spkVel.push(new THREE.Vector3(Math.cos(a) * sp2 * 0.6, 1.1 + Math.random() * 1.4, Math.sin(a) * sp2 * 0.6));
      }
      spkGeo.attributes.position.needsUpdate = true;
      spk.visible = true;
      spkMat.opacity = 1;
      spkLife = 1;
    }

    /* ── 공기 중 먼지 (햇살) ── */
    var DN = 46;
    var dustGeo = new THREE.BufferGeometry();
    var dustPos = new Float32Array(DN * 3);
    var dustPhase = [];
    for (var di = 0; di < DN; di++) {
      var dr = Math.random() * 2.7, da = Math.random() * Math.PI * 2;
      dustPos[di * 3] = Math.sin(da) * dr;
      dustPos[di * 3 + 1] = 0.25 + Math.random() * 1.85;
      dustPos[di * 3 + 2] = Math.cos(da) * dr;
      dustPhase.push(Math.random() * Math.PI * 2);
    }
    dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
    var dustMat = new THREE.PointsMaterial({
      size: 0.045, map: dotTex, transparent: true, opacity: 0.55,
      depthWrite: false, blending: THREE.AdditiveBlending
    });
    M.push(dustMat);
    var dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    /* ── 시점 · 조작 ── */
    var auto = true, autoPause = 0, focusAz = null;
    var yaw = 0, tYaw = 0, pickYaw = 0, hop = 0, tsec = 0, blinkP = 0, blinkT = 2.2, lastPick = -9999;
    var headYaw = 0, headTilt = 0;
    var dragging = false;
    var hoverId = null;

    function shortest(a, b) {
      var d = (b - a) % (Math.PI * 2);
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      return d;
    }

    var ac = new AbortController();
    var sig = { signal: ac.signal };
    var pts = new Map(), lastDist = 0;
    var ptrDown = false, px = 0, py = 0, moved = 0, t0 = 0;

    function dist2() {
      var it = pts.values();
      var a = it.next().value, b = it.next().value;
      if (!a || !b) return 0;
      return Math.hypot(a.x - b.x, a.y - b.y);
    }
    function stopAuto() {
      if (!auto) return;
      auto = false;
      updateRotBtn(false);
    }
    canvas.addEventListener('pointerdown', function (e) {
      try { canvas.setPointerCapture(e.pointerId); } catch (err) {}
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size === 1) { ptrDown = true; px = e.clientX; py = e.clientY; moved = 0; t0 = Date.now(); dragging = false; }
      if (pts.size === 2) { lastDist = dist2(); moved += 40; }
      stopAuto();
    }, sig);
    canvas.addEventListener('pointermove', function (e) {
      if (!pts.has(e.pointerId)) {
        if (!dragging && e.pointerType !== 'touch') {
          var hid = hitAt(e.clientX, e.clientY);
          if (hid !== hoverId) setHover(hid);
        }
        return;
      }
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size >= 2) {
        var d = dist2();
        if (lastDist) tv.dist = clamp(tv.dist - (d - lastDist) * 0.02, 5.0, 11.0);
        lastDist = d;
        return;
      }
      var dx = e.clientX - px, dy = e.clientY - py;
      px = e.clientX; py = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 4) dragging = true;
      tv.az -= dx * 0.0062;
      tv.pol = clamp(tv.pol - dy * 0.0045, 0.46, 1.31);
      hideHint();
    }, sig);
    function endPtr(e) {
      pts.delete(e.pointerId);
      if (pts.size < 2) lastDist = 0;
      if (ptrDown && moved < 9 && Date.now() - t0 < 700) {
        var id = hitAt(e.clientX, e.clientY);
        if (id) onPick(id);
      }
      if (!pts.size) { ptrDown = false; dragging = false; }
    }
    canvas.addEventListener('pointerup', endPtr, sig);
    canvas.addEventListener('pointercancel', endPtr, sig);
    canvas.addEventListener('pointerleave', function () { setHover(null); }, sig);
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      tv.dist = clamp(tv.dist + e.deltaY * 0.004, 5.0, 11.0);
      stopAuto();
    }, { passive: false, signal: ac.signal });

    var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    function hitAt(cx, cy2) {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      ndc.x = ((cx - r.left) / r.width) * 2 - 1;
      ndc.y = -((cy2 - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(ndc, camera);
      var list = props.map(function (p) { return p.node; });
      var hits = ray.intersectObjects(list, true);
      if (!hits.length) return null;
      var o = hits[0].object;
      while (o && !o.userData.propId) o = o.parent;
      return o ? o.userData.propId : null;
    }

    function setHover(id) {
      if (hoverId === id) return;
      hoverId = id;
      canvas.style.cursor = id ? 'pointer' : 'grab';
      for (var i = 0; i < props.length; i++) props[i].hover = props[i].id === id;
    }

    function hideHint() {
      var h = document.getElementById('hallHint');
      if (h) h.classList.add('off');
    }

    var rotBtn = document.querySelector('[data-act="rot"]');
    function updateRotBtn(on) {
      if (!rotBtn) return;
      var u = U(lang_now);
      rotBtn.setAttribute('aria-pressed', String(on));
      rotBtn.setAttribute('aria-label', on ? u.rotateOn : u.rotateOff);
      rotBtn.setAttribute('title', on ? u.rotateOn : u.rotateOff);
    }

    /* ── 소품 반응 ── */
    function focus(id) {
      var hit = null;
      for (var i = 0; i < props.length; i++) {
        props[i].sel = false;
        if (props[i].id === id) hit = props[i];
      }
      hop = 1;
      if (hit) {
        hit.sel = true;
        hit.pulse = 1;
        lastPick = tsec;
        pickYaw = Math.atan2(hit.node.position.x, hit.node.position.z);
        if (auto) {
          tv.az = pickYaw + 0.5;
          autoPause = 4.2;
        }
        burst(new THREE.Vector3(hit.node.position.x, hit.baseY * 0.55, hit.node.position.z));
      } else {
        pickYaw = yaw;
      }
    }

    /* ── 크기 ── */
    function resize() {
      var r = stage.getBoundingClientRect();
      var w = Math.max(2, Math.round(r.width)), h = Math.max(2, Math.round(r.height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    var ro = null;
    if (window.ResizeObserver) { ro = new ResizeObserver(resize); ro.observe(stage); }
    else window.addEventListener('resize', resize, sig);
    resize();

    /* ── 그리기 ── */
    var raf = 0, running = false, last = 0, shadowTick = 0;

    function update(dt) {
      tsec += dt;
      shadowTick++;
      if (renderer.shadowMap && shadowTick % 5 === 0) renderer.shadowMap.needsUpdate = true;

      if (auto) {
        if (autoPause > 0) autoPause -= dt;
        else { tv.az += dt * 0.12; view.az += dt * 0.12; }
      }
      view.az += shortest(view.az, tv.az) * Math.min(1, dt * 5);
      view.pol += (tv.pol - view.pol) * Math.min(1, dt * 6);
      view.dist += (tv.dist - view.dist) * Math.min(1, dt * 6);

      var aspect = camera.aspect || 1;
      var needV = 2 * Math.atan(3.5 / (HOME.dist * aspect)) * 180 / Math.PI;
      var fov = clamp(Math.max(42, needV * 1.05), 42, 68);
      if (Math.abs(camera.fov - fov) > 0.15) { camera.fov = fov; camera.updateProjectionMatrix(); }

      var sp2 = Math.sin(view.pol), cp = Math.cos(view.pol);
      camera.position.set(
        target.x + view.dist * sp2 * Math.sin(view.az),
        target.y + view.dist * cp,
        target.z + view.dist * sp2 * Math.cos(view.az)
      );
      camera.lookAt(target);

      /* 벽은 카메라 쪽에 있으면 부드럽게 사라집니다 (조각상처럼 들여다보기) */
      for (var wi = 0; wi < bayGroups.length; wi++) {
        var bg = bayGroups[wi];
        var ang = Math.abs(shortest(view.az, bg.th));
        var want = ang < 1.34 ? 0 : (ang < 1.5 ? (ang - 1.34) / 0.16 : 1);
        bg.fade += (want - bg.fade) * Math.min(1, dt * 8);
        var f = bg.fade;
        if (f < 0.02) {
          if (bg.panel.visible) {
            bg.panel.visible = bg.crown.visible = bg.base.visible = bg.decor.visible = false;
          }
        } else {
          if (!bg.panel.visible) {
            bg.panel.visible = bg.crown.visible = bg.base.visible = bg.decor.visible = true;
          }
          for (var mi = 0; mi < bg.mats.length; mi++) {
            var mm = bg.mats[mi];
            mm.opacity = f * (mm.userData.baseOp == null ? 1 : mm.userData.baseOp);
          }
        }
      }

      /* 카메라 바로 앞 기둥은 비켜 줍니다 */
      for (var ci = 0; ci < cols.length; ci++) {
        var co = cols[ci];
        var cang = Math.abs(shortest(view.az, co.a));
        var cwant = cang < 0.17 ? 0 : (cang < 0.36 ? (cang - 0.17) / 0.19 : 1);
        co.fade += (cwant - co.fade) * Math.min(1, dt * 9);
        if (co.fade < 0.03) {
          if (co.g.visible) co.g.visible = false;
        } else {
          if (!co.g.visible) co.g.visible = true;
          for (var cj = 0; cj < co.mats.length; cj++) {
            var cm = co.mats[cj];
            cm.opacity = co.fade * (cm.userData.baseOp == null ? 1 : cm.userData.baseOp);
          }
        }
      }

      /* 비서 */
      botBody.position.y = Math.sin(tsec * 1.7) * 0.018;
      body.scale.set(1 - Math.sin(tsec * 1.7) * 0.006, 0.98 + Math.sin(tsec * 1.7) * 0.012, 0.93);

      blinkT -= dt;
      if (blinkT <= 0) { blinkT = 2.2 + Math.random() * 2.6; blinkP = 0.16; }
      if (blinkP > 0) blinkP -= dt;
      var open = blinkP > 0 ? Math.max(0.12, Math.abs(blinkP - 0.08) / 0.08) : 1;
      eyeL.scale.y = eyeR.scale.y = open;
      hlL.scale.y = hlR.scale.y = open;

      var base = view.az;
      var looking = (tsec - lastPick) < 4.2;
      var want2 = looking ? pickYaw : base;
      var delta = shortest(base, want2);
      tYaw = base + clamp(delta, -0.62, 0.62);
      yaw += shortest(yaw, tYaw) * Math.min(1, dt * 4.2);
      bot.rotation.y = yaw;

      headYaw += (clamp(delta * 0.5, -0.34, 0.34) - headYaw) * Math.min(1, dt * 5);
      headTilt += ((looking ? -0.06 : 0) - headTilt) * Math.min(1, dt * 4);
      head.rotation.y = headYaw;
      head.rotation.x = headTilt;

      if (hop > 0) {
        hop = Math.max(0, hop - dt / 0.62);
        var hp = 1 - hop;
        bot.position.y = Math.sin(hp * Math.PI) * 0.3;
        var wave = Math.sin(hp * Math.PI) * 1.2;
        pivL.rotation.z = wave; pivR.rotation.z = -wave;
      } else {
        bot.position.y = 0;
        pivL.rotation.z += (0 - pivL.rotation.z) * Math.min(1, dt * 5);
        pivR.rotation.z += (0 - pivR.rotation.z) * Math.min(1, dt * 5);
      }

      tipMat.emissiveIntensity = 0.55 + Math.sin(tsec * 2.6) * 0.28;
      halo2.rotation.z = tsec * 0.5;
      halo2.material.opacity = 0.42 + Math.sin(tsec * 1.6) * 0.14;

      /* 소품 · 배지 */
      for (var i = 0; i < props.length; i++) {
        var p = props[i];
        var lit = !!(p.sel || p.hover);
        if (p.pulse > 0) {
          p.pulse = Math.max(0, p.pulse - dt / 0.8);
          var k = Math.sin((1 - p.pulse) * Math.PI);
          p.ring.material.opacity = k * 0.9;
          p.ring.scale.setScalar(0.72 + (1 - p.pulse) * 0.5);
          p.halo.material.opacity = k * 0.55;
        } else {
          p.ring.material.opacity += ((p.sel ? 0.42 : 0) - p.ring.material.opacity) * Math.min(1, dt * 6);
          p.halo.material.opacity += ((p.sel ? 0.34 : (p.hover ? 0.2 : 0)) - p.halo.material.opacity) * Math.min(1, dt * 6);
          p.ring.scale.setScalar(0.86);
        }
        var kd = Math.pow(HOME.dist / view.dist, 0.72);
        var bs = (lit ? 0.4 : 0.32) * kd;
        p.badge.scale.x += (bs - p.badge.scale.x) * Math.min(1, dt * 9);
        p.badge.scale.y = p.badge.scale.x;
        p.pill.scale.set(1.18 * kd, 0.315 * kd, 1);
        p.badge.position.y = p.baseY + Math.sin(tsec * 1.3 + i) * 0.018;
        p.pill.visible = lit;
        if (lit !== p.pill.userData.was) { p.pill.userData.was = lit; }
        p.pill.position.y = p.baseY + 0.31 + Math.sin(tsec * 1.3 + i) * 0.018;
        p.pill.material.opacity = 1;
      }

      /* 반짝임 */
      if (spkLife > 0) {
        spkLife -= dt / 1.15;
        var arr = spkGeo.attributes.position.array;
        for (var j = 0; j < SPK; j++) {
          spkVel[j].y -= 2.2 * dt;
          arr[j * 3] += spkVel[j].x * dt;
          arr[j * 3 + 1] += spkVel[j].y * dt;
          arr[j * 3 + 2] += spkVel[j].z * dt;
        }
        spkGeo.attributes.position.needsUpdate = true;
        spkMat.opacity = Math.max(0, spkLife);
        if (spkLife <= 0) spk.visible = false;
      }

      /* 먼지 */
      var da2 = dustGeo.attributes.position.array;
      for (var d2 = 0; d2 < DN; d2++) {
        da2[d2 * 3 + 1] += Math.sin(tsec * 0.5 + dustPhase[d2]) * dt * 0.02;
        da2[d2 * 3] += Math.cos(tsec * 0.32 + dustPhase[d2]) * dt * 0.012;
      }
      dustGeo.attributes.position.needsUpdate = true;
    }

    function loop(now) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      var dt = (now - last) / 1000;
      last = now;
      if (!(dt > 0) || dt > 0.12) dt = 0.016;
      update(dt);
      renderer.render(scene, camera);
    }
    function start() {
      if (running || document.hidden) return;
      running = true; last = performance.now();
      raf = requestAnimationFrame(loop);
    }
    function stop() { running = false; if (raf) cancelAnimationFrame(raf); raf = 0; }

    var io = null;
    if (window.IntersectionObserver) {
      io = new IntersectionObserver(function (es) {
        es.forEach(function (en) { if (en.isIntersecting) start(); else stop(); });
      }, { threshold: 0.04 });
      io.observe(stage);
    } else start();

    function onVis() { if (document.hidden) stop(); else start(); }
    document.addEventListener('visibilitychange', onVis, sig);

    update(0.016);
    renderer.render(scene, camera);
    setTimeout(function () { hideHint(); }, 4600);

    return {
      focus: focus,
      zoom: function (d) { tv.dist = clamp(tv.dist + d, 5.0, 11.0); stopAuto(); },
      reset: function () { tv.az = HOME.az; tv.pol = HOME.pol; tv.dist = HOME.dist; autoPause = 0; },
      setAuto: function (v) { auto = !!v; updateRotBtn(auto); },
      setLang: function (l) { lang_now = l; pillRefs.forEach(drawPill); },
      destroy: function () {
        stop();
        if (io) io.disconnect();
        if (ro) ro.disconnect();
        ac.abort();
        G.forEach(function (g) { if (g && g.dispose) g.dispose(); });
        M.forEach(function (m) { if (m && m.dispose) m.dispose(); });
        TX.forEach(function (t) { if (t && t.dispose) t.dispose(); });
        try { renderer.dispose(); } catch (e) {}
        if (canvas.parentNode) canvas.parentNode.removeChild(canvas);
      }
    };
  }

  /* ───────── 내보내기 ───────── */
  window.DanbiHall = {
    teaser: teaser,
    mount: mount,
    unmount: destroyCurrent,
    title: function (lang) { return U(lang).title; },
    has: true
  };
})();
