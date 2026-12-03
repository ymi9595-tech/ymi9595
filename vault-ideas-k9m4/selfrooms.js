/* ============================================================
   나만의 아이디어 창고 — 🪞 나를 알아가는 7개의 방
   · 7개의 방 × 5개의 질문, 질문마다 키워드 칩 + 자유 메모
   · 모든 기록은 이 브라우저의 localStorage['danbi.selfrooms.v1'] 에만 저장
   · 서버 전송·계정·개인정보 0건 (이름·연락처·주소를 묻지도 저장하지도 않습니다)
   ============================================================ */
(function () {
  'use strict';

  var KEY = 'danbi.selfrooms.v1';

  var ROOMS = [
    {
      id: '01', name: '나의 정체성', q: '나는 어떤 사람인가?',
      img: './assets/room-01.jpg',
      intro: '거울 앞에 서 보는 방이에요. 잘 꾸민 소개말이 아니라, 요즘의 나를 있는 그대로 적어 보세요.',
      qs: [
        { t: '요즘의 나를 한 문장으로 소개한다면?', k: ['다정한 사람', '단단한 사람', '호기심 많은 사람', '조용히 해내는 사람', '사람을 챙기는 사람', '아직 자라는 중'] },
        { t: '사람들이 나를 처음 만나면 자주 하는 말은?', k: ['차분해 보인다', '밝아 보인다', '부드러워 보인다', '믿음이 간다', '말수가 적어 보인다', '에너지가 좋다'] },
        { t: '내가 남에게는 잘 보이지 않는 나의 한 면은?', k: ['게으름', '예민함', '욕심', '서운함', '회피', '고집'] },
        { t: '아무도 보지 않을 때, 나는 무엇을 하는 사람인가?', k: ['창가에 앉아 멍때리기', '기록하기', '정리하기', '새로 배우기', '혼자 걷기', '마음 채우는 요리'] },
        { t: '내가 가장 나답다고 느끼는 순간은?', k: ['좋아하는 일에 몰두할 때', '누군가를 도울 때', '혼자 결정할 때', '처음 해보는 걸 해낼 때', '이야기를 나눌 때', '아무것도 안 해도 괜찮을 때'] }
      ]
    },
    {
      id: '02', name: '나의 감정', q: '나는 왜 이런 마음일까?',
      img: './assets/room-02.jpg',
      intro: '마음을 판정하지 않는 방이에요. 좋은 감정과 불편한 감정을 함께 두고 봅니다.',
      qs: [
        { t: '요즘 가장 자주 드는 마음은?', k: ['뿌듯함', '막막함', '설렘', '서운함', '피로', '고마움'] },
        { t: '화가 날 때 나는 어떻게 하는 편인가?', k: ['한참 말이 없다', '바로 말한다', '자리를 피한다', '혼자 정리한다', '글로 쓴다', '사람을 찾는다'] },
        { t: '슬플 때 나를 위로해 주는 것은?', k: ['따뜻한 물 한 잔', '조용한 음악', '한참 걷기', '잘 먹기', '푹 자기', '누군가의 한마디'] },
        { t: '요즘 마음이 무거워지는 이유는 무엇일까?', k: ['해야 할 일이 많아서', '사람 사이의 오해', '나에 대한 기대', '몸이 힘들어서', '앞이 잘 안 보여서', '나를 돌보지 못해서'] },
        { t: '기쁨을 오래 기억하려면 무엇을 해두고 싶나?', k: ['사진 남기기', '한 줄 쓰기', '말로 나누기', '작은 것 모으기', '선물하기', '그날을 충분히 즐기기'] }
      ]
    },
    {
      id: '03', name: '나의 강점', q: '내가 잘하는 것은 무엇인가?',
      img: './assets/room-03.jpg',
      intro: '겸손은 잠시 내려두는 방이에요. 남들이 부탁하는 일, 덜 힘들게 해내는 일을 그대로 적어 봅니다.',
      qs: [
        { t: '사람들이 나에게 자주 부탁하는 일은?', k: ['이야기 들어주기', '정리하기', '글쓰기', '꾸미기·디자인', '손으로 만들기', '사람 소개하기'] },
        { t: '힘들어도 끝까지 해내는 나만의 방식은?', k: ['작게 쪼개기', '순서 정하기', '마감을 만들기', '도움 청하기', '혼자 몰입하기', '끝난 모습 그려보기'] },
        { t: '남들보다 덜 힘들게 해내는 일은?', k: ['사람 마음 읽기', '새로운 것 배우기', '여러 일 동시에 하기', '계획 세우기', '버티기', '분위기 만들기'] },
        { t: '어색하지만, 사실 기분 좋은 칭찬은?', k: ['"믿음이 간다"', '"손이 좋다"', '"센스 있다"', '"든든하다"', '"따뜻하다"', '"일이 깔끔하다"'] },
        { t: '이 강점을 한 뼘 더 키우려면 무엇을 해볼 수 있나?', k: ['매일 10분 연습', '누군가에게 가르치기', '기록으로 남기기', '작게 판매하기', '함께 해보기', '쉬어가며 오래 하기'] }
      ]
    },
    {
      id: '04', name: '나의 가치', q: '내가 중요하게 생각하는 것은?',
      img: './assets/room-04.jpg',
      intro: '고른 것보다, 지키고 싶은 것을 적는 방이에요. 작은 약속 하나면 충분합니다.',
      qs: [
        { t: '내가 가장 참기 어려운 것은?', k: ['거짓말', '무례함', '대충함', '말 바꾸기', '남을 깎아내리기', '소중한 사람을 홀대함'] },
        { t: '돈이 넉넉해진다면 가장 먼저 바꾸고 싶은 것은?', k: ['사는 집', '일하는 방식', '가족과의 시간', '건강 관리', '배움', '주변 사람 돕기'] },
        { t: '시간을 쓸 때 아깝다고 느끼는 순간은?', k: ['의미 없는 모임', '미루기', '화해 못한 시간', 'SNS 훑기', '남과 비교하기', '몸 상하게 일하기'] },
        { t: '나를 움직이게 하는 말은?', k: ['"네가 있어 좋아"', '"해볼 만해"', '"천천히 해도 돼"', '"이건 네 몫이야"', '"두고 봐"', '"이미 잘하고 있어"'] },
        { t: '내가 지키고 싶은 작은 약속은?', k: ['하루 한 번 크게 웃기', '물 마시기', '일찍 자기', '좋아한다고 말하기', '돈 기록하기', '나만의 시간 지키기'] }
      ]
    },
    {
      id: '05', name: '관계 속의 나', q: '나는 관계에서 어떤 사람인가?',
      img: './assets/room-05.jpg',
      intro: '가까운 사람들 앞에서의 나를, 판단 없이 바라보는 방이에요.',
      qs: [
        { t: '가까운 사람에게 나는 어떤 편인가?', k: ['먼저 연락하는 편', '들어주는 편', '챙기는 편', '표현이 서툰 편', '혼자 있는 시간이 필요한 편', '오래 가는 편'] },
        { t: '마음이 상했을 때 관계를 어떻게 다루나?', k: ['바로 말한다', '시간을 두고 말한다', '넘어간다', '거리를 둔다', '글로 쓴다', '잊으려 한다'] },
        { t: '사람에게서 가장 고마움을 느끼는 순간은?', k: ['기억해 줄 때', '말없이 곁에 있을 때', '솔직하게 말해줄 때', '필요할 때 먼저 와줄 때', '나를 믿어줄 때', '웃게 해줄 때'] },
        { t: '관계에서 내가 자주 참는 것은?', k: ['서운함', '먼저 하지 않는 것', '부탁하지 못하는 것', '하고 싶은 말 삼키기', '시간 맞추기', '내 자리 양보하기'] },
        { t: '앞으로 더 해보고 싶은 관계의 모습은?', k: ['자주 안부 묻기', '더 솔직하게 말하기', '같이 무언가 하기', '부탁을 편하게 하기', '함께 쉬어가기', '오래오래 만나기'] }
      ]
    },
    {
      id: '06', name: '지나온 나', q: '내 경험은 나를 어떻게 만들었나?',
      img: './assets/room-06.jpg',
      intro: '스크랩북을 펼치는 방이에요. 잘한 일보다, 견뎌낸 시간을 먼저 적어 봅니다.',
      qs: [
        { t: '지금의 나를 만든 가장 큰 경험은?', k: ['힘들었던 시기', '낯선 시작', '배움', '일', '가족', '실패'] },
        { t: '그때 나를 견디게 한 방법은?', k: ['기록하기', '일하기', '누군가의 도움', '몸 쓰기', '시간에 맡기기', '억지로라도 웃기'] },
        { t: '그때로 돌아간다면 해주고 싶은 말은?', k: ['"잘하고 있어"', '"네 탓 아니야"', '"쉬어도 돼"', '"그래도 해낼 거야"', '"도움을 청해"', '"너는 충분해"'] },
        { t: '예전의 나에게 고맙고도 미안한 일은?', k: ['놓친 기회', '참기만 한 시간', '몸을 혹사한 일', '성실했던 하루', '시작한 일', '지켜온 사람'] },
        { t: '그 경험이 지금 내게 남긴 것은?', k: ['단단함', '다정함', '선을 긋는 힘', '감사함', '현실감', '포기하지 않는 힘'] }
      ]
    },
    {
      id: '07', name: '앞으로의 나', q: '나는 앞으로 어떻게 살아가고 싶은가?',
      img: './assets/room-07.jpg',
      intro: '해 뜨는 들판에 서는 방이에요. 거창한 계획보다, 내일 할 수 있는 한 걸음을 적어 봅니다.',
      qs: [
        { t: '3년 뒤의 하루를 상상하면 어떤 장면인가?', k: ['아침 일찍 일어나기', '내 작업실', '농장에서', '사람들과 웃고 있기', '조용히 혼자', '바다 근처'] },
        { t: '지금 그만두고 싶은 것은?', k: ['남과 비교하기', '완벽하려는 마음', '늘 미루기', '서두르는 일', '가기 싫은 자리', '마음에 안 드는 말'] },
        { t: '앞으로 꼭 해보고 싶은 일 하나는?', k: ['오래 여행하기', '책 완성하기', '가게·공간 꾸리기', '배움 하나 끝내기', '몸 만들기', '누군가 돕는 일'] },
        { t: '그 일을 막고 있다고 느끼는 것은?', k: ['시간', '돈', '두려움', '체력', '정리되지 않은 마음', '정보 부족'] },
        { t: '오늘부터 할 수 있는 작은 한 가지는?', k: ['10분 쓰기', '첫 걸음 한 번', '약속 하나 잡기', '목록 줄이기', '문의 한 번', '푹 쉬기'] }
      ]
    }
  ];

  var gridEl = document.getElementById('srGrid');
  var totalEl = document.getElementById('srTotal');
  var reviewBtn = document.getElementById('srReviewBtn');
  var resetBtn = document.getElementById('srResetBtn');
  var backEl = document.getElementById('srBack');
  var sheetBody = document.getElementById('srSheetBody');
  var sheetHead = document.getElementById('srSheetHead');
  var sheetFoot = document.getElementById('srSheetFoot');
  var rvBack = document.getElementById('srRvBack');
  var rvBody = document.getElementById('srRvBody');
  var rvCount = document.getElementById('srRvCount');
  var rvCopy = document.getElementById('srRvCopy');
  var rvReset = document.getElementById('srRvReset');
  var toastEl = document.getElementById('srToast');
  if (!gridEl || !backEl) return;

  /* ── 저장 ─────────────────────────────────────────────── */
  var state = { v: 1, r: {} };
  var canStore = true;

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var o = JSON.parse(raw);
      if (o && typeof o === 'object' && o.r && typeof o.r === 'object') {
        state = { v: 1, r: o.r };
      }
    } catch (e) {}
  }
  function save() {
    if (!canStore) return;
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 1, r: state.r }));
      flagSaved(true);
    } catch (e) {
      canStore = false;
      flagSaved(false);
      toast('이 브라우저에서는 저장이 막혀 있어요');
    }
  }
  function roomData(id) {
    if (!state.r[id]) state.r[id] = { p: {}, m: {} };
    if (!state.r[id].p || typeof state.r[id].p !== 'object') state.r[id].p = {};
    if (!state.r[id].m || typeof state.r[id].m !== 'object') state.r[id].m = {};
    return state.r[id];
  }
  function picks(id, i) {
    var d = roomData(id);
    var a = d.p[i];
    return Object.prototype.toString.call(a) === '[object Array]' ? a : [];
  }
  function memo(id, i) {
    var d = roomData(id);
    return typeof d.m[i] === 'string' ? d.m[i] : '';
  }
  function answeredCount(id) {
    var n = 0;
    for (var i = 0; i < 5; i++) {
      if (picks(id, i).length || memo(id, i).trim()) n++;
    }
    return n;
  }
  function totalAnswered() {
    var n = 0;
    for (var r = 0; r < ROOMS.length; r++) n += answeredCount(ROOMS[r].id);
    return n;
  }

  /* ── 작은 알림 ────────────────────────────────────────── */
  var toastTimer = null;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 1900);
  }
  var savedTimer = null;
  function flagSaved(ok) {
    var el = document.getElementById('srSave');
    if (!el) return;
    var tx = el.querySelector('.tx');
    if (tx) tx.textContent = ok ? '이 브라우저에 자동 저장' : '저장이 막힌 브라우저예요';
    el.classList.remove('on');
    /* 잠깐 초록 점으로 저장 순간을 알려 줍니다. */
    el.classList.add('on');
    clearTimeout(savedTimer);
    savedTimer = setTimeout(function () { el.classList.remove('on'); }, 1400);
  }

  /* ── 방 카드 ──────────────────────────────────────────── */
  function buildGrid() {
    var frag = document.createDocumentFragment();
    ROOMS.forEach(function (room, idx) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sr-card';
      b.setAttribute('data-room', room.id);
      b.setAttribute('aria-label', room.id + '. ' + room.name + ' — ' + room.q + ' 열기');
      b.innerHTML =
        '<span class="sr-thumb"><img alt="" loading="lazy" decoding="async" width="840" height="840"></span>' +
        '<span class="sr-meta">' +
          '<span class="sr-name"><span class="n">' + room.id + '.</span>' + room.name + '</span>' +
          '<span class="sr-q">' + room.q + '</span>' +
          '<span class="sr-pill" data-pill="' + room.id + '"><i class="d"></i><span class="pt">0/5 기록됨</span></span>' +
        '</span>';
      b.addEventListener('click', function () { openRoom(idx); });
      frag.appendChild(b);
    });
    gridEl.appendChild(frag);
    paintProgress();
  }

  /* 이미지는 이 탭을 처음 열 때 한 번만 받아 옵니다(첫 화면 가볍게). */
  var imagesLoaded = false;
  function loadImages() {
    if (imagesLoaded) return;
    imagesLoaded = true;
    Array.prototype.forEach.call(gridEl.querySelectorAll('.sr-card'), function (card, i) {
      var img = card.querySelector('img');
      if (img && ROOMS[i]) {
        img.src = ROOMS[i].img;
        img.alt = ROOMS[i].name + ' — ' + ROOMS[i].q + ' (감성 일러스트)';
      }
    });
  }

  function paintProgress() {
    var total = 0;
    ROOMS.forEach(function (room) {
      var n = answeredCount(room.id);
      total += n;
      var pill = gridEl.querySelector('[data-pill="' + room.id + '"]');
      if (!pill) return;
      pill.querySelector('.pt').textContent = n + '/5 기록됨';
      pill.classList.toggle('has', n > 0 && n < 5);
      pill.classList.toggle('full', n === 5);
    });
    if (totalEl) totalEl.textContent = String(total);
  }

  /* ── 방 시트 ──────────────────────────────────────────── */
  var currentIdx = -1;
  var lastFocus = null;
  var memoTimers = {};

  function openRoom(idx) {
    currentIdx = idx;
    var room = ROOMS[idx];
    if (backEl.dataset.open !== '1') lastFocus = document.activeElement;
    loadImages();

    sheetHead.innerHTML =
      '<span class="th"><img alt="" src="' + room.img + '"></span>' +
      '<div class="tx">' +
        '<span class="step">ROOM ' + room.id + ' / 07</span>' +
        '<h3>' + room.id + '. ' + room.name + '</h3>' +
        '<p>' + room.q + '</p>' +
      '</div>' +
      '<button class="sr-x" type="button" id="srX" aria-label="닫기">✕</button>';

    var html = '<p class="sr-intro">' + room.intro + ' 칩을 눌러 고르고, 생각나는 만큼만 적어 주세요. <b>비워 두어도 괜찮습니다.</b></p>';

    room.qs.forEach(function (q, i) {
      var sel = picks(room.id, i);
      html += '<div class="sr-qb" data-q="' + i + '">' +
        '<div class="sr-qb-head">' +
          '<span class="sr-qb-num">Q' + (i + 1) + '</span>' +
          '<div class="sr-qb-tx"><p>' + q.t + '</p></div>' +
          '<button class="sr-clear" type="button" data-clear="' + i + '">비우기</button>' +
        '</div>' +
        '<div class="sr-chips" role="group" aria-label="Q' + (i + 1) + ' 키워드 고르기">';
      q.k.forEach(function (kw) {
        var on = sel.indexOf(kw) >= 0;
        html += '<button class="sr-chip" type="button" data-i="' + i + '" data-kw="' + kw.replace(/"/g, '&quot;') + '" aria-pressed="' + (on ? 'true' : 'false') + '">' + kw + '</button>';
      });
      html += '</div>' +
        '<textarea class="sr-text" data-memo="' + i + '" rows="2" maxlength="600" ' +
          'placeholder="여기에 자유롭게 적어 주세요. (예: 요즘은 이런 것에 마음이 간다)" ' +
          'aria-label="Q' + (i + 1) + ' 메모">' + escapeHtml(memo(room.id, i)) + '</textarea>' +
        '</div>';
    });

    sheetBody.innerHTML = html;
    sheetBody.scrollTop = 0;

    sheetFoot.innerHTML =
      '<span class="sr-save" id="srSave"><i class="dot"></i><span class="tx">이 브라우저에 자동 저장</span></span>' +
      '<button class="sr-nav" type="button" id="srPrev"' + (idx === 0 ? ' disabled' : '') + '>← 이전 방</button>' +
      '<button class="sr-nav" type="button" id="srNext"' + (idx === ROOMS.length - 1 ? ' disabled' : '') + '>' + (idx === ROOMS.length - 1 ? '마지막 방' : '다음 방 →') + '</button>';

    bindSheet(room);
    showOverlay(backEl, true);
    var x = document.getElementById('srX');
    if (x) x.focus();
  }

  function bindSheet(room) {
    var x = document.getElementById('srX');
    if (x) x.addEventListener('click', closeRoom);
    var prev = document.getElementById('srPrev');
    var next = document.getElementById('srNext');
    if (prev) prev.addEventListener('click', function () { if (currentIdx > 0) openRoom(currentIdx - 1); });
    if (next) next.addEventListener('click', function () { if (currentIdx < ROOMS.length - 1) openRoom(currentIdx + 1); });

    sheetBody.querySelectorAll('.sr-chip').forEach(function (chip) {
      chip.addEventListener('click', function () {
        var i = chip.getAttribute('data-i');
        var kw = chip.getAttribute('data-kw');
        var d = roomData(room.id);
        var arr = picks(room.id, i).slice();
        var at = arr.indexOf(kw);
        if (at >= 0) arr.splice(at, 1); else arr.push(kw);
        d.p[i] = arr;
        chip.setAttribute('aria-pressed', at >= 0 ? 'false' : 'true');
        save();
        paintProgress();
      });
    });

    sheetBody.querySelectorAll('.sr-text').forEach(function (ta) {
      ta.addEventListener('input', function () {
        var i = ta.getAttribute('data-memo');
        var d = roomData(room.id);
        d.m[i] = ta.value;
        clearTimeout(memoTimers[i]);
        memoTimers[i] = setTimeout(function () { save(); paintProgress(); }, 320);
      });
      ta.addEventListener('blur', function () { save(); paintProgress(); });
    });

    sheetBody.querySelectorAll('.sr-clear').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var i = btn.getAttribute('data-clear');
        if (!picks(room.id, i).length && !memo(room.id, i).trim()) return;
        if (!window.confirm('Q' + (Number(i) + 1) + '에 적은 내용을 지울까요?')) return;
        var d = roomData(room.id);
        delete d.p[i];
        delete d.m[i];
        save();
        openRoom(currentIdx); /* 같은 방을 다시 그립니다. */
      });
    });
  }

  function closeRoom() {
    hideOverlay(backEl);
    currentIdx = -1;
    paintProgress();
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  /* ── 모아보기 ─────────────────────────────────────────── */
  function answerLines(room) {
    var out = [];
    room.qs.forEach(function (q, i) {
      var sel = picks(room.id, i);
      var mem = memo(room.id, i).trim();
      if (!sel.length && !mem) return;
      out.push({ q: q.t, k: sel, a: mem });
    });
    return out;
  }

  function buildCopyText() {
    var now = new Date();
    var stamp = now.getFullYear() + '.' + pad(now.getMonth() + 1) + '.' + pad(now.getDate());
    var lines = [];
    lines.push('🪞 나를 알아가는 7개의 방 — 내 기록 (' + stamp + ')');
    lines.push('');
    lines.push('아래는 내가 직접 적어 둔 자기 탐색 기록입니다.');
    lines.push('이 내용을 바탕으로 나를 더 깊이 이해하고, 앞으로 나에게 맞는 이야기를 해 주세요.');
    var any = false;
    ROOMS.forEach(function (room) {
      var rows = answerLines(room);
      if (!rows.length) return;
      any = true;
      lines.push('');
      lines.push('── ' + room.id + '. ' + room.name + ' ── ' + room.q);
      rows.forEach(function (row, n) {
        lines.push((n + 1) + '. ' + row.q);
        if (row.k.length) lines.push('   · 고른 말: ' + row.k.join(', '));
        if (row.a) lines.push('   · 메모: ' + row.a.replace(/\n/g, '\n     '));
      });
    });
    return any ? lines.join('\n') : '';
  }

  function openReview() {
    var total = totalAnswered();
    rvCount.textContent = total + '/35 질문 기록';
    var html = '';
    var empty = [];
    ROOMS.forEach(function (room) {
      var rows = answerLines(room);
      if (!rows.length) { empty.push(room.id + '. ' + room.name); return; }
      html += '<div class="sr-rv-room"><h4><span>' + room.id + '.</span>' + room.name + ' <em>' + room.q + '</em></h4>';
      rows.forEach(function (row) {
        html += '<div class="sr-rv-q"><p class="q">' + row.q + '</p>';
        if (row.k.length) {
          html += '<p>' + row.k.map(function (k) { return '<span class="k">' + escapeHtml(k) + '</span>'; }).join('') + '</p>';
        }
        if (row.a) html += '<p class="a">' + escapeHtml(row.a) + '</p>';
        html += '</div>';
      });
      html += '</div>';
    });
    if (!total) {
      html = '<p class="sr-intro">아직 적은 답변이 없어요. 방 카드를 눌러 한 질문씩 천천히 적어 보세요.</p>';
    } else if (empty.length) {
      html += '<p class="sr-intro sr-rv-all">아직 비어 있는 방 · ' + empty.join(' · ') + '</p>';
    }
    rvBody.innerHTML = html;
    rvBody.scrollTop = 0;
    lastFocus = document.activeElement;
    showOverlay(rvBack, true);
  }

  function closeReview() {
    hideOverlay(rvBack);
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }

  function copyAll() {
    var text = buildCopyText();
    if (!text) { toast('아직 적은 답변이 없어요'); return; }
    function done() { toast('복사했어요 · AI 비서에게 붙여넣어 보세요'); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      if (ok) done(); else toast('복사가 막혀 있어요. 길게 눌러 직접 복사해 주세요');
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
  }

  function resetAll() {
    if (!window.confirm('7개 방에 적은 내용을 모두 지울까요?\n지운 내용은 되돌릴 수 없어요.')) return;
    state = { v: 1, r: {} };
    try { localStorage.removeItem(KEY); } catch (e) {}
    paintProgress();
    if (!rvBack.hidden) openReview();
    toast('기록을 모두 지웠어요');
  }

  /* ── 겹쳐 띄우기 · 닫기 ───────────────────────────────── */
  var openCount = 0;
  function showOverlay(el) {
    if (!el) return;
    if (el.dataset.open === '1') return; /* 이미 열려 있으면 그대로 */
    el.dataset.open = '1';
    el.hidden = false;
    /* 다음 프레임에 켜야 opacity 전환이 보입니다. */
    requestAnimationFrame(function () { el.classList.add('on'); });
    openCount++;
    document.body.style.overflow = 'hidden';
  }
  function hideOverlay(el) {
    if (!el || el.dataset.open !== '1') return;
    delete el.dataset.open;
    el.classList.remove('on');
    setTimeout(function () {
      if (el.dataset.open !== '1') el.hidden = true;
    }, 180);
    openCount = Math.max(0, openCount - 1);
    if (!openCount) document.body.style.overflow = '';
  }

  [backEl, rvBack].forEach(function (el) {
    if (!el) return;
    el.addEventListener('click', function (e) {
      if (e.target === el) {
        if (el === backEl) closeRoom(); else closeReview();
      }
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (rvBack && !rvBack.hidden) closeReview();
    else if (backEl && !backEl.hidden) closeRoom();
  });

  /* ── 도구 ─────────────────────────────────────────────── */
  if (reviewBtn) reviewBtn.addEventListener('click', openReview);
  if (resetBtn) resetBtn.addEventListener('click', resetAll);
  if (rvCopy) rvCopy.addEventListener('click', copyAll);
  if (rvReset) rvReset.addEventListener('click', resetAll);
  var rvX = document.getElementById('srRvX');
  if (rvX) rvX.addEventListener('click', closeReview);

  function pad(n) { return n < 10 ? '0' + n : String(n); }
  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  /* ── 시작 ─────────────────────────────────────────────── */
  load();
  buildGrid();

  /* 이 탭이 처음부터 보이는 경우(주소로 바로 열기 등)에도 이미지를 받아 둡니다. */
  var viewEl = document.getElementById('selfroomsView');
  if (viewEl && !viewEl.hidden) loadImages();

  window.__selfroomsShown = function () {
    loadImages();
    paintProgress();
  };
  window.__selfroomsReset = resetAll;
})();
