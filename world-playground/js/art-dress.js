/* ==========================================================================
   WORLD PLAYGROUND — paper-doll art
   Eight traditional outfits, drawn as flat SVG paper dolls on a 400×620 stage.
   Every outfit takes one palette {a, b, c} so the same drawing can be made in
   three colourways without a single extra asset.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------------ util */
  function clamp(n) { return Math.max(0, Math.min(255, Math.round(n))); }
  function hex2rgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function shade(hex, amt) {
    var c = hex2rgb(hex);
    return '#' + c.map(function (v) { return clamp(v + amt).toString(16).padStart(2, '0'); }).join('');
  }
  function tint(hex, amt) { return shade(hex, amt); }

  var SKINS = [
    { id: 'porcelain', hex: '#F7DCC8' },
    { id: 'honey',     hex: '#EFC09B' },
    { id: 'amber',     hex: '#D79B72' },
    { id: 'cocoa',     hex: '#A56B47' },
    { id: 'ebony',     hex: '#6F4630' }
  ];

  var INK = '#3B2F3A';

  /* ----------------------------------------------------------------- scene */
  function scene(id, accent) {
    var sky = {
      palace: ['#FFF3E6', '#FFE2D1'],
      garden: ['#E8F6F0', '#D3EFE4'],
      night:  ['#2A2A4A', '#4A3B63'],
      studio: ['#F7F0FA', '#EFE4F4']
    }[id] || ['#FFF3E6', '#FFE2D1'];

    var out = '<defs>' +
      '<linearGradient id="wp-sky" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + sky[0] + '"/><stop offset="1" stop-color="' + sky[1] + '"/>' +
      '</linearGradient></defs>' +
      '<rect width="400" height="620" fill="url(#wp-sky)"/>';

    /* a soft halo so the doll never melts into the backdrop */
    out += '<ellipse cx="200" cy="330" rx="146" ry="248" fill="#FFFFFF" opacity="' + (id === 'night' ? '.10' : '.34') + '"/>';

    if (id === 'palace') {
      out += '<circle cx="322" cy="96" r="38" fill="#FFF6E0" opacity=".85"/>' +
        '<path d="M0 372h400v248H0z" fill="#F6E3CE"/>' +
        '<path d="M0 372h400v10H0z" fill="#E9CFB4"/>' +
        /* wooden lattice wall */
        '<g opacity=".5" stroke="#C9A587" stroke-width="3" fill="none">' +
        '<rect x="34" y="196" width="104" height="176"/><rect x="262" y="196" width="104" height="176"/>' +
        '<path d="M34 240h104M34 288h104M34 336h104M60 196v176M112 196v176"/>' +
        '<path d="M262 240h104M262 288h104M262 336h104M288 196v176M340 196v176"/></g>' +
        /* ceiling beam */
        '<path d="M0 196h400v16H0z" fill="#D7B393" opacity=".55"/>' +
        /* floor shadow */
        '<ellipse cx="200" cy="566" rx="150" ry="26" fill="#D9B998" opacity=".35"/>' +
        '<g opacity=".8"><circle cx="52" cy="120" r="10" fill="' + accent + '" opacity=".55"/>' +
        '<rect x="48" y="126" width="8" height="18" rx="4" fill="' + accent + '" opacity=".45"/></g>';
    } else if (id === 'garden') {
      out += '<circle cx="316" cy="104" r="44" fill="#FFE7A8" opacity=".9"/>' +
        '<path d="M0 400c70-46 130-40 200-8s130 30 200-16v244H0z" fill="#BFE6CF"/>' +
        '<path d="M0 448c90-34 150-24 220 4s120 26 180-4v172H0z" fill="#A6D9BC"/>' +
        '<ellipse cx="200" cy="574" rx="150" ry="24" fill="#8CC7A8" opacity=".45"/>' +
        '<g opacity=".75">' +
        '<circle cx="48" cy="470" r="7" fill="#FFB3C7"/><circle cx="66" cy="486" r="5" fill="#FFF0A8"/>' +
        '<circle cx="352" cy="484" r="7" fill="#FFC9DE"/><circle cx="334" cy="502" r="5" fill="#FFF0A8"/>' +
        '<circle cx="86" cy="522" r="6" fill="#FFD1A1"/>' +
        '</g>' +
        '<g opacity=".55" stroke="#7FB99B" stroke-width="4" fill="none">' +
        '<path d="M300 400v-38M320 402v-30M340 406v-26"/></g>';
    } else if (id === 'night') {
      out += '<circle cx="316" cy="98" r="40" fill="#FFF4D6"/>' +
        '<circle cx="304" cy="86" r="40" fill="#3A3560" opacity=".55"/>' +
        '<g fill="#FFF4D6" opacity=".85">' +
        '<circle cx="60" cy="64" r="3"/><circle cx="110" cy="120" r="2.4"/><circle cx="170" cy="70" r="2"/><circle cx="232" cy="112" r="2.8"/><circle cx="356" cy="180" r="2.4"/><circle cx="92" cy="200" r="2"/><circle cx="270" cy="52" r="2.2"/></g>' +
        '<path d="M0 404c80-30 150-10 210 10s120 6 190-22v228H0z" fill="#1E1D38"/>' +
        '<ellipse cx="200" cy="572" rx="150" ry="22" fill="#171632"/>' +
        '<g>' +
        '<ellipse cx="52" cy="252" rx="15" ry="19" fill="#FF8A6B" opacity=".95"/><rect x="49" y="268" width="6" height="10" fill="#FFC27A"/>' +
        '<ellipse cx="350" cy="300" rx="13" ry="17" fill="#FFD166" opacity=".9"/><rect x="347" y="314" width="6" height="9" fill="#FFC27A"/>' +
        '</g>';
    } else {
      out += '<circle cx="200" cy="300" r="188" fill="#FFFFFF" opacity=".55"/>' +
        '<circle cx="200" cy="300" r="150" fill="' + accent + '" opacity=".12"/>' +
        '<ellipse cx="200" cy="566" rx="140" ry="22" fill="' + accent + '" opacity=".16"/>';
    }
    return out;
  }

  /* ------------------------------------------------------------------ body */
  function legs(sock, shoe) {
    return '<g>' +
      '<path d="M176 400v142" stroke="' + (sock || SKINS[1].hex) + '" stroke-width="30" stroke-linecap="round" fill="none"/>' +
      '<path d="M224 400v142" stroke="' + (sock || SKINS[1].hex) + '" stroke-width="30" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="172" cy="552" rx="19" ry="10" fill="' + (shoe || '#4A3B45') + '"/>' +
      '<ellipse cx="228" cy="552" rx="19" ry="10" fill="' + (shoe || '#4A3B45') + '"/>' +
      '</g>';
  }

  function hands(points, skin) {
    return points.map(function (p) {
      return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" fill="' + skin + '"/>';
    }).join('');
  }

  function head(skin) {
    var dark = shade(skin, -18);
    return '<g>' +
      '<path d="M184 202h32v30h-32z" fill="' + dark + '"/>' +
      '<ellipse cx="157" cy="182" rx="8.5" ry="11.5" fill="' + skin + '"/>' +
      '<ellipse cx="243" cy="182" rx="8.5" ry="11.5" fill="' + skin + '"/>' +
      '<ellipse cx="200" cy="170" rx="45" ry="49" fill="' + skin + '"/>' +
      '<ellipse cx="200" cy="204" rx="26" ry="16" fill="#FFFFFF" opacity=".10"/>' +
      /* eyes */
      '<ellipse cx="183" cy="172" rx="4.6" ry="6" fill="' + INK + '"/>' +
      '<ellipse cx="217" cy="172" rx="4.6" ry="6" fill="' + INK + '"/>' +
      '<circle cx="184.6" cy="169.6" r="1.5" fill="#fff" opacity=".9"/>' +
      '<circle cx="218.6" cy="169.6" r="1.5" fill="#fff" opacity=".9"/>' +
      /* brows */
      '<path d="M176 160q7-4 14-1M210 159q7-3 14 1" stroke="' + shade(skin, -55) + '" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".65"/>' +
      /* nose · mouth · blush */
      '<path d="M200 180q2.6 4 0 5.4" stroke="' + dark + '" stroke-width="2" stroke-linecap="round" fill="none" opacity=".55"/>' +
      '<path d="M192 194q8 6.5 16 0" stroke="#B4534F" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
      '<ellipse cx="170" cy="188" rx="8" ry="4.6" fill="#F08C86" opacity=".3"/>' +
      '<ellipse cx="230" cy="188" rx="8" ry="4.6" fill="#F08C86" opacity=".3"/>' +
      '</g>';
  }

  /* ------------------------------------------------------------------ hair */
  function hair(style, col) {
    var dark = shade(col, -22), light = shade(col, 26);
    var back = '', front = '';
    switch (style) {
      case 'korean-bun':
        back = '<ellipse cx="200" cy="168" rx="54" ry="56" fill="' + col + '"/>' +
          '<circle cx="200" cy="100" r="23" fill="' + col + '"/>' +
          '<circle cx="200" cy="100" r="23" fill="' + dark + '" opacity=".28"/>';
        front = '<path d="M154 172c-2-34 18-56 46-56s48 22 46 56c-6-16-18-26-30-26-4-10-16-14-28-10-14-4-26 6-34 36z" fill="' + col + '"/>' +
          '<path d="M178 122q22-10 44 2" stroke="' + light + '" stroke-width="2.4" fill="none" opacity=".6"/>';
        break;
      case 'japanese-chignon':
        back = '<ellipse cx="200" cy="166" rx="56" ry="58" fill="' + col + '"/>' +
          '<path d="M146 150c-14 16-12 44 2 56-10-26-6-44 10-56z" fill="' + col + '"/>' +
          '<path d="M254 150c14 16 12 44-2 56 10-26 6-44-10-56z" fill="' + col + '"/>' +
          '<ellipse cx="246" cy="106" rx="26" ry="21" fill="' + col + '" transform="rotate(-16 246 106)"/>' +
          '<ellipse cx="252" cy="104" rx="16" ry="12" fill="' + dark + '" opacity=".25" transform="rotate(-16 252 104)"/>';
        front = '<path d="M156 174c-4-36 16-58 44-58s48 22 44 58c-8-20-20-30-32-28-6-10-18-12-30-8-12 0-22 12-26 36z" fill="' + col + '"/>';
        break;
      case 'vietnamese-long':
        back = '<path d="M200 104c-38 0-60 30-60 70v122c0 12 8 20 18 20 4 0 8-2 10-4-8-46-6-100 6-140h52c12 40 14 94 6 140 2 2 6 4 10 4 10 0 18-8 18-20V174c0-40-22-70-60-70z" fill="' + col + '"/>' +
          '<ellipse cx="200" cy="166" rx="52" ry="54" fill="' + col + '"/>';
        front = '<path d="M154 174c-2-36 18-58 46-58s48 22 46 58c-10-24-22-32-34-30-6-8-18-10-30-6-12 0-22 12-28 36z" fill="' + col + '"/>';
        break;
      case 'chinese-buns':
        back = '<ellipse cx="200" cy="166" rx="52" ry="54" fill="' + col + '"/>' +
          '<circle cx="156" cy="118" r="21" fill="' + col + '"/><circle cx="244" cy="118" r="21" fill="' + col + '"/>' +
          '<circle cx="156" cy="118" r="21" fill="' + dark + '" opacity=".18"/><circle cx="244" cy="118" r="21" fill="' + dark + '" opacity=".18"/>';
        front = '<path d="M154 176c-4-38 16-60 46-60s50 22 46 60c-6-18-16-30-26-34-16 8-40 8-54 2-6 4-10 14-12 32z" fill="' + col + '"/>';
        break;
      case 'indian-braid':
        back = '<ellipse cx="200" cy="166" rx="53" ry="55" fill="' + col + '"/>' +
          '<path d="M258 190c14 40 10 96-6 136-4 6-14 6-16-2 12-40 12-92 2-128z" fill="' + col + '"/>' +
          '<path d="M242 322c6 4 6 12-2 14-8 2-12-4-10-10z" fill="' + dark + '"/>';
        front = '<path d="M154 174c-4-36 18-58 46-58s50 22 46 58c-8-20-18-30-28-30-8-10-22-12-34-6-12 2-24 14-30 36z" fill="' + col + '"/>';
        break;
      case 'curly':
        back = '<ellipse cx="200" cy="166" rx="54" ry="56" fill="' + col + '"/>' +
          '<circle cx="152" cy="140" r="18" fill="' + col + '"/><circle cx="248" cy="140" r="18" fill="' + col + '"/>' +
          '<circle cx="148" cy="182" r="16" fill="' + col + '"/><circle cx="252" cy="182" r="16" fill="' + col + '"/>' +
          '<circle cx="200" cy="102" r="22" fill="' + col + '"/>';
        front = '<path d="M152 176c-2-38 20-60 48-60s50 22 48 60c-8-18-18-30-28-32-10 8-24 10-38 4-12 2-24 12-30 28z" fill="' + col + '"/>';
        break;
      case 'mexican-braids':
        back = '<ellipse cx="200" cy="166" rx="53" ry="55" fill="' + col + '"/>' +
          '<path d="M148 196c-8 44-4 88 4 116 4 8 16 6 16-2-6-34-6-74 0-108z" fill="' + col + '"/>' +
          '<path d="M252 196c8 44 4 88-4 116-4 8-16 6-16-2 6-34 6-74 0-108z" fill="' + col + '"/>' +
          '<circle cx="154" cy="316" r="7" fill="' + dark + '"/><circle cx="246" cy="316" r="7" fill="' + dark + '"/>';
        front = '<path d="M152 176c-4-38 18-60 48-60s50 22 46 60c-6-18-14-28-24-32-12 10-30 10-44 4-12 2-22 12-26 28z" fill="' + col + '"/>' +
          '<path d="M200 116v-8" stroke="' + shade(col, 20) + '" stroke-width="2"/>';
        break;
    }
    return { back: back, front: front };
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
      { a: '#FFE0CE', b: '#D8505C', c: '#F2C14E', name: { en: 'Peach & persimmon', ko: '살구빛 저고리 · 감빛 치마' } },
      { a: '#D9EFE2', b: '#3F5470', c: '#C9A227', name: { en: 'Jade & indigo', ko: '옥빛 저고리 · 쪽빛 치마' } },
      { a: '#FFFAF2', b: '#C6A5D8', c: '#8E7AB5', name: { en: 'Ivory & lilac', ko: '아이보리 · 라일락' } }
    ],
    art: function (c) {
      var sleeveL = '<path d="M158 244c-18 12-30 56-32 96 0 10 14 12 18 4 6-30 14-62 26-84z" fill="' + c.a + '"/>';
      var sleeveR = '<path d="M242 244c18 12 30 56 32 96 0 10-14 12-18 4-6-30-14-62-26-84z" fill="' + c.a + '"/>';
      var skirt = '<path d="M200 286c-26 0-44 8-46 22l-18 176c-2 14 8 22 22 22h84c14 0 24-8 22-22l-18-176c-2-14-20-22-46-22z" fill="' + c.b + '"/>' +
        '<path d="M200 300c-16 0-28 6-30 16l-16 168h20l12-160z" fill="' + shade(c.b, 12) + '" opacity=".5"/>' +
        '<path d="M200 316c12 0 22 4 24 12l14 156h-18l-10-150z" fill="' + shade(c.b, -10) + '" opacity=".35"/>' +
        '<path d="M146 500h108" stroke="' + c.c + '" stroke-width="4" opacity=".55"/>';
      var jeogori = '<path d="M200 226c-26 0-46 12-50 30l-6 40c-1 8 5 12 12 12h88c7 0 13-4 12-12l-6-40c-4-18-24-30-50-30z" fill="' + c.a + '"/>' +
        '<path d="M158 246c14 22 28 30 42 30s28-8 42-30c4 8 6 16 7 24l-49 34-49-34c1-8 3-16 7-24z" fill="' + shade(c.a, -12) + '"/>' +
        '<path d="M200 250l14 16-14 14-14-14z" fill="#FFFFFF" opacity=".92"/>' +
        '<path d="M200 278v54" stroke="' + c.c + '" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M200 284c-14 6-22 2-24-6 10-4 22-2 24 6zM200 292c14 6 22 2 24-6-10-4-22-2-24 6z" fill="' + c.c + '"/>';
      return { back: '', main: legs(null, '#F1E4D6') + skirt + jeogori + sleeveL + sleeveR, front: hands([[126, 344], [274, 344]], '#F7DCC8') };
    },
    headwear: function (c) {
      return '<g>' +
        '<path d="M172 122c0-15 12-24 28-24s28 9 28 24z" fill="' + c.c + '"/>' +
        '<path d="M172 122c0-15 12-24 28-24s28 9 28 24z" fill="' + shade(c.c, 18) + '" opacity=".55"/>' +
        '<rect x="168" y="120" width="64" height="10" rx="5" fill="' + shade(c.c, -14) + '"/>' +
        '<circle cx="200" cy="96" r="5.5" fill="' + shade(c.c, 26) + '"/>' +
        '<path d="M163 128v16M237 128v16" stroke="' + shade(c.c, -20) + '" stroke-width="2.6"/>' +
        '<circle cx="163" cy="147" r="3.6" fill="' + shade(c.c, -20) + '"/><circle cx="237" cy="147" r="3.6" fill="' + shade(c.c, -20) + '"/>' +
        '</g>';
    },
    prop: function (c, skin) {
      return '<g transform="rotate(-16 274 344)">' +
        '<path d="M274 344a36 36 0 0 1 0-72z" fill="#000" opacity=".08" transform="translate(4 4)"/>' +
        '<path d="M274 344a36 36 0 0 1 0-72z" fill="#FFF6DF" stroke="' + c.c + '" stroke-width="3"/>' +
        '<path d="M274 344l-4-70M274 344l-18-64M274 344l-30-48M274 344l-38-26" stroke="' + shade(c.c, -12) + '" stroke-width="1.8" opacity=".85" fill="none"/>' +
        '<circle cx="274" cy="344" r="6" fill="' + c.c + '"/>' +
        '<path d="M274 350c-4 6-2 12 4 14" stroke="' + c.c + '" stroke-width="2.6" fill="none"/>' +
        '</g>';
    }
  };

  /* ----------------------------------------------------------- 2 · Japan */
  DRESS.jp = {
    flag: 'JP',
    name: { en: 'Japan', ko: '일본' },
    garment: { en: 'Kimono', ko: '기모노' },
    hairStyle: 'japanese-chignon',
    palettes: [
      { a: '#2F4270', b: '#F3CBD6', c: '#D9A441', name: { en: 'Indigo & sakura', ko: '쪽빛 · 벚꽃' } },
      { a: '#B33A3A', b: '#F6E0AC', c: '#2F4270', name: { en: 'Red & gold', ko: '홍색 · 금색' } },
      { a: '#8CA98F', b: '#FBF6EC', c: '#C4675A', name: { en: 'Sage & cream', ko: '세이지 · 크림' } }
    ],
    art: function (c) {
      var skirt = '<path d="M200 300c-24 0-40 8-42 22l-10 176c-1 12 8 18 20 18h64c12 0 21-6 20-18l-10-176c-2-14-18-22-42-22z" fill="' + c.a + '"/>';
      var mon = '<g opacity=".85" fill="' + c.b + '">' +
        '<circle cx="176" cy="410" r="9"/><circle cx="222" cy="450" r="11"/><circle cx="188" cy="486" r="7"/>' +
        '<circle cx="176" cy="410" r="3.4" fill="' + c.a + '"/><circle cx="222" cy="450" r="4" fill="' + c.a + '"/>' +
        '<circle cx="188" cy="486" r="2.6" fill="' + c.a + '"/></g>';
      var sleeveL = '<path d="M156 240c-16 14-24 62-24 108 0 10 10 16 20 16h22V240z" fill="' + c.a + '"/>' +
        '<path d="M134 348h40" stroke="' + c.b + '" stroke-width="3" opacity=".5"/>';
      var sleeveR = '<path d="M244 240c16 14 24 62 24 108 0 10-10 16-20 16h-22V240z" fill="' + c.a + '"/>' +
        '<path d="M226 348h40" stroke="' + c.b + '" stroke-width="3" opacity=".5"/>';
      var robe = '<path d="M200 224c-26 0-44 14-44 32v250h88V256c0-18-18-32-44-32z" fill="' + c.a + '"/>' +
        '<path d="M200 232l-30 26-8 22 38-30 38 30-8-22z" fill="' + c.b + '" opacity=".95"/>' +
        '<path d="M200 250v256" stroke="' + shade(c.a, -14) + '" stroke-width="2.5" opacity=".5"/>' +
        '<rect x="150" y="300" width="100" height="40" fill="' + c.b + '"/>' +
        '<rect x="150" y="300" width="100" height="40" fill="' + shade(c.b, 22) + '" opacity=".45"/>' +
        '<path d="M150 316h100" stroke="' + c.c + '" stroke-width="2.4" opacity=".8"/>' +
        '<path d="M200 320h26v34h-26z" fill="' + c.c + '" opacity=".9"/>' +
        '<path d="M200 320h26v34" fill="none" stroke="' + shade(c.c, -22) + '" stroke-width="1.4"/>';
      return { back: '', main: legs(null, '#F4EEE2') + skirt + robe + sleeveL + sleeveR + mon, front: hands([[130, 366], [270, 366]], '#F7DCC8') };
    },
    headwear: function (c) {
      return '<g>' +
        '<g transform="translate(240 112)">' +
        '<circle cx="0" cy="0" r="6" fill="' + c.c + '"/><circle cx="14" cy="2" r="6" fill="' + shade(c.c, 22) + '"/><circle cx="7" cy="12" r="6" fill="' + c.c + '"/>' +
        '<circle cx="7" cy="5" r="3" fill="#FFF3D2"/></g>' +
        '<path d="M162 116l-22-8 20 16z" fill="' + c.b + '"/>' +
        '</g>';
    },
    prop: function (c) {
      return '<g transform="translate(298 292)">' +
        '<path d="M0 0v78" stroke="' + shade(c.b, -32) + '" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M-52 0a52 52 0 0 1 104 0z" fill="' + c.b + '" opacity=".96"/>' +
        '<path d="M-52 0a52 52 0 0 1 104 0" fill="none" stroke="' + shade(c.b, -30) + '" stroke-width="2"/>' +
        '<path d="M-52 0L0-52M-26 0L0-52M0 0v-52M26 0L0-52M52 0L0-52" stroke="' + shade(c.b, -16) + '" stroke-width="1.4" opacity=".6" fill="none"/>' +
        '<circle cx="0" cy="-52" r="3" fill="' + shade(c.b, -32) + '"/>' +
        '</g>';
    }
  };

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
    art: function (c) {
      var trousers = '<path d="M200 400c-20 0-32 8-34 22l-10 116c-1 10 6 16 16 16h18l10-124 10 124h18c10 0 17-6 16-16l-10-116c-2-14-14-22-34-22z" fill="' + c.b + '"/>' +
        '<path d="M200 404v146" stroke="' + shade(c.b, -18) + '" stroke-width="2" opacity=".5"/>';
      var tunic = '<path d="M200 224c-24 0-42 12-44 30l-8 208c-1 12 14 18 24 18h56c10 0 25-6 24-18l-8-208c-2-18-20-30-44-30z" fill="' + c.a + '"/>' +
        '<path d="M158 250l-6 12 18 16V262z" fill="' + shade(c.a, -14) + '"/>' +
        '<path d="M242 250l6 12-18 16V262z" fill="' + shade(c.a, -14) + '"/>' +
        '<path d="M200 254v212" stroke="' + shade(c.a, -22) + '" stroke-width="2" opacity=".65"/>' +
        '<path d="M156 470h88" stroke="' + c.c + '" stroke-width="3" opacity=".55"/>' +
        '<path d="M200 270c-8 0-14 4-14 10s6 10 14 10 14-4 14-10-6-10-14-10z" fill="none" stroke="' + c.c + '" stroke-width="2.4"/>';
      var sleeveL = '<path d="M156 240c-14 16-18 58-16 92 1 10 12 12 18 4 4-30 8-62 18-78z" fill="' + c.a + '"/>';
      var sleeveR = '<path d="M244 240c14 16 18 58 16 92-1 10-12 12-18 4-4-30-8-62-18-78z" fill="' + c.a + '"/>';
      return { back: '', main: trousers + tunic + sleeveL + sleeveR, front: hands([[134, 336], [266, 336]], '#F7DCC8') };
    },
    headwear: function () {
      return '<g>' +
        '<path d="M200 46c-27 12-52 40-62 68h124c-10-28-35-56-62-68z" fill="#F7EBCB"/>' +
        '<ellipse cx="200" cy="114" rx="66" ry="10" fill="#F1DFB4"/>' +
        '<path d="M200 52v60M168 66l-9 48M232 66l9 48" stroke="#D8C08A" stroke-width="1.6" opacity=".5" fill="none"/>' +
        '<path d="M136 114h128" stroke="#D8C08A" stroke-width="2.4"/>' +
        '</g>';
    },
    prop: function (c) {
      return '<g transform="translate(266 352)">' +
        '<path d="M0 0h18l-2 22H2z" fill="' + c.c + '"/>' +
        '<path d="M-2 22h22l4 10H-6z" fill="' + shade(c.c, -18) + '"/>' +
        '<path d="M9-14v14M3-10h12" stroke="#8B6A3E" stroke-width="2"/>' +
        '<path d="M9 0v-6" stroke="#FFE7A8" stroke-width="4" opacity=".8"/>' +
        '</g>';
    }
  };

  /* ------------------------------------------------- 4 · Taiwan / Chinese */
  DRESS.tw = {
    flag: 'TW',
    name: { en: 'Taiwan', ko: '대만' },
    garment: { en: 'Qipao', ko: '치파오' },
    hairStyle: 'chinese-buns',
    palettes: [
      { a: '#B3172B', b: '#F3C969', c: '#7B0F1E', name: { en: 'Crimson & gold', ko: '진홍 · 금빛' } },
      { a: '#1F6F6B', b: '#EAD9A6', c: '#154F4C', name: { en: 'Jade', ko: '옥색' } },
      { a: '#5B2D5C', b: '#EFC3D2', c: '#3A1C3B', name: { en: 'Plum', ko: '자두빛' } }
    ],
    art: function (c) {
      var dress = '<path d="M200 224c-24 0-42 14-42 32l-6 96-4 82c-1 10 6 16 16 16h72c10 0 17-6 16-16l-4-82-6-96c0-18-18-32-42-32z" fill="' + c.a + '"/>' +
        '<path d="M200 300c-10 0-18 6-18 14v136h-10l4-152c0-8 12-14 24-14z" fill="' + shade(c.a, -12) + '" opacity=".55"/>' +
        '<path d="M284 400l-4 34-14-2-2-30z" fill="' + shade(c.a, -22) + '" opacity=".8"/>';
      var pattern = '<g fill="' + c.b + '" opacity=".85">' +
        '<circle cx="176" cy="360" r="3.6"/><circle cx="224" cy="392" r="4.2"/><circle cx="188" cy="424" r="3.2"/>' +
        '<circle cx="232" cy="344" r="2.8"/><circle cx="168" cy="452" r="3.4"/><circle cx="212" cy="466" r="3"/>' +
        '</g>';
      var collar = '<path d="M200 226c-8 0-14 4-14 10s6 10 14 10 14-4 14-10-6-10-14-10z" fill="' + c.b + '"/>' +
        '<path d="M200 246c-16 0-28 14-28 34l14 22 14-20 14 20 14-22c0-20-12-34-28-34z" fill="' + shade(c.a, 14) + '"/>' +
        '<path d="M172 280l28 22" stroke="' + c.b + '" stroke-width="3.4" fill="none"/>' +
        '<circle cx="196" cy="300" r="4" fill="' + c.b + '"/><circle cx="188" cy="308" r="4" fill="' + c.b + '"/>';
      var sleeveL = '<path d="M158 240c-14 8-22 30-22 54 0 8 10 10 16 4 4-16 10-30 18-40z" fill="' + c.a + '"/>';
      var sleeveR = '<path d="M242 240c14 8 22 30 22 54 0 8-10 10-16 4-4-16-10-30-18-40z" fill="' + c.a + '"/>';
      return { back: '', main: legs('#F1E2CF', '#3A2B33') + dress + pattern + collar + sleeveL + sleeveR, front: hands([[140, 300], [260, 300]], '#F7DCC8') };
    },
    headwear: function (c) {
      return '<g>' +
        '<path d="M236 126l30-10" stroke="' + c.b + '" stroke-width="3"/>' +
        '<circle cx="268" cy="115" r="6" fill="' + c.b + '"/>' +
        '<path d="M268 121v16" stroke="' + c.b + '" stroke-width="1.6"/>' +
        '<circle cx="268" cy="140" r="3.4" fill="' + c.b + '"/>' +
        '<circle cx="160" cy="120" r="5" fill="' + c.b + '" opacity=".9"/>' +
        '</g>';
    },
    prop: function (c) {
      return '<g transform="translate(268 300)">' +
        '<path d="M-6 0v10" stroke="#8B6A3E" stroke-width="2"/>' +
        '<rect x="-9" y="10" width="18" height="5" rx="2" fill="' + c.b + '"/>' +
        '<ellipse cx="0" cy="38" rx="19" ry="23" fill="' + shade(c.a, 10) + '" stroke="' + c.b + '" stroke-width="2"/>' +
        '<path d="M-19 32h38M-19 42h38" stroke="' + c.b + '" stroke-width="1.8" opacity=".75"/>' +
        '<rect x="-9" y="61" width="18" height="5" rx="2" fill="' + c.b + '"/>' +
        '<path d="M0 66v9M-4 75h8" stroke="' + c.b + '" stroke-width="2"/>' +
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
      { a: '#F2A03D', b: '#E05A7A', c: '#F7D774', name: { en: 'Marigold', ko: '메리골드' } },
      { a: '#C2185B', b: '#F6C77A', c: '#F9E3B5', name: { en: 'Magenta & gold', ko: '마젠타 · 금빛' } },
      { a: '#2A9D8F', b: '#F4E3C3', c: '#E9C46A', name: { en: 'Teal', ko: '청록' } }
    ],
    art: function (c) {
      var blouse = '<path d="M200 228c-22 0-38 12-40 28l-2 46c0 8 6 12 14 12h56c8 0 14-4 14-12l-2-46c-2-16-18-28-40-28z" fill="' + c.a + '"/>' +
        '<path d="M172 300h56v10h-56z" fill="' + shade(c.a, -18) + '"/>' +
        '<path d="M182 228c6 10 10 16 18 16s12-6 18-16" fill="none" stroke="' + c.c + '" stroke-width="3"/>';
      var midriff = '<path d="M174 312h52v22h-52z" fill="#EFC09B"/>' +
        '<circle cx="200" cy="324" r="3" fill="#C98D69" opacity=".7"/>';
      var drape = '<path d="M174 318c-14 6-24 20-26 38l-8 130c-1 10 6 16 16 16h88c10 0 17-6 16-16l-8-130c-2-18-12-32-26-38z" fill="' + c.b + '"/>' +
        '<path d="M200 318c-14 0-24 12-26 30l-6 132h-6l6-134c2-20 14-32 32-32h14c18 0 30 12 32 32l6 118h-6l-6-116c-2-18-12-30-26-30z" fill="' + shade(c.b, 22) + '" opacity=".45"/>' +
        '<path d="M174 320c-18 4-30 20-32 40l-4 70c14 6 26 4 34-6l-4-64z" fill="' + c.b + '"/>' +
        '<path d="M142 430c18 8 34 4 44-8" fill="none" stroke="' + c.c + '" stroke-width="3.4"/>' +
        '<path d="M148 470h104" stroke="' + c.c + '" stroke-width="4" opacity=".9"/>' +
        '<path d="M150 478h100" stroke="' + c.c + '" stroke-width="2" opacity=".6"/>' +
        '<path d="M160 340l-8 130M176 344l-6 126" stroke="' + shade(c.b, -22) + '" stroke-width="1.6" opacity=".35"/>';
      var pallu = '<path d="M244 250c18 6 28 26 26 52l-10 96c-2 14-10 20-20 16l-8-4 12-110c2-18-2-38 0-50z" fill="' + c.b + '"/>' +
        '<path d="M262 268l-10 96" stroke="' + c.c + '" stroke-width="3" opacity=".8"/>';
      var arms = '<path d="M162 244c-14 16-20 56-18 88 1 10 12 10 16 2 2-28 6-58 14-76z" fill="' + c.a + '"/>' +
        '<path d="M238 244c14 16 20 56 18 88-1 10-12 10-16 2-2-28-6-58-14-76z" fill="' + c.a + '"/>';
      var sash = '<path d="M166 246c10 30 36 58 84 78l-10 14c-50-22-78-52-88-84z" fill="' + shade(c.b, 10) + '"/>' +
        '<path d="M166 246c10 30 36 58 84 78" fill="none" stroke="' + c.c + '" stroke-width="3.4"/>' +
        '<path d="M172 252c9 26 32 50 72 68" fill="none" stroke="' + c.c + '" stroke-width="1.4" opacity=".7"/>';
      return { back: pallu, main: legs('#F4E3C3', '#8A5A3B') + drape + blouse + midriff + sash + arms, front: hands([[138, 334], [262, 334]], '#EFC09B') };
    },
    headwear: function (c) {
      return '<g>' +
        '<path d="M200 118v30" stroke="' + c.c + '" stroke-width="2.6"/>' +
        '<circle cx="200" cy="150" r="7" fill="' + c.c + '"/>' +
        '<path d="M200 134l-16-8M200 134l16-8" stroke="' + c.c + '" stroke-width="1.6" opacity=".8"/>' +
        '<path d="M158 150c-14 40-12 74 2 96 6 8 16 4 14-4-8-24-8-56 0-88z" fill="' + shade(c.b, -10) + '" opacity=".9"/>' +
        '<path d="M242 150c14 40 12 74-2 96-6 8-16 4-14-4 8-24 8-56 0-88z" fill="' + shade(c.b, -10) + '" opacity=".9"/>' +
        '<circle cx="150" cy="196" r="4" fill="' + c.c + '"/><circle cx="250" cy="196" r="4" fill="' + c.c + '"/>' +
        '</g>';
    },
    prop: function (c) {
      return '';
    }
  };

  /* -------------------------------------------------------- 6 · Scotland */
  DRESS.uk = {
    flag: 'SCT',
    name: { en: 'Scotland', ko: '스코틀랜드' },
    garment: { en: 'Kilt', ko: '킬트' },
    hairStyle: 'curly',
    palettes: [
      { a: '#2F4B3C', b: '#1E2F45', c: '#C8433F', name: { en: 'Green tartan', ko: '초록 타탄' } },
      { a: '#8E3B3B', b: '#2E2A2A', c: '#E6C46A', name: { en: 'Red tartan', ko: '붉은 타탄' } },
      { a: '#6C7A89', b: '#3A4750', c: '#D9C8A9', name: { en: 'Grey tartan', ko: '회색 타탄' } }
    ],
    art: function (c) {
      var socks = '<path d="M176 478v64M224 478v64" stroke="#F3EDE0" stroke-width="30" stroke-linecap="round"/>' +
        '<path d="M162 486h28M210 486h28" stroke="' + c.c + '" stroke-width="4"/>';
      var kilt = '<path d="M200 330c-26 0-44 6-46 18l-6 130c-1 8 6 12 14 12h76c8 0 15-4 14-12l-6-130c-2-12-20-18-46-18z" fill="' + c.a + '"/>' +
        '<g stroke="' + shade(c.a, 24) + '" stroke-width="2" opacity=".55">' +
        '<path d="M168 348v148M184 344v152M200 342v154M216 344v152M232 348v148"/></g>' +
        '<g stroke="' + c.c + '" stroke-width="1.6" opacity=".5"><path d="M152 400h96M152 440h96"/></g>' +
        '<path d="M200 340c-8 0-14 4-14 10s6 10 14 10 14-4 14-10-6-10-14-10z" fill="' + c.b + '"/>';
      var sporran = '<path d="M200 400c-12 0-20 8-20 18s8 18 20 18 20-8 20-18-8-18-20-18z" fill="' + c.b + '"/>' +
        '<path d="M200 402v32" stroke="' + c.c + '" stroke-width="2"/>' +
        '<circle cx="200" cy="424" r="4" fill="' + c.c + '"/>';
      var shirt = '<path d="M200 220c-24 0-42 12-44 30l-2 62h92l-2-62c-2-18-20-30-44-30z" fill="#FBF7EC"/>' +
        '<path d="M182 222l18 22 18-22" fill="none" stroke="' + shade('#FBF7EC', -22) + '" stroke-width="2.4"/>' +
        '<path d="M200 244l8 8-8 8-8-8z" fill="' + c.c + '"/>' +
        '<path d="M186 260h28l-6 6h-16z" fill="' + c.b + '"/>';
      var jacket = '<path d="M156 240c-14 12-20 40-18 74l4 26c1 8 10 10 14 2l8-30 6-60z" fill="' + c.b + '"/>' +
        '<path d="M244 240c14 12 20 40 18 74l-4 26c-1 8-10 10-14 2l-8-30-6-60z" fill="' + c.b + '"/>' +
        '<path d="M160 246c-8 10-12 30-12 50" stroke="' + shade(c.b, 22) + '" stroke-width="2" opacity=".6"/>' +
        '<path d="M240 246c8 10 12 30 12 50" stroke="' + shade(c.b, 22) + '" stroke-width="2" opacity=".6"/>';
      return { back: '', main: socks + kilt + shirt + jacket + sporran, front: hands([[132, 350], [268, 350]], '#F7DCC8') };
    },
    headwear: function (c) {
      return '<g>' +
        '<ellipse cx="200" cy="112" rx="46" ry="24" fill="' + c.b + '"/>' +
        '<path d="M156 112c4-16 22-24 44-24s40 8 44 24z" fill="' + shade(c.b, 18) + '"/>' +
        '<circle cx="200" cy="86" r="9" fill="' + c.c + '"/>' +
        '<path d="M160 118h80" stroke="' + shade(c.b, -20) + '" stroke-width="3"/>' +
        '</g>';
    },
    prop: function (c) {
      return '<g transform="translate(276 250)">' +
        '<path d="M0 0c6-10 18-14 26-8" stroke="' + shade(c.a, 30) + '" stroke-width="3" fill="none"/>' +
        '<path d="M10 4c-2-26 10-44 26-44 14 0 22 10 22 24" stroke="' + shade(c.a, 30) + '" stroke-width="3" fill="none"/>' +
        '<g fill="#B07BC8"><ellipse cx="14" cy="-58" rx="10" ry="14"/></g>' +
        '<path d="M14-44v44" stroke="' + shade(c.a, 30) + '" stroke-width="3"/>' +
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
    art: function (c) {
      var robe = '<path d="M200 224c-30 0-52 14-54 34l-10 236c-1 10 8 16 20 16h88c12 0 21-6 20-16l-10-236c-2-20-24-34-54-34z" fill="' + c.a + '"/>' +
        '<path d="M200 236v270" stroke="' + c.b + '" stroke-width="8" opacity=".9"/>' +
        '<path d="M200 236v270" stroke="' + shade(c.a, -30) + '" stroke-width="2" opacity=".4"/>' +
        '<g fill="' + c.b + '" opacity=".85">' +
        '<circle cx="188" cy="300" r="3"/><circle cx="212" cy="300" r="3"/><circle cx="188" cy="330" r="3"/>' +
        '<circle cx="212" cy="330" r="3"/><circle cx="188" cy="360" r="3"/><circle cx="212" cy="360" r="3"/>' +
        '<circle cx="188" cy="390" r="3"/><circle cx="212" cy="390" r="3"/></g>' +
        '<path d="M146 480h108" stroke="' + c.b + '" stroke-width="4" opacity=".7"/>';
      var belt = '<path d="M148 300h104v18H148z" fill="' + c.b + '"/>' +
        '<path d="M148 300h104v18" fill="none" stroke="' + shade(c.b, -25) + '" stroke-width="1.6"/>' +
        '<circle cx="200" cy="309" r="6" fill="' + shade(c.b, -30) + '"/>';
      var sleeveL = '<path d="M156 238c-18 14-26 64-24 108 1 10 12 12 18 4 2-34 8-72 20-92z" fill="' + c.a + '"/>' +
        '<path d="M134 340h22" stroke="' + c.b + '" stroke-width="4"/>';
      var sleeveR = '<path d="M244 238c18 14 26 64 24 108-1 10-12 12-18 4-2-34-8-72-20-92z" fill="' + c.a + '"/>' +
        '<path d="M244 340h22" stroke="' + c.b + '" stroke-width="4"/>';
      var hood = '<path d="M148 240c0-32 20-52 44-56 4-12 16-20 30-20s26 8 30 20c24 4 44 24 44 56-10-6-20-8-30-8-10-16-26-24-44-24s-34 8-44 24c-10 0-20 2-30 8z" fill="' + shade(c.a, -12) + '"/>';
      return { back: hood, main: legs(null, '#C9A227') + robe + belt + sleeveL + sleeveR, front: hands([[130, 350], [270, 350]], '#D79B72') };
    },
    headwear: function (c) {
      return '<g>' +
        '<path d="M158 136c10-14 26-20 42-20s32 6 42 20" stroke="' + c.b + '" stroke-width="5" fill="none"/>' +
        '<circle cx="200" cy="112" r="6" fill="' + c.b + '"/>' +
        '<circle cx="158" cy="186" r="5" fill="' + c.b + '"/><circle cx="242" cy="186" r="5" fill="' + c.b + '"/>' +
        '<path d="M158 186v14M242 186v14" stroke="' + c.b + '" stroke-width="1.6"/>' +
        '</g>';
    },
    prop: function () {
      return '<g transform="translate(272 350)">' +
        '<path d="M0 0h18l-4 26H4z" fill="#DCEFE8" opacity=".9"/>' +
        '<path d="M-2-6h22l-2 8H0z" fill="#C9A227"/>' +
        '<path d="M9-6v-10" stroke="#C9A227" stroke-width="2"/>' +
        '<path d="M9 8l6-6-2 8z" fill="#4F8F6B"/>' +
        '</g>';
    }
  };

  /* ---------------------------------------------------------- 8 · Mexico */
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
    art: function (c) {
      var skirt = '<path d="M200 322c-30 0-48 8-50 20l-14 148c-2 14 10 22 24 22h80c14 0 26-8 24-22l-14-148c-2-12-20-20-50-20z" fill="' + c.b + '"/>' +
        '<path d="M146 456c36 10 72 10 108 0l4 32c-38 10-78 10-116 0z" fill="' + c.c + '" opacity=".92"/>' +
        '<path d="M146 456c36 10 72 10 108 0" fill="none" stroke="#FFFFFF" stroke-width="2.4" opacity=".7"/>' +
        '<g fill="#FFFFFF" opacity=".85"><circle cx="168" cy="350" r="3"/><circle cx="196" cy="372" r="3"/><circle cx="228" cy="352" r="3"/><circle cx="210" cy="410" r="3"/><circle cx="176" cy="418" r="3"/></g>' +
        '<g fill="' + c.c + '" opacity=".8"><circle cx="182" cy="384" r="2.6"/><circle cx="220" cy="404" r="2.6"/><circle cx="238" cy="390" r="2.2"/></g>';
      var blouse = '<path d="M200 220c-26 0-44 12-46 30l-4 74h100l-4-74c-2-18-20-30-46-30z" fill="' + c.a + '"/>' +
        '<path d="M154 244c12 4 30 6 46 6s34-2 46-6c-4 8-8 12-14 14-10 4-22 6-32 6s-22-2-32-6c-6-2-10-6-14-14z" fill="' + shade(c.a, -16) + '"/>' +
        '<path d="M166 280h68" stroke="' + c.b + '" stroke-width="3" opacity=".8"/>' +
        '<g fill="' + c.c + '"><circle cx="178" cy="292" r="4"/><circle cx="200" cy="298" r="4"/><circle cx="222" cy="292" r="4"/></g>' +
        '<g fill="#F2A03D"><circle cx="178" cy="292" r="1.8"/><circle cx="200" cy="298" r="1.8"/><circle cx="222" cy="292" r="1.8"/></g>';
      var sleeveL = '<path d="M154 238c-16 6-26 26-26 52 0 10 12 12 18 4 4-18 10-32 18-40z" fill="' + c.a + '"/>' +
        '<path d="M128 282c10 4 20 6 30 4" stroke="' + c.b + '" stroke-width="3" fill="none"/>';
      var sleeveR = '<path d="M246 238c16 6 26 26 26 52 0 10-12 12-18 4-4-18-10-32-18-40z" fill="' + c.a + '"/>' +
        '<path d="M272 282c-10 4-20 6-30 4" stroke="' + c.b + '" stroke-width="3" fill="none"/>';
      return { back: '', main: legs(null, '#8C4A2F') + skirt + blouse + sleeveL + sleeveR, front: hands([[130, 300], [270, 300]], '#D79B72') };
    },
    headwear: function (c) {
      var flower = function (x, y, col) {
        return '<g transform="translate(' + x + ' ' + y + ')">' +
          '<circle cx="-6" cy="0" r="5" fill="' + col + '"/><circle cx="6" cy="0" r="5" fill="' + col + '"/>' +
          '<circle cx="0" cy="-6" r="5" fill="' + col + '"/><circle cx="0" cy="6" r="5" fill="' + col + '"/>' +
          '<circle cx="0" cy="0" r="3.4" fill="#F7D774"/></g>';
      };
      return flower(160, 128, '#E8456B') + flower(186, 116, '#F2A03D') + flower(212, 116, '#E8456B') + flower(238, 128, '#F2A03D') +
        '<path d="M150 138c20-10 80-10 100 0" stroke="' + c.c + '" stroke-width="2" fill="none" opacity=".8"/>';
    },
    prop: function (c) {
      return '<g transform="translate(272 320) rotate(12)">' +
        '<ellipse cx="0" cy="0" rx="9" ry="14" fill="' + c.b + '"/>' +
        '<path d="M0 14v16" stroke="#8B6A3E" stroke-width="3"/>' +
        '<path d="M-6 2h12" stroke="#F7D774" stroke-width="2"/>' +
        '<circle cx="0" cy="0" r="3" fill="#F7D774"/>' +
        '</g>';
    }
  };

  window.WPArtDress = {
    DRESS: DRESS,
    SKINS: SKINS,
    scene: scene,
    head: head,
    hair: hair,
    legs: legs,
    hands: hands,
    shade: shade,
    CODES: ['kr', 'jp', 'vn', 'tw', 'in', 'uk', 'ma', 'mx']
  };
})();
