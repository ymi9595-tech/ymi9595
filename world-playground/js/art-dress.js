/* ==========================================================================
   WORLD PLAYGROUND — paper-doll atelier
   One finely drawn fashion figure (400×620 stage) wearing eight traditional
   outfits. Every outfit is built from the same skeleton, so the doll keeps one
   body, one face and one set of proportions across all eight countries; only
   the cloth, the hair and the props change.

   Layer order (fixed by dress.js):
     outfit.behind → hairBack → skin → outfit.garment → head → hairFront
     → outfit.front → headwear → prop
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ util */
  function clamp(n) { return Math.max(0, Math.min(255, Math.round(n))); }
  function hex2rgb(h) {
    h = String(h).replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function shade(hex, amt) {
    return '#' + hex2rgb(hex).map(function (v) { return clamp(v + amt).toString(16).padStart(2, '0'); }).join('');
  }
  function mix(h1, h2, t) {
    var a = hex2rgb(h1), b = hex2rgb(h2);
    return '#' + a.map(function (v, i) { return clamp(v + (b[i] - v) * t).toString(16).padStart(2, '0'); }).join('');
  }
  function rgba(hex, a) {
    var c = hex2rgb(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }
  function pt(cx, cy, r, deg) {
    var a = deg * Math.PI / 180;
    return [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
  }
  /* pie slice from the centre, angles in degrees */
  function sector(cx, cy, r, a0, a1) {
    var p0 = pt(cx, cy, r, a0), p1 = pt(cx, cy, r, a1);
    var large = Math.abs(a1 - a0) > 180 ? 1 : 0;
    return 'M' + cx + ' ' + cy + 'L' + p0[0].toFixed(2) + ' ' + p0[1].toFixed(2) +
      'A' + r + ' ' + r + ' 0 ' + large + ' 1 ' + p1[0].toFixed(2) + ' ' + p1[1].toFixed(2) + 'Z';
  }

  var SKINS = [
    { id: 'porcelain', hex: '#FBE3D2' },
    { id: 'honey',     hex: '#F2C7A4' },
    { id: 'amber',     hex: '#DFA379' },
    { id: 'cocoa',     hex: '#B67B54' },
    { id: 'ebony',     hex: '#7C5238' }
  ];

  var INK = '#3A2E38';

  /* ----------------------------------------------------------------- skeleton */
  var G = {
    headTop: 52, chin: 130,
    shoulder: 152, bust: 200, waist: 248, hip: 276,
    knee: 440, ankle: 566, sole: 596
  };

  /* ------------------------------------------------------------- body: skin */
  function torso(skin) {
    var d = shade(skin, -30);
    return '<g>' +
      '<path d="M191.6 108h16.8v36c0 8-16.8 8-16.8 0z" fill="' + skin + '"/>' +
      '<path d="M191.6 108h16.8v12c-5.6 4-11.2 4-16.8 0z" fill="' + d + '" opacity=".26"/>' +
      '<path d="M200 146c-13 0-25 3-32 8-4 3-5 9-4 17 2 18 5 42 7 62 1 12 2 24 3 35h52c1-11 2-23 3-35 2-20 5-44 7-62 1-8 0-14-4-17-7-5-19-8-32-8z" fill="' + skin + '"/>' +
      '<path d="M200 202c-9.5 0-17 4-17 10 0 5.4 7.5 9.4 17 9.4s17-4 17-9.4c0-6-7.5-10-17-10z" fill="' + d + '" opacity=".12"/>' +
      '<path d="M200 186v62" stroke="' + d + '" stroke-width="1.1" opacity=".1"/>' +
      '</g>';
  }

  function arms(skin) {
    var d = shade(skin, -26);
    var left = '<path d="M167 152c-5 1-8 4-9 9-2 12-4 34-5 56-1 22-1 44 0 66 0 12 1 22 2 30h11c1-10 1-21 1-32 0-21 0-43 1-64 1-21 3-42 6-56z" fill="' + skin + '"/>' +
      '<path d="M155 240c2 12 3 26 3 38" stroke="' + d + '" stroke-width="2.4" opacity=".16" fill="none"/>' +
      '<ellipse cx="160" cy="154" rx="6" ry="7" fill="' + d + '" opacity=".1"/>';
    return left + '<g transform="translate(400 0) scale(-1 1)">' + left + '</g>';
  }

  function legs(skin) {
    var d = shade(skin, -26);
    var one = '<path d="M184 262c-3 26-5 62-5 98 0 36 1 78 2 108 0 8 0 14-1 20h12c1-6 1-12 1-20 1-30 2-72 2-108 0-36 0-72 2-98z" fill="' + skin + '"/>' +
      '<path d="M186 300c-1 30-2 72-2 108" stroke="' + d + '" stroke-width="2" opacity=".13" fill="none"/>' +
      '<ellipse cx="190" cy="452" rx="5.6" ry="9" fill="' + d + '" opacity=".1"/>';
    return one + '<g transform="translate(400 0) scale(-1 1)">' + one + '</g>';
  }

  function outlineShoes(svg) {
    return '<g stroke="' + rgba('#4A3B45', .22) + '" stroke-width=".9" stroke-linejoin="round">' + svg + '</g>';
  }

  function hands(skin, mode) {
    var d = shade(skin, -40);
    function hand(x, y, rot) {
      return '<g transform="translate(' + x + ' ' + y + ') rotate(' + rot + ')">' +
        '<path d="M-4.6-6c-1.2 5-1.4 11-.4 16 .7 3.4 2.6 5.4 5 5.4s4.3-2 5-5.4c1-5 .8-11-.4-16-.9-3.4-2.4-5-4.6-5s-3.7 1.6-4.6 5z" fill="' + skin + '"/>' +
        '<path d="M-5.4-2.6c-1.2 1.6-1.5 4-.7 5.8.6 1.6 1.8 2.2 2.6 1.6" fill="' + skin + '"/>' +
        '<path d="M-2.2 6c-.1 2.6.1 4.8.7 6.4" stroke="' + d + '" stroke-width="1.1" opacity=".35" fill="none"/>' +
        '<path d="M1.4 6c0 2.4.2 4.4.7 5.8" stroke="' + d + '" stroke-width="1" opacity=".28" fill="none"/>' +
        '<path d="M-4-3.4c1.2.9 2.6 1.2 4 1.2s2.8-.3 4-1.2" stroke="' + d + '" stroke-width=".9" opacity=".2" fill="none"/>' +
        '</g>';
    }
    return hand(152, 318, -7) + hand(248, 318, 7);
  }

  /* --------------------------------------------------------------- body: head */
  function head(skin, opt) {
    opt = opt || {};
    var d = shade(skin, -26), dd = shade(skin, -52), lt = shade(skin, 20);
    var lip = opt.lip || '#C4605F';
    var iris = opt.iris || '#6B4A34';
    var brow = mix(opt.hair || '#3B2A26', skin, .12);
    var OUT = 'stroke="' + rgba(dd, .42) + '" stroke-width=".9" stroke-linejoin="round"';

    var g = '<g class="wp-head">';

    /* face */
    g += '<path d="M200 52c12.4 0 22.4 7 25.4 19.4 2.6 10.6 2 23.8-2.4 34.6-3.9 9.4-13 16.6-23 16.6s-19.1-7.2-23-16.6c-4.4-10.8-5-24-2.4-34.6C177.6 59 187.6 52 200 52z" fill="' + skin + '" ' + OUT + '/>';
    /* cheek light, jaw shadow, forehead glow */
    g += '<path d="M180 99c4 6 11 11 20 11s16-5 20-11c-3 12-11 21-20 21s-17-9-20-21z" fill="' + lt + '" opacity=".28"/>' +
      '<path d="M174.5 86c-1 9 1 18 5 24" stroke="' + d + '" stroke-width="3.4" opacity=".1" fill="none"/>' +
      '<path d="M225.5 86c1 9-1 18-5 24" stroke="' + d + '" stroke-width="3.4" opacity=".1" fill="none"/>' +
      '<ellipse cx="200" cy="70" rx="14" ry="6.5" fill="#FFFFFF" opacity=".15"/>';
    /* brows */
    g += '<path d="M180.8 82.4c3.2-2.2 7.8-2.6 11.4-.9" stroke="' + brow + '" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".68"/>' +
      '<path d="M219.2 82.4c-3.2-2.2-7.8-2.6-11.4-.9" stroke="' + brow + '" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".68"/>';
    /* eyes — soft almond, iris filled to the lids */
    function eye(cx, flip) {
      var s = flip ? -1 : 1;
      var lid = 'M' + (cx - 6.4) + ' 92.4c1.4-4 3.8-6 6.4-6s5 2 6.4 6c-1.5 3.2-3.8 4.8-6.4 4.8s-4.9-1.6-6.4-4.8z';
      return '<g>' +
        '<path d="' + lid + '" fill="#FDF9F6"/>' +
        '<clipPath id="ec' + cx + '"><path d="' + lid + '"/></clipPath>' +
        '<g clip-path="url(#ec' + cx + ')">' +
        '<circle cx="' + cx + '" cy="91" r="4.3" fill="' + iris + '"/>' +
        '<circle cx="' + cx + '" cy="92.4" r="2" fill="' + shade(iris, -55) + '"/>' +
        '<circle cx="' + (cx - 1.4) + '" cy="89.2" r="1.4" fill="#FFFFFF" opacity=".95"/>' +
        '<circle cx="' + (cx + 1.8) + '" cy="93.8" r=".8" fill="#FFFFFF" opacity=".45"/>' +
        '<path d="M' + (cx - 7) + ' 85h14v4.2c-4-1.8-10-1.8-14 0z" fill="' + dd + '" opacity=".2"/>' +
        '</g>' +
        '<path d="M' + (cx - 6.6) + ' 92.4c1.4-4.2 3.9-6.3 6.6-6.3s5.2 2.1 6.6 6.3" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" fill="none"/>' +
        '<path d="M' + (cx + s * 6.2) + ' 91.4l' + (s * 2.2) + '-2.6" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 5) + ' 95.2c1.5 1.2 3.2 1.9 5 1.9s3.5-.7 5-1.9" stroke="' + d + '" stroke-width=".8" stroke-linecap="round" fill="none" opacity=".38"/>' +
        '<path d="M' + (cx - 5.6) + ' 88.2c1.4-1.4 3.4-2.2 5.6-2.2" stroke="#FFFFFF" stroke-width=".8" fill="none" opacity=".5"/>' +
        '<path d="M' + (cx - 5) + ' 85.4c1.4-1.6 3.2-2.4 5-2.4s3.6.8 5 2.4" stroke="' + d + '" stroke-width=".8" fill="none" opacity=".28"/>' +
        '<path d="M' + (cx - 4.4) + ' 96.4c1.3 1 2.8 1.6 4.4 1.6" stroke="' + INK + '" stroke-width=".7" fill="none" opacity=".26"/>' +
        '</g>';
    }
    g += eye(187.8, false) + eye(212.2, true);
    /* nose */
    g += '<path d="M199.4 96.4c-1.1 3.4-1.6 5.4-.3 6.2.9.5 1.9.3 2.5-.3" stroke="' + d + '" stroke-width="1.1" stroke-linecap="round" fill="none" opacity=".45"/>' +
      '<ellipse cx="198.8" cy="102.6" rx="2.1" ry=".85" fill="' + d + '" opacity=".16"/>';
    /* lips */
    g += '<path d="M193.9 109.9c1.7-1.2 3.2-1.5 4.6-.6.5.3.9.7 1.5.7s1-.4 1.5-.7c1.4-.9 2.9-.6 4.6.6-1.4 3-3.6 4.6-6.1 4.6s-4.7-1.6-6.1-4.6z" fill="' + lip + '"/>' +
      '<path d="M196 110.4c2.6-.6 5.4-.6 8 0" stroke="' + shade(lip, -48) + '" stroke-width=".85" fill="none" opacity=".65"/>' +
      '<path d="M198.4 112.7c1 .4 2.2.4 3.2 0" stroke="#FFFFFF" stroke-width=".75" fill="none" opacity=".5"/>';
    /* blush */
    g += '<ellipse cx="181.6" cy="103" rx="6.6" ry="4" fill="#F08C86" opacity=".17"/>' +
      '<ellipse cx="218.4" cy="103" rx="6.6" ry="4" fill="#F08C86" opacity=".17"/>';

    g += '</g>';
    return g;
  }

  /* --------------------------------------------------------------- body: hair */
  function hair(style, col) {
    var dk = shade(col, -34), lt = shade(col, 48), md = shade(col, 16);

    function shine(paths) {
      return paths.map(function (p) {
        return '<path d="' + p[0] + '" stroke="' + lt + '" stroke-width="' + p[1] + '" stroke-linecap="round" fill="none" opacity="' + p[2] + '"/>';
      }).join('');
    }
    function strand(paths) {
      return paths.map(function (p) {
        return '<path d="' + p[0] + '" stroke="' + dk + '" stroke-width="' + p[1] + '" stroke-linecap="round" fill="none" opacity="' + p[2] + '"/>';
      }).join('');
    }

    var back = '', front = '';

    switch (style) {
      /* ---------------------------------------------------------- Korea */
      case 'korean-bun': {
        var cap = sleekCap(col, dk, lt);
        /* a braided bun sitting at the crown of the head */
        back = '<path d="M200 38C174 38 158 56 158 82c0 16 4 28 12 35 10 7 50 7 60 0 8-7 12-19 12-35 0-26-16-44-42-44z" fill="' + col + '"/>' +
          '<path d="M172 50c-7 8-10 18-9 28" stroke="' + lt + '" stroke-width="4" fill="none" opacity=".1" stroke-linecap="round"/>' +
          '<path d="M228 50c7 8 10 18 9 28" stroke="' + lt + '" stroke-width="3" fill="none" opacity=".08" stroke-linecap="round"/>' +
          '<ellipse cx="200" cy="32" rx="19" ry="16" fill="' + col + '"/>' +
          '<ellipse cx="200" cy="32" rx="19" ry="16" fill="' + dk + '" opacity=".16"/>' +
          '<path d="M186 24c4-5 9-7 14-7M214 24c-4-5-9-7-14-7" stroke="' + lt + '" stroke-width="1.4" fill="none" opacity=".25" stroke-linecap="round"/>' +
          '<path d="M182 34c6 5 12 7 18 7s12-2 18-7" stroke="' + dk + '" stroke-width="1.2" fill="none" opacity=".3"/>';
        front = cap +
          '<g>' +
          /* braid wrapped round the bun */
          '<path d="M186 26c2-9 9-14 16-13" stroke="' + dk + '" stroke-width="1.6" fill="none" opacity=".4"/>' +
          '<path d="M214 26c-2-9-9-14-16-13" stroke="' + dk + '" stroke-width="1.6" fill="none" opacity=".3"/>' +
          '<path d="M191 24c2-6 6-10 11-11" stroke="' + lt + '" stroke-width="1.6" fill="none" opacity=".18" stroke-linecap="round"/>' +
          /* one loose strand in front of each ear */
          '<path d="M163 82c-2 11 0 20 3 27" stroke="' + col + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
          '<path d="M237 82c2 11 0 20-3 27" stroke="' + col + '" stroke-width="2.8" fill="none" stroke-linecap="round"/>' +
          '</g>';
        break;
      }
      /* ---------------------------------------------------------- Japan */
      case 'japanese-chignon': {
        back = '<path d="M200 38C174 38 158 56 158 82c0 16 4 28 12 35 10 7 50 7 60 0 8-7 12-19 12-35 0-26-16-44-42-44z" fill="' + col + '"/>' +
          '<ellipse cx="234" cy="70" rx="21" ry="16" fill="' + col + '" transform="rotate(-24 234 70)"/>' +
          '<ellipse cx="234" cy="70" rx="21" ry="16" fill="' + dk + '" opacity=".16" transform="rotate(-24 234 70)"/>' +
          '<path d="M222 60c6-4 13-3 18 2" stroke="' + lt + '" stroke-width="2" fill="none" opacity=".3"/>';
        front = sleekCap(col, dk, lt) +
          '<path d="M164 82c-2 11 0 20 3 27" stroke="' + col + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
          '<path d="M236 82c2 11 0 20-3 27" stroke="' + col + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
        break;
      }
      /* -------------------------------------------------------- Vietnam */
      case 'vietnamese-long': {
        back = '<path d="M200 40c-22 0-37 18-37 46 0 34 2 66 4 100 2 26 3 48 3 64h60c0-16 1-38 3-64 2-34 4-66 4-100 0-28-15-46-37-46z" fill="' + col + '"/>' +
          '<path d="M176 60c-8 12-11 28-10 44 1 24 3 50 3 74" stroke="' + lt + '" stroke-width="4" fill="none" opacity=".14" stroke-linecap="round"/>' +
          '<path d="M226 58c8 12 11 28 10 44-1 24-3 50-3 74" stroke="' + dk + '" stroke-width="3" fill="none" opacity=".2" stroke-linecap="round"/>';
        front = sleekCap(col, dk, lt) +
          '<path d="M166 84c-1 10 0 18 2 24" stroke="' + col + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
          '<path d="M234 84c1 10 0 18-2 24" stroke="' + col + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
        break;
      }
      /* ------------------------------------------------- Taiwan/Chinese */
      case 'chinese-bun': {
        back = '<path d="M200 38C174 38 158 56 158 82c0 16 4 28 12 35 10 7 50 7 60 0 8-7 12-19 12-35 0-26-16-44-42-44z" fill="' + col + '"/>' +
          '<ellipse cx="200" cy="126" rx="20" ry="14" fill="' + col + '"/>' +
          '<ellipse cx="200" cy="126" rx="20" ry="14" fill="' + dk + '" opacity=".2"/>' +
          '<path d="M188 120c4-4 10-6 16-5" stroke="' + lt + '" stroke-width="2" fill="none" opacity=".3"/>';
        front = sleekCap(col, dk, lt) +
          '<path d="M164 80c-2 12 0 22 3 29" stroke="' + col + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
          '<path d="M236 80c2 12 0 22-3 29" stroke="' + col + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
        break;
      }
      /* ---------------------------------------------------------- India */
      case 'indian-braid': {
        back = '<path d="M200 38C174 38 158 56 158 82c0 16 4 28 12 35 10 7 50 7 60 0 8-7 12-19 12-35 0-26-16-44-42-44z" fill="' + col + '"/>';
        front = sleekCap(col, dk, lt) +
          braidPath([[226, 104], [238, 140], [244, 186], [246, 230], [244, 262]], col, dk, lt) +
          '<path d="M166 84c-2 12 0 22 3 28" stroke="' + col + '" stroke-width="2.6" fill="none" stroke-linecap="round"/>';
        break;
      }
      /* ------------------------------------------------------- Scotland */
      case 'curly': {
        back = '<path d="M200 40C172 40 152 60 150 90c-2 26 0 48 6 64 2 6 8 6 9 1 1-4-2-9-4-16-3-11-4-24-2-36 3-17 16-27 41-27s38 10 41 27c2 12 1 25-2 36-2 7-5 12-4 16 1 5 7 5 9-1 6-16 8-38 6-64-2-30-22-50-50-50z" fill="' + col + '"/>' +
          '<g fill="' + col + '">' +
          '<circle cx="156" cy="88" r="15"/><circle cx="152" cy="112" r="14"/><circle cx="158" cy="136" r="13"/>' +
          '<circle cx="244" cy="88" r="15"/><circle cx="248" cy="112" r="14"/><circle cx="242" cy="136" r="13"/>' +
          '<circle cx="170" cy="150" r="10"/><circle cx="230" cy="150" r="10"/></g>' +
          '<g fill="' + dk + '" opacity=".18">' +
          '<circle cx="156" cy="104" r="12"/><circle cx="244" cy="104" r="12"/><circle cx="152" cy="126" r="10"/><circle cx="248" cy="126" r="10"/></g>';
        front = sleekCap(col, dk, lt) +
          '<g fill="' + col + '"><circle cx="162" cy="78" r="9"/><circle cx="238" cy="78" r="9"/><circle cx="158" cy="96" r="8"/><circle cx="242" cy="96" r="8"/></g>' +
          '<path d="M176 48c-10 6-16 16-17 27" stroke="' + lt + '" stroke-width="3" fill="none" opacity=".22" stroke-linecap="round"/>';
        break;
      }
      /* --------------------------------------------------------- Mexico */
      case 'mexican-braids': {
        back = '<path d="M200 38C174 38 158 56 158 82c0 16 4 28 12 35 10 7 50 7 60 0 8-7 12-19 12-35 0-26-16-44-42-44z" fill="' + col + '"/>';
        front = sleekCap(col, dk, lt) +
          braidPath([[162, 92], [152, 130], [150, 172], [154, 208]], col, dk, lt) +
          braidPath([[238, 92], [248, 130], [250, 172], [246, 208]], col, dk, lt);
        break;
      }
      default:
        break;
    }
    return { back: back, front: front };
  }

  /* a sleek, pulled-back cap of hair — the shared base for most updos */
  function sleekCap(col, dk, lt) {
    var d = 'M164 78C160 58 176 42 200 42s40 16 36 36c-3-9-9-13-16-15-6-1.4-13-1.9-20-1.9s-14 .5-20 1.9c-7 2-13 6-16 15z';
    function shine(paths) {
      return paths.map(function (p) {
        return '<path d="' + p[0] + '" stroke="' + lt + '" stroke-width="' + p[1] + '" stroke-linecap="round" fill="none" opacity="' + p[2] + '"/>';
      }).join('');
    }
    function strand(paths) {
      return paths.map(function (p) {
        return '<path d="' + p[0] + '" stroke="' + dk + '" stroke-width="' + p[1] + '" stroke-linecap="round" fill="none" opacity="' + p[2] + '"/>';
      }).join('');
    }
    return '<path d="' + d + '" fill="' + col + '"/>' +
      '<path d="M236 78c-3-9-9-13-16-15-6-1.4-13-1.9-20-1.9s-14 .5-20 1.9c-7 2-13 6-16 15" fill="none" stroke="' + rgba(dk, .3) + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<clipPath id="cap-clip"><path d="' + d + '"/></clipPath>' +
      '<g clip-path="url(#cap-clip)">' +
      '<path d="M200 38v22" stroke="' + dk + '" stroke-width="1.1" opacity=".3"/>' +
      shine([['M178 50c-11 5-18 16-19 28', 3.2, .24], ['M222 50c11 5 18 16 19 28', 2.6, .18],
        ['M190 45c-12 3-21 11-24 22', 1.6, .16]]) +
      strand([['M196 44c-3 9-5 19-4 27', .9, .12], ['M206 44c3 9 5 19 4 27', .9, .12]]) +
      '</g>';
  }

  /* a braid travelling through the given points */
  function braidPath(points, col, dk, lt) {
    var out = '';
    var seg = 11;
    for (var s = 0; s < points.length - 1; s++) {
      var a = points[s], b = points[s + 1];
      for (var i = 0; i < seg; i++) {
        var t = i / seg;
        var x = a[0] + (b[0] - a[0]) * t;
        var y = a[1] + (b[1] - a[1]) * t;
        var w = 5.4 - s * 0.35;
        var rot = (i % 2 ? 22 : -22);
        out += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="' + w.toFixed(1) + '" ry="' + (w * 0.72).toFixed(1) + '" transform="rotate(' + rot + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + col + '"/>' +
          '<path d="M' + (x - w * 0.7).toFixed(1) + ' ' + (y + 1).toFixed(1) + 'q' + (w * 0.7).toFixed(1) + ' 1.6 ' + (w * 1.4).toFixed(1) + ' 0" stroke="' + dk + '" stroke-width=".8" fill="none" opacity=".3"/>';
      }
    }
    return out;
  }

  /* a little braid: overlapping beads along a curve, plus a knot at the end */
  function braid(x0, y0, x1, y1, col, dk, lt) {
    var out = '';
    var n = 9;
    var cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 14;
    for (var i = 0; i <= n; i++) {
      var t = i / n;
      var x = (1 - t) * (1 - t) * x0 + 2 * t * (1 - t) * (x0 + 12) + t * t * x1;
      var y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * (y0 - 18) + t * t * y1;
      out += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="6.2" ry="4.6" transform="rotate(' + (-14 + i * 2) + ' ' + x.toFixed(1) + ' ' + y.toFixed(1) + ')" fill="' + col + '"/>' +
        '<path d="M' + (x - 4).toFixed(1) + ' ' + (y + 1).toFixed(1) + 'q4 2 8 0" stroke="' + dk + '" stroke-width=".9" fill="none" opacity=".35"/>';
    }
    out += '<ellipse cx="' + x1 + '" cy="' + y1 + '" rx="6" ry="5" fill="' + col + '"/>' +
      '<path d="M' + (x1 - 3) + ' ' + (y1 - 3) + 'q6-3 9 2" stroke="' + lt + '" stroke-width="1.4" fill="none" opacity=".5"/>';
    return out;
  }

  /* ================================================================ outfits */
  var DRESS = {};

  /* ----------------------------------------------------------- 1 · Korea */
  DRESS.kr = {
    flag: 'KR',
    name: { en: 'Korea', ko: '대한민국' },
    garment: { en: 'Hanbok', ko: '한복' },
    hairStyle: 'korean-bun',
    palettes: [
      { a: '#FDEEE2', b: '#D8505C', c: '#C8A24A', name: { en: 'Peach & persimmon', ko: '살구빛 저고리 · 감빛 치마' } },
      { a: '#E4F0E6', b: '#3F5470', c: '#B08A3E', name: { en: 'Jade & indigo', ko: '옥빛 저고리 · 쪽빛 치마' } },
      { a: '#FFFBF3', b: '#B79BD4', c: '#7E6AAB', name: { en: 'Ivory & lilac', ko: '아이보리 · 라일락' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="kr-a" x1="0.1" y1="0" x2="0.85" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 10) + '"/><stop offset=".5" stop-color="' + a + '"/><stop offset="1" stop-color="' + shade(a, -28) + '"/></linearGradient>' +
        '<linearGradient id="kr-b" x1="0.22" y1="0" x2="0.78" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 30) + '"/><stop offset=".34" stop-color="' + shade(b, 4) + '"/><stop offset="1" stop-color="' + shade(b, -44) + '"/></linearGradient>' +
        '<linearGradient id="kr-g" x1="0" y1="0" x2="0.7" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 48) + '"/><stop offset=".45" stop-color="' + g + '"/><stop offset="1" stop-color="' + shade(g, -36) + '"/></linearGradient>' +
        '<pattern id="kr-pat" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(6)">' +
          '<g fill="' + shade(g, 50) + '" opacity=".45">' +
          '<circle cx="11" cy="11" r="2"/><circle cx="16" cy="11" r="2"/><circle cx="13.5" cy="8.6" r="2"/><circle cx="13.5" cy="13.4" r="2"/>' +
          '<circle cx="33" cy="33" r="1.6"/><circle cx="37" cy="33" r="1.6"/><circle cx="35" cy="31" r="1.6"/><circle cx="35" cy="35" r="1.6"/>' +
          '<circle cx="35" cy="11" r="1.2" opacity=".7"/><circle cx="11" cy="35" r="1.2" opacity=".7"/></g>' +
        '</pattern>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, b = c.b, g = c.c, gd = shade(g, -24);

      /* ---- chima: bell skirt, floor length ---- */
      var skirtD = 'M200 192c-15 0-25 5-26 13-4 52-14 172-27 268-3 22-5 48-5 62 0 6 3 9 9 9h98c6 0 9-3 9-9 0-14-2-40-5-62-13-96-23-216-27-268-1-8-11-13-24-13z';
      var skirt = '<path d="' + skirtD + '" fill="url(#kr-b)"/>' +
        '<clipPath id="kr-sk"><path d="' + skirtD + '"/></clipPath>';

      skirt += '<g clip-path="url(#kr-sk)">' +
        '<rect x="104" y="200" width="192" height="180" fill="url(#kr-pat)" opacity=".5"/>' +
        /* pleats */
        (function () {
          var out = '';
          var xs = [-52, -38, -24, -10, 4, 18, 32, 46, 58];
          xs.forEach(function (x, i) {
            var topX = 200 + x * 0.4;
            var botX = 200 + x * 1.3;
            out += '<path d="M' + topX + ' 200C' + (topX + x * 0.4) + ' 300 ' + (botX - x * 0.05) + ' 430 ' + botX + ' 548" ' +
              'stroke="' + (i % 2 ? shade(b, 44) : shade(b, -46)) + '" stroke-width="' + (i % 2 ? 3.6 : 2.8) + '" fill="none" opacity="' + (i % 2 ? '.18' : '.24') + '" stroke-linecap="round"/>';
          });
          out += '<path d="M174 210c-6 66-18 172-26 262" stroke="' + shade(b, 56) + '" stroke-width="10" fill="none" opacity=".13" stroke-linecap="round"/>' +
            '<path d="M226 210c6 66 18 172 26 262" stroke="' + shade(b, -56) + '" stroke-width="14" fill="none" opacity=".15" stroke-linecap="round"/>' +
            '<path d="M198 210c-3 70-6 150-8 220" stroke="#FFFFFF" stroke-width="9" fill="none" opacity=".06" stroke-linecap="round"/>' +
            '<path d="M212 214c3 62 7 146 10 214" stroke="#FFFFFF" stroke-width="5" fill="none" opacity=".045" stroke-linecap="round"/>' +
            '<path d="M184 218c-6 62-14 148-20 216" stroke="' + shade(b, -60) + '" stroke-width="6" fill="none" opacity=".1" stroke-linecap="round"/>' +
            '<path d="M220 222c6 58 14 144 20 212" stroke="' + shade(b, -60) + '" stroke-width="6" fill="none" opacity=".1" stroke-linecap="round"/>';
          return out;
        })() +
        /* hem band */
        '<rect x="104" y="534" width="192" height="24" fill="' + shade(b, -30) + '"/>' +
        '<rect x="104" y="534" width="192" height="2.4" fill="url(#kr-g)" opacity=".95"/>' +
        '<rect x="104" y="554" width="192" height="1.6" fill="' + rgba(g, .5) + '"/>' +
        '</g>';

      /* waist seam */
      var waist = '<path d="M175 197c8 5 17 7 25 7s17-2 25-7" stroke="' + shade(b, -34) + '" stroke-width="2.2" fill="none" opacity=".4"/>';

      /* ---- jeogori ---- */
      var jackD = 'M200 145c-16 0-30 3-36 10-3 4-4 10-3 17 2 14 4 27 5 37 1 7 6 10 14 10h40c8 0 13-3 14-10 1-10 3-23 5-37 1-7 0-13-3-17-6-7-20-10-36-10z';
      var jack = '<path d="' + jackD + '" fill="url(#kr-a)"/>' +
        '<path d="M200 147c-14 0-26 3-32 8 5-2 11-3 17-3 6 0 11 1 15 3 4-2 9-3 15-3 6 0 12 1 17 3-6-5-18-8-32-8z" fill="#FFFFFF" opacity=".38"/>' +
        '<path d="M180 160c-2 18-3 34-2 46" stroke="' + shade(c.a, -30) + '" stroke-width="5" fill="none" opacity=".16" stroke-linecap="round"/>' +
        '<path d="M220 160c2 18 3 34 2 46" stroke="' + shade(c.a, -30) + '" stroke-width="5" fill="none" opacity=".16" stroke-linecap="round"/>' +
        '<path d="M198 168c-2 16-3 30-2 42" stroke="#FFFFFF" stroke-width="8" fill="none" opacity=".09"/>' +
        '<path d="M168 208c10 8 22 11 32 11s22-3 32-11c-2 8-4 12-6 14-8 6-18 9-26 9s-18-3-26-9c-2-2-4-6-6-14z" fill="' + rgba(shade(b, -60), .18) + '"/>' +
        '<path d="M200 214c-8 0-14 1-14 5s6 5 14 5 14-1 14-5-6-5-14-5z" fill="' + shade(c.a, -16) + '" opacity=".3"/>';

      /* sleeves */
      var sleeveL = '<path d="M171 144c-9 3-14 10-15 20-2 20-4 58-5 88-1 20-1 38 0 50h14c1-12 1-30 2-50 1-30 3-68 5-88 1-8 3-14 6-18z" fill="url(#kr-a)"/>' +
        '<path d="M164 152c-6 22-9 74-9 148" stroke="' + shade(c.a, -34) + '" stroke-width="2.4" fill="none" opacity=".22"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';
      var cuffL = '<path d="M150 288h15c1 5 1 10 1 14h-16c-1-4-1-9 0-14z" fill="' + shade(b, 2) + '"/>' +
        '<path d="M150 288h15" stroke="url(#kr-g)" stroke-width="2.2"/>' +
        '<path d="M150 301h16" stroke="' + shade(b, -34) + '" stroke-width="1.2" opacity=".45"/>';
      var cuffR = '<g transform="translate(400 0) scale(-1 1)">' + cuffL + '</g>';

      /* collar: git + dongjeong */
      var collar = '<path d="M200 145c-6.4 0-11 1.4-14 4 4.4 7 7 16 8 24 .3 4.4 2.4 6.8 6 6.8s5.7-2.4 6-6.8c1-8 3.6-17 8-24-3-2.6-7.6-4-14-4z" fill="' + shade(b, 2) + '"/>' +
        '<path d="M200 146.4c-2.4 0-4.4.4-6 1.2 2.6 5 4.4 11 5.8 17.6 1.4-6.6 3.2-12.6 5.8-17.6-1.6-.8-3.6-1.2-6-1.2z" fill="#FFFFFF" opacity=".95"/>' +
        '<path d="M186 149c4.4 7 7 16 8 24" stroke="' + shade(b, -36) + '" stroke-width="1.2" fill="none" opacity=".4"/>' +
        '<path d="M214 149c-4.4 7-7 16-8 24" stroke="' + shade(b, -36) + '" stroke-width="1.2" fill="none" opacity=".4"/>';

      /* goreum: knot + ribbon */
      var goreum = '<path d="M200 176c-3 0-5 1.2-5 3.2 0 3.6 2.2 6.4 3 10l-3.4 60c-.3 4 3 6.4 6.4 5.4 3-1 4-3.4 4-7l-3-58 6-8.4c1-1.6 0-3.6-2.2-4.2-2-.7-3.4-1-4.8-1z" fill="url(#kr-g)"/>' +
        '<path d="M201 190c4 1.2 6.8 3.4 7.8 6.4 1 2.8-1 5.2-4.2 5.2-3 0-5.2-2.2-6.2-5.4z" fill="url(#kr-g)"/>' +
        '<path d="M197 199c-3 2.4-4.8 5.4-5 8.6" stroke="' + gd + '" stroke-width="1.8" fill="none" opacity=".55"/>' +
        '<path d="M204.2 212c1.2 18 1.6 36 1.2 52" stroke="' + shade(g, 46) + '" stroke-width="1.2" fill="none" opacity=".4"/>';

      /* ---- kkotsin toe tips below the hem ---- */
      var shoes = '<path d="M176 570c0-4 3-7 7-9l9-5c3-2 5 0 5 3v9c0 6-3 9-9 9h-4c-5 0-8-3-8-7z" fill="#FFFCF4"/>' +
        '<path d="M224 570c0-4-3-7-7-9l-9-5c-3-2-5 0-5 3v9c0 6 3 9 9 9h4c5 0 8-3 8-7z" fill="#FFFCF4"/>' +
        '<path d="M175 573c1 5 5 8 10 8h5c4 0 6-2 7-5-6 2-15 1-22-3z" fill="' + shade(g, -8) + '"/>' +
        '<path d="M225 573c-1 5-5 8-10 8h-5c-4 0-6-2-7-5 6 2 15 1 22-3z" fill="' + shade(g, -8) + '"/>' +
        '<path d="M181 560c3 2 7 3 10 2" stroke="' + rgba(g, .7) + '" stroke-width="1.3" fill="none"/>' +
        '<path d="M219 560c-3 2-7 3-10 2" stroke="' + rgba(g, .7) + '" stroke-width="1.3" fill="none"/>';
      return {
        garment: outlineShoes(shoes) + skirt + waist + jack + sleeveL + sleeveR + cuffL + cuffR + collar + goreum,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      var g = c.c;
      return '<g>' +
        /* binyeo pinning the bun, plum blossom at its head */
        '<path d="M182 31h34" stroke="url(#kr-g)" stroke-width="2.4" stroke-linecap="round"/>' +
        '<g transform="translate(216 31)">' +
        '<circle cx="-2.8" cy="0" r="2.6" fill="#F3A9BE"/><circle cx="2.8" cy="0" r="2.6" fill="#F3A9BE"/>' +
        '<circle cx="0" cy="-2.8" r="2.6" fill="#F3A9BE"/><circle cx="0" cy="2.8" r="2.6" fill="#F3A9BE"/>' +
        '<circle cx="0" cy="0" r="1.5" fill="' + shade(g, 52) + '"/></g>' +
        /* daenggi tied under the bun */
        '<path d="M196 45c-2 7-1 12 1 17" stroke="' + shade(g, 2) + '" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<path d="M204 45c2 7 1 12-1 17" stroke="' + shade(g, -20) + '" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '</g>';
    },
    prop: function (c) { return fan(c); }
  };

  /* ------------------------------------------------- fan in the right hand */
  function fan(c) {
    var g = c.c;
    var cx = 249, cy = 322;
    var ribs = '';
    for (var i = 0; i <= 8; i++) {
      var a = 194 + i * 21;
      var p = pt(cx, cy, 37, a);
      ribs += 'M' + cx + ' ' + cy + 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' ';
    }
    return '<g transform="rotate(10 ' + cx + ' ' + cy + ')">' +
      '<path d="' + sector(cx, cy, 37, 194, 362) + '" transform="translate(3 4)" fill="#4A3B45" opacity=".16"/>' +
      '<path d="' + sector(cx, cy, 37, 194, 362) + '" fill="#FFFCF2" stroke="' + shade(g, -6) + '" stroke-width="1.5"/>' +
      '<path d="' + sector(cx, cy, 34, 196, 360) + '" fill="#FFFFFF" opacity=".35"/>' +
      '<path d="' + ribs + '" stroke="' + shade(g, -2) + '" stroke-width="1.3" fill="none" opacity=".55"/>' +
      '<path d="M' + (cx - 25) + ' ' + (cy - 5) + 'c9-9 19-12 29-10" stroke="#9A7550" stroke-width="1.5" fill="none" opacity=".75"/>' +
      '<g fill="#E68CA4" opacity=".95">' +
      '<circle cx="' + (cx - 18) + '" cy="' + (cy - 22) + '" r="2.6"/>' +
      '<circle cx="' + (cx - 10) + '" cy="' + (cy - 27) + '" r="2.1"/>' +
      '<circle cx="' + (cx - 2) + '" cy="' + (cy - 20) + '" r="2.8"/></g>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="4.2" fill="' + shade(g, -14) + '"/>' +
      '<path d="M' + cx + ' ' + (cy + 4) + 'v10" stroke="' + shade(g, -10) + '" stroke-width="2.6" stroke-linecap="round"/>' +
      '<path d="M' + cx + ' ' + (cy + 14) + 'c-4 4-3 8 1 9 4 0 5-4 1-7" fill="' + shade(g, 8) + '"/>' +
      '</g>';
  }

  /* ----------------------------------------------------------- 2 · Japan */
  DRESS.jp = {
    flag: 'JP',
    name: { en: 'Japan', ko: '일본' },
    garment: { en: 'Kimono', ko: '기모노' },
    hairStyle: 'japanese-chignon',
    palettes: [
      { a: '#33477A', b: '#F4CCD7', c: '#D9A441', name: { en: 'Indigo & sakura', ko: '쪽빛 · 벚꽃' } },
      { a: '#B3393C', b: '#F6E0AC', c: '#2F3557', name: { en: 'Red & gold', ko: '홍색 · 금색' } },
      { a: '#8CA98F', b: '#FBF6EC', c: '#C4675A', name: { en: 'Sage & cream', ko: '세이지 · 크림' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="jp-a" x1="0.15" y1="0" x2="0.8" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 34) + '"/><stop offset=".3" stop-color="' + shade(a, 6) + '"/><stop offset="1" stop-color="' + shade(a, -38) + '"/></linearGradient>' +
        '<linearGradient id="jp-b" x1="0" y1="0" x2="0.6" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 22) + '"/><stop offset="1" stop-color="' + shade(b, -26) + '"/></linearGradient>' +
        '<linearGradient id="jp-g" x1="0" y1="0" x2="0.7" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 46) + '"/><stop offset=".5" stop-color="' + g + '"/><stop offset="1" stop-color="' + shade(g, -34) + '"/></linearGradient>' +
        '<pattern id="jp-pat" width="54" height="54" patternUnits="userSpaceOnUse" patternTransform="rotate(-12)">' +
          '<g fill="' + shade(b, 34) + '" opacity=".6">' +
          '<g transform="translate(14 14)"><circle cx="-3.2" cy="0" r="2.6"/><circle cx="3.2" cy="0" r="2.6"/><circle cx="0" cy="-3.2" r="2.6"/><circle cx="0" cy="3.2" r="2.6"/><circle cx="-2.4" cy="-2.4" r="2.2"/><circle cx="2.4" cy="2.4" r="2.2"/></g>' +
          '<g transform="translate(41 39) scale(.8)"><circle cx="-3.2" cy="0" r="2.6"/><circle cx="3.2" cy="0" r="2.6"/><circle cx="0" cy="-3.2" r="2.6"/><circle cx="0" cy="3.2" r="2.6"/><circle cx="-2.4" cy="-2.4" r="2.2"/><circle cx="2.4" cy="2.4" r="2.2"/></g>' +
          '</g>' +
        '</pattern>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.c;

      var bodyD = 'M200 146C184 146 172 148 168 156c-4 16-7 50-8 84-2 60-3 130-3 200 0 46 0 92 1 126h84c1-34 1-80 1-126 0-70-1-140-3-200-1-34-4-68-8-84-4-8-16-10-32-10z';
      var body = '<path d="' + bodyD + '" fill="url(#jp-a)"/>' +
        '<clipPath id="jp-clip"><path d="' + bodyD + '"/></clipPath>' +
        '<g clip-path="url(#jp-clip)">' +
        '<rect x="150" y="330" width="100" height="240" fill="url(#jp-pat)"/>' +
        '<path d="M184 230c-1 100-2 220-2 350" stroke="' + shade(a, -46) + '" stroke-width="3" fill="none" opacity=".26"/>' +
        '<path d="M216 230c1 100 2 220 2 350" stroke="' + shade(a, -46) + '" stroke-width="2.4" fill="none" opacity=".22"/>' +
        '<path d="M196 240c-1 90-1 200-1 330" stroke="#FFFFFF" stroke-width="6" fill="none" opacity=".09"/>' +
        '<rect x="150" y="548" width="100" height="30" fill="' + shade(a, -52) + '" opacity=".55"/>' +
        '<rect x="150" y="548" width="100" height="2" fill="' + rgba(g, .5) + '"/>' +
        '</g>';

      /* collar: left over right, with the white under-collar */
      var collar = '<path d="M200 147c-6 0-11 1.4-14 4 6 22 10 46 12 70 .3 3 1 4 2 4s1.7-1 2-4c2-24 6-48 12-70-3-2.6-8-4-14-4z" fill="' + shade(b, 6) + '"/>' +
        '<path d="M200 148c-2.4 0-4.6.4-6.2 1.2 3.4 21 6.4 44 8 66 0 2 .8 3 1.4 3s1.4-1 1.4-3c1.6-22 4.6-45 8-66-1.6-.8-3.8-1.2-6.2-1.2z" fill="#FFFFFF" opacity=".93"/>' +
        '<path d="M186 152c6 22 10 46 12 70" stroke="' + shade(b, -34) + '" stroke-width="1.3" fill="none" opacity=".45"/>' +
        '<path d="M214 152c-6 22-10 46-12 70" stroke="' + shade(b, -34) + '" stroke-width="1.3" fill="none" opacity=".45"/>';

      /* obi */
      var obi = '<path d="M160 238h80v56h-80z" fill="url(#jp-b)"/>' +
        '<g fill="' + shade(b, -42) + '" opacity=".3"><circle cx="180" cy="256" r="3"/><circle cx="200" cy="274" r="3.4"/><circle cx="216" cy="252" r="2.6"/><circle cx="226" cy="276" r="2.8"/><circle cx="190" cy="284" r="2.4"/></g>' +
        '<path d="M160 238h80v2.4h-80z" fill="url(#jp-g)"/>' +
        '<path d="M160 291.6h80v2.4h-80z" fill="url(#jp-g)"/>' +
        '<path d="M161 266h78" stroke="' + shade(g, 4) + '" stroke-width="3.4"/>' +
        '<path d="M161 266h78" stroke="' + shade(g, 44) + '" stroke-width="1" opacity=".7"/>' +
        '<circle cx="200" cy="266" r="4.4" fill="' + shade(g, -8) + '"/>' +
        /* the bow, folded behind, only a corner showing at the hip */
        '<path d="M232 246c7-3 12-1 13 4 1 4-2 7-6 6" fill="' + shade(b, 14) + '"/>';

      /* furisode sleeves */
      var sleeveL = '<path d="M172 148c-10 3-16 14-18 32-2 22-3 60-3 96v118c0 10 4 15 13 15h10c5 0 7-4 7-11V236c0-44 0-76 1-84-2-3-5-4-10-4z" fill="url(#jp-a)"/>' +
        '<path d="M163 190c-1 44-2 96-2 140" stroke="' + shade(a, -42) + '" stroke-width="2.6" fill="none" opacity=".26"/>' +
        '<path d="M152 350c1 8 4 12 11 12" stroke="' + shade(a, -50) + '" stroke-width="2" fill="none" opacity=".3"/>' +
        '<rect x="150" y="286" width="26" height="34" fill="url(#jp-pat)" opacity=".6"/>' +
        '<path d="M150 286h26M150 320h26" stroke="' + rgba(g, .7) + '" stroke-width="1.3"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* tabi + zori */
      var shoes = '<path d="M181 552h18c2 0 3 2 3 5v22c0 5-3 8-8 8h-8c-5 0-8-3-8-8z" fill="#FBF8F1"/>' +
        '<path d="M219 552h-18c-2 0-3 2-3 5v22c0 5 3 8 8 8h8c5 0 8-3 8-8z" fill="#FBF8F1"/>' +
        '<path d="M190 552v13M210 552v13" stroke="' + shade(a, -14) + '" stroke-width="1.3" opacity=".45"/>' +
        '<path d="M177 580h28l2 7h-32z" fill="' + shade(g, -24) + '"/>' +
        '<path d="M223 580h-28l-2 7h32z" fill="' + shade(g, -24) + '"/>' +
        '<path d="M179 578h26M221 578h-26" stroke="' + shade(g, 8) + '" stroke-width="1.8"/>';

      return {
        garment: outlineShoes(shoes) + body + obi + sleeveL + sleeveR + collar,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      var g = c.c;
      return '<g>' +
        '<g transform="translate(230 62)">' +
        '<g fill="#F6B9C9"><circle cx="-4" cy="0" r="3.2"/><circle cx="4" cy="0" r="3.2"/><circle cx="0" cy="-4" r="3.2"/><circle cx="0" cy="4" r="3.2"/><circle cx="-3" cy="-3" r="2.8"/><circle cx="3" cy="3" r="2.8"/></g>' +
        '<circle cx="0" cy="0" r="2" fill="' + shade(g, 50) + '"/>' +
        '<path d="M0 6v9" stroke="' + shade(g, -6) + '" stroke-width="1.1"/>' +
        '<circle cx="0" cy="17" r="2.2" fill="' + shade(g, 20) + '"/>' +
        '</g>' +
        '<path d="M186 48c8-5 18-5 26 0" stroke="' + shade(g, 2) + '" stroke-width="2.4" fill="none"/>' +
        '<g stroke="' + shade(g, -16) + '" stroke-width="1.1" opacity=".75"><path d="M190 48v-5M195 46v-6M200 46v-6M208 48v-5"/></g>' +
        '</g>';
    },
    prop: function (c) { return sensu(c, 250, 322, 30); }
  };

  /* ------------------------------------------------------------ sensu fan */
  function sensu(c, cx, cy, r) {
    var g = c.c;
    var ribs = '';
    for (var i = 0; i <= 6; i++) {
      var a = 196 + i * 24;
      var pp = pt(cx, cy, r, a);
      ribs += 'M' + cx + ' ' + cy + 'L' + pp[0].toFixed(1) + ' ' + pp[1].toFixed(1) + ' ';
    }
    return '<g>' +
      '<path d="' + sector(cx, cy, r, 196, 344) + '" transform="translate(2 3)" fill="#4A3B45" opacity=".14"/>' +
      '<path d="' + sector(cx, cy, r, 196, 344) + '" fill="' + shade(c.a, 30) + '" stroke="' + shade(c.a, -30) + '" stroke-width="1.2"/>' +
      '<path d="' + sector(cx, cy, r - 4, 196, 344) + '" fill="' + shade(c.a, 44) + '" opacity=".55"/>' +
      '<path d="' + ribs + '" stroke="' + shade(c.a, -34) + '" stroke-width="1" fill="none" opacity=".7"/>' +
      '<path d="M' + cx + ' ' + cy + 'v9" stroke="' + shade(g, -10) + '" stroke-width="2.2" stroke-linecap="round"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="3" fill="' + shade(g, 4) + '"/>' +
      '</g>';
  }

  /* --------------------------------------------------------- 3 · Vietnam */
  DRESS.vn = {
    flag: 'VN',
    name: { en: 'Vietnam', ko: '베트남' },
    garment: { en: 'Áo dài', ko: '아오자이' },
    hairStyle: 'vietnamese-long',
    palettes: [
      { a: '#FFFFFF', b: '#EAF2F8', c: '#2E6E8E', name: { en: 'White silk', ko: '흰 비단' } },
      { a: '#D64545', b: '#F7DCC4', c: '#F2C14E', name: { en: 'Lotus red', ko: '연꽃 붉은빛' } },
      { a: '#A8C7E8', b: '#FFFFFF', c: '#4E7CA8', name: { en: 'Sky blue', ko: '하늘빛' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="vn-a" x1="0.1" y1="0" x2="0.85" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 8) + '"/><stop offset=".45" stop-color="' + a + '"/><stop offset="1" stop-color="' + shade(a, -26) + '"/></linearGradient>' +
        '<linearGradient id="vn-b" x1="0.2" y1="0" x2="0.8" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 18) + '"/><stop offset="1" stop-color="' + shade(b, -18) + '"/></linearGradient>' +
        '<linearGradient id="vn-g" x1="0" y1="0" x2="0.7" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 46) + '"/><stop offset=".5" stop-color="' + g + '"/><stop offset="1" stop-color="' + shade(g, -34) + '"/></linearGradient>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.c;

      /* silk trousers */
      var trousers = '<path d="M200 258c-14 0-24 4-25 12-4 54-8 148-10 218-1 30-2 50-2 62h20c1-12 3-40 6-70 3-34 7-76 11-104 4 28 8 70 11 104 3 30 5 58 6 70h20c0-12-1-32-2-62-2-70-6-164-10-218-1-8-11-12-25-12z" fill="url(#vn-b)"/>' +
        '<path d="M200 262v300" stroke="' + shade(b, -22) + '" stroke-width="1.6" opacity=".35"/>' +
        '<path d="M186 300c-3 60-6 140-8 200" stroke="' + shade(b, -26) + '" stroke-width="2" fill="none" opacity=".3"/>' +
        '<path d="M214 300c3 60 6 140 8 200" stroke="' + shade(b, -26) + '" stroke-width="2" fill="none" opacity=".3"/>';

      /* tunique */
      var tunicD = 'M200 144c-16 0-28 5-31 15-3 16-5 38-6 62-1 18-1 34-1 50 0 70 0 150 1 210 0 26 0 50 1 66h72c1-16 1-40 1-66 1-60 1-140 1-210 0-16 0-32-1-50-1-24-3-46-6-62-3-10-15-15-31-15z';
      var tunic = '<path d="' + tunicD + '" fill="url(#vn-a)"/>' +
        '<clipPath id="vn-clip"><path d="' + tunicD + '"/></clipPath>' +
        '<g clip-path="url(#vn-clip)">' +
        '<path d="M200 210v288" stroke="' + shade(c.a, -30) + '" stroke-width="1.6" opacity=".45"/>' +
        '<path d="M176 230c-2 80-4 180-4 270" stroke="' + shade(c.a, -26) + '" stroke-width="4" fill="none" opacity=".16"/>' +
        '<path d="M224 230c2 80 4 180 4 270" stroke="' + shade(c.a, -26) + '" stroke-width="4" fill="none" opacity=".16"/>' +
        '<path d="M190 240c-1 80-2 170-2 240" stroke="#FFFFFF" stroke-width="6" fill="none" opacity=".2"/>' +
        /* side slits */
        '<path d="M162 300v190M238 300v190" stroke="' + shade(c.a, -44) + '" stroke-width="2.4" opacity=".5"/>' +
        '</g>';

      /* mandarin collar + placket */
      var collar = '<path d="M190 138h20v14c0 4-20 4-20 0z" fill="' + shade(c.a, -6) + '"/>' +
        '<path d="M190 138h20" stroke="' + shade(g, -6) + '" stroke-width="1.6"/>' +
        '<path d="M200 152v58" stroke="' + shade(c.a, -34) + '" stroke-width="2" opacity=".5"/>' +
        '<path d="M200 210c-4 0-7 2-7 6s3 6 7 6 7-2 7-6-3-6-7-6z" fill="none" stroke="' + g + '" stroke-width="2"/>';

      /* sleeves */
      var sleeveL = '<path d="M168 146c-10 4-16 18-17 38-1 26-1 56 0 78h15c1-24 1-52 2-76 1-18 3-32 6-38z" fill="url(#vn-a)"/>' +
        '<path d="M162 190c-1 24-1 50-1 70" stroke="' + shade(c.a, -30) + '" stroke-width="2" fill="none" opacity=".3"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* pointed slippers */
      var shoes = '<path d="M180 556h18c3 0 4 2 4 5v20c0 5-2 8-7 8h-10c-5 0-8-3-8-8z" fill="#FDF7EC"/>' +
        '<path d="M220 556h-18c-3 0-4 2-4 5v20c0 5 2 8 7 8h10c5 0 8-3 8-8z" fill="#FDF7EC"/>' +
        '<path d="M177 580h24l1 5h-26z" fill="' + shade(g, -20) + '"/>' +
        '<path d="M223 580h-24l-1 5h26z" fill="' + shade(g, -20) + '"/>';

      return {
        garment: outlineShoes(shoes) + trousers + tunic + sleeveL + sleeveR + collar,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      return '<g>' +
        /* nón lá: a cone of palm leaves, ribs running to the crown */
        '<path d="M200 10L157 64q43 9 86 0z" fill="#F6EAD0"/>' +
        '<path d="M200 10L157 64q43 9 86 0z" fill="' + shade('#F6EAD0', -22) + '" opacity=".18"/>' +
        '<path d="M200 10L180 66q20 3 40 0z" fill="#FFFFFF" opacity=".26"/>' +
        '<path d="M200 10L157 64M200 10L172 66M200 10L186 68M200 10L214 68M200 10L228 66M200 10L243 64" stroke="#D9C39A" stroke-width=".9" fill="none" opacity=".65"/>' +
        '<path d="M157 64q43 9 86 0" fill="none" stroke="#CBB287" stroke-width="2"/>' +
        '<path d="M158 69q42 8 84 0" fill="none" stroke="#E4D2B0" stroke-width="1.4" opacity=".9"/>' +
        '<path d="M200 10v-5" stroke="#C7A97A" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M164 40c-4 7-6 14-8 20" stroke="#FFFFFF" stroke-width="2.2" fill="none" opacity=".35"/>' +
        '</g>';
    },
    prop: function (c) {
      var g = c.c;
      return '<g transform="translate(252 300)">' +
        '<path d="M0 0c-10-6-16-2-16 6 0 8 8 12 16 6" fill="#F6C7D4"/>' +
        '<path d="M0 0c-8-9-2-16 6-16 8 0 12 8 6 16" fill="#F9D6E0"/>' +
        '<path d="M0 0c10-6 16-2 16 6 0 8-8 12-16 6" fill="#F2B9C8"/>' +
        '<path d="M0 0c-8 9-2 16 6 16 8 0 12-8 6-16" fill="#F9D6E0"/>' +
        '<circle cx="0" cy="0" r="3.4" fill="' + shade(g, 30) + '"/>' +
        '<path d="M0 16v26" stroke="#6E8C63" stroke-width="2.6"/>' +
        '<path d="M0 26c4 2 8 0 9-4" stroke="#6E8C63" stroke-width="2" fill="none"/>' +
        '</g>';
    }
  };

  /* -------------------------------------------------- 4 · Taiwan · qipao */
  DRESS.tw = {
    flag: 'TW',
    name: { en: 'Taiwan', ko: '대만' },
    garment: { en: 'Qipao', ko: '치파오' },
    hairStyle: 'chinese-bun',
    palettes: [
      { a: '#B3172B', b: '#F3C969', c: '#7B0F1E', name: { en: 'Crimson & gold', ko: '진홍 · 금빛' } },
      { a: '#1F6F6B', b: '#EAD9A6', c: '#154F4C', name: { en: 'Jade', ko: '옥색' } },
      { a: '#5B2D5C', b: '#EFC3D2', c: '#3A1C3B', name: { en: 'Plum', ko: '자두빛' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="tw-a" x1="0.15" y1="0" x2="0.85" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 28) + '"/><stop offset=".45" stop-color="' + a + '"/><stop offset="1" stop-color="' + shade(a, -34) + '"/></linearGradient>' +
        '<linearGradient id="tw-g" x1="0" y1="0" x2="0.7" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 40) + '"/><stop offset=".5" stop-color="' + b + '"/><stop offset="1" stop-color="' + shade(b, -30) + '"/></linearGradient>' +
        '<pattern id="tw-pat" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(8)">' +
          '<g stroke="' + shade(b, 26) + '" fill="none" opacity=".45" stroke-width="1.2">' +
          '<circle cx="10" cy="10" r="4.4"/><path d="M10 5.6c2 2 2 6.8 0 8.8-2-2-2-6.8 0-8.8z"/>' +
          '<circle cx="30" cy="30" r="3.2"/><circle cx="30" cy="10" r="1.6"/><circle cx="10" cy="30" r="1.6"/>' +
          '</g>' +
        '</pattern>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.c;

      var dressD = 'M200 144c-17 0-30 6-33 17-3 14-4 34-4 56 1 18 2 34 2 52-1 44-1 110-1 158 0 30 0 56 1 74h70c1-18 1-44 1-74 0-48 0-114-1-158 0-18 1-34 2-52 0-22-1-42-4-56-3-11-16-17-33-17z';
      var dress = '<path d="' + dressD + '" fill="url(#tw-a)"/>' +
        '<clipPath id="tw-clip"><path d="' + dressD + '"/></clipPath>' +
        '<g clip-path="url(#tw-clip)">' +
        '<rect x="150" y="150" width="100" height="400" fill="url(#tw-pat)"/>' +
        '<path d="M180 200c-2 90-3 200-3 300" stroke="' + shade(c.a, -40) + '" stroke-width="4" fill="none" opacity=".22"/>' +
        '<path d="M220 200c2 90 3 200 3 300" stroke="' + shade(c.a, -40) + '" stroke-width="3" fill="none" opacity=".18"/>' +
        '<path d="M196 200c-1 90-1 190-1 300" stroke="#FFFFFF" stroke-width="7" fill="none" opacity=".1"/>' +
        /* the slit */
        '<path d="M236 400v150" stroke="' + shade(c.a, -60) + '" stroke-width="3" opacity=".6"/>' +
        '</g>' +
        /* gold piping down the slit and hem */
        '<path d="M236 400v148" stroke="url(#tw-g)" stroke-width="2"/>' +
        '<path d="M166 552h68" stroke="url(#tw-g)" stroke-width="2" opacity=".8"/>';

      /* diagonal placket with frog buttons */
      var placket = '<path d="M200 152c-8 0-14 2-17 6 6 26 12 62 15 96 1 6 2 8 4 8" fill="none" stroke="url(#tw-g)" stroke-width="2.4"/>' +
        '<path d="M196 152c-3 0-6 1-8 2 6 26 12 60 16 94" fill="none" stroke="' + rgba(b, .55) + '" stroke-width="1" stroke-dasharray="3 3"/>' +
        '<g fill="' + shade(b, 4) + '">' +
        '<circle cx="196" cy="186" r="3"/><circle cx="203" cy="214" r="3"/><circle cx="210" cy="242" r="3"/></g>' +
        '<g stroke="' + shade(b, -20) + '" stroke-width="1.2"><path d="M196 183v6M203 211v6M210 239v6"/></g>';

      /* mandarin collar */
      var collar = '<path d="M190 136h20v16c0 4-20 4-20 0z" fill="' + shade(c.a, 10) + '"/>' +
        '<path d="M190 136h20v16" fill="none" stroke="url(#tw-g)" stroke-width="1.8"/>' +
        '<path d="M190 152h9v4h-9z" fill="' + shade(b, 6) + '"/>';

      /* cap sleeves */
      var sleeveL = '<path d="M167 148c-9 6-13 20-14 36h23c0-14 1-26 3-32z" fill="url(#tw-a)"/>' +
        '<path d="M153 180c1-14 5-26 14-32" stroke="url(#tw-g)" stroke-width="1.6" fill="none" opacity=".8"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* embroidered flats */
      var shoes = '<path d="M181 560h17c3 0 4 2 4 5v18c0 5-2 8-7 8h-9c-5 0-8-3-8-8z" fill="#FBF3E4"/>' +
        '<path d="M219 560h-17c-3 0-4 2-4 5v18c0 5 2 8 7 8h9c5 0 8-3 8-8z" fill="#FBF3E4"/>' +
        '<path d="M178 580h24l1 5h-26z" fill="' + shade(c.a, 8) + '"/>' +
        '<path d="M222 580h-24l-1 5h26z" fill="' + shade(c.a, 8) + '"/>' +
        '<circle cx="190" cy="572" r="2.4" fill="' + b + '"/><circle cx="210" cy="572" r="2.4" fill="' + b + '"/>';

      return {
        garment: outlineShoes(shoes) + dress + sleeveL + sleeveR + placket + collar,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      var g = c.b;
      return '<g>' +
        '<path d="M206 102c8-4 15-3 19 3" stroke="' + shade(g, -12) + '" stroke-width="2.2" fill="none"/>' +
        '<path d="M226 108c3 3 4 7 3 10" stroke="' + shade(g, -12) + '" stroke-width="1.4" fill="none"/>' +
        '<circle cx="229" cy="121" r="2.8" fill="' + shade(g, 8) + '"/>' +
        '<circle cx="224" cy="100" r="4.4" fill="' + shade(g, 24) + '" stroke="' + shade(g, -14) + '" stroke-width="1"/>' +
        '<path d="M220 100h8" stroke="' + shade(g, -30) + '" stroke-width=".8"/>' +
        '</g>';
    },
    prop: function (c) {
      var g = c.b;
      var cx = 246, cy = 318, r = 34;
      var ribs = '';
      for (var i = 0; i <= 7; i++) {
        var a = 186 + i * 24;
        var pp = pt(cx, cy, r, a);
        ribs += 'M' + cx + ' ' + cy + 'L' + pp[0].toFixed(1) + ' ' + pp[1].toFixed(1) + ' ';
      }
      return '<g>' +
        '<path d="' + sector(cx, cy, r, 186, 354) + '" fill="' + shade(c.a, 30) + '"/>' +
        '<path d="' + sector(cx, cy, r - 5, 186, 354) + '" fill="' + shade(c.a, 46) + '" opacity=".5"/>' +
        '<path d="' + ribs + '" stroke="' + shade(c.a, -30) + '" stroke-width="1.1" fill="none" opacity=".8"/>' +
        '<path d="M' + cx + ' ' + cy + 'v10" stroke="' + shade(g, -10) + '" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="' + cx + '" cy="' + cy + '" r="3.4" fill="' + shade(g, 6) + '"/>' +
        '</g>';
    }
  };

  /* ----------------------------------------------------------- 5 · India */
  DRESS.in = {
    flag: 'IN',
    name: { en: 'India', ko: '인도' },
    garment: { en: 'Sari', ko: '사리' },
    hairStyle: 'indian-braid',
    palettes: [
      { a: '#F2A03D', b: '#E0556F', c: '#F3D07A', name: { en: 'Marigold', ko: '메리골드' } },
      { a: '#C2185B', b: '#F6C77A', c: '#F9E3B5', name: { en: 'Magenta & gold', ko: '마젠타 · 금빛' } },
      { a: '#2A9D8F', b: '#F4E3C3', c: '#E9C46A', name: { en: 'Teal', ko: '청록' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="in-a" x1="0.1" y1="0" x2="0.85" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 22) + '"/><stop offset=".5" stop-color="' + a + '"/><stop offset="1" stop-color="' + shade(a, -30) + '"/></linearGradient>' +
        '<linearGradient id="in-b" x1="0.1" y1="0" x2="0.9" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 30) + '"/><stop offset=".45" stop-color="' + b + '"/><stop offset="1" stop-color="' + shade(b, -36) + '"/></linearGradient>' +
        '<linearGradient id="in-g" x1="0" y1="0" x2="0.6" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 30) + '"/><stop offset=".5" stop-color="' + g + '"/><stop offset="1" stop-color="' + shade(g, -34) + '"/></linearGradient>' +
        '<pattern id="in-pat" width="30" height="30" patternUnits="userSpaceOnUse">' +
          '<g fill="' + shade(g, 10) + '" opacity=".7"><circle cx="8" cy="8" r="2"/><circle cx="22" cy="22" r="1.6"/><circle cx="22" cy="8" r="1.2"/><circle cx="8" cy="22" r="1.2"/></g>' +
        '</pattern>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.c;

      /* sari skirt */
      var skirtD = 'M200 244c-15 0-25 4-27 12-5 34-11 96-15 150-3 40-6 84-6 116 0 10 0 18 1 24h94c1-6 1-14 1-24 0-32-3-76-6-116-4-54-10-116-15-150-2-8-12-12-27-12z';
      var skirt = '<path d="' + skirtD + '" fill="url(#in-b)"/>' +
        '<clipPath id="in-clip"><path d="' + skirtD + '"/></clipPath>' +
        '<g clip-path="url(#in-clip)">' +
        '<rect x="150" y="250" width="100" height="330" fill="url(#in-pat)" opacity=".5"/>' +
        /* pleats falling from the front of the waist */
        (function () {
          var out = '';
          for (var i = 0; i < 7; i++) {
            var x = 186 + i * 4.6;
            out += '<path d="M' + x + ' 258c-1 90-2 190-3 290" stroke="' + (i % 2 ? shade(b, 40) : shade(b, -44)) + '" stroke-width="' + (i % 2 ? 2.4 : 1.8) + '" fill="none" opacity="' + (i % 2 ? '.3' : '.34') + '"/>';
          }
          out += '<path d="M174 260c-4 90-9 190-12 290" stroke="' + shade(b, 46) + '" stroke-width="8" fill="none" opacity=".16"/>' +
            '<path d="M228 262c4 88 8 188 11 288" stroke="' + shade(b, -50) + '" stroke-width="10" fill="none" opacity=".18"/>';
          return out;
        })() +
        /* zari border at the hem */
        '<rect x="150" y="536" width="100" height="26" fill="' + shade(b, -26) + '"/>' +
        '<rect x="150" y="536" width="100" height="3" fill="url(#in-g)"/>' +
        '<rect x="150" y="556" width="100" height="2" fill="' + rgba(g, .6) + '"/>' +
        '</g>';

      /* blouse */
      var blouseD = 'M200 146c-14 0-25 5-28 14-2 10-3 24-3 38 0 8 1 14 2 20h58c1-6 2-12 2-20 0-14-1-28-3-38-3-9-14-14-28-14z';
      var blouse = '<path d="' + blouseD + '" fill="url(#in-a)"/>' +
        '<path d="M200 148c-11 0-20 4-23 11 7 3 15 4 23 4s16-1 23-4c-3-7-12-11-23-11z" fill="#FFFFFF" opacity=".2"/>' +
        '<path d="M174 196h52v7h-52z" fill="' + shade(a, -26) + '"/>' +
        '<path d="M174 196h52" stroke="url(#in-g)" stroke-width="2.2"/>';
      var sleeveL = '<path d="M170 148c-8 4-12 14-12 26 1 8 3 14 6 18l12-4c-2-8-3-18-2-26 0-6 1-11 3-14z" fill="url(#in-a)"/>' +
        '<path d="M158 188c4 2 8 3 12 3" stroke="url(#in-g)" stroke-width="2"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* pallu over the left shoulder */
      var pallu = '<path d="M206 248c6-8 12-26 15-44 3-18 3-36 1-50l26-8c4 18 4 40 0 60-4 24-14 44-24 54z" fill="url(#in-b)"/>' +
        '<path d="M222 146l-26 8c2 14 2 32-1 50-3 18-9 36-15 44" fill="none" stroke="url(#in-g)" stroke-width="3.2"/>' +
        '<path d="M236 154c3 16 3 36-1 54-3 18-10 34-17 44" fill="none" stroke="url(#in-g)" stroke-width="2.2" opacity=".85"/>' +
        '<g fill="' + shade(g, 20) + '" opacity=".55"><circle cx="228" cy="176" r="2.2"/><circle cx="226" cy="200" r="1.8"/><circle cx="220" cy="224" r="2"/></g>';
      var backPallu = '<path d="M234 150c12 12 16 32 14 56-2 26-8 52-10 74l-20-4c4-26 10-52 12-78 1-20-1-36-6-46z" fill="url(#in-b)"/>';

      /* jewellery */
      var jewel = '<g>' +
        '<path d="M186 150c2 12 6 22 14 26 8-4 12-14 14-26" fill="none" stroke="url(#in-g)" stroke-width="2.4"/>' +
        '<path d="M189 158c3 9 6 16 11 19 5-3 8-10 11-19" fill="none" stroke="' + shade(g, 24) + '" stroke-width="1.2"/>' +
        '<circle cx="200" cy="180" r="4" fill="' + shade(g, 10) + '" stroke="' + shade(g, -20) + '" stroke-width="1"/>' +
        '<circle cx="200" cy="184" r="1.6" fill="' + shade(g, 40) + '"/>' +
        /* earrings */
        '<g fill="' + shade(g, 14) + '"><circle cx="172" cy="104" r="2.6"/><circle cx="228" cy="104" r="2.6"/></g>' +
        '<path d="M172 108v7M228 108v7" stroke="' + shade(g, -10) + '" stroke-width="1.2"/>' +
        '<circle cx="172" cy="118" r="3" fill="' + shade(g, 24) + '"/><circle cx="228" cy="118" r="3" fill="' + shade(g, 24) + '"/>' +
        /* maang tikka */
        '<path d="M200 46v14" stroke="' + shade(g, 6) + '" stroke-width="1.6"/>' +
        '<path d="M200 60l4 6-4 6-4-6z" fill="' + shade(g, 20) + '" stroke="' + shade(g, -14) + '" stroke-width=".8"/>' +
        /* bangles */
        '<g stroke="url(#in-g)" stroke-width="2.4" fill="none"><path d="M148 300h16"/><path d="M148 306h16"/><path d="M236 300h16"/><path d="M236 306h16"/></g>' +
        '</g>';

      /* sandals */
      var shoes = '<path d="M180 566h18c3 0 4 2 4 4v14h-26v-10c0-5 1-8 4-8z" fill="#C98D5E"/>' +
        '<path d="M220 566h-18c-3 0-4 2-4 4v14h26v-10c0-5-1-8-4-8z" fill="#C98D5E"/>' +
        '<path d="M176 584h26M224 584h-26" stroke="' + shade(g, -20) + '" stroke-width="2"/>';

      return {
        behind: backPallu,
        garment: outlineShoes(shoes) + skirt + blouse + sleeveL + sleeveR + pallu,
        front: hands(skin) + jewel
      };
    },
    headwear: function () {
      /* jasmine flowers at the end of the braid */
      return '<g>' +
        '<g transform="translate(244 252)">' +
        '<g fill="#FFF9EC"><circle cx="-5" cy="0" r="3"/><circle cx="5" cy="0" r="3"/><circle cx="0" cy="-5" r="3"/><circle cx="0" cy="5" r="3"/></g>' +
        '<circle cx="0" cy="0" r="2" fill="#F2D27A"/></g>' +
        '<g transform="translate(240 264)">' +
        '<g fill="#FFF9EC"><circle cx="-4" cy="0" r="2.6"/><circle cx="4" cy="0" r="2.6"/><circle cx="0" cy="-4" r="2.6"/><circle cx="0" cy="4" r="2.6"/></g>' +
        '<circle cx="0" cy="0" r="1.8" fill="#F2D27A"/></g>' +
        '</g>';
    },
    prop: function (c) {
      var g = c.c;
      return '<g transform="translate(150 300)">' +
        '<path d="M0 0c-9-5-14-1-14 6 0 7 7 11 14 5" fill="' + shade(c.b, 30) + '"/>' +
        '<path d="M0 0c-7-8-2-14 5-14s11 7 5 14" fill="' + shade(c.b, 14) + '"/>' +
        '<path d="M0 0c9-5 14-1 14 6 0 7-7 11-14 5" fill="' + shade(c.b, 30) + '"/>' +
        '<path d="M0 0c-7 8-2 14 5 14s11-7 5-14" fill="' + shade(c.b, 14) + '"/>' +
        '<circle cx="0" cy="0" r="3" fill="' + shade(g, 20) + '"/>' +
        '</g>';
    }
  };

  /* -------------------------------------------------------- 6 · Scotland */
  DRESS.uk = {
    flag: 'SCT',
    name: { en: 'Scotland', ko: '스코틀랜드' },
    garment: { en: 'Kilt', ko: '킬트' },
    hairStyle: 'curly',
    palettes: [
      { a: '#2F4B3C', b: '#8E3B3B', c: '#D8B96A', name: { en: 'Green tartan', ko: '초록 타탄' } },
      { a: '#8E3B3B', b: '#26405A', c: '#E6C46A', name: { en: 'Red tartan', ko: '붉은 타탄' } },
      { a: '#6C7A89', b: '#3A4750', c: '#D9C8A9', name: { en: 'Grey tartan', ko: '회색 타탄' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="uk-a" x1="0.1" y1="0" x2="0.9" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 18) + '"/><stop offset="1" stop-color="' + shade(a, -26) + '"/></linearGradient>' +
        '<linearGradient id="uk-b" x1="0.1" y1="0" x2="0.9" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 16) + '"/><stop offset="1" stop-color="' + shade(b, -24) + '"/></linearGradient>' +
        '<pattern id="uk-tart" width="38" height="38" patternUnits="userSpaceOnUse">' +
          '<rect width="38" height="38" fill="' + shade(a, 4) + '"/>' +
          '<rect x="0" y="0" width="11" height="38" fill="' + shade(b, -6) + '" opacity=".85"/>' +
          '<rect x="0" y="0" width="38" height="11" fill="' + shade(b, -6) + '" opacity=".8"/>' +
          '<rect x="26" y="0" width="3" height="38" fill="' + g + '" opacity=".8"/>' +
          '<rect x="0" y="26" width="38" height="3" fill="' + g + '" opacity=".8"/>' +
          '<rect x="17" y="0" width="1.6" height="38" fill="#F5EDDC" opacity=".55"/>' +
          '<rect x="0" y="17" width="38" height="1.6" fill="#F5EDDC" opacity=".55"/>' +
        '</pattern>' +
        '<linearGradient id="uk-g" x1="0" y1="0" x2="0.7" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 40) + '"/><stop offset="1" stop-color="' + shade(g, -30) + '"/></linearGradient>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.c;

      /* shirt with sleeves, and a small jabot at the throat */
      var shirt = '<path d="M200 146c-16 0-29 4-33 13-3 10-4 28-4 46 0 20 1 40 2 54h70c1-14 2-34 2-54 0-18-1-36-4-46-4-9-17-13-33-13z" fill="#FBF7EC"/>' +
        '<path d="M200 148c-12 0-22 3-27 9 8 2 17 3 27 3s19-1 27-3c-5-6-15-9-27-9z" fill="#FFFFFF"/>' +
        '<path d="M186 152c5 8 9 16 11 26M214 152c-5 8-9 16-11 26" stroke="' + shade(g, -10) + '" stroke-width="1.4" fill="none" opacity=".7"/>' +
        '<g fill="#F6F1E4" stroke="' + shade('#F6F1E4', -22) + '" stroke-width=".7">' +
        '<path d="M194 158c3-4 9-4 12 0 2 4 1 7-6 8s-8-3-6-8z"/>' +
        '<path d="M195 168c3-4 8-4 10 0 2 4 1 6-5 7s-7-2-5-7z"/>' +
        '<path d="M196 178c2-3 6-3 8 0 1 3 0 5-4 5s-5-2-4-5z"/></g>' +
        '<circle cx="200" cy="192" r="2.2" fill="' + shade(g, 4) + '"/>';

      var sleeveL = '<path d="M168 152c-7 3-10 8-11 15-2 16-3 40-3 62v76h15c1-20 1-46 1-64 0-22 1-52 3-70 1-6 0-14-5-19z" fill="#FBF7EC"/>' +
        '<path d="M155 246c0 20 0 42 0 58" stroke="' + shade('#FBF7EC', -26) + '" stroke-width="2.2" fill="none" opacity=".5"/>' +
        '<path d="M154 298h15v8h-15z" fill="' + shade('#FBF7EC', -14) + '"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* waistcoat */
      var vest = '<path d="M200 170c-10 0-19 1-25 4-2 15-3 34-3 50 0 12 1 24 2 34 8 4 16 6 26 6s18-2 26-6c1-10 2-22 2-34 0-16-1-35-3-50-6-3-15-4-25-4z" fill="url(#uk-b)"/>' +
        '<path d="M200 172v86" stroke="' + shade(b, -42) + '" stroke-width="2" opacity=".7"/>' +
        '<g fill="' + shade(g, 22) + '"><circle cx="200" cy="196" r="2.4"/><circle cx="200" cy="220" r="2.4"/><circle cx="200" cy="244" r="2.4"/></g>' +
        '<path d="M177 262c8 4 15 6 23 6s15-2 23-6" stroke="' + shade(b, -34) + '" stroke-width="2.6" fill="none" opacity=".55"/>' +
        '<path d="M178 176c3 24 4 50 4 76M222 176c-3 24-4 50-4 76" stroke="' + shade(b, 22) + '" stroke-width="1.2" fill="none" opacity=".45"/>';

      /* kilt */
      var kiltD = 'M200 262c-19 0-32 4-34 12-3 34-5 84-6 124-1 22-1 40-1 50h98c0-10 0-28-1-50-1-40-3-90-6-124-2-8-15-12-34-12z';
      var kilt = '<path d="' + kiltD + '" fill="url(#uk-tart)"/>' +
        '<path d="M166 258h68v10h-68z" fill="' + shade(b, -12) + '"/>' +
        '<clipPath id="uk-clip"><path d="' + kiltD + '"/></clipPath>' +
        '<g clip-path="url(#uk-clip)">' +
        /* pleats */
        (function () {
          var out = '';
          for (var i = 0; i < 9; i++) {
            var x = 160 + i * 10;
            out += '<path d="M' + x + ' 270v190" stroke="' + (i % 2 ? '#000' : '#FFF') + '" stroke-width="' + (i % 2 ? 3 : 1.6) + '" opacity="' + (i % 2 ? '.16' : '.1') + '"/>';
          }
          return out;
        })() +
        '</g>' +
        '<path d="M166 258h68" stroke="' + shade(g, -6) + '" stroke-width="2.4" opacity=".9"/>';

      /* sporran */
      var sporran = '<path d="M186 300h28c4 0 6 3 6 7v22c0 8-6 12-14 12h-12c-8 0-14-4-14-12v-22c0-4 2-7 6-7z" fill="' + shade(b, 24) + '"/>' +
        '<path d="M186 300h28c4 0 6 3 6 7v3h-40v-3c0-4 2-7 6-7z" fill="' + shade(g, 4) + '"/>' +
        '<path d="M200 306v30" stroke="' + shade(g, -6) + '" stroke-width="1.6"/>' +
        '<circle cx="200" cy="330" r="3.6" fill="' + shade(g, 10) + '"/>' +
        '<path d="M180 310c-6 2-8 8-8 14" stroke="' + shade(g, -10) + '" stroke-width="1.4" fill="none" opacity=".8"/>' +
        '<path d="M220 310c6 2 8 8 8 14" stroke="' + shade(g, -10) + '" stroke-width="1.4" fill="none" opacity=".8"/>';

      /* kilt hose + flashes */
      var socks = '<path d="M183 436c-2 26-3 56-2 76 0 10 1 20 2 28 1 4 2 6 5 6h8c3 0 4-2 5-6 1-8 2-18 2-28 1-20 0-50-2-76z" fill="#F3EDE0"/>' +
        '<path d="M217 436c2 26 3 56 2 76 0 10-1 20-2 28-1 4-2 6-5 6h-8c-3 0-4-2-5-6-1-8-2-18-2-28-1-20 0-50 2-76z" fill="#F3EDE0"/>' +
        '<path d="M190 450c1 30 1 60 0 84" stroke="#D8CFBE" stroke-width="1.6" fill="none" opacity=".8"/>' +
        '<path d="M210 450c-1 30-1 60 0 84" stroke="#D8CFBE" stroke-width="1.6" fill="none" opacity=".8"/>' +
        '<path d="M184 470c4 2 8 2 12 0M216 470c-4 2-8 2-12 0" stroke="#E4D9C6" stroke-width="1.2" fill="none"/>' +
        '<path d="M181 446h16M203 446h16" stroke="' + shade(b, 20) + '" stroke-width="5" opacity=".9"/>' +
        '<path d="M186 452v20M214 452v20" stroke="' + shade(b, 40) + '" stroke-width="1.2" opacity=".3"/>';

      /* brogues */
      var shoes = '<path d="M178 560h18c2 0 3 2 3 5v13c0 6-4 9-9 9h-4c-6 0-9-3-9-9z" fill="#4A3026"/>' +
        '<path d="M222 560h-18c-2 0-3 2-3 5v13c0 6 4 9 9 9h4c6 0 9-3 9-9z" fill="#4A3026"/>' +
        '<path d="M177 574h26M223 574h-26" stroke="#2E1D16" stroke-width="3"/>' +
        '<g stroke="#6B4A38" stroke-width=".8" opacity=".8"><path d="M186 566h6M194 566h6M208 566h6M216 566h6"/></g>';

      return {
        garment: socks + outlineShoes(shoes) + kilt + shirt + sleeveL + sleeveR + vest + sporran,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      var b = c.b, g = c.c;
      return '<g>' +
        '<ellipse cx="200" cy="58" rx="46" ry="19" fill="url(#uk-b)"/>' +
        '<path d="M154 58c3-13 21-21 46-21s43 8 46 21z" fill="' + shade(b, 18) + '"/>' +
        '<path d="M156 58h88" stroke="' + shade(b, -32) + '" stroke-width="4"/>' +
        '<path d="M160 50c10-7 24-11 40-11" stroke="' + shade(b, 36) + '" stroke-width="1.6" fill="none" opacity=".6"/>' +
        '<circle cx="200" cy="36" r="8" fill="' + shade(g, 6) + '"/>' +
        '<circle cx="197" cy="33" r="2.6" fill="' + shade(g, 40) + '" opacity=".7"/>' +
        '<path d="M170 46c8-6 20-9 30-9" stroke="' + shade(b, 30) + '" stroke-width="1.6" fill="none" opacity=".6"/>' +
        '</g>';
    },
    prop: function (c) {
      var b = c.b;
      return '<g transform="translate(246 300)">' +
        '<path d="M0 40c-2-16 0-30 0-40" stroke="#5E7A4E" stroke-width="2.6"/>' +
        '<path d="M0 8c-8-2-12-8-12-14 8 0 12 6 12 14z" fill="#6E8C5A"/>' +
        '<path d="M0 16c8-4 12-10 10-18-8 2-12 10-10 18z" fill="#5E7A4E"/>' +
        '<ellipse cx="0" cy="-4" rx="5" ry="7" fill="' + shade(b, 30) + '"/>' +
        '<g stroke="' + shade(b, 50) + '" stroke-width=".9" opacity=".9"><path d="M-2-8l-2-4M2-8l2-4M0-10v-4"/></g>' +
        '</g>';
    }
  };

  /* --------------------------------------------------------- 7 · Morocco */
  DRESS.ma = {
    flag: 'MA',
    name: { en: 'Morocco', ko: '모로코' },
    garment: { en: 'Kaftan', ko: '카프탄' },
    hairStyle: 'curly',
    palettes: [
      { a: '#2D5DA8', b: '#E9C46A', c: '#1B3D74', name: { en: 'Cobalt & gold', ko: '코발트 · 금빛' } },
      { a: '#1E7A5F', b: '#F0D48A', c: '#14533F', name: { en: 'Emerald', ko: '에메랄드' } },
      { a: '#C46A4B', b: '#F4DFC0', c: '#8E4530', name: { en: 'Terracotta', ko: '테라코타' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.b;
      return '<linearGradient id="ma-a" x1="0.1" y1="0" x2="0.85" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 26) + '"/><stop offset=".45" stop-color="' + a + '"/><stop offset="1" stop-color="' + shade(a, -36) + '"/></linearGradient>' +
        '<linearGradient id="ma-g" x1="0" y1="0" x2="0.6" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 36) + '"/><stop offset=".5" stop-color="' + g + '"/><stop offset="1" stop-color="' + shade(g, -32) + '"/></linearGradient>' +
        '<pattern id="ma-pat" width="34" height="34" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">' +
          '<g stroke="' + shade(g, 18) + '" stroke-width="1.1" fill="none" opacity=".55">' +
          '<path d="M0 17h34M17 0v34"/><circle cx="17" cy="17" r="5"/></g>' +
        '</pattern>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.b;

      var robeD = 'M200 142c-17 0-31 6-34 17-4 22-8 58-10 96-2 50-3 110-3 170 0 40 0 76 1 96h92c1-20 1-56 1-96 0-60-1-120-3-170-2-38-6-74-10-96-3-11-17-17-34-17z';
      var robe = '<path d="' + robeD + '" fill="url(#ma-a)"/>' +
        '<clipPath id="ma-clip"><path d="' + robeD + '"/></clipPath>' +
        '<g clip-path="url(#ma-clip)">' +
        '<rect x="140" y="150" width="120" height="430" fill="url(#ma-pat)" opacity=".5"/>' +
        '<path d="M172 200c-4 80-6 180-6 270" stroke="' + shade(a, -50) + '" stroke-width="10" fill="none" opacity=".18"/>' +
        '<path d="M228 200c4 80 6 180 6 270" stroke="' + shade(a, -50) + '" stroke-width="8" fill="none" opacity=".14"/>' +
        '<path d="M192 210c-2 80-3 180-3 280" stroke="#FFFFFF" stroke-width="9" fill="none" opacity=".08"/>' +
        '</g>' +
        /* sfifa: the centre embroidery band */
        '<g clip-path="url(#ma-clip)">' +
        '<path d="M200 180v390" stroke="url(#ma-g)" stroke-width="9"/>' +
        '<path d="M200 180v390" stroke="' + shade(g, -30) + '" stroke-width="1.4" opacity=".45"/>' +
        '</g>' +
        '<g fill="' + shade(g, 10) + '" stroke="' + shade(g, -30) + '" stroke-width=".6">' +
        (function () {
          var out = '';
          for (var i = 0; i < 11; i++) out += '<circle cx="200" cy="' + (214 + i * 30) + '" r="2.6"/>';
          return out;
        })() +
        '</g>' +
        /* neckline embroidery */
        '<path d="M181 148c5 12 11 18 19 18s14-6 19-18" fill="none" stroke="url(#ma-g)" stroke-width="3.4"/>' +
        '<path d="M184 156c4 9 9 14 16 14s12-5 16-14" fill="none" stroke="' + shade(g, 20) + '" stroke-width="1.4" opacity=".8"/>';

      /* belt */
      var belt = '<path d="M160 246h80v16h-80z" fill="url(#ma-g)"/>' +
        '<path d="M160 246h80v16" fill="none" stroke="' + shade(g, -34) + '" stroke-width="1.2"/>' +
        '<circle cx="200" cy="254" r="4.6" fill="' + shade(g, -20) + '"/>' +
        '<circle cx="200" cy="254" r="2" fill="' + shade(g, 40) + '"/>';

      /* wide sleeves */
      var sleeveL = '<path d="M170 142c-14 6-22 24-25 50-2 22-3 62-3 96h30c1-34 1-70 2-94 1-22 4-42 8-52z" fill="url(#ma-a)"/>' +
        '<path d="M143 258h32" stroke="url(#ma-g)" stroke-width="3"/>' +
        '<path d="M143 264h32" stroke="' + shade(g, -20) + '" stroke-width="1.2" opacity=".6"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* babouche */
      var shoes = '<path d="M178 566c0-4 3-7 7-8l10-3c3-1 5 1 5 4v16c0 6-3 8-8 8h-6c-5 0-8-3-8-8z" fill="' + shade(g, 4) + '"/>' +
        '<path d="M222 566c0-4-3-7-7-8l-10-3c-3-1-5 1-5 4v16c0 6 3 8 8 8h6c5 0 8-3 8-8z" fill="' + shade(g, 4) + '"/>' +
        '<path d="M178 578h24M222 578h-24" stroke="' + shade(g, -26) + '" stroke-width="2"/>';

      return {
        garment: outlineShoes(shoes) + robe + belt + sleeveL + sleeveR,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      var g = c.b;
      return '<g>' +
        '<path d="M170 62c8-8 20-12 30-12s22 4 30 12" stroke="url(#ma-g)" stroke-width="3.4" fill="none"/>' +
        '<path d="M200 46l3.6 5.4 6.4 1-4.6 4.6 1 6.4-6.4-3.4-6.4 3.4 1-6.4-4.6-4.6 6.4-1z" fill="' + shade(g, 16) + '" stroke="' + shade(g, -20) + '" stroke-width=".8"/>' +
        '<circle cx="172" cy="104" r="3.4" fill="' + shade(g, 10) + '"/><circle cx="228" cy="104" r="3.4" fill="' + shade(g, 10) + '"/>' +
        '<path d="M172 108v9M228 108v9" stroke="' + shade(g, -10) + '" stroke-width="1.2"/>' +
        '<path d="M170.5 119h3M226.5 119h3" stroke="' + shade(g, 20) + '" stroke-width="2.6"/>' +
        '</g>';
    },
    prop: function (c) {
      var g = c.b;
      return '<g transform="translate(252 320)">' +
        '<path d="M-9 22c-4-10 0-20 9-20s13 10 9 20z" fill="#C9A227"/>' +
        '<path d="M-9 22c-4-10 0-20 9-20s13 10 9 20z" fill="#FFFFFF" opacity=".18"/>' +
        '<path d="M0 2v20" stroke="#8E6E1E" stroke-width="1"/>' +
        '<path d="M9 20c8-2 12-10 10-18" stroke="#C9A227" stroke-width="2.2" fill="none"/>' +
        '<path d="M19 2c2-4 5-5 7-3" stroke="#C9A227" stroke-width="2" fill="none"/>' +
        '<path d="M-6 22h14l2 5h-18z" fill="#B08A2A"/>' +
        '</g>';
    }
  };

  /* ----------------------------------------------------------- 8 · Mexico */
  DRESS.mx = {
    flag: 'MX',
    name: { en: 'Mexico', ko: '멕시코' },
    garment: { en: 'Folkloric dress', ko: '민속 의상' },
    hairStyle: 'mexican-braids',
    palettes: [
      { a: '#FBF3E2', b: '#C0392B', c: '#2E8B57', name: { en: 'Folkloric', ko: '민속 빛' } },
      { a: '#F9D9E4', b: '#6C3FA0', c: '#F2A03D', name: { en: 'Fiesta', ko: '피에스타' } },
      { a: '#FBF1DA', b: '#1F7A8C', c: '#E4A11B', name: { en: 'Coast', ko: '해안' } }
    ],
    defs: function (c) {
      var a = c.a, b = c.b, g = c.c;
      return '<linearGradient id="mx-a" x1="0.1" y1="0" x2="0.85" y2="1">' +
          '<stop offset="0" stop-color="' + shade(a, 8) + '"/><stop offset="1" stop-color="' + shade(a, -24) + '"/></linearGradient>' +
        '<linearGradient id="mx-b" x1="0.2" y1="0" x2="0.8" y2="1">' +
          '<stop offset="0" stop-color="' + shade(b, 28) + '"/><stop offset=".4" stop-color="' + b + '"/><stop offset="1" stop-color="' + shade(b, -36) + '"/></linearGradient>' +
        '<linearGradient id="mx-g" x1="0" y1="0" x2="0.7" y2="1">' +
          '<stop offset="0" stop-color="' + shade(g, 30) + '"/><stop offset="1" stop-color="' + shade(g, -26) + '"/></linearGradient>' +
        '<pattern id="mx-pat" width="26" height="26" patternUnits="userSpaceOnUse">' +
          '<g fill="' + shade(g, 20) + '" opacity=".8"><circle cx="6" cy="6" r="2.4"/><circle cx="19" cy="19" r="2"/></g>' +
          '<g fill="' + shade(b, 60) + '" opacity=".5"><circle cx="19" cy="6" r="1.4"/><circle cx="6" cy="19" r="1.4"/></g>' +
        '</pattern>';
    },
    paint: function (P) {
      var c = P.c, skin = P.skin, a = c.a, b = c.b, g = c.c;

      /* blouse */
      var blouseD = 'M200 144c-16 0-29 5-33 15-2 10-3 26-3 42 0 14 1 26 2 34h68c1-8 2-20 2-34 0-16-1-32-3-42-4-10-17-15-33-15z';
      var blouse = '<path d="' + blouseD + '" fill="url(#mx-a)"/>' +
        '<path d="M200 148c-11 0-21 3-25 9 8 3 17 4 25 4s17-1 25-4c-4-6-14-9-25-9z" fill="' + shade(a, -14) + '"/>' +
        '<g fill="' + b + '"><circle cx="186" cy="162" r="3.4"/><circle cx="200" cy="160" r="3.8"/><circle cx="214" cy="162" r="3.4"/></g>' +
        '<g fill="' + g + '"><circle cx="186" cy="162" r="1.4"/><circle cx="200" cy="160" r="1.6"/><circle cx="214" cy="162" r="1.4"/></g>' +
        '<path d="M170 196h60v6h-60z" fill="url(#mx-g)" opacity=".9"/>' +
        '<path d="M170 205h60" stroke="' + b + '" stroke-width="2" opacity=".8"/>' +
        '<g fill="' + g + '" opacity=".9"><circle cx="178" cy="212" r="2.2"/><circle cx="190" cy="214" r="2.2"/><circle cx="202" cy="212" r="2.2"/><circle cx="214" cy="214" r="2.2"/></g>';

      /* sleeves */
      var sleeveL = '<path d="M168 148c-10 6-16 20-16 38 0 10 3 16 8 18l10-4c-3-10-4-22-3-32 1-8 3-16 6-20z" fill="url(#mx-a)"/>' +
        '<path d="M156 190c4 2 9 3 13 3" stroke="' + b + '" stroke-width="2.6"/>' +
        '<path d="M157 196c4 2 8 3 12 3" stroke="' + g + '" stroke-width="1.6"/>';
      var sleeveR = '<g transform="translate(400 0) scale(-1 1)">' + sleeveL + '</g>';

      /* skirt with two ruffles */
      var skirtD = 'M200 236c-20 0-33 5-35 14-4 40-9 110-13 160-2 28-4 58-4 76 0 8 3 12 10 12h90c7 0 10-4 10-12 0-18-2-48-4-76-4-50-9-120-13-160-2-9-15-14-35-14z';
      var skirt = '<path d="' + skirtD + '" fill="url(#mx-b)"/>' +
        '<clipPath id="mx-clip"><path d="' + skirtD + '"/></clipPath>' +
        '<g clip-path="url(#mx-clip)">' +
        '<rect x="150" y="250" width="100" height="310" fill="url(#mx-pat)" opacity=".55"/>' +
        '<path d="M174 250c-5 60-11 140-15 240" stroke="' + shade(b, 40) + '" stroke-width="8" fill="none" opacity=".18"/>' +
        '<path d="M226 250c5 60 11 140 15 240" stroke="' + shade(b, -44) + '" stroke-width="10" fill="none" opacity=".2"/>' +
        '<path d="M200 244v300" stroke="' + shade(b, -46) + '" stroke-width="1.6" opacity=".3"/>' +
        /* the wide ruffle */
        '<path d="M140 480c20 12 40 12 60 4s40-8 60 4v80h-120z" fill="' + shade(b, 16) + '"/>' +
        '<path d="M140 480c20 12 40 12 60 4s40-8 60 4" fill="none" stroke="#FFFFFF" stroke-width="2" opacity=".5"/>' +
        '<path d="M140 500c20 12 40 12 60 4s40-8 60 4" fill="none" stroke="' + shade(b, -30) + '" stroke-width="1.6" opacity=".6"/>' +
        '<g fill="#FFFFFF" opacity=".55">' +
        (function () {
          var out = '';
          for (var i = 0; i < 9; i++) out += '<circle cx="' + (146 + i * 13) + '" cy="' + (512 + (i % 2) * 8) + '" r="2"/>';
          return out;
        })() +
        '</g>' +
        '</g>';

      /* rebozo shawl over the arms */
      var rebozo = '<path d="M164 156c-10 10-16 30-18 52-2 22-2 44 0 60l14 4c-2-18-2-40-1-60 1-20 5-38 11-48z" fill="url(#mx-g)" opacity=".95"/>' +
        '<path d="M236 156c10 10 16 30 18 52 2 22 2 44 0 60l-14 4c2-18 2-40 1-60-1-20-5-38-11-48z" fill="url(#mx-g)" opacity=".95"/>' +
        '<path d="M146 268h-6M254 268h6" stroke="' + shade(g, -20) + '" stroke-width="2"/>';

      /* huaraches */
      var shoes = '<path d="M181 560h18c3 0 4 2 4 5v16c0 4-2 7-6 7h-9c-4 0-7-3-7-7z" fill="#A9683F"/>' +
        '<path d="M219 560h-18c-3 0-4 2-4 5v16c0 4 2 7 6 7h9c4 0 7-3 7-7z" fill="#A9683F"/>' +
        '<path d="M179 578h24M221 578h-24" stroke="#7E4A29" stroke-width="2.4"/>' +
        '<g stroke="#E8C79A" stroke-width="1" opacity=".8"><path d="M184 566h10M206 566h10"/></g>';

      return {
        garment: outlineShoes(shoes) + skirt + blouse + sleeveL + sleeveR + rebozo,
        front: hands(skin)
      };
    },
    headwear: function (c) {
      var g = c.c;
      function flower(x, y, col, r) {
        return '<g transform="translate(' + x + ' ' + y + ')">' +
          '<g fill="' + col + '"><circle cx="' + (-r * .8) + '" cy="0" r="' + r + '"/><circle cx="' + (r * .8) + '" cy="0" r="' + r + '"/>' +
          '<circle cx="0" cy="' + (-r * .8) + '" r="' + r + '"/><circle cx="0" cy="' + (r * .8) + '" r="' + r + '"/></g>' +
          '<circle cx="0" cy="0" r="' + (r * .6) + '" fill="#F7D774"/></g>';
      }
      return flower(168, 62, '#E8456B', 3.4) + flower(186, 52, g, 3.8) + flower(204, 52, '#E8456B', 3.4) +
        flower(222, 60, g, 3.6) + flower(236, 74, '#F2A03D', 3) +
        '<path d="M160 70c12-10 28-16 40-16s28 6 40 16" stroke="#4E8A5B" stroke-width="1.8" fill="none" opacity=".7"/>';
    },
    prop: function (c) {
      var g = c.c;
      return '<g transform="translate(250 306) rotate(12)">' +
        '<path d="M0 0c-7-3-11 0-11 5s6 9 11 4" fill="' + shade(c.b, 30) + '"/>' +
        '<path d="M0 0c-6-7-2-12 4-12s10 6 4 12" fill="' + shade(c.b, 50) + '"/>' +
        '<path d="M0 0c7-3 11 0 11 5s-6 9-11 4" fill="' + shade(c.b, 30) + '"/>' +
        '<path d="M0 0c-6 7-2 12 4 12s10-6 4-12" fill="' + shade(c.b, 50) + '"/>' +
        '<circle cx="0" cy="0" r="2.6" fill="' + g + '"/>' +
        '<path d="M0 12v24" stroke="' + shade(g, -20) + '" stroke-width="2"/>' +
        '</g>';
    }
  };

  window.WPArtDress = {
    DRESS: DRESS,
    SKINS: SKINS,
    G: G,
    head: head,
    hair: hair,
    torso: torso,
    arms: arms,
    legs: legs,
    hands: hands,
    shade: shade,
    mix: mix,
    rgba: rgba,
    CODES: ['kr', 'jp', 'vn', 'tw', 'in', 'uk', 'ma', 'mx']
  };
})();
