/* ===================================================================
   Hanbok Coloring Studio · application glue
   designs.js → window.HANBOK_DESIGNS · engine.js → window.DanbiPaint
   =================================================================== */
(function () {
  'use strict';

  var DESIGNS = window.HANBOK_DESIGNS || [];
  var HANBOK_COUNT = 13;          /* the hanbok lookbook pages; anything after is a K-Hip Seoul preview */
  var W = 1024, H = 1536;

  var T = {
    en: {
      brandSub: 'Hanbok Coloring Studio',
      eyebrow: 'Color · Keep · Print',
      heroTitle: 'Color the <em>Hanbok</em>',
      lede: 'Thirteen hanbok pages drawn from the studio lookbook — a jeogori and chima, a dang-ui under the moon, a hwarot bride, a king in dragon robes. Tap the silk colours, paint with watercolour, crayon or gold, zoom into the embroidery, then keep a postcard or print the sheet for crayons.',
      surprise: 'Surprise me',
      heroNote: '13 pages · silk, dancheong and pastel palettes · postcard & print',
      footLeft: 'Thirteen hanbok pages, drawn from the lookbook — fill, paint and zoom, then keep a postcard.',
      hipEyebrow: 'From the new book',
      hipTitle: 'K-Hip Seoul \u2014 four pages to try',
      hipLede: 'A hanbok model, white sneakers and forty Seoul days: a rooftop above the river, cup noodles at midnight, market lights, a hanok alley. Color these four pages here for free \u2014 the other thirty-six are in the book.',
      hipBtn: 'Get K-Hip Seoul \u2014 $9.99',
      hipAlt: 'Also on',
      hipNote: 'Instant PDF download \u00b7 40 single-sided pages \u00b7 the pages above stay free.',
      fbKicker: 'Launch gift \u00b7 first 15',
      fbText: '<b>Free for the first fifteen readers.</b> Use code <b>LAUNCHFREE</b> at checkout and K-Hip Seoul costs $0 \u2014 Hanbok, <a href="https://3511470888771.gumroad.com/l/hanbok-wearing-today?code=LAUNCHFREE" target="_blank" rel="noopener">Wearing Today</a> and <a href="https://3511470888771.gumroad.com/l/hanbok-writing-today?code=LAUNCHFREE" target="_blank" rel="noopener">Writing Today</a> too.',
      fbCopy: 'Copy code LAUNCHFREE',
      fbCopied: 'Copied',
      fbToast: 'LAUNCHFREE copied \u2014 paste it at checkout',
      shopEyebrow: 'The printed collection',
      shopTitle: 'All forty hanbok, in one printable book',
      shopLede: 'Eighty-eight pages: every look as a finished colour plate beside a clean page to colour, ready to print at home on A4 or US Letter.',
      shopBtn: 'Get the book — $9.99',
      shopAlt: 'Also on',
      shopNote: 'Instant PDF download · for your own colouring, a gift or a classroom · the pages above stay free.',
      back: 'All pictures',
      loading: 'Unrolling the paper…',
      stageHint: 'Tap a shape and the colour fills it.',
      peek: 'Hold to peek', compare: 'Compare', replay: 'Replay', reset: 'Start over', undo: 'Undo', redo: 'Redo',
      tools: 'Tools', fill: 'Fill', brush: 'Brush', watercolour: 'Watercolour', crayon: 'Crayon', gold: 'Gold',
      eraser: 'Eraser', pick: 'Pick', move: 'Move',
      fenceTitle: 'Stay inside the lines', fenceSub: 'Brush stops at the ink — no spills.',
      brushSize: 'Brush', size: 'Size', softness: 'Softness',
      colors: 'Colours', mix: 'Mix your own', keep: 'Keep it',
      saveCard: 'Save postcard', magic: 'Magic colours', magicTag: 'suggest',
      printOne: 'Print this page', printAll: 'Print all 13 sheets',
      cardEyebrow: 'Keep it', cardTitle: 'Your postcard',
      cardHint: 'Your colouring goes on a Danbi Lab postcard. Add a name, one line and the date, then save the PNG.',
      nameLabel: 'Name', lineLabel: 'One line', dateLabel: 'Date',
      close: 'Close', download: 'Download PNG',
      beforeAfter: 'Before & after', cmpTitle: 'Your colouring, beside the line drawing',
      timelapse: 'Time-lapse', repTitle: 'Watch your colouring come back',
      helpTitle: 'How to colour a hanbok',
      gotIt: 'Got it',
      level: ['Easy', 'Medium', 'Detailed'],
      no: 'No.',
      toastMagic: 'Colours suggested — undo any time',
      toastSaved: 'Postcard saved to your downloads',
      toastPdf: 'Preparing the 13 sheets…',
      toastPdfDone: 'The 13 sheets are in your downloads',
      toastEmpty: 'Add some colour first, then save it',
      toastLeak: 'That area runs into the page — try a spot inside a shape',
      toastOnLine: 'That is a line, not a space',
      toastReset: 'A fresh page',
      toastRestored: 'Picked up where you left it',
      toastPicked: 'Picked that colour',
      toastPrinted: 'Print sheet saved',
      resetAsk: 'Clear every colour on this page and start again?',
      help: [
        '<b>Fill</b> — tap a shape and the silk colour pours inside its line.',
        '<b>Brush, watercolour, crayon, gold</b> — drag to paint by hand. “Stay inside the lines” keeps a brush from spilling.',
        '<b>Zoom</b> — pinch with two fingers, scroll, or use − and +, then drag to move; the lace and embroidery reward a closer look.',
        '<b>Compare & replay</b> — see the drawing beside your colouring, or watch every stroke come back.',
        '<b>Peek</b> — hold the eye button to see the original lookbook photo.',
        '<b>Keep</b> — save a postcard with your name, or print the sheet for crayons.'
      ]
    },
    ko: {
      brandSub: '한복 색칠 스튜디오',
      eyebrow: '색칠 · 간직 · 인쇄',
      heroTitle: '한복에 <em>색</em>을 입히세요',
      lede: '룩북 속 한복 화보 열세 장을 색칠 도안으로 다시 그렸습니다. 저고리와 치마, 달빛 아래 당의, 활옷을 입은 신부, 곤룡포를 입은 왕까지. 전통 비단 색으로 채우고, 수채·크레용·금빛으로 칠하고, 자수 무늬까지 확대해 본 뒤 엽서로 간직하거나 인쇄해 크레용으로 색칠해 보세요.',
      surprise: '아무거나 골라줘',
      heroNote: '도안 13장 · 비단·단청·파스텔 팔레트 · 엽서와 인쇄',
      footLeft: '룩북에서 그린 한복 도안 13장 — 채우고, 칠하고, 확대한 뒤 엽서로 간직하세요.',
      hipEyebrow: '새 책에서',
      hipTitle: 'K-Hip Seoul \u2014 네 장 미리 칠해 보기',
      hipLede: '한복 모델과 흰 스니커즈, 그리고 서울의 마흔 날. 강 위 루프탑, 자정의 라면, 시장 불빛, 한옥 골목까지 \u2014 이 네 장은 여기서 무료로 칠해 볼 수 있어요. 나머지 서른여섯 장은 책에 있습니다.',
      hipBtn: '책 보기 \u2014 $9.99',
      hipAlt: '다른 판매처',
      hipNote: 'PDF 즉시 다운로드 \u00b7 단면 40장 \u00b7 위 도안은 계속 무료입니다.',
      fbKicker: '런칭 선물 \u00b7 선착순 15명',
      fbText: '<b>선착순 15명에게 무료.</b> 결제 화면에 <b>LAUNCHFREE</b>를 넣으면 K-Hip Seoul이 $0이 됩니다 \u2014 「한복, 오늘을 입다」·<a href="https://3511470888771.gumroad.com/l/hanbok-writing-today?code=LAUNCHFREE" target="_blank" rel="noopener">「한복, 오늘을 쓰다」</a>도 함께요.',
      fbCopy: 'LAUNCHFREE 복사',
      fbCopied: '복사됨',
      fbToast: 'LAUNCHFREE 복사됨 \u2014 결제 화면에 붙여 넣으세요',
      shopEyebrow: '인쇄용 책',
      shopTitle: '한복 마흔 벌을 한 권에 담았습니다',
      shopLede: '88쪽: 마흔 벌 모두를 컬러 도판과 흑백 도안으로 나란히 담아, 집에서 A4·US Letter로 바로 인쇄할 수 있습니다.',
      shopBtn: '책 구매하기 — $9.99',
      shopAlt: '그 외',
      shopNote: 'PDF 즉시 다운로드 · 내가 칠하기, 선물, 수업용 · 위의 무료 도안은 그대로 무료입니다.',
      back: '도안 목록',
      loading: '종이를 펴는 중…',
      stageHint: '영역을 톡 누르면 그 자리에 색이 채워집니다.',
      peek: '누르고 원본', compare: '비교', replay: '다시보기', reset: '처음부터', undo: '되돌리기', redo: '다시하기',
      tools: '도구', fill: '채우기', brush: '붓', watercolour: '수채', crayon: '크레용', gold: '금빛',
      eraser: '지우개', pick: '스포이드', move: '이동',
      fenceTitle: '선 안쪽만 칠하기', fenceSub: '붓이 선 밖으로 새지 않아요.',
      brushSize: '붓', size: '굵기', softness: '진하기',
      colors: '색', mix: '직접 조색', keep: '간직하기',
      saveCard: '엽서로 저장', magic: '마법 색칠', magicTag: '제안',
      printOne: '이 도안 인쇄', printAll: '도안 13장 인쇄',
      cardEyebrow: '간직하기', cardTitle: '나의 엽서',
      cardHint: '색칠한 그림이 단비랩 엽서가 됩니다. 이름과 한 줄, 날짜를 적고 PNG로 저장하세요.',
      nameLabel: '이름', lineLabel: '한 줄', dateLabel: '날짜',
      close: '닫기', download: 'PNG로 저장',
      beforeAfter: '전 · 후', cmpTitle: '내 색칠과 원래 선화',
      timelapse: '타임랩스', repTitle: '내 색칠을 다시 봅니다',
      helpTitle: '한복 색칠하는 법',
      gotIt: '알겠어요',
      level: ['쉬움', '보통', '정교함'],
      no: 'No.',
      toastMagic: '색을 제안했습니다 — 되돌리기로 취소할 수 있어요',
      toastSaved: '엽서를 다운로드 폴더에 저장했어요',
      toastPdf: '도안 13장을 준비하는 중…',
      toastPdfDone: '도안 13장을 저장했어요',
      toastEmpty: '먼저 색을 칠한 뒤 저장해 주세요',
      toastLeak: '그 영역이 배경까지 이어져요 — 도형 안쪽을 눌러 보세요',
      toastOnLine: '그곳은 선이에요, 옆 공간을 눌러 주세요',
      toastReset: '새 도안을 폅니다',
      toastRestored: '하던 색칠을 이어서 엽니다',
      toastPicked: '그 색을 골랐어요',
      toastPrinted: '인쇄 도안을 저장했어요',
      resetAsk: '이 도안의 색칠을 모두 지우고 처음부터 시작할까요?',
      help: [
        '<b>채우기</b> — 영역을 톡 누르면 선 안쪽에 비단 색이 채워집니다.',
        '<b>붓·수채·크레용·금빛</b> — 끌어서 직접 칠합니다. “선 안쪽만 칠하기”를 켜면 선 밖으로 새지 않아요.',
        '<b>확대</b> — 두 손가락으로 벌리거나 스크롤, − · + 버튼으로 확대하고 끌어서 이동하세요. 자수와 레이스는 가까이 볼수록 좋아요.',
        '<b>비교 · 다시보기</b> — 내 색칠과 원래 선화를 나란히 보거나, 한 획씩 다시 재생해 볼 수 있어요.',
        '<b>원본 보기</b> — 눈 버튼을 누르고 있으면 룩북 원본 화보가 보입니다.',
        '<b>간직하기</b> — 이름을 넣어 엽서로 저장하거나, 크레용용 도안으로 인쇄하세요.'
      ]
    }
  };
  var LANG = 'en';
  try { if (localStorage.getItem('hb_lang') === 'ko') LANG = 'ko'; } catch (e) {}
  function t(k) { var d = T[LANG]; return d[k] !== undefined ? d[k] : T.en[k]; }

  var THEMES = [
    { id: 'silk', name: { en: 'Hanbok silk', ko: '한복 비단' }, colors: [
      ['#C0392B', 'Vermilion', '진홍'], ['#E4654A', 'Persimmon', '다홍'], ['#F0A08F', 'Apricot', '살구'],
      ['#F5C7CE', 'Soft pink', '연분홍'], ['#B4726B', 'Rose clay', '장밋빛'], ['#7A2E4E', 'Plum', '자주'],
      ['#C9B6E4', 'Lilac', '연보라'], ['#3F5E9B', 'Indigo', '쪽빛'], ['#22345C', 'Midnight', '남색'],
      ['#2E7D74', 'Pine', '청록'], ['#4E7062', 'Jade', '옥색'], ['#9FD3C7', 'Celadon', '청자'],
      ['#A8C686', 'Sprout', '연두'], ['#F2D16B', 'Pine pollen', '송화'], ['#D8A431', 'Gold', '금빛'],
      ['#8C6239', 'Chestnut', '밤색'], ['#2B2B2B', 'Ink', '먹색'], ['#FBF7EE', 'Paper', '한지']
    ]},
    { id: 'obang', name: { en: 'Obangsaek', ko: '오방색' }, colors: [
      ['#2F4B7C', 'East blue', '동쪽 청'], ['#3B6398', 'Sky', '하늘'], ['#B03A2E', 'South red', '남쪽 적'],
      ['#D9614C', 'Coral', '산호'], ['#E0A94E', 'Centre yellow', '중앙 황'], ['#F3D08A', 'Soft gold', '연황'],
      ['#FBF7EE', 'West white', '서쪽 백'], ['#2B2B2B', 'North black', '북쪽 흑'], ['#C9BEA6', 'Straw', '볏짚']
    ]},
    { id: 'dancheong', name: { en: 'Dancheong', ko: '단청' }, colors: [
      ['#1F6F5C', 'Pine green', '뇌록'], ['#2E8B7A', 'Jade', '옥록'], ['#9FD3C7', 'Celadon', '청자'],
      ['#B3432F', 'Dancheong red', '단청 적'], ['#D46A4E', 'Clay', '토홍'], ['#E8A33D', 'Ochre', '황토'],
      ['#2F5FA0', 'Cobalt', '군청'], ['#7BA7C9', 'Faded blue', '연청'], ['#F6E7C8', 'Hwangto', '황토빛']
    ]},
    { id: 'pastel', name: { en: 'Pastel', ko: '파스텔' }, colors: [
      ['#F7E4CB', 'Cream', '크림'], ['#F6CFCC', 'Blush', '연분홍'], ['#E8B7C8', 'Lilac pink', '라일락'],
      ['#CFC8E8', 'Lilac', '연보라'], ['#BFD8E8', 'Powder blue', '하늘빛'], ['#CBD8C2', 'Soft green', '연두'],
      ['#F2E7D5', 'Hanji', '한지'], ['#E3D3C0', 'Sand', '모래'], ['#8E7A68', 'Wood', '나무']
    ]},
    { id: 'ink', name: { en: 'Ink & gold', ko: '먹과 금' }, colors: [
      ['#141210', 'Ink', '먹'], ['#3B332B', 'Soft ink', '연먹'], ['#6B5E4E', 'Umber', '암갈'],
      ['#A8874E', 'Antique gold', '고금'], ['#D8A431', 'Gold', '금'], ['#F3D08A', 'Pale gold', '연금'],
      ['#8B3A2F', 'Seal red', '인주'], ['#FBF7EE', 'Paper', '한지'], ['#DCD2C1', 'Stone', '석']
    ]}
  ];

  var TOOL_LABEL = {
    fill: 'fill', solid: 'brush', watercolor: 'watercolour', crayon: 'crayon', glitter: 'gold',
    eraser: 'eraser', eyedropper: 'pick', pan: 'move'
  };
  var TOOL_HINT = {
    fill: { en: 'Tap a shape and the colour fills it.', ko: '영역을 톡 누르면 색이 채워집니다.' },
    solid: { en: 'Drag to paint · the brush stops at the ink', ko: '끌어서 칠하기 · 선에서 멈춥니다' },
    watercolor: { en: 'Drag slowly — the colour pools and dries', ko: '천천히 끌면 색이 번지고 마릅니다' },
    crayon: { en: 'Drag to lay down waxy grain', ko: '끌어서 크레용 결을 냅니다' },
    glitter: { en: 'Drag to scatter gold', ko: '끌어서 금빛을 흩뿌립니다' },
    eraser: { en: 'Drag to lift the colour', ko: '끌어서 색을 지웁니다' },
    eyedropper: { en: 'Tap the page to pick that colour', ko: '화면의 색을 눌러 골라요' },
    pan: { en: 'Drag to move · pinch to zoom', ko: '끌어서 이동 · 두 손가락 확대' }
  };

  var el = {};
  var engine = null;
  var cur = -1;
  var theme = THEMES[0];
  var paint = '#C0392B';
  var paintName = 'Vermilion';
  var ll = 'en';
  var toastTimer = null, saveTimer = null, hintTimer = null;
  var replay = { on: false, timer: null };
  var fanImgs = [];

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('is-on'); }, 2600);
  }
  function nameOf(d) { return LANG === 'ko' ? d.ko : d.en; }
  function typeOf(d) { return LANG === 'ko' ? d.type_ko : d.type_en; }
  function storeKey(d) { return 'danbi.hanbok.v2.' + d.id; }

  /* ---------------------------------------------------------------- i18n */
  function applyLang() {
    document.body.className = LANG;
    document.documentElement.lang = LANG;
    $$('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (n) { n.innerHTML = t(n.getAttribute('data-i18n-html')); });
    $$('.lang button').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === LANG ? 'true' : 'false');
    });
    applyThemes();
    applyPalette();
    applyToolName();
    if (cur >= 0) {
      var d = DESIGNS[cur];
      el.dTitle.textContent = nameOf(d);
      el.dType.textContent = typeOf(d);
    }
    document.title = (LANG === 'ko' ? '한복 색칠 스튜디오' : 'Hanbok Coloring Studio') + ' · Danbi Lab';
    if (el.helpList) {
      el.helpList.innerHTML = t('help').map(function (x) { return '<li>' + x + '</li>'; }).join('');
    }
    if (cur < 0) {
      var h = TOOL_HINT[engine ? engine.getBrush().tool : 'fill'];
      el.stageHint.textContent = h[LANG] || h.en;
    }
  }

  function applyThemes() {
    el.themeTabs.innerHTML = THEMES.map(function (th) {
      return '<button type="button" class="theme' + (th.id === theme.id ? ' on' : '') + '" data-theme="' + th.id + '">' +
        (th.name[LANG] || th.name.en) + '</button>';
    }).join('');
  }
  function applyPalette() {
    el.palette.innerHTML = theme.colors.map(function (c) {
      var label = LANG === 'ko' ? c[2] : c[1];
      return '<button type="button" class="sw" data-c="' + c[0] + '" style="background:' + c[0] + '" title="' + label +
        '" aria-label="' + label + '" aria-pressed="' + (c[0].toLowerCase() === paint.toLowerCase()) + '"></button>';
    }).join('');
  }
  function setColor(hex, label) {
    paint = hex;
    paintName = label || hex.toUpperCase();
    el.colorName.textContent = paintName;
    el.hexLabel.textContent = hex.toUpperCase();
    el.mixDot.style.background = hex;
    if (hex.length === 7) el.customColor.value = hex;
    $$('.sw').forEach(function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-c').toLowerCase() === hex.toLowerCase() ? 'true' : 'false');
    });
    if (engine) engine.setBrush({ color: hex });
  }
  function findLabel(hex) {
    var h = hex.toUpperCase();
    for (var i = 0; i < THEMES.length; i++) {
      for (var j = 0; j < THEMES[i].colors.length; j++) {
        var c = THEMES[i].colors[j];
        if (c[0].toUpperCase() === h) return LANG === 'ko' ? c[2] : c[1];
      }
    }
    return h;
  }
  function applyToolName() {
    var tool = engine ? engine.getBrush().tool : 'fill';
    var key = TOOL_LABEL[tool] || 'fill';
    el.toolName.textContent = t(key);
    $$('.tool').forEach(function (b) {
      var on = b.getAttribute('data-tool') === tool;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var h = TOOL_HINT[tool];
    if (h) {
      el.stageHint.textContent = h[LANG] || h.en;
      el.stageHint.classList.remove('is-faint');
      clearTimeout(hintTimer);
      hintTimer = setTimeout(function () { el.stageHint.classList.add('is-faint'); }, 4200);
    }
  }

  /* ------------------------------------------------------------- gallery */
  function cardHtml(d, i) {
    var dots = '';
    for (var k = 0; k < 3; k++) dots += '<i class="' + (k < d.level ? 'on' : '') + '"></i>';
    return '<button class="card" type="button" data-i="' + i + '">' +
      '<span class="sheet"><span class="num">' + String(i + 1).padStart(2, '0') + '</span>' +
      '<img src="' + d.thumb + '" alt="' + d.en + ' hanbok coloring page" loading="lazy"></span>' +
      '<span class="cbody"><h3>' + nameOf(d) + '</h3>' +
      '<span class="crow2"><span class="type">' + typeOf(d) + '</span>' +
      '<span class="dots">' + dots + '</span></span></span></button>';
  }

  function buildGallery() {
    el.grid.innerHTML = DESIGNS.slice(0, HANBOK_COUNT).map(cardHtml).join('');
    if (el.hipGrid && DESIGNS.length > HANBOK_COUNT) {
      el.hipGrid.innerHTML = DESIGNS.slice(HANBOK_COUNT).map(function (d, k) {
        return cardHtml(d, k + HANBOK_COUNT);
      }).join('');
    }
    var onCard = function (e) {
      var c = e.target.closest ? e.target.closest('.card') : null;
      if (c) openStudio(Number(c.getAttribute('data-i')));
    };
    el.grid.addEventListener('click', onCard);
    if (el.hipGrid) el.hipGrid.addEventListener('click', onCard);
    [1, 2, 3].forEach(function (k, idx) {
      var img = document.querySelector('[data-fan="' + k + '"]');
      var d = DESIGNS[[5, 0, 6][idx]] || DESIGNS[idx];
      if (img && d) img.src = d.thumb;
    });
  }

  /* -------------------------------------------------------------- studio */
  function openStudio(i) {
    cur = i;
    var d = DESIGNS[i];
    $('#viewGallery').classList.remove('on');
    $('#viewStudio').classList.add('on');
    window.scrollTo(0, 0);
    el.dNum.textContent = t('no') + ' ' + String(i + 1).padStart(2, '0');
    el.dTitle.textContent = nameOf(d);
    el.dType.textContent = typeOf(d);
    el.loading.hidden = false;
    el.refImg.hidden = true;
    el.refImg.src = d.ref || '';
    var pipe = document.getElementById('peekBtn');
    if (pipe) pipe.style.display = d.ref ? '' : 'none';

    var img = new Image();
    img.onload = function () {
      if (!engine) {
        engine = window.DanbiPaint({
          canvas: el.pad, wrap: el.stage, boardColor: '#E3D9C9', paperColor: '#ffffff',
          maxUndo: 30,
          onHistory: syncButtons,
          onActionChange: function () { syncButtons(); persist(); },
          onFill: function (res) {
            syncButtons();
            if (res && res.leak) toast(t('toastLeak'));
            else if (res && res.onLine) toast(t('toastOnLine'));
          },
          onPick: function (hex) { if (hex) { setColor(hex, findLabel(hex)); toast(t('toastPicked')); setTool('solid'); } },
          onHover: moveCursor,
          onZoom: function () { syncZoom(); }
        });
        window.__hbEngine = engine;
      }
      engine.loadLine(img);
      engine.resetHistory();
      setTool(engine.getBrush().tool);
      el.loading.hidden = true;
      syncButtons();
      syncZoom();
      restore();
    };
    img.src = d.line;
  }

  function closeStudio() {
    $('#viewStudio').classList.remove('on');
    $('#viewGallery').classList.add('on');
    stopReplay();
    window.scrollTo(0, 0);
  }

  function syncButtons() {
    if (!engine) return;
    el.undoBtn.disabled = !engine.canUndo();
    el.redoBtn.disabled = !engine.canRedo();
  }
  function syncZoom() {
    if (!engine || !engine.isReady()) { el.zoomLevel.textContent = 'Fit'; return; }
    var r = engine.getZoomRatio();
    el.zoomLevel.textContent = Math.abs(r - 1) < 0.03 ? 'Fit' : Math.round(r * 100) + '%';
  }
  function setTool(tool) {
    if (!engine) return;
    engine.setBrush({ tool: tool });
    applyToolName();
    el.pad.classList.toggle('is-hand', tool === 'pan');
    el.handBtn.classList.toggle('is-on', tool === 'pan');
    el.handBtn.setAttribute('aria-pressed', tool === 'pan' ? 'true' : 'false');
    el.brushCursor.hidden = true;
  }
  function moveCursor(p, e) {
    if (!p || !e || e.pointerType !== 'mouse') { el.brushCursor.hidden = true; return; }
    var b = engine.getBrush();
    if (b.tool === 'fill' || b.tool === 'eyedropper' || b.tool === 'pan') { el.brushCursor.hidden = true; return; }
    var r = el.stage.getBoundingClientRect();
    el.brushCursor.hidden = false;
    el.brushCursor.style.width = b.size + 'px';
    el.brushCursor.style.height = b.size + 'px';
    el.brushCursor.style.left = (e.clientX - r.left) + 'px';
    el.brushCursor.style.top = (e.clientY - r.top) + 'px';
  }

  /* ------------------------------------------------------------ autosave */
  function persist() {
    if (!engine || !engine.isReady() || cur < 0) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        var c = document.createElement('canvas');
        var s = 900 / Math.max(W, H);
        c.width = Math.round(W * s); c.height = Math.round(H * s);
        c.getContext('2d').drawImage(engine.paintCanvas(), 0, 0, c.width, c.height);
        localStorage.setItem(storeKey(DESIGNS[cur]), c.toDataURL('image/webp', 0.7));
      } catch (err) {}
    }, 1000);
  }
  function restore() {
    var data = null;
    try { data = localStorage.getItem(storeKey(DESIGNS[cur])); } catch (e) {}
    if (!data) return;
    var img = new Image();
    img.onload = function () {
      if (engine && engine.isReady()) {
        engine.loadPaintImage(img);
        engine.resetHistory();
        toast(t('toastRestored'));
      }
    };
    img.src = data;
  }

  /* ------------------------------------------------------------- compare */
  function openCompare() {
    if (!engine || !engine.isReady()) return;
    var art = engine.exportArt(1);
    var lineC = engine.lineCanvas();
    var maxW = Math.min(640, window.innerWidth - 80);
    var ratio = art.height / art.width;
    var maxH = Math.max(280, window.innerHeight - 240);
    var w = Math.min(maxW, maxH / ratio), h = Math.round(w * ratio);
    var base = $('#cmpBase');
    base.width = w; base.height = h;
    var bc = base.getContext('2d');
    bc.fillStyle = '#fff'; bc.fillRect(0, 0, w, h);
    if (lineC) bc.drawImage(lineC, 0, 0, w, h);
    var top = $('#cmpTopCanvas');
    top.width = w; top.height = h;
    var tc = top.getContext('2d');
    tc.fillStyle = '#fff'; tc.fillRect(0, 0, w, h);
    tc.drawImage(art, 0, 0, w, h);
    setCompare(52);
    openModal('compareModal');
    $('#cmpRange').oninput = function () { setCompare(Number(this.value)); };
  }
  function setCompare(p) {
    $('#cmpTop').style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)';
    $('#cmpHandle').style.left = p + '%';
  }

  /* -------------------------------------------------------------- replay */
  function openReplay() {
    if (!engine || !engine.isReady()) return;
    if (!engine.actionCount()) { toast(t('toastEmpty')); return; }
    openModal('replayModal');
    var c = $('#replayCanvas');
    var w = Math.min(560, window.innerWidth - 90);
    c.width = w; c.height = Math.round(w * H / W);
    playReplay();
  }
  function playReplay() {
    if (!engine) return;
    stopReplay();
    var list = engine.actions();
    var c = $('#replayCanvas');
    var ctx = c.getContext('2d');
    var sc = c.width / W;
    var total = list.length, step = 0;
    replay.on = true;
    var tick = function () {
      if (!replay.on) return;
      step++;
      engine.renderActions(ctx, list, step, { scale: sc, paper: '#ffffff' });
      $('#replayBar').style.width = Math.round(step / total * 100) + '%';
      if (step >= total) { replay.on = false; return; }
      replay.timer = setTimeout(tick, Math.max(110, 900 / total));
    };
    replay.timer = setTimeout(tick, 160);
  }
  function stopReplay() { replay.on = false; clearTimeout(replay.timer); }

  /* ------------------------------------------------------------ postcard */
  function todayStr() {
    var d = new Date(), p = function (n) { return n < 10 ? '0' + n : '' + n; };
    if (LANG === 'ko') return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
  }
  function spaced(ctx, text, x, y, sp, align) {
    var width = 0, i;
    for (i = 0; i < text.length; i++) width += ctx.measureText(text[i]).width + (i < text.length - 1 ? sp : 0);
    var cx = align === 'right' ? x - width : (align === 'center' ? x - width / 2 : x);
    for (i = 0; i < text.length; i++) {
      ctx.fillText(text[i], cx, y);
      cx += ctx.measureText(text[i]).width + sp;
    }
    return width;
  }
  function wrapText(ctx, text, maxW, maxLines) {
    var words = text.split(/\s+/).filter(Boolean), lines = [], line = '';
    for (var i = 0; i < words.length; i++) {
      var test = line ? line + ' ' + words[i] : words[i];
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line); line = words[i];
        if (lines.length === maxLines) break;
      } else line = test;
    }
    if (line && lines.length < maxLines) lines.push(line);
    return lines;
  }
  function drawCard(cv, opts) {
    var cw = 1000, ch = 1500;
    cv.width = cw; cv.height = ch;
    var c = cv.getContext('2d');
    var d = DESIGNS[cur];
    c.fillStyle = '#F8F3E9'; c.fillRect(0, 0, cw, ch);
    var g = c.createRadialGradient(cw * 0.5, ch * 0.18, 60, cw * 0.5, ch * 0.5, ch * 0.85);
    g.addColorStop(0, 'rgba(255,255,255,.85)');
    g.addColorStop(1, 'rgba(232,220,198,.45)');
    c.fillStyle = g; c.fillRect(0, 0, cw, ch);
    for (var i = 0; i < 1800; i++) {
      c.fillStyle = 'rgba(90,72,48,' + (Math.random() * 0.035) + ')';
      c.fillRect(Math.random() * cw, Math.random() * ch, 1.2, 1.2);
    }
    c.strokeStyle = 'rgba(42,36,32,.38)'; c.lineWidth = 1;
    c.strokeRect(30.5, 30.5, cw - 61, ch - 61);
    c.strokeStyle = 'rgba(42,36,32,.13)';
    c.strokeRect(38.5, 38.5, cw - 77, ch - 77);

    c.fillStyle = '#A8874E';
    c.font = '800 13px "Plus Jakarta Sans", sans-serif';
    spaced(c, 'DANBI LAB', 62, 74, 5.4, 'left');
    c.fillStyle = '#8B7F70';
    c.font = '500 11px "Plus Jakarta Sans", sans-serif';
    spaced(c, 'NO. ' + String(cur + 1).padStart(2, '0') + ' / ' + String(DESIGNS.length).padStart(2, '0'), cw - 62, 74, 2.4, 'right');

    var aw = 740, ah = 1080, ax = (cw - aw) / 2, ay = 112;
    c.save();
    c.shadowColor = 'rgba(70,52,30,.30)'; c.shadowBlur = 34; c.shadowOffsetY = 14;
    c.fillStyle = '#fff'; c.fillRect(ax - 13, ay - 13, aw + 26, ah + 26);
    c.restore();
    var art = engine.exportArt(1);
    c.imageSmoothingQuality = 'high';
    c.drawImage(art, ax, ay, aw, ah);
    c.strokeStyle = 'rgba(42,36,32,.10)'; c.lineWidth = 1;
    c.strokeRect(ax - 13.5, ay - 13.5, aw + 27, ah + 27);

    var by = 1234;
    c.fillStyle = '#A8874E';
    c.font = (LANG === 'ko' ? '500 12px ' : '600 11px ') + '"Plus Jakarta Sans", sans-serif';
    spaced(c, typeOf(d).toUpperCase(), 62, by, LANG === 'ko' ? 1.6 : 3.4, 'left');

    c.fillStyle = '#191512';
    c.font = '700 46px "Fraunces", Georgia, serif';
    var title = nameOf(d);
    var tw = c.measureText(title).width;
    if (tw > cw - 124) c.font = '700 ' + Math.floor(46 * (cw - 124) / tw) + 'px "Fraunces", Georgia, serif';
    if (LANG === 'ko') c.font = '700 40px "Plus Jakarta Sans", "Malgun Gothic", sans-serif';
    c.fillText(title, 62, by + 50);

    if (opts.line) {
      c.fillStyle = '#6B5E4E';
      c.font = '400 19px "Fraunces", Georgia, serif';
      if (LANG === 'ko') c.font = '400 17px "Plus Jakarta Sans", "Malgun Gothic", sans-serif';
      var lines = wrapText(c, opts.line, cw - 124, 2);
      for (var li = 0; li < lines.length; li++) c.fillText(lines[li], 62, by + 86 + li * 27);
    }

    c.strokeStyle = 'rgba(42,36,32,.28)'; c.lineWidth = 1;
    c.beginPath(); c.moveTo(62, by + 130); c.lineTo(cw - 62, by + 130); c.stroke();

    if (opts.name) {
      c.fillStyle = '#191512';
      c.font = '500 17px "Plus Jakarta Sans", sans-serif';
      c.fillText(opts.name, 62, by + 162);
    }
    c.fillStyle = '#8B7F70';
    c.font = '400 12px "Plus Jakarta Sans", sans-serif';
    spaced(c, opts.date || todayStr(), 62, by + 186, 1.4, 'left');

    c.save();
    c.fillStyle = '#B4402F';
    c.beginPath();
    if (c.roundRect) c.roundRect(cw - 100, by + 142, 40, 40, 5);
    else c.rect(cw - 100, by + 142, 40, 40);
    c.fill();
    c.fillStyle = '#FBF2E4';
    c.font = '700 14px "Malgun Gothic", sans-serif';
    c.textAlign = 'center';
    c.fillText('단', cw - 80, by + 160);
    c.fillText('비', cw - 80, by + 176);
    c.textAlign = 'left';
    c.restore();
  }

  function openSave() {
    if (!engine || !engine.isReady()) return;
    if (!engine.hasPaint()) { toast(t('toastEmpty')); return; }
    var stored = '';
    try { stored = localStorage.getItem('hb_name') || ''; } catch (e) {}
    el.nameIn.value = stored;
    el.dateIn.value = todayStr();
    el.lineIn.value = '';
    updateCard();
    openModal('saveModal');
  }
  function updateCard() {
    drawCard($('#cardCanvas'), {
      name: el.nameIn.value.trim(), line: el.lineIn.value.trim(), date: el.dateIn.value.trim()
    });
  }
  function download(blob, name) {
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 5000);
  }

  /* --------------------------------------------------------------- print */
  function printCanvas() {
    var cw = 1240, ch = 1754;
    var cv = document.createElement('canvas');
    cv.width = cw; cv.height = ch;
    var c = cv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, cw, ch);
    c.imageSmoothingQuality = 'high';
    var iw = cw - 90, ih = iw * 1.5;
    if (ih > ch - 150) { ih = ch - 150; iw = ih / 1.5; }
    c.drawImage(engine.lineCanvas(), (cw - iw) / 2, 46, iw, ih);
    c.fillStyle = '#7A6A55';
    c.font = '500 12px "Plus Jakarta Sans", sans-serif';
    spaced(c, 'DANBI LAB · HANBOK COLORING STUDIO · NO. ' + String(cur + 1).padStart(2, '0'), cw / 2, ch - 46, 1.5, 'center');
    return cv;
  }
  function toBlob(cv, type, q) {
    return new Promise(function (res) { cv.toBlob(res, type, q); });
  }
  function blobBytes(b) { return b.arrayBuffer().then(function (ab) { return new Uint8Array(ab); }); }

  function buildPdf(pages) {
    var PW = 595.28, PH = 841.89;
    var enc = function (s) {
      var a = new Uint8Array(s.length);
      for (var i = 0; i < s.length; i++) a[i] = s.charCodeAt(i) & 0xff;
      return a;
    };
    var parts = [], pos = 0;
    var put = function (u) { parts.push(u); pos += u.length; };
    var putS = function (s) { put(enc(s)); };
    var offs = {};
    putS('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    var n = pages.length;
    var fontNum = 3 + n * 3;
    var kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    offs[1] = pos; putS('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    offs[2] = pos; putS('2 0 obj\n<< /Type /Pages /Count ' + n + ' /Kids [' + kids.join(' ') + '] >>\nendobj\n');
    for (var p = 0; p < n; p++) {
      var pg = pages[p];
      var pageNum = 3 + p * 3, contNum = 4 + p * 3, imgNum = 5 + p * 3;
      var availW = PW - 84, availH = PH - 120;
      var iw = availW, ih = iw * pg.h / pg.w;
      if (ih > availH) { ih = availH; iw = ih * pg.w / pg.h; }
      var ix = (PW - iw) / 2, iy = PH - 60 - ih;
      var cap = pg.caption.replace(/[\\()]/g, function (m) { return '\\' + m; });
      var content = 'q\n' + iw.toFixed(2) + ' 0 0 ' + ih.toFixed(2) + ' ' + ix.toFixed(2) + ' ' + iy.toFixed(2) + ' cm\n/Im0 Do\nQ\n' +
        'BT /F1 9 Tf 42 ' + (PH - 48).toFixed(2) + ' Td (' + cap + ') Tj ET\n';
      offs[pageNum] = pos;
      putS(pageNum + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH +
        '] /Resources << /XObject << /Im0 ' + imgNum + ' 0 R >> /Font << /F1 ' + fontNum + ' 0 R >> >> /Contents ' + contNum + ' 0 R >>\nendobj\n');
      var cb = enc(content);
      offs[contNum] = pos;
      putS(contNum + ' 0 obj\n<< /Length ' + cb.length + ' >>\nstream\n');
      put(cb);
      putS('\nendstream\nendobj\n');
      offs[imgNum] = pos;
      putS(imgNum + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + pg.w + ' /Height ' + pg.h +
        ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + pg.jpeg.length + ' >>\nstream\n');
      put(pg.jpeg);
      putS('\nendstream\nendobj\n');
    }
    offs[fontNum] = pos;
    putS(fontNum + ' 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>\nendobj\n');
    var total = fontNum + 1;
    var xrefPos = pos;
    var x = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (var o = 1; o < total; o++) x += String(offs[o] || 0).padStart(10, '0') + ' 00000 n \n';
    putS(x);
    putS('trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xrefPos + '\n%%EOF\n');
    var len = 0;
    for (var k = 0; k < parts.length; k++) len += parts[k].length;
    var out = new Uint8Array(len), at = 0;
    for (var m = 0; m < parts.length; m++) { out.set(parts[m], at); at += parts[m].length; }
    return out;
  }

  function printOne() {
    if (!engine) return;
    var cv = printCanvas();
    cv.toBlob(function (b) {
      download(b, 'hanbok-coloring-page-' + String(cur + 1).padStart(2, '0') + '.png');
      toast(t('toastPrinted'));
    }, 'image/png');
  }
  function printAll() {
    toast(t('toastPdf'));
    var pages = [];
    var i = 0;
    var next = function () {
      if (i >= HANBOK_COUNT) {
        var bytes = buildPdf(pages);
        download(new Blob([bytes], { type: 'application/pdf' }), 'danbi-hanbok-coloring-13-sheets.pdf');
        toast(t('toastPdfDone'));
        return;
      }
      var img = new Image();
      img.onload = function () {
        var cv = document.createElement('canvas');
        cv.width = 1240; cv.height = 1860;
        var c = cv.getContext('2d');
        c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
        c.imageSmoothingQuality = 'high';
        c.drawImage(img, 0, 0, cv.width, cv.height);
        cv.toBlob(function (b) {
          blobBytes(b).then(function (arr) {
            pages.push({
              jpeg: arr, w: cv.width, h: cv.height,
              caption: 'DANBI LAB - Hanbok Coloring Studio - No. ' + String(i + 1).padStart(2, '0') + ' ' + DESIGNS[i].en
            });
            i++;
            setTimeout(next, 0);
          });
        }, 'image/jpeg', 0.84);
      };
      img.src = DESIGNS[i].line;
    };
    next();
  }

  /* -------------------------------------------------------------- modals */
  function openModal(id) {
    var m = document.getElementById(id);
    m.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal(m) {
    m.hidden = true;
    document.body.style.overflow = '';
    if (m.id === 'replayModal') stopReplay();
  }

  /* ---------------------------------------------------------------- binding */
  function bind() {
    el = {
      grid: $('#grid'), hipGrid: $('#hipGrid'), stage: $('#stage'), pad: $('#pad'), loading: $('#loading'), refImg: $('#refImg'),
      stageHint: $('#stageHint'), brushCursor: $('#brushCursor'), zoomLevel: $('#zoomLevel'), handBtn: $('#handBtn'),
      dNum: $('#dNum'), dTitle: $('#dTitle'), dType: $('#dType'),
      toolGrid: $('#toolGrid'), toolName: $('#toolName'), palette: $('#palette'), themeTabs: $('#themeTabs'),
      colorName: $('#colorName'), hexLabel: $('#hexLabel'), mixDot: $('#mixDot'), customColor: $('#customColor'),
      sizeRange: $('#sizeRange'), opacityRange: $('#opacityRange'), sizeName: $('#sizeName'),
      fenceToggle: $('#fenceToggle'), undoBtn: $('#undoBtn'), redoBtn: $('#redoBtn'),
      toast: $('#toast'), helpList: $('#helpList'),
      nameIn: $('#nameIn'), lineIn: $('#lineIn'), dateIn: $('#dateIn')
    };

    buildGallery();
    applyLang();
    setColor(paint);

    el.toolGrid.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.tool') : null;
      if (b) setTool(b.getAttribute('data-tool'));
    });
    el.themeTabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.theme') : null;
      if (!b) return;
      THEMES.forEach(function (th) { if (th.id === b.getAttribute('data-theme')) theme = th; });
      applyThemes(); applyPalette();
    });
    el.palette.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.sw') : null;
      if (b) setColor(b.getAttribute('data-c'));
    });
    el.customColor.addEventListener('input', function () {
      var hex = el.customColor.value;
      setColor(hex, findLabel(hex));
    });
    el.sizeRange.addEventListener('input', function () {
      el.sizeName.textContent = el.sizeRange.value + ' px';
      if (engine) engine.setBrush({ size: Number(el.sizeRange.value) });
    });
    el.opacityRange.addEventListener('input', function () {
      if (engine) engine.setBrush({ opacity: Number(el.opacityRange.value) / 100 });
    });
    el.fenceToggle.addEventListener('change', function () {
      if (engine) engine.setBrush({ fence: el.fenceToggle.checked });
    });

    $('#backBtn').addEventListener('click', closeStudio);
    $('#brandHome').addEventListener('click', function (e) { e.preventDefault(); if (cur >= 0) closeStudio(); });
    $('#prevBtn').addEventListener('click', function () { if (cur > 0) openStudio(cur - 1); });
    $('#nextBtn').addEventListener('click', function () { if (cur < DESIGNS.length - 1) openStudio(cur + 1); });
    $('#surprise').addEventListener('click', function () { openStudio(Math.floor(Math.random() * DESIGNS.length)); });

    el.undoBtn.addEventListener('click', function () { if (engine) engine.undo(); syncButtons(); });
    el.redoBtn.addEventListener('click', function () { if (engine) engine.redo(); syncButtons(); });
    $('#resetBtn').addEventListener('click', function () {
      if (!engine) return;
      if (!engine.hasPaint()) { toast(t('toastEmpty')); return; }
      if (!window.confirm(t('resetAsk'))) return;
      engine.clear();
      syncButtons();
      toast(t('toastReset'));
    });
    $('#compareBtn').addEventListener('click', openCompare);
    $('#replayBtn').addEventListener('click', openReplay);
    $('#saveBtn').addEventListener('click', openSave);
    $('#printBtn').addEventListener('click', printOne);
    $('#printAllBtn').addEventListener('click', printAll);
    $('#magicBtn').addEventListener('click', function () {
      if (!engine || !engine.isReady()) return;
      toast(t('toastMagic'));
      setTimeout(function () {
        engine.autoColor(DESIGNS[cur].theme);
        syncButtons();
        persist();
      }, 40);
    });

    /* peek */
    var peekOn = function () { el.refImg.hidden = false; };
    var peekOff = function () { el.refImg.hidden = true; };
    var pk = $('#peekBtn');
    pk.addEventListener('pointerdown', function (e) { e.preventDefault(); peekOn(); });
    pk.addEventListener('pointerup', peekOff);
    pk.addEventListener('pointerleave', peekOff);
    pk.addEventListener('pointercancel', peekOff);
    pk.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Enter') peekOn(); });
    pk.addEventListener('keyup', peekOff);
    pk.addEventListener('blur', peekOff);

    /* zoom */
    $$('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        if (!engine) return;
        var k = b.getAttribute('data-zoom');
        if (k === 'in') engine.zoomAt(1.35);
        else if (k === 'out') engine.zoomAt(1 / 1.35);
        else if (k === '100') engine.fit();
        else if (k === 'hand') setTool(engine.getBrush().tool === 'pan' ? 'solid' : 'pan');
        syncZoom();
      });
    });

    /* modals */
    $$('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) {
        if (e.target === m || (e.target.closest && e.target.closest('[data-close]'))) closeModal(m);
      });
    });
    $('#cmpRange').addEventListener('input', function () { setCompare(Number(this.value)); });
    $('#playBtn').addEventListener('click', playReplay);
    ['#nameIn', '#lineIn', '#dateIn'].forEach(function (s) {
      var d;
      $(s).addEventListener('input', function () { clearTimeout(d); d = setTimeout(updateCard, 130); });
    });
    $('#downloadCard').addEventListener('click', function () {
      var nm = el.nameIn.value.trim();
      try { localStorage.setItem('hb_name', nm); } catch (e) {}
      updateCard();
      var cv = $('#cardCanvas');
      cv.toBlob(function (b) {
        if (!b) { toast('PNG error'); return; }
        download(b, 'danbi-hanbok-postcard-' + String(cur + 1).padStart(2, '0') + '.png');
        toast(t('toastSaved'));
        closeModal($('#saveModal'));
      }, 'image/png');
    });

    /* help */
    $('#helpBtn').addEventListener('click', function () { $('#helpSheet').hidden = false; });
    $$('[data-help-close]').forEach(function (b) {
      b.addEventListener('click', function () { $('#helpSheet').hidden = true; });
    });
    $('#helpSheet').addEventListener('click', function (e) {
      if (e.target === this) this.hidden = true;
    });

    /* language */
    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        LANG = b.getAttribute('data-lang');
        try { localStorage.setItem('hb_lang', LANG); } catch (e) {}
        applyLang();
        if (cur >= 0) updateCard();
      });
    });

    /* keyboard */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        $$('.modal:not([hidden])').forEach(closeModal);
        $('#helpSheet').hidden = true;
      }
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      var k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') {
        e.preventDefault();
        if (e.shiftKey) el.redoBtn.click(); else el.undoBtn.click();
        return;
      }
      if (cur < 0 || !engine) return;
      if (k === 'f') setTool('fill');
      else if (k === 'b') setTool('solid');
      else if (k === 'w') setTool('watercolor');
      else if (k === 'c') setTool('crayon');
      else if (k === 'g') setTool('glitter');
      else if (k === 'e') setTool('eraser');
      else if (k === 'i') setTool('eyedropper');
      else if (k === 'h') setTool('pan');
      else if (k === '[') { el.sizeRange.value = Math.max(4, +el.sizeRange.value - 4); el.sizeRange.dispatchEvent(new Event('input')); }
      else if (k === ']') { el.sizeRange.value = Math.min(90, +el.sizeRange.value + 4); el.sizeRange.dispatchEvent(new Event('input')); }
      else if (k === '+' || k === '=') { engine.zoomAt(1.3); syncZoom(); }
      else if (k === '-') { engine.zoomAt(1 / 1.3); syncZoom(); }
      else if (k === '0') { engine.fit(); syncZoom(); }
    });

    window.addEventListener('beforeunload', function () { if (engine && engine.hasPaint()) persist(); });

    /* 런칭 선물 — LAUNCHFREE 복사 */
    var fbBtn = $('#fbCopy');
    if (fbBtn) {
      fbBtn.addEventListener('click', function () {
        var code = fbBtn.getAttribute('data-code') || 'LAUNCHFREE';
        function done() {
          toast(t('fbToast'));
          fbBtn.textContent = t('fbCopied');
          fbBtn.classList.add('is-copied');
          setTimeout(function () {
            fbBtn.textContent = t('fbCopy');
            fbBtn.classList.remove('is-copied');
          }, 2400);
        }
        function legacy() {
          var ta = document.createElement('textarea');
          ta.value = code;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.top = '-1000px';
          document.body.appendChild(ta);
          ta.select();
          var ok = false;
          try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
          document.body.removeChild(ta);
          return ok;
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(code).then(done, function () { if (legacy()) done(); });
        } else if (legacy()) {
          done();
        }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
