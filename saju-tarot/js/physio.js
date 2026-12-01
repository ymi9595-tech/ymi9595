/* ==========================================================================
   단비 사주·타로 — 손금(9선)·관상(7항목)·귀상·족상 (도해 선택 + 브라우저 사진 분석)
   사진은 서버로 전송되지 않습니다. FileReader + Canvas로만 처리합니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var GOLD = '#D4AF37', IVORY = '#F5EEDC', HI = '#FFE9A8';

  /* ---------- SVG 도해 ---------- */
  function wrap(inner, label) {
    return '<svg viewBox="0 0 100 100" class="ph-svg" role="img" aria-label="' + (label || '') + '">' +
      '<g fill="none" stroke="' + GOLD + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + inner + '</g></svg>';
  }

  var PALM = '<path d="M32 84 C26 70 26 56 28 44 C29 38 33 36 35 42 L37 54 L38 34 C38 27 44 26 45 33 L47 52 L49 28 C49 21 55 21 56 28 L57 52 L60 33 C60 26 66 27 66 34 L65 58 C66 72 60 84 50 86 Z" stroke-opacity=".3" stroke-width="1.2"/>';

  /* 손금선 도해 — 강조선은 밝은 금색 */
  var LINES = {
    life: {
      long: '<path d="M38 40 C34 54 36 70 46 82" stroke-width="2.6"/>',
      double: '<path d="M38 40 C34 54 36 70 46 82" stroke-width="2.6"/><path d="M31 44 C27 58 30 72 40 82" stroke-width="1.4" stroke-opacity=".8"/>',
      short: '<path d="M38 42 C35 54 39 64 44 70" stroke-width="2.6"/>',
      broken: '<path d="M38 40 C35 50 36 58 40 64" stroke-width="2.6"/><path d="M42 70 C45 76 48 80 52 82" stroke-width="2.6"/>'
    },
    head: {
      long: '<path d="M28 50 C48 48 64 52 70 60" stroke-width="2.6"/>',
      straight: '<path d="M28 50 L62 48" stroke-width="2.6"/>',
      curved: '<path d="M28 50 C40 48 52 50 60 56" stroke-width="2.6"/>',
      down: '<path d="M28 50 C40 48 52 56 58 66" stroke-width="2.6"/>'
    },
    heart: {
      long: '<path d="M28 44 C40 40 52 36 64 32" stroke-width="2.6"/>',
      high: '<path d="M30 44 C40 36 50 28 58 24" stroke-width="2.6"/>',
      short: '<path d="M46 46 L62 40" stroke-width="2.6"/>',
      wavy: '<path d="M28 44 C36 40 40 46 46 42 C52 38 56 44 62 38" stroke-width="2.6"/>'
    },
    fate: {
      clear: '<path d="M50 82 C50 72 48 62 50 52" stroke-width="2.6"/>',
      double: '<path d="M50 82 C50 72 48 62 50 52" stroke-width="2.6"/><path d="M55 80 C54 70 53 62 54 54" stroke-width="1.4" stroke-opacity=".85"/>',
      faint: '<path d="M50 80 C50 72 48 64 50 56" stroke-width="1.2" stroke-dasharray="3 3"/>',
      broken: '<path d="M50 82 C50 74 49 68 49 62" stroke-width="2.4"/><path d="M51 56 C51 54 51 53 51 52" stroke-width="2.4"/>'
    },
    sun: {
      clear: '<path d="M58 74 L58 48" stroke-width="2.6"/>',
      branch: '<path d="M58 74 L58 52" stroke-width="2.6"/><path d="M58 60 L52 54" stroke-width="1.6"/><path d="M58 66 L64 60" stroke-width="1.6"/>',
      wavy: '<path d="M58 74 C55 66 61 58 58 48" stroke-width="2.6"/>',
      faint: '<path d="M58 72 L58 54" stroke-width="1.2" stroke-dasharray="3 3"/>'
    },
    money: {
      clear: '<path d="M64 76 C63 68 62 58 62 50" stroke-width="2.6"/>',
      forked: '<path d="M64 76 C63 68 62 58 62 50" stroke-width="2.4"/><path d="M64 76 C60 72 57 70 55 68" stroke-width="1.8"/>',
      chained: '<path d="M64 76 C63 68 62 58 62 50" stroke-width="1.8" stroke-dasharray="2 2.2"/>',
      none: '<circle cx="64" cy="70" r="1.5"/><circle cx="63" cy="64" r="1.5"/><circle cx="63" cy="58" r="1.5"/><circle cx="62" cy="52" r="1.5"/>'
    },
    marriage: {
      one: '<path d="M58 34 L68 33" stroke-width="2.6"/>',
      up: '<path d="M58 38 C62 36 65 33 68 30" stroke-width="2.6"/>',
      two: '<path d="M58 32 L68 31" stroke-width="2.4"/><path d="M58 37 L68 36" stroke-width="2.4"/>',
      faint: '<path d="M60 34 L66 33.5" stroke-width="1.2" stroke-dasharray="2 2"/>'
    },
    health: {
      straight: '<path d="M52 82 C56 70 60 60 64 52" stroke-width="2.6"/>',
      curved: '<path d="M52 82 C60 72 58 60 64 52" stroke-width="2.6"/>',
      broken: '<path d="M52 80 C56 70 58 64 59 60" stroke-width="2.4"/><path d="M62 56 C63 54 63 53 64 52" stroke-width="2.4"/>',
      none: '<circle cx="57" cy="68" r="1.4"/><circle cx="60" cy="60" r="1.4"/><circle cx="62" cy="55" r="1.4"/>'
    }
  };

  var SHAPES = {
    square: '<rect x="31" y="45" width="33" height="33" rx="5" stroke-width="1.6"/><rect x="35" y="50" width="25" height="23" rx="3" stroke-opacity=".35"/>',
    wide: '<ellipse cx="36" cy="67" rx="9" ry="13" stroke-width="1.8"/><ellipse cx="36" cy="67" rx="5" ry="8" stroke-opacity=".45"/>',
    long: '<path d="M50 30 L50 84" stroke-width="1.4" stroke-dasharray="3 3"/><path d="M43 46 L43 82" stroke-opacity=".5"/><path d="M57 46 L57 82" stroke-opacity=".5"/>',
    moon: '<ellipse cx="60" cy="68" rx="8" ry="11" stroke-width="1.8"/><path d="M56 73 C58 66 62 66 64 73" stroke-opacity=".55"/>'
  };

  function palmLine(lineKey, variant) {
    var p = LINES[lineKey] && LINES[lineKey][variant];
    return wrap(PALM + '<g stroke="' + HI + '" stroke-linecap="round" stroke-linejoin="round">' + (p || '') + '</g>', lineKey + ' ' + variant);
  }

  function palmShape(variant) {
    return wrap(PALM + '<g stroke="' + HI + '" stroke-linecap="round" stroke-linejoin="round">' + (SHAPES[variant] || '') + '</g>', 'palm shape ' + variant);
  }

  var FACES = {
    round: '<path d="M50 20 C70 20 80 34 80 50 C80 70 68 84 50 84 C32 84 20 70 20 50 C20 34 30 20 50 20 Z"/><path d="M40 44 L44 44 M56 44 L60 44" stroke-opacity=".7"/><path d="M44 62 C48 66 52 66 56 62" stroke-opacity=".7"/>',
    egg: '<path d="M50 18 C68 18 78 34 78 52 C78 72 66 86 50 86 C34 86 22 72 22 52 C22 34 32 18 50 18 Z"/><path d="M40 44 L44 44 M56 44 L60 44" stroke-opacity=".7"/><path d="M44 62 C48 66 52 66 56 62" stroke-opacity=".7"/>',
    square: '<path d="M28 24 L72 24 C78 24 80 30 80 36 L80 60 C80 76 66 86 50 86 C34 86 20 76 20 60 L20 36 C20 30 22 24 28 24 Z"/><path d="M40 44 L44 44 M56 44 L60 44" stroke-opacity=".7"/><path d="M42 64 L58 64" stroke-opacity=".7"/>',
    long: '<path d="M50 14 C66 14 76 30 76 50 C76 72 66 90 50 90 C34 90 24 72 24 50 C24 30 34 14 50 14 Z"/><path d="M40 42 L44 42 M56 42 L60 42" stroke-opacity=".7"/><path d="M45 64 C48 67 52 67 55 64" stroke-opacity=".7"/>',
    inverted: '<path d="M50 18 C72 18 84 32 84 46 C84 56 64 88 50 88 C36 88 16 56 16 46 C16 32 28 18 50 18 Z"/><path d="M40 44 L44 44 M56 44 L60 44" stroke-opacity=".7"/><path d="M45 62 C48 65 52 65 55 62" stroke-opacity=".7"/>'
  };

  var EARS = {
    big: '<path d="M42 18 C68 18 78 36 76 56 C74 78 58 88 46 86 C36 84 30 74 32 62 C33 54 38 50 44 52 C50 54 50 62 46 66" stroke-width="2"/><path d="M46 30 C58 32 62 44 58 54" stroke-opacity=".6"/>',
    standard: '<path d="M46 22 C66 22 74 38 72 54 C70 72 58 82 48 80 C40 78 36 70 38 61 C39 54 44 51 48 53 C52 55 52 61 49 64" stroke-width="2"/><path d="M50 34 C58 36 61 45 58 53" stroke-opacity=".6"/>',
    small: '<path d="M52 30 C64 30 68 40 66 50 C64 60 58 66 52 64 C47 62 46 56 48 52 C50 49 54 49 55 52" stroke-width="2"/><path d="M54 38 C59 39 60 45 58 50" stroke-opacity=".6"/>',
    donkey: '<path d="M34 34 C50 26 66 28 70 44 C74 60 68 74 56 78 C48 80 42 76 44 70 C46 65 52 64 56 67" stroke-width="2"/><path d="M34 34 L28 26" stroke-opacity=".8"/>',
    thick: '<path d="M46 22 C68 22 76 40 74 56 C72 74 60 84 50 82 C42 80 38 72 40 64 C42 57 48 54 52 57 C55 60 54 65 51 68" stroke-width="2"/><path d="M50 68 C56 66 62 70 60 76 C58 82 48 82 46 76 C45 72 47 69 50 68 Z" stroke-width="2"/>',
    thin: '<path d="M48 22 C68 22 76 40 74 56 C72 72 60 80 50 78 C44 77 42 72 44 68" stroke-width="2"/><path d="M50 70 L62 70" stroke-opacity=".7"/>',
    none: '<path d="M48 24 C68 24 74 42 72 56 C70 70 60 78 52 76 C46 75 45 70 47 66" stroke-width="2"/><path d="M52 70 C56 70 58 73 57 76" stroke-width="1.4" stroke-opacity=".7"/>',
    long: '<path d="M46 22 C68 22 76 40 74 56 C72 74 60 86 50 84 C42 82 38 74 40 66" stroke-width="2"/><path d="M44 76 C44 84 52 88 58 84 C62 81 60 76 54 76" stroke-width="2"/>'
  };

  var FEET = {
    egypt: '<path d="M50 20 C58 20 64 26 64 36 L64 60 C64 78 60 88 50 88 C40 88 36 78 36 60 L36 40 C36 28 42 20 50 20 Z"/><path d="M38 30 L38 22 M44 24 L44 18 M50 22 L50 16 M56 24 L56 20 M62 28 L62 24" stroke-width="1.4"/>',
    greek: '<path d="M50 24 C58 24 64 30 64 40 L64 62 C64 80 60 88 50 88 C40 88 36 80 36 62 L36 42 C36 30 42 24 50 24 Z"/><path d="M38 28 L38 34 M44 22 L44 16 M50 24 L50 18 M56 26 L56 22 M62 30 L62 26" stroke-width="1.4"/>',
    roman: '<path d="M50 26 C58 26 64 32 64 42 L64 64 C64 80 60 88 50 88 C40 88 36 80 36 64 L36 44 C36 32 42 26 50 26 Z"/><path d="M38 30 L38 22 M44 28 L44 20 M50 26 L50 18 M56 28 L56 20 M62 30 L62 22" stroke-width="1.4"/>',
    wide: '<path d="M50 24 C62 24 72 32 72 44 L72 66 C72 82 62 88 50 88 C38 88 28 82 28 66 L28 44 C28 32 38 24 50 24 Z"/><path d="M34 30 L34 24 M40 26 L40 20 M46 24 L46 18 M52 24 L52 18 M58 26 L58 20" stroke-width="1.4"/>',
    narrow: '<path d="M50 22 C56 22 60 28 60 38 L60 62 C60 80 56 90 50 90 C44 90 40 80 40 62 L40 40 C40 28 44 22 50 22 Z"/><path d="M42 28 L42 22 M47 24 L47 18 M52 24 L52 18 M57 26 L57 22" stroke-width="1.4"/>',
    archHigh: '<path d="M46 20 C56 20 62 28 62 40 L62 62 C62 80 56 90 50 90 C44 90 38 80 38 62 L38 40 C38 28 44 20 46 20 Z"/><path d="M40 78 C46 66 54 66 60 78" stroke-width="2"/>',
    archMid: '<path d="M46 20 C56 20 62 28 62 40 L62 62 C62 80 56 90 50 90 C44 90 38 80 38 62 L38 40 C38 28 44 20 46 20 Z"/><path d="M40 80 C46 72 54 72 60 80" stroke-width="1.4" stroke-opacity=".7"/>',
    archFlat: '<path d="M46 20 C56 20 62 28 62 40 L62 62 C62 80 56 90 50 90 C44 90 38 80 38 62 L38 40 C38 28 44 20 46 20 Z"/><path d="M38 82 L62 82" stroke-width="1.4"/>'
  };

  /* ---------- 부위별 데이터 ---------- */

  /* 손금 9선의 세기(0~2). 종합 보고서 계산에 씁니다. */
  var TONE = {
    life: { long: 2, double: 2, short: 1, broken: 0 },
    head: { straight: 2, long: 2, curved: 1, down: 1 },
    heart: { long: 2, high: 2, short: 1, wavy: 1 },
    fate: { clear: 2, double: 2, faint: 1, broken: 0 },
    sun: { clear: 2, branch: 2, wavy: 1, faint: 0 },
    money: { clear: 2, forked: 2, chained: 1, none: 0 },
    marriage: { one: 2, up: 2, two: 1, faint: 0 },
    health: { straight: 2, curved: 1, broken: 0, none: 2 },
    shape: { square: 2, wide: 2, long: 1, moon: 1 }
  };

  var hand = {
    key: 'hand', icon: '🖐️', title: '손금',
    sub: '생명·두뇌·감정·운명·태양·재물·결혼·건강·손바닥 형태 (9가지)',
    intro: '손바닥을 펴고 사진 한 장을 올리면 9가지 선을 한 번에 판정합니다. 손금이 잘 보이지 않으면 아래 그림에서 내 모양을 직접 고르세요.',
    sides: [
      { id: 'left', label: '왼손', sub: '타고난 기질 · 초년운' },
      { id: 'right', label: '오른손', sub: '지금의 나 · 후천운' }
    ],
    traits: [
      { key: 'life', name: '생명선', hint: '엄지와 검지 사이에서 손목으로 내려가는 선 (체력·건강·인생 전환점)',
        options: [
          { id: 'long', label: '길고 선명함', svg: palmLine('life', 'long'),
            read: '체력과 생명력이 좋은 편입니다. 오래 버티는 힘이 있어 늦게 시작한 일도 결국 해냅니다. 인생의 큰 전환점이 와도 몸이 버텨 주니, 미뤄 둔 도전이 있다면 지금이 적기입니다. 다만 잘 버티는 만큼 무리해도 모르니 정기 검진은 챙기세요.' },
          { id: 'double', label: '이중선(보호선)', svg: palmLine('life', 'double'),
            read: '위기마다 도와주는 사람이 나타나는 이중 생명선입니다. 큰 전환점에서 혼자 해결하려 하지 말고 손을 내밀면 일이 풀립니다. 가족·친구의 조언을 가볍게 넘기지 마세요. 보호선이 있는 사람은 쉬어 가는 시기에도 체력이 급격히 꺾이지 않습니다.' },
          { id: 'short', label: '짧고 힘있음', svg: palmLine('life', 'short'),
            read: '에너지를 아껴 쓰는 효율형입니다. 길게 늘어놓기보다 짧고 강하게 몰아붙일 때 성과가 납니다. 인생의 전환점은 대개 한 번에 크게 오니, 평소 체력을 60% 정도로 아껴 두고 결정적인 때 쓰세요.' },
          { id: 'broken', label: '중간에 끊김', svg: palmLine('life', 'broken'),
            read: '체력의 기복이 있는 손금입니다. 큰일을 앞두고 몸이 먼저 신호를 보내니, 무리한 일정은 나눠 잡으세요. 이직·이사 같은 전환점이 체력 관리와 함께 옵니다. 끊긴 자리에서 한 번 쉬어 가면 다음 구간이 오히려 길게 열립니다.' }
        ] },
      { key: 'head', name: '두뇌선', hint: '엄지와 검지 사이에서 손바닥을 가로지르는 선 (사고방식·적성·판단력)',
        options: [
          { id: 'long', label: '길고 손날까지', svg: palmLine('head', 'long'),
            read: '생각이 깊고 분석적인 두뇌선입니다. 한 분야를 파고드는 힘이 있어 전문직·기획에 어울립니다. 머릿속에서 끝내지 말고 글로 꺼내면 성과가 됩니다. 손날까지 길게 뻗은 선은 상상력과 현실 감각이 함께 있다는 뜻입니다.' },
          { id: 'straight', label: '곧게 뻗음', svg: palmLine('head', 'straight'),
            read: '논리와 현실 감각이 강한 사고형입니다. 숫자와 조건이 분명할 때 판단이 빠르고, 협상·계약·정산에서 실수가 적습니다. 다만 사람의 감정을 계산으로 넘기지 않도록 주의하세요.' },
          { id: 'curved', label: '완만한 곡선', svg: palmLine('head', 'curved'),
            read: '이성과 감성이 균형을 이룬 두뇌선입니다. 상황을 읽고 적당히 맞추는 능력이 좋아 어떤 조직에서도 살아남습니다. 결정을 내릴 때 남의 입장을 한 번 더 생각하는 사람입니다.' },
          { id: 'down', label: '아래로 휘어짐', svg: palmLine('head', 'down'),
            read: '상상력과 감수성이 뛰어난 창작형입니다. 기획·글·디자인에서 남다른 결과가 나옵니다. 생각이 많아 결정이 늦어지는 습관만 잡으면 좋습니다. 아래로 휜 선은 직관이 강하다는 뜻이라, 남들이 놓친 것을 먼저 봅니다.' }
        ] },
      { key: 'heart', name: '감정선', hint: '새끼손가락 아래에서 검지 쪽으로 가는 선 (연애·인간관계·감정 표현)',
        options: [
          { id: 'long', label: '길고 위로 휨', svg: palmLine('heart', 'long'),
            read: '감정 표현이 풍부하고 사람을 깊이 사랑하는 감정선입니다. 좋아하는 마음이 쉽게 드러나 인연이 많습니다. 상처를 오래 담아 두지만 않으면 관계운이 좋습니다.' },
          { id: 'high', label: '검지 쪽으로 높이', svg: palmLine('heart', 'high'),
            read: '이상이 높고 진지한 사랑을 하는 감정선입니다. 아무나 마음을 주지 않지만 한 번 주면 깁니다. 검지 쪽으로 높이 올라간 선은 배우자 자리를 향한 선이라, 확실한 약속에서 안정을 느낍니다. 기대치를 조금만 낮추면 훨씬 편안해집니다.' },
          { id: 'short', label: '짧고 곧음', svg: palmLine('heart', 'short'),
            read: '감정을 정리하는 데 능한 쿨한 감정선입니다. 썸에서 밀당보다 확실한 태도를 좋아합니다. 무뚝뚝해 보일 수 있으니 한마디 표현을 더하세요.' },
          { id: 'wavy', label: '물결형', svg: palmLine('heart', 'wavy'),
            read: '감정의 파도가 큰 감정선입니다. 기분에 따라 관계의 온도가 달라지니, 중요한 대화는 마음이 가라앉았을 때 하세요. 물결은 사람을 끄는 힘이기도 해서 사람 많은 자리에서 인기가 있습니다.' }
        ] },
      { key: 'fate', name: '운명선 (직업선)', hint: '손목에서 가운데 손가락 쪽으로 올라가는 세로선 (직업·사업·자수성가)',
        options: [
          { id: 'clear', label: '굵고 곧게', svg: palmLine('fate', 'clear'),
            read: '손목에서 중지 쪽으로 곧게 올라가는 운명선입니다. 할 일이 일찍 정해지고 그 길로 오래 가는 편이라, 한 우물을 파면 반드시 자리가 잡힙니다. 직업이 바뀌어도 큰 줄기는 유지됩니다.' },
          { id: 'double', label: '두 줄(보조선)', svg: palmLine('fate', 'double'),
            read: '운명선이 두 줄로 서 있는 손입니다. 본업과 부업, 혹은 두 갈래 일을 함께 가져갈 때 오히려 힘이 납니다. 한 곳에서 막히면 다른 줄이 길을 열어 주니, 한 번에 하나만 하려 애쓰지 마세요.' },
          { id: 'faint', label: '가늘고 흐림', svg: palmLine('fate', 'faint'),
            read: '운명선이 가늘고 흐린 손입니다. 정해진 길보다 스스로 만드는 길이 맞습니다. 남의 기준에 맞추려 하면 힘들고, 내 방식으로 설계하면 오히려 오래갑니다. 30대 후반부터 선이 진해지듯 흐름이 잡힙니다.' },
          { id: 'broken', label: '중간에 끊김', svg: palmLine('fate', 'broken'),
            read: '운명선이 중간에 끊긴 손입니다. 일이 한 번 크게 바뀌는 자리가 있습니다. 그때를 실패로 여기지 말고 방향을 고쳐 잡는 신호로 보세요. 끊긴 뒤에 다시 올라가는 선은 자수성가형의 특징입니다.' }
        ] },
      { key: 'sun', name: '태양선 (성공선)', hint: '약지 아래로 세로로 올라가는 선 (명예·인기·성취운)',
        options: [
          { id: 'clear', label: '선명한 세로선', svg: palmLine('sun', 'clear'),
            read: '약지 아래로 곧게 선 태양선입니다. 이름이 알려지고 실력이 인정받는 자리가 뚜렷합니다. 성과를 숨기지 말고 드러낼수록 기회가 커지니, 발표·발행·전시처럼 사람들 앞에 내놓는 일을 미루지 마세요.' },
          { id: 'branch', label: '위로 갈라짐', svg: palmLine('sun', 'branch'),
            read: '위로 갈라져 뻗은 태양선입니다. 한 가지 재능이 여러 이름으로 불리는 손입니다. 본업 하나로만 인정받기보다 강의·콘텐츠·전시처럼 다른 그릇에 담아 낼 때 성공의 폭이 넓어집니다.' },
          { id: 'wavy', label: '물결처럼 굽음', svg: palmLine('sun', 'wavy'),
            read: '물결처럼 굽은 태양선입니다. 성공이 한 번에 오지 않고 오르내리며 자리를 잡습니다. 유행을 따라가기보다 자기 색을 유지하면 마지막에 인정받습니다.' },
          { id: 'faint', label: '짧고 흐림', svg: palmLine('sun', 'faint'),
            read: '아직 옅은 태양선입니다. 재능이 없는 게 아니라 아직 드러나지 않았을 뿐입니다. 작은 결과물을 꾸준히 내놓으면 선이 진해지듯 이름도 따라옵니다.' }
        ] },
      { key: 'money', name: '재물선 (수성선·사업선)', hint: '새끼손가락 아래로 뻗는 선 (사업·계약·재테크 수완)',
        options: [
          { id: 'clear', label: '선명하게 뻗음', svg: palmLine('money', 'clear'),
            read: '새끼손가락 아래로 선명하게 뻗은 재물선입니다. 사업·계약·거래에서 감각이 좋고, 돈이 도는 구조를 만드는 데 능합니다. 통장과 장부를 나눠 관리하면 모이는 속도가 확실히 달라집니다.' },
          { id: 'forked', label: '두 갈래로 갈라짐', svg: palmLine('money', 'forked'),
            read: '아래로 갈라진 재물선입니다. 돈이 들어오는 길이 둘 이상입니다. 월급 외에 하나 더 만들면 그쪽이 더 커지는 손이니, 부업을 취미로 두지 말고 사업처럼 관리하세요.' },
          { id: 'chained', label: '사슬처럼 끊김', svg: palmLine('money', 'chained'),
            read: '사슬처럼 끊긴 재물선입니다. 돈이 들어왔다 나갔다 하는 흐름이 반복됩니다. 벌이를 늘리는 것보다 새는 곳을 막는 게 먼저이고, 자동이체와 고정지출 점검이 이 손금의 답입니다.' },
          { id: 'none', label: '거의 안 보임', svg: palmLine('money', 'none'),
            read: '재물선이 거의 보이지 않는 손입니다. 돈을 좇기보다 실력을 쌓는 쪽이 맞습니다. 대신 한 번 자리가 잡히면 오래 안정되니, 적립식과 연금처럼 자동으로 쌓이는 장치를 먼저 만드세요.' }
        ] },
      { key: 'marriage', name: '결혼선·인연선', hint: '새끼손가락 아래 옆면의 짧은 가로선 (배우자운·인연의 깊이와 시기)',
        options: [
          { id: 'one', label: '뚜렷한 한 줄', svg: palmLine('marriage', 'one'),
            read: '새끼손가락 아래에 뚜렷한 한 줄이 있는 인연선입니다. 한 사람과 깊고 오래가는 관계가 맞습니다. 서두르지 않아도 인연이 제때 오니, 조건보다 대화가 통하는 사람을 고르세요.' },
          { id: 'up', label: '위로 비스듬히', svg: palmLine('marriage', 'up'),
            read: '위로 비스듬히 올라간 결혼선입니다. 인연이 먼저 다가오는 손입니다. 소개·모임처럼 사람을 만나는 자리에서 운이 열리니, 나가기 싫은 날 한 번만 더 나가 보세요.' },
          { id: 'two', label: '두 줄', svg: palmLine('marriage', 'two'),
            read: '두 줄이 나란한 결혼선입니다. 마음이 가는 사람이 둘로 갈리는 시기가 한 번 있습니다. 그때 감정보다 생활이 맞는 쪽을 고르면 오래갑니다. 늦게 잡는 인연이 더 깊습니다.' },
          { id: 'faint', label: '가늘고 짧음', svg: palmLine('marriage', 'faint'),
            read: '가늘고 짧은 결혼선입니다. 혼인보다 동행을 오래 하는 관계가 어울립니다. 형식보다 매일의 신뢰가 쌓이는 쪽이 편안하고, 그게 이 손의 인연법입니다.' }
        ] },
      { key: 'health', name: '건강선·직관선', hint: '손목에서 새끼손가락 쪽으로 비스듬히 가는 선 (컨디션·예민함·예지)',
        options: [
          { id: 'straight', label: '곧고 선명', svg: palmLine('health', 'straight'),
            read: '손목에서 새끼손가락 쪽으로 곧게 뻗은 건강선입니다. 몸의 신호를 빨리 알아채는 편이라 컨디션 관리가 쉽습니다. 예민한 감각이 있어 사람의 기분을 먼저 읽는 힘이 있습니다.' },
          { id: 'curved', label: '부드러운 곡선', svg: palmLine('health', 'curved'),
            read: '부드럽게 굽은 건강선입니다. 컨디션의 파도가 완만해 무리한 날도 크게 무너지지 않습니다. 다만 소화기 쪽이 예민하니 식사 시간을 일정하게 두세요.' },
          { id: 'broken', label: '중간에 끊김', svg: palmLine('health', 'broken'),
            read: '중간에 끊긴 건강선입니다. 몸이 보내는 신호가 늦게 오는 편이라 무리한 뒤에야 알게 됩니다. 정기 검진과 수면 시간을 일정하게 두는 것만으로 큰 차이가 납니다.' },
          { id: 'none', label: '뚜렷하지 않음', svg: palmLine('health', 'none'),
            read: '건강선이 뚜렷하지 않은 손입니다. 예로부터 이 자리가 비어 있으면 근심이 적고 몸이 담백하다고 봤습니다. 대신 촉이 좋아 남이 말하지 않은 것도 눈치로 알아채는 편입니다.' }
        ] },
      { key: 'shape', name: '손바닥 형태·구', hint: '손바닥의 생김새와 금성구(엄지 아래)·월구(새끼손가락 아래) (에너지·창의력·실행력)',
        options: [
          { id: 'square', label: '각진 손바닥', svg: palmShape('square'),
            read: '각진 손바닥에 금성구가 도톰한 손입니다. 실행력이 좋아 생각한 것을 바로 시작합니다. 에너지가 넘치는 만큼 일을 벌이는 속도도 빠르니, 하나를 끝내는 습관을 붙이면 결과가 남습니다.' },
          { id: 'wide', label: '넓고 두툼한 손바닥', svg: palmShape('wide'),
            read: '넓고 두툼한 손바닥입니다. 체력과 추진력이 바탕에 깔려 있어 오래 밀어붙이는 일에 강합니다. 사람을 품는 힘도 있어 일을 키울 때 혼자 하기보다 사람을 모아 키우는 방식이 맞습니다.' },
          { id: 'long', label: '길고 좁은 손바닥', svg: palmShape('long'),
            read: '길고 좁은 손바닥입니다. 머리로 설계하고 손끝으로 만드는 일에 어울립니다. 기획·설계·집필처럼 혼자 깊이 들어가는 작업에서 성과가 나옵니다.' },
          { id: 'moon', label: '월구가 도드라짐', svg: palmShape('moon'),
            read: '월구(새끼손가락 아래 아래쪽)가 도드라진 손입니다. 상상력과 창의력이 바탕에 깔려 있습니다. 아이디어를 잘 내지만 실행으로 옮기는 사람이 옆에 있으면 결과가 배로 커집니다.' }
        ] }
    ],
    summary: function (sel, side) {
      function tone(k) {
        return (TONE[k] && TONE[k][sel[k]] != null) ? TONE[k][sel[k]] : 1;
      }
      function score(keys) {
        var s = 0;
        keys.forEach(function (k) { s += tone(k); });
        return s / (keys.length * 2);
      }
      function lab(k) {
        var tr = hand.traits.filter(function (t) { return t.key === k; })[0];
        if (!tr) return '';
        var o = tr.options.filter(function (x) { return x.id === sel[k]; })[0];
        return o ? o.label : '';
      }
      var AREAS = [
        { key: 'success', label: '성공·사업운', keys: ['sun', 'money', 'fate', 'head'], unit: ['태양선', '재물선', '운명선', '두뇌선'],
          strong: '이름이 알려지는 힘과 일을 키우는 힘이 함께 있습니다. 태양선과 재물선이 서로 받쳐 주어, 성과를 드러내는 만큼 사람과 돈이 따라붙는 구조입니다. 사람들 앞에 내놓는 일을 미루지 마세요.',
          mid: '성공의 실마리는 분명하지만 아직 이름값이 따라오지 않은 상태입니다. 재능을 혼자 간직하기보다 작은 무대라도 자주 서면 흐름이 열립니다. 결과물을 쌓는 속도가 곧 성공의 속도입니다.',
          soft: '지금은 성공을 재는 눈금이 바깥이 아니라 안쪽에 있습니다. 크게 알려지기보다 한 사람에게 확실히 인정받는 쪽이 이 손에 맞습니다. 조급해하지 말고 실력을 조용히 두껍게 만드세요.' },
        { key: 'money', label: '재물운', keys: ['money', 'sun', 'shape'], unit: ['재물선', '태양선', '손바닥 형태'],
          strong: '돈이 도는 길이 뚜렷합니다. 버는 힘과 지키는 힘이 함께 있어 한 번 자리가 잡히면 새는 곳이 적습니다. 다만 들어오는 폭이 큰 만큼 나가는 폭도 크니 장부를 하나로 합쳐 두세요.',
          mid: '재물의 흐름이 고르게 이어집니다. 크게 벌기보다 여러 갈래로 조금씩 늘리는 방식이 맞습니다. 부수입 하나를 더 만들면 이 손의 재물운이 가장 빨리 반응합니다.',
          soft: '지금 재물운은 속도보다 구조가 중요합니다. 벌이를 늘리기 전에 고정지출과 새는 돈을 먼저 정리하세요. 자동이체·적립처럼 손대지 않아도 쌓이는 장치가 이 손의 답입니다.' },
        { key: 'career', label: '직업·전환운', keys: ['fate', 'life', 'head', 'shape'], unit: ['운명선', '생명선', '두뇌선', '손바닥 형태'],
          strong: '할 일이 일찍 정해지고 그 길로 오래 가는 손입니다. 중간에 방향이 바뀌어도 큰 줄기는 유지되니 전환점이 와도 두려워할 필요가 없습니다. 지금 하는 일을 10년 단위로 설계해 보세요.',
          mid: '직업의 흐름이 한 번 크게 꺾이는 자리가 있습니다. 그때를 실패로 여기지 말고 방향을 고쳐 잡는 신호로 보세요. 본업과 다른 일을 함께 가져가면 오히려 안정됩니다.',
          soft: '정해진 길보다 스스로 만드는 길이 맞는 손입니다. 남의 기준에 맞추려 하면 오래 못 가고, 내 방식으로 설계하면 늦게라도 자리가 잡힙니다. 지금은 옮기기보다 실력을 쌓을 때입니다.' },
        { key: 'love', label: '애정·인연운', keys: ['heart', 'marriage'], unit: ['감정선', '결혼선'],
          strong: '마음을 깊게 주고 오래 가는 인연을 가진 손입니다. 감정선이 안정되고 인연선이 뚜렷해 한 사람과의 관계가 삶의 중심이 됩니다. 표현을 아끼지 않으면 관계가 더 단단해집니다.',
          mid: '인연의 온도가 오르내리는 손입니다. 좋아하는 마음이 앞서는 시기와 정리하고 싶은 시기가 번갈아 오니, 결정은 감정이 가라앉았을 때 하세요. 늦게 잡는 인연이 더 오래갑니다.',
          soft: '지금은 사람을 많이 만나는 것보다 한 사람과 편안해지는 쪽이 맞습니다. 형식보다 매일의 신뢰가 쌓이는 관계가 이 손의 인연법입니다. 서두르지 않아도 인연은 제때 옵니다.' },
        { key: 'health', label: '건강·체력운', keys: ['life', 'health', 'shape'], unit: ['생명선', '건강선', '손바닥 형태'],
          strong: '체력이 바탕에 깔려 있어 무리한 일정도 소화합니다. 몸의 신호를 빨리 알아채는 감각도 좋아 컨디션 관리가 쉽습니다. 이 힘을 오래 쓰려면 잠만은 규칙적으로 지키세요.',
          mid: '체력의 파도가 완만해 크게 무너지지는 않지만, 쉬는 날을 일정처럼 정해 두어야 합니다. 특히 허리와 소화기 쪽이 먼저 신호를 보내니 무거운 것과 늦은 식사를 줄이세요.',
          soft: '체력이 흔들리는 자리가 있습니다. 몸이 보내는 신호가 늦게 오니 정기 검진과 수면 시간을 먼저 챙기세요. 일을 줄이는 게 아니라 회복 시간을 일정에 넣는 것이 이 손의 핵심입니다.' }
      ];
      var ADVICE = {
        success: '성과를 안으로만 쌓지 말고 이번 분기에 한 번은 밖으로 꺼내세요. 발표·발행·전시처럼 사람이 보는 자리에 서면 태양선이 하려던 일을 대신하게 됩니다.',
        money: '새 수입을 만들기 전에 고정지출을 한 번 정리하세요. 통장을 나누고 자동이체를 걸어 두면 재물선이 약한 자리를 장치가 메워 줍니다.',
        career: '일을 크게 바꾸기보다 지금 하는 일에 이름을 붙여 보세요. 내가 잘하는 것을 한 문장으로 말할 수 있게 되면 다음 자리가 먼저 찾아옵니다.',
        love: '감정이 올라온 순간에 결정하지 말고 하루 묵혀 두세요. 대화는 마음이 가라앉았을 때, 표현은 아낄 수 없을 때 하는 것이 이 손에 맞습니다.',
        health: '일정표에 회복 시간을 먼저 넣으세요. 잠과 식사 시간을 고정하는 것만으로 올해의 체력 기복이 눈에 띄게 줄어듭니다.'
      };
      var rows = AREAS.map(function (a) {
        var sc = score(a.keys);
        var band = sc >= 0.72 ? 'strong' : sc >= 0.45 ? 'mid' : 'soft';
        var grade = band === 'strong' ? '강함' : band === 'mid' ? '무난' : '보완';
        var ev = a.keys.map(function (k, i) { return a.unit[i] + ' ' + lab(k); }).join(' · ');
        return { key: a.key, label: a.label, grade: grade, band: band, score: sc, text: a[band], ev: ev };
      });
      var sorted = rows.slice().sort(function (a, b) { return b.score - a.score; });
      var best = sorted[0], weak = sorted[sorted.length - 1];
      var byKey = {};
      rows.forEach(function (r) { byKey[r.key] = r.score; });
      var headline;
      if (byKey.success >= 0.72 && byKey.money >= 0.72) headline = '이름과 돈을 함께 얻는 성취형 손';
      else if (byKey.career >= 0.72 && byKey.health >= 0.72) headline = '오래 쌓아 크게 이루는 대기만성형 손';
      else if (byKey.love >= 0.85 && byKey.success < 0.6) headline = '사람과 인연으로 풀리는 인복형 손';
      else if (byKey.money >= 0.72) headline = '돈이 도는 길이 뚜렷한 재물형 손';
      else if (byKey.success >= 0.72) headline = '실력이 이름으로 남는 성공형 손';
      else if (byKey.health < 0.4) headline = '쉬어 가며 오래 가는 관리형 손';
      else headline = '고르게 균형 잡힌 올라운더 손';

      var sideLine = side === 'left'
        ? '왼손 기준으로 태어날 때 받은 그릇을 그대로 읽었습니다. 지금의 모습이 이 그릇과 다르다면 후천의 선택이 기질을 바꾸고 있다는 뜻입니다.'
        : '오른손 기준으로 지금 만들어 가는 흐름을 읽었습니다. 타고난 기질이 궁금하면 왼손으로 한 번 더 보세요.';
      var overall = (weak.score >= 0.72
        ? '다섯 영역이 모두 단단합니다. 굳이 고르면 ' + weak.label + '이 가장 조금 뒤에 있을 뿐, 약한 자리가 거의 없습니다. '
        : '다섯 영역 중 ' + best.label + '이 가장 앞서고, ' + weak.label + '이 뒤에서 보완을 기다립니다. ') +
        '손금은 정해진 운명이 아니라 지금의 습관이 새겨진 지도입니다. ' + sideLine;

      var blocks = rows.map(function (r) {
        return { label: r.label + ' · ' + r.grade, text: r.text, ev: r.ev };
      });
      blocks.push({ label: '총평', text: overall });
      blocks.push({ label: '지금 시기 핵심 조언', text: '가장 강한 자리는 ' + best.label + '입니다. ' + ADVICE[weak.score >= 0.72 ? best.key : weak.key] });

      return {
        headline: headline,
        tags: ['#손금', side === 'left' ? '#타고난기질' : '#후천운', '#' + SHORT[best.key], weak.score >= 0.72 ? '#균형오각형' : '#' + SHORT[weak.key] + '보완'],
        blocks: blocks,
        areas: rows,
        side: side
      };
    }
  };

  var SHORT = { success: '성공사업운', money: '재물운', career: '직업운', love: '인연운', health: '건강운' };

  function worstTag(byKey) {
    var m = [['success', '성공사업운'], ['money', '재물운'], ['career', '직업운'], ['love', '인연운'], ['health', '건강운']];
    var best = null, bestV = 9;
    m.forEach(function (x) { if (byKey[x[0]] < bestV) { bestV = byKey[x[0]]; best = x[1]; } });
    return best + '보완';
  }

  var face = {
    key: 'face', icon: '👤', title: '관상', sub: '얼굴형 · 이마 · 눈썹 · 눈 · 코 · 광대 · 입·턱 (7항목)',
    intro: '정면 얼굴을 단색 배경에서 찍으면 7항목을 한 번에 봅니다. 삼정(上中下停)의 균형도 함께 봅니다.',
    traits: [
      { key: 'shape', name: '얼굴형', hint: '정면에서 본 얼굴 윤곽',
        options: [
          { id: 'round', label: '둥근형', svg: wrap(FACES.round, '둥근형'),
            read: '인복이 많고 사람을 편안하게 만드는 관상입니다. 친화력이 무기라 영업·서비스·강의에서 강합니다. 다만 정에 약해 거절을 못 하는 점은 보완하세요.' },
          { id: 'egg', label: '계란형', svg: wrap(FACES.egg, '계란형'),
            read: '가장 균형 잡힌 관상으로 어디에나 무난하게 어울립니다. 초년·중년·말년의 흐름이 고르게 이어집니다. 튀지 않아도 오래 인정받는 타입입니다.' },
          { id: 'square', label: '각진형', svg: wrap(FACES.square, '각진형'),
            read: '의지가 강하고 책임감이 큰 관상입니다. 힘든 일을 맡아 끝내는 힘이 있어 조직에서 중책을 맡습니다. 고집과 융통성 부족만 조심하면 큰 그릇입니다.' },
          { id: 'long', label: '긴형', svg: wrap(FACES.long, '긴형'),
            read: '생각이 깊고 이상이 높은 관상입니다. 한 분야를 오래 파고들어 전문가가 되는 길이 맞습니다. 머리로만 살지 말고 몸을 움직여야 균형이 잡힙니다.' },
          { id: 'inverted', label: '역삼각형', svg: wrap(FACES.inverted, '역삼각형'),
            read: '이마가 넓고 턱이 갸름한 지적 관상입니다. 머리가 빠르고 감각이 좋아 기획·창작에 강합니다. 초년에 비해 말년은 관리가 필요하니 노후 준비를 일찍 시작하세요.' }
        ] },
      { key: 'forehead', name: '이마 (초년운·지혜)', hint: '헤어라인에서 눈썹까지의 넓이와 높이',
        options: [
          { id: 'broad', label: '넓고 반듯한 이마', svg: wrap('<path d="M22 30 C22 22 34 18 50 18 C66 18 78 22 78 30 L74 34 L26 34 Z"/><path d="M26 40 L74 40" stroke-opacity=".45"/><path d="M40 52 L44 52 M56 52 L60 52" stroke-opacity=".6"/>', '넓은 이마'),
            read: '이마가 넓은 관상입니다. 초년운이 순하고 머리가 일찍 트여 배움과 기회가 남보다 빨리 옵니다. 생각의 폭이 넓어 큰 그림을 그리는 자리에 어울립니다. 다만 머리로만 끝내지 말고 손을 움직이세요.' },
          { id: 'high', label: '높고 둥근 이마', svg: wrap('<path d="M26 32 C26 18 38 12 50 12 C62 12 74 18 74 32 L72 36 L28 36 Z"/><path d="M28 42 L72 42" stroke-opacity=".45"/><path d="M40 54 L44 54 M56 54 L60 54" stroke-opacity=".6"/>', '높은 이마'),
            read: '이마가 높고 둥근 관상입니다. 지혜와 판단이 앞서고 윗사람의 인정을 받기 쉽습니다. 조직에서 기획·전략 자리에 어울립니다. 초년에 공부한 것이 평생 자산이 됩니다.' },
          { id: 'normal', label: '고른 이마', svg: wrap('<path d="M24 32 C24 24 36 20 50 20 C64 20 76 24 76 32 L72 36 L28 36 Z"/><path d="M40 50 L44 50 M56 50 L60 50" stroke-opacity=".6"/>', '고른 이마'),
            read: '이마가 고르게 자리한 관상입니다. 초년·중년·말년이 큰 굴곡 없이 이어집니다. 튀지 않아도 신뢰가 쌓여 결국 인정받는 타입입니다.' },
          { id: 'narrow', label: '좁고 낮은 이마', svg: wrap('<path d="M32 36 C32 28 40 24 50 24 C60 24 68 28 68 36 L66 38 L34 38 Z"/><path d="M40 50 L44 50 M56 50 L60 50" stroke-opacity=".6"/>', '좁은 이마'),
            read: '이마가 좁은 관상입니다. 초년에 고생이 있어도 손으로 익힌 것이 오래갑니다. 책보다 현장에서 빨리 배우는 사람이고, 20대의 고생이 30대 이후의 실력이 됩니다.' }
        ] },
      { key: 'brow', name: '눈썹 (결단·형제/인덕)', hint: '눈썹의 짙기와 모양',
        options: [
          { id: 'thick', label: '짙고 두터움', svg: wrap('<path d="M26 44 C34 38 44 38 50 42 L50 46 C42 42 34 43 26 48 Z" stroke-width="1.6"/><path d="M74 44 C66 38 56 38 50 42 L50 46 C58 42 66 43 74 48 Z" stroke-width="1.6"/><path d="M30 48 L46 45" stroke-opacity=".5"/><path d="M70 48 L54 45" stroke-opacity=".5"/>', '짙은 눈썹'),
            read: '눈썹이 짙고 두터운 관상입니다. 결단이 빠르고 의리가 있어 사람이 따릅니다. 형제·동료의 인덕이 두텁습니다. 다만 감정이 앞서면 말이 거칠어지니 한 박자 쉬고 말하세요.' },
          { id: 'arch', label: '가늘고 아치형', svg: wrap('<path d="M26 46 C36 36 44 38 50 42"/><path d="M74 46 C64 36 56 38 50 42"/><path d="M40 54 L44 54 M56 54 L60 54" stroke-opacity=".6"/>', '아치 눈썹'),
            read: '가늘게 활처럼 굽은 눈썹입니다. 감각이 좋고 미적 판단이 빠릅니다. 사람을 부드럽게 다뤄 갈등을 줄이는 재주가 있습니다.' },
          { id: 'straight', label: '일자 눈썹', svg: wrap('<path d="M26 46 L50 44 L50 47 L26 49 Z" stroke-width="1.5"/><path d="M74 46 L50 44" stroke-width="1.5"/><path d="M40 56 L44 56 M56 56 L60 56" stroke-opacity=".6"/>', '일자 눈썹'),
            read: '일자로 곧게 뻗은 눈썹입니다. 논리적이고 원칙을 지킵니다. 한번 정한 규칙은 쉽게 바꾸지 않아 믿을 만한 사람이라는 평을 듣습니다.' },
          { id: 'sparse', label: '듬성듬성', svg: wrap('<path d="M28 46 L34 44 M38 45 L44 43 M48 44 L50 43" stroke-opacity=".8"/><path d="M72 46 L66 44 M62 45 L56 43 M52 44 L50 43" stroke-opacity=".8"/><path d="M40 55 L44 55 M56 55 L60 55" stroke-opacity=".6"/>', '듬성한 눈썹'),
            read: '눈썹이 듬성한 관상입니다. 혼자 있는 시간을 좋아하고 생각이 깊습니다. 사람을 많이 사귀기보다 몇 사람과 깊게 가는 편이 맞습니다.' }
        ] },
      { key: 'eyes', name: '눈', hint: '눈의 크기와 모양',
        options: [
          { id: 'big', label: '크고 동그란 눈', svg: wrap('<path d="M20 50 C30 36 44 36 52 50 C44 64 30 64 20 50 Z"/><circle cx="36" cy="50" r="6"/><path d="M62 42 C70 38 78 42 82 50" stroke-opacity=".5"/>', '큰 눈'),
            read: '감수성이 풍부하고 표현이 솔직한 눈입니다. 호기심이 많아 새로운 것을 빨리 받아들입니다. 감정에 쉽게 흔들리니 결정은 하루 묵혀 두세요.' },
          { id: 'long', label: '가늘고 긴 눈', svg: wrap('<path d="M16 50 C30 42 50 42 64 50 C50 58 30 58 16 50 Z"/><circle cx="40" cy="50" r="4"/>', '긴 눈'),
            read: '관찰력이 뛰어나고 속내를 잘 드러내지 않는 눈입니다. 사람의 마음을 꿰뚫어 보는 힘이 있어 상담·기획에 강합니다. 신뢰를 얻는 데 시간이 걸리지만 한 번 얻으면 오래갑니다.' },
          { id: 'up', label: '끝이 올라간 눈', svg: wrap('<path d="M16 52 C30 44 50 42 66 46 C52 56 32 60 16 52 Z"/><circle cx="40" cy="50" r="4"/>', '올라간 눈'),
            read: '승부욕과 추진력이 강한 눈입니다. 목표가 생기면 집중력이 놀라워집니다. 날카로워 보일 수 있으니 웃는 얼굴을 자주 지으면 인복이 붙습니다.' },
          { id: 'down', label: '끝이 처진 눈', svg: wrap('<path d="M16 46 C30 54 50 54 66 50 C52 60 32 58 16 46 Z"/><circle cx="40" cy="52" r="4"/>', '처진 눈'),
            read: '마음이 여리고 사람을 배려하는 눈입니다. 상대의 아픔을 잘 알아채 돌봄의 일에 어울립니다. 걱정이 많아 잠이 얕아지니 저녁 습관을 정돈하세요.' }
        ] },
      { key: 'nose', name: '코 (재물궁)', hint: '콧대와 콧볼',
        options: [
          { id: 'high', label: '콧대 높고 곧음', svg: wrap('<path d="M50 20 L50 60 M50 60 C44 66 44 74 50 76 C56 74 56 66 50 60"/>', '높은 코'),
            read: '자존심과 주관이 뚜렷한 코입니다. 재물궁이 곧아 돈의 흐름이 정직하게 이어집니다. 남의 말에 쉽게 흔들리지 않지만, 고집이 관계를 상하게 하지 않도록 하세요.' },
          { id: 'round', label: '오뚝하고 콧볼 도톰', svg: wrap('<path d="M50 24 L50 58 M50 58 C42 62 42 76 50 78 C58 76 58 62 50 58 M40 66 C36 72 38 78 44 78 M60 66 C64 72 62 78 56 78"/>', '도톰한 코'),
            read: '재물을 담는 그릇이 큰 코입니다. 돈이 들어오고 나가는 폭이 모두 크니, 저축 장치를 자동으로 만들어 두면 재산이 남습니다. 사람에게 베푸는 복도 있습니다.' },
          { id: 'wide', label: '콧볼이 넓음', svg: wrap('<path d="M50 26 L50 58 M36 66 C32 74 36 80 44 80 M64 66 C68 74 64 80 56 80 M44 80 L56 80"/>', '넓은 코'),
            read: '활동 범위가 넓고 사람을 크게 품는 코입니다. 여러 사람과 일하며 재물이 모입니다. 지출도 시원시원하니 통장을 나눠 관리하는 것이 좋습니다.' },
          { id: 'small', label: '작고 오밀조밀', svg: wrap('<path d="M50 30 L50 58 M46 64 C44 70 46 74 50 74 C54 74 56 70 54 64"/>', '작은 코'),
            read: '섬세하고 실속 있는 코입니다. 큰돈보다 작은 돈을 꾸준히 모으는 힘이 있습니다. 완벽을 기다리다 기회를 놓치지 않도록 속도를 조금 내세요.' }
        ] },
      { key: 'cheek', name: '광대 (사회운·추진력)', hint: '광대뼈의 발달과 볼의 넓이',
        options: [
          { id: 'strong', label: '광대가 발달', svg: wrap('<path d="M28 26 C22 44 26 58 40 62 M72 26 C78 44 74 58 60 62"/><path d="M30 44 C26 48 26 54 30 58" stroke-width="1.6"/><path d="M70 44 C74 48 74 54 70 58" stroke-width="1.6"/><path d="M44 68 C48 72 52 72 56 68" stroke-opacity=".6"/>', '발달한 광대'),
            read: '광대가 또렷하게 발달한 관상입니다. 사회운과 추진력이 강해 나서는 자리에서 빛납니다. 경쟁이 있는 곳에서 오히려 실력이 드러나니, 조용한 자리보다 무대가 있는 일을 고르세요.' },
          { id: 'normal', label: '고른 광대', svg: wrap('<path d="M50 18 C68 18 78 34 78 52 C78 72 66 86 50 86 C34 86 22 72 22 52 C22 34 32 18 50 18 Z" stroke-width="1.4"/><path d="M40 44 L44 44 M56 44 L60 44" stroke-opacity=".6"/>', '고른 광대'),
            read: '광대가 고르게 자리한 관상입니다. 과하지 않게 자기 몫을 챙기며 사람들과 부딪히지 않습니다. 꾸준함으로 신뢰를 쌓는 타입입니다.' },
          { id: 'slim', label: '갸름한 볼', svg: wrap('<path d="M50 20 C66 20 74 34 74 50 C74 70 64 84 50 84 C36 84 26 70 26 50 C26 34 34 20 50 20 Z" stroke-width="1.4"/><path d="M34 52 C36 62 42 70 50 72" stroke-opacity=".6"/><path d="M66 52 C64 62 58 70 50 72" stroke-opacity=".6"/>', '갸름한 볼'),
            read: '광대가 갸름한 관상입니다. 섬세하고 감수성이 좋아 예술·기획에서 재능이 나옵니다. 앞에 나서기보다 뒤에서 판을 짜는 자리가 편안합니다.' }
        ] },
      { key: 'mouth', name: '입·턱 (말년궁)', hint: '입술 두께와 턱의 형태',
        options: [
          { id: 'full', label: '도톰한 입술', svg: wrap('<path d="M30 46 C40 40 60 40 70 46 C60 54 40 54 30 46 Z"/><path d="M30 52 C42 60 58 60 70 52" stroke-opacity=".7"/>', '도톰한 입'),
            read: '정이 많고 표현이 따뜻한 입입니다. 사람을 먹이고 챙기는 복이 있어 대인운이 좋습니다. 감정에 휩쓸려 말이 앞서는 순간만 조심하세요.' },
          { id: 'thin', label: '얇고 선명한 입술', svg: wrap('<path d="M28 50 C40 44 60 44 72 50 C60 56 40 56 28 50 Z"/>', '얇은 입'),
            read: '말이 정확하고 감정에 휘둘리지 않는 입입니다. 협상과 계약에서 강하고 할 말은 하는 편입니다. 차갑게 들리지 않도록 한마디 덧붙이면 완벽합니다.' },
          { id: 'square', label: '각진 턱', svg: wrap('<path d="M26 34 C26 60 38 78 50 78 C62 78 74 60 74 34"/><path d="M40 46 L44 46 M56 46 L60 46" stroke-opacity=".6"/><path d="M40 74 L60 74" stroke-opacity=".7"/>', '각진 턱'),
            read: '말년에 힘이 실리는 턱입니다. 의지가 강하고 끝까지 책임지는 힘이 있어 나이가 들수록 신뢰가 쌓입니다. 초년의 고생이 말년의 자산이 되는 관상입니다.' },
          { id: 'roundjaw', label: '둥근 턱', svg: wrap('<path d="M28 34 C28 62 38 80 50 80 C62 80 72 62 72 34"/><path d="M40 46 L44 46 M56 46 L60 46" stroke-opacity=".6"/><path d="M46 60 C48 63 52 63 54 60" stroke-opacity=".7"/>', '둥근 턱'),
            read: '말년이 편안하고 사람에게 둘러싸이는 턱입니다. 성격이 원만해 나이 들수록 인복이 늘어납니다. 다만 편안함에 안주하지 않도록 새 목표를 계속 만드세요.' }
        ] }
    ],
    summary: function (sel) {
      var headline = (sel.shape === 'round' || sel.mouth === 'full') ? '사람으로 복을 부르는 인복형 관상'
        : (sel.nose === 'round' || sel.nose === 'wide') ? '재물을 담는 그릇이 큰 재복형 관상'
        : (sel.eyes === 'long' || sel.shape === 'inverted' || sel.forehead === 'broad') ? '꿰뚫어 보는 지적 관상'
        : (sel.cheek === 'strong' || sel.brow === 'thick') ? '나서서 판을 여는 추진형 관상'
        : '균형과 신뢰의 정통 관상';
      return { headline: headline, tags: ['#관상', sel.eyes === 'long' ? '#통찰력' : '#친화력', sel.nose === 'small' ? '#실속형' : '#재물복', sel.cheek === 'strong' ? '#추진력' : '#안정'] };
    }
  };

  var ear = {
    key: 'ear', icon: '👂', title: '귀상', sub: '크기 · 귓불 · 위치 (3항목)',
    intro: '거울을 보고 귀 옆면을 찍으면 3항목을 한 번에 봅니다. 귀는 복덕과 초년운을 보는 자리입니다.',
    traits: [
      { key: 'size', name: '귀 크기', hint: '얼굴 대비 귀의 크기',
        options: [
          { id: 'big', label: '큰 귀', svg: wrap(EARS.big, '큰 귀'),
            read: '복이 많고 욕심이 큰 귀입니다. 하고 싶은 일이 많아 에너지가 넘치고, 크게 벌어 크게 이루는 힘이 있습니다. 건강과 수면만 챙기면 오래 갑니다.' },
          { id: 'standard', label: '보통 귀', svg: wrap(EARS.standard, '보통 귀'),
            read: '균형 잡힌 귀입니다. 큰 욕심 없이 자기 몫을 꾸준히 챙기며, 주변과 부딪히지 않고 오래갑니다. 안정적인 삶의 기반이 되는 귀상입니다.' },
          { id: 'small', label: '작은 귀', svg: wrap(EARS.small, '작은 귀'),
            read: '집중력이 강하고 혼자 일하는 데 능한 귀입니다. 사람이 많은 자리보다 조용한 환경에서 실력이 나옵니다. 대인관계는 좁고 깊게 가져가는 편이 좋습니다.' },
          { id: 'donkey', label: '옆으로 뻗은 귀', svg: wrap(EARS.donkey, '뻗은 귀'),
            read: '소식이 빠르고 정보가 잘 들어오는 귀입니다. 사람들 사이에서 흐름을 먼저 읽는 감각이 있습니다. 들은 이야기를 그대로 옮기지 않도록 조심하세요.' }
        ] },
      { key: 'lobe', name: '귓불', hint: '귀 아래쪽 살의 두께와 길이',
        options: [
          { id: 'thick', label: '두툼한 귓불', svg: wrap(EARS.thick, '두툼한 귓불'),
            read: '복덕이 두툼한 귀입니다. 먹을 복과 사람의 복이 함께 있어 늘 누군가가 도와줍니다. 재물이 들어오는 문이 넓으니 나누는 만큼 더 커집니다.' },
          { id: 'long', label: '늘어진 귓불', svg: wrap(EARS.long, '늘어진 귓불'),
            read: '장수와 복을 상징하는 귀입니다. 성격이 너그럽고 사람을 오래 품으며, 나이 들수록 주변이 풍성해집니다. 다만 베푸는 만큼 자기 몫도 챙기세요.' },
          { id: 'thin', label: '얇은 귓불', svg: wrap(EARS.thin, '얇은 귓불'),
            read: '결단이 빠르고 승부에 강한 귀입니다. 맺고 끊음이 확실해 전문직·영업에서 두각을 나타냅니다. 다만 인정이 부족해 보일 수 있어 말끝을 부드럽게 하세요.' },
          { id: 'none', label: '귓불이 작음', svg: wrap(EARS.none, '작은 귓불'),
            read: '혼자 힘으로 일어서는 귀입니다. 초년보다 중년 이후에 운이 트이는 흐름이라 젊을 때의 고생을 두려워하지 마세요. 말년이 편안한 귀상입니다.' }
        ] },
      { key: 'pos', name: '귀 위치', hint: '눈높이와 비교한 귀의 높이',
        options: [
          { id: 'high', label: '높은 귀', svg: wrap('<path d="M50 16 C68 16 76 34 74 50 C72 66 60 74 52 72 C46 71 45 66 47 62" stroke-width="2"/><path d="M20 52 L34 52" stroke-opacity=".6"/>', '높은 귀'),
            read: '태어난 기운이 강하고 머리가 빠른 귀입니다. 학습과 적응이 빨라 남보다 앞서 시작합니다. 초년운이 좋은 대신 끝까지 가는 힘을 길러야 합니다.' },
          { id: 'mid', label: '눈높이 귀', svg: wrap('<path d="M50 26 C68 26 74 42 72 56 C70 70 60 78 52 76 C47 75 45 70 47 66" stroke-width="2"/><path d="M20 50 L34 50" stroke-opacity=".6"/>', '보통 귀'),
            read: '평생의 흐름이 고르게 이어지는 귀입니다. 급격한 변동 없이 쌓아 가는 삶이라 안정적입니다. 지루함을 견디는 것이 오히려 복입니다.' },
          { id: 'low', label: '낮은 귀', svg: wrap('<path d="M50 36 C68 36 74 50 72 62 C70 74 60 82 52 80 C47 79 45 74 47 70" stroke-width="2"/><path d="M20 48 L34 48" stroke-opacity=".6"/>', '낮은 귀'),
            read: '말년운이 강한 귀입니다. 젊을 때 고생이 있어도 나이 들수록 자리가 잡히고 사람이 모입니다. 초조해하지 말고 꾸준히 쌓으세요.' }
        ] }
    ],
    summary: function (sel) {
      var headline = sel.lobe === 'thick' || sel.lobe === 'long' ? '복과 인연이 두툼한 귀상'
        : sel.lobe === 'thin' ? '결단과 승부에 강한 귀상'
        : '자기 힘으로 서는 귀상';
      return { headline: headline, tags: ['#귀상', sel.lobe === 'thick' ? '#복덕' : '#결단력', sel.pos === 'low' ? '#말년운' : '#초년운'] };
    }
  };

  var foot = {
    key: 'foot', icon: '🦶', title: '족상', sub: '발가락형 · 발볼 · 아치 (3항목)',
    intro: '맨발을 바닥에 두고 위에서 내려다본 사진이면 3항목을 한 번에 봅니다.',
    traits: [
      { key: 'toe', name: '발가락형', hint: '가장 긴 발가락의 위치',
        options: [
          { id: 'egypt', label: '이집트형', svg: wrap(FEET.egypt, '이집트형'),
            read: '엄지가 가장 긴 발로 리더십과 추진력이 강합니다. 앞장서서 길을 열고 결정을 내리는 자리에 어울립니다. 혼자 다 짊어지려는 습관만 내려놓으면 주변에 사람이 모입니다.' },
          { id: 'greek', label: '그리스형', svg: wrap(FEET.greek, '그리스형'),
            read: '검지가 가장 긴 발로 미적 감각과 창의성이 뛰어납니다. 예술·디자인·기획에서 남다른 결과를 냅니다. 이상이 높아 현실과 부딪히니 작은 성취를 챙기세요.' },
          { id: 'roman', label: '로마형', svg: wrap(FEET.roman, '로마형'),
            read: '발가락 길이가 비슷한 균형형 발입니다. 여러 사람과 고르게 어울리며 팀에서 신뢰를 받습니다. 튀지 않아 인정이 늦지만 결국 가장 오래갑니다.' },
          { id: 'wide', label: '발볼 넓은 형', svg: wrap(FEET.wide, '발볼 넓은 형'),
            read: '기반이 넓고 사람을 품는 발입니다. 활동 범위가 넓고 재물의 길도 여러 갈래로 열립니다. 이동이 많은 일에 특히 잘 맞습니다.' }
        ] },
      { key: 'width', name: '발볼', hint: '발 앞부분의 넓이',
        options: [
          { id: 'wide', label: '넓은 편', svg: wrap(FEET.wide, '넓은 발볼'),
            read: '안정감과 포용력의 발입니다. 사람을 가리지 않고 어울려 인맥이 넓습니다. 돈도 사람을 통해 들어오니 관계를 관리하세요.' },
          { id: 'normal', label: '보통', svg: wrap(FEET.egypt, '보통 발볼'),
            read: '무난하게 균형 잡힌 발입니다. 큰 변동 없이 꾸준히 나아가는 흐름이라 오래 안정적입니다.' },
          { id: 'narrow', label: '좁은 편', svg: wrap(FEET.narrow, '좁은 발볼'),
            read: '섬세하고 빠른 발입니다. 결단이 빠르고 몸놀림이 가벼워 기회를 놓치지 않습니다. 다만 지출도 빨라 결제 전 습관을 만들어 두세요.' }
        ] },
      { key: 'arch', name: '발 아치', hint: '발바닥 가운데의 굴곡',
        options: [
          { id: 'high', label: '높은 아치', svg: wrap(FEET.archHigh, '높은 아치'),
            read: '혼자서도 잘 걷는 발입니다. 독립심이 강하고 자기 길을 스스로 개척합니다. 남에게 기대는 일을 어려워해 혼자 짐을 지지 않도록 하세요.' },
          { id: 'mid', label: '보통 아치', svg: wrap(FEET.archMid, '보통 아치'),
            read: '균형 잡힌 발입니다. 무리하지 않고 꾸준히 가는 편이라 건강과 재물 모두 안정적입니다.' },
          { id: 'flat', label: '평발(낮은 아치)', svg: wrap(FEET.archFlat, '평발'),
            read: '땅에 단단히 붙어 사는 발입니다. 현실 감각이 좋고 쉽게 흔들리지 않습니다. 다만 무거운 것을 오래 들면 발과 허리에 부담이 오니 신발을 잘 고르세요.' }
        ] }
    ],
    summary: function (sel) {
      var headline = sel.toe === 'egypt' ? '앞장서서 길을 여는 리더형 발'
        : sel.toe === 'greek' ? '감각과 창의로 승부하는 예술형 발'
        : sel.toe === 'roman' ? '균형과 협력의 올라운더 발'
        : '기반이 넓은 대인형 발';
      return { headline: headline, tags: ['#족상', sel.toe === 'egypt' ? '#리더십' : '#창의력', sel.arch === 'high' ? '#독립심' : '#현실감각'] };
    }
  };

  var PARTS = [hand, face, ear, foot];

  /* ---------- 사진 분석 (Canvas) ---------- */

  function loadImageFile(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () {
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { reject(new Error('이미지를 읽을 수 없습니다. 다른 사진으로 시도해 주세요.')); };
        img.src = reader.result;
      };
      reader.onerror = function () { reject(new Error('사진을 읽지 못했습니다.')); };
      reader.readAsDataURL(file);
    });
  }

  function toCanvas(img, max) {
    var w = img.naturalWidth || img.width, h = img.naturalHeight || img.height;
    var scale = Math.min(1, max / Math.max(w, h));
    var cw = Math.max(1, Math.round(w * scale)), ch = Math.max(1, Math.round(h * scale));
    var c = document.createElement('canvas');
    c.width = cw; c.height = ch;
    var ctx = c.getContext('2d');
    ctx.drawImage(img, 0, 0, cw, ch);
    return { canvas: c, ctx: ctx, w: cw, h: ch, data: ctx.getImageData(0, 0, cw, ch) };
  }

  /* 값 배열에서의 상대 위치(0~1). 모두 같으면 0.5. */
  function pct(v, arr) {
    var mn = Infinity, mx = -Infinity, i;
    for (i = 0; i < arr.length; i++) { if (arr[i] < mn) mn = arr[i]; if (arr[i] > mx) mx = arr[i]; }
    if (!(mx - mn > 0.002)) return 0.5;
    var below = 0;
    for (i = 0; i < arr.length; i++) if (arr[i] < v - 0.0005) below++;
    return below / Math.max(1, arr.length);
  }

  function analyzeImage(img, partKey) {
    var base = toCanvas(img, 340);
    var d = base.data.data, w = base.w, h = base.h;

    /* 배경색 추정: 테두리 평균 */
    var br = 0, bg = 0, bb = 0, n = 0;
    function sample(x, y) {
      var i = (y * w + x) * 4;
      br += d[i]; bg += d[i + 1]; bb += d[i + 2]; n++;
    }
    var step = Math.max(1, Math.floor(w / 40));
    for (var x = 0; x < w; x += step) { sample(x, 1); sample(x, h - 2); }
    for (var y = 0; y < h; y += step) { sample(1, y); sample(w - 2, y); }
    br /= n; bg /= n; bb /= n;

    /* 전경 마스크 */
    var mask = new Uint8Array(w * h);
    var count = 0;
    for (var yy = 0; yy < h; yy++) {
      for (var xx = 0; xx < w; xx++) {
        var i2 = (yy * w + xx) * 4;
        var dr = d[i2] - br, dg = d[i2 + 1] - bg, db = d[i2 + 2] - bb;
        var dist = Math.sqrt(dr * dr + dg * dg + db * db);
        var lum = (d[i2] * 0.299 + d[i2 + 1] * 0.587 + d[i2 + 2] * 0.114);
        if (dist > 42 || lum < 40) { mask[yy * w + xx] = 1; count++; }
      }
    }
    var coverage = count / (w * h);

    /* 가장 큰 연결요소 */
    var label = new Int32Array(w * h), cur = 0, best = { size: 0, box: null };
    var stack = [];
    for (var p = 0; p < w * h; p++) {
      if (!mask[p] || label[p]) continue;
      cur++;
      stack.length = 0; stack.push(p);
      label[p] = cur;
      var minx = w, maxx = 0, miny = h, maxy = 0, size = 0;
      while (stack.length) {
        var q = stack.pop(); size++;
        var qx = q % w, qy = (q - qx) / w;
        if (qx < minx) minx = qx; if (qx > maxx) maxx = qx;
        if (qy < miny) miny = qy; if (qy > maxy) maxy = qy;
        var nb = [q - 1, q + 1, q - w, q + w];
        for (var k = 0; k < 4; k++) {
          var r2 = nb[k];
          if (r2 < 0 || r2 >= w * h) continue;
          if (k < 2 && Math.floor(r2 / w) !== qy) continue;
          if (mask[r2] && !label[r2]) { label[r2] = cur; stack.push(r2); }
        }
      }
      if (size > best.size) best = { size: size, box: [minx, miny, maxx - minx + 1, maxy - miny + 1], id: cur };
    }

    if (!best.box || best.size < (w * h) * 0.04) {
      return { ok: false, reason: '사진에서 모양의 윤곽을 찾지 못했어요. 단색 배경에서 한 가지만 크게 찍으면 더 정확합니다.' };
    }

    var bx = best.box[0], by = best.box[1], bw = best.box[2], bh = best.box[3];
    var target = best.id;
    var aspect = bw / bh; // 가로 / 세로

    /* 특정 행/열에서 전경 폭·구간 */
    function rowWidth(ratio) {
      var y = Math.min(h - 1, Math.round(by + bh * ratio));
      var l = -1, r = -1;
      for (var xx2 = bx; xx2 < bx + bw; xx2++) { if (label[y * w + xx2] === target) { if (l < 0) l = xx2; r = xx2; } }
      return l < 0 ? 0 : (r - l + 1);
    }
    function colTop(ratio) {
      var x2 = Math.min(w - 1, Math.round(bx + bw * ratio));
      for (var yy2 = by; yy2 < by + bh; yy2++) { if (label[yy2 * w + x2] === target) return yy2; }
      return by + bh;
    }
    function massInBand(top, bottom, left, right) {
      var c = 0;
      var x0 = Math.round(bx + bw * (left == null ? 0 : left));
      var x1 = Math.round(bx + bw * (right == null ? 1 : right));
      for (var yy3 = Math.round(by + bh * top); yy3 < Math.round(by + bh * bottom); yy3++) {
        for (var xx3 = x0; xx3 < x1; xx3++) if (label[yy3 * w + xx3] === target) c++;
      }
      return c;
    }

    /* 에지 (Sobel) */
    function gray(x2, y2) {
      var i3 = (y2 * w + x2) * 4;
      return d[i3] * 0.299 + d[i3 + 1] * 0.587 + d[i3 + 2] * 0.114;
    }
    function edgeDensity(x0, y0, x1, y1, thr) {
      var cnt = 0, tot = 0, sum = 0;
      if (x1 - x0 < 6 || y1 - y0 < 6) return { density: 0, mean: 0, total: 0 };
      for (var y4 = y0 + 1; y4 < y1 - 1; y4 += 2) {
        for (var x4 = x0 + 1; x4 < x1 - 1; x4 += 2) {
          if (label[y4 * w + x4] !== target) continue;
          var gx = gray(x4 + 1, y4) - gray(x4 - 1, y4);
          var gy = gray(x4, y4 + 1) - gray(x4, y4 - 1);
          var m = Math.abs(gx) + Math.abs(gy);
          sum += m; tot++;
          if (m > thr) cnt++;
        }
      }
      return { density: tot ? cnt / tot : 0, mean: tot ? sum / tot : 0, total: tot };
    }
    function bandDensity(t, b) {
      return edgeDensity(Math.round(bx + bw * 0.12), Math.round(by + bh * t), Math.round(bx + bw * 0.88), Math.round(by + bh * b), 36);
    }
    function bucket(p) { return p >= 0.75 ? 0 : p >= 0.5 ? 1 : p >= 0.25 ? 2 : 3; }
    function rankOf(key, vals, map) {
      var p = pct(vals[key], map);
      return p;
    }

    var result = { ok: true, coverage: Math.round(coverage * 100), aspect: Math.round(aspect * 100) / 100, traits: {}, metrics: [] };
    var metrics = result.metrics;
    metrics.push({ k: '화면 대비 피사체', v: Math.round(coverage * 100) + '%' });

    /* ============ 손금 : 9개 항목 자동 판정 ============ */
    if (partKey === 'hand') {
      /* 엄지 방향 : 손끝(위쪽) 구간에서 손바닥 중심까지의 여백이 큰 쪽이 엄지 쪽
         (엄지가 아래로 튀어나와 상자 폭을 넓히기 때문에 위쪽에는 그만큼 빈 공간이 생깁니다) */
      var topL = -1, topR = -1;
      for (var ty = Math.round(by + bh * 0.07); ty < Math.round(by + bh * 0.22); ty += 2) {
        for (var tx = bx; tx < bx + bw; tx++) {
          if (label[ty * w + tx] === target) { if (topL < 0 || tx < topL) topL = tx; if (tx > topR) topR = tx; }
        }
      }
      var thumbLeft;
      if (topL < 0) thumbLeft = massInBand(0.58, 0.95, 0, 0.5) > massInBand(0.58, 0.95, 0.5, 1);
      else thumbLeft = (topL - bx) >= ((bx + bw - 1) - topR);
      function xr(a, b) {
        var x1 = thumbLeft ? a : 1 - a;
        var x2 = thumbLeft ? b : 1 - b;
        return [Math.min(x1, x2), Math.max(x1, x2)];
      }
      function zoneDens(a, b, t, u) {
        var rr = xr(a, b);
        return edgeDensity(
          Math.round(bx + bw * rr[0]), Math.round(by + bh * t),
          Math.round(bx + bw * rr[1]), Math.round(by + bh * u), 36);
      }
      var Z = {
        heart: zoneDens(0.10, 0.92, 0.30, 0.46),
        head: zoneDens(0.10, 0.92, 0.46, 0.60),
        life: zoneDens(0.08, 0.42, 0.58, 0.94),
        fate: zoneDens(0.38, 0.62, 0.52, 0.94),
        sun: zoneDens(0.58, 0.78, 0.40, 0.88),
        money: zoneDens(0.80, 0.97, 0.44, 0.90),
        marriage: zoneDens(0.78, 0.98, 0.32, 0.46),
        health: zoneDens(0.52, 0.84, 0.56, 0.92)
      };
      var dkeys = ['life', 'head', 'heart', 'fate', 'sun', 'money', 'marriage', 'health'];
      var dvals = dkeys.map(function (k) { return Z[k].density; });
      var ORD = {
        life: ['long', 'double', 'short', 'broken'],
        head: ['long', 'straight', 'curved', 'down'],
        heart: ['long', 'high', 'short', 'wavy'],
        fate: ['clear', 'double', 'faint', 'broken'],
        sun: ['clear', 'branch', 'wavy', 'faint'],
        money: ['clear', 'forked', 'chained', 'none'],
        marriage: ['one', 'up', 'two', 'faint'],
        health: ['straight', 'curved', 'broken', 'none']
      };
      var rank = {};
      dkeys.forEach(function (k) {
        rank[k] = Z[k].total < 25 ? 0.5 : pct(Z[k].density, dvals);
        result.traits[k] = ORD[k][bucket(rank[k])];
      });

      /* 손바닥 형태 : 손바닥 폭 비율 · 손가락 비중 · 월구 질량 */
      var maxRW = 0, rwList = [];
      for (var ri = 0; ri < 40; ri++) {
        var rw = rowWidth((ri + 0.5) / 40);
        rwList.push(rw);
        if (rw > maxRW) maxRW = rw;
      }
      var palmTop = 0.30;
      for (var rj = 4; rj < 40; rj++) {
        if (rwList[rj] > maxRW * 0.68) { palmTop = (rj + 0.5) / 40; break; }
      }
      var palmW = rowWidth(0.72);
      var palmLen = Math.max(1, (0.95 - palmTop) * bh);
      var palmRatio = palmW / palmLen;
      var moonX = xr(0.55, 0.95);
      var moonMass = massInBand(0.70, 0.96, moonX[0], moonX[1]) / Math.max(1, best.size);
      var shapeId;
      if (palmRatio > 0.95) shapeId = 'wide';
      else if (palmTop > 0.40) shapeId = 'long';
      else if (moonMass > 0.17) shapeId = 'moon';
      else shapeId = 'square';
      result.traits.shape = shapeId;

      var topN = function (k) { return '상위 ' + Math.round((1 - rank[k]) * 100) + '%'; };
      metrics.push({ k: '손 안 선 세기(생명선)', v: topN('life') });
      metrics.push({ k: '두뇌선 · 감정선', v: topN('head') + ' · ' + topN('heart') });
      metrics.push({ k: '태양선(성공) · 재물선', v: topN('sun') + ' · ' + topN('money') });
      metrics.push({ k: '운명선 · 결혼선', v: topN('fate') + ' · ' + topN('marriage') });
      metrics.push({ k: '건강선 · 손바닥 폭', v: topN('health') + ' · ' + Math.round(palmRatio * 100) + '%' });
      metrics.push({ k: '엄지 방향', v: thumbLeft ? '엄지가 왼쪽' : '엄지가 오른쪽' });
      return Object.assign(result, { typeId: result.traits.money, confidence: coverage > 0.10 && coverage < 0.92 ? '높음' : '보통' });
    }

    /* ============ 관상 : 7개 항목 자동 판정 ============ */
    if (partKey === 'face') {
      var wTop = rowWidth(0.20), wMid = rowWidth(0.50), wLow = rowWidth(0.82);
      var maxW = Math.max(wTop, wMid, wLow, 1);
      var jaw = wTop ? wLow / wTop : 1;
      var t1 = massInBand(0, 0.333), t2 = massInBand(0.333, 0.666), t3 = massInBand(0.666, 1);
      var sum3 = (t1 + t2 + t3) || 1;
      var shapeId2;
      if (jaw < 0.7) shapeId2 = 'inverted';
      else if (aspect < 0.66) shapeId2 = 'long';
      else if (aspect > 0.82 && jaw > 0.88) shapeId2 = 'round';
      else if (jaw > 0.94) shapeId2 = 'square';
      else shapeId2 = 'egg';
      result.traits.shape = shapeId2;

      var fw = wTop / maxW;
      result.traits.forehead = fw > 0.88 ? 'broad' : fw > 0.74 ? 'high' : fw > 0.58 ? 'normal' : 'narrow';

      var B = {
        forehead: bandDensity(0.06, 0.24),
        brow: bandDensity(0.24, 0.34),
        eye: bandDensity(0.34, 0.48),
        nose: bandDensity(0.44, 0.62),
        cheek: bandDensity(0.42, 0.58),
        mouth: bandDensity(0.66, 0.86)
      };
      var bkeys = ['forehead', 'brow', 'eye', 'nose', 'cheek', 'mouth'];
      var bvals = bkeys.map(function (k) { return B[k].density; });
      var bi = {}; bkeys.forEach(function (k) { bi[k] = pct(B[k].density, bvals); });

      result.traits.brow = bi.brow >= 0.70 ? 'thick' : bi.brow >= 0.45 ? 'arch' : bi.brow >= 0.22 ? 'straight' : 'sparse';

      var eyeTop = massInBand(0.34, 0.41), eyeBot = massInBand(0.41, 0.48);
      var eyeW = rowWidth(0.40) / maxW;
      result.traits.eyes = bi.eye >= 0.68 ? 'big'
        : eyeW < 0.62 ? 'long'
        : eyeTop > eyeBot * 1.12 ? 'up' : 'down';

      var nr = rowWidth(0.52) / maxW;
      result.traits.nose = nr > 0.38 ? 'wide'
        : nr > 0.28 ? (bi.nose >= 0.5 ? 'round' : 'high')
        : 'small';

      var cr = wMid / maxW;
      result.traits.cheek = cr > 0.97 ? 'strong' : cr > 0.82 ? 'normal' : 'slim';

      var mw = wLow / maxW;
      result.traits.mouth = mw > 0.72 ? 'full' : mw > 0.55 ? 'thin' : (jaw > 0.95 ? 'square' : 'roundjaw');

      metrics.push({ k: '이마 / 턱 너비 비', v: Math.round(fw * 100) + '% · ' + Math.round(jaw * 100) + '%' });
      metrics.push({ k: '삼정 비율 (상·중·하)', v: Math.round(t1 / sum3 * 100) + ' · ' + Math.round(t2 / sum3 * 100) + ' · ' + Math.round(t3 / sum3 * 100) + '%' });
      metrics.push({ k: '얼굴 가로/세로', v: (Math.round(aspect * 100) / 100) + ' : 1' });
      metrics.push({ k: '눈썹 · 눈 선 세기', v: Math.round(bi.brow * 100) + '% · ' + Math.round(bi.eye * 100) + '%' });
      return Object.assign(result, { typeId: shapeId2, confidence: coverage > 0.12 && coverage < 0.9 ? '높음' : '보통' });
    }

    /* ============ 귀상 : 3개 항목 자동 판정 ============ */
    if (partKey === 'ear') {
      var hw = bh / Math.max(bw, 1);
      result.traits.size = hw > 2.05 ? 'big' : hw < 1.28 ? 'small' : 'standard';
      var lobRatio = rowWidth(0.9) / Math.max(rowWidth(0.35), 1);
      result.traits.lobe = lobRatio > 0.86 ? 'thick' : lobRatio > 0.62 ? 'long' : lobRatio > 0.42 ? 'thin' : 'none';
      var topMass = massInBand(0, 0.5), botMass = massInBand(0.5, 1);
      result.traits.pos = topMass > botMass * 1.15 ? 'high' : topMass > botMass * 0.88 ? 'mid' : 'low';
      metrics.push({ k: '세로/가로 비', v: (Math.round(hw * 100) / 100) + ' : 1' });
      metrics.push({ k: '귓불 너비 비', v: (Math.round(lobRatio * 100) / 100) + ' : 1' });
      metrics.push({ k: '위/아래 질량', v: Math.round(topMass / Math.max(1, botMass) * 100) + '%' });
      return Object.assign(result, { typeId: result.traits.size, confidence: coverage > 0.06 && coverage < 0.85 ? '높음' : '보통' });
    }

    /* ============ 족상 : 3개 항목 자동 판정 ============ */
    var vertical = bh >= bw;
    var ballW = vertical ? rowWidth(0.3) : rowWidth(0.7);
    var lengthPx = vertical ? bh : bw;
    var wRatio = ballW / Math.max(lengthPx, 1);
    result.traits.width = wRatio > 0.40 ? 'wide' : wRatio > 0.30 ? 'normal' : 'narrow';

    var profile = [];
    var cols = 24;
    for (var c2 = 0; c2 < cols; c2++) {
      var ratio2 = (c2 + 0.5) / cols;
      profile.push(vertical ? (colTop(ratio2) - by) / Math.max(bh, 1) : 1);
    }
    var bestRatio = 0, bestVali = 1;
    for (var c3 = 0; c3 < cols; c3++) {
      if (profile[c3] < bestVali) { bestVali = profile[c3]; bestRatio = (c3 + 0.5) / cols; }
    }
    if (wRatio > 0.46) result.traits.toe = 'wide';
    else if (bestRatio < 0.3 || bestRatio > 0.7) result.traits.toe = 'egypt';
    else if (bestRatio > 0.3 && bestRatio < 0.46) result.traits.toe = 'greek';
    else result.traits.toe = 'roman';

    var maxRW2 = 0;
    for (var rr2 = 0; rr2 < 30; rr2++) { var rw2 = rowWidth((rr2 + 0.5) / 30); if (rw2 > maxRW2) maxRW2 = rw2; }
    var midRatio = rowWidth(0.55) / Math.max(maxRW2, 1);
    result.traits.arch = midRatio < 0.60 ? 'high' : midRatio < 0.78 ? 'mid' : 'flat';

    metrics.push({ k: '발볼 / 발 길이', v: Math.round(wRatio * 100) + '%' });
    metrics.push({ k: '가장 긴 발가락 위치', v: Math.round(bestRatio * 100) + '% (좌→우)' });
    metrics.push({ k: '가운데 폭 / 최대 폭', v: Math.round(midRatio * 100) + '%' });
    metrics.push({ k: '방향', v: vertical ? '세로로 선 사진' : '가로로 누운 사진' });
    return Object.assign(result, { typeId: result.traits.toe, confidence: wRatio > 0.15 && wRatio < 0.8 ? '높음' : '보통' });
  }

  global.Physio = {
    PARTS: PARTS,
    loadImageFile: loadImageFile,
    analyzeImage: analyzeImage,
    palmLine: palmLine,
    palmShape: palmShape
  };
})(typeof window !== 'undefined' ? window : globalThis);
