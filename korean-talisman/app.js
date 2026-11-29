/* ==========================================================================
   Korean Folk Talisman Studio — 단비 놀이터
   Everything is drawn in the browser on one canvas: hanji paper, gold foil
   frame, a hand-built motif, the spell characters, and a red seal.
   No uploads, no accounts, no libraries.
   ========================================================================== */
(function () {
  'use strict';

  var W = 600, H = 1000;          /* design units — 3:5, prints as 60 × 100 mm */
  var canvas = document.getElementById('card');
  var ctx = canvas.getContext('2d');

  /* ------------------------------------------------------------- utilities */
  function rr(c, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }
  function rng(seed) {
    var s = seed >>> 0;
    return function () { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  }
  function clamp(n, a, b) { return n < a ? a : n > b ? b : n; }

  function setFont(c, weight, size, family) {
    c.font = weight + ' ' + size + 'px ' + family;
  }

  /* text with manual letter spacing, centred on cx */
  function lsText(c, text, cx, y, spacing) {
    var chars = Array.from(String(text));
    var widths = chars.map(function (ch) { return c.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + spacing * Math.max(0, chars.length - 1);
    var x = cx - total / 2;
    var align = c.textAlign;
    c.textAlign = 'left';
    for (var i = 0; i < chars.length; i++) {
      c.fillText(chars[i], x, y);
      x += widths[i] + spacing;
    }
    c.textAlign = align;
    return total;
  }

  /* shrink until the string fits, down to minSize */
  function fitSize(c, text, maxW, weight, family, start, min) {
    var s = start;
    while (s > min) {
      setFont(c, weight, s, family);
      if (c.measureText(String(text)).width <= maxW) break;
      s -= 1;
    }
    return s;
  }

  /* break a string into at most `lines` lines that fit maxW */
  function wrapLines(c, text, maxW, maxLines) {
    var words = String(text).split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    var lines = [], line = words[0];
    for (var i = 1; i < words.length; i++) {
      var t = line + ' ' + words[i];
      if (c.measureText(t).width <= maxW) line = t;
      else { lines.push(line); line = words[i]; }
    }
    lines.push(line);
    if (lines.length > maxLines) {
      /* fold the tail into the last allowed line */
      var keep = lines.slice(0, maxLines - 1);
      keep.push(lines.slice(maxLines - 1).join(' '));
      lines = keep;
    }
    return lines;
  }

  /* ---------------------------------------------------------------- palette */
  var PAPERS = [
    { id: 'ivory',   base: '#F6EEDA', light: '#FCF7EA', deep: '#E9DABB', ink: '#2C2420', soft: 'rgba(44,36,32,.66)', dark: false, foilK: 1.0,
      name: { en: 'Ivory hanji', ko: '미색 한지', ja: '生成り', zh: '米白' } },
    { id: 'white',   base: '#FBF8F0', light: '#FFFEFB', deep: '#EEE7D8', ink: '#262220', soft: 'rgba(38,34,32,.62)', dark: false, foilK: 1.0,
      name: { en: 'White paper', ko: '백지', ja: '白', zh: '白纸' } },
    { id: 'ochre',   base: '#F0DFB4', light: '#F9EED2', deep: '#DDC48C', ink: '#382B18', soft: 'rgba(56,43,24,.66)', dark: false, foilK: 0.68,
      name: { en: 'Golden hanji', ko: '황지', ja: '黄土', zh: '黄纸' } },
    { id: 'blush',   base: '#F2D9D0', light: '#FCEAE3', deep: '#E2BFB2', ink: '#47292A', soft: 'rgba(71,41,42,.64)', dark: false, foilK: 0.9,
      name: { en: 'Peach hanji', ko: '연분홍 한지', ja: '桃色', zh: '桃粉' } },
    { id: 'crimson', base: '#B93B2E', light: '#C9483A', deep: '#9A2F24', ink: '#FBF1DE', soft: 'rgba(251,241,222,.7)', dark: true, foilK: 1.12,
      name: { en: 'Crimson', ko: '다홍지', ja: '緋色', zh: '朱红' } },
    { id: 'indigo',  base: '#2E4A69', light: '#3A577A', deep: '#22374C', ink: '#F3E9D2', soft: 'rgba(243,233,210,.68)', dark: true, foilK: 1.1,
      name: { en: 'Indigo', ko: '쪽빛', ja: '藍', zh: '靛蓝' } },
    { id: 'jade',    base: '#3E6B58', light: '#4C7C67', deep: '#2E5243', ink: '#F4EBD8', soft: 'rgba(244,235,216,.68)', dark: true, foilK: 1.1,
      name: { en: 'Jade', ko: '옥색', ja: '青磁', zh: '玉色' } },
    { id: 'ink',     base: '#262430', light: '#33303C', deep: '#191720', ink: '#EADFC6', soft: 'rgba(234,223,198,.66)', dark: true, foilK: 1.14,
      name: { en: 'Ink black', ko: '먹지', ja: '墨', zh: '墨黑' } }
  ];
  var PAPER = {};
  PAPERS.forEach(function (p, i) { PAPER[p.id] = p; p.i = i; });

  var FOILS = [
    { id: 'gold',  hi: '#FFEFC4', from: '#E6BF76', mid: '#AC7C2C', to: '#6B4B18',
      name: { en: 'Gold', ko: '금박', ja: '金箔', zh: '金箔' } },
    { id: 'rose',  hi: '#FFE9DC', from: '#E7B9A4', mid: '#B37F66', to: '#7E5140',
      name: { en: 'Rose gold', ko: '로즈골드', ja: 'ローズゴールド', zh: '玫瑰金' } },
    { id: 'pearl', hi: '#FFFFFF', from: '#E7E4DA', mid: '#A9A395', to: '#77736A',
      name: { en: 'Pearl', ko: '은박', ja: '銀箔', zh: '银箔' } }
  ];
  var FOIL = {};
  FOILS.forEach(function (f) { FOIL[f.id] = f; });

  /* ------------------------------------------------------------------ types */
  var TYPES = [
    { id: 'bok', tile: '福', chars: ['福'], sub: '五福臨門', motif: 'pouch', paper: 'ivory',
      name: { en: 'Lucky fortune', ko: '행운', ja: '幸運', zh: '好运' },
      phrase: { ko: '복이 문 앞에 머물기를',
                en: 'May fortune stop at your door and stay.',
                ja: '福が戸口に留まりますように。',
                zh: '愿福气在你门前停下，久住不走。' },
      story: { en: '福 (복, bok) sits at the top of almost every Korean talisman. Beside it goes a 복주머니, the little drawstring pouch children still carry on New Year\'s Day, and a bat — because 박쥐 sounds like 복.',
               ko: '부적 맨 위에는 늘 福(복) 자가 놓입니다. 복주머니는 설날 아이들이 차던 행운의 주머니이고, 박쥐 그림은 \'복\'과 소리가 닮아 복을 부르는 그림으로 쓰였어요.',
               ja: '韓国のお守りのいちばん上には必ず「福」の字。そばに描かれる巾着「ポクチュモニ」は旧正月に子どもたちが下げた幸運の袋で、蝙蝠（パクチュィ）は「福」と音が似ているので福を呼ぶ絵とされました。',
               zh: '韩国符咒最上面几乎总是「福」字。旁边的福袋（복주머니）是新年时孩子们挂的幸运小袋；蝙蝠也因为发音近似「福」而被画进符里。' } },

    { id: 'wealth', tile: '財', chars: ['財'], sub: '金玉滿堂', motif: 'coins', paper: 'ochre',
      name: { en: 'Wealth', ko: '재물', ja: '金運', zh: '财运' },
      phrase: { ko: '재물이 흘러들어 곳간을 채우기를',
                en: 'May money flow in and fill the house.',
                ja: 'お金が流れこみ、蔵が満ちますように。',
                zh: '愿财源流进来，把家填满。' },
      story: { en: '엽전, the old Korean coin, is round with a square hole — the round heaven over the square earth. Coins tied on a red cord were hidden in the rice jar for luck.',
               ko: '엽전은 둥근 하늘과 네모난 땅을 닮은 동전이에요. 붉은 실로 꿰어 쌀독에 넣어 두면 재물이 머문다고 여겼습니다.',
               ja: '엽전は丸い天と四角い地をかたどった古い硬貨。赤い糸に通して米びつに入れておくとお金が留まるとされました。',
               zh: '叶钱是圆中有方孔的旧时铜钱，象征天圆地方。用红线串起来藏进米缸，被认为能留住财气。' } },

    { id: 'love', tile: '緣', chars: ['緣'], sub: '天作之合', motif: 'butterflies', paper: 'blush',
      name: { en: 'Love & harmony', ko: '인연', ja: '縁結び', zh: '姻缘' },
      phrase: { ko: '좋은 인연이 곁에 오래 머물기를',
                en: 'May the right love arrive and stay.',
                ja: 'よい縁がそばに長くとどまりますように。',
                zh: '愿好的缘分来到身边，长久停留。' },
      story: { en: 'A pair of butterflies stands for a couple — two lives moving the same way. The knot above them is a 매듭, tied once and not undone.',
               ko: '나비 한 쌍은 짝을 이룬 두 사람을 뜻해요. 위의 매듭은 한 번 묶으면 풀지 않는 인연의 매듭입니다.',
               ja: '蝶のつがいは寄りそう二人のしるし。上の結び目「メドゥプ」は、一度結んだらほどかない縁の結びです。',
               zh: '一对蝴蝶代表两个人；上方的绳结（매듭）象征一旦结上就不再解开的缘分。' } },

    { id: 'exam', tile: '中', chars: ['必', '中'], sub: '一朝及第', motif: 'carp', paper: 'indigo',
      name: { en: 'Exam & study', ko: '시험 합격', ja: '合格祈願', zh: '考试顺利' },
      phrase: { ko: '쓰는 대로 답이 떠오르기를',
                en: 'May every answer come to mind.',
                ja: '書いたそばから答えが浮かびますように。',
                zh: '愿答案随着笔尖浮现。' },
      story: { en: '必中 means "certain to hit". The carp below is the old picture of passing: a carp that swims up the Dragon Gate turns into a dragon, and a student who passes turns into an official.',
               ko: '必中은 \'반드시 맞힌다\'는 뜻이에요. 아래의 잉어는 등용문을 넘으면 용이 된다는 옛 그림으로, 과거에 급제하는 모습에 비유했습니다.',
               ja: '「必中」は必ず当てるという意味。下の鯉は登竜門を越えると龍になるという故事で、科挙に合格する姿のたとえです。',
               zh: '「必中」就是必定命中。下方的鲤鱼取自「鲤鱼跃龙门」的典故，比喻考生一举及第。' } },

    { id: 'career', tile: '勝', chars: ['勝'], sub: '萬事亨通', motif: 'crane', paper: 'jade',
      name: { en: 'Career & victory', ko: '성공', ja: '仕事運', zh: '事业' },
      phrase: { ko: '하는 일마다 크게 열리기를',
                en: 'May your work open wide.',
                ja: 'なすことごとに大きく開けますように。',
                zh: '愿手中的事一件件打开。' },
      story: { en: '학, the crane, lives a thousand years and flies above the crowd — painted on the robes of officials, it meant a career that keeps rising.',
               ko: '학은 천 년을 산다고 여긴 새예요. 관리의 옷에 수놓아 높은 자리로 나아가기를 빌었습니다.',
               ja: '鶴は千年を生きるとされ、役人の衣に刺繍されて出世を願うしるしになりました。',
               zh: '鹤被认为能活千年，绣在官员的衣袍上，寄托步步高升的心愿。' } },

    { id: 'joy', tile: '喜', chars: ['喜'], sub: '笑門來福', motif: 'plum', paper: 'white',
      name: { en: 'Everyday joy', ko: '행복', ja: 'しあわせ', zh: '幸福' },
      phrase: { ko: '웃는 날이 자주 오기를',
                en: 'May there be more laughing days.',
                ja: '笑う日がたくさん訪れますように。',
                zh: '愿开怀大笑的日子多一些。' },
      story: { en: '笑門來福 — "in a house where people laugh, fortune comes in." Plum blossom opens while the ground is still frozen, so it became the flower of small, early happiness.',
               ko: '웃는 얼굴에 복이 온다는 말이 있어요. 매화는 땅이 얼어 있는데도 가장 먼저 피어, 작고 이른 행복의 꽃이 되었습니다.',
               ja: '「笑う門には福来たる」。梅はまだ地面が凍るころに一番先に咲くので、小さく早い幸せの花とされました。',
               zh: '「笑门来福」——家里常有笑声，福气自然进门。梅花在最冷的时候先开，成了细小而早到的幸福的象征。' } },

    { id: 'health', tile: '壽', chars: ['壽'], sub: '無病長壽', motif: 'pine', paper: 'ivory',
      name: { en: 'Health & peace', ko: '건강', ja: '健康', zh: '健康' },
      phrase: { ko: '몸과 마음이 오래 편안하기를',
                en: 'May body and mind stay easy for a long time.',
                ja: '心と体が長く穏やかでありますように。',
                zh: '愿身心长久安稳。' },
      story: { en: '소나무, the pine, keeps its green through snow — so it stands for a long, unhurried life. The cloud above it is the shape Koreans paint for good air and easy breath.',
               ko: '소나무는 눈 속에서도 푸름을 잃지 않아 오래고 느긋한 삶을 뜻합니다. 위의 구름은 좋은 기운과 편안한 숨을 그린 모양이에요.',
               ja: '松は雪の下でも緑を保つので、長く穏やかな暮らしのしるし。上の雲は良い気と楽な息を描いた形です。',
               zh: '松树在雪里也不落叶，因此象征长久从容的生活。上方的云纹代表顺畅的气息。' } },

    { id: 'travel', tile: '安', chars: ['安'], sub: '一路平安', motif: 'boat', paper: 'indigo',
      name: { en: 'Safe journey', ko: '여행 안전', ja: '旅の無事', zh: '出行平安' },
      phrase: { ko: '가는 길마다 무사하기를',
                en: 'May every road bring you home safe.',
                ja: '行く道ごとに無事でありますように。',
                zh: '愿每一段路都平安。' },
      story: { en: '安 is a roof with a woman sitting safely beneath it — the character for peace. The small boat rode the same water Korean ferries crossed for centuries.',
               ko: '安은 지붕 아래 여인이 편안히 앉은 모양을 그린 글자예요. 작은 돛단배는 오래전 뱃길을 건너던 배를 닮았습니다.',
               ja: '「安」は屋根の下に人がやすらかにいる形。小さな帆船は、何世紀も人を運んだ渡し舟の姿です。',
               zh: '「安」是屋簷下有人安然坐着的形状。小帆船则来自几百年来渡人过水的旧船。' } },

    { id: 'family', tile: '和', chars: ['和'], sub: '家和萬事成', motif: 'lotus', paper: 'blush',
      name: { en: 'Family harmony', ko: '가정화목', ja: '家庭円満', zh: '家庭和睦' },
      phrase: { ko: '집 안에 웃음이 마르지 않기를',
                en: 'May laughter never run dry at home.',
                ja: '家の笑いが絶えませんように。',
                zh: '愿家中的笑声不会干涸。' },
      story: { en: '家和萬事成 — "when the house is in harmony, everything is accomplished." 연꽃, the lotus, opens clean out of mud, so a pair of blossoms became the picture of a household.',
               ko: '집안이 화목하면 만사가 이루어진다는 뜻이에요. 연꽃은 진흙에서도 깨끗이 피어나, 두 송이를 나란히 그려 가정을 표현했습니다.',
               ja: '「家和萬事成」——家が和やかなら万事うまくいく。蓮は泥から清らかに咲くので、二輪並べた姿が家庭の絵になりました。',
               zh: '「家和万事成」——家里和睦，诸事顺遂。莲花出淤泥而不染，两朵并开便成了一个家的图样。' } },

    { id: 'start', tile: '新', chars: ['新'], sub: '開運大吉', motif: 'sunrise', paper: 'ochre',
      name: { en: 'New beginning', ko: '새 출발', ja: '新しい門出', zh: '新的开始' },
      phrase: { ko: '새로 여는 문마다 좋은 일이',
                en: 'May every new door open onto something good.',
                ja: '新しく開く扉の先に良いことがありますように。',
                zh: '愿每一扇新开的门里都有好事。' },
      story: { en: 'On the first morning of the year Koreans drive east to watch 해돋이, the sunrise, over the sea. The sun over the ridge is the oldest picture of a fresh start.',
               ko: '새해 첫날 동해로 해돋이를 보러 가는 풍습이 있어요. 산등성이 위로 오르는 해는 가장 오래된 \'새 출발\'의 그림입니다.',
               ja: '元日の朝、東の海へ初日の出を見に行く風習があります。尾根から昇る太陽は、いちばん古い「門出」の絵です。',
               zh: '新年第一天，韩国人会去东海岸看日出。越过山脊升起的太阳，是最古老的「重新开始」的意象。' } }
  ];
  var TYPE = {};
  TYPES.forEach(function (t) { TYPE[t.id] = t; });

  /* -------------------------------------------------------------- i18n (UI) */
  var I18N = {
    en: {
      brandKo: '단비 놀이터', brandEn: 'Korean Folk Talisman',
      kicker: 'hanji · gold foil · red seal',
      h1: 'Make a Korean <em>talisman</em><br>for someone you love.',
      lede: 'A 부적 (bujeok) is a small paper charm Koreans have kept in wallets, bags and doorways for centuries — a wish written down, sealed in red ink. Choose a blessing, add a name, and keep it or print it.',
      hint1: '10 blessings', hint2: 'card or wallpaper', hint3: 'A4 print, wallet size',
      capPrint: '508 dpi when printed', savePng: 'Save PNG', saveWall: 'Wallpaper', print: 'Print A4', reset: 'Start over',
      stageNote: 'Six cards fit on one A4 sheet with cut and fold guides — print both sides for a front and a back.',
      s1: 'Choose a blessing', s1sub: 'Each one carries its own characters, symbol and paper.',
      s2: 'Paper and foil', s2sub: 'Colours of old Korean paper, and the metal leaf pressed on top.',
      s3: 'Make it theirs', s3sub: 'Everything is drawn onto the card as you type.',
      paper: 'Paper', foil: 'Foil',
      fName: 'For', fSeal: 'Seal', fWish: 'Your wish', fDate: 'Date', fGift: 'Card style',
      toneGift: 'Gift card', tonePocket: 'Pocket charm',
      phName: 'Mia', phWish: 'Leave empty to use the blessing above', phSeal: '단비',
      nTitle: 'How people use these',
      nBody1: '<b>Fold it and keep it in a wallet</b> — the old way was to fold a 부적 in three, slip it behind a phone case or into a purse, and keep it until the wish came true.',
      nBody2: '<b>Give it on a small occasion</b> — a new job, a first exam, a long trip, a birthday. A hand-written name on the paper is the whole gift.',
      noteKo: '부적은 종이에 소원을 적어 붉은 인장으로 봉인한 작은 부탁이에요.',
      footBack: '← Back to the Danbi playground', footNote: 'A free corner of the Danbi K-culture playground. Nothing is uploaded — the card is drawn in your browser.',
      forLabel: 'FOR', toYou: 'YOU',
      toastPng: 'Card saved', toastWall: 'Wallpaper saved', toastPrint: 'Opening the print sheet…',
      cutNote: 'Cut on the dashed lines · fold at the lower third',
      backNote: 'the back',
      dateFmt: function (d) { return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.'; }
    },
    ko: {
      brandKo: '단비 놀이터', brandEn: '한국 전통 부적',
      kicker: '한지 · 금박 · 주사 인장',
      h1: '소중한 사람에게<br><em>부적</em> 하나 만들어 주세요.',
      lede: '부적은 소원을 적어 붉은 인장으로 봉인한 작은 종이예요. 지갑이나 가방, 문가에 오래 두고 마음을 붙이던 물건입니다. 소원을 고르고 이름을 적어, 저장하거나 인쇄해 보세요.',
      hint1: '소원 10가지', hint2: '카드·배경화면 저장', hint3: 'A4 인쇄 · 지갑 크기',
      capPrint: '인쇄 시 508 dpi', savePng: 'PNG 저장', saveWall: '배경화면', print: 'A4 인쇄', reset: '처음으로',
      stageNote: 'A4 한 장에 6장이 들어가요. 자르는 선과 접는 선이 함께 인쇄되며, 양면 인쇄하면 앞뒷면이 됩니다.',
      s1: '소원 고르기', s1sub: '부적마다 글자와 문양, 종이색이 다릅니다.',
      s2: '종이와 금박', s2sub: '옛 종이의 색과 그 위에 눌러 넣는 금속 박.',
      s3: '이름과 소원', s3sub: '입력하는 대로 부적 위에 바로 그려집니다.',
      paper: '종이', foil: '금박',
      fName: '받는 사람', fSeal: '낙관', fWish: '소원 한 줄', fDate: '날짜', fGift: '부적 형태',
      toneGift: '선물 카드', tonePocket: '지갑용 부적',
      phName: '수연', phWish: '비워 두면 위의 소원 문구가 들어갑니다', phSeal: '단비',
      nTitle: '이렇게 써요',
      nBody1: '<b>세 번 접어 지갑에</b> — 부적을 세 번 접어 휴대폰 케이스 뒤나 지갑에 넣어 두고, 소원이 이루어질 때까지 지니는 옛 방식이에요.',
      nBody2: '<b>작은 날에 건네기</b> — 새 직장, 첫 시험, 먼 여행, 생일. 종이 위에 손으로 적은 이름 하나가 선물의 전부입니다.',
      noteKo: '부적은 종이에 소원을 적어 붉은 인장으로 봉인한 작은 부탁이에요.',
      footBack: '← 단비 놀이터로 돌아가기', footNote: '단비 K-컬처 놀이터의 무료 코너입니다. 아무것도 전송되지 않고, 부적은 브라우저 안에서만 그려집니다.',
      forLabel: '받는 이', toYou: '당신에게',
      toastPng: '부적을 저장했어요', toastWall: '배경화면을 저장했어요', toastPrint: '인쇄 화면을 여는 중…',
      cutNote: '점선을 따라 자르고 · 아래 1/3에서 접으세요',
      backNote: '뒷면',
      dateFmt: function (d) { return d.getFullYear() + '. ' + (d.getMonth() + 1) + '. ' + d.getDate() + '.'; }
    },
    ja: {
      brandKo: 'タンビ遊び場', brandEn: '韓国のお守り',
      kicker: '韓紙 · 金箔 · 朱印',
      h1: '大切な人のための<br>韓国のお守りをつくる。',
      lede: '부적（プジョク）は、願いを書いて朱印で封じた小さな紙。何世紀も財布やかばん、玄関にしまわれてきました。願いを選び、名前を書いて、保存するか印刷してください。',
      hint1: '願い10種', hint2: '画像・壁紙で保存', hint3: 'A4印刷・財布サイズ',
      capPrint: '印刷時508dpi', savePng: 'PNG保存', saveWall: '壁紙', print: 'A4印刷', reset: '最初から',
      stageNote: 'A4一枚に6枚。切り取り線と折り線つきで印刷され、両面印刷すれば表と裏になります。',
      s1: '願いを選ぶ', s1sub: 'お守りごとに文字・文様・紙の色が変わります。',
      s2: '紙と箔', s2sub: '古い韓紙の色と、その上に押す金属箔。',
      s3: '名前と願い', s3sub: '入力するとすぐに紙の上に描かれます。',
      paper: '紙', foil: '箔',
      fName: '受け取る人', fSeal: '落款', fWish: '願いごと', fDate: '日付', fGift: '形',
      toneGift: '贈り物カード', tonePocket: '財布用',
      phName: 'ミア', phWish: '空欄なら上の願いが入ります', phSeal: 'タンビ',
      nTitle: '使い方',
      nBody1: '<b>三つ折りにして財布へ</b> — 三つ折りにしてスマホケースの裏や財布に入れ、願いが叶うまで持ち歩く古い習慣です。',
      nBody2: '<b>小さな日に贈る</b> — 新しい仕事、初めての試験、長い旅、誕生日。紙に手で書いた名前が贈り物のすべてです。',
      noteKo: 'お守りは、紙に願いを書いて朱で封じた小さなお願いです。',
      footBack: '← タンビ遊び場へ戻る', footNote: 'タンビ K-カルチャー遊び場の無料コーナー。何も送信されず、お守りはブラウザの中で描かれます。',
      forLabel: '宛名', toYou: 'あなたへ',
      toastPng: '保存しました', toastWall: '壁紙を保存しました', toastPrint: '印刷画面を開きます…',
      cutNote: '点線で切り取り · 下三分の一で折る',
      backNote: '裏面',
      dateFmt: function (d) { return d.getFullYear() + '年' + (d.getMonth() + 1) + '月' + d.getDate() + '日'; }
    },
    zh: {
      brandKo: '丹비 놀이터', brandEn: '韩国传统护身符',
      kicker: '韩纸 · 金箔 · 朱印',
      h1: '为你珍重的人<br>做一个韩国<em>护身符</em>。',
      lede: '부적（符籍）是一张写着心愿、用朱红印章封住的小纸片。几百年来，韩国人把它放进钱包、包里或门边。选一个愿望，写上名字，保存或打印出来。',
      hint1: '10 种愿望', hint2: '保存卡片或壁纸', hint3: 'A4 打印 · 钱包大小',
      capPrint: '打印约 508 dpi', savePng: '保存 PNG', saveWall: '壁纸', print: 'A4 打印', reset: '重新开始',
      stageNote: '一张 A4 可排 6 张，带裁切线和折线；双面打印就是正面和背面。',
      s1: '选一个愿望', s1sub: '每一种都有自己的文字、纹样和纸色。',
      s2: '纸与箔', s2sub: '旧时韩纸的颜色，以及压在上面的金属箔。',
      s3: '写上和他们的名字', s3sub: '输入的同时就会画在符上。',
      paper: '纸色', foil: '箔色',
      fName: '致', fSeal: '落款', fWish: '心愿', fDate: '日期', fGift: '样式',
      toneGift: '礼物卡', tonePocket: '随身符',
      phName: '美雅', phWish: '留空则使用上面的愿句', phSeal: '丹비',
      nTitle: '人们怎么用',
      nBody1: '<b>折三次放进钱包</b> — 把符折成三折，塞在手机壳后面或钱包里，直到愿望实现为止。',
      nBody2: '<b>在小日子送出</b> — 新工作、第一次考试、远行、生日。纸上手写的名字，就是整份礼物。',
      noteKo: '符，是把心愿写在纸上、用红印封住的一个小小请求。',
      footBack: '← 回到丹비 游乐场', footNote: '丹비 K-文化游乐场的免费角落。不会上传任何内容——符只在你的浏览器里绘制。',
      forLabel: '致', toYou: '你',
      toastPng: '已保存', toastWall: '壁纸已保存', toastPrint: '正在打开打印页面…',
      cutNote: '沿虚线裁切 · 在下三分之一处折叠',
      backNote: '背面',
      dateFmt: function (d) { return d.getFullYear() + '.' + (d.getMonth() + 1) + '.' + d.getDate(); }
    }
  };

  function t(key) {
    var d = I18N[state.lang] || I18N.en;
    var v = d[key];
    return v == null ? (I18N.en[key] || '') : v;
  }

  /* ------------------------------------------------------------------ state */
  var state = {
    type: 'bok',
    paper: 'ivory',
    foil: 'gold',
    to: '',
    wish: '',
    seal: '단비',
    date: new Date(),
    tone: 'gift',
    lang: 'en'
  };
  /* size key of the canvas */
  var DPR = 2;

  /* ----------------------------------------------------------- paper texture */
  var texCache = {};

  function paperTexture(paper) {
    if (texCache[paper.id]) return texCache[paper.id];

    var c = document.createElement('canvas');
    c.width = W; c.height = H;
    var g = c.getContext('2d');
    var rnd = rng(paper.i * 7919 + 1301);

    /* soft mottling — the uneven tone of hand-made paper */
    for (var m = 0; m < 18; m++) {
      var mx = rnd() * W, my = rnd() * H, mr = 60 + rnd() * 170;
      var grad = g.createRadialGradient(mx, my, 0, mx, my, mr);
      var light = rnd() > 0.45;
      grad.addColorStop(0, light ? 'rgba(255,255,255,.07)' : 'rgba(0,0,0,.035)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(mx - mr, my - mr, mr * 2, mr * 2);
    }

    /* fibres */
    for (var i = 0; i < 430; i++) {
      var x = rnd() * W, y = rnd() * H;
      var len = 6 + rnd() * 26;
      var ang = (rnd() - 0.5) * 0.55 + (rnd() > 0.82 ? Math.PI / 2 : 0);
      var dark = rnd() > 0.42;
      g.strokeStyle = dark ? 'rgba(40,26,14,' + (0.014 + rnd() * 0.032).toFixed(3) + ')'
                          : 'rgba(255,252,240,' + (0.02 + rnd() * 0.045).toFixed(3) + ')';
      g.lineWidth = 0.5 + rnd() * 0.9;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(ang) * len * 0.5 + (rnd() - 0.5) * 3, y + Math.sin(ang) * len * 0.5,
                         x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }

    /* speckles */
    for (var s = 0; s < 130; s++) {
      g.fillStyle = 'rgba(30,20,10,' + (0.012 + rnd() * 0.035).toFixed(3) + ')';
      var sr = 0.4 + rnd() * 1.5;
      g.beginPath(); g.arc(rnd() * W, rnd() * H, sr, 0, 6.2832); g.fill();
    }

    /* the edge of the sheet, very slightly worn */
    var vign = g.createRadialGradient(W / 2, H / 2, H * 0.24, W / 2, H / 2, H * 0.78);
    vign.addColorStop(0, 'rgba(0,0,0,0)');
    vign.addColorStop(1, paper.dark ? 'rgba(0,0,0,.26)' : 'rgba(96,64,34,.13)');
    g.fillStyle = vign;
    g.fillRect(0, 0, W, H);

    texCache[paper.id] = c;
    return c;
  }

  /* ------------------------------------------------------------------ foil */
  /* the same foil reads differently on a light, a golden or a dark sheet */
  function shade(hex, k) {
    var h = hex.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var r = Math.round(clamp(parseInt(h.slice(0, 2), 16) * k, 0, 255));
    var g = Math.round(clamp(parseInt(h.slice(2, 4), 16) * k, 0, 255));
    var b = Math.round(clamp(parseInt(h.slice(4, 6), 16) * k, 0, 255));
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  function foilStyle(c, f, paper) {
    var k = (paper && paper.foilK) || 1;
    var g = c.createLinearGradient(40, 24, W - 70, H - 30);
    var hi = k > 1 ? '#FFFFFF' : shade(f.hi, k);
    g.addColorStop(0.00, hi);
    g.addColorStop(0.16, shade(f.from, k));
    g.addColorStop(0.34, shade(f.mid, k));
    g.addColorStop(0.50, shade(f.from, k));
    g.addColorStop(0.68, shade(f.mid, k));
    g.addColorStop(0.86, shade(f.to, k));
    g.addColorStop(1.00, shade(f.from, k));
    return g;
  }

  /* ---------------------------------------------------------------- motifs */
  /* Every motif is drawn in a box of radius r around (0,0), stroke only. */
  function leaf(c, x1, y1, x2, y2, bulge) {
    var mx = (x1 + x2) / 2, my = (y1 + y2) / 2;
    var dx = x2 - x1, dy = y2 - y1;
    var nx = -dy, ny = dx;
    var L = Math.hypot(nx, ny) || 1;
    nx /= L; ny /= L;
    c.beginPath();
    c.moveTo(x1, y1);
    c.quadraticCurveTo(mx + nx * bulge, my + ny * bulge, x2, y2);
    c.quadraticCurveTo(mx - nx * bulge, my - ny * bulge, x1, y1);
    c.closePath();
  }

  var MOTIF = {
    /* 복주머니 — the lucky drawstring pouch */
    pouch: function (c, r) {
      c.beginPath();
      c.moveTo(0, -0.40 * r);
      c.bezierCurveTo(-0.60 * r, -0.40 * r, -0.88 * r, 0.06 * r, -0.70 * r, 0.44 * r);
      c.bezierCurveTo(-0.56 * r, 0.80 * r, 0.56 * r, 0.80 * r, 0.70 * r, 0.44 * r);
      c.bezierCurveTo(0.88 * r, 0.06 * r, 0.60 * r, -0.40 * r, 0, -0.40 * r);
      c.closePath(); c.stroke();

      c.beginPath();
      c.moveTo(-0.33 * r, -0.34 * r);
      c.quadraticCurveTo(-0.28 * r, -0.50 * r, 0, -0.50 * r);
      c.quadraticCurveTo(0.28 * r, -0.50 * r, 0.33 * r, -0.34 * r);
      c.stroke();

      /* drawstring with two curls */
      c.beginPath();
      c.moveTo(-0.33 * r, -0.34 * r);
      c.bezierCurveTo(-0.52 * r, -0.52 * r, -0.60 * r, -0.66 * r, -0.44 * r, -0.78 * r);
      c.moveTo(0.33 * r, -0.34 * r);
      c.bezierCurveTo(0.52 * r, -0.52 * r, 0.60 * r, -0.66 * r, 0.44 * r, -0.78 * r);
      c.stroke();

      c.beginPath(); c.arc(-0.44 * r, -0.80 * r, 0.045 * r, 0, 6.2832); c.stroke();
      c.beginPath(); c.arc(0.44 * r, -0.80 * r, 0.045 * r, 0, 6.2832); c.stroke();

      /* a small flower of dots on the body */
      c.beginPath(); c.arc(0, 0.10 * r, 0.055 * r, 0, 6.2832); c.stroke();
      for (var i = 0; i < 6; i++) {
        var a = i * Math.PI / 3;
        c.beginPath();
        c.arc(Math.cos(a) * 0.20 * r, 0.10 * r + Math.sin(a) * 0.20 * r, 0.035 * r, 0, 6.2832);
        c.stroke();
      }
    },

    /* 엽전 — coins on a red cord */
    coins: function (c, r) {
      var pts = [[-0.30, -0.26], [0.32, -0.10], [0.02, 0.36]];
      pts.forEach(function (p) {
        var cx = p[0] * r, cy = p[1] * r, cr = 0.33 * r;
        c.beginPath(); c.arc(cx, cy, cr, 0, 6.2832); c.stroke();
        c.beginPath(); c.arc(cx, cy, cr * 0.78, 0, 6.2832); c.stroke();
        var h = cr * 0.34;
        c.beginPath();
        c.rect(cx - h / 2, cy - h / 2, h, h);
        c.stroke();
      });
      /* cord */
      c.beginPath();
      c.moveTo(-0.62 * r, -0.62 * r);
      c.bezierCurveTo(-0.40 * r, -0.34 * r, 0.20 * r, -0.46 * r, 0.46 * r, -0.30 * r);
      c.bezierCurveTo(0.70 * r, -0.16 * r, 0.40 * r, 0.28 * r, 0.12 * r, 0.66 * r);
      c.stroke();
      c.beginPath(); c.arc(-0.62 * r, -0.62 * r, 0.05 * r, 0, 6.2832); c.stroke();
    },

    /* 나비 한 쌍 */
    butterflies: function (c, r) {
      function one(sc, flip) {
        c.save();
        c.scale(flip ? -sc : sc, sc);
        /* body */
        c.beginPath();
        c.moveTo(0, -0.30 * r);
        c.quadraticCurveTo(0.06 * r, 0, 0, 0.34 * r);
        c.stroke();
        /* antennae */
        c.beginPath();
        c.moveTo(0, -0.30 * r);
        c.quadraticCurveTo(0.16 * r, -0.46 * r, 0.26 * r, -0.60 * r);
        c.moveTo(0, -0.30 * r);
        c.quadraticCurveTo(-0.16 * r, -0.46 * r, -0.26 * r, -0.60 * r);
        c.stroke();
        /* upper wing */
        c.beginPath();
        c.moveTo(0, -0.18 * r);
        c.bezierCurveTo(0.30 * r, -0.62 * r, 0.78 * r, -0.58 * r, 0.70 * r, -0.20 * r);
        c.bezierCurveTo(0.64 * r, 0.02 * r, 0.28 * r, 0.04 * r, 0, -0.02 * r);
        c.closePath(); c.stroke();
        /* lower wing */
        c.beginPath();
        c.moveTo(0, 0.02 * r);
        c.bezierCurveTo(0.34 * r, 0.04 * r, 0.56 * r, 0.26 * r, 0.42 * r, 0.50 * r);
        c.bezierCurveTo(0.30 * r, 0.66 * r, 0.06 * r, 0.50 * r, 0, 0.30 * r);
        c.closePath(); c.stroke();
        /* wing veins */
        c.beginPath();
        c.moveTo(0.10 * r, -0.10 * r); c.quadraticCurveTo(0.40 * r, -0.34 * r, 0.62 * r, -0.24 * r);
        c.moveTo(0.12 * r, 0.14 * r); c.quadraticCurveTo(0.34 * r, 0.22 * r, 0.44 * r, 0.40 * r);
        c.stroke();
        c.restore();
      }
      one(0.72, false);
      one(0.72, true);
      c.save();
      c.translate(0, -0.02 * r);
      c.scale(0.52, 0.52);
      c.beginPath();
      c.moveTo(0, -0.30 * r);
      c.quadraticCurveTo(0.06 * r, 0, 0, 0.34 * r);
      c.stroke();
      c.beginPath();
      c.moveTo(0, -0.18 * r);
      c.bezierCurveTo(0.30 * r, -0.62 * r, 0.78 * r, -0.58 * r, 0.70 * r, -0.20 * r);
      c.bezierCurveTo(0.64 * r, 0.02 * r, 0.28 * r, 0.04 * r, 0, -0.02 * r);
      c.closePath(); c.stroke();
      c.restore();
    },

    /* 잉어 — carp above the water */
    carp: function (c, r) {
      /* body */
      c.beginPath();
      c.moveTo(0.02 * r, -0.62 * r);
      c.bezierCurveTo(-0.30 * r, -0.44 * r, -0.34 * r, 0.10 * r, -0.02 * r, 0.32 * r);
      c.bezierCurveTo(0.32 * r, 0.12 * r, 0.34 * r, -0.42 * r, 0.02 * r, -0.62 * r);
      c.closePath(); c.stroke();

      /* tail, two lobes */
      leaf(c, -0.02 * r, 0.30 * r, -0.42 * r, 0.60 * r, 0.12 * r); c.stroke();
      leaf(c, -0.02 * r, 0.30 * r, 0.28 * r, 0.64 * r, 0.11 * r); c.stroke();

      /* fins */
      leaf(c, -0.14 * r, 0.00 * r, -0.44 * r, 0.20 * r, 0.09 * r); c.stroke();
      c.beginPath();
      c.moveTo(0.06 * r, -0.34 * r);
      c.quadraticCurveTo(0.21 * r, -0.25 * r, 0.15 * r, -0.06 * r);
      c.stroke();

      /* eye + gill */
      c.beginPath(); c.arc(0.11 * r, -0.44 * r, 0.040 * r, 0, 6.2832); c.stroke();
      c.beginPath();
      c.moveTo(-0.02 * r, -0.40 * r);
      c.quadraticCurveTo(0.11 * r, -0.30 * r, 0.01 * r, -0.17 * r);
      c.stroke();

      /* scales */
      for (var row = 0; row < 2; row++) {
        for (var k = 0; k < 2; k++) {
          var yy = -0.14 * r + row * 0.16 * r;
          var xx = (k - 0.5) * 0.18 * r + (row % 2 ? 0.04 * r : 0);
          c.beginPath();
          c.arc(xx, yy, 0.082 * r, 0.12 * Math.PI, 0.88 * Math.PI);
          c.stroke();
        }
      }

      /* one wave under it */
      c.beginPath();
      c.moveTo(-0.64 * r, 0.80 * r);
      c.bezierCurveTo(-0.42 * r, 0.72 * r, -0.16 * r, 0.88 * r, 0.08 * r, 0.80 * r);
      c.bezierCurveTo(0.30 * r, 0.73 * r, 0.50 * r, 0.86 * r, 0.64 * r, 0.80 * r);
      c.stroke();
    },

    /* 학 — a crane in flight */
    crane: function (c, r) {
      /* body */
      c.beginPath();
      c.moveTo(0.22 * r, 0.02 * r);
      c.bezierCurveTo(0.04 * r, -0.12 * r, -0.22 * r, -0.12 * r, -0.36 * r, -0.02 * r);
      c.bezierCurveTo(-0.24 * r, 0.14 * r, 0.02 * r, 0.16 * r, 0.22 * r, 0.02 * r);
      c.stroke();

      /* neck and head */
      c.beginPath();
      c.moveTo(0.20 * r, -0.02 * r);
      c.bezierCurveTo(0.40 * r, -0.10 * r, 0.46 * r, -0.32 * r, 0.40 * r, -0.50 * r);
      c.stroke();
      c.beginPath(); c.arc(0.40 * r, -0.52 * r, 0.055 * r, 0, 6.2832); c.stroke();
      c.beginPath();
      c.moveTo(0.44 * r, -0.55 * r);
      c.lineTo(0.65 * r, -0.61 * r);
      c.lineTo(0.44 * r, -0.47 * r);
      c.closePath(); c.stroke();
      c.beginPath();
      c.moveTo(0.36 * r, -0.57 * r);
      c.lineTo(0.33 * r, -0.65 * r);
      c.stroke();

      /* wings */
      leaf(c, -0.02 * r, -0.04 * r, -0.46 * r, -0.54 * r, 0.15 * r); c.stroke();
      leaf(c, -0.02 * r, 0.06 * r, -0.38 * r, 0.44 * r, 0.13 * r); c.stroke();
      c.beginPath();
      c.moveTo(-0.14 * r, -0.18 * r); c.lineTo(-0.32 * r, -0.38 * r);
      c.moveTo(-0.09 * r, -0.06 * r); c.lineTo(-0.26 * r, -0.24 * r);
      c.stroke();

      /* tail and legs */
      leaf(c, -0.36 * r, -0.02 * r, -0.64 * r, 0.06 * r, 0.07 * r); c.stroke();
      c.beginPath();
      c.moveTo(-0.22 * r, 0.12 * r); c.lineTo(-0.44 * r, 0.26 * r);
      c.moveTo(-0.18 * r, 0.14 * r); c.lineTo(-0.38 * r, 0.32 * r);
      c.stroke();
    },

    /* 매화 — plum branch */
    plum: function (c, r) {
      c.beginPath();
      c.moveTo(-0.86 * r, 0.72 * r);
      c.bezierCurveTo(-0.52 * r, 0.44 * r, -0.46 * r, 0.06 * r, -0.10 * r, -0.06 * r);
      c.bezierCurveTo(0.20 * r, -0.16 * r, 0.34 * r, -0.46 * r, 0.62 * r, -0.62 * r);
      c.stroke();
      c.beginPath();
      c.moveTo(-0.34 * r, 0.20 * r);
      c.quadraticCurveTo(-0.20 * r, -0.16 * r, -0.26 * r, -0.44 * r);
      c.stroke();
      c.beginPath();
      c.moveTo(0.10 * r, -0.02 * r);
      c.quadraticCurveTo(0.30 * r, 0.16 * r, 0.56 * r, 0.14 * r);
      c.stroke();

      function blossom(x, y, s, rot) {
        c.save();
        c.translate(x * r, y * r);
        c.rotate(rot || 0);
        for (var i = 0; i < 5; i++) {
          var a = i * Math.PI * 2 / 5 - Math.PI / 2;
          var px = Math.cos(a) * 0.10 * r * s, py = Math.sin(a) * 0.10 * r * s;
          c.beginPath();
          c.ellipse(px, py, 0.075 * r * s, 0.06 * r * s, a, 0, 6.2832);
          c.stroke();
        }
        c.beginPath(); c.arc(0, 0, 0.032 * r * s, 0, 6.2832); c.stroke();
        for (var k = 0; k < 4; k++) {
          var b = k * Math.PI / 2 + 0.4;
          c.beginPath();
          c.moveTo(0, 0);
          c.lineTo(Math.cos(b) * 0.045 * r * s, Math.sin(b) * 0.045 * r * s);
          c.stroke();
        }
        c.restore();
      }
      blossom(0.58, -0.62, 1.15, 0.2);
      blossom(-0.10, -0.08, 1.0, -0.4);
      blossom(0.42, 0.18, 0.72, 0.5);
      blossom(-0.40, -0.42, 0.66, 0.9);
      /* bud */
      c.beginPath();
      c.ellipse(-0.80 * r, 0.62 * r, 0.05 * r, 0.075 * r, -0.5, 0, 6.2832);
      c.stroke();
    },

    /* 소나무 — pine */
    pine: function (c, r) {
      c.beginPath();
      c.moveTo(-0.42 * r, 0.76 * r);
      c.bezierCurveTo(-0.24 * r, 0.44 * r, -0.34 * r, 0.10 * r, -0.10 * r, -0.10 * r);
      c.bezierCurveTo(0.10 * r, -0.28 * r, 0.10 * r, -0.52 * r, 0.30 * r, -0.66 * r);
      c.stroke();
      c.beginPath();
      c.moveTo(-0.30 * r, 0.62 * r);
      c.bezierCurveTo(-0.06 * r, 0.48 * r, 0.18 * r, 0.40 * r, 0.46 * r, 0.44 * r);
      c.stroke();

      function needles(x, y, s, dir) {
        c.save();
        c.translate(x * r, y * r);
        c.scale(dir * s, s);
        for (var i = 0; i < 7; i++) {
          var a = -1.9 + i * 0.34;
          c.beginPath();
          c.moveTo(0, 0);
          c.quadraticCurveTo(Math.cos(a) * 0.16 * r, Math.sin(a) * 0.16 * r,
                             Math.cos(a) * 0.30 * r, Math.sin(a) * 0.30 * r);
          c.stroke();
        }
        c.restore();
      }
      needles(0.28, -0.62, 1.0, 1);
      needles(0.30, -0.30, 0.92, 1);
      needles(-0.06, -0.06, 0.8, 1);
      needles(-0.26, 0.28, 0.72, -1);

      /* ground */
      c.beginPath();
      c.moveTo(-0.62 * r, 0.80 * r);
      c.bezierCurveTo(-0.30 * r, 0.74 * r, 0.20 * r, 0.76 * r, 0.58 * r, 0.82 * r);
      c.stroke();
      /* cloud */
      c.beginPath();
      c.moveTo(-0.66 * r, -0.52 * r);
      c.bezierCurveTo(-0.64 * r, -0.68 * r, -0.40 * r, -0.72 * r, -0.36 * r, -0.58 * r);
      c.bezierCurveTo(-0.24 * r, -0.68 * r, -0.06 * r, -0.60 * r, -0.10 * r, -0.50 * r);
      c.stroke();
    },

    /* 돛단배 — a small sail boat */
    boat: function (c, r) {
      /* hull */
      c.beginPath();
      c.moveTo(-0.66 * r, 0.28 * r);
      c.lineTo(0.66 * r, 0.28 * r);
      c.quadraticCurveTo(0.50 * r, 0.56 * r, 0.10 * r, 0.56 * r);
      c.quadraticCurveTo(-0.40 * r, 0.56 * r, -0.66 * r, 0.28 * r);
      c.closePath(); c.stroke();
      /* mast */
      c.beginPath();
      c.moveTo(0.02 * r, 0.26 * r);
      c.lineTo(0.02 * r, -0.78 * r);
      c.stroke();
      /* main sail */
      c.beginPath();
      c.moveTo(0.06 * r, -0.74 * r);
      c.bezierCurveTo(0.36 * r, -0.48 * r, 0.46 * r, -0.14 * r, 0.44 * r, 0.20 * r);
      c.stroke();
      c.beginPath();
      c.moveTo(0.06 * r, -0.74 * r);
      c.lineTo(0.06 * r, 0.22 * r);
      c.stroke();
      /* jib */
      c.beginPath();
      c.moveTo(-0.02 * r, -0.62 * r);
      c.bezierCurveTo(-0.26 * r, -0.40 * r, -0.34 * r, -0.06 * r, -0.30 * r, 0.20 * r);
      c.stroke();
      /* pennant */
      c.beginPath();
      c.moveTo(0.02 * r, -0.78 * r);
      c.lineTo(0.20 * r, -0.70 * r);
      c.lineTo(0.02 * r, -0.62 * r);
      c.stroke();
      /* waves */
      for (var w = 0; w < 3; w++) {
        var wy = 0.70 * r + w * 0.14 * r;
        c.beginPath();
        c.moveTo(-0.84 * r, wy);
        c.bezierCurveTo(-0.56 * r, wy - 0.10 * r, -0.36 * r, wy + 0.10 * r, -0.08 * r, wy);
        c.bezierCurveTo(0.16 * r, wy - 0.10 * r, 0.40 * r, wy + 0.10 * r, 0.68 * r, wy);
        c.stroke();
      }
    },

    /* 연꽃 — lotus */
    lotus: function (c, r) {
      /* leaf behind */
      c.beginPath();
      c.ellipse(0, 0.40 * r, 0.66 * r, 0.20 * r, 0, 0, 6.2832);
      c.stroke();
      /* petals */
      var n = 7;
      for (var i = 0; i < n; i++) {
        var a = -Math.PI / 2 + (i - (n - 1) / 2) * 0.40;
        c.save();
        c.rotate(a + Math.PI / 2);
        c.beginPath();
        c.moveTo(0, 0.10 * r);
        c.bezierCurveTo(-0.20 * r, -0.16 * r, -0.13 * r, -0.58 * r, 0, -0.72 * r);
        c.bezierCurveTo(0.13 * r, -0.58 * r, 0.20 * r, -0.16 * r, 0, 0.10 * r);
        c.closePath(); c.stroke();
        c.restore();
      }
      /* centre */
      c.beginPath(); c.arc(0, 0.06 * r, 0.09 * r, 0, 6.2832); c.stroke();
      /* water lines */
      c.beginPath();
      c.moveTo(-0.80 * r, 0.74 * r);
      c.bezierCurveTo(-0.40 * r, 0.66 * r, 0.10 * r, 0.78 * r, 0.56 * r, 0.72 * r);
      c.moveTo(-0.56 * r, 0.88 * r);
      c.bezierCurveTo(-0.20 * r, 0.82 * r, 0.18 * r, 0.92 * r, 0.52 * r, 0.86 * r);
      c.stroke();
    },

    /* 해돋이 — sun over the ridge */
    sunrise: function (c, r) {
      c.beginPath();
      c.arc(0, -0.10 * r, 0.34 * r, 0, 6.2832);
      c.stroke();
      for (var i = 0; i < 11; i++) {
        var a = -Math.PI * 0.94 + i * (Math.PI * 0.88 / 10);
        c.beginPath();
        c.moveTo(Math.cos(a) * 0.46 * r, -0.10 * r + Math.sin(a) * 0.46 * r);
        c.lineTo(Math.cos(a) * 0.58 * r, -0.10 * r + Math.sin(a) * 0.58 * r);
        c.stroke();
      }
      /* ridges */
      c.beginPath();
      c.moveTo(-0.92 * r, 0.62 * r);
      c.lineTo(-0.54 * r, 0.20 * r);
      c.lineTo(-0.16 * r, 0.58 * r);
      c.lineTo(0.10 * r, 0.30 * r);
      c.lineTo(0.50 * r, 0.66 * r);
      c.stroke();
      c.beginPath();
      c.moveTo(-0.96 * r, 0.80 * r);
      c.bezierCurveTo(-0.50 * r, 0.62 * r, 0.10 * r, 0.90 * r, 0.94 * r, 0.72 * r);
      c.stroke();
      /* two far birds */
      c.beginPath();
      c.moveTo(-0.62 * r, -0.52 * r);
      c.quadraticCurveTo(-0.56 * r, -0.60 * r, -0.50 * r, -0.52 * r);
      c.moveTo(-0.44 * r, -0.66 * r);
      c.quadraticCurveTo(-0.38 * r, -0.74 * r, -0.32 * r, -0.66 * r);
      c.stroke();
    }
  };

  /* ------------------------------------------------------------------ frame */
  function drawFrame(c, f, paper) {
    var grad = foilStyle(c, f, paper);
    c.save();
    c.lineJoin = 'round';

    /* outer double rule */
    /* a soft warm shadow under every gold line, so foil reads on pale paper */
    c.shadowColor = 'rgba(86,56,18,.34)';
    c.shadowBlur = 1.6;
    c.shadowOffsetY = 0.7;
    c.strokeStyle = grad;
    c.globalAlpha = 1;
    c.lineWidth = 2.6;
    rr(c, 24, 24, W - 48, H - 48, 8); c.stroke();

    c.globalAlpha = 0.85;
    c.lineWidth = 1;
    rr(c, 33, 33, W - 66, H - 66, 5); c.stroke();

    /* dotted hairline just inside */
    c.globalAlpha = 0.5;
    c.lineWidth = 1;
    c.setLineDash([1.4, 5.6]);
    rr(c, 46, 46, W - 92, H - 92, 4); c.stroke();
    c.setLineDash([]);

    /* corner flourishes */
    function corner(x, y, sx, sy) {
      c.save();
      c.translate(x, y);
      c.scale(sx, sy);
      c.globalAlpha = 1;
      c.lineWidth = 1.7;
      c.beginPath();
      c.moveTo(0, 30);
      c.quadraticCurveTo(0, 0, 30, 0);
      c.stroke();
      c.globalAlpha = 0.75;
      c.lineWidth = 1;
      c.beginPath();
      c.moveTo(7, 34);
      c.bezierCurveTo(7, 12, 12, 7, 34, 7);
      c.stroke();
      /* a small petal at the angle */
      c.globalAlpha = 0.9;
      leaf(c, 12, 12, 26, 26, 6);
      c.stroke();
      c.beginPath();
      c.arc(19, 19, 1.9, 0, 6.2832);
      c.fillStyle = grad; c.fill();
      c.restore();
    }
    corner(33, 33, 1, 1);
    corner(W - 33, 33, -1, 1);
    corner(33, H - 33, 1, -1);
    corner(W - 33, H - 33, -1, -1);

    /* mid-edge cloud curls */
    function curl(x, y, r, flip) {
      c.save();
      c.translate(x, y);
      c.scale(flip ? -1 : 1, 1);
      c.globalAlpha = 0.7;
      c.lineWidth = 1.2;
      c.beginPath();
      c.moveTo(-r, 0);
      c.bezierCurveTo(-r * 0.5, -r * 0.62, r * 0.5, -r * 0.62, r, 0);
      c.stroke();
      c.beginPath();
      c.arc(-r * 0.34, 0, r * 0.20, Math.PI, Math.PI * 2.6);
      c.stroke();
      c.beginPath();
      c.arc(r * 0.34, 0, r * 0.20, Math.PI, Math.PI * 2.6);
      c.stroke();
      c.restore();
    }
    curl(W / 2, 33, 26, false);
    curl(W / 2, H - 33, 26, true);

    /* small diamonds at the quarter points of the rules */
    c.globalAlpha = 0.75;
    c.fillStyle = grad;
    [[W / 2, 24], [W / 2, H - 24], [24, H / 2], [W - 24, H / 2]].forEach(function (p) {
      c.beginPath();
      c.moveTo(p[0], p[1] - 3.4);
      c.lineTo(p[0] + 3.4, p[1]);
      c.lineTo(p[0], p[1] + 3.4);
      c.lineTo(p[0] - 3.4, p[1]);
      c.closePath(); c.fill();
    });

    c.restore();
  }

  /* ------------------------------------------------------------------- seal */
  function drawSeal(c, text, cx, cy, size, paper) {
    var rnd = rng(99 + (text || '').length * 31);
    var half = size / 2;
    var pts = [];
    var side = 9;
    /* rough square: walk the perimeter with a little jitter */
    var i, j;
    for (i = 0; i <= side; i++) { /* top */
      pts.push([cx - half + (size * i / side), cy - half + (rnd() - 0.5) * 2.2]);
    }
    for (i = 1; i <= side; i++) { /* right */
      pts.push([cx + half + (rnd() - 0.5) * 2.2, cy - half + (size * i / side)]);
    }
    for (i = 1; i <= side; i++) { /* bottom */
      pts.push([cx + half - (size * i / side), cy + half + (rnd() - 0.5) * 2.2]);
    }
    for (i = 1; i <= side; i++) { /* left */
      pts.push([cx - half + (rnd() - 0.5) * 2.2, cy + half - (size * i / side)]);
    }

    c.save();
    c.translate(cx, cy);
    c.rotate(-0.028);
    c.translate(-cx, -cy);

    var g = c.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
    g.addColorStop(0, paper.dark ? '#C9503C' : '#B93E2C');
    g.addColorStop(0.55, paper.dark ? '#B0392A' : '#A5321F');
    g.addColorStop(1, paper.dark ? '#9A3025' : '#8C2A1B');

    c.beginPath();
    c.moveTo(pts[0][0], pts[0][1]);
    for (j = 1; j < pts.length; j++) c.lineTo(pts[j][0], pts[j][1]);
    c.closePath();
    c.fillStyle = g;
    c.fill();

    /* worn edge */
    c.globalAlpha = 0.55;
    c.strokeStyle = 'rgba(255,240,220,.5)';
    c.lineWidth = 0.7;
    c.stroke();

    /* thin inner rule */
    c.globalAlpha = 0.4;
    c.strokeStyle = 'rgba(255,238,214,.85)';
    c.lineWidth = 1;
    c.strokeRect(cx - half + 4.5, cy - half + 4.5, size - 9, size - 9);

    /* the carved characters */
    var chars = Array.from(String(text || '')).slice(0, 3);
    c.globalAlpha = 1;
    c.fillStyle = 'rgba(255,244,228,.96)';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    if (chars.length === 1) {
      setFont(c, '600', size * 0.52, '"Noto Serif KR","Gowun Batang",serif');
      c.fillText(chars[0], cx, cy + size * 0.02);
    } else {
      var fs = chars.length === 2 ? size * 0.34 : size * 0.27;
      setFont(c, '600', fs, '"Noto Serif KR","Gowun Batang",serif');
      var gap = chars.length === 2 ? fs * 1.16 : fs * 1.02;
      var top = cy - (gap * (chars.length - 1)) / 2;
      for (j = 0; j < chars.length; j++) {
        c.fillText(chars[j], cx, top + gap * j);
      }
    }
    c.restore();
  }

  /* ---------------------------------------------------------------- render */
  function drawCard(c, st, scale) {
    scale = scale || 1;
    var paper = PAPER[st.paper] || PAPER.ivory;
    var foil = FOIL[st.foil] || FOIL.gold;
    var type = TYPE[st.type] || TYPES[0];

    c.save();
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, W, H);

    /* ---- paper ---- */
    var bg = c.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, paper.light);
    bg.addColorStop(0.5, paper.base);
    bg.addColorStop(1, paper.deep);
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    c.save();
    c.globalCompositeOperation = paper.dark ? 'screen' : 'multiply';
    c.globalAlpha = paper.dark ? 0.45 : 0.6;
    c.drawImage(paperTexture(paper), 0, 0);
    c.restore();

    /* a warm light falling from the top-left, like a window */
    var light = c.createRadialGradient(W * 0.30, H * 0.16, 20, W * 0.30, H * 0.16, H * 0.95);
    light.addColorStop(0, paper.dark ? 'rgba(255,246,220,.12)' : 'rgba(255,252,240,.22)');
    light.addColorStop(0.55, 'rgba(255,250,240,.04)');
    light.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = light;
    c.fillRect(0, 0, W, H);

    /* ---- frame ---- */
    drawFrame(c, foil, paper);

    var foilGrad = foilStyle(c, foil, paper);
    var ink = paper.ink;
    var soft = paper.soft;
    var emboss = paper.dark ? 'rgba(0,0,0,.30)' : 'rgba(60,40,20,.16)';

    /* ---- the name line ---- */
    var topY = 84;
    if (st.tone === 'gift') {
      var name = (st.to || '').trim();      c.textAlign = 'center';
      c.textBaseline = 'alphabetic';
      c.globalAlpha = 1;
      setFont(c, '700', 12, '"Plus Jakarta Sans",sans-serif');
      c.fillStyle = foilGrad;
      c.save();
      c.letterSpacing = '0px';
      lsText(c, t('forLabel'), W / 2, topY, 5.4);
      c.restore();

      var nameText = name || t('toYou');
      var nSize = fitSize(c, nameText, 380, '700', '"Gowun Batang","Noto Serif KR",serif', 33, 17);
      setFont(c, '700', nSize, '"Gowun Batang","Noto Serif KR",serif');
      c.globalAlpha = 1;
      c.fillStyle = emboss;
      c.fillText(nameText, W / 2 + 0.7, topY + 58.7);
      c.fillStyle = ink;
      c.fillText(nameText, W / 2, topY + 58);

      /* hairline under the name */
      c.globalAlpha = 0.45;
      c.strokeStyle = foilGrad;
      c.lineWidth = 0.8;
      c.beginPath();
      c.moveTo(W / 2 - 42, topY + 76);
      c.lineTo(W / 2 + 42, topY + 76);
      c.stroke();
      topY += 66;
    } else {
      /* pocket charm: a small mark instead of a name */
      c.globalAlpha = 0.8;
      c.fillStyle = foilGrad;
      c.beginPath();
      c.moveTo(W / 2, 78);
      c.lineTo(W / 2 + 5, 88);
      c.lineTo(W / 2, 98);
      c.lineTo(W / 2 - 5, 88);
      c.closePath(); c.fill();
      topY = 70;
    }

    /* ---- the spell characters ---- */
    var chars = type.chars;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.globalAlpha = 1;

    var big = st.tone === 'pocket' ? 1.1 : 1;
    if (chars.length === 1) {
      var s1 = 200 * big;
      var cy1 = st.tone === 'pocket' ? 296 : 300;
      setFont(c, '700', s1, '"Noto Serif KR","Gowun Batang",serif');
      c.fillStyle = emboss;
      c.fillText(chars[0], W / 2 + 1.6, cy1 + 2.4);
      c.fillStyle = ink;
      c.fillText(chars[0], W / 2, cy1);
    } else {
      var s2 = 112 * big;
      setFont(c, '700', s2, '"Noto Serif KR","Gowun Batang",serif');
      var ys = [238, 238 + s2 * 1.12];
      for (var i = 0; i < chars.length && i < 2; i++) {
        c.fillStyle = emboss;
        c.fillText(chars[i], W / 2 + 1.2, ys[i] + 2);
        c.fillStyle = ink;
        c.fillText(chars[i], W / 2, ys[i]);
      }
    }

    /* ---- motif medallion ---- */
    var twoUp = type.chars.length > 1;
    var my = twoUp ? 568 : 552, mr = twoUp ? 76 : 90;
    c.save();
    c.translate(W / 2, my);
    c.strokeStyle = foilGrad;
    c.lineCap = 'round';
    c.shadowColor = 'rgba(86,56,18,.32)';
    c.shadowBlur = 1.6;
    c.shadowOffsetY = 0.7;

    /* rings */
    c.globalAlpha = 0.85;
    c.lineWidth = 1.7;
    c.beginPath(); c.arc(0, 0, mr + 26, 0, 6.2832); c.stroke();
    c.globalAlpha = 0.55;
    c.lineWidth = 0.9;
    c.beginPath(); c.arc(0, 0, mr + 19, 0, 6.2832); c.stroke();

    /* four small diamonds on the ring */
    c.globalAlpha = 0.8;
    c.fillStyle = foilGrad;
    [[0, -mr - 26], [0, mr + 26], [-mr - 26, 0], [mr + 26, 0]].forEach(function (p) {
      c.beginPath();
      c.moveTo(p[0], p[1] - 3.6);
      c.lineTo(p[0] + 3.6, p[1]);
      c.lineTo(p[0], p[1] + 3.6);
      c.lineTo(p[0] - 3.6, p[1]);
      c.closePath(); c.fill();
    });

    /* the motif itself */
    c.globalAlpha = 0.95;
    c.lineWidth = 2.4;
    var fn = MOTIF[type.motif] || MOTIF.pouch;
    c.save();
    c.beginPath();
    c.arc(0, 0, mr + 21, 0, 6.2832);
    c.clip();
    fn(c, mr * 1.2);
    c.restore();
    c.restore();

    /* ---- the small seal-script line ---- */
    c.save();
    c.shadowColor = 'rgba(86,56,18,.26)';
    c.shadowBlur = 1.1;
    c.shadowOffsetY = 0.5;
    c.globalAlpha = 0.9;
    c.fillStyle = ink;
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    var subSize = fitSize(c, type.sub, 300, '500', '"Noto Serif KR","Gowun Batang",serif', 23, 14);
    setFont(c, '500', subSize, '"Noto Serif KR","Gowun Batang",serif');
    lsText(c, type.sub, W / 2, 700, subSize * 0.5);
    c.restore();

    /* ---- divider ---- */
    c.globalAlpha = 0.55;
    c.strokeStyle = foilGrad;
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(W / 2 - 96, 726);
    c.lineTo(W / 2 - 12, 726);
    c.moveTo(W / 2 + 12, 726);
    c.lineTo(W / 2 + 96, 726);
    c.stroke();
    c.fillStyle = foilGrad;
    c.beginPath();
    c.moveTo(W / 2, 721.5);
    c.lineTo(W / 2 + 4.5, 726);
    c.lineTo(W / 2, 730.5);
    c.lineTo(W / 2 - 4.5, 726);
    c.closePath(); c.fill();

    /* ---- the wish ---- */
    var wish = (st.wish || '').trim();
    var line1 = type.phrase.ko;
    var line2 = wish || (st.lang === 'ko' ? type.phrase.en : (type.phrase[st.lang] || type.phrase.en));

    c.globalAlpha = 1;
    c.fillStyle = ink;
    var sSize = fitSize(c, line1, 430, '400', '"Gowun Batang","Noto Serif KR",serif', 29, 18);
    setFont(c, '400', sSize, '"Gowun Batang","Noto Serif KR",serif');
    c.fillText(line1, W / 2, 762);

    c.globalAlpha = 0.82;
    c.fillStyle = soft;
    var wFamily = st.lang === 'ko' ? '"Gowun Dodum",sans-serif' : '"Cormorant Garamond",Georgia,serif';
    var wSize = fitSize(c, line2, 430, st.lang === 'ko' ? '400' : 'italic 400', wFamily, 22, 13);
    setFont(c, st.lang === 'ko' ? '400' : 'italic 400', wSize, wFamily);
    var wl = wrapLines(c, line2, 430, 2);
    for (var L = 0; L < wl.length; L++) {
      c.fillText(wl[L], W / 2, 796 + L * (wSize * 1.35));
    }

    /* ---- date ---- */
    c.globalAlpha = 0.7;
    c.fillStyle = soft;
    c.textAlign = 'left';
    c.textBaseline = 'middle';
    setFont(c, '400', 14.5, '"Plus Jakarta Sans","Gowun Dodum",sans-serif');
    c.save();
    c.letterSpacing = '0.6px';
    c.fillText(I18N[st.lang].dateFmt(st.date), 74, 900);
    c.restore();

    /* ---- seal ---- */
    drawSeal(c, (st.seal || '단비').trim() || '단비', 486, 898, 84, paper);

    /* ---- a small finial under the date line ---- */
    c.globalAlpha = 0.5;
    c.strokeStyle = foilGrad;
    c.lineWidth = 0.9;
    c.beginPath();
    c.moveTo(W / 2 - 30, 932);
    c.lineTo(W / 2 - 9, 932);
    c.moveTo(W / 2 + 9, 932);
    c.lineTo(W / 2 + 30, 932);
    c.stroke();
    c.fillStyle = foilGrad;
    c.beginPath();
    c.moveTo(W / 2, 928.5);
    c.lineTo(W / 2 + 3.6, 932);
    c.lineTo(W / 2, 935.5);
    c.lineTo(W / 2 - 3.6, 932);
    c.closePath(); c.fill();

    c.restore();
  }

  /* ------------------------------------------------------------ back side */
  function drawBack(c, st, scale) {
    scale = scale || 1;
    var paper = PAPER[st.paper] || PAPER.ivory;
    var foil = FOIL[st.foil] || FOIL.gold;
    var type = TYPE[st.type] || TYPES[0];

    c.save();
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, W, H);

    var bg = c.createLinearGradient(0, 0, W * 0.35, H);
    bg.addColorStop(0, paper.light);
    bg.addColorStop(0.5, paper.base);
    bg.addColorStop(1, paper.deep);
    c.fillStyle = bg;
    c.fillRect(0, 0, W, H);

    c.save();
    c.globalCompositeOperation = paper.dark ? 'screen' : 'multiply';
    c.globalAlpha = paper.dark ? 0.45 : 0.6;
    c.drawImage(paperTexture(paper), 0, 0);
    c.restore();

    drawFrame(c, foil, paper);

    var foilGrad = foilStyle(c, foil, paper);
    var ink = paper.ink;
    var soft = paper.soft;

    /* motif, small */
    c.save();
    c.translate(W / 2, 300);
    c.strokeStyle = foilGrad;
    c.globalAlpha = 0.5;
    c.lineWidth = 1.2;
    c.beginPath(); c.arc(0, 0, 82, 0, 6.2832); c.stroke();
    c.globalAlpha = 0.72;
    c.lineWidth = 1.9;
    c.save();
    c.beginPath(); c.arc(0, 0, 78, 0, 6.2832); c.clip();
    (MOTIF[type.motif] || MOTIF.pouch)(c, 72);
    c.restore();
    c.restore();

    /* the wish again, as the back of a letter */
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = ink;
    c.globalAlpha = 1;
    var line1 = type.phrase.ko;
    var s1 = fitSize(c, line1, 420, '400', '"Gowun Batang","Noto Serif KR",serif', 26, 16);
    setFont(c, '400', s1, '"Gowun Batang","Noto Serif KR",serif');
    c.fillText(line1, W / 2, 470);

    c.globalAlpha = 0.8;
    c.fillStyle = soft;
    var line2 = type.phrase[st.lang] || type.phrase.en;
    var s2 = fitSize(c, line2, 420, st.lang === 'ko' ? '400' : 'italic 400',
                     st.lang === 'ko' ? '"Gowun Dodum",sans-serif' : '"Cormorant Garamond",Georgia,serif', 20, 13);
    setFont(c, st.lang === 'ko' ? '400' : 'italic 400', s2,
            st.lang === 'ko' ? '"Gowun Dodum",sans-serif' : '"Cormorant Garamond",Georgia,serif');
    var lines = wrapLines(c, line2, 420, 3);
    for (var i = 0; i < lines.length; i++) c.fillText(lines[i], W / 2, 508 + i * (s2 * 1.4));

    /* seal centred, date under it */
    drawSeal(c, (st.seal || '단비').trim() || '단비', W / 2, 700, 78, paper);

    c.globalAlpha = 0.65;
    c.fillStyle = soft;
    setFont(c, '400', 14, '"Plus Jakarta Sans","Gowun Dodum",sans-serif');
    c.save();
    c.letterSpacing = '0.6px';
    c.fillText(I18N[st.lang].dateFmt(st.date), W / 2, 780);
    c.restore();

    c.globalAlpha = 0.45;
    c.fillStyle = foilGrad;
    setFont(c, '400', 11, '"Gowun Dodum","Gowun Batang",sans-serif');
    lsText(c, '단비 놀이터', W / 2, 900, 4.2);

    c.restore();
  }

  /* ------------------------------------------------------------- main paint */
  function paint() {
    drawCard(ctx, state, DPR);
  }

  function makeCanvas(w, h, draw) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    var cc = c.getContext('2d');
    draw(cc, w, h);
    return c;
  }

  /* ---------------------------------------------------------------- exports */
  function download(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 800);
  }

  function stampName() {
    return 'korean-talisman-' + state.type + '-' + (new Date().toISOString().slice(0, 10));
  }

  function savePng() {
    var c = makeCanvas(1200, 2000, function (cc) { drawCard(cc, state, 2); });
    c.toBlob(function (blob) {
      download(blob, stampName() + '.png');
      toast(t('toastPng'));
    }, 'image/png');
  }

  function saveWallpaper() {
    var w = 1080, h = 1920;
    var card = makeCanvas(1200, 2000, function (cc) { drawCard(cc, state, 2); });
    var paper = PAPER[state.paper] || PAPER.ivory;

    var c = makeCanvas(w, h, function (cc) {
      var bg = cc.createLinearGradient(0, 0, w * 0.6, h);
      bg.addColorStop(0, paper.light);
      bg.addColorStop(0.45, paper.base);
      bg.addColorStop(1, paper.deep);
      cc.fillStyle = bg;
      cc.fillRect(0, 0, w, h);

      cc.save();
      cc.globalCompositeOperation = paper.dark ? 'screen' : 'multiply';
      cc.globalAlpha = paper.dark ? 0.45 : 0.6;
      cc.drawImage(paperTexture(paper), 0, 0, w, h);
      cc.restore();

      var glow = cc.createRadialGradient(w * 0.5, h * 0.42, 60, w * 0.5, h * 0.42, h * 0.7);
      glow.addColorStop(0, paper.dark ? 'rgba(255,246,222,.14)' : 'rgba(255,252,240,.32)');
      glow.addColorStop(0.6, 'rgba(255,250,240,.05)');
      glow.addColorStop(1, 'rgba(255,255,255,0)');
      cc.fillStyle = glow;
      cc.fillRect(0, 0, w, h);

      var cw = 690, ch = Math.round(690 * H / W);
      var x = (w - cw) / 2, y = Math.round((h - ch) / 2) - 26;

      cc.save();
      cc.shadowColor = 'rgba(40,24,10,.38)';
      cc.shadowBlur = 54;
      cc.shadowOffsetY = 26;
      cc.drawImage(card, x, y, cw, ch);
      cc.restore();

      cc.textAlign = 'center';
      cc.textBaseline = 'middle';
      cc.globalAlpha = 0.55;
      cc.fillStyle = paper.ink;
      cc.font = '400 20px "Gowun Dodum","Plus Jakarta Sans",sans-serif';
      cc.fillText('단비 놀이터 · Korean Folk Talisman', w / 2, y + ch + 78);
    });

    c.toBlob(function (blob) {
      download(blob, stampName() + '-wallpaper.png');
      toast(t('toastWall'));
    }, 'image/png');
  }

  /* ------------------------------------------------------------------ print */
  function buildSheets() {
    var area = document.getElementById('printArea');
    area.innerHTML = '';

    var front = makeCanvas(1200, 2000, function (cc) { drawCard(cc, state, 2); }).toDataURL('image/png');
    var back = makeCanvas(1200, 2000, function (cc) { drawBack(cc, state, 2); }).toDataURL('image/png');

    function sheet(url, caption) {
      var s = document.createElement('div');
      s.className = 'sheet';
      var cap = document.createElement('div');
      cap.className = 'sheet-cap';
      cap.innerHTML = '<span>' + caption + '</span><span>' + t('cutNote') + '</span>';
      s.appendChild(cap);
      var g = document.createElement('div');
      g.className = 'sheet-grid';
      for (var i = 0; i < 6; i++) {
        var pc = document.createElement('div');
        pc.className = 'pc';
        var img = document.createElement('img');
        img.src = url;
        img.alt = '';
        pc.appendChild(img);
        var fold = document.createElement('div');
        fold.className = 'fold';
        pc.appendChild(fold);
        g.appendChild(pc);
      }
      s.appendChild(g);
      area.appendChild(s);
      return s;
    }

    sheet(front, 'Korean Folk Talisman · 단비 놀이터');
    sheet(back, t('backNote') + ' · Korean Folk Talisman');

    return Array.prototype.map.call(area.querySelectorAll('img'), function (img) {
      return img.decode ? img.decode().catch(function () {}) : Promise.resolve();
    });
  }

  function doPrint() {
    toast(t('toastPrint'));
    var ps = buildSheets();
    Promise.all(ps).then(function () {
      setTimeout(function () { window.print(); }, 120);
    });
  }

  /* ------------------------------------------------------------------ toast */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('on'); }, 2200);
  }

  /* -------------------------------------------------------------------- UI */
  var tilesEl = document.getElementById('tiles');
  var papersEl = document.getElementById('papers');
  var foilsEl = document.getElementById('foils');
  var storyEl = document.getElementById('story');
  var paperNameEl = document.getElementById('paperName');
  var foilNameEl = document.getElementById('foilName');
  var capTypeEl = document.getElementById('capType');

  function buildTiles() {
    tilesEl.innerHTML = '';
    TYPES.forEach(function (tp) {
      var p = PAPER[tp.paper];
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'tile';
      b.setAttribute('aria-pressed', tp.id === state.type ? 'true' : 'false');
      b.setAttribute('data-type', tp.id);
      b.style.setProperty('--tile-bg', p.base);
      b.style.setProperty('--tile-ink', p.ink);
      var g = document.createElement('span');
      g.className = 'tile-glyph';
      g.textContent = tp.tile;
      var n = document.createElement('span');
      n.className = 'tile-name';
      n.textContent = tp.name[state.lang] || tp.name.en;
      b.appendChild(g); b.appendChild(n);
      b.addEventListener('click', function () {
        state.type = tp.id;
        state.paper = tp.paper;   /* each blessing arrives on its own paper */
        buildTiles(); buildPapers(); paintUiText();
        paint();
      });
      tilesEl.appendChild(b);
    });
  }

  function buildPapers() {
    papersEl.innerHTML = '';
    PAPERS.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'sw';
      b.setAttribute('aria-pressed', p.id === state.paper ? 'true' : 'false');
      b.setAttribute('aria-label', p.name[state.lang] || p.name.en);
      b.title = p.name[state.lang] || p.name.en;
      var s = document.createElement('span');
      s.style.background = 'linear-gradient(150deg,' + p.light + ',' + p.base + ' 55%,' + p.deep + ')';
      b.appendChild(s);
      var lab = document.createElement('i');
      lab.textContent = p.name[state.lang] || p.name.en;
      b.appendChild(lab);
      b.addEventListener('click', function () { state.paper = p.id; buildPapers(); paintUiText(); paint(); });
      papersEl.appendChild(b);
    });
  }

  function buildFoils() {
    foilsEl.innerHTML = '';
    FOILS.forEach(function (f) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'foil-btn';
      b.setAttribute('aria-pressed', f.id === state.foil ? 'true' : 'false');
      b.style.setProperty('--f1', f.hi);
      b.style.setProperty('--f2', f.from);
      b.style.setProperty('--f3', f.mid);
      var i = document.createElement('i');
      i.setAttribute('aria-hidden', 'true');
      var sp = document.createElement('span');
      sp.textContent = f.name[state.lang] || f.name.en;
      b.appendChild(i); b.appendChild(sp);
      b.addEventListener('click', function () { state.foil = f.id; buildFoils(); paintUiText(); paint(); });
      foilsEl.appendChild(b);
    });
  }

  function paintUiText() {
    var tp = TYPE[state.type];
    var p = PAPER[state.paper];
    var f = FOIL[state.foil];

    storyEl.innerHTML = '<b>' + (tp.name[state.lang] || tp.name.en) + '</b> · ' +
      (tp.phrase[state.lang] || tp.phrase.en) +
      '<span class="story-ko">' + (tp.story[state.lang] || tp.story.en) + '</span>';

    paperNameEl.textContent = p.name[state.lang] || p.name.en;
    foilNameEl.textContent = f.name[state.lang] || f.name.en;
    capTypeEl.textContent = tp.name[state.lang] || tp.name.en;

    /* keep the pressed states honest after a language change */
    Array.prototype.forEach.call(tilesEl.children, function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-type') === state.type ? 'true' : 'false');
    });
  }

  /* apply the language pack to the page chrome */
  var I18N_ATTR = {
    'data-i18n': 'textContent',
    'data-i18n-html': 'innerHTML',
    'data-i18n-ph': 'placeholder'
  };

  function applyLang(lang) {
    state.lang = lang;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
    var nodes = document.querySelectorAll('[data-i18n],[data-i18n-html],[data-i18n-ph]');
    Array.prototype.forEach.call(nodes, function (el) {
      for (var attr in I18N_ATTR) {
        var key = el.getAttribute(attr);
        if (key) {
          var v = t(key);
          if (I18N_ATTR[attr] === 'placeholder') el.placeholder = v;
          else if (I18N_ATTR[attr] === 'innerHTML') el.innerHTML = v;
          else el.textContent = v;
        }
      }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang ? 'true' : 'false');
    });
    buildTiles(); buildPapers(); buildFoils(); paintUiText();
    paint();
  }

  /* ------------------------------------------------------------------ bind */
  function bindInputs() {
    var nameEl = document.getElementById('inName');
    var sealEl = document.getElementById('inSeal');
    var wishEl = document.getElementById('inWish');
    var dateEl = document.getElementById('inDate');
    var wishCount = document.getElementById('wishCount');
    var sealCount = document.getElementById('sealCount');

    var pending = false;
    function schedule() {
      if (pending) return;
      pending = true;
      requestAnimationFrame(function () { pending = false; paint(); });
    }

    nameEl.addEventListener('input', function () { state.to = nameEl.value; schedule(); });
    sealEl.addEventListener('input', function () {
      state.seal = sealEl.value.slice(0, 3);
      if (sealEl.value !== state.seal) sealEl.value = state.seal;
      sealCount.textContent = state.seal.length + '/3';
      schedule();
    });
    wishEl.addEventListener('input', function () {
      state.wish = wishEl.value;
      wishCount.textContent = state.wish.length + '/60';
      schedule();
    });
    dateEl.addEventListener('change', function () {
      var d = dateEl.value ? new Date(dateEl.value + 'T12:00:00') : new Date();
      if (!isNaN(d)) state.date = d;
      schedule();
    });
    /* default date = today in the local calendar */
    var today = new Date();
    dateEl.value = today.getFullYear() + '-' +
      String(today.getMonth() + 1).padStart(2, '0') + '-' +
      String(today.getDate()).padStart(2, '0');
    state.date = today;

    Array.prototype.forEach.call(document.querySelectorAll('[data-tone]'), function (b) {
      b.addEventListener('click', function () {
        state.tone = b.getAttribute('data-tone');
        Array.prototype.forEach.call(document.querySelectorAll('[data-tone]'), function (o) {
          o.setAttribute('aria-pressed', o === b ? 'true' : 'false');
        });
        paint();
      });
    });

    document.getElementById('btnPng').addEventListener('click', savePng);
    document.getElementById('btnWall').addEventListener('click', saveWallpaper);
    document.getElementById('btnPrint').addEventListener('click', doPrint);
    document.getElementById('btnReset').addEventListener('click', function () {
      state.type = 'bok'; state.paper = 'ivory'; state.foil = 'gold';
      state.to = ''; state.wish = ''; state.seal = '단비'; state.tone = 'gift';
      state.date = new Date();
      nameEl.value = ''; wishEl.value = ''; sealEl.value = '단비';
      wishCount.textContent = '0/60';
      sealCount.textContent = '2/3';
      var d = new Date();
      dateEl.value = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      Array.prototype.forEach.call(document.querySelectorAll('[data-tone]'), function (o) {
        o.setAttribute('aria-pressed', o.getAttribute('data-tone') === 'gift' ? 'true' : 'false');
      });
      buildTiles(); buildPapers(); buildFoils(); paintUiText(); paint();
    });

    Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
      b.addEventListener('click', function () { applyLang(b.getAttribute('data-lang')); });
    });

    /* remember the language across the playground */
    try {
      var stored = localStorage.getItem('danbi-lang');
      if (stored && I18N[stored]) state.lang = stored;
    } catch (e) {}
  }

  /* ------------------------------------------------------------------- boot */
  function loadFonts() {
    if (!document.fonts || !document.fonts.load) return Promise.resolve();
    var sample = '복 福 緣 財 必中 壽 安 和 喜 단비 마음 日本語の文章 韩国传统护身符的祝愿 平安幸福财富健康縁起 Aa';
    var specs = [
      '400 100px "Gowun Batang"', '700 100px "Gowun Batang"',
      '400 20px "Gowun Dodum"',
      '500 100px "Noto Serif KR"', '600 100px "Noto Serif KR"', '700 100px "Noto Serif KR"',
      '400 20px "Cormorant Garamond"', 'italic 400 20px "Cormorant Garamond"',
      '400 14px "Plus Jakarta Sans"', '600 14px "Plus Jakarta Sans"', '700 14px "Plus Jakarta Sans"'
    ];
    return Promise.all(specs.map(function (s) {
      return document.fonts.load(s, sample).catch(function () {});
    })).then(function () { return document.fonts.ready; }).catch(function () {});
  }

  function boot() {
    /* the playground keeps one language setting for every corner */
    try {
      var stored = localStorage.getItem('danbi-lang');
      if (stored && I18N[stored]) state.lang = stored;
    } catch (e) {}
    state.lang = (I18N[state.lang] ? state.lang : 'en');
    applyLang(state.lang);
    bindInputs();
    paint();

    loadFonts().then(function () {
      paint();
    });

    /* keep the tab title in the chosen language */
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) paint();
    });
    try { localStorage.setItem('danbi-lang', state.lang); } catch (e) {}
    Array.prototype.forEach.call(document.querySelectorAll('.langs button'), function (b) {
      b.addEventListener('click', function () {
        try { localStorage.setItem('danbi-lang', b.getAttribute('data-lang')); } catch (e) {}
      });
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
