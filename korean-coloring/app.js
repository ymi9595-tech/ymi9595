/* ===================================================================
   Danbi Lab · free Korean coloring pages — studio glue
   Engine: engine.js (window.DanbiPaint)
   =================================================================== */
(function () {
  'use strict';

  var PAGES = [
    { slug: 'jangdokdae', title: 'Jangdokdae jars', en: 'Jangdokdae jars under the persimmon tree', img: 'img/jangdokdae.webp', book: true },
    { slug: 'hanok-tea', title: 'Hanok tea table', en: 'A tea table in a hanok room', img: 'img/hanok-tea.webp', book: true },
    { slug: 'ricefield', title: 'Golden rice field', en: 'A golden rice field at harvest', img: 'img/ricefield.webp', book: true },
    /* 2026-12-01: 겨울 · 설날 테마 세 장 (단비랩이 직접 그린 선화 SVG) */
    { slug: 'seollal', title: 'Seollal tteokguk', en: 'A bowl of rice-cake soup and a lucky pouch for Seollal', img: 'img/seollal.svg?v=2', winter: true },
    { slug: 'snow-hanok', title: 'Snow on the eaves', en: 'Snow falling past a hanok roof and its lattice window', img: 'img/snow-hanok.svg?v=2', winter: true },
    { slug: 'winter-snacks', title: 'Bungeoppang & hotteok', en: 'Fish bread and sweet pancakes on a winter tray', img: 'img/winter-snacks.svg?v=2', winter: true }
  ];

  var THEMES = [
    {
      id: 'obang', name: 'Obangsaek',
      colors: [
        ['#2F4B7C', 'Indigo blue'], ['#3B6398', 'Sky blue'], ['#8FB3D9', 'Pale blue'],
        ['#B03A2E', 'Vermilion'], ['#D9614C', 'Coral red'], ['#EFA396', 'Peach'],
        ['#E0A94E', 'Hwang gold'], ['#F3D08A', 'Soft gold'], ['#FBF7EE', 'Paper white'],
        ['#2B2B2B', 'Ink black']
      ]
    },
    {
      id: 'dancheong', name: 'Dancheong',
      colors: [
        ['#1F6F5C', 'Pine green'], ['#2E8B7A', 'Jade'], ['#9FD3C7', 'Celadon'],
        ['#B3432F', 'Dancheong red'], ['#D46A4E', 'Clay'], ['#E8A33D', 'Ochre'],
        ['#2F5FA0', 'Cobalt'], ['#7BA7C9', 'Faded blue'], ['#F6E7C8', 'Hwangto'],
        ['#3A2E26', 'Dark wood']
      ]
    },
    {
      id: 'celadon', name: 'Celadon',
      colors: [
        ['#DCE9E2', 'Mist'], ['#BFD8CF', 'Pale celadon'], ['#9FC4B6', 'Celadon'],
        ['#6E9C8C', 'Goryeo green'], ['#4E7C6F', 'Deep jade'], ['#8DBFBD', 'Water'],
        ['#6D9EA8', 'Blue celadon'], ['#E8EFE6', 'Rice paper'], ['#C9BEA6', 'Straw'],
        ['#3F4A42', 'Ink green']
      ]
    },
    {
      id: 'hanbok', name: 'Hanbok pastel',
      colors: [
        ['#F6CFCC', 'Soft pink'], ['#EFAFAE', 'Blush'], ['#DB8C99', 'Rose'],
        ['#F7E4CB', 'Cream'], ['#F0CE95', 'Apricot'], ['#E8B7C8', 'Lilac pink'],
        ['#CFC8E8', 'Lilac'], ['#BFD8E8', 'Powder blue'], ['#CBD8C2', 'Soft green'],
        ['#FBF7EE', 'Hanji white']
      ]
    },
    {
      id: 'autumn', name: 'Autumn',
      colors: [
        ['#C4715A', 'Persimmon'], ['#D79163', 'Clay'], ['#E3B25E', 'Ripe rice'],
        ['#C9A227', 'Ginkgo'], ['#8A4A3B', 'Chestnut'], ['#6E4B32', 'Bark'],
        ['#A5BE9B', 'Sage'], ['#7E9C74', 'Pine'], ['#55745A', 'Deep pine'],
        ['#4A423B', 'Ink brown']
      ]
    },
    {
      id: 'ink', name: 'Ink & paper',
      colors: [
        ['#FFFFFF', 'White'], ['#FBF7EE', 'Hanji'], ['#EDE3D2', 'Old paper'],
        ['#D6C7AE', 'Sand'], ['#B3A48C', 'Stone'], ['#8E7A68', 'Chestnut wood'],
        ['#6B5B4B', 'Umber'], ['#4A423B', 'Ink soft'], ['#2B2B2B', 'Ink'],
        ['#C4715A', 'Seal red']
      ]
    }
  ];

  var TOOL_HINT = {
    fill: 'Tap a region to fill it',
    solid: 'Drag to paint · your brush stops at the ink',
    watercolor: 'Drag slowly — the colour pools and dries',
    crayon: 'Drag to lay down waxy grain',
    glitter: 'Drag to scatter gold',
    eraser: 'Drag to lift the colour',
    eyedropper: 'Tap the page to pick that colour',
    pan: 'Drag to move the page · pinch to zoom'
  };

  var stage, canvas, loadingEl, hintEl, cursorEl, saveFlag, zoomLevel;
  var toolName, colorName, hexLabel, mixDot, sizeName;
  var toolGrid, paletteEl, themesEl, sizeRange, opacityRange, fenceToggle, customColor;
  var btnUndo, btnRedo;
  var engine = null;
  var imgs = [];
  var cur = 0;
  var theme = THEMES[0];
  var paintColor = '#C4715A';
  var paintName = 'Vermilion';
  var saveTimer = null, flagTimer = null;
  var hintTimer = null;
  var toastTimer = null;
  var saveFmt = 'plain';
  var replayState = { running: false, timer: null };

  function $(id) { return document.getElementById(id); }
  function toast(msg) {
    var el = $('toast');
    el.textContent = msg;
    el.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove('is-on'); }, 2600);
  }
  function storeKey(slug) { return 'danbi.coloring.v2.' + slug; }

  function findName(hex) {
    var h = hex.toUpperCase();
    for (var t = 0; t < THEMES.length; t++) {
      for (var i = 0; i < THEMES[t].colors.length; i++) {
        if (THEMES[t].colors[i][0].toUpperCase() === h) return THEMES[t].colors[i][1];
      }
    }
    return h;
  }

  /* ------------------------------------------------------------- palette */
  function paintPalette() {
    var html = '';
    theme.colors.forEach(function (c) {
      html += '<button type="button" class="swatch' + (c[0].toLowerCase() === paintColor.toLowerCase() ? ' is-active' : '') +
        '" data-color="' + c[0] + '" style="background:' + c[0] + '" title="' + c[1] + '" aria-label="' + c[1] + '"></button>';
    });
    paletteEl.innerHTML = html;
  }

  function paintThemes() {
    var html = '';
    THEMES.forEach(function (t) {
      html += '<button type="button" class="theme' + (t.id === theme.id ? ' is-on' : '') + '" data-theme="' + t.id + '">' + t.name + '</button>';
    });
    themesEl.innerHTML = html;
  }

  function setColor(hex, name) {
    paintColor = hex;
    paintName = name || findName(hex);
    colorName.textContent = paintName;
    hexLabel.textContent = hex.toUpperCase();
    mixDot.style.background = hex;
    customColor.value = hex.length === 7 ? hex : '#C4715A';
    Array.prototype.forEach.call(paletteEl.children, function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-color').toLowerCase() === hex.toLowerCase());
    });
    if (engine) engine.setBrush({ color: hex });
  }

  /* --------------------------------------------------------------- tools */
  function setTool(tool) {
    if (!engine) return;
    engine.setBrush({ tool: tool });
    Array.prototype.forEach.call(toolGrid.children, function (b) {
      var on = b.getAttribute('data-tool') === tool;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var label = tool.charAt(0).toUpperCase() + tool.slice(1);
    if (tool === 'solid') label = 'Brush';
    if (tool === 'eyedropper') label = 'Colour pick';
    if (tool === 'pan') label = 'Move';
    toolName.textContent = label;
    hintEl.textContent = TOOL_HINT[tool] || '';
    hintEl.classList.remove('is-faint');
    clearTimeout(hintTimer);
    hintTimer = setTimeout(function () { hintEl.classList.add('is-faint'); }, 4200);
    canvas.classList.toggle('is-hand', tool === 'pan');
    $('handBtn').classList.toggle('is-on', tool === 'pan');
    $('handBtn').setAttribute('aria-pressed', tool === 'pan' ? 'true' : 'false');
    cursorEl.hidden = true;
  }

  /* ------------------------------------------------------------ autosave */
  function persist() {
    if (!engine || !engine.isReady()) return;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        var c = document.createElement('canvas');
        var size = engine.size();
        var s = Math.min(1, 900 / Math.max(size[0], size[1]));
        c.width = Math.round(size[0] * s); c.height = Math.round(size[1] * s);
        c.getContext('2d').drawImage(engine.paintCanvas(), 0, 0, c.width, c.height);
        var data = c.toDataURL('image/webp', 0.72);
        if (data.indexOf('image/webp') === -1) data = c.toDataURL('image/png');
        localStorage.setItem(storeKey(PAGES[cur].slug), data);
        saveFlag.hidden = false;
        saveFlag.classList.add('is-on');
        clearTimeout(flagTimer);
        flagTimer = setTimeout(function () { saveFlag.classList.remove('is-on'); }, 1800);
      } catch (err) { /* private mode or full storage — colouring still works */ }
    }, 900);
  }

  function restore() {
    var data = null;
    try { data = localStorage.getItem(storeKey(PAGES[cur].slug)); } catch (err) {}
    if (!data) return false;
    var img = new Image();
    img.onload = function () {
      if (engine && engine.isReady()) {
        engine.loadPaintImage(img);
        engine.resetHistory();
        toast('Picked up your colouring where you left it');
      }
    };
    img.src = data;
    return true;
  }

  /* ---------------------------------------------------------------- load */
  function loadImage(src) {
    return new Promise(function (res, rej) {
      var i = new Image();
      i.decoding = 'async';
      i.onload = function () { res(i); };
      i.onerror = function () { rej(new Error(src)); };
      i.src = src;
    });
  }

  function showPage(i, fresh) {
    cur = i;
    loadingEl.hidden = false;
    Array.prototype.forEach.call(document.querySelectorAll('.pagetab'), function (t) {
      var on = Number(t.getAttribute('data-i')) === i;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    var go = function (img) {
      if (!engine) {
        engine = window.DanbiPaint({
          canvas: canvas,
          wrap: stage,
          boardColor: '#E7DECD',
          paperColor: '#ffffff',
          maxUndo: 30,
          onHistory: function () {
            btnUndo.disabled = !engine.canUndo();
            btnRedo.disabled = !engine.canRedo();
            updateZoomLabel();
          },
          onActionChange: function () {
            persist();
            updateZoomLabel();
          },
          onFill: function (res) {
            btnUndo.disabled = !engine.canUndo();
            btnRedo.disabled = !engine.canRedo();
            if (res && res.leak) toast('That area runs into the page — tap inside a shape.');
            else if (res && res.onLine) toast('That is a line, not a space. Tap beside it.');
          },
          onPick: function (hex) {
            if (!hex) return;
            setColor(hex);
            toast('Picked ' + hex.toUpperCase());
            setTool('solid');
          },
          onHover: moveCursor,
          onZoom: function () { updateZoomLabel(); }
        });
      }
      engine.loadLine(img);
      window.__danbi = engine;
      canvas.setAttribute('aria-label', 'Coloring page: ' + PAGES[i].title + '. Tap a region to fill it, or use a brush to paint.');
      loadingEl.hidden = true;
      if (fresh) {
        try { localStorage.removeItem(storeKey(PAGES[i].slug)); } catch (e) {}
      } else {
        restore();
      }
      setTool(engine.getBrush().tool);
      btnUndo.disabled = true; btnRedo.disabled = true;
      updateZoomLabel();
    };

    if (imgs[i]) { go(imgs[i]); return; }
    loadImage(PAGES[i].img).then(function (img) {
      imgs[i] = img;
      if (cur === i) go(img);
    }).catch(function () {
      loadingEl.hidden = true;
      toast('That page could not be loaded. Please check your connection.');
    });
  }

  /* --------------------------------------------------------------- cursor */
  function moveCursor(p, e) {
    if (!p || !e || e.pointerType !== 'mouse') { cursorEl.hidden = true; return; }
    var b = engine.getBrush();
    if (b.tool === 'fill' || b.tool === 'eyedropper' || b.tool === 'pan') { cursorEl.hidden = true; return; }
    var r = stage.getBoundingClientRect();
    var size = Math.max(6, b.size);
    cursorEl.hidden = false;
    cursorEl.style.width = size + 'px';
    cursorEl.style.height = size + 'px';
    cursorEl.style.left = (e.clientX - r.left) + 'px';
    cursorEl.style.top = (e.clientY - r.top) + 'px';
  }

  function updateZoomLabel() {
    if (!engine || !engine.isReady()) { zoomLevel.textContent = 'Fit'; return; }
    var r = engine.getZoomRatio();
    zoomLevel.textContent = Math.abs(r - 1) < 0.03 ? 'Fit' : Math.round(r * 100) + '%';
  }

  /* -------------------------------------------------------------- compare */
  function openCompare() {
    if (!engine || !engine.isReady()) return;
    var art = engine.exportArt(1);
    var lineC = engine.lineCanvas();
    var maxW = Math.min(720, window.innerWidth - 76);
    var ratio = art.height / art.width;
    var maxH = Math.max(280, window.innerHeight - 280);
    var w = Math.min(maxW, maxH / ratio);
    var h = Math.round(w * ratio);

    var base = $('cmpBase');
    base.width = w; base.height = h;
    var bc = base.getContext('2d');
    bc.fillStyle = '#fff'; bc.fillRect(0, 0, w, h);
    if (lineC) bc.drawImage(lineC, 0, 0, w, h);

    var top = $('cmpTopCanvas');
    top.width = w; top.height = h;
    var tc = top.getContext('2d');
    tc.fillStyle = '#fff'; tc.fillRect(0, 0, w, h);
    tc.drawImage(art, 0, 0, w, h);

    setCompare(52);
    openModal('compareModal');
    var range = $('cmpRange');
    range.oninput = function () { setCompare(Number(range.value)); };
  }
  function setCompare(p) {
    $('cmpTop').style.clipPath = 'inset(0 ' + (100 - p) + '% 0 0)';
    $('cmpHandle').style.left = p + '%';
  }

  /* --------------------------------------------------------------- replay */
  function openReplay() {
    if (!engine || !engine.isReady()) return;
    var list = engine.actions();
    if (!list.length) { toast('Nothing to replay yet — colour a little first.'); return; }
    openModal('replayModal');
    var c = $('replayCanvas');
    var size = engine.size();
    var w = Math.min(720, window.innerWidth - 76);
    c.width = w;
    c.height = Math.round(size[1] * (w / size[0]));
    $('replayBar').style.width = '0%';
    playReplay();
  }
  function playReplay() {
    if (!engine) return;
    stopReplay();
    var list = engine.actions();
    var c = $('replayCanvas');
    var ctx = c.getContext('2d');
    var size = engine.size();
    var scale = c.width / size[0];
    var total = list.length;
    var step = 0;
    replayState.running = true;
    var tick = function () {
      if (!replayState.running) return;
      step++;
      engine.renderActions(ctx, list, step, { scale: scale, paper: '#ffffff' });
      $('replayBar').style.width = Math.round((step / total) * 100) + '%';
      if (step >= total) {
        replayState.running = false;
        return;
      }
      replayState.timer = setTimeout(tick, Math.max(110, 900 / total));
    };
    replayState.timer = setTimeout(tick, 160);
  }
  function stopReplay() {
    replayState.running = false;
    clearTimeout(replayState.timer);
  }

  /* ----------------------------------------------------------------- save */
  function openSave() {
    if (!engine || !engine.isReady()) return;
    saveFmt = 'plain';
    Array.prototype.forEach.call(document.querySelectorAll('.seg-btn'), function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-fmt') === 'plain');
    });
    $('postcardFields').hidden = true;
    try { $('cardName').value = localStorage.getItem('danbi.card.name') || ''; } catch (e) {}
    drawSavePreview();
    openModal('saveModal');
  }
  function drawSavePreview() {
    var cv = $('savePreview');
    var art = engine.exportArt(saveFmt === 'plain' ? 1.2 : 1.15);
    if (saveFmt === 'plain') {
      cv.width = art.width; cv.height = art.height;
      var c = cv.getContext('2d');
      c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
      c.drawImage(art, 0, 0);
    } else {
      drawPostcard(cv, art, { name: $('cardName').value.trim(), line: $('cardLine').value.trim() });
    }
  }
  function drawPostcard(cv, art, opts) {
    var W = 1240, H = 1754;
    cv.width = W; cv.height = H;
    var c = cv.getContext('2d');
    c.fillStyle = '#F8F3E8'; c.fillRect(0, 0, W, H);
    var g = c.createRadialGradient(W * 0.5, H * 0.15, 80, W * 0.5, H * 0.5, H * 0.9);
    g.addColorStop(0, 'rgba(255,255,255,.9)');
    g.addColorStop(1, 'rgba(228,214,190,.55)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    for (var i = 0; i < 2200; i++) {
      c.fillStyle = 'rgba(96,76,50,' + (Math.random() * 0.03) + ')';
      c.fillRect(Math.random() * W, Math.random() * H, 1.2, 1.2);
    }
    c.strokeStyle = 'rgba(42,36,32,.34)'; c.lineWidth = 1;
    c.strokeRect(28.5, 28.5, W - 57, H - 57);
    c.strokeStyle = 'rgba(42,36,32,.12)';
    c.strokeRect(36.5, 36.5, W - 73, H - 73);

    c.fillStyle = '#A8874E';
    c.font = '700 15px "Plus Jakarta Sans", sans-serif';
    c.fillText('DANBI  LAB', 64, 82);
    c.fillStyle = '#8B7F70';
    c.font = '500 12px "Plus Jakarta Sans", sans-serif';
    c.textAlign = 'right';
    c.fillText('COZY KOREAN COUNTRYSIDE · FREE SAMPLE', W - 64, 82);
    c.textAlign = 'left';

    var topY = 118, botY = H - 400;
    var maxH = botY - topY;
    var aw = 780, ah = aw * (art.height / art.width);
    if (ah > maxH) { ah = maxH; aw = ah * (art.width / art.height); }
    var ax = (W - aw) / 2, ay = topY + (maxH - ah) / 2;
    c.save();
    c.shadowColor = 'rgba(70,52,30,.32)'; c.shadowBlur = 30; c.shadowOffsetY = 12;
    c.fillStyle = '#fff'; c.fillRect(ax - 12, ay - 12, aw + 24, ah + 24);
    c.restore();
    c.drawImage(art, ax, ay, aw, ah);
    c.strokeStyle = 'rgba(42,36,32,.09)'; c.lineWidth = 1;
    c.strokeRect(ax - 12.5, ay - 12.5, aw + 25, ah + 25);

    var ty = H - 320;
    c.fillStyle = '#191512';
    c.font = '700 40px "Fraunces", Georgia, serif';
    c.fillText(PAGES[cur].title, 64, ty);
    c.fillStyle = '#6B5E4E';
    c.font = '400 17px "Plus Jakarta Sans", sans-serif';
    var line = opts.line || 'colour it, keep it, print it — a quiet corner of Korea';
    c.fillText(line, 64, ty + 34);
    c.strokeStyle = 'rgba(42,36,32,.24)';
    c.beginPath(); c.moveTo(64, ty + 62); c.lineTo(W - 64, ty + 62); c.stroke();
    c.fillStyle = '#191512';
    c.font = '500 16px "Plus Jakarta Sans", sans-serif';
    c.fillText(opts.name || 'danbi lab · free sample', 64, ty + 92);
    c.fillStyle = '#8B7F70';
    c.font = '400 12px "Plus Jakarta Sans", sans-serif';
    var d = new Date();
    c.fillText(d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0'), 64, ty + 116);

    /* the little red seal */
    c.save();
    c.fillStyle = '#B4402F';
    c.translate(W - 104, ty + 78);
    c.beginPath(); c.arc(0, 0, 21, 0, Math.PI * 2); c.fill();
    c.fillStyle = '#FBF2E4';
    c.font = '700 14px "Malgun Gothic", sans-serif';
    c.textAlign = 'center';
    c.fillText('단', 0, -2);
    c.fillText('비', 0, 13);
    c.restore();
    c.textAlign = 'left';
  }

  function downloadCanvas(cv, name) {
    if (cv.toBlob) {
      cv.toBlob(function (b) {
        if (!b) { downloadDataUrl(cv.toDataURL('image/png'), name); return; }
        var url = URL.createObjectURL(b);
        var a = document.createElement('a');
        a.href = url; a.download = name;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(url); }, 5000);
      }, 'image/png');
    } else downloadDataUrl(cv.toDataURL('image/png'), name);
  }
  function downloadDataUrl(url, name) {
    var a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------------------------------------------------------------- print */
  function printPages(list) {
    var sheet = $('printSheet');
    sheet.innerHTML = '';
    var pending = list.length, fired = false;
    list.forEach(function (i) {
      var page = document.createElement('div');
      page.className = 'print-page';
      var img = document.createElement('img');
      img.alt = PAGES[i].title + ' — free colouring page from Danbi Lab';
      var credit = document.createElement('div');
      credit.className = 'print-credit';
      credit.textContent = PAGES[i].winter
        ? 'Danbi Playground · free winter page · Danbi Lab · ymi9595-tech.github.io/ymi9595/korean-coloring/'
        : 'Cozy Korean Countryside Coloring Book · Free sample · Danbi Lab · ymi9595-tech.github.io/ymi9595/korean-coloring/';
      img.onload = img.onerror = function () { if (--pending <= 0) go(); };
      img.src = PAGES[i].img;
      page.appendChild(img); page.appendChild(credit); sheet.appendChild(page);
    });
    function go() {
      if (fired) return; fired = true;
      setTimeout(function () { window.print(); }, 180);
    }
    setTimeout(go, 1400);
  }

  /* --------------------------------------------------------------- modals */
  function openModal(id) {
    var m = $(id);
    m.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal(m) {
    m.hidden = true;
    document.body.style.overflow = '';
    if (m.id === 'replayModal') stopReplay();
  }

  /* ----------------------------------------------------------------- init */
  function bind() {
    stage = $('stage');
    canvas = $('pad');
    loadingEl = $('loading');
    hintEl = $('stageHint');
    cursorEl = $('brushCursor');
    saveFlag = $('saveFlag');
    zoomLevel = $('zoomLevel');
    toolName = $('toolName');
    colorName = $('colorName');
    hexLabel = $('hexLabel');
    mixDot = $('mixDot');
    sizeName = $('sizeName');
    toolGrid = $('toolGrid');
    paletteEl = $('palette');
    themesEl = $('themeTabs');
    sizeRange = $('sizeRange');
    opacityRange = $('opacityRange');
    fenceToggle = $('fenceToggle');
    customColor = $('customColor');
    btnUndo = $('btn-undo');
    btnRedo = $('btn-redo');

    paintThemes();
    paintPalette();
    setColor(paintColor);

    toolGrid.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.tool') : null;
      if (b) setTool(b.getAttribute('data-tool'));
    });
    themesEl.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.theme') : null;
      if (!b) return;
      var id = b.getAttribute('data-theme');
      THEMES.forEach(function (t) { if (t.id === id) theme = t; });
      paintThemes();
      paintPalette();
    });
    paletteEl.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('.swatch') : null;
      if (b) setColor(b.getAttribute('data-color'));
    });
    customColor.addEventListener('input', function () { setColor(customColor.value); });

    sizeRange.addEventListener('input', function () {
      var v = Number(sizeRange.value);
      sizeName.textContent = v + ' px';
      if (engine) engine.setBrush({ size: v });
    });
    opacityRange.addEventListener('input', function () {
      if (engine) engine.setBrush({ opacity: Number(opacityRange.value) / 100 });
    });
    fenceToggle.addEventListener('change', function () {
      if (engine) engine.setBrush({ fence: fenceToggle.checked });
    });

    Array.prototype.forEach.call(document.querySelectorAll('.pagetab'), function (t) {
      t.addEventListener('click', function () { showPage(Number(t.getAttribute('data-i'))); });
    });

    btnUndo.addEventListener('click', function () {
      if (engine && engine.undo()) toast('Undone');
      btnUndo.disabled = !engine.canUndo();
      btnRedo.disabled = !engine.canRedo();
    });
    btnRedo.addEventListener('click', function () {
      if (engine && engine.redo()) toast('Redone');
      btnUndo.disabled = !engine.canUndo();
      btnRedo.disabled = !engine.canRedo();
    });
    $('btn-clear').addEventListener('click', function () {
      if (!engine || !engine.isReady()) return;
      if (!engine.hasPaint()) { toast('The page is already blank.'); return; }
      if (!window.confirm('Clear every colour on this page and start again?')) return;
      engine.clear();
      btnUndo.disabled = false;
      persist();
      toast('A fresh page');
    });
    $('btn-compare').addEventListener('click', openCompare);
    $('btn-replay').addEventListener('click', openReplay);
    $('btn-save').addEventListener('click', openSave);
    $('btn-print').addEventListener('click', function () { printPages([cur]); });
    $('btn-print-all').addEventListener('click', function () { printPages(PAGES.map(function (_, i) { return i; })); });

    document.querySelectorAll('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-zoom');
        if (!engine) return;
        if (k === 'in') engine.zoomAt(1.35);
        else if (k === 'out') engine.zoomAt(1 / 1.35);
        else if (k === '100') engine.fit();
        else if (k === 'hand') setTool(engine.getBrush().tool === 'pan' ? 'solid' : 'pan');
        updateZoomLabel();
      });
    });

    /* modals */
    document.querySelectorAll('.modal').forEach(function (m) {
      m.addEventListener('click', function (e) {
        if (e.target === m || (e.target.closest && e.target.closest('[data-close]'))) closeModal(m);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        document.querySelectorAll('.modal:not([hidden])').forEach(closeModal);
      }
      if (e.target && /input|textarea|select/i.test(e.target.tagName)) return;
      var k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && k === 'z') {
        e.preventDefault();
        if (e.shiftKey) $('btn-redo').click(); else $('btn-undo').click();
        return;
      }
      if (!engine) return;
      if (k === 'f') setTool('fill');
      else if (k === 'b') setTool('solid');
      else if (k === 'w') setTool('watercolor');
      else if (k === 'c') setTool('crayon');
      else if (k === 'g') setTool('glitter');
      else if (k === 'e') setTool('eraser');
      else if (k === 'i') setTool('eyedropper');
      else if (k === 'h') setTool('pan');
      else if (k === '+' || k === '=') { engine.zoomAt(1.3); updateZoomLabel(); }
      else if (k === '-') { engine.zoomAt(1 / 1.3); updateZoomLabel(); }
      else if (k === '0') { engine.fit(); updateZoomLabel(); }
      else if (k === '[') { sizeRange.value = Math.max(4, Number(sizeRange.value) - 4); sizeRange.dispatchEvent(new Event('input')); }
      else if (k === ']') { sizeRange.value = Math.min(90, Number(sizeRange.value) + 4); sizeRange.dispatchEvent(new Event('input')); }
    });

    document.querySelectorAll('.seg-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        saveFmt = b.getAttribute('data-fmt');
        document.querySelectorAll('.seg-btn').forEach(function (x) { x.classList.toggle('is-on', x === b); });
        $('postcardFields').hidden = saveFmt !== 'postcard';
        drawSavePreview();
      });
    });
    ['cardName', 'cardLine'].forEach(function (id) {
      $(id).addEventListener('input', function () {
        if (saveFmt === 'postcard') drawSavePreview();
      });
    });
    $('downloadBtn').addEventListener('click', function () {
      if (!engine) return;
      var art = engine.exportArt(saveFmt === 'plain' ? 2 : 1.6);
      var cv = document.createElement('canvas');
      if (saveFmt === 'plain') {
        cv.width = art.width; cv.height = art.height;
        var c = cv.getContext('2d');
        c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
        c.drawImage(art, 0, 0);
      } else {
        try { localStorage.setItem('danbi.card.name', $('cardName').value.trim()); } catch (e) {}
        drawPostcard(cv, art, { name: $('cardName').value.trim(), line: $('cardLine').value.trim() });
      }
      downloadCanvas(cv, 'danbi-lab-' + PAGES[cur].slug + (saveFmt === 'plain' ? '-my-coloring.png' : '-postcard.png'));
      toast('Saved to your downloads');
      closeModal($('saveModal'));
    });
    $('replayBtn').addEventListener('click', playReplay);
    $('cmpRange').addEventListener('input', function () { setCompare(Number(this.value)); });

    window.addEventListener('beforeunload', function () {
      if (engine && engine.hasPaint()) persist();
    });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden && engine && engine.hasPaint()) persist();
    });
  }

  function boot() {
    bind();
    showPage(0);
    /* warm the other two pages quietly */
    var warm = function () {
      [1, 2].forEach(function (i) {
        if (!imgs[i]) loadImage(PAGES[i].img).then(function (img) { imgs[i] = img; }).catch(function () {});
      });
    };
    if ('requestIdleCallback' in window) requestIdleCallback(warm, { timeout: 4000 });
    else setTimeout(warm, 2500);
    setTimeout(function () {
      if (hintEl) hintEl.classList.add('is-faint');
    }, 5200);
    window.__coloringReady = true;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
