/* 단비랩 내 책장 오디오 리더 — app.js
   · 기본 4권은 books/*.js(window.DANBI_BOOKS)에서 읽는다.
   · 내 책 추가분은 localStorage의 user_books_idx + ub_<id>에, 들은 자리는 bm_<id>에 따로 저장한다.
   · 소리 읽기는 기기 안의 window.speechSynthesis만 쓴다(무료, 인터넷 없음). */
(function () {
  'use strict';

  // ───────────── 상수 ─────────────
  window.DANBI_BOOKS = window.DANBI_BOOKS || {};
  var STORE_BOOKS = window.DANBI_BOOKS;
  var CATALOG = Array.isArray(window.DANBI_CATALOG) ? window.DANBI_CATALOG : [];
  var CAT_MAP = {};
  CATALOG.forEach(function (m) { CAT_MAP[m.id] = m; });
  var DEFAULT_IDS = CATALOG.map(function (m) { return m.id; });
  var CATEGORY_TABS = [
    { key: 'all', label: '전체' },
    { key: '고전·소설', label: '고전·소설' },
    { key: 'AI·실무', label: 'AI·실무' },
    { key: '에세이·선물', label: '에세이·선물' },
    { key: '농장·생활', label: '농장·생활' },
    { key: 'user', label: '내가 추가한 책' }
  ];
  var bookLoads = {};
  var installPromptEvt = null;
  var USER_COLORS = {
    burgundy: { label: '버건디', cloth: '#5B2333', accent: '#D9B670' },
    navy:     { label: '네이비', cloth: '#1F3049', accent: '#C8B27A' },
    sage:     { label: '세이지', cloth: '#2F4838', accent: '#D4BA78' },
    forest:   { label: '포레스트', cloth: '#1F3B34', accent: '#E0B46A' },
    charcoal: { label: '차콜', cloth: '#242B35', accent: '#C9D3DF' }
  };
  var COLOR_KEYS = Object.keys(USER_COLORS);
  var RATES = [0.8, 1.0, 1.2, 1.4, 1.6];
  var AUDIO_RATES = [0.8, 1.0, 1.2, 1.5];
  var FONT_MIN = 15, FONT_MAX = 28, FONT_DEFAULT = 18;
  var TIMER_MODES = ['off', '15', '30', '60', 'chapter'];
  var MAX_BODY_CHARS = 1500000;

  var state = {
    bookId: null,
    chapter: 0,
    para: 0,
    playing: false,
    pausedChunk: 0,
    chunks: [],
    chunkIndex: 0,
    chunksFor: -1,
    speechSession: 0,
    rate: 1.0,
    fontSize: FONT_DEFAULT,
    theme: 'sepia',
    voiceURI: '',
    voices: [],
    tts: false,
    timerMode: 'off',
    timerEndAt: 0,
    timerTick: null,
    sheet: null,
    drawerOpen: false,
    addColor: 'burgundy',
    addAutoTitle: '',
    category: 'all',
    loading: false,
    mode: 'tts'
  };

  // MP3 오디오북 플레이어 상태 (hasAudio 책) — 화면이 꺼져도 이어지는 실제 <audio> 재생
  var audio = {
    id: null, chapters: null, index: 0, rate: 1.0,
    pending: null, seeking: false, lastSave: 0, lastPosTick: 0
  };

  var lib = { defaults: [], userMeta: [], userBooks: {} };
  var toastTimer = null;
  var previewTimer = null;

  // ───────────── 작은 도우미 ─────────────
  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined && text !== null) n.textContent = text;
    return n;
  }

  function lsGet(k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) {
    try { window.localStorage.setItem(k, v); return { ok: true }; }
    catch (e) { return { ok: false, error: e }; }
  }
  function lsRemove(k) { try { window.localStorage.removeItem(k); } catch (e) {} }
  function isQuotaError(e) {
    return !!e && (e.name === 'QuotaExceededError' || e.name === 'NS_ERROR_DOM_QUOTA_REACHED' || e.code === 22 || e.code === 1014);
  }
  function storageErrorMsg(e) {
    if (isQuotaError(e)) return '기기 저장 공간이 가득 차서 넣지 못했어요. 전에 넣은 책을 지우거나 본문을 조금 줄여 다시 시도해 주세요.';
    if (e && e.name === 'SecurityError') return '이 화면에서는 저장할 수 없어요. Pickle 앱에서 이 미니앱을 열어 주세요.';
    return '책을 저장하지 못했어요. 잠시 뒤에 다시 시도해 주세요.';
  }
  function sessionGet(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } }
  function sessionSet(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }
  function sessionRemove(k) { try { window.sessionStorage.removeItem(k); } catch (e) {} }

  function toast(msg) {
    var t = $('toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-show'); }, 2800);
  }

  // ───────────── 책 목록 ─────────────
  function isDefaultBook(id) { return DEFAULT_IDS.indexOf(id) !== -1; }

  function loadUserBooks() {
    lib.userMeta = [];
    lib.userBooks = {};
    var raw = lsGet('user_books_idx');
    if (!raw) return;
    var idx;
    try { idx = JSON.parse(raw); } catch (e) { return; }
    if (!Array.isArray(idx)) return;
    idx.forEach(function (meta) {
      if (!meta || !meta.id || DEFAULT_IDS.indexOf(meta.id) !== -1) return;
      if (lib.userBooks[meta.id]) return;
      var braw = lsGet('ub_' + meta.id);
      if (!braw) return;
      try {
        var book = JSON.parse(braw);
        if (book && Array.isArray(book.chapters) && book.chapters.length) {
          book.id = meta.id;
          if (!book.color) book.color = meta.color || USER_COLORS.burgundy.cloth;
          if (!book.accent) book.accent = meta.accent || USER_COLORS.burgundy.accent;
          if (!book.unit) book.unit = '장';
          lib.userBooks[meta.id] = book;
          lib.userMeta.push(meta);
        }
      } catch (e) {}
    });
  }
  function allBooks() {
    var out = lib.defaults.slice();
    lib.userMeta.forEach(function (m) {
      var b = lib.userBooks[m.id];
      if (b) out.push(b);
    });
    return out;
  }
  function getBook(id) {
    if (!id) return null;
    if (CAT_MAP[id]) return STORE_BOOKS[id] || null;
    return lib.userBooks[id] || null;
  }
  function getMeta(id) {
    if (!id) return null;
    if (CAT_MAP[id]) return CAT_MAP[id];
    for (var i = 0; i < lib.userMeta.length; i++) if (lib.userMeta[i].id === id) return lib.userMeta[i];
    if (lib.userBooks[id]) return lib.userBooks[id];
    return null;
  }
  function getCounts(id) {
    var b = getBook(id);
    if (b && b.chapters) {
      return {
        cb: b.chapters.map(function (c) { return (c.b || []).length; }),
        ct: b.chapters.map(function (c) { return c.t || ''; })
      };
    }
    var m = CAT_MAP[id];
    if (m && m.cb) return { cb: m.cb, ct: m.ct || [] };
    return { cb: [], ct: [] };
  }
  function totalBlocks(id) {
    var cb = getCounts(id).cb, n = 0;
    for (var i = 0; i < cb.length; i++) n += cb[i];
    return n;
  }
  function blocksBefore(id, c) {
    var cb = getCounts(id).cb, n = 0;
    for (var i = 0; i < c && i < cb.length; i++) n += cb[i];
    return n;
  }
  function clampPos(id, c, p) {
    var cb = getCounts(id).cb;
    c = parseInt(c, 10); p = parseInt(p, 10);
    if (!isFinite(c)) c = 0;
    if (!isFinite(p)) p = 0;
    if (!cb.length) return { c: 0, p: 0 };
    c = Math.max(0, Math.min(cb.length - 1, c));
    var n = cb[c];
    p = Math.max(0, Math.min(Math.max(0, n - 1), p));
    return { c: c, p: p };
  }
  function progressPercent(id, pos) {
    var total = totalBlocks(id);
    if (total <= 1) return 0;
    var idx = blocksBefore(id, pos.c) + pos.p;
    var pct = Math.round((idx / (total - 1)) * 100);
    return Math.max(0, Math.min(100, pct));
  }

  // ───────────── MP3 오디오북 메타 도우미 ─────────────
  // catalog 항목: hasAudio:true, audioChapters: [[장제목, 파일명, 길이(초), 원본 장 번호], ...]
  function hasAudio(meta) {
    return !!(meta && meta.hasAudio && Array.isArray(meta.audioChapters) && meta.audioChapters.length);
  }
  function audioBookChapterOf(chs, ai) {
    var c = chs[ai] && chs[ai][3];
    return (typeof c === 'number' && c >= 0) ? c : ai;
  }
  function audioIndexForBookChapter(chs, ci) {
    for (var i = 0; i < chs.length; i++) if (audioBookChapterOf(chs, i) === ci) return i;
    return 0;
  }
  function audioTotalDuration(chs) {
    var s = 0;
    for (var i = 0; i < chs.length; i++) s += (chs[i][2] || 0);
    return s;
  }
  function audioSavedIndex(meta, saved) {
    var chs = meta.audioChapters || [];
    if (!chs.length) return 0;
    if (saved && typeof saved.ai === 'number' && saved.ai >= 0 && saved.ai < chs.length) return saved.ai;
    if (saved && typeof saved.c === 'number') return audioIndexForBookChapter(chs, saved.c);
    return 0;
  }
  function audioProgressPercent(meta, saved) {
    var chs = meta.audioChapters || [];
    var total = audioTotalDuration(chs);
    if (!total) return 0;
    var ai = audioSavedIndex(meta, saved);
    var done = 0;
    for (var i = 0; i < ai && i < chs.length; i++) done += (chs[i][2] || 0);
    if (saved && typeof saved.at === 'number') done += Math.max(0, saved.at);
    return Math.max(0, Math.min(100, Math.round((done / total) * 100)));
  }
  function fmtDurHuman(sec) {
    sec = Math.max(0, Math.round(sec || 0));
    var h = Math.floor(sec / 3600);
    var m = Math.round((sec % 3600) / 60);
    if (h > 0) return h + '시간' + (m > 0 ? ' ' + m + '분' : '');
    return Math.max(1, m) + '분';
  }

  function loadPos(id) {
    var raw = lsGet('bm_' + id);
    if (!raw) return null;
    try {
      var o = JSON.parse(raw);
      if (o && isFinite(o.c) && isFinite(o.p)) {
        var rec = { c: parseInt(o.c, 10), p: parseInt(o.p, 10), t: o.t || 0 };
        if (typeof o.at === 'number' && isFinite(o.at)) rec.at = Math.max(0, o.at);
        if (typeof o.ai === 'number' && isFinite(o.ai)) rec.ai = parseInt(o.ai, 10);
        return rec;
      }
    } catch (e) {}
    return null;
  }
  function savePos() {
    if (!state.bookId) return;
    var rec = JSON.stringify({ c: state.chapter, p: state.para, t: Date.now() });
    lsSet('bm_' + state.bookId, rec);
    lsSet('last_book', state.bookId);
  }

  // ───────────── 내 책장 화면 ─────────────
  function shelfMetas() {
    var out = CATALOG.slice();
    lib.userMeta.forEach(function (m) { out.push(m); });
    return out;
  }
  function countForTab(key, metas) {
    if (key === 'all') return metas.length;
    if (key === 'user') return metas.filter(function (m) { return !CAT_MAP[m.id]; }).length;
    return metas.filter(function (m) { return m.category === key; }).length;
  }
  function filteredMetas() {
    var cat = state.category;
    return shelfMetas().filter(function (m) {
      if (cat === 'all') return true;
      if (cat === 'user') return !CAT_MAP[m.id];
      return m.category === cat;
    });
  }
  function renderCategoryTabs() {
    var nav = $('category-tabs');
    if (!nav) return;
    nav.textContent = '';
    var metas = shelfMetas();
    CATEGORY_TABS.forEach(function (t) {
      var b = el('button', 'cat-tab');
      b.type = 'button';
      b.dataset.cat = t.key;
      b.setAttribute('role', 'tab');
      var on = state.category === t.key;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.appendChild(el('span', 'cat-label', t.label));
      b.appendChild(el('span', 'cat-count', String(countForTab(t.key, metas))));
      b.addEventListener('click', function () { setCategory(t.key); });
      nav.appendChild(b);
    });
  }
  function setCategory(key) {
    state.category = key;
    renderShelf();
    var room = document.querySelector('.shelf-room');
    if (room) { try { window.scrollTo({ top: Math.max(0, room.offsetTop - 96), behavior: 'smooth' }); } catch (e) {} }
  }
  function renderShelf() {
    var grid = $('shelf-grid');
    if (!grid) return;
    renderCategoryTabs();
    grid.textContent = '';
    var list = filteredMetas();
    list.forEach(function (meta) { grid.appendChild(buildBookCell(meta)); });
    if (!list.length && state.category === 'user') {
      var empty = el('div', 'shelf-empty');
      empty.appendChild(el('p', '', '아직 직접 꽂은 책이 없어요.'));
      empty.appendChild(el('p', 'shelf-empty-sub', '+ 내 책 추가 버튼으로 가진 글을 책장에 꽂아 보세요.'));
      grid.appendChild(empty);
    }
    if (state.category === 'all' || state.category === 'user') grid.appendChild(buildAddSlot());
    renderContinueBanner();
    var cnt = $('shelf-count');
    if (cnt) {
      var label = '';
      for (var i = 0; i < CATEGORY_TABS.length; i++) if (CATEGORY_TABS[i].key === state.category) label = CATEGORY_TABS[i].label;
      cnt.textContent = state.category === 'all'
        ? '책장에 꽂힌 책 ' + list.length + '권'
        : '‘' + label + '’ ' + list.length + '권';
    }
  }

  function buildBookCell(meta) {
    var isDef = !!CAT_MAP[meta.id];
    var cell = el('div', 'book-cell');
    var btn = el('button', 'book');
    btn.type = 'button';
    btn.setAttribute('aria-label', '《' + meta.title + '》 열기');
    btn.style.setProperty('--cloth', meta.color || '#5B2333');
    btn.style.setProperty('--accent', meta.accent || '#D9B670');

    var cover = el('span', 'cover');
    cover.appendChild(el('span', 'cover-spine'));
    var inner = el('span', 'cover-inner');
    inner.appendChild(el('span', 'cover-brand', isDef ? '단비랩' : '내 책'));
    inner.appendChild(el('span', 'cover-orn'));
    inner.appendChild(el('span', 'cover-title', meta.title));
    var sub = meta.sub || (isDef ? (meta.en || '') : '');
    if (sub) inner.appendChild(el('span', 'cover-sub', sub));
    var foot = el('span', 'cover-foot');
    foot.appendChild(el('span', 'cover-rule'));
    foot.appendChild(el('span', 'cover-author', meta.author || '지은이 미상'));
    if (meta.translator) foot.appendChild(el('span', 'cover-trans', meta.translator));
    inner.appendChild(foot);
    cover.appendChild(inner);
    btn.appendChild(cover);
    btn.addEventListener('click', function () { openReader(meta.id, {}); });
    cell.appendChild(btn);

    var info = el('div', 'book-info');
    var name = el('div', 'book-name', meta.title);
    if (!isDef) name.appendChild(el('span', 'badge-user', '내 책'));
    info.appendChild(name);
    if (hasAudio(meta)) {
      var audioLine = el('div', 'book-audio-line');
      audioLine.appendChild(el('span', 'badge-audio', '🎧 오디오북'));
      var aDur = meta.audioDuration || audioTotalDuration(meta.audioChapters);
      if (aDur > 0) audioLine.appendChild(el('span', 'book-audio-dur', fmtDurHuman(aDur)));
      info.appendChild(audioLine);
    }
    var metaLine = el('div', 'book-meta-line');
    metaLine.appendChild(el('span', '', meta.author || '지은이 미상'));
    metaLine.appendChild(el('span', '', (meta.chapters || 0) + (meta.unit || '장')));
    info.appendChild(metaLine);

    var saved = loadPos(meta.id);
    var pos = clampPos(meta.id, saved ? saved.c : 0, saved ? saved.p : 0);
    var pct = saved ? progressPercent(meta.id, pos) : 0;
    if (hasAudio(meta) && saved && (typeof saved.at === 'number' || typeof saved.ai === 'number')) {
      pct = audioProgressPercent(meta, saved);
    }
    var bar = el('div', 'mini-progress');
    var fill = el('span');
    fill.style.width = pct + '%';
    bar.appendChild(fill);
    info.appendChild(bar);
    info.appendChild(el('div', 'book-pct', pct + '% 들음'));
    cell.appendChild(info);
    return cell;
  }

  function buildAddSlot() {
    var cell = el('div', 'add-cell');
    var btn = el('button', 'add-slot');
    btn.type = 'button';
    btn.id = 'btn-add-book';
    btn.setAttribute('aria-label', '내 책 추가');
    btn.appendChild(el('span', 'add-plus', '+'));
    btn.appendChild(el('span', 'add-label', '내 책 추가'));
    btn.appendChild(el('span', 'add-hint', 'txt · md 불러오기\n직접 붙여넣기'));
    btn.addEventListener('click', openAddSheet);
    cell.appendChild(btn);
    cell.appendChild(el('div', 'add-info', '내가 쓴 글이나 가진 전자책을 꽂아 귀로 들어요'));
    return cell;
  }

  function renderContinueBanner() {
    var banner = $('continue-banner');
    if (!banner) return;
    var lastId = lsGet('last_book');
    var meta = lastId ? getMeta(lastId) : null;
    if (!meta) { banner.hidden = true; banner.onclick = null; return; }
    var saved = loadPos(meta.id);
    var pos = clampPos(meta.id, saved ? saved.c : 0, saved ? saved.p : 0);
    var ct = getCounts(meta.id).ct;
    var chTitle = ct[pos.c] || ('제' + (pos.c + 1) + '장');
    $('continue-book').textContent = '《' + meta.title + '》';
    if (hasAudio(meta) && saved && typeof saved.ai === 'number') {
      var ach = meta.audioChapters[audioSavedIndex(meta, saved)] || [];
      var at = Math.max(0, saved.at || 0);
      $('continue-pos').textContent = '🎧 ' + (ach[0] || chTitle) + ' · ' + (at > 0 ? fmtTime(at) + '부터' : '처음부터');
    } else {
      $('continue-pos').textContent = chTitle + ' · 문단 ' + (pos.p + 1);
    }
    banner.hidden = false;
    banner.onclick = function () {
      openReader(meta.id, { c: pos.c, p: pos.p, autoplay: true });
    };
  }

  // ───────────── 책 지연 로딩 ─────────────
  function loadBookScript(id) {
    if (STORE_BOOKS[id]) return Promise.resolve(STORE_BOOKS[id]);
    if (bookLoads[id]) return bookLoads[id];
    var meta = CAT_MAP[id];
    if (!meta) return Promise.reject(new Error('unknown book'));
    bookLoads[id] = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = meta.file || ('books/' + id + '.js');
      s.async = true;
      s.onload = function () {
        var loaded = window.DANBI_BOOKS && window.DANBI_BOOKS[id];
        if (loaded) resolve(loaded);
        else { delete bookLoads[id]; reject(new Error('book data missing')); }
      };
      s.onerror = function () { delete bookLoads[id]; reject(new Error('network')); };
      document.head.appendChild(s);
    });
    return bookLoads[id];
  }
  function setReaderLoading(on, id) {
    var n = $('reader-loading');
    if (!n) return;
    if (on) {
      var meta = id ? getMeta(id) : null;
      var txt = $('reader-loading-text');
      if (txt) txt.textContent = meta ? ('《' + meta.title + '》 펼치는 중…') : '책을 펼치는 중…';
      n.hidden = false;
    } else {
      n.hidden = true;
    }
  }

  // ───────────── 리더 열기 / 닫기 ─────────────
  function openReader(id, opts) {
    opts = opts || {};
    var meta = getMeta(id);
    if (!meta) return;
    if (state.loading) return;
    var start = function () {
      var book = getBook(id);
      if (!book) return;
      var saved = loadPos(id);
      var c = opts.c != null ? opts.c : (saved ? saved.c : 0);
      var p = opts.p != null ? opts.p : (saved ? saved.p : 0);
      var pos = clampPos(id, c, p);
      var meta2 = getMeta(id);
      var audioBook = hasAudio(meta2);

      state.bookId = id;
      state.chapter = pos.c;
      state.para = pos.p;
      state.pausedChunk = 0;
      state.playing = false;
      state.chunks = [];
      state.chunksFor = -1;
      state.mode = (audioBook && opts.mode !== 'tts') ? 'mp3' : 'tts';

      $('shelf-view').hidden = true;
      var rv = $('reader-view');
      rv.hidden = false;
      document.body.dataset.view = 'reader';
      setReaderLoading(false);
      updateTTSUI();
      applyReaderStyle();

      if (state.mode === 'mp3') {
        var ai = saved ? audioSavedIndex(meta2, saved) : 0;
        if (opts.c != null && (!saved || opts.c !== saved.c)) ai = audioIndexForBookChapter(meta2.audioChapters, pos.c);
        var at = (saved && typeof saved.at === 'number') ? saved.at : 0;
        if (opts.at != null) at = opts.at;
        audioSetupForBook(meta2);
        state.chapter = audioBookChapterOf(meta2.audioChapters, ai);
        state.para = 0;
        audioLoadChapter(ai, { startAt: at, autoplay: !!opts.autoplay });
        applyModeUI();
        renderChapter(false);
        updateAudioUI();
      } else {
        stopAudio();
        applyModeUI();
        renderChapter(false);
        updatePlayUI();
        if (opts.autoplay) {
          if (state.tts) {
            savePos();
            startSpeechAtPara(state.para, 0);
          } else {
            showTTSToast();
          }
        }
      }
    };

    if (getBook(id)) { start(); return; }

    state.loading = true;
    $('shelf-view').hidden = true;
    $('reader-view').hidden = false;
    document.body.dataset.view = 'reader';
    $('reader-book').textContent = meta.title;
    $('reader-chapter').textContent = '';
    $('chapter-book').textContent = meta.title;
    $('chapter-title').textContent = '';
    var subEl0 = $('chapter-sub'); if (subEl0) { subEl0.hidden = true; subEl0.textContent = ''; }
    $('blocks').textContent = '';
    setReaderLoading(true, id);

    loadBookScript(id).then(function () {
      state.loading = false;
      start();
    }).catch(function () {
      state.loading = false;
      setReaderLoading(false);
      $('reader-view').hidden = true;
      $('shelf-view').hidden = false;
      document.body.dataset.view = 'shelf';
      toast('책을 불러오지 못했어요. 연결을 확인하고 다시 눌러 주세요.');
    });
  }

  function closeReader() {
    state.loading = false;
    state.playing = false;
    if (state.mode === 'mp3') saveAudioPos();
    stopAudio();
    stopSpeech();
    setTimer('off');
    closePanels();
    setReaderLoading(false);
    if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = 'none'; } catch (e) {} }
    $('reader-view').hidden = true;
    $('shelf-view').hidden = false;
    document.body.dataset.view = 'shelf';
    state.bookId = null;
    state.chunks = [];
    state.chunksFor = -1;
    state.mode = 'tts';
    renderShelf();
  }

  // ───────────── 리더 화면 그리기 ─────────────
  function renderChapter(scrollSmooth) {
    var book = getBook(state.bookId);
    if (!book) return;
    var ch = book.chapters[state.chapter];
    if (!ch) return;

    $('reader-book').textContent = book.title;
    $('reader-chapter').textContent = ch.t || '';
    $('chapter-book').textContent = book.title;
    $('chapter-title').textContent = ch.t || '';
    var subEl = $('chapter-sub');
    if (ch.s) { subEl.textContent = ch.s; subEl.hidden = false; }
    else { subEl.textContent = ''; subEl.hidden = true; }

    var wrap = $('blocks');
    wrap.textContent = '';
    var blocks = ch.b || [];
    blocks.forEach(function (blk, i) {
      var k = blk[0], text = blk[1];
      var node;
      if (k === 'h') { node = document.createElement('h3'); node.className = 'blk blk-h'; }
      else if (k === 'q') { node = document.createElement('p'); node.className = 'blk blk-q'; }
      else if (k === 'l') { node = document.createElement('p'); node.className = 'blk blk-l'; }
      else if (k === 'f') { node = document.createElement('p'); node.className = 'blk blk-f'; }
      else if (k === 'n') { node = document.createElement('p'); node.className = 'blk blk-n'; }
      else { node = document.createElement('p'); node.className = 'blk blk-p'; }
      node.dataset.i = String(i);
      node.textContent = text;
      node.addEventListener('click', function () { onBlockTap(i); });
      wrap.appendChild(node);
    });

    var scroller = $('reader-scroll');
    if (scroller) scroller.scrollTop = 0;
    updateActiveBlock(scrollSmooth === undefined ? false : scrollSmooth);
    updatePlayerUI();
  }

  function updateActiveBlock(scrollSmooth) {
    var wrap = $('blocks');
    if (!wrap) return;
    var prev = wrap.querySelector('.is-active');
    if (prev) { prev.classList.remove('is-active'); prev.removeAttribute('aria-current'); }
    if (state.mode === 'mp3') return; // MP3 오디오북은 장 전체를 듣는 모드 — 문단 강조 없음
    var cur = wrap.children[state.para];
    if (!cur) return;
    cur.classList.add('is-active');
    cur.setAttribute('aria-current', 'true');
    if (scrollSmooth !== null && scrollSmooth !== undefined) {
      var smooth = !!scrollSmooth;
      requestAnimationFrame(function () { scrollBlockIntoView(cur, smooth); });
    }
  }

  // 현재 문단이 화면 밖이거나 아주 길면: 긴 문단은 시작이 위쪽에 오도록,
  // 짧은 문단은 가운데쯤 오도록 본문 스크롤을 맞춘다.
  function scrollBlockIntoView(node, smooth) {
    var scroller = $('reader-scroll');
    if (!scroller || !node) return;
    var sr = scroller.getBoundingClientRect();
    var nr = node.getBoundingClientRect();
    var visibleH = sr.height;
    var blockH = nr.height;
    var offset;
    if (blockH > visibleH * 0.72) offset = nr.top - sr.top - 14;
    else offset = nr.top - sr.top - Math.max(14, (visibleH - blockH) / 2);
    var top = scroller.scrollTop + offset;
    try { scroller.scrollTo({ top: top, behavior: smooth ? 'smooth' : 'auto' }); }
    catch (e) { scroller.scrollTop = top; }
  }

  function updatePlayerUI() {
    var book = getBook(state.bookId);
    if (!book) return;
    var ch = book.chapters[state.chapter];
    if (!ch) return;
    var n = (ch.b || []).length;
    var pct = n ? Math.round(((state.para + 1) / n) * 100) : 0;
    $('chapter-progress-fill').style.width = pct + '%';
    $('pos-label').textContent = '문단 ' + (state.para + 1) + ' / ' + n;
    $('btn-prev-chapter').disabled = state.chapter <= 0;
    $('btn-next-chapter').disabled = state.chapter >= book.chapters.length - 1;
    updatePlayUI();
    updateTimerUI();
  }

  function setSvgHidden(node, hide) {
    if (!node) return;
    if (hide) node.setAttribute('hidden', '');
    else node.removeAttribute('hidden');
  }

  function updatePlayUI() {
    var iPlay = $('icon-play'), iPause = $('icon-pause'), btn = $('btn-play');
    if (state.playing) {
      setSvgHidden(iPlay, true); setSvgHidden(iPause, false);
      btn.classList.add('is-playing');
      btn.setAttribute('aria-label', '일시정지');
    } else {
      setSvgHidden(iPlay, false); setSvgHidden(iPause, true);
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-label', '재생');
    }
    $('rate-label').textContent = state.rate.toFixed(1) + '×';
  }

  // ───────────── 이동 ─────────────
  function onBlockTap(i) {
    if (state.mode === 'mp3') {
      toast('🎧 오디오북으로 듣는 중이에요. 문단부터 읽어 드리려면 ‘음성 읽기(TTS)’로 전환해 주세요.');
      return;
    }
    goTo(state.chapter, i, true);
  }

  function goTo(c, p, play) {
    var book = getBook(state.bookId);
    if (!book) return;
    if (state.mode === 'mp3') {
      var metaA = getMeta(state.bookId);
      var chsA = metaA && metaA.audioChapters;
      if (!chsA) return;
      var aiA = audioIndexForBookChapter(chsA, Math.max(0, Math.min(chsA.length - 1, parseInt(c, 10) || 0)));
      var elA = audioEl();
      var wasPlaying = !!(elA && !elA.paused && !elA.ended) || !!(audio.pending && audio.pending.play);
      audioLoadChapter(aiA, { autoplay: wasPlaying || !!play });
      return;
    }
    var pos = clampPos(state.bookId, c, p);
    var chChanged = pos.c !== state.chapter;
    var paraChanged = pos.p !== state.para;
    state.chapter = pos.c;
    state.para = pos.p;

    if (chChanged) {
      state.pausedChunk = 0;
      renderChapter(true);
    } else if (paraChanged || !state.playing) {
      state.pausedChunk = 0;
      updateActiveBlock(true);
      updatePlayerUI();
    }
    if (chChanged || paraChanged) savePos();

    if (play) {
      if (!state.tts) { showTTSToast(); return; }
      startSpeechAtPara(state.para, 0);
    }
  }

  function stepPara(delta) {
    var book = getBook(state.bookId);
    if (!book) return;
    var ch = book.chapters[state.chapter];
    var c = state.chapter, p = state.para + delta;
    if (p < 0) {
      if (c > 0) { c--; p = (book.chapters[c].b || []).length - 1; }
      else { toast('첫 문단이에요.'); return; }
    } else if (p >= (ch.b || []).length) {
      if (c < book.chapters.length - 1) { c++; p = 0; }
      else { toast('마지막 문단이에요.'); return; }
    }
    goTo(c, p, state.playing);
  }

  function stepChapter(delta) {
    var book = getBook(state.bookId);
    if (!book) return;
    var c = state.chapter + delta;
    if (c < 0 || c >= book.chapters.length) return;
    goTo(c, 0, state.playing);
  }

  // ───────────── 음성 합성 (TTS) ─────────────
  function detectTTS() {
    return typeof window.speechSynthesis !== 'undefined' && typeof window.SpeechSynthesisUtterance !== 'undefined';
  }
  function showTTSToast() { toast('이 기기에서는 소리 읽어주기를 지원하지 않아요.'); }

  function updateTTSUI() {
    var supported = state.tts;
    var notice = $('tts-notice');
    if (notice) notice.hidden = supported;
    var warn = $('tts-setting-warning');
    if (warn) warn.hidden = supported;
  }

  function refreshVoices() {
    if (!state.tts) return;
    var all = [];
    try { all = window.speechSynthesis.getVoices() || []; } catch (e) {}
    var ko = [];
    for (var i = 0; i < all.length; i++) {
      var lang = String(all[i].lang || '').toLowerCase().replace('_', '-');
      if (lang.indexOf('ko') === 0) ko.push(all[i]);
    }
    state.voices = ko;
    var sel = $('voice-select');
    if (sel) {
      sel.textContent = '';
      var o0 = document.createElement('option');
      o0.value = '';
      o0.textContent = '기기 기본 목소리 (한국어)';
      sel.appendChild(o0);
      ko.forEach(function (v, idx) {
        var o = document.createElement('option');
        o.value = v.voiceURI || v.name || ('voice-' + idx);
        o.textContent = (v.name || ('목소리 ' + (idx + 1))) + (v.lang ? ' · ' + v.lang : '');
        sel.appendChild(o);
      });
      var hasCur = ko.some(function (v) { return (v.voiceURI || v.name) === state.voiceURI; });
      if (state.voiceURI && !hasCur) {
        state.voiceURI = '';
        sessionRemove('ar_voice');
      }
      sel.value = state.voiceURI || '';
    }
    var note = $('voice-note');
    if (note) {
      note.textContent = ko.length
        ? '기기에서 찾은 한국어 목소리 ' + ko.length + '개. 마음에 드는 목소리를 골라 보세요.'
        : '한국어 목소리를 아직 찾지 못했어요. 기기 설정의 TTS(음성 합성) 한국어 음성을 확인해 보세요.';
    }
  }

  function pickVoice() {
    if (!state.voiceURI || !state.voices.length) return null;
    for (var i = 0; i < state.voices.length; i++) {
      var v = state.voices[i];
      if ((v.voiceURI || v.name) === state.voiceURI) return v;
    }
    return null;
  }

  function splitChunks(text) {
    var t = String(text || '').replace(/\s*\n\s*/g, ' ').replace(/\s+/g, ' ').trim();
    if (!t) return [];
    var parts = t.match(/[^.!?…。？！]+[.!?…。？！]*[”’"')\]】」』]*\s*/g);
    if (!parts) parts = [t];
    var sep = [];
    var buf = '';
    for (var i = 0; i < parts.length; i++) {
      var piece = parts[i];
      if (buf && (buf.length + piece.length) > 220) { sep.push(buf.trim()); buf = piece; }
      else buf += piece;
    }
    if (buf.trim()) sep.push(buf.trim());
    var out = [];
    sep.forEach(function (s) {
      var cur = s;
      while (cur.length > 320) {
        var cut = cur.lastIndexOf(' ', 280);
        if (cut < 80) cut = 280;
        out.push(cur.slice(0, cut).trim());
        cur = cur.slice(cut).trim();
      }
      if (cur) out.push(cur);
    });
    return out;
  }

  function stopSpeech() {
    state.speechSession++;
    if (state.tts) {
      try { window.speechSynthesis.cancel(); } catch (e) {}
    }
  }

  function startSpeechAtPara(p, chunkStart) {
    var book = getBook(state.bookId);
    if (!book) return;
    var ch = book.chapters[state.chapter];
    if (!ch || !ch.b || !ch.b[p]) return;
    if (!state.tts) { showTTSToast(); return; }

    var wasPlaying = state.playing;
    stopSpeech();
    var session = state.speechSession;
    state.playing = true;
    state.chunks = splitChunks(ch.b[p][1]);
    var len = state.chunks.length;
    state.chunkIndex = len ? Math.max(0, Math.min(parseInt(chunkStart, 10) || 0, len - 1)) : 0;
    state.chunksFor = p;
    state.pausedChunk = 0;
    savePos();
    updatePlayUI();
    if (!len) { onParagraphEnd(session); return; }
    // 새로 누른 재생·첫 문단은 그 자리에서 바로 말한다(iOS의 사용자 동작 요구 충족).
    // 말하던 중에 문단이 바뀐 경우에만 cancel 직후의 짧은 틈을 둔다.
    if (wasPlaying) {
      setTimeout(function () {
        if (session === state.speechSession && state.playing) speakChunk(session);
      }, 40);
    } else {
      speakChunk(session);
    }
  }

  function speakChunk(session) {
    if (session !== state.speechSession || !state.playing) return;
    if (state.chunkIndex >= state.chunks.length) { onParagraphEnd(session); return; }
    var text = state.chunks[state.chunkIndex];
    var u;
    try { u = new SpeechSynthesisUtterance(text); }
    catch (e) { state.playing = false; updatePlayUI(); return; }
    u.lang = 'ko-KR';
    u.rate = state.rate;
    u.pitch = 1;
    u.volume = 1;
    var v = pickVoice();
    if (v) u.voice = v;

    u.onend = function () {
      if (session !== state.speechSession || !state.playing) return;
      state.chunkIndex++;
      speakChunk(session);
    };
    u.onerror = function (ev) {
      if (session !== state.speechSession) return;
      var err = ev && ev.error;
      if (err === 'interrupted' || err === 'canceled') return;
      state.playing = false;
      updatePlayUI();
      if (err === 'not-allowed') toast('재생 버튼을 한 번 더 눌러 주세요.');
      else if (err === 'language-unavailable' || err === 'voice-unavailable') toast('이 기기의 한국어 목소리로 읽지 못했어요. 보기 설정에서 다른 목소리를 골라 보세요.');
      else toast('이 기기의 목소리로 읽는 데 문제가 생겼어요.');
    };

    try { window.speechSynthesis.speak(u); }
    catch (e) { state.playing = false; updatePlayUI(); }
  }

  function onParagraphEnd(session) {
    if (session !== state.speechSession || !state.playing) return;
    var book = getBook(state.bookId);
    if (!book) return;
    var ch = book.chapters[state.chapter];
    var n = (ch.b || []).length;

    if (state.para + 1 < n) {
      state.para++;
      state.pausedChunk = 0;
      updateActiveBlock(true);
      updatePlayerUI();
      startSpeechAtPara(state.para, 0);
      return;
    }

    // 이 장 끝
    if (state.timerMode === 'chapter') {
      state.playing = false;
      state.pausedChunk = 0;
      stopSpeech();
      updatePlayUI();
      setTimer('off');
      toast('이 장 끝에서 멈췄어요.');
      return;
    }

    if (state.chapter + 1 < book.chapters.length) {
      state.chapter++;
      state.para = 0;
      state.pausedChunk = 0;
      renderChapter(true);
      startSpeechAtPara(0, 0);
      return;
    }

    // 마지막 장 끝
    state.playing = false;
    state.pausedChunk = 0;
    stopSpeech();
    updatePlayUI();
    savePos();
    toast('마지막 장까지 다 들었어요.');
  }

  function pausePlayback() {
    if (!state.playing) return;
    state.pausedChunk = state.chunkIndex;
    state.playing = false;
    stopSpeech();
    updatePlayUI();
  }

  function togglePlay() {
    if (!state.bookId) return;
    if (!state.tts) { showTTSToast(); return; }
    if (state.playing) { pausePlayback(); return; }
    savePos();
    var startChunk = (state.chunksFor === state.para) ? (state.pausedChunk || 0) : 0;
    startSpeechAtPara(state.para, startChunk);
  }

  function restartCurrentChunk() {
    if (!state.playing) return;
    startSpeechAtPara(state.para, state.chunkIndex);
  }

  // ───────────── MP3 오디오북 플레이어 (실제 <audio> · Media Session) ─────────────
  function audioEl() { return $('audio-el'); }

  function audioSetupForBook(meta) {
    var el = audioEl();
    audio.id = meta.id;
    audio.chapters = meta.audioChapters;
    var r = parseFloat(lsGet('pref_audio_rate'));
    audio.rate = AUDIO_RATES.indexOf(r) !== -1 ? r : 1.0;
    if (el) {
      try { el.playbackRate = audio.rate; el.defaultPlaybackRate = audio.rate; } catch (e) {}
    }
    audio.pending = null;
    audio.seeking = false;
    audio.lastSave = 0;
  }

  function audioLoadChapter(ai, opts) {
    opts = opts || {};
    var meta = getMeta(state.bookId);
    var chs = meta && meta.audioChapters;
    var el = audioEl();
    if (!chs || !chs.length || !el) return;
    ai = Math.max(0, Math.min(chs.length - 1, ai | 0));
    audio.id = meta.id;
    audio.chapters = chs;
    audio.index = ai;
    audio.pending = { seek: Math.max(0, opts.startAt || 0), play: !!opts.autoplay };
    try { el.pause(); } catch (e) {}
    el.src = 'audio/' + meta.id + '/' + chs[ai][1];
    try { el.load(); } catch (e) {}
    try { el.playbackRate = audio.rate; } catch (e) {}
    var bc = audioBookChapterOf(chs, ai);
    if (state.mode === 'mp3' && state.chapter !== bc) {
      state.chapter = bc;
      state.para = 0;
      renderChapter(false);
    }
    saveAudioPos();
    updateAudioUI();
    updateMediaSession();
  }

  function audioPlay() {
    var el = audioEl();
    if (!el || !el.src) return;
    try { el.playbackRate = audio.rate; } catch (e) {}
    var p = null;
    try { p = el.play(); } catch (e) {}
    if (p && typeof p.catch === 'function') {
      p.catch(function (err) {
        var n = err && err.name;
        if (n === 'NotAllowedError') toast('재생 버튼을 한 번 더 눌러 주세요.');
        else if (n !== 'AbortError') toast('오디오를 재생하지 못했어요. 연결을 확인해 주세요.');
      });
    }
  }

  function audioPause() {
    var el = audioEl();
    if (!el) return;
    try { el.pause(); } catch (e) {}
    saveAudioPos();
  }

  function audioToggle() {
    var el = audioEl();
    if (!el) return;
    if (el.paused || el.ended) audioPlay(); else audioPause();
  }

  function stopAudio() {
    var el = audioEl();
    audio.pending = null;
    if (!el) return;
    try { el.pause(); } catch (e) {}
    try { el.removeAttribute('src'); el.load(); } catch (e) {}
  }

  function audioSeekTo(sec) {
    var el = audioEl();
    if (!el || !isFinite(el.duration) || el.duration <= 0) return;
    sec = Math.max(0, Math.min(el.duration - 0.05, sec));
    try { el.currentTime = sec; } catch (e) {}
    updateAudioTimeUI();
  }

  function audioSkip(delta) {
    var el = audioEl();
    if (!el) return;
    audioSeekTo((el.currentTime || 0) + delta);
  }

  function audioStepChapter(delta) {
    var meta = getMeta(state.bookId);
    var chs = meta && meta.audioChapters;
    if (!chs) return;
    var next = audio.index + delta;
    if (next < 0 || next >= chs.length) {
      toast(delta < 0 ? '첫 장이에요.' : '마지막 장이에요.');
      return;
    }
    var el = audioEl();
    var wasPlaying = !!(el && !el.paused && !el.ended) || !!(audio.pending && audio.pending.play);
    audioLoadChapter(next, { autoplay: wasPlaying });
    var ch = chs[next];
    toast('🎧 ' + (ch[0] || ('제' + (next + 1) + '장')));
  }

  function saveAudioPos() {
    if (!audio.id || state.mode !== 'mp3') return;
    var el = audioEl();
    var at = el ? Math.max(0, Math.floor(el.currentTime || 0)) : 0;
    var rec = JSON.stringify({ c: state.chapter, p: 0, t: Date.now(), ai: audio.index, at: at });
    lsSet('bm_' + audio.id, rec);
    lsSet('last_book', audio.id);
    audio.lastSave = Date.now();
  }

  function updateAudioPlayUI() {
    var el = audioEl();
    var playing = !!(el && !el.paused && !el.ended);
    var iPlay = $('a-icon-play'), iPause = $('a-icon-pause'), btn = $('a-btn-play');
    if (!btn) return;
    if (playing) {
      setSvgHidden(iPlay, true); setSvgHidden(iPause, false);
      btn.classList.add('is-playing');
      btn.setAttribute('aria-label', '일시정지');
    } else {
      setSvgHidden(iPlay, false); setSvgHidden(iPause, true);
      btn.classList.remove('is-playing');
      btn.setAttribute('aria-label', '재생');
    }
  }

  function updateAudioTimeUI() {
    var el = audioEl();
    if (!el) return;
    var dur = isFinite(el.duration) ? el.duration : 0;
    var cur = el.currentTime || 0;
    var seek = $('a-seek');
    var ratio = (dur > 0) ? Math.max(0, Math.min(1, cur / dur)) : 0;
    if (seek) {
      if (!audio.seeking && dur > 0) seek.value = String(Math.round(ratio * 1000));
      try { seek.style.setProperty('--seek-fill', (ratio * 100).toFixed(1) + '%'); } catch (e) {}
    }
    if ($('a-cur')) $('a-cur').textContent = fmtTime(cur);
    if ($('a-dur')) $('a-dur').textContent = dur > 0 ? fmtTime(dur) : '--:--';
  }

  function updateAudioUI() {
    var meta = state.bookId ? getMeta(state.bookId) : null;
    var chs = meta && meta.audioChapters;
    var n = chs ? chs.length : 0;
    var prev = $('a-btn-prev-chapter'), next = $('a-btn-next-chapter');
    if (prev) prev.disabled = audio.index <= 0;
    if (next) next.disabled = audio.index >= n - 1;
    if ($('a-rate-label')) $('a-rate-label').textContent = audio.rate.toFixed(1) + '×';
    updateAudioPlayUI();
    updateAudioTimeUI();
    updateTimerUI();
  }

  function setAudioRate(r) {
    if (AUDIO_RATES.indexOf(r) === -1) return;
    audio.rate = r;
    lsSet('pref_audio_rate', String(r));
    var el = audioEl();
    if (el) { try { el.playbackRate = r; } catch (e) {} }
    if ($('a-rate-label')) $('a-rate-label').textContent = r.toFixed(1) + '×';
    updatePositionState();
  }

  function cycleAudioRate() {
    var i = AUDIO_RATES.indexOf(audio.rate);
    var next = AUDIO_RATES[(i + 1) % AUDIO_RATES.length];
    setAudioRate(next);
    toast('배속 ' + next.toFixed(1) + '×');
  }

  function audioArtwork() {
    function abs(p) { try { return new URL(p, location.href).href; } catch (e) { return p; } }
    return [
      { src: abs('icons/icon-512.png'), sizes: '512x512', type: 'image/png' },
      { src: abs('icons/icon-192.png'), sizes: '192x192', type: 'image/png' }
    ];
  }

  function updatePositionState() {
    if (!('mediaSession' in navigator)) return;
    var el = audioEl();
    if (!el || typeof navigator.mediaSession.setPositionState !== 'function') return;
    if (!isFinite(el.duration) || el.duration <= 0) return;
    try {
      navigator.mediaSession.setPositionState({
        duration: el.duration,
        playbackRate: el.playbackRate || 1,
        position: Math.min(Math.max(0, el.currentTime || 0), el.duration)
      });
    } catch (e) {}
  }

  function updateMediaSession() {
    if (!('mediaSession' in navigator)) return;
    var meta = getMeta(state.bookId);
    if (!meta) return;
    var chs = meta.audioChapters || [];
    var cur = chs[audio.index] || [];
    var artist = (meta.author || '단비랩') + (meta.translator ? ' · ' + meta.translator : '');
    try {
      if (typeof window.MediaMetadata === 'function') {
        navigator.mediaSession.metadata = new window.MediaMetadata({
          title: cur[0] || meta.title,
          artist: artist,
          album: meta.title,
          artwork: audioArtwork()
        });
      }
      var el = audioEl();
      navigator.mediaSession.playbackState = (el && !el.paused) ? 'playing' : 'paused';
    } catch (e) {}
    updatePositionState();
  }

  function initMediaSession() {
    if (!('mediaSession' in navigator) || typeof navigator.mediaSession.setActionHandler !== 'function') return;
    var ms = navigator.mediaSession;
    function set(action, fn) {
      try { ms.setActionHandler(action, fn); } catch (e) {}
    }
    set('play', function () { if (state.mode === 'mp3') audioPlay(); });
    set('pause', function () { if (state.mode === 'mp3') audioPause(); });
    set('stop', function () { if (state.mode === 'mp3') audioPause(); });
    set('previoustrack', function () { if (state.mode === 'mp3') audioStepChapter(-1); });
    set('nexttrack', function () { if (state.mode === 'mp3') audioStepChapter(1); });
    set('seekto', function (d) { if (state.mode === 'mp3' && d && typeof d.seekTime === 'number') audioSeekTo(d.seekTime); });
    set('seekbackward', function (d) { if (state.mode === 'mp3') audioSkip(-((d && d.seekOffset) || 15)); });
    set('seekforward', function (d) { if (state.mode === 'mp3') audioSkip((d && d.seekOffset) || 15); });
  }

  function onAudioMeta() {
    var el = audioEl();
    if (!el) return;
    if (audio.pending) {
      var pend = audio.pending;
      audio.pending = null;
      var dur = isFinite(el.duration) ? el.duration : 0;
      if (pend.seek > 0.5 && (dur <= 0 || pend.seek < dur - 1.5)) {
        try { el.currentTime = pend.seek; } catch (e) {}
      }
      if (pend.play) audioPlay();
    }
    updateAudioTimeUI();
    updatePositionState();
  }

  function onAudioTime() {
    var el = audioEl();
    if (!el) return;
    updateAudioTimeUI();
    var now = Date.now();
    if (now - audio.lastPosTick > 900) { audio.lastPosTick = now; updatePositionState(); }
    if (!el.paused && now - audio.lastSave > 3000) saveAudioPos();
  }

  function onAudioPlayState() {
    var el = audioEl();
    if (!el) return;
    updateAudioPlayUI();
    if ('mediaSession' in navigator) {
      try { navigator.mediaSession.playbackState = el.paused ? 'paused' : 'playing'; } catch (e) {}
    }
    if (el.paused) saveAudioPos();
    updatePositionState();
  }

  function onAudioEnded() {
    var meta = getMeta(state.bookId);
    var chs = meta && meta.audioChapters;
    if (!chs) return;
    if (state.timerMode === 'chapter') {
      setTimer('off');
      toast('이 장 끝에서 멈췄어요.');
      updateAudioPlayUI();
      saveAudioPos();
      return;
    }
    if (audio.index + 1 < chs.length) {
      audioLoadChapter(audio.index + 1, { autoplay: true });
      return;
    }
    toast('마지막 장까지 다 들었어요.');
    updateAudioPlayUI();
    saveAudioPos();
  }

  function onAudioError() {
    var el = audioEl();
    if (!el || !el.src) return;
    toast('오디오를 불러오지 못했어요. 연결을 확인해 주세요.');
    updateAudioPlayUI();
  }

  function initAudio() {
    var el = audioEl();
    if (!el) return;
    el.addEventListener('loadedmetadata', onAudioMeta);
    el.addEventListener('durationchange', onAudioMeta);
    el.addEventListener('timeupdate', onAudioTime);
    el.addEventListener('play', onAudioPlayState);
    el.addEventListener('pause', onAudioPlayState);
    el.addEventListener('ended', onAudioEnded);
    el.addEventListener('error', onAudioError);
    el.addEventListener('ratechange', updatePositionState);
    el.addEventListener('seeked', function () { updateAudioTimeUI(); saveAudioPos(); updatePositionState(); });
    initMediaSession();
    document.addEventListener('visibilitychange', function () {
      if (document.hidden && state.mode === 'mp3') saveAudioPos();
    });
    window.addEventListener('pagehide', function () {
      if (state.mode === 'mp3') saveAudioPos();
    });
  }

  function applyModeUI() {
    var mp3 = state.mode === 'mp3';
    var meta = state.bookId ? getMeta(state.bookId) : null;
    var ap = $('audio-player'), tp = $('player');
    if (ap) ap.hidden = !mp3;
    if (tp) tp.hidden = mp3;
    var rv = $('reader-view');
    if (rv) rv.dataset.mode = state.mode;
    var m3 = $('btn-mode-mp3');
    if (m3) m3.hidden = !(meta && hasAudio(meta));
    if (mp3) updateAudioUI(); else updatePlayerUI();
  }

  function switchMode(mode) {
    if (!state.bookId) return;
    var meta = getMeta(state.bookId);
    if (!meta) return;
    if (mode === 'mp3' && !hasAudio(meta)) return;
    if (mode === state.mode) return;

    if (state.mode === 'mp3') {
      saveAudioPos();
      var el = audioEl();
      if (el) { try { el.pause(); } catch (e) {} }
    } else {
      stopSpeech();
      state.playing = false;
      updatePlayUI();
    }
    state.mode = mode;

    if (mode === 'mp3') {
      if (audio.id !== state.bookId) audioSetupForBook(meta);
      state.para = 0;
      var saved = loadPos(state.bookId);
      var ai = audioIndexForBookChapter(meta.audioChapters, state.chapter);
      var at = 0;
      if (saved && saved.c === state.chapter) {
        if (typeof saved.ai === 'number') ai = audioSavedIndex(meta, saved);
        if (typeof saved.at === 'number') at = saved.at;
      }
      audioLoadChapter(ai, { startAt: at });
      applyModeUI();
      renderChapter(false);
      if ('mediaSession' in navigator) { try { navigator.mediaSession.playbackState = 'paused'; } catch (e) {} }
      toast('🎧 MP3 오디오북으로 들을게요.');
    } else {
      state.para = 0;
      applyModeUI();
      updateActiveBlock(true);
      updatePlayerUI();
      updatePlayUI();
      toast('음성 읽기(TTS)로 전환했어요. 문단마다 읽어 드려요.');
    }
  }

  // ───────────── 취침 타이머 ─────────────
  function setTimer(mode) {
    if (TIMER_MODES.indexOf(mode) === -1) mode = 'off';
    state.timerMode = mode;
    if (state.timerTick) { clearInterval(state.timerTick); state.timerTick = null; }
    if (mode === '15' || mode === '30' || mode === '60') {
      state.timerEndAt = Date.now() + parseInt(mode, 10) * 60000;
      state.timerTick = setInterval(onTimerTick, 500);
    } else {
      state.timerEndAt = 0;
    }
    updateTimerUI();
  }

  function onTimerTick() {
    if (!(state.timerMode === '15' || state.timerMode === '30' || state.timerMode === '60')) return;
    if (Date.now() >= state.timerEndAt) {
      if (state.mode === 'mp3') audioPause();
      else if (state.playing) pausePlayback();
      setTimer('off');
      toast('취침 타이머가 끝나서 멈췄어요.');
      return;
    }
    updateTimerUI();
  }

  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    var mm = Math.floor(sec / 60), ss = sec % 60;
    return (mm < 10 ? '0' : '') + mm + ':' + (ss < 10 ? '0' : '') + ss;
  }

  function updateTimerUI() {
    var chip = $('timer-chip-label');
    var label = $('timer-label');
    var btn = $('btn-timer');
    if (!chip || !label || !btn) return;
    var chipTxt = '꺼짐', labelTxt = '';
    if (state.timerMode === 'off') {
      chipTxt = '꺼짐'; labelTxt = '';
    } else if (state.timerMode === 'chapter') {
      chipTxt = '이 장 끝'; labelTxt = '이 장 끝에서 멈춤';
    } else {
      var sec = Math.max(0, Math.ceil((state.timerEndAt - Date.now()) / 1000));
      chipTxt = fmtTime(sec); labelTxt = '취침 ' + fmtTime(sec);
    }
    var on = state.timerMode !== 'off';
    chip.textContent = chipTxt;
    label.textContent = labelTxt;
    btn.classList.toggle('is-on', on);
    var achip = $('a-timer-chip-label'), alabel = $('a-timer-label'), abtn = $('a-btn-timer');
    if (achip) achip.textContent = chipTxt;
    if (alabel) alabel.textContent = labelTxt;
    if (abtn) abtn.classList.toggle('is-on', on);
    var opts = document.querySelectorAll('.timer-opt');
    for (var i = 0; i < opts.length; i++) {
      var onOpt = opts[i].dataset.timer === state.timerMode;
      opts[i].classList.toggle('is-active', onOpt);
      opts[i].setAttribute('aria-checked', onOpt ? 'true' : 'false');
    }
  }

  // ───────────── 설정 ─────────────
  function loadPrefs() {
    var r = parseFloat(lsGet('pref_rate'));
    state.rate = RATES.indexOf(r) !== -1 ? r : 1.0;
    var f = parseInt(lsGet('pref_font'), 10);
    state.fontSize = (f >= FONT_MIN && f <= FONT_MAX) ? f : FONT_DEFAULT;
    var t = lsGet('pref_theme');
    state.theme = (t === 'paper' || t === 'sepia' || t === 'night') ? t : 'sepia';
    state.voiceURI = sessionGet('ar_voice') || '';
  }

  function applyReaderStyle() {
    var rv = $('reader-view');
    if (rv) rv.dataset.theme = state.theme;
    var art = $('reader-article');
    if (art) art.style.setProperty('--reader-font-size', state.fontSize + 'px');
    var fv = $('font-value');
    if (fv) fv.textContent = state.fontSize + 'px';
    var tOpts = document.querySelectorAll('.theme-opt');
    for (var i = 0; i < tOpts.length; i++) {
      var on = tOpts[i].dataset.themeOpt === state.theme;
      tOpts[i].classList.toggle('is-active', on);
      tOpts[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
    updateRateUI();
  }

  function updateRateUI() {
    $('rate-label').textContent = state.rate.toFixed(1) + '×';
    var rOpts = document.querySelectorAll('.rate-opt');
    for (var i = 0; i < rOpts.length; i++) {
      var on = parseFloat(rOpts[i].dataset.rate) === state.rate;
      rOpts[i].classList.toggle('is-active', on);
      rOpts[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function setRate(r) {
    if (RATES.indexOf(r) === -1) return;
    state.rate = r;
    lsSet('pref_rate', String(r));
    updateRateUI();
    if (state.playing) restartCurrentChunk();
  }

  function cycleRate() {
    var i = RATES.indexOf(state.rate);
    var next = RATES[(i + 1) % RATES.length];
    setRate(next);
    toast('배속 ' + next.toFixed(1) + '×');
  }

  function changeFont(delta) {
    var next = Math.max(FONT_MIN, Math.min(FONT_MAX, state.fontSize + delta));
    if (next === state.fontSize) { toast(delta < 0 ? '가장 작은 글씨예요.' : '가장 큰 글씨예요.'); return; }
    state.fontSize = next;
    lsSet('pref_font', String(next));
    applyReaderStyle();
  }

  function setTheme(t) {
    if (t !== 'paper' && t !== 'sepia' && t !== 'night') return;
    state.theme = t;
    lsSet('pref_theme', t);
    applyReaderStyle();
  }

  function updateSettingsUI() {
    updateTTSUI();
    applyReaderStyle();
    var sel = $('voice-select');
    if (sel) sel.value = state.voiceURI || '';
    var manage = $('user-book-manage');
    if (manage) manage.hidden = !state.bookId || isDefaultBook(state.bookId);
  }

  // ───────────── 겹쳐지는 화면 열고 닫기 ─────────────
  function showBackdrop() {
    var b = $('backdrop');
    b.classList.add('is-open');
    b.setAttribute('aria-hidden', 'false');
  }
  function hideBackdrop() {
    var b = $('backdrop');
    b.classList.remove('is-open');
    b.setAttribute('aria-hidden', 'true');
  }
  function closePanels() {
    ['toc-drawer', 'settings-sheet', 'timer-sheet', 'add-sheet', 'install-sheet'].forEach(function (id) {
      var n = $(id);
      if (!n) return;
      n.classList.remove('is-open');
      n.setAttribute('aria-hidden', 'true');
    });
    hideBackdrop();
    state.drawerOpen = false;
    state.sheet = null;
  }
  function openPanel(panelId, sheetName) {
    closePanels();
    var n = $(panelId);
    if (!n) return;
    n.classList.add('is-open');
    n.setAttribute('aria-hidden', 'false');
    showBackdrop();
    if (sheetName) state.sheet = sheetName;
    else state.drawerOpen = true;
  }

  function buildToc() {
    var book = getBook(state.bookId);
    if (!book) return;
    var meta = getMeta(state.bookId);
    var chs = (meta && meta.audioChapters) || null;
    $('toc-book-name').textContent = book.title;
    var list = $('toc-list');
    list.textContent = '';
    book.chapters.forEach(function (ch, i) {
      var btn = el('button', 'toc-item');
      btn.type = 'button';
      if (i === state.chapter) btn.classList.add('is-current');
      btn.appendChild(el('span', 'toc-num', String(i + 1).padStart(2, '0')));
      var txt = el('span', 'toc-text');
      txt.appendChild(el('span', 'toc-t', ch.t || ('제' + (i + 1) + '장')));
      if (ch.s) txt.appendChild(el('span', 'toc-s', ch.s));
      btn.appendChild(txt);
      if (chs) {
        var d = 0;
        for (var k = 0; k < chs.length; k++) if (audioBookChapterOf(chs, k) === i) d += (chs[k][2] || 0);
        if (d > 0) btn.appendChild(el('span', 'toc-audio', '🎧 ' + fmtDurHuman(d)));
      }
      if (i === state.chapter) btn.appendChild(el('span', 'toc-now', '현재'));
      btn.addEventListener('click', function () {
        closePanels();
        if (state.mode === 'mp3') goTo(i, 0, false);
        else goTo(i, 0, state.playing);
      });
      list.appendChild(btn);
    });
  }

  function openToc() {
    if (!state.bookId) return;
    buildToc();
    openPanel('toc-drawer', null);
    var cur = $('toc-list').querySelector('.is-current');
    if (cur) { try { cur.scrollIntoView({ block: 'center' }); } catch (e) {} }
  }

  function resetDeleteConfirm() {
    var box = $('delete-confirm');
    var btn = $('btn-delete-book');
    if (box) box.hidden = true;
    if (btn) btn.hidden = false;
  }

  function openSettings() {
    resetDeleteConfirm();
    refreshVoices();
    updateSettingsUI();
    openPanel('settings-sheet', 'settings');
  }

  function openTimer() {
    updateTimerUI();
    openPanel('timer-sheet', 'timer');
  }

  function openAddSheet() {
    hideAddError();
    updateAddPreview();
    openPanel('add-sheet', 'add');
  }

  // ───────────── 내 책 추가: 파싱 ─────────────
  function cleanUserInline(s) {
    return String(s)
      .replace(/<[^>]+>/g, '')
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/(^|[^*])\*(?!\s)([^*\n]+?)\*(?!\*)/g, '$1$2')
      .replace(/`([^`]+)`/g, '$1')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\[\^\d+\]/g, '')
      .replace(/\^\d+/g, '')
      .replace(/[ \t]+/g, ' ')
      .trim();
  }

  var RE_MD_H = /^\s{0,3}#{1,2}\s+(.+?)\s*#*\s*$/;
  var RE_MD_SUB = /^\s{0,3}#{3,6}\s+(.+?)\s*#*\s*$/;
  var RE_KO_CH = /^\s*(?:제\s*\d+\s*장|(?:\d+)\s*장|Chapter\s+[0-9IVXLC]+|CHAPTER\s+[0-9IVXLC]+|Part\s+\d+)(?=\s|[.:：\-–—]|$)/;

  function userHeadingTitle(line) {
    var m = line.match(RE_MD_H);
    if (m) {
      var t = cleanUserInline(m[1]);
      if (t) return t;
    }
    if (RE_KO_CH.test(line)) {
      var t2 = cleanUserInline(line.trim().replace(/^#+\s*/, ''));
      if (t2) return t2;
    }
    return null;
  }

  function userLinesToBlocks(lineList) {
    var blocks = [];
    var buf = [];
    function flush() {
      if (!buf.length) return;
      var t = cleanUserInline(buf.join(' '));
      buf = [];
      if (t) blocks.push(['p', t]);
    }
    for (var i = 0; i < lineList.length; i++) {
      var raw = lineList[i];
      var s = String(raw).trim();
      if (!s) { flush(); continue; }
      if (/^```/.test(s)) { flush(); continue; }
      if (/^---+$/.test(s)) { flush(); continue; }
      if (/^\*\s*\*\s*\*$/.test(s)) { flush(); continue; }
      if (RE_MD_SUB.test(s)) {
        flush();
        var sub = cleanUserInline(s.replace(/^#{3,6}\s+/, '').replace(/\s*#*\s*$/, ''));
        if (sub) blocks.push(['h', sub]);
        continue;
      }
      if (/^>\s?/.test(s)) {
        flush();
        var q = [];
        while (i < lineList.length && /^>\s?/.test(String(lineList[i]).trim())) {
          q.push(String(lineList[i]).trim().replace(/^>\s?/, ''));
          i++;
        }
        i--;
        var qt = cleanUserInline(q.join('\n'));
        if (qt) blocks.push(['q', qt]);
        continue;
      }
      if (/^[-*+]\s+/.test(s)) {
        flush();
        var li = cleanUserInline(s.replace(/^[-*+]\s+/, ''));
        if (li) blocks.push(['l', li]);
        continue;
      }
      buf.push(s);
    }
    flush();
    return blocks;
  }

  function parseUserBookText(raw, titleForSingle) {
    var norm = String(raw || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').replace(/\u00a0/g, ' ');
    var lines = norm.split('\n');
    var sections = [{ t: null, lines: [] }];
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (!line.trim()) { sections[sections.length - 1].lines.push(line); continue; }
      var ht = userHeadingTitle(line);
      if (ht && ht.length <= 80) {
        sections.push({ t: ht, lines: [] });
      } else {
        sections[sections.length - 1].lines.push(line);
      }
    }

    var chapters = [];
    sections.forEach(function (sec) {
      var blocks = userLinesToBlocks(sec.lines);
      if (!blocks.length) return;
      if (sec.t === null) chapters.push({ t: '여는 글', s: '', b: blocks });
      else chapters.push({ t: sec.t, s: '', b: blocks });
    });

    var hasHeading = sections.some(function (s) { return s.t !== null; });
    if (!hasHeading && chapters.length === 1) {
      var blocks = chapters[0].b;
      var chars = blocks.reduce(function (n, b) { return n + b[1].length; }, 0);
      if (blocks.length > 30 || chars > 7000) {
        var step = 20;
        var parts = [];
        for (var k = 0; k < blocks.length; k += step) parts.push(blocks.slice(k, k + step));
        chapters = parts.map(function (pt, idx) {
          return { t: '제' + (idx + 1) + '장', s: '', b: pt };
        });
      } else {
        chapters[0].t = (titleForSingle && String(titleForSingle).trim()) ? String(titleForSingle).trim() : '본문';
      }
    }

    var blockCount = 0, charCount = 0;
    chapters.forEach(function (c) {
      blockCount += c.b.length;
      c.b.forEach(function (b) { charCount += b[1].length; });
    });
    return { chapters: chapters, blocks: blockCount, chars: charCount };
  }

  // ───────────── 내 책 추가: 화면 ─────────────
  function buildColorOptions() {
    var row = $('color-row');
    if (!row) return;
    row.textContent = '';
    COLOR_KEYS.forEach(function (key) {
      var c = USER_COLORS[key];
      var b = el('button', 'color-opt');
      b.type = 'button';
      b.dataset.color = key;
      b.setAttribute('aria-label', '표지 색 ' + c.label);
      b.setAttribute('aria-pressed', key === state.addColor ? 'true' : 'false');
      if (key === state.addColor) b.classList.add('is-active');
      var sw = el('span', 'swatch-book');
      sw.style.background = c.cloth;
      sw.style.boxShadow = 'inset 3px 0 0 rgba(0,0,0,.25), inset 0 0 0 1px ' + c.accent;
      sw.setAttribute('aria-hidden', 'true');
      b.appendChild(sw);
      b.appendChild(el('span', '', c.label));
      b.addEventListener('click', function () { selectAddColor(key); });
      row.appendChild(b);
    });
  }

  function selectAddColor(key) {
    if (!USER_COLORS[key]) return;
    state.addColor = key;
    var opts = document.querySelectorAll('.color-opt');
    for (var i = 0; i < opts.length; i++) {
      var on = opts[i].dataset.color === key;
      opts[i].classList.toggle('is-active', on);
      opts[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  function showAddError(msg) {
    var e = $('add-error');
    if (!e) return;
    e.textContent = msg;
    e.hidden = false;
  }
  function hideAddError() {
    var e = $('add-error');
    if (!e) return;
    e.hidden = true;
    e.textContent = '';
  }

  function updateAddPreview() {
    var pv = $('add-preview');
    var bodyEl = $('add-body');
    if (!pv || !bodyEl) return;
    var body = bodyEl.value;
    if (!body.trim()) { pv.hidden = true; pv.textContent = ''; return; }
    if (body.length > MAX_BODY_CHARS) {
      pv.hidden = false;
      pv.textContent = '본문이 아주 길어요(' + body.length.toLocaleString('ko-KR') + '자). 150만 자 안쪽으로 줄여 주세요.';
      return;
    }
    var parsed = parseUserBookText(body, $('add-title').value.trim());
    pv.hidden = false;
    if (!parsed.chapters.length) {
      pv.textContent = '본문에서 읽을 글을 찾지 못했어요.';
    } else {
      pv.textContent = '이렇게 나눠져요 — ' + parsed.chapters.length + '장 · ' + parsed.blocks + '문단 · ' + parsed.chars.toLocaleString('ko-KR') + '자';
    }
  }

  function scheduleAddPreview() {
    clearTimeout(previewTimer);
    previewTimer = setTimeout(updateAddPreview, 280);
  }

  function readFileText(file) {
    if (typeof file.text === 'function') return file.text();
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(String(r.result || '')); };
      r.onerror = function () { reject(r.error || new Error('read failed')); };
      r.readAsText(file, 'utf-8');
    });
  }

  function onAddFileChange(ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    hideAddError();
    if (f.size > 4 * 1024 * 1024) {
      showAddError('파일이 너무 커요(4MB 이상). 보통 200KB~2MB 안팎의 글 파일을 넣어 주세요.');
      ev.target.value = '';
      return;
    }
    readFileText(f).then(function (text) {
      var base = f.name.replace(/\.[^.]+$/, '').trim().slice(0, 80);
      var titleEl = $('add-title');
      if (base && (!titleEl.value.trim() || titleEl.value.trim() === state.addAutoTitle)) {
        titleEl.value = base;
        state.addAutoTitle = base;
      }
      $('add-body').value = String(text || '').replace(/^\uFEFF/, '');
      var parsed = parseUserBookText($('add-body').value, $('add-title').value.trim());
      if (!parsed.chapters.length) {
        showAddError('파일에서 읽을 글을 찾지 못했어요. UTF-8 텍스트 파일인지 확인해 주세요.');
      } else {
        toast('파일을 불러왔어요 — ' + parsed.chapters.length + '장 · ' + parsed.blocks + '문단');
      }
      updateAddPreview();
      try { ev.target.value = ''; } catch (e) {}
    }).catch(function () {
      showAddError('파일을 읽지 못했어요. 다른 파일로 다시 시도해 주세요.');
      try { ev.target.value = ''; } catch (e) {}
    });
  }

  function readUserIdxForWrite() {
    var idx = [];
    lib.userMeta.forEach(function (m) { idx.push(m); });
    return idx;
  }

  function resetAddForm() {
    $('add-title').value = '';
    $('add-author').value = '';
    $('add-body').value = '';
    try { $('add-file').value = ''; } catch (e) {}
    state.addAutoTitle = '';
    hideAddError();
    selectAddColor('burgundy');
    var pv = $('add-preview');
    if (pv) { pv.hidden = true; pv.textContent = ''; }
  }

  function submitAddBook() {
    hideAddError();
    var title = ($('add-title').value || '').trim() || '제목 없는 책';
    var author = ($('add-author').value || '').trim() || '내가 쓴 글';
    var body = $('add-body').value || '';

    if (!body.trim()) {
      showAddError('본문이 비어 있어요. 파일을 불러오거나 본문을 붙여넣어 주세요.');
      return;
    }
    if (body.length > MAX_BODY_CHARS) {
      showAddError('본문이 너무 커요(150만 자 이상). 나눠서 넣어 주세요.');
      return;
    }
    var parsed = parseUserBookText(body, title);
    if (!parsed.chapters.length) {
      showAddError('본문에서 읽을 내용을 찾지 못했어요.');
      return;
    }

    var id = 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    var c = USER_COLORS[state.addColor] || USER_COLORS.burgundy;
    var now = Date.now();
    var book = {
      id: id, title: title, sub: '', en: '', author: author, translator: '',
      color: c.cloth, accent: c.accent, unit: '장', custom: true, createdAt: now,
      chapters: parsed.chapters
    };
    var meta = {
      id: id, title: title, author: author, color: c.cloth, accent: c.accent,
      chapters: parsed.chapters.length, blocks: parsed.blocks, chars: parsed.chars, createdAt: now
    };

    // ① 본문(가장 큼) → ② 인덱스 순서로 저장. 둘째가 실패하면 첫째를 되돌린다.
    var saveBody = lsSet('ub_' + id, JSON.stringify(book));
    if (!saveBody.ok) { showAddError(storageErrorMsg(saveBody.error)); return; }
    var idx = readUserIdxForWrite();
    idx.push(meta);
    var saveIdx = lsSet('user_books_idx', JSON.stringify(idx));
    if (!saveIdx.ok) {
      lsRemove('ub_' + id);
      showAddError(storageErrorMsg(saveIdx.error));
      return;
    }

    lib.userMeta.push(meta);
    lib.userBooks[id] = book;
    resetAddForm();
    closePanels();
    renderShelf();
    toast('《' + title + '》 꽂았어요. 눌러서 바로 들을 수 있어요.');
    var cell = $('shelf-grid') ? $('shelf-grid').lastElementChild : null;
  }

  function deleteCurrentUserBook() {
    var id = state.bookId;
    if (!id || isDefaultBook(id)) return; // 기본 4권은 지울 수 없다
    state.playing = false;
    stopSpeech();
    setTimer('off');
    lsRemove('ub_' + id);
    lsRemove('bm_' + id);
    if (lsGet('last_book') === id) lsRemove('last_book');
    delete lib.userBooks[id];
    lib.userMeta = lib.userMeta.filter(function (m) { return m.id !== id; });
    lsSet('user_books_idx', JSON.stringify(lib.userMeta));
    closePanels();
    closeReader();
    toast('책을 책장에서 뺐어요.');
  }

  // ───────────── 앱 설치(PWA) ─────────────
  function isStandalone() {
    return (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  }
  function isiOSDevice() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent || '') || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }
  function updateInstallBtn() {
    var btn = $('btn-install');
    if (!btn) return;
    btn.hidden = isStandalone();
    var lab = $('btn-install-label');
    if (lab) lab.textContent = (isiOSDevice() && !installPromptEvt) ? '홈 화면에 추가' : '앱으로 설치';
    btn.setAttribute('aria-label', (lab && lab.textContent) || '앱으로 설치');
  }
  function initInstall() {
    updateInstallBtn();
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();
      installPromptEvt = e;
      updateInstallBtn();
    });
    window.addEventListener('appinstalled', function () {
      installPromptEvt = null;
      updateInstallBtn();
      toast('홈 화면에 단비 책장을 설치했어요.');
    });
    var btn = $('btn-install');
    if (btn) btn.addEventListener('click', function () {
      if (installPromptEvt && typeof installPromptEvt.prompt === 'function') {
        try { installPromptEvt.prompt(); } catch (e) {}
        var choice = installPromptEvt.userChoice;
        if (choice && typeof choice.then === 'function') {
          choice.then(function () { installPromptEvt = null; updateInstallBtn(); }).catch(function () { installPromptEvt = null; updateInstallBtn(); });
        } else { installPromptEvt = null; updateInstallBtn(); }
      } else {
        openPanel('install-sheet', 'install');
      }
    });
    if ($('btn-install-close')) $('btn-install-close').addEventListener('click', closePanels);
    var mq = window.matchMedia ? window.matchMedia('(display-mode: standalone)') : null;
    if (mq && mq.addEventListener) mq.addEventListener('change', updateInstallBtn);
  }
  function initServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    window.addEventListener('load', function () {
      try { navigator.serviceWorker.register('sw.js', { scope: './' }).catch(function () {}); } catch (e) {}
    });
  }

  // ───────────── 이벤트 연결 ─────────────
  function bindEvents() {
    if ($('btn-add-book-top')) $('btn-add-book-top').addEventListener('click', openAddSheet);
    $('btn-back').addEventListener('click', closeReader);
    $('btn-toc').addEventListener('click', openToc);
    $('btn-settings').addEventListener('click', openSettings);
    $('btn-play').addEventListener('click', togglePlay);
    $('btn-prev').addEventListener('click', function () { stepPara(-1); });
    $('btn-next').addEventListener('click', function () { stepPara(1); });
    $('btn-prev-chapter').addEventListener('click', function () { stepChapter(-1); });
    $('btn-next-chapter').addEventListener('click', function () { stepChapter(1); });
    $('btn-rate').addEventListener('click', cycleRate);
    $('btn-timer').addEventListener('click', openTimer);

    // MP3 오디오북 플레이어 버튼
    if ($('a-btn-play')) $('a-btn-play').addEventListener('click', audioToggle);
    if ($('a-btn-prev-chapter')) $('a-btn-prev-chapter').addEventListener('click', function () { audioStepChapter(-1); });
    if ($('a-btn-next-chapter')) $('a-btn-next-chapter').addEventListener('click', function () { audioStepChapter(1); });
    if ($('a-btn-back')) $('a-btn-back').addEventListener('click', function () { audioSkip(-15); });
    if ($('a-btn-fwd')) $('a-btn-fwd').addEventListener('click', function () { audioSkip(15); });
    if ($('a-btn-rate')) $('a-btn-rate').addEventListener('click', cycleAudioRate);
    if ($('a-btn-timer')) $('a-btn-timer').addEventListener('click', openTimer);
    if ($('a-btn-mode-tts')) $('a-btn-mode-tts').addEventListener('click', function () { switchMode('tts'); });
    if ($('btn-mode-mp3')) $('btn-mode-mp3').addEventListener('click', function () { switchMode('mp3'); });
    if ($('a-seek')) {
      $('a-seek').addEventListener('input', function () {
        audio.seeking = true;
        var el = audioEl();
        if (el && isFinite(el.duration) && $('a-cur')) $('a-cur').textContent = fmtTime((this.value / 1000) * el.duration);
        try { this.style.setProperty('--seek-fill', ((this.value / 1000) * 100).toFixed(1) + '%'); } catch (e) {}
      });
      $('a-seek').addEventListener('change', function () {
        var el = audioEl();
        audio.seeking = false;
        if (el && isFinite(el.duration) && el.duration > 0) audioSeekTo((this.value / 1000) * el.duration);
        saveAudioPos();
      });
    }

    $('backdrop').addEventListener('click', closePanels);
    $('btn-toc-close').addEventListener('click', closePanels);
    $('btn-settings-close').addEventListener('click', closePanels);
    $('btn-timer-close').addEventListener('click', closePanels);
    $('btn-add-close').addEventListener('click', closePanels);

    $('btn-font-down').addEventListener('click', function () { changeFont(-1); });
    $('btn-font-up').addEventListener('click', function () { changeFont(1); });

    var tOpts = document.querySelectorAll('.theme-opt');
    for (var i = 0; i < tOpts.length; i++) {
      (function (b) {
        b.addEventListener('click', function () { setTheme(b.dataset.themeOpt); });
      })(tOpts[i]);
    }
    var rOpts = document.querySelectorAll('.rate-opt');
    for (var j = 0; j < rOpts.length; j++) {
      (function (b) {
        b.addEventListener('click', function () { setRate(parseFloat(b.dataset.rate)); });
      })(rOpts[j]);
    }
    var tmOpts = document.querySelectorAll('.timer-opt');
    for (var k = 0; k < tmOpts.length; k++) {
      (function (b) {
        b.addEventListener('click', function () {
          var mode = b.dataset.timer;
          setTimer(mode);
          closePanels();
          if (mode === 'chapter') toast('이 장이 끝나면 멈춰요.');
          else if (mode !== 'off') toast(mode + '분 뒤에 멈춰요.');
        });
      })(tmOpts[k]);
    }

    $('voice-select').addEventListener('change', function () {
      state.voiceURI = $('voice-select').value || '';
      if (state.voiceURI) sessionSet('ar_voice', state.voiceURI);
      else sessionRemove('ar_voice');
      if (state.playing) restartCurrentChunk();
    });

    $('btn-delete-book').addEventListener('click', function () {
      $('btn-delete-book').hidden = true;
      $('delete-confirm').hidden = false;
    });
    $('btn-delete-cancel').addEventListener('click', resetDeleteConfirm);
    $('btn-delete-yes').addEventListener('click', deleteCurrentUserBook);

    // 내 책 추가 시트
    $('add-title').addEventListener('input', function () {
      if ($('add-title').value.trim() !== state.addAutoTitle) state.addAutoTitle = '';
      scheduleAddPreview();
    });
    $('add-body').addEventListener('input', scheduleAddPreview);
    $('add-file').addEventListener('change', onAddFileChange);
    $('btn-add-submit').addEventListener('click', submitAddBook);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (state.sheet || state.drawerOpen) { closePanels(); e.preventDefault(); }
        return;
      }
      if (document.body.dataset.view !== 'reader' || state.sheet || state.drawerOpen) return;
      var tag = e.target && e.target.tagName ? e.target.tagName : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (state.mode === 'mp3') {
        if (e.key === ' ') { e.preventDefault(); audioToggle(); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); audioSkip(-15); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); audioSkip(15); }
        return;
      }
      if (e.key === ' ') { e.preventDefault(); togglePlay(); }
      else if (e.key === 'ArrowLeft') { stepPara(-1); }
      else if (e.key === 'ArrowRight') { stepPara(1); }
    });
  }

  // ───────────── 시작 ─────────────
  function init() {
    state.tts = detectTTS();
    loadPrefs();
    loadUserBooks();
    lib.defaults = [];

    buildColorOptions();
    applyReaderStyle();
    updateTTSUI();
    updateTimerUI();
    renderShelf();
    bindEvents();
    initAudio();
    initInstall();
    initServiceWorker();

    if (state.tts) {
      refreshVoices();
      try { window.speechSynthesis.addEventListener('voiceschanged', refreshVoices); } catch (e) {}
      setTimeout(refreshVoices, 400);
      setTimeout(refreshVoices, 1200);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
