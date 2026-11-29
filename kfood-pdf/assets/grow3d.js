/* ============================================================
   K-Food 3D Crop Growth Garden — Danbi Lab
   40 Korean crops, seed → harvest, draggable 3D stage.
   Requires three.min.js (r14x). Falls back to a 2D card without WebGL.
   ============================================================ */
(function () {
  'use strict';

  var PI = Math.PI, TAU = PI * 2;
  var host = document.getElementById('grow3d-root');
  if (!host) return;

  var LANG = host.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  var PDF_BASE = host.getAttribute('data-pdf-base') || '';
  var T = window.THREE;

  /* ---------------------------------------------------------------- utils */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function ease(x) { return x * x * (3 - 2 * x); }
  function gr(t, a, b) { if (b <= a) return t >= b ? 1 : 0; return ease(clamp((t - a) / (b - a), 0, 1)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function pick(a, b, k) { return k > 0.5 ? b : a; }

  var CUTS = [0, 0.20, 0.42, 0.66, 0.86];
  function stageOf(t) { var i = 0; for (var k = 0; k < CUTS.length; k++) if (t >= CUTS[k]) i = k; return i; }
  function nextCut(t) { for (var k = 0; k < CUTS.length; k++) if (CUTS[k] > t + 0.004) return CUTS[k]; return 1; }

  /* ------------------------------------------------------- three helpers */
  var MATS = {}, GEOS = {};
  function M(color, opts) {
    var key = color + '|' + (opts ? JSON.stringify(opts) : '');
    if (!MATS[key]) MATS[key] = new T.MeshLambertMaterial(Object.assign({ color: color }, opts || {}));
    return MATS[key];
  }
  function LM(color) { return M(color, { side: T.DoubleSide }); }
  function geo(key, make) { if (!GEOS[key]) GEOS[key] = make(); return GEOS[key]; }

  function cyl(rt, rb, h, color, seg, origin) {
    seg = seg || 10; origin = origin || 'bottom';
    var key = 'C|' + rt + '|' + rb + '|' + h + '|' + seg + '|' + origin;
    var g = geo(key, function () {
      var c = new T.CylinderGeometry(rt, rb, h, seg, 1, false);
      if (origin === 'bottom') c.translate(0, h / 2, 0);
      else if (origin === 'top') c.translate(0, -h / 2, 0);
      return c;
    });
    return new T.Mesh(g, M(color));
  }
  function sph(r, color, sx, sy, sz, wSeg, hSeg) {
    sx = sx == null ? 1 : sx; sy = sy == null ? 1 : sy; sz = sz == null ? 1 : sz;
    var key = 'S|' + r + '|' + sx + '|' + sy + '|' + sz + '|' + (wSeg || 14) + '|' + (hSeg || 10);
    var g = geo(key, function () {
      var s = new T.SphereGeometry(r, wSeg || 14, hSeg || 10);
      s.scale(sx, sy, sz); return s;
    });
    return new T.Mesh(g, M(color));
  }
  function box(w, h, d, color) {
    var key = 'B|' + w + '|' + h + '|' + d;
    return new T.Mesh(geo(key, function () { return new T.BoxGeometry(w, h, d); }), M(color));
  }
  function capsule(r, len, color) {
    if (!T.CapsuleGeometry) return cyl(r * 0.9, r, len + r, color, 10, 'top');
    var key = 'K|' + r + '|' + len;
    var g = geo(key, function () { var c = new T.CapsuleGeometry(r, len, 4, 10); c.translate(0, -(len / 2 + r), 0); return c; });
    return new T.Mesh(g, M(color));
  }

  /* --------------------------------------------------------------- leaves */
  function leafGeo(kind, asp, curl, cup, lobes) {
    var key = 'L|' + kind + '|' + asp + '|' + curl + '|' + cup + '|' + lobes;
    return geo(key, function () {
      function half(s) {
        var b;
        if (kind === 'round') b = asp * Math.pow(Math.max(0, 1 - Math.pow(2 * s - 1, 2)), 0.40);
        else if (kind === 'ovate') b = asp * Math.pow(Math.sin(PI * Math.pow(s, 0.55)), 0.46);
        else if (kind === 'spade') b = asp * Math.pow(Math.sin(PI * Math.pow(s, 0.45)), 0.46) * (1 - 0.12 * s);
        else if (kind === 'strap') b = asp * Math.pow(Math.sin(PI * Math.pow(s, 1.1)), 0.62) * 0.9;
        else if (kind === 'feather') b = asp * Math.pow(Math.sin(PI * Math.pow(s, 1.05)), 0.62) * 0.78;
        else b = asp * Math.pow(Math.sin(PI * Math.pow(s, 0.6)), 0.5);
        if (lobes > 0) {
          var wave = 0.5 + 0.5 * Math.cos(TAU * lobes * s);
          var deep = (kind === 'deep') ? 0.50 : (kind === 'ruffle' ? 0.26 : (kind === 'serrate' ? 0.13 : 0.12));
          b *= 1 - deep * wave * Math.sin(PI * Math.min(1, s * 1.12));
        }
        return Math.max(b, 0.0015);
      }
      var NU = 20, NV = 8, i, j, s0, w0, v0, x, y, z;
      var pos = [], idx = [];
      for (i = 0; i <= NU; i++) {
        s0 = i / NU;
        w0 = half(s0);
        for (j = 0; j <= NV; j++) {
          v0 = (j / NV) * 2 - 1;
          x = w0 * v0;
          y = s0;
          z = -curl * s0 * s0 + cup * (v0 * v0) * 0.55 * s0;
          pos.push(x, y, z);
        }
      }
      for (i = 0; i < NU; i++) {
        for (j = 0; j < NV; j++) {
          var a = i * (NV + 1) + j, b = a + 1, c = a + NV + 1, d = c + 1;
          idx.push(a, c, b, b, c, d);
        }
      }
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    });
  }

  function leafMesh(kind, asp, len, color, o) {
    o = o || {};
    var m = new T.Mesh(leafGeo(kind || 'round', asp || 0.4, o.curl == null ? 0.3 : o.curl,
      o.cup == null ? 0.18 : o.cup, o.lobes || 0), LM(color || '#6aa84f'));
    m.scale.setScalar(len || 0.5);
    return m;
  }

  /* A leaf = pivot(rotation) → [petiole] → blade, with a growth setter. */
  function addLeaf(parent, o) {
    var az = o.az || 0;
    var tilt = o.tilt == null ? 0.45 : o.tilt;
    var pv = new T.Group();
    pv.position.set(Math.cos(az) * (o.dist || 0), o.y || 0, Math.sin(az) * (o.dist || 0));
    pv.rotation.y = -(az + PI / 2);
    parent.add(pv);
    var e = { pv: pv, len: o.len || 0.5, a: o.a == null ? 0 : o.a, b: o.b == null ? 1 : o.b };
    var holder;
    if (o.petiole) {
      var st = cyl(o.pw || 0.014, (o.pw || 0.014) * 1.2, o.petiole, o.pcolor || o.color, 5);
      pv.add(st);
      holder = new T.Group();
      holder.position.y = o.petiole;
      pv.add(holder);
      e.stem = st; e.pet = o.petiole;
    } else {
      holder = pv;
    }
    holder.rotation.x = -(PI / 2 - tilt);
    if (o.twist) pv.rotation.z = o.twist;
    var m = leafMesh(o.kind || 'round', o.asp || 0.4, o.len || 0.5, o.color || '#6aa84f',
      { curl: o.curl, cup: o.cup, lobes: o.lobes });
    holder.add(m);
    e.mesh = m;
    e.set = function (s) {
      if (s <= 0.004) { e.mesh.visible = false; if (e.stem) e.stem.visible = false; return; }
      e.mesh.visible = true;
      e.mesh.scale.setScalar(e.len * s);
      if (e.stem) { e.stem.visible = true; e.stem.scale.y = s; holder.position.y = e.pet * s * 0.82; }
    };
    return e;
  }
  function showLeaves(arr, t) { for (var i = 0; i < arr.length; i++) arr[i].set(gr(t, arr[i].a, arr[i].b)); }

  function seedSprout(parent, color) {
    var s = sph(0.052, color || '#c9a86b', 1, 1.3, 0.95, 10, 8);
    s.position.set(0.02, 0.035, 0.015); s.rotation.z = 0.42; parent.add(s);
    var tap = cyl(0.009, 0.003, 0.18, '#efe4cb', 6);
    tap.position.set(0, -0.175, 0); parent.add(tap);
    return { seed: s, tap: tap };
  }
  function seedSproutUpdate(ss, t) {
    if (!ss) return;
    var s = 0.55 + 0.45 * gr(t, 0, 0.12);
    ss.seed.visible = t < 0.22;
    ss.seed.scale.setScalar(s);
    var r = gr(t, 0.02, 0.22);
    ss.tap.visible = r > 0.01 && t < 0.36;
    ss.tap.scale.set(0.6 + 0.4 * r, r, 0.6 + 0.4 * r);
  }

  /* --------------------------------------------------------------- flowers */
  function flowerHead(kind, color, center, size) {
    var g = new T.Group(), i, a;
    size = size || 0.08;
    if (kind === 'umbel') {
      for (i = 0; i < 7; i++) {
        a = i / 7 * TAU;
        var d = new T.Group();
        d.rotation.y = a; d.rotation.z = 0.55;
        var dot = sph(size * 0.42, color, 1, 1, 1, 8, 6);
        dot.position.set(0, size * 1.4, 0);
        d.add(dot); g.add(d);
      }
    } else if (kind === 'thistle') {
      var hd = sph(size * 0.72, center || '#6b4a86', 1, 1.2, 1, 10, 8);
      hd.position.y = size * 0.5; g.add(hd);
      for (i = 0; i < 14; i++) {
        a = i / 14 * TAU;
        var sp = cyl(0.003, 0.011, size * 1.0, color, 4);
        sp.position.set(Math.cos(a) * size * 0.45, size * 0.55, Math.sin(a) * size * 0.45);
        sp.rotation.x = -0.3 * Math.sin(a); sp.rotation.z = 0.3 * Math.cos(a);
        g.add(sp);
      }
      var cup0 = sph(size * 0.6, '#5c7d52', 1, 0.7, 1, 10, 8);
      cup0.position.y = size * 0.12; g.add(cup0);
    } else if (kind === 'bell') {
      /* a nodding bell: round crown, five tips, pale mouth */
      var crown = sph(size * 1.15, color, 0.9, 1.25, 0.9, 10, 8);
      crown.position.y = -size * 0.7; g.add(crown);
      for (i = 0; i < 5; i++) {
        var pa = i / 5 * TAU;
        var tip = sph(size * 0.42, color, 1, 1.7, 1, 6, 5);
        tip.position.set(Math.cos(pa) * size * 0.72, -size * 1.45, Math.sin(pa) * size * 0.72);
        g.add(tip);
      }
      var mouth = sph(size * 0.5, '#fdf6e4', 1, 0.45, 1, 8, 6);
      mouth.position.y = -size * 1.75; g.add(mouth);
      var calyx = sph(size * 0.42, '#6f9a52', 1, 0.7, 1, 8, 6);
      calyx.position.y = size * 0.18; g.add(calyx);
    } else if (kind === 'star') {
      for (i = 0; i < 5; i++) {
        a = i / 5 * TAU;
        var pg = new T.Group();
        pg.rotation.y = a;
        var pet = leafMesh('spade', 0.5, size * 1.5, color, { curl: 0.18, cup: 0.1 });
        pg.rotation.x = 0;
        pg.add(pet);
        pet.rotation.x = -PI / 2 + 0.55;
        g.add(pg);
      }
      var cn = sph(size * 0.42, center || '#e2b93c', 1, 0.7, 1, 8, 6);
      cn.position.y = size * 0.22; g.add(cn);
    } else if (kind === 'coneflower') {
      for (i = 0; i < 10; i++) {
        a = i / 10 * TAU;
        var pg2 = new T.Group();
        pg2.rotation.y = a;
        var pet2 = leafMesh('strap', 0.34, size * 1.7, color, { curl: 0.55, cup: 0.1 });
        pg2.add(pet2);
        pet2.rotation.x = -PI / 2 - 0.42;
        g.add(pg2);
      }
      var cone = cyl(size * 0.12, size * 0.45, size * 0.9, center || '#7a5a2f', 9);
      g.add(cone);
    } else { /* daisy */
      for (i = 0; i < 9; i++) {
        a = i / 9 * TAU;
        var pg3 = new T.Group();
        pg3.rotation.y = a;
        var pet3 = leafMesh('strap', 0.36, size * 1.6, color, { curl: 0.14, cup: 0.06 });
        pet3.rotation.x = -PI / 2 + 0.18;
        pg3.add(pet3);
        g.add(pg3);
      }
      var disc = sph(size * 0.5, center || '#e8c33a', 1, 0.55, 1, 10, 8);
      disc.position.y = size * 0.1; g.add(disc);
    }
    return g;
  }

  /* ---------------------------------------------------------------- fruits */
  function fruitMesh(kind, r, len, color, mat) {
    var m;
    if (kind === 'capsule') { m = capsule(r, len || r * 2, color); }
    else if (kind === 'cone') {
      m = new T.Mesh(geo('fcone|' + r + '|' + len, function () {
        var c = new T.CylinderGeometry(r * 0.06, r, len, 9, 1, false);
        c.translate(0, -len / 2, 0); return c;
      }), mat || M(color));
      return m;
    }
    else if (kind === 'oblong') { m = sph(r, color, 0.85, 1.5, 0.85, 12, 10); }
    else { m = sph(r, color, 1, 1, 1, 12, 10); }
    if (mat) m.material = mat;
    return m;
  }

  /* --------------------------------------------------------------- planter */
  function buildPlanter(opts) {
    var g = new T.Group();
    var root = !!opts.root;
    var W = root ? 1.90 : 1.98, D = root ? 1.16 : 1.52;
    var H = root ? 0.76 : 0.82, TW = 0.09;
    var wood = '#a2784a', woodD = '#8a6136', woodL = '#bd9560';
    var mats = [];
    function mat(color) { var m = new T.MeshLambertMaterial({ color: color }); mats.push(m); return m; }
    function boxAt(w, h, d, x, y, z, c) {
      var m = new T.Mesh(geo('B|' + w + '|' + h + '|' + d, function () { return new T.BoxGeometry(w, h, d); }), mat(c || wood));
      m.position.set(x, y, z); g.add(m); return m;
    }
    var yC = -H / 2 + 0.03;
    boxAt(W - 0.04, 0.09, D - 0.04, 0, -H + 0.06, 0, woodD);      /* floor */
    boxAt(TW, H, D, -W / 2 + TW / 2, yC, 0, wood);                 /* left */
    boxAt(TW, H, D, W / 2 - TW / 2, yC, 0, wood);                  /* right */
    boxAt(W, H, TW, 0, yC, -D / 2 + TW / 2, wood);                 /* back */
    if (!root) boxAt(W, H, TW, 0, yC, D / 2 - TW / 2, wood);       /* front (solid) */
    else {
      /* root crop: open front so the soil section and the root show */
      boxAt(W, 0.075, TW * 1.1, 0, 0.012, D / 2 - TW / 2, woodL);  /* top edge only */
    }
    /* rim */
    boxAt(W + 0.05, 0.07, 0.07, 0, 0.012, -D / 2 + 0.02, woodL);
    boxAt(0.07, 0.07, D, -W / 2 + 0.02, 0.012, 0, woodL);
    boxAt(0.07, 0.07, D, W / 2 - 0.02, 0.012, 0, woodL);
    boxAt(0.06, H - 0.12, 0.06, -W / 2 + 0.02, yC - 0.02, D / 2 - 0.05, woodD);
    boxAt(0.06, H - 0.12, 0.06, W / 2 - 0.02, yC - 0.02, D / 2 - 0.05, woodD);

    /* soil */
    var soilD = root ? 0.66 : 1.30;
    var soilH = root ? 0.74 : 0.86;
    var soilZ = root ? -0.02 : 0;
    var soilM = mat('#553c29');
    var soil = new T.Mesh(geo('B|' + (W - 0.22) + '|' + soilH + '|' + soilD, function () {
      return new T.BoxGeometry(W - 0.22, soilH, soilD);
    }), soilM);
    soil.position.set(0, -soilH / 2 - 0.01, soilZ);
    g.add(soil);
    var topM = mat('#63482f');
    var top = new T.Mesh(geo('B|' + (W - 0.20) + '|0.07|' + (soilD + 0.01), function () {
      return new T.BoxGeometry(W - 0.20, 0.07, soilD + 0.01);
    }), topM);
    top.position.set(0, -0.042, soilZ); g.add(top);
    if (root) {
      /* thin dark lip where the section is cut, so it reads as a slice */
      var lip = mat('#3f2b1c');
      var lipM = new T.Mesh(new T.PlaneGeometry(W - 0.22, 0.035), lip);
      lipM.rotation.x = -PI / 2;
      lipM.position.set(0, 0.002, soilZ + soilD / 2);
      g.add(lipM);
    }
    /* soil crumbs & pebbles */
    var R = rng(99);
    var crumbs = new T.Group();
    for (var i = 0; i < 26; i++) {
      var cr = sph(0.011 + R() * 0.016, pick('#6a4c33', '#5b422c', R()), 1, 0.7, 1, 7, 5);
      cr.position.set((R() - 0.5) * (W - 0.5), 0.005 + R() * 0.012, soilZ + (R() - 0.5) * (soilD - 0.1));
      cr.rotation.set(R() * 3, R() * 3, R() * 3);
      crumbs.add(cr);
    }
    for (var p2 = 0; p2 < 6; p2++) {
      var pe = sph(0.032 + R() * 0.026, pick('#9a9384', '#7d7668', R()), 1, 0.7, 0.9, 6, 5);
      pe.position.set((R() - 0.5) * (W - 0.6), 0.018, soilZ + (R() - 0.5) * (soilD - 0.2));
      pe.rotation.set(R() * 3, R() * 3, R() * 3);
      crumbs.add(pe);
    }
    g.add(crumbs);
    /* soft contact shade under the plant */
    var contact = new T.Mesh(new T.PlaneGeometry(1.9, 1.5),
      new T.MeshBasicMaterial({ map: radialTex('rgba(46,32,18,0.30)', 'rgba(46,32,18,0)'), transparent: true, depthWrite: false }));
    contact.rotation.x = -PI / 2;
    contact.position.set(0, 0.016, soilZ);
    g.add(contact);
    /* water puddle (minari) */
    if (opts.water) {
      var wm = new T.MeshLambertMaterial({ color: 0x8fd4e4, transparent: true, opacity: 0.55, depthWrite: false });
      mats.push(wm);
      var wl = new T.Mesh(new T.CircleGeometry(0.92, 28), wm);
      wl.rotation.x = -PI / 2; wl.position.set(0, 0.014, soilZ + 0.05); g.add(wl);
      var wm2 = new T.MeshLambertMaterial({ color: 0xe8f7fb, transparent: true, opacity: 0.6, depthWrite: false });
      mats.push(wm2);
      var ring = new T.Mesh(new T.RingGeometry(0.78, 0.82, 30), wm2);
      ring.rotation.x = -PI / 2; ring.position.set(0, 0.017, soilZ + 0.05); g.add(ring);
    }
    return { group: g, mats: mats, soilM: soilM, topM: topM, glass: null, soilFront: soilZ + soilD / 2 };
  }

  /* nameplate */
  var plateCache = {};
  function plateTexture(text) {
    var key = LANG + text;
    if (plateCache[key]) return plateCache[key];
    var c = document.createElement('canvas');
    c.width = 320; c.height = 152;
    var x = c.getContext('2d');
    var r = 22;
    x.fillStyle = '#14532d';
    x.beginPath();
    x.moveTo(r, 4); x.lineTo(320 - r, 4); x.quadraticCurveTo(316, 4, 316, 4 + r);
    x.lineTo(316, 148 - r); x.quadraticCurveTo(316, 148, 316 - r, 148);
    x.lineTo(r, 148); x.quadraticCurveTo(4, 148, 4, 148 - r);
    x.lineTo(4, 4 + r); x.quadraticCurveTo(4, 4, r, 4);
    x.closePath(); x.fill();
    x.strokeStyle = '#e7d7ac'; x.lineWidth = 5; x.stroke();
    x.fillStyle = '#fdf8e8'; x.textAlign = 'center'; x.textBaseline = 'middle';
    var fs = 74;
    x.font = '700 ' + fs + 'px -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';
    while (x.measureText(text).width > 280 && fs > 26) { fs -= 4; x.font = '700 ' + fs + 'px -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif'; }
    x.fillText(text, 160, 80);
    var tex = new T.CanvasTexture(c);
    if (T.SRGBColorSpace && tex.colorSpace !== undefined) tex.colorSpace = T.SRGBColorSpace;
    plateCache[key] = tex;
    return tex;
  }
  function addPlate(parent, text) {
    var grp = new T.Group();
    var stick = cyl(0.016, 0.018, 0.38, '#b08a55', 6);
    stick.position.set(-0.70, 0, 0.34);
    grp.add(stick);
    var tex = plateTexture(text);
    var board = new T.Mesh(new T.PlaneGeometry(0.52, 0.245), new T.MeshLambertMaterial({ map: tex, side: T.DoubleSide, transparent: true }));
    board.position.set(-0.70, 0.38, 0.41);
    board.rotation.set(-0.12, 0.28, 0);
    grp.add(board);
    var back = box(0.54, 0.265, 0.024, '#14532d');
    back.position.set(-0.70, 0.38, 0.396);
    back.rotation.set(-0.12, 0.28, 0);
    grp.add(back);
    parent.add(grp);
    return grp;
  }

  /* ============================================================ FACTORIES */

  /* leafy — rosette / upright leafy crops */
  function leafy(o) {
    var g = new T.Group(), R = rng(o.seed || 11), arr = [];
    var sprout = o.seed === false ? null : seedSprout(g, o.seedColor || '#c9a86b');
    var stem = null;
    if (o.stem) {
      stem = cyl(o.stem.rt || 0.03, o.stem.rb || 0.045, o.stem.h || 1.1, o.stem.color || '#4e7d3a', 8);
      stem.position.y = 0; g.add(stem);
    }
    (o.rings || []).forEach(function (rg, ri) {
      var n = rg.n || 6;
      for (var i = 0; i < n; i++) {
        var az = (rg.az0 || 0) + i * TAU / n + (R() - 0.5) * (rg.azJit == null ? 0.2 : rg.azJit);
        var a0 = rg.a0 == null ? 0.22 + ri * 0.09 : rg.a0 + i * (rg.step || 0.008);
        var len = (rg.len || 0.6) * (1 + (R() - 0.5) * (rg.lenJit == null ? 0.16 : rg.lenJit));
        arr.push(addLeaf(g, {
          az: az, tilt: (rg.tilt || 0.4) + (R() - 0.5) * (rg.tiltJit == null ? 0.14 : rg.tiltJit),
          dist: (rg.dist || 0.03) + ri * 0.012, y: (rg.y || 0) + ri * 0.02 + (R() - 0.5) * (rg.yJit || 0.02),
          kind: rg.kind || 'round', asp: rg.asp || 0.4, len: len, color: rg.color || '#6aa84f',
          curl: rg.curl, cup: rg.cup, lobes: rg.lobes,
          petiole: rg.petiole, pcolor: rg.pcolor, pw: rg.pw,
          a: a0, b: a0 + (rg.dur || 0.3)
        }));
      }
    });
    var head = null;
    if (o.head) {
      head = sph(o.head.r || 0.3, o.head.color || '#eaf3d6', 1, o.head.sy || 1.5, 1);
      head.position.y = o.head.y == null ? 0.7 : o.head.y;
      g.add(head);
    }
    var fls = (o.flowers || []).map(function (f) {
      var fg = flowerHead(f.kind || 'star', f.color || '#ffffff', f.center || '#e8c33a', f.size || 0.08);
      fg.position.set(f.x || 0, f.y == null ? 0.6 : f.y, f.z || 0);
      if (f.rot) fg.rotation.x = f.rot;
      g.add(fg);
      if (f.stemLen) {
        var st = cyl(0.009, 0.011, f.stemLen, f.stemColor || '#5f8f45', 5);
        st.position.set(f.x || 0, (f.y == null ? 0.6 : f.y) - f.stemLen, f.z || 0);
        g.add(st); fg.userData.stem = st;
      }
      return { g: fg, a: f.a == null ? 0.7 : f.a, b: f.b == null ? 0.95 : f.b, fade: f.fade };
    });
    return {
      group: g, update: function (t) {
        seedSproutUpdate(sprout, t);
        if (stem) { var s = gr(t, 0.10, 0.62); stem.visible = s > 0.01; stem.scale.set(0.72 + 0.28 * s, s, 0.72 + 0.28 * s); }
        showLeaves(arr, t);
        if (head) { var hs = gr(t, o.head.a == null ? 0.72 : o.head.a, o.head.b == null ? 0.96 : o.head.b); head.visible = hs > 0.01; head.scale.setScalar(hs); }
        fls.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          if (f.fade && t > f.fade) s *= 1 - gr(t, f.fade, f.fade + 0.07);
          f.g.visible = s > 0.01; f.g.scale.setScalar(s);
          if (f.g.userData.stem) f.g.userData.stem.visible = s > 0.08;
        });
      }
    };
  }

  /* blades — thin tubular / strap-leaf clusters (파, 부추, 달래) */
  function blades(o) {
    var g = new T.Group(), R = rng(o.seed || 41), list = [];
    var sprout = o.seed === false ? null : seedSprout(g, '#c9a86b');
    var base = null;
    if (o.base !== false) {
      base = cyl(o.baseRt || 0.085, o.baseRb || 0.115, o.baseH || 0.32, o.baseColor || '#f4efdd', 10);
      base.position.y = -0.06; g.add(base);
      for (var r = 0; r < 9; r++) {
        var a2 = r / 9 * TAU + R() * 0.4;
        var rt = cyl(0.007, 0.002, 0.10 + R() * 0.08, '#efe8d2', 4);
        rt.position.set(Math.cos(a2) * 0.05, -0.06, Math.sin(a2) * 0.05);
        rt.rotation.set(-(0.9 + R() * 0.5) * Math.sin(a2), 0, (0.9 + R() * 0.5) * Math.cos(a2));
        base.visible = true; g.add(rt);
        if (!list.roots) list.roots = [];
        list.roots.push(rt);
      }
    }
    var n = o.n || 9;
    for (var i = 0; i < n; i++) {
      var az = (o.az0 || 0) + i / n * TAU + (R() - 0.5) * 0.3;
      var pv = new T.Group();
      pv.position.set(Math.cos(az) * (o.spread || 0.05), o.y || 0, Math.sin(az) * (o.spread || 0.05));
      pv.rotation.y = -(az + PI / 2);
      pv.rotation.x = -(o.tilt || 0.14) - R() * (o.tiltJit || 0.16);
      g.add(pv);
      var h1 = (o.h1 || 0.5), h2 = Math.max(0.06, (o.len || 0.9) * (1 + (R() - 0.5) * 0.3) - h1);
      var s1 = cyl(o.w2 || 0.03, o.w1 || 0.036, h1, o.colorBase || o.color || '#8fbf5c', 7);
      pv.add(s1);
      var joint = new T.Group(); joint.position.y = h1; pv.add(joint);
      joint.rotation.x = -(o.bend || 0.18);
      var s2 = cyl(o.w3 || 0.013, o.w2 || 0.03, h2, o.color || '#7fae4f', 6);
      joint.add(s2);
      list.push({ pv: pv, s1: s1, s2: s2, joint: joint, h1: h1, a: (o.a0t || 0.16) + i * 0.02, b: (o.a0t || 0.16) + i * 0.02 + 0.5 });
    }
    return {
      group: g, update: function (t) {
        seedSproutUpdate(sprout, t);
        if (base) base.scale.y = Math.max(gr(t, 0.1, 0.4), 0.001);
        if (list.roots) list.roots.forEach(function (r) { r.visible = t > 0.05; });
        for (var i = 0; i < list.length; i++) {
          var e = list[i], s = gr(t, e.a, e.b);
          e.pv.visible = s > 0.004;
          if (s <= 0.004) continue;
          e.s1.scale.set(0.6 + 0.4 * s, s, 0.6 + 0.4 * s);
          e.s2.scale.set(0.6 + 0.4 * s, s, 0.6 + 0.4 * s);
          e.joint.position.y = e.h1 * s;
        }
      }
    };
  }

  /* rooted — leafy top + edible root below (cutaway) */
  function rooted(o) {
    var top = leafy(Object.assign({}, o.top, { seed: o.seed !== false }));
    var g = new T.Group(), R = rng(o.seed || 71);
    top.group.scale.setScalar(o.topScale || 1.22);
    g.add(top.group);
    var rootGrp = new T.Group();
    rootGrp.position.set(0, o.rootY == null ? -0.2 : o.rootY, Math.max(o.rootZ == null ? 0.31 : o.rootZ, 0.31));
    g.add(rootGrp);
    var shape = o.rootShape || 'round';
    var rcolor = o.rootColor || '#f1ead9';
    var parts = [];
    if (shape === 'round') {
      var rb = sph(o.rootR || 0.26, rcolor, 1, 1.08, 0.50, 14, 10);
      rootGrp.add(rb); parts.push(rb);
      var cap = sph((o.rootR || 0.26) * 0.92, o.rootTop || '#bcd18b', 1, 0.5, 0.6, 12, 8);
      cap.position.y = (o.rootR || 0.26) * 0.95; rootGrp.add(cap); parts.push(cap);
      var tail = cyl(0.012, 0.004, 0.3, rcolor, 5, 'top');
      tail.position.y = -(o.rootR || 0.26) * 1.0; rootGrp.add(tail); parts.push(tail);
    } else if (shape === 'bulb') {
      var bl = sph(o.rootR || 0.28, rcolor, 1, 0.86, 0.42, 14, 10);
      rootGrp.add(bl); parts.push(bl);
      var neck = cyl(0.05, 0.075, 0.28, '#cbb27c', 8);
      neck.position.y = (o.rootR || 0.28) * 0.55; rootGrp.add(neck); parts.push(neck);
      var hairs = new T.Group();
      for (var h = 0; h < 10; h++) {
        var ha = h / 10 * TAU;
        var hr = cyl(0.004, 0.001, 0.13 + R() * 0.06, '#efe6cf', 3, 'top');
        hr.position.set(Math.cos(ha) * 0.06, -(o.rootR || 0.28) * 0.72, Math.sin(ha) * 0.03);
        hr.rotation.set(Math.cos(ha) * 0.5, 0, Math.sin(ha) * 0.5);
        hairs.add(hr);
      }
      rootGrp.add(hairs); parts.push(hairs);
    } else if (shape === 'taper') {
      var tp = cyl(o.rootR || 0.1, 0.008, o.rootLen || 0.72, rcolor, 10, 'top');
      rootGrp.add(tp); parts.push(tp);
      var collar = cyl((o.rootR || 0.1) * 1.05, (o.rootR || 0.1) * 1.05, 0.05, o.rootTop || '#d8b26a', 10, 'top');
      collar.position.y = 0.03; rootGrp.add(collar); parts.push(collar);
    } else if (shape === 'tuber') {
      for (var k = 0; k < (o.tuberN || 4); k++) {
        var tb = sph((o.rootR || 0.12) * (0.85 + R() * 0.4), rcolor, 1.1, 0.85, 0.6, 12, 8);
        tb.position.set((R() - 0.5) * 0.5, (R() - 0.5) * 0.22 - 0.02, (R() - 0.5) * 0.1);
        tb.rotation.set(R(), R() * 2, R());
        rootGrp.add(tb); parts.push(tb);
      }
    } else if (shape === 'long') {
      var lg = cyl((o.rootR || 0.07) * 0.8, (o.rootR || 0.07) * 1.5, o.rootLen || 0.5, rcolor, 9, 'top');
      rootGrp.add(lg); parts.push(lg);
      for (var q = 0; q < 3; q++) {
        var sb = cyl(0.012, 0.006, 0.18 + R() * 0.1, rcolor, 4, 'top');
        sb.position.set((R() - 0.5) * 0.1, -(0.12 + R() * 0.25), 0);
        sb.rotation.z = (R() - 0.5) * 1.2;
        rootGrp.add(sb); parts.push(sb);
      }
    } else if (shape === 'rhizome') {
      for (var m = 0; m < 5; m++) {
        var rm = sph((o.rootR || 0.07), '#e3d3ae', 1, 0.9, 0.55, 10, 7);
        rm.position.set(-0.26 + m * 0.13, (m % 2 ? 0.03 : -0.02), 0);
        rootGrp.add(rm); parts.push(rm);
      }
    }
    return {
      group: g, update: function (t) {
        top.update(t);
        var s = gr(t, o.rootA == null ? 0.5 : o.rootA, o.rootB == null ? 1 : o.rootB);
        rootGrp.visible = s > 0.01;
        rootGrp.scale.set(Math.max(s, 0.001), Math.max(s, 0.001), Math.max(s * 0.72, 0.001));
      }
    };
  }

  /* bush — stem, branches, leaves, flowers, fruit clusters */
  function bush(o) {
    var g = new T.Group(), R = rng(o.seed || 21), arr = [], tiers = [], fls = [], fruits = [];
    var sprout = seedSprout(g, '#c9a86b');
    var stem = cyl(o.rt || 0.04, o.rb || 0.055, o.h || 1.35, o.stemColor || '#4e7d3a', 8);
    g.add(stem);
    var stake = null;
    if (o.stake) {
      stake = cyl(0.02, 0.023, o.stakeH || 1.55, '#c8a874', 6);
      stake.position.set(o.stakeX == null ? 0.26 : o.stakeX, 0, o.stakeZ == null ? -0.12 : o.stakeZ);
      g.add(stake);
    }
    (o.tiers || []).forEach(function (tr) {
      for (var k = 0; k < (tr.n || 2); k++) {
        var az = (tr.az0 || 0) + k * PI + (R() - 0.5) * 0.7;
        var bg = new T.Group();
        bg.position.y = tr.y || 0.5;
        bg.rotation.y = -(az + PI / 2);
        bg.rotation.x = -(tr.ang || 1.0);
        g.add(bg);
        var bl = cyl(0.016, 0.026, tr.len || 0.34, o.stemColor || '#4e7d3a', 6);
        bg.add(bl);
        for (var li = 0; li < (tr.leaves || 3); li++) {
          arr.push(addLeaf(g, {
            az: az + (li - (tr.leaves - 1) / 2) * (tr.fan || 1.05),
            tilt: (tr.tilt || 0.62) + li * 0.08,
            dist: (tr.dist || 0.19) + li * 0.03,
            y: (tr.y || 0.5) + li * 0.10,
            kind: tr.kind || 'ovate', asp: tr.asp || 0.36, len: (tr.leafLen || 0.3) * (1 + (R() - 0.5) * 0.22),
            color: tr.color || '#3f7031', curl: 0.34, cup: 0.22,
            a: (tr.a0 == null ? 0.34 : tr.a0) + li * 0.02, b: (tr.a0 == null ? 0.34 : tr.a0) + 0.3
          }));
        }
        tiers.push({ g: bg, mesh: bl, a: tr.ba == null ? 0.28 : tr.ba, b: tr.bb == null ? 0.62 : tr.bb, len: tr.len || 0.34 });
      }
    });
    (o.flowers || []).forEach(function (f) {
      var fg = flowerHead(f.kind || 'star', f.color || '#ffffff', f.center || '#e6c53c', f.size || 0.075);
      fg.position.set(f.x || 0, f.y || 0.8, f.z || 0);
      if (f.rot != null) fg.rotation.x = f.rot;
      g.add(fg);
      fls.push({ g: fg, a: f.a == null ? 0.62 : f.a, b: f.b == null ? 0.76 : f.b, fade: f.fade == null ? 0.86 : f.fade });
    });
    (o.fruit || []).forEach(function (fc) {
      var mat = null;
      if (fc.ripe) mat = new T.MeshStandardMaterial({ color: fc.color, roughness: 0.42, metalness: 0.03 });
      var cg = new T.Group();
      cg.position.set(fc.x == null ? 0.18 : fc.x, fc.y || 0.85, fc.z == null ? 0.14 : fc.z);
      var members = [];
      for (var i = 0; i < (fc.n || 5); i++) {
        var fm = fruitMesh(fc.kind || 'ball', fc.r || 0.075, fc.len, fc.color, mat || null);
        fm.position.set((R() - 0.5) * (fc.spread || 0.3), -(i * (fc.gap || 0.15)) - (fc.drop || 0), (R() - 0.5) * (fc.spread || 0.3));
        if (fc.kind === 'capsule' || fc.kind === 'cone') fm.rotation.z = (R() - 0.5) * 0.25;
        cg.add(fm); members.push(fm);
      }
      if (fc.stalk) {
        var st = cyl(0.008, 0.01, fc.stalk, '#5f8f45', 4);
        st.position.set(fc.x || 0, (fc.y || 0.85) - fc.stalk, fc.z || 0);
        g.add(st);
      }
      g.add(cg);
      fruits.push({ g: cg, mat: mat, color: new T.Color(fc.color), ripe: new T.Color(fc.ripe || fc.color),
        a: fc.a == null ? 0.78 : fc.a, b: fc.b == null ? 1 : fc.b, ra: fc.ra == null ? 0.82 : fc.ra, rb: fc.rb == null ? 1 : fc.rb });
    });
    return {
      group: g, update: function (t) {
        seedSproutUpdate(sprout, t);
        var ss = gr(t, 0.08, 0.55);
        stem.visible = ss > 0.01; stem.scale.set(0.7 + 0.3 * ss, ss, 0.7 + 0.3 * ss);
        if (stake) stake.visible = t > 0.06;
        tiers.forEach(function (e) {
          var s = gr(t, e.a, e.b);
          e.g.visible = s > 0.01;
          e.mesh.scale.y = s;
        });
        showLeaves(arr, t);
        fls.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          if (f.fade && t > f.fade) s *= 1 - gr(t, f.fade, f.fade + 0.08);
          f.g.visible = s > 0.02; f.g.scale.setScalar(s);
        });
        fruits.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          f.g.visible = s > 0.01;
          f.g.scale.setScalar(Math.max(s, 0.001));
          if (f.mat) { var k = gr(t, f.ra, f.rb); f.mat.color.copy(f.color).lerp(f.ripe, k); }
        });
      }
    };
  }

  /* tree — trunk, branches, canopy, blossom, fruit */
  function tree(o) {
    var g = new T.Group(), R = rng(o.seed || 51);
    var H = o.h || 1.5;
    var trunk = cyl(o.tr || 0.042, o.br || 0.10, H, '#7b5a3c', 9);
    g.add(trunk);
    var branches = [], canopy = [], blossoms = [], cherries = [];
    var nLimb = (o.limbs && o.limbs.length) ? o.limbs.length + 2 : 6;
    var cy = H * 0.95;
    var tips = [];
    for (var i = 0; i < nLimb; i++) {
      var az = i / nLimb * TAU + (R() - 0.5) * 0.5;
      var y0 = H * (0.40 + 0.42 * (i / Math.max(1, nLimb - 1)));
      var reach = 0.34 + R() * 0.26;
      var up = cy - y0 + (R() - 0.5) * 0.22;
      var dir = new T.Vector3(Math.cos(az) * reach, Math.max(0.16, up), Math.sin(az) * reach);
      var len = dir.length();
      var bg = new T.Group();
      bg.position.set(0, y0, 0);
      bg.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), dir.clone().normalize());
      g.add(bg);
      var bm = cyl(0.009, 0.030, len, '#7b5a3c', 6);
      bg.add(bm);
      branches.push({ g: bg, mesh: bm, a: 0.26 + i * 0.02, b: 0.60 + i * 0.02 });
      tips.push(new T.Vector3(dir.x, y0 + dir.y, dir.z));
    }
    /* canopy: a loose dome of leaf clusters over the branch tips */
    for (var k = 0; k < tips.length; k++) {
      for (var j = 0; j < 2; j++) {
        var t0 = tips[k];
        var bl = sph(0.15 + R() * 0.07, pick('#6fa84a', '#84bd5c', R()), 1.05, 0.82, 1.05, 10, 8);
        bl.position.set(t0.x + (R() - 0.5) * 0.26, t0.y + 0.02 + (R() - 0.4) * 0.2, t0.z + (R() - 0.5) * 0.26);
        g.add(bl);
        canopy.push({ g: bl, a: 0.36 + k * 0.02, b: 0.70 + k * 0.02 });
        for (var b = 0; b < 2; b++) {
          var bf = sph(0.038 + R() * 0.012, '#fff0f4', 1, 1, 1, 8, 6);
          bf.position.set(bl.position.x + (R() - 0.5) * 0.26, bl.position.y + (R() - 0.1) * 0.2, bl.position.z + (R() - 0.5) * 0.26);
          bf.visible = false;
          g.add(bf); blossoms.push(bf);
        }
        for (var c = 0; c < 2; c++) {
          var ch = sph(0.048, '#b8232f', 1, 1, 1, 10, 8);
          ch.position.set(bl.position.x + (R() - 0.5) * 0.3, bl.position.y - 0.14 - R() * 0.15, bl.position.z + (R() - 0.5) * 0.3);
          ch.visible = false;
          g.add(ch); cherries.push(ch);
        }
      }
    }
    return {
      group: g, update: function (t) {
        var s = gr(t, 0.02, 0.55);
        trunk.visible = s > 0.01; trunk.scale.set(0.6 + 0.4 * s, s, 0.6 + 0.4 * s);
        branches.forEach(function (e) { var k = gr(t, e.a, e.b); e.g.visible = k > 0.01; e.mesh.scale.y = Math.max(k, 0.001); });
        canopy.forEach(function (e) { var k = gr(t, e.a, e.b); e.g.visible = k > 0.01; e.g.scale.setScalar(Math.max(k, 0.001)); });
        var bs = gr(t, 0.60, 0.78) * (1 - gr(t, 0.85, 0.92));
        blossoms.forEach(function (b) { b.visible = bs > 0.03; b.scale.setScalar(Math.max(bs, 0.001)); });
        var cs = gr(t, 0.83, 1.0);
        cherries.forEach(function (c) { c.visible = cs > 0.03; c.scale.setScalar(Math.max(cs, 0.001)); });
      }
    };
  }

  /* minari — hollow stems in water with fine leaflets */
  function buildMinari() {
    var g = new T.Group(), R = rng(601), stems = [], leaves = [];
    for (var i = 0; i < 11; i++) {
      var az = i / 11 * TAU + R() * 0.4;
      var pv = new T.Group();
      pv.position.set(Math.cos(az) * (0.06 + R() * 0.5), 0, Math.sin(az) * (0.06 + R() * 0.4));
      pv.rotation.y = -(az + PI / 2);
      pv.rotation.x = -(0.1 + R() * 0.3);
      g.add(pv);
      var hh = 0.62 + R() * 0.42;
      var st = cyl(0.011, 0.016, hh, '#9dbb63', 6);
      pv.add(st);
      stems.push({ pv: pv, st: st, a: 0.14 + i * 0.03, b: 0.14 + i * 0.03 + 0.5 });
      for (var lf = 0; lf < 3; lf++) {
        var lp = new T.Group();
        lp.position.y = hh * (0.55 + lf * 0.2);
        pv.add(lp);
        var n2 = 3;
        for (var q = 0; q < n2; q++) {
          var a2 = q / n2 * TAU;
          var lfm = leafMesh('spade', 0.55, 0.085, '#6fa845', { curl: 0.25, cup: 0.2 });
          lfm.position.set(Math.cos(a2) * 0.03, 0, Math.sin(a2) * 0.03);
          lfm.rotation.set(-(PI / 2 - 0.4), a2, 0);
          lp.add(lfm); leaves.push({ m: lfm, a: 0.4 + i * 0.02 + lf * 0.03, b: 0.85 });
        }
      }
    }
    return {
      group: g, update: function (t) {
        stems.forEach(function (e) {
          var s = gr(t, e.a, e.b);
          e.pv.visible = s > 0.01; e.st.scale.set(0.7 + 0.3 * s, s, 0.7 + 0.3 * s);
        });
        leaves.forEach(function (e) {
          var s = gr(t, e.a, e.b);
          e.m.visible = s > 0.02; e.m.scale.setScalar(0.085 * s);
        });
      }
    };
  }

  /* gosari — fiddlehead that uncoils into a frond */
  function buildGosari() {
    var g = new T.Group(), R = rng(701), fronds = [];
    for (var f = 0; f < 5; f++) {
      var az = f / 5 * TAU + R() * 0.35;
      var base = new T.Group();
      base.position.set(Math.cos(az) * 0.14, 0, Math.sin(az) * 0.14);
      base.rotation.y = -(az + PI / 2);
      g.add(base);
      var segs = [], parent = base, n = 9;
      for (var i = 0; i < n; i++) {
        var sg = new T.Group();
        if (i > 0) sg.position.y = 0.145 * (1 - 0.045 * i);
        parent.add(sg);
        var w = (0.024 - i * 0.0018);
        var cylm = cyl(w * 0.7, w, 0.145 * (1 - 0.045 * i), '#7fae52', 5);
        sg.add(cylm);
        var pinnae = [];
        if (i >= 2) {
          for (var q = 0; q < 2; q++) {
            var a2 = (q === 0 ? 1 : -1) * (PI / 2 - 0.6);
            var plen = 0.155 * (1 - i * 0.055);
            var pm = leafMesh('strap', 0.38, plen, '#74a84b', { curl: 0.35, cup: 0.12 });
            var pp = new T.Group();
            pp.rotation.y = a2;
            pm.rotation.x = -PI / 2 - 0.55;
            pp.add(pm);
            pp.position.y = 0.105;
            sg.add(pp);
            pinnae.push(pm);
          }
        }
        segs.push({ g: sg, mesh: cylm, pinnae: pinnae });
        parent = sg;
      }
      fronds.push({ base: base, segs: segs, a: 0.16 + f * 0.045, b: 0.7 + f * 0.045 });
    }
    return {
      group: g, update: function (t) {
        fronds.forEach(function (fr) {
          var open = gr(t, fr.a, fr.b);
          var vis = gr(t, 0.1, 0.24);
          fr.base.visible = open > 0.002;
          fr.base.rotation.x = 0.55 * (1 - open) - 0.30 * open;
          fr.base.scale.setScalar(Math.max(vis, 0.001));
          for (var i = 0; i < fr.segs.length; i++) {
            var sg = fr.segs[i];
            var bend = (1 - open) * (i < 6 ? 0.5 : 0.22) + open * (i > 3 ? 0.06 : 0);
            sg.g.rotation.x = bend;
            sg.mesh.scale.set(0.8 + 0.2 * vis, open * 0.35 + 0.65, 0.8 + 0.2 * vis);
            for (var q = 0; q < sg.pinnae.length; q++) {
              var pm = sg.pinnae[q];
              pm.visible = open > 0.25;
              pm.scale.setScalar(Math.max(0.135 * gr(open, 0.25, 0.9), 0.001));
            }
          }
        });
      }
    };
  }

  /* dureup — furled spring bud opening into a compound leaf */
  function buildDureup() {
    var g = new T.Group(), R = rng(801);
    var stalk = cyl(0.05, 0.075, 0.56, '#8a7c4a', 8);
    g.add(stalk);
    var buds = [];
    for (var b = 0; b < 3; b++) {
      var az = b / 3 * TAU + 0.4;
      var bg = new T.Group();
      bg.position.set(Math.cos(az) * 0.06, 0.54, Math.sin(az) * 0.06);
      bg.rotation.y = -(az + PI / 2);
      g.add(bg);
      var cones = [];
      for (var c = 0; c < 7; c++) {
        var ca = c / 7 * TAU;
        var cn = cyl(0.004, 0.022, 0.22, pick('#93794a', '#a9935a', R()), 5);
        cn.position.set(Math.cos(ca) * 0.05, 0.02, Math.sin(ca) * 0.05);
        cn.rotation.x = -Math.cos(ca) * 0.22;
        cn.rotation.z = Math.sin(ca) * 0.22;
        bg.add(cn); cones.push(cn);
      }
      var leaflets = [];
      for (var l = 0; l < 7; l++) {
        var la = (l - 3) * 0.42;
        var lp = new T.Group();
        lp.rotation.y = la;
        lp.position.y = 0.06 + Math.abs(l - 3) * 0.02;
        bg.add(lp);
        var mm = leafMesh('ovate', 0.34, 0.34 + (1 - Math.abs(l - 3) / 3) * 0.1, '#69a247', { curl: 0.4, cup: 0.26 });
        mm.rotation.x = -PI / 2 + 0.45 + Math.abs(l - 3) * 0.12;
        lp.add(mm); leaflets.push(mm);
      }
      buds.push({ g: bg, cones: cones, leaflets: leaflets });
    }
    return {
      group: g, update: function (t) {
        var ss = gr(t, 0.04, 0.4);
        stalk.visible = ss > 0.01; stalk.scale.set(0.7 + 0.3 * ss, ss, 0.7 + 0.3 * ss);
        var open = gr(t, 0.4, 0.75);
        buds.forEach(function (bd, i) {
          bd.g.visible = t > 0.1 + i * 0.02;
          bd.g.rotation.x = open * 0.35;
          bd.cones.forEach(function (c, j) {
            var spread = 0.08 + open * 0.5;
            var a = j / 7 * TAU;
            c.position.x = Math.cos(a) * spread;
            c.position.z = Math.sin(a) * spread;
            c.rotation.x = -Math.cos(a) * (0.22 + open * 0.9);
            c.rotation.z = Math.sin(a) * (0.22 + open * 0.9);
            c.visible = open < 0.98;
          });
          var ls = gr(t, 0.55, 0.95);
          bd.leaflets.forEach(function (lf) {
            lf.visible = ls > 0.02;
            lf.scale.setScalar(Math.max(0.4 * ls, 0.001));
          });
        });
      }
    };
  }

  /* ============================================================== CROPS */
  function LF(c) { return function () { return leafy(c); }; }
  function BL(c) { return function () { return blades(c); }; }
  function RT(c) { return function () { return rooted(c); }; }
  function BS(c) { return function () { return bush(c); }; }
  function TR(c) { return function () { return tree(c); }; }

  var CROPS = [
    { id: 'lettuce', ko: '상추', en: 'Lettuce', e: '🥬', cat: 'leaf', seed: 31,
      L: ['씨앗', '떡잎', '본잎', '겹겹 잎', '수확'], LE: ['Seed', 'Cotyledon', 'True leaves', 'Layered head', 'Harvest'],
      D: ['상추 씨는 빛을 좋아해 흙 위에 살짝 눌러만 주세요.', '떡잎 두 장이 벌어지면 볕 좋은 곳에서 물만 주세요.', '본잎이 3~4장 나오면 15cm 간격으로 솎아 줍니다.', '겉잎부터 한 장씩 뜯어 먹으면 속잎이 계속 올라옵니다.', '아침에 수확해 키친타월과 밀봉하면 일주일은 싱싱합니다.'],
      DE: ['Lettuce seed needs light — press it in, do not bury it.', 'Once the two cotyledons open, keep it in sun and water only.', 'At three or four true leaves, thin to 15 cm.', 'Pick the outer leaves first and the heart keeps coming.', 'Harvest in the morning; store with a paper towel — a week fresh.'],
      S: '중부 3~4월·8~9월 파종 · 5~6주 뒤 수확 · 볕 좋은 곳',
      SE: 'Central Korea: sow Mar–Apr / Aug–Sep · harvest in 5–6 weeks · full sun',
      b: LF({ seed: 31, rings: [
        { n: 10, len: 0.92, asp: 0.40, tilt: 0.22, color: '#76b552', curl: 0.34, cup: 0.34, a0: 0.22, dur: 0.34 },
        { n: 8, len: 0.80, asp: 0.38, tilt: 0.52, color: '#7fbb57', curl: 0.36, cup: 0.34, a0: 0.36, dur: 0.32 },
        { n: 6, len: 0.66, asp: 0.36, tilt: 0.84, color: '#89c360', curl: 0.38, cup: 0.32, a0: 0.50, dur: 0.30 },
        { n: 5, len: 0.46, asp: 0.35, tilt: 0.82, color: '#95cb6a', curl: 0.40, cup: 0.30, a0: 0.64, dur: 0.30 },
        { n: 4, len: 0.32, asp: 0.33, tilt: 0.86, color: '#a3d478', curl: 0.42, cup: 0.32, a0: 0.78, dur: 0.22 }
      ] }) },

    { id: 'baechu', ko: '배추', en: 'Napa Cabbage', e: '🥬', cat: 'leaf',
      L: ['씨앗', '떡잎', '겉잎', '속차기', '수확'], LE: ['Seed', 'Cotyledon', 'Outer leaves', 'Heading', 'Harvest'],
      D: ['배추 씨는 20~25℃에서 사흘이면 싹이 트는 빠른 씨앗입니다.', '떡잎이 벌어지면 볕을 듬뿍, 물은 흙이 마를 때만 주세요.', '잎이 6~8장이면 30cm 간격으로 옮겨 심습니다.', '속잎이 겉잎을 감싸며 결구가 시작됩니다.', '속이 꽉 찼을 때 수확. 신문지로 세워 두면 1~2개월 갑니다.'],
      DE: ['Napa cabbage germinates in about three days at 20–25 °C.', 'Give it full sun and water only when the soil dries.', 'At six to eight leaves, transplant to 30 cm spacing.', 'The inner leaves start wrapping the outer ones.', 'Cut when firm; stand it in newspaper for one to two months.'],
      S: '중부 8월 말~9월 파종 · 11월 수확 · 김장용 · 서늘한 기후',
      SE: 'Central Korea: sow late Aug–Sep · harvest Nov · for kimjang · cool weather',
      pdf: 'kfood_pdf_baechu_gubi.pdf', pl: '배추 고르기·국산 구별 PDF', ple: 'Cabbage buying guide PDF (Korean)',
      b: LF({ seed: 37, rings: [
        { n: 7, len: 1.16, asp: 0.56, tilt: 0.30, color: '#93bd66', curl: 0.26, cup: 0.20, lobes: 2, a0: 0.26, dur: 0.30 },
        { n: 6, len: 1.22, asp: 0.48, tilt: 0.66, color: '#a9cd7c', curl: 0.34, cup: 0.28, lobes: 2, a0: 0.44, dur: 0.30 },
        { n: 5, len: 1.12, asp: 0.40, tilt: 1.16, kind: 'ovate', color: '#c8dea4', curl: 0.40, cup: 0.34, a0: 0.60, dur: 0.30 }
      ], head: { r: 0.21, color: '#cfe3a4', y: 0.56, sy: 1.6, a: 0.74, b: 0.96 } }) },

    { id: 'daepa', ko: '대파', en: 'Green Onion', e: '🌿', cat: 'leaf',
      L: ['씨앗·모종', '실파', '북주기', '연백부', '수확'], LE: ['Seed', 'Slips', 'Hilling', 'White base', 'Harvest'],
      D: ['대파는 씨로도 모종으로도 시작합니다. 뿌리를 살짝 다듬어 심어요.', '가느다란 실파가 올라옵니다. 흙을 조금씩 북돋아 주세요.', '잎이 5~6장이면 북주기로 흰 부분을 길게 만듭니다.', '흰 대가 굵어지고 잎이 진한 초록으로 올라옵니다.', '뿌리째 뽑아 쓰고, 남은 흰 부분은 3개월 냉동 보관합니다.'],
      DE: ['Start green onion from seed or slips; trim the roots a little.', 'Thin green shoots come up — hill a little soil around them.', 'At five or six leaves, hill up so the white part grows longer.', 'The white base thickens and the leaves turn deep green.', 'Pull as needed; freeze the white parts for up to three months.'],
      S: '중부 3~4월·9월 파종 · 6~7월·이듬해 봄 수확 · 노지 월동',
      SE: 'Central Korea: sow Mar–Apr / Sep · harvest Jun–Jul or next spring · hardy outdoors',
      pdf: 'kfood_pdf_daepa.pdf', pl: '대파 손질·보관 PDF', ple: 'Green onion storage PDF (Korean)',
      b: BL({ seed: 43, n: 9, len: 1.55, spread: 0.05, h1: 0.6, w1: 0.05, w2: 0.042, w3: 0.016, color: '#6fa544', colorBase: '#a8c96e', tilt: 0.10, tiltJit: 0.22, bend: 0.12, baseH: 0.34, baseRt: 0.09, baseRb: 0.12 }) },

    { id: 'jjokpa', ko: '쪽파', en: 'Small Scallion', e: '🧅', cat: 'leaf',
      L: ['씨앗·쪽파', '싹', '잎', '분얼', '수확'], LE: ['Seed', 'Sprout', 'Leaves', 'Clumping', 'Harvest'],
      D: ['쪽파는 씨로도, 알뿌리로도 심습니다. 김장철엔 포기째 심어요.', '가느다란 싹이 여러 개 올라옵니다.', '잎이 가늘고 길게 자라며 포기가 늘어납니다.', '한 포기에서 여러 갈래로 갈라집니다.', '뿌리째 뽑아 김장·파김치에. 흰 부분이 통통할 때가 좋아요.'],
      DE: ['Grow small scallions from seed or sets; plant in clumps for kimjang.', 'Several thin shoots come up together.', 'Leaves grow long and slender as the clump fills out.', 'One clump splits into many stems.', 'Pull whole for kimchi — best when the white base is plump.'],
      S: '중부 3~4월·8~9월 파종 · 60일 뒤 수확 · 서늘한 기후',
      SE: 'Central Korea: sow Mar–Apr / Aug–Sep · 60 days · cool weather',
      b: BL({ seed: 44, n: 8, len: 0.80, spread: 0.09, h1: 0.30, w1: 0.035, w2: 0.028, w3: 0.010, color: '#6da44a', colorBase: '#b4d283', tilt: 0.18, tiltJit: 0.30, bend: 0.25, baseH: 0.20, baseRt: 0.06, baseRb: 0.09 }) },

    { id: 'gat', ko: '갓', en: 'Mustard Greens', e: '🌿', cat: 'leaf',
      L: ['씨앗', '떡잎', '본잎', '잎 넓어짐', '수확'], LE: ['Seed', 'Cotyledon', 'True leaves', 'Broad leaves', 'Harvest'],
      D: ['갓은 씨를 흩어 뿌리면 사흘이면 싹이 올라옵니다.', '떡잎이 벌어지면 10cm 간격으로 솎아 주세요.', '거친 톱니 잎이 올라오고 잎자루가 자랍니다.', '잎이 넓게 퍼지고 매운 향이 짙어집니다.', '20cm 전후에 뿌리째 뽑아 김치·겉절이에. 잎이 클수록 매워요.'],
      DE: ['Scatter mustard seed and it is up in three days.', 'Thin to 10 cm once the cotyledons open.', 'Toothed leaves rise on lengthening stalks.', 'Leaves spread wide and the peppery scent deepens.', 'Pull at about 20 cm for kimchi — bigger leaves get hotter.'],
      S: '중부 3~4월·8~10월 파종 · 25~40일 수확 · 서늘한 기후',
      SE: 'Central Korea: sow Mar–Apr / Aug–Oct · 25–40 days · cool weather',
      b: LF({ seed: 45, rings: [
        { n: 6, len: 0.85, asp: 0.50, tilt: 0.55, kind: 'lobed', lobes: 4, color: '#6fa84a', curl: 0.30, cup: 0.24, petiole: 0.12, pcolor: '#a8c47a', pw: 0.022, a0: 0.24, dur: 0.30 },
        { n: 5, len: 0.72, asp: 0.46, tilt: 0.95, kind: 'lobed', lobes: 4, color: '#7bb452', curl: 0.32, cup: 0.24, petiole: 0.20, pcolor: '#b3cf85', pw: 0.020, a0: 0.44, dur: 0.30 },
        { n: 4, len: 0.60, asp: 0.42, tilt: 1.25, kind: 'lobed', lobes: 3, color: '#8cc062', curl: 0.34, cup: 0.22, petiole: 0.28, pcolor: '#bcd792', a0: 0.62, dur: 0.30 }
      ] }) },

    { id: 'yeolmu', ko: '열무', en: 'Yeolmu Radish Greens', e: '🥗', cat: 'leaf', root: true,
      L: ['씨앗', '떡잎', '잎', '뿌리', '수확'], LE: ['Seed', 'Cotyledon', 'Leaves', 'Root', 'Harvest'],
      D: ['열무는 씨를 줄뿌림하고 흙을 얇게 덮습니다.', '떡잎이 벌어지면 5cm 간격으로 솎아 주세요.', '잎이 크게 펼쳐지고 잎자루가 연한 초록입니다.', '땅속에 작은 무가 생깁니다. 단면으로 보세요.', '30일 전후 잎이 연할 때 뿌리째 뽑아 열무김치에.'],
      DE: ['Sow yeolmu in shallow rows and cover lightly.', 'Thin to 5 cm as the cotyledons open.', 'Big leaves spread on pale green stems.', 'A small radish forms underground — see the cutaway.', 'At about 30 days pull roots and all for yeolmu kimchi.'],
      S: '중부 4~8월 파종 · 25~40일 수확 · 여름에도 잘 자람',
      SE: 'Central Korea: sow Apr–Aug · 25–40 days · grows well in summer',
      b: RT({ seed: 46, rootShape: 'round', rootR: 0.14, rootColor: '#f6f1e2', rootTop: '#c9dc9a', rootY: -0.16, rootA: 0.6, top: { rings: [
        { n: 6, len: 0.90, asp: 0.52, tilt: 0.50, kind: 'lobed', lobes: 3, color: '#79b654', curl: 0.30, cup: 0.24, petiole: 0.14, pcolor: '#e0dcc0', pw: 0.024, a0: 0.22, dur: 0.32 },
        { n: 5, len: 0.74, asp: 0.46, tilt: 0.95, kind: 'lobed', lobes: 3, color: '#87bf60', curl: 0.32, cup: 0.22, petiole: 0.22, pcolor: '#e6e2c8', a0: 0.44, dur: 0.30 }
      ] } }) },

    { id: 'cheonggyeongchae', ko: '청경채', en: 'Bok Choy', e: '🥬', cat: 'leaf',
      L: ['씨앗', '떡잎', '본잎', '속차기', '수확'], LE: ['Seed', 'Cotyledon', 'True leaves', 'Hearting', 'Harvest'],
      D: ['청경채는 씨를 1cm 간격으로 줄뿌림합니다.', '떡잎이 벌어지면 10cm 간격으로 솎아 주세요.', '흰 잎자루가 굵어지고 둥근 잎이 올라옵니다.', '속잎이 모여 작은 결구를 만듭니다.', '20cm 전후 포기째 뽑아 쌈·볶음에. 아삭한 잎자루가 핵심.'],
      DE: ['Sow bok choy in shallow rows about 1 cm apart.', 'Thin to 10 cm as the cotyledons open.', 'White stalks thicken under rounded leaves.', 'Inner leaves gather into a small head.', 'Pull whole at about 20 cm — the crisp white stalk is the point.'],
      S: '중부 3~4월·8~9월 파종 · 30~40일 수확 · 서늘한 기후',
      SE: 'Central Korea: sow Mar–Apr / Aug–Sep · 30–40 days · cool weather',
      b: LF({ seed: 47, rings: [
        { n: 6, len: 0.62, asp: 0.55, tilt: 0.55, color: '#7cb85a', curl: 0.28, cup: 0.30, petiole: 0.16, pcolor: '#f4f1dd', pw: 0.035, a0: 0.22, dur: 0.30 },
        { n: 5, len: 0.56, asp: 0.50, tilt: 1.00, color: '#8bc466', curl: 0.30, cup: 0.32, petiole: 0.24, pcolor: '#f7f4e2', pw: 0.030, a0: 0.44, dur: 0.30 },
        { n: 4, len: 0.46, asp: 0.44, tilt: 1.35, color: '#9bd076', curl: 0.32, cup: 0.32, petiole: 0.30, pcolor: '#faf7e6', a0: 0.62, dur: 0.30 }
      ], head: { r: 0.16, color: '#eaf5cf', y: 0.42, sy: 1.2, a: 0.72, b: 0.95 } }) },

    { id: 'kale', ko: '케일', en: 'Kale', e: '🥬', cat: 'leaf',
      L: ['씨앗', '싹', '잎', '겹겹 잎', '수확'], LE: ['Seed', 'Sprout', 'Leaves', 'Ruffled rosette', 'Harvest'],
      D: ['케일은 씨를 뿌리고 5cm 간격으로 솎으며 기릅니다.', '싹이 올라오면 볕을 충분히, 물은 흙이 마르면.', '곱슬거리는 잎이 돌려 나며 자랍니다.', '잎이 겹겹이 달리고 서리 맞으면 더 답니다.', '겉잎부터 뜯어 20~30cm로 자란 잎을 수확합니다.'],
      DE: ['Sow kale and thin to 5 cm as it grows.', 'Give it full sun; water when the soil dries.', 'Curly leaves come up in a ring around the stem.', 'Leaves layer up and turn sweeter after a frost.', 'Pick the lower leaves from 20–30 cm tall plants.'],
      S: '중부 3~4월·8월 파종 · 60~80일 수확 · 서리 지나면 단맛',
      SE: 'Central Korea: sow Mar–Apr / Aug · 60–80 days · sweeter after frost',
      b: LF({ seed: 48, stem: { rt: 0.030, rb: 0.045, color: '#7fa88a' }, rings: [
        { n: 7, len: 0.70, asp: 0.42, tilt: 0.50, kind: 'ruffle', lobes: 7, color: '#5f8f6b', curl: 0.34, cup: 0.28, a0: 0.22, dur: 0.30 },
        { n: 6, len: 0.62, asp: 0.40, tilt: 0.85, kind: 'ruffle', lobes: 7, color: '#69a074', curl: 0.36, cup: 0.28, a0: 0.42, dur: 0.30, y: 0.12 },
        { n: 5, len: 0.52, asp: 0.36, tilt: 1.15, kind: 'ruffle', lobes: 6, color: '#74a97e', curl: 0.38, cup: 0.26, a0: 0.62, dur: 0.30, y: 0.24 },
        { n: 4, len: 0.42, asp: 0.34, tilt: 1.35, kind: 'ruffle', lobes: 6, color: '#7fb287', curl: 0.40, cup: 0.24, a0: 0.78, dur: 0.20, y: 0.34 }
      ] }) },

    { id: 'geunde', ko: '근대', en: 'Swiss Chard', e: '🥬', cat: 'leaf',
      L: ['씨앗', '떡잎', '본잎', '잎 굵어짐', '수확'], LE: ['Seed', 'Cotyledon', 'True leaves', 'Bold leaves', 'Harvest'],
      D: ['근대 씨는 2~3알씩 심고 20cm 간격을 둡니다.', '떡잎이 벌어지면 하나만 남기고 솎아 주세요.', '붉은 잎자루가 길게 올라옵니다.', '잎이 크게 펼쳐지고 잎자루가 굵어집니다.', '바깥 잎부터 잎자루를 남기고 따면 계속 나옵니다.'],
      DE: ['Sow two or three chard seeds per hole at 20 cm spacing.', 'Thin to the strongest seedling once cotyledons open.', 'Red stalks rise and lengthen.', 'Leaves spread wide and the stalks thicken.', 'Cut outer leaves, leaving the stalk base, and more follow.'],
      S: '중부 3~5월·8월 파종 · 50~60일 수확 · 볕 좋고 물 넉넉히',
      SE: 'Central Korea: sow Mar–May / Aug · 50–60 days · sun and steady water',
      b: LF({ seed: 49, rings: [
        { n: 6, len: 0.72, asp: 0.50, tilt: 0.60, kind: 'ruffle', lobes: 4, color: '#4f8a4a', curl: 0.30, cup: 0.24, petiole: 0.28, pcolor: '#c9503f', pw: 0.030, a0: 0.20, dur: 0.34 },
        { n: 5, len: 0.66, asp: 0.46, tilt: 1.05, kind: 'ruffle', lobes: 4, color: '#5b9552', curl: 0.32, cup: 0.22, petiole: 0.38, pcolor: '#d05a45', pw: 0.026, a0: 0.42, dur: 0.32 },
        { n: 3, len: 0.56, asp: 0.42, tilt: 1.40, kind: 'ruffle', lobes: 3, color: '#68a05c', curl: 0.34, cup: 0.20, petiole: 0.46, pcolor: '#d96a4f', pw: 0.022, a0: 0.64, dur: 0.30 }
      ] }) },

    { id: 'buchu', ko: '부추', en: 'Garlic Chives', e: '🌿', cat: 'leaf',
      L: ['씨앗·포기', '새싹', '잎', '포기 늘기', '수확'], LE: ['Seed', 'Sprout', 'Blades', 'Spreading', 'Harvest'],
      D: ['부추는 씨보다 포기나누기로 심으면 빨리 자랍니다.', '가느다란 잎이 여러 장 올라옵니다.', '잎이 길게 뻗고 베면 다시 올라옵니다.', '포기가 늘어나며 통통해집니다.', '잎을 5cm 남기고 베어 겉절이·부추전에. 삼일이면 다시 자라요.'],
      DE: ['Garlic chives come faster from divisions than seed.', 'Several thin blades rise together.', 'Blades run long and grow back after cutting.', 'The clump multiplies and thickens.', 'Cut leaving 5 cm and it regrows within days.'],
      S: '중부 3~4월·9월 심기 · 1~2달 뒤부터 계속 수확 · 다년생',
      SE: 'Central Korea: plant Mar–Apr / Sep · harvest from 1–2 months · perennial',
      b: BL({ seed: 50, n: 14, len: 0.75, spread: 0.07, h1: 0.28, w1: 0.022, w2: 0.018, w3: 0.008, color: '#5f9e63', colorBase: '#8fbf7a', tilt: 0.12, tiltJit: 0.35, bend: 0.30, baseH: 0.14, baseRt: 0.06, baseRb: 0.08 }) },

    { id: 'gosu', ko: '고수', en: 'Coriander', e: '🌿', cat: 'leaf',
      L: ['씨앗', '새싹', '잎', '하얀 꽃', '수확'], LE: ['Seed', 'Sprout', 'Feathery leaves', 'White flowers', 'Harvest'],
      D: ['고수는 씨 두 알씩 심고 발아까지 물을 말리지 마세요.', '새싹이 올라오면 볕 좋은 곳에서 키웁니다.', '잘게 갈라진 잎이 나고 향이 시작됩니다.', '흰 꽃이 산형으로 모여 핍니다.', '꽃 피기 전 잎을 따 생으로. 꽃이 피면 향과 식감이 달라져요.'],
      DE: ['Sow two coriander seeds per spot and keep them damp until they rise.', 'Give the seedlings your sunniest spot.', 'Fine-cut leaves come up and the scent starts.', 'White flowers gather in umbels.', 'Pick leaves before flowering; after that the plant changes.'],
      S: '중부 4~5월·8~9월 파종 · 40~55일 수확 · 볕·서늘한 기후',
      SE: 'Central Korea: sow Apr–May / Aug–Sep · 40–55 days · sun, cool weather',
      b: LF({ seed: 51, stem: { rt: 0.014, rb: 0.020, h: 0.5, color: '#7fae63' }, rings: [
        { n: 7, len: 0.32, asp: 0.30, tilt: 0.90, kind: 'feather', lobes: 6, color: '#5f9e4f', curl: 0.20, cup: 0.10, petiole: 0.16, pcolor: '#8fbe72', pw: 0.008, a0: 0.24, dur: 0.28 },
        { n: 6, len: 0.28, asp: 0.28, tilt: 1.15, kind: 'feather', lobes: 6, color: '#6aa758', curl: 0.20, cup: 0.10, petiole: 0.30, pcolor: '#96c479', pw: 0.008, a0: 0.44, dur: 0.28, y: 0.12 },
        { n: 4, len: 0.24, asp: 0.26, tilt: 1.40, kind: 'feather', lobes: 5, color: '#74b061', curl: 0.20, cup: 0.10, petiole: 0.42, a0: 0.62, dur: 0.28, y: 0.24 }
      ], flowers: [
        { kind: 'umbel', color: '#fdfbf2', y: 0.95, size: 0.055, a: 0.72, b: 0.96, stemLen: 0.16 },
        { kind: 'umbel', color: '#fdfbf2', x: 0.16, y: 0.86, z: 0.08, size: 0.050, a: 0.78, b: 0.98, stemLen: 0.18 },
        { kind: 'umbel', color: '#fdfbf2', x: -0.14, y: 0.90, z: -0.10, size: 0.050, a: 0.75, b: 0.97, stemLen: 0.16 }
      ] }) },

    { id: 'kkaennip', ko: '잎들깨', en: 'Perilla', e: '🍃', cat: 'leaf',
      L: ['씨앗', '떡잎', '본잎', '잎 무성', '수확'], LE: ['Seed', 'Cotyledon', 'True leaves', 'Leafy', 'Harvest'],
      D: ['잎들깨는 씨를 뿌려 25cm 간격으로 솎으며 키웁니다.', '떡잎이 벌어지면 볕을 충분히, 물은 아껴 주세요.', '톱니 가장자리 잎이 마주 나며 향이 올라옵니다.', '잎이 두툼해지고 잎자루가 길어집니다.', '아래 잎부터 따서 쌈·장아찌에. 잎이 작을 때가 향이 좋아.'],
      DE: ['Sow perilla and thin to 25 cm as it grows.', 'Full sun once cotyledons open, and water sparingly.', 'Toothed leaves pair up on the stem and the scent rises.', 'Leaves thicken and the stalks lengthen.', 'Pick the lower leaves for wraps and pickles — small leaves smell best.'],
      S: '중부 4월 말~5월 파종 · 60일 뒤부터 수확 · 볕·물은 적당히',
      SE: 'Central Korea: sow late Apr–May · pick from 60 days · sun, moderate water',
      b: LF({ seed: 52, stem: { rt: 0.030, rb: 0.040, h: 1.15, color: '#6b8f4a' }, rings: [
        { n: 5, len: 0.50, asp: 0.55, tilt: 0.50, kind: 'serrate', lobes: 8, color: '#4f8a46', curl: 0.30, cup: 0.24, a0: 0.22, dur: 0.30 },
        { n: 5, len: 0.46, asp: 0.52, tilt: 0.80, kind: 'serrate', lobes: 8, color: '#579347', curl: 0.32, cup: 0.24, a0: 0.40, dur: 0.30, y: 0.20 },
        { n: 4, len: 0.42, asp: 0.50, tilt: 1.05, kind: 'serrate', lobes: 8, color: '#5f9b4c', curl: 0.34, cup: 0.22, a0: 0.58, dur: 0.30, y: 0.40 },
        { n: 4, len: 0.36, asp: 0.46, tilt: 1.25, kind: 'serrate', lobes: 7, color: '#68a453', curl: 0.36, cup: 0.20, a0: 0.72, dur: 0.26, y: 0.58 }
      ], flowers: [ { kind: 'umbel', color: '#e8dcf0', y: 1.28, size: 0.060, a: 0.82, b: 1.00, stemLen: 0.10 } ] }) },

    { id: 'spinach', ko: '시금치', en: 'Spinach', e: '🥬', cat: 'namul',
      L: ['씨앗', '떡잎', '본잎', '잎 넓어짐', '수확'], LE: ['Seed', 'Cotyledon', 'True leaves', 'Broad leaves', 'Harvest'],
      D: ['시금치 씨는 껍질이 단단해 하루 물에 불려 심으면 빨라요.', '떡잎이 나오면 10cm 간격으로 솎아 줍니다.', '본잎이 나오고 붉은 잎자루가 올라옵니다.', '잎이 넓고 두툼해지며 겨울을 나면 더 답니다.', '20~25cm면 뿌리째 뽑아 데칩니다. 찬물에 헹구면 아삭합니다.'],
      DE: ['Spinach seed has a hard coat — soak it overnight.', 'Thin to 10 cm as the cotyledons show.', 'True leaves come up on pinkish stems.', 'Leaves widen and thicken; a winter in the ground sweetens them.', 'At 20–25 cm lift roots and all, blanch and rinse in cold water.'],
      S: '중부 3~4월·9~10월 파종 · 30~50일 수확 · 서늘한 기후',
      SE: 'Central Korea: sow Mar–Apr / Sep–Oct · 30–50 days · cool weather',
      b: LF({ seed: 53, rings: [
        { n: 9, len: 0.44, asp: 0.50, tilt: 0.26, kind: 'ovate', color: '#3d7a4a', curl: 0.26, cup: 0.26, petiole: 0.10, pcolor: '#c79aa4', pw: 0.011, a0: 0.20, dur: 0.30 },
        { n: 7, len: 0.38, asp: 0.46, tilt: 0.56, kind: 'ovate', color: '#468552', curl: 0.28, cup: 0.24, petiole: 0.14, pcolor: '#cfa7ae', a0: 0.40, dur: 0.30 },
        { n: 5, len: 0.32, asp: 0.42, tilt: 0.86, kind: 'ovate', color: '#528f5c', curl: 0.30, cup: 0.22, petiole: 0.18, pcolor: '#d6b2b8', a0: 0.60, dur: 0.30 }
      ] }) },

    { id: 'ssukgat', ko: '쑥갓', en: 'Crown Daisy', e: '🌼', cat: 'namul',
      L: ['씨앗', '떡잎', '잎 펴짐', '꽃', '수확'], LE: ['Seed', 'Cotyledon', 'Leaves', 'Flower', 'Harvest'],
      D: ['쑥갓은 씨를 흩어 뿌리면 일주일이면 싹이 올라옵니다.', '떡잎이 나오면 10cm 간격으로 솎아 줍니다.', '깊게 갈라진 잎이 사방으로 퍼집니다.', '노란 꽃이 피면 조금 쌉싸름해집니다.', '20cm 전후에서 줄째 잘라 쓰면 옆순이 다시 올라옵니다.'],
      DE: ['Scatter crown daisy seed and it is up within a week.', 'Thin to 10 cm once the cotyledons appear.', 'Deeply cut leaves spread in every direction.', 'Yellow flowers open and the leaves turn a little bitter.', 'Cut stems at about 20 cm and side shoots come back.'],
      S: '중부 4~5월·8~9월 파종 · 30~40일 수확 · 서늘하고 습한 곳',
      SE: 'Central Korea: sow Apr–May / Aug–Sep · 30–40 days · cool, moist soil',
      b: LF({ seed: 54, stem: { rt: 0.020, rb: 0.028, h: 0.55, color: '#6b9a4f' }, rings: [
        { n: 7, len: 0.44, asp: 0.38, tilt: 0.50, kind: 'lobed', lobes: 5, color: '#5d9a4a', curl: 0.28, cup: 0.18, a0: 0.22, dur: 0.30 },
        { n: 6, len: 0.40, asp: 0.36, tilt: 0.85, kind: 'lobed', lobes: 5, color: '#66a453', curl: 0.30, cup: 0.18, a0: 0.42, dur: 0.30, y: 0.10 },
        { n: 5, len: 0.34, asp: 0.34, tilt: 1.15, kind: 'lobed', lobes: 4, color: '#70ab5c', curl: 0.32, cup: 0.16, a0: 0.60, dur: 0.30, y: 0.20 }
      ], flowers: [
        { kind: 'daisy', color: '#f3cf3c', center: '#e0a51f', y: 0.72, size: 0.055, a: 0.78, b: 0.98, stemLen: 0.12 },
        { kind: 'daisy', color: '#f3cf3c', center: '#e0a51f', x: 0.14, y: 0.66, z: 0.08, size: 0.050, a: 0.82, b: 1.00, stemLen: 0.12 },
        { kind: 'daisy', color: '#f3cf3c', center: '#e0a51f', x: -0.12, y: 0.68, z: -0.10, size: 0.050, a: 0.80, b: 0.99, stemLen: 0.10 }
      ] }) },

    { id: 'chwinamul', ko: '취나물', en: 'Chwinamul (Aster)', e: '🍃', cat: 'namul',
      L: ['씨앗', '싹', '잎 펴짐', '잎자루', '수확'], LE: ['Seed', 'Shoot', 'Leaves', 'Stalks', 'Harvest'],
      D: ['취나물은 씨를 뿌리거나 포기나누기로 번식합니다.', '이른 봄 싹이 땅을 뚫고 올라옵니다.', '세모꼴 잎이 펼쳐지고 가장자리가 톱니처럼 갈라집니다.', '잎자루가 길어지며 잎이 도톰해집니다.', '연한 잎을 5~6장 남기고 따서 데쳐 무칩니다.'],
      DE: ['Grow chwinamul from seed, or divide an established clump.', 'In early spring the shoots push through the soil.', 'Triangular leaves open with toothed edges.', 'The leaf stalks lengthen and the leaves thicken.', 'Pick the tender leaves, leaving five or six, blanch and season.'],
      S: '중부 3~4월 파종·포기나누기 · 5~6월 채취 · 반음지·다년생',
      SE: 'Central Korea: sow or divide Mar–Apr · pick May–Jun · half shade, perennial',
      b: LF({ seed: 55, rings: [
        { n: 6, len: 0.60, asp: 0.50, tilt: 0.50, kind: 'ovate', lobes: 5, color: '#3f7040', curl: 0.30, cup: 0.22, petiole: 0.20, pcolor: '#5d8a4a', pw: 0.016, a0: 0.20, dur: 0.32 },
        { n: 5, len: 0.54, asp: 0.48, tilt: 0.90, kind: 'ovate', lobes: 5, color: '#487a46', curl: 0.32, cup: 0.22, petiole: 0.30, a0: 0.42, dur: 0.30 },
        { n: 4, len: 0.46, asp: 0.44, tilt: 1.20, kind: 'ovate', lobes: 4, color: '#52854e', curl: 0.34, cup: 0.20, petiole: 0.38, a0: 0.62, dur: 0.28 }
      ] }) },

    { id: 'chamnamul', ko: '참나물', en: 'Chamnamul', e: '🍃', cat: 'namul',
      L: ['씨앗', '새순', '잎 펴짐', '향 짙어짐', '수확'], LE: ['Seed', 'Shoots', 'Leaves', 'Aromatic', 'Harvest'],
      D: ['참나물은 씨를 뿌리거나 포기나누기로 번식합니다.', '이른 봄 연한 싹이 올라옵니다.', '세 갈래로 갈라진 잎이 펼쳐집니다.', '잎자루가 길어지고 향이 짙어집니다.', '연한 잎만 따서 생으로 무치거나 데쳐 나물로 냅니다.'],
      DE: ['Grow chamnamul from seed or by dividing a clump.', 'Tender shoots rise in early spring.', 'Leaves split into three leaflets as they open.', 'The stems lengthen and the scent deepens.', 'Pick tender leaves and dress them raw, or blanch briefly.'],
      S: '중부 3~4월 파종 · 5~6월 채취 · 반음지·습한 곳·다년생',
      SE: 'Central Korea: sow Mar–Apr · pick May–Jun · half shade, moist, perennial',
      b: LF({ seed: 56, stem: { rt: 0.016, rb: 0.022, h: 0.45, color: '#6f9a4a' }, rings: [
        { n: 7, len: 0.42, asp: 0.42, tilt: 0.60, kind: 'deep', lobes: 2, color: '#4d8a46', curl: 0.26, cup: 0.16, petiole: 0.18, pcolor: '#7fa858', pw: 0.008, a0: 0.22, dur: 0.30 },
        { n: 6, len: 0.38, asp: 0.40, tilt: 0.95, kind: 'deep', lobes: 2, color: '#559245', curl: 0.28, cup: 0.16, petiole: 0.28, pcolor: '#85ad5e', a0: 0.42, dur: 0.30, y: 0.10 },
        { n: 4, len: 0.32, asp: 0.38, tilt: 1.20, kind: 'deep', lobes: 2, color: '#5e9a4c', curl: 0.30, cup: 0.14, petiole: 0.36, a0: 0.60, dur: 0.28, y: 0.18 }
      ], flowers: [
        { kind: 'umbel', color: '#fbfdf4', y: 0.88, size: 0.050, a: 0.78, b: 0.98, stemLen: 0.16 },
        { kind: 'umbel', color: '#fbfdf4', x: 0.14, y: 0.82, z: 0.08, size: 0.045, a: 0.82, b: 1.00, stemLen: 0.14 }
      ] }) },

    { id: 'gomchwi', ko: '곰취', en: 'Gomchwi (Ligularia)', e: '🍃', cat: 'namul',
      L: ['씨앗', '새순', '잎 펴짐', '잎 커짐', '수확'], LE: ['Seed', 'Shoots', 'Leaves', 'Bold leaves', 'Harvest'],
      D: ['곰취는 씨를 뿌리거나 포기나누기로 번식합니다.', '뿌리에서 새순이 올라옵니다.', '크고 둥근 잎이 펼쳐지고 가장자리가 톱니처럼 갈라집니다.', '잎자루가 길게 뻗어 잎이 커집니다.', '연한 잎을 따서 쌈이나 데쳐 나물로. 억세지기 전에.'],
      DE: ['Grow gomchwi from seed or by dividing the clump.', 'New shoots come up from the root.', 'Large round leaves open with toothed edges.', 'Long leaf stalks push out and the leaves size up.', 'Pick tender leaves for wraps or blanched namul, before they harden.'],
      S: '중부 3~4월 파종·9~10월 이식 · 5~6월 채취 · 반음지·다년생',
      SE: 'Central Korea: sow Mar–Apr, transplant Sep–Oct · pick May–Jun · half shade, perennial',
      b: LF({ seed: 57, stem: { rt: 0.025, rb: 0.035, h: 0.90, color: '#6b8f4a' }, rings: [
        { n: 5, len: 0.66, asp: 0.58, tilt: 0.50, kind: 'serrate', lobes: 7, color: '#3f7a44', curl: 0.30, cup: 0.26, petiole: 0.16, pcolor: '#6f9a52', a0: 0.22, dur: 0.30 },
        { n: 4, len: 0.58, asp: 0.54, tilt: 0.90, kind: 'serrate', lobes: 7, color: '#487f48', curl: 0.32, cup: 0.26, petiole: 0.26, a0: 0.42, dur: 0.30, y: 0.20 },
        { n: 3, len: 0.50, asp: 0.50, tilt: 1.20, kind: 'serrate', lobes: 6, color: '#518a52', curl: 0.34, cup: 0.24, petiole: 0.34, a0: 0.60, dur: 0.30, y: 0.36 }
      ], flowers: [
        { kind: 'daisy', color: '#f0c93a', center: '#c99a24', y: 1.06, size: 0.065, a: 0.80, b: 1.00, stemLen: 0.16 },
        { kind: 'daisy', color: '#f0c93a', center: '#c99a24', x: 0.20, y: 0.98, z: 0.06, size: 0.058, a: 0.84, b: 1.00, stemLen: 0.14 }
      ] }) },

    { id: 'meowi', ko: '머위', en: 'Butterbur', e: '🌼', cat: 'namul',
      L: ['뿌리', '꽃대', '꽃', '큰 잎', '수확'], LE: ['Root', 'Flower stalk', 'Flower', 'Big leaves', 'Harvest'],
      D: ['머위는 땅속 뿌리로 퍼집니다. 이른 봄 꽃이 먼저 핍니다.', '잎이 나기 전에 꽃대가 올라옵니다.', '노란 꽃이 꽃대마다 피어납니다.', '꽃이 진 뒤 큰 둥근 잎이 펼쳐집니다.', '잎과 꽃대를 데쳐 나물로. 잎은 살짝 쌉싸름합니다.'],
      DE: ['Butterbur spreads by root — its flowers come first in spring.', 'The flower stalk rises before the leaves.', 'Yellow flowers open on each stalk.', 'After flowering, big round leaves unfold.', 'Blanch the leaves and stalks; the leaves are mildly bitter.'],
      S: '중부 3월 개화·4~5월 채취 · 습한 그늘·다년생',
      SE: 'Central Korea: flowers March, pick Apr–May · moist shade, perennial',
      b: LF({ seed: 58, rings: [
        { n: 5, len: 0.66, asp: 0.60, tilt: 0.45, kind: 'round', lobes: 3, color: '#4e8a48', curl: 0.30, cup: 0.30, petiole: 0.22, pcolor: '#8fae62', pw: 0.022, a0: 0.30, dur: 0.32 },
        { n: 4, len: 0.56, asp: 0.56, tilt: 0.85, kind: 'round', lobes: 3, color: '#589448', curl: 0.32, cup: 0.30, petiole: 0.30, a0: 0.50, dur: 0.30 },
        { n: 3, len: 0.46, asp: 0.50, tilt: 1.15, kind: 'round', lobes: 2, color: '#62a052', curl: 0.34, cup: 0.28, petiole: 0.38, a0: 0.66, dur: 0.28 }
      ], flowers: [ { kind: 'daisy', color: '#f2cf4a', center: '#d9a92a', y: 0.36, size: 0.055, a: 0.14, b: 0.36, stemLen: 0.20 } ] }) },

    { id: 'myeonginamul', ko: '명이나물', en: 'Myeonginamul (Wild Garlic)', e: '🍃', cat: 'namul',
      L: ['알뿌리', '싹', '잎', '잎 두툼', '수확'], LE: ['Bulb', 'Shoot', 'Leaves', 'Thick leaves', 'Harvest'],
      D: ['명이나물은 알뿌리로 심습니다. 산마늘이라 반음지가 좋아요.', '이른 봄 싹이 올라옵니다.', '넓은 타원 잎이 두세 장 펼쳐집니다.', '잎이 도톰해지고 잎자루가 길어집니다.', '잎을 따서 장아찌나 쌈으로. 뿌리를 남기면 다시 올라옵니다.'],
      DE: ['Plant myeonginamul from bulbs; wild garlic likes half shade.', 'Shoots rise in early spring.', 'Two or three broad oval leaves open.', 'The leaves thicken and the stalks lengthen.', 'Pick leaves for pickles or wraps — leave the bulb and it returns.'],
      S: '중부 3~4월 싹 · 9~10월 정식 · 반음지·부엽토·다년생',
      SE: 'Central Korea: shoots Mar–Apr, plant Sep–Oct · half shade, leaf mould, perennial',
      b: LF({ seed: 59, rings: [
        { n: 3, len: 0.62, asp: 0.52, tilt: 0.75, kind: 'ovate', color: '#4a8a4e', curl: 0.34, cup: 0.30, petiole: 0.26, pcolor: '#7faa5c', pw: 0.018, a0: 0.20, dur: 0.34 },
        { n: 3, len: 0.56, asp: 0.50, tilt: 1.05, kind: 'ovate', color: '#539255', curl: 0.36, cup: 0.30, petiole: 0.38, a0: 0.44, dur: 0.30 },
        { n: 2, len: 0.48, asp: 0.46, tilt: 1.30, kind: 'ovate', color: '#5c9a5c', curl: 0.38, cup: 0.28, petiole: 0.46, a0: 0.64, dur: 0.28 }
      ] }) },

    { id: 'bangpung', ko: '방풍나물', en: 'Bangpungnamul (Hogfennel)', e: '🌿', cat: 'namul',
      L: ['씨앗', '떡잎', '잎 펴짐', '잎 두툼', '수확'], LE: ['Seed', 'Cotyledon', 'Leaves', 'Thick leaves', 'Harvest'],
      D: ['방풍은 씨를 뿌려 키웁니다. 싹이 더디니 물을 마르지 않게.', '떡잎이 나오면 15cm 간격으로 솎아 주세요.', '두툼하고 윤기 나는 잎이 퍼지고 가장자리가 잔톱니입니다.', '잎이 두꺼워지고 줄기가 단단해집니다.', '연한 잎을 따서 생으로 무치거나 데쳐 나물로 냅니다.'],
      DE: ['Grow bangpung from seed; it is slow, so keep the soil damp.', 'Thin to 15 cm once the cotyledons show.', 'Thick glossy leaves spread with finely toothed edges.', 'Leaves thicken and the stems firm up.', 'Pick tender leaves and dress them raw, or blanch them.'],
      S: '중부 3~4월·9월 파종 · 이듬해 4~5월 채취 · 배수 좋은 곳·다년생',
      SE: 'Central Korea: sow Mar–Apr / Sep · pick Apr–May next year · well-drained, perennial',
      b: LF({ seed: 60, rings: [
        { n: 7, len: 0.50, asp: 0.44, tilt: 0.42, kind: 'serrate', lobes: 9, color: '#5d8f74', curl: 0.22, cup: 0.24, petiole: 0.10, pcolor: '#8fae8a', pw: 0.014, a0: 0.20, dur: 0.30 },
        { n: 6, len: 0.44, asp: 0.42, tilt: 0.80, kind: 'serrate', lobes: 9, color: '#669a7c', curl: 0.24, cup: 0.24, petiole: 0.16, a0: 0.40, dur: 0.30 },
        { n: 4, len: 0.38, asp: 0.40, tilt: 1.10, kind: 'serrate', lobes: 8, color: '#70a484', curl: 0.26, cup: 0.22, petiole: 0.22, a0: 0.60, dur: 0.28 }
      ], flowers: [
        { kind: 'umbel', color: '#f6f3dc', y: 0.72, size: 0.060, a: 0.78, b: 0.98, stemLen: 0.14 },
        { kind: 'umbel', color: '#f6f3dc', x: 0.16, y: 0.66, z: 0.08, size: 0.052, a: 0.82, b: 1.00, stemLen: 0.14 }
      ] }) },

    { id: 'samip', ko: '삼잎국화', en: 'Cutleaf Coneflower', e: '🌻', cat: 'namul',
      L: ['씨앗', '새순', '세 갈래 잎', '키 자람', '수확'], LE: ['Seed', 'Shoots', 'Three-lobed leaves', 'Tall stem', 'Harvest'],
      D: ['삼잎국화는 씨를 뿌리거나 포기나누기로 번식합니다.', '이른 봄 새순이 올라옵니다.', '세 갈래로 갈라진 잎이 위로 펼쳐집니다.', '줄기가 키처럼 자라고 잎이 커집니다.', '연한 순을 데쳐 나물로. 여름엔 노란 꽃이 피어요.'],
      DE: ['Cutleaf coneflower grows from seed or by division.', 'New shoots come up in early spring.', 'Three-lobed leaves open upward.', 'The stem grows tall and the leaves enlarge.', 'Blanch the tender shoots; yellow flowers open in summer.'],
      S: '중부 3~4월 파종 · 4~6월 순 채취 · 볕·다년성·키가 큼',
      SE: 'Central Korea: sow Mar–Apr · pick shoots Apr–Jun · sun, tall perennial',
      b: LF({ seed: 61, stem: { rt: 0.030, rb: 0.040, h: 1.45, color: '#6b9a4f' }, rings: [
        { n: 5, len: 0.55, asp: 0.50, tilt: 0.55, kind: 'deep', lobes: 3, color: '#4f8a46', curl: 0.30, cup: 0.20, a0: 0.22, dur: 0.30 },
        { n: 5, len: 0.50, asp: 0.48, tilt: 0.80, kind: 'deep', lobes: 3, color: '#589347', curl: 0.32, cup: 0.20, a0: 0.40, dur: 0.30, y: 0.28 },
        { n: 4, len: 0.44, asp: 0.44, tilt: 1.05, kind: 'deep', lobes: 3, color: '#619b4e', curl: 0.34, cup: 0.18, a0: 0.58, dur: 0.30, y: 0.52 },
        { n: 3, len: 0.38, asp: 0.40, tilt: 1.25, kind: 'deep', lobes: 3, color: '#6aa454', curl: 0.36, cup: 0.16, a0: 0.72, dur: 0.26, y: 0.72 }
      ], flowers: [
        { kind: 'coneflower', color: '#f3cf3a', center: '#8a6a2f', y: 1.62, size: 0.075, a: 0.82, b: 1.00, stemLen: 0.08 },
        { kind: 'coneflower', color: '#f3cf3a', center: '#8a6a2f', x: 0.18, y: 1.50, z: 0.10, size: 0.065, a: 0.86, b: 1.00, stemLen: 0.10 }
      ] }) },

    { id: 'bujikkaengi', ko: '부지깽이나물', en: 'Bujikkaengi (Ulleungdo Aster)', e: '💜', cat: 'namul',
      L: ['씨앗·뿌리', '새순', '잎 펴짐', '꽃대', '수확'], LE: ['Seed', 'Shoots', 'Leaves', 'Flower stems', 'Harvest'],
      D: ['부지깽이나물은 씨를 뿌리거나 뿌리로 번식합니다.', '이른 봄 뿌리에서 새순이 올라옵니다.', '길쭉한 잎이 방석처럼 퍼집니다.', '잎이 도톰해지고 꽃대가 올라옵니다.', '연한 잎을 서너 장 남기고 따 데쳐 무칩니다.'],
      DE: ['Bujikkaengi grows from seed or from roots.', 'New shoots rise from the roots in early spring.', 'Long narrow leaves spread out like a cushion.', 'Leaves thicken and the flower stems rise.', 'Pick tender leaves, leaving three or four, and blanch them.'],
      S: '중부 3~4월 파종·뿌리 나누기 · 4~5월 채취 · 볕·배수·다년생',
      SE: 'Central Korea: sow or divide Mar–Apr · pick Apr–May · sun, well-drained, perennial',
      b: LF({ seed: 62, stem: { rt: 0.018, rb: 0.024, h: 0.62, color: '#7f9a5a' }, rings: [
        { n: 9, len: 0.62, asp: 0.24, tilt: 0.35, kind: 'strap', color: '#6a9a5c', curl: 0.26, cup: 0.20, a0: 0.20, dur: 0.30 },
        { n: 7, len: 0.54, asp: 0.22, tilt: 0.70, kind: 'strap', color: '#73a464', curl: 0.28, cup: 0.18, a0: 0.40, dur: 0.30, y: 0.08 },
        { n: 5, len: 0.46, asp: 0.20, tilt: 1.02, kind: 'strap', color: '#7cad6c', curl: 0.30, cup: 0.16, a0: 0.58, dur: 0.30, y: 0.16 }
      ], flowers: [
        { kind: 'daisy', color: '#b9a6d8', center: '#8f78b8', y: 0.78, size: 0.050, a: 0.80, b: 1.00, stemLen: 0.10 },
        { kind: 'daisy', color: '#b9a6d8', center: '#8f78b8', x: 0.12, y: 0.72, z: 0.06, size: 0.045, a: 0.84, b: 1.00, stemLen: 0.10 },
        { kind: 'daisy', color: '#b9a6d8', center: '#8f78b8', x: -0.10, y: 0.74, z: -0.08, size: 0.045, a: 0.82, b: 1.00, stemLen: 0.10 }
      ] }) },

    { id: 'dureup', ko: '두릅', en: 'Dureup (Angelica Shoot)', e: '🌱', cat: 'namul',
      L: ['눈', '새순', '포엽 열림', '잎 펴짐', '수확'], LE: ['Bud', 'Shoot', 'Sheath opening', 'Leaves', 'Harvest'],
      D: ['두릅은 나무 가지에서 새순이 돋는 봄 나물입니다.', '단단한 눈이 부풀어 올라옵니다.', '갈색 겉껍질이 벌어지며 연두색 잎이 보입니다.', '새순이 잎으로 펼쳐지고 잎자루가 나옵니다.', '10cm 전후 연한 순을 잘라 데쳐 초고추장에 냅니다.'],
      DE: ['Dureup is the spring shoot of a tree, not a garden green.', 'The hard bud swells on the branch.', 'The brown sheath splits and pale green leaves show.', 'The shoot opens into compound leaves.', 'Cut the tender 10 cm shoots and blanch with a chilli-soy dip.'],
      S: '중부 4월 중순~5월 초 채취 · 반음지·나무 밑·다년생',
      SE: 'Central Korea: pick mid Apr–early May · half shade under trees, perennial',
      b: buildDureup },

    { id: 'naengi', ko: '냉이', en: 'Naengi (Shepherds Purse)', e: '🌱', cat: 'namul',
      L: ['씨앗', '떡잎', '냉이 잎', '꽃', '수확'], LE: ['Seed', 'Cotyledon', 'Rosette', 'Flower', 'Harvest'],
      D: ['냉이는 이른 봄 들판에서 먼저 돋는 나물입니다.', '떡잎이 나오고 잎이 땅에 바짝 붙습니다.', '깃 모양으로 갈라진 잎이 방석처럼 퍼집니다.', '잎 사이로 흰 꽃이 작게 피어납니다.', '뿌리째 캐 씻어 데쳐 된장에 무칩니다. 뿌리가 향의 핵심입니다.'],
      DE: ['Shepherds purse is the first green of the Korean spring.', 'Cotyledons appear and the leaves hug the ground.', 'Feather-cut leaves spread like a cushion.', 'Tiny white flowers open between the leaves.', 'Lift roots and all, blanch and toss with doenjang. The root holds the scent.'],
      S: '중부 3~4월 싹 · 11월 파종 시 이듬해 봄 채취 · 다년생',
      SE: 'Central Korea: sprouts Mar–Apr · sow Nov for spring picking · perennial',
      b: LF({ seed: 63, rings: [
        { n: 9, len: 0.42, asp: 0.34, tilt: 0.30, kind: 'deep', lobes: 4, color: '#4d7f3f', curl: 0.24, cup: 0.16, a0: 0.18, dur: 0.30 },
        { n: 7, len: 0.36, asp: 0.32, tilt: 0.55, kind: 'deep', lobes: 4, color: '#568a46', curl: 0.26, cup: 0.16, a0: 0.38, dur: 0.30 },
        { n: 5, len: 0.30, asp: 0.30, tilt: 0.80, kind: 'deep', lobes: 3, color: '#60924d', curl: 0.28, cup: 0.14, a0: 0.56, dur: 0.28 }
      ], flowers: [
        { kind: 'umbel', color: '#fdfcf5', y: 0.50, size: 0.045, a: 0.78, b: 0.98, stemLen: 0.16 },
        { kind: 'umbel', color: '#fdfcf5', x: 0.14, y: 0.44, z: 0.10, size: 0.040, a: 0.82, b: 1.00, stemLen: 0.14 }
      ] }) },

    { id: 'dallae', ko: '달래', en: 'Dallae (Wild Chive)', e: '🧄', cat: 'namul', root: true,
      L: ['알뿌리', '싹', '잎', '꽃', '수확'], LE: ['Bulb', 'Shoot', 'Leaves', 'Flower', 'Harvest'],
      D: ['달래는 알뿌리로 심습니다. 중부는 봄에 심어요.', '가느다란 잎 싹이 올라옵니다.', '잎이 두세 장으로 늘어지고 알뿌리가 통통해집니다.', '분홍 꽃이 알뿌리 옆에서 피어납니다.', '꽃이 피기 전 알뿌리째 캐 양념장에 무칩니다.'],
      DE: ['Plant dallae from small bulbs in spring.', 'Thread-thin leaves come up.', 'Two or three leaves arch over and the bulb plumps.', 'Pink flowers open beside the bulb.', 'Dig before the flowers open, wash and season — the scent peaks.'],
      S: '중부 3~4월·9월 심기 · 4~5월 채취 · 볕·배수·다년생',
      SE: 'Central Korea: plant Mar–Apr / Sep · pick Apr–May · sun, drainage, perennial',
      b: RT({ seed: 64, rootShape: 'round', rootR: 0.10, rootColor: '#f3ecdc', rootTop: '#c9d78f', rootY: -0.10, rootZ: 0.42, rootA: 0.4, rootB: 0.9, top: { rings: [
        { n: 7, len: 0.36, asp: 0.09, tilt: 0.50, kind: 'strap', color: '#6fa84f', curl: 0.30, cup: 0.12, a0: 0.16, dur: 0.30 },
        { n: 5, len: 0.30, asp: 0.08, tilt: 0.90, kind: 'strap', color: '#7bb159', curl: 0.32, cup: 0.10, a0: 0.40, dur: 0.30 }
      ], flowers: [ { kind: 'star', color: '#e8b7cf', center: '#f3e2a0', y: 0.34, size: 0.040, a: 0.80, b: 0.98, stemLen: 0.14 } ] } }) },

    { id: 'ssuk', ko: '쑥', en: 'Mugwort (Ssuk)', e: '🌿', cat: 'namul',
      L: ['뿌리', '싹', '잎 펴짐', '줄기', '채취'], LE: ['Root', 'Shoot', 'Leaves', 'Stems', 'Harvest'],
      D: ['쑥은 땅속 뿌리로 퍼집니다. 봄이면 같은 자리에서 올라와요.', '연한 새싹이 봄 볕에 돋아납니다.', '잎 밑에 흰 솜털이 깔리고 깊게 갈라진 잎이 폅니다.', '줄기가 길어지고 잎에 향이 가득합니다.', '꽃이 피기 전 어린 잎을 따 데쳐 쑥떡·쑥개떡에 넣습니다.'],
      DE: ['Mugwort spreads by underground runners and returns each spring.', 'Pale new shoots rise into the spring sun.', 'Silver fuzz lines the underside and deeply cut leaves open.', 'Stems lengthen and the leaves fill with scent.', 'Pick young leaves before flowering, blanch for mugwort rice cakes.'],
      S: '중부 3~4월 새순 · 4~5월 채취 · 볕·건조에 강함·다년생',
      SE: 'Central Korea: shoots Mar–Apr · pick Apr–May · sun, drought-hardy, perennial',
      b: LF({ seed: 65, stem: { rt: 0.020, rb: 0.026, h: 0.90, color: '#7f9a6a' }, rings: [
        { n: 9, len: 0.50, asp: 0.42, tilt: 0.35, kind: 'deep', lobes: 5, color: '#7d9a74', curl: 0.26, cup: 0.20, a0: 0.18, dur: 0.30 },
        { n: 7, len: 0.44, asp: 0.40, tilt: 0.65, kind: 'deep', lobes: 5, color: '#8aa67f', curl: 0.28, cup: 0.20, a0: 0.38, dur: 0.30, y: 0.10 },
        { n: 5, len: 0.38, asp: 0.36, tilt: 0.95, kind: 'deep', lobes: 4, color: '#96b189', curl: 0.30, cup: 0.18, a0: 0.56, dur: 0.30, y: 0.22 },
        { n: 4, len: 0.32, asp: 0.34, tilt: 1.20, kind: 'deep', lobes: 4, color: '#a1bb92', curl: 0.32, cup: 0.16, a0: 0.72, dur: 0.24, y: 0.34 }
      ] }) },

    { id: 'minari', ko: '미나리', en: 'Minari (Water Dropwort)', e: '💧', cat: 'namul', water: true,
      L: ['모종', '새순', '줄기', '잎', '수확'], LE: ['Seedling', 'New shoots', 'Stems', 'Leaves', 'Harvest'],
      D: ['미나리는 물기 많은 땅에서 자랍니다. 모종을 얕게 심어요.', '새순이 물 위로 올라옵니다.', '속이 빈 줄기가 옆으로 뻗으며 뿌리를 내립니다.', '잘게 갈라진 잎이 촘촘히 달립니다.', '줄기가 길게 뻗으면 뿌리째 뽑아 씻어 무칩니다.'],
      DE: ['Minari wants wet ground — set seedlings shallow in a damp bed.', 'New shoots rise above the water.', 'Hollow stems run sideways and root as they go.', 'Fine, parsley-like leaves crowd the stems.', 'Pull whole plants when stems run long, wash and dress.'],
      S: '중부 4~5월 정식 · 6~10월 수확 · 물·습지·다년생',
      SE: 'Central Korea: plant out Apr–May · harvest Jun–Oct · wet ground, perennial',
      b: buildMinari },

    { id: 'gondeure', ko: '곤드레', en: 'Gondeure (Korean Thistle)', e: '🥀', cat: 'namul',
      L: ['씨앗', '싹', '잎 펴짐', '가시 잎', '채취'], LE: ['Seed', 'Shoot', 'Leaves', 'Spiny leaves', 'Harvest'],
      D: ['곤드레는 씨를 뿌리거나 뿌리에서 새순을 받습니다.', '새싹이 올라오고 잎이 땅에 붙어 퍼집니다.', '잎이 크게 갈라지고 가장자리가 물결처럼 들쭉날쭉합니다.', '잎 뒷면이 희고 가장자리에 부드러운 가시가 생깁니다.', '연할 때 따 데쳐 곤드레밥에. 보랏빛 꽃이 피면 억세져요.'],
      DE: ['Grow gondeure from seed, or take shoots from the roots.', 'Shoots rise and the leaves sit close to the ground.', 'Leaves split wide with wavy, uneven edges.', 'The underside turns white and soft spines form on the edges.', 'Pick while tender for gondeure rice; purple flowers mean tough leaves.'],
      S: '중부 3~4월 파종 · 5~6월 채취 · 반음지·다년생',
      SE: 'Central Korea: sow Mar–Apr · pick May–Jun · half shade, perennial',
      b: LF({ seed: 66, stem: { rt: 0.022, rb: 0.030, h: 0.70, color: '#6b8f52' }, rings: [
        { n: 7, len: 0.62, asp: 0.50, tilt: 0.35, kind: 'deep', lobes: 6, color: '#5c7d52', curl: 0.28, cup: 0.24, a0: 0.20, dur: 0.30 },
        { n: 6, len: 0.54, asp: 0.46, tilt: 0.70, kind: 'deep', lobes: 6, color: '#64865a', curl: 0.30, cup: 0.22, a0: 0.40, dur: 0.30, y: 0.10 },
        { n: 4, len: 0.46, asp: 0.42, tilt: 1.00, kind: 'deep', lobes: 5, color: '#6d8f62', curl: 0.32, cup: 0.20, a0: 0.58, dur: 0.30, y: 0.20 }
      ], flowers: [ { kind: 'thistle', color: '#9a7ac0', center: '#6b4a86', y: 0.84, size: 0.070, a: 0.80, b: 1.00, stemLen: 0.18 } ] }) },

    { id: 'gosari', ko: '고사리', en: 'Gosari (Bracken)', e: '🌀', cat: 'namul',
      L: ['뿌리줄기', '꼬리순', '풀리기', '잎 전개', '수확'], LE: ['Rhizome', 'Fiddlehead', 'Unfurling', 'Frond', 'Harvest'],
      D: ['고사리는 땅속 뿌리줄기에서 새순이 올라옵니다.', '꼬불꼬불 돌돌 말린 새순이 올라옵니다.', '꼬리순이 서서히 풀리며 잎이 보입니다.', '활짝 펴진 잎이 깃털 모양으로 나란히 달립니다.', '5월 초까지 연한 순만 딱딱한 부분 위에서 자릅니다.'],
      DE: ['Bracken comes up from an underground rhizome.', 'The tightly coiled fiddlehead pushes through the soil.', 'The coil slowly unwinds and the leaflets appear.', 'The frond opens fully, leaflets in neat rows.', 'Cut only the tender shoots above the tough base until early May.'],
      S: '중부 4월 중순~5월 초 채취 · 산기슭 반음지·다년생',
      SE: 'Central Korea: pick mid Apr–early May · half shade at the wood edge, perennial',
      b: buildGosari },

    { id: 'doraji', ko: '도라지', en: 'Doraji (Balloon Flower)', e: '🔔', cat: 'namul',
      L: ['씨앗', '새싹', '잎 펴짐', '종꽃', '수확'], LE: ['Seed', 'Shoots', 'Leaves', 'Bell flower', 'Harvest'],
      D: ['도라지는 씨를 뿌리거나 뿌리를 나눠 심습니다.', '새싹이 올라오고 잎이 마주 납니다.', '줄기가 길게 뻗으며 잎이 커집니다.', '보라 종 모양 꽃이 위를 향해 핍니다.', '2~3년 뿌리를 캐 껍질을 벗겨 나물·정과로. 뿌리가 약재입니다.'],
      DE: ['Grow doraji from seed, or divide the root.', 'Shoots rise and the leaves come up opposite each other.', 'The stem runs long and the leaves enlarge.', 'Purple bell flowers open facing upward.', 'Lift two or three year roots and peel them — the root is the medicine.'],
      S: '중부 3~4월 파종·10월 수확 · 2~3년 근 · 볕·배수·다년생',
      SE: 'Central Korea: sow Mar–Apr · lift in Oct after 2–3 years · sun, drainage, perennial',
      b: RT({ seed: 67, rootShape: 'long', rootR: 0.07, rootLen: 0.55, rootColor: '#e9ddc0', rootY: -0.08, rootA: 0.55, top: { stem: { rt: 0.014, rb: 0.020, h: 0.95, color: '#6f8a4a' }, rings: [
        { n: 5, len: 0.34, asp: 0.40, tilt: 0.75, kind: 'ovate', color: '#4e8a46', curl: 0.28, cup: 0.20, a0: 0.20, dur: 0.30 },
        { n: 4, len: 0.30, asp: 0.38, tilt: 1.00, kind: 'ovate', color: '#579447', curl: 0.30, cup: 0.20, a0: 0.40, dur: 0.30, y: 0.20 },
        { n: 3, len: 0.26, asp: 0.36, tilt: 1.20, kind: 'ovate', color: '#609c4e', curl: 0.32, cup: 0.18, a0: 0.58, dur: 0.30, y: 0.36 }
      ], flowers: [
        { kind: 'star', color: '#8f7ac8', y: 1.30, size: 0.11, a: 0.74, b: 0.96, stemLen: 0.26 },
        { kind: 'star', color: '#a08ad4', x: 0.14, y: 1.18, z: 0.06, size: 0.095, a: 0.80, b: 1.00, stemLen: 0.24 },
        { kind: 'star', color: '#8f7ac8', x: -0.13, y: 1.24, z: -0.08, size: 0.090, a: 0.78, b: 0.98, stemLen: 0.26 }
      ] } }) },

    { id: 'dunggulle', ko: '둥굴레', en: 'Dunggulle (Solomons Seal)', e: '🔔', cat: 'namul',
      L: ['뿌리줄기', '새순', '잎', '종꽃', '수확'], LE: ['Rhizome', 'Shoot', 'Leaves', 'Bell flowers', 'Harvest'],
      D: ['둥굴레는 뿌리줄기로 번식합니다. 반음지가 좋아요.', '뿌리에서 새순이 올라옵니다.', '줄기가 활처럼 휘며 잎이 나란히 달립니다.', '작은 흰 종 모양 꽃이 잎겨드랑이에 달립니다.', '뿌리줄기를 캐 쪄서 먹습니다. 은은한 단맛이 있어요.'],
      DE: ['Dunggulle spreads by rhizome and likes half shade.', 'Shoots rise from the root.', 'The stem arches over and leaves line up along it.', 'Small white bell flowers hang under the leaves.', 'Lift the rhizome and steam it — it is gently sweet.'],
      S: '중부 4월 새순 · 9~10월 뿌리 채취 · 반음지·다년생',
      SE: 'Central Korea: shoots April, lift roots Sep–Oct · half shade, perennial',
      b: RT({ seed: 68, rootShape: 'rhizome', rootR: 0.07, rootColor: '#e3d3ae', rootY: -0.08, rootZ: 0.44, rootA: 0.45, top: { rings: [
        { n: 6, len: 0.50, asp: 0.30, tilt: 0.50, kind: 'ovate', color: '#5c9450', curl: 0.30, cup: 0.18, a0: 0.18, dur: 0.30 },
        { n: 5, len: 0.44, asp: 0.28, tilt: 0.85, kind: 'ovate', color: '#669c58', curl: 0.32, cup: 0.18, a0: 0.40, dur: 0.30, y: 0.14 },
        { n: 3, len: 0.38, asp: 0.26, tilt: 1.10, kind: 'ovate', color: '#70a462', curl: 0.34, cup: 0.16, a0: 0.60, dur: 0.30, y: 0.26 }
      ], flowers: [
        { kind: 'star', color: '#fbf8ee', y: 0.86, size: 0.065, a: 0.76, b: 0.96, stemLen: 0.24 },
        { kind: 'star', color: '#fbf8ee', x: 0.12, y: 0.78, z: 0.06, size: 0.055, a: 0.80, b: 0.98, stemLen: 0.22 },
        { kind: 'star', color: '#fbf8ee', x: -0.10, y: 0.82, z: -0.08, size: 0.050, a: 0.78, b: 0.97, stemLen: 0.24 }
      ] } }) },

    { id: 'tomato', ko: '방울토마토', en: 'Cherry Tomato', e: '🍅', cat: 'fruit',
      L: ['씨앗', '새싹', '줄기·잎', '꽃', '열매'], LE: ['Seed', 'Seedling', 'Stem and leaves', 'Flower', 'Fruit'],
      D: ['방울토마토는 25℃ 내외에서 싹을 틔워 볕 좋은 자리에 둡니다.', '새싹이 서면 지주대를 세워 줄기를 살짝 묶어 줍니다.', '곁순을 따 주면 열매에 힘이 갑니다.', '노란 꽃이 피면 꽃송이를 톡톡 흔들어 수정을 도와주세요.', '초록 열매가 빨갛게 익습니다. 꼭지째 실온에 두면 더 답니다.'],
      DE: ['Germinate at about 25 °C, then move to the sunniest spot.', 'Stake the seedling once it stands and tie it loosely.', 'Pinch out side shoots so the fruit gets the energy.', 'When yellow flowers open, tap the truss to help pollination.', 'Green beads ripen red; keep them with the calyx to sweeten.'],
      S: '중부 3~4월 파종·5월 정식 · 7~9월 수확 · 지주대 필요',
      SE: 'Central Korea: sow Mar–Apr, plant out May · harvest Jul–Sep · needs a stake',
      b: BS({ seed: 81, h: 1.35, stake: true, stakeH: 1.50, tiers: [
        { n: 2, y: 0.34, len: 0.30, leaves: 3, ang: 1.15, leafLen: 0.24, a0: 0.34, ba: 0.30, bb: 0.60 },
        { n: 2, y: 0.62, len: 0.32, leaves: 3, ang: 1.10, leafLen: 0.26, a0: 0.42, ba: 0.36, bb: 0.66 },
        { n: 2, y: 0.90, len: 0.30, leaves: 3, ang: 1.05, leafLen: 0.24, a0: 0.50, ba: 0.42, bb: 0.72 },
        { n: 2, y: 1.14, len: 0.26, leaves: 2, ang: 1.00, leafLen: 0.22, a0: 0.56, ba: 0.48, bb: 0.78 }
      ], flowers: [
        { y: 0.72, size: 0.060, a: 0.62, b: 0.70, fade: 0.78 },
        { y: 1.00, size: 0.055, a: 0.66, b: 0.74, fade: 0.82 }
      ], fruit: [
        { n: 6, r: 0.075, color: '#7dab3c', ripe: '#d3372a', y: 0.66, z: 0.12, spread: 0.16, gap: 0.11, a: 0.76, b: 0.96, ra: 0.80, rb: 1.00, stalk: 0.10 },
        { n: 5, r: 0.070, color: '#7dab3c', ripe: '#d3372a', x: 0.10, y: 0.94, z: -0.06, spread: 0.14, gap: 0.10, a: 0.80, b: 0.98, ra: 0.84, rb: 1.00, stalk: 0.10 }
      ] }) },

    { id: 'cherry', ko: '체리', en: 'Cherry', e: '🍒', cat: 'fruit',
      L: ['묘목', '어린 나무', '잎', '꽃', '열매'], LE: ['Sapling', 'Young tree', 'Canopy', 'Blossom', 'Cherries'],
      D: ['체리는 묘목으로 심습니다. 심은 해에는 꽃을 따 뿌리를 살립니다.', '어린 나무가 봄 햇살에 줄기를 뻗습니다.', '잎이 무성해지면 통풍이 되게 가지를 솎아 줍니다.', '하얀 꽃이 피고 벌이 오가며 수정합니다.', '빨간 체리가 주렁주렁. 새가 먼저 알아채니 그물을 씌우세요.'],
      DE: ['Plant a young tree; pick off the first blooms so roots settle.', 'The young trunk pushes out new wood in the spring sun.', 'Thin the branches once the canopy fills so air moves through.', 'White blossom opens and the bees do the rest.', 'Red cherries hang in pairs. Net the tree before the birds.'],
      S: '중부 3월 중순~4월 초 개화 · 6월 수확 · 볕·배수 좋은 곳',
      SE: 'Central Korea: blooms mid Mar–early Apr · harvest June · sun and good drainage',
      b: TR({ seed: 82, h: 1.50, limbs: [
        { y: 0.90, len: 0.50, ang: 0.90 }, { y: 1.10, len: 0.45, ang: 0.80 },
        { y: 0.70, len: 0.42, ang: 1.05 }, { y: 1.25, len: 0.40, ang: 0.75 }
      ] }) },

    { id: 'chili', ko: '고추', en: 'Chili Pepper', e: '🌶️', cat: 'fruit',
      L: ['씨앗', '모종', '잎', '꽃', '열매'], LE: ['Seed', 'Seedling', 'Leaves', 'Flower', 'Peppers'],
      D: ['고추 씨는 따뜻한 곳에서 싹을 틔워 모종으로 키웁니다.', '모종을 심고 물을 충분히 준 뒤 뿌리를 붙입니다.', '잎이 넓게 퍼지고 가지가 갈라집니다.', '흰 꽃이 피고 아래로 고추가 달리기 시작합니다.', '초록 고추가 빨갛게 익습니다. 말려 고춧가루로 냅니다.'],
      DE: ['Start chili seeds warm and raise them as seedlings.', 'Plant out, water deeply, and let the roots take hold.', 'Leaves broaden and the stem forks into branches.', 'White flowers open and green peppers hang below.', 'Green peppers turn red. Dry them and grind your own gochugaru.'],
      S: '중부 2~3월 파종·5월 정식 · 7~10월 수확 · 볕과 더위',
      SE: 'Central Korea: sow Feb–Mar, plant out May · harvest Jul–Oct · heat and sun',
      b: BS({ seed: 83, h: 1.00, rt: 0.030, tiers: [
        { n: 3, y: 0.30, len: 0.24, leaves: 3, ang: 0.95, leafLen: 0.22, kind: 'ovate', asp: 0.36, a0: 0.34, ba: 0.30, bb: 0.58 },
        { n: 3, y: 0.55, len: 0.26, leaves: 3, ang: 0.90, leafLen: 0.22, a0: 0.42, ba: 0.36, bb: 0.64 },
        { n: 3, y: 0.78, len: 0.22, leaves: 2, ang: 0.85, leafLen: 0.20, a0: 0.50, ba: 0.42, bb: 0.70 }
      ], flowers: [
        { kind: 'star', color: '#fdfbf0', center: '#e7d78a', y: 0.62, size: 0.055, a: 0.60, b: 0.70, fade: 0.80 },
        { kind: 'star', color: '#fdfbf0', center: '#e7d78a', y: 0.84, size: 0.050, a: 0.64, b: 0.74, fade: 0.84 },
        { kind: 'star', color: '#fdfbf0', center: '#e7d78a', x: 0.14, y: 0.72, z: 0.10, size: 0.050, a: 0.62, b: 0.72, fade: 0.82 }
      ], fruit: [
        { kind: 'cone', n: 5, r: 0.045, len: 0.26, color: '#5f9a3c', ripe: '#cc2c1c', y: 0.66, spread: 0.24, gap: 0.02, a: 0.74, b: 0.94, ra: 0.80, rb: 1.00, stalk: 0.04 },
        { kind: 'cone', n: 4, r: 0.042, len: 0.24, color: '#5f9a3c', ripe: '#cc2c1c', x: 0.08, y: 0.88, z: -0.04, spread: 0.20, gap: 0.02, a: 0.78, b: 0.96, ra: 0.84, rb: 1.00 }
      ] }) },

    { id: 'cucumber', ko: '오이', en: 'Cucumber', e: '🥒', cat: 'fruit',
      L: ['씨앗', '새싹', '덩굴', '꽃', '열매'], LE: ['Seed', 'Seedling', 'Vine', 'Flower', 'Cucumber'],
      D: ['오이는 씨를 2~3알씩 포기 심기합니다.', '새싹이 나오면 지주나 망에 올려 줍니다.', '덩굴과 덩굴손이 감기며 잎이 커집니다.', '노란 꽃이 피면 암꽃 아래 작은 오이가 보입니다.', '20cm 전후가 가장 아삭합니다. 늦으면 씨가 딱딱해져요.'],
      DE: ['Sow two or three seeds per hole.', 'Once it sprouts, give it a stake or net to climb.', 'Vines and tendrils curl upward and leaves spread.', 'Yellow flowers open, with a tiny cucumber under each female one.', 'Pick around 20 cm while crisp; later the seeds harden.'],
      S: '중부 4월 말~5월 파종 · 6~9월 수확 · 지주·망 필요',
      SE: 'Central Korea: sow late Apr–May · harvest Jun–Sep · needs a trellis',
      b: BS({ seed: 84, h: 1.30, stake: true, stakeH: 1.55, stakeX: 0.28, tiers: [
        { n: 2, y: 0.35, len: 0.36, leaves: 3, ang: 1.15, leafLen: 0.30, kind: 'lobed', lobes: 4, asp: 0.50, a0: 0.32, ba: 0.28, bb: 0.58 },
        { n: 2, y: 0.70, len: 0.38, leaves: 3, ang: 1.10, leafLen: 0.32, kind: 'lobed', lobes: 4, asp: 0.50, a0: 0.40, ba: 0.34, bb: 0.64 },
        { n: 2, y: 1.02, len: 0.34, leaves: 3, ang: 1.05, leafLen: 0.28, kind: 'lobed', lobes: 4, asp: 0.48, a0: 0.50, ba: 0.42, bb: 0.72 }
      ], flowers: [
        { kind: 'daisy', color: '#f0c83a', center: '#d9a52a', y: 0.82, size: 0.070, a: 0.60, b: 0.72, fade: 0.86 },
        { kind: 'daisy', color: '#f0c83a', center: '#d9a52a', x: 0.10, y: 1.10, z: 0.08, size: 0.065, a: 0.64, b: 0.76, fade: 0.88 }
      ], fruit: [
        { kind: 'capsule', n: 2, r: 0.075, len: 0.30, color: '#3f6b30', y: 0.74, z: 0.10, spread: 0.10, gap: 0.02, a: 0.80, b: 1.00, stalk: 0.06 },
        { kind: 'capsule', n: 1, r: 0.070, len: 0.26, color: '#3f6b30', x: 0.16, y: 1.00, z: -0.06, a: 0.84, b: 1.00, stalk: 0.06 }
      ] }) },

    { id: 'gaji', ko: '가지', en: 'Eggplant', e: '🍆', cat: 'fruit',
      L: ['씨앗', '모종', '잎', '꽃', '열매'], LE: ['Seed', 'Seedling', 'Leaves', 'Flower', 'Fruit'],
      D: ['가지는 싹트는 온도가 높아 25~30℃에서 시작합니다.', '모종을 심고 첫 꽃까지 물과 볕을 넉넉히 줍니다.', '잎이 크게 퍼지고 줄기가 보랏빛을 띱니다.', '보라색 꽃이 피고 아래로 열매가 맺힙니다.', '껍질이 윤나고 손톱에 쏙 들어가면 수확. 가지가루로도 씁니다.'],
      DE: ['Eggplant needs warmth — start it at 25–30 °C.', 'Plant out and keep water and sun generous until the first flower.', 'Big leaves spread and the stems take a purple cast.', 'Purple flowers open and the fruit sets below them.', 'Cut while glossy and it gives under a nail. Also dried as powder.'],
      S: '중부 2~3월 파종·5월 정식 · 7~9월 수확 · 더위 필요',
      SE: 'Central Korea: sow Feb–Mar, plant out May · harvest Jul–Sep · needs heat',
      pdf: 'kfood_pdf_gaji_garu.pdf', pl: '가지가루 만들기 PDF', ple: 'Eggplant powder PDF (Korean)',
      b: BS({ seed: 85, h: 1.10, rt: 0.035, stemColor: '#5d4a63', tiers: [
        { n: 3, y: 0.35, len: 0.30, leaves: 3, ang: 1.00, leafLen: 0.34, kind: 'ovate', asp: 0.52, color: '#3f6b45', a0: 0.30, ba: 0.28, bb: 0.58 },
        { n: 3, y: 0.62, len: 0.32, leaves: 3, ang: 0.95, leafLen: 0.34, color: '#456f49', a0: 0.40, ba: 0.34, bb: 0.64 },
        { n: 2, y: 0.86, len: 0.28, leaves: 2, ang: 0.90, leafLen: 0.30, a0: 0.50, ba: 0.42, bb: 0.72 }
      ], flowers: [
        { kind: 'star', color: '#9a7ac0', center: '#e8d05a', y: 0.78, size: 0.070, a: 0.60, b: 0.72, fade: 0.84 },
        { kind: 'star', color: '#9a7ac0', center: '#e8d05a', x: 0.16, y: 0.92, z: 0.08, size: 0.060, a: 0.64, b: 0.76, fade: 0.86 }
      ], fruit: [
        { kind: 'capsule', n: 2, r: 0.100, len: 0.26, color: '#452a63', ripe: '#452a63', y: 0.90, z: 0.10, spread: 0.12, gap: 0.02, a: 0.78, b: 1.00, stalk: 0.05 },
        { kind: 'capsule', n: 1, r: 0.095, len: 0.24, color: '#452a63', x: 0.14, y: 0.70, z: -0.06, a: 0.82, b: 1.00, stalk: 0.05 }
      ] }) },

    { id: 'altari', ko: '알타리무', en: 'Altari Radish', e: '🥗', cat: 'root', root: true,
      L: ['씨앗', '떡잎', '무청', '뿌리 굵기', '수확'], LE: ['Seed', 'Cotyledon', 'Greens', 'Root swelling', 'Harvest'],
      D: ['알타리는 씨를 1cm 간격으로 줄뿌림합니다. 싹이 아주 빨라요.', '떡잎이 벌어지면 5cm 간격으로 솎아 줍니다.', '무청 잎이 크게 펼쳐지고 잎자루가 통통해집니다.', '땅속 뿌리가 알처럼 둥글게 부풉니다. 단면으로 보세요.', '지름 3~4cm일 때가 가장 맛있습니다. 무청은 데쳐 소분 냉동합니다.'],
      DE: ['Sow altari in shallow rows 1 cm apart — it sprouts fast.', 'Thin to 5 cm as the cotyledons open.', 'The leafy tops spread wide and the stems turn plump.', 'The root swells round underground — watch the cutaway.', 'Best at 3–4 cm across. Blanch and freeze the greens in packs.'],
      S: '중부 3~4월·8~9월 파종 · 30~40일 수확 · 서늘한 기후',
      SE: 'Central Korea: sow Mar–Apr / Aug–Sep · 30–40 days · cool weather',
      pdf: 'kfood_pdf_altari_mucheong.pdf', pl: '알타리무청 12가지 활용 PDF', ple: 'Altari greens PDF (Korean)',
      b: RT({ seed: 86, rootShape: 'round', rootR: 0.24, rootColor: '#f4efe2', rootTop: '#b7d08c', rootY: -0.20, rootZ: 0.46, rootA: 0.55, top: { rings: [
        { n: 7, len: 0.66, asp: 0.32, tilt: 0.55, kind: 'ovate', color: '#5c9a4a', curl: 0.30, cup: 0.22, a0: 0.20, dur: 0.30 },
        { n: 6, len: 0.58, asp: 0.30, tilt: 0.90, kind: 'ovate', color: '#66a452', curl: 0.32, cup: 0.20, a0: 0.40, dur: 0.30, y: 0.06 },
        { n: 4, len: 0.50, asp: 0.28, tilt: 1.15, kind: 'ovate', color: '#70ae5a', curl: 0.34, cup: 0.18, a0: 0.60, dur: 0.30, y: 0.12 }
      ] } }) },

    { id: 'onion', ko: '양파', en: 'Onion', e: '🧅', cat: 'root', root: true,
      L: ['모종', '잎', '구 비대', '성숙', '수확'], LE: ['Sets', 'Leaves', 'Bulb', 'Curing', 'Harvest'],
      D: ['양파는 가을에 모종을 심어 겨울을 나게 합니다.', '파란 잎이 곧게 올라오며 뿌리가 자리를 잡습니다.', '잎이 굵어지고 땅속 구가 부풉니다. 단면을 보세요.', '잎이 쓰러지며 껍질이 마릅니다. 성숙 신호입니다.', '잎이 70% 쓰러지면 뽑아 열흘 말립니다. 양파가루로도 씁니다.'],
      DE: ['Plant onion sets or seedlings in autumn to overwinter.', 'Blue-green leaves stand up while the roots settle.', 'Leaves thicken and the bulb swells underground — see the cutaway.', 'The tops fall over and the skin dries: the sign of maturity.', 'When 70 percent of tops fall, lift and cure ten days. Also a powder.'],
      S: '중부 10~11월 모종 정식 · 이듬해 6월 수확 · 겨울 월동',
      SE: 'Central Korea: plant out Oct–Nov · harvest next June · overwinters in the field',
      pdf: 'kfood_pdf_yangpa_garu.pdf', pl: '양파가루 만들기 PDF', ple: 'Onion powder PDF (Korean)',
      b: buildOnion },

    { id: 'carrot', ko: '당근', en: 'Carrot', e: '🥕', cat: 'root', root: true,
      L: ['씨앗', '떡잎', '깃털잎', '뿌리 굵기', '수확'], LE: ['Seed', 'Cotyledon', 'Feathery leaves', 'Root swelling', 'Harvest'],
      D: ['당근 씨는 흙을 얇게 덮고 물을 뿌려 주세요. 싹이 늦어요.', '떡잎은 가늘고 약합니다. 잡초를 조심히 뽑아 주세요.', '깃털 같은 잎이 올라오고 뿌리가 아래로 뻗습니다.', '땅속 당근이 굵어집니다. 단면으로 확인해 보세요.', '지름 3cm가 달고 연합니다. 물이 고르지 않으면 갈라져요.'],
      DE: ['Cover carrot seed thinly and keep it damp — sprouting is slow.', 'The cotyledons are thin and fragile; weed very carefully.', 'Feathery leaves rise while the root heads down.', 'The carrot thickens underground — check the cutaway.', 'Sweet at about 3 cm. Uneven water makes the roots split.'],
      S: '중부 3~4월·7월 파종 · 90~110일 수확 · 모래 섞은 흙',
      SE: 'Central Korea: sow Mar–Apr / Jul · 90–110 days · sandy, stone-free soil',
      b: RT({ seed: 88, rootShape: 'taper', rootR: 0.10, rootLen: 0.56, rootColor: '#e07b2a', rootTop: '#d8a24a', rootY: -0.02, rootZ: 0.46, rootA: 0.50, top: { rings: [
        { n: 6, len: 0.50, asp: 0.10, tilt: 0.60, kind: 'feather', lobes: 8, color: '#4f8a3f', curl: 0.24, cup: 0.14, a0: 0.20, dur: 0.30 },
        { n: 5, len: 0.44, asp: 0.09, tilt: 0.95, kind: 'feather', lobes: 8, color: '#599445', curl: 0.26, cup: 0.12, a0: 0.40, dur: 0.30, y: 0.04 },
        { n: 4, len: 0.38, asp: 0.08, tilt: 1.20, kind: 'feather', lobes: 7, color: '#639e4c', curl: 0.28, cup: 0.10, a0: 0.58, dur: 0.30, y: 0.08 }
      ] } }) },

    { id: 'potato', ko: '감자', en: 'Potato', e: '🥔', cat: 'root', root: true,
      L: ['씨감자', '싹', '잎', '꽃', '수확'], LE: ['Seed potato', 'Shoots', 'Leaves', 'Flower', 'Tubers'],
      D: ['씨감자를 반으로 잘라 싹이 위로 가게 심습니다.', '싹이 올라오면 흙을 북돋아 알이 볕에 노출되지 않게 합니다.', '잎이 무성해지고 줄기가 굵어집니다.', '흰 보라 꽃이 피면 땅속에 알줄기가 생깁니다.', '잎이 누렇게 지면 줄기를 자르고 열흘 뒤 캡니다.'],
      DE: ['Cut seed potatoes in half and plant with the eye facing up.', 'As shoots rise, hill soil so no tuber sees the light.', 'Leaves fill out and the stems thicken.', 'Pale purple flowers mean the tubers have started.', 'When leaves yellow, cut the stems and lift ten days later.'],
      S: '중부 3월 중순~4월 초 파종 · 6월 말~7월 수확 · 북주기 필요',
      SE: 'Central Korea: plant mid Mar–early Apr · harvest late Jun–Jul · needs hilling',
      b: buildPotato }
  ];

  /* ------------------------------------- onion / potato compositions */
  function buildOnion() {
    var b = blades({ seed: 87, n: 7, len: 1.0, spread: 0.05, h1: 0.42, w1: 0.042, w2: 0.034, w3: 0.014,
      color: '#5d8f4c', colorBase: '#87ab6d', tilt: 0.07, tiltJit: 0.24, bend: 0.10, base: false });
    var g = new T.Group();
    b.group.scale.setScalar(1.22);
    g.add(b.group);
    var bulb = sph(0.30, '#c08a3e', 1, 0.86, 0.36, 14, 10);
    bulb.position.set(0, -0.17, 0.31);
    g.add(bulb);
    var sheath = cyl(0.05, 0.075, 0.22, '#c2a468', 8);
    sheath.position.set(0, -0.05, 0.31);
    g.add(sheath);
    var old = b.update;
    return {
      group: g,
      update: function (t) {
        old(t);
        var s = gr(t, 0.55, 1);
        bulb.visible = s > 0.01; bulb.scale.setScalar(Math.max(s, 0.001));
        var sh = gr(t, 0.60, 0.95);
        sheath.visible = sh > 0.01; sheath.scale.set(0.7 + 0.3 * sh, sh, 0.7 + 0.3 * sh);
      }
    };
  }

  function buildPotato() {
    var b = bush({ seed: 89, h: 0.50, rt: 0.030, rb: 0.040, stemColor: '#5f8a42', tiers: [
        { n: 2, y: 0.14, len: 0.20, leaves: 3, ang: 1.05, leafLen: 0.20, a0: 0.24, ba: 0.20, bb: 0.50 },
        { n: 2, y: 0.30, len: 0.22, leaves: 3, ang: 1.00, leafLen: 0.22, a0: 0.34, ba: 0.28, bb: 0.58 }
      ], flowers: [
        { kind: 'star', color: '#e6dcf0', center: '#e2c040', y: 0.52, size: 0.060, a: 0.60, b: 0.74, fade: 0.92 },
        { kind: 'star', color: '#dcd0ea', x: 0.14, y: 0.46, z: 0.08, size: 0.055, a: 0.64, b: 0.78, fade: 0.92 }
      ], fruit: [] });
    var g = new T.Group();
    b.group.scale.setScalar(1.22);
    g.add(b.group);
    var tubers = new T.Group();
    tubers.position.set(0, -0.18, 0.31);
    var R = rng(890);
    for (var i = 0; i < 4; i++) {
      var tb = sph(0.13 * (0.85 + R() * 0.4), '#a97c4c', 1.05, 0.85, 0.6, 12, 8);
      tb.position.set((R() - 0.5) * 0.46, (R() - 0.5) * 0.2, (R() - 0.5) * 0.05);
      tb.rotation.set(R(), R() * 2, R());
      tubers.add(tb);
    }
    g.add(tubers);
    var old = b.update;
    return {
      group: g,
      update: function (t) { old(t); var s = gr(t, 0.70, 1); tubers.visible = s > 0.01; tubers.scale.setScalar(Math.max(s, 0.001)); }
    };
  }

  /* ================================================================ TEXT */
  var TXT = {
    ko: {
      kicker: '🌱 3D 작물 성장 체험관',
      title: '손가락으로 돌려보며 키우는 3D 텃밭',
      lead: '씨앗에서 수확까지 40가지 작물을 직접 키워 보세요. 작물을 고르고 슬라이더를 밀면 잎과 열매가 함께 자라고, 물과 햇빛을 주면 한 단계 더 자랍니다.',
      all: '전체', leaf: '쌈/잎채소', namul: '한국 나물', fruit: '열매/나무', root: '뿌리/구근',
      pick: '작물 바로 고르기',
      count: function (n) { return n + '가지 작물'; },
      play: '타임랩스 재생', pause: '일시정지', replay: '다시 재생',
      water: '물 주기', sun: '햇빛 주기', reset: '시점 초기화',
      hint: '드래그로 돌리기 · 휠·핀치로 확대',
      grow: '성장',
      wet: '흙이 촉촉해졌어요 · 한 단계 자랐습니다',
      sunny: '햇빛을 받아 쑥 자랐어요',
      pdf: '이 작물 무료 PDF 카드 보기',
      rootTag: '땅속 단면', waterTag: '물에서 자라는 나물',
      season: '재배 메모',
      fallback: '이 브라우저에서는 3D를 켤 수 없어 그림으로 보여 드립니다.',
      done: '다 자랐어요! 다른 작물도 키워 보세요.'
    },
    en: {
      kicker: '🌱 3D Crop Growth Garden',
      title: 'A Korean kitchen garden you can grow with your finger',
      lead: 'Forty crops from seed to harvest. Pick one and slide to watch leaves, flowers and fruit grow — water or sunshine pushes it one stage further.',
      all: 'All', leaf: 'Ssam & Greens', namul: 'Korean Namul', fruit: 'Fruit & Tree', root: 'Roots & Bulbs',
      pick: 'Jump to a crop',
      count: function (n) { return n + ' crops'; },
      play: 'Play timelapse', pause: 'Pause', replay: 'Play again',
      water: 'Water', sun: 'Sunshine', reset: 'Reset view',
      hint: 'Drag to turn · wheel or pinch to zoom',
      grow: 'Growth',
      wet: 'The soil is damp — one stage further',
      sunny: 'A little sunshine — it jumped ahead',
      pdf: 'Free PDF card for this crop',
      rootTag: 'Cutaway view', waterTag: 'Grows in water',
      season: 'Growing notes',
      fallback: 'This browser cannot show 3D, so here it is as a picture.',
      done: 'Fully grown! Try another crop.'
    }
  };
  var U = TXT[LANG];
  var TABS = [
    { k: 'all', t: U.all }, { k: 'leaf', t: U.leaf }, { k: 'namul', t: U.namul },
    { k: 'fruit', t: U.fruit }, { k: 'root', t: U.root }
  ];
  function cropName(c) { return LANG === 'en' ? c.en : c.ko; }
  function cropStages(c) { return LANG === 'en' ? c.LE : c.L; }
  function cropDesc(c, i) { return (LANG === 'en' ? c.DE : c.D)[i]; }
  function cropSeason(c) { return LANG === 'en' ? c.SE : c.S; }

  var state = { t: 0.30, mode: 'idle', crop: 0, tab: 'all', wet: 0, sun: 0, anim: null };

  /* ================================================================ DOM */
  host.classList.add('g3-wrap');
  var tabsHTML = '', countMap = {};
  CROPS.forEach(function (c) { countMap[c.cat] = (countMap[c.cat] || 0) + 1; });
  TABS.forEach(function (tb) {
    var n = tb.k === 'all' ? CROPS.length : (countMap[tb.k] || 0);
    tabsHTML += '<button class="g3-tab" role="tab" type="button" data-tab="' + tb.k + '" aria-selected="' +
      (tb.k === 'all' ? 'true' : 'false') + '">' + tb.t + '<span class="c">' + n + '</span></button>';
  });
  var selectHTML = '';
  TABS.forEach(function (tb) {
    var list = CROPS.filter(function (c) { return tb.k === 'all' || c.cat === tb.k; });
    if (!list.length) return;
    selectHTML += '<optgroup label="' + tb.t + '">';
    list.forEach(function (c) {
      var idx = CROPS.indexOf(c);
      selectHTML += '<option value="' + idx + '">' + c.e + '  ' + cropName(c) + '</option>';
    });
    selectHTML += '</optgroup>';
  });

  host.innerHTML =
    '<div class="g3" data-lang="' + LANG + '">' +
      '<div class="g3-head">' +
        '<span class="g3-kicker">' + U.kicker + '</span>' +
        '<h2 class="g3-title">' + U.title + '</h2>' +
        '<p class="g3-lead">' + U.lead + '</p>' +
      '</div>' +
      '<div class="g3-tabs" role="tablist">' + tabsHTML + '</div>' +
      '<div class="g3-picker"><select class="g3-select" aria-label="' + U.pick + '">' + selectHTML + '</select>' +
        '<span class="g3-count"></span></div>' +
      '<div class="g3-chips" role="group"></div>' +
      '<div class="g3-main">' +
        '<div class="g3-view" id="g3-view">' +
          '<div class="g3-badge"><span class="e">🌰</span><span class="nm"></span><span class="sep"></span><span class="st"></span></div>' +
          '<div class="g3-tag" hidden></div>' +
          '<div class="g3-hint">' + U.hint + '</div>' +
          '<div class="g3-toast"></div>' +
          '<div class="g3-fallback" data-show="0"><div class="big">🌰</div><div class="grnd"></div><div class="msg">' + U.fallback + '</div></div>' +
        '</div>' +
        '<div class="g3-panel">' +
          '<div class="g3-stageLine"><span class="e">🌰</span><b></b><span class="g3-pct">0%</span></div>' +
          '<p class="g3-desc"></p>' +
          '<div class="g3-season"></div>' +
          '<a class="g3-pdf" hidden target="_blank" rel="noopener">📄 <span></span></a>' +
          '<div class="g3-slide">' +
            '<input class="g3-range" type="range" min="0" max="100" value="0" step="1" aria-label="' + U.grow + '">' +
            '<div class="g3-marks"><span></span><span></span><span></span><span></span><span></span></div>' +
          '</div>' +
          '<div class="g3-btns">' +
            '<button class="g3-btn primary" type="button" data-act="play"><span class="k">▶</span><span class="lb">' + U.play + '</span></button>' +
            '<button class="g3-btn" type="button" data-act="water"><span class="k">💧</span>' + U.water + '</button>' +
            '<button class="g3-btn" type="button" data-act="sun"><span class="k">☀️</span>' + U.sun + '</button>' +
            '<button class="g3-btn" type="button" data-act="reset"><span class="k">↺</span>' + U.reset + '</button>' +
          '</div>' +
        '</div>' +
      '</div>' +
    '</div>';

  var el = {
    g3: host.querySelector('.g3'),
    chips: host.querySelector('.g3-chips'),
    tabs: host.querySelector('.g3-tabs'),
    select: host.querySelector('.g3-select'),
    count: host.querySelector('.g3-count'),
    view: host.querySelector('.g3-view'),
    badgeE: host.querySelector('.g3-badge .e'),
    badgeN: host.querySelector('.g3-badge .nm'),
    badgeS: host.querySelector('.g3-badge .st'),
    tag: host.querySelector('.g3-tag'),
    toast: host.querySelector('.g3-toast'),
    fallback: host.querySelector('.g3-fallback'),
    fbBig: host.querySelector('.g3-fallback .big'),
    stageE: host.querySelector('.g3-stageLine .e'),
    stageB: host.querySelector('.g3-stageLine b'),
    pct: host.querySelector('.g3-pct'),
    desc: host.querySelector('.g3-desc'),
    season: host.querySelector('.g3-season'),
    pdf: host.querySelector('.g3-pdf'),
    pdfText: host.querySelector('.g3-pdf span'),
    slider: host.querySelector('.g3-range'),
    marks: host.querySelectorAll('.g3-marks span'),
    playBtn: host.querySelector('[data-act="play"]'),
    playLb: host.querySelector('[data-act="play"] .lb'),
    playK: host.querySelector('[data-act="play"] .k')
  };
  var STAGE_E = ['🌰', '🌱', '🌿', '🌸', '🧺'];
  var toastTimer = null;

  function toast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.toast.classList.remove('on'); }, 2100);
  }

  function chipsFor(tab) {
    var html = '';
    CROPS.forEach(function (c, i) {
      if (tab !== 'all' && c.cat !== tab) return;
      html += '<button class="g3-chip" type="button" role="tab" data-idx="' + i + '" aria-selected="' +
        (i === state.crop ? 'true' : 'false') + '"><span class="e">' + c.e + '</span><span class="n">' + cropName(c) + '</span></button>';
    });
    el.chips.innerHTML = html;
    var n = CROPS.filter(function (c) { return tab === 'all' || c.cat === tab; }).length;
    el.count.textContent = U.count(n);
    var act = el.chips.querySelector('[aria-selected="true"]');
    if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function setTab(tab) {
    state.tab = tab;
    Array.prototype.forEach.call(el.tabs.querySelectorAll('.g3-tab'), function (b) {
      b.setAttribute('aria-selected', b.getAttribute('data-tab') === tab ? 'true' : 'false');
    });
    chipsFor(tab);
  }

  var lastPct = -1;
  function render() {
    var c = CROPS[state.crop];
    if (!c) return;
    lastPct = Math.round(state.t * 100);
    var t = state.t, si = stageOf(t), pct = Math.round(t * 100);
    el.badgeE.textContent = c.e;
    el.badgeN.textContent = cropName(c);
    el.badgeS.textContent = cropStages(c)[si];
    el.stageE.textContent = STAGE_E[si];
    el.stageB.textContent = cropStages(c)[si];
    el.pct.textContent = pct + '%';
    el.desc.textContent = cropDesc(c, si);
    el.season.textContent = '🌤 ' + cropSeason(c);
    if (c.pdf) {
      el.pdf.hidden = false;
      el.pdf.href = PDF_BASE + c.pdf;
      el.pdfText.textContent = (LANG === 'en' ? c.ple : c.pl) || U.pdf;
    } else {
      el.pdf.hidden = true;
    }
    el.slider.value = pct;
    el.slider.style.setProperty('--fill', pct + '%');
    var labels = cropStages(c);
    for (var i = 0; i < el.marks.length; i++) {
      el.marks[i].textContent = labels[i] || '';
      el.marks[i].className = i === si ? 'on' : '';
    }
    if (state.mode === 'play') {
      el.playK.textContent = '⏸'; el.playLb.textContent = U.pause;
    } else {
      el.playK.textContent = '▶'; el.playLb.textContent = state.t >= 0.999 ? U.replay : U.play;
    }
    el.fbBig.textContent = c.e;
    el.fbBig.style.transform = 'scale(' + (0.55 + t * 0.65).toFixed(3) + ')';
    if (c.root || c.water) {
      el.tag.hidden = false;
      el.tag.textContent = (c.root ? '🪴 ' + U.rootTag : '💧 ' + U.waterTag);
    } else {
      el.tag.hidden = true;
    }
    if (engine) engine.setT(t);
  }

  function setCrop(i, keepScroll) {
    if (i < 0 || i >= CROPS.length) return;
    state.crop = i;
    var c = CROPS[i];
    if (state.tab !== 'all' && c.cat !== state.tab) { setTab(c.cat); keepScroll = true; }
    Array.prototype.forEach.call(el.chips.querySelectorAll('.g3-chip'), function (b) {
      b.setAttribute('aria-selected', +b.getAttribute('data-idx') === i ? 'true' : 'false');
    });
    el.select.value = String(i);
    if (engine) engine.setCrop(i);
    render();
    if (!keepScroll) {
      var act = el.chips.querySelector('[aria-selected="true"]');
      if (act && act.scrollIntoView) act.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    }
  }

  function tweenTo(to, dur) {
    state.anim = { from: state.t, to: clamp(to, 0, 1), e: 0, dur: dur || 1.0 };
    state.mode = 'tween';
  }
  function doWater() {
    if (engine) engine.water();
    state.wet = 1;
    toast(U.wet);
    var nx = nextCut(state.t);
    tweenTo(nx <= state.t + 0.01 ? 1 : nx, 1.15);
    render();
  }
  function doSun() {
    if (engine) engine.sun();
    state.sun = 1;
    toast(U.sunny);
    var nx = nextCut(state.t);
    tweenTo(nx <= state.t + 0.01 ? 1 : nx, 1.15);
    render();
  }
  function doPlay() {
    if (state.mode === 'play') { state.mode = 'idle'; render(); return; }
    if (state.t >= 0.999) { state.t = 0; }
    state.mode = 'play';
    render();
  }

  el.tabs.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.g3-tab') : null;
    if (b) setTab(b.getAttribute('data-tab'));
  });
  el.chips.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('.g3-chip') : null;
    if (b) setCrop(+b.getAttribute('data-idx'));
  });
  el.select.addEventListener('change', function () { setCrop(+el.select.value); });
  el.slider.addEventListener('input', function () {
    state.mode = 'idle';
    state.anim = null;
    state.t = clamp(+el.slider.value / 100, 0, 1);
    render();
  });
  el.playBtn.addEventListener('click', doPlay);
  host.querySelector('[data-act="water"]').addEventListener('click', doWater);
  host.querySelector('[data-act="sun"]').addEventListener('click', doSun);
  host.querySelector('[data-act="reset"]').addEventListener('click', function () { if (engine) engine.reset(); });

  /* ============================================================== ENGINE */
  function hasWebGL() {
    try {
      var c = document.createElement('canvas');
      return !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
    } catch (e) { return false; }
  }

  var engine = null;

  function radialTex(inner, outer) {
    var c = document.createElement('canvas'); c.width = c.height = 128;
    var x = c.getContext('2d');
    var g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, inner); g.addColorStop(1, outer);
    x.fillStyle = g; x.beginPath(); x.arc(64, 64, 62, 0, TAU); x.fill();
    var t = new T.CanvasTexture(c);
    if (T.SRGBColorSpace && t.colorSpace !== undefined) t.colorSpace = T.SRGBColorSpace;
    return t;
  }

  function createEngine() {
    if (!T || !hasWebGL()) {
      el.view.classList.add('no3d');
      el.fallback.setAttribute('data-show', '1');
      return null;
    }
    var canvas = document.createElement('canvas');
    canvas.setAttribute('aria-label', '3D crop stage');
    el.view.insertBefore(canvas, el.fallback);

    var renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch (e) {
      el.fallback.setAttribute('data-show', '1');
      return null;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    if ('outputColorSpace' in renderer && T.SRGBColorSpace) renderer.outputColorSpace = T.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;

    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(38, 1, 0.1, 80);

    scene.add(new T.HemisphereLight(0xf2f8ff, 0x6b5535, 0.55));
    var key = new T.DirectionalLight(0xfff0cf, 1.20); key.position.set(-3.6, 5.4, 3.0); scene.add(key);
    key.castShadow = true;
    key.shadow.mapSize.width = 1024; key.shadow.mapSize.height = 1024;
    var shc = key.shadow.camera;
    shc.left = -3.4; shc.right = 3.4; shc.top = 3.4; shc.bottom = -3.4; shc.near = 0.5; shc.far = 18;
    key.shadow.bias = -0.0012; key.shadow.normalBias = 0.035;
    var fill = new T.DirectionalLight(0xcfe0ff, 0.30); fill.position.set(3.6, 2.4, -2.6); scene.add(fill);
    var front = new T.DirectionalLight(0xfff4e2, 0.55); front.position.set(0.6, 1.6, 4.2); scene.add(front);
    var amb = new T.AmbientLight(0xffffff, 0.22); scene.add(amb);
    var hemi = scene.children[0];
    var sunLight = new T.PointLight(0xffe6a8, 0, 8); sunLight.position.set(2.4, 2.6, 1.6); scene.add(sunLight);

    var ground = new T.Mesh(new T.PlaneGeometry(7.6, 5.4),
      new T.MeshBasicMaterial({ map: radialTex('rgba(74,54,34,0.42)', 'rgba(74,54,34,0)'), transparent: true, depthWrite: false }));
    ground.rotation.x = -PI / 2; ground.position.y = -0.948; scene.add(ground);

    var stage = new T.Group(); scene.add(stage);
    var planter = null, crop = null, planterKey = '', plateGrp = null;

    var orbit = { az: 0.62, pol: 0.22, dist: 5.6, distT: 5.6, tx: 0, ty: 0.72, tyT: 0.72, drag: false };

    function fitCamera() {
      var box = new T.Box3();
      if (planter) box.expandByObject(planter.group);
      if (crop) box.expandByObject(crop.group);
      if (box.isEmpty()) return;
      var size = box.getSize(new T.Vector3());
      var ctr = box.getCenter(new T.Vector3());
      var fov = cam.fov * PI / 180;
      var hFit = (size.y * 0.5) / Math.tan(fov / 2);
      var wFit = (size.x * 0.5) / Math.tan(fov / 2) / Math.max(cam.aspect, 0.6);
      orbit.distT = clamp(Math.max(hFit, wFit) * 1.34, 2.6, 9.6);
      orbit.tyT = clamp(ctr.y - 0.02, -0.28, 1.45);
    }

    function buildPlanterFor(c) {
      var k = (c.root ? 'r' : '') + (c.water ? 'w' : '');
      if (planter && planterKey === k) { stage.add(planter.group); return; }
      if (planter) {
        stage.remove(planter.group);
        planter.mats.forEach(function (m) { m.dispose(); });
      }
      planter = buildPlanter({ root: !!c.root, water: !!c.water });
      planterKey = k;
      planter.baseSoil = planter.soilM.color.clone();
      planter.baseTop = planter.topM.color.clone();
      plateGrp = addPlate(planter.group, cropName(c));
      planter.group.traverse(function (o) {
        if (o.isMesh) { o.castShadow = !o.userData.noShadow; o.receiveShadow = true; }
      });
      stage.add(planter.group);
    }

    function setCropNow(i) {
      var c = CROPS[i];
      if (crop) stage.remove(crop.group);
      buildPlanterFor(c);
      if (plateGrp) {
        planter.group.remove(plateGrp);
        plateGrp = addPlate(planter.group, cropName(c));
        plateGrp.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      }
      crop = c.b();
      if (!c.root) crop.group.scale.setScalar(1.22);
      crop.group.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      stage.add(crop.group);
      crop.update(1);
      fitCamera();
      crop.update(state.t);
    }

    /* water droplets */
    var N = 150;
    var dpos = new Float32Array(N * 3);
    var dvel = new Float32Array(N);
    var dgeo = new T.BufferGeometry();
    dgeo.setAttribute('position', new T.BufferAttribute(dpos, 3));
    var dmat = new T.PointsMaterial({ color: 0xa9dcf2, size: 0.062, map: radialTex('rgba(255,255,255,0.95)', 'rgba(255,255,255,0)'),
      transparent: true, opacity: 0.95, depthWrite: false, sizeAttenuation: true });
    var drops = new T.Points(dgeo, dmat);
    drops.frustumCulled = false;
    stage.add(drops);
    for (var i = 0; i < N * 3; i++) dpos[i] = 0;
    for (var j = 0; j < N; j++) dpos[j * 3 + 1] = -99;
    var dropsOn = false;

    /* sparkles */
    var M2 = 44;
    var spos = new Float32Array(M2 * 3);
    var sgeo = new T.BufferGeometry();
    sgeo.setAttribute('position', new T.BufferAttribute(spos, 3));
    var smat = new T.PointsMaterial({ color: 0xfff3c4, size: 0.09, map: radialTex('rgba(255,250,220,1)', 'rgba(255,240,180,0)'),
      transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true });
    var spark = new T.Points(sgeo, smat);
    spark.frustumCulled = false;
    stage.add(spark);

    function seedSparkles(r, y0) {
      var R = rng(Math.floor(Math.random() * 9999) + 1);
      for (var k = 0; k < M2; k++) {
        var a = R() * TAU, rr = r * (0.25 + R() * 0.9);
        spos[k * 3] = Math.cos(a) * rr;
        spos[k * 3 + 1] = y0 + R() * (1.1 + r);
        spos[k * 3 + 2] = Math.sin(a) * rr * 0.6;
      }
      sgeo.attributes.position.needsUpdate = true;
    }

    var last = 0, visible = true, lastPct = -1, lastStage = -1;

    function frame(now) {
      requestAnimationFrame(frame);
      if (!visible) { last = now; return; }
      var dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;

      if (state.mode === 'play') {
        state.t += dt / 9;
        if (state.t >= 1) { state.t = 1; state.mode = 'idle'; toast(U.done); }
        var pp = Math.round(state.t * 100);
        if (pp !== lastPct) { lastPct = pp; render(); }
      } else if (state.mode === 'tween' && state.anim) {
        var a = state.anim;
        a.e += dt;
        var kk = clamp(a.e / a.dur, 0, 1);
        state.t = lerp(a.from, a.to, ease(kk));
        if (kk >= 1) { state.t = a.to; state.mode = 'idle'; state.anim = null; }
        var pp2 = Math.round(state.t * 100);
        if (pp2 !== lastPct) { lastPct = pp2; render(); }
      }

      if (crop) crop.update(state.t);
      var sIdx = stageOf(state.t);
      if (sIdx !== lastStage) { lastStage = sIdx; fitCamera(); }

      /* wetness / sun decay */
      state.wet = Math.max(0, state.wet - dt * 0.16);
      state.sun = Math.max(0, state.sun - dt * 0.30);
      if (planter) {
        planter.soilM.color.copy(planter.baseSoil).multiplyScalar(1 - 0.30 * state.wet);
        planter.topM.color.copy(planter.baseTop).multiplyScalar(1 - 0.34 * state.wet);
      }
      key.intensity = 1.20 + 0.55 * state.sun;
      hemi.intensity = 0.55 + 0.22 * state.sun;
      sunLight.intensity = 2.2 * state.sun;

      /* droplets */
      if (dropsOn) {
        dropsOn = false;
        for (var q = 0; q < N; q++) {
          if (dpos[q * 3 + 1] > -50) { dropsOn = true; break; }
        }
      }
      if (dropsOn) {
        var any = false;
        for (var d = 0; d < N; d++) {
          if (dpos[d * 3 + 1] <= -50) continue;
          dpos[d * 3 + 1] -= dvel[d] * dt;
          if (dpos[d * 3 + 1] < 0.0) { dpos[d * 3 + 1] = -99; }
          else any = true;
        }
        dgeo.attributes.position.needsUpdate = true;
        if (!any) dropsOn = false;
      }

      /* sparkles */
      if (smat.opacity > 0.01) {
        smat.opacity = Math.max(0, smat.opacity - dt * 0.55);
        spark.rotation.y += dt * 0.35;
      }

      /* camera */
      orbit.dist += (orbit.distT - orbit.dist) * Math.min(1, dt * 4.5);
      orbit.ty += (orbit.tyT - orbit.ty) * Math.min(1, dt * 4.5);
      var cp = Math.cos(orbit.pol), sp = Math.sin(orbit.pol);
      cam.position.set(orbit.dist * cp * Math.sin(orbit.az), orbit.ty + orbit.dist * sp, orbit.dist * cp * Math.cos(orbit.az));
      cam.lookAt(0, orbit.ty, 0);

      renderer.render(scene, cam);
    }

    function resize() {
      var w = el.view.clientWidth, h = el.view.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      fitCamera();
    }
    if (window.ResizeObserver) new ResizeObserver(resize).observe(el.view);
    window.addEventListener('resize', resize);
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.01 }).observe(el.view);
    }

    /* pointer controls */
    var ptrs = {}, lastX = 0, lastY = 0, pinch0 = 0;
    function ptCount() { return Object.keys(ptrs).length; }
    canvas.addEventListener('pointerdown', function (e) {
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture && canvas.setPointerCapture(e.pointerId);
      el.view.classList.add('is-drag');
      if (ptCount() === 1) { lastX = e.clientX; lastY = e.clientY; }
      if (ptCount() === 2) { var k = Object.keys(ptrs); pinch0 = Math.hypot(ptrs[k[0]].x - ptrs[k[1]].x, ptrs[k[0]].y - ptrs[k[1]].y); }
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!ptrs[e.pointerId]) return;
      var dx = e.clientX - ptrs[e.pointerId].x, dy = e.clientY - ptrs[e.pointerId].y;
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY };
      if (ptCount() === 2) {
        var ids = Object.keys(ptrs);
        var dist = Math.hypot(ptrs[ids[0]].x - ptrs[ids[1]].x, ptrs[ids[0]].y - ptrs[ids[1]].y);
        if (pinch0 > 0) { orbit.distT = clamp(orbit.distT * (pinch0 / Math.max(dist, 1)), 3.0, 9.6); }
        pinch0 = dist;
        return;
      }
      if (Math.abs(dx) >= Math.abs(dy)) {
        orbit.az -= dx * 0.0075;
        if (e.cancelable) e.preventDefault();
      } else {
        orbit.pol = clamp(orbit.pol + dy * 0.0045, 0.05, 1.15);
      }
      lastX = e.clientX; lastY = e.clientY;
    });
    function up(e) {
      delete ptrs[e.pointerId];
      if (ptCount() < 2) pinch0 = 0;
      if (ptCount() === 0) el.view.classList.remove('is-drag');
    }
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      orbit.distT = clamp(orbit.distT * (e.deltaY > 0 ? 1.09 : 0.92), 3.0, 9.6);
    }, { passive: false });

    setCropNow(state.crop);
    resize();
    requestAnimationFrame(frame);

    return {
      setCrop: function (i) { setCropNow(i); },
      setT: function () { },
      water: function () {
        for (var k = 0; k < N; k++) {
          dpos[k * 3] = (Math.random() - 0.5) * 2.5;
          dpos[k * 3 + 1] = 1.15 + Math.random() * 1.7;
          dpos[k * 3 + 2] = (Math.random() - 0.5) * 1.5;
          dvel[k] = 1.5 + Math.random() * 1.2;
        }
        dgeo.attributes.position.needsUpdate = true;
        dropsOn = true;
        seedSparkles(1.1, 0.05);
        smat.opacity = 0.85;
      },
      sun: function () { seedSparkles(1.25, 0.15); smat.opacity = 0.95; },
      reset: function () { orbit.az = 0.62; orbit.pol = 0.22; fitCamera(); }
    };
  }

  /* ---------------------------------------------------------------- boot */
  chipsFor('all');
  engine = createEngine();
  setCrop(0, true);
  render();
})();
