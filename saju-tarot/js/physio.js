/* ==========================================================================
   단비 사주·타로 — 손금·관상·귀상·족상 (도해 선택 + 브라우저 사진 분석)
   사진은 서버로 전송되지 않습니다. FileReader + Canvas로만 처리합니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var GOLD = '#D4AF37', IVORY = '#F5EEDC';

  /* ---------- SVG 도해 ---------- */
  function wrap(inner, label) {
    return '<svg viewBox="0 0 100 100" class="ph-svg" role="img" aria-label="' + (label || '') + '">' +
      '<g fill="none" stroke="' + GOLD + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + inner + '</g></svg>';
  }

  var PALM = '<path d="M32 84 C26 70 26 56 28 44 C29 38 33 36 35 42 L37 54 L38 34 C38 27 44 26 45 33 L47 52 L49 28 C49 21 55 21 56 28 L57 52 L60 33 C60 26 66 27 66 34 L65 58 C66 72 60 84 50 86 Z" stroke-opacity=".3" stroke-width="1.2"/>';

  function palmLine(lineKey, variant) {
    var paths = {
      life: {
        long: '<path d="M38 40 C34 54 36 70 46 82" stroke-width="2.6"/>',
        short: '<path d="M38 42 C35 54 39 64 44 70" stroke-width="2.6"/>',
        broken: '<path d="M38 40 C35 50 36 58 40 64" stroke-width="2.6"/><path d="M42 70 C45 76 48 80 52 82" stroke-width="2.6"/>',
        double: '<path d="M38 40 C34 54 36 70 46 82" stroke-width="2.6"/><path d="M31 44 C27 58 30 72 40 82" stroke-width="1.4" stroke-opacity=".8"/>'
      },
      head: {
        straight: '<path d="M28 50 L62 48" stroke-width="2.6"/>',
        curved: '<path d="M28 50 C40 48 52 50 60 56" stroke-width="2.6"/>',
        down: '<path d="M28 50 C40 48 52 56 58 66" stroke-width="2.6"/>',
        long: '<path d="M28 50 C48 48 64 52 70 60" stroke-width="2.6"/>'
      },
      heart: {
        long: '<path d="M28 44 C40 40 52 36 64 32" stroke-width="2.6"/>',
        short: '<path d="M46 46 L62 40" stroke-width="2.6"/>',
        wavy: '<path d="M28 44 C36 40 40 46 46 42 C52 38 56 44 62 38" stroke-width="2.6"/>',
        high: '<path d="M30 44 C40 36 50 28 58 24" stroke-width="2.6"/>'
      },
      money: {
        clear: '<path d="M58 74 L58 50" stroke-width="2.6"/>',
        double: '<path d="M58 74 L58 50" stroke-width="2.6"/><path d="M63 74 L63 54" stroke-width="1.4" stroke-opacity=".85"/>',
        faint: '<path d="M58 72 L58 54" stroke-width="1.2" stroke-dasharray="3 3"/>',
        none: '<circle cx="58" cy="62" r="1.6" stroke-width="1"/><circle cx="58" cy="56" r="1.6" stroke-width="1"/><circle cx="58" cy="50" r="1.6" stroke-width="1"/>'
      }
    };
    var p = paths[lineKey] && paths[lineKey][variant];
    return wrap(PALM + '<g stroke="#FFE9A8" stroke-linecap="round" stroke-width="2.6">' + (p || '') + '</g>', lineKey + ' ' + variant);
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
    calc: '<path d="M48 24 C66 24 72 40 70 54 C68 70 58 78 50 76 C44 74 42 68 44 62 C46 57 50 56 52 60" stroke-width="2"/>',
    donkey: '<path d="M34 34 C50 26 66 28 70 44 C74 60 68 74 56 78 C48 80 42 76 44 70 C46 65 52 64 56 67" stroke-width="2"/><path d="M34 34 L28 26" stroke-opacity=".8"/>'
  };

  var FEET = {
    egypt: '<path d="M50 20 C58 20 64 26 64 36 L64 60 C64 78 60 88 50 88 C40 88 36 78 36 60 L36 40 C36 28 42 20 50 20 Z"/><path d="M38 30 L38 22 M44 24 L44 18 M50 22 L50 16 M56 24 L56 20 M62 28 L62 24" stroke-width="1.4"/>',
    greek: '<path d="M50 24 C58 24 64 30 64 40 L64 62 C64 80 60 88 50 88 C40 88 36 80 36 62 L36 42 C36 30 42 24 50 24 Z"/><path d="M38 28 L38 34 M44 22 L44 16 M50 24 L50 18 M56 26 L56 22 M62 30 L62 26" stroke-width="1.4"/>',
    roman: '<path d="M50 26 C58 26 64 32 64 42 L64 64 C64 80 60 88 50 88 C40 88 36 80 36 64 L36 44 C36 32 42 26 50 26 Z"/><path d="M38 30 L38 22 M44 28 L44 20 M50 26 L50 18 M56 28 L56 20 M62 30 L62 22" stroke-width="1.4"/>',
    wide: '<path d="M50 24 C62 24 72 32 72 44 L72 66 C72 82 62 88 50 88 C38 88 28 82 28 66 L28 44 C28 32 38 24 50 24 Z"/><path d="M34 30 L34 24 M40 26 L40 20 M46 24 L46 18 M52 24 L52 18 M58 26 L58 20" stroke-width="1.4"/>',
    narrow: '<path d="M50 22 C56 22 60 28 60 38 L60 62 C60 80 56 90 50 90 C44 90 40 80 40 62 L40 40 C40 28 44 22 50 22 Z"/><path d="M42 28 L42 22 M47 24 L47 18 M52 24 L52 18 M57 26 L57 22" stroke-width="1.4"/>'
  };

  /* ---------- 부위별 데이터 ---------- */
  var PARTS = [
    {
      key: 'hand', icon: '🖐️', title: '손금', sub: '생명선 · 두뇌선 · 감정선 · 재물선',
      intro: '손바닥을 펴고 가장 뚜렷하게 보이는 선 모양을 골라 주세요.',
      traits: [
        { key: 'life', name: '생명선', hint: '엄지와 검지 사이에서 손목으로 내려가는 선',
          options: [
            { id: 'long', label: '길고 선명함', svg: palmLine('life', 'long'),
              read: '체력과 생명력이 좋은 편입니다. 오래 버티는 힘이 있어 늦게 시작한 일도 결국 해냅니다. 다만 잘 버티는 만큼 무리해도 모르니 정기 검진을 챙기세요.' },
            { id: 'short', label: '짧고 힘있음', svg: palmLine('life', 'short'),
              read: '에너지를 아껴 쓰는 효율형입니다. 길게 늘어놓기보다 짧고 강하게 몰아붙일 때 성과가 납니다. 휴식도 일정처럼 정해 두면 좋습니다.' },
            { id: 'broken', label: '중간에 끊김', svg: palmLine('life', 'broken'),
              read: '체력의 기복이 있는 손금입니다. 큰일을 앞두고 몸이 먼저 신호를 보내니, 무리한 일정은 나눠 잡으세요. 이직·이사 같은 전환점이 체력 관리와 함께 옵니다.' },
            { id: 'double', label: '이중선(보호선)', svg: palmLine('life', 'double'),
              read: '위기마다 도와주는 사람이 나타나는 손금입니다. 혼자 해결하려 하지 말고 손을 내밀면 일이 풀립니다. 가족·친구의 조언을 가볍게 넘기지 마세요.' }
          ] },
        { key: 'head', name: '두뇌선', hint: '엄지와 검지 사이에서 손바닥을 가로지르는 선',
          options: [
            { id: 'straight', label: '곧게 뻗음', svg: palmLine('head', 'straight'),
              read: '논리와 현실 감각이 강한 사고형입니다. 숫자와 조건이 분명할 때 판단이 빠릅니다. 다만 사람의 감정을 계산으로 넘기지 않도록 주의하세요.' },
            { id: 'curved', label: '완만한 곡선', svg: palmLine('head', 'curved'),
              read: '이성과 감성이 균형을 이룬 손금입니다. 상황을 읽고 적당히 맞추는 능력이 좋아 어떤 조직에서도 살아남습니다.' },
            { id: 'down', label: '아래로 휘어짐', svg: palmLine('head', 'down'),
              read: '상상력과 감수성이 뛰어난 창작형입니다. 기획·글·디자인에서 남다른 결과가 나옵니다. 생각이 많아 결정이 늦어지는 습관만 잡으면 좋습니다.' },
            { id: 'long', label: '길고 손날까지', svg: palmLine('head', 'long'),
              read: '생각이 깊고 분석적인 손금입니다. 한 분야를 파고드는 힘이 있어 전문직에 어울립니다. 머릿속에서 끝내지 말고 글로 꺼내면 성과가 됩니다.' }
          ] },
        { key: 'heart', name: '감정선', hint: '새끼손가락 아래에서 시작해 검지 쪽으로 가는 선',
          options: [
            { id: 'long', label: '길고 위로 휨', svg: palmLine('heart', 'long'),
              read: '감정 표현이 풍부하고 사람을 깊이 사랑하는 손금입니다. 좋아하는 마음이 쉽게 드러나 인연이 많습니다. 상처를 오래 담아 두지만 않으면 관계운이 좋습니다.' },
            { id: 'short', label: '짧고 곧음', svg: palmLine('heart', 'short'),
              read: '감정을 정리하는 데 능한 쿨한 손금입니다. 썸에서 밀당보다 확실한 태도를 좋아합니다. 무뚝뚝해 보일 수 있으니 한마디 표현을 더하세요.' },
            { id: 'wavy', label: '물결형', svg: palmLine('heart', 'wavy'),
              read: '감정의 파도가 큰 손금입니다. 기분에 따라 관계의 온도가 달라지니, 중요한 대화는 마음이 가라앉았을 때 하세요.' },
            { id: 'high', label: '검지 쪽으로 높이', svg: palmLine('heart', 'high'),
              read: '이상이 높고 진지한 사랑을 하는 손금입니다. 아무나 마음을 주지 않지만 한 번 주면 깊습니다. 기대치를 조금만 낮추면 훨씬 편안해집니다.' }
          ] },
        { key: 'money', name: '재물선(태양선)', hint: '약지 아래로 세로로 올라가는 선',
          options: [
            { id: 'clear', label: '선명한 한 줄', svg: palmLine('money', 'clear'),
              read: '재능을 돈으로 바꾸는 감각이 있는 손금입니다. 이름이 알려지면 수입이 따라오는 구조라, 실력을 드러내는 일을 미루지 마세요.' },
            { id: 'double', label: '두 줄', svg: palmLine('money', 'double'),
              read: '부수입이 여러 갈래인 손금입니다. 본업 외에 콘텐츠·강의·판매를 함께 가져가면 재산이 빨리 늘어납니다. 관리할 장부는 꼭 하나로 합치세요.' },
            { id: 'faint', label: '흐릿함', svg: palmLine('money', 'faint'),
              read: '재물선이 아직 옅은 손금입니다. 재능이 없는 게 아니라 드러나지 않았을 뿐입니다. 작은 결과물을 꾸준히 내놓으면 선이 진해지듯 수입도 따라옵니다.' },
            { id: 'none', label: '잘 안 보임', svg: palmLine('money', 'none'),
              read: '재물선이 희미한 편입니다. 한곳에 몰기보다 안정적인 수입 구조를 먼저 만드는 게 맞습니다. 적립과 자동이체가 이 손금의 답입니다.' }
          ] }
      ],
      summary: function (sel) {
        var life = sel.life, head = sel.head, heart = sel.heart, money = sel.money;
        var headline = (head === 'down' || head === 'long') && (heart === 'long' || heart === 'high')
          ? '감성과 상상력으로 승부하는 창작형 손' 
          : (life === 'long' && money === 'clear') ? '체력과 재능을 함께 가진 성취형 손'
          : (head === 'straight' && heart === 'short') ? '논리와 결단으로 움직이는 실무형 손'
          : '균형과 감각을 함께 갖춘 올라운더 손';
        return { headline: headline, tags: ['#손금', head === 'straight' ? '#논리파' : '#감성파', money === 'clear' || money === 'double' ? '#재테크감각' : '#차근차근'] };
      }
    },
    {
      key: 'face', icon: '👤', title: '관상', sub: '얼굴형 · 눈 · 코(재물궁) · 입·턱(말년궁)',
      intro: '정면 얼굴을 떠올리며 가장 가까운 모양을 골라 주세요. 삼정(三停)의 균형도 함께 봅니다.',
      traits: [
        { key: 'shape', name: '얼굴형', hint: '정면에서 본 얼굴 윤곽',
          options: [
            { id: 'round', label: '둥근형', svg: wrap(FACES.round, '둥근형'),
              read: '인복이 많고 사람을 편안하게 만드는 관상입니다. 친화력이 무기라 영업·서비스·강의에서 강합니다. 다만 정에 약해 거절을 못 하는 점은 보완하세요.' },
            { id: 'egg', label: '계란형', svg: wrap(FACES.egg, '계란형'),
              read: '가장 균형 잡힌 관상으로, 어디에나 무난하게 어울립니다. 초년·중년·말년의 흐름이 고르게 이어집니다. 튀지 않아도 오래 인정받는 타입입니다.' },
            { id: 'square', label: '각진형', svg: wrap(FACES.square, '각진형'),
              read: '의지가 강하고 책임감이 큰 관상입니다. 힘든 일을 맡아 끝내는 힘이 있어 조직에서 중책을 맡습니다. 고집과 융통성 부족만 조심하면 큰 그릇입니다.' },
            { id: 'long', label: '긴형', svg: wrap(FACES.long, '긴형'),
              read: '생각이 깊고 이상이 높은 관상입니다. 한 분야를 오래 파고들어 전문가가 되는 길이 맞습니다. 머리로만 살지 말고 몸을 움직여야 균형이 잡힙니다.' },
            { id: 'inverted', label: '역삼각형', svg: wrap(FACES.inverted, '역삼각형'),
              read: '이마가 넓고 턱이 갸름한 지적 관상입니다. 머리가 빠르고 감각이 좋아 기획·창작에 강합니다. 초년에 비해 말년은 관리가 필요하니 노후 준비를 일찍 시작하세요.' }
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
        { key: 'mouth', name: '입·턱 (말년궁)', hint: '입술 두께와 턱의 형태',
          options: [
            { id: 'full', label: '도톰한 입술', svg: wrap('<path d="M30 46 C40 40 60 40 70 46 C60 54 40 54 30 46 Z"/><path d="M30 52 C42 60 58 60 70 52" stroke-opacity=".7"/>', '도톰한 입'),
              read: '정이 많고 표현이 따뜻한 입입니다. 사람을 먹이고 챙기는 복이 있어 대인운이 좋습니다. 감정에 휩쓸려 말이 앞서는 순간만 조심하세요.' },
            { id: 'thin', label: '얇고 선명한 입술', svg: wrap('<path d="M28 50 C40 44 60 44 72 50 C60 56 40 56 28 50 Z"/>', '얇은 입'),
              read: '말이 정확하고 감정에 휘둘리지 않는 입입니다. 협상과 계약에서 강하고, 할 말은 하는 편입니다. 차갑게 들리지 않도록 한마디 덧붙이면 완벽합니다.' },
            { id: 'square', label: '각진 턱', svg: wrap('<path d="M26 34 C26 60 38 78 50 78 C62 78 74 60 74 34"/><path d="M40 46 L44 46 M56 46 L60 46" stroke-opacity=".6"/><path d="M40 74 L60 74" stroke-opacity=".7"/>', '각진 턱'),
              read: '말년에 힘이 실리는 턱입니다. 의지가 강하고 끝까지 책임지는 힘이 있어 나이가 들수록 신뢰가 쌓입니다. 초년의 고생이 말년의 자산이 되는 관상입니다.' },
            { id: 'roundjaw', label: '둥근 턱', svg: wrap('<path d="M28 34 C28 62 38 80 50 80 C62 80 72 62 72 34"/><path d="M40 46 L44 46 M56 46 L60 46" stroke-opacity=".6"/><path d="M46 60 C48 63 52 63 54 60" stroke-opacity=".7"/>', '둥근 턱'),
              read: '말년이 편안하고 사람에게 둘러싸이는 턱입니다. 성격이 원만해 나이 들수록 인복이 늘어납니다. 다만 편안함에 안주하지 않도록 새 목표를 계속 만드세요.' }
          ] }
      ],
      summary: function (sel) {
        var headline = (sel.shape === 'round' || sel.mouth === 'full') ? '사람으로 복을 부르는 인복형 관상'
          : (sel.nose === 'round' || sel.nose === 'wide') ? '재물을 담는 그릇이 큰 재복형 관상'
          : (sel.eyes === 'long' || sel.shape === 'inverted') ? '꿰뚫어 보는 지적 관상'
          : '균형과 신뢰의 정통 관상';
        return { headline: headline, tags: ['#관상', sel.eyes === 'long' ? '#통찰력' : '#친화력', sel.nose === 'small' ? '#실속형' : '#재물복'] };
      }
    },
    {
      key: 'ear', icon: '👂', title: '귀상', sub: '크기 · 귓불 · 위치',
      intro: '거울을 보고 귀의 크기와 귓불을 확인해 보세요. 귀는 복덕과 초년운을 보는 자리입니다.',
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
        { key: 'lobe', name: '귓불', hint: '귀 아래쪽 살의 두께',
          options: [
            { id: 'thick', label: '두툼한 귓불(부처귀)', svg: wrap('<path d="M46 22 C68 22 76 40 74 56 C72 74 60 84 50 82 C42 80 38 72 40 64 C42 57 48 54 52 57 C55 60 54 65 51 68" stroke-width="2"/><path d="M50 68 C56 66 62 70 60 76 C58 82 48 82 46 76 C45 72 47 69 50 68 Z" stroke-width="2"/>', '두툼한 귓불'),
              read: '복덕이 두툼한 귀입니다. 먹을 복과 사람의 복이 함께 있어 늘 누군가가 도와줍니다. 재물이 들어오는 문이 넓으니, 나누는 만큼 더 커집니다.' },
            { id: 'thin', label: '얇은 귓불(칼귀)', svg: wrap('<path d="M48 22 C68 22 76 40 74 56 C72 72 60 80 50 78 C44 77 42 72 44 68" stroke-width="2"/><path d="M50 70 L62 70" stroke-opacity=".7"/>', '얇은 귓불'),
              read: '결단이 빠르고 승부에 강한 귀입니다. 맺고 끊음이 확실해 전문직·영업에서 두각을 나타냅니다. 다만 인정이 부족해 보일 수 있어 말끝을 부드럽게 하세요.' },
            { id: 'none', label: '귓불이 작음', svg: wrap('<path d="M48 24 C68 24 74 42 72 56 C70 70 60 78 52 76 C46 75 45 70 47 66" stroke-width="2"/><path d="M52 70 C56 70 58 73 57 76" stroke-width="1.4" stroke-opacity=".7"/>', '작은 귓불'),
              read: '혼자 힘으로 일어서는 귀입니다. 초년보다 중년 이후에 운이 트이는 흐름이라, 젊을 때의 고생을 두려워하지 마세요. 말년이 편안한 귀상입니다.' },
            { id: 'long', label: '늘어진 귓불', svg: wrap('<path d="M46 22 C68 22 76 40 74 56 C72 74 60 86 50 84 C42 82 38 74 40 66" stroke-width="2"/><path d="M44 76 C44 84 52 88 58 84 C62 81 60 76 54 76" stroke-width="2"/>', '늘어진 귓불'),
              read: '장수와 복을 상징하는 귀입니다. 성격이 너그럽고 사람을 오래 품으며, 나이 들수록 주변이 풍성해집니다. 다만 베푸는 만큼 자기 몫도 챙기세요.' }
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
    },
    {
      key: 'foot', icon: '🦶', title: '족상', sub: '발가락형 · 발볼 · 아치',
      intro: '맨발을 바닥에 두고 위에서 내려다본 모양을 떠올려 보세요.',
      traits: [
        { key: 'toe', name: '발가락형', hint: '가장 긴 발가락의 위치',
          options: [
            { id: 'egypt', label: '이집트형 (엄지가 가장 김)', svg: wrap(FEET.egypt, '이집트형'),
              read: '리더십과 추진력이 강한 발입니다. 앞장서서 길을 열고 결정을 내리는 자리에 어울립니다. 혼자 다 짊어지려는 습관만 내려놓으면 주변에 사람이 모입니다.' },
            { id: 'greek', label: '그리스형 (검지가 가장 김)', svg: wrap(FEET.greek, '그리스형'),
              read: '미적 감각과 창의성이 뛰어난 발입니다. 예술·디자인·기획에서 남다른 결과를 냅니다. 이상이 높아 현실과 부딪히니 작은 성취를 챙기세요.' },
            { id: 'roman', label: '로마형 (길이가 비슷함)', svg: wrap(FEET.roman, '로마형'),
              read: '균형과 협력이 강점인 발입니다. 여러 사람과 고르게 어울리며 팀에서 신뢰를 받습니다. 튀지 않아 인정이 늦지만 결국 가장 오래갑니다.' },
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
            { id: 'high', label: '높은 아치', svg: wrap('<path d="M46 20 C56 20 62 28 62 40 L62 62 C62 80 56 90 50 90 C44 90 38 80 38 62 L38 40 C38 28 44 20 46 20 Z"/><path d="M40 78 C46 66 54 66 60 78" stroke-width="2"/>', '높은 아치'),
              read: '혼자서도 잘 걷는 발입니다. 독립심이 강하고 자기 길을 스스로 개척합니다. 남에게 기대는 일을 어려워해 혼자 짐을 지지 않도록 하세요.' },
            { id: 'mid', label: '보통 아치', svg: wrap('<path d="M46 20 C56 20 62 28 62 40 L62 62 C62 80 56 90 50 90 C44 90 38 80 38 62 L38 40 C38 28 44 20 46 20 Z"/><path d="M40 80 C46 72 54 72 60 80" stroke-width="1.4" stroke-opacity=".7"/>', '보통 아치'),
              read: '균형 잡힌 발입니다. 무리하지 않고 꾸준히 가는 편이라 건강과 재물 모두 안정적입니다.' },
            { id: 'flat', label: '평발(낮은 아치)', svg: wrap('<path d="M46 20 C56 20 62 28 62 40 L62 62 C62 80 56 90 50 90 C44 90 38 80 38 62 L38 40 C38 28 44 20 46 20 Z"/><path d="M38 82 L62 82" stroke-width="1.4"/>', '평발'),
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
    }
  ];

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

  function analyzeImage(img, partKey) {
    var base = toCanvas(img, 320);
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

    /* 특정 행/열에서 전경 폭 구하기 */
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
    function massInBand(top, bottom) {
      var c = 0;
      for (var yy3 = Math.round(by + bh * top); yy3 < Math.round(by + bh * bottom); yy3++) {
        for (var xx3 = bx; xx3 < bx + bw; xx3++) if (label[yy3 * w + xx3] === target) c++;
      }
      return c;
    }

    /* 에지 밀도 (Sobel) */
    function gray(x2, y2) {
      var i3 = (y2 * w + x2) * 4;
      return d[i3] * 0.299 + d[i3 + 1] * 0.587 + d[i3 + 2] * 0.114;
    }
    function edgeDensity(x0, y0, x1, y1, thr) {
      var cnt = 0, tot = 0, sum = 0;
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

    var aspect = bw / bh; // 가로 / 세로
    var metrics = [];
    var result = { ok: true, coverage: Math.round(coverage * 100), aspect: Math.round(aspect * 100) / 100 };
    metrics.push({ k: '화면 대비 피사체', v: Math.round(coverage * 100) + '%' });
    metrics.push({ k: '가로 : 세로 비율', v: (Math.round(aspect * 100) / 100) + ' : 1' });

    if (partKey === 'face') {
      var wTop = rowWidth(0.22), wMid = rowWidth(0.5), wLow = rowWidth(0.84);
      var jaw = wTop ? wLow / wTop : 1;
      var t1 = massInBand(0, 0.333), t2 = massInBand(0.333, 0.666), t3 = massInBand(0.666, 1);
      var sum3 = (t1 + t2 + t3) || 1;
      var typeId;
      if (jaw < 0.7) typeId = 'inverted';
      else if (aspect < 0.66) typeId = 'long';
      else if (aspect > 0.82 && jaw > 0.88) typeId = 'round';
      else if (jaw > 0.94) typeId = 'square';
      else typeId = 'egg';
      metrics.push({ k: '이마 / 턱 너비 비', v: (Math.round(jaw * 100) / 100) + '' });
      metrics.push({ k: '삼정 비율 (상·중·하)', v: Math.round(t1 / sum3 * 100) + ' · ' + Math.round(t2 / sum3 * 100) + ' · ' + Math.round(t3 / sum3 * 100) + '%' });
      metrics.push({ k: '가로/세로 비율', v: Math.round(aspect * 100) / 100 + '' });
      return Object.assign(result, { typeId: typeId, metrics: metrics, confidence: coverage > 0.12 && coverage < 0.9 ? '높음' : '보통' });
    }

    if (partKey === 'hand') {
      var mid0 = edgeDensity(Math.round(bx + bw * 0.15), Math.round(by + bh * 0.3), Math.round(bx + bw * 0.85), Math.round(by + bh * 0.75), 40);
      var upper = edgeDensity(Math.round(bx + bw * 0.15), Math.round(by + bh * 0.28), Math.round(bx + bw * 0.85), Math.round(by + bh * 0.5), 40);
      var lower = edgeDensity(Math.round(bx + bw * 0.15), Math.round(by + bh * 0.5), Math.round(bx + bw * 0.85), Math.round(by + bh * 0.8), 40);
      var typeId2;
      var dens = mid0.density;
      if (dens > 0.24) typeId2 = 'double';
      else if (dens > 0.15) typeId2 = 'clear';
      else if (dens > 0.08) typeId2 = 'faint';
      else typeId2 = 'none';
      metrics.push({ k: '손바닥 선 밀도', v: Math.round(dens * 100) + '%' });
      metrics.push({ k: '위쪽(감정·두뇌선) 대비', v: Math.round(upper.density * 100) + '%' });
      metrics.push({ k: '아래쪽(생명·운명선) 대비', v: Math.round(lower.density * 100) + '%' });
      metrics.push({ k: '손 전체 가로/세로', v: Math.round(aspect * 100) / 100 + '' });
      return Object.assign(result, { typeId: typeId2, metrics: metrics, confidence: coverage > 0.1 && coverage < 0.9 ? '높음' : '보통', handBias: upper.density > lower.density ? 'upper' : 'lower' });
    }

    if (partKey === 'ear') {
      var lobRatio = rowWidth(0.9) / Math.max(rowWidth(0.35), 1);
      var hw = bh / Math.max(bw, 1);
      var typeId3;
      if (hw > 2.1) typeId3 = 'big';
      else if (lobRatio > 0.86) typeId3 = 'thick';
      else if (lobRatio < 0.55) typeId3 = 'thin';
      else typeId3 = 'standard';
      metrics.push({ k: '세로/가로 비', v: Math.round(hw * 100) / 100 + '' });
      metrics.push({ k: '귓불 너비 비', v: Math.round(lobRatio * 100) / 100 + '' });
      return Object.assign(result, { typeId: typeId3, metrics: metrics, confidence: coverage > 0.06 && coverage < 0.85 ? '높음' : '보통' });
    }

    /* foot */
    var vertical = bh >= bw;
    var ballW = vertical ? rowWidth(0.3) : rowWidth(0.7);
    var lengthPx = vertical ? bh : bw;
    var wRatio = ballW / Math.max(lengthPx, 1);
    var profile = [];
    var cols = 24;
    for (var c2 = 0; c2 < cols; c2++) {
      var ratio2 = (c2 + 0.5) / cols;
      profile.push(vertical ? (colTop(ratio2) - by) / Math.max(bh, 1) : 1);
    }
    // 발가락 쪽(위 25%)에서 가장 윗쪽에 있는 발가락 위치
    var bestRatio = 0, bestVali = 1;
    for (var c3 = 0; c3 < cols; c3++) {
      if (profile[c3] < bestVali) { bestVali = profile[c3]; bestRatio = (c3 + 0.5) / cols; }
    }
    var typeId4;
    if (wRatio > 0.46) typeId4 = 'wide';
    else if (bestRatio < 0.3 || bestRatio > 0.7) typeId4 = 'egypt';
    else if (bestRatio > 0.3 && bestRatio < 0.46) typeId4 = 'greek';
    else typeId4 = 'roman';
    metrics.push({ k: '발볼 / 발 길이', v: Math.round(wRatio * 100) + '%' });
    metrics.push({ k: '가장 긴 발가락 위치', v: Math.round(bestRatio * 100) + '% (좌→우)' });
    metrics.push({ k: '방향', v: vertical ? '세로로 선 사진' : '가로로 누운 사진' });
    return Object.assign(result, { typeId: typeId4, metrics: metrics, confidence: wRatio > 0.15 && wRatio < 0.8 ? '높음' : '보통' });
  }

  global.Physio = {
    PARTS: PARTS,
    loadImageFile: loadImageFile,
    analyzeImage: analyzeImage,
    palmLine: palmLine
  };
})(typeof window !== 'undefined' ? window : globalThis);
