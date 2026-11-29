/* ============================================================
   kfood-pdf — 탭 전환 · 농사달력 렌더 · 프롬프트 복사
   (자료: assets/farmcal-data.js)
   ============================================================ */
(function () {
  'use strict';
  var D = window.FARMCAL_DATA;
  if (!D) return;

  var NOW = new Date().getMonth() + 1;      // 1~12
  var curSub = 'fruit';
  var curMonth = NOW;

  /* ---------------- helpers ---------------- */
  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function kcol(k) { return 'var(--c-' + k + ')'; }

  function monthRange(ms) {
    if (!ms.length) return '';
    var s = ms.slice().sort(function (a, b) { return a - b; });
    // 연속 구간으로 묶기 (12→1 연결은 따로 표기)
    var groups = [], start = s[0], prev = s[0];
    for (var i = 1; i < s.length; i++) {
      if (s[i] === prev + 1) { prev = s[i]; continue; }
      groups.push([start, prev]); start = s[i]; prev = s[i];
    }
    groups.push([start, prev]);
    return groups.map(function (g) { return g[0] === g[1] ? g[0] + '월' : g[0] + '~' + g[1] + '월'; }).join(', ');
  }

  function kindsUsed(crops) {
    var seen = {}, out = [];
    crops.forEach(function (c) {
      c.tasks.forEach(function (t) { if (!seen[t.k]) { seen[t.k] = 1; out.push(t.k); } });
    });
    return out;
  }

  /* ---------------- gantt ---------------- */
  function gantt(crop) {
    var head = '<div class="fc-mrow fc-mhead"><span class="fc-tk"></span><span class="fc-cells">';
    for (var m = 1; m <= 12; m++) head += '<i class="' + (m === curMonth ? 'now' : '') + '">' + m + '</i>';
    head += '</span></div>';

    var rows = crop.tasks.map(function (t) {
      var cells = '';
      for (var m = 1; m <= 12; m++) {
        var on = t.m.indexOf(m) >= 0;
        cells += '<i class="' + (on ? 'on' : '') + (m === curMonth ? ' now' : '') + '"' +
          (on ? ' style="--c:' + kcol(t.k) + '"' : '') + ' aria-hidden="true"></i>';
      }
      return '<div class="fc-mrow"><span class="fc-tk">' + esc(t.t) + '</span><span class="fc-cells">' + cells + '</span></div>';
    }).join('');

    return '<div class="fc-gantt">' + head + rows + '</div>';
  }

  /* ---------------- crop card ---------------- */
  function cropCard(groupKey, crop, idx) {
    var har = crop.tasks.filter(function (t) { return t.k === 'harvest'; });
    var badge = '';
    if (har.length) {
      var ms = [];
      har.forEach(function (t) { t.m.forEach(function (m) { if (ms.indexOf(m) < 0) ms.push(m); }); });
      badge = '<span class="fc-badge har">수확 ' + monthRange(ms) + '</span>';
    }
    if (crop.zone) badge = '<span class="fc-badge">' + esc(crop.zone) + '구역</span>' + badge;

    var facts = '';
    if (groupKey === 'field') {
      var f = crop.facts || [];
      var main = f.filter(function (x) { return ['병해충', '비료'].indexOf(x[0]) >= 0; });
      var rest = f.filter(function (x) { return ['병해충', '비료'].indexOf(x[0]) < 0; });
      facts = main.map(function (x) {
        return '<span><b>' + esc(x[0]) + '</b> ' + esc(x[1]) + '</span>';
      }).join('');
      facts += '<details class="fc-more"><summary>재배 정보 더 보기</summary><dl class="kv">' +
        rest.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd>' + esc(x[1]) + '</dd>'; }).join('') +
        '</dl></details>';
    } else {
      facts = '<span><b>병해충</b> ' + esc(crop.pests) + '</span>' +
        '<span><b>포인트</b> ' + esc(crop.tip) + '</span>';
      if (crop.eat) facts += '<span><b>먹는 법</b> ' + esc(crop.eat) + '</span>';
    }

    return '<article class="fc-card" id="crop-' + groupKey + '-' + idx + '" data-key="' + groupKey + '-' + idx + '">' +
      '<div class="fc-top"><span class="fc-name">' + esc(crop.n) + '</span>' + badge + '</div>' +
      gantt(crop) +
      '<div class="fc-facts">' + facts + '</div>' +
      '</article>';
  }

  /* ---------------- sub-tab views ---------------- */
  function renderGroup(key) {
    var g = D.groups[key];
    var legend = kindsUsed(g.crops).map(function (k) {
      return '<span><i style="--c:' + kcol(k) + '"></i>' + esc(D.KIND[k]) + '</span>';
    }).join('');

    var html = '<div class="fc-legend">' + legend +
      '<span><i style="background:transparent;box-shadow:inset 0 0 0 1.5px rgba(20,83,45,.35)"></i>' + NOW + '월</span></div>';

    if (key === 'namul') {
      html += '<p class="fk-lead">A구역은 넓게 자라 잡초를 눌러 주는 다년생, B구역은 봄철 향긋한 산나물, C구역은 햇볕이 많은 곳의 잎채소, D구역은 밭 구석에서 길러 먹는 별미 채소입니다. <b>표시된 시기는 파종·정식과 수확 적기</b>입니다.</p>';
    } else if (key === 'fruit') {
      html += '<p class="fk-lead">전정으로 시작해 꽃·열매 관리, 봉지씌우기, 수확으로 이어지는 한 해 흐름입니다. 아래 1~6단계 관리 팁도 함께 보세요.</p>';
    } else {
      html += '<p class="fk-lead">파종(모종·씨감자 준비 포함)과 정식, 수확 적기를 한눈에. 카드를 열면 재배기간·적온·비료·농약·씨앗 보관·주의사항까지 나옵니다.</p>';
    }

    html += '<div class="fc-cards">' + g.crops.map(function (c, i) { return cropCard(key, c, i); }).join('') + '</div>';

    if (key === 'namul') {
      html += '<p class="fk-note">원본 인쇄물 표지에는 「14종」으로 적혀 있지만 실제 표에 담긴 나물은 15종(삼잎국화·섬쑥부쟁이·곤드레·눈개승마·미역취·취나물·참나물·방풍나물·우슬·신선초·달래·참비름나물·냉이·월동춘채·누리대)이라 15종을 모두 실었습니다.</p>';
    }
    return html;
  }

  function renderMonth() {
    var btns = '';
    for (var m = 1; m <= 12; m++) {
      btns += '<button class="fc-mbtn" type="button" data-m="' + m + '" aria-pressed="' + (m === curMonth) + '">' + m + '월</button>';
    }

    var total = 0, blocks = '';
    Object.keys(D.groups).forEach(function (gk) {
      var g = D.groups[gk], rows = [];
      g.crops.forEach(function (c, i) {
        c.tasks.forEach(function (t) {
          if (t.m.indexOf(curMonth) >= 0) {
            total++;
            rows.push('<button class="fc-todo" type="button" data-jump="' + gk + '-' + i + '">' +
              '<i style="--c:' + kcol(t.k) + '"></i><b>' + esc(c.n) + '</b> ' + esc(t.t) +
              '<s>' + monthRange(t.m) + '</s></button>');
          }
        });
      });
      if (rows.length) {
        blocks += '<div class="fc-todo-group"><h4>' + g.icon + ' ' + esc(g.label) + ' · ' + rows.length + '가지</h4>' + rows.join('') + '</div>';
      }
    });

    return '<div class="fc-months">' + btns + '</div>' +
      '<p class="fk-lead"><b>' + NOW + '년 ' + curMonth + '월</b>에 할 일 <b>' + total + '가지</b>. 항목을 누르면 그 작물의 달력으로 이동합니다.</p>' +
      (blocks || '<p class="fc-empty">이 달에 표시된 작업이 없습니다.</p>');
  }

  /* ---------------- panel skeleton ---------------- */
  function calendarShell() {
    var subs = [
      ['fruit', '🌳 과수·특용수', D.groups.fruit.count],
      ['namul', '🌿 노지 나물', D.groups.namul.count],
      ['field', '🌾 주요 밭작물', D.groups.field.count],
      ['month', '📌 이번 달 할 일', null]
    ].map(function (s) {
      return '<button class="fc-sub" type="button" role="tab" data-sub="' + s[0] + '" aria-selected="' + (s[0] === curSub) + '">' +
        s[1] + (s[2] ? '<span class="n">' + s[2] + '</span>' : '') + '</button>';
    }).join('');

    return '' +
      '<div class="fk-card">' +
        '<div class="fk-panelhead">' +
          '<span class="fk-kicker">📅 농사달력 · ' + esc(D.region) + '</span>' +
          '<h2 class="fk-h2">1~12월 농사달력</h2>' +
          '<p class="fk-lead">과수·특용수 11종, 노지 나물 15종, 주요 밭작물 13종의 한 해 작업 시기를 1~12월 막대로 정리했습니다. 지금(<b>' + NOW + '월</b>)이 초록 테두리로 표시됩니다.</p>' +
        '</div>' +
        '<div class="fc-tools">' +
          '<button class="fc-print" type="button" id="fcPrint">🖨 인쇄 · PDF로 저장</button>' +
          '<span class="fc-hint">휴대폰에서는 인쇄 화면에서 「PDF로 저장」을 고르면 파일로 남길 수 있습니다.</span>' +
        '</div>' +
        '<div class="fc-subtabs" role="tablist" aria-label="농사달력 분류">' + subs + '</div>' +
        '<div id="fcBody"></div>' +
      '</div>' +
      guidesShell();
  }

  function acc(title, innerHTML, open) {
    return '<details class="fc-acc"' + (open ? ' open' : '') + '><summary>' + title + '</summary><div class="in">' + innerHTML + '</div></details>';
  }

  function list(items) {
    return '<ul>' + items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>';
  }

  function guidesShell() {
    var fert = '<div class="fc-fert">' + D.fert.map(function (f) {
      return '<div><b>' + esc(f.n) + '</b>' + esc(f.role) + '<em>' + esc(f.when) + '</em></div>';
    }).join('') + '</div>';

    var pest = '<div class="fc-fert">' + D.pesticide.map(function (p) {
      return '<div><b>' + esc(p.n) + '</b>' + esc(p.role) + '<em>예: ' + esc(p.ex) + '</em></div>';
    }).join('') + '</div>';

    var safe = '<p><b>농약 사용 시 꼭 지켜세요</b></p><ul>' +
      D.safety.map(function (s) { return '<li>✔ ' + esc(s) + '</li>'; }).join('') + '</ul>';

    var fruitSteps = D.fruitSteps.map(function (s) {
      return '<p><b>' + esc(s.t) + '</b><br>' + s.items.map(function (kv) {
        return esc(kv[0]) + ': ' + esc(kv[1]);
      }).join(' · ') + '</p>';
    }).join('');

    var namulMonths = D.namulMonths.map(function (s) {
      return '<p><b>' + esc(s.t) + '</b></p>' + list(s.items);
    }).join('');

    return '' +
      acc('🧪 비료 종류와 역할 · 언제 주나', fert, false) +
      acc('🛡️ 농약 종류와 꼭 지켜야 할 것', pest + safe, false) +
      acc('🌱 공통 심기 전 주의사항', list(D.common.plant), false) +
      acc('🌰 씨앗 보관법(공통)', list(D.common.seed), false) +
      acc('🧺 수확 시기 공통 주의사항', list(D.common.harvest), false) +
      acc('🌳 과수 1~6단계 관리 팁', fruitSteps, false) +
      acc('🌿 나물 월별 핵심 작업 요약', namulMonths, false) +
      acc('🌿 나물 밭 구역 배치 예시', '<p><b>A구역</b> 삼잎국화, 섬쑥부쟁이 (넓게)<br>' +
        '<b>B구역</b> 곤드레, 눈개승마, 미역취, 취나물, 참나물<br>' +
        '<b>C구역</b> 방풍나물, 우슬, 신선초 (햇볕 많은 곳)<br>' +
        '<b>D구역</b> 달래, 냉이, 월동춘채, 참비름, 누리대 (구석·서늘한 곳)</p>' +
        '<p>💡 밭 가장자리에도 삼잎국화로 잡초 방어선을 만들어 보세요. 봄(3~6월)이 가장 바쁘고 수확이 풍성한 시기, 여름(7~8월)은 참비름나물이 활약하고 통풍·배수 관리가 중요합니다. 가을~겨울(9~2월)에는 월동춘채·달래·냉이를 심어 이른 봄 수확을 준비합니다.</p>', false) +
      acc('📍 기준과 출처', '<p>이 달력은 <b>중부지방(안성) 기준 참고용</b>입니다. 품종·기온·생육 상태에 따라 시기가 달라질 수 있고, 약제는 작물별 등록 여부를 확인한 뒤 사용해야 합니다.</p>' +
        '<p class="src">자료: 농촌진흥청 농사로(농작물 병해충·농약 정보) · 농약안전정보시스템(psis.rda.go.kr). 원본 사진 3장의 내용을 그대로 옮기고 휴대폰에서 읽기 쉽게 다시 정리했습니다.</p>', false);
  }

  /* ---------------- sites panel ---------------- */
  function sitesShell() {
    var siteCards = D.sites.map(function (g) {
      return '<div class="fs-card"><h4>' + g.icon + ' ' + esc(g.t) + '<span>' + g.items.length + '곳</span></h4>' +
        g.items.map(function (it) {
          var host = it.u.replace(/^https?:\/\//, '').replace(/\/.*$/, '');
          return '<div class="fs-item">' +
            '<a href="' + esc(it.u) + '" target="_blank" rel="noopener">' + esc(it.n) + '</a>' +
            (it.tag ? '<span class="fs-tag">' + esc(it.tag) + '</span>' : '') +
            (it.noHost ? '' : '<span class="u">' + esc(host) + '</span>') +
            '<span class="d">' + esc(it.d) + '</span></div>';
        }).join('') + '</div>';
    }).join('');

    var aiSiteCards = D.aiSites.map(function (a) {
      return '<div class="fs-card"><h4>🤖 ' + esc(a.n) + (a.tag ? '<span>' + esc(a.tag) + '</span>' : '') + '</h4>' +
        '<div class="fs-item"><span class="d">' + esc(a.d) + '</span>' +
        '<p style="margin:8px 0 0"><a href="' + esc(a.u) + '" target="_blank" rel="noopener">바로가기 →</a></p></div></div>';
    }).join('');

    var toolCards = D.aiTools.map(function (t) {
      return '<div class="fs-card"><h4>🧰 ' + esc(t.n) + '</h4>' +
        '<div class="fs-item"><span class="d">' + t.items.map(esc).join(' · ') + '</span>' +
        '<p style="margin:8px 0 0"><a href="' + esc(t.u) + '" target="_blank" rel="noopener">' + esc(t.u.replace(/^https?:\/\//, '')) + ' →</a></p></div></div>';
    }).join('');

    var cropCards = D.aiCrops.map(function (c) {
      return '<div class="fs-card"><h4>' + c.icon + ' ' + esc(c.t) + '</h4><div class="fs-item">' +
        '<ul class="fs-list">' + c.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>';
    }).join('');

    var steps = D.aiSteps.map(function (s) {
      return '<li><b>' + esc(s[0]) + '</b> <em>· ' + esc(s[1]) + '</em></li>';
    }).join('');

    var flow = D.aiFlow.map(function (f) {
      return '<li><b>' + esc(f[0]) + '</b> <em>· ' + esc(f[1]) + '</em></li>';
    }).join('');

    var prompts = D.prompts.map(function (p, i) {
      return '<details class="fs-prompt"><summary><span class="no">' + (i + 1) + '</span>' + esc(p.t) + '<span class="caret">▾</span></summary>' +
        '<div class="fs-pbody"><pre class="fs-ptext" id="ptext-' + i + '">' + esc(p.body) + '</pre>' +
        '<button class="fs-copy" type="button" data-copy="' + i + '">📋 프롬프트 복사</button></div></details>';
    }).join('');

    return '' +
      '<div class="fk-card"><div class="fk-panelhead">' +
        '<span class="fk-kicker">🌾 농업 사이트 · AI</span>' +
        '<h2 class="fk-h2">농업 필수 사이트와 AI 활용</h2>' +
        '<p class="fk-lead">재배기술·기상·지원금·판매 사이트 19곳과 안성시 농업기술센터, 그리고 바로 쓸 수 있는 농업 AI 사이트·도구·프롬프트를 한곳에 모았습니다. 링크는 공식 홈페이지만 연결했습니다.</p>' +
      '</div>' +
        '<div class="fs-grid">' + siteCards + '</div>' +
        '<p class="fk-note">※ 기상청·농업기상정보·흙토람·NCPMS·농약안전정보시스템 등 원문에 주소가 생략돼 있던 항목은 공식 도메인을 확인해 연결했습니다. 「농업기술포털」은 「농사로」에서 함께 제공되어 같은 주소로 연결했습니다.</p>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">📍 안성시 농업기술센터 & 2026 교육</h3>' +
        '<p class="fk-lead"><a href="' + esc(D.anseong.url) + '" target="_blank" rel="noopener"><b>' + esc(D.anseong.name) + '</b></a>에서 주간농사정보, 작목별 재배기술, 병해충 발생·방제 정보, 토양검정, 과수 ICT, 농산물 가공지원, 교육·지원사업을 확인할 수 있습니다.</p>' +
        '<div class="fs-grid">' +
          '<div class="fs-card"><h4>🏛️ 센터에서 확인할 것</h4><div class="fs-item"><ul class="fs-list">' +
            D.anseong.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></div></div>' +
          '<div class="fs-card"><h4>🎓 2026년 교육과정</h4><div class="fs-item"><ul class="fs-list">' +
            D.anseong.courses.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
            '<p style="margin:8px 0 0"><a href="' + esc(D.anseong.coursesUrl) + '" target="_blank" rel="noopener">2026년 교육 안내 확인 →</a></p>' +
            '</div></div>' +
        '</div>' +
        '<p class="fk-note">교육 일정·접수는 해마다 바뀌므로 신청 전 센터 공지사항에서 해당 연도 모집 공고를 확인하세요.</p>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">🤖 AI를 직접 쓰는 농업 사이트 3종</h3>' +
        '<div class="fs-grid">' + aiSiteCards + '</div>' +
        '<div class="fs-warn"><b>꼭 확인하세요.</b> ' + esc(D.aiWarn) + '</div>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">🧰 농사에 쓰는 AI 도구 8가지</h3>' +
        '<div class="fs-grid">' + toolCards + '</div>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">🍒 작물별 AI 활용</h3>' +
        '<div class="fs-grid">' + cropCards + '</div>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">📚 학습 추천 순서 8단계</h3>' +
        '<ol class="fs-steps">' + steps + '</ol>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">🔁 AI 스마트 농장 운영 구조</h3>' +
        '<ol class="fs-steps">' + flow + '</ol>' +
        '<p class="fk-note">AI가 작업을 추천하더라도 관수·농약 살포·시비 같은 실제 실행은 현장 확인과 사람의 승인을 거치도록 설계하는 것이 좋습니다.</p>' +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">📋 바로 복사해서 쓰는 농업 AI 프롬프트 5개</h3>' +
        '<p class="fk-lead">제목을 눌러 펼친 뒤 <b>프롬프트 복사</b>를 누르면 그대로 ChatGPT·Gemini·Claude에 붙여 넣을 수 있습니다.</p>' +
        prompts +
      '</div>' +

      '<div class="fk-card">' +
        '<h3 class="fk-h3">📌 안전하게 쓰는 원칙</h3>' +
        '<ul class="fs-list">' +
          '<li>AI 답변은 참고로만 쓰고, <b>농약 등록 여부·안전사용기준</b>은 농약안전정보시스템(PSIS)에서 확인합니다.</li>' +
          '<li>병해충 진단은 사진과 현장 상태를 함께 보고, 확실하지 않으면 농업기술센터 상담을 받습니다.</li>' +
          '<li>지원사업·교육은 해당 연도 공고문의 자격·기한을 먼저 확인합니다.</li>' +
        '</ul>' +
      '</div>';
  }

  /* ---------------- mount ---------------- */
  var calRoot = document.getElementById('fk-cal');
  var sitesRoot = document.getElementById('fk-sites');
  if (calRoot) calRoot.innerHTML = calendarShell();
  if (sitesRoot) sitesRoot.innerHTML = sitesShell();

  var body = document.getElementById('fcBody');
  function paint() {
    if (!body) return;
    body.innerHTML = curSub === 'month' ? renderMonth() : renderGroup(curSub);
    // 서브탭 상태
    Array.prototype.forEach.call(document.querySelectorAll('.fc-sub'), function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-sub') === curSub);
    });
  }
  paint();

  /* ---------------- events ---------------- */
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target.closest('[data-sub],[data-m],[data-jump],[data-copy],#fcPrint') : null;
    if (!t) return;

    if (t.hasAttribute('data-sub')) {
      curSub = t.getAttribute('data-sub');
      paint();
      return;
    }
    if (t.hasAttribute('data-m')) {
      curMonth = parseInt(t.getAttribute('data-m'), 10) || curMonth;
      paint();
      return;
    }
    if (t.hasAttribute('data-jump')) {
      var key = t.getAttribute('data-jump');           // 예: fruit-3
      var gk = key.split('-')[0];
      curSub = gk; paint();
      var card = document.getElementById('crop-' + key);
      if (card) {
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
        card.classList.add('is-hl');
        setTimeout(function () { card.classList.remove('is-hl'); }, 2200);
      }
      return;
    }
    if (t.id === 'fcPrint') { window.print(); return; }
    if (t.hasAttribute('data-copy')) {
      var i = t.getAttribute('data-copy');
      var pre = document.getElementById('ptext-' + i);
      if (!pre) return;
      var txt = pre.textContent;
      var done = function (ok) {
        t.classList.toggle('is-done', ok);
        t.classList.toggle('is-fail', !ok);
        t.textContent = ok ? '✓ 복사되었습니다' : '길게 눌러 복사해 주세요';
        setTimeout(function () {
          t.classList.remove('is-done', 'is-fail');
          t.textContent = '📋 프롬프트 복사';
        }, 2200);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(function () { done(true); }, function () { done(false); });
      } else {
        try {
          var ta = document.createElement('textarea');
          ta.value = txt; ta.setAttribute('readonly', '');
          ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select();
          var okk = document.execCommand('copy');
          document.body.removeChild(ta);
          done(okk);
        } catch (err) { done(false); }
      }
    }
  });

  /* ---------------- 메인 탭 ---------------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.dh-tab'));
  var panels = { grow: document.getElementById('panel-grow'), cal: document.getElementById('panel-cal'), sites: document.getElementById('panel-sites') };

  function showTab(name, push) {
    if (!panels[name]) name = 'grow';
    Object.keys(panels).forEach(function (k) {
      if (panels[k]) panels[k].hidden = (k !== name);
    });
    tabs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-tab') === name); });
    if (name === 'grow') {
      // 숨겨진 동안 크기가 0이던 3D 캔버스를 다시 맞춘다
      window.dispatchEvent(new Event('resize'));
    }
    if (push) {
      try {
        var h = name === 'grow' ? '#' : '#' + name;
        if (window.history && history.replaceState) history.replaceState(null, '', h);
      } catch (err) { }
    }
  }

  tabs.forEach(function (b) {
    b.addEventListener('click', function () { showTab(b.getAttribute('data-tab'), true); });
  });

  var initial = (location.hash || '').replace('#', '');
  showTab(initial === 'cal' || initial === 'sites' ? initial : 'grow', false);
})();
