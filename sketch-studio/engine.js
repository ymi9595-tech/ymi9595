/* =====================================================================
   Danbi Paint — a small, self-contained canvas engine for the
   Danbi K-Culture Playground drawing and coloring corners.
   ---------------------------------------------------------------------
   · layers: paper / paint / line art, with zoom + pan
   · pixel-precise flood fill that stays inside the ink
   · textured brushes: solid, watercolor, crayon, glitter, pencil, sumi
   · fence brush (colour only inside the lines)
   · exact snapshot undo / redo (30 steps), action log for time-lapse
   · high-resolution export
   No libraries, no network, no storage of its own.
   ===================================================================== */
(function (global) {
  'use strict';

  var DPR_MAX = 2.5;

  function hexToRgb(hex) {
    hex = String(hex || '#000').replace('#', '');
    if (hex.length === 3) hex = hex[0] + hex[0] + hex[1] + hex[1] + hex[2] + hex[2];
    var n = parseInt(hex, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ------------------------------------------------------------- sprites */
  var spriteCache = {};

  function speckle(g, size, keep) {
    var img = g.getImageData(0, 0, size, size), d = img.data;
    for (var i = 0; i < d.length; i += 4) {
      if (d[i + 3] > 0 && Math.random() > keep) d[i + 3] = d[i + 3] * (0.2 + Math.random() * 0.6);
    }
    g.putImageData(img, 0, 0);
  }

  function buildSprite(tool, color, size) {
    var s = Math.max(4, Math.round(size));
    var c = document.createElement('canvas');
    c.width = s; c.height = s;
    var g = c.getContext('2d');
    var cx = s / 2, r = s / 2 - 0.5;
    var rgb = hexToRgb(color);
    var R = rgb[0], G = rgb[1], B = rgb[2];

    if (tool === 'glitter') {
      for (var k = 0; k < 2; k++) {
        var px = cx + rand(-r * 0.5, r * 0.5), py = cx + rand(-r * 0.5, r * 0.5);
        var pr = Math.max(1, r * rand(0.14, 0.26));
        var gr = g.createRadialGradient(px, py, 0, px, py, pr * 3.2);
        gr.addColorStop(0, 'rgba(255,251,232,1)');
        gr.addColorStop(0.4, 'rgba(' + R + ',' + G + ',' + B + ',0.9)');
        gr.addColorStop(1, 'rgba(' + R + ',' + G + ',' + B + ',0)');
        g.fillStyle = gr;
        g.beginPath(); g.arc(px, py, pr * 3.2, 0, Math.PI * 2); g.fill();
      }
      if (Math.random() < 0.55) {
        g.strokeStyle = 'rgba(255,252,240,0.95)';
        g.lineWidth = Math.max(0.7, s * 0.045);
        g.beginPath();
        g.moveTo(cx - r * 0.62, cx); g.lineTo(cx + r * 0.62, cx);
        g.moveTo(cx, cx - r * 0.62); g.lineTo(cx, cx + r * 0.62);
        g.stroke();
      }
      return c;
    }

    if (tool === 'crayon') {
      var g2 = g.createRadialGradient(cx, cx, r * 0.15, cx, cx, r);
      g2.addColorStop(0, 'rgba(' + R + ',' + G + ',' + B + ',0.95)');
      g2.addColorStop(0.7, 'rgba(' + R + ',' + G + ',' + B + ',0.72)');
      g2.addColorStop(1, 'rgba(' + R + ',' + G + ',' + B + ',0)');
      g.fillStyle = g2;
      g.beginPath(); g.arc(cx, cx, r, 0, Math.PI * 2); g.fill();
      speckle(g, s, 0.55);
      return c;
    }

    if (tool === 'watercolor') {
      var g3 = g.createRadialGradient(cx - r * 0.16, cx - r * 0.2, r * 0.08, cx, cx, r);
      g3.addColorStop(0, 'rgba(' + R + ',' + G + ',' + B + ',0.34)');
      g3.addColorStop(0.55, 'rgba(' + R + ',' + G + ',' + B + ',0.2)');
      g3.addColorStop(0.87, 'rgba(' + R + ',' + G + ',' + B + ',0.09)');
      g3.addColorStop(1, 'rgba(' + R + ',' + G + ',' + B + ',0)');
      g.fillStyle = g3;
      g.beginPath(); g.arc(cx, cx, r, 0, Math.PI * 2); g.fill();
      var id = g.getImageData(0, 0, s, s), dd = id.data;
      for (var i2 = 0; i2 < dd.length; i2 += 4) {
        if (dd[i2 + 3]) dd[i2 + 3] = Math.min(255, dd[i2 + 3] * (0.75 + Math.random() * 0.55));
      }
      g.putImageData(id, 0, 0);
      return c;
    }

    if (tool === 'pencil') {
      g.fillStyle = 'rgba(' + R + ',' + G + ',' + B + ',0.9)';
      for (var k2 = 0; k2 < Math.max(6, s * 1.1); k2++) {
        var a2 = Math.random() * Math.PI * 2, rr = Math.sqrt(Math.random()) * r * 0.9;
        g.fillRect(cx + Math.cos(a2) * rr, cx + Math.sin(a2) * rr, 1, 1);
      }
      return c;
    }

    var g4 = g.createRadialGradient(cx, cx, r * (tool === 'sumi' ? 0.5 : 0.62), cx, cx, r);
    g4.addColorStop(0, 'rgba(' + R + ',' + G + ',' + B + ',1)');
    g4.addColorStop(0.82, 'rgba(' + R + ',' + G + ',' + B + ',0.97)');
    g4.addColorStop(1, 'rgba(' + R + ',' + G + ',' + B + ',0)');
    g.fillStyle = g4;
    g.beginPath(); g.arc(cx, cx, r, 0, Math.PI * 2); g.fill();
    return c;
  }

  function getSprite(tool, color, size) {
    var key = tool + '|' + color + '|' + Math.round(size);
    if (!spriteCache[key]) spriteCache[key] = buildSprite(tool, color, size);
    return spriteCache[key];
  }

  /* ------------------------------------------------------------- engine */
  function DanbiPaint(cfg) {
    cfg = cfg || {};
    var view = cfg.canvas;
    var vctx = view.getContext('2d');
    var wrap = cfg.wrap || view.parentNode;

    var W = 0, H = 0;
    var paint = document.createElement('canvas');
    var pctx = paint.getContext('2d', { willReadFrequently: true });
    var line = null;
    var mask = null;
    var clipC = null;
    var bgDraw = null;

    var scale = 1, tx = 0, ty = 0, zoomed = false;
    var dpr = 1, vw = 1, vh = 1;
    var fitBase = 1;

    var brush = { tool: 'fill', color: '#C8614A', size: 26, opacity: 1, fence: true, symmetry: 1 };

    var undoStack = [], redoStack = [], undoBytes = 0;
    var actions = [], redoActions = [];
    var MAX_UNDO = cfg.maxUndo || 30;
    var MAX_BYTES = cfg.maxUndoBytes || 72 * 1024 * 1024;

    var pointers = {}, pointerCount = 0;
    var gesture = null;
    var stroke = null, drawing = false, spaceDown = false;
    var sbuf = null, sctx = null;
    var scratch = document.createElement('canvas');
    scratch.width = 300; scratch.height = 300;
    var scratchCtx = scratch.getContext('2d');
    var pre = null;
    var renderQueued = false;

    /* ------------------------------------------------------------ setup */
    function prepare(w, h) {
      W = w; H = h;
      paint.width = W; paint.height = H;
      pctx = paint.getContext('2d', { willReadFrequently: true });
      sbuf = document.createElement('canvas');
      sbuf.width = W; sbuf.height = H;
      sctx = sbuf.getContext('2d');
      undoStack = []; redoStack = []; undoBytes = 0; actions = []; redoActions = [];
      if (cfg.onHistory) cfg.onHistory();
      fit();
    }

    function loadLine(img) {
      line = document.createElement('canvas');
      line.width = img.naturalWidth || img.width;
      line.height = img.naturalHeight || img.height;
      var lc = line.getContext('2d', { willReadFrequently: true });
      lc.drawImage(img, 0, 0);
      prepare(line.width, line.height);
      buildMasks(lc);
      render();
      return self;
    }

    function useBlank(w, h) {
      line = null; mask = null; clipC = null;
      prepare(w, h);
      render();
      return self;
    }

    function buildMasks(lc) {
      var data = lc.getImageData(0, 0, W, H).data;
      mask = new Uint8Array(W * H);
      var clip = document.createElement('canvas');
      clip.width = W; clip.height = H;
      var cc = clip.getContext('2d');
      var cimg = cc.createImageData(W, H);
      var cd = cimg.data;
      for (var i = 0, p = 0; i < data.length; i += 4, p++) {
        var alpha = data[i + 3];
        var lum = data[i] * 0.299 + data[i + 1] * 0.587 + data[i + 2] * 0.114;
        var ink = alpha > 30 && lum < 246;
        mask[p] = ink ? 1 : 0;
        /* the fence lets paint run just under the anti-aliased edge so no white halo is left */
        var open = (!ink) || lum > 228;
        cd[p * 4] = 255; cd[p * 4 + 1] = 255; cd[p * 4 + 2] = 255;
        cd[p * 4 + 3] = open ? 255 : 0;
      }
      cc.putImageData(cimg, 0, 0);
      clipC = clip;
    }

    /* ---------------------------------------------------------- view */
    function resize() {
      var rect = wrap.getBoundingClientRect();
      var first = !vw || !vh;
      vw = Math.max(1, Math.round(rect.width));
      vh = Math.max(1, Math.round(rect.height));
      dpr = Math.min(global.devicePixelRatio || 1, DPR_MAX);
      view.width = Math.round(vw * dpr);
      view.height = Math.round(vh * dpr);
      view.style.width = vw + 'px';
      view.style.height = vh + 'px';
      if (W) { if (first || !zoomed) fit(); else clampView(); }
      render();
    }

    function fitScaleFor() {
      if (!W || !H) return 1;
      return Math.min(vw / W, vh / H) * 0.985;
    }
    function fit() {
      if (!W) return;
      zoomed = false;
      fitBase = fitScaleFor();
      scale = fitBase;
      tx = (vw - W * scale) / 2;
      ty = (vh - H * scale) / 2;
      render();
      if (cfg.onZoom) cfg.onZoom(1);
    }
    function clampView() {
      var w = W * scale, h = H * scale;
      var padX = Math.max(30, vw * 0.3), padY = Math.max(30, vh * 0.3);
      if (w <= vw) tx = (vw - w) / 2;
      else tx = clamp(tx, vw - w - padX, padX);
      if (h <= vh) ty = (vh - h) / 2;
      else ty = clamp(ty, vh - h - padY, padY);
    }
    function zoomAt(factor, cx, cy) {
      if (!W) return;
      zoomed = true;
      if (cx === undefined) { cx = vw / 2; cy = vh / 2; }
      var lo = Math.min(fitBase * 0.8, 0.9), hi = Math.max(6, fitBase * 12);
      var next = clamp(scale * factor, lo, hi);
      var ix = (cx - tx) / scale, iy = (cy - ty) / scale;
      scale = next;
      tx = cx - ix * scale;
      ty = cy - iy * scale;
      clampView(); render();
      if (cfg.onZoom) cfg.onZoom(scale / (fitBase || 1));
    }
    function setZoom(rel, cx, cy) { zoomAt((fitBase * rel) / scale, cx, cy); }
    function panBy(dx, dy) { tx += dx; ty += dy; clampView(); render(); }
    function toImage(clientX, clientY) {
      var r = view.getBoundingClientRect();
      return [(clientX - r.left - tx) / scale, (clientY - r.top - ty) / scale];
    }

    /* mirror a segment for symmetry drawing (2 = vertical axis, 4 = + horizontal, 8 = + diagonals) */
    function symmetryPairs(a, b, n) {
      var out = [[a, b]];
      if (!n || n < 2) return out;
      var mirror = function (a1, b1, f) {
        var pa = f(a1), pb = f(b1);
        if (pa[0] < 0 || pa[0] > W || pa[1] < 0 || pa[1] > H) return;
        if (pb[0] < 0 || pb[0] > W || pb[1] < 0 || pb[1] > H) return;
        out.push([pa, pb]);
      };
      mirror(a, b, function (p) { return [W - p[0], p[1], p[2], p[3]]; });
      if (n >= 4) {
        mirror(a, b, function (p) { return [p[0], H - p[1], p[2], p[3]]; });
        mirror(a, b, function (p) { return [W - p[0], H - p[1], p[2], p[3]]; });
      }
      if (n >= 8) {
        mirror(a, b, function (p) { return [p[1], p[0], p[2], p[3]]; });
        mirror(a, b, function (p) { return [H - p[1], p[0], p[2], p[3]]; });
        mirror(a, b, function (p) { return [p[1], W - p[0], p[2], p[3]]; });
        mirror(a, b, function (p) { return [H - p[1], W - p[0], p[2], p[3]]; });
      }
      return out;
    }

    function paintAll(ctx, st, a, b, clipped) {
      var pairs = symmetryPairs(a, b, st.sym || 1);
      for (var i = 0; i < pairs.length; i++) {
        if (clipped) clippedSegment(st, pairs[i][0], pairs[i][1]);
        else paintSegment(ctx, st, pairs[i][0], pairs[i][1]);
      }
    }

    /* --------------------------------------------------------- render */
    function queueRender() {
      if (renderQueued) return;
      renderQueued = true;
      global.requestAnimationFrame(function () { renderQueued = false; render(); });
    }
    function render() {
      if (!W) { vctx.setTransform(1, 0, 0, 1, 0, 0); vctx.clearRect(0, 0, view.width, view.height); return; }
      vctx.setTransform(1, 0, 0, 1, 0, 0);
      vctx.clearRect(0, 0, view.width, view.height);
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      vctx.fillStyle = cfg.boardColor || '#ece4d6';
      vctx.fillRect(0, 0, vw, vh);
      vctx.save();
      vctx.translate(tx, ty);
      vctx.scale(scale, scale);
      if (bgDraw) bgDraw(vctx, W, H);
      else { vctx.fillStyle = cfg.paperColor || '#ffffff'; vctx.fillRect(0, 0, W, H); }
      vctx.drawImage(paint, 0, 0);
      vctx.drawImage(sbuf, 0, 0);
      if (line) {
        vctx.globalCompositeOperation = 'multiply';
        vctx.drawImage(line, 0, 0);
        vctx.globalCompositeOperation = 'source-over';
      }
      vctx.restore();
    }

    /* --------------------------------------------------------- brushes */
    function lineWidthFor(tool, base, pressure, speed) {
      var w = base;
      if (pressure && pressure > 0) w *= 0.45 + pressure * 0.85;
      if (tool === 'sumi') w *= 0.55 + clamp(1 - (speed || 0) / 30, 0.3, 1.25) * 0.85;
      if (tool === 'pencil') w *= 0.78;
      if (tool === 'watercolor') w *= 1.5;
      if (tool === 'crayon') w *= 1.12;
      if (tool === 'glitter') w *= 0.8;
      return Math.max(1.2, w);
    }

    function stampInto(ctx, tool, color, x, y, w, alpha) {
      var size = Math.max(4, w);
      var sp = getSprite(tool, color, size);
      ctx.globalAlpha = clamp(alpha, 0, 1);
      ctx.drawImage(sp, x - size / 2, y - size / 2, size, size);
      if (tool === 'sumi' && Math.random() < 0.05) {
        var bs = getSprite('watercolor', color, size * 1.3);
        ctx.globalAlpha = clamp(alpha * 0.3, 0, 1);
        ctx.drawImage(bs, x - size * 0.65, y - size * 0.65, size * 1.3, size * 1.3);
      }
      ctx.globalAlpha = 1;
    }

    function stampsAlong(tool, from, to, w, out) {
      var dx = to[0] - from[0], dy = to[1] - from[1];
      var dist = Math.sqrt(dx * dx + dy * dy);
      var spacing = Math.max(0.9, w * (tool === 'watercolor' ? 0.15 : tool === 'glitter' ? 0.55 : 0.2));
      var n = Math.max(1, Math.round(dist / spacing));
      for (var i = 1; i <= n; i++) {
        var t = i / n;
        var x = from[0] + dx * t, y = from[1] + dy * t;
        if (tool === 'crayon' || tool === 'glitter') {
          var j = w * 0.12;
          x += rand(-j, j); y += rand(-j, j);
        }
        out.push(x, y);
      }
    }

    function paintSegment(ctx, st, a, b) {
      var w = lineWidthFor(st.tool, st.w, b[2] || 0, b[3] || 0);
      var pts = [];
      stampsAlong(st.tool, a, b, w, pts);
      var alpha = st.tool === 'watercolor' ? 0.16 * st.alpha
        : st.tool === 'pencil' ? 0.5 * st.alpha
        : st.tool === 'glitter' ? 0.85 * st.alpha
        : st.tool === 'crayon' ? 0.55 * st.alpha
        : 0.95 * st.alpha;
      for (var i = 0; i < pts.length; i += 2) stampInto(ctx, st.tool, st.color, pts[i], pts[i + 1], w, alpha);
      return w;
    }

    function clippedSegment(st, a, b) {
      var w = lineWidthFor(st.tool, st.w, b[2] || 0, b[3] || 0);
      var pad = Math.ceil(w * 1.2) + 8;
      var x0 = Math.floor(Math.min(a[0], b[0]) - pad), y0 = Math.floor(Math.min(a[1], b[1]) - pad);
      var x1 = Math.ceil(Math.max(a[0], b[0]) + pad), y1 = Math.ceil(Math.max(a[1], b[1]) + pad);
      var bw = x1 - x0, bh = y1 - y0;
      if (bw <= 0 || bh <= 0 || bw > 300 || bh > 300 || !clipC) { paintSegment(sctx, st, a, b); return; }
      scratchCtx.setTransform(1, 0, 0, 1, 0, 0);
      scratchCtx.clearRect(0, 0, 300, 300);
      var save = [st.w];
      var pts = [];
      stampsAlong(st.tool, a, b, w, pts);
      var alpha = st.tool === 'watercolor' ? 0.16 * st.alpha
        : st.tool === 'pencil' ? 0.5 * st.alpha
        : st.tool === 'glitter' ? 0.85 * st.alpha
        : st.tool === 'crayon' ? 0.55 * st.alpha
        : 0.95 * st.alpha;
      for (var i = 0; i < pts.length; i += 2) {
        stampInto(scratchCtx, st.tool, st.color, pts[i] - x0, pts[i + 1] - y0, w, alpha);
      }
      scratchCtx.globalCompositeOperation = 'destination-in';
      scratchCtx.drawImage(clipC, x0, y0, bw, bh, 0, 0, bw, bh);
      scratchCtx.globalCompositeOperation = 'source-over';
      sctx.drawImage(scratch, 0, 0, bw, bh, x0, y0, bw, bh);
    }

    function drawStroke(ctx, st, upto) {
      var pts = st.pts;
      var limit = upto === undefined ? pts.length : Math.min(upto, pts.length);
      if (st.erase) {
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        ctx.strokeStyle = 'rgba(0,0,0,1)';
        ctx.lineWidth = st.w;
        ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        ctx.globalAlpha = st.alpha;
        ctx.beginPath();
        if (limit === 1) { ctx.arc(pts[0][0], pts[0][1], st.w / 2, 0, Math.PI * 2); ctx.fill(); }
        else {
          ctx.moveTo(pts[0][0], pts[0][1]);
          for (var k = 1; k < limit; k++) ctx.lineTo(pts[k][0], pts[k][1]);
          ctx.stroke();
        }
        ctx.restore();
        return;
      }
      if (limit === 1) {
        stampInto(ctx, st.tool, st.color, pts[0][0], pts[0][1], st.w, st.alpha * 0.9);
        return;
      }
      for (var i = 1; i < limit; i++) {
        var pairs = symmetryPairs(pts[i - 1], pts[i], st.sym || (st.type === 'stroke' ? 1 : 1));
        for (var q = 0; q < pairs.length; q++) paintSegment(ctx, st, pairs[q][0], pairs[q][1]);
      }
    }

    /* ---------------------------------------------------------- history */
    function cropFrom(imgData, box) {
      var bx = Math.max(0, Math.floor(box[0])), by = Math.max(0, Math.floor(box[1]));
      var bw = Math.min(W - bx, Math.ceil(box[2]) - bx), bh = Math.min(H - by, Math.ceil(box[3]) - by);
      if (bw <= 0 || bh <= 0) return null;
      var out = new ImageData(bw, bh);
      for (var y = 0; y < bh; y++) {
        var s0 = ((by + y) * W + bx) * 4;
        out.data.set(imgData.data.subarray(s0, s0 + bw * 4), y * bw * 4);
      }
      return { x: bx, y: by, w: bw, h: bh, d: out };
    }
    function pushUndo(entry) {
      if (!entry) return;
      undoStack.push(entry);
      undoBytes += entry.before.d.data.length + entry.after.d.data.length;
      while (undoStack.length > MAX_UNDO || (undoBytes > MAX_BYTES && undoStack.length > 1)) {
        var old = undoStack.shift();
        undoBytes -= old.before.d.data.length + old.after.d.data.length;
      }
      redoStack.length = 0;
      if (cfg.onHistory) cfg.onHistory();
    }
    function undo() {
      var e = undoStack.pop();
      if (!e) return false;
      pctx.putImageData(e.before.d, e.before.x, e.before.y);
      redoStack.push(e);
      if (actions.length) redoActions.unshift(actions.pop());
      render();
      if (cfg.onHistory) cfg.onHistory();
      if (cfg.onActionChange) cfg.onActionChange();
      return true;
    }
    function redo() {
      var e = redoStack.pop();
      if (!e) return false;
      pctx.putImageData(e.after.d, e.after.x, e.after.y);
      undoStack.push(e);
      if (redoActions.length) actions.push(redoActions.shift());
      render();
      if (cfg.onHistory) cfg.onHistory();
      if (cfg.onActionChange) cfg.onActionChange();
      return true;
    }
    function clear(withSnapshot) {
      if (!W) return;
      var before = pctx.getImageData(0, 0, W, H);
      pctx.clearRect(0, 0, W, H);
      if (withSnapshot !== false) {
        var after = pctx.getImageData(0, 0, W, H);
        pushUndo({
          before: { x: 0, y: 0, w: W, h: H, d: before },
          after: { x: 0, y: 0, w: W, h: H, d: after }
        });
      }
      actions.push({ type: 'clear' });
      redoActions.length = 0;
      render();
      if (cfg.onActionChange) cfg.onActionChange();
    }

    /* ------------------------------------------------------------ fill */
    function fillRegionOn(ctx, sx, sy, hex, tol) {
      var img = ctx.getImageData(0, 0, W, H);
      var u32 = new Uint32Array(img.data.buffer);
      sx = Math.round(sx); sy = Math.round(sy);
      if (sx < 0 || sy < 0 || sx >= W || sy >= H) return { n: 0 };
      var idx0 = sy * W + sx;
      if (mask && mask[idx0]) return { n: 0, onLine: true };
      var target = u32[idx0];
      var rgb = hexToRgb(hex);
      var nc = (255 << 24) | (rgb[2] << 16) | (rgb[1] << 8) | rgb[0];
      if (target === nc) return { n: 0, same: true };
      var tA = target >>> 24, tR = target & 255, tG = (target >>> 8) & 255, tB = (target >>> 16) & 255;
      tol = tol || 26;
      var sameFn;
      if (tA === 0) sameFn = function (v) { return (v >>> 24) === 0; };
      else sameFn = function (v) {
        if ((v >>> 24) === 0) return false;
        return Math.abs((v & 255) - tR) <= tol && Math.abs(((v >>> 8) & 255) - tG) <= tol && Math.abs(((v >>> 16) & 255) - tB) <= tol;
      };

      var region = new Uint8Array(W * H);
      var stack = [idx0];
      region[idx0] = 1;
      var count = 0, x0 = sx, x1 = sx, y0 = sy, y1 = sy;
      while (stack.length) {
        var p = stack.pop();
        var y = (p / W) | 0;
        var row = y * W;
        var xl = p - row;
        while (xl > 0 && !(mask && mask[row + xl - 1]) && !region[row + xl - 1] && sameFn(u32[row + xl - 1])) xl--;
        var xr = p - row;
        while (xr < W - 1 && !(mask && mask[row + xr + 1]) && !region[row + xr + 1] && sameFn(u32[row + xr + 1])) xr++;
        for (var x = xl; x <= xr; x++) {
          var q = row + x;
          if (!region[q]) { region[q] = 1; count++; }
        }
        if (xl < x0) x0 = xl;
        if (xr > x1) x1 = xr;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
        for (var dy = -1; dy <= 1; dy += 2) {
          var ny = y + dy;
          if (ny < 0 || ny >= H) continue;
          var base = ny * W, run = false;
          for (var nx = xl; nx <= xr; nx++) {
            var k = base + nx;
            var ok = !(mask && mask[k]) && !region[k] && sameFn(u32[k]);
            if (ok && !run) { stack.push(k); run = true; }
            else if (!ok) run = false;
          }
        }
      }

      /* bleed a couple of pixels into the anti-aliased ink edge, so no halo survives */
      for (var pass = 0; pass < 2; pass++) {
        var front = [];
        var bx0 = Math.max(0, x0 - 1), bx1 = Math.min(W - 1, x1 + 1);
        var by0 = Math.max(0, y0 - 1), by1 = Math.min(H - 1, y1 + 1);
        for (var yy = by0; yy <= by1; yy++) {
          for (var xx = bx0; xx <= bx1; xx++) {
            var pp = yy * W + xx;
            if (region[pp] || !(mask && mask[pp])) continue;
            if ((xx > 0 && region[pp - 1]) || (xx < W - 1 && region[pp + 1]) ||
                (yy > 0 && region[pp - W]) || (yy < H - 1 && region[pp + W])) front.push(pp);
          }
        }
        if (!front.length) break;
        for (var f = 0; f < front.length; f++) region[front[f]] = 1;
      }

      var d = img.data;
      var wbx = Math.max(0, x0 - 3), wby = Math.max(0, y0 - 3);
      var wbw = Math.min(W - wbx, x1 - x0 + 7), wbh = Math.min(H - wby, y1 - y0 + 7);
      for (var ry = wby; ry < wby + wbh; ry++) {
        for (var rx = wbx; rx < wbx + wbw; rx++) {
          var pr = ry * W + rx;
          if (!region[pr]) continue;
          var o = pr * 4;
          d[o] = rgb[0]; d[o + 1] = rgb[1]; d[o + 2] = rgb[2]; d[o + 3] = 255;
        }
      }
      ctx.putImageData(img, 0, 0, wbx, wby, wbw, wbh);
      return { n: count, box: [wbx, wby, wbx + wbw, wby + wbh], edge: (x0 <= 0 || y0 <= 0 || x1 >= W - 1 || y1 >= H - 1) };
    }

    function fillAt(x, y, hex) {
      if (!W) return { n: 0 };
      var before = pctx.getImageData(0, 0, W, H);
      var res = fillRegionOn(pctx, x, y, hex);
      if (!res.n) return res;
      if (res.n > W * H * 0.62) {
        pctx.putImageData(before, 0, 0);
        return { n: res.n, leak: true };
      }
      var bx = clamp(Math.floor(res.box[0]), 0, W - 1), by = clamp(Math.floor(res.box[1]), 0, H - 1);
      var bw = Math.min(W - bx, Math.ceil(res.box[2]) - bx), bh = Math.min(H - by, Math.ceil(res.box[3]) - by);
      var b0 = cropFrom(before, [bx, by, bx + bw, by + bh]);
      var afterImg = pctx.getImageData(bx, by, bw, bh);
      pushUndo({ before: b0, after: { x: bx, y: by, w: bw, h: bh, d: afterImg } });
      actions.push({ type: 'fill', x: Math.round(x), y: Math.round(y), color: hex });
      redoActions.length = 0;
      render();
      if (cfg.onActionChange) cfg.onActionChange();
      return res;
    }

    /* --------------------------------------------------------- pointer */
    function pressureOf(e) {
      if ((e.pointerType === 'pen' || e.pointerType === 'touch') && e.pressure > 0 && e.pressure !== 0.5) return e.pressure;
      return 0;
    }
    function startStroke(e) {
      var p = toImage(e.clientX, e.clientY);
      stroke = {
        tool: brush.tool === 'eraser' ? 'solid' : brush.tool,
        color: brush.color,
        w: Math.max(1.5, brush.size / scale),
        alpha: brush.opacity,
        erase: brush.tool === 'eraser',
        fence: brush.fence && brush.tool !== 'eraser',
        sym: brush.symmetry || 1,
        pts: [[p[0], p[1], pressureOf(e), 0, Date.now()]]
      };
      if (sbuf) sctx.clearRect(0, 0, W, H);
      if (stroke.erase) {
        pctx.save();
        pctx.globalCompositeOperation = 'destination-out';
        pctx.globalAlpha = stroke.alpha;
        pctx.beginPath(); pctx.arc(p[0], p[1], stroke.w / 2, 0, Math.PI * 2); pctx.fill();
        pctx.restore();
      } else {
        var sf = symmetryPairs([p[0], p[1], 0, 0], [p[0], p[1], 0, 0], stroke.sym || 1);
        for (var si = 0; si < sf.length; si++) {
          stampInto(sctx, stroke.tool, stroke.color, sf[si][0][0], sf[si][0][1], lineWidthFor(stroke.tool, stroke.w, 0, 0), stroke.alpha * 0.9);
        }
      }
      drawing = true;
      render();
    }
    function extendStroke(e) {
      if (!stroke) return;
      var evs = (e.getCoalescedEvents && e.getCoalescedEvents().length) ? e.getCoalescedEvents() : [e];
      for (var i = 0; i < evs.length; i++) {
        var ev = evs[i];
        var p = toImage(ev.clientX, ev.clientY);
        var last = stroke.pts[stroke.pts.length - 1];
        var dx = p[0] - last[0], dy = p[1] - last[1];
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d < Math.max(0.4, 0.35 / scale)) continue;
        var now = ev.timeStamp || Date.now();
        var speed = last[4] ? d / Math.max(1, now - last[4]) * 8 : 0;
        var pt = [p[0], p[1], pressureOf(ev), speed, now];
        if (stroke.erase) {
          pctx.save();
          pctx.globalCompositeOperation = 'destination-out';
          pctx.globalAlpha = stroke.alpha;
          pctx.strokeStyle = '#000';
          pctx.lineWidth = stroke.w;
          pctx.lineCap = 'round';
          pctx.beginPath(); pctx.moveTo(last[0], last[1]); pctx.lineTo(pt[0], pt[1]); pctx.stroke();
          pctx.restore();
        } else if (stroke.fence && clipC) {
          paintAll(sctx, stroke, last, pt, true);
        } else {
          paintAll(sctx, stroke, last, pt, false);
        }
        stroke.pts.push(pt);
      }
      queueRender();
    }
    function finishStroke() {
      if (!drawing) return;
      drawing = false;
      if (!stroke) return;
      var st = stroke; stroke = null;
      var pts = st.pts;
      var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (var i = 0; i < pts.length; i++) {
        if (pts[i][0] < x0) x0 = pts[i][0];
        if (pts[i][0] > x1) x1 = pts[i][0];
        if (pts[i][1] < y0) y0 = pts[i][1];
        if (pts[i][1] > y1) y1 = pts[i][1];
      }
      var pad = st.w * 2 + 12;
      var box = [x0 - pad, y0 - pad, x1 + pad, y1 + pad];
      if (!st.erase) {
        pctx.drawImage(sbuf, 0, 0);
        sctx.clearRect(0, 0, W, H);
      }
      var bx = clamp(Math.floor(box[0]), 0, W - 1), by = clamp(Math.floor(box[1]), 0, H - 1);
      var bw = Math.max(1, Math.min(W - bx, Math.ceil(box[2]) - bx));
      var bh = Math.max(1, Math.min(H - by, Math.ceil(box[3]) - by));
      var beforeCrop = pre ? cropFrom(pre, [bx, by, bx + bw, by + bh]) : null;
      if (beforeCrop) {
        pushUndo({ before: beforeCrop, after: { x: bx, y: by, w: bw, h: bh, d: pctx.getImageData(bx, by, bw, bh) } });
      }
      pre = null;
      actions.push({
        type: 'stroke', tool: st.tool, color: st.color, w: st.w, alpha: st.alpha, erase: st.erase, sym: st.sym || 1,
        pts: st.pts.map(function (p) {
          return [Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10, Math.round((p[2] || 0) * 100) / 100, Math.round((p[3] || 0) * 10) / 10];
        })
      });
      redoActions.length = 0;
      render();
      if (cfg.onActionChange) cfg.onActionChange();
    }

    function takePre() { pre = pctx.getImageData(0, 0, W, H); }

    function onDown(e) {
      if (!W) return;
      if (e.pointerType === 'mouse' && e.button !== 0 && e.button !== 1) return;
      pointers[e.pointerId] = { x: e.clientX, y: e.clientY };
      pointerCount = Object.keys(pointers).length;
      if (pointerCount === 2) {
        var ids = Object.keys(pointers), a = pointers[ids[0]], b = pointers[ids[1]];
        gesture = { dist: Math.hypot(a.x - b.x, a.y - b.y), cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2, scale: scale, tx: tx, ty: ty };
        if (drawing) finishStroke();
        return;
      }
      if (pointerCount > 2) return;
      var panMode = brush.tool === 'pan' || spaceDown || e.button === 1;
      if (panMode) {
        gesture = { pan: true, x: e.clientX, y: e.clientY, tx: tx, ty: ty, id: e.pointerId };
        try { view.setPointerCapture(e.pointerId); } catch (err) {}
        view.style.cursor = 'grabbing';
        return;
      }
      if (brush.tool === 'fill' || brush.tool === 'eyedropper') {
        gesture = { tap: true, x: e.clientX, y: e.clientY, id: e.pointerId, tool: brush.tool };
        return;
      }
      e.preventDefault();
      try { view.setPointerCapture(e.pointerId); } catch (err) {}
      takePre();
      startStroke(e);
    }

    function onMove(e) {
      if (!W) return;
      if (pointers[e.pointerId]) { pointers[e.pointerId].x = e.clientX; pointers[e.pointerId].y = e.clientY; }
      pointerCount = Object.keys(pointers).length;
      if (gesture && gesture.pan) {
        tx = gesture.tx + (e.clientX - gesture.x);
        ty = gesture.ty + (e.clientY - gesture.y);
        clampView(); queueRender(); return;
      }
      if (gesture && gesture.dist && pointerCount >= 2) {
        var ids = Object.keys(pointers), a = pointers[ids[0]], b = pointers[ids[1]];
        var d = Math.hypot(a.x - b.x, a.y - b.y);
        var f = d / (gesture.dist || 1);
        var r = view.getBoundingClientRect();
        var cx = (a.x + b.x) / 2 - r.left, cy = (a.y + b.y) / 2 - r.top;
        var ix = (gesture.cx - r.left - gesture.tx) / gesture.scale;
        var iy = (gesture.cy - r.top - gesture.ty) / gesture.scale;
        scale = clamp(gesture.scale * f, Math.min(fitBase * 0.8, 0.9), Math.max(6, fitBase * 12));
        tx = cx - ix * scale;
        ty = cy - iy * scale;
        clampView(); queueRender();
        if (cfg.onZoom) cfg.onZoom(scale / (fitBase || 1));
        return;
      }
      if (drawing) { extendStroke(e); return; }
      if (cfg.onHover) cfg.onHover(toImage(e.clientX, e.clientY), e);
    }

    function onUp(e) {
      delete pointers[e.pointerId];
      pointerCount = Object.keys(pointers).length;
      if (gesture && gesture.tap && gesture.id === e.pointerId) {
        var moved = Math.hypot(e.clientX - gesture.x, e.clientY - gesture.y);
        var g = gesture; gesture = null;
        if (moved < 14) {
          var p = toImage(e.clientX, e.clientY);
          if (g.tool === 'fill') {
            var res = fillAt(p[0], p[1], brush.color);
            if (cfg.onFill) cfg.onFill(res, p);
          } else if (g.tool === 'eyedropper') {
            if (cfg.onPick) cfg.onPick(pickColor(p[0], p[1]));
          }
        }
        return;
      }
      if (gesture && gesture.pan && gesture.id === e.pointerId) { gesture = null; view.style.cursor = spaceDown ? 'grab' : ''; return; }
      if (drawing) finishStroke();
      if (pointerCount < 2) gesture = null;
    }
    function onCancel(e) {
      delete pointers[e.pointerId];
      pointerCount = Object.keys(pointers).length;
      gesture = null;
      if (drawing) finishStroke();
    }

    function pickColor(x, y) {
      if (!W) return null;
      x = clamp(Math.round(x), 0, W - 1); y = clamp(Math.round(y), 0, H - 1);
      var c = document.createElement('canvas'); c.width = 1; c.height = 1;
      var g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, 1, 1);
      g.drawImage(paint, x, y, 1, 1, 0, 0, 1, 1);
      if (line) { g.globalCompositeOperation = 'multiply'; g.drawImage(line, x, y, 1, 1, 0, 0, 1, 1); }
      var d = g.getImageData(0, 0, 1, 1).data;
      return '#' + [d[0], d[1], d[2]].map(function (v) { return ('0' + v.toString(16)).slice(-2); }).join('');
    }

    view.addEventListener('pointerdown', function (e) {
      if (brush.tool !== 'fill' && brush.tool !== 'eyedropper' && brush.tool !== 'pan' && !spaceDown) e.preventDefault();
      onDown(e);
    }, { passive: false });
    view.addEventListener('pointermove', onMove, { passive: false });
    view.addEventListener('pointerup', onUp);
    view.addEventListener('pointercancel', onCancel);
    view.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse' && cfg.onHover) cfg.onHover(null, e); });
    view.addEventListener('wheel', function (e) {
      if (!W) return;
      e.preventDefault();
      var r = view.getBoundingClientRect();
      if (e.ctrlKey || Math.abs(e.deltaY) > 3) zoomAt(Math.exp(-e.deltaY * 0.0016), e.clientX - r.left, e.clientY - r.top);
    }, { passive: false });
    view.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    global.addEventListener('keydown', function (e) {
      if (e.code === 'Space' && !/input|textarea|select/i.test((e.target.tagName || ''))) spaceDown = true;
    });
    global.addEventListener('keyup', function (e) { if (e.code === 'Space') spaceDown = false; });
    if (global.ResizeObserver) {
      new ResizeObserver(function () { resize(); }).observe(wrap);
    } else global.addEventListener('resize', resize);

    /* ------------------------------------------------------------ api */
    var self = {};
    self.loadLine = loadLine;
    self.useBlank = useBlank;
    self.resize = resize;
    self.fit = fit;
    self.zoomAt = zoomAt;
    self.setZoom = setZoom;
    self.panBy = panBy;
    self.getZoomRatio = function () { return scale / (fitBase || 1); };
    self.setBrush = function (b) { for (var k in b) if (Object.prototype.hasOwnProperty.call(b, k)) brush[k] = b[k]; };
    self.getBrush = function () { return brush; };
    self.setBackground = function (fn) { bgDraw = fn; render(); };
    self.undo = undo; self.redo = redo; self.clear = clear;
    self.canUndo = function () { return undoStack.length > 0; };
    self.canRedo = function () { return redoStack.length > 0; };
    self.fillAt = fillAt;
    self.pickColor = pickColor;
    self.render = render;
    self.queueRender = queueRender;
    self.actions = function () { return actions; };
    self.actionCount = function () { return actions.length; };
    self.renderActions = function (ctx, list, count, opts) {
      opts = opts || {};
      var tmp = document.createElement('canvas');
      tmp.width = W; tmp.height = H;
      var tctx = tmp.getContext('2d', { willReadFrequently: true });
      tctx.fillStyle = opts.paper || '#ffffff';
      tctx.fillRect(0, 0, W, H);
      var n = count === undefined ? list.length : Math.min(count, list.length);
      for (var i = 0; i < n; i++) {
        var a = list[i];
        if (a.type === 'fill') fillRegionOn(tctx, a.x, a.y, a.color);
        else if (a.type === 'stroke') drawStroke(tctx, { tool: a.tool, color: a.color, w: a.w, alpha: a.alpha, erase: a.erase, sym: a.sym || 1, pts: a.pts });
        else if (a.type === 'clear') tctx.clearRect(0, 0, W, H);
      }
      var s = opts.scale || 1;
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.fillStyle = opts.paper || '#ffffff';
      ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);
      ctx.drawImage(tmp, 0, 0, W * s, H * s);
      if (line && !opts.withoutLine) {
        ctx.globalCompositeOperation = 'multiply';
        ctx.drawImage(line, 0, 0, W * s, H * s);
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.restore();
    };
    self.size = function () { return [W, H]; };
    self.isReady = function () { return !!W; };
    self.toImage = toImage;
    self.exportArt = function (s, opts) {
      opts = opts || {};
      s = s || 1;
      var c = document.createElement('canvas');
      c.width = Math.round(W * s); c.height = Math.round(H * s);
      var g = c.getContext('2d');
      g.fillStyle = opts.paper || '#ffffff';
      g.fillRect(0, 0, c.width, c.height);
      if (bgDraw && opts.withPaper) { g.save(); g.scale(s, s); bgDraw(g, W, H); g.restore(); }
      g.drawImage(paint, 0, 0, c.width, c.height);
      if (line) {
        g.globalCompositeOperation = 'multiply';
        g.drawImage(line, 0, 0, c.width, c.height);
        g.globalCompositeOperation = 'source-over';
      }
      return c;
    };
    self.paintCanvas = function () { return paint; };
    self.lineCanvas = function () { return line; };
    self.loadPaintImage = function (img) {
      pctx.clearRect(0, 0, W, H);
      pctx.drawImage(img, 0, 0, W, H);
      render();
    };
    self.resetHistory = function () {
      undoStack = []; redoStack = []; undoBytes = 0; actions = []; redoActions = [];
      if (cfg.onHistory) cfg.onHistory();
      if (cfg.onActionChange) cfg.onActionChange();
    };
    self.hasPaint = function () {
      var d = pctx.getImageData(0, 0, W, H).data;
      for (var i = 3; i < d.length; i += 32) if (d[i]) return true;
      return false;
    };
    self.autoColor = function (palette) {
      if (!mask) return false;
      var img = pctx.getImageData(0, 0, W, H);
      var d = img.data;
      var seen = new Uint8Array(W * H);
      var all = new Int32Array(W * H);
      var offs = [], areas = [];
      var total = W * H, sp = 0;
      for (var y = 0; y < H; y++) {
        for (var x = 0; x < W; x++) {
          var s0 = y * W + x;
          if (seen[s0] || mask[s0]) continue;
          var startAt = sp, head = sp;
          all[sp++] = s0; seen[s0] = 1;
          var edge = false;
          while (head < sp) {
            var k = all[head++], kx = k % W;
            if (kx === 0 || kx === W - 1 || k < W || k >= total - W) edge = true;
            if (kx > 0 && !mask[k - 1] && !seen[k - 1]) { seen[k - 1] = 1; all[sp++] = k - 1; }
            if (kx < W - 1 && !mask[k + 1] && !seen[k + 1]) { seen[k + 1] = 1; all[sp++] = k + 1; }
            if (k >= W && !mask[k - W] && !seen[k - W]) { seen[k - W] = 1; all[sp++] = k - W; }
            if (k < total - W && !mask[k + W] && !seen[k + W]) { seen[k + W] = 1; all[sp++] = k + W; }
          }
          if (edge) continue;
          offs.push(startAt); areas.push(sp - startAt);
        }
      }
      if (!offs.length) return false;
      var order = areas.map(function (v, i) { return i; }).sort(function (a, b) { return areas[b] - areas[a]; });
      var pal = palette || ['#8E3B2E', '#B05A48', '#D9A38F', '#D8A431', '#FBF7EE', '#2B2B2B'];
      var rgbList = pal.map(hexToRgb);
      for (var r = 0; r < order.length; r++) {
        var ri = order[r], area = areas[ri], off = offs[ri];
        var cy = ((all[off] / W) | 0);
        if (cy < H * 0.18 && area < 16000) continue;
        var pick;
        if (area > 30000) pick = rgbList[1 + (r % 2)];
        else if (area > 5000) pick = rgbList[3 - (r % 3)];
        else if (area > 600) pick = rgbList[(r % 3 === 0) ? 0 : 3];
        else pick = rgbList[(r % 4 === 0) ? 5 : 3];
        var jit = 1 + ((r * 37) % 9 - 4) / 100;
        for (var t = off; t < off + area; t++) {
          var kk = all[t] * 4;
          d[kk] = Math.min(255, pick[0] * jit);
          d[kk + 1] = Math.min(255, pick[1] * jit);
          d[kk + 2] = Math.min(255, pick[2] * jit);
          d[kk + 3] = 255;
        }
      }
      pctx.putImageData(img, 0, 0);
      actions.push({ type: 'clear' });
      redoActions.length = 0;
      render();
      return true;
    };

    resize();
    return self;
  }

  global.DanbiPaint = DanbiPaint;
})(window);
