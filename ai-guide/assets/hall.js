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
    var chips = HALL.scenes.map(function (s) {
      return '<button type="button" class="hall-chip" data-hs="' + s.id + '" aria-pressed="false">' +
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

    var G = [], M = [], TX = [];
    function geo(g) { G.push(g); return g; }
    function mat(c, o) {
      var m = new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.8, metalness: 0.02 }, o || {}));
      M.push(m); return m;
    }
    function basic(c, o) {
      var m = new THREE.MeshBasicMaterial(Object.assign({ color: c }, o || {}));
      M.push(m); return m;
    }
    function mesh(g, c, o, x, y, z) {
      var m = new THREE.Mesh(geo(g), mat(c, o));
      m.position.set(x || 0, y || 0, z || 0);
      return m;
    }

    var scene = new THREE.Scene();
    var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
    var target = new THREE.Vector3(0, 0.82, 0);
    var view = { az: 0.3, pol: 1.16, dist: 6.8 };
    var tv = { az: 0.3, pol: 1.16, dist: 6.8 };

    scene.add(new THREE.HemisphereLight(0xfffdf8, 0xE2C2AC, 0.5));
    var dir = new THREE.DirectionalLight(0xfff4e6, 0.62); dir.position.set(3.4, 6.5, 4.2); scene.add(dir);
    var fill = new THREE.DirectionalLight(0xcfe0ff, 0.18); fill.position.set(-4.5, 3.2, -3.4); scene.add(fill);
    var warm = new THREE.PointLight(0xffd2ac, 0.18, 12); warm.position.set(0, 2.4, 2.6); scene.add(warm);

    /* ── 무대 ── */
    var plat = mesh(new THREE.CylinderGeometry(2.55, 2.66, 0.34, 64), 0xF0CBB0, { roughness: 0.94 }, 0, -0.17, 0);
    scene.add(plat);
    var topDisc = new THREE.Mesh(geo(new THREE.CircleGeometry(2.55, 64)), basic(0xFAE5CF));
    topDisc.rotation.x = -Math.PI / 2;
    topDisc.position.y = 0.002;
    scene.add(topDisc);

    var rim = new THREE.Mesh(geo(new THREE.TorusGeometry(2.59, 0.045, 10, 76)), mat(0x7FC4A6, { roughness: 0.55 }));
    rim.rotation.x = -Math.PI / 2; rim.position.y = 0.03; scene.add(rim);

    var grass = new THREE.Mesh(geo(new THREE.CircleGeometry(0.82, 36)), mat(0xBEE0B4, { roughness: 1 }));
    grass.rotation.x = -Math.PI / 2; grass.position.set(0, 0.006, -1.62); scene.add(grass);

    var rug = new THREE.Mesh(geo(new THREE.CircleGeometry(0.98, 40)), mat(0xF3D6BC, { roughness: 1 }));
    rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.004, 0.16); scene.add(rug);

    /* ── AI 비서 ── */
    var bot = new THREE.Group(); bot.scale.set(1.46, 1.46, 1.46); scene.add(bot);
    var botBody = new THREE.Group(); bot.add(botBody);
    var bodyMat = mat(0xFFF4E8, { roughness: 0.88 });
    var body = new THREE.Mesh(geo(new THREE.SphereGeometry(0.46, 32, 24)), bodyMat);
    body.scale.set(1, 0.98, 0.93); body.position.y = 0.54; botBody.add(body);
    var belly = new THREE.Mesh(geo(new THREE.SphereGeometry(0.33, 24, 18)), mat(0xFFFCF7, { roughness: 0.95 }));
    belly.scale.set(1, 0.92, 0.5); belly.position.set(0, 0.46, 0.24); botBody.add(belly);

    var scarf = new THREE.Mesh(geo(new THREE.TorusGeometry(0.437, 0.05, 10, 34)), mat(0xF0997B, { roughness: 0.85 }));
    scarf.rotation.x = Math.PI / 2; scarf.position.set(0, 0.40, 0.005); botBody.add(scarf);
    var knot = new THREE.Mesh(geo(new THREE.BoxGeometry(0.1, 0.12, 0.06)), mat(0xF0997B, { roughness: 0.85 }));
    knot.position.set(0.06, 0.33, 0.4); knot.rotation.z = 0.2; botBody.add(knot);
    var badge = new THREE.Mesh(geo(new THREE.BoxGeometry(0.13, 0.09, 0.02)), mat(0x9FD3BE, { roughness: 0.7 }));
    badge.position.set(0.0, 0.30, 0.315); badge.rotation.x = -0.15; botBody.add(badge);

    var eyeMat = mat(0x342D3A, { roughness: 0.3 });
    var eyeGeo = geo(new THREE.SphereGeometry(0.082, 18, 14));
    var eyeL = new THREE.Mesh(eyeGeo, eyeMat); eyeL.position.set(-0.152, 0.68, 0.382); botBody.add(eyeL);
    var eyeR = new THREE.Mesh(eyeGeo, eyeMat); eyeR.position.set(0.152, 0.68, 0.382); botBody.add(eyeR);
    var hlGeo = geo(new THREE.SphereGeometry(0.024, 10, 8));
    var hlMat = basic(0xffffff);
    var hlL = new THREE.Mesh(hlGeo, hlMat); hlL.position.set(-0.128, 0.706, 0.446); botBody.add(hlL);
    var hlR = new THREE.Mesh(hlGeo, hlMat); hlR.position.set(0.176, 0.706, 0.446); botBody.add(hlR);

    var mouth = new THREE.Mesh(geo(new THREE.SphereGeometry(0.052, 14, 10)), eyeMat);
    mouth.scale.set(1.3, 0.6, 0.5); mouth.position.set(0, 0.575, 0.418); botBody.add(mouth);

    var blushMat = basic(0xFFB4A6, { transparent: true, opacity: 0.55 });
    var blushGeo = geo(new THREE.CircleGeometry(0.062, 16));
    function blushAt(x, y) {
      var m = new THREE.Mesh(blushGeo, blushMat);
      var r = 0.46, dy = y - 0.54;
      var z = Math.sqrt(Math.max(0.001, r * r - x * x - dy * dy)) * 0.93;
      m.position.set(x, y, z);
      var n = new THREE.Vector3(x, dy, z / 0.93).normalize();
      m.lookAt(m.position.clone().add(n));
      botBody.add(m);
      return m;
    }
    blushAt(-0.258, 0.575);
    blushAt(0.258, 0.575);

    var ant = new THREE.Mesh(geo(new THREE.CylinderGeometry(0.012, 0.012, 0.17, 8)), mat(0xE8CDAC, { roughness: 0.7 }));
    ant.position.set(0, 1.06, 0); botBody.add(ant);
    var tipMat = new THREE.MeshStandardMaterial({ color: 0xFFD589, emissive: 0xF3AE55, emissiveIntensity: 0.75, roughness: 0.35 });
    M.push(tipMat);
    var tip = new THREE.Mesh(geo(new THREE.SphereGeometry(0.052, 16, 12)), tipMat);
    tip.position.set(0, 1.17, 0); botBody.add(tip);

    var armGeo = geo(new THREE.CapsuleGeometry(0.055, 0.13, 6, 12));
    var pivL = new THREE.Group(); pivL.position.set(-0.4, 0.62, 0.02); botBody.add(pivL);
    var armL = new THREE.Mesh(armGeo, bodyMat); armL.position.set(-0.03, -0.13, 0); armL.rotation.z = 0.55; pivL.add(armL);
    var pivR = new THREE.Group(); pivR.position.set(0.4, 0.62, 0.02); botBody.add(pivR);
    var armR = new THREE.Mesh(armGeo, bodyMat); armR.position.set(0.03, -0.13, 0); armR.rotation.z = -0.55; pivR.add(armR);

    var footGeo = geo(new THREE.SphereGeometry(0.085, 14, 10));
    var ftL = new THREE.Mesh(footGeo, bodyMat); ftL.scale.set(1, 0.6, 1.3); ftL.position.set(-0.15, 0.055, 0.08); botBody.add(ftL);
    var ftR = new THREE.Mesh(footGeo, bodyMat); ftR.scale.set(1, 0.6, 1.3); ftR.position.set(0.15, 0.055, 0.08); botBody.add(ftR);

    var shadow = new THREE.Mesh(geo(new THREE.CircleGeometry(0.92, 28)), basic(0x7A5238, { transparent: true, opacity: 0.15 }));
    shadow.rotation.x = -Math.PI / 2; shadow.position.y = 0.008; scene.add(shadow);

    var halo = new THREE.Mesh(geo(new THREE.TorusGeometry(0.98, 0.013, 8, 54)), basic(0x9FD3BE, { transparent: true, opacity: 0.7 }));
    halo.rotation.x = -Math.PI / 2; halo.position.y = 0.02; scene.add(halo);

    /* ── 캔버스 그림(라벨 · 칠판 · 화면) ── */
    function canvasTex(w, h, draw) {
      var cv = document.createElement('canvas');
      cv.width = w; cv.height = h;
      draw(cv.getContext('2d'), w, h);
      var t = new THREE.CanvasTexture(cv);
      t.anisotropy = 4;
      TX.push(t);
      return { tex: t, cv: cv };
    }

    function roundRect(c, x, y, w, h, r) {
      c.beginPath();
      c.moveTo(x + r, y);
      c.arcTo(x + w, y, x + w, y + h, r);
      c.arcTo(x + w, y + h, x, y + h, r);
      c.arcTo(x, y + h, x, y, r);
      c.arcTo(x, y, x + w, y, r);
      c.closePath();
    }

    var labelRefs = [];

    function labelSprite(id) {
      var w = 520, h = 168;
      var ref = canvasTex(w, h, function () {});
      var sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: ref.tex, transparent: true, depthWrite: false }));
      sp.scale.set(1.18, 0.38, 1);
      sp.userData = { id: id, cv: ref.cv, tex: ref.tex };
      M.push(sp.material);
      labelRefs.push(sp);
      drawLabel(sp);
      return sp;
    }

    function drawLabel(sp) {
      var s = byId(sp.userData.id);
      if (!s) return;
      var cv = sp.userData.cv, c = cv.getContext('2d'), W = cv.width, H = cv.height;
      var text = pick(s.name, lang_now);
      c.clearRect(0, 0, W, H);
      c.fillStyle = 'rgba(255,253,250,0.96)';
      roundRect(c, 10, 12, W - 20, H - 24, 44); c.fill();
      c.lineWidth = 6; c.strokeStyle = 'rgba(233,127,94,0.42)'; c.stroke();

      c.textBaseline = 'middle';
      c.font = '58px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
      c.textAlign = 'center';
      c.fillText(s.emoji, 66, H / 2 + 2);

      var size = 40;
      var avail = W - 150;
      do {
        c.font = '700 ' + size + 'px Pretendard, -apple-system, "Malgun Gothic", "Noto Sans KR", sans-serif';
        size -= 2;
      } while (c.measureText(text).width > avail && size > 20);
      c.textAlign = 'left';
      c.fillStyle = '#3B3540';
      c.fillText(text, 108, H / 2 + 2);
      sp.userData.tex.needsUpdate = true;
    }

    var lang_now = lang;

    var menuTex = canvasTex(256, 176, function (c, w, h) {
      c.fillStyle = '#4E4A57'; roundRect(c, 0, 0, w, h, 18); c.fill();
      c.fillStyle = '#FDF6EC'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.font = '34px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
      c.fillText('☕', w / 2, 44);
      c.font = '700 26px Pretendard, sans-serif';
      c.fillText('MENU', w / 2, 86);
      c.strokeStyle = 'rgba(253,246,236,.55)'; c.lineWidth = 3;
      [116, 132, 148].forEach(function (y, i) {
        c.beginPath(); c.moveTo(44, y); c.lineTo(44 + (170 - i * 30), y); c.stroke();
      });
    });
    var screenTex = canvasTex(256, 160, function (c, w, h) {
      c.fillStyle = '#EAF1FB'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#C9DCF3'; c.fillRect(0, 0, w, 22);
      c.fillStyle = '#A9C6E8';
      [46, 68, 90, 112].forEach(function (y, i) {
        c.fillRect(22, y, 120 + (i % 2) * 60, 9);
      });
      c.fillStyle = '#F6C9B4'; roundRect(c, 160, 40, 74, 96, 12); c.fill();
    });

    /* ── 소품 ── */
    var props = [];

    function addProp(id, node, labelY) {
      node.userData.propId = id;
      node.traverse(function (o) { o.userData.propId = id; });
      scene.add(node);
      var lab = labelSprite(id);
      lab.position.set(node.position.x * 1.06, labelY, node.position.z * 1.06);
      scene.add(lab);

      var ring = new THREE.Mesh(geo(new THREE.TorusGeometry(0.5, 0.035, 8, 34)), basic(0xFFC79E, { transparent: true, opacity: 0 }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(node.position.x, 0.02, node.position.z);
      scene.add(ring);

      props.push({ id: id, node: node, label: lab, ring: ring, labelY: labelY, pulse: 0, base: node.scale.x || 1 });
    }

    /* 카페 */
    (function () {
      var g = new THREE.Group(); g.position.set(-1.58, 0, 0.61); g.scale.setScalar(1.24);
      g.add(mesh(new THREE.CylinderGeometry(0.44, 0.42, 0.06, 24), 0xEAC9A9, {}, 0, 0.41, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.04, 0.05, 0.4, 12), 0xCE9F78, {}, 0, 0.2, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.014, 22), 0xFFFCF7, {}, 0.11, 0.449, 0.07));
      g.add(mesh(new THREE.CylinderGeometry(0.1, 0.082, 0.13, 20), 0xFFFCF7, {}, 0.11, 0.517, 0.07));
      g.add(mesh(new THREE.CylinderGeometry(0.088, 0.088, 0.012, 20), 0x8B5E43, {}, 0.11, 0.577, 0.07));
      var hd = mesh(new THREE.TorusGeometry(0.045, 0.013, 8, 16), 0xFFFCF7, {}, 0.207, 0.517, 0.07);
      hd.rotation.y = Math.PI / 2; g.add(hd);
      var board = new THREE.Mesh(geo(new THREE.BoxGeometry(0.62, 0.46, 0.04)), mat(0x4E4A57, { roughness: 0.92 }));
      board.position.set(-0.12, 0.63, -0.44); board.rotation.y = 0.3; g.add(board);
      var face = new THREE.Mesh(geo(new THREE.PlaneGeometry(0.56, 0.4)), basic(0xffffff, { map: menuTex.tex }));
      face.position.set(-0.12 + Math.sin(0.3) * 0.03, 0.63, -0.44 + Math.cos(0.3) * 0.03);
      face.rotation.y = 0.3; g.add(face);
      var stool = mesh(new THREE.CylinderGeometry(0.17, 0.15, 0.06, 16), 0xF3D9C0, {}, 0.55, 0.28, 0.28);
      g.add(stool);
      g.add(mesh(new THREE.CylinderGeometry(0.03, 0.035, 0.26, 10), 0xD8B394, {}, 0.55, 0.14, 0.28));
      addProp('cafe', g, 1.34);
    })();

    /* 사무실 책상 (서류 · 메모) */
    (function () {
      var g = new THREE.Group(); g.position.set(1.8, 0, 0.29); g.rotation.y = -0.42; g.scale.setScalar(1.16);
      g.add(mesh(new THREE.BoxGeometry(1.22, 0.07, 0.68), 0xE9C9A6, {}, 0, 0.5, 0));
      [[-0.53, -0.28], [0.53, -0.28], [-0.53, 0.28], [0.53, 0.28]].forEach(function (p) {
        g.add(mesh(new THREE.BoxGeometry(0.06, 0.5, 0.06), 0xC9A583, {}, p[0], 0.25, p[1]));
      });
      g.add(mesh(new THREE.BoxGeometry(0.16, 0.13, 0.07), 0x8F889C, {}, 0, 0.6, -0.14));
      g.add(mesh(new THREE.BoxGeometry(0.64, 0.4, 0.035), 0x6E6878, {}, 0, 0.85, -0.16));
      var scr = new THREE.Mesh(geo(new THREE.PlaneGeometry(0.58, 0.34)), basic(0xffffff, { map: screenTex.tex }));
      scr.position.set(0, 0.85, -0.14); g.add(scr);
      /* 책상 위 소품 */
      g.add(mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.1, 14), 0xE98F72, {}, -0.42, 0.58, 0.22));
      g.add(mesh(new THREE.BoxGeometry(0.22, 0.02, 0.16), 0xCBB7A0, {}, 0.44, 0.545, 0.16));
      scene.add(g);

      /* 서류 — 책상 위, 누르는 소품 */
      var paperG = new THREE.Group(); paperG.position.set(1.58, 0.548, 0.56); paperG.rotation.y = 0.22;
      var sheet = mesh(new THREE.PlaneGeometry(0.5, 0.33), 0xFFFDF9, { roughness: 0.95 }, 0, 0, 0);
      sheet.rotation.x = -Math.PI / 2; paperG.add(sheet);
      for (var i = 0; i < 5; i++) {
        var ln = mesh(new THREE.PlaneGeometry(0.34 - (i % 2) * 0.09, 0.013), 0xC9C0D2, {}, -0.04, 0.004, -0.1 + i * 0.05);
        ln.rotation.x = -Math.PI / 2; paperG.add(ln);
      }
      addProp('doc', paperG, 1.62);

      /* 메모판 — 책상 옆에 세운 화이트보드, 누르는 소품 */
      var mg = new THREE.Group(); mg.position.set(2.2, 0, -0.28); mg.rotation.y = -0.55;
      mg.add(mesh(new THREE.BoxGeometry(0.56, 0.44, 0.03), 0xFBF7F1, {}, 0, 0.72, 0));
      mg.add(mesh(new THREE.BoxGeometry(0.6, 0.48, 0.02), 0xE4B58F, {}, 0, 0.72, -0.025));
      [0xFFE08A, 0xFFC5D0, 0xA9D9C4].forEach(function (col, i) {
        var nt = mesh(new THREE.BoxGeometry(0.13, 0.13, 0.008), col, {}, -0.16 + i * 0.16, 0.78 - (i % 2) * 0.12, 0.02);
        nt.rotation.z = (i - 1) * 0.12;
        mg.add(nt);
      });
      mg.add(mesh(new THREE.BoxGeometry(0.05, 0.5, 0.05), 0xD9BE9F, {}, -0.2, 0.25, 0));
      mg.add(mesh(new THREE.BoxGeometry(0.05, 0.5, 0.05), 0xD9BE9F, {}, 0.2, 0.25, 0));
      mg.add(mesh(new THREE.BoxGeometry(0.5, 0.04, 0.2), 0xD9BE9F, {}, 0, 0.02, 0));
      addProp('memo', mg, 1.02);
    })();

    /* 농장 */
    (function () {
      var g = new THREE.Group(); g.position.set(0, 0, -1.6); g.scale.setScalar(1.2);
      g.add(mesh(new THREE.CylinderGeometry(0.3, 0.23, 0.32, 22), 0xE7A987, {}, 0, 0.16, 0));
      g.add(mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.022, 22), 0x6E5A47, {}, 0, 0.325, 0));
      for (var i = 0; i < 7; i++) {
        var a = (i / 7) * Math.PI * 2;
        var lf = mesh(new THREE.SphereGeometry(0.11, 12, 10), i % 2 ? 0x8FCB8A : 0xA9DBA4, { roughness: 0.92 },
          Math.cos(a) * 0.13, 0.4 + (i % 3) * 0.045, Math.sin(a) * 0.13);
        lf.scale.set(1, 0.5, 0.55);
        lf.rotation.z = Math.cos(a) * 0.7;
        lf.rotation.x = Math.sin(a) * 0.7;
        g.add(lf);
      }
      var can = new THREE.Group(); can.position.set(0.72, 0, 0.12);
      can.add(mesh(new THREE.CylinderGeometry(0.13, 0.15, 0.26, 18), 0xA9D9C4, {}, 0, 0.13, 0));
      var sp = mesh(new THREE.CylinderGeometry(0.028, 0.045, 0.32, 10), 0xA9D9C4, {}, 0.15, 0.17, 0);
      sp.rotation.z = -1.0; can.add(sp);
      var ch = mesh(new THREE.TorusGeometry(0.085, 0.017, 8, 16), 0xA9D9C4, {}, -0.11, 0.21, 0);
      ch.rotation.y = Math.PI / 2; can.add(ch);
      g.add(can);
      var crate = new THREE.Group(); crate.position.set(-0.66, 0, 0.1);
      crate.add(mesh(new THREE.BoxGeometry(0.42, 0.22, 0.32), 0xE9D2B4, {}, 0, 0.11, 0));
      crate.add(mesh(new THREE.BoxGeometry(0.44, 0.02, 0.34), 0xD8BC9F, {}, 0, 0.22, 0));
      g.add(crate);
      addProp('plant', g, 1.3);
    })();

    /* 우체통 */
    (function () {
      var g = new THREE.Group(); g.position.set(-1.16, 0, -1.34); g.rotation.y = 0.4; g.scale.setScalar(1.05);
      g.add(mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.72, 10), 0xCBAE90, {}, 0, 0.36, 0));
      g.add(mesh(new THREE.BoxGeometry(0.38, 0.26, 0.24), 0xEE9480, {}, 0, 0.79, 0));
      var roof = mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.38, 16, 1, false, 0, Math.PI), 0xE27D68, {}, 0, 0.92, 0);
      roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; g.add(roof);
      g.add(mesh(new THREE.BoxGeometry(0.18, 0.03, 0.02), 0xFDF0E7, {}, 0, 0.79, 0.125));
      var env = new THREE.Group(); env.position.set(0.02, 1.12, 0.02); env.rotation.x = -0.28;
      env.add(mesh(new THREE.PlaneGeometry(0.28, 0.19), 0xFFFDF8, { roughness: 0.9 }, 0, 0, 0));
      var fl = mesh(new THREE.PlaneGeometry(0.28, 0.1), 0xF3E2D2, {}, 0, 0.045, 0.003);
      fl.rotation.x = 0.02; env.add(fl);
      g.add(env);
      addProp('mail', g, 1.34);
    })();

    /* 책 더미 */
    (function () {
      var g = new THREE.Group(); g.position.set(1.07, 0, -1.28); g.rotation.y = -0.35; g.scale.setScalar(1.18);
      [0xB7A6DC, 0xF3D08A, 0x9CC3E6].forEach(function (col, i) {
        var b = mesh(new THREE.BoxGeometry(0.56, 0.095, 0.38), col, { roughness: 0.85 }, 0, 0.05 + i * 0.1, 0);
        b.rotation.y = (i - 1) * 0.14;
        g.add(b);
      });
      var lean = mesh(new THREE.BoxGeometry(0.52, 0.09, 0.34), 0xF0B9C6, { roughness: 0.85 }, 0.44, 0.2, 0.16);
      lean.rotation.z = -1.02; lean.rotation.y = 0.2;
      g.add(lean);
      g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.06, 12), 0xCBB7A0, {}, -0.3, 0.03, 0.26));
      addProp('book', g, 1.12);
    })();

    /* 앞쪽 장식 (누를 수 없는 소품) — 빈 바닥을 채워 공간처럼 보이게 */
    (function () {
      var matF = new THREE.Mesh(geo(new THREE.CircleGeometry(0.6, 28)), mat(0xE2D2F0, { roughness: 1 }));
      matF.rotation.x = -Math.PI / 2; matF.position.set(0.04, 0.005, 1.24); scene.add(matF);
      var cupF = mesh(new THREE.CylinderGeometry(0.09, 0.075, 0.12, 16), 0xFFFCF7, {}, 0.34, 0.065, 1.16);
      scene.add(cupF);
      scene.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.01, 16), 0x8B5E43, {}, 0.34, 0.13, 1.16));
      var potF = mesh(new THREE.CylinderGeometry(0.1, 0.08, 0.14, 14), 0xE7A987, {}, -0.3, 0.07, 1.32);
      scene.add(potF);
      for (var i = 0; i < 3; i++) {
        var fl = mesh(new THREE.SphereGeometry(0.06, 10, 8), i === 0 ? 0xF3B5C4 : 0xBFE0B0, { roughness: 0.9 },
          -0.3 + (i - 1) * 0.05, 0.19 + (i % 2) * 0.04, 1.32);
        scene.add(fl);
      }
      var stoolF = new THREE.Group(); stoolF.position.set(-1.0, 0, 0.9);
      stoolF.add(mesh(new THREE.CylinderGeometry(0.2, 0.18, 0.07, 16), 0xF3D9C0, {}, 0, 0.3, 0));
      stoolF.add(mesh(new THREE.CylinderGeometry(0.035, 0.045, 0.28, 10), 0xD8B394, {}, 0, 0.15, 0));
      scene.add(stoolF);
    })();

    /* ── 불꽃 ── */
    var SPK = 34;
    var spkGeo = new THREE.BufferGeometry();
    var spkPos = new Float32Array(SPK * 3);
    spkGeo.setAttribute('position', new THREE.BufferAttribute(spkPos, 3));
    var starTex = canvasTex(64, 64, function (c, w, h) {
      var gd = c.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      gd.addColorStop(0, 'rgba(255,255,255,1)');
      gd.addColorStop(0.35, 'rgba(255,214,160,0.95)');
      gd.addColorStop(1, 'rgba(255,196,120,0)');
      c.fillStyle = gd; c.fillRect(0, 0, w, h);
    });
    var spkMat = new THREE.PointsMaterial({
      size: 0.2, map: starTex.tex, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, opacity: 1
    });
    M.push(spkMat);
    var spk = new THREE.Points(spkGeo, spkMat);
    spk.visible = false; spk.frustumCulled = false; scene.add(spk);
    var spkVel = [], spkLife = 0, spkOrigin = new THREE.Vector3();

    function burst(p) {
      spkOrigin.copy(p);
      spkVel = [];
      for (var i = 0; i < SPK; i++) {
        spkPos[i * 3] = p.x; spkPos[i * 3 + 1] = p.y + 0.1; spkPos[i * 3 + 2] = p.z;
        var a = Math.random() * Math.PI * 2, sp = 0.6 + Math.random() * 1.5;
        spkVel.push(new THREE.Vector3(Math.cos(a) * sp * 0.6, 1.1 + Math.random() * 1.4, Math.sin(a) * sp * 0.6));
      }
      spkGeo.attributes.position.needsUpdate = true;
      spk.visible = true;
      spkMat.opacity = 1;
      spkLife = 1;
    }

    /* ── 시점 · 조작 ── */
    var auto = true, autoOff = 0;
    var yaw = 0, tYaw = 0, pickYaw = 0, hop = 0, tsec = 0, blinkP = 0, blinkT = 2.2, lastPick = -9999;
    var dragging = false;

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
      if (!pts.has(e.pointerId)) return;
      pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
      if (pts.size >= 2) {
        var d = dist2();
        if (lastDist) tv.dist = clamp(tv.dist - (d - lastDist) * 0.02, 4.8, 10.5);
        lastDist = d;
        return;
      }
      var dx = e.clientX - px, dy = e.clientY - py;
      px = e.clientX; py = e.clientY;
      moved += Math.abs(dx) + Math.abs(dy);
      if (moved > 4) dragging = true;
      tv.az -= dx * 0.0062;
      tv.pol = clamp(tv.pol - dy * 0.0045, 0.42, 1.33);
      hideHint();
    }, sig);
    function endPtr(e) {
      pts.delete(e.pointerId);
      if (pts.size < 2) lastDist = 0;
      if (ptrDown && moved < 9 && Date.now() - t0 < 700) {
        var id = hitAt(e.clientX, e.clientY);
        if (id) onPick(id);
      }
      if (!pts.size) ptrDown = false;
    }
    canvas.addEventListener('pointerup', endPtr, sig);
    canvas.addEventListener('pointercancel', endPtr, sig);
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      tv.dist = clamp(tv.dist + e.deltaY * 0.004, 4.8, 10.5);
      stopAuto();
    }, { passive: false, signal: ac.signal });

    var ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
    function hitAt(cx, cy) {
      var r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return null;
      ndc.x = ((cx - r.left) / r.width) * 2 - 1;
      ndc.y = -((cy - r.top) / r.height) * 2 + 1;
      ray.setFromCamera(ndc, camera);
      var list = props.map(function (p) { return p.node; });
      var hits = ray.intersectObjects(list, true);
      if (!hits.length) return null;
      var o = hits[0].object;
      while (o && !o.userData.propId) o = o.parent;
      return o ? o.userData.propId : null;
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
      for (var i = 0; i < props.length; i++) {
        var p = props[i];
        if (p.id !== id) continue;
        p.pulse = 1;
        lastPick = tsec;
        var wp = new THREE.Vector3();
        p.node.getWorldPosition(wp);
        pickYaw = Math.atan2(wp.x, wp.z);
        hop = 1;
        burst(new THREE.Vector3(wp.x, wp.y + 0.35, wp.z));
        return;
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
    var raf = 0, running = false, last = 0;

    function update(dt) {
      tsec += dt;

      /* 시점 */
      if (auto) { tv.az += dt * 0.14; view.az += dt * 0.14; }
      view.az += shortest(view.az, tv.az) * Math.min(1, dt * 6);
      view.pol += (tv.pol - view.pol) * Math.min(1, dt * 6);
      view.dist += (tv.dist - view.dist) * Math.min(1, dt * 6);

      var aspect = camera.aspect || 1;
      var needV = 2 * Math.atan(3.6 / (view.dist * aspect)) * 180 / Math.PI;
      var fov = clamp(Math.max(42, needV * 1.06), 42, 70);
      if (Math.abs(camera.fov - fov) > 0.15) { camera.fov = fov; camera.updateProjectionMatrix(); }

      var sp = Math.sin(view.pol), cp = Math.cos(view.pol);
      camera.position.set(
        target.x + view.dist * sp * Math.sin(view.az),
        target.y + view.dist * cp,
        target.z + view.dist * sp * Math.cos(view.az)
      );
      camera.lookAt(target);

      /* 비서 */
      botBody.position.y = Math.sin(tsec * 1.7) * 0.018;
      body.scale.y = 0.98 + Math.sin(tsec * 1.7) * 0.012;
      body.scale.x = 1 - Math.sin(tsec * 1.7) * 0.006;

      blinkT -= dt;
      if (blinkT <= 0) { blinkT = 2.2 + Math.random() * 2.6; blinkP = 0.16; }
      if (blinkP > 0) blinkP -= dt;
      var open = blinkP > 0 ? Math.max(0.12, Math.abs(blinkP - 0.08) / 0.08) : 1;
      eyeL.scale.y = eyeR.scale.y = open;

      /* 소품 쪽을 바라보되, 몸은 카메라 쪽으로 55° 안에서만 돌립니다(등을 보이지 않게). */
      var base = view.az;
      var want = (tsec - lastPick < 3.6) ? pickYaw : base;
      tYaw = base + clamp(shortest(base, want), -0.55, 0.55);
      yaw += shortest(yaw, tYaw) * Math.min(1, dt * 4.2);
      bot.rotation.y = yaw;

      if (hop > 0) {
        hop = Math.max(0, hop - dt / 0.62);
        var hp = 1 - hop;
        bot.position.y = Math.sin(hp * Math.PI) * 0.32;
        var wave = Math.sin(hp * Math.PI) * 1.25;
        pivL.rotation.z = wave; pivR.rotation.z = -wave;
      } else {
        bot.position.y = 0;
        pivL.rotation.z += (0 - pivL.rotation.z) * Math.min(1, dt * 5);
        pivR.rotation.z += (0 - pivR.rotation.z) * Math.min(1, dt * 5);
      }

      tipMat.emissiveIntensity = 0.6 + Math.sin(tsec * 2.6) * 0.25;
      halo.rotation.z = tsec * 0.5;
      halo.material.opacity = 0.45 + Math.sin(tsec * 1.6) * 0.15;

      /* 소품 · 라벨 */
      for (var i = 0; i < props.length; i++) {
        var p = props[i];
        if (p.pulse > 0) {
          p.pulse = Math.max(0, p.pulse - dt / 0.72);
          var k = Math.sin((1 - p.pulse) * Math.PI);
          var sc = (p.base || 1) * (1 + k * 0.13);
          p.node.scale.set(sc, sc, sc);
          p.ring.material.opacity = k * 0.85;
          p.ring.scale.setScalar(0.85 + (1 - p.pulse) * 0.7);
          p.label.scale.set(1.18 * (1 + k * 0.06), 0.38 * (1 + k * 0.06), 1);
        } else if (Math.abs(p.node.scale.x - (p.base || 1)) > 0.001) {
          p.node.scale.setScalar(p.base || 1);
          p.ring.material.opacity = 0;
          p.label.scale.set(1.18, 0.38, 1);
        }
        p.label.position.y = p.labelY + Math.sin(tsec * 1.4 + i) * 0.02;
      }
      declutterLabels();

      /* 불꽃 */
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
    }

    /* 이름표가 서로 겹치면(어느 각도에서든) 가까운 것만 남깁니다. */
    var _pv = new THREE.Vector3();
    function declutterLabels() {
      var H2 = canvas.clientHeight || 300;
      var W2 = canvas.clientWidth || 300;
      if (!H2 || !W2) return;
      var ppw = H2 / (2 * Math.tan((camera.fov * Math.PI) / 360));
      var list = props.slice().sort(function (a, b) {
        return camera.position.distanceTo(a.label.position) - camera.position.distanceTo(b.label.position);
      });
      var placed = [];
      for (var i = 0; i < list.length; i++) {
        var p = list[i];
        var d = camera.position.distanceTo(p.label.position) || 1;
        var w = (1.18 * ppw) / d, h = (0.38 * ppw) / d;
        _pv.copy(p.label.position).project(camera);
        var sx = (_pv.x * 0.5 + 0.5) * W2, sy = (-_pv.y * 0.5 + 0.5) * H2;
        var clash = _pv.z > 1 || sx < -w || sx > W2 + w;
        for (var j = 0; j < placed.length && !clash; j++) {
          var q = placed[j];
          if (Math.abs(q.x - sx) < (q.w + w) / 2 + 8 && Math.abs(q.y - sy) < (q.h + h) / 2 + 5) clash = true;
        }
        p.label.visible = !clash;
        if (!clash) placed.push({ x: sx, y: sy, w: w, h: h });
      }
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

    /* 첫 렌더 */
    update(0.016);
    renderer.render(scene, camera);
    hideHintLater();
    function hideHintLater() { setTimeout(function () { hideHint(); }, 4600); }

    return {
      focus: focus,
      zoom: function (d) { tv.dist = clamp(tv.dist + d, 4.8, 10.5); stopAuto(); },
      reset: function () { tv.az = 0.3; tv.pol = 1.16; tv.dist = 6.8; },
      setAuto: function (v) { auto = !!v; updateRotBtn(auto); },
      setLang: function (l) { lang_now = l; labelRefs.forEach(drawLabel); },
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
