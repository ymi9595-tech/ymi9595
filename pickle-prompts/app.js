/* 피클 프롬프트 100 · 원터치 복사기 — 앱 로직
   - 데이터: window.PICKLE_APP (data.js) — P001~P100, 묶음 5선, 처방전 6
   - 저장: localStorage만 사용 (서버 전송 0, 외부 요청 0)
   - 기능: 검색 · 분야 칩 · 원터치 복사 · [빈칸] 빠른 채우기 · 즐겨찾기 · 최근 복사 · PWA 설치 안내 */
(function () {
  'use strict';

  var APP = window.PICKLE_APP;
  if (!APP) return;

  var LS_FAV = 'picklePrompts100.favs.v1';
  var LS_RECENT = 'picklePrompts100.recent.v1';
  var MAX_RECENT = 20;

  var ICON_COPY = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15V6.5A2.5 2.5 0 0 1 7.5 4H15"/></svg>';
  var ICON_PEN = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20l1-4.2L16.6 4.2a2 2 0 0 1 2.8 0l.4.4a2 2 0 0 1 0 2.8L8.2 19 4 20z"/><path d="M14.5 6.5l3 3"/></svg>';

  // ───────── 데이터 색인 ─────────
  var byId = {};
  var prompts = [];
  APP.parts.forEach(function (part) {
    part.prompts.forEach(function (p) {
      p.part = part.no;
      p.partTitle = part.title;
      p.partShort = part.short;
      byId[p.id] = p;
      prompts.push(p);
    });
  });

  // ───────── 저장소 ─────────
  function loadJSON(key, fallback) {
    try {
      var raw = window.localStorage.getItem(key);
      if (!raw) return fallback;
      var v = JSON.parse(raw);
      return v;
    } catch (e) { return fallback; }
  }
  function saveJSON(key, value) {
    try { window.localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }

  var state = {
    chip: 'all',           // all | fav | recent | recipes | aid | part:NN
    query: '',
    favs: loadJSON(LS_FAV, []),
    recent: loadJSON(LS_RECENT, []),
    detached: false        // 최근 복사 뷰에서 카드를 목록 맨 위로 잠시 옮겼는지
  };
  if (!Array.isArray(state.favs)) state.favs = [];
  if (!Array.isArray(state.recent)) state.recent = [];
  state.favs = state.favs.filter(function (id) { return !!byId[id]; });
  state.recent = state.recent.filter(function (r) { return r && byId[r.id]; });

  // ───────── 요소 ─────────
  var $ = function (id) { return document.getElementById(id); };
  var chipsEl = $('chips');
  var searchInput = $('search');
  var searchClear = $('search-clear');
  var promptsView = $('view-prompts');
  var promptList = $('prompt-list');
  var recipesEl = $('view-recipes');
  var aidEl = $('view-aid');
  var resultBar = $('result-bar');
  var emptyEl = $('empty-state');
  var heroEl = $('hero');
  var toastEl = $('toast');
  var toastMain = $('toast-main');
  var toastSub = $('toast-sub');
  var toTopBtn = $('to-top');
  var installBtn = $('btn-install');
  var installSheet = $('install-sheet');

  // ───────── 유틸 ─────────
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function blanksOf(p) {
    var seen = {}, out = [], re = /\[([^\]]+)\]/g, m;
    while ((m = re.exec(p.prompt))) {
      if (!seen[m[1]]) { seen[m[1]] = 1; out.push(m[1]); }
    }
    return out;
  }
  function hasAnyFill(pid) {
    var f = fills[pid];
    if (!f) return false;
    for (var k in f) { if (f.hasOwnProperty(k) && String(f[k]).trim()) return true; }
    return false;
  }

  // 빈칸 채움 값: { P001: { '호칭': '퀸' } }
  var fills = {};

  // ───────── 카드 HTML ─────────
  function promptTextHTML(p) {
    var out = '', last = 0, m, re = /\[([^\]]+)\]/g;
    while ((m = re.exec(p.prompt))) {
      out += esc(p.prompt.slice(last, m.index));
      var label = m[1];
      out += '<button type="button" class="blank" data-blank="' + p.id + '" data-label="' + esc(label) + '" aria-label="빈칸 ' + esc(label) + ' 채우기">[' + esc(label) + ']</button>';
      last = m.index + m[0].length;
    }
    out += esc(p.prompt.slice(last));
    return out;
  }

  function blankPanelHTML(p) {
    var labels = blanksOf(p), h = '';
    h += '<div class="blank-head"><span>빈칸을 채우면 위 문장에 바로 들어가요</span>' +
         '<button type="button" class="blank-reset" data-blank-reset="' + p.id + '">비우기</button></div>';
    labels.forEach(function (label) {
      h += '<div class="blank-row">' +
           '<label class="blank-label" for="bi-' + p.id + '-' + esc(label) + '">[' + esc(label) + ']</label>' +
           '<input class="blank-input" id="bi-' + p.id + '-' + esc(label) + '" type="text" autocomplete="off" ' +
           'data-blank-input="' + p.id + '" data-label="' + esc(label) + '" placeholder="' + esc(label) + ' 입력">' +
           '</div>';
    });
    return h;
  }

  function cardHTML(p) {
    var nBlanks = p.blanks || 0;
    var h = '<article class="card" id="card-' + p.id + '" data-id="' + p.id + '" data-part="' + p.part + '">';
    h += '<div class="card-top">';
    h += '<span class="card-id">' + p.id + '</span>';
    h += '<span class="card-part">' + p.part + ' · ' + esc(p.partShort) + '</span>';
    h += '<button class="fav-btn" type="button" data-fav="' + p.id + '" aria-pressed="false" aria-label="' + esc(p.title) + ' 즐겨찾기" title="즐겨찾기">☆</button>';
    h += '</div>';
    h += '<h3 class="card-title">' + esc(p.title) + '</h3>';
    h += '<p class="card-when"><b>언제 쓰나</b>' + esc(p.when) + '</p>';
    h += '<div class="prompt-box"><div class="prompt-text" data-role="text">' + promptTextHTML(p) + '</div></div>';
    if (nBlanks) {
      h += '<div class="blank-panel" hidden data-role="panel">' + blankPanelHTML(p) + '</div>';
    }
    h += '<p class="tip"><span class="tip-lbl">한 마디</span><span>' + esc(p.tip) + '</span></p>';
    if (p.warn) {
      h += '<p class="warn"><span class="warn-lbl">주의</span><span>' + esc(p.warn) + '</span></p>';
    }
    h += '<div class="card-actions">';
    h += '<button class="copy-btn" type="button" data-copy="' + p.id + '">' + ICON_COPY + '<span data-role="copy-label">복사</span></button>';
    if (nBlanks) {
      h += '<button class="blank-btn" type="button" data-blank-toggle="' + p.id + '" aria-expanded="false" aria-controls="card-' + p.id + '">' + ICON_PEN + '<span>빈칸 채우기 ' + nBlanks + '</span></button>';
    }
    h += '</div>';
    h += '</article>';
    return h;
  }

  // ───────── 프롬프트 목록 렌더 ─────────
  function renderPromptList() {
    var h = '';
    APP.parts.forEach(function (part) {
      h += '<section class="part-group" data-part="' + part.no + '" id="group-' + part.no + '">';
      h += '<header class="part-head">';
      h += '<span class="part-no">' + part.no + '</span>';
      h += '<h2 class="part-title">' + esc(part.title) + '</h2>';
      h += '<span class="part-count">' + part.prompts.length + '개</span>';
      h += '<p class="part-tagline">' + esc(part.tagline) + '</p>';
      h += '</header>';
      h += '<div class="cards" data-cards="' + part.no + '">';
      part.prompts.forEach(function (p) { h += cardHTML(p); });
      h += '</div></section>';
    });
    promptList.innerHTML = h;
  }

  // ───────── 묶음 레시피 렌더 ─────────
  function renderRecipes() {
    var h = '<div class="view-head"><h2>🧩 묶음 레시피 5선</h2>' +
            '<p>세 개의 요청문을 이어서 한 번에 시키는 세트예요. <b>한 번에 복사</b>를 누르고 피클에 붙여 넣으세요.</p></div>';
    APP.recipes.forEach(function (r) {
      h += '<article class="recipe" data-rid="' + r.id + '">';
      h += '<div class="recipe-top"><span class="recipe-emoji" aria-hidden="true">' + r.emoji + '</span>' +
           '<div><h3>' + esc(r.title) + '</h3><p class="recipe-sub">' + esc(r.subtitle) + '</p></div></div>';
      h += '<p class="recipe-when"><b>이럴 때</b>' + esc(r.when) + '</p>';
      h += '<ol class="recipe-steps">';
      r.steps.forEach(function (s, i) {
        var p = byId[s.id];
        h += '<li>' +
             '<span class="step-no">' + (i + 1) + '</span>' +
             '<div class="step-body"><span class="step-role">' + esc(s.role) + '</span>' +
             '<button type="button" class="step-title" data-goto="' + s.id + '" title="프롬프트 카드 보기">' + s.id + ' · ' + esc(p.title) + '</button></div>' +
             '<button type="button" class="mini-copy" data-copy="' + s.id + '" aria-label="' + s.id + ' 복사">복사</button>' +
             '</li>';
      });
      h += '</ol>';
      h += '<div class="recipe-line"><span class="line-lbl">그대로 말할 한 마디</span><p>' + esc(r.line) + '</p></div>';
      h += '<button type="button" class="btn-primary recipe-copy" data-copy-recipe="' + r.id + '">3개 한 번에 복사</button>';
      h += '</article>';
    });
    recipesEl.innerHTML = h;
  }

  // ───────── 처방전 렌더 ─────────
  function renderAid() {
    var a = APP.firstAid;
    var h = '<div class="view-head"><h2>🩹 ' + esc(a.title) + '</h2><p>' + esc(a.subtitle) + '</p></div>';
    a.items.forEach(function (it) {
      h += '<article class="aid" data-aid="' + it.no + '">';
      h += '<div class="aid-top"><span class="aid-no">' + it.no + '</span><span class="aid-icon" aria-hidden="true">' + it.icon + '</span><h3>' + esc(it.situation) + '</h3></div>';
      h += '<div class="aid-line"><span class="line-lbl">먼저 해 볼 한 마디</span><p>' + esc(it.line) + '</p></div>';
      h += '<button type="button" class="btn-primary aid-copy" data-copy-aid="' + it.no + '">복사</button>';
      h += '<p class="aid-then"><b>그래도 안 될 때</b> ' + esc(it.then) + '</p>';
      h += '</article>';
    });
    h += '<p class="aid-foot">💡 ' + esc(a.footer) + '</p>';
    aidEl.innerHTML = h;
  }

  // ───────── 칩 ─────────
  function chipDefs() {
    var list = [
      { key: 'all', label: '전체', cnt: prompts.length },
      { key: 'fav', label: '★ 즐겨찾기', cnt: state.favs.length },
      { key: 'recent', label: '🕘 최근 복사', cnt: state.recent.length },
      { key: 'recipes', label: '🧩 묶음 5선', cnt: APP.recipes.length },
      { key: 'aid', label: '🩹 처방전', cnt: APP.firstAid.items.length }
    ];
    APP.parts.forEach(function (part) {
      list.push({ key: 'part:' + part.no, label: part.no + ' ' + part.short, cnt: part.prompts.length });
    });
    return list;
  }

  function renderChips() {
    var keep = chipsEl.scrollLeft;
    var h = '';
    chipDefs().forEach(function (c) {
      var on = c.key === state.chip;
      h += '<button type="button" class="chip' + (on ? ' is-active' : '') + '" data-chip="' + c.key + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
           esc(c.label) + '<span class="cnt"' + (c.cnt ? '' : ' hidden') + '>' + c.cnt + '</span></button>';
    });
    chipsEl.innerHTML = h;
    chipsEl.scrollLeft = keep;
  }

  function updateChipActive() {
    var bs = chipsEl.querySelectorAll('.chip');
    for (var i = 0; i < bs.length; i++) {
      var on = bs[i].getAttribute('data-chip') === state.chip;
      bs[i].classList.toggle('is-active', on);
      bs[i].setAttribute('aria-pressed', on ? 'true' : 'false');
    }
  }

  // ───────── 최근 복사: 카드 재배치 ─────────
  function restoreDetached() {
    if (!state.detached) return;
    APP.parts.forEach(function (part) {
      var box = promptList.querySelector('[data-cards="' + part.no + '"]');
      part.prompts.forEach(function (p) {
        var el = document.getElementById('card-' + p.id);
        if (el && el.parentNode !== box) box.appendChild(el);
      });
    });
    state.detached = false;
  }

  function arrangeRecent() {
    var order = state.recent.map(function (r) { return r.id; }).filter(function (id) { return !!byId[id]; });
    if (!order.length) return;
    state.detached = true;
    // 파트 그룹은 숨기고, 최근 복사 카드만 최신순으로 목록 끝에 이어 붙인다
    order.forEach(function (id) {
      var el = document.getElementById('card-' + id);
      if (el) { el.classList.remove('hidden'); promptList.appendChild(el); }
    });
  }

  // ───────── 보기 전환 ─────────
  function matchPrompt(p, terms) {
    var hay = (p.id + ' ' + p.title + ' ' + p.when + ' ' + p.prompt + ' ' + p.tip + ' ' +
               (p.warn || '') + ' ' + p.partTitle + ' ' + p.partShort).toLowerCase();
    for (var i = 0; i < terms.length; i++) {
      if (hay.indexOf(terms[i]) === -1) return false;
    }
    return true;
  }

  function applyView() {
    var chip = state.chip;
    var q = state.query.trim();

    var isRecipes = chip === 'recipes';
    var isAid = chip === 'aid';
    recipesEl.hidden = !isRecipes;
    aidEl.hidden = !isAid;
    promptsView.hidden = isRecipes || isAid;
    if (isRecipes || isAid) return;

    restoreDetached();

    var mode = 'all';
    var terms = q ? q.toLowerCase().split(/\s+/).filter(Boolean) : [];
    var partNo = null;
    var favSet = null, recentSet = null;

    if (terms.length) { mode = 'search'; }
    else if (chip === 'fav') { mode = 'fav'; favSet = {}; state.favs.forEach(function (id) { favSet[id] = 1; }); }
    else if (chip === 'recent') { mode = 'recent'; recentSet = {}; state.recent.forEach(function (r) { recentSet[r.id] = 1; }); }
    else if (chip.indexOf('part:') === 0) { mode = 'part'; partNo = chip.slice(5); }

    var visible = 0;
    var perPart = {};
    prompts.forEach(function (p) {
      var show = false;
      if (mode === 'search') show = matchPrompt(p, terms);
      else if (mode === 'fav') show = !!favSet[p.id];
      else if (mode === 'recent') show = !!recentSet[p.id];
      else if (mode === 'part') show = p.part === partNo;
      else show = true;
      var el = document.getElementById('card-' + p.id);
      if (el) el.classList.toggle('hidden', !show);
      if (show) { visible++; perPart[p.part] = (perPart[p.part] || 0) + 1; }
    });

    // 파트 그룹 머리/숨김
    var showHeads = (mode === 'all' || mode === 'part');
    APP.parts.forEach(function (part) {
      var g = document.getElementById('group-' + part.no);
      if (!g) return;
      var cnt = perPart[part.no] || 0;
      g.classList.toggle('hidden', cnt === 0 || mode === 'recent');
      var head = g.querySelector('.part-head');
      if (head) head.hidden = !showHeads;
    });

    promptList.classList.toggle('is-compact', mode === 'all');
    promptList.classList.toggle('is-recent', mode === 'recent');

    if (mode === 'recent' && visible > 0) {
      arrangeRecent();
      // 최신순으로 옮긴 뒤에도 숨김 상태 재적용
      var order = state.recent.map(function (r) { return r.id; });
      prompts.forEach(function (p) {
        var el = document.getElementById('card-' + p.id);
        if (el) el.classList.toggle('hidden', !recentSet[p.id]);
      });
    }

    // 히어로(1초 요약): 전체 보기에서만
    heroEl.hidden = !(mode === 'all' && !q);

    // 결과 줄
    if (mode === 'search') {
      resultBar.hidden = false;
      resultBar.innerHTML = '<span>‘<b>' + esc(q) + '</b>’ 검색 결과 <b>' + visible + '</b>개</span>' +
                            '<button type="button" class="chip" data-clear-search="1">검색 지우기</button>';
    } else if (mode === 'fav') {
      resultBar.hidden = false;
      resultBar.innerHTML = '<span>★ 즐겨찾기 <b>' + visible + '</b>개</span>';
    } else if (mode === 'recent') {
      resultBar.hidden = false;
      resultBar.innerHTML = '<span>🕘 최근 복사 <b>' + visible + '</b>개 · 최신순</span>';
    } else {
      resultBar.hidden = true;
      resultBar.innerHTML = '';
    }

    // 빈 상태
    var emptyHTML = '';
    if (visible === 0) {
      if (mode === 'search') {
        emptyHTML = '‘' + esc(q) + '’에 맞는 프롬프트가 없어요.<br>다른 단어나 번호(예: <b>P054</b>)로 찾아 보세요.';
      } else if (mode === 'fav') {
        emptyHTML = '아직 즐겨찾기한 프롬프트가 없어요.<br>카드 오른쪽 위 <b>☆</b>를 누르면 여기에 모여요.';
      } else if (mode === 'recent') {
        emptyHTML = '아직 복사한 프롬프트가 없어요.<br><b>복사</b>를 누르면 최근에 복사한 순서대로 여기에 보여요.';
      } else {
        emptyHTML = '보여 줄 프롬프트가 없어요.';
      }
      emptyEl.innerHTML = emptyHTML;
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
      emptyEl.innerHTML = '';
    }
  }

  function setChip(key, opts) {
    opts = opts || {};
    if (!opts.keepQuery && state.query) {
      state.query = '';
      searchInput.value = '';
      searchClear.hidden = true;
    }
    state.chip = key;
    updateChipActive();
    applyView();
    // 활성 칩이 가로 스크롤 안으로 보이게
    var act = chipsEl.querySelector('.chip.is-active');
    if (act && !opts.noChipScroll) {
      var target = act.offsetLeft - (chipsEl.clientWidth - act.offsetWidth) / 2;
      if (target > 0) chipsEl.scrollTo({ left: target, behavior: opts.instant ? 'auto' : 'smooth' });
    }
    if (!opts.noScroll) {
      window.scrollTo({ top: 0, behavior: opts.instant ? 'auto' : 'smooth' });
    }
  }

  function gotoPrompt(pid) {
    var p = byId[pid];
    if (!p) return;
    if (state.query) {
      state.query = '';
      searchInput.value = '';
      searchClear.hidden = true;
    }
    state.chip = 'part:' + p.part;
    updateChipActive();
    applyView();
    var act = chipsEl.querySelector('.chip.is-active');
    if (act) {
      var target = act.offsetLeft - (chipsEl.clientWidth - act.offsetWidth) / 2;
      if (target > 0) chipsEl.scrollTo({ left: target, behavior: 'auto' });
    }
    window.requestAnimationFrame(function () {
      var el = document.getElementById('card-' + pid);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.remove('flash');
      void el.offsetWidth;
      el.classList.add('flash');
    });
  }

  // ───────── 빈칸 채우기 ─────────
  function openBlank(pid, label) {
    var card = document.getElementById('card-' + pid);
    if (!card) return;
    var panel = card.querySelector('[data-role="panel"]');
    var toggle = card.querySelector('[data-blank-toggle]');
    if (!panel) return;
    resetBlankOpenStates(card);
    panel.hidden = false;
    if (toggle) toggle.setAttribute('aria-expanded', 'true');
    var inputs = panel.querySelectorAll('.blank-input');
    var target = null;
    for (var i = 0; i < inputs.length; i++) {
      if (inputs[i].getAttribute('data-label') === label) { target = inputs[i]; break; }
    }
    if (target) {
      window.setTimeout(function () {
        try { target.focus({ preventScroll: false }); } catch (e) { target.focus(); }
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 30);
    }
  }

  function resetBlankOpenStates(card) {
    // 카드 안 패널 상태만 초기화(다른 카드 패널은 그대로 둔다)
    var panel = card.querySelector('[data-role="panel"]');
    if (panel) panel.hidden = true;
    var toggle = card.querySelector('[data-blank-toggle]');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
  }

  function toggleBlankPanel(pid) {
    var card = document.getElementById('card-' + pid);
    if (!card) return;
    var panel = card.querySelector('[data-role="panel"]');
    var toggle = card.querySelector('[data-blank-toggle]');
    if (!panel) return;
    var willOpen = panel.hidden;
    panel.hidden = !willOpen;
    if (toggle) toggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  }

  function applyFill(pid) {
    var card = document.getElementById('card-' + pid);
    if (!card) return;
    var f = fills[pid] || {};
    var btns = card.querySelectorAll('.blank');
    for (var i = 0; i < btns.length; i++) {
      var label = btns[i].getAttribute('data-label');
      var v = f[label];
      if (v != null && String(v).trim()) {
        btns[i].textContent = String(v).trim();
        btns[i].classList.add('is-filled');
      } else {
        btns[i].textContent = '[' + label + ']';
        btns[i].classList.remove('is-filled');
      }
    }
    var copyLabel = card.querySelector('[data-role="copy-label"]');
    if (copyLabel) copyLabel.textContent = hasAnyFill(pid) ? '채워서 복사' : '복사';
  }

  function composedPrompt(p) {
    var f = fills[p.id] || {};
    return p.prompt.replace(/\[([^\]]+)\]/g, function (m, label) {
      var v = f[label];
      return (v != null && String(v).trim()) ? String(v).trim() : m;
    });
  }

  // ───────── 복사 & 토스트 ─────────
  function copyText(text) {
    return new Promise(function (resolve) {
      function fallback() {
        var ok = false;
        try {
          var ta = document.createElement('textarea');
          ta.value = text;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          ta.style.left = '0';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.focus();
          ta.select();
          try { ta.setSelectionRange(0, text.length); } catch (e) {}
          try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
          document.body.removeChild(ta);
        } catch (e) { ok = false; }
        resolve(!!ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, function () { fallback(); });
      } else {
        fallback();
      }
    });
  }

  var toastTimer = null;
  function showToast(main, sub) {
    toastMain.textContent = main;
    toastSub.textContent = sub || '';
    toastEl.classList.add('is-show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-show'); }, 2400);
  }

  function recordRecent(pid) {
    state.recent = state.recent.filter(function (r) { return r.id !== pid; });
    state.recent.unshift({ id: pid, at: Date.now() });
    if (state.recent.length > MAX_RECENT) state.recent.length = MAX_RECENT;
    saveJSON(LS_RECENT, state.recent);
    renderChips();
    if (state.chip === 'recent') applyView();
  }

  function copyPrompt(pid) {
    var p = byId[pid];
    if (!p) return;
    var text = composedPrompt(p);
    var sub = p.id + ' · ' + p.title + (hasAnyFill(pid) ? ' (빈칸 채움)' : '');
    copyText(text).then(function (ok) {
      if (ok) {
        showToast('복사됨! 피클에 붙여 넣기', sub);
        recordRecent(pid);
      } else {
        showToast('복사가 안 됐어요', '문장을 길게 눌러 직접 복사해 주세요');
      }
    });
  }

  function recipeText(r) {
    var lines = [r.title + ' 세트야. 아래 세 가지를 차례로 해 줘.', ''];
    r.steps.forEach(function (s, i) {
      var p = byId[s.id];
      lines.push((i + 1) + ') ' + p.title + ' (' + p.id + ')');
      lines.push(p.prompt);
      lines.push('');
    });
    return lines.join('\n').replace(/\s+$/, '');
  }

  function copyRecipe(rid) {
    var r = null;
    APP.recipes.forEach(function (x) { if (x.id === rid) r = x; });
    if (!r) return;
    copyText(recipeText(r)).then(function (ok) {
      if (ok) showToast('복사됨! 피클에 붙여 넣기', r.title + ' · 3개 묶음');
      else showToast('복사가 안 됐어요', '문장을 길게 눌러 직접 복사해 주세요');
    });
  }

  function copyAid(no) {
    var it = null;
    APP.firstAid.items.forEach(function (x) { if (x.no === no) it = x; });
    if (!it) return;
    copyText(it.line).then(function (ok) {
      if (ok) showToast('복사됨! 피클에 붙여 넣기', '처방전 ' + it.no + ' · ' + it.situation);
      else showToast('복사가 안 됐어요', '문장을 길게 눌러 직접 복사해 주세요');
    });
  }

  // ───────── 즐겨찾기 ─────────
  function updateFavButtons() {
    var set = {};
    state.favs.forEach(function (id) { set[id] = 1; });
    for (var i = 0; i < prompts.length; i++) {
      var p = prompts[i];
      var btn = document.querySelector('.fav-btn[data-fav="' + p.id + '"]');
      if (!btn) continue;
      var on = !!set[p.id];
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.textContent = on ? '★' : '☆';
    }
  }

  function toggleFav(pid) {
    var i = state.favs.indexOf(pid);
    if (i >= 0) state.favs.splice(i, 1);
    else state.favs.push(pid);
    saveJSON(LS_FAV, state.favs);
    updateFavButtons();
    renderChips();
    applyView();
  }

  // ───────── 이벤트 ─────────
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('.chip[data-chip]');
    if (!b) return;
    var key = b.getAttribute('data-chip');
    if (key === state.chip) {
      // 같은 칩을 다시 누르면 맨 위로
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    setChip(key);
  });

  searchInput.addEventListener('input', function () {
    var v = searchInput.value;
    state.query = v;
    searchClear.hidden = !v;
    if (v.trim()) {
      if (state.chip !== 'all') {
        state.chip = 'all';
        updateChipActive();
      }
    }
    applyView();
  });
  searchInput.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      searchInput.blur();
    }
  });
  searchClear.addEventListener('click', function () {
    searchInput.value = '';
    state.query = '';
    searchClear.hidden = true;
    applyView();
    searchInput.focus();
  });

  document.body.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;

    var el;
    if ((el = t.closest('[data-fav]'))) {
      toggleFav(el.getAttribute('data-fav'));
      return;
    }
    if ((el = t.closest('[data-blank]'))) {
      e.preventDefault();
      openBlank(el.getAttribute('data-blank'), el.getAttribute('data-label'));
      return;
    }
    if ((el = t.closest('[data-blank-toggle]'))) {
      toggleBlankPanel(el.getAttribute('data-blank-toggle'));
      return;
    }
    if ((el = t.closest('[data-blank-reset]'))) {
      var pid = el.getAttribute('data-blank-reset');
      fills[pid] = {};
      var card = document.getElementById('card-' + pid);
      if (card) {
        var ins = card.querySelectorAll('.blank-input');
        for (var i = 0; i < ins.length; i++) ins[i].value = '';
      }
      applyFill(pid);
      return;
    }
    if ((el = t.closest('[data-copy]'))) {
      copyPrompt(el.getAttribute('data-copy'));
      return;
    }
    if ((el = t.closest('[data-copy-recipe]'))) {
      copyRecipe(el.getAttribute('data-copy-recipe'));
      return;
    }
    if ((el = t.closest('[data-copy-aid]'))) {
      copyAid(el.getAttribute('data-copy-aid'));
      return;
    }
    if ((el = t.closest('[data-goto]'))) {
      gotoPrompt(el.getAttribute('data-goto'));
      return;
    }
    if ((el = t.closest('[data-clear-search]'))) {
      searchInput.value = '';
      state.query = '';
      searchClear.hidden = true;
      applyView();
      return;
    }
  });

  document.body.addEventListener('input', function (e) {
    var t = e.target;
    if (!t || !t.classList || !t.classList.contains('blank-input')) return;
    var pid = t.getAttribute('data-blank-input');
    var label = t.getAttribute('data-label');
    var v = t.value;
    if (!fills[pid]) fills[pid] = {};
    if (v.trim()) fills[pid][label] = v;
    else delete fills[pid][label];
    applyFill(pid);
  });

  document.body.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter') return;
    var t = e.target;
    if (t && t.classList && t.classList.contains('blank-input')) {
      e.preventDefault();
      t.blur();
    }
  });

  // 맨 위로
  var onScroll = function () {
    toTopBtn.classList.toggle('is-show', window.scrollY > 700);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  toTopBtn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // 앱 설치
  var deferredPrompt = null;
  var isStandalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  if (isStandalone) installBtn.hidden = true;

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    deferredPrompt = e;
  });
  window.addEventListener('appinstalled', function () {
    deferredPrompt = null;
    installBtn.hidden = true;
    showToast('홈 화면에 추가됨!', '이제 아이콘을 눌러 바로 열어요');
  });
  function openInstallSheet() {
    installSheet.hidden = false;
    var st = $('install-status');
    if (st) st.hidden = true;
  }
  function closeInstallSheet() { installSheet.hidden = true; }
  installBtn.addEventListener('click', function () {
    if (deferredPrompt) {
      var ev = deferredPrompt;
      deferredPrompt = null;
      try {
        ev.prompt();
        if (ev.userChoice && ev.userChoice.then) {
          ev.userChoice.then(function (choice) {
            if (!choice || choice.outcome !== 'accepted') openInstallSheet();
          });
        }
      } catch (e) { openInstallSheet(); }
    } else {
      openInstallSheet();
    }
  });
  $('install-close').addEventListener('click', closeInstallSheet);
  installSheet.addEventListener('click', function (e) {
    if (e.target === installSheet) closeInstallSheet();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !installSheet.hidden) closeInstallSheet();
  });

  // ───────── 시작 ─────────
  var stats = $('hero-stats');
  if (stats) {
    stats.textContent = prompts.length + '개 프롬프트 · ' + APP.parts.length + '개 분야 · 묶음 레시피 ' +
      APP.recipes.length + '선 · 처방전 ' + APP.firstAid.items.length + ' · 즐겨찾기·최근 복사 지원';
  }
  renderPromptList();
  renderRecipes();
  renderAid();
  renderChips();
  updateFavButtons();
  applyView();
  onScroll();

  // 좁은 화면에서는 검색 안내문을 짧게
  function setSearchPlaceholder() {
    searchInput.setAttribute('placeholder', window.innerWidth < 560 ? '번호·제목·키워드 검색 (예: 환불)' : '번호·제목·키워드 검색 (예: 환불, P054)');
  }
  setSearchPlaceholder();
  window.addEventListener('resize', setSearchPlaceholder);

  // 서비스 워커(앱 셸 전용, 이 폴더 범위)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('./sw.js').catch(function () {});
    });
  }
})();
