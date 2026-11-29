/* ============================================================
   K-Food 3D Crop Growth Garden — v2 (Danbi Lab)
   40 Korean crops, seed to harvest, built from plant morphology:
   curved leaf blades with procedural vein textures, compound
   leaves, folded allium straps, wrapping napa hearts, vine
   fruit, branches, and cutaway soil for root crops.
   ============================================================ */
(function () {
  'use strict';

  var PI = Math.PI, TAU = PI * 2, GOLD = PI * (3 - Math.sqrt(5)); /* 137.5° */
  var host = document.getElementById('grow3d-root');
  if (!host) return;

  var LANG = host.getAttribute('data-lang') === 'en' ? 'en' : 'ko';
  var PDF_BASE = host.getAttribute('data-pdf-base') || '';
  var T = window.THREE;

  /* ------------------------------------------------------------- utils */
  function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
  function ease(x) { return x * x * (3 - 2 * x); }
  function gr(t, a, b) { if (b <= a) return t >= b ? 1 : 0; return ease(clamp((t - a) / (b - a), 0, 1)); }
  function lerp(a, b, k) { return a + (b - a) * k; }
  function sstep(e0, e1, x) { var k = clamp((x - e0) / (e1 - e0), 0, 1); return k * k * (3 - 2 * k); }
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function pick(a, b, k) { return k > 0.5 ? b : a; }

  var CUTS = [0, 0.20, 0.42, 0.66, 0.86];
  function stageOf(t) { var i = 0; for (var k = 0; k < CUTS.length; k++) if (t >= CUTS[k]) i = k; return i; }
  function nextCut(t) { for (var k = 0; k < CUTS.length; k++) if (CUTS[k] > t + 0.004) return CUTS[k]; return 1; }

  function shade(hex, k) {
    var c = new T.Color(hex);
    if (k >= 0) c.lerp(new T.Color(0xffffff), k); else c.lerp(new T.Color(0x000000), -k);
    return '#' + c.getHexString();
  }

  /* --------------------------------------------------------- textures */
  var TEX = {};
  function cv2(w, h) { var c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
  function tex(c, rep) {
    var t = new T.CanvasTexture(c);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    if (rep) t.repeat.set(rep[0], rep[1]);
    if (T.sRGBEncoding !== undefined) t.encoding = T.sRGBEncoding;
    t.anisotropy = 4;
    t.needsUpdate = true;
    return t;
  }

  /* A leaf map: base→tip gradient, soft mottling, a midrib and lateral
     veins. s runs base(0)→tip(1); the image is drawn base at the bottom. */
  function leafTexture(key, o) {
    if (TEX[key]) return TEX[key];
    var W = o.w || 176, H = o.h || 352;
    var c = cv2(W, H), x = c.getContext('2d');
    var R = rng(o.seed || 7);
    var g = x.createLinearGradient(0, H, 0, 0);
    g.addColorStop(0, o.base); g.addColorStop(0.35, o.mid || o.base); g.addColorStop(1, o.tip || o.mid || o.base);
    x.fillStyle = g; x.fillRect(0, 0, W, H);

    /* soft blotches — uneven green, not camouflage */
    var i, a, rr, px, py;
    for (i = 0; i < 34; i++) {
      px = R() * W; py = R() * H; rr = 8 + R() * 34;
      a = 0.010 + R() * 0.024;
      x.fillStyle = (R() > 0.5 ? 'rgba(255,255,225,' : 'rgba(22,52,20,') + a.toFixed(3) + ')';
      x.beginPath(); x.ellipse(px, py, rr, rr * (0.5 + R() * 0.9), R() * PI, 0, TAU); x.fill();
    }
    /* sheen along the midrib */
    var sh = x.createLinearGradient(W * 0.22, 0, W * 0.78, 0);
    sh.addColorStop(0, 'rgba(255,255,238,0)');
    sh.addColorStop(0.5, 'rgba(255,255,232,' + (o.sheen == null ? 0.045 : o.sheen) + ')');
    sh.addColorStop(1, 'rgba(255,255,238,0)');
    x.fillStyle = sh; x.fillRect(0, 0, W, H);

    /* lateral veins */
    var n = o.veinN == null ? 9 : o.veinN;
    var cx = W / 2, vc = o.vein || 'rgba(232,244,214,0.30)';
    x.lineCap = 'round';
    for (i = 0; i < n; i++) {
      var s0 = 0.05 + (i / n) * 0.90;
      var y0 = H * (1 - s0);
      var len = W * (0.32 + 0.18 * Math.sin(PI * s0));
      var lift = H * (0.10 + 0.14 * (1 - s0));
      [1, -1].forEach(function (sgn) {
        x.beginPath();
        x.moveTo(cx, y0);
        x.quadraticCurveTo(cx + sgn * len * 0.55, y0 - lift * 0.28, cx + sgn * len, y0 - lift);
        x.strokeStyle = vc; x.lineWidth = (o.veinW || 1.1) * (1 - 0.45 * s0); x.stroke();
        x.beginPath();
        x.moveTo(cx + sgn * len * 0.45, y0 - lift * 0.28);
        x.quadraticCurveTo(cx + sgn * len * 0.72, y0 - lift * 0.72, cx + sgn * len * 0.92, y0 - lift * 1.02);
        x.lineWidth = 0.6; x.stroke();
      });
    }
    /* midrib — white in cabbage, red in chard, pale in lettuce */
    if (o.rib) {
      var ribW = o.ribW == null ? 0.055 : o.ribW;
      var fade = o.ribFade == null ? 0.62 : o.ribFade;
      var rg = x.createLinearGradient(0, H, 0, H * (1 - fade));
      rg.addColorStop(0, o.rib); rg.addColorStop(0.75, o.rib); rg.addColorStop(1, 'rgba(255,255,255,0)');
      x.fillStyle = rg;
      x.beginPath();
      x.moveTo(cx - W * ribW * 1.6, H);
      x.quadraticCurveTo(cx - W * ribW * 0.95, H * (1 - fade * 0.55), cx - W * 0.004, H * (1 - fade));
      x.lineTo(cx + W * 0.004, H * (1 - fade));
      x.quadraticCurveTo(cx + W * ribW * 0.95, H * (1 - fade * 0.55), cx + W * ribW * 1.6, H);
      x.closePath(); x.fill();
      x.strokeStyle = 'rgba(120,140,90,0.20)'; x.lineWidth = 1.3;
      x.beginPath(); x.moveTo(cx - W * ribW * 1.5, H * 0.99); x.quadraticCurveTo(cx - W * ribW, H * (1 - fade * 0.55), cx - 1, H * (1 - fade)); x.stroke();
      x.strokeStyle = 'rgba(255,255,255,0.32)';
      x.beginPath(); x.moveTo(cx + 1, H * 0.99); x.quadraticCurveTo(cx + W * ribW * 0.8, H * (1 - fade * 0.55), cx + 1, H * (1 - fade)); x.stroke();
    } else {
      x.strokeStyle = vc; x.lineWidth = 1.6;
      x.beginPath(); x.moveTo(cx, H); x.lineTo(cx, H * 0.05); x.stroke();
    }
    /* the base of a leaf sits in the plant's own shade */
    var bs = x.createLinearGradient(0, H, 0, H * 0.50);
    bs.addColorStop(0, 'rgba(22,40,14,0.46)'); bs.addColorStop(0.55, 'rgba(22,40,14,0.16)'); bs.addColorStop(1, 'rgba(22,40,14,0)');
    x.fillStyle = bs; x.fillRect(0, H * 0.50, W, H * 0.50);
    /* darker rim: thicker tissue at the margin */
    var rim = x.createLinearGradient(0, 0, W, 0);
    rim.addColorStop(0, 'rgba(26,52,24,0.18)'); rim.addColorStop(0.07, 'rgba(26,52,24,0)');
    rim.addColorStop(0.93, 'rgba(26,52,24,0)'); rim.addColorStop(1, 'rgba(26,52,24,0.18)');
    x.fillStyle = rim; x.fillRect(0, 0, W, H);
    TEX[key] = tex(c);
    return TEX[key];
  }

  /* wood: honey boards with grain and seams */
  function woodTexture() {
    if (TEX.wood) return TEX.wood;
    var W = 512, H = 512, c = cv2(W, H), x = c.getContext('2d'), R = rng(31);
    var i, k;
    var g = x.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#c69a68'); g.addColorStop(0.5, '#bb8d5c'); g.addColorStop(1, '#c99e6d');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    /* boards running horizontally */
    for (var b = 0; b < 4; b++) {
      var y0 = b * H / 4;
      x.fillStyle = b % 2 ? 'rgba(255,236,200,0.05)' : 'rgba(90,58,30,0.05)';
      x.fillRect(0, y0, W, H / 4);
      x.fillStyle = 'rgba(92,60,32,0.30)';
      x.fillRect(0, y0, W, 2.5);
      x.fillStyle = 'rgba(255,238,206,0.16)';
      x.fillRect(0, y0 + 3, W, 1.2);
    }
    for (i = 0; i < 150; i++) {
      var gx = R() * W, gy = R() * H, len = 90 + R() * 300;
      x.beginPath();
      x.moveTo(gx, gy);
      x.bezierCurveTo(gx + 10, gy + len * 0.3, gx - 9, gy + len * 0.7, gx + 3, gy + len);
      x.strokeStyle = 'rgba(' + (112 + R() * 30 | 0) + ',' + (74 + R() * 22 | 0) + ',' + (44 + R() * 18 | 0) + ',' + (0.05 + R() * 0.13).toFixed(2) + ')';
      x.lineWidth = 0.6 + R() * 1.6; x.stroke();
    }
    for (i = 0; i < 4; i++) {
      var kx = R() * W, ky = R() * H;
      for (k = 0; k < 6; k++) {
        x.beginPath(); x.ellipse(kx, ky, 3 + k * 2.4, 2 + k * 1.6, 0.2, 0, TAU);
        x.strokeStyle = 'rgba(96,64,36,0.14)'; x.lineWidth = 0.9; x.stroke();
      }
    }
    TEX.wood = tex(c, [1, 1]);
    return TEX.wood;
  }

  /* damp soil */
  function soilTexture(dark) {
    var key = dark ? 'soil2' : 'soil';
    if (TEX[key]) return TEX[key];
    var W = 256, H = 256, c = cv2(W, H), x = c.getContext('2d'), R = rng(dark ? 77 : 43);
    x.fillStyle = dark ? '#3d2917' : '#553a25'; x.fillRect(0, 0, W, H);
    var i;
    for (i = 0; i < 820; i++) {
      var px = R() * W, py = R() * H, rr = 0.6 + R() * 3.2;
      var t = R();
      x.fillStyle = t > 0.62 ? 'rgba(132,100,66,' + (0.22 + R() * 0.40).toFixed(2) + ')'
        : (t > 0.3 ? 'rgba(30,19,10,' + (0.28 + R() * 0.36).toFixed(2) + ')' : 'rgba(92,68,46,0.5)');
      x.beginPath(); x.arc(px, py, rr, 0, TAU); x.fill();
    }
    for (i = 0; i < 24; i++) {
      var sx = R() * W, sy = R() * H, sr = 1.6 + R() * 4;
      x.fillStyle = 'rgba(' + (152 + R() * 40 | 0) + ',' + (142 + R() * 35 | 0) + ',' + (122 + R() * 30 | 0) + ',0.5)';
      x.beginPath(); x.ellipse(sx, sy, sr, sr * 0.75, R() * PI, 0, TAU); x.fill();
    }
    TEX[key] = tex(c, [1, 1]);
    return TEX[key];
  }

  /* ------------------------------------------------------- materials */
  var MATS = {};
  function smat(color, o) {
    o = o || {};
    var key = color + '|' + (o.rough || '') + '|' + (o.map ? o.map.uuid : '') + '|' + (o.side || '') + '|' +
      (o.metal || '') + '|' + (o.flat ? 1 : 0) + '|' + (o.emiss || '') + '|' + (o.opacity || '');
    if (MATS[key]) return MATS[key];
    var p = {
      color: color, roughness: o.rough == null ? 0.86 : o.rough, metalness: o.metal || 0,
      side: o.side || T.FrontSide, flatShading: !!o.flat,
      envMapIntensity: o.env == null ? 0.40 : o.env
    };
    if (o.map) p.map = o.map;
    if (o.emiss) { p.emissive = new T.Color(o.emiss); p.emissiveIntensity = o.emissI == null ? 0.35 : o.emissI; }
    if (o.transparent) { p.transparent = true; p.opacity = o.opacity == null ? 1 : o.opacity; }
    MATS[key] = new T.MeshStandardMaterial(p);
    return MATS[key];
  }

  /* three leaf tints per species: shade variation across a plant */
  var LEAFSET = {};
  function leafSet(map, rough) {
    var k = map ? map.uuid : 'flat';
    if (LEAFSET[k]) return LEAFSET[k];
    var r = rough == null ? 0.62 : rough;
    var base = { map: map, roughness: 1.0, side: T.DoubleSide, envMapIntensity: 0.05 };
    LEAFSET[k] = [
      new T.MeshStandardMaterial(Object.assign({ color: '#f3f6ea' }, base)),
      new T.MeshStandardMaterial(Object.assign({ color: '#d8e2c8' }, base)),
      new T.MeshStandardMaterial(Object.assign({ color: '#e9efdc' }, base))
    ];
    return LEAFSET[k];
  }
  function leafMat(color, map, rough) { return smat(color, { map: map, rough: rough == null ? 0.66 : rough, side: T.DoubleSide }); }

  /* -------------------------------------------------------- geometry */
  var GEOS = {};
  function gcache(key, make) { if (!GEOS[key]) GEOS[key] = make(); return GEOS[key]; }
  function ellip(r, sx, sy, sz, ws, hs) {
    ws = ws || 20; hs = hs || 14;
    var key = 'E|' + r + '|' + sx + '|' + sy + '|' + sz + '|' + ws + '|' + hs;
    return gcache(key, function () {
      var g = new T.SphereGeometry(r, ws, hs);
      g.scale(sx || 1, sy || 1, sz || 1);
      return g;
    });
  }
  function sph(r, mat, sx, sy, sz, ws, hs) { return new T.Mesh(ellip(r, sx, sy, sz, ws, hs), mat); }

  /* Tube along a polyline, tapered, with parallel-transported frames. */
  function tubeGeo(pts, r0, r1, radial, taperPow) {
    radial = radial || 6;
    var N = pts.length - 1, i, j;
    var pos = [], uvs = [], idx = [];
    var prevN = null, up = new T.Vector3(0, 1, 0);
    var tan = new T.Vector3(), nrm = new T.Vector3(), bin = new T.Vector3();
    for (i = 0; i <= N; i++) {
      var p = pts[i];
      var a = pts[Math.max(0, i - 1)], b = pts[Math.min(N, i + 1)];
      tan.copy(b).sub(a).normalize();
      if (!prevN) {
        var ref = Math.abs(tan.y) > 0.94 ? new T.Vector3(1, 0, 0) : up;
        nrm.crossVectors(ref, tan).normalize();
      } else {
        nrm.copy(prevN).sub(tan.clone().multiplyScalar(prevN.dot(tan))).normalize();
      }
      prevN = nrm.clone();
      bin.crossVectors(tan, nrm).normalize();
      var k = i / N;
      var r = lerp(r0, r1, Math.pow(k, taperPow == null ? 1 : taperPow));
      for (j = 0; j <= radial; j++) {
        var th = j / radial * TAU;
        var cx = Math.cos(th) * r, cy = Math.sin(th) * r;
        pos.push(p.x + nrm.x * cx + bin.x * cy, p.y + nrm.y * cx + bin.y * cy, p.z + nrm.z * cx + bin.z * cy);
        uvs.push(j / radial, k);
      }
    }
    for (i = 0; i < N; i++) {
      for (j = 0; j < radial; j++) {
        var i0 = i * (radial + 1) + j, i1 = i0 + 1, i2 = i0 + radial + 1, i3 = i2 + 1;
        idx.push(i0, i2, i1, i1, i2, i3);
      }
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  /* Merge transformed geometries into one — one draw call per compound leaf. */
  function mergeGeos(items) {
    var pos = [], nor = [], uvs = [], idx = [], off = 0, i, k;
    for (var q = 0; q < items.length; q++) {
      var it = items[q];
      var g = it.g.clone();
      if (it.m) g.applyMatrix4(it.m);
      var p = g.attributes.position, n = g.attributes.normal, u = g.attributes.uv;
      for (i = 0; i < p.count; i++) {
        pos.push(p.getX(i), p.getY(i), p.getZ(i));
        nor.push(n.getX(i), n.getY(i), n.getZ(i));
        uvs.push(u ? u.getX(i) : 0, u ? u.getY(i) : 0);
      }
      if (g.index) { for (k = 0; k < g.index.count; k++) idx.push(g.index.getX(k) + off); }
      else { for (k = 0; k < p.count; k++) idx.push(k + off); }
      off += p.count;
      g.dispose();
    }
    var out = new T.BufferGeometry();
    out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    out.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
    out.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    out.setIndex(idx);
    return out;
  }

  /* polyline that leans out by `lean` and bends further by `bend` at the tip */
  function spine(o) {
    var n = o.steps || 12, pts = [], p = new T.Vector3(o.x || 0, o.y || 0, o.z || 0);
    var lean = o.lean == null ? 0 : o.lean;
    var bend = o.bend == null ? 0 : o.bend;
    var dir = o.az == null ? 0 : o.az;
    var horiz = new T.Vector3(Math.sin(dir), 0, Math.cos(dir));
    for (var i = 0; i <= n; i++) {
      pts.push(p.clone());
      var k = i / n;
      var ang = lean + bend * k * k;
      var step = (o.len || 1) / n;
      var d = new T.Vector3(horiz.x * Math.sin(ang), Math.cos(ang), horiz.z * Math.sin(ang));
      p.add(d.multiplyScalar(step));
    }
    return pts;
  }

  /* ------------------------------------------------------ leaf blade */
  var SHAPES = {
    spoon: function (s) { return 0.52 * Math.pow(Math.sin(PI * Math.pow(s, 0.50)), 0.40) * (1 - 0.08 * s); },
    round: function (s) { return 0.56 * Math.pow(Math.sin(PI * Math.pow(s, 0.45)), 0.38) * (1 - 0.05 * s); },
    ovate: function (s) { return 0.42 * Math.pow(Math.sin(PI * Math.pow(s, 0.52)), 0.50); },
    lance: function (s) { return 0.26 * Math.pow(Math.sin(PI * Math.pow(s, 0.85)), 0.62); },
    cordate: function (s) { return 0.58 * Math.pow(Math.sin(PI * Math.pow(s, 0.38)), 0.32) * (1 - 0.22 * s); },
    strap: function (s) { return 0.10 * Math.pow(Math.sin(PI * Math.pow(s, 1.25)), 0.55) * (1 - 0.2 * s); },
    pinna: function (s) { return 0.22 * Math.pow(Math.sin(PI * Math.pow(s, 0.55)), 0.52); },
    heart: function (s) { return 0.62 * Math.pow(Math.sin(PI * Math.pow(s, 0.34)), 0.30) * (1 - 0.30 * s); }
  };

  /* s along the blade, v across it. Curvature comes from four terms:
     cup (spoon), fold (keel), droop (margin sagging at the tip) and
     und (the wave that runs down the edge). */
  function leafGeo(o) {
    var nu = o.nu || 24, nv = o.nv || 20;
    var shape = typeof o.shape === 'function' ? o.shape : SHAPES[o.shape || 'ovate'];
    var key = 'LF2|' + [o.shapeName || (typeof o.shape === 'string' ? o.shape : 'fn'), o.len, o.asp, o.cup, o.fold, o.droop, o.und,
      o.wave, o.waveF, o.rib, o.arch, o.twist, o.sCurve, nu, nv].join('|');
    return gcache(key, function () {
      var pos = [], uvs = [], idx = [], i, j;
      var sArr = [], hwArr = [], zspArr = [];
      for (i = 0; i <= nu; i++) {
        var s = i / nu;
        sArr.push(s);
        var hw = shape(s) * (o.asp || 1);
        if (o.wave) {
          var env = sstep(0.03, 0.30, s) * (1 - sstep(0.86, 1, s) * 0.6);
          hw *= 1 + o.wave * Math.sin(TAU * (o.waveF || 3) * s + (o.phase || 0.6)) * env;
        }
        hw = Math.max(hw, 0.0035);
        hwArr.push(hw);
        var zsp = -(o.arch || 0) * Math.pow(s, 1.55);
        if (o.sCurve) zsp += o.sCurve * Math.sin(PI * s) * 0.5;
        zspArr.push(zsp);
      }
      for (i = 0; i <= nu; i++) {
        var s2 = sArr[i], hw2 = hwArr[i], zsp2 = zspArr[i];
        var tw = (o.twist || 0) * s2;
        var ct = Math.cos(tw), st = Math.sin(tw);
        for (j = 0; j <= nv; j++) {
          var v = j / nv * 2 - 1;
          var av = Math.abs(v);
          var x = hw2 * v;
          var z = -(o.cup || 0) * hw2 * Math.pow(v * v, 0.85) * 1.30;
          z -= (o.fold || 0) * hw2 * Math.pow(av, 1.30) * 1.05;
          z += (o.droop || 0) * hw2 * Math.pow(av, 3.4) * s2;
          z += (o.und || 0) * hw2 * av * av * Math.sin(TAU * (o.undF || 2.2) * s2 + 2.0 * v);
          if (o.rib) z += o.rib * hw2 * 1.6 * (1 - Math.min(1, av * 3.0)) * (1 - s2 * 0.25);
          var xx = x * ct - z * st, zz = x * st + z * ct;
          pos.push(xx * o.len, s2 * o.len, (zz + zsp2) * o.len);
          uvs.push((v + 1) / 2, s2);
        }
      }
      for (i = 0; i < nu; i++) {
        for (j = 0; j < nv; j++) {
          var a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1;
          idx.push(a, c, b, b, c, d);
        }
      }
      var g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    });
  }

  /* ------------------------------------------------------ leaf object */
  function addLeaf(parent, o) {
    var az = o.az || 0;
    var tilt = o.tilt == null ? 0.7 : o.tilt;
    var tilt0 = o.tilt0 == null ? tilt * 0.35 : o.tilt0;
    var dist = o.dist || 0;
    var pv = new T.Group();
    pv.position.set(Math.cos(az) * dist, o.y || 0, Math.sin(az) * dist);
    pv.rotation.y = PI / 2 - az;
    if (o.roll) pv.rotation.z = o.roll;
    parent.add(pv);
    var holder = new T.Group();
    pv.add(holder);

    var pet = o.petiole || 0, petMesh = null;
    if (pet > 0.001) {
      var pp = spine({ len: pet, lean: tilt * 0.98, bend: 0.10, steps: 5 });
      var petMat = o.map
        ? new T.MeshStandardMaterial({ map: o.map, color: o.pcolor || '#c2d69a', roughness: 0.85 })
        : smat(o.pcolor || o.color || '#5d8f45', { rough: 0.9 });
      petMesh = new T.Mesh(tubeGeo(pp, (o.pw || 0.012) * 1.05, (o.pw || 0.012) * 0.80, 6), petMat);
      holder.add(petMesh);
    }
    var bHold = new T.Group();
    bHold.position.y = pet;
    bHold.rotation.x = tilt;
    holder.add(bHold);

    var geo = leafGeo({
      shape: o.shape, asp: o.asp, len: o.len, cup: o.cup, fold: o.fold, droop: o.droop,
      und: o.und, undF: o.undF, wave: o.wave, waveF: o.waveF, rib: o.rib, arch: o.arch,
      twist: o.twist, sCurve: o.sCurve, nu: o.nu, nv: o.nv
    });
    var mats = o.map ? leafSet(o.map, o.rough) : null;
    var mat = mats ? mats[o.tint == null ? 0 : (o.tint % 3)] : leafMat(o.matColor || '#ffffff', null, o.rough);
    var blade = new T.Mesh(geo, mat);
    bHold.add(blade);

    /* a real midrib down the blade */
    var ribMesh = null;
    if (o.ribTube && o.len > 0.30) {
      var pts = [], steps = 6;
      for (var q = 0; q <= steps; q++) {
        var s = q / steps;
        var zsp = -(o.arch || 0) * Math.pow(s, 1.55) + (o.sCurve ? o.sCurve * Math.sin(PI * s) * 0.5 : 0);
        pts.push(new T.Vector3(0, s * o.len, zsp * o.len + 0.004));
      }
      ribMesh = new T.Mesh(tubeGeo(pts, Math.max(0.003, o.len * 0.006), Math.max(0.0008, o.len * 0.002), 5),
        smat(o.ribColor || '#b3ca8c', { rough: 0.92 }));
      bHold.add(ribMesh);
    }

    var e = {
      pv: pv, holder: holder, bHold: bHold, blade: blade, petMesh: petMesh, rib: ribMesh,
      pet: pet, tilt: tilt, tilt0: tilt0, len: o.len,
      a: o.a == null ? 0 : o.a, b: o.b == null ? 1 : o.b,
      sag: o.sag == null ? 0 : o.sag, sxA: o.sxA == null ? 1 : o.sxA
    };
    e.set = function (k) {
      var on = k > 0.004;
      pv.visible = on;
      if (!on) return;
      var open = sstep(0.10, 1, k);
      holder.rotation.x = lerp(tilt0, tilt, open) - e.sag * (1 - open);
      if (petMesh) {
        var ps = 0.35 + 0.65 * k;
        petMesh.scale.set(ps, k, ps);
      }
      var gs = 0.30 + 0.70 * k;
      blade.scale.set(gs * e.sxA, gs, gs * (0.72 + 0.28 * open));
      bHold.position.y = pet * (0.55 + 0.45 * k);
      if (ribMesh) { ribMesh.visible = true; ribMesh.scale.set(gs, gs, gs); }
    };
    return e;
  }
  function showLeaves(list, t) { for (var i = 0; i < list.length; i++) list[i].set(gr(t, list[i].a, list[i].b)); }

  /* --------------------------------------------------------- compound */
  /* A rachis with paired leaflets — carrot, coriander, naengi, gosari. */
  function addCompound(parent, o) {
    var az = o.az || 0, tilt = o.tilt == null ? 0.6 : o.tilt;
    var pv = new T.Group();
    pv.position.set(Math.cos(az) * (o.dist || 0), o.y || 0, Math.sin(az) * (o.dist || 0));
    pv.rotation.y = PI / 2 - az;
    parent.add(pv);
    var holder = new T.Group();
    holder.rotation.x = tilt;
    pv.add(holder);

    var pet = o.petiole || 0.05, len = o.len || 0.4;
    var pts = [], n = 8;
    for (var i = 0; i <= n; i++) {
      var k = i / n;
      pts.push(new T.Vector3(0, pet * k + len * k * 0.96, o.arch ? -o.arch * len * k * k : 0));
    }
    var rachis = new T.Mesh(tubeGeo(pts, o.pw || 0.008, (o.pw || 0.008) * 0.35, 4),
      smat(o.stemColor || '#6f9a4a', { rough: 0.8 }));
    holder.add(rachis);

    var pairs = o.pairs || 3, leafA = o.leafA == null ? 0.16 : o.leafA;
    var mat = o.map ? leafSet(o.map, o.rough)[0] : leafMat('#ffffff', null, o.rough);
    var sub = o.sub || 0;
    var geo = leafGeo({
      shape: o.leafShape || 'pinna', len: leafA, asp: o.leafAsp || 1, cup: 0.26, fold: 0.12,
      droop: 0.05, und: 0.06, arch: 0.30, twist: 0.06, wave: 0.06, waveF: 2, rib: 0.02, nu: 10, nv: 6
    });
    var parts = [], m4 = new T.Matrix4(), q4 = new T.Quaternion(), e3 = new T.Euler(), v3 = new T.Vector3();
    function put(x, y, z, ry, rx, sc) {
      e3.set(rx, ry, 0, 'YXZ');
      q4.setFromEuler(e3);
      v3.set(sc, sc, sc);
      m4.compose(new T.Vector3(x, y, z), q4, v3);
      parts.push({ g: geo, m: m4.clone() });
    }
    for (var p = 0; p < pairs; p++) {
      var t = (p + 1) / (pairs + 0.9);
      var y = pet + len * 0.96 * t;
      var zz = o.arch ? -o.arch * len * t * t : 0;
      var sc = (o.leafScale || 1) * (0.55 + 0.45 * Math.sin(PI * Math.min(1, t * 1.15)));
      [1, -1].forEach(function (sgn) {
        var base = sgn * (o.angle || 1.0);
        if (sub) {
          for (var sb = -1; sb <= 1; sb++) {
            put(0, y, zz, base + sb * 0.40, -(o.lift || 0.25) - Math.abs(sb) * 0.10,
              sc * (1 - 0.16 * Math.abs(sb)));
          }
        } else {
          put(0, y, zz, base, -(o.lift || 0.25), sc);
        }
      });
    }
    var yT = pet + len, zT = o.arch ? -o.arch * len : 0;
    if (sub) {
      for (var st = -1; st <= 1; st++) {
        put(0, yT, zT, st * 0.40, -(o.lift || 0.25) * 0.6, 1 - 0.12 * Math.abs(st));
      }
    } else {
      put(0, yT, zT, 0, 0, 1.05);
    }
    var blades = new T.Mesh(mergeGeos(parts), mat);
    holder.add(blades);

    var e = { pv: pv, holder: holder, rachis: rachis, blades: blades, tilt: tilt,
      a: o.a == null ? 0 : o.a, b: o.b == null ? 1 : o.b };
    e.set = function (k) {
      var on = k > 0.004;
      pv.visible = on;
      if (!on) return;
      var open = sstep(0.1, 1, k);
      holder.rotation.x = lerp(tilt * 0.32, tilt, open);
      rachis.scale.set(0.5 + 0.5 * k, 0.25 + 0.75 * k, 0.5 + 0.5 * k);
      blades.scale.setScalar(0.2 + 0.8 * k);
    };
    return e;
  }

  /* ------------------------------------------------------------- map */
  var SPE = {};
  function speciesLeaf(id, o) {
    var key = 'L' + id + LANG;
    if (!SPE[key]) SPE[key] = leafTexture(key, o);
    return SPE[key];
  }

  /* Grass / allium strap: a folded blade that rises then arches over. */
  function strapGeo(o) {
    var nu = o.nu || 18, nv = o.nv || 6;
    var len = o.len || 1, w = o.width || 0.05, fold = o.fold == null ? 0.5 : o.fold;
    var lean = o.lean || 0.1, bend = o.bend || 1.2, steps = nu;
    var pos = [], uvs = [], idx = [], i, j;
    var pts = [], p = new T.Vector3(0, 0, 0);
    var dirV = new T.Vector3(Math.sin(o.az || 0), 0, Math.cos(o.az || 0));
    for (i = 0; i <= steps; i++) {
      pts.push(p.clone());
      var k = i / steps;
      var ang = lean + bend * Math.pow(k, o.bendPow || 2.4);
      var d = dirV.clone().multiplyScalar(Math.sin(ang));
      d.y = Math.cos(ang);
      p.add(d.multiplyScalar(len / steps));
    }
    for (i = 0; i <= nu; i++) {
      var s = i / nu;
      var P = pts[i];
      var t = pts[Math.min(nu, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize();
      var side = new T.Vector3(t.z, 0, -t.x).normalize();
      if (side.length() < 0.001) side.set(1, 0, 0);
      var upv = new T.Vector3().crossVectors(side, t).normalize();
      if (upv.y < 0) upv.negate();
      var wid = w * (0.5 + 0.5 * Math.pow(Math.sin(PI * Math.min(1, s * 0.96 + 0.04)), o.taperPow || 0.32)) * (1 - 0.5 * Math.pow(s, 3));
      for (j = 0; j <= nv; j++) {
        var v = j / nv * 2 - 1;
        var off = side.clone().multiplyScalar(wid * v);
        off.add(upv.clone().multiplyScalar(fold * wid * Math.abs(v) * Math.abs(v)));
        pos.push(P.x + off.x, P.y + off.y, P.z + off.z);
        uvs.push((v + 1) / 2, s);
      }
    }
    for (i = 0; i < nu; i++) {
      for (j = 0; j < nv; j++) {
        var a = i * (nv + 1) + j, b = a + 1, c = a + nv + 1, d = c + 1;
        idx.push(a, c, b, b, c, d);
      }
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }
  /* ============================================================ PLANTER */
  var PLATE_CACHE = {};
  function plateTexture(text) {
    var key = LANG + text;
    if (PLATE_CACHE[key]) return PLATE_CACHE[key];
    var W = 384, H = 168, c = cv2(W, H), x = c.getContext('2d');
    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#fdfaf0'); g.addColorStop(1, '#f1e8d2');
    x.fillStyle = g;
    var r = 14;
    x.beginPath();
    x.moveTo(r, 0); x.lineTo(W - r, 0); x.quadraticCurveTo(W, 0, W, r);
    x.lineTo(W, H - r); x.quadraticCurveTo(W, H, W - r, H); x.lineTo(r, H);
    x.quadraticCurveTo(0, H, 0, H - r); x.lineTo(0, r); x.quadraticCurveTo(0, 0, r, 0);
    x.closePath(); x.fill();
    x.strokeStyle = 'rgba(20,83,45,0.9)'; x.lineWidth = 5; x.stroke();
    var R = rng(12);
    for (var i = 0; i < 200; i++) {
      x.fillStyle = 'rgba(120,96,60,' + (0.02 + R() * 0.04).toFixed(3) + ')';
      x.fillRect(R() * W, R() * H, 1 + R() * 2, 1 + R() * 1.5);
    }
    x.fillStyle = '#14532d'; x.textAlign = 'center'; x.textBaseline = 'middle';
    var fs = 74;
    x.font = '800 ' + fs + 'px -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';
    while (x.measureText(text).width > W - 50 && fs > 24) {
      fs -= 3;
      x.font = '800 ' + fs + 'px -apple-system, "Apple SD Gothic Neo", "Malgun Gothic", "Noto Sans KR", sans-serif';
    }
    x.fillText(text, W / 2, H / 2 + 3);
    var t = new T.CanvasTexture(c);
    if (T.sRGBEncoding !== undefined) t.encoding = T.sRGBEncoding;
    t.anisotropy = 4;
    PLATE_CACHE[key] = t;
    return t;
  }

  function addPlate(parent, text, x0, z0) {
    var g = new T.Group();
    var stake = new T.Mesh(tubeGeo([
      new T.Vector3(0, 0, 0), new T.Vector3(0.008, 0.11, 0.0), new T.Vector3(0.012, 0.21, -0.004)
    ], 0.013, 0.010, 5), smat('#c9a97a', { rough: 0.8 }));
    g.add(stake);
    var card = new T.Mesh(new T.PlaneGeometry(0.26, 0.114),
      new T.MeshStandardMaterial({ map: plateTexture(text), color: '#e6dbc0', roughness: 0.95, side: T.DoubleSide }));
    card.position.set(0.010, 0.200, 0.006);
    card.rotation.set(-0.08, 0.26, -0.02);
    g.add(card);
    var back = new T.Mesh(new T.BoxGeometry(0.33, 0.145, 0.012), smat('#e6dcc2', { rough: 0.92 }));
    back.position.set(0.010, 0.200, -0.004);
    back.rotation.set(-0.08, 0.26, -0.02);
    g.add(back);
    g.position.set(x0 == null ? -0.52 : x0, 0.012, z0 == null ? 0.34 : z0);
    parent.add(g);
    return g;
  }

  function radialTex(inner, outer) {
    var c = cv2(128, 128), x = c.getContext('2d');
    var g = x.createRadialGradient(64, 64, 2, 64, 64, 62);
    g.addColorStop(0, inner); g.addColorStop(1, outer);
    x.fillStyle = g; x.beginPath(); x.arc(64, 64, 62, 0, TAU); x.fill();
    var t = new T.CanvasTexture(c);
    if (T.sRGBEncoding !== undefined) t.encoding = T.sRGBEncoding;
    return t;
  }

  /* a soil cross-section: strata, stones, the odd root hair */
  function sectionTexture() {
    if (TEX.section) return TEX.section;
    var W = 384, H = 200, c = cv2(W, H), x = c.getContext('2d'), R = rng(515);
    var g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#6a4c30'); g.addColorStop(0.45, '#5a3e26'); g.addColorStop(1, '#452e1c');
    x.fillStyle = g; x.fillRect(0, 0, W, H);
    /* soft horizontal strata */
    var i;
    for (i = 0; i < 16; i++) {
      var y0 = R() * H;
      x.beginPath();
      x.moveTo(0, y0);
      x.bezierCurveTo(W * 0.3, y0 + (R() - 0.5) * 16, W * 0.7, y0 + (R() - 0.5) * 16, W, y0 + (R() - 0.5) * 10);
      x.strokeStyle = 'rgba(' + (R() > 0.5 ? '98,72,46' : '30,20,12') + ',' + (0.12 + R() * 0.18).toFixed(2) + ')';
      x.lineWidth = 2 + R() * 7; x.stroke();
    }
    for (i = 0; i < 700; i++) {
      x.fillStyle = 'rgba(' + (R() > 0.5 ? '120,90,60' : '26,17,10') + ',' + (0.15 + R() * 0.4).toFixed(2) + ')';
      var rr = 0.6 + R() * 2.6;
      x.beginPath(); x.arc(R() * W, R() * H, rr, 0, TAU); x.fill();
    }
    for (i = 0; i < 16; i++) {
      var px = R() * W, py = R() * H, sr = 2 + R() * 5;
      x.fillStyle = 'rgba(' + (140 + R() * 50 | 0) + ',' + (128 + R() * 40 | 0) + ',' + (108 + R() * 30 | 0) + ',0.5)';
      x.beginPath(); x.ellipse(px, py, sr, sr * 0.7, R() * PI, 0, TAU); x.fill();
    }
    /* fibrous roots */
    for (i = 0; i < 22; i++) {
      var sx = R() * W, sy = R() * H, len = 10 + R() * 40, a0 = R() * TAU;
      x.beginPath(); x.moveTo(sx, sy);
      x.quadraticCurveTo(sx + Math.cos(a0) * len * 0.5, sy + Math.sin(a0) * len * 0.5,
        sx + Math.cos(a0) * len, sy + Math.sin(a0) * len);
      x.strokeStyle = 'rgba(214,196,160,' + (0.12 + R() * 0.22).toFixed(2) + ')';
      x.lineWidth = 0.8 + R() * 1.2; x.stroke();
    }
    /* vignette so the slice reads as receding into the box */
    var vg = x.createRadialGradient(W / 2, H / 2, H * 0.15, W / 2, H / 2, W * 0.62);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(20,12,6,0.38)');
    x.fillStyle = vg; x.fillRect(0, 0, W, H);
    TEX.section = tex(c, [1, 1]);
    return TEX.section;
  }

  var PLANTER = { W: 1.42, D: 1.02, H: 0.36, TW: 0.052 };

  function buildPlanter(opts) {
    var g = new T.Group();
    var root = !!opts.root, water = !!opts.water;
    var W = root ? 1.36 : PLANTER.W, D = root ? 0.90 : PLANTER.D, H = PLANTER.H, TW = PLANTER.TW;
    var yBot = -H;
    var wood = woodTexture();
    var woodM = new T.MeshStandardMaterial({ map: wood, color: '#b58a5c', roughness: 0.58, metalness: 0.0, envMapIntensity: 0.22 });
    var woodTop = new T.MeshStandardMaterial({ map: wood, color: '#e8cda6', roughness: 0.62, envMapIntensity: 0.22 });
    var woodDark = smat('#6d4a2a', { rough: 0.85 });
    var mats = [woodM, woodTop];

    function plank(w, h, d, px, py, pz, mat) {
      var m = new T.Mesh(new T.BoxGeometry(w, h, d), mat || woodM);
      m.position.set(px, py, pz);
      g.add(m);
      return m;
    }
    var yMid = (0 + yBot) / 2;

    /* --- four walls --- */
    plank(TW, H, D, -W / 2 + TW / 2, yMid, 0);
    plank(TW, H, D, W / 2 - TW / 2, yMid, 0);
    plank(W, H, TW, 0, yMid, -D / 2 + TW / 2);

    /* --- front wall (solid, or a window for the cutaway) --- */
    var winW = 0.80, winTop = -0.002, winBot = -0.315;
    if (!root) {
      plank(W, H, TW, 0, yMid, D / 2 - TW / 2);
    } else {
      var zf = D / 2 - TW / 2;
      plank(W, (0 - winTop), TW, 0, winTop / 2, zf);                       /* above the window */
      plank(W, (winBot - yBot), TW, 0, (winBot + yBot) / 2, zf);           /* below */
      plank((W - winW) / 2, (winTop - winBot), TW, -(winW + (W - winW) / 2) / 2, (winTop + winBot) / 2, zf);
      plank((W - winW) / 2, (winTop - winBot), TW, (winW + (W - winW) / 2) / 2, (winTop + winBot) / 2, zf);
      /* frame around the opening */
      var fw = 0.028, fd = TW + 0.012;
      plank(winW + 0.10, fw, fd, 0, winTop + fw / 2, zf, woodTop);
      plank(winW + 0.10, fw, fd, 0, winBot - fw / 2, zf, woodTop);
      plank(fw, (winTop - winBot) + 0.06, fd, -winW / 2 - fw / 2, (winTop + winBot) / 2, zf, woodTop);
      plank(fw, (winTop - winBot) + 0.06, fd, winW / 2 + fw / 2, (winTop + winBot) / 2, zf, woodTop);
    }

    /* --- rim molding and base --- */
    function rim(w, d, px, pz) {
      var m = new T.Mesh(new T.BoxGeometry(w, 0.062, d), woodTop);
      m.position.set(px, 0.012, pz);
      g.add(m);
      return m;
    }
    rim(W + 0.07, 0.085, 0, -D / 2 + TW / 2);
    rim(W + 0.07, 0.085, 0, D / 2 - TW / 2);
    rim(0.085, D + 0.07, -W / 2 + TW / 2, 0);
    rim(0.085, D + 0.07, W / 2 - TW / 2, 0);
    /* light bevel line under the rim */
    var bev = new T.Mesh(new T.BoxGeometry(W - 0.02, 0.018, D - 0.02), smat('#b07f4e', { rough: 0.72 }));
    bev.position.set(0, -0.048, 0); g.add(bev);
    /* base plinth + feet */
    plank(W - 0.05, 0.055, D - 0.05, 0, yBot + 0.028, 0, woodDark);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) {
      var f = new T.Mesh(new T.BoxGeometry(0.10, 0.035, 0.10), woodDark);
      f.position.set(p[0] * (W / 2 - 0.10), yBot - 0.012, p[1] * (D / 2 - 0.10));
      g.add(f);
    });
    /* corner posts */
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(function (p) {
      var m = new T.Mesh(new T.BoxGeometry(TW * 1.16, H + 0.05, TW * 1.16), woodTop);
      m.position.set(p[0] * (W / 2 - TW * 0.52), yMid + 0.012, p[1] * (D / 2 - TW * 0.52));
      g.add(m);
    });

    /* --- soil --- */
    var soilTex = soilTexture(false), soilTexD = soilTexture(true);
    var soilM = new T.MeshStandardMaterial({ map: soilTex, color: '#ffffff', roughness: 0.99 });
    var soilM2 = new T.MeshStandardMaterial({ map: soilTexD, color: '#ffffff', roughness: 1.0 });
    mats.push(soilM, soilM2);
    var soilH = H - 0.06;
    var soilX = -D / 2 + TW;
    var zSection = root ? (D / 2 - TW - 0.004) : 0;
    var soilBack = -D / 2 + TW;
    var soilFrontZ = root ? zSection : (D / 2 - TW);
    var soilD = soilFrontZ - soilBack;
    var soilW = W - TW * 2.06;
    var soil = new T.Mesh(new T.BoxGeometry(soilW, soilH, soilD), soilM);
    soil.position.set(0, -0.012 - soilH / 2, (soilBack + soilFrontZ) / 2);
    g.add(soil);
    /* the thin surface layer that overhangs the cutaway recess */
    if (root) {
      if ((D / 2 - TW) - zSection > 0.02) {
        var lid = new T.Mesh(new T.BoxGeometry(soilW, 0.042, (D / 2 - TW) - zSection), soilM);
        lid.position.set(0, -0.022, (zSection + (D / 2 - TW)) / 2);
        g.add(lid);
      }
      /* the section face: the soil slice seen through the window */
      var sec = new T.Mesh(new T.PlaneGeometry(winW + 0.30, (winTop - winBot) + 0.30),
        new T.MeshStandardMaterial({ map: sectionTexture(), roughness: 0.97 }));
      sec.position.set(0, (winTop + winBot) / 2 - 0.01, zSection + 0.001);
      g.add(sec);
      var ao = new T.Mesh(new T.PlaneGeometry(0.46, 0.40),
        new T.MeshBasicMaterial({ map: radialTex('rgba(20,12,6,0.55)', 'rgba(20,12,6,0)'), transparent: true, depthWrite: false }));
      ao.position.set(0, (winTop + winBot) / 2, zSection + 0.004);
      g.add(ao);
      var ledge = new T.Mesh(new T.BoxGeometry(winW + 0.06, 0.018, 0.045), smat('#6b4c31', { rough: 1 }));
      ledge.position.set(0, winBot + 0.004, zSection + 0.01);
      g.add(ledge);
    }

    /* soil surface: a low mound and crumbs */
    var R = rng(root ? 401 : 307), i;
    /* a shallow crest of loose soil at the planting point */
    var crest = new T.Mesh(ellip(root ? 0.22 : 0.30, 1.0, 0.26, 0.8, 20, 10), soilM);
    crest.position.set(0, -0.012, root ? zSection - 0.04 : 0);
    g.add(crest);
    var crumbs = new T.Group();
    var cN = 40;
    for (i = 0; i < cN; i++) {
      var cr = new T.Mesh(ellip(0.010 + R() * 0.016, 1, 0.55, 1, 7, 5),
        smat(pick('#6b4c31', '#4f3722', R()), { rough: 1, flat: true }));
      var crx = (R() - 0.5) * (soilW - 0.12);
      var crz = (R() - 0.5) * (soilD - 0.12);
      cr.position.set(crx, 0.010 + R() * 0.010 - Math.pow(crx / (soilW * 0.5), 2) * 0.02 - Math.pow(crz / (soilD * 0.5), 2) * 0.015, crz);
      cr.rotation.set(R() * 3, R() * 3, R() * 3);
      crumbs.add(cr);
    }
    for (i = 0; i < 5; i++) {
      var pb = new T.Mesh(ellip(0.016 + R() * 0.012, 1, 0.5, 0.9, 7, 5), smat(pick('#8b8274', '#6f675b', R()), { rough: 0.95, flat: true }));
      pb.position.set((R() - 0.5) * (soilW - 0.2), 0.012, (R() - 0.5) * (soilD - 0.2));
      crumbs.add(pb);
    }
    g.add(crumbs);
    /* a few mossy tufts at the back corners */
    for (i = 0; i < 8; i++) {
      var mo = new T.Mesh(ellip(0.018 + R() * 0.018, 1.4, 0.36, 1.1, 7, 5), smat(pick('#59793c', '#6b8c46', R()), { rough: 0.95 }));
      mo.position.set((R() - 0.5) * (soilW - 0.1), 0.006, -soilD * 0.5 * (0.3 + R() * 0.6));
      g.add(mo);
    }

    /* contact shade under the plant (kept off the cutaway window) */
    if (!root) {
      var contact = new T.Mesh(new T.PlaneGeometry(1.0, 0.8),
        new T.MeshBasicMaterial({ map: radialTex('rgba(38,24,12,0.45)', 'rgba(38,24,12,0)'), transparent: true, depthWrite: false }));
      contact.rotation.x = -PI / 2;
      contact.position.set(0, 0.013, 0);
      g.add(contact);
    }

    /* --- water for minari --- */
    if (water) {
      var wm = new T.MeshPhysicalMaterial({
        color: 0x8ecfe0, roughness: 0.10, metalness: 0.0, transparent: true, opacity: 0.52,
        clearcoat: 1, clearcoatRoughness: 0.08, depthWrite: false
      });
      mats.push(wm);
      var wl = new T.Mesh(new T.CircleGeometry(soilW * 0.47, 44), wm);
      wl.rotation.x = -PI / 2;
      wl.position.set(0, 0.008, 0.02);
      wl.scale.set(1, 0.74, 1);
      g.add(wl);
      for (i = 0; i < 3; i++) {
        var ring = new T.Mesh(new T.RingGeometry(0.18 + i * 0.15, 0.19 + i * 0.15, 44),
          new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.16 - i * 0.04, depthWrite: false, side: T.DoubleSide }));
        ring.rotation.x = -PI / 2;
        ring.position.set(0, 0.012, 0.02);
        ring.scale.set(1, 0.74, 1);
        g.add(ring);
      }
    }

    /* base shadow pool */
    var base = new T.Mesh(new T.PlaneGeometry(W * 1.7, D * 2.1),
      new T.MeshBasicMaterial({ map: radialTex('rgba(56,38,20,0.46)', 'rgba(56,38,20,0)'), transparent: true, depthWrite: false }));
    base.rotation.x = -PI / 2;
    base.position.set(0, yBot - 0.03, 0.02);
    g.add(base);

    return {
      group: g, mats: mats, soilM: soilM, soilM2: soilM2,
      W: W, D: D, H: H,
      surface: root ? zSection + 0.035 : 0,
      zCut: root ? zSection + 0.010 : 0,
      plateAt: [W / 2 - 0.30, -D / 2 + 0.18],
      soilTop: 0
    };
  }
  /* ============================================================= PARTS */
  function flowerStar(size, petal, center, petalN) {
    var g = new T.Group();
    var n = petalN || 5, i;
    for (i = 0; i < n; i++) {
      var a = i / n * TAU;
      var pg = new T.Group();
      pg.rotation.y = a;
      var p = new T.Mesh(leafGeo({ shape: 'ovate', len: size * 0.92, asp: 1.5, cup: 0.30, fold: 0.2, arch: 0.10, rib: 0.02, nu: 10, nv: 8 }),
        smat(petal, { rough: 0.55, side: T.DoubleSide }));
      p.rotation.x = -PI / 2 + 0.30;
      p.position.z = size * 0.10;
      pg.add(p);
      g.add(pg);
    }
    var cn = new T.Mesh(ellip(size * 0.24, 1, 0.55, 1, 10, 7), smat(center || '#e8c33a', { rough: 0.6 }));
    cn.position.y = size * 0.06;
    g.add(cn);
    return g;
  }

  function flowerDaisy(size, petal, center, n) {
    var g = new T.Group(), N = n || 14, i;
    for (i = 0; i < N; i++) {
      var a = i / N * TAU;
      var pg = new T.Group();
      pg.rotation.y = a;
      var p = new T.Mesh(leafGeo({ shape: 'strap', len: size * 0.95, asp: 3.4, cup: 0.24, fold: 0.1, arch: 0.20, nu: 10, nv: 6 }),
        smat(petal, { rough: 0.62, side: T.DoubleSide }));
      p.rotation.x = -PI / 2 + 0.16;
      pg.add(p);
      g.add(pg);
    }
    var d = new T.Mesh(ellip(size * 0.34, 1, 0.5, 1, 16, 10), smat(center || '#e0b43c', { rough: 0.75 }));
    d.position.y = size * 0.05;
    g.add(d);
    var d2 = new T.Mesh(ellip(size * 0.22, 1, 0.35, 1, 14, 8), smat(shade(center || '#e0b43c', -0.18), { rough: 0.85 }));
    d2.position.y = size * 0.12;
    g.add(d2);
    return g;
  }

  function flowerUmbel(size, petal, n) {
    var g = new T.Group(), N = n || 10, i;
    for (i = 0; i < N; i++) {
      var a = i / N * TAU + 0.3;
      var d = new T.Group();
      d.rotation.y = a;
      d.rotation.x = -(0.5 + (i % 3) * 0.10);
      var st = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(0, size * 0.7, size * 0.5)], 0.0035, 0.003, 4),
        smat('#8fae6a', { rough: 0.8 }));
      d.add(st);
      var fl = new T.Mesh(ellip(size * 0.30, 1, 0.55, 1, 8, 6), smat(petal, { rough: 0.55 }));
      fl.position.set(0, size * 0.72, size * 0.55);
      d.add(fl);
      g.add(d);
    }
    return g;
  }

  function flowerBell(size, petal, center) {
    var g = new T.Group(), i;
    var crown = new T.Mesh(ellip(size * 1.0, 1, 1.25, 1, 14, 10), smat(petal, { rough: 0.6, side: T.DoubleSide }));
    crown.position.y = -size * 0.6;
    g.add(crown);
    for (i = 0; i < 5; i++) {
      var a = i / 5 * TAU;
      var tip = new T.Mesh(ellip(size * 0.34, 1, 1.5, 1, 7, 6), smat(shade(petal, 0.06), { rough: 0.6 }));
      tip.position.set(Math.cos(a) * size * 0.62, -size * 1.55, Math.sin(a) * size * 0.62);
      tip.rotation.set(Math.cos(a) * 0.22, 0, -Math.sin(a) * 0.22);
      g.add(tip);
    }
    var mouth = new T.Mesh(ellip(size * 0.44, 1, 0.4, 1, 10, 7), smat(center || '#fdf8e6', { rough: 0.7 }));
    mouth.position.y = -size * 1.82;
    g.add(mouth);
    var calyx = new T.Mesh(ellip(size * 0.30, 1, 0.6, 1, 8, 6), smat('#5f8a48', { rough: 0.85 }));
    calyx.position.y = size * 0.04;
    g.add(calyx);
    return g;
  }

  function flowerCone(size, petal, center) {
    var g = new T.Group(), N = 12, i;
    for (i = 0; i < N; i++) {
      var a = i / N * TAU;
      var pg = new T.Group();
      pg.rotation.y = a;
      var p = new T.Mesh(leafGeo({ shape: 'strap', len: size * 1.05, asp: 2.6, cup: 0.3, fold: 0.1, arch: 0.5, nu: 10, nv: 6 }),
        smat(petal, { rough: 0.62, side: T.DoubleSide }));
      p.rotation.x = -PI / 2 - 0.30;
      pg.add(p);
      g.add(pg);
    }
    var cone = new T.Mesh(tubeGeo([new T.Vector3(0, -size * 0.15, 0), new T.Vector3(0, size * 0.28, 0), new T.Vector3(0, size * 0.5, 0)],
      size * 0.34, size * 0.06, 10), smat(center || '#7a5a2f', { rough: 0.9 }));
    g.add(cone);
    return g;
  }

  function flowerThistle(size, petal, center) {
    var g = new T.Group(), i;
    var head = new T.Mesh(ellip(size * 0.62, 1, 1.25, 1, 12, 9), smat(center || '#6b4a86', { rough: 0.8 }));
    head.position.y = size * 0.35;
    g.add(head);
    for (i = 0; i < 16; i++) {
      var a = i / 16 * TAU, r = size * (0.30 + 0.22 * (i % 3));
      var sp = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(Math.cos(a) * r * 0.4, size * 0.5, Math.sin(a) * r * 0.4),
        new T.Vector3(Math.cos(a) * r, size * 0.95, Math.sin(a) * r)], 0.008, 0.002, 4),
        smat(petal, { rough: 0.7 }));
      sp.position.y = size * 0.55;
      g.add(sp);
    }
    var cup = new T.Mesh(ellip(size * 0.52, 1, 0.65, 1, 10, 7), smat('#5f7d4c', { rough: 0.9 }));
    cup.position.y = size * 0.05;
    g.add(cup);
    return g;
  }

  function makeFlower(kind, size, petal, center, n) {
    if (kind === 'umbel') return flowerUmbel(size, petal, n);
    if (kind === 'bell') return flowerBell(size, petal, center);
    if (kind === 'cones') return flowerCone(size, petal, center);
    if (kind === 'thistle') return flowerThistle(size, petal, center);
    if (kind === 'daisy') return flowerDaisy(size, petal, center, n);
    return flowerStar(size, petal, center, n);
  }

  function seedObject(color) {
    var g = new T.Group();
    var s = new T.Mesh(ellip(0.048, 1, 1.25, 0.85, 12, 9), smat(color || '#c9a86b', { rough: 0.85 }));
    s.position.set(0.016, 0.028, 0.010);
    s.rotation.z = 0.42;
    g.add(s);
    var tap = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(0.004, -0.10, 0.002), new T.Vector3(0.010, -0.20, 0.006)],
      0.009, 0.002, 4), smat('#efe4cb', { rough: 0.9 }));
    g.add(tap);
    var coat = new T.Mesh(ellip(0.050, 1, 1.27, 0.86, 12, 9), smat(shade(color || '#c9a86b', 0.14), { rough: 0.5 }));
    g.add(coat);
    return {
      g: g, set: function (t) {
        var k = gr(t, 0, 0.10);
        g.visible = t < 0.18;
        g.scale.setScalar(0.7 + 0.3 * k);
        tap.scale.y = Math.max(0.001, gr(t, 0.01, 0.18));
      }
    };
  }

  /* ============================================================ ROSETTE */
  /* Spiral phyllotaxis. Outer leaves are older, bigger and lie open;
     inner leaves are younger, smaller and stand up. */
  function rosette(o) {
    var g = new T.Group(), R = rng(o.seed || 11);
    var map = o.map;
    var leaves = [];
    var seed = o.noSeed ? null : seedObject(o.seedColor);
    if (seed) g.add(seed.g);

    var stalk = null;
    if (o.stalk) {
      var sp = [new T.Vector3(0, -0.02, 0)];
      var sn = 6;
      for (var q = 1; q <= sn; q++) sp.push(new T.Vector3(0, o.stalk * q / sn, 0));
      stalk = new T.Mesh(tubeGeo(sp, o.stalkR || 0.032, (o.stalkR || 0.032) * 0.65, 8),
        smat(o.stalkColor || '#6b8f4a', { rough: 0.85 }));
      g.add(stalk);
    }

    /* A plan of leaves: either explicit rings (lettuce: skirt, mid, heart)
       or one golden-angle spiral whose outer leaves open and inner rise. */
    var plan = [], i;
    if (o.rings) {
      o.rings.forEach(function (rg) {
        var n = rg.n || 6;
        for (var k = 0; k < n; k++) {
          plan.push({
            az: (rg.az0 == null ? 0 : rg.az0) + k / n * TAU + (R() - 0.5) * (rg.jit == null ? 0.22 : rg.jit),
            len: (rg.len || 0.5) * (1 + (R() - 0.5) * (rg.lenJit == null ? 0.10 : rg.lenJit)),
            tilt: (rg.tilt == null ? 1.05 : rg.tilt) + (R() - 0.5) * (rg.tiltJit == null ? 0.10 : rg.tiltJit),
            y: (o.y0 || 0) + (rg.y || 0) + R() * 0.008,
            dist: rg.dist == null ? 0.03 : rg.dist,
            pet: rg.petiole == null ? (o.petiole || 0.14) : rg.petiole,
            cup: rg.cup == null ? (o.cup == null ? 0.36 : o.cup) : rg.cup,
            arch: rg.arch == null ? (o.arch == null ? 0.34 : o.arch) : rg.arch,
            tilt0: rg.tilt0
          });
        }
      });
    } else {
      var n = o.n || 14;
      for (i = 0; i < n; i++) {
        var f = n > 1 ? i / (n - 1) : 0;
        var fee = Math.pow(1 - f, o.lenPow == null ? 0.75 : o.lenPow);
        plan.push({
          az: (o.az0 || 0) + i * GOLD + (R() - 0.5) * 0.22,
          len: lerp(o.lenMin || 0.45, o.len || 0.9, fee) * (1 + (R() - 0.5) * (o.lenJit || 0.12)),
          tilt: lerp(o.tiltIn == null ? 0.34 : o.tiltIn, o.tiltOut == null ? 1.10 : o.tiltOut,
            Math.pow(1 - f, o.tiltPow == null ? 1.15 : o.tiltPow)) + (R() - 0.5) * 0.12,
          y: (o.y0 || 0) + (o.stalk || 0) * (1 - 0.35 * (1 - f)) + f * (o.yStep || 0.024),
          dist: (o.dist0 || 0.012) + (o.dist || 0.05) * Math.pow(1 - f, 0.6) + f * 0.010,
          pet: (o.petiole || 0.16) * (0.30 + 0.80 * (1 - f)),
          cup: o.cup, arch: o.arch, tilt0: null
        });
      }
    }

    plan.forEach(function (L, idx) {
      var share = plan.length > 1 ? idx / (plan.length - 1) : 0;
      leaves.push(addLeaf(g, {
        az: L.az, tilt: L.tilt, tilt0: L.tilt0 == null ? L.tilt * 0.32 : L.tilt0,
        dist: L.dist, y: L.y,
        len: L.len, asp: (o.asp == null ? 1 : o.asp) * (1 + (R() - 0.5) * 0.10),
        shape: o.shape || 'ovate', cup: L.cup == null ? 0.40 : L.cup, fold: o.fold == null ? 0.10 : o.fold,
        droop: o.droop == null ? 0.10 : o.droop, und: o.und == null ? 0.12 : o.und, undF: o.undF || 2.4,
        arch: L.arch == null ? 0.22 : L.arch,
        twist: (o.twist || 0) + (R() - 0.5) * (o.twistJit || 0.16),
        wave: o.wave == null ? 0.10 : o.wave, waveF: o.waveF || 3, rib: o.rib == null ? 0.05 : o.rib,
        ribTube: o.ribTube !== false && L.len > 0.22, ribColor: o.ribColor,
        roll: (R() - 0.5) * (o.rollJit == null ? 0.26 : o.rollJit),
        petiole: L.pet, pw: o.pw || 0.014, pcolor: o.pcolor || o.color,
        map: map, rough: o.rough, tint: idx % 3, sxA: 0.92 + R() * 0.16,
        a: (o.a0 == null ? 0.10 : o.a0) + share * 0.34 + R() * 0.04,
        b: (o.b0 == null ? 0.62 : o.b0) + share * 0.30 + R() * 0.03
      }));
    });

    var heart = null;
    if (o.heart) heart = cuppedHeart(g, o.heart, map);

    var flowers = [];
    (o.flowers || []).forEach(function (fl) {
      var az = fl.az == null ? R() * TAU : fl.az;
      var h = fl.h == null ? 0.7 : fl.h;
      var fg = new T.Group();
      var st = new T.Mesh(tubeGeo(spine({ len: h, lean: fl.lean || 0.1, bend: 0.08, az: az, steps: 6 }),
        fl.stemR || 0.010, (fl.stemR || 0.010) * 0.75, 5), smat(fl.stemColor || '#6f9a4a', { rough: 0.85 }));
      fg.add(st);
      var head = makeFlower(fl.kind, fl.size || 0.07, fl.color || '#ffffff', fl.center, fl.petals);
      head.position.y = h;
      head.rotation.x = fl.nod || 0;
      fg.add(head);
      g.add(fg);
      flowers.push({ g: fg, a: fl.a == null ? 0.74 : fl.a, b: fl.b == null ? 0.94 : fl.b, fade: fl.fade });
    });

    return {
      group: g, update: function (t) {
        if (seed) seed.set(t);
        if (stalk) {
          var ss = gr(t, 0.04, 0.42);
          stalk.visible = ss > 0.01;
          stalk.scale.set(0.7 + 0.3 * ss, Math.max(ss, 0.001), 0.7 + 0.3 * ss);
        }
        showLeaves(leaves, t);
        if (heart) heart.set(t);
        flowers.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          if (f.fade && t > f.fade) s *= 1 - gr(t, f.fade, f.fade + 0.07);
          f.g.visible = s > 0.02;
          f.g.scale.setScalar(Math.max(s, 0.001));
        });
      }
    };
  }

  /* ============================================================= HEART */
  /* Napa / bok choy heart: cupped leaves packed tight around a short
     core, so the packet reads as a solid head from every side. */
  function cuppedHeart(parent, o, map) {
    var grp = new T.Group();
    var n = o.n || 9, R = rng(o.seed || 55);
    var leaves = [];
    var mats = map ? leafSet(map, 0.7) : null;
    for (var i = 0; i < n; i++) {
      var f = i / Math.max(1, n - 1);
      var az = i * GOLD + 0.4;
      var len = lerp(o.len || 0.62, (o.len || 0.62) * 0.55, f) * (0.92 + R() * 0.16);
      var dist = lerp(o.r || 0.24, (o.r || 0.24) * 0.30, f);
      var yy = lerp(o.y || 0.02, (o.y || 0.02) + (o.h || 0.36) * 0.55, f);
      var tilt = lerp(0.55, 0.16, f) + (R() - 0.5) * 0.08;
      var e = addLeaf(grp, {
        az: az, tilt: tilt, tilt0: tilt * 0.7, dist: dist, y: yy, len: len,
        asp: o.asp ? (o.asp + f * 0.05) : (0.85 + f * 0.10), shape: o.shape || 'spoon',
        cup: 0.85, fold: 0.42, droop: 0.02, und: 0.03, arch: 0.10, twist: 0.10,
        wave: 0.05, waveF: 2, rib: 0.12, ribTube: false,
        petiole: 0.02, pw: 0.008, pcolor: o.pcolor || '#e4eec2',
        matColor: o.color || '#eaf2c2', map: map, rough: 0.72, tint: 2,
        a: (o.a == null ? 0.58 : o.a) + f * 0.22, b: (o.b == null ? 0.94 : o.b) - f * 0.04
      });
      /* pale inner colour: tint the shared material per leaf */
      if (mats) {
        e.blade.material = new T.MeshStandardMaterial({
          map: map, color: o.color || '#e4eebb', roughness: 0.74, side: T.DoubleSide
        });
      }
      leaves.push(e);
    }
    parent.add(grp);
    return {
      set: function (t) {
        var s = gr(t, o.a == null ? 0.58 : o.a, o.b == null ? 1 : o.b);
        grp.visible = s > 0.01;
        grp.scale.set(1, Math.max(0.35, s), 1);
        showLeaves(leaves, t);
      }
    };
  }

  /* ============================================================ ALLIUM */
  /* 대파 / 쪽파 / 부추 / 달래 — folded strap leaves out of a sheath. */
  function allium(o) {
    var g = new T.Group(), R = rng(o.seed || 41);
    var n = o.n || 9, leaves = [];
    var seed = o.noSeed ? null : seedObject();
    if (seed) g.add(seed.g);
    var strapMat = o.map
      ? new T.MeshStandardMaterial({ map: o.map, color: '#ffffff', roughness: 0.58, side: T.DoubleSide })
      : smat(o.color || '#7fae4f', { rough: 0.6, side: T.DoubleSide });
    var strapMat2 = o.map
      ? new T.MeshStandardMaterial({ map: o.map, color: '#e6efd6', roughness: 0.62, side: T.DoubleSide })
      : smat(o.color || '#7fae4f', { rough: 0.62, side: T.DoubleSide });
    var sheath = null;
    if (o.sheath !== false) {
      var sh = o.sheathH || 0.26;
      sheath = new T.Mesh(tubeGeo([
        new T.Vector3(0, -0.02, 0), new T.Vector3(0, sh * 0.5, 0), new T.Vector3(0, sh, 0)
      ], (o.sheathR || 0.085) * 1.05, (o.sheathR || 0.085) * 0.80, 12),
        smat(o.sheathColor || '#f2ecd6', { rough: 0.8 }));
      g.add(sheath);
      var plate = new T.Mesh(ellip((o.sheathR || 0.085) * 1.12, 1, 0.32, 1, 14, 8), smat(shade(o.sheathColor || '#f2ecd6', -0.10), { rough: 0.9 }));
      plate.position.y = 0.005;
      g.add(plate);
      for (var r = 0; r < 14; r++) {
        var a2 = r / 14 * TAU + R() * 0.3;
        var rt = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(Math.cos(a2) * 0.035, -0.045, Math.sin(a2) * 0.035),
          new T.Vector3(Math.cos(a2) * 0.065, -0.075, Math.sin(a2) * 0.065)], 0.0045, 0.0012, 4),
          smat('#efe8d2', { rough: 0.9 }));
        rt.position.y = -0.012;
        g.add(rt);
      }
    }
    for (var i = 0; i < n; i++) {
      var f = i / Math.max(1, n - 1);
      var az = (o.az0 || 0) + i / n * TAU + (R() - 0.5) * (o.azJit || 0.5);
      var pv = new T.Group();
      var spread = (o.spread || 0.045) * (0.3 + R() * 0.9);
      pv.position.set(Math.cos(az) * spread, o.y0 || 0.02, Math.sin(az) * spread);
      pv.rotation.y = PI / 2 - az;
      pv.rotation.z = (R() - 0.5) * (o.rollJit || 0.5);
      g.add(pv);
      var len = (o.len || 1.0) * (0.68 + R() * 0.5) * (1 - 0.28 * f);
      var lean = (o.lean || 0.10) + R() * (o.leanJit || 0.16);
      var bend = (o.bend || 1.1) + R() * (o.bendJit || 0.55);
      var mesh = new T.Mesh(strapGeo({
        len: len, width: (o.width || 0.032) * (0.8 + R() * 0.45), fold: o.fold == null ? 0.6 : o.fold,
        lean: lean, bend: bend, az: 0, bendPow: o.bendPow || 2.3, nu: 18, nv: 6,
        taperPow: o.taperPow || 0.30
      }), i % 3 === 2 ? strapMat2 : strapMat);
      pv.add(mesh);
      leaves.push({ pv: pv, m: mesh, a: (o.a0t == null ? 0.14 : o.a0t) + f * 0.28, b: (o.a0t == null ? 0.14 : o.a0t) + f * 0.28 + 0.55 });
    }
    var flowers = [];
    (o.flowers || []).forEach(function (fl) {
      var az = fl.az == null ? R() * TAU : fl.az;
      var fg = new T.Group();
      fg.position.set(Math.cos(az) * (fl.dist || 0.05), 0, Math.sin(az) * (fl.dist || 0.05));
      fg.rotation.y = PI / 2 - az;
      fg.rotation.x = -(fl.lean || 0.25);
      g.add(fg);
      var st = new T.Mesh(tubeGeo(spine({ len: fl.h || 0.34, lean: 0.12, bend: 0.1, steps: 5 }), 0.006, 0.004, 4),
        smat('#7ea653', { rough: 0.85 }));
      fg.add(st);
      var head = makeFlower(fl.kind || 'star', fl.size || 0.05, fl.color || '#e8b7cf', fl.center, fl.petals);
      head.position.y = fl.h || 0.34;
      head.rotation.x = fl.nod || 0.2;
      fg.add(head);
      flowers.push({ g: fg, a: fl.a == null ? 0.72 : fl.a, b: fl.b == null ? 0.96 : fl.b });
    });
    return {
      group: g, update: function (t) {
        if (seed) seed.set(t);
        if (sheath) {
          var ss = gr(t, 0.04, 0.32);
          sheath.visible = ss > 0.01;
          sheath.scale.set(0.75 + 0.25 * ss, Math.max(ss, 0.001), 0.75 + 0.25 * ss);
        }
        for (var i = 0; i < leaves.length; i++) {
          var e = leaves[i], s = gr(t, e.a, e.b);
          e.pv.visible = s > 0.004;
          if (s <= 0.004) continue;
          e.m.scale.set(0.78 + 0.22 * s, s, 1);
        }
        flowers.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          f.g.visible = s > 0.02; f.g.scale.setScalar(Math.max(s, 0.001));
        });
      }
    };
  }
  /* ========================================================= VINE FRUIT */
  /* tomato / chili / cucumber / eggplant: a stem with nodes, compound or
     simple leaves, forked branches, flowers and hanging fruit. */
  function vinefruit(o) {
    var g = new T.Group(), R = rng(o.seed || 81), leaves = [], fls = [], fruits = [];
    var seed = o.noSeed ? null : seedObject();
    if (seed) g.add(seed.g);
    var H = o.h || 1.3;

    var spinePts = [], sn = 10;
    for (var q = 0; q <= sn; q++) {
      var k = q / sn;
      spinePts.push(new T.Vector3(
        Math.sin(k * 2.4 + 0.4) * (o.wave || 0.035) * k,
        -0.03 + H * k,
        Math.sin(k * 1.7) * (o.wave || 0.035) * k * 0.7
      ));
    }
    var stemM = smat(o.stemColor || '#4e7d3a', { rough: 0.78 });
    var stem = new T.Mesh(tubeGeo(spinePts, o.r0 || 0.036, o.r1 || 0.014, 8), stemM);
    g.add(stem);

    if (o.stake) {
      var sx = o.stakeX == null ? 0.24 : o.stakeX, sz = o.stakeZ == null ? -0.14 : o.stakeZ;
      var sh = o.stakeH || (H + 0.24);
      var cane = new T.Mesh(tubeGeo([
        new T.Vector3(sx, -0.05, sz), new T.Vector3(sx + 0.01, sh * 0.5, sz), new T.Vector3(sx + 0.02, sh, sz)
      ], 0.019, 0.016, 7), smat('#cdb083', { rough: 0.72 }));
      g.add(cane);
      [H * 0.30, H * 0.56, H * 0.80].forEach(function (yy) {
        var ring = new T.Mesh(new T.TorusGeometry(0.036, 0.005, 5, 12), smat('#6f5c3c', { rough: 0.9 }));
        ring.rotation.x = PI / 2;
        ring.position.set(lerp(0, sx, 0.62), yy, lerp(0, sz, 0.62));
        g.add(ring);
      });
    }

    var nodeN = o.nodes || 7;
    var ny0 = o.nodeY0 == null ? 0.16 : o.nodeY0;
    var ny1 = o.nodeY1 == null ? H * 0.86 : o.nodeY1;
    for (var i = 0; i < nodeN; i++) {
      var f = i / Math.max(1, nodeN - 1);
      var yy = ny0 + f * (ny1 - ny0);
      var az = (o.az0 || 0.9) + i * GOLD;
      var lf = o.leaf || {};
      var tilt = (lf.tilt == null ? 0.82 : lf.tilt) + (R() - 0.5) * 0.16;
      var tint = i % 3;
      if (lf.compound) {
        leaves.push(addCompound(g, {
          az: az, tilt: tilt, dist: 0.03, y: yy, len: (lf.len || 0.26) * (0.8 + R() * 0.35),
          petiole: lf.petiole == null ? 0.12 : lf.petiole, pw: lf.pw || 0.008,
          pairs: lf.pairs || 3, leafA: lf.leafA || 0.16, leafAsp: lf.leafAsp || 0.9,
          leafShape: lf.leafShape || 'lance', angle: lf.angle || 1.0, lift: lf.lift == null ? 0.25 : lf.lift,
          arch: lf.arch == null ? 0.20 : lf.arch, map: lf.map, stemColor: o.stemColor, rough: lf.rough,
          a: 0.20 + f * 0.26, b: 0.66 + f * 0.20
        }));
      } else {
        leaves.push(addLeaf(g, {
          az: az, tilt: tilt, tilt0: tilt * 0.35, dist: 0.02, y: yy,
          len: (lf.len || 0.34) * (0.78 + R() * 0.4), asp: lf.asp || 1.0,
          shape: lf.shape || 'ovate', cup: lf.cup == null ? 0.38 : lf.cup, fold: 0.16, droop: 0.08, und: 0.10,
          arch: lf.arch == null ? 0.34 : lf.arch,
          twist: (R() - 0.5) * 0.20, wave: lf.wave == null ? 0.10 : lf.wave, waveF: lf.waveF || 3,
          rib: lf.rib == null ? 0.05 : lf.rib, ribTube: true, roll: (R() - 0.5) * 0.3,
          petiole: lf.petiole == null ? 0.14 : lf.petiole, pw: lf.pw || 0.010,
          pcolor: o.stemColor, map: lf.map, rough: lf.rough, tint: tint,
          a: 0.20 + f * 0.26, b: 0.66 + f * 0.20
        }));
      }
    }
    for (var t2 = 0; t2 < 3; t2++) {
      leaves.push(addLeaf(g, {
        az: R() * TAU, tilt: 0.30 + t2 * 0.18, tilt0: 0.12, dist: 0.01, y: H * (0.88 + t2 * 0.045),
        len: 0.15 - t2 * 0.03, asp: 0.9, shape: (o.leaf && o.leaf.shape) || 'ovate',
        cup: 0.34, fold: 0.14, arch: 0.3, rib: 0.04, petiole: 0.06, pw: 0.008, pcolor: o.stemColor,
        map: o.leaf && o.leaf.map, tint: t2,
        a: 0.60 + t2 * 0.05, b: 0.92
      }));
    }

    (o.branches || []).forEach(function (br, bi) {
      var az = br.az == null ? bi * 2.4 + 0.7 : br.az;
      var baseY = br.y == null ? H * 0.45 : br.y;
      var pts = spine({ len: br.len || 0.34, lean: br.lean || 0.85, bend: 0.25, az: az, y: baseY, steps: 6 });
      var bm = new T.Mesh(tubeGeo(pts, 0.016, 0.009, 6), stemM);
      g.add(bm);
      for (var li = 0; li < (br.leaves || 2); li++) {
        var la = az + (li - 0.5) * 0.9;
        leaves.push(addLeaf(g, {
          az: la, tilt: 0.85, tilt0: 0.3, dist: 0.01, y: baseY + (br.len || 0.34) * (0.5 + li * 0.28),
          len: ((o.leaf && o.leaf.len) || 0.30) * (0.8 + R() * 0.3), asp: (o.leaf && o.leaf.asp) || 1,
          shape: (o.leaf && o.leaf.shape) || 'ovate', cup: 0.38, fold: 0.16, droop: 0.08, arch: 0.36, rib: 0.05,
          petiole: 0.12, pw: 0.009, pcolor: o.stemColor, map: o.leaf && o.leaf.map, tint: (bi + 1) % 3,
          a: 0.40 + bi * 0.05, b: 0.76 + bi * 0.04
        }));
      }
    });

    (o.tendrils || []).forEach(function (td) {
      var az = td.az == null ? R() * TAU : td.az;
      var pts = [], ang = az;
      var p = new T.Vector3(Math.cos(az) * 0.03, td.y || H * 0.6, Math.sin(az) * 0.03);
      for (var s2 = 0; s2 <= 22; s2++) {
        pts.push(p.clone());
        ang += 0.42;
        p = p.clone().add(new T.Vector3(Math.cos(ang) * 0.015, 0.013, Math.sin(ang) * 0.015));
      }
      var tm = new T.Mesh(tubeGeo(pts, 0.0055, 0.0026, 4), smat('#7ea653', { rough: 0.8 }));
      g.add(tm);
    });

    (o.flowers || []).forEach(function (fl) {
      var az = fl.az == null ? R() * TAU : fl.az, yy = fl.y == null ? H * 0.6 : fl.y;
      var fg = new T.Group();
      var pts = spine({ len: fl.dangle || 0.10, lean: 1.15, bend: 0.3, az: az, y: yy, steps: 4 });
      var st = new T.Mesh(tubeGeo(pts, 0.005, 0.004, 4), smat('#7ea653', { rough: 0.85 }));
      fg.add(st);
      var head = makeFlower(fl.kind || 'star', fl.size || 0.055, fl.color || '#fdfbf0', fl.center, fl.petals);
      var tip = pts[pts.length - 1];
      head.position.set(tip.x, tip.y, tip.z);
      head.rotation.x = fl.nod || 0;
      fg.add(head);
      g.add(fg);
      fls.push({ g: fg, a: fl.a == null ? 0.72 : fl.a, b: fl.b == null ? 0.90 : fl.b, fade: fl.fade == null ? 1.1 : fl.fade });
    });

    /* fruit clusters hanging from a truss */
    (o.fruit || []).forEach(function (fc) {
      var az = fc.az == null ? R() * TAU : fc.az, yy = fc.y == null ? H * 0.6 : fc.y;
      var cluster = new T.Group();
      g.add(cluster);
      var mat = new T.MeshStandardMaterial({
        color: fc.color || '#6faa3a', roughness: fc.rough == null ? 0.44 : fc.rough, metalness: 0.0,
        envMapIntensity: 0.30
      });
      var calyxM = smat(fc.calyx || '#4e8a3a', { rough: 0.78, side: T.DoubleSide });
      var n = fc.n || 4, members = [];
      /* the truss stalk */
      var aside = az + 0.35;
      var tpts = [new T.Vector3(0, yy, 0),
        new T.Vector3(Math.cos(aside) * 0.05, yy - 0.02, Math.sin(aside) * 0.05),
        new T.Vector3(Math.cos(aside) * 0.10, yy - 0.05, Math.sin(aside) * 0.10),
        new T.Vector3(Math.cos(aside) * 0.14, yy - 0.09, Math.sin(aside) * 0.14)];
      cluster.add(new T.Mesh(tubeGeo(tpts, 0.006, 0.004, 4), smat(fc.stemColor || '#5f8f45', { rough: 0.85 })));
      for (var i2 = 0; i2 < n; i2++) {
        var fa = az + (i2 - (n - 1) / 2) * (fc.fan || 0.34);
        var reach = (fc.reach || 0.10) * (0.7 + R() * 0.5);
        var drop = (fc.drop || 0.12) * (0.75 + R() * 0.5);
        var anchor = new T.Vector3(Math.cos(fa) * reach * 0.45, yy - 0.04, Math.sin(fa) * reach * 0.45);
        var end = new T.Vector3(Math.cos(fa) * reach, yy - drop, Math.sin(fa) * reach);
        var ped = new T.Mesh(tubeGeo([anchor, anchor.clone().lerp(end, 0.5).add(new T.Vector3(0, 0.015, 0)), end], 0.0042, 0.0032, 4),
          smat(fc.stemColor || '#5f8f45', { rough: 0.85 }));
        cluster.add(ped);
        var fm = new T.Group();
        fm.position.copy(end);
        var body;
        if (fc.kind === 'cone') {
          var L = (fc.len || 0.22) * (0.8 + R() * 0.4);
          var cpts = [new T.Vector3(0, 0, 0), new T.Vector3(0.012, -L * 0.5, 0.008), new T.Vector3(0.026, -L, 0.016)];
          body = new T.Mesh(tubeGeo(cpts, fc.r || 0.035, (fc.r || 0.035) * 0.12, 10, 0.85), mat);
          body.position.y = -0.005;
        } else if (fc.kind === 'capsule') {
          var Lc = (fc.len || 0.28) * (0.85 + R() * 0.3);
          body = new T.Mesh(ellip(fc.r || 0.062, 1, 1, 1, 18, 14), mat);
          body.scale.set(1, Lc / (fc.r || 0.062) * 0.5, 1);
          body.position.y = -Lc * 0.5;
        } else {
          body = new T.Mesh(ellip(fc.r || 0.068, 1, fc.sy || 0.94, 1, 20, 15), mat);
          body.position.y = -(fc.r || 0.068) * 0.82;
        }
        fm.add(body);
        for (var c2 = 0; c2 < 5; c2++) {
          var ca = c2 / 5 * TAU;
          var sepal = new T.Mesh(leafGeo({ shape: 'lance', len: (fc.r || 0.06) * 1.0, asp: 2.4, cup: 0.3, fold: 0.2, arch: 0.55, nu: 8, nv: 5 }), calyxM);
          sepal.position.y = 0.002;
          sepal.rotation.y = ca;
          sepal.rotation.x = -1.25;
          fm.add(sepal);
        }
        var stub = new T.Mesh(ellip((fc.r || 0.06) * 0.16, 1, 1.6, 1, 6, 5), calyxM);
        stub.position.y = 0.012;
        fm.add(stub);
        cluster.add(fm);
        members.push(fm);
      }
      fruits.push({
        g: cluster, mat: mat, members: members,
        color: new T.Color(fc.color || '#6faa3a'), ripe: new T.Color(fc.ripe || fc.color || '#d3372a'),
        a: fc.a == null ? 0.66 : fc.a, b: fc.b == null ? 0.92 : fc.b,
        ra: fc.ra == null ? 0.72 : fc.ra, rb: fc.rb == null ? 1 : fc.rb
      });
    });

    return {
      group: g, update: function (t) {
        if (seed) seed.set(t);
        var ss = gr(t, 0.06, 0.52);
        stem.visible = ss > 0.01;
        stem.scale.set(0.7 + 0.3 * ss, Math.max(ss, 0.001), 0.7 + 0.3 * ss);
        showLeaves(leaves, t);
        fls.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          if (f.fade && t > f.fade) s *= 1 - gr(t, f.fade, Math.min(1, f.fade + 0.06));
          f.g.visible = s > 0.02; f.g.scale.setScalar(Math.max(s, 0.001));
        });
        fruits.forEach(function (f) {
          var s = gr(t, f.a, f.b);
          f.g.visible = s > 0.01;
          var k = gr(t, f.ra, f.rb);
          for (var i = 0; i < f.members.length; i++) {
            f.members[i].scale.setScalar(Math.max(0.25 + 0.75 * s, 0.001));
          }
          f.mat.color.copy(f.color).lerp(f.ripe, k);
        });
      }
    };
  }

  /* ================================================================ TREE */
  function tree(o) {
    var g = new T.Group(), R = rng(o.seed || 82);
    var H = o.h || 1.5;
    var bark = smat(o.bark || '#7d5d40', { rough: 0.92 });
    var trunkPts = [new T.Vector3(0, -0.03, 0), new T.Vector3(0.02, H * 0.3, 0.01),
      new T.Vector3(-0.01, H * 0.62, -0.01), new T.Vector3(0.01, H * 0.9, 0)];
    var trunk = new T.Mesh(tubeGeo(trunkPts, o.r0 || 0.085, o.r1 || 0.030, 10), bark);
    g.add(trunk);
    var limbs = [], tips = [];
    var nLimb = o.limbs || 4;
    for (var i = 0; i < nLimb; i++) {
      var y0 = H * (0.34 + 0.52 * (i / Math.max(1, nLimb - 1)));
      var az = i * 2.399 + 0.7;
      var len = (o.limbLen || 0.46) * (0.8 + R() * 0.45);
      var lean = 0.65 + R() * 0.35;
      var pts = spine({ len: len, lean: lean, bend: 0.30, az: az, y: y0, steps: 7 });
      var bm = new T.Mesh(tubeGeo(pts, 0.024, 0.009, 6), bark);
      bm.visible = false;
      g.add(bm);
      var tip = pts[pts.length - 1];
      var twigs = [];
      for (var s = 0; s < 2; s++) {
        var taz = az + (s ? 0.9 : -0.9) + (R() - 0.5) * 0.4;
        var tl = 0.18 + R() * 0.16;
        var tp = spine({ len: tl, lean: 0.55 + R() * 0.3, bend: 0.3, az: taz,
          x: lerp(0, tip.x, 0.7), z: lerp(0, tip.z, 0.7), y: y0 + (tip.y - y0) * 0.72, steps: 5 });
        var tm = new T.Mesh(tubeGeo(tp, 0.010, 0.004, 5), bark);
        tm.visible = false;
        g.add(tm);
        twigs.push({ m: tm, tip: tp[tp.length - 1] });
        tips.push(tp[tp.length - 1]);
      }
      limbs.push({ m: bm, twigs: twigs, tip: tip, a: 0.18 + i * 0.03, b: 0.56 + i * 0.03 });
      tips.push(tip);
    }

    var leaves = [];
    var lfSpec = o.leaf || {};
    tips.forEach(function (tp, idx) {
      var cnt = o.clusterLeaves || 4;
      for (var k = 0; k < cnt; k++) {
        var az = R() * TAU;
        var e = addLeaf(g, {
          az: az, tilt: 0.72 + R() * 0.4, tilt0: 0.3, dist: 0.01,
          y: tp.y + (R() - 0.5) * 0.09,
          len: (lfSpec.len || 0.16) * (0.8 + R() * 0.4), asp: lfSpec.asp || 1,
          shape: lfSpec.shape || 'ovate', cup: 0.36, fold: 0.16, droop: 0.08, und: 0.09, arch: 0.40, rib: 0.04,
          twist: (R() - 0.5) * 0.3, wave: 0.10, waveF: 3, petiole: 0.04, pw: 0.005,
          pcolor: o.bark || '#7d5d40', map: lfSpec.map, tint: k % 3,
          a: 0.42 + idx * 0.015, b: 0.74 + idx * 0.015
        });
        e.pv.position.set(tp.x + Math.cos(az) * 0.045, e.pv.position.y, tp.z + Math.sin(az) * 0.045);
        leaves.push(e);
      }
    });

    var blossoms = [];
    if (o.blossom) {
      tips.forEach(function (tp) {
        for (var b = 0; b < (o.blossomN || 2); b++) {
          var fg = new T.Group();
          fg.position.set(tp.x + (R() - 0.5) * 0.15, tp.y + (R() - 0.5) * 0.13, tp.z + (R() - 0.5) * 0.15);
          var head = makeFlower('star', o.blossomSize || 0.052, '#fff7f8', '#f2d98a', 5);
          head.rotation.x = -0.5 + R();
          fg.add(head);
          g.add(fg);
          blossoms.push(fg);
        }
      });
    }

    var cherries = [];
    var cherryMat = new T.MeshStandardMaterial({ color: o.cherryColor || '#a81f2c', roughness: 0.36, metalness: 0.0, envMapIntensity: 0.30 });
    var calyxM = smat('#5f8a45', { rough: 0.8 });
    if (o.cherry) {
      tips.forEach(function (tp) {
        for (var c = 0; c < (o.cherryPairs || 2); c++) {
          var az = R() * TAU, len = 0.15 + R() * 0.10;
          var end = new T.Vector3(tp.x + Math.cos(az) * 0.05, tp.y - len, tp.z + Math.sin(az) * 0.05);
          var ped = new T.Mesh(tubeGeo([new T.Vector3(tp.x, tp.y, tp.z),
            new T.Vector3((tp.x + end.x) / 2, tp.y - len * 0.5, (tp.z + end.z) / 2), end], 0.0038, 0.0028, 4),
            smat('#6b8f4a', { rough: 0.85 }));
          g.add(ped);
          var pair = new T.Group();
          pair.position.copy(end);
          g.add(pair);
          [-1, 1].forEach(function (sgn) {
            var ch = new T.Mesh(ellip(o.cherryR || 0.042, 1, 1.02, 1, 16, 12), cherryMat);
            ch.position.set(sgn * 0.034, -0.028, 0);
            pair.add(ch);
            var st = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(sgn * 0.018, -0.016, 0), new T.Vector3(sgn * 0.032, -0.026, 0)], 0.0028, 0.002, 4), calyxM);
            pair.add(st);
          });
          cherries.push(pair);
        }
      });
    }

    return {
      group: g, update: function (t) {
        var s = gr(t, 0.02, 0.50);
        trunk.visible = s > 0.01;
        trunk.scale.set(0.65 + 0.35 * s, Math.max(s, 0.001), 0.65 + 0.35 * s);
        limbs.forEach(function (e) {
          var k = gr(t, e.a, e.b);
          e.m.visible = k > 0.01;
          e.m.scale.set(0.8 + 0.2 * k, Math.max(k, 0.001), 0.8 + 0.2 * k);
          e.twigs.forEach(function (tw) {
            var k2 = gr(t, e.a + 0.08, e.b + 0.10);
            tw.m.visible = k2 > 0.02;
            tw.m.scale.set(0.8 + 0.2 * k2, Math.max(k2, 0.001), 0.8 + 0.2 * k2);
          });
        });
        showLeaves(leaves, t);
        var bs = gr(t, 0.52, 0.68) * (1 - gr(t, 0.80, 0.88));
        blossoms.forEach(function (b) { b.visible = bs > 0.03; b.scale.setScalar(Math.max(bs, 0.001)); });
        var cs = gr(t, 0.80, 1.0);
        cherries.forEach(function (c) { c.visible = cs > 0.03; c.scale.setScalar(Math.max(cs, 0.001)); });
      }
    };
  }

  /* =============================================================== ROOTS */
  /* body of revolution, downward from y=0 */
  function revolve(profile, len, radial, nu, o) {
    o = o || {};
    radial = radial || 20; nu = nu || 22;
    var pos = [], uvs = [], idx = [], i, j;
    for (i = 0; i <= nu; i++) {
      var s = i / nu;
      var r = Math.max(0.001, profile(s));
      var yy = -len * s;
      var cx = (o.curve ? o.curve * Math.sin(PI * s) : 0);
      var cz = (o.curveZ ? o.curveZ * Math.sin(PI * s) : 0);
      for (j = 0; j <= radial; j++) {
        var a = j / radial * TAU;
        pos.push(cx + Math.cos(a) * r, yy, cz + Math.sin(a) * r);
        uvs.push(j / radial, s);
      }
    }
    for (i = 0; i < nu; i++) {
      for (j = 0; j < radial; j++) {
        var a0 = i * (radial + 1) + j, a1 = a0 + 1, a2 = a0 + radial + 1, a3 = a2 + 1;
        idx.push(a0, a2, a1, a1, a2, a3);
      }
    }
    var g = new T.BufferGeometry();
    g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    return g;
  }

  function rootBody(kind, o) {
    var g = new T.Group(), R = rng(o.seed || 900);
    var col = o.color || '#f2ecdc';
    var mat = smat(col, { rough: o.rough == null ? 0.70 : o.rough });
    var parts = [];
    if (kind === 'taper') {
      /* 당근: a full shoulder, then a long taproot with fine rings */
      var len = o.len || 0.40, r = o.r || 0.10;
      var prof = function (s) {
        var base = r * Math.pow(1 - s, 0.58) * (0.80 + 0.30 * Math.sin(PI * Math.min(1, s * 2.0 + 0.15)));
        return base * (1 + 0.020 * Math.sin(s * 52)) + r * 0.015;
      };
      var body = new T.Mesh(revolve(prof, len, 22, 26, { curve: o.curve || 0.008 }), mat);
      g.add(body); parts.push(body);
      var sh = new T.Mesh(ellip(r * 0.90, 1, 0.40, 1, 18, 9), smat(o.shoulder || '#b6cf7c', { rough: 0.8 }));
      sh.position.y = 0.004;
      g.add(sh); parts.push(sh);
      for (var i2 = 0; i2 < 18; i2++) {
        var a2 = R() * TAU, ss = 0.12 + R() * 0.70;
        var rr = prof(ss) * 0.95;
        var hair = new T.Mesh(tubeGeo([
          new T.Vector3(Math.cos(a2) * rr, -len * ss, Math.sin(a2) * rr),
          new T.Vector3(Math.cos(a2) * (rr + 0.016), -len * ss - 0.018, Math.sin(a2) * (rr + 0.016)),
          new T.Vector3(Math.cos(a2) * (rr + 0.026), -len * ss - 0.040, Math.sin(a2) * (rr + 0.026))
        ], 0.0030, 0.0010, 4), smat(shade(col, -0.05), { rough: 0.9 }));
        g.add(hair); parts.push(hair);
      }
    } else if (kind === 'round') {
      var rR = o.r || 0.20;
      var body2 = new T.Mesh(ellip(rR, 1, o.sy || 1.02, 0.98, 22, 16), mat);
      body2.position.y = -rR * 0.90;
      g.add(body2); parts.push(body2);
      var neck = new T.Mesh(tubeGeo([new T.Vector3(0, 0.02, 0), new T.Vector3(0, -0.05, 0)], rR * 0.60, rR * 0.92, 14),
        smat(o.shoulder || '#c3d98c', { rough: 0.8 }));
      g.add(neck); parts.push(neck);
      var tail = new T.Mesh(tubeGeo([new T.Vector3(0, -rR * 1.66, 0), new T.Vector3(0.008, -rR * 2.1, 0), new T.Vector3(0.016, -rR * 2.5, 0)], rR * 0.07, rR * 0.02, 6),
        smat(col, { rough: 0.85 }));
      g.add(tail); parts.push(tail);
      for (var h2 = 0; h2 < 10; h2++) {
        var ah = h2 / 10 * TAU;
        var hair2 = new T.Mesh(tubeGeo([new T.Vector3(0, -rR * 2.4, 0),
          new T.Vector3(Math.cos(ah) * rR * 0.22, -rR * 2.55, Math.sin(ah) * rR * 0.22),
          new T.Vector3(Math.cos(ah) * rR * 0.40, -rR * 2.72, Math.sin(ah) * rR * 0.40)], 0.0028, 0.001, 4), smat('#efe6cf', { rough: 0.9 }));
        g.add(hair2); parts.push(hair2);
      }
    } else if (kind === 'bulb') {
      var rB = o.r || 0.24, hB = o.h || 0.38;
      var profB = function (s) {
        var v = Math.sin(PI * Math.pow(clamp(s * 1.02 + 0.02, 0, 1), 0.72));
        return rB * (0.26 + 0.80 * Math.pow(v, 0.70)) * (1 - 0.68 * Math.pow(s, 2.4));
      };
      var bulb = new T.Mesh(revolve(profB, hB, 24, 22, {}), mat);
      g.add(bulb); parts.push(bulb);
      for (var q2 = 0; q2 < 3; q2++) {
        var sk = new T.Mesh(revolve(function (s) { return profB(s) * 1.025; }, hB * (0.92 - q2 * 0.05), 22, 12, {}),
          smat(o.skin || '#c99a5c', { rough: 0.9, transparent: true, opacity: 0.5 }));
        sk.position.y = -hB * (q2 * 0.03);
        g.add(sk); parts.push(sk);
      }
      var plate2 = new T.Mesh(ellip(rB * 0.72, 1, 0.20, 1, 16, 8), smat('#d9c49a', { rough: 0.95 }));
      plate2.position.y = -hB * 0.97;
      g.add(plate2); parts.push(plate2);
      for (var h3 = 0; h3 < 14; h3++) {
        var a3 = h3 / 14 * TAU;
        var hr = new T.Mesh(tubeGeo([new T.Vector3(0, -hB, 0), new T.Vector3(Math.cos(a3) * rB * 0.26, -hB - 0.03, Math.sin(a3) * rB * 0.26),
          new T.Vector3(Math.cos(a3) * rB * 0.44, -hB - 0.05, Math.sin(a3) * rB * 0.44)], 0.0032, 0.001, 4), smat('#efe6cf', { rough: 0.9 }));
        g.add(hr); parts.push(hr);
      }
    } else if (kind === 'long') {
      var rL = o.r || 0.065, lenL = o.len || 0.40;
      var profL = function (s) { return rL * Math.pow(1 - s, 0.55) * (0.5 + 0.6 * Math.sin(PI * Math.min(1, s * 1.5 + 0.2))) + 0.002; };
      var body3 = new T.Mesh(revolve(profL, lenL, 16, 20, { curve: 0.010 }), mat);
      g.add(body3); parts.push(body3);
      var crown = new T.Mesh(ellip(rL * 1.15, 1, 0.50, 1, 14, 8), smat(o.shoulder || '#cbbf92', { rough: 0.85 }));
      crown.position.y = 0.004;
      g.add(crown); parts.push(crown);
      for (var b3 = 0; b3 < 4; b3++) {
        var ab = R() * TAU, sb = 0.25 + R() * 0.4;
        var br = new T.Mesh(tubeGeo([new T.Vector3(0, -lenL * sb, 0),
          new T.Vector3(Math.cos(ab) * 0.022, -lenL * (sb + 0.07), Math.sin(ab) * 0.022),
          new T.Vector3(Math.cos(ab) * 0.042, -lenL * (sb + 0.14), Math.sin(ab) * 0.042)], 0.008, 0.002, 5), smat(shade(col, -0.03), { rough: 0.85 }));
        g.add(br); parts.push(br);
      }
    } else if (kind === 'rhizome') {
      var segs = 5, rr2 = o.r || 0.070;
      for (var m = 0; m < segs; m++) {
        var seg = new T.Mesh(ellip(rr2, 1.25, 0.86, 1, 14, 9), smat(m % 2 ? shade(col, 0.04) : col, { rough: 0.85 }));
        seg.position.set(-0.22 + m * 0.11, -0.02 + (m % 2 ? 0.010 : -0.006), 0);
        g.add(seg); parts.push(seg);
        var kn = new T.Mesh(ellip(rr2 * 0.24, 1, 1.2, 1, 8, 6), smat('#b79a6a', { rough: 0.9 }));
        kn.position.set(-0.22 + m * 0.11, rr2 * 0.66, 0);
        g.add(kn); parts.push(kn);
      }
      var tipR = new T.Mesh(tubeGeo([new T.Vector3(0.26, -0.02, 0), new T.Vector3(0.33, -0.03, 0.01), new T.Vector3(0.38, -0.02, 0.02)], rr2 * 0.6, 0.002, 6), smat(col, { rough: 0.85 }));
      g.add(tipR); parts.push(tipR);
    } else if (kind === 'tuber') {
      var n = o.n || 5, rT = o.r || 0.080;
      for (var k2 = 0; k2 < n; k2++) {
        var tx = (R() - 0.5) * 0.52, ty = -0.15 - R() * 0.13, tz = (R() - 0.5) * 0.06;
        var tub = new T.Mesh(ellip(rT * (0.8 + R() * 0.5), 1.15, 0.82, 0.7, 16, 11), smat(k2 % 2 ? '#b98a56' : '#ab7c4a', { rough: 0.85 }));
        tub.position.set(tx, ty, tz);
        tub.rotation.set(R() * 0.4, R() * 2, R() * 0.3);
        g.add(tub); parts.push(tub);
        for (var e2 = 0; e2 < 3; e2++) {
          var eye = new T.Mesh(ellip(rT * 0.10, 1, 0.5, 1, 6, 4), smat('#7d5a34', { rough: 0.95 }));
          eye.position.set(tx + (R() - 0.5) * rT * 1.2, ty + rT * 0.45, tz + rT * 0.42);
          g.add(eye); parts.push(eye);
        }
        var stolon = new T.Mesh(tubeGeo([new T.Vector3(0, 0.0, 0), new T.Vector3(tx * 0.5, ty * 0.55, tz * 0.5), new T.Vector3(tx, ty + 0.03, tz)], 0.007, 0.005, 4),
          smat('#cfc08a', { rough: 0.9 }));
        g.add(stolon); parts.push(stolon);
      }
    }
    return {
      group: g, parts: parts,
      set: function (k) {
        g.visible = k > 0.01;
        g.scale.set(Math.max(k, 0.001), Math.max(k, 0.001), Math.max(0.55 + 0.45 * k, 0.001));
      }
    };
  }

  /* root crop = cutaway root + the above-ground plant, kept on one axis */
  function rootCrop(o) {
    var outer = new T.Group();
    var top = o.top;
    var root = rootBody(o.rootKind, o.root || {});
    /* the crown sits at the soil line, so the root's shoulder shows there */
    root.group.position.y = o.rootLift == null ? 0.02 : o.rootLift;
    outer.add(root.group);
    outer.add(top.group);
    return {
      group: outer, root: root,
      update: function (t) {
        top.update(t);
        root.set(gr(t, o.rootA == null ? 0.48 : o.rootA, o.rootB == null ? 1 : o.rootB));
      }
    };
  }
  /* --------------------------------------------- extra blade outlines */
  function lobedShape(base, freq, depth, phase) {
    return function (s) {
      var w = base(s);
      var notch = 0.5 + 0.5 * Math.cos(TAU * freq * s + (phase || 0));
      return w * (1 - depth * notch * sstep(0.02, 0.25, s) * (1 - sstep(0.82, 1, s)));
    };
  }
  SHAPES.lobed = lobedShape(SHAPES.round, 3, 0.45);
  SHAPES.lobed4 = lobedShape(SHAPES.round, 4, 0.52, 0.4);
  SHAPES.deep = lobedShape(SHAPES.ovate, 3, 0.62, 0.2);
  SHAPES.deep4 = lobedShape(SHAPES.ovate, 4, 0.68, 0.7);
  SHAPES.serrate = lobedShape(SHAPES.ovate, 9, 0.16);
  SHAPES.ruffle = lobedShape(SHAPES.spoon, 5, 0.30, 0.9);
  SHAPES.palmate = function (s) {
    var w = 0.52 * Math.pow(Math.sin(PI * Math.pow(s, 0.42)), 0.34) * (1 - 0.10 * s);
    var notch = 0.5 + 0.5 * Math.cos(TAU * 5 * s + 0.5);
    return w * (1 - 0.40 * notch * sstep(0.05, 0.3, s));
  };
  SHAPES.tri = function (s) { /* three-lobed, cut to the midrib */
    return lobedShape(SHAPES.ovate, 2, 0.55, 0.15)(s);
  };

  /* ============================================================ MINARI */
  function minari(o) {
    var g = new T.Group(), R = rng(o.seed || 601), stems = [], leaves = [];
    var n = o.n || 13;
    for (var i = 0; i < n; i++) {
      var az = i / n * TAU + R() * 0.5;
      var rad = 0.03 + R() * (o.spread || 0.28);
      var hh = (o.h || 0.72) * (0.55 + R() * 0.6);
      var lean = 0.10 + R() * 0.45;
      var pv = new T.Group();
      pv.position.set(Math.cos(az) * rad, 0, Math.sin(az) * rad);
      pv.rotation.y = PI / 2 - az;
      g.add(pv);
      var pts = [], p = new T.Vector3(0, -0.06, 0);
      var sn = 7;
      for (var s = 0; s <= sn; s++) {
        pts.push(p.clone());
        var k = s / sn;
        var ang = lean + 0.55 * k * k;
        p.add(new T.Vector3(0, Math.cos(ang) * hh / sn, Math.sin(ang) * hh / sn));
      }
      var st = new T.Mesh(tubeGeo(pts, 0.011, 0.008, 6), smat('#9dbb63', { rough: 0.7 }));
      pv.add(st);
      stems.push({ pv: pv, st: st, a: 0.10 + i * 0.028, b: 0.52 + i * 0.028 });
      /* fine compound leaves in 2–3 tiers along the top half */
      for (var f = 0; f < 3; f++) {
        var kk = 0.45 + f * 0.22;
        var y = -0.06 + hh * kk;
        var zz = Math.sin(lean * kk + 0.55 * kk * kk) * hh * kk * 0.5;
        var la = az + (f - 1) * 1.6;
        var lp = new T.Group();
        lp.position.set(0, y, zz);
        lp.rotation.y = PI / 2 - la;
        lp.rotation.x = 0.7 - f * 0.1;
        pv.add(lp);
        for (var q = 0; q < 3; q++) {
          var qa = (q - 1) * 0.85;
          var lf = new T.Mesh(leafGeo({ shape: 'pinna', len: 0.075, asp: 1.0, cup: 0.24, arch: 0.3, wave: 0.18, waveF: 3, rib: 0.01, nu: 10, nv: 6 }),
            leafMat('#ffffff', o.map, 0.6));
          lf.position.set(Math.sin(qa) * 0.02, 0, Math.cos(qa) * 0.02);
          lf.rotation.set(-1.15, qa, 0);
          lp.add(lf);
          leaves.push({ m: lf, a: 0.26 + i * 0.02 + f * 0.05, b: 0.86 });
        }
      }
    }
    return {
      group: g, update: function (t) {
        stems.forEach(function (e) {
          var s = gr(t, e.a, e.b);
          e.pv.visible = s > 0.01;
          e.st.scale.set(0.7 + 0.3 * s, Math.max(s, 0.001), 0.7 + 0.3 * s);
        });
        leaves.forEach(function (e) {
          var s = gr(t, e.a, e.b);
          e.m.visible = s > 0.05;
          e.m.scale.setScalar(Math.max(s, 0.001));
        });
      }
    };
  }

  /* ============================================================ GOSARI */
  function gosari(o) {
    var g = new T.Group(), R = rng(o.seed || 701), fronds = [];
    var fN = o.n || 5;
    for (var f = 0; f < fN; f++) {
      var az = f / fN * TAU + R() * 0.4;
      var base = new T.Group();
      base.position.set(Math.cos(az) * 0.13, 0, Math.sin(az) * 0.13);
      base.rotation.y = PI / 2 - az;
      g.add(base);
      var segs = [], parent = base, N = 11;
      for (var i = 0; i < N; i++) {
        var seg = new T.Group();
        if (i > 0) seg.position.y = 0.115 * (1 - 0.035 * i);
        parent.add(seg);
        var w = 0.021 - i * 0.0013;
        var m = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(0, 0.06, 0), new T.Vector3(0, 0.118, 0)], Math.max(w * 0.75, 0.002), Math.max(w, 0.002), 5),
          smat(o.stemColor || '#86a95a', { rough: 0.8 }));
        seg.add(m);
        var pinnae = [];
        if (i >= 2) {
          for (var q = 0; q < 2; q++) {
            var pa = (q ? 1 : -1) * 1.15;
            var pl = 0.135 * (1 - i * 0.055);
            var pp = new T.Group();
            pp.rotation.y = pa;
            pp.position.y = 0.06;
            seg.add(pp);
            var pm = new T.Mesh(leafGeo({ shape: 'pinna', len: pl, asp: 1.25, cup: 0.30, arch: 0.42, wave: 0.22, waveF: 4, rib: 0.02, nu: 12, nv: 7 }),
              leafMat('#ffffff', o.map, 0.6));
            pm.rotation.x = -1.05;
            pp.add(pm);
            pinnae.push(pm);
          }
        }
        segs.push({ g: seg, pinnae: pinnae });
        parent = seg;
      }
      fronds.push({ base: base, segs: segs, a: 0.10 + f * 0.03, b: 0.68 + f * 0.03 });
    }
    return {
      group: g, update: function (t) {
        fronds.forEach(function (fr) {
          var open = gr(t, fr.a, fr.b);
          var vis = gr(t, 0.06, 0.20);
          fr.base.visible = vis > 0.01;
          fr.base.scale.setScalar(Math.max(vis, 0.001));
          for (var i = 0; i < fr.segs.length; i++) {
            var sg = fr.segs[i];
            /* a young fiddlehead is a tight coil; it unrolls as it grows */
            var coil = (1 - open);
            sg.g.rotation.x = coil * (i < 7 ? 0.42 : 0.16) + open * (i > 4 ? 0.04 : 0);
          }
          for (var j = 0; j < fr.segs.length; j++) {
            var pn = fr.segs[j].pinnae;
            for (var q = 0; q < pn.length; q++) {
              var ps = gr(open, 0.25, 0.95);
              pn[q].visible = ps > 0.03;
              pn[q].scale.setScalar(Math.max(ps, 0.001));
            }
          }
        });
      }
    };
  }

  /* ============================================================ DUREUP */
  function dureup(o) {
    var g = new T.Group(), R = rng(o.seed || 801);
    var stalk = new T.Mesh(tubeGeo([new T.Vector3(0, -0.03, 0), new T.Vector3(0.01, 0.25, 0), new T.Vector3(0.02, 0.52, 0.01)], 0.055, 0.042, 9),
      smat(o.barkColor || '#8a7c4a', { rough: 0.9 }));
    g.add(stalk);
    var buds = [];
    for (var b = 0; b < 3; b++) {
      var az = b / 3 * TAU + 0.5;
      var bg = new T.Group();
      bg.position.set(Math.cos(az) * 0.05, 0.50, Math.sin(az) * 0.05);
      bg.rotation.y = PI / 2 - az;
      g.add(bg);
      var sheaths = [], leaflets = [];
      for (var c = 0; c < 6; c++) {
        var ca = c / 6 * TAU;
        var sh = new T.Mesh(tubeGeo([new T.Vector3(0, 0, 0), new T.Vector3(Math.cos(ca) * 0.012, 0.10, Math.sin(ca) * 0.012),
          new T.Vector3(Math.cos(ca) * 0.030, 0.20, Math.sin(ca) * 0.030)], 0.020, 0.006, 5),
          smat(pick('#93794a', '#a9935a', R()), { rough: 0.85 }));
        bg.add(sh);
        sheaths.push(sh);
      }
      var rachis = new T.Group();
      bg.add(rachis);
      for (var l = 0; l < 5; l++) {
        var la = (l - 2) * 0.5;
        var lp = new T.Group();
        lp.rotation.y = la;
        lp.rotation.x = -0.35;
        lp.position.y = 0.05 + Math.abs(l - 2) * 0.018;
        rachis.add(lp);
        var mm = new T.Mesh(leafGeo({ shape: 'ovate', len: 0.15, asp: 1.0, cup: 0.28, arch: 0.4, rib: 0.03, wave: 0.12, waveF: 3, nu: 12, nv: 8 }),
          leafMat('#ffffff', o.map, 0.6));
        mm.rotation.x = -1.05 + Math.abs(l - 2) * 0.10;
        lp.add(mm);
        leaflets.push(mm);
      }
      buds.push({ g: bg, sheaths: sheaths, leaflets: leaflets });
    }
    return {
      group: g, update: function (t) {
        var ss = gr(t, 0.03, 0.36);
        stalk.visible = ss > 0.01;
        stalk.scale.set(0.72 + 0.28 * ss, Math.max(ss, 0.001), 0.72 + 0.28 * ss);
        var open = gr(t, 0.38, 0.78);
        buds.forEach(function (bd, i) {
          bd.g.visible = gr(t, 0.08 + i * 0.02, 0.3) > 0.02;
          bd.sheaths.forEach(function (sh2) {
            sh2.rotation.z = open * 0.5;
            sh2.visible = open < 0.95;
          });
          var ls = gr(t, 0.5, 0.95);
          bd.leaflets.forEach(function (lf) {
            lf.visible = ls > 0.02;
            lf.scale.setScalar(Math.max(ls, 0.001));
          });
        });
      }
    };
  }

  /* ========================================================= ROSE FEATH */
  /* carrot / coriander / naengi: a rosette of compound (pinnate) leaves. */
  function featherRosette(o) {
    var g = new T.Group(), R = rng(o.seed || 88), list = [];
    var n = o.n || 12;
    for (var i = 0; i < n; i++) {
      var f = i / Math.max(1, n - 1);
      var az = (o.az0 || 0) + i * GOLD + (R() - 0.5) * 0.25;
      var len = lerp(o.lenMin || 0.26, o.len || 0.48, Math.pow(1 - f, 0.8)) * (1 + (R() - 0.5) * 0.12);
      var tilt = lerp(o.tiltIn == null ? 0.22 : o.tiltIn, o.tiltOut == null ? 1.0 : o.tiltOut, Math.pow(1 - f, 1.1)) + (R() - 0.5) * 0.13;
      list.push(addCompound(g, {
        az: az, tilt: tilt, dist: 0.012 + (o.dist || 0.04) * Math.sqrt(1 - f), y: f * 0.02,
        len: len, petiole: (o.petiole || 0.10) * (0.4 + 0.8 * (1 - f)), pw: o.pw || 0.007,
        pairs: o.pairs || 4, leafA: (o.leafA || 0.075) * (0.9 + R() * 0.25), leafAsp: o.leafAsp || 0.9,
        leafShape: o.leafShape || 'pinna', angle: o.angle == null ? 1.05 : o.angle, lift: 0.25,
        arch: o.arch == null ? 0.30 : o.arch, map: o.map, stemColor: o.stemColor || '#6f9a4a',
        sub: o.sub || 0,
        a: 0.10 + (1 - f) * 0.10 + R() * 0.05, b: 0.60 + f * 0.26
      }));
    }
    var seed = o.noSeed ? null : seedObject();
    if (seed) g.add(seed.g);
    var fls = [];
    (o.flowers || []).forEach(function (fl) {
      var az = fl.az == null ? R() * TAU : fl.az;
      var hh = fl.h == null ? 0.5 : fl.h;
      var fg = new T.Group();
      var st = new T.Mesh(tubeGeo(spine({ len: hh, lean: fl.lean || 0.1, bend: 0.1, az: az, steps: 6 }),
        fl.stemR || 0.006, (fl.stemR || 0.006) * 0.8, 4), smat('#7fa653', { rough: 0.85 }));
      fg.add(st);
      var head = makeFlower(fl.kind || 'umbel', fl.size || 0.034, fl.color || '#fdfcf5', fl.center, fl.petals);
      head.position.y = hh;
      fg.add(head);
      g.add(fg);
      fls.push({ g: fg, a: fl.a == null ? 0.78 : fl.a, b: fl.b == null ? 0.98 : fl.b });
    });
    return {
      group: g, update: function (t) {
        if (seed) seed.set(t);
        for (var i = 0; i < list.length; i++) {
          var e = list[i];
          e.set(gr(t, e.a, e.b));
        }
        for (var q = 0; q < fls.length; q++) {
          var f = fls[q], sc = gr(t, f.a, f.b);
          f.g.visible = sc > 0.02;
          f.g.scale.setScalar(Math.max(sc, 0.001));
        }
      }
    };
  }
  var MD = {
    lettuce: {"id": "lettuce", "ko": "상추", "en": "Lettuce", "e": "🥬", "cat": "leaf", "L": ["씨앗", "떡잎", "본잎", "겹겹 잎", "수확"], "LE": ["Seed", "Cotyledon", "True leaves", "Layered head", "Harvest"], "D": ["상추 씨는 빛을 좋아해 흙 위에 살짝 눌러만 주세요.", "떡잎 두 장이 벌어지면 볕 좋은 곳에서 물만 주세요.", "본잎이 3~4장 나오면 15cm 간격으로 솎아 줍니다.", "겉잎부터 한 장씩 뜯어 먹으면 속잎이 계속 올라옵니다.", "아침에 수확해 키친타월과 밀봉하면 일주일은 싱싱합니다."], "DE": ["Lettuce seed needs light — press it in, do not bury it.", "Once the two cotyledons open, keep it in sun and water only.", "At three or four true leaves, thin to 15 cm.", "Pick the outer leaves first and the heart keeps coming.", "Harvest in the morning; store with a paper towel — a week fresh."], "S": "중부 3~4월·8~9월 파종 · 5~6주 뒤 수확 · 볕 좋은 곳", "SE": "Central Korea: sow Mar–Apr / Aug–Sep · harvest in 5–6 weeks · full sun", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    baechu: {"id": "baechu", "ko": "배추", "en": "Napa Cabbage", "e": "🥬", "cat": "leaf", "L": ["씨앗", "떡잎", "겉잎", "속차기", "수확"], "LE": ["Seed", "Cotyledon", "Outer leaves", "Heading", "Harvest"], "D": ["배추 씨는 20~25℃에서 사흘이면 싹이 트는 빠른 씨앗입니다.", "떡잎이 벌어지면 볕을 듬뿍, 물은 흙이 마를 때만 주세요.", "잎이 6~8장이면 30cm 간격으로 옮겨 심습니다.", "속잎이 겉잎을 감싸며 결구가 시작됩니다.", "속이 꽉 찼을 때 수확. 신문지로 세워 두면 1~2개월 갑니다."], "DE": ["Napa cabbage germinates in about three days at 20–25 °C.", "Give it full sun and water only when the soil dries.", "At six to eight leaves, transplant to 30 cm spacing.", "The inner leaves start wrapping the outer ones.", "Cut when firm; stand it in newspaper for one to two months."], "S": "중부 8월 말~9월 파종 · 11월 수확 · 김장용 · 서늘한 기후", "SE": "Central Korea: sow late Aug–Sep · harvest Nov · for kimjang · cool weather", "pdf": "kfood_pdf_baechu_gubi.pdf", "pl": "배추 고르기·국산 구별 PDF", "ple": "Cabbage buying guide PDF (Korean)", "root": false, "water": false},
    daepa: {"id": "daepa", "ko": "대파", "en": "Green Onion", "e": "🌿", "cat": "leaf", "L": ["씨앗·모종", "실파", "북주기", "연백부", "수확"], "LE": ["Seed", "Slips", "Hilling", "White base", "Harvest"], "D": ["대파는 씨로도 모종으로도 시작합니다. 뿌리를 살짝 다듬어 심어요.", "가느다란 실파가 올라옵니다. 흙을 조금씩 북돋아 주세요.", "잎이 5~6장이면 북주기로 흰 부분을 길게 만듭니다.", "흰 대가 굵어지고 잎이 진한 초록으로 올라옵니다.", "뿌리째 뽑아 쓰고, 남은 흰 부분은 3개월 냉동 보관합니다."], "DE": ["Start green onion from seed or slips; trim the roots a little.", "Thin green shoots come up — hill a little soil around them.", "At five or six leaves, hill up so the white part grows longer.", "The white base thickens and the leaves turn deep green.", "Pull as needed; freeze the white parts for up to three months."], "S": "중부 3~4월·9월 파종 · 6~7월·이듬해 봄 수확 · 노지 월동", "SE": "Central Korea: sow Mar–Apr / Sep · harvest Jun–Jul or next spring · hardy outdoors", "pdf": "kfood_pdf_daepa.pdf", "pl": "대파 손질·보관 PDF", "ple": "Green onion storage PDF (Korean)", "root": false, "water": false},
    jjokpa: {"id": "jjokpa", "ko": "쪽파", "en": "Small Scallion", "e": "🧅", "cat": "leaf", "L": ["씨앗·쪽파", "싹", "잎", "분얼", "수확"], "LE": ["Seed", "Sprout", "Leaves", "Clumping", "Harvest"], "D": ["쪽파는 씨로도, 알뿌리로도 심습니다. 김장철엔 포기째 심어요.", "가느다란 싹이 여러 개 올라옵니다.", "잎이 가늘고 길게 자라며 포기가 늘어납니다.", "한 포기에서 여러 갈래로 갈라집니다.", "뿌리째 뽑아 김장·파김치에. 흰 부분이 통통할 때가 좋아요."], "DE": ["Grow small scallions from seed or sets; plant in clumps for kimjang.", "Several thin shoots come up together.", "Leaves grow long and slender as the clump fills out.", "One clump splits into many stems.", "Pull whole for kimchi — best when the white base is plump."], "S": "중부 3~4월·8~9월 파종 · 60일 뒤 수확 · 서늘한 기후", "SE": "Central Korea: sow Mar–Apr / Aug–Sep · 60 days · cool weather", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    gat: {"id": "gat", "ko": "갓", "en": "Mustard Greens", "e": "🌿", "cat": "leaf", "L": ["씨앗", "떡잎", "본잎", "잎 넓어짐", "수확"], "LE": ["Seed", "Cotyledon", "True leaves", "Broad leaves", "Harvest"], "D": ["갓은 씨를 흩어 뿌리면 사흘이면 싹이 올라옵니다.", "떡잎이 벌어지면 10cm 간격으로 솎아 주세요.", "거친 톱니 잎이 올라오고 잎자루가 자랍니다.", "잎이 넓게 퍼지고 매운 향이 짙어집니다.", "20cm 전후에 뿌리째 뽑아 김치·겉절이에. 잎이 클수록 매워요."], "DE": ["Scatter mustard seed and it is up in three days.", "Thin to 10 cm once the cotyledons open.", "Toothed leaves rise on lengthening stalks.", "Leaves spread wide and the peppery scent deepens.", "Pull at about 20 cm for kimchi — bigger leaves get hotter."], "S": "중부 3~4월·8~10월 파종 · 25~40일 수확 · 서늘한 기후", "SE": "Central Korea: sow Mar–Apr / Aug–Oct · 25–40 days · cool weather", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    yeolmu: {"id": "yeolmu", "ko": "열무", "en": "Yeolmu Radish Greens", "e": "🥗", "cat": "leaf", "L": ["씨앗", "떡잎", "잎", "뿌리", "수확"], "LE": ["Seed", "Cotyledon", "Leaves", "Root", "Harvest"], "D": ["열무는 씨를 줄뿌림하고 흙을 얇게 덮습니다.", "떡잎이 벌어지면 5cm 간격으로 솎아 주세요.", "잎이 크게 펼쳐지고 잎자루가 연한 초록입니다.", "땅속에 작은 무가 생깁니다. 단면으로 보세요.", "30일 전후 잎이 연할 때 뿌리째 뽑아 열무김치에."], "DE": ["Sow yeolmu in shallow rows and cover lightly.", "Thin to 5 cm as the cotyledons open.", "Big leaves spread on pale green stems.", "A small radish forms underground — see the cutaway.", "At about 30 days pull roots and all for yeolmu kimchi."], "S": "중부 4~8월 파종 · 25~40일 수확 · 여름에도 잘 자람", "SE": "Central Korea: sow Apr–Aug · 25–40 days · grows well in summer", "pdf": null, "pl": null, "ple": null, "root": true, "water": false},
    cheonggyeongchae: {"id": "cheonggyeongchae", "ko": "청경채", "en": "Bok Choy", "e": "🥬", "cat": "leaf", "L": ["씨앗", "떡잎", "본잎", "속차기", "수확"], "LE": ["Seed", "Cotyledon", "True leaves", "Hearting", "Harvest"], "D": ["청경채는 씨를 1cm 간격으로 줄뿌림합니다.", "떡잎이 벌어지면 10cm 간격으로 솎아 주세요.", "흰 잎자루가 굵어지고 둥근 잎이 올라옵니다.", "속잎이 모여 작은 결구를 만듭니다.", "20cm 전후 포기째 뽑아 쌈·볶음에. 아삭한 잎자루가 핵심."], "DE": ["Sow bok choy in shallow rows about 1 cm apart.", "Thin to 10 cm as the cotyledons open.", "White stalks thicken under rounded leaves.", "Inner leaves gather into a small head.", "Pull whole at about 20 cm — the crisp white stalk is the point."], "S": "중부 3~4월·8~9월 파종 · 30~40일 수확 · 서늘한 기후", "SE": "Central Korea: sow Mar–Apr / Aug–Sep · 30–40 days · cool weather", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    kale: {"id": "kale", "ko": "케일", "en": "Kale", "e": "🥬", "cat": "leaf", "L": ["씨앗", "싹", "잎", "겹겹 잎", "수확"], "LE": ["Seed", "Sprout", "Leaves", "Ruffled rosette", "Harvest"], "D": ["케일은 씨를 뿌리고 5cm 간격으로 솎으며 기릅니다.", "싹이 올라오면 볕을 충분히, 물은 흙이 마르면.", "곱슬거리는 잎이 돌려 나며 자랍니다.", "잎이 겹겹이 달리고 서리 맞으면 더 답니다.", "겉잎부터 뜯어 20~30cm로 자란 잎을 수확합니다."], "DE": ["Sow kale and thin to 5 cm as it grows.", "Give it full sun; water when the soil dries.", "Curly leaves come up in a ring around the stem.", "Leaves layer up and turn sweeter after a frost.", "Pick the lower leaves from 20–30 cm tall plants."], "S": "중부 3~4월·8월 파종 · 60~80일 수확 · 서리 지나면 단맛", "SE": "Central Korea: sow Mar–Apr / Aug · 60–80 days · sweeter after frost", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    geunde: {"id": "geunde", "ko": "근대", "en": "Swiss Chard", "e": "🥬", "cat": "leaf", "L": ["씨앗", "떡잎", "본잎", "잎 굵어짐", "수확"], "LE": ["Seed", "Cotyledon", "True leaves", "Bold leaves", "Harvest"], "D": ["근대 씨는 2~3알씩 심고 20cm 간격을 둡니다.", "떡잎이 벌어지면 하나만 남기고 솎아 주세요.", "붉은 잎자루가 길게 올라옵니다.", "잎이 크게 펼쳐지고 잎자루가 굵어집니다.", "바깥 잎부터 잎자루를 남기고 따면 계속 나옵니다."], "DE": ["Sow two or three chard seeds per hole at 20 cm spacing.", "Thin to the strongest seedling once cotyledons open.", "Red stalks rise and lengthen.", "Leaves spread wide and the stalks thicken.", "Cut outer leaves, leaving the stalk base, and more follow."], "S": "중부 3~5월·8월 파종 · 50~60일 수확 · 볕 좋고 물 넉넉히", "SE": "Central Korea: sow Mar–May / Aug · 50–60 days · sun and steady water", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    buchu: {"id": "buchu", "ko": "부추", "en": "Garlic Chives", "e": "🌿", "cat": "leaf", "L": ["씨앗·포기", "새싹", "잎", "포기 늘기", "수확"], "LE": ["Seed", "Sprout", "Blades", "Spreading", "Harvest"], "D": ["부추는 씨보다 포기나누기로 심으면 빨리 자랍니다.", "가느다란 잎이 여러 장 올라옵니다.", "잎이 길게 뻗고 베면 다시 올라옵니다.", "포기가 늘어나며 통통해집니다.", "잎을 5cm 남기고 베어 겉절이·부추전에. 삼일이면 다시 자라요."], "DE": ["Garlic chives come faster from divisions than seed.", "Several thin blades rise together.", "Blades run long and grow back after cutting.", "The clump multiplies and thickens.", "Cut leaving 5 cm and it regrows within days."], "S": "중부 3~4월·9월 심기 · 1~2달 뒤부터 계속 수확 · 다년생", "SE": "Central Korea: plant Mar–Apr / Sep · harvest from 1–2 months · perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    gosu: {"id": "gosu", "ko": "고수", "en": "Coriander", "e": "🌿", "cat": "leaf", "L": ["씨앗", "새싹", "잎", "하얀 꽃", "수확"], "LE": ["Seed", "Sprout", "Feathery leaves", "White flowers", "Harvest"], "D": ["고수는 씨 두 알씩 심고 발아까지 물을 말리지 마세요.", "새싹이 올라오면 볕 좋은 곳에서 키웁니다.", "잘게 갈라진 잎이 나고 향이 시작됩니다.", "흰 꽃이 산형으로 모여 핍니다.", "꽃 피기 전 잎을 따 생으로. 꽃이 피면 향과 식감이 달라져요."], "DE": ["Sow two coriander seeds per spot and keep them damp until they rise.", "Give the seedlings your sunniest spot.", "Fine-cut leaves come up and the scent starts.", "White flowers gather in umbels.", "Pick leaves before flowering; after that the plant changes."], "S": "중부 4~5월·8~9월 파종 · 40~55일 수확 · 볕·서늘한 기후", "SE": "Central Korea: sow Apr–May / Aug–Sep · 40–55 days · sun, cool weather", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    kkaennip: {"id": "kkaennip", "ko": "잎들깨", "en": "Perilla", "e": "🍃", "cat": "leaf", "L": ["씨앗", "떡잎", "본잎", "잎 무성", "수확"], "LE": ["Seed", "Cotyledon", "True leaves", "Leafy", "Harvest"], "D": ["잎들깨는 씨를 뿌려 25cm 간격으로 솎으며 키웁니다.", "떡잎이 벌어지면 볕을 충분히, 물은 아껴 주세요.", "톱니 가장자리 잎이 마주 나며 향이 올라옵니다.", "잎이 두툼해지고 잎자루가 길어집니다.", "아래 잎부터 따서 쌈·장아찌에. 잎이 작을 때가 향이 좋아."], "DE": ["Sow perilla and thin to 25 cm as it grows.", "Full sun once cotyledons open, and water sparingly.", "Toothed leaves pair up on the stem and the scent rises.", "Leaves thicken and the stalks lengthen.", "Pick the lower leaves for wraps and pickles — small leaves smell best."], "S": "중부 4월 말~5월 파종 · 60일 뒤부터 수확 · 볕·물은 적당히", "SE": "Central Korea: sow late Apr–May · pick from 60 days · sun, moderate water", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    spinach: {"id": "spinach", "ko": "시금치", "en": "Spinach", "e": "🥬", "cat": "namul", "L": ["씨앗", "떡잎", "본잎", "잎 넓어짐", "수확"], "LE": ["Seed", "Cotyledon", "True leaves", "Broad leaves", "Harvest"], "D": ["시금치 씨는 껍질이 단단해 하루 물에 불려 심으면 빨라요.", "떡잎이 나오면 10cm 간격으로 솎아 줍니다.", "본잎이 나오고 붉은 잎자루가 올라옵니다.", "잎이 넓고 두툼해지며 겨울을 나면 더 답니다.", "20~25cm면 뿌리째 뽑아 데칩니다. 찬물에 헹구면 아삭합니다."], "DE": ["Spinach seed has a hard coat — soak it overnight.", "Thin to 10 cm as the cotyledons show.", "True leaves come up on pinkish stems.", "Leaves widen and thicken; a winter in the ground sweetens them.", "At 20–25 cm lift roots and all, blanch and rinse in cold water."], "S": "중부 3~4월·9~10월 파종 · 30~50일 수확 · 서늘한 기후", "SE": "Central Korea: sow Mar–Apr / Sep–Oct · 30–50 days · cool weather", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    ssukgat: {"id": "ssukgat", "ko": "쑥갓", "en": "Crown Daisy", "e": "🌼", "cat": "namul", "L": ["씨앗", "떡잎", "잎 펴짐", "꽃", "수확"], "LE": ["Seed", "Cotyledon", "Leaves", "Flower", "Harvest"], "D": ["쑥갓은 씨를 흩어 뿌리면 일주일이면 싹이 올라옵니다.", "떡잎이 나오면 10cm 간격으로 솎아 줍니다.", "깊게 갈라진 잎이 사방으로 퍼집니다.", "노란 꽃이 피면 조금 쌉싸름해집니다.", "20cm 전후에서 줄째 잘라 쓰면 옆순이 다시 올라옵니다."], "DE": ["Scatter crown daisy seed and it is up within a week.", "Thin to 10 cm once the cotyledons appear.", "Deeply cut leaves spread in every direction.", "Yellow flowers open and the leaves turn a little bitter.", "Cut stems at about 20 cm and side shoots come back."], "S": "중부 4~5월·8~9월 파종 · 30~40일 수확 · 서늘하고 습한 곳", "SE": "Central Korea: sow Apr–May / Aug–Sep · 30–40 days · cool, moist soil", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    chwinamul: {"id": "chwinamul", "ko": "취나물", "en": "Chwinamul (Aster)", "e": "🍃", "cat": "namul", "L": ["씨앗", "싹", "잎 펴짐", "잎자루", "수확"], "LE": ["Seed", "Shoot", "Leaves", "Stalks", "Harvest"], "D": ["취나물은 씨를 뿌리거나 포기나누기로 번식합니다.", "이른 봄 싹이 땅을 뚫고 올라옵니다.", "세모꼴 잎이 펼쳐지고 가장자리가 톱니처럼 갈라집니다.", "잎자루가 길어지며 잎이 도톰해집니다.", "연한 잎을 5~6장 남기고 따서 데쳐 무칩니다."], "DE": ["Grow chwinamul from seed, or divide an established clump.", "In early spring the shoots push through the soil.", "Triangular leaves open with toothed edges.", "The leaf stalks lengthen and the leaves thicken.", "Pick the tender leaves, leaving five or six, blanch and season."], "S": "중부 3~4월 파종·포기나누기 · 5~6월 채취 · 반음지·다년생", "SE": "Central Korea: sow or divide Mar–Apr · pick May–Jun · half shade, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    chamnamul: {"id": "chamnamul", "ko": "참나물", "en": "Chamnamul", "e": "🍃", "cat": "namul", "L": ["씨앗", "새순", "잎 펴짐", "향 짙어짐", "수확"], "LE": ["Seed", "Shoots", "Leaves", "Aromatic", "Harvest"], "D": ["참나물은 씨를 뿌리거나 포기나누기로 번식합니다.", "이른 봄 연한 싹이 올라옵니다.", "세 갈래로 갈라진 잎이 펼쳐집니다.", "잎자루가 길어지고 향이 짙어집니다.", "연한 잎만 따서 생으로 무치거나 데쳐 나물로 냅니다."], "DE": ["Grow chamnamul from seed or by dividing a clump.", "Tender shoots rise in early spring.", "Leaves split into three leaflets as they open.", "The stems lengthen and the scent deepens.", "Pick tender leaves and dress them raw, or blanch briefly."], "S": "중부 3~4월 파종 · 5~6월 채취 · 반음지·습한 곳·다년생", "SE": "Central Korea: sow Mar–Apr · pick May–Jun · half shade, moist, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    gomchwi: {"id": "gomchwi", "ko": "곰취", "en": "Gomchwi (Ligularia)", "e": "🍃", "cat": "namul", "L": ["씨앗", "새순", "잎 펴짐", "잎 커짐", "수확"], "LE": ["Seed", "Shoots", "Leaves", "Bold leaves", "Harvest"], "D": ["곰취는 씨를 뿌리거나 포기나누기로 번식합니다.", "뿌리에서 새순이 올라옵니다.", "크고 둥근 잎이 펼쳐지고 가장자리가 톱니처럼 갈라집니다.", "잎자루가 길게 뻗어 잎이 커집니다.", "연한 잎을 따서 쌈이나 데쳐 나물로. 억세지기 전에."], "DE": ["Grow gomchwi from seed or by dividing the clump.", "New shoots come up from the root.", "Large round leaves open with toothed edges.", "Long leaf stalks push out and the leaves size up.", "Pick tender leaves for wraps or blanched namul, before they harden."], "S": "중부 3~4월 파종·9~10월 이식 · 5~6월 채취 · 반음지·다년생", "SE": "Central Korea: sow Mar–Apr, transplant Sep–Oct · pick May–Jun · half shade, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    meowi: {"id": "meowi", "ko": "머위", "en": "Butterbur", "e": "🌼", "cat": "namul", "L": ["뿌리", "꽃대", "꽃", "큰 잎", "수확"], "LE": ["Root", "Flower stalk", "Flower", "Big leaves", "Harvest"], "D": ["머위는 땅속 뿌리로 퍼집니다. 이른 봄 꽃이 먼저 핍니다.", "잎이 나기 전에 꽃대가 올라옵니다.", "노란 꽃이 꽃대마다 피어납니다.", "꽃이 진 뒤 큰 둥근 잎이 펼쳐집니다.", "잎과 꽃대를 데쳐 나물로. 잎은 살짝 쌉싸름합니다."], "DE": ["Butterbur spreads by root — its flowers come first in spring.", "The flower stalk rises before the leaves.", "Yellow flowers open on each stalk.", "After flowering, big round leaves unfold.", "Blanch the leaves and stalks; the leaves are mildly bitter."], "S": "중부 3월 개화·4~5월 채취 · 습한 그늘·다년생", "SE": "Central Korea: flowers March, pick Apr–May · moist shade, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    myeonginamul: {"id": "myeonginamul", "ko": "명이나물", "en": "Myeonginamul (Wild Garlic)", "e": "🍃", "cat": "namul", "L": ["알뿌리", "싹", "잎", "잎 두툼", "수확"], "LE": ["Bulb", "Shoot", "Leaves", "Thick leaves", "Harvest"], "D": ["명이나물은 알뿌리로 심습니다. 산마늘이라 반음지가 좋아요.", "이른 봄 싹이 올라옵니다.", "넓은 타원 잎이 두세 장 펼쳐집니다.", "잎이 도톰해지고 잎자루가 길어집니다.", "잎을 따서 장아찌나 쌈으로. 뿌리를 남기면 다시 올라옵니다."], "DE": ["Plant myeonginamul from bulbs; wild garlic likes half shade.", "Shoots rise in early spring.", "Two or three broad oval leaves open.", "The leaves thicken and the stalks lengthen.", "Pick leaves for pickles or wraps — leave the bulb and it returns."], "S": "중부 3~4월 싹 · 9~10월 정식 · 반음지·부엽토·다년생", "SE": "Central Korea: shoots Mar–Apr, plant Sep–Oct · half shade, leaf mould, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    bangpung: {"id": "bangpung", "ko": "방풍나물", "en": "Bangpungnamul (Hogfennel)", "e": "🌿", "cat": "namul", "L": ["씨앗", "떡잎", "잎 펴짐", "잎 두툼", "수확"], "LE": ["Seed", "Cotyledon", "Leaves", "Thick leaves", "Harvest"], "D": ["방풍은 씨를 뿌려 키웁니다. 싹이 더디니 물을 마르지 않게.", "떡잎이 나오면 15cm 간격으로 솎아 주세요.", "두툼하고 윤기 나는 잎이 퍼지고 가장자리가 잔톱니입니다.", "잎이 두꺼워지고 줄기가 단단해집니다.", "연한 잎을 따서 생으로 무치거나 데쳐 나물로 냅니다."], "DE": ["Grow bangpung from seed; it is slow, so keep the soil damp.", "Thin to 15 cm once the cotyledons show.", "Thick glossy leaves spread with finely toothed edges.", "Leaves thicken and the stems firm up.", "Pick tender leaves and dress them raw, or blanch them."], "S": "중부 3~4월·9월 파종 · 이듬해 4~5월 채취 · 배수 좋은 곳·다년생", "SE": "Central Korea: sow Mar–Apr / Sep · pick Apr–May next year · well-drained, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    samip: {"id": "samip", "ko": "삼잎국화", "en": "Cutleaf Coneflower", "e": "🌻", "cat": "namul", "L": ["씨앗", "새순", "세 갈래 잎", "키 자람", "수확"], "LE": ["Seed", "Shoots", "Three-lobed leaves", "Tall stem", "Harvest"], "D": ["삼잎국화는 씨를 뿌리거나 포기나누기로 번식합니다.", "이른 봄 새순이 올라옵니다.", "세 갈래로 갈라진 잎이 위로 펼쳐집니다.", "줄기가 키처럼 자라고 잎이 커집니다.", "연한 순을 데쳐 나물로. 여름엔 노란 꽃이 피어요."], "DE": ["Cutleaf coneflower grows from seed or by division.", "New shoots come up in early spring.", "Three-lobed leaves open upward.", "The stem grows tall and the leaves enlarge.", "Blanch the tender shoots; yellow flowers open in summer."], "S": "중부 3~4월 파종 · 4~6월 순 채취 · 볕·다년성·키가 큼", "SE": "Central Korea: sow Mar–Apr · pick shoots Apr–Jun · sun, tall perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    bujikkaengi: {"id": "bujikkaengi", "ko": "부지깽이나물", "en": "Bujikkaengi (Ulleungdo Aster)", "e": "💜", "cat": "namul", "L": ["씨앗·뿌리", "새순", "잎 펴짐", "꽃대", "수확"], "LE": ["Seed", "Shoots", "Leaves", "Flower stems", "Harvest"], "D": ["부지깽이나물은 씨를 뿌리거나 뿌리로 번식합니다.", "이른 봄 뿌리에서 새순이 올라옵니다.", "길쭉한 잎이 방석처럼 퍼집니다.", "잎이 도톰해지고 꽃대가 올라옵니다.", "연한 잎을 서너 장 남기고 따 데쳐 무칩니다."], "DE": ["Bujikkaengi grows from seed or from roots.", "New shoots rise from the roots in early spring.", "Long narrow leaves spread out like a cushion.", "Leaves thicken and the flower stems rise.", "Pick tender leaves, leaving three or four, and blanch them."], "S": "중부 3~4월 파종·뿌리 나누기 · 4~5월 채취 · 볕·배수·다년생", "SE": "Central Korea: sow or divide Mar–Apr · pick Apr–May · sun, well-drained, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    dureup: {"id": "dureup", "ko": "두릅", "en": "Dureup (Angelica Shoot)", "e": "🌱", "cat": "namul", "L": ["눈", "새순", "포엽 열림", "잎 펴짐", "수확"], "LE": ["Bud", "Shoot", "Sheath opening", "Leaves", "Harvest"], "D": ["두릅은 나무 가지에서 새순이 돋는 봄 나물입니다.", "단단한 눈이 부풀어 올라옵니다.", "갈색 겉껍질이 벌어지며 연두색 잎이 보입니다.", "새순이 잎으로 펼쳐지고 잎자루가 나옵니다.", "10cm 전후 연한 순을 잘라 데쳐 초고추장에 냅니다."], "DE": ["Dureup is the spring shoot of a tree, not a garden green.", "The hard bud swells on the branch.", "The brown sheath splits and pale green leaves show.", "The shoot opens into compound leaves.", "Cut the tender 10 cm shoots and blanch with a chilli-soy dip."], "S": "중부 4월 중순~5월 초 채취 · 반음지·나무 밑·다년생", "SE": "Central Korea: pick mid Apr–early May · half shade under trees, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    naengi: {"id": "naengi", "ko": "냉이", "en": "Naengi (Shepherds Purse)", "e": "🌱", "cat": "namul", "L": ["씨앗", "떡잎", "냉이 잎", "꽃", "수확"], "LE": ["Seed", "Cotyledon", "Rosette", "Flower", "Harvest"], "D": ["냉이는 이른 봄 들판에서 먼저 돋는 나물입니다.", "떡잎이 나오고 잎이 땅에 바짝 붙습니다.", "깃 모양으로 갈라진 잎이 방석처럼 퍼집니다.", "잎 사이로 흰 꽃이 작게 피어납니다.", "뿌리째 캐 씻어 데쳐 된장에 무칩니다. 뿌리가 향의 핵심입니다."], "DE": ["Shepherds purse is the first green of the Korean spring.", "Cotyledons appear and the leaves hug the ground.", "Feather-cut leaves spread like a cushion.", "Tiny white flowers open between the leaves.", "Lift roots and all, blanch and toss with doenjang. The root holds the scent."], "S": "중부 3~4월 싹 · 11월 파종 시 이듬해 봄 채취 · 다년생", "SE": "Central Korea: sprouts Mar–Apr · sow Nov for spring picking · perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    dallae: {"id": "dallae", "ko": "달래", "en": "Dallae (Wild Chive)", "e": "🧄", "cat": "namul", "L": ["알뿌리", "싹", "잎", "꽃", "수확"], "LE": ["Bulb", "Shoot", "Leaves", "Flower", "Harvest"], "D": ["달래는 알뿌리로 심습니다. 중부는 봄에 심어요.", "가느다란 잎 싹이 올라옵니다.", "잎이 두세 장으로 늘어지고 알뿌리가 통통해집니다.", "분홍 꽃이 알뿌리 옆에서 피어납니다.", "꽃이 피기 전 알뿌리째 캐 양념장에 무칩니다."], "DE": ["Plant dallae from small bulbs in spring.", "Thread-thin leaves come up.", "Two or three leaves arch over and the bulb plumps.", "Pink flowers open beside the bulb.", "Dig before the flowers open, wash and season — the scent peaks."], "S": "중부 3~4월·9월 심기 · 4~5월 채취 · 볕·배수·다년생", "SE": "Central Korea: plant Mar–Apr / Sep · pick Apr–May · sun, drainage, perennial", "pdf": null, "pl": null, "ple": null, "root": true, "water": false},
    ssuk: {"id": "ssuk", "ko": "쑥", "en": "Mugwort (Ssuk)", "e": "🌿", "cat": "namul", "L": ["뿌리", "싹", "잎 펴짐", "줄기", "채취"], "LE": ["Root", "Shoot", "Leaves", "Stems", "Harvest"], "D": ["쑥은 땅속 뿌리로 퍼집니다. 봄이면 같은 자리에서 올라와요.", "연한 새싹이 봄 볕에 돋아납니다.", "잎 밑에 흰 솜털이 깔리고 깊게 갈라진 잎이 폅니다.", "줄기가 길어지고 잎에 향이 가득합니다.", "꽃이 피기 전 어린 잎을 따 데쳐 쑥떡·쑥개떡에 넣습니다."], "DE": ["Mugwort spreads by underground runners and returns each spring.", "Pale new shoots rise into the spring sun.", "Silver fuzz lines the underside and deeply cut leaves open.", "Stems lengthen and the leaves fill with scent.", "Pick young leaves before flowering, blanch for mugwort rice cakes."], "S": "중부 3~4월 새순 · 4~5월 채취 · 볕·건조에 강함·다년생", "SE": "Central Korea: shoots Mar–Apr · pick Apr–May · sun, drought-hardy, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    minari: {"id": "minari", "ko": "미나리", "en": "Minari (Water Dropwort)", "e": "💧", "cat": "namul", "L": ["모종", "새순", "줄기", "잎", "수확"], "LE": ["Seedling", "New shoots", "Stems", "Leaves", "Harvest"], "D": ["미나리는 물기 많은 땅에서 자랍니다. 모종을 얕게 심어요.", "새순이 물 위로 올라옵니다.", "속이 빈 줄기가 옆으로 뻗으며 뿌리를 내립니다.", "잘게 갈라진 잎이 촘촘히 달립니다.", "줄기가 길게 뻗으면 뿌리째 뽑아 씻어 무칩니다."], "DE": ["Minari wants wet ground — set seedlings shallow in a damp bed.", "New shoots rise above the water.", "Hollow stems run sideways and root as they go.", "Fine, parsley-like leaves crowd the stems.", "Pull whole plants when stems run long, wash and dress."], "S": "중부 4~5월 정식 · 6~10월 수확 · 물·습지·다년생", "SE": "Central Korea: plant out Apr–May · harvest Jun–Oct · wet ground, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": true},
    gondeure: {"id": "gondeure", "ko": "곤드레", "en": "Gondeure (Korean Thistle)", "e": "🥀", "cat": "namul", "L": ["씨앗", "싹", "잎 펴짐", "가시 잎", "채취"], "LE": ["Seed", "Shoot", "Leaves", "Spiny leaves", "Harvest"], "D": ["곤드레는 씨를 뿌리거나 뿌리에서 새순을 받습니다.", "새싹이 올라오고 잎이 땅에 붙어 퍼집니다.", "잎이 크게 갈라지고 가장자리가 물결처럼 들쭉날쭉합니다.", "잎 뒷면이 희고 가장자리에 부드러운 가시가 생깁니다.", "연할 때 따 데쳐 곤드레밥에. 보랏빛 꽃이 피면 억세져요."], "DE": ["Grow gondeure from seed, or take shoots from the roots.", "Shoots rise and the leaves sit close to the ground.", "Leaves split wide with wavy, uneven edges.", "The underside turns white and soft spines form on the edges.", "Pick while tender for gondeure rice; purple flowers mean tough leaves."], "S": "중부 3~4월 파종 · 5~6월 채취 · 반음지·다년생", "SE": "Central Korea: sow Mar–Apr · pick May–Jun · half shade, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    gosari: {"id": "gosari", "ko": "고사리", "en": "Gosari (Bracken)", "e": "🌀", "cat": "namul", "L": ["뿌리줄기", "꼬리순", "풀리기", "잎 전개", "수확"], "LE": ["Rhizome", "Fiddlehead", "Unfurling", "Frond", "Harvest"], "D": ["고사리는 땅속 뿌리줄기에서 새순이 올라옵니다.", "꼬불꼬불 돌돌 말린 새순이 올라옵니다.", "꼬리순이 서서히 풀리며 잎이 보입니다.", "활짝 펴진 잎이 깃털 모양으로 나란히 달립니다.", "5월 초까지 연한 순만 딱딱한 부분 위에서 자릅니다."], "DE": ["Bracken comes up from an underground rhizome.", "The tightly coiled fiddlehead pushes through the soil.", "The coil slowly unwinds and the leaflets appear.", "The frond opens fully, leaflets in neat rows.", "Cut only the tender shoots above the tough base until early May."], "S": "중부 4월 중순~5월 초 채취 · 산기슭 반음지·다년생", "SE": "Central Korea: pick mid Apr–early May · half shade at the wood edge, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    doraji: {"id": "doraji", "ko": "도라지", "en": "Doraji (Balloon Flower)", "e": "🔔", "cat": "namul", "L": ["씨앗", "새싹", "잎 펴짐", "종꽃", "수확"], "LE": ["Seed", "Shoots", "Leaves", "Bell flower", "Harvest"], "D": ["도라지는 씨를 뿌리거나 뿌리를 나눠 심습니다.", "새싹이 올라오고 잎이 마주 납니다.", "줄기가 길게 뻗으며 잎이 커집니다.", "보라 종 모양 꽃이 위를 향해 핍니다.", "2~3년 뿌리를 캐 껍질을 벗겨 나물·정과로. 뿌리가 약재입니다."], "DE": ["Grow doraji from seed, or divide the root.", "Shoots rise and the leaves come up opposite each other.", "The stem runs long and the leaves enlarge.", "Purple bell flowers open facing upward.", "Lift two or three year roots and peel them — the root is the medicine."], "S": "중부 3~4월 파종·10월 수확 · 2~3년 근 · 볕·배수·다년생", "SE": "Central Korea: sow Mar–Apr · lift in Oct after 2–3 years · sun, drainage, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    dunggulle: {"id": "dunggulle", "ko": "둥굴레", "en": "Dunggulle (Solomons Seal)", "e": "🔔", "cat": "namul", "L": ["뿌리줄기", "새순", "잎", "종꽃", "수확"], "LE": ["Rhizome", "Shoot", "Leaves", "Bell flowers", "Harvest"], "D": ["둥굴레는 뿌리줄기로 번식합니다. 반음지가 좋아요.", "뿌리에서 새순이 올라옵니다.", "줄기가 활처럼 휘며 잎이 나란히 달립니다.", "작은 흰 종 모양 꽃이 잎겨드랑이에 달립니다.", "뿌리줄기를 캐 쪄서 먹습니다. 은은한 단맛이 있어요."], "DE": ["Dunggulle spreads by rhizome and likes half shade.", "Shoots rise from the root.", "The stem arches over and leaves line up along it.", "Small white bell flowers hang under the leaves.", "Lift the rhizome and steam it — it is gently sweet."], "S": "중부 4월 새순 · 9~10월 뿌리 채취 · 반음지·다년생", "SE": "Central Korea: shoots April, lift roots Sep–Oct · half shade, perennial", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    tomato: {"id": "tomato", "ko": "방울토마토", "en": "Cherry Tomato", "e": "🍅", "cat": "fruit", "L": ["씨앗", "새싹", "줄기·잎", "꽃", "열매"], "LE": ["Seed", "Seedling", "Stem and leaves", "Flower", "Fruit"], "D": ["방울토마토는 25℃ 내외에서 싹을 틔워 볕 좋은 자리에 둡니다.", "새싹이 서면 지주대를 세워 줄기를 살짝 묶어 줍니다.", "곁순을 따 주면 열매에 힘이 갑니다.", "노란 꽃이 피면 꽃송이를 톡톡 흔들어 수정을 도와주세요.", "초록 열매가 빨갛게 익습니다. 꼭지째 실온에 두면 더 답니다."], "DE": ["Germinate at about 25 °C, then move to the sunniest spot.", "Stake the seedling once it stands and tie it loosely.", "Pinch out side shoots so the fruit gets the energy.", "When yellow flowers open, tap the truss to help pollination.", "Green beads ripen red; keep them with the calyx to sweeten."], "S": "중부 3~4월 파종·5월 정식 · 7~9월 수확 · 지주대 필요", "SE": "Central Korea: sow Mar–Apr, plant out May · harvest Jul–Sep · needs a stake", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    cherry: {"id": "cherry", "ko": "체리", "en": "Cherry", "e": "🍒", "cat": "fruit", "L": ["묘목", "어린 나무", "잎", "꽃", "열매"], "LE": ["Sapling", "Young tree", "Canopy", "Blossom", "Cherries"], "D": ["체리는 묘목으로 심습니다. 심은 해에는 꽃을 따 뿌리를 살립니다.", "어린 나무가 봄 햇살에 줄기를 뻗습니다.", "잎이 무성해지면 통풍이 되게 가지를 솎아 줍니다.", "하얀 꽃이 피고 벌이 오가며 수정합니다.", "빨간 체리가 주렁주렁. 새가 먼저 알아채니 그물을 씌우세요."], "DE": ["Plant a young tree; pick off the first blooms so roots settle.", "The young trunk pushes out new wood in the spring sun.", "Thin the branches once the canopy fills so air moves through.", "White blossom opens and the bees do the rest.", "Red cherries hang in pairs. Net the tree before the birds."], "S": "중부 3월 중순~4월 초 개화 · 6월 수확 · 볕·배수 좋은 곳", "SE": "Central Korea: blooms mid Mar–early Apr · harvest June · sun and good drainage", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    chili: {"id": "chili", "ko": "고추", "en": "Chili Pepper", "e": "🌶️", "cat": "fruit", "L": ["씨앗", "모종", "잎", "꽃", "열매"], "LE": ["Seed", "Seedling", "Leaves", "Flower", "Peppers"], "D": ["고추 씨는 따뜻한 곳에서 싹을 틔워 모종으로 키웁니다.", "모종을 심고 물을 충분히 준 뒤 뿌리를 붙입니다.", "잎이 넓게 퍼지고 가지가 갈라집니다.", "흰 꽃이 피고 아래로 고추가 달리기 시작합니다.", "초록 고추가 빨갛게 익습니다. 말려 고춧가루로 냅니다."], "DE": ["Start chili seeds warm and raise them as seedlings.", "Plant out, water deeply, and let the roots take hold.", "Leaves broaden and the stem forks into branches.", "White flowers open and green peppers hang below.", "Green peppers turn red. Dry them and grind your own gochugaru."], "S": "중부 2~3월 파종·5월 정식 · 7~10월 수확 · 볕과 더위", "SE": "Central Korea: sow Feb–Mar, plant out May · harvest Jul–Oct · heat and sun", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    cucumber: {"id": "cucumber", "ko": "오이", "en": "Cucumber", "e": "🥒", "cat": "fruit", "L": ["씨앗", "새싹", "덩굴", "꽃", "열매"], "LE": ["Seed", "Seedling", "Vine", "Flower", "Cucumber"], "D": ["오이는 씨를 2~3알씩 포기 심기합니다.", "새싹이 나오면 지주나 망에 올려 줍니다.", "덩굴과 덩굴손이 감기며 잎이 커집니다.", "노란 꽃이 피면 암꽃 아래 작은 오이가 보입니다.", "20cm 전후가 가장 아삭합니다. 늦으면 씨가 딱딱해져요."], "DE": ["Sow two or three seeds per hole.", "Once it sprouts, give it a stake or net to climb.", "Vines and tendrils curl upward and leaves spread.", "Yellow flowers open, with a tiny cucumber under each female one.", "Pick around 20 cm while crisp; later the seeds harden."], "S": "중부 4월 말~5월 파종 · 6~9월 수확 · 지주·망 필요", "SE": "Central Korea: sow late Apr–May · harvest Jun–Sep · needs a trellis", "pdf": null, "pl": null, "ple": null, "root": false, "water": false},
    gaji: {"id": "gaji", "ko": "가지", "en": "Eggplant", "e": "🍆", "cat": "fruit", "L": ["씨앗", "모종", "잎", "꽃", "열매"], "LE": ["Seed", "Seedling", "Leaves", "Flower", "Fruit"], "D": ["가지는 싹트는 온도가 높아 25~30℃에서 시작합니다.", "모종을 심고 첫 꽃까지 물과 볕을 넉넉히 줍니다.", "잎이 크게 퍼지고 줄기가 보랏빛을 띱니다.", "보라색 꽃이 피고 아래로 열매가 맺힙니다.", "껍질이 윤나고 손톱에 쏙 들어가면 수확. 가지가루로도 씁니다."], "DE": ["Eggplant needs warmth — start it at 25–30 °C.", "Plant out and keep water and sun generous until the first flower.", "Big leaves spread and the stems take a purple cast.", "Purple flowers open and the fruit sets below them.", "Cut while glossy and it gives under a nail. Also dried as powder."], "S": "중부 2~3월 파종·5월 정식 · 7~9월 수확 · 더위 필요", "SE": "Central Korea: sow Feb–Mar, plant out May · harvest Jul–Sep · needs heat", "pdf": "kfood_pdf_gaji_garu.pdf", "pl": "가지가루 만들기 PDF", "ple": "Eggplant powder PDF (Korean)", "root": false, "water": false},
    altari: {"id": "altari", "ko": "알타리무", "en": "Altari Radish", "e": "🥗", "cat": "root", "L": ["씨앗", "떡잎", "무청", "뿌리 굵기", "수확"], "LE": ["Seed", "Cotyledon", "Greens", "Root swelling", "Harvest"], "D": ["알타리는 씨를 1cm 간격으로 줄뿌림합니다. 싹이 아주 빨라요.", "떡잎이 벌어지면 5cm 간격으로 솎아 줍니다.", "무청 잎이 크게 펼쳐지고 잎자루가 통통해집니다.", "땅속 뿌리가 알처럼 둥글게 부풉니다. 단면으로 보세요.", "지름 3~4cm일 때가 가장 맛있습니다. 무청은 데쳐 소분 냉동합니다."], "DE": ["Sow altari in shallow rows 1 cm apart — it sprouts fast.", "Thin to 5 cm as the cotyledons open.", "The leafy tops spread wide and the stems turn plump.", "The root swells round underground — watch the cutaway.", "Best at 3–4 cm across. Blanch and freeze the greens in packs."], "S": "중부 3~4월·8~9월 파종 · 30~40일 수확 · 서늘한 기후", "SE": "Central Korea: sow Mar–Apr / Aug–Sep · 30–40 days · cool weather", "pdf": "kfood_pdf_altari_mucheong.pdf", "pl": "알타리무청 12가지 활용 PDF", "ple": "Altari greens PDF (Korean)", "root": true, "water": false},
    onion: {"id": "onion", "ko": "양파", "en": "Onion", "e": "🧅", "cat": "root", "L": ["모종", "잎", "구 비대", "성숙", "수확"], "LE": ["Sets", "Leaves", "Bulb", "Curing", "Harvest"], "D": ["양파는 가을에 모종을 심어 겨울을 나게 합니다.", "파란 잎이 곧게 올라오며 뿌리가 자리를 잡습니다.", "잎이 굵어지고 땅속 구가 부풉니다. 단면을 보세요.", "잎이 쓰러지며 껍질이 마릅니다. 성숙 신호입니다.", "잎이 70% 쓰러지면 뽑아 열흘 말립니다. 양파가루로도 씁니다."], "DE": ["Plant onion sets or seedlings in autumn to overwinter.", "Blue-green leaves stand up while the roots settle.", "Leaves thicken and the bulb swells underground — see the cutaway.", "The tops fall over and the skin dries: the sign of maturity.", "When 70 percent of tops fall, lift and cure ten days. Also a powder."], "S": "중부 10~11월 모종 정식 · 이듬해 6월 수확 · 겨울 월동", "SE": "Central Korea: plant out Oct–Nov · harvest next June · overwinters in the field", "pdf": "kfood_pdf_yangpa_garu.pdf", "pl": "양파가루 만들기 PDF", "ple": "Onion powder PDF (Korean)", "root": true, "water": false},
    carrot: {"id": "carrot", "ko": "당근", "en": "Carrot", "e": "🥕", "cat": "root", "L": ["씨앗", "떡잎", "깃털잎", "뿌리 굵기", "수확"], "LE": ["Seed", "Cotyledon", "Feathery leaves", "Root swelling", "Harvest"], "D": ["당근 씨는 흙을 얇게 덮고 물을 뿌려 주세요. 싹이 늦어요.", "떡잎은 가늘고 약합니다. 잡초를 조심히 뽑아 주세요.", "깃털 같은 잎이 올라오고 뿌리가 아래로 뻗습니다.", "땅속 당근이 굵어집니다. 단면으로 확인해 보세요.", "지름 3cm가 달고 연합니다. 물이 고르지 않으면 갈라져요."], "DE": ["Cover carrot seed thinly and keep it damp — sprouting is slow.", "The cotyledons are thin and fragile; weed very carefully.", "Feathery leaves rise while the root heads down.", "The carrot thickens underground — check the cutaway.", "Sweet at about 3 cm. Uneven water makes the roots split."], "S": "중부 3~4월·7월 파종 · 90~110일 수확 · 모래 섞은 흙", "SE": "Central Korea: sow Mar–Apr / Jul · 90–110 days · sandy, stone-free soil", "pdf": null, "pl": null, "ple": null, "root": true, "water": false},
    potato: {"id": "potato", "ko": "감자", "en": "Potato", "e": "🥔", "cat": "root", "L": ["씨감자", "싹", "잎", "꽃", "수확"], "LE": ["Seed potato", "Shoots", "Leaves", "Flower", "Tubers"], "D": ["씨감자를 반으로 잘라 싹이 위로 가게 심습니다.", "싹이 올라오면 흙을 북돋아 알이 볕에 노출되지 않게 합니다.", "잎이 무성해지고 줄기가 굵어집니다.", "흰 보라 꽃이 피면 땅속에 알줄기가 생깁니다.", "잎이 누렇게 지면 줄기를 자르고 열흘 뒤 캡니다."], "DE": ["Cut seed potatoes in half and plant with the eye facing up.", "As shoots rise, hill soil so no tuber sees the light.", "Leaves fill out and the stems thicken.", "Pale purple flowers mean the tubers have started.", "When leaves yellow, cut the stems and lift ten days later."], "S": "중부 3월 중순~4월 초 파종 · 6월 말~7월 수확 · 북주기 필요", "SE": "Central Korea: plant mid Mar–early Apr · harvest late Jun–Jul · needs hilling", "pdf": null, "pl": null, "ple": null, "root": true, "water": false},
  };
  /* ============================================================= CROPS */
  /* Each crop: id → [leaf map palette, builder]. The map is generated
     the first time the crop is opened and then cached. */
  var SPECS = [];

  function crop(id, tex, make, sc) {
    SPECS.push({ id: id, tex: tex, make: make, sc: sc || 0.94 });
  }

  /* common palettes */
  var P = {
    lightGreen: { base: '#b0cc80', mid: '#8cc45a', tip: '#4f8a39', rib: 'rgba(212,232,168,0.80)', ribW: 0.030, ribFade: 0.50, vein: 'rgba(236,248,214,0.34)', veinN: 10 },
    midGreen: { base: '#a8c479', mid: '#6fa845', tip: '#3f7233', rib: 'rgba(228,242,196,0.75)', ribW: 0.026, ribFade: 0.45, vein: 'rgba(226,242,200,0.30)', veinN: 9 },
    darkGreen: { base: '#a8c47c', mid: '#4f8339', tip: '#2c5626', rib: 'rgba(210,232,180,0.72)', ribW: 0.024, ribFade: 0.40, vein: 'rgba(200,226,170,0.26)', veinN: 9 },
    blueGreen: { base: '#b7cfae', mid: '#5d8f6f', tip: '#3a6350', rib: 'rgba(226,240,226,0.60)', ribW: 0.022, ribFade: 0.40, vein: 'rgba(220,238,220,0.24)', veinN: 8 },
    napa: { base: '#a9c67e', mid: '#84b257', tip: '#4e7f3a', rib: 'rgba(246,250,232,0.92)', ribW: 0.050, ribFade: 0.50, vein: 'rgba(238,248,220,0.34)', veinN: 8, sheen: 0.05 },
    chard: { base: '#dbe8b0', mid: '#4e8a46', tip: '#2f6234', rib: 'rgba(206,72,58,0.92)', ribW: 0.055, ribFade: 0.62, vein: 'rgba(212,110,96,0.30)', veinN: 9 },
    spinach: { base: '#c6d9a0', mid: '#3f7a4a', tip: '#25502e', rib: 'rgba(206,158,168,0.62)', ribW: 0.026, ribFade: 0.48, vein: 'rgba(190,214,168,0.28)', veinN: 9 },
    perilla: { base: '#b9d090', mid: '#4f8a46', tip: '#2f5f2c', rib: 'rgba(214,232,186,0.62)', ribW: 0.024, ribFade: 0.42, vein: 'rgba(206,228,180,0.28)', veinN: 9 },
    kale: { base: '#c2d4b4', mid: '#5d8f6b', tip: '#385a46', rib: 'rgba(226,238,222,0.70)', ribW: 0.030, ribFade: 0.50, vein: 'rgba(222,238,220,0.28)', veinN: 8 },
    ssuk: { base: '#cdd9c4', mid: '#7d9a74', tip: '#4e6b4a', rib: 'rgba(238,244,232,0.78)', ribW: 0.028, ribFade: 0.50, vein: 'rgba(240,246,236,0.30)', veinN: 9 },
    feather: { base: '#c9dc9c', mid: '#6ba549', tip: '#3f7633', rib: 'rgba(226,242,196,0.55)', ribW: 0.020, ribFade: 0.35, vein: 'rgba(220,240,190,0.26)', veinN: 6 },
    allium: { base: '#d5e3a2', mid: '#74a848', tip: '#4a7d34', rib: 'rgba(228,242,196,0.45)', ribW: 0.018, ribFade: 0.30, vein: 'rgba(222,240,190,0.22)', veinN: 4 },
    chive: { base: '#bcd49a', mid: '#5f9e63', tip: '#3d6f45', rib: 'rgba(214,234,198,0.40)', ribW: 0.016, ribFade: 0.28, vein: 'rgba(210,232,196,0.20)', veinN: 4 },
    tomato: { base: '#d2e2ac', mid: '#6da84a', tip: '#3d7a30', rib: 'rgba(214,234,184,0.60)', ribW: 0.020, ribFade: 0.38, vein: 'rgba(206,228,178,0.26)', veinN: 9 },
    chili: { base: '#d0e0a8', mid: '#5f9c44', tip: '#33662a', rib: 'rgba(214,234,182,0.56)', ribW: 0.020, ribFade: 0.36, vein: 'rgba(204,228,176,0.24)', veinN: 8 },
    cucumber: { base: '#d2e2a8', mid: '#639c46', tip: '#3a6b2e', rib: 'rgba(216,236,186,0.54)', ribW: 0.022, ribFade: 0.36, vein: 'rgba(208,230,180,0.24)', veinN: 8 },
    eggplant: { base: '#c9dca2', mid: '#588c4c', tip: '#325c2c', rib: 'rgba(196,214,168,0.52)', ribW: 0.022, ribFade: 0.36, vein: 'rgba(198,220,172,0.24)', veinN: 8 },
    cherry: { base: '#c8dc9e', mid: '#5c9440', tip: '#356330', rib: 'rgba(220,238,190,0.60)', ribW: 0.018, ribFade: 0.34, vein: 'rgba(214,234,184,0.26)', veinN: 8 }
  };

  /* ---------------------------------------------------------- 1. 상추 */
  crop('lettuce', P.lightGreen, function (map) {
    return rosette({
      seed: 31, map: map, shape: 'spoon', asp: 1.04, cup: 0.30, fold: 0.08, droop: 0.14,
      und: 0.18, undF: 3.2, arch: 0.16, wave: 0.20, waveF: 3.2, twist: 0.10, rib: 0.03,
      pw: 0.012, pcolor: '#a8c47c', rough: 0.72, y0: 0.03,
      a0: 0.10, b0: 0.60,
      /* the tight young heart: small, closed, same green as the leaf */
      heart: { r: 0.055, h: 0.10, y: 0.02, n: 6, len: 0.13, color: '#a8c47c', a: 0.62, b: 0.97, seed: 315 },
      rings: [
        { n: 10, len: 0.40, tilt: 1.22, tiltJit: 0.12, dist: 0.040, petiole: 0.06, cup: 0.30, arch: 0.08 },
        { n: 10, len: 0.35, tilt: 0.96, tiltJit: 0.12, dist: 0.030, petiole: 0.05, y: 0.014, cup: 0.36, arch: 0.12 },
        { n: 9, len: 0.30, tilt: 0.62, tiltJit: 0.14, dist: 0.022, petiole: 0.04, y: 0.032, cup: 0.44, arch: 0.16 },
        { n: 8, len: 0.24, tilt: 0.30, tiltJit: 0.10, dist: 0.014, petiole: 0.03, y: 0.050, cup: 0.50, arch: 0.18 },
        { n: 7, len: 0.17, tilt: 0.16, tiltJit: 0.06, dist: 0.010, petiole: 0.02, y: 0.062, cup: 0.54, arch: 0.20 }
      ]
    });
  });

  /* ---------------------------------------------------------- 2. 배추 */
  crop('baechu', P.napa, function (map) {
    return rosette({
      seed: 37, n: 9, map: map, len: 0.66, lenMin: 0.44, lenPow: 0.55, asp: 1.05,
      shape: 'spoon', cup: 0.44, fold: 0.16, droop: 0.04, und: 0.10, arch: 0.20,
      wave: 0.10, waveF: 2, rib: 0.06, petiole: 0.16, pw: 0.028, pcolor: '#e6efc8', twist: 0.06,
      tiltOut: 0.66, tiltIn: 0.22, dist: 0.05, yStep: 0.030, rough: 0.62,
      a0: 0.12, b0: 0.56,
      heart: { r: 0.20, h: 0.34, y: 0.03, n: 12, len: 0.60, color: '#d2e09c', a: 0.50, b: 0.98, seed: 71 }
    });
  }, 0.78);

  /* ---------------------------------------------------------- 3. 대파 */
  crop('daepa', P.allium, function (map) {
    return allium({
      seed: 43, n: 9, map: map, len: 1.52, width: 0.060, fold: 0.55, lean: 0.05, leanJit: 0.10,
      bend: 0.95, bendJit: 0.45, spread: 0.055, color: '#6fa544', sheathH: 0.34, sheathR: 0.105,
      sheathColor: '#f5efdc', y0: 0.02, a0t: 0.12
    });
  });

  /* --------------------------------------------------------- 4. 쪽파 */
  crop('jjokpa', P.allium, function (map) {
    return allium({
      seed: 44, n: 11, map: map, len: 0.86, width: 0.034, fold: 0.55, lean: 0.10, leanJit: 0.20,
      bend: 1.25, bendJit: 0.5, spread: 0.075, color: '#6da44a', sheathH: 0.17, sheathR: 0.080,
      sheathColor: '#f6f1de', y0: 0.02, a0t: 0.12
    });
  });

  /* ---------------------------------------------------------- 5. 갓 */
  crop('gat', { base: '#cfe0a0', mid: '#74af4c', tip: '#457c34', rib: 'rgba(226,242,196,0.62)', ribW: 0.028, ribFade: 0.45, vein: 'rgba(220,240,190,0.28)', veinN: 8 }, function (map) {
    return rosette({
      seed: 45, n: 12, map: map, len: 0.62, lenMin: 0.30, asp: 1.05, shape: 'lobed4',
      cup: 0.28, arch: 0.52, wave: 0.10, waveF: 4, rib: 0.03, twist: 0.14, petiole: 0.20,
      pw: 0.020, pcolor: '#cfe3a2', tiltOut: 1.20, tiltIn: 0.30, dist: 0.045, rough: 0.66
    });
  });

  /* ------------------------------------------------------- 6. 열무 */
  crop('yeolmu', P.midGreen, function (map) {
    return rootCrop({
      seed: 46, rootKind: 'round', root: { r: 0.090, sy: 1.05, color: '#f6f1e2', shoulder: '#c9dc9a', seed: 460 },
      rootA: 0.55, rootB: 1,
      top: rosette({
        seed: 461, n: 11, map: map, len: 0.60, lenMin: 0.28, asp: 1.10, shape: 'lobed',
        cup: 0.26, arch: 0.55, wave: 0.14, waveF: 3, rib: 0.03, petiole: 0.22, pw: 0.024,
        pcolor: '#e2e6c8', tiltOut: 1.22, tiltIn: 0.28, dist: 0.05, rough: 0.66, a0: 0.12, b0: 0.60
      })
    });
  });

  /* -------------------------------------------------- 7. 청경채 */
  crop('cheonggyeongchae', { base: '#dcebc0', mid: '#8cc466', tip: '#4f8440', rib: 'rgba(250,252,244,0.94)', ribW: 0.055, ribFade: 0.60, vein: 'rgba(250,252,240,0.34)', veinN: 8 }, function (map) {
    return rosette({
      seed: 47, n: 11, map: map, len: 0.46, lenMin: 0.22, asp: 1.15, shape: 'spoon',
      cup: 0.32, arch: 0.50, wave: 0.12, waveF: 3, rib: 0.04, petiole: 0.22, pw: 0.034,
      pcolor: '#f4f2e0', tiltOut: 1.22, tiltIn: 0.30, dist: 0.035, rough: 0.68,
      heart: { r: 0.13, h: 0.22, y: 0.03, n: 7, len: 0.30, color: '#eef5c8', a: 0.62, b: 0.98, seed: 472 }
    });
  });

  /* --------------------------------------------------------- 8. 케일 */
  crop('kale', P.kale, function (map) {
    return rosette({
      seed: 48, n: 13, map: map, len: 0.56, lenMin: 0.30, asp: 1.0, shape: 'ruffle',
      cup: 0.30, arch: 0.50, wave: 0.30, waveF: 5, twist: 0.16, rib: 0.03, stalk: 0.30,
      stalkR: 0.032, stalkColor: '#7fa88a', petiole: 0.20, pw: 0.018, pcolor: '#9dbb98',
      tiltOut: 1.15, tiltIn: 0.40, dist: 0.045, yStep: 0.045, rough: 0.60
    });
  });

  /* --------------------------------------------------------- 9. 근대 */
  crop('geunde', P.chard, function (map) {
    return rosette({
      seed: 49, n: 10, map: map, len: 0.62, lenMin: 0.34, asp: 1.0, shape: 'ruffle',
      cup: 0.30, arch: 0.55, wave: 0.22, waveF: 4, rib: 0.04, petiole: 0.34, pw: 0.030,
      pcolor: '#cf5240', tiltOut: 1.18, tiltIn: 0.34, dist: 0.04, yStep: 0.035, rough: 0.66
    });
  });

  /* -------------------------------------------------------- 10. 부추 */
  crop('buchu', P.chive, function (map) {
    return allium({
      seed: 50, n: 20, map: map, len: 0.56, width: 0.017, fold: 0.35, lean: 0.12, leanJit: 0.3,
      bend: 1.0, bendJit: 0.7, spread: 0.10, color: '#5f9e63', sheath: false, y0: 0.015, a0t: 0.12
    });
  });

  /* -------------------------------------------------------- 11. 고수 */
  crop('gosu', P.feather, function (map) {
    var r = rosette({
      seed: 51, n: 11, map: map, len: 0.38, lenMin: 0.20, asp: 1.05, shape: 'deep',
      cup: 0.26, arch: 0.42, wave: 0.16, waveF: 4, rib: 0.02, petiole: 0.16, pw: 0.009,
      pcolor: '#8fbe72', tiltOut: 1.15, tiltIn: 0.30, dist: 0.035, rough: 0.62,
      flowers: [
        { kind: 'umbel', color: '#fdfbf2', size: 0.042, h: 0.62, az: 0.6, stemR: 0.006, lean: 0.16, a: 0.72, b: 0.96 },
        { kind: 'umbel', color: '#fdfbf2', size: 0.038, h: 0.54, az: 2.6, stemR: 0.006, lean: 0.22, a: 0.76, b: 0.98 },
        { kind: 'umbel', color: '#fdfbf2', size: 0.036, h: 0.48, az: 4.5, stemR: 0.006, lean: 0.26, a: 0.74, b: 0.97 }
      ]
    });
    return r;
  });

  /* ------------------------------------------------- 12. 잎들깨 */
  crop('kkaennip', P.perilla, function (map) {
    return vinefruit({
      seed: 52, map: map, h: 1.00, r0: 0.030, r1: 0.014, stemColor: '#6b8f4a', nodeN: 6,
      nodes: 6, nodeY0: 0.20, nodeY1: 0.88, wave: 0.04,
      leaf: { len: 0.36, asp: 1.05, shape: 'serrate', cup: 0.28, arch: 0.34, petiole: 0.18, pw: 0.011, tilt: 0.80, map: map },
      flowers: []
    });
  });

  /* -------------------------------------------------------- 13. 시금치 */
  crop('spinach', P.spinach, function (map) {
    return rosette({
      seed: 53, n: 13, map: map, len: 0.42, lenMin: 0.20, asp: 1.10, shape: 'ovate',
      cup: 0.30, arch: 0.46, wave: 0.10, waveF: 3, rib: 0.03, petiole: 0.14, pw: 0.013,
      pcolor: '#d2a8b0', tiltOut: 1.10, tiltIn: 0.26, dist: 0.04, rough: 0.62
    });
  });

  /* -------------------------------------------------------- 14. 쑥갓 */
  crop('ssukgat', P.midGreen, function (map) {
    return rosette({
      seed: 54, n: 14, map: map, len: 0.44, lenMin: 0.22, asp: 1.0, shape: 'deep4',
      cup: 0.26, arch: 0.46, wave: 0.12, waveF: 4, rib: 0.02, petiole: 0.14, pw: 0.011,
      pcolor: '#8fb86a', tiltOut: 1.15, tiltIn: 0.28, dist: 0.04, rough: 0.64,
      flowers: [
        { kind: 'daisy', color: '#f3cf3c', center: '#e0a51f', size: 0.048, h: 0.60, az: 1.0, stemR: 0.007, a: 0.78, b: 0.98 },
        { kind: 'daisy', color: '#f3cf3c', center: '#e0a51f', size: 0.044, h: 0.55, az: 3.1, stemR: 0.007, a: 0.80, b: 0.99 },
        { kind: 'daisy', color: '#f3cf3c', center: '#e0a51f', size: 0.042, h: 0.50, az: 5.0, stemR: 0.007, a: 0.79, b: 0.98 }
      ]
    });
  });

  /* ------------------------------------------------------ 15. 취나물 */
  crop('chwinamul', P.darkGreen, function (map) {
    return rosette({
      seed: 55, n: 10, map: map, len: 0.52, lenMin: 0.26, asp: 1.05, shape: 'serrate',
      cup: 0.28, arch: 0.50, wave: 0.12, waveF: 3, rib: 0.03, petiole: 0.26, pw: 0.018,
      pcolor: '#6d9a52', tiltOut: 1.15, tiltIn: 0.30, dist: 0.045, rough: 0.64
    });
  });

  /* ------------------------------------------------------ 16. 참나물 */
  crop('chamnamul', { base: '#c8dc9a', mid: '#6aa24c', tip: '#3d7233', rib: 'rgba(226,242,196,0.58)', ribW: 0.022, ribFade: 0.40, vein: 'rgba(220,240,190,0.26)', veinN: 8 }, function (map) {
    return rosette({
      seed: 56, n: 12, map: map, len: 0.38, lenMin: 0.20, asp: 1.10, shape: 'tri',
      cup: 0.28, arch: 0.48, wave: 0.10, waveF: 2, rib: 0.02, petiole: 0.20, pw: 0.010,
      pcolor: '#87ae62', tiltOut: 1.20, tiltIn: 0.30, dist: 0.04, rough: 0.62,
      flowers: [
        { kind: 'umbel', color: '#fbfdf4', size: 0.036, h: 0.52, az: 1.4, stemR: 0.005, lean: 0.2, a: 0.78, b: 0.98 },
        { kind: 'umbel', color: '#fbfdf4', size: 0.034, h: 0.46, az: 4.2, stemR: 0.005, lean: 0.24, a: 0.80, b: 0.99 }
      ]
    });
  });

  /* -------------------------------------------------------- 17. 곰취 */
  crop('gomchwi', P.midGreen, function (map) {
    return rosette({
      seed: 57, n: 9, map: map, len: 0.58, lenMin: 0.30, asp: 1.12, shape: 'serrate',
      cup: 0.30, arch: 0.48, wave: 0.14, waveF: 4, rib: 0.03, stalk: 0.28, stalkR: 0.030,
      stalkColor: '#6b8f4a', petiole: 0.22, pw: 0.022, pcolor: '#78a45a', tiltOut: 1.10,
      tiltIn: 0.34, dist: 0.045, yStep: 0.05, rough: 0.64,
      flowers: [
        { kind: 'daisy', color: '#f0c93a', center: '#c99a24', size: 0.052, h: 0.94, az: 0.8, stemR: 0.008, a: 0.80, b: 1.00 },
        { kind: 'daisy', color: '#f0c93a', center: '#c99a24', size: 0.046, h: 0.86, az: 3.6, stemR: 0.008, a: 0.83, b: 1.00 }
      ]
    });
  });

  /* -------------------------------------------------------- 18. 머위 */
  crop('meowi', { base: '#c6d99a', mid: '#5f9448', tip: '#38632f', rib: 'rgba(226,242,196,0.66)', ribW: 0.030, ribFade: 0.46, vein: 'rgba(220,240,190,0.28)', veinN: 10 }, function (map) {
    return rosette({
      seed: 58, n: 8, map: map, len: 0.52, lenMin: 0.26, asp: 1.12, shape: 'round',
      cup: 0.30, arch: 0.46, wave: 0.12, waveF: 3, rib: 0.03, petiole: 0.26, pw: 0.022,
      pcolor: '#8fae62', tiltOut: 1.10, tiltIn: 0.32, dist: 0.04, rough: 0.64,
      flowers: [
        { kind: 'daisy', color: '#f2cf4a', center: '#d9a92a', size: 0.048, h: 0.26, az: 0.9, stemR: 0.009, a: 0.12, b: 0.34 },
        { kind: 'daisy', color: '#f2cf4a', center: '#d9a92a', size: 0.042, h: 0.22, az: 3.4, stemR: 0.009, a: 0.16, b: 0.36 }
      ]
    });
  });

  /* --------------------------------------------------- 19. 명이나물 */
  crop('myeonginamul', P.midGreen, function (map) {
    return rosette({
      seed: 59, n: 9, map: map, len: 0.46, lenMin: 0.24, asp: 1.12, shape: 'ovate',
      cup: 0.32, arch: 0.50, wave: 0.10, waveF: 3, rib: 0.03, petiole: 0.24, pw: 0.018,
      pcolor: '#8fb466', tiltOut: 1.12, tiltIn: 0.34, dist: 0.04, rough: 0.60
    });
  });

  /* --------------------------------------------------- 20. 방풍나물 */
  crop('bangpung', P.blueGreen, function (map) {
    return rosette({
      seed: 60, n: 12, map: map, len: 0.40, lenMin: 0.20, asp: 1.0, shape: 'serrate',
      cup: 0.26, arch: 0.42, wave: 0.14, waveF: 5, rib: 0.02, petiole: 0.16, pw: 0.013,
      pcolor: '#9dba8f', tiltOut: 1.14, tiltIn: 0.28, dist: 0.04, rough: 0.52,
      flowers: [
        { kind: 'umbel', color: '#f6f3dc', size: 0.044, h: 0.62, az: 1.2, stemR: 0.007, a: 0.78, b: 0.98 },
        { kind: 'umbel', color: '#f6f3dc', size: 0.040, h: 0.56, az: 3.9, stemR: 0.007, a: 0.80, b: 0.99 }
      ]
    });
  });

  /* ---------------------------------------------------- 21. 삼잎국화 */
  crop('samip', P.darkGreen, function (map) {
    return rosette({
      seed: 61, n: 11, map: map, len: 0.40, lenMin: 0.22, asp: 1.05, shape: 'tri',
      cup: 0.24, arch: 0.42, wave: 0.10, waveF: 2, rib: 0.03, stalk: 0.95, stalkR: 0.032,
      stalkColor: '#6b9a4f', petiole: 0.14, pw: 0.012, pcolor: '#7fa85c', tiltOut: 1.02,
      tiltIn: 0.30, dist: 0.04, yStep: 0.075, lenPow: 0.6, rough: 0.64,
      flowers: [
        { kind: 'cones', color: '#f3cf3a', center: '#8a6a2f', size: 0.060, h: 1.28, az: 0.9, stemR: 0.008, a: 0.84, b: 1.00 },
        { kind: 'cones', color: '#f3cf3a', center: '#8a6a2f', size: 0.052, h: 1.16, az: 3.4, stemR: 0.008, a: 0.87, b: 1.00 }
      ]
    });
  });

  /* ------------------------------------------------ 22. 부지깽이나물 */
  crop('bujikkaengi', { base: '#c4d89a', mid: '#6a9a5c', tip: '#417a45', rib: 'rgba(220,238,196,0.54)', ribW: 0.016, ribFade: 0.34, vein: 'rgba(214,234,190,0.22)', veinN: 4 }, function (map) {
    return rosette({
      seed: 62, n: 15, map: map, len: 0.50, lenMin: 0.26, asp: 1.0, shape: 'strap',
      cup: 0.20, arch: 0.40, wave: 0.08, waveF: 2, rib: 0.02, petiole: 0.08, pw: 0.010,
      pcolor: '#8fae72', tiltOut: 0.95, tiltIn: 0.22, dist: 0.05, rough: 0.62,
      flowers: [
        { kind: 'daisy', color: '#b9a6d8', center: '#8f78b8', size: 0.040, h: 0.58, az: 1.4, stemR: 0.005, a: 0.80, b: 1.00 },
        { kind: 'daisy', color: '#b9a6d8', center: '#8f78b8', size: 0.036, h: 0.52, az: 4.4, stemR: 0.005, a: 0.83, b: 1.00 }
      ]
    });
  });

  /* -------------------------------------------------------- 23. 두릅 */
  crop('dureup', { base: '#cfe0a4', mid: '#69a247', tip: '#3c6f31', rib: 'rgba(228,242,198,0.58)', ribW: 0.022, ribFade: 0.40, vein: 'rgba(222,240,192,0.26)', veinN: 8 }, function (map) {
    return dureup({ seed: 801, map: map });
  });

  /* -------------------------------------------------------- 24. 냉이 */
  crop('naengi', { base: '#c9dc9c', mid: '#5f8f42', tip: '#38632c', rib: 'rgba(224,240,192,0.56)', ribW: 0.020, ribFade: 0.36, vein: 'rgba(216,238,188,0.24)', veinN: 7 }, function (map) {
    return featherRosette({
      seed: 63, n: 11, map: map, len: 0.26, lenMin: 0.14, pairs: 3, leafA: 0.062,
      leafShape: 'pinna', leafAsp: 1.15, angle: 1.15, petiole: 0.07, tiltOut: 0.95, tiltIn: 0.20,
      stemColor: '#6f9a4a', arch: 0.30,
      flowers: [
        { kind: 'umbel', color: '#fdfcf5', size: 0.030, h: 0.38, az: 1.0, stemR: 0.005, a: 0.78, b: 0.98 },
        { kind: 'umbel', color: '#fdfcf5', size: 0.026, h: 0.32, az: 4.0, stemR: 0.005, a: 0.80, b: 0.99 }
      ]
    });
  });

  /* -------------------------------------------------------- 25. 달래 */
  crop('dallae', P.allium, function (map) {
    return rootCrop({
      seed: 64, rootKind: 'round', root: { r: 0.058, sy: 1.0, color: '#f7f2e2', shoulder: '#cdd99a', seed: 640 },
      rootA: 0.35, rootB: 0.9,
      top: allium({
        seed: 641, n: 5, map: map, len: 0.34, width: 0.014, fold: 0.25, lean: 0.16, leanJit: 0.35,
        bend: 1.1, bendJit: 0.6, spread: 0.035, color: '#6fa84f', sheath: false, y0: 0.01, a0t: 0.14,
        flowers: [{ kind: 'star', color: '#e8b7cf', center: '#f3e2a0', size: 0.034, h: 0.26, dist: 0.02, a: 0.80, b: 0.98 }]
      })
    });
  });

  /* ---------------------------------------------------------- 26. 쑥 */
  crop('ssuk', P.ssuk, function (map) {
    return rosette({
      seed: 65, n: 14, map: map, len: 0.44, lenMin: 0.22, asp: 1.05, shape: 'deep',
      cup: 0.26, arch: 0.44, wave: 0.12, waveF: 3, rib: 0.03, stalk: 0.24, stalkR: 0.024,
      stalkColor: '#8a9a78', petiole: 0.14, pw: 0.011, pcolor: '#a4b391', tiltOut: 1.05,
      tiltIn: 0.28, dist: 0.045, yStep: 0.045, rough: 0.70
    });
  });

  /* ------------------------------------------------------- 27. 미나리 */
  crop('minari', { base: '#cfe2a8', mid: '#7fb654', tip: '#4a8438', rib: 'rgba(230,244,204,0.52)', ribW: 0.018, ribFade: 0.34, vein: 'rgba(224,242,196,0.24)', veinN: 6 }, function (map) {
    return minari({ seed: 601, map: map, n: 15, h: 0.78, spread: 0.26 });
  });

  /* ------------------------------------------------------ 28. 곤드레 */
  crop('gondeure', { base: '#c2d3b0', mid: '#5c7d52', tip: '#3a5540', rib: 'rgba(232,242,226,0.62)', ribW: 0.026, ribFade: 0.44, vein: 'rgba(232,242,226,0.26)', veinN: 8 }, function (map) {
    return rosette({
      seed: 66, n: 10, map: map, len: 0.54, lenMin: 0.26, asp: 1.10, shape: 'deep4',
      cup: 0.30, arch: 0.44, wave: 0.18, waveF: 5, rib: 0.03, stalk: 0.22, stalkR: 0.028,
      stalkColor: '#6b8f52', petiole: 0.16, pw: 0.018, pcolor: '#7f9e6a', tiltOut: 1.06,
      tiltIn: 0.30, dist: 0.045, yStep: 0.04, rough: 0.68,
      flowers: [{ kind: 'thistle', color: '#a98ac8', center: '#6b4a86', size: 0.058, h: 0.72, az: 1.2, stemR: 0.008, a: 0.80, b: 1.00 }]
    });
  });

  /* ------------------------------------------------------- 29. 고사리 */
  crop('gosari', { base: '#cfe0a8', mid: '#86a95a', tip: '#4f7a3c', rib: 'rgba(230,244,206,0.52)', ribW: 0.016, ribFade: 0.32, vein: 'rgba(226,242,198,0.24)', veinN: 5 }, function (map) {
    return gosari({ seed: 701, map: map, n: 5 });
  });

  /* ------------------------------------------------------- 30. 도라지 */
  crop('doraji', { base: '#c6d99c', mid: '#5c9448', tip: '#356230', rib: 'rgba(224,240,196,0.56)', ribW: 0.022, ribFade: 0.38, vein: 'rgba(218,238,190,0.24)', veinN: 8 }, function (map) {
    return rootCrop({
      seed: 67, rootKind: 'long', root: { r: 0.044, len: 0.26, color: '#e9ddc0', shoulder: '#cbbf92', seed: 670 },
      rootA: 0.52, rootB: 1,
      top: rosette({
        seed: 671, n: 9, map: map, len: 0.28, lenMin: 0.18, asp: 1.10, shape: 'ovate',
        cup: 0.26, arch: 0.36, wave: 0.10, waveF: 3, rib: 0.03, stalk: 0.62, stalkR: 0.018,
        stalkColor: '#6f8a4a', petiole: 0.10, pw: 0.008, pcolor: '#7f9e5c', tiltOut: 0.95,
        tiltIn: 0.28, dist: 0.03, yStep: 0.045, a0: 0.18, b0: 0.66, rough: 0.62,
        flowers: [
          { kind: 'bell', color: '#9a86cf', center: '#f4eecd', size: 0.062, h: 0.92, az: 1.0, stemR: 0.007, nod: 0.5, a: 0.74, b: 0.96 },
          { kind: 'bell', color: '#a996d6', center: '#f4eecd', size: 0.056, h: 0.80, az: 3.4, stemR: 0.007, nod: 0.6, a: 0.78, b: 0.98 }
        ]
      })
    });
  });

  /* ------------------------------------------------------ 31. 둥굴레 */
  crop('dunggulle', P.midGreen, function (map) {
    return rootCrop({
      seed: 68, rootKind: 'rhizome', root: { r: 0.055, color: '#e3d3ae', seed: 680 },
      rootA: 0.45, rootB: 1,
      top: rosette({
        seed: 681, n: 10, map: map, len: 0.34, lenMin: 0.20, asp: 0.80, shape: 'ovate',
        cup: 0.26, arch: 0.40, wave: 0.10, waveF: 3, rib: 0.03, stalk: 0.46, stalkR: 0.016,
        stalkColor: '#6b9a4f', petiole: 0.08, pw: 0.008, pcolor: '#7fa85c', tiltOut: 1.35,
        tiltIn: 0.45, dist: 0.03, yStep: 0.055, rough: 0.62,
        flowers: [
          { kind: 'bell', color: '#fbf8ee', center: '#f0e6c0', size: 0.040, h: 0.30, az: 0.8, stemR: 0.004, nod: 1.5, a: 0.76, b: 0.96 },
          { kind: 'bell', color: '#fbf8ee', center: '#f0e6c0', size: 0.038, h: 0.24, az: 3.2, stemR: 0.004, nod: 1.5, a: 0.80, b: 0.98 }
        ]
      })
    });
  });

  /* --------------------------------------------------- 32. 방울토마토 */
  crop('tomato', P.tomato, function (map) {
    return vinefruit({
      seed: 81, map: map, h: 1.32, r0: 0.038, r1: 0.016, stemColor: '#5f8f42',
      nodes: 6, nodeY0: 0.22, nodeY1: 1.14, stake: true, stakeH: 1.56, stakeX: 0.30, stakeZ: -0.14,
      leaf: { compound: true, len: 0.30, pairs: 3, leafA: 0.145, leafAsp: 0.95, leafShape: 'lance', angle: 1.05, lift: 0.28, petiole: 0.15, pw: 0.008, tilt: 0.86, map: map },
      flowers: [
        { kind: 'star', color: '#ffe27a', center: '#e8b93a', size: 0.044, y: 0.92, az: 1.4, a: 0.64, b: 0.76, fade: 0.80 },
        { kind: 'star', color: '#ffe27a', center: '#e8b93a', size: 0.040, y: 0.72, az: 4.2, a: 0.66, b: 0.78, fade: 0.82 }
      ],
      fruit: [
        { y: 0.62, az: 1.5, n: 5, r: 0.055, sy: 0.94, color: '#93c052', ripe: '#cf2f22', reach: 0.14, drop: 0.26, fan: 0.32, rough: 0.40, calyx: '#3f7a34', a: 0.72, b: 0.94, ra: 0.78, rb: 1.0 },
        { y: 0.98, az: 4.0, n: 4, r: 0.050, sy: 0.94, color: '#9cc654', ripe: '#d63a28', reach: 0.13, drop: 0.24, fan: 0.32, rough: 0.40, calyx: '#3f7a34', a: 0.76, b: 0.96, ra: 0.82, rb: 1.0 }
      ]
    });
  });

  /* ---------------------------------------------------------- 33. 체리 */
  crop('cherry', P.cherry, function (map) {
    return tree({
      seed: 82, h: 1.46, r0: 0.082, r1: 0.030, limbs: 4, limbLen: 0.44, bark: '#7d5d40',
      leaf: { len: 0.155, asp: 0.95, shape: 'ovate', map: map }, clusterLeaves: 4,
      blossom: true, blossomN: 2, blossomSize: 0.046,
      cherry: true, cherryPairs: 2, cherryR: 0.040, cherryColor: '#b8232f'
    });
  });

  /* ---------------------------------------------------------- 34. 고추 */
  crop('chili', P.chili, function (map) {
    return vinefruit({
      seed: 83, map: map, h: 0.92, r0: 0.030, r1: 0.013, stemColor: '#5f9440',
      nodes: 5, nodeY0: 0.20, nodeY1: 0.72,
      leaf: { len: 0.28, asp: 1.0, shape: 'ovate', cup: 0.28, arch: 0.34, petiole: 0.14, pw: 0.009, tilt: 0.80, map: map },
      branches: [
        { y: 0.42, az: 0.8, len: 0.28, lean: 0.85, leaves: 2 },
        { y: 0.62, az: 3.6, len: 0.24, lean: 0.90, leaves: 2 }
      ],
      flowers: [
        { kind: 'star', color: '#fdfbf0', center: '#e7d78a', size: 0.048, y: 0.50, az: 1.5, a: 0.60, b: 0.72, fade: 0.80 },
        { kind: 'star', color: '#fdfbf0', center: '#e7d78a', size: 0.045, y: 0.70, az: 4.4, a: 0.64, b: 0.76, fade: 0.84 }
      ],
      fruit: [
        { y: 0.46, az: 1.2, n: 3, kind: 'cone', r: 0.028, len: 0.22, color: '#5f9a3c', ripe: '#cc2c1c', reach: 0.10, drop: 0.06, fan: 0.34, rough: 0.34, a: 0.72, b: 0.93, ra: 0.78, rb: 1.0 },
        { y: 0.66, az: 4.2, n: 3, kind: 'cone', r: 0.026, len: 0.20, color: '#66a041', ripe: '#d4331f', reach: 0.09, drop: 0.05, fan: 0.34, rough: 0.34, a: 0.76, b: 0.95, ra: 0.82, rb: 1.0 }
      ]
    });
  });

  /* ---------------------------------------------------------- 35. 오이 */
  crop('cucumber', P.cucumber, function (map) {
    return vinefruit({
      seed: 84, map: map, h: 1.22, r0: 0.032, r1: 0.014, stemColor: '#4f7f38',
      nodes: 5, nodeY0: 0.24, nodeY1: 1.02, stake: true, stakeH: 1.46, stakeX: 0.28,
      leaf: { len: 0.34, asp: 1.15, shape: 'palmate', cup: 0.30, arch: 0.34, wave: 0.10, waveF: 5, petiole: 0.18, pw: 0.011, tilt: 0.86, map: map },
      tendrils: [{ y: 0.55, az: 1.2 }, { y: 0.85, az: 3.8 }, { y: 0.40, az: 5.2 }],
      flowers: [
        { kind: 'daisy', color: '#f0c83a', center: '#d9a52a', size: 0.058, y: 0.78, az: 1.0, a: 0.62, b: 0.74, fade: 0.86 },
        { kind: 'daisy', color: '#f0c83a', center: '#d9a52a', size: 0.052, y: 1.02, az: 4.2, a: 0.66, b: 0.78, fade: 0.88 }
      ],
      fruit: [
        { y: 0.62, az: 1.4, n: 2, kind: 'capsule', r: 0.056, len: 0.32, color: '#3f7b33', ripe: '#3f7b33', reach: 0.10, drop: 0.05, fan: 0.5, rough: 0.40, a: 0.78, b: 1.0 },
        { y: 0.92, az: 4.6, n: 1, kind: 'capsule', r: 0.050, len: 0.26, color: '#457f37', ripe: '#457f37', reach: 0.09, drop: 0.04, a: 0.82, b: 1.0 }
      ]
    });
  });

  /* ---------------------------------------------------------- 36. 가지 */
  crop('gaji', P.eggplant, function (map) {
    return vinefruit({
      seed: 85, map: map, h: 1.02, r0: 0.034, r1: 0.015, stemColor: '#5d4a63',
      nodes: 5, nodeY0: 0.24, nodeY1: 0.84,
      leaf: { len: 0.38, asp: 1.10, shape: 'ovate', cup: 0.30, arch: 0.32, petiole: 0.18, pw: 0.011, tilt: 0.84, map: map },
      branches: [{ y: 0.56, az: 1.6, len: 0.26, lean: 0.9, leaves: 2 }],
      flowers: [
        { kind: 'star', color: '#9a7ac0', center: '#e8d05a', size: 0.062, y: 0.66, az: 1.2, a: 0.60, b: 0.72, fade: 0.82 },
        { kind: 'star', color: '#a283c6', center: '#e8d05a', size: 0.056, y: 0.84, az: 4.0, a: 0.64, b: 0.76, fade: 0.86 }
      ],
      fruit: [
        { y: 0.58, az: 1.0, n: 1, kind: 'capsule', r: 0.080, len: 0.26, color: '#452a63', ripe: '#4d2f6d', reach: 0.11, drop: 0.10, rough: 0.24, calyx: '#5f8a45', a: 0.76, b: 0.98 },
        { y: 0.80, az: 3.9, n: 1, kind: 'capsule', r: 0.072, len: 0.24, color: '#402659', ripe: '#4a2b68', reach: 0.10, drop: 0.09, rough: 0.24, calyx: '#5f8a45', a: 0.80, b: 1.0 }
      ]
    });
  });

  /* ------------------------------------------------------ 37. 알타리무 */
  crop('altari', P.midGreen, function (map) {
    return rootCrop({
      seed: 86, rootKind: 'round', root: { r: 0.135, sy: 1.02, color: '#f6f2e4', shoulder: '#b7d08c', seed: 860 },
      rootA: 0.55, rootB: 1,
      top: rosette({
        seed: 861, n: 11, map: map, len: 0.58, lenMin: 0.28, asp: 1.10, shape: 'ovate',
        cup: 0.28, arch: 0.52, wave: 0.12, waveF: 3, rib: 0.03, petiole: 0.22, pw: 0.022,
        pcolor: '#dfe6c2', tiltOut: 1.22, tiltIn: 0.28, dist: 0.05, rough: 0.66, a0: 0.14, b0: 0.60
      })
    });
  });

  /* --------------------------------------------------------- 38. 양파 */
  crop('onion', P.allium, function (map) {
    return rootCrop({
      seed: 87, rootKind: 'bulb', root: { r: 0.175, h: 0.30, color: '#c99a5c', skin: '#d8b07a', seed: 870 },
      rootA: 0.52, rootB: 1,
      top: allium({
        seed: 871, n: 7, map: map, len: 0.92, width: 0.032, fold: 1.15, lean: 0.04, leanJit: 0.10,
        bend: 0.50, bendJit: 0.30, spread: 0.030, color: '#6d9a52', sheath: false, y0: 0.02, a0t: 0.16
      })
    });
  });

  /* --------------------------------------------------------- 39. 당근 */
  crop('carrot', P.feather, function (map) {
    return rootCrop({
      seed: 88, rootKind: 'taper', root: { r: 0.078, len: 0.30, color: '#e07b2a', shoulder: '#c9a05a', curve: 0.008, seed: 880 },
      rootA: 0.50, rootB: 1,
      top: featherRosette({
        seed: 881, n: 18, map: map, len: 0.40, lenMin: 0.20, pairs: 5, leafA: 0.095, sub: 3,
        leafShape: 'pinna', leafAsp: 0.42, angle: 1.20, petiole: 0.07, tiltOut: 1.02, tiltIn: 0.14,
        stemColor: '#7fa653', arch: 0.12, a0: 0.14, b0: 0.62
      })
    });
  });

  /* --------------------------------------------------------- 40. 감자 */
  crop('potato', P.tomato, function (map) {
    return rootCrop({
      seed: 89, rootKind: 'tuber', root: { n: 5, r: 0.060, seed: 890 },
      rootA: 0.66, rootB: 1,
      top: vinefruit({
        seed: 891, map: map, h: 0.58, r0: 0.026, r1: 0.013, stemColor: '#5f8a42',
        nodes: 3, nodeY0: 0.16, nodeY1: 0.48,
        leaf: { compound: true, len: 0.20, pairs: 3, leafA: 0.105, leafAsp: 0.9, leafShape: 'ovate', angle: 1.0, lift: 0.26, petiole: 0.10, pw: 0.007, tilt: 0.9, map: map },
        flowers: [
          { kind: 'star', color: '#e6dcf0', center: '#e2c040', size: 0.046, y: 0.52, az: 1.2, a: 0.60, b: 0.74, fade: 0.94 },
          { kind: 'star', color: '#dcd0ea', center: '#e2c040', size: 0.042, y: 0.46, az: 4.0, a: 0.64, b: 0.78, fade: 0.94 }
        ]
      })
    });
  });

  /* merge the text metadata with the builder specs */
  var CROPS = SPECS.map(function (s) {
    var m = MD[s.id];
    return {
      id: s.id, ko: m.ko, en: m.en, e: m.e, cat: m.cat,
      root: !!m.root, water: !!m.water,
      L: m.L, LE: m.LE, D: m.D, DE: m.DE, S: m.S, SE: m.SE,
      pdf: m.pdf, pl: m.pl, ple: m.ple,
      _s: s, sc: s.sc,
      b: function () { return s.make(speciesLeaf(s.id, s.tex)); }
    };
  });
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
  var engine = null;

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

  function render() {
    var c = CROPS[state.crop];
    if (!c) return;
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
    /* proper sRGB → linear workflow: colours stay saturated and shadows readable */
    if (T.ColorManagement) {
      if ('legacyMode' in T.ColorManagement) T.ColorManagement.legacyMode = false;
      else if ('enabled' in T.ColorManagement) T.ColorManagement.enabled = true;
    }
    if ('outputColorSpace' in renderer && T.SRGBColorSpace) renderer.outputColorSpace = T.SRGBColorSpace;
    else if (T.sRGBEncoding !== undefined) renderer.outputEncoding = T.sRGBEncoding;
    if (T.ACESFilmicToneMapping !== undefined) {
      renderer.toneMapping = T.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.05;
    }
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = T.PCFSoftShadowMap;

    var scene = new T.Scene();
    var cam = new T.PerspectiveCamera(34, 1, 0.1, 60);

    /* a soft studio environment so leaves and fruit pick up sky light */
    try {
      var ec = cv2(256, 128), ex = ec.getContext('2d');
      var eg = ex.createLinearGradient(0, 0, 0, 128);
      eg.addColorStop(0, '#d6e9ff'); eg.addColorStop(0.40, '#fdfaef');
      eg.addColorStop(0.55, '#e8dabd'); eg.addColorStop(1, '#5b4830');
      ex.fillStyle = eg; ex.fillRect(0, 0, 256, 128);
      var sun = ex.createRadialGradient(64, 26, 2, 64, 26, 46);
      sun.addColorStop(0, 'rgba(255,252,238,1)'); sun.addColorStop(1, 'rgba(255,252,238,0)');
      ex.fillStyle = sun; ex.fillRect(0, 0, 256, 128);
      var et = new T.CanvasTexture(ec);
      et.mapping = T.EquirectangularReflectionMapping;
      var pm = new T.PMREMGenerator(renderer);
      scene.environment = pm.fromEquirectangular(et).texture;
      pm.dispose(); et.dispose();
    } catch (e) { /* environment is a bonus, never a blocker */ }

    /* three-point studio light, soft and a little warm */
    var hemi = new T.HemisphereLight(0xdfeefb, 0x6b5535, 1.05);
    scene.add(hemi);
    var amb = new T.AmbientLight(0xffffff, 0.10);
    scene.add(amb);
    var bounce = new T.DirectionalLight(0xcfd9ab, 0.35);
    bounce.position.set(0.6, -2.0, 2.2);
    scene.add(bounce);
    var keyL = new T.DirectionalLight(0xfff2d8, 2.10);
    keyL.position.set(-3.1, 5.0, 3.2);
    keyL.castShadow = true;
    keyL.shadow.mapSize.width = 1024; keyL.shadow.mapSize.height = 1024;
    var sc = keyL.shadow.camera;
    sc.left = -2.6; sc.right = 2.6; sc.top = 3.0; sc.bottom = -1.6; sc.near = 0.6; sc.far = 16;
    keyL.shadow.bias = -0.0009;
    keyL.shadow.normalBias = 0.022;
    keyL.shadow.radius = 2.2;
    scene.add(keyL);
    var fillL = new T.DirectionalLight(0xcfe2ff, 0.75);
    fillL.position.set(3.4, 2.2, -2.4);
    scene.add(fillL);
    var rimL = new T.DirectionalLight(0xfff6e2, 0.55);
    rimL.position.set(0.6, 2.4, -4.0);
    scene.add(rimL);
    var sunLight = new T.PointLight(0xffe3a2, 0, 9);
    sunLight.position.set(2.2, 2.7, 1.7);
    scene.add(sunLight);

    var stage = new T.Group();
    scene.add(stage);
    window.__g3dbg = { scene: scene, stage: stage, cam: cam, renderer: renderer, T: T };

    /* a wide, very soft shadow pool under everything */
    var pool = new T.Mesh(new T.PlaneGeometry(8.0, 6.0),
      new T.MeshBasicMaterial({ map: radialTex('rgba(70,52,32,0.34)', 'rgba(70,52,32,0)'), transparent: true, depthWrite: false }));
    pool.rotation.x = -PI / 2;
    pool.position.y = -0.795;
    scene.add(pool);

    var planter = null, crop = null, plateGrp = null, planterKey = '';
    var orbit = { az: 0.42, pol: 0.19, dist: 5.0, azT: 0.42, polT: 0.19, distT: 5.0, tx: 0, ty: 0.42, tyT: 0.42, drag: false, base: { az: 0.42, pol: 0.19 } };

    function fitCamera(c, keepAngle) {
      var box = new T.Box3();
      if (planter) box.expandByObject(planter.group);
      if (crop) box.expandByObject(crop.group);
      if (box.isEmpty()) return;
      var size = box.getSize(new T.Vector3());
      var fov = cam.fov * PI / 180;
      var top = Math.max(0.60, box.max.y);
      var bottom = -PLANTER.H;
      var hh = top - bottom;
      var ww = Math.max(size.x, 1.30) * 0.86;
      var hFit = (hh * 0.5) / Math.tan(fov / 2);
      var wFit = (ww * 0.5) / Math.tan(fov / 2) / Math.max(cam.aspect, 0.62);
      orbit.distT = clamp(Math.max(hFit, wFit) * 1.04, 1.8, 8.6);
      orbit.tyT = clamp((top + bottom) * 0.5 + 0.02, -0.10, 1.15);
      orbit.tx = 0;
      if (!keepAngle) {
        orbit.base.az = (crop && crop.root) ? 0.10 : 0.42;
        orbit.azT = orbit.base.az;
        orbit.polT = (crop && crop.root) ? 0.17 : 0.42;
      }
    }

    function buildPlanterFor(c) {
      var k = (c.root ? 'r' : '') + (c.water ? 'w' : '');
      if (planter && planterKey === k) { stage.add(planter.group); return; }
      if (planter) stage.remove(planter.group);
      planter = buildPlanter({ root: !!c.root, water: !!c.water });
      planterKey = k;
      plateGrp = addPlate(planter.group, cropName(c), planter.plateAt[0], planter.plateAt[1]);
      planter.group.traverse(function (o) {
        if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
        if (o.isMesh && o.material && o.material.transparent) { o.castShadow = false; }
      });
      stage.add(planter.group);
    }

    function placedPosition(c) {
      return new T.Vector3(0, 0.030, c.root ? planter.zCut : planter.surface);
    }

    function setCropNow(i) {
      var c = CROPS[i];
      if (crop) {
        stage.remove(crop.group);
        crop = null;
      }
      buildPlanterFor(c);
      if (plateGrp) {
        planter.group.remove(plateGrp);
        plateGrp = addPlate(planter.group, cropName(c));
      }
      crop = c.b();
      crop.root = !!c.root;
      var p = placedPosition(c);
      crop.group.position.copy(p);
      crop.group.scale.setScalar(c.sc || 1);
      crop.group.traverse(function (o) { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      stage.add(crop.group);
      crop.update(1);
      fitCamera(c);
      crop.update(state.t);
    }

    /* water droplets */
    var DN = 130;
    var dpos = new Float32Array(DN * 3), dvel = new Float32Array(DN);
    var dgeo = new T.BufferGeometry();
    dgeo.setAttribute('position', new T.BufferAttribute(dpos, 3));
    var dmat = new T.PointsMaterial({
      color: 0xbfe4f5, size: 0.055, map: radialTex('rgba(255,255,255,0.95)', 'rgba(255,255,255,0)'),
      transparent: true, opacity: 0.92, depthWrite: false, sizeAttenuation: true
    });
    var drops = new T.Points(dgeo, dmat);
    drops.frustumCulled = false;
    stage.add(drops);
    for (var di = 0; di < DN * 3; di++) dpos[di] = 0;
    for (var dj = 0; dj < DN; dj++) dpos[dj * 3 + 1] = -99;
    var dropsOn = false;

    /* sunshine sparkles */
    var SN = 40;
    var spos = new Float32Array(SN * 3);
    var sgeo = new T.BufferGeometry();
    sgeo.setAttribute('position', new T.BufferAttribute(spos, 3));
    var smat = new T.PointsMaterial({
      color: 0xfff4c8, size: 0.075, map: radialTex('rgba(255,250,220,1)', 'rgba(255,240,180,0)'),
      transparent: true, opacity: 0, depthWrite: false, blending: T.AdditiveBlending, sizeAttenuation: true
    });
    var spark = new T.Points(sgeo, smat);
    spark.frustumCulled = false;
    stage.add(spark);

    function seedSparkles() {
      var R = rng(Math.floor(Math.random() * 9999) + 1);
      for (var k = 0; k < SN; k++) {
        var a = R() * TAU, rr = 0.30 + R() * 0.85;
        spos[k * 3] = Math.cos(a) * rr;
        spos[k * 3 + 1] = 0.05 + R() * 1.25;
        spos[k * 3 + 2] = Math.sin(a) * rr * 0.7;
      }
      sgeo.attributes.position.needsUpdate = true;
    }

    /* ------- interaction ------- */
    var lastX = 0, lastY = 0, moved = false, pinch0 = 0, dist0 = 0;
    function onDown(x, y) { orbit.drag = true; moved = false; lastX = x; lastY = y; el.view.classList.add('is-drag'); }
    function onMove(x, y) {
      if (!orbit.drag) return;
      var dx = x - lastX, dy = y - lastY;
      lastX = x; lastY = y;
      if (Math.abs(dx) + Math.abs(dy) > 1) moved = true;
      orbit.azT -= dx * 0.0075;
      orbit.polT = clamp(orbit.polT + dy * 0.0055, -0.12, 0.86);
    }
    function onUp() { orbit.drag = false; el.view.classList.remove('is-drag'); }

    canvas.addEventListener('mousedown', function (e) { onDown(e.clientX, e.clientY); });
    window.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); });
    window.addEventListener('mouseup', onUp);
    canvas.addEventListener('wheel', function (e) {
      e.preventDefault();
      orbit.distT = clamp(orbit.distT * (1 + (e.deltaY > 0 ? 0.10 : -0.10)), 2.0, 9.0);
    }, { passive: false });
    canvas.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) { onDown(e.touches[0].clientX, e.touches[0].clientY); }
      else if (e.touches.length === 2) {
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        pinch0 = Math.sqrt(dx * dx + dy * dy); dist0 = orbit.distT;
      }
    }, { passive: true });
    canvas.addEventListener('touchmove', function (e) {
      if (e.touches.length === 1) {
        onMove(e.touches[0].clientX, e.touches[0].clientY);
        if (moved) e.preventDefault();
      } else if (e.touches.length === 2 && pinch0 > 0) {
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var d = Math.sqrt(dx * dx + dy * dy);
        orbit.distT = clamp(dist0 * (pinch0 / Math.max(1, d)), 2.0, 9.0);
        e.preventDefault();
      }
    }, { passive: false });
    canvas.addEventListener('touchend', onUp);
    canvas.addEventListener('touchcancel', onUp);

    /* ------- loop ------- */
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
      if (sIdx !== lastStage) { lastStage = sIdx; fitCamera(CROPS[state.crop], true); }

      state.wet = Math.max(0, state.wet - dt * 0.16);
      state.sun = Math.max(0, state.sun - dt * 0.28);
      keyL.intensity = 2.10 + 0.60 * state.sun;
      hemi.intensity = 1.05 + 0.20 * state.sun;
      sunLight.intensity = 2.4 * state.sun;
      if (planter) {
        var dark = 1 - 0.26 * state.wet;
        planter.soilM.color.setRGB(dark, dark * 0.98, dark * 0.96);
        planter.soilM2.color.setRGB(dark * 0.94, dark * 0.93, dark * 0.92);
      }

      if (dropsOn) {
        var any = false;
        for (var d = 0; d < DN; d++) {
          if (dpos[d * 3 + 1] <= -50) continue;
          dpos[d * 3 + 1] -= dvel[d] * dt;
          if (dpos[d * 3 + 1] < -0.02) { dpos[d * 3 + 1] = -99; }
          else any = true;
        }
        dgeo.attributes.position.needsUpdate = true;
        if (!any) dropsOn = false;
      }
      if (smat.opacity > 0.01) {
        smat.opacity = Math.max(0, smat.opacity - dt * 0.50);
        spark.rotation.y += dt * 0.30;
      }

      orbit.dist += (orbit.distT - orbit.dist) * Math.min(1, dt * 5.0);
      orbit.ty += (orbit.tyT - orbit.ty) * Math.min(1, dt * 4.0);
      orbit.az += (orbit.azT - orbit.az) * Math.min(1, dt * 6.0);
      orbit.pol += (orbit.polT - orbit.pol) * Math.min(1, dt * 6.0);
      var cp = Math.cos(orbit.pol), sp = Math.sin(orbit.pol);
      cam.position.set(orbit.dist * cp * Math.sin(orbit.az), orbit.ty + orbit.dist * sp, orbit.dist * cp * Math.cos(orbit.az));
      cam.lookAt(orbit.tx, orbit.ty, 0);

      renderer.render(scene, cam);
    }

    function resize() {
      var w = el.view.clientWidth, h = el.view.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      if (crop) fitCamera(CROPS[state.crop]);
    }
    if (window.ResizeObserver) {
      new ResizeObserver(resize).observe(el.view);
    } else {
      window.addEventListener('resize', resize);
    }
    resize();
    requestAnimationFrame(frame);

    return {
      setT: function (t) { },
      setCrop: function (i) { setCropNow(i); },
      water: function () {
        var R = rng(Math.floor(Math.random() * 999) + 1);
        for (var k = 0; k < DN; k++) {
          var a = R() * TAU, rr = R() * 0.55;
          dpos[k * 3] = Math.cos(a) * rr;
          dpos[k * 3 + 1] = 1.5 + R() * 0.9;
          dpos[k * 3 + 2] = Math.sin(a) * rr * 0.7 + 0.1;
          dvel[k] = 1.6 + R() * 1.1;
        }
        dgeo.attributes.position.needsUpdate = true;
        dropsOn = true;
      },
      sun: function () { seedSparkles(); smat.opacity = 0.95; },
      reset: function () {
        orbit.azT = orbit.base.az; orbit.polT = (crop && crop.root) ? 0.17 : 0.42;
        if (crop) fitCamera(CROPS[state.crop], true);
      }
    };
  }

  /* ------------------------------------------------------------- START */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
  function start() {
    engine = createEngine();
    setTab('all');
    setCrop(0, true);
    /* #crop=carrot&t=1 — a direct link to one crop and one growth point */
    var h = {};
    (location.hash || '').replace(/^#/, '').split('&').forEach(function (kv) {
      var p2 = kv.split('=');
      if (p2[0]) h[decodeURIComponent(p2[0])] = decodeURIComponent(p2[1] || '');
    });
    if (h.crop) {
      for (var i = 0; i < CROPS.length; i++) if (CROPS[i].id === h.crop) { setCrop(i, true); break; }
    }
    if (h.t != null && h.t !== '') {
      state.t = clamp(parseFloat(h.t), 0, 1);
      render();
    }
    if (engine) engine.setT(state.t);
    window.__g3ready = true;

    /* #all=1 — walk every crop once (build + grow), for a smoke test */
    if (h.all) {
      var k = 0;
      var step = function () {
        if (k >= CROPS.length) { window.__allDone = k; return; }
        try {
          setCrop(k, true);
          state.t = (k % 2) ? 1 : 0.3;
          render();
          if (engine) engine.setT(state.t);
        } catch (e) {
          window.__errs = window.__errs || [];
          window.__errs.push(CROPS[k].id + ': ' + (e && e.message));
        }
        k++;
        setTimeout(step, 280);
      };
      setTimeout(step, 400);
    }
  }
})();
