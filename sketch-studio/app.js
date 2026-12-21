/* ===================================================================
   Slow Seoul Sketch & Hangul Studio · application
   data.js → window.SKETCH_DATA · engine.js → window.DanbiPaint
   =================================================================== */
(function () {
  'use strict';

  var DATA = (window.SKETCH_DATA && window.SKETCH_DATA.days) || [];
  var W = 1200, H = 1200;
  var LW = 1200, LH = 760;

  var T = {
    en: {
      brandSub: 'Slow Seoul Sketch & Hangul Studio',
      kick: 'Slow Seoul Sketch & Hangul Studio · by Danbi Lab',
      heroTitle: 'Draw a piece of Korea.<br><em>Trace the sentence.</em>',
      heroLede: 'Six scenes from the book, open here for free. Trace a pencil plate with a finger or a stylus, or start on a blank hanji sheet with a sumi brush that thins as it moves. Then copy a Korean line by hand and hear how it sounds. No sign-up, nothing uploaded.',
      metaTrace: 'Draw', metaWrite: 'Letter', metaKeep: 'Keep',
      sketchEyebrow: 'The sketch table',
      studioTitle: 'Sketch Studio',
      studioSub: 'A sumi brush that thins with speed, watercolour that pools, pencil grain, gold ink — on hanji, hwasunji, wongoji or dark paper.',
      stageHint: 'Trace the plate, or turn the guide off and draw freely.',
      capTrace: 'Trace · 다이어리',
      undo: 'Undo', redo: 'Redo', clear: 'Clear', replay: 'Replay', save: 'Save',
      brushLabel: 'Brush', sumi: 'Sumi', watercolour: 'Water', pencil: 'Pencil', gold: 'Gold', pen: 'Pen', eraser: 'Eraser',
      size: 'Size', strength: 'Strength',
      paperLabel: 'Paper', guideLabel: 'Guide', guideOpacity: 'Faint',
      symmetryLabel: 'Symmetry', off: 'Off',
      tipLabel: 'Tip',
      letterEyebrow: 'Hand-lettering',
      letterTitle: 'Hangul Hand-Lettering',
      letterSub: 'Copy the line by hand, then hear how it sounds.',
      listen: 'Listen', noteLabel: 'K-culture note', lineLabel: 'Practice line',
      nibLabel: 'Nib', on: 'On', off2: 'Off',
      fromBookKicker: 'From the book',
      fromBookTitle: '100 Days of Drawing & Hand-Lettering Korea',
      fromBookSub: '212 pages · 100 scenes · printable A4 PDF · every scene here comes from it',
      fromBookNote: 'Danbi Lab — Cozy Art & Korea Guide Studio. Printable coloring books and practical day-trip guides inspired by everyday Korea. More books, and the full 100 days, live here.',
      keepEyebrow: 'Keep it', saveTitle: 'Save your page',
      saveHint: 'A high-resolution PNG with your paper and a little red seal. Add a name for the seal if you like.',
      sealLabel: 'Name on the seal', formatLabel: 'Format',
      keepGuide: 'Keep the faint guide lines',
      close: 'Close', download: 'Download PNG',
      timelapse: 'Time-lapse', repTitle: 'Watch your drawing come back',
      helpTitle: 'How the studio works',
      gotIt: 'Got it',
      toastClear: 'A fresh sheet',
      toastSaved: 'Saved to your downloads',
      toastNothing: 'Nothing to replay yet — draw a little first',
      toastNoSpeech: 'This browser cannot read text aloud. Try Chrome, Edge or Safari.',
      toastNoVoice: 'No Korean voice on this device — the browser will use its default voice.',
      toastRestored: 'Picked up the drawing you left',
      clearAsk: 'Clear every stroke on this sheet?',
      papers: { hanji: 'Hanji', hwasunji: 'Hwasunji', wongoji: 'Wongoji', dark: 'Dark ink' },
      guides: { scene: 'Scene', word: 'Calligraphy', mandala: 'Mandala', none: 'Blank' },
      brushes: { sumi: 'Sumi brush', watercolor: 'Watercolour', pencil: 'Pencil', gold: 'Gold ink', pen: 'Fine pen', eraser: 'Eraser' },
      words: ['마음 heart', '봄날 spring day', '사랑 love', '평안 peace', '꿈 dream', '서울 Seoul'],
      tips: [
        'The sumi brush reads your speed — slow strokes swell, quick ones taper to a point.',
        'Turn the guide down to 30% and trace its shadow, then hide it and finish from memory.',
        'Four-way symmetry turns a few petals into a full dancheong rosette.',
        'On dark paper the gold ink and the white pen glow — try a moonlit hanok roof.'
      ],
      help: [
        '<b>Brushes</b> — sumi, watercolour, pencil, gold ink, fine pen and eraser. The sumi brush thins as your stroke speeds up.',
        '<b>Paper</b> — hanji, hwasunji, wongoji with its grid, and dark ink paper for gold and white.',
        '<b>Guide</b> — six pencil plates from the book, brush-lettering words, or a mandala to fill in. Slide “Faint” to taste.',
        '<b>Symmetry</b> — 2-way mirrors left to right, 4-way adds up and down, 8-way adds the diagonals.',
        '<b>Zoom</b> — pinch, scroll, or use − and +. Drag with the hand tool to move around.',
        '<b>Save</b> — a high-resolution PNG with your paper and a red seal; or a Danbi postcard.'
      ]
    },
    ko: {
      brandSub: '슬로우 서울 스케치 & 한글 스튜디오',
      kick: '단비랩의 슬로우 서울 스케치 & 한글 스튜디오',
      heroTitle: '한국을 한 장 <em>그려보세요.</em><br>문장을 따라 <em>써보세요.</em>',
      heroLede: '책 속 여섯 장면을 오늘 무료로 열어드려요. 연필 밑그림을 손끝으로 따라 그리고, 빈 한지 위에 먹 붓으로 직접 그려보세요. 붓은 빠르게 지나가면 가늘어집니다. 이어서 다정한 한국어 문장을 손으로 옮겨 쓰고 발음을 들어보세요. 가입 없이, 아무것도 전송되지 않아요.',
      metaTrace: '그리기', metaWrite: '쓰기', metaKeep: '간직하기',
      sketchEyebrow: '스케치 자리',
      studioTitle: '스케치 스튜디오',
      studioSub: '속도에 따라 가늘어지는 먹 붓, 번지는 수채, 연필 결, 금빛 펜 — 한지·화선지·원고지·먹지 위에.',
      stageHint: '밑그림을 따라 그리거나, 가이드를 끄고 자유롭게 그려보세요.',
      capTrace: '따라 그리기 · 다이어리',
      undo: '되돌리기', redo: '다시하기', clear: '지우기', replay: '다시보기', save: '저장',
      brushLabel: '붓', sumi: '먹 붓', watercolour: '수채', pencil: '연필', gold: '금빛', pen: '펜', eraser: '지우개',
      size: '굵기', strength: '진하기',
      paperLabel: '종이', guideLabel: '가이드', guideOpacity: '진하기',
      symmetryLabel: '대칭', off: '끔',
      tipLabel: '팁',
      letterEyebrow: '한글 필사',
      letterTitle: '한글 필사',
      letterSub: '문장을 손으로 옮겨 쓰고, 소리로 들어보세요.',
      listen: '듣기', noteLabel: 'K-컬처 노트', lineLabel: '연습 문장',
      nibLabel: '펜 굵기', on: '켜짐', off2: '꺼짐',
      fromBookKicker: '책에서 나온 장면',
      fromBookTitle: '100일의 한국 그리기 & 손글씨',
      fromBookSub: '212쪽 · 100장면 · 인쇄용 A4 PDF · 여기 장면은 모두 이 책에서 나왔어요',
      fromBookNote: '단비랩 — 코지 아트 & 코리아 가이드 스튜디오의 작업실입니다. 평범한 한국의 일상에서 영감을 받은 인쇄용 컬러링북과 실용적인 당일 여행 가이드를 만듭니다. 100일 전체와 다른 책은 이곳에 있어요.',
      keepEyebrow: '간직하기', saveTitle: '한 장으로 저장',
      saveHint: '종이 질감과 붉은 낙관까지 담은 고해상도 PNG입니다. 낙관에 넣을 이름을 적어보세요.',
      sealLabel: '낙관 이름', formatLabel: '형식',
      keepGuide: '밑그림을 흐리게 남기기',
      close: '닫기', download: 'PNG 내려받기',
      timelapse: '타임랩스', repTitle: '그린 과정을 다시 봅니다',
      helpTitle: '스튜디오 사용법',
      gotIt: '알겠어요',
      toastClear: '새 종이를 폅니다',
      toastSaved: '다운로드 폴더에 저장했어요',
      toastNothing: '아직 되살릴 획이 없어요 — 조금 그려보세요',
      toastNoSpeech: '이 브라우저는 소리내어 읽기를 지원하지 않아요. Chrome, Edge, Safari에서 열어보세요.',
      toastNoVoice: '이 기기에 한국어 음성이 없어 기본 음성으로 읽어요.',
      toastRestored: '하던 그림을 이어서 엽니다',
      clearAsk: '이 종이의 모든 획을 지울까요?',
      papers: { hanji: '한지', hwasunji: '화선지', wongoji: '원고지', dark: '먹지' },
      guides: { scene: '장면', word: '캘리그라피', mandala: '만다라', none: '빈 종이' },
      brushes: { sumi: '먹 붓', watercolor: '수채', pencil: '연필', gold: '금빛 펜', pen: '가는 펜', eraser: '지우개' },
      words: ['마음 마음', '봄날 봄날', '사랑 사랑', '평안 평안', '꿈 꿈', '서울 서울'],
      tips: [
        '먹 붓은 손의 속도를 읽습니다 — 천천히 지나가면 굵게, 빠르게 스치면 가늘게 끝납니다.',
        '가이드를 30%로 낮춰 그림자를 따라 그린 뒤, 가이드를 끄고 기억으로 마무리해 보세요.',
        '4방 대칭으로 몇 장의 꽃잎만 그려도 단청 꽃문양 한 판이 됩니다.',
        '먹지에서는 금빛 펜과 흰 펜이 빛납니다 — 달빛 아래 한옥 지붕을 그려보세요.'
      ],
      help: [
        '<b>붓</b> — 먹 붓, 수채, 연필, 금빛 펜, 가는 펜, 지우개. 먹 붓은 빠르게 지나갈수록 가늘어집니다.',
        '<b>종이</b> — 한지, 화선지, 격자가 있는 원고지, 금빛과 흰색이 살아나는 먹지.',
        '<b>가이드</b> — 책 속 연필 밑그림 6장, 캘리그라피 글씨, 만다라. “진하기”로 농도를 맞추세요.',
        '<b>대칭</b> — 2방은 좌우, 4방은 위아래까지, 8방은 대각선까지 거울처럼 그립니다.',
        '<b>확대</b> — 두 손가락·스크롤·− + 버튼으로 확대하고, 손 도구로 끌어 이동하세요.',
        '<b>저장</b> — 종이 질감과 붉은 낙관이 담긴 고해상도 PNG, 또는 단비랩 엽서.'
      ]
    }
  };
  var LANG = 'en';
  try { if (localStorage.getItem('sk_lang') === 'ko') LANG = 'ko'; } catch (e) {}
  function t(k) { var d = T[LANG]; return d[k] !== undefined ? d[k] : T.en[k]; }

  var PAPERS = [
    { id: 'hanji', base: '#F6EFDF', grain: '#C9B99C', dark: false },
    { id: 'hwasunji', base: '#FDFBF4', grain: '#DCD3C0', dark: false },
    { id: 'wongoji', base: '#FBF6E9', grain: '#B9CFD9', grid: true, dark: false },
    { id: 'dark', base: '#221F1B', grain: '#3A342C', dark: true }
  ];
  var BRUSHES = {
    sumi: { tool: 'sumi', size: 26, color: '#1C1A18' },
    watercolor: { tool: 'watercolor', size: 46, color: '#3F5E9B' },
    pencil: { tool: 'pencil', size: 8, color: '#4A443C' },
    gold: { tool: 'glitter', size: 13, color: '#C79A3F' },
    pen: { tool: 'solid', size: 6, color: '#2B2A28' },
    eraser: { tool: 'eraser', size: 30, color: '#000000' }
  };
  var INKS = ['#1C1A18', '#4A443C', '#A6472F', '#3F5E9B', '#5C7156', '#C79A3F', '#F6EFDF'];
  var WORDS = [
    { kr: '마음', en: 'ma-eum · heart' },
    { kr: '봄날', en: 'bom-nal · a spring day' },
    { kr: '사랑', en: 'sa-rang · love' },
    { kr: '평안', en: 'pyeong-an · peace' },
    { kr: '꿈', en: 'kkum · a dream' },
    { kr: '서울', en: 'seo-ul · Seoul' }
  ];

  var state = {
    day: 0, line: 0, paper: 'hanji', guide: 'scene', word: 0,
    guideOpacity: 0.45, sym: 1, brush: 'sumi', ink: '#1C1A18', letterGuide: true
  };

  var el = {};
  var sketch = null, letter = null;
  var sceneImg = null;
  var paperCache = {};
  var stash = {};
  var replay = { on: false, timer: null };
  var toastTimer = null;

  function $(s) { return document.querySelector(s); }
  function $$(s) { return Array.prototype.slice.call(document.querySelectorAll(s)); }
  function toast(m) {
    el.toast.textContent = m;
    el.toast.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('is-on'); }, 2600);
  }

  /* --------------------------------------------------------------- paper */
  function paperCanvas(id) {
    if (paperCache[id]) return paperCache[id];
    var p = PAPERS.filter(function (x) { return x.id === id; })[0] || PAPERS[0];
    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    g.fillStyle = p.base;
    g.fillRect(0, 0, W, H);

    if (!p.dark) {
      /* soft fibre blotches */
      for (var i = 0; i < 420; i++) {
        g.fillStyle = 'rgba(150,120,80,' + (Math.random() * 0.018) + ')';
        var r = 5 + Math.random() * 26;
        g.beginPath(); g.arc(Math.random() * W, Math.random() * H, r, 0, Math.PI * 2); g.fill();
      }
      /* fibres */
      g.lineWidth = 0.8;
      for (var k = 0; k < 2600; k++) {
        var x = Math.random() * W, y = Math.random() * H;
        var l = 3 + Math.random() * 14, a = Math.random() * Math.PI;
        g.strokeStyle = 'rgba(120,98,70,' + (0.05 + Math.random() * 0.08) + ')';
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
        g.stroke();
      }
    } else {
      for (var d = 0; d < 1400; d++) {
        g.fillStyle = 'rgba(255,240,210,' + (Math.random() * 0.03) + ')';
        g.fillRect(Math.random() * W, Math.random() * H, 1.4, 1.4);
      }
      var vg = g.createRadialGradient(W * 0.5, H * 0.45, W * 0.2, W * 0.5, H * 0.5, W * 0.8);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(0,0,0,.35)');
      g.fillStyle = vg; g.fillRect(0, 0, W, H);
    }

    if (p.grid) {
      g.strokeStyle = 'rgba(120,150,170,.38)';
      g.lineWidth = 1;
      var step = 100;
      for (var gx = step; gx < W; gx += step) {
        g.beginPath(); g.moveTo(gx + 0.5, 0); g.lineTo(gx + 0.5, H); g.stroke();
      }
      for (var gy = step; gy < H; gy += step) {
        g.beginPath(); g.moveTo(0, gy + 0.5); g.lineTo(W, gy + 0.5); g.stroke();
      }
      g.strokeStyle = 'rgba(166,71,47,.3)';
      g.lineWidth = 2;
      g.beginPath(); g.moveTo(W - 90.5, 0); g.lineTo(W - 90.5, H); g.stroke();
    }
    paperCache[id] = c;
    return c;
  }

  function guideColor() {
    return state.paper === 'dark' ? 'rgba(240,228,200,' : 'rgba(70,58,46,';
  }

  function drawGuide(ctx, w, h, alpha) {
    if (state.guide === 'none' || alpha <= 0.01) return;
    ctx.save();
    if (state.guide === 'scene' && sceneImg) {
      var s = Math.min(w / sceneImg.naturalWidth, h / sceneImg.naturalHeight) * 1.0;
      var dw = sceneImg.naturalWidth * s, dh = sceneImg.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.globalCompositeOperation = state.paper === 'dark' ? 'screen' : 'multiply';
      ctx.drawImage(sceneImg, (w - dw) / 2, (h - dh) / 2, dw, dh);
    } else if (state.guide === 'word') {
      var word = WORDS[state.word] || WORDS[0];
      ctx.globalAlpha = alpha;
      ctx.fillStyle = guideColor() + '1)';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '400 ' + Math.round(w * 0.3) + 'px "Nanum Brush Script", "Gowun Dodum", serif';
      ctx.fillText(word.kr, w / 2, h * 0.42);
      ctx.font = '400 ' + Math.round(w * 0.045) + 'px "Gowun Dodum", sans-serif';
      ctx.globalAlpha = alpha * 0.8;
      ctx.fillText(word.en, w / 2, h * 0.66);
    } else if (state.guide === 'mandala') {
      var cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.46;
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = guideColor() + '1)';
      ctx.lineWidth = Math.max(1, w * 0.0016);
      var rings = [0.22, 0.42, 0.62, 0.82, 1];
      rings.forEach(function (k) {
        ctx.beginPath(); ctx.arc(cx, cy, R * k, 0, Math.PI * 2); ctx.stroke();
      });
      for (var i = 0; i < 12; i++) {
        var a = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * R * 0.2, cy + Math.sin(a) * R * 0.2);
        ctx.lineTo(cx + Math.cos(a) * R, cy + Math.sin(a) * R);
        ctx.stroke();
        /* a petal between the rings */
        var a2 = a + Math.PI / 12;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * R * 0.42, cy + Math.sin(a) * R * 0.42);
        ctx.quadraticCurveTo(cx + Math.cos(a2) * R * 0.62, cy + Math.sin(a2) * R * 0.62,
          cx + Math.cos(a + Math.PI / 6) * R * 0.42, cy + Math.sin(a + Math.PI / 6) * R * 0.42);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function sketchBackground(ctx, w, h) {
    ctx.drawImage(paperCanvas(state.paper), 0, 0, w, h);
    drawGuide(ctx, w, h, state.guideOpacity * (state.guide === 'scene' ? 0.85 : 1));
  }

  /* ----------------------------------------------------------- letter bg */
  function letterBackground(ctx, w, h) {
    ctx.fillStyle = '#FBF7EE';
    ctx.fillRect(0, 0, w, h);
    for (var i = 0; i < 300; i++) {
      ctx.fillStyle = 'rgba(150,120,80,' + (Math.random() * 0.018) + ')';
      ctx.beginPath(); ctx.arc(Math.random() * w, Math.random() * h, 4 + Math.random() * 18, 0, Math.PI * 2); ctx.fill();
    }
    /* margin + ruled lines */
    ctx.strokeStyle = 'rgba(166,71,47,.25)';
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(w * 0.085, h * 0.06); ctx.lineTo(w * 0.085, h * 0.94); ctx.stroke();
    ctx.strokeStyle = 'rgba(150,130,100,.35)';
    ctx.lineWidth = 1;
    for (var y = h * 0.2; y < h * 0.95; y += h * 0.2) {
      ctx.beginPath(); ctx.moveTo(w * 0.06, y + 0.5); ctx.lineTo(w * 0.95, y + 0.5); ctx.stroke();
    }
    if (!state.letterGuide) return;
    var d = DATA[state.day];
    if (!d) return;
    var text = state.line === 0 ? d.kr : d.kr2;
    var fs = Math.round(w * 0.082);
    ctx.font = '400 ' + fs + 'px "Gowun Dodum", "Malgun Gothic", sans-serif';
    ctx.fillStyle = 'rgba(120,102,80,.36)';
    ctx.textBaseline = 'middle';
    var maxW = w * 0.82;
    var words = text.split(' ');
    var lines = [], line = '';
    for (var wi = 0; wi < words.length; wi++) {
      var test = line ? line + ' ' + words[wi] : words[wi];
      if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = words[wi]; }
      else line = test;
    }
    if (line) lines.push(line);
    var startY = h / 2 - (lines.length - 1) * fs * 0.8;
    for (var li = 0; li < lines.length; li++) {
      ctx.textAlign = 'center';
      ctx.fillText(lines[li], w / 2, startY + li * fs * 1.6);
    }
  }

  /* ------------------------------------------------------------- engine */
  function ensureEngines() {
    if (!sketch) {
      sketch = window.DanbiPaint({
        canvas: el.pad, wrap: el.sketchStage, boardColor: '#E5DBC9', paperColor: '#F6EFDF',
        maxUndo: 34,
        onHistory: syncButtons,
        onActionChange: function () { syncButtons(); },
        onHover: moveCursor,
        onZoom: syncZoom
      });
      sketch.useBlank(W, H);
      sketch.setBackground(sketchBackground);
      window.__sketchEngine = sketch;
    }
    if (!letter) {
      letter = window.DanbiPaint({
        canvas: el.letterPad, wrap: el.letterStage, boardColor: '#EFE6D5', paperColor: '#FBF7EE',
        maxUndo: 34,
        onHistory: function () { el.letterUndo.disabled = !letter.canUndo(); }
      });
      letter.useBlank(LW, LH);
      letter.setBackground(letterBackground);
      letter.setBrush({ tool: 'solid', color: '#2B2A28', size: 6 });
    }
  }

  function syncButtons() {
    if (!sketch) return;
    el.undoBtn.disabled = !sketch.canUndo();
    el.redoBtn.disabled = !sketch.canRedo();
  }
  function syncZoom() {
    if (!sketch || !sketch.isReady()) { el.zoomLevel.textContent = 'Fit'; return; }
    var r = sketch.getZoomRatio();
    el.zoomLevel.textContent = Math.abs(r - 1) < 0.03 ? 'Fit' : Math.round(r * 100) + '%';
  }
  function moveCursor(p, e) {
    if (!p || !e || e.pointerType !== 'mouse') { el.brushCursor.hidden = true; return; }
    var b = sketch.getBrush();
    if (b.tool === 'pan') { el.brushCursor.hidden = true; return; }
    var r = el.sketchStage.getBoundingClientRect();
    el.brushCursor.hidden = false;
    el.brushCursor.style.width = b.size + 'px';
    el.brushCursor.style.height = b.size + 'px';
    el.brushCursor.style.left = (e.clientX - r.left) + 'px';
    el.brushCursor.style.top = (e.clientY - r.top) + 'px';
  }

  /* --------------------------------------------------------------- i18n */
  function applyLang() {
    document.body.className = LANG === 'ko' ? 'ko' : 'en';
    document.documentElement.lang = LANG;
    $$('[data-i18n]').forEach(function (n) { n.textContent = t(n.getAttribute('data-i18n')); });
    $$('[data-i18n-html]').forEach(function (n) { n.innerHTML = t(n.getAttribute('data-i18n-html')); });
    $$('.lang button').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lang') === LANG ? 'true' : 'false'); });
    renderPaperChips();
    renderGuideTabs();
    renderWords();
    renderInks();
    el.brushName.textContent = t('brushes')[state.brush] || '';
    el.paperName.textContent = t('papers')[state.paper];
    el.symName.textContent = state.sym === 1 ? t('off') : state.sym + '-way';
    if (el.helpList) el.helpList.innerHTML = t('help').map(function (x) { return '<li>' + x + '</li>'; }).join('');
    renderDay();
    renderSentence();
    if (sketch) { sketch.setBackground(sketchBackground); }
    if (letter) { letter.setBackground(letterBackground); }
    document.title = (LANG === 'ko' ? '슬로우 서울 스케치 & 한글 스튜디오' : 'Slow Seoul Sketch & Hangul Studio') + ' · Danbi Lab';
  }

  /* -------------------------------------------------------------- chips */
  function renderDay() {
    el.daybar.innerHTML = DATA.map(function (d, i) {
      return '<button type="button" role="tab" class="chip' + (i === state.day ? ' on' : '') + '" data-day="' + i +
        '" aria-selected="' + (i === state.day) + '"><span class="num">' + String(d.day).padStart(2, '0') + '</span><span>' +
        (LANG === 'ko' ? d.title_kr : d.title_en) + '</span></button>';
    }).join('');
  }
  function renderPaperChips() {
    el.paperRow.innerHTML = PAPERS.map(function (p) {
      return '<button type="button" class="chip-s' + (state.paper === p.id ? ' on' : '') + '" data-paper="' + p.id + '">' + t('papers')[p.id] + '</button>';
    }).join('');
  }
  function renderGuideTabs() {
    var list = ['scene', 'word', 'mandala', 'none'];
    el.guideTabs.innerHTML = list.map(function (g) {
      return '<button type="button" class="chip-s' + (state.guide === g ? ' on' : '') + '" data-guide="' + g + '">' + t('guides')[g] + '</button>';
    }).join('');
  }
  function renderWords() {
    el.wordRow.style.display = state.guide === 'word' ? 'flex' : 'none';
    el.wordRow.innerHTML = WORDS.map(function (w, i) {
      return '<button type="button" class="chip-s' + (state.word === i ? ' on' : '') + '" data-word="' + i + '">' + w.kr + '</button>';
    }).join('');
  }
  function renderInks() {
    el.inkRow.innerHTML = INKS.map(function (c) {
      return '<button type="button" class="ink" data-ink="' + c + '" style="background:' + c + '" aria-pressed="' + (state.ink.toLowerCase() === c.toLowerCase()) + '" aria-label="' + c + '"></button>';
    }).join('') + '<span class="ink custom" title="Mix"><input type="color" id="inkCustom" value="' + state.ink + '" aria-label="Pick any ink colour"></span>';
  }

  /* --------------------------------------------------------------- scene */
  function selectDay(i) {
    if (i === state.day) return;
    if (sketch && sketch.hasPaint()) {
      try { stash[state.day] = sketch.paintCanvas().toDataURL('image/webp', 0.8); } catch (e) {}
    }
    state.day = i;
    state.line = 0;
    renderDay();
    renderSentence();
    loadScene();
    if (sketch) {
      sketch.loadPaintImage === undefined;
      var saved = stash[i];
      sketch.clear(false);
      sketch.resetHistory();
      if (saved) {
        var img = new Image();
        img.onload = function () { sketch.loadPaintImage(img); sketch.resetHistory(); syncButtons(); };
        img.src = saved;
      }
      syncButtons();
    }
    if (letter) { letter.clear(false); letter.resetHistory(); }
    el.tipText.textContent = t('tips')[i % t('tips').length];
  }

  function loadScene() {
    var d = DATA[state.day];
    if (!d) return;
    var img = new Image();
    img.onload = function () {
      sceneImg = img;
      if (sketch) sketch.setBackground(sketchBackground);
      el.guideBadge.textContent = LANG === 'ko' ? d.title_kr : d.title_en;
      el.guideName.textContent = state.guide === 'scene'
        ? (LANG === 'ko' ? d.title_kr : d.title_en)
        : t('guides')[state.guide];
    };
    img.src = d.img;
    el.capTitle.textContent = 'Day ' + String(d.day).padStart(2, '0') + ' · ' + (LANG === 'ko' ? d.title_kr : d.title_en);
    el.capPlace.textContent = ' — ' + (LANG === 'ko' ? d.place_ko : d.place_en);
  }

  function renderSentence() {
    var d = DATA[state.day];
    if (!d) return;
    var l = state.line === 0 ? '' : '2';
    el.sentDay.textContent = 'Day ' + String(d.day).padStart(2, '0');
    el.sentPlace.textContent = LANG === 'ko' ? d.place_ko : d.place_en;
    el.sentKr.textContent = d['kr' + l];
    el.sentRoman.textContent = d['roman' + l];
    el.sentEn.textContent = d['en' + l];
    el.sentNote.textContent = LANG === 'ko' ? d.note_ko : d.note_en;
    $$('.line-switch button').forEach(function (b) { b.classList.toggle('on', Number(b.dataset.line) === state.line); });
    if (letter) { letter.setBackground(letterBackground); letter.render(); }
  }

  /* --------------------------------------------------------------- speech */
  var voices = [];
  function loadVoices() { try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
  }
  function speak() {
    var d = DATA[state.day];
    if (!d) return;
    var text = state.line === 0 ? d.kr : d.kr2;
    if (!('speechSynthesis' in window) || !window.SpeechSynthesisUtterance) { toast(t('toastNoSpeech')); return; }
    loadVoices();
    var u = new SpeechSynthesisUtterance(text);
    u.lang = 'ko-KR'; u.rate = 0.86; u.pitch = 1.02;
    var ko = voices.filter(function (v) { return /^ko/i.test(v.lang) || /korean/i.test(v.name); })[0];
    if (ko) u.voice = ko;
    var btn = el.listenBtn;
    u.onstart = function () { btn.classList.add('playing'); };
    u.onend = function () { btn.classList.remove('playing'); };
    u.onerror = function () { btn.classList.remove('playing'); };
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(u);
    el.speechNote.textContent = ko ? '' : t('toastNoVoice');
    el.speechNote.classList.toggle('on', !ko);
  }

  /* ---------------------------------------------------------------- save */
  function sealText() {
    var name = el.sealName ? el.sealName.value.trim() : '';
    if (!name) return '단비';
    var ko = name.replace(/[^\uAC00-\uD7A3]/g, '');
    if (ko.length >= 2) return ko.slice(0, 2);
    if (ko.length === 1) return ko;
    return name.slice(0, 3).toUpperCase();
  }
  function drawSeal(ctx, cx, cy, r, text) {
    ctx.save();
    ctx.fillStyle = '#B4402F';
    ctx.beginPath();
    if (ctx.roundRect) ctx.roundRect(cx - r, cy - r, r * 2, r * 2, r * 0.18);
    else ctx.rect(cx - r, cy - r, r * 2, r * 2);
    ctx.fill();
    ctx.fillStyle = '#FBF2E4';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    var chars = text.split('');
    var fs = r * (chars.length > 1 ? 0.78 : 1.1);
    ctx.font = '700 ' + Math.round(fs) + 'px "Gowun Dodum", "Malgun Gothic", sans-serif';
    if (chars.length > 1) {
      ctx.fillText(chars[0], cx, cy - r * 0.4);
      ctx.fillText(chars[1], cx, cy + r * 0.42);
    } else {
      ctx.fillText(chars[0], cx, cy + r * 0.06);
    }
    ctx.restore();
  }
  function fmtDate() {
    var d = new Date(), p = function (n) { return n < 10 ? '0' + n : '' + n; };
    return d.getFullYear() + '.' + p(d.getMonth() + 1) + '.' + p(d.getDate());
  }

  function compose(fmt, keepGuide) {
    var d = DATA[state.day];
    var S = fmt === 'postcard' ? 1240 : 1800;
    var cv = document.createElement('canvas');
    if (fmt === 'postcard') { cv.width = 1240; cv.height = 1754; }
    else { cv.width = S; cv.height = S; }
    var c = cv.getContext('2d');

    if (fmt === 'postcard') {
      c.fillStyle = '#F7F1E4'; c.fillRect(0, 0, cv.width, cv.height);
      for (var i = 0; i < 2200; i++) {
        c.fillStyle = 'rgba(96,76,50,' + (Math.random() * 0.03) + ')';
        c.fillRect(Math.random() * cv.width, Math.random() * cv.height, 1.2, 1.2);
      }
      c.strokeStyle = 'rgba(42,36,32,.32)'; c.lineWidth = 1;
      c.strokeRect(28.5, 28.5, cv.width - 57, cv.height - 57);
      c.fillStyle = '#A8874E';
      c.font = '700 15px "Plus Jakarta Sans", sans-serif';
      c.fillText('DANBI  LAB', 64, 80);
      c.fillStyle = '#8B7F70';
      c.font = '500 12px "Plus Jakarta Sans", sans-serif';
      c.textAlign = 'right';
      c.fillText('SLOW SEOUL SKETCH STUDIO', cv.width - 64, 80);
      c.textAlign = 'left';

      var topY = 138, botY = cv.height - 420;
      var maxH = botY - topY;
      var aw = 860;
      if (aw > maxH) aw = maxH;
      var ax = (cv.width - aw) / 2, ay = topY + (maxH - aw) / 2;
      c.save();
      c.shadowColor = 'rgba(70,52,30,.3)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
      c.fillStyle = '#fff'; c.fillRect(ax - 12, ay - 12, aw + 24, aw + 24);
      c.restore();
      var inner = document.createElement('canvas');
      inner.width = aw; inner.height = aw;
      var ic = inner.getContext('2d');
      ic.drawImage(paperCanvas(state.paper), 0, 0, aw, aw);
      if (keepGuide) drawGuide(ic, aw, aw, state.guideOpacity * 0.55);
      ic.drawImage(sketch.paintCanvas(), 0, 0, aw, aw);
      c.drawImage(inner, ax, ay, aw, aw);
      c.strokeStyle = 'rgba(42,36,32,.09)'; c.strokeRect(ax - 12.5, ay - 12.5, aw + 25, aw + 25);

      var ty = cv.height - 330;
      c.fillStyle = '#191512';
      c.font = '600 42px "Fraunces", Georgia, serif';
      c.fillText(LANG === 'ko' ? d.title_kr : d.title_en, 64, ty);
      c.fillStyle = '#6B5E4E';
      c.font = '400 18px "Plus Jakarta Sans", sans-serif';
      c.fillText('Day ' + String(d.day).padStart(2, '0') + ' · ' + (LANG === 'ko' ? d.place_ko : d.place_en), 64, ty + 34);
      c.strokeStyle = 'rgba(42,36,32,.24)';
      c.beginPath(); c.moveTo(64, ty + 62); c.lineTo(cv.width - 64, ty + 62); c.stroke();
      c.fillStyle = '#8B7F70';
      c.font = '400 12px "Plus Jakarta Sans", sans-serif';
      c.fillText(fmtDate() + ' · slowseoul · danbi lab', 64, ty + 92);
      drawSeal(c, cv.width - 104, ty + 56, 26, sealText());
      return cv;
    }

    /* plain sketch page with the paper, a thin margin and the seal */
    c.drawImage(paperCanvas(state.paper), 0, 0, cv.width, cv.height);
    if (keepGuide) {
      var gtmp = document.createElement('canvas');
      gtmp.width = S; gtmp.height = S;
      var gctx = gtmp.getContext('2d');
      drawGuide(gctx, S, S, state.guideOpacity * 0.5);
      c.drawImage(gtmp, 0, 0);
    }
    c.drawImage(sketch.paintCanvas(), 0, 0, cv.width, cv.height);
    c.strokeStyle = state.paper === 'dark' ? 'rgba(240,228,200,.22)' : 'rgba(70,58,46,.22)';
    c.lineWidth = 2;
    c.strokeRect(30, 30, cv.width - 60, cv.height - 60);
    var col = state.paper === 'dark' ? 'rgba(244,234,214,.75)' : 'rgba(70,58,46,.62)';
    c.fillStyle = col;
    c.font = '500 22px "Plus Jakarta Sans", sans-serif';
    c.fillText('Day ' + String(d.day).padStart(2, '0') + ' · ' + (LANG === 'ko' ? d.title_kr : d.title_en), 62, cv.height - 74);
    c.font = '400 17px "Plus Jakarta Sans", sans-serif';
    c.fillStyle = state.paper === 'dark' ? 'rgba(244,234,214,.5)' : 'rgba(70,58,46,.42)';
    c.fillText('danbi lab · slow seoul · ' + fmtDate(), 62, cv.height - 46);
    drawSeal(c, cv.width - 96, cv.height - 96, 42, sealText());
    return cv;
  }

  function openSave() {
    if (!sketch) return;
    try { el.sealName.value = localStorage.getItem('sk_seal') || ''; } catch (e) {}
    drawPreview();
    openModal('saveModal');
  }
  function drawPreview() {
    var cv = compose($$('.seg-btn.on')[0].dataset.fmt, el.keepGuide.checked);
    var pv = el.savePreview;
    pv.width = 520;
    pv.height = Math.round(520 * cv.height / cv.width);
    var c = pv.getContext('2d');
    c.fillStyle = '#fff'; c.fillRect(0, 0, pv.width, pv.height);
    c.drawImage(cv, 0, 0, pv.width, pv.height);
  }
  function download(cv, name) {
    cv.toBlob(function (b) {
      if (!b) return;
      var url = URL.createObjectURL(b);
      var a = document.createElement('a');
      a.href = url; a.download = name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
    }, 'image/png');
  }

  /* -------------------------------------------------------------- replay */
  function openReplay() {
    if (!sketch) return;
    if (!sketch.actionCount()) { toast(t('toastNothing')); return; }
    openModal('replayModal');
    var c = el.replayCanvas;
    var w = Math.min(560, window.innerWidth - 90);
    c.width = w; c.height = Math.round(w * H / W);
    playReplay();
  }
  function playReplay() {
    if (!sketch) return;
    stopReplay();
    var list = sketch.actions();
    var c = el.replayCanvas;
    var ctx = c.getContext('2d');
    var sc = c.width / W;
    var total = list.length, step = 0;
    replay.on = true;
    var tick = function () {
      if (!replay.on) return;
      step++;
      sketch.renderActions(ctx, list, step, { scale: sc, paper: '#FBF7EF' });
      el.replayBar.style.width = Math.round(step / total * 100) + '%';
      if (step >= total) { replay.on = false; return; }
      replay.timer = setTimeout(tick, Math.max(110, 900 / total));
    };
    replay.timer = setTimeout(tick, 150);
  }
  function stopReplay() { replay.on = false; clearTimeout(replay.timer); }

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

  /* --------------------------------------------------------------- brush */
  function setBrush(id) {
    state.brush = id;
    var b = BRUSHES[id];
    var color = b.tool === 'eraser' ? '#000000' : (id === 'gold' ? '#C79A3F' : state.ink);
    if (id === 'gold') color = '#C79A3F';
    state.ink = b.tool === 'eraser' ? state.ink : (id === 'gold' ? '#C79A3F' : (PAPERS.filter(function (p) { return p.id === state.paper; })[0].dark && id !== 'pencil' ? '#F6EFDF' : b.color));
    el.sizeRange.value = b.size;
    if (sketch) sketch.setBrush({ tool: b.tool, size: b.size, color: state.ink, opacity: Number(el.opacityRange.value) / 100 });
    $$('.brush').forEach(function (x) { x.classList.toggle('on', x.dataset.brush === id); });
    el.brushName.textContent = t('brushes')[id] || '';
    renderInks();
  }

  /* ---------------------------------------------------------------- init */
  function bind() {
    el = {
      daybar: $('#daybar'), pad: $('#pad'), sketchStage: $('#sketchStage'), brushCursor: $('#brushCursor'),
      guideBadge: $('#guideBadge'), zoomLevel: $('#zoomLevel'), handBtn: $('#handBtn'), stageHint: $('#stageHint'),
      capTitle: $('#capTitle'), capPlace: $('#capPlace'), tipText: $('#tipText'),
      undoBtn: $('#undoBtn'), redoBtn: $('#redoBtn'),
      brushGrid: $('#brushGrid'), brushName: $('#brushName'), inkRow: $('#inkRow'),
      sizeRange: $('#sizeRange'), opacityRange: $('#opacityRange'),
      paperRow: $('#paperRow'), paperName: $('#paperName'),
      guideTabs: $('#guideTabs'), wordRow: $('#wordRow'), guideName: $('#guideName'), guideRange: $('#guideRange'),
      symRow: $('#symRow'), symName: $('#symName'),
      letterStage: $('#letterStage'), letterPad: $('#letterPad'), letterUndo: $('#letterUndo'),
      sentDay: $('#sentDay'), sentPlace: $('#sentPlace'), sentKr: $('#sentKr'), sentRoman: $('#sentRoman'),
      sentEn: $('#sentEn'), sentNote: $('#sentNote'), listenBtn: $('#listenBtn'), speechNote: $('#speechNote'),
      helpList: $('#helpList'), toast: $('#toast'),
      savePreview: $('#savePreview'), sealName: $('#sealName'), keepGuide: $('#keepGuide'),
      replayCanvas: $('#replayCanvas'), replayBar: $('#replayBar')
    };

    ensureEngines();
    applyLang();
    loadScene();
    setBrush('sumi');
    el.tipText.textContent = t('tips')[0];
    setTimeout(function () { el.stageHint.classList.add('is-faint'); }, 5200);

    el.daybar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip') : null;
      if (b) selectDay(Number(b.dataset.day));
    });
    el.brushGrid.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.brush') : null;
      if (b) setBrush(b.dataset.brush);
    });
    el.inkRow.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.ink') : null;
      if (!b || b.classList.contains('custom')) return;
      state.ink = b.dataset.ink;
      if (sketch) sketch.setBrush({ color: state.ink });
      renderInks();
    });
    el.inkRow.addEventListener('input', function (e) {
      if (e.target.id === 'inkCustom') {
        state.ink = e.target.value;
        if (sketch) sketch.setBrush({ color: state.ink });
        renderInks();
      }
    });
    el.sizeRange.addEventListener('input', function () { if (sketch) sketch.setBrush({ size: Number(el.sizeRange.value) }); });
    el.opacityRange.addEventListener('input', function () { if (sketch) sketch.setBrush({ opacity: Number(el.opacityRange.value) / 100 }); });

    el.paperRow.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip-s') : null;
      if (!b) return;
      state.paper = b.dataset.paper;
      var p = PAPERS.filter(function (x) { return x.id === state.paper; })[0];
      if (p.dark && state.ink === '#1C1A18') state.ink = '#F6EFDF';
      if (!p.dark && state.ink === '#F6EFDF') state.ink = '#1C1A18';
      if (sketch) sketch.setBrush({ color: state.ink });
      renderPaperChips(); renderInks();
      el.paperName.textContent = t('papers')[state.paper];
      sketch.setBackground(sketchBackground);
    });
    el.guideTabs.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip-s') : null;
      if (!b) return;
      state.guide = b.dataset.guide;
      renderGuideTabs(); renderWords();
      var d = DATA[state.day];
      el.guideName.textContent = state.guide === 'scene'
        ? (LANG === 'ko' ? d.title_kr : d.title_en) : t('guides')[state.guide];
      el.guideBadge.textContent = el.guideName.textContent;
      sketch.setBackground(sketchBackground);
    });
    el.wordRow.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip-s') : null;
      if (!b) return;
      state.word = Number(b.dataset.word);
      renderWords();
      el.guideName.textContent = WORDS[state.word].kr;
      el.guideBadge.textContent = WORDS[state.word].kr + ' · ' + WORDS[state.word].en;
      sketch.setBackground(sketchBackground);
    });
    el.guideRange.addEventListener('input', function () {
      state.guideOpacity = Number(el.guideRange.value) / 100;
      sketch.setBackground(sketchBackground);
    });
    el.symRow.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.chip-s') : null;
      if (!b) return;
      state.sym = Number(b.dataset.sym);
      $$('#symRow .chip-s').forEach(function (x) { x.classList.toggle('on', Number(x.dataset.sym) === state.sym); });
      el.symName.textContent = state.sym === 1 ? t('off') : state.sym + '-way';
      sketch.setBrush({ symmetry: state.sym });
    });

    el.undoBtn.addEventListener('click', function () { sketch.undo(); syncButtons(); });
    el.redoBtn.addEventListener('click', function () { sketch.redo(); syncButtons(); });
    $('#clearBtn').addEventListener('click', function () {
      if (!sketch.hasPaint()) { toast(t('toastClear')); return; }
      if (!window.confirm(t('clearAsk'))) return;
      sketch.clear(); syncButtons(); toast(t('toastClear'));
    });
    $('#replayBtn').addEventListener('click', openReplay);
    $('#saveBtn').addEventListener('click', openSave);
    $('#playBtn').addEventListener('click', playReplay);

    $$('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.zoom;
        if (k === 'in') sketch.zoomAt(1.35);
        else if (k === 'out') sketch.zoomAt(1 / 1.35);
        else if (k === '100') sketch.fit();
        else if (k === 'hand') {
          var pan = sketch.getBrush().tool === 'pan';
          sketch.setBrush({ tool: pan ? BRUSHES[state.brush].tool : 'pan' });
          el.handBtn.classList.toggle('is-on', !pan);
          el.pad.classList.toggle('is-hand', !pan);
        }
        syncZoom();
      });
    });

    /* lettering */
    $('#nibRow').addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (!b) return;
      $$('#nibRow button').forEach(function (x) { x.classList.toggle('on', x === b); });
      letter.setBrush({ size: Number(b.dataset.nib) });
    });
    $('#letterGuideToggle').addEventListener('click', function () {
      state.letterGuide = !state.letterGuide;
      this.classList.toggle('on', state.letterGuide);
      this.textContent = state.letterGuide ? t('on') : t('off2');
      letter.setBackground(letterBackground);
    });
    el.letterUndo.addEventListener('click', function () { letter.undo(); el.letterUndo.disabled = !letter.canUndo(); });
    $('#letterClear').addEventListener('click', function () { letter.clear(); el.letterUndo.disabled = false; });
    el.listenBtn.addEventListener('click', speak);
    $$('.line-switch button').forEach(function (b) {
      b.addEventListener('click', function () {
        state.line = Number(b.dataset.line);
        renderSentence();
      });
    });

    /* save modal */
    document.querySelectorAll('.seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        document.querySelectorAll('.seg-btn').forEach(function (x) { x.classList.toggle('on', x === b); });
        drawPreview();
      });
    });
    ['sealName', 'keepGuide'].forEach(function (k) {
      var n = document.getElementById(k);
      n.addEventListener('input', drawPreview);
      n.addEventListener('change', drawPreview);
    });
    $('#downloadBtn').addEventListener('click', function () {
      try { localStorage.setItem('sk_seal', el.sealName.value.trim()); } catch (e) {}
      var fmt = document.querySelector('.seg-btn.on').dataset.fmt;
      var cv = compose(fmt, el.keepGuide.checked);
      var d = DATA[state.day];
      download(cv, 'danbi-slow-seoul-day' + String(d.day).padStart(2, '0') + (fmt === 'postcard' ? '-postcard' : '') + '.png');
      toast(t('toastSaved'));
      closeModal($('#saveModal'));
    });

    /* modals */
    $$('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) {
        if (e.target === m || (e.target.closest && e.target.closest('[data-close]'))) closeModal(m);
      });
    });
    $('#helpBtn').addEventListener('click', function () { $('#helpSheet').hidden = false; });
    $$('[data-help-close]').forEach(function (b) { b.addEventListener('click', function () { $('#helpSheet').hidden = true; }); });

    $$('.lang button').forEach(function (b) {
      b.addEventListener('click', function () {
        LANG = b.dataset.lang;
        try { localStorage.setItem('sk_lang', LANG); } catch (e) {}
        applyLang();
      });
    });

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
      if (k === '1') setBrush('sumi');
      else if (k === '2') setBrush('watercolor');
      else if (k === '3') setBrush('pencil');
      else if (k === '4') setBrush('gold');
      else if (k === '5') setBrush('pen');
      else if (k === 'e') setBrush('eraser');
      else if (k === 'm') el.handBtn.click();
      else if (k === '+' || k === '=') { sketch.zoomAt(1.3); syncZoom(); }
      else if (k === '-') { sketch.zoomAt(1 / 1.3); syncZoom(); }
      else if (k === '0') { sketch.fit(); syncZoom(); }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bind);
  else bind();
})();
