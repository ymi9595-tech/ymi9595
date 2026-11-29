/* ==========================================================================
   WORLD PLAYGROUND — 5 · Culture quiz & memory game
   ========================================================================== */
(function () {
  'use strict';

  var PLACES = window.WPArtIcons.PLACES;

  var QUESTIONS = [
    {
      place: 'KR',
      q: { en: 'You are handed a gift in Korea. How do you take it?', ko: '한국에서 선물을 받을 때 어떻게 받을까요?' },
      o: [
        { en: 'With one hand', ko: '한 손으로' },
        { en: 'With both hands', ko: '두 손으로' },
        { en: 'With the left hand only', ko: '왼손으로만' },
        { en: 'Above your head', ko: '머리 위로' }
      ],
      a: 1,
      why: {
        en: 'Both hands show respect — and the giver often holds it with two hands as well. The same goes for pouring someone a drink.',
        ko: '두 손으로 받는 것이 예의예요. 주는 사람도 두 손으로 건네는 경우가 많고, 술을 따를 때도 같습니다.'
      }
    },
    {
      place: 'JP',
      q: { en: 'In Japan, loudly slurping your ramen at the counter is…', ko: '일본 라멘집에서 후루룩 소리를 내는 것은…' },
      o: [
        { en: 'Rude — never do it', ko: '실례 — 절대 하지 않아요' },
        { en: 'A sign you are enjoying it', ko: '맛있게 먹고 있다는 표시' },
        { en: 'Only allowed for children', ko: '아이들만 하는 것' },
        { en: 'Against the shop rules', ko: '가게 규칙에 어긋나는 것' }
      ],
      a: 1,
      why: {
        en: 'Slurping cools the noodle and is read as enjoyment. Quietly leaving noodles uneaten says less than an empty bowl.',
        ko: '소리를 내면 면이 식고, 맛있게 먹는다는 뜻으로 읽힙니다. 조용히 남기는 것보다 빈 그릇이 더 좋은 인사예요.'
      }
    },
    {
      place: 'SG',
      q: { en: 'How do you order coffee in a Singapore kopitiam?', ko: '싱가포르 코피티암에서 커피는 어떻게 주문할까요?' },
      o: [
        { en: '“Kopi, please”', ko: '“코피 주세요”' },
        { en: '“Café au lait”', ko: '“카페오레”' },
        { en: '“Americano, no ice”', ko: '“아메리카노, 얼음 빼고”' },
        { en: '“One espresso”', ko: '“에스프레소 하나”' }
      ],
      a: 0,
      why: {
        en: 'Kopi is coffee with condensed milk; kopi-o is black with sugar, kopi-c uses evaporated milk. One word carries the whole order.',
        ko: '코피는 연유를 넣은 커피, 코피오는 설탕 넣은 검은 커피, 코피시는 무가당 연유 커피예요. 한 단어에 주문이 다 담깁니다.'
      }
    },
    {
      place: 'TW',
      q: { en: 'Bubble tea first appeared in which Taiwanese city?', ko: '버블티가 처음 생긴 대만 도시는?' },
      o: [
        { en: 'Taipei', ko: '타이베이' },
        { en: 'Taichung', ko: '타이중' },
        { en: 'Tainan', ko: '타이난' },
        { en: 'Kaohsiung', ko: '가오슝' }
      ],
      a: 1,
      why: {
        en: 'A tea shop in Taichung is credited with adding tapioca pearls in the 1980s. Two shops still argue about who was first.',
        ko: '1980년대 타이중의 한 찻집이 타피오카 펄을 넣기 시작한 것으로 알려져 있어요. 어느 집이 먼저인지는 아직도 두 가게가 다툽니다.'
      }
    },
    {
      place: 'VN',
      q: { en: 'What is a nón lá?', ko: '논라는 무엇일까요?' },
      o: [
        { en: 'A conical palm-leaf hat', ko: '야자잎으로 만든 삿갓 모자' },
        { en: 'A noodle soup', ko: '국수 요리' },
        { en: 'A coffee filter', ko: '커피 여과기' },
        { en: 'A wooden boat', ko: '나무 배' }
      ],
      a: 0,
      why: {
        en: 'Nón lá means “leaf hat”: palm leaves over a bamboo frame, worn in the rice fields and on bicycles alike.',
        ko: '논라는 ‘잎 모자’라는 뜻이에요. 대나무 틀에 야자잎을 올린 것으로, 논에서도 자전거 위에서도 씁니다.'
      }
    },
    {
      place: 'IN',
      q: { en: 'In many Indian homes, which hand do you eat with?', ko: '인도 가정에서는 어느 손으로 식사할까요?' },
      o: [
        { en: 'The left hand', ko: '왼손' },
        { en: 'Both hands', ko: '양손' },
        { en: 'The right hand', ko: '오른손' },
        { en: 'Chopsticks, not hands', ko: '손이 아니라 젓가락' }
      ],
      a: 2,
      why: {
        en: 'The right hand is the clean hand for eating and giving; the left is kept for washing. Roti is torn with the right hand only.',
        ko: '오른손은 먹고 건네는 손, 왼손은 씻는 손이에요. 로티도 오른손으로만 찢습니다.'
      }
    },
    {
      place: 'MA',
      q: { en: 'Moroccan mint tea is poured from high above the glass because…', ko: '모로코 민트차를 높이에서 붓는 까닭은…' },
      o: [
        { en: 'It cools the tea quickly', ko: '차를 빨리 식히려고' },
        { en: 'It aerates the tea and makes a foam', ko: '공기를 섞어 거품을 내려고' },
        { en: 'It is only done at weddings', ko: '결혼식에서만 하는 것' },
        { en: 'It shows the pot is full', ko: '주전자가 가득 찼다는 표시' }
      ],
      a: 1,
      why: {
        en: 'Pouring from a height oxygenates the tea and builds the crown of foam — and it is how a host shows they are glad you came.',
        ko: '높이에서 부으면 차에 공기가 섞여 거품이 생겨요. 손님을 반갑게 맞는다는 인사이기도 합니다.'
      }
    },
    {
      place: 'GB-SCT',
      q: { en: 'Which flower is a national symbol of Scotland?', ko: '스코틀랜드를 상징하는 꽃은?' },
      o: [
        { en: 'Rose', ko: '장미' },
        { en: 'Shamrock', ko: '클로버' },
        { en: 'Thistle', ko: '엉겅퀴' },
        { en: 'Daffodil', ko: '수선화' }
      ],
      a: 2,
      why: {
        en: 'The thistle is said to have stopped a night raid — a barefoot invader stepped on it and cried out. It appears on the pound coin.',
        ko: '엉겅퀴가 밤의 습격을 막았다는 이야기가 있어요. 맨발의 침입자가 밟고 소리쳤다는 것이죠. 영국 1파운드 동전에도 새겨져 있습니다.'
      }
    },
    {
      place: 'MX',
      q: { en: 'Día de los Muertos is…', ko: '죽은 자의 날은…' },
      o: [
        { en: 'A Halloween costume night', ko: '핼러윈 코스튬의 밤' },
        { en: 'A harvest festival', ko: '수확 축제' },
        { en: 'A day to remember the dead with altars and food', ko: '제단과 음식으로 고인을 기억하는 날' },
        { en: 'A national sports day', ko: '국가 체육의 날' }
      ],
      a: 2,
      why: {
        en: 'Families build ofrendas with photographs, marigolds and the food the person loved. It is a welcome home, not a horror night.',
        ko: '가족이 사진과 메리골드, 고인이 좋아하던 음식으로 오프렌다를 차려요. 무서운 밤이 아니라 집으로 맞이하는 날입니다.'
      }
    },
    {
      place: 'FR',
      q: { en: 'In a French café, ordering “un café” usually gets you…', ko: '프랑스 카페에서 “앙 카페”를 주문하면 보통 나오는 것은…' },
      o: [
        { en: 'A latte', ko: '라테' },
        { en: 'A filter coffee', ko: '필터 커피' },
        { en: 'An espresso', ko: '에스프레소' },
        { en: 'Hot chocolate', ko: '핫초코' }
      ],
      a: 2,
      why: {
        en: '“Un café” is a short espresso. Ask for “un café allongé” for a longer one, or “un crème” for coffee with milk.',
        ko: '“앙 카페”는 짧은 에스프레소예요. 길게 마시려면 “앙 카페 알롱제”, 우유를 넣으려면 “앙 크렘”이라고 합니다.'
      }
    }
  ];

  var PAIRS = PLACES.filter(function (p) {
    return ['KR', 'JP', 'SG', 'TW', 'VN', 'FR', 'IN', 'MX'].indexOf(p.code) !== -1;
  });

  var quiz = { i: 0, score: 0, picked: -1, done: false };
  var mem = { deck: [], open: [], moves: 0, matched: 0, start: 0, timer: null, done: false };
  var mode = 'quiz';

  function box() { return WP.q('#quizBox'); }

  function placeOf(code) {
    return PLACES.filter(function (p) { return p.code === code; })[0] || PLACES[0];
  }

  /* ---------------------------------------------------------------- quiz */
  function renderQuiz() {
    var b = box();
    if (quiz.done) { renderQuizResult(); return; }
    var q = QUESTIONS[quiz.i];
    var p = placeOf(q.place);
    var opts = q.o.map(function (o, i) {
      var cls = 'q-opt';
      if (quiz.picked >= 0) {
        if (i === q.a) cls += ' is-right';
        else if (i === quiz.picked) cls += ' is-wrong';
      }
      return '<button class="' + cls + '" type="button" data-i="' + i + '"' + (quiz.picked >= 0 ? ' disabled' : '') + '>' +
        '<span class="q-key">' + 'ABCD'[i] + '</span><span>' + WP.esc(WP.tx(o)) + '</span></button>';
    }).join('');

    b.innerHTML = '<div class="q-card">' +
      '<div class="q-top"><span class="q-count">' + (quiz.i + 1) + ' / ' + QUESTIONS.length + '</span>' +
      '<div class="q-progress"><i style="width:' + Math.round(((quiz.i + (quiz.picked >= 0 ? 1 : 0)) / QUESTIONS.length) * 100) + '%"></i></div>' +
      '<span class="q-count">' + quiz.score + ' ✓</span></div>' +
      '<span class="q-country" style="color:' + p.accent + ';background:' + p.soft + '">' + WP.esc(WP.tx(p.name)) + '</span>' +
      '<p class="q-text">' + WP.esc(WP.tx(q.q)) + '</p>' +
      '<div class="q-opts">' + opts + '</div>' +
      (quiz.picked >= 0 ? '<p class="q-explain">' + WP.esc(WP.tx(q.why)) + '</p>' +
        '<div class="q-next"><button class="btn primary" id="qNext" type="button">' +
        (quiz.i === QUESTIONS.length - 1 ? (WP.lang === 'ko' ? '결과 보기' : 'See my result') : (WP.lang === 'ko' ? '다음 문제' : 'Next question')) +
        '</button></div>' : '') +
      '</div>';

    WP.qa('.q-opt', b).forEach(function (el) {
      el.addEventListener('click', function () {
        if (quiz.picked >= 0) return;
        var i = parseInt(el.getAttribute('data-i'), 10);
        quiz.picked = i;
        if (i === q.a) quiz.score++;
        renderQuiz();
      });
    });
    var next = WP.q('#qNext');
    if (next) next.addEventListener('click', function () {
      if (quiz.i === QUESTIONS.length - 1) { quiz.done = true; renderQuiz(); return; }
      quiz.i++; quiz.picked = -1; renderQuiz();
    });
  }

  function quizTitle(score) {
    if (score >= 10) return { en: 'World citizen', ko: '세계 시민' };
    if (score >= 7) return { en: 'Seasoned traveller', ko: '능숙한 여행자' };
    if (score >= 4) return { en: 'Curious visitor', ko: '호기심 많은 방문자' };
    return { en: 'Just landed', ko: '막 도착한 여행자' };
  }

  function renderQuizResult() {
    var b = box();
    var t = quizTitle(quiz.score);
    b.innerHTML = '<div class="q-card"><div class="res">' +
      '<div class="res-badge">' + quiz.score + '/10</div>' +
      '<h3>' + WP.esc(WP.tx(t)) + '</h3>' +
      '<p>' + (WP.lang === 'ko'
        ? '열 문제 중 ' + quiz.score + '문제를 맞혔어요. 틀린 문제의 해설을 다시 읽으면 다음엔 더 쉬워요.'
        : 'You answered ' + quiz.score + ' of 10. Read back the ones you missed — they are the ones that stay.') + '</p>' +
      '<div class="actions">' +
      '<button class="btn primary" id="qSave" type="button">' + WP.esc(WP.tx({ en: 'Save my card', ko: '카드 저장' })) + '</button>' +
      '<button class="btn" id="qAgain" type="button">' + WP.esc(WP.tx({ en: 'Play again', ko: '다시 풀기' })) + '</button>' +
      '</div></div></div>';
    WP.q('#qAgain').addEventListener('click', function () {
      quiz = { i: 0, score: 0, picked: -1, done: false };
      renderQuiz();
    });
    WP.q('#qSave').addEventListener('click', function () { saveResult('quiz'); });
  }

  /* -------------------------------------------------------------- memory */
  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function buildDeck() {
    var deck = [];
    PAIRS.forEach(function (p, i) {
      deck.push({ pair: i, side: 'c', code: p.code, text: WP.tx(p.name) });
      deck.push({ pair: i, side: 'l', code: p.code, text: WP.tx(p.landmark) });
    });
    return shuffle(deck);
  }

  function stopTimer() { if (mem.timer) { clearInterval(mem.timer); mem.timer = null; } }

  function timeText() {
    if (!mem.start) return '0:00';
    var s = Math.floor((Date.now() - mem.start) / 1000);
    return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
  }

  function renderMemory() {
    var b = box();
    if (!mem.deck.length) { mem.deck = buildDeck(); mem.open = []; mem.moves = 0; mem.matched = 0; mem.done = false; mem.start = 0; }

    var head = '<div class="mem-head">' +
      '<b>' + (WP.lang === 'ko' ? '여덟 나라를 짝지어 보세요' : 'Pair each country with its landmark') + '</b>' +
      '<span>· ' + (WP.lang === 'ko' ? '움직임' : 'moves') + ' <b id="memMoves">' + mem.moves + '</b></span>' +
      '<span>· <b id="memTime">' + timeText() + '</b></span>' +
      '<span>· <b id="memMatched">' + mem.matched + '</b>/' + PAIRS.length + '</span></div>';

    var cards = mem.deck.map(function (c, i) {
      var isOpen = mem.open.indexOf(i) !== -1 || c.matched;
      return '<button class="mem-card' + (isOpen ? ' is-flip' : '') + (c.matched ? ' is-done' : '') + '" type="button" data-i="' + i + '">' +
        '<span class="mem-inner"><span class="mem-face mem-back">?</span>' +
        '<span class="mem-face mem-front">' +
        '<small>' + (c.side === 'c' ? (WP.lang === 'ko' ? '나라' : 'country') : (WP.lang === 'ko' ? '랜드마크' : 'landmark')) + '</small>' +
        '<span class="mem-glyph">' + (c.side === 'c' ? WP.esc(c.code.replace('GB-SCT', 'SCT')) : '✦') + '</span>' +
        '<b>' + WP.esc(c.text) + '</b></span></span></button>';
    }).join('');

    b.innerHTML = '<div class="q-card">' + head + '<div class="mem-grid">' + cards + '</div>' +
      (mem.done ? '' : '<div class="actions" style="margin-top:16px"><button class="btn ghost" id="memReset" type="button">' +
        WP.esc(WP.tx({ en: 'Shuffle again', ko: '다시 섞기' })) + '</button></div>') + '</div>';

    WP.qa('.mem-card', b).forEach(function (el) {
      el.addEventListener('click', function () {
        var i = parseInt(el.getAttribute('data-i'), 10);
        flip(i);
      });
    });
    var rb = WP.q('#memReset');
    if (rb) rb.addEventListener('click', function () {
      stopTimer(); mem.deck = []; renderMemory();
    });
  }

  var lock = false;

  function flip(i) {
    if (lock || mem.done) return;
    var c = mem.deck[i];
    if (c.matched || mem.open.indexOf(i) !== -1) return;
    if (!mem.start) {
      mem.start = Date.now();
      stopTimer();
      mem.timer = setInterval(function () {
        var t = WP.q('#memTime');
        if (t) t.textContent = timeText();
      }, 1000);
    }
    mem.open.push(i);
    var el = WP.q('.mem-card[data-i="' + i + '"]');
    if (el) el.classList.add('is-flip');

    if (mem.open.length === 2) {
      mem.moves++;
      var a = mem.deck[mem.open[0]], b = mem.deck[mem.open[1]];
      var mm = WP.q('#memMoves');
      if (mm) mm.textContent = mem.moves;
      lock = true;
      if (a.pair === b.pair && a.side !== b.side) {
        a.matched = b.matched = true;
        mem.matched++;
        var mEl = WP.q('#memMatched');
        if (mEl) mEl.textContent = mem.matched;
        setTimeout(function () {
          WP.qa('.mem-card').forEach(function (n) {
            var k = parseInt(n.getAttribute('data-i'), 10);
            if (mem.deck[k].matched) n.classList.add('is-done', 'is-flip');
          });
          mem.open = [];
          lock = false;
          if (mem.matched === PAIRS.length) {
            mem.done = true;
            stopTimer();
            setTimeout(renderMemoryResult, 620);
          }
        }, 420);
      } else {
        setTimeout(function () {
          mem.open.forEach(function (k) {
            var n = WP.q('.mem-card[data-i="' + k + '"]');
            if (n) n.classList.remove('is-flip');
          });
          mem.open = [];
          lock = false;
        }, 760);
      }
    }
  }

  function renderMemoryResult() {
    var secs = Math.floor((Date.now() - mem.start) / 1000);
    var secText = Math.floor(secs / 60) + ':' + ('0' + (secs % 60)).slice(-2);
    var b = box();
    b.innerHTML = '<div class="q-card"><div class="res">' +
      '<div class="res-badge" style="background:linear-gradient(150deg,#7FE0C0,#2EC4B6)">' + mem.moves + '</div>' +
      '<h3>' + WP.esc(WP.tx({ en: 'All eight paired', ko: '여덟 쌍을 모두 맞췄어요' })) + '</h3>' +
      '<p>' + (WP.lang === 'ko'
        ? mem.moves + '번 만에, ' + secText + ' 만에 끝냈어요. 기억은 이렇게 놀면서 늘어납니다.'
        : 'Finished in ' + mem.moves + ' moves and ' + secText + '. That is how a map sticks.') + '</p>' +
      '<div class="res-stats">' +
      '<div class="res-stat"><b>' + mem.moves + '</b><span>' + (WP.lang === 'ko' ? '움직임' : 'moves') + '</span></div>' +
      '<div class="res-stat"><b>' + secText + '</b><span>' + (WP.lang === 'ko' ? '시간' : 'time') + '</span></div>' +
      '</div>' +
      '<div class="actions">' +
      '<button class="btn primary" id="mSave" type="button">' + WP.esc(WP.tx({ en: 'Save my card', ko: '카드 저장' })) + '</button>' +
      '<button class="btn" id="mAgain" type="button">' + WP.esc(WP.tx({ en: 'Play again', ko: '다시 하기' })) + '</button>' +
      '</div></div></div>';
    WP.q('#mAgain').addEventListener('click', function () {
      stopTimer(); mem = { deck: [], open: [], moves: 0, matched: 0, start: 0, timer: null, done: false };
      renderMemory();
    });
    WP.q('#mSave').addEventListener('click', function () { saveResult('memory', { moves: mem.moves, time: secText }); });
  }

  /* --------------------------------------------------------------- card */
  var lastResult = null;

  async function saveResult(kind, extra) {
    await (document.fonts ? document.fonts.ready : Promise.resolve());
    var W = 1080, H = 1350;
    var cv = WP.canvas(W, H);
    var ctx = cv.getContext('2d');
    WP.paper(ctx, W, H, { top: '#FFFDF8', bottom: '#F3EEFF' });

    var title, sub, stats;
    if (kind === 'quiz') {
      var t = quizTitle(quiz.score);
      title = WP.tx(t);
      sub = WP.lang === 'ko' ? '세계 문화 퀴즈' : 'World culture quiz';
      stats = [[quiz.score + '/10', WP.lang === 'ko' ? '정답' : 'correct']];
    } else {
      title = WP.tx({ en: 'All eight paired', ko: '여덟 쌍을 모두 맞췄어요' });
      sub = WP.lang === 'ko' ? '기억 게임' : 'Memory game';
      stats = [[(extra && extra.moves) || mem.moves, WP.lang === 'ko' ? '움직임' : 'moves'],
               [(extra && extra.time) || timeText(), WP.lang === 'ko' ? '시간' : 'time']];
    }

    /* rings */
    ctx.save();
    ctx.globalAlpha = 0.5;
    for (var i = 0; i < 5; i++) {
      ctx.strokeStyle = ['#FFB59B', '#B9A0E8', '#7BE0C0', '#FFC93C', '#7FC8F8'][i];
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(W / 2, 560, 330 + i * 26, 0.15 * i, Math.PI * (0.9 + 0.2 * i));
      ctx.stroke();
    }
    ctx.restore();

    WP.text(ctx, 'W O R L D   P L A Y G R O U N D', W / 2, 96, { size: 14, weight: 800, align: 'center', color: '#B0836F', letter: 1.2 });
    WP.text(ctx, sub, W / 2, 176, { size: 22, weight: 600, align: 'center', color: '#8E7A8B' });

    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.shadowColor = 'rgba(140,110,140,.25)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 16;
    ctx.beginPath(); ctx.arc(W / 2, 560, 190, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    WP.text(ctx, String(stats[0][0]), W / 2, 600, { size: 118, weight: 800, align: 'center', color: '#3E3346' });
    WP.text(ctx, stats[0][1].toUpperCase(), W / 2, 650, { size: 16, weight: 700, align: 'center', color: '#B09AA4', letter: 3 });

    WP.text(ctx, title, W / 2, 900, { size: 64, weight: 800, align: 'center', color: '#3E3346' });

    if (stats.length > 1) {
      WP.text(ctx, stats[1][0] + '  ' + stats[1][1], W / 2, 966, { size: 26, weight: 600, align: 'center', color: '#8E7A8B' });
    }

    var line = WP.lang === 'ko'
      ? '여덟 나라의 옷과 음식, 도시와 인사를 놀이로 익혔어요.'
      : 'Eight countries of clothes, food, cities and greetings — learned by playing.';
    WP.wrap(ctx, line, 760, 20, 500).slice(0, 2).forEach(function (l, i) {
      WP.text(ctx, l, W / 2, 1052 + i * 30, { size: 20, weight: 500, align: 'center', color: '#6E6178' });
    });

    WP.text(ctx, 'DANBI LAB  ·  WORLD PLAYGROUND', W / 2, H - 70, { size: 13, weight: 600, align: 'center', color: '#B5A2AD', letter: 0.6 });

    await WP.download(cv, 'world-playground-' + kind + '-result.png');
    WP.toast(WP.lang === 'ko' ? '카드를 저장했어요' : 'Card saved');
    WP.track('wp_quiz_save', { kind: kind });
  }

  /* --------------------------------------------------------------- modes */
  function setMode(m) {
    mode = m;
    WP.qa('.qtab').forEach(function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-q') === m);
    });
    if (m === 'quiz') renderQuiz();
    else renderMemory();
  }

  function init() {
    WP.qa('.qtab').forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-q')); });
    });
    setMode('quiz');
  }

  function lang() {
    setMode(mode === 'memory' ? 'memory' : 'quiz');
  }

  WP.register('quiz', { init: init, lang: lang });
})();
