/* ==========================================================================
   WORLD PLAYGROUND — 4 · Global Name Studio
   A sounds-like transliterator: Latin name → syllables → nine scripts.
   It is deliberately a reading aid, not an official spelling.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------ 1 · clean */
  var ACCENTS = { 'á': 'a', 'à': 'a', 'â': 'a', 'ä': 'a', 'å': 'a', 'ã': 'a', 'æ': 'e', 'é': 'e', 'è': 'e', 'ê': 'e', 'ë': 'e', 'í': 'i', 'ì': 'i', 'î': 'i', 'ï': 'i', 'ó': 'o', 'ò': 'o', 'ô': 'o', 'ö': 'o', 'õ': 'o', 'ø': 'o', 'œ': 'e', 'ú': 'u', 'ù': 'u', 'û': 'u', 'ü': 'u', 'ç': 's', 'ñ': 'n', 'ß': 's', 'ý': 'i', 'ÿ': 'i' };

  function clean(raw) {
    var s = String(raw || '').toLowerCase();
    s = s.replace(/[áàâäåãæéèêëíìîïóòôöõøœúùûüçñßýÿ]/g, function (c) { return ACCENTS[c] || c; });
    s = s.replace(/[^a-z\s'-]/g, ' ');
    return s.replace(/[\s'-]+/g, ' ').trim();
  }

  /* ------------------------------------------------------ 2 · phonetics */
  var DIGRAPH = { 'tch': 'ch', 'sch': 'sh', 'sh': 'sh', 'ch': 'ch', 'th': 't', 'ph': 'f', 'wh': 'w', 'ck': 'k', 'ng': 'ng', 'qu': 'kw', 'gh': 'g', 'kn': 'n', 'wr': 'r', 'ps': 's' };

  var ONSETS = { b: 'b', c: 'k', d: 'd', f: 'f', g: 'g', h: 'h', j: 'j', k: 'k', l: 'l', m: 'm', n: 'n', p: 'p', q: 'k', r: 'r', s: 's', t: 't', v: 'v', w: 'w', x: 's', y: 'y', z: 'z', ch: 'ch', sh: 'sh', th: 't', ng: 'n', kw: 'kw' };
  var CODAS = { b: 'p', c: 'k', d: 't', f: 'p', g: 'k', h: '', j: 'ch', k: 'k', l: 'l', m: 'm', n: 'n', p: 'p', q: 'k', r: 'r', s: 's', t: 't', v: 'p', w: '', x: 'ks', y: '', z: 's', ch: 'ch', sh: 'sh', th: 't', ng: 'ng', ck: 'k' };

  var VOWELS = {
    a: 'a', aa: 'a', e: 'e', ee: 'i', ea: 'i', ie: 'i', ei: 'ei', ai: 'ai', ay: 'ei', ey: 'ei',
    o: 'o', oa: 'o', oo: 'u', ou: 'au', ow: 'au', oi: 'oi', oy: 'oi', au: 'o', aw: 'o',
    u: 'u', ew: 'u', ue: 'u', ui: 'u', oe: 'o', io: 'io', ia: 'ia', iu: 'iu', eo: 'eo',
    eu: 'eu', y: 'i', i: 'i'
  };

  var LONG = { a: 'ei', e: 'i', i: 'ai', o: 'ou', u: 'yu' };

  function isVowel(c) { return 'aeiou'.indexOf(c) !== -1; }

  function splitWord(word) {
    var w = word;
    var i, groups = [];
    var n = w.length;
    i = 0;
    while (i < n) {
      var c = w[i];
      var vowel = isVowel(c) || (c === 'y' && i > 0);
      if (vowel) {
        var s = i;
        while (i < n) {
          var d = w[i];
          if (isVowel(d) || (d === 'y' && i > s)) i++;
          else break;
        }
        groups.push({ s: s, e: i, text: w.slice(s, i) });
      } else i++;
    }
    if (!groups.length) return [{ on: w, vo: '', co: '' }];

    /* silent final e — makes the syllable before it long */
    var magic = false;
    if (groups.length > 1) {
      var last = groups[groups.length - 1];
      if (last.text === 'e' && last.e === n && last.s > 0) {
        groups.pop();
        magic = true;
      }
    }

    var syl = [];
    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      var prevEnd = g === 0 ? 0 : groups[g - 1].e;
      var cluster = w.slice(prevEnd, grp.s);
      var on = '', co = '';
      var nextStart = g + 1 < groups.length ? groups[g + 1].s : n;

      if (cluster.length === 0) { on = g === 0 ? '' : 'y'; }
      else if (cluster.length === 1) on = cluster;
      else {
        var dig = cluster.slice(-2);
        if (DIGRAPH[dig] && cluster.length === 2) on = dig;
        else if (DIGRAPH[cluster]) on = cluster;
        else { co = cluster[0]; on = cluster.slice(1); }
      }

      /* coda from the gap after this nucleus */
      var gap = w.slice(grp.e, nextStart);
      if (g === groups.length - 1) gap = w.slice(grp.e);
      if (gap) {
        if (gap.slice(0, 2) === 'ng') co = 'ng';
        else if (gap.length > 1 && DIGRAPH[gap.slice(0, 2)] && 'sh ch th'.indexOf(gap.slice(0, 2)) !== -1) co = 'k';
        else co = gap[0];
      }

      var vt = VOWELS[grp.text] || VOWELS[grp.text[0]] || 'a';
      if (magic && g === groups.length - 1 && LONG[vt]) vt = LONG[vt];
      /* a lone i in an open middle syllable usually sounds like "eye" */
      if (!co && grp.text === 'i' && g > 0 && groups.length > 1 && !magic) vt = 'i';

      syl.push({ on: ONSETS[on] != null ? ONSETS[on] : on, vo: vt, co: CODAS[co] != null ? CODAS[co] : co });
    }
    return syl;
  }

  /* names English spells too oddly to guess */
  var DICT = {
    michael: [['m', 'ai', ''], ['k', 'e', 'l']],
    emily: [['', 'e', ''], ['m', 'i', ''], ['l', 'i', '']],
    james: [['j', 'ei', 'm'], ['s', '', '']],
    olivia: [['', 'o', ''], ['l', 'i', ''], ['v', 'i', ''], ['', 'a', '']],
    sofia: [['s', 'o', ''], ['f', 'i', ''], ['', 'a', '']],
    liam: [['l', 'i', ''], ['', 'a', 'm']],
    noah: [['n', 'o', ''], ['', 'a', '']],
    emma: [['', 'e', 'm'], ['', 'a', '']],
    david: [['d', 'ei', ''], ['v', 'i', 'd']],
    sarah: [['s', 'e', ''], ['r', 'a', '']],
    jessica: [['j', 'e', ''], ['s', 'i', ''], ['k', 'a', '']],
    daniel: [['d', 'e', ''], ['n', 'i', ''], ['', 'eo', 'l']],
    sophie: [['s', 'o', ''], ['f', 'i', '']],
    chloe: [['k', 'l', 'o'], ['', 'i', '']],
    zoe: [['z', 'o', '']],
    leo: [['l', 'i', ''], ['', 'o', '']],
    mia: [['m', 'i', ''], ['', 'a', '']],
    ava: [['', 'ei', ''], ['v', 'a', '']],
    lucas: [['l', 'u', ''], ['k', 'a', 's']],
    ethan: [['', 'i', ''], ['s', 'a', 'n']],
    priya: [['p', 'u', ''], ['r', 'i', ''], ['', 'a', '']],
    ahmed: [['', 'a', 'h'], ['m', 'e', 'd']],
    yuna: [['y', 'u', ''], ['n', 'a', '']],
    jiwoo: [['j', 'i', ''], ['w', 'u', '']],
    minjun: [['m', 'i', 'n'], ['j', 'u', 'n']],
    haruto: [['h', 'a', ''], ['r', 'u', ''], ['t', 'o', '']],
    sakura: [['s', 'a', ''], ['k', 'u', ''], ['r', 'a', '']],
    diego: [['d', 'i', ''], ['', 'e', ''], ['g', 'o', '']],
    amara: [['', 'a', ''], ['m', 'a', ''], ['r', 'a', '']],
    nina: [['n', 'i', ''], ['n', 'a', '']],
    theo: [['t', 'i', ''], ['', 'o', '']],
    hana: [['h', 'a', ''], ['n', 'a', '']],
    kai: [['k', 'ai', '']],
    aiden: [['', 'ei', ''], ['d', 'e', 'n']],
    isabella: [['', 'i', ''], ['z', 'a', ''], ['b', 'e', ''], ['l', 'a', '']]
  };

  function syllablesAll(raw) {
    var c = clean(raw);
    if (!c) return [];
    var words = c.split(' ');
    var out = [];
    words.forEach(function (w, wi) {
      var syl;
      if (DICT[w]) syl = DICT[w].map(function (p) { return { on: p[0], vo: p[1], co: p[2] }; });
      else syl = splitWord(w);
      if (wi) out.push({ on: '', vo: '', co: '', gap: true });
      out.push.apply(out, syl);
    });
    return out;
  }

  /* ------------------------------------------------------ 3 · Hangul */
  var CHO = 'ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  var JUNG = ['ㅏ', 'ㅐ', 'ㅑ', 'ㅒ', 'ㅓ', 'ㅔ', 'ㅕ', 'ㅖ', 'ㅗ', 'ㅘ', 'ㅙ', 'ㅚ', 'ㅛ', 'ㅜ', 'ㅝ', 'ㅞ', 'ㅟ', 'ㅠ', 'ㅡ', 'ㅢ', 'ㅣ'];
  var JONG = ['', 'ㄱ', 'ㄲ', 'ㄳ', 'ㄴ', 'ㄵ', 'ㄶ', 'ㄷ', 'ㄹ', 'ㄺ', 'ㄻ', 'ㄼ', 'ㄽ', 'ㄾ', 'ㄿ', 'ㅀ', 'ㅁ', 'ㅂ', 'ㅄ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];

  var HANGUL_CHO = { b: 7, p: 17, m: 6, f: 17, v: 7, d: 3, t: 16, n: 2, l: 5, r: 5, g: 0, k: 15, h: 18, j: 12, ch: 14, s: 9, sh: 9, z: 12, th: 9, w: 11, y: 11, '': 11, kw: 15 };
  var HANGUL_JUNG = { a: 0, ae: 1, ya: 2, yae: 3, eo: 4, e: 5, yeo: 6, ye: 7, o: 8, wa: 9, wae: 10, oe: 11, yo: 12, u: 13, wo: 14, we: 15, wi: 16, yu: 17, eu: 18, ui: 19, i: 20 };
  var HANGUL_JONG = { n: 4, m: 16, ng: 21, l: 8, k: 1, t: 7, p: 17, s: 19, b: 17, d: 7, g: 1, r: 8, f: 17, v: 17, z: 7, ch: 22, ks: 1 };

  function hangul(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var vo = s.vo || 'eu';
      if (vo === 'e' && s.co === 'l' && (s.on === 'k' || s.on === 'g')) vo = 'eu';
      var diph = { ai: ['a', 'i'], ei: ['e', 'i'], oi: ['o', 'i'], au: ['a', 'u'], ou: ['o', 'u'], io: ['i', 'o'], ia: ['i', 'a'], iu: ['i', 'u'], ju: ['j', 'u'] }[vo];
      if (diph) {
        var c0 = HANGUL_CHO[s.on] != null ? HANGUL_CHO[s.on] : 11;
        out += String.fromCharCode(0xAC00 + (c0 * 21 + HANGUL_JUNG[diph[0]]) * 28);
        out += String.fromCharCode(0xAC00 + (11 * 21 + HANGUL_JUNG[diph[1]]) * 28);
      } else {
        var cho = HANGUL_CHO[s.on] != null ? HANGUL_CHO[s.on] : 11;
        var jung = HANGUL_JUNG[vo] != null ? HANGUL_JUNG[vo] : 18;
        var jong = HANGUL_JONG[s.co] || 0;
        out += String.fromCharCode(0xAC00 + (cho * 21 + jung) * 28 + jong);
      }
    });
    return out.trim();
  }

  /* ---------------------------------------------------- 4 · Katakana */
  var KANA = {
    '': ['ア', 'イ', 'ウ', 'エ', 'オ'], k: ['カ', 'キ', 'ク', 'ケ', 'コ'], g: ['ガ', 'ギ', 'グ', 'ゲ', 'ゴ'],
    s: ['サ', 'シ', 'ス', 'セ', 'ソ'], sh: ['シャ', 'シ', 'シュ', 'シェ', 'ショ'], z: ['ザ', 'ジ', 'ズ', 'ゼ', 'ゾ'],
    j: ['ジャ', 'ジ', 'ジュ', 'ジェ', 'ジョ'], t: ['タ', 'チ', 'ツ', 'テ', 'ト'], ch: ['チャ', 'チ', 'チュ', 'チェ', 'チョ'],
    n: ['ナ', 'ニ', 'ヌ', 'ネ', 'ノ'], h: ['ハ', 'ヒ', 'フ', 'ヘ', 'ホ'], f: ['ファ', 'フィ', 'フ', 'フェ', 'フォ'],
    b: ['バ', 'ビ', 'ブ', 'ベ', 'ボ'], p: ['パ', 'ピ', 'プ', 'ペ', 'ポ'], m: ['マ', 'ミ', 'ム', 'メ', 'モ'],
    y: ['ヤ', 'イ', 'ユ', 'イェ', 'ヨ'], r: ['ラ', 'リ', 'ル', 'レ', 'ロ'], l: ['ラ', 'リ', 'ル', 'レ', 'ロ'],
    w: ['ワ', 'ウィ', 'ウ', 'ウェ', 'ヲ'], v: ['ヴァ', 'ヴィ', 'ヴ', 'ヴェ', 'ヴォ'], th: ['サ', 'シ', 'ス', 'セ', 'ソ'],
     kw: ['クヮ', 'クィ', 'ク', 'クェ', 'クォ']
  };
  var KANA_V = { a: 0, i: 1, u: 2, e: 3, o: 4, ya: 0, yu: 2, yo: 4, ye: 3, yeo: 4, yi: 1, yae: 3, wa: 0, we: 3, wi: 1, wo: 4, wu: 2 };
  var KANA_CODA = { n: 'ン', m: 'ム', ng: 'ン', l: 'ル', k: 'ク', t: 'ト', p: 'プ', s: 'ス', b: 'ブ', d: 'ド', g: 'グ', f: 'フ', v: 'ヴ', r: 'ル', z: 'ズ', ks: 'クス' };

  function katakana(syl) {
    var out = '', pending = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var vo = s.vo || 'u';
      var on = s.on ? (KANA[s.on] || KANA[''])
        : (/^y/.test(vo) ? KANA.y : (/^w/.test(vo) ? KANA.w : KANA['']));
      var diph = { ai: ['a', 'イ'], ei: ['e', 'イ'], oi: ['o', 'イ'], au: ['a', 'ウ'], ou: ['o', 'ウ'], io: ['i', 'オ'], ia: ['i', 'ア'], iu: ['i', 'ウ'] }[vo];
      if (diph) { out += on[KANA_V[diph[0]] != null ? KANA_V[diph[0]] : 0] + diph[1]; }
      else {
        var idx = KANA_V[vo] != null ? KANA_V[vo] : 2;
        out += on[idx];
      }
      if (s.co && KANA_CODA[s.co]) out += KANA_CODA[s.co];
    });
    return out.trim();
  }

  /* ------------------------------------------------- 5 · Chinese */
  var CH = {
    a: '阿', ai: '艾', an: '安', ang: '昂', ao: '奥', e: '埃', ei: '艾', en: '恩', eng: '恩', er: '尔', i: '伊', in: '因', ing: '英', o: '奥', ou: '欧', ong: '翁', u: '乌', un: '温',
    ba: '巴', bai: '拜', ban: '班', bang: '邦', bao: '鲍', bei: '贝', ben: '本', bi: '比', bian: '比安', bo: '博', bu: '布',
    pa: '帕', pai: '派', pan: '潘', pei: '佩', pi: '皮', po: '波', pu: '普',
    ma: '玛', mai: '迈', man: '曼', mao: '毛', mei: '梅', men: '门', mi: '米', mo: '莫', mu: '穆',
    fa: '法', fei: '费', fen: '芬', fi: '菲', fo: '福', fu: '弗',
    da: '达', dai: '戴', dan: '丹', de: '德', di: '迪', ding: '丁', do: '多', du: '杜', dun: '敦',
    ta: '塔', tai: '泰', tan: '坦', te: '特', ti: '蒂', ting: '婷', to: '托', tu: '图',
    na: '娜', nai: '奈', nan: '南', ne: '内', ni: '尼', ning: '宁', no: '诺', nu: '努',
    la: '拉', lai: '莱', lan: '兰', le: '勒', lei: '雷', li: '莉', lin: '林', lo: '洛', lu: '露', lun: '伦',
    ga: '加', ge: '格', gi: '吉', go: '戈', gu: '古',
    ka: '卡', ke: '克', ki: '基', ko: '科', ku: '库',
    ha: '哈', he: '赫', hi: '希', ho: '霍', hu: '胡',
    ja: '贾', je: '杰', ji: '吉', jo: '乔', ju: '朱',
    cha: '查', che: '切', chi: '奇', cho: '乔', chu: '楚',
    sa: '萨', se: '塞', si: '西', so: '索', su: '苏',
    sha: '沙', she: '谢', shi: '希', shu: '舒',
    za: '扎', ze: '泽', zi: '兹', zo: '佐', zu: '祖',
    ra: '拉', re: '雷', ri: '里', ro: '罗', ru: '鲁',
    ya: '亚', ye: '耶', yi: '伊', yo: '约', yu: '尤',
    wa: '瓦', wei: '维', wo: '沃', wu: '武',
    na_: '纳', va: '瓦', ve: '维', vi: '维', vo: '沃',
    ya: '亚', yo: '约', you: '尤', ye: '耶', wa: '瓦', wei: '维', wo: '沃', wu: '武'
  };
  var CH_ON = { b: 'b', p: 'p', m: 'm', f: 'f', v: 'w', d: 'd', t: 't', n: 'n', l: 'l', g: 'g', k: 'k', h: 'h', j: 'z', ch: 'q', s: 's', sh: 'x', z: 'z', r: 'l', y: 'y', w: 'w', th: 's', '': '', kw: 'k' };
  var CH_VO = { a: 'a', e: 'e', i: 'i', o: 'o', u: 'u', ai: 'ai', ei: 'ei', au: 'ao', ou: 'ou', oi: 'ei', io: 'o', ia: 'ia', iu: 'iu',
    ya: 'ya', yeo: 'yo', yo: 'yo', yu: 'you', ye: 'ye', wa: 'wa', we: 'wei', wi: 'wei', wo: 'wo', wu: 'wu' };
  var CH_CO = { n: 'n', m: 'm', ng: 'ng', l: 'r', k: 'k', t: 't', p: 'p', s: 's', b: 'b', d: 'd', g: 'k', r: 'r', f: 'f', z: 's', ch: 'q', ks: 'k' };

  function chinese(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var key = (CH_ON[s.on] != null ? CH_ON[s.on] : '') + (CH_VO[s.vo] || 'a');
      if (s.vo === 'yeo' && s.co === 'ng') { out += '荣'; return; }
      var ch = CH[key];
      if (!ch) ch = CH[(CH_ON[s.on] || '') + 'a'] || '阿';
      out += ch;
      var ck = CH_CO[s.co];
      if (s.co && ck) {
        var t = CH[ck] || CH[ck + 'i'];
        /* the coda is usually folded into the syllable in Chinese */
        if (ck === 'n' && CH[key + 'n']) { out = out.slice(0, -1) + CH[key + 'n']; }
        else if (ck === 'ng' && CH[key + 'ng']) { out = out.slice(0, -1) + CH[key + 'ng']; }
        else if (ck === 'r') out += '尔';
      }
    });
    return out.trim();
  }

  /* ----------------------------------------------- 6 · Vietnamese */
  var VI_ON = { b: 'b', p: 'ph', m: 'm', f: 'ph', v: 'v', d: 'đ', t: 't', n: 'n', l: 'l', r: 'r', g: 'g', k: 'c', h: 'h', j: 'gi', ch: 'ch', s: 'x', sh: 's', z: 'd', w: 'v', y: 'y', th: 'th', '': '', kw: 'qu' };
  var VI_VO = { a: 'a', e: 'ê', i: 'i', o: 'ô', u: 'u', ai: 'ai', ei: 'ây', au: 'ao', ou: 'âu', oi: 'ôi', io: 'iô', ia: 'ia', iu: 'iu',
    ya: 'ya', yeo: 'ương', yo: 'yô', yu: 'yu', ye: 'yê', wa: 'oa', we: 'uê', wi: 'uy', wo: 'ô', wu: 'u' };
  var VI_CO = { n: 'n', m: 'm', ng: 'ng', l: 'l', k: 'c', t: 't', p: 'p', s: 't', b: 'p', d: 't', g: 'c', r: 'r', f: 'p', v: 'p', z: 't', ch: 'ch', ks: 'c' };

  function vietnamese(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var viCo = s.vo === 'yeo' ? '' : (VI_CO[s.co] || '');
      var viOn = (VI_ON[s.on] != null ? VI_ON[s.on] : s.on);
      if (!viOn && /^y/.test(s.vo || '')) viOn = 'y';
      if (!viOn && /^w/.test(s.vo || '')) viOn = 'v';
      out += viOn + (VI_VO[s.vo] || 'a') + viCo;
    });
    return out.trim();
  }

  /* --------------------------------------------------- 7 · Arabic */
  var AR_ON = { b: 'ب', p: 'ب', m: 'م', f: 'ف', v: 'ف', d: 'د', t: 'ت', n: 'ن', l: 'ل', r: 'ر', g: 'غ', k: 'ك', h: 'ه', j: 'ج', ch: 'تش', s: 'س', sh: 'ش', z: 'ز', w: 'و', y: 'ي', th: 'ث', '': '', kw: 'كو' };
  var AR_VO = { a: 'ا', e: 'ي', i: 'ي', o: 'و', u: 'و', ai: 'اي', ei: 'ي', au: 'او', ou: 'و', oi: 'وي', io: 'يو', ia: 'يا', iu: 'يو',
    ya: 'يا', yeo: 'و', yo: 'يو', yu: 'يو', ye: 'يه', wa: 'وا', we: 'وي', wi: 'وي', wo: 'و', wu: 'و' };
  var AR_CO = { n: 'ن', m: 'م', ng: 'نج', l: 'ل', k: 'ك', t: 'ت', p: 'ب', s: 'س', b: 'ب', d: 'د', g: 'غ', r: 'ر', f: 'ف', v: 'ف', z: 'ز', ch: 'تش', ks: 'كس' };

  function arabic(syl) {
    var out = '';
    var first = true;
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var on = AR_ON[s.on] != null ? AR_ON[s.on] : s.on;
      var vo = AR_VO[s.vo] || 'ا';
      if (!on && /^y/.test(s.vo || '')) {
        out += 'ي' + vo;
      } else if (!on && /^w/.test(s.vo || '')) {
        out += 'و' + vo;
      } else if (!on && first) { /* initial vowel needs a seat */
        on = (s.vo === 'a' || s.vo === 'o' || s.vo === 'u') ? 'أ' : 'إ';
        out += on + (vo === 'ا' ? '' : vo);
      } else {
        out += on + vo;
      }
      if (s.co && AR_CO[s.co]) out += AR_CO[s.co];
      first = false;
    });
    return out.trim();
  }

  /* ----------------------------------------------------- 8 · Thai */
  var TH_ON = { b: 'บ', p: 'พ', m: 'ม', f: 'ฟ', v: 'ว', d: 'ด', t: 'ท', n: 'น', l: 'ล', r: 'ร', g: 'ก', k: 'ค', h: 'ฮ', j: 'จ', ch: 'ช', s: 'ส', sh: 'ช', z: 'ซ', w: 'ว', y: 'ย', th: 'ท', '': 'อ', kw: 'คว' };
  var TH_V = {
    a: { pre: '', post: 'า' }, e: { pre: 'เ', post: '' }, i: { pre: '', post: 'ิ' },
    o: { pre: 'โ', post: '' }, u: { pre: '', post: 'ุ' },
    ai: { pre: 'ไ', post: '' }, ei: { pre: 'เ', post: 'ย' }, oi: { pre: 'โ', post: 'ย' },
    au: { pre: 'เ', post: 'า' }, ou: { pre: 'โ', post: '' }, io: { pre: 'เ', post: 'ย' },
    ia: { pre: 'เ', post: 'ีย' }, iu: { pre: '', post: 'ิว' },
    ya: { pre: '', post: 'า' }, yeo: { pre: 'เ', post: 'อ' }, yo: { pre: '', post: 'อ' },
    yu: { pre: '', post: 'ู' }, ye: { pre: 'เ', post: '' },
    wa: { pre: '', post: 'า' }, we: { pre: 'เ', post: '' }, wi: { pre: '', post: 'ิ' }, wo: { pre: 'โ', post: '' }, wu: { pre: '', post: 'ู' }
  };
  var TH_CO = { n: 'น', m: 'ม', ng: 'ง', k: 'ก', t: 'ต', p: 'ป', s: 'ส', b: 'ป', d: 'ด', g: 'ก', l: 'ล', r: 'ร', f: 'ฟ', v: 'ว', z: 'ซ', ch: 'ช', ks: 'ก' };

  function thai(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var on = TH_ON[s.on] != null ? TH_ON[s.on] : 'อ';
      if (!s.on && /^y/.test(s.vo || '')) on = 'ย';
      if (!s.on && /^w/.test(s.vo || '')) on = 'ว';
      var v = TH_V[s.vo] || TH_V.a;
      out += v.pre + on + v.post + (s.co && TH_CO[s.co] ? TH_CO[s.co] : '');
    });
    return out.trim();
  }

  /* ------------------------------------------------- 9 · Devanagari */
  var HI_ON = { b: 'ब', p: 'प', m: 'म', f: 'फ', v: 'व', d: 'द', t: 'त', n: 'न', l: 'ल', r: 'र', g: 'ग', k: 'क', h: 'ह', j: 'ज', ch: 'च', s: 'स', sh: 'श', z: 'ज़', w: 'व', y: 'य', th: 'थ', '': '', kw: 'क्व' };
  var HI_V = { a: '', e: 'े', i: 'ि', o: 'ो', u: 'ु', ai: 'ै', ei: 'े', au: 'ौ', ou: 'ो', oi: 'ोइ', io: 'ियो', ia: 'िया', iu: 'ियु',
    ya: '्या', yeo: '्यो', yo: '्यो', yu: '्यु', ye: '्ये', wa: '्वा', we: '्वे', wi: '्वि', wo: '्वो', wu: '्वु' };
  var HI_ALONE = { a: 'अ', e: 'ए', i: 'इ', o: 'ओ', u: 'उ', ai: 'ऐ', ei: 'ए', au: 'औ', ou: 'ओ',
    ya: 'या', yeo: 'यो', yo: 'यो', yu: 'यु', ye: 'ये', wa: 'वा', we: 'वे', wi: 'वि', wo: 'वो', wu: 'वु' };
  var HI_CO = { n: 'न्', m: 'म्', ng: 'ंग', l: 'ल्', k: 'क्', t: 'त्', p: 'प्', s: 'स्', b: 'ब्', d: 'द्', g: 'ग्', r: 'र्', f: 'फ्', v: 'व्', z: 'ज़्', ch: 'च्', ks: 'क्स्' };

  function hindi(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var on = HI_ON[s.on] != null ? HI_ON[s.on] : s.on;
      var vo = s.vo || 'a';
      if (!on) out += (HI_ALONE[vo] || 'अ') + (s.co && HI_CO[s.co] ? HI_CO[s.co] : '');
      else {
        var matra = HI_V[vo] != null ? HI_V[vo] : '';
        out += on + matra + (s.co && HI_CO[s.co] ? HI_CO[s.co] : '');
      }
    });
    return out.trim();
  }

  /* ------------------------------------------------- 10 · Cyrillic */
  var RU_ON = { b: 'б', p: 'п', m: 'м', f: 'ф', v: 'в', d: 'д', t: 'т', n: 'н', l: 'л', r: 'р', g: 'г', k: 'к', h: 'х', j: 'дж', ch: 'ч', s: 'с', sh: 'ш', z: 'з', w: 'в', y: 'й', th: 'т', '': '', kw: 'кв' };
  var RU_V = { a: 'а', e: 'е', i: 'и', o: 'о', u: 'у', ai: 'ай', ei: 'ей', au: 'ау', ou: 'оу', oi: 'ой', io: 'ио', ia: 'иа', iu: 'иу',
    ya: 'я', yeo: 'о', yo: 'ё', yu: 'ю', ye: 'е', wa: 'а', we: 'е', wi: 'и', wo: 'о', wu: 'у' };
  var RU_CO = { n: 'н', m: 'м', ng: 'нг', l: 'ль', k: 'к', t: 'т', p: 'п', s: 'с', b: 'б', d: 'д', g: 'г', r: 'р', f: 'ф', v: 'в', z: 'з', ch: 'ч', ks: 'кс' };

  function russian(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var ruOn = (RU_ON[s.on] != null ? RU_ON[s.on] : s.on);
      if (!ruOn && /^y/.test(s.vo || '')) ruOn = 'й';
      if (!ruOn && /^w/.test(s.vo || '')) ruOn = 'в';
      out += ruOn + (RU_V[s.vo] || 'а') + (RU_CO[s.co] || '');
    });
    return out.trim();
  }

  /* --------------------------------------------------- 11 · French */
  var FR_ON = { b: 'b', p: 'p', m: 'm', f: 'f', v: 'v', d: 'd', t: 't', n: 'n', l: 'l', r: 'r', g: 'gu', k: 'k', h: 'h', j: 'dj', ch: 'tch', s: 's', sh: 'ch', z: 'z', w: 'ou', y: 'y', th: 't', '': '', kw: 'qu' };
  var FR_V = { a: 'a', e: 'é', i: 'i', o: 'o', u: 'ou', ai: 'aï', ei: 'é', au: 'aou', ou: 'ou', oi: 'oi', io: 'io', ia: 'ia', iu: 'iou',
    ya: 'ya', yeo: 'o', yo: 'yo', yu: 'you', ye: 'yé', wa: 'oua', we: 'oué', wi: 'oui', wo: 'ouo', wu: 'ou' };
  var FR_CO = { n: 'n', m: 'm', ng: 'ng', l: 'l', k: 'k', t: 't', p: 'p', s: 's', b: 'b', d: 'd', g: 'g', r: 'r', f: 'f', v: 'v', z: 'z', ch: 'tch', ks: 'x' };

  function french(syl) {
    var out = '';
    syl.forEach(function (s) {
      if (s.gap) { out += ' '; return; }
      var frOn = (FR_ON[s.on] != null ? FR_ON[s.on] : s.on);
      if (!frOn && /^y/.test(s.vo || '')) frOn = 'y';
      if (!frOn && /^w/.test(s.vo || '')) frOn = 'ou';
      out += frOn + (FR_V[s.vo] || 'a') + (FR_CO[s.co] || '');
    });
    return out.trim();
  }

  /* ---------------------------------------------------------- scripts */
  var SCRIPTS = [
    { id: 'ko', label: { en: 'Korean', ko: '한국어' }, native: '한국어', rtl: false, font: '"Noto Sans KR","Pretendard",sans-serif', fn: hangul },
    { id: 'ja', label: { en: 'Japanese', ko: '일본어' }, native: '日本語', rtl: false, font: '"Noto Sans JP","Yu Gothic",sans-serif', fn: katakana },
    { id: 'zh', label: { en: 'Chinese', ko: '중국어' }, native: '中文', rtl: false, font: '"Noto Sans SC","Microsoft YaHei",sans-serif', fn: chinese },
    { id: 'vi', label: { en: 'Vietnamese', ko: '베트남어' }, native: 'Tiếng Việt', rtl: false, font: '"Plus Jakarta Sans",sans-serif', fn: vietnamese },
    { id: 'ar', label: { en: 'Arabic', ko: '아랍어' }, native: 'العربية', rtl: true, font: '"Noto Sans Arabic",serif', fn: arabic },
    { id: 'th', label: { en: 'Thai', ko: '태국어' }, native: 'ไทย', rtl: false, font: '"Noto Sans Thai",sans-serif', fn: thai },
    { id: 'hi', label: { en: 'Hindi', ko: '힌디어' }, native: 'हिन्दी', rtl: false, font: '"Noto Sans Devanagari",sans-serif', fn: hindi },
    { id: 'ru', label: { en: 'Russian', ko: '러시아어' }, native: 'Русский', rtl: false, font: '"Plus Jakarta Sans",sans-serif', fn: russian },
    { id: 'fr', label: { en: 'French', ko: '프랑스어' }, native: 'Français', rtl: false, font: '"Plus Jakarta Sans",sans-serif', fn: french }
  ];

  /* y/w glides: "yeo" is one vowel in Korean, Japanese and Hindi */
  function canon(syl) {
    return syl.map(function (s) {
      if (s.gap) return s;
      var on = s.on, vo = s.vo || '';
      if (on === 'y') {
        var ym = { a: 'ya', e: 'ye', i: 'i', o: 'yo', u: 'yu', eo: 'yeo', eu: 'yu', ae: 'yae', ai: 'yai', ei: 'yei' };
        if (ym[vo]) return { on: '', vo: ym[vo], co: s.co };
      }
      if (on === 'w') {
        var wm = { a: 'wa', e: 'we', i: 'wi', o: 'wo', u: 'u', eo: 'wo', ai: 'wai' };
        if (wm[vo]) return { on: '', vo: wm[vo], co: s.co };
      }
      return s;
    });
  }

  function romanise(syl) {
    return syl.filter(function (s) { return !s.gap; }).map(function (s) {
      return (s.on || '') + (s.vo || '') + (s.co || '');
    }).join('-');
  }

  function translate(raw) {
    var syl = canon(syllablesAll(raw));
    if (!syl.length) return null;
    return {
      name: String(raw || '').trim(),
      roman: romanise(syl),
      list: SCRIPTS.map(function (s) { return { id: s.id, label: s.label, native: s.native, rtl: s.rtl, font: s.font, text: s.fn(syl) }; })
    };
  }

  window.WPNames = {
    translate: translate,
    scripts: SCRIPTS,
    syllables: syllablesAll,
    romanise: romanise
  };
})();
