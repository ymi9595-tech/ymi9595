/* ==========================================================================
   단비 사주·타로 — 확장 인사이트 모듈
   ① 재물·직업·연애  ② 신살(神煞)  ③ 2027 신년·월별 흐름
   ④ 개운법  ⑤ 건강·귀인  ⑥ 선택형 고민 질문지
   ⑦ 타로·수정구 질문 프리셋
   모든 계산과 해석은 브라우저 안에서만 이뤄집니다.
   ========================================================================== */
(function (global) {
  'use strict';

  var SC = global.SajuCore, C = global.SajuContent, W = global.World;
  var EL = ['목', '화', '토', '금', '수'];
  var ELCOL = { '목': '#3FA07A', '화': '#E4594F', '토': '#E0A63A', '금': '#C9D3E0', '수': '#4A6FBF' };
  var ELHAN = { '목': '木', '화': '火', '토': '土', '금': '金', '수': '水' };
  var TG = { '비견': '비겁', '겁재': '비겁', '식신': '식상', '상관': '식상', '편재': '재성', '정재': '재성', '편관': '관성', '정관': '관성', '편인': '인성', '정인': '인성' };
  var SEASON = { '목': '봄', '화': '여름', '토': '환절기', '금': '가을', '수': '겨울' };
  var D = global.SajuDeep || null;

  /* 따뜻한 마무리 문장 — 같은 사람에게는 늘 같은 문장이 오도록 위치값으로 고른다 */
  function hope(r, salt) {
    if (!D || !D.HOPE || !D.HOPE.length) return '기운은 노력으로 다듬을 수 있습니다. 한 걸음씩만 가면 됩니다.';
    var s = 0, str = (r.iljuKey || '') + (salt || '') + (r.strength ? r.strength.label : '');
    for (var i = 0; i < str.length; i++) s = (s * 31 + str.charCodeAt(i)) % 9973;
    return D.HOPE[s % D.HOPE.length];
  }
  function ganKey(r) { return SC.GAN[r.pillars[2].gan]; }
  function zhiKey(r) { return SC.ZHI[r.pillars[2].zhi]; }
  function deepGan(r) { return (D && D.GAN[ganKey(r)]) || null; }
  function deepBranch(r) { return (D && D.BRANCH[zhiKey(r)]) || null; }
  function deepGroup(r) { return (D && D.GROUP[r.topGroup]) || D.GROUP['비겁']; }
  function deepStrength(r) { return (D && D.STRENGTH[r.strength.label]) || D.STRENGTH['중화']; }
  function deepSeason(r, kind) { return (D && r.season) ? D.SEASON[kind][r.season.key] : ''; }

  function mod(n) { return ((n % 5) + 5) % 5; }
  function idx(el) { return EL.indexOf(el); }
  /* 받침 여부에 따라 조사를 고른다: josa('수','이','가') → '수가' */
  function josa(word, withBatchim, without) {
    var s = String(word);
    var code = s.charCodeAt(s.length - 1);
    var hangul = code >= 0xAC00 && code <= 0xD7A3;
    var has = hangul ? ((code - 0xAC00) % 28) !== 0 : false;
    return s + (has ? withBatchim : without);
  }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ======================================================================
     0. 공통 계산
     ====================================================================== */
  function yongsin(r) {
    var de = idx(r.dayEl);
    var cands = r.strength.label === '신강' ? [mod(de + 1), mod(de + 2), mod(de + 3)] : [mod(de + 4), de];
    var best = cands.map(function (i) { return { key: EL[i], pct: r.elements[i].pct }; })
      .sort(function (a, b) { return a.pct - b.pct; })[0];
    return { el: best.key, pct: best.pct, dir: r.strength.label === '신강' ? '기운을 덜어내는' : '나를 돕는' };
  }
  function elOfBranch(ch) { return EL[SC.EL_ZHI[SC.ZHI.indexOf(ch)]]; }

  /* ======================================================================
     1. 신살(神煞) 판별
     ====================================================================== */
  var G3 = { '寅': 'A', '午': 'A', '戌': 'A', '申': 'B', '子': 'B', '辰': 'B', '巳': 'C', '酉': 'C', '丑': 'C', '亥': 'D', '卯': 'D', '未': 'D' };
  var DOHWA = { A: '卯', B: '酉', C: '午', D: '子' };
  var YEOKMA = { A: '申', B: '寅', C: '亥', D: '巳' };
  var HWAGAE = { A: '戌', B: '辰', C: '丑', D: '未' };
  var CHEONEUL = { '甲': ['丑', '未'], '戊': ['丑', '未'], '庚': ['丑', '未'], '乙': ['子', '申'], '己': ['子', '申'], '丙': ['亥', '酉'], '丁': ['亥', '酉'], '壬': ['卯', '巳'], '癸': ['卯', '巳'], '辛': ['寅', '午'] };
  var MUNCHANG = { '甲': '巳', '乙': '午', '丙': '申', '丁': '酉', '戊': '申', '己': '酉', '庚': '亥', '辛': '子', '壬': '寅', '癸': '卯' };
  var HONGYEOM = { '甲': '午', '乙': '午', '丙': '寅', '丁': '未', '戊': '辰', '己': '辰', '庚': '戌', '辛': '酉', '壬': '子', '癸': '申' };
  var GEUMYEO = { '甲': '辰', '乙': '巳', '丙': '未', '丁': '申', '戊': '未', '己': '申', '庚': '戌', '辛': '亥', '壬': '丑', '癸': '寅' };
  var YANGIN = { '甲': '卯', '丙': '午', '戊': '午', '庚': '酉', '壬': '子' };
  var GOEGANG = ['庚辰', '庚戌', '壬辰', '壬戌', '戊戌'];
  var BAEKHO = ['甲辰', '乙未', '丙戌', '丁丑', '戊辰', '己未', '庚戌', '辛丑', '壬辰', '癸未'];

  var SAL_INFO = {
    dohwa: {
      name: '도화살', hanja: '桃花煞', emoji: '🌸', tag: '인기·매력 치트키',
      read: '사람의 시선을 먼저 끄는 기운입니다. 말을 많이 하지 않아도 분위기의 중심에 서고, 인연이 자연스럽게 따라붙습니다. 자기관리가 되는 사람에게는 가장 강한 무기가 됩니다.',
      tip: '인기와 진짜 사랑은 다릅니다. 좋아하는 한 사람에게만 집중할 때 도화가 힘을 발휘해요.',
      miss: '첫눈에 꽂히는 타입은 아니지만, 알수록 매력이 올라가는 쪽입니다. 관계가 깊어질수록 유리한 사주예요.'
    },
    yeokma: {
      name: '역마살', hanja: '驛馬煞', emoji: '🐎', tag: '움직여야 돈 버는 역마',
      read: '한자리에 오래 묶여 있으면 답답해지고, 움직이는 만큼 기회가 붙는 기운입니다. 이사·출장·여행·다른 지역·온라인처럼 판을 넓히는 일에서 운이 트입니다.',
      tip: '다만 움직임이 잦으면 관계가 얕아지기 쉬워요. 한 축(집·가족·한 사람)은 꼭 고정해 두세요.',
      miss: '역마가 없어 한곳에서 깊어지는 안정형입니다. 이직을 반복하기보다 한 자리를 넓히는 쪽이 이득이에요.'
    },
    hwagae: {
      name: '화개살', hanja: '華蓋煞', emoji: '🎨', tag: '혼자 파고드는 천재 기질',
      read: '혼자 파고들 때 가장 큰 결과물이 나오는 기운입니다. 예술·연구·기술·글쓰기처럼 깊이가 필요한 분야에서 남과 다른 결을 만듭니다. 종교·철학·명상과도 인연이 깊어요.',
      tip: '혼자 있는 시간이 생산의 시간입니다. 다만 사람과 완전히 끊기면 고립되니, 일주일에 한 번은 밖으로 나오세요.',
      miss: '화개가 없어 사람과 섞이며 에너지를 얻는 편입니다. 같이 만들 때 더 좋은 결과가 나와요.'
    },
    hongyeom: {
      name: '홍염살', hanja: '紅艶煞', emoji: '🌹', tag: '은근히 사람 홀리는 홍염',
      read: '조용한데 자꾸 눈에 밟히는 매력의 기운입니다. 화려하게 꾸미지 않아도 말투·눈빛에서 사람을 끄는 힘이 나옵니다. 감정의 온도가 높아 사랑에 진심인 편이에요.',
      tip: '매력이 오해를 부를 수 있어요. 애매한 신호는 일찍 정리하는 게 나를 지키는 길입니다.',
      miss: '홍염이 없어 매력이 천천히 드러나는 편입니다. 오래 곁에 둔 사람이 결국 반하게 되는 타입이에요.'
    },
    cheoneul: {
      name: '천을귀인', hanja: '天乙貴人', emoji: '🕊️', tag: '막힐 때 나타나는 귀인복',
      read: '큰일 앞에서 도와주는 사람이 나타나는 복입니다. 혼자 감당하기 어려운 순간에 결정적인 손이 들어오고, 위기를 넘기는 힘이 있습니다.',
      tip: '귀인은 기다린다고 오지 않습니다. 먼저 “도와주세요”라고 말할 때 그 문이 열립니다.',
      miss: '천을귀인이 없어 스스로 해결하는 힘으로 자라는 사주입니다. 대신 내가 누군가의 귀인이 되어 주면 그 복이 돌아와요.'
    },
    munchang: {
      name: '문창귀인', hanja: '文昌貴人', emoji: '📜', tag: '글과 말로 먹고사는 문창',
      read: '글과 말이 밥이 되는 기운입니다. 공부·자격·문서·콘텐츠에서 남보다 빨리 길을 찾고, 시험운이 붙는 편입니다.',
      tip: '머릿속에만 두면 사라집니다. 하루 한 줄이라도 기록으로 남기면 이 기운이 재산이 됩니다.',
      miss: '문창이 없어 글보다 경험으로 익히는 편입니다. 직접 해 본 것이 가장 오래 남는 사주예요.'
    },
    geumyeo: {
      name: '금여록', hanja: '金輿祿', emoji: '👑', tag: '타고난 복록 · 금여',
      read: '생활이 넉넉해지고 배우자·가족 덕이 따르는 복입니다. 먹고 입는 걱정이 적고, 귀한 자리에 앉는 일이 생깁니다.',
      tip: '복을 당연하게 여기면 새어 나갑니다. 받은 만큼 기록하고 나누면 오래갑니다.',
      miss: '금여록이 없어 스스로 만드는 복에 강합니다. 내 손으로 번 것에서 안정감을 얻는 사주예요.'
    },
    yangin: {
      name: '양인살', hanja: '羊刃煞', emoji: '🗡️', tag: '칼 같은 결단 양인',
      read: '필요할 때 칼을 뽑을 줄 아는 결단의 기운입니다. 승부처에서 강하고, 남이 못 하는 일을 밀고 나가는 힘이 있습니다.',
      tip: '날을 세우면 관계가 먼저 베입니다. 결단은 하되 말은 부드럽게 — 그 균형이 성패를 가릅니다.',
      miss: '양인이 없어 부드럽게 조율하는 쪽입니다. 다만 잘라야 할 때 한 박자 늦으면 아까운 기회가 지나가니, 작은 결단부터 연습하면 충분합니다.'
    },
    goegang: {
      name: '괴강살', hanja: '魁罡煞', emoji: '🐯', tag: '범 같은 카리스마 괴강',
      read: '극과 극을 오가는 강한 기운입니다. 한번 마음먹으면 다른 사람이 말려도 못 멈추고, 그 힘으로 큰일을 해냅니다.',
      tip: '기복이 큰 대신 에너지가 큽니다. 결정하기 전 하루만 두면 실수가 줄어요.',
      miss: '괴강이 없어 감정의 기복이 비교적 잔잔한 편입니다. 꾸준함으로 이기는 사주예요.'
    },
    baekho: {
      name: '백호살', hanja: '白虎煞', emoji: '🔥', tag: '화끈한 추진력 백호',
      read: '불같이 밀어붙이는 추진력의 기운입니다. 결단이 빠르고 행동이 과감해 남보다 먼저 도착합니다.',
      tip: '급할수록 안전을 챙기세요. 차량·운동·수술처럼 몸이 걸린 일은 한 번 더 확인하는 습관이 복이 됩니다.',
      miss: '백호가 없어 신중하게 움직이는 편입니다. 다만 기회 앞에서 한 박자 빠르게 나가는 연습이 필요해요.'
    }
  };

  function branchesOf(r) {
    var lb = ['년', '월', '일', '시'];
    return r.pillars.map(function (p, i) {
      return {
        ch: (p.zhi === null || p.zhi === undefined) ? null : SC.ZHI[p.zhi],
        lb: lb[i],
        gz: (p.gan !== null && p.gan !== undefined && p.zhi !== null && p.zhi !== undefined) ? SC.GAN[p.gan] + SC.ZHI[p.zhi] : ''
      };
    });
  }

  var POS_KEY = ['year', 'month', 'day', 'hour'];

  function shinsal(r) {
    var b = branchesOf(r);
    var dayGanHan = SC.GAN[r.pillars[2].gan];
    var dayPillar = SC.GAN[r.pillars[2].gan] + SC.ZHI[r.pillars[2].zhi];
    var active = [], quiet = [];

    function posReads(key, idxs) {
      var tbl = D.SAL_POS[key] || {};
      return idxs.map(function (i) { return tbl[POS_KEY[i]] || ''; }).filter(function (x) { return !!x; });
    }
    function push(list, key, hits) {
      var info = SAL_INFO[key];
      var idxs = hits.map(function (h) { return h.i; });
      list.push({ key: key, name: info.name, hanja: info.hanja, emoji: info.emoji, tag: info.tag,
        read: info.read, tip: info.tip, miss: info.miss,
        evidence: hits.map(function (h) { return h.ev; }).join(' / '),
        posLabels: hits.map(function (h) { return h.lb + '지'; }),
        posReads: posReads(key, idxs) });
    }

    /* 지지 삼합 기준 — 년지·일지에서 출발 */
    [['dohwa', DOHWA], ['yeokma', YEOKMA], ['hwagae', HWAGAE]].forEach(function (pair) {
      var key = pair[0], map = pair[1], hits = [];
      [0, 2].forEach(function (baseIdx) {
        var base = b[baseIdx];
        if (!base.ch) return;
        var target = map[G3[base.ch]];
        b.forEach(function (cur, i) {
          if (!cur.ch || i === baseIdx) return;
          if (cur.ch === target && !hits.some(function (h) { return h.i === i; })) {
            hits.push({ i: i, lb: cur.lb, ev: base.lb + '지 ' + base.ch + ' 기준 ' + target + ' → ' + cur.lb + '지에 자리' });
          }
        });
      });
      if (hits.length) push(active, key, hits); else push(quiet, key, []);
    });

    /* 일간 기준 */
    [['cheoneul', CHEONEUL], ['munchang', MUNCHANG], ['hongyeom', HONGYEOM], ['geumyeo', GEUMYEO], ['yangin', YANGIN]].forEach(function (pair) {
      var key = pair[0], tbl = pair[1];
      var targets = tbl[dayGanHan];
      if (!targets) { push(quiet, key, []); return; }
      if (typeof targets === 'string') targets = [targets];
      var hits = [];
      b.forEach(function (cur, i) {
        if (!cur.ch) return;
        if (targets.indexOf(cur.ch) >= 0) hits.push({ i: i, lb: cur.lb, ev: '일간 ' + dayGanHan + ' 기준 ' + targets.join('·') + ' → ' + cur.lb + '지에 자리' });
      });
      if (hits.length) push(active, key, hits); else push(quiet, key, []);
    });

    /* 일주 기준 */
    if (GOEGANG.indexOf(dayPillar) >= 0) push(active, 'goegang', [{ i: 2, lb: '일', ev: '일주 ' + dayPillar }]);
    else push(quiet, 'goegang', []);
    if (BAEKHO.indexOf(dayPillar) >= 0) push(active, 'baekho', [{ i: 2, lb: '일', ev: '일주 ' + dayPillar }]);
    else push(quiet, 'baekho', []);

    /* 표시 순서 고정 */
    var ORDER = ['dohwa', 'yeokma', 'hwagae', 'hongyeom', 'cheoneul', 'munchang', 'geumyeo', 'yangin', 'goegang', 'baekho'];
    function byOrder(a, b2) { return ORDER.indexOf(a.key) - ORDER.indexOf(b2.key); }
    active.sort(byOrder); quiet.sort(byOrder);
    return { active: active, quiet: quiet };
  }

  function has(sal, key) {
    for (var i = 0; i < sal.active.length; i++) if (sal.active[i].key === key) return true;
    return false;
  }

  /* ======================================================================
     2. 2027 정미년 월별 흐름
     ====================================================================== */
  var MONTH_GZ = [['辛', '丑'], ['壬', '寅'], ['癸', '卯'], ['甲', '辰'], ['乙', '巳'], ['丙', '午'], ['丁', '未'], ['戊', '申'], ['己', '酉'], ['庚', '戌'], ['辛', '亥'], ['壬', '子']];
  var MONTH_ACT = {
    '재성': {
      good: '돈이 도는 달 — 정산·판매·계약·협상에 손대면 실제 수익이 붙습니다.',
      ok: '수입과 지출이 같이 움직이는 달 — 장부를 한 번 정리하세요.',
      care: '돈이 새기 쉬운 달 — 큰 지출만 하루 미루면 충분히 막을 수 있습니다. 그 하루가 한 달의 여유를 만들어 줍니다.'
    },
    '관성': {
      good: '직장·문서의 달 — 지원·승진·계약서 검토에 유리합니다.',
      ok: '해야 할 일이 정리되는 달 — 미뤄 둔 서류를 처리하세요.',
      care: '압박이 큰 달 — 무리한 약속만 줄이면 됩니다. 윗사람에게는 정면보다 한 발 물러 말하면 오히려 신뢰가 쌓입니다.'
    },
    '인성': {
      good: '배움·문서의 달 — 자격·공부·집 정리에 좋습니다.',
      ok: '머리를 쓰는 일이 풀리는 달 — 계획을 세우고 정리하세요.',
      care: '생각이 많아지는 달 — 작은 결정 하나를 오늘 정해 보세요. 그것만으로도 충분히 흐름이 풀립니다.'
    },
    '식상': {
      good: '표현의 달 — 홍보·발표·콘텐츠를 내놓으면 반응이 옵니다.',
      ok: '말과 결과물이 필요한 달 — 하나만 끝내도 성과입니다.',
      care: '말이 앞서기 쉬운 달 — 한 번만 더 듣고 말하면 구설이 오히려 호감으로 바뀝니다.'
    },
    '비겁': {
      good: '사람의 달 — 모임·소개·동업이 기회로 이어집니다.',
      ok: '동료와 손발 맞출 일이 많은 달 — 역할을 미리 나누세요.',
      care: '경쟁과 신경전이 생기는 달 — 돈거래만 잠시 미루면 됩니다. 역할을 나누면 오히려 든든한 동료가 됩니다.'
    }
  };

  function monthly(r) {
    var dayGan = r.pillars[2].gan, dayZhi = SC.ZHI[r.pillars[2].zhi];
    var meIdx = idx(r.dayEl);
    var relS = { samhap: 3, yukhap: 2.6, same: 1, plain: 0.9, hae: -0.6, pa: -0.6, hyung: -1.1, wonjin: -1.1, chung: -2 };
    var eS = [1, -0.5, 1.5, -2, 2];
    var list = MONTH_GZ.map(function (m, i) {
      var gan = SC.GAN.indexOf(m[0]);
      var rel = SC.branchRelation(dayZhi, m[1]);
      var bEl = elOfBranch(m[1]);
      var d = mod(idx(bEl) - meIdx);
      var god = TG[SC.tenGod(dayGan, gan)];
      var score = Math.round((relS[rel.type] + eS[d]) * 10) / 10;
      var level = score >= 3 ? 'good' : score >= 0.6 ? 'ok' : 'care';
      return {
        m: i + 1, gan: m[0], zhi: m[1], gz: m[0] + m[1], god: god, el: bEl,
        rel: rel, score: score, level: level,
        act: MONTH_ACT[god][level]
      };
    });
    var goods = list.filter(function (x) { return x.level === 'good'; });
    var cares = list.filter(function (x) { return x.level === 'care'; });
    var bestList = (goods.length ? goods : list.slice().sort(function (a, b) { return b.score - a.score; }).slice(0, 2));
    var careList = (cares.length ? cares.slice().sort(function (a, b) { return a.score - b.score; }).slice(0, 3) : list.slice().sort(function (a, b) { return a.score - b.score; }).slice(0, 2));
    return {
      list: list,
      best: bestList.slice().sort(function (a, b) { return a.m - b.m; }),
      care: careList.slice().sort(function (a, b) { return a.m - b.m; })
    };
  }

  function yearCheck(r) {
    var birth = r.solar.y;
    var ageSe = 2027 - birth + 1;
    var ageMan = 2027 - birth;
    var badges = [];
    var yearZhi = SC.ZHI[r.pillars[0].zhi];
    var grp = G3[yearZhi];

    /* 삼재 — 겁주지 않고 준비의 해로 읽는다 */
    var sam;
    if (grp === 'D') sam = '2027년은 ' + r.yearAnimal + '띠의 삼재 마지막 해(날삼재)입니다. 3년의 흐름이 마무리되는 해라 정리와 마무리에 힘을 주면, 다음 9년이 한결 가벼워집니다. 정리는 곧 새 출발의 준비입니다.';
    else if (grp === 'C') sam = r.yearAnimal + '띠는 2028년부터 삼재가 시작됩니다(2028 → 2029 → 2030). 2027년은 그 전의 준비 해로, 몸과 재정의 기반을 미리 다져 두면 삼재도 충분히 편안하게 지나갑니다.';
    else if (grp === 'A') sam = r.yearAnimal + '띠의 삼재는 2031년에 시작됩니다. 2027년은 삼재와 무관한 해이라 마음 놓고 새 일을 펼쳐도 좋습니다.';
    else sam = r.yearAnimal + '띠의 삼재는 2022~2024년에 이미 지나갔습니다. 그 경험으로 단단해진 힘이 2027년에 결실로 돌아옵니다.';

    /* 아홉수 */
    var nine = null;
    if (ageSe % 10 === 9 || ageMan % 10 === 9) {
      nine = '2027년은 아홉수(세는나이 ' + ageSe + '세)입니다. 크게 벌이기보다 새는 곳을 막는 해로 쓰면, 다음 10년의 발판이 됩니다. 아홉수는 원래 몸과 지출을 한 번 돌아보라는 친절한 신호입니다.';
    } else {
      var nextAge = ageSe; while (nextAge % 10 !== 9) nextAge++;
      nine = '2027년은 아홉수가 아닙니다(세는나이 ' + ageSe + '세). 다음 아홉수는 ' + (2027 + (nextAge - ageSe)) + '년입니다.';
    }

    /* 대운 전환기 · 현재 대운 */
    var cur = null, turn = null;
    r.daewoon.list.forEach(function (d2) {
      if (!cur && ageSe >= d2.ageFrom && ageSe < d2.ageFrom + 10) cur = d2;
      if (!turn && Math.abs(ageSe - d2.ageFrom) <= 1) turn = d2;
    });
    var dw;
    if (turn) {
      dw = '2027년은 ' + turn.ageFrom + '세 ' + turn.gan + turn.zhi + '(' + turn.ganKo + turn.zhiKo + ') 대운으로 넘어가는 전환기입니다. 사람·일·사는 곳이 한 번 정리될 수 있는데, 이는 더 좋은 판에 올라타기 위한 자연스러운 정리입니다.';
    } else if (cur) {
      var next = null;
      r.daewoon.list.forEach(function (d2) { if (!next && d2.ageFrom > ageSe) next = d2; });
      dw = '2027년은 ' + cur.ageFrom + '세부터 시작한 ' + cur.gan + cur.zhi + '(' + cur.ganKo + cur.zhiKo + ') 대운 안에 있습니다. ' +
        (next ? '다음 전환은 ' + next.ageFrom + '세(' + (birth + next.ageFrom - 1) + '년) 전후 — 그때를 위해 지금 기반을 쌓는 해로 쓰세요.' : '이 대운의 기반을 다지는 해입니다.');
    } else {
      dw = '2027년은 첫 대운이 시작되기 전 童運(동운) 구간입니다. 주변 환경의 영향을 크게 받는 시기라, 좋은 사람 곁에 있는 것이 가장 큰 개운입니다.';
    }

    badges.push({ cls: 'badge', txt: '삼재 · ' + (grp === 'D' ? '날삼재(마지막 해)' : grp === 'C' ? '삼재 전 준비 해' : '해당 없음') });
    badges.push({ cls: 'badge', txt: '아홉수 · ' + ((ageSe % 10 === 9 || ageMan % 10 === 9) ? '해당' : '해당 없음') });
    badges.push({ cls: 'badge gold', txt: '대운 · ' + r.daewoon.dir + ' ' + r.daewoon.startAge + '세 시작' });
    if (r.johu) {
      badges.push({ cls: 'badge', txt: '2027 보충 · ' + r.johu.need + ' 기운' });
    }
    return { badges: badges, notes: [sam, nine, dw], ageSe: ageSe };
  }

  /* ======================================================================
     3. 재물 · 직업 · 연애
     ====================================================================== */
  var MONEY_BY_EL = {
    '목': '돈이 ‘자라나는’ 구조에 강합니다. 브랜드·콘텐츠·교육처럼 시간이 지날수록 값이 올라가는 것에 돈을 두면 쌓입니다.',
    '화': '사람과 화제에서 돈이 나옵니다. 홍보·방송·판매처럼 시선을 모으는 일에 돈을 걸면 회전이 빠릅니다.',
    '토': '땅과 실물에서 돈이 됩니다. 부동산·매장·설비처럼 흔들리지 않는 자산이 재산의 몸통이 됩니다.',
    '금': '단가와 정리에서 돈이 나옵니다. 값어치를 높여 비싸게 파는 구조와, 새는 지출을 잘라 내는 결단이 재산을 만듭니다.',
    '수': '흐름과 중개에서 돈이 됩니다. 유통·무역·플랫폼·정보처럼 물건과 사람이 오가는 자리에 있으면 수수료가 붙습니다.'
  };
  var JOB_BY_EL = {
    '목': ['교육·강의', '콘텐츠·출판', '브랜드 기획', '원예·농업'],
    '화': ['마케팅·방송', '영업·판매', '뷰티·스타일', '요식·서비스'],
    '토': ['부동산·건설', '유통·매장', '회계·총무', '복지·돌봄'],
    '금': ['법무·감사', '기술·제조', '디자인·편집', '금융·정밀'],
    '수': ['기획·전략', '무역·물류', 'IT·데이터', '상담·중개']
  };
  var HELP_SPOT = {
    '재성': '돈이 오가는 자리 — 거래처·고객·배우자 쪽에서 먼저 손을 내밉니다.',
    '관성': '직장의 선배·상사·자격을 가진 사람 쪽에서 옵니다. 조직 안에서 한 번 더 물어보세요.',
    '식상': '후배·제자·고객 쪽에서 옵니다. 가르치고 나눈 사람이 기회를 가져다줍니다.',
    '인성': '스승·어른·학교 쪽에서 옵니다. 배움의 자리에 나가면 귀인이 따라옵니다.',
    '비겁': '동기·친구·동업자 쪽에서 옵니다. 혼자 결정하지 말고 한 사람에게 상의하세요.'
  };
  /* 자음 → 오행 (작명 규칙) */
  var CONS_EL = {
    'ㄱ': '목', 'ㅋ': '목', 'ㄴ': '화', 'ㄷ': '화', 'ㄹ': '화', 'ㅌ': '화',
    'ㅇ': '토', 'ㅎ': '토', 'ㅅ': '금', 'ㅈ': '금', 'ㅊ': '금', 'ㅁ': '수', 'ㅂ': '수', 'ㅍ': '수'
  };
  var JOB_BY_GROUP = {
    '재성': '돈이 도는 자리(판매·유통·투자)에서 감각이 살아납니다.',
    '관성': '조직·자격·책임이 붙는 자리에서 인정받습니다.',
    '식상': '내 이름으로 결과물을 내는 자리(콘텐츠·제작·강의)가 천직입니다.',
    '인성': '배우고 가르치는 자리(연구·교육·자격직)에서 오래 갑니다.',
    '비겁': '동료와 함께 판을 키우는 자리, 또는 혼자 끝까지 해내는 1인 사업이 맞습니다.'
  };
  var JOB_SENTENCE = {
    '목': '교육·콘텐츠·브랜드처럼 시간이 지나며 자라는 일에서 오래 갑니다.',
    '화': '마케팅·방송·영업처럼 사람을 향해 말하고 보여 주는 일이 천직입니다.',
    '토': '부동산·유통·회계·돌봄처럼 기반을 다지고 사람을 챙기는 일이 맞습니다.',
    '금': '법무·기술·디자인처럼 정확성과 감각이 값이 되는 일에서 인정받습니다.',
    '수': '기획·전략·무역·데이터처럼 흐름을 읽고 연결하는 일이 맞습니다.'
  };
  var LOVE_BY_EL = {
    '목': '좋아하면 먼저 다가가 관계를 시작하는 쪽입니다. 상대가 따라올 시간을 주면 오래갑니다.',
    '화': '표현이 빠르고 뜨겁습니다. 식는 순간이 오면 상대가 크게 흔들리니 온도를 꾸준히 유지하세요.',
    '토': '천천히 믿고 쌓는 연애를 합니다. 말보다 행동으로 챙기지만, 무심해 보이지 않게 한마디를 더하세요.',
    '금': '취향과 기준이 분명해 아무나 마음을 열지 않습니다. 한 번 정하면 깊고 단호합니다.',
    '수': '상대의 감정을 먼저 읽습니다. 혼자 상상하며 서운해하기보다 확인하는 대화를 늘리세요.'
  };
  var PARTNER = {
    '목': '새로운 걸 같이 시작해 주는, 성장하는 사람',
    '화': '표현이 분명하고 분위기를 밝혀 주는 사람',
    '토': '약속을 지키고 자리를 잡아 주는 안정형',
    '금': '선을 분명히 하고 결정을 미루지 않는 사람',
    '수': '말없이 흐름을 읽고 여유를 주는 사람'
  };
  var HEALTH_BY_EL = {
    '목': { part: '간·담·눈·힘줄', tip: '눈이 쉽게 피로해지고 목·어깨가 굳기 쉬워요. 한 시간에 한 번 창밖을 보고, 술은 양을 정해 두세요.', food: '새싹 채소·부추·시금치' },
    '화': { part: '심장·혈압·수면', tip: '가슴 두근거림과 얕은 잠이 올 수 있어요. 카페인은 오후 두 시 이후로 끊고, 자기 전 화면을 줄이세요.', food: '붉은 과일·따뜻한 차' },
    '토': { part: '위장·소화·허리·관절', tip: '식사 시간이 흐트러지면 바로 배가 무거워져요. 저녁은 가볍게, 오래 앉아 있으면 허리를 펴 주세요.', food: '고구마·단호박·곡물밥' },
    '금': { part: '폐·기관지·피부·대장', tip: '건조함에 약해요. 환기와 물 마시기, 실내 습도를 챙기고 미세먼지 심한 날은 마스크를 쓰세요.', food: '배·무·도라지·흰 콩' },
    '수': { part: '신장·방광·귀·허리', tip: '냉증과 허리 피로가 오기 쉬워요. 발을 따뜻하게 하고 물을 자주 마시고, 밤잠을 줄이지 마세요.', food: '검은콩·미역·생선' }
  };
  var GAEWOON = {
    '목': { color: '에메랄드 그린', hex: '#3FA07A', num: '3 · 8', dir: '동쪽', food: '새싹 채소·부추·시금치·키위', hobby: '아침 산책·원예·스트레칭 요가', space: '창가, 식물이 있는 자리, 공원' },
    '화': { color: '코랄 레드', hex: '#E4594F', num: '2 · 7', dir: '남쪽', food: '붉은 과일·구운 채소·따뜻한 차', hobby: '햇빛 아래 걷기·댄스·가벼운 유산소', space: '밝은 조명의 거실, 햇빛 드는 창가' },
    '토': { color: '샴페인 베이지', hex: '#E0A63A', num: '5 · 10', dir: '집 안 한가운데', food: '고구마·단호박·곡물밥·대추', hobby: '텃밭 가꾸기·필라테스·맨발 걷기', space: '주방, 도자기·흙 소품, 낮은 가구' },
    '금': { color: '실버 화이트', hex: '#C9D3E0', num: '4 · 9', dir: '서쪽', food: '배·무·도라지·흰 콩·견과', hobby: '정리정돈·근력 운동·깊은 호흡', space: '정돈된 책상, 서쪽 방, 밝은 흰 조명' },
    '수': { color: '딥 네이비', hex: '#4A6FBF', num: '1 · 6', dir: '북쪽', food: '검은콩·미역·생선·충분한 물', hobby: '수영·독서·여행·명상', space: '조용한 방, 물소리, 어두운 침실' }
  };

  function moneyMode(r) {
    var py = r.tenGodCount['편재'] || 0, je = r.tenGodCount['정재'] || 0;
    if (py >= 2 && je >= 2) return { key: 'both', text: '정재와 편재가 함께 있는 사주입니다. 안정된 수입과 한 번의 큰 기회를 같이 다룰 수 있는 드문 구조예요. 고정 수입의 일부를 ‘기회 자금’으로 떼어 두는 방식이 가장 잘 맞습니다.' };
    if (py > je) return { key: 'pyun', text: '편재(偏財)가 강한 사주입니다. 한곳에 묶인 월급보다 여러 갈래로 도는 돈에 감각이 있습니다. 큰돈이 들어오는 만큼 새는 구멍도 커지니, 통장을 나누고 자동이체로 먼저 떼어 두는 장치가 필수예요.' };
    if (je > py) return { key: 'jeong', text: '정재(正財)가 강한 사주입니다. 크게 벌기보다 꾸준히 모으는 힘이 있습니다. 장부·자동적립·고정 수입이 재산의 뼈대이고, 급한 투자보다 한 우물의 단가를 올리는 쪽이 결국 이깁니다.' };
    return { key: 'none', text: '재성이 얇은 사주입니다. 돈 자체보다 ‘잘하는 것’이 먼저 커져야 돈이 따라오는 구조예요. 전문성·명성·콘텐츠의 값을 올리면 단가가 올라가고, 그때 재물이 자연스럽게 붙습니다.' };
  }

  /* 일주(日柱) · 십성 · 강약 · 계절 · 일지 동물을 모두 겹쳐 만드는 재물/직업/연애 문장 */
  function wealth(r) {
    var mm = moneyMode(r);
    var g = deepGan(r) || D.GAN['甲'];
    var br = deepBranch(r) || D.BRANCH['子'];
    var grp = deepGroup(r);
    var st = deepStrength(r);
    var ys = yongsin(r);
    var moneyEl = EL[mod(idx(r.dayEl) + 2)];
    return {
      mode: mm.text, modeKey: mm.key, moneyEl: moneyEl,
      moneyLines: [mm.text, g.money, grp.money, st.money, deepSeason(r, 'money'), br.money],
      jobs: g.jobs.slice(0, 4),
      jobLines: [g.job, grp.job, deepSeason(r, 'job'), st.job],
      loveLines: [g.love, grp.love, st.love, deepSeason(r, 'love'), br.love],
      partner: g.partner,
      partnerNote: '오행으로는 ' + josa(ys.el, '이', '가') + ' 강한 사람, 조후로는 ' + (r.johu ? r.johu.need : ys.el) + ' 기운을 가진 사람이 결에 있으면 마음이 편안합니다.',
      healthLines: [g.health, br.body, grp.health],
      talent: g.talent
    };
  }

  /* ======================================================================
     4. 개운법 · 건강 · 귀인
     ====================================================================== */
  function gwCard(el, label) {
    var g = GAEWOON[el];
    return '<div class="gw-head"><span class="gw-el" style="color:' + ELCOL[el] + '">' + el + ' ' + ELHAN[el] + '</span><span class="note">' + label + '</span></div>' +
      '<div class="gw-grid">' +
      '<div class="gw"><div class="k">행운 컬러</div><div class="v"><span class="swatch" style="background:' + g.hex + '"></span>' + g.color + '</div></div>' +
      '<div class="gw"><div class="k">행운 숫자</div><div class="v">' + g.num + '</div></div>' +
      '<div class="gw"><div class="k">행운 방향</div><div class="v">' + g.dir + '</div></div>' +
      '<div class="gw"><div class="k">추천 음식</div><div class="v">' + g.food + '</div></div>' +
      '<div class="gw"><div class="k">취미·운동</div><div class="v">' + g.hobby + '</div></div>' +
      '<div class="gw"><div class="k">어울리는 공간</div><div class="v">' + g.space + '</div></div>' +
      '</div>';
  }

  /* ======================================================================
     5. 섹션 HTML
     ====================================================================== */
  function secWealth(r) {
    var w = wealth(r);
    var body =
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">' + r.iljuKey + '일주 · ' + (r.ilju ? r.ilju.img : '') + '</b> ' + (r.ilju ? r.ilju.trait : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">돈이 모이는 방식</b> ' + w.moneyLines[0] + '</p>' +
      '<p><b style="color:var(--gold-2)">' + ganKey(r) + '일간의 재물 그릇</b> ' + w.moneyLines[1] + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.topGroup + ' 중심의 돈 구조</b> ' + w.moneyLines[2] + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.strength.label + ' 사주의 벌이·쓰임</b> ' + w.moneyLines[3] + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.season.ko + ' 태생의 계절 결</b> ' + w.moneyLines[4] + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.pillars[2].zhiKo + '(' + SC.ZHI[r.pillars[2].zhi] + ') 일지 — ' + SC.ZHI_ANIMAL[r.pillars[2].zhi] + '의 습관</b> ' + w.moneyLines[5] + '</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">딱 맞는 일의 결</b> ' + w.jobLines[0] + '</p>' +
      '<p>' + w.jobLines[1] + ' ' + w.jobLines[2] + '</p>' +
      '<p class="note">' + w.jobLines[3] + '</p>' +
      '</div>' +
      '<div class="kw mt8">' + w.jobs.map(function (j) { return '<span>' + j + '</span>'; }).join('') + '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">연애할 때의 나</b> ' + w.loveLines[0] + '</p>' +
      '<p>' + w.loveLines[1] + ' ' + w.loveLines[2] + '</p>' +
      '<p>' + w.loveLines[3] + ' ' + w.loveLines[4] + '</p>' +
      '<p><b style="color:var(--gold-2)">잘 맞는 파트너</b> ' + w.partner + '. ' + w.partnerNote + '</p>' +
      '<p class="note">※ ' + hope(r, 'wealth') + '</p>' +
      '</div>';
    return { num: '05', title: '재물운 · 직업 적성 · 연애 스타일', tagline: '일주 60 × 십성 5 × 강약 3 × 계절 4 × 일지 12 겹쳐 풀기', body: body };
  }

  function secShinsal(r) {
    var s = shinsal(r);
    var body = '';
    if (s.active.length) {
      body += '<div class="sal-grid">' + s.active.map(function (x) {
        return '<article class="sal"><div class="ic">' + x.emoji + ' <b>' + x.name + '</b> <span class="dim" style="font-size:11px">' + x.hanja + '</span></div>' +
          '<div class="tg">' + x.tag + '</div>' +
          '<p>' + x.read + '</p>' +
          x.posReads.map(function (p, i) {
            return '<p class="note" style="margin-top:6px"><b style="color:var(--gold-2);font-weight:400">' + x.posLabels[i] + ' 자리 —</b> ' + p + '</p>';
          }).join('') +
          '<div class="tip">💡 ' + x.tip + '</div>' +
          '<div class="note" style="margin-top:6px">' + x.evidence + '</div></article>';
      }).join('') + '</div>';
    } else {
      body += '<p class="note">이 사주에는 큰 신살이 많지 않아, 화려한 기복보다는 꾸준함으로 쌓는 흐름이 강합니다. 그 자체가 오래 가는 복입니다.</p>';
    }
    if (s.quiet.length) {
      body += '<div class="divider"></div><p class="note" style="margin-bottom:8px">없는 기운도 성격의 일부입니다 — 가볍게 읽어 보세요. 없는 것은 채워 가면 되는 것이고, 그만큼 다른 복이 이미 있습니다.</p>' +
        '<div class="sal-grid">' + s.quiet.map(function (x) {
          return '<article class="sal miss"><div class="ic">' + x.emoji + ' <b>' + x.name + '</b> <span class="dim" style="font-size:11px">없음</span></div>' +
            '<p>' + x.miss + '</p></article>';
        }).join('') + '</div>';
    }
    body += '<p class="note mt14">화려한 기운도 평범한 기운도, 살피고 다듬으면 모두 내 것이 됩니다.</p>' +
      '<p class="note">💗 ' + hope(r, 'sal') + '</p>';
    return { num: '06', title: '내 사주 특수 기운(신살) & 캐릭터', tagline: '12지지 · 일간 기준 · 년/월/일/시 자리별 해석', body: body };
  }

  function secYear(r) {
    var mon = monthly(r), yc = yearCheck(r);
    var body = '<div class="prose"><p><b style="color:var(--gold-2)">2027 정미(丁未)년</b> ' + esc(C.YEAR_2027[r.dayGanHan]) + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.iljuKey + '일주 · ' + r.season.ko + ' 태생이 보는 2027년</b> ' + r.ilju.k + '의 결을 살려, 2027년에는 ' + (r.johu ? r.johu.need : '토') + ' 기운을 일상에 곁들여 보세요. ' + (r.johu ? r.johu.use : '') + '</p>' +
      '<p class="note">2027년 세운은 입춘(2/4)부터 적용됩니다. 1월은 아직 2026 병오년의 기운입니다.</p></div>' +
      '<div class="badges mt8">' + yc.badges.map(function (b) { return '<span class="' + b.cls + '">' + b.txt + '</span>'; }).join('') + '</div>' +
      '<div class="months mt14">' + mon.list.map(function (x) {
        return '<div class="mo ' + x.level + '"><div class="m">' + x.m + '월</div>' +
          '<div class="g" style="color:' + ELCOL[x.el] + '">' + x.gan + x.zhi + '</div>' +
          '<div class="d">' + (x.level === 'good' ? '열림' : x.level === 'care' ? '주의' : '무난') + '</div></div>';
      }).join('') + '</div>' +
      '<div class="divider"></div>' +
      '<p class="note" style="margin-bottom:6px"><b style="color:#8FD9BB">흐름이 열리는 달</b></p>' +
      '<div class="mo-detail">' + mon.best.map(function (x) {
        return '<div class="md-row"><span>' + x.m + '월 · ' + x.gz + '</span><span>' + x.act + '</span></div>';
      }).join('') + '</div>' +
      '<p class="note mt14" style="margin-bottom:6px"><b style="color:#F0A79F">한 번 쉬어 갈 달</b></p>' +
      '<div class="mo-detail">' + mon.care.map(function (x) {
        return '<div class="md-row"><span>' + x.m + '월 · ' + x.gz + '</span><span>' + x.act + '</span></div>';
      }).join('') + '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' + yc.notes.map(function (n) { return '<p class="note">• ' + n + '</p>'; }).join('') +
      '<p class="note mt14">어느 달이든 내가 어떻게 쓰느냐에 달려 있습니다. 조심할 달은 쉬어 가고, 열리는 달은 한 걸음 더 나가면 충분합니다. ' + hope(r, 'year') + '</p></div>';
    return { num: '07', title: '2027년 신년운세 & 월별 흐름', tagline: '일간 · 일지 · 대운 연동', body: body };
  }

  function secGaewoon(r) {
    var ys = yongsin(r);
    var g = deepGan(r), br = deepBranch(r), grp = deepGroup(r);
    var needEl = r.johu ? r.johu.need : ys.el;
    var body = gwCard(ys.el, '균형 용신 · ' + r.strength.label + ' 사주라 ' + ys.dir + ' 기운이 필요해요') +
      '<p class="note mt14">' + r.strength.label + ' 사주는 ' + ys.dir + ' 쪽으로 기울일 때 마음이 편해집니다. ' + josa(r.minEl.key, '이', '가') + ' ' + r.minEl.pct + '%로 가장 얇아 ' + ELHAN[r.minEl.key] + ' 기운을 채우는 습관이 특히 도움이 됩니다.</p>';
    if (r.johu) {
      if (needEl !== ys.el) {
        body += '<div class="divider"></div>' + gwCard(needEl, '조후 보완 · ' + r.season.ko + '에 태어난 ' + ganKey(r) + '에게 필요한 기운');
      }
      body += '<div class="' + (needEl !== ys.el ? 'prose mt14' : 'prose mt14') + '"><p><b style="color:var(--gold-2)">조후 · ' + r.johu.title + '</b> ' + r.johu.use + '</p>' +
        '<p>' + r.johu.fix + '</p>' +
        (needEl === ys.el ? '<p class="note">용신과 조후가 같은 ' + needEl + ' 기운으로 모였습니다. 한 방향으로 힘을 모으면 효과가 더 또렷합니다.</p>' : '') + '</div>';
    }
    if (ys.el !== r.minEl.key && ys.el !== needEl) {
      body += '<div class="divider"></div>' + gwCard(r.minEl.key, '부족한 오행 · ' + r.minEl.pct + '%로 가장 얇아요');
    }
    body += '<div class="divider"></div><div class="prose">' +
      '<p><b style="color:var(--gold-2)">일주 ' + r.iljuKey + ' 맞춤 미션</b> ' + (g ? g.mission : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">일지 ' + r.pillars[2].zhiKo + '(' + SC.ZHI[r.pillars[2].zhi] + ')의 행운 습관</b> ' + (br ? br.luck : '') + '</p>' +
      '<p class="note">이번 주 미션 · ' + GAEWOON[ys.el].color + ' 소품 하나를 몸에 지니고, ' + GAEWOON[ys.el].food.split('·')[0] + ' 같은 음식을 한 번 먹어 보세요.</p>' +
      '<p class="note">💗 ' + hope(r, 'gaewoon') + '</p></div>';
    return { num: '09', title: '부족한 오행을 채우는 맞춤 개운법', tagline: '일주 · 조후 · 용신 · 일지 종합', body: body };
  }

  function secHealth(r, sal) {
    var minH = HEALTH_BY_EL[r.minEl.key], maxH = HEALTH_BY_EL[r.maxEl.key];
    var dayZhi = SC.ZHI[r.pillars[2].zhi];
    var dayGanHan = SC.GAN[r.pillars[2].gan];
    /* 귀인 띠 */
    var cheon = CHEONEUL[dayGanHan] || [];
    var mun = MUNCHANG[dayGanHan];
    var animals = cheon.map(function (ch) { return SC.ZHI_ANIMAL[SC.ZHI.indexOf(ch)] + '띠'; });
    var munAnimal = mun ? SC.ZHI_ANIMAL[SC.ZHI.indexOf(mun)] + '띠' : '';
    /* 조심 띠 — 일지 충·원진 */
    var CHUNG = [['子', '午'], ['丑', '未'], ['寅', '申'], ['卯', '酉'], ['辰', '戌'], ['巳', '亥']];
    var WONJIN = [['子', '未'], ['丑', '午'], ['寅', '酉'], ['卯', '申'], ['辰', '亥'], ['巳', '戌']];
    function partnerOf(pairs, ch) {
      for (var i = 0; i < pairs.length; i++) {
        if (pairs[i][0] === ch) return pairs[i][1];
        if (pairs[i][1] === ch) return pairs[i][0];
      }
      return null;
    }
    var chungCh = partnerOf(CHUNG, dayZhi), wonCh = partnerOf(WONJIN, dayZhi);
    var chungA = chungCh ? SC.ZHI_ANIMAL[SC.ZHI.indexOf(chungCh)] + '띠' : '';
    var wonA = wonCh ? SC.ZHI_ANIMAL[SC.ZHI.indexOf(wonCh)] + '띠' : '';
    var existeCheon = sal && has(sal, 'cheoneul');
    var existeMun = sal && has(sal, 'munchang');

    var body = '<div class="two-col">' +
      '<div class="prose"><h4 style="color:var(--gold-2);font-family:var(--serif);font-size:15px">' + josa(r.minEl.key, '이', '가') + ' 얇아 조금 더 챙길 곳</h4>' +
      '<p><b style="color:var(--ivory)">' + minH.part + '</b><br>' + minH.tip + '</p>' +
      '<p class="note">보충 음식 · ' + minH.food + ' / 계절로는 ' + SEASON[r.minEl.key] + '에 특히 챙기세요.</p></div>' +
      '<div class="prose"><h4 style="color:var(--gold-2);font-family:var(--serif);font-size:15px">' + josa(r.maxEl.key, '이', '가') + ' 넘쳐 살짝 식혀 줄 곳</h4>' +
      '<p><b style="color:var(--ivory)">' + maxH.part + '</b><br>' + maxH.tip + '</p>' +
      '<p class="note">' + r.maxEl.key + ' 기운이 ' + r.maxEl.pct + '%로 가장 강합니다. ' + SEASON[r.maxEl.key] + '에 조금만 더 챙기면 충분히 균형을 찾습니다.</p></div>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">' + r.iljuKey + '일주가 챙길 몸</b> ' + (deepGan(r) ? deepGan(r).health : minH.tip) + '</p>' +
      '<p><b style="color:var(--gold-2)">일지 ' + r.pillars[2].zhiKo + '(' + SC.ZHI[r.pillars[2].zhi] + ')의 신호</b> ' + (deepBranch(r) ? deepBranch(r).body : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">' + r.topGroup + ' 중심 사주의 회복법</b> ' + deepGroup(r).health + '</p>' +
      '</div>' +
      '<div class="divider"></div>' +
      '<div class="prose">' +
      '<p><b style="color:var(--gold-2)">나를 도와주는 귀인 띠</b> ' + (animals.length ? animals.join(' · ') + ' — 천을귀인의 자리입니다. 이 띠의 사람은 큰일 앞에서 결정적인 도움을 줍니다.' : '천을귀인의 자리가 사주 안에 뚜렷하지 않지만, 내가 먼저 손을 내밀 때 귀인이 나타나는 사주입니다.') +
      (munAnimal ? ' 문창귀인은 ' + munAnimal + ' — 배움과 문서의 길을 열어 주는 사람입니다.' : '') + '</p>' +
      '<p><b style="color:var(--gold-2)">함께하면 편한 관계</b> ' + chungA + '와는 말이 잠시 엇갈릴 수 있어 확인과 설명을 자주 하면 충분합니다. ' + wonA + '와는 애증이 오가지만, 서운함을 그때그때 말하면 오히려 깊은 인연이 됩니다.</p>' +
      '<p class="note">귀인은 찾아가야 오는 게 아니라 내가 먼저 도움을 청할 때 나타납니다. ' + deepGroup(r).helper + '</p>' +
      '<p class="note">💗 ' + hope(r, 'health') + '</p>' +
      '</div>';
    return { num: '10', title: '오행별 건강 주의점 & 귀인 띠', tagline: '일주 · 일지 · 십성 · 오행 연동', body: body };
  }

  /* ======================================================================
     6. 선택형 고민 질문지
     ====================================================================== */
  var QLIST = [
    { key: 'money', emoji: '💰', text: '올해·내년 큰돈 들어올 타이밍은?' },
    { key: 'job', emoji: '💼', text: '지금 이직·창업해도 될까?' },
    { key: 'love', emoji: '💕', text: '그 사람과 인연일까? 연애운은?' },
    { key: 'meet', emoji: '💔', text: '재회·새로운 인연 언제 올까?' },
    { key: 'home', emoji: '🏠', text: '이사·계약·문서운 언제 좋을까?' },
    { key: 'helper', emoji: '🤝', text: '나를 도와줄 귀인은 어디에?' },
    { key: 'tired', emoji: '🔥', text: '요즘 너무 지치는데 언제 풀릴까?' },
    { key: 'talent', emoji: '✨', text: '내 숨겨진 진짜 재능은?' },
    { key: 'health', emoji: '🌿', text: '건강에서 조심할 때는?' },
    { key: 'study', emoji: '📚', text: '시험·공부·자격운은?' }
  ];
  var SIT_LOVE = [['solo', '솔로'], ['ssam', '썸'], ['dating', '연애 중'], ['married', '기혼']];
  var SIT_FOCUS = [['money', '돈·사업'], ['job', '직장·이직'], ['love', '사랑·관계'], ['health', '건강·휴식']];
  var TALENT = {
    '재성': ['돈의 흐름을 읽는 감각', '흥정·협상', '자원을 나눠 쓰는 배분력'],
    '관성': ['규칙을 세우는 힘', '책임지는 자리', '문서·절차를 정리하는 능력'],
    '식상': ['말과 글로 설득하기', '만들어서 보여 주기', '사람 웃기는 재주'],
    '인성': ['배운 것을 정리해 가르치기', '자료를 모아 엮는 조사력', '오래 버티는 공부'],
    '비겁': ['사람을 모으는 힘', '동료와 판 키우기', '내 주관을 지키는 뚝심']
  };
  var TALENT_EL = {
    '목': '새로운 걸 시작하는 기획력', '화': '분위기를 바꾸는 표현력', '토': '사람을 챙겨 자리를 만드는 힘',
    '금': '잘못된 걸 잘라 내는 결단', '수': '큰 그림을 읽는 통찰'
  };

  function flow(targetEl, monthEl, label) {
    var t = idx(targetEl), m = idx(monthEl);
    var d = mod(m - t);
    if (d === 0) return '같은 기운이라 ' + label + '의 흐름이 한 해 전체에 깔립니다. 들어오는 양 자체가 커지는 해예요.';
    if (d === 4) return '한 해의 기운이 ' + label + '을 직접 키워 줍니다. 들어오는 것을 받아 내기 좋은 해입니다.';
    if (d === 1) return label + '이 밖으로 나가 자리를 만드는 해입니다. 현금으로 쥐고 있기보다 남는 자산으로 바꿀 때 유리합니다.';
    if (d === 2) return '내 ' + label + '이 한 해의 판을 눌러 짜는 해입니다. 기다리기보다 먼저 제안하고 조건을 만드세요.';
    return '한 해의 기운이 ' + label + '을 누릅니다. 벌이보다 지키는 게 관건 — 새는 곳을 먼저 막으세요.';
  }
  function fw(arr) { return arr.length ? arr.map(function (m) { return m + '월'; }).join('·') : '뚜렷한 달이 없어요'; }
  function byGod(mon, god, n) {
    var arr = mon.list.filter(function (x) { return x.god === god; });
    var ok = arr.filter(function (x) { return x.level !== 'care'; });
    return (ok.length ? ok : arr).sort(function (a, b) { return b.score - a.score; }).slice(0, n)
      .map(function (x) { return x.m; }).sort(function (a, b) { return a - b; });
  }
  function byRel(mon, types, n) {
    var arr = mon.list.filter(function (x) { return types.indexOf(x.rel.type) >= 0; });
    var ok = arr.filter(function (x) { return x.level !== 'care'; });
    return (ok.length ? ok : arr).sort(function (a, b) { return b.score - a.score; }).slice(0, n)
      .map(function (x) { return x.m; }).sort(function (a, b) { return a - b; });
  }

  var CONTRACT_TIP = {
    '목': '면적과 구조, 앞으로의 확장 가능성',
    '화': '채광과 전기 용량, 환기',
    '토': '누수와 벽·바닥 상태, 주변 공사 계획',
    '금': '금액과 등기, 특약의 정확성',
    '수': '배수와 방음, 주변 환경'
  };

  var Q_SIG = {
    money: { f: 'trait', tail: '재물은 이 결이 가장 잘 쓰일 때 자연스럽게 따라옵니다.' },
    job: { f: 'work', tail: '이 결에 맞는 자리가 곧 실력이 인정받는 자리입니다.' },
    love: { f: 'love', tail: '이 결을 알면 상대에게 무엇을 말해야 하는지도 보입니다.' },
    meet: { f: 'love', tail: '새 인연도 결국 이 결을 알아봐 주는 사람에게 이어집니다.' },
    home: { f: 'trait', tail: '자리를 정하는 일은 이 결이 편안해지는 쪽으로 고르면 됩니다.' },
    helper: { f: 'work', tail: '귀인도 이 결을 알아보는 사람으로 만나게 됩니다.' },
    tired: { f: 'trait', tail: '지칠 때는 이 결이 잠시 얇아진 것이니, 결을 되돌리는 작은 습관이 회복의 시작입니다.' },
    talent: { f: 'work', tail: '이미 가진 결이 곧 재능의 뿌리입니다.' },
    health: { f: 'trait', tail: '몸이 보내는 신호도 이 결의 리듬을 따릅니다.' },
    study: { f: 'work', tail: '배움도 이 결에 맞는 방식으로 하면 훨씬 빨라집니다.' }
  };

  function sigLine(r, qKey, kind) {
    var F = Q_SIG[qKey] || Q_SIG.money;
    var il = r.ilju || { img: '', k: '', trait: '', work: '', love: '' };
    var ys = yongsin(r);
    var needEl = r.johu ? r.johu.need : ys.el;
    if (kind === 'ilju') {
      return '사주 근거 하나 — 일주 ' + r.iljuKey + '(' + il.img + ', ' + il.k + ')입니다. ' + (il[F.f] || il.trait) + ' ' + F.tail;
    }
    return '사주 근거 둘 — ' + r.season.ko + '에 태어난 ' + ganKey(r) + '이라 ' + (r.johu ? r.johu.use : '') +
      ' 가장 강한 십성은 ' + r.topGroup + ', 가장 얇은 오행은 ' + josa(r.minEl.key, '이', '가') + ' ' + r.minEl.pct + '%입니다. ' +
      deepGroup(r).talent + '을 살리면서 ' + r.minEl.key + ' 기운을 채우면 막힘이 풀리고, 조후의 ' + needEl + ' 기운(용신은 ' + ys.el + ')을 곁들이면 훨씬 편안해집니다.';
  }

  function answer(qKey, r, sit) {
    sit = sit || {};
    var mon = monthly(r), s = shinsal(r), w = wealth(r), ys = yongsin(r);
    var gs = r.groupScore;
    var moneyEl = EL[mod(idx(r.dayEl) + 2)];
    var jobEl = EL[mod(idx(r.dayEl) + 3)];
    var studyEl = EL[mod(idx(r.dayEl) + 4)];
    var bestM = mon.best.map(function (x) { return x.m; });
    var careM = mon.care.map(function (x) { return x.m; });
    var out = { paras: [], good: [], care: [] };

    var FOCUS_FOR = { money: ['money'], job: ['job'], love: ['love'], meet: ['love'], health: ['health'], tired: ['health'] };
    if (sit.focus && FOCUS_FOR[qKey] && FOCUS_FOR[qKey].indexOf(sit.focus) >= 0) {
      var fl = SIT_FOCUS.filter(function (f) { return f[0] === sit.focus; })[0];
      if (fl) out.paras.push('지금은 ' + josa(fl[1], '이', '가') + ' 가장 신경 쓰인다고 하셨으니, 그쪽에 답을 맞춰 읽었습니다.');
    }

    out.paras.push(sigLine(r, qKey, 'ilju'));
    out.paras.push(sigLine(r, qKey, 'balance'));

    switch (qKey) {
      case 'money': {
        var gm = byGod(mon, '재성', 3);
        if (!gm.length) gm = bestM.slice(0, 2);
        out.paras.push('2027 정미(丁未)년의 지지 未는 土 기운입니다. 내 사주에서 돈을 뜻하는 재성은 ' + moneyEl + '(' + ELHAN[moneyEl] + ') — ' + flow(moneyEl, '토', '재물'));
        out.paras.push(w.mode);
        out.paras.push('큰돈이 실제로 움직이는 달은 ' + fw(gm) + '입니다. 정산·계약·판매·협상을 이 달에 몰아 두면 같은 노력에 결과가 붙어요. 반대로 ' + fw(careM) + '에는 큰 지출·보증·충동구매를 피하세요.');
        if (has(s, 'yeokma')) out.paras.push('역마살이 있어 돈이 사람을 따라 움직이는 사주입니다. 온라인·다른 지역·외부 거래처로 판을 넓히면 같은 실력에 단가가 붙습니다.');
        else if (has(s, 'hwagae')) out.paras.push('화개살이 있어 혼자 파고든 결과물이 돈이 되는 구조에 강합니다. 콘텐츠·기술·연구처럼 깊이가 값이 되는 쪽을 보세요.');
        if (sit.focus === 'money') out.paras.push('돈·사업이 급하다면 상반기에는 현금 흐름을 만들고, 하반기에는 지키는 쪽으로 옮기세요. 벌이와 보존을 같은 시기에 섞으면 둘 다 놓칩니다.');
        out.good = gm; out.care = careM;
        break;
      }
      case 'job': {
        var jm = byGod(mon, '관성', 3);
        if (!jm.length) jm = bestM.slice(0, 2);
        out.paras.push('내 사주에서 직장·자격·책임을 뜻하는 관성은 ' + (gs['관성'] || 0) + '개입니다. ' + (gs['관성'] >= 2.5 ? '관성이 두터워 조직 안에서 자리를 넓히는 쪽이 유리합니다. 직함과 권한이 붙는 자리를 노려 보세요.' : '관성이 얇아 규칙보다 자율이 편한 사주입니다. 실력으로 평가받는 프로젝트·1인 구조가 더 잘 맞습니다.'));
        out.paras.push('2027년 관성의 기운은 ' + jobEl + '(' + ELHAN[jobEl] + ') — ' + flow(jobEl, '토', '일·직장'));
        out.paras.push('이직·창업의 문이 열리는 달은 ' + fw(jm) + '입니다. 서류·면접·계약·사업자 등록을 이 달에 몰아 두세요. ' + fw(careM) + '에는 조건을 확정하지 말고 비교만 하세요.');
        out.paras.push(r.strength.label === '신강'
          ? '기운이 강한 사주라 결정을 오래 미루면 오히려 손해입니다. 조건이 여덟 할쯤 맞으면 움직이세요. 나머지는 가서 채우면 됩니다.'
          : '주변을 살피는 사주라 확신이 들 때까지 기다리기 쉽습니다. 다만 여덟 할에서 멈추면 기회가 지나갑니다. 지금 가진 조건으로 지원해 보세요.');
        out.paras.push('업종은 ' + w.jobs.join(' · ') + ' 쪽이 결이 맞습니다.');
        out.good = jm; out.care = careM;
        break;
      }
      case 'love': {
        var lm = byRel(mon, ['yukhap', 'samhap'], 3);
        if (!lm.length) lm = bestM.slice(0, 2);
        out.paras.push(w.loveLines[0] + ' ' + w.loveLines[1]);
        out.paras.push(w.loveLines[3] + ' ' + w.loveLines[4]);
        var marr = r.input.gender === 'f' ? '관성' : '재성';
        out.paras.push((r.input.gender === 'f' ? '여성 사주에서는 관성(官星)이 인연의 자리입니다. ' : '남성 사주에서는 재성(財星)이 인연의 자리입니다. ') +
          marr + '이 ' + (gs[marr] || 0) + '개 — ' + (gs[marr] >= 2 ? '인연이 들어오면 관계가 비교적 빨리 정해지는 편입니다. 다만 상대에게 맞추느라 나를 잃지 마세요.' : '관계의 형태를 내가 정하는 편입니다. 자유로운 사이에서 오래 갑니다.'));
        out.paras.push((has(s, 'dohwa') ? '도화살이 있어 인연이 먼저 들어오는 사주입니다. ' : '도화가 없어 첫눈보다 알수록 깊어지는 인연이 맞습니다. ') +
          (has(s, 'hongyeom') ? '홍염살까지 있어 조용한데 자꾸 눈에 밟히는 매력이 있습니다.' : ''));
        out.paras.push('관계가 진전되는 달은 ' + fw(lm) + '입니다. 이 달에 만남·고백·소개를 잡으면 흐름이 붙어요.');
        if (sit.love === 'solo') out.paras.push('지금 솔로라면 — 새 인연은 익숙한 동선을 조금 벗어날 때 들어옵니다. 같은 자리에서 같은 사람을 기다리기보다, 새로운 모임 하나를 이번 달에 넣어 보세요.');
        else if (sit.love === 'ssam') out.paras.push('지금 썸이라면 — 상대는 마음의 정리를 하는 중일 수 있습니다. 확인을 재촉하기보다 가벼운 약속 하나로 만날 자리를 만드는 쪽이 효과적이에요.');
        else if (sit.love === 'dating') out.paras.push('지금 연애 중이라면 — 이 관계는 ' + fw(lm) + '에 한 단계 깊어질 수 있습니다. 결혼·동거 같은 이야기는 이 달에 꺼내면 흐름을 탑니다.');
        else if (sit.love === 'married') out.paras.push('지금 기혼이라면 — 배우자와의 관계는 ' + fw(lm) + '에 다시 부드러워집니다. 함께하는 작은 일 하나(밥·산책·여행)를 이 달에 잡아 보세요.');
        out.paras.push('잘 맞는 사람은 ' + w.partner + '.');
        out.good = lm; out.care = careM;
        break;
      }
      case 'meet': {
        var mm = byRel(mon, ['yukhap', 'samhap'], 2);
        if (!mm.length) mm = bestM.slice(0, 2);
        out.paras.push('재회든 새 인연이든, 2027년의 문은 ' + fw(mm) + '에 열립니다. 이 달에 연락·만남이 닿으면 훨씬 자연스럽게 이어집니다.');
        out.paras.push('재회는 카드보다 ‘내가 달라졌는지’로 판별됩니다. 같은 자리로 돌아가면 같은 곳에서 멈춥니다. ' + r.iljuKey + '일주인 당신은 ' + (r.ilju ? r.ilju.love : '') + ' 달라진 점을 한 줄로 말할 수 있을 때 만나는 것이 가장 좋습니다.');
        out.paras.push((has(s, 'dohwa') || has(s, 'hongyeom') ? '매력의 기운이 있어 새 인연은 생각보다 빨리 들어옵니다. ' : '매력이 천천히 드러나는 사주라, 새 인연은 아는 사람의 소개로 들어오는 쪽이 더 잘 맞습니다. ') +
          '기다리는 동안 ' + GAEWOON[ys.el].color + ' 소품을 챙기고 ' + GAEWOON[ys.el].hobby.split('·')[0] + '을 시작해 보세요. 기운이 먼저 움직이면 사람이 따라옵니다.');
        if (sit.love === 'ssam' || sit.love === 'dating') out.paras.push('지금 곁에 있는 사람이 있다면, 이 질문의 답은 ‘새 인연’이 아니라 ‘지금 관계를 어떻게 할지’입니다. ' + fw(mm) + '에 한 번 진짜 대화를 해 보세요.');
        out.good = mm; out.care = careM;
        break;
      }
      case 'home': {
        var hm = byGod(mon, '인성', 2).concat(byGod(mon, '재성', 1)).filter(function (m, i, a) { return a.indexOf(m) === i; }).slice(0, 3);
        if (!hm.length) hm = bestM.slice(0, 2);
        out.paras.push('2027 정미년의 未는 土 — 집·땅·자리를 뜻하는 기운입니다. 그래서 2027년은 이사·계약·등기처럼 ‘자리를 정하는 일’이 비교적 잘 풀리는 해입니다. ' +
          (r.johu ? '특히 ' + r.season.ko + '에 태어난 ' + ganKey(r) + '에게는 ' + r.johu.need + ' 기운을 곁들일 때 계약이 한결 편안해집니다.' : ''));
        out.paras.push('내 사주에서 문서·계약을 뜻하는 인성은 ' + (gs['인성'] || 0) + '개입니다. ' + (gs['인성'] >= 2.5 ? '문서의 복이 있는 사주라 계약서를 꼼꼼히 읽는 것만으로 손해를 크게 줄입니다.' : '문서의 기운이 얇아 구두 약속에 의지하기 쉬운 사주입니다. 반드시 서면으로 남기세요.'));
        out.paras.push('계약·이사에 좋은 달은 ' + fw(hm) + '입니다. ' + fw(careM) + '에는 계약금을 걸지 말고 조건만 비교하세요.');
        if (has(s, 'yeokma')) out.paras.push('역마살이 있어 이사·이전이 오히려 운을 여는 사주입니다. 같은 동네보다 조금 멀어지는 쪽이 기회가 큽니다.');
        out.paras.push('체크리스트 — 특약사항(수리·원상복구), 등기부등본 갑구, 보증금 반환 조건, 관리비 항목. 이 네 가지를 확인하고 도장을 찍으세요. ' +
          (CONTRACT_TIP[r.dayEl] ? '이 사주는 특히 ' + CONTRACT_TIP[r.dayEl] + '을 꼼꼼히 보면 좋습니다.' : ''));
        out.good = hm; out.care = careM;
        break;
      }
      case 'helper': {
        var dayGanHan = SC.GAN[r.pillars[2].gan];
        var cheon = CHEONEUL[dayGanHan].map(function (ch) { return SC.ZHI_ANIMAL[SC.ZHI.indexOf(ch)] + '띠'; });
        var mun = SC.ZHI_ANIMAL[SC.ZHI.indexOf(MUNCHANG[dayGanHan])] + '띠';
        var WHERE = {
          '재성': '거래처·고객·배우자 쪽에서 옵니다. 돈이 오가는 자리를 같이하는 사람이 귀인이에요.',
          '관성': '직장의 선배·상사·자격을 가진 사람 쪽에서 옵니다. 조직 안에서 한 번 더 물어보세요.',
          '식상': '후배·제자·고객 쪽에서 옵니다. 내가 가르친 사람이 기회를 가져다줍니다.',
          '인성': '스승·어른·학교 쪽에서 옵니다. 배움의 자리에 나가면 귀인이 따라옵니다.',
          '비겁': '동기·친구·동업자 쪽에서 옵니다. 혼자 결정하지 말고 한 사람에게 상의하세요.'
        };
        out.paras.push('천을귀인의 자리는 ' + cheon.join(' · ') + '입니다. 이 띠의 사람은 큰일 앞에서 결정적인 도움을 줍니다. 문창귀인은 ' + mun + ' — 배움과 문서의 길을 열어 주는 사람이에요.');
        out.paras.push('귀인은 ' + WHERE[r.godEntries[0].group]);
        out.paras.push('귀인을 부르는 법 — 도움을 청할 때 “무엇을, 언제까지, 어디까지”를 정해서 말하세요. 막연한 하소연은 귀인도 지나치게 만듭니다.');
        out.paras.push('2027년에는 ' + fw(bestM.slice(0, 2)) + '에 사람을 만나는 자리를 잡으면 인연이 남습니다.');
        out.good = bestM.slice(0, 2); out.care = careM;
        break;
      }
      case 'tired': {
        out.paras.push(r.strength.label === '신약'
          ? '기운이 얇은 사주라 남의 일에 먼저 지치는 편입니다. 의욕이 없어서가 아니라, 회복 속도보다 쓰는 속도가 빠른 구조예요.'
          : '기운이 강한 사주라 열이 위로 뜨며 지치는 편입니다. 멈추지 않고 밀어붙이다 보면 몸이 먼저 신호를 보냅니다.');
        out.paras.push(josa(r.maxEl.key, '이', '가') + ' ' + r.maxEl.pct + '%로 가장 강해 ' + ELHAN[r.maxEl.key] + ' 기운이 나를 지치게 합니다. ' + HEALTH_BY_EL[r.maxEl.key].part + ' 쪽이 먼저 신호를 보낼 수 있어요.');
        var restM = mon.best.filter(function (x) { return x.god === '인성' || x.god === '비겁'; }).map(function (x) { return x.m; }).slice(0, 1);
        if (!restM.length) restM = [mon.best[0].m];
        out.paras.push('기운이 풀리는 달은 ' + fw(mon.best.map(function (x) { return x.m; }).slice(0, 2)) + '입니다. 특히 ' + restM[0] + '월에 하루를 온전히 비워 보세요.');
        out.paras.push('지금 필요한 건 ' + ys.el + '(' + ELHAN[ys.el] + ') 기운입니다. ' + GAEWOON[ys.el].color + ' 소품, ' + GAEWOON[ys.el].food.split('·')[0] + ', ' + GAEWOON[ys.el].hobby.split('·')[0] + '. 이 세 가지를 일주일만 반복해 보세요.');
        out.paras.push('쉬는 법 세 가지 — ① 잠을 30분 앞당기기 ② 하루 20분 햇빛 아래 걷기 ③ 잘 안 되는 일 하나를 이번 주에 포기하기. 마지막이 가장 효과가 큽니다.');
        out.good = mon.best.map(function (x) { return x.m; }).slice(0, 2); out.care = careM;
        break;
      }
      case 'talent': {
        var top = r.godEntries[0].group;
        var tl = (TALENT[top] || []).concat([TALENT_EL[r.dayEl]]);
        out.paras.push('가장 강한 재능의 축은 ' + top + '입니다. ' + JOB_BY_GROUP[top]);
        out.paras.push((has(s, 'munchang') ? '문창귀인이 있어 글로 정리하고 가르치는 데 재능이 있습니다. ' : '') +
          (has(s, 'hwagae') ? '화개살이 있어 혼자 파고드는 몰입형 재능이 숨어 있습니다. ' : '') +
          '전생에서 가져왔다고 말하는 재능은 ‘' + r.past.gift + '’입니다.');
        out.paras.push('이 재능으로 돈이 되는 방식 — ' + (top === '식상' ? '내 이름으로 만든 결과물을 반복 판매하세요(전자책·강의·템플릿). 한 번 만들면 계속 팔립니다.' : top === '재성' ? '남의 물건과 내 감각을 연결해 중간에서 값을 만드세요(큐레이션·중개·판매).' : top === '관성' ? '자격과 경력을 문서로 증명해 단가를 올리세요. 조직·기관이 고객이 됩니다.' : top === '인성' ? '배운 것을 정리해 가르치세요. 강의·원고·컨설팅이 자연스럽게 따라옵니다.' : '동료와 함께하는 프로젝트에서 내 몫을 분명히 하세요. 여럿이 모일 때 판이 커집니다.'));
        out.good = bestM.slice(0, 2);
        break;
      }
      case 'health': {
        var minH = HEALTH_BY_EL[r.minEl.key];
        out.paras.push(josa(r.minEl.key, '이', '가') + ' ' + r.minEl.pct + '%로 가장 얇습니다. ' + minH.part + ' 쪽이 약해지기 쉬워요. ' + minH.tip);
        out.paras.push(josa(r.maxEl.key, '이', '가') + ' ' + r.maxEl.pct + '%로 넘쳐 ' + HEALTH_BY_EL[r.maxEl.key].part + ' 과열에도 신경 쓰세요. ' + SEASON[r.maxEl.key] + '에 특히 조심하면 좋습니다.');
        out.paras.push('컨디션이 흔들리기 쉬운 달은 ' + fw(careM) + '입니다. 이 달에는 무리한 일정과 야식을 줄이세요. 회복하기 좋은 달은 ' + fw(mon.best.map(function (x) { return x.m; }).slice(0, 2)) + '입니다.');
        out.paras.push('이 사주에 맞는 음식은 ' + minH.food + '입니다. ' + GAEWOON[ys.el].hobby.split('·')[0] + '도 기운을 돌리는 데 도움이 됩니다.');
        out.paras.push('※ 재미로 보는 풀이입니다. 몸이 보내는 신호가 있으면 병원 진료가 먼저입니다.');
        out.good = mon.best.map(function (x) { return x.m; }).slice(0, 2); out.care = careM;
        break;
      }
      case 'study': {
        var sm = byGod(mon, '인성', 3);
        if (!sm.length) sm = bestM.slice(0, 2);
        out.paras.push('내 사주에서 배움·자격·문서를 뜻하는 인성은 ' + (gs['인성'] || 0) + '개입니다. ' + (gs['인성'] >= 2.5 ? '배움의 복이 있는 사주라 공부한 만큼 자격과 문서로 남습니다.' : '혼자 익히는 데 시간이 걸리지만 실전 감각은 빠른 사주입니다. 학원·스터디처럼 남과 함께하면 훨씬 빨라집니다.'));
        out.paras.push((has(s, 'munchang') ? '문창귀인이 있어 시험운이 붙는 편입니다. ' : '문창귀인은 뚜렷하지 않지만, 반복과 기록으로 이기는 사주입니다. ') +
          '2027년 공부·시험에 좋은 달은 ' + fw(sm) + '입니다.');
        out.paras.push(r.strength.label === '신강'
          ? '공부법 — 한 번에 길게 몰아서 하는 쪽이 맞습니다. 90분 집중 + 15분 휴식 사이클로 돌리세요.'
          : '공부법 — 짧게 자주가 맞습니다. 30분 단위로 끊고, 배운 것을 바로 말로 설명해 보세요.');
        out.paras.push('자격은 ' + w.jobs.join(' · ') + ' 계열이 결이 맞습니다. ' + fw(careM) + '에는 새 과목을 벌이지 말고 복습만 하세요.');
        out.good = sm; out.care = careM;
        break;
      }
    }
    var q = QLIST.filter(function (x) { return x.key === qKey; })[0] || QLIST[0];
    return { q: q, paras: out.paras, good: out.good || [], care: out.care || [], close: hope(r, qKey) };
  }

  /* ----- 복사/토스트 (이 모듈 단독 사용) ----- */
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function copyText(text) {
    function fb() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); toast('복사했어요. 카톡·인스타에 붙여넣기 하세요.'); }
      catch (e) { toast('복사가 막혔어요. 길게 눌러 선택해 주세요.'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { toast('복사했어요. 카톡·인스타에 붙여넣기 하세요.'); }, fb);
    } else fb();
  }

  function sitLabel(sit) {
    var a = SIT_LOVE.filter(function (x) { return x[0] === sit.love; })[0];
    var b = SIT_FOCUS.filter(function (x) { return x[0] === sit.focus; })[0];
    var out = [];
    if (a) out.push('연애 ' + a[1]);
    if (b) out.push('관심 ' + b[1]);
    return out.join(' · ');
  }

  function mountQna(box, r) {
    if (!box) return;
    var st = { q: null, love: null, focus: null };
    box.innerHTML = '<section class="sec qna-sec" id="qnaSec">' +
      '<div class="sec-head"><span class="num">Q&amp;A</span><h3>지금 가장 궁금한 걸 골라보세요</h3><span class="tagline">내 사주로 바로 답</span></div>' +
      '<p class="note">질문 하나를 누르고, 지금 상황만 살짝 체크하면 내 원국·용신·2027 세운을 합친 1:1 답이 펼쳐집니다.</p>' +
      '<div class="chip-grid mt8" id="qaQ">' + QLIST.map(function (q) {
        return '<button class="chip" type="button" data-q="' + q.key + '" aria-pressed="false">' + q.emoji + ' ' + q.text + '</button>';
      }).join('') + '</div>' +
      '<div class="qa-sit">' +
      '<div><span class="label">지금 연애 상태 <em>선택</em></span><div class="chip-grid mt8" data-sit="love">' +
      SIT_LOVE.map(function (x) { return '<button class="chip" type="button" data-v="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '<div><span class="label">요즘 제일 신경 쓰이는 것 <em>선택</em></span><div class="chip-grid mt8" data-sit="focus">' +
      SIT_FOCUS.map(function (x) { return '<button class="chip" type="button" data-v="' + x[0] + '" aria-pressed="false">' + x[1] + '</button>'; }).join('') + '</div></div>' +
      '</div>' +
      '<div id="qaAnswer"></div>' +
      '</section>';

    var ansBox = box.querySelector('#qaAnswer');
    var qBox = box.querySelector('#qaQ');

    function render() {
      if (!st.q) {
        ansBox.innerHTML = '<p class="note" style="margin-top:16px">위에서 질문을 하나 골라 주세요. 마음에 드는 게 없으면 가장 가까운 것을 눌러도 됩니다.</p>';
        return;
      }
      var a = answer(st.q, r, st);
      var sit = sitLabel(st);
      var html = '<div class="ans-card">' +
        '<div class="ans-head"><span class="ans-q">Q</span><div><h4>' + a.q.emoji + ' ' + esc(a.q.text) + '</h4>' +
        '<span class="ans-sit">' + (sit ? sit + ' · ' : '') + r.dayGanHan + '일간 · ' + r.yearHanja + '년생</span></div></div>' +
        '<div class="prose">' + a.paras.map(function (p) { return '<p>' + p + '</p>'; }).join('') + '</div>' +
        (a.close ? '<p class="note" style="margin-top:10px">※ ' + a.close + '</p>' : '');
      if (a.good.length || a.care.length) {
        html += '<div class="ans-months">' +
          a.good.map(function (m) { return '<span class="gm good">🍀 ' + m + '월</span>'; }).join('') +
          a.care.map(function (m) { return '<span class="gm care">⚠️ ' + m + '월</span>'; }).join('') +
          '</div>';
      }
      html += '<div class="fc-foot"><span class="fc-brand">Danbi Lab · 1:1 사주 상담</span>' +
        '<button class="btn btn-ghost btn-sm" id="copyQna" type="button">📋 결과 복사하기</button></div></div>';
      ansBox.innerHTML = html;
      var btn = ansBox.querySelector('#copyQna');
      if (btn) btn.addEventListener('click', function () {
        var lines = ['[단비 사주 Q&A] ' + a.q.text];
        if (sit) lines.push('(' + sit + ')');
        lines.push('사주 · ' + r.yearHanja + '년생 ' + r.yearAnimal + '띠 · ' + r.dayGanHan + '일간 · ' + r.strength.label);
        a.paras.forEach(function (p) { lines.push(p); });
        if (a.close) lines.push('※ ' + a.close);
        if (a.good.length) lines.push('🍀 좋은 달 ' + fw(a.good) + (a.care.length ? ' / ⚠️ 조심할 달 ' + fw(a.care) : ''));
        lines.push('무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/');
        copyText(lines.join('\n'));
      });
    }

    qBox.addEventListener('click', function (e) {
      var b = e.target.closest('.chip'); if (!b) return;
      st.q = b.getAttribute('data-q');
      Array.prototype.forEach.call(qBox.querySelectorAll('.chip'), function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      render();
      if (ansBox.scrollIntoView) ansBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    Array.prototype.forEach.call(box.querySelectorAll('[data-sit]'), function (grp) {
      var key = grp.getAttribute('data-sit');
      grp.addEventListener('click', function (e) {
        var b = e.target.closest('.chip'); if (!b) return;
        var v = b.getAttribute('data-v');
        st[key] = (st[key] === v) ? null : v;
        Array.prototype.forEach.call(grp.querySelectorAll('.chip'), function (x) {
          x.setAttribute('aria-pressed', st[key] && x.getAttribute('data-v') === st[key] ? 'true' : 'false');
        });
        if (st.q) render();
      });
    });
    render();
  }

  /* ======================================================================
     7. 타로 · 수정구 질문 프리셋
     ====================================================================== */
  var TAROT_Q = [
    { key: 'think', emoji: '💭', text: '그 사람이 내 생각 할까?', theme: 'love',
      up: '지금 그 사람의 머릿속에 당신이 있습니다. 다만 먼저 다가오기보다 타이밍을 보는 중이에요. 가벼운 안부 한 줄이 그 타이밍을 앞당깁니다.',
      rev: '생각은 나지만 연락으로 이어지지 않는 상태예요. 상대가 마음의 정리를 하는 중이니 조급하게 확인하지 마세요.' },
    { key: 'job', emoji: '🔀', text: '이직 vs 현 직장, 어디가 나을까?', theme: 'decide',
      up: '움직이는 쪽에 힘이 실려 있습니다. 지금 자리에서 배울 것을 다 배웠다면 다음 문을 두드려도 좋아요.',
      rev: '지금은 옮기는 것보다 조건을 다지는 시기입니다. 연봉·업무 범위를 문서로 확인한 뒤 결정하세요.' },
    { key: 'monthmoney', emoji: '💰', text: '이번 달 금전운이 풀릴까?', theme: 'money',
      up: '돈의 흐름이 열립니다. 미뤄 둔 정산·청구·판매를 이번 주에 처리하면 실제로 들어옵니다.',
      rev: '들어오는 돈보다 나가는 돈이 먼저 보이는 달이에요. 고정지출을 한 번 점검하세요.' },
    { key: 'newface', emoji: '✨', text: '새로운 인연이 곧 다가올까?', theme: 'love',
      up: '새 얼굴이 들어오는 문이 열려 있습니다. 익숙한 동선을 조금만 바꿔 보세요.',
      rev: '인연은 있지만 아직 준비가 덜 됐어요. 나를 정리하고 나서 만나야 오래갑니다.' },
    { key: 'push', emoji: '🔥', text: '지금 추진하는 일, 밀고 나가도 될까?', theme: 'decide',
      up: '밀고 나가세요. 지금 멈추면 흐름이 끊깁니다.',
      rev: '한 번 점검하고 가세요. 방향은 맞지만 속도가 문제입니다.' },
    { key: 'contact', emoji: '📱', text: '먼저 연락해도 될까?', theme: 'love',
      up: '먼저 연락하는 쪽이 유리합니다. 짧고 가벼운 한 줄이 좋아요.',
      rev: '지금 연락은 상대에게 부담이 될 수 있어요. 하루 이틀 두고 보세요.' },
    { key: 'ex', emoji: '💔', text: '전 연인과 다시 이어질 수 있을까?', theme: 'love',
      up: '다시 이어질 여지가 있습니다. 다만 예전 방식으로 돌아가면 같은 곳에서 멈춥니다.',
      rev: '지금은 그리움과 미련을 구분할 때입니다. 연락보다 나를 회복하는 게 먼저예요.' },
    { key: 'exam', emoji: '📚', text: '시험·면접, 좋은 결과가 나올까?', theme: 'decide',
      up: '실력이 결과로 나오는 카드입니다. 마지막 정리만 놓치지 마세요.',
      rev: '준비한 것보다 컨디션이 변수입니다. 전날은 새로 파지 말고 복습만 하세요.' },
    { key: 'move', emoji: '🏠', text: '이사·계약해도 될까?', theme: 'decide',
      up: '움직여도 좋습니다. 조건을 서면으로 남기면 더 안전합니다.',
      rev: '계약서의 작은 조항을 다시 보세요. 지금은 서두르면 손해입니다.' },
    { key: 'rest', emoji: '🌿', text: '요즘 너무 지치는데 언제 풀릴까?', theme: 'daily',
      up: '회복의 기운이 들어오고 있습니다. 이번 주 안에 하루를 온전히 비워 보세요.',
      rev: '쉬어도 쉰 것 같지 않은 상태예요. 일을 줄이는 게 진짜 휴식입니다.' }
  ];

  function tarotAnswer(q, entries, theme) {
    var last = entries[entries.length - 1];
    var c = last.reversed ? last.card.rev : last.card.up;
    var preset = (q && q.key && q.key !== 'custom') ? TAROT_Q.filter(function (x) { return x.key === q.key; })[0] : null;
    if (!preset) {
      /* 직접 입력한 질문 */
      var txt = (q && q.text) ? q.text : '적어 주신 질문';
      var field = theme === 'love' ? (last.reversed ? last.card.love : last.card.up.love)
        : theme === 'money' ? (last.reversed ? last.card.money : last.card.up.money)
          : theme === 'decide' ? (last.reversed ? last.card.decide : last.card.up.decide)
            : '';
      field = field || (last.reversed ? last.card.rev.text : last.card.up.text);
      return '‘' + esc(txt) + '’ — 카드가 이렇게 답합니다. ' + field +
        ' 키워드는 ' + c.kw.join(' · ') + ' — 이 단어가 지금 질문에 가장 가까운 힌트예요.';
    }
    var lens = last.reversed ? preset.rev : preset.up;
    var extra = (last.reversed ? last.card.rev.tail : '') || '';
    return lens + ' 키워드는 ' + c.kw.join(' · ') + '입니다. ' + (extra ? extra : '');
  }

  var CRYSTAL_Q = [
    { key: 'choice', emoji: '🪄', text: '이 선택을 밀어붙여도 될까?',
      yes: '밀어붙이세요. 다만 첫 단추를 오늘 안에 채우세요.', no: '지금은 아니에요. 하루만 두고 다시 물어보세요.', maybe: '조건을 하나 바꾸면 길이 열립니다.' },
    { key: 'news', emoji: '📨', text: '이번 달 안에 좋은 소식이 올까?',
      yes: '옵니다. 연락을 받는 쪽이니 알림을 꺼 두지 마세요.', no: '이번 달은 조용히 지나갑니다. 다음 달에 다시 물으세요.', maybe: '소식은 오지만 기대한 형태가 아닐 수 있어요.' },
    { key: 'firstcall', emoji: '📞', text: '그 사람이 먼저 연락해 올까?',
      yes: '먼저 오는 쪽은 상대입니다. 다만 채널은 열어 두세요.', no: '기다리기만 하면 흐려집니다. 먼저 가볍게 건네보세요.', maybe: '타이밍이 반반입니다. 계기 하나를 만들어 보세요.' },
    { key: 'movejob', emoji: '🚪', text: '지금 이직·이사해도 될까?',
      yes: '움직여도 됩니다. 조건을 서면으로 남기세요.', no: '지금은 서두르지 않는 편이 좋습니다. 준비를 조금만 더 하면 더 좋은 조건이 옵니다.', maybe: '장소가 아니라 조건이 문제입니다. 다시 따져 보세요.' },
    { key: 'direction', emoji: '🧭', text: '내가 지금 가는 방향이 맞을까?',
      yes: '방향은 맞습니다. 속도만 조절하세요.', no: '지금 방향은 나를 지치게 합니다. 한 번 돌아보세요.', maybe: '방향은 맞지만 이유를 다시 확인해야 합니다.' },
    { key: 'spend', emoji: '💳', text: '이 일에 돈을 써도 될까?',
      yes: '써도 됩니다. 다만 쓴 돈을 기록하세요.', no: '지금은 아껴 두세요. 다음 기회가 더 큽니다.', maybe: '절반만 써 보세요. 반응을 보고 더 넣으세요.' }
  ];

  function crystalAnswer(qKey, res) {
    var q = CRYSTAL_Q.filter(function (x) { return x.key === qKey; })[0];
    if (!q) return '';
    return '<p style="margin:8px 0 0"><b style="color:var(--gold-2)">Q. ' + q.emoji + ' ' + q.text + '</b></p>' +
      '<p class="note">' + q[res] + '</p>';
  }

  /* ======================================================================
     8-1. 작명 · 별명 · 브랜드명
     ====================================================================== */
  var CONS_EL_FULL = {
    'ㄱ': '목', 'ㄲ': '목', 'ㅋ': '목',
    'ㄴ': '화', 'ㄷ': '화', 'ㄸ': '화', 'ㄹ': '화', 'ㅌ': '화',
    'ㅇ': '토', 'ㅎ': '토',
    'ㅅ': '금', 'ㅆ': '금', 'ㅈ': '금', 'ㅉ': '금', 'ㅊ': '금',
    'ㅁ': '수', 'ㅂ': '수', 'ㅃ': '수', 'ㅍ': '수'
  };
  var HANGUL_INIT = ['ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ', 'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'];
  var NAME_SYL = {
    '목': [['가', '가득함'], ['강', '굳셈'], ['건', '세움'], ['경', '밝음'], ['고', '곧음'], ['규', '반듯함'], ['근', '뿌리'], ['기', '기운'], ['겸', '겸손'], ['길', '길']],
    '화': [['나', '나눔'], ['다', '다정함'], ['단', '단단함'], ['도', '도움'], ['동', '함께'], ['라', '즐거움'], ['루', '빛남'], ['리', '맑음'], ['태', '큼'], ['탄', '탄탄함']],
    '토': [['아', '아침'], ['안', '안온함'], ['연', '이어짐'], ['영', '영원함'], ['예', '고움'], ['온', '온기'], ['우', '우뚝함'], ['유', '유연함'], ['은', '은은함'], ['인', '사람다움'], ['하', '하늘'], ['현', '현명함'], ['혜', '지혜'], ['희', '희망']],
    '금': [['서', '서늘함'], ['선', '선함'], ['성', '이룸'], ['소', '소담'], ['수', '맑음'], ['시', '시작'], ['신', '믿음'], ['재', '재능'], ['정', '정갈함'], ['주', '주인'], ['준', '준수함'], ['지', '지혜'], ['진', '참됨'], ['찬', '빛남'], ['채', '채움'], ['초', '풀빛']],
    '수': [['마', '마음'], ['민', '민첩함'], ['명', '밝음'], ['미', '아름다움'], ['보', '보배'], ['봄', '봄'], ['별', '별빛'], ['반', '반짝임'], ['부', '부드러움']]
  };
  var NAME_BLOCK = ['기근', '노동', '사망', '사고', '부도', '실패', '우울', '불안', '가난', '수난', '지마', '마마', '준부', '미미', '소소', '명명', '규정', '기신', '가신', '지진', '성명', '신성', '불신'];
  var KO_MOD = ['은은한', '조용한', '포근한', '맑은', '따뜻한', '느린', '투명한', '다정한', '작은', '노란'];
  var KO_NOUN = {
    '목': [['새순', '시작'], ['숲길', '길잡이'], ['풀잎', '유연함'], ['초록', '자람'], ['나뭇결', '결']],
    '화': [['노을', '마무리'], ['햇살', '온기'], ['온기', '다정함'], ['등불', '안내'], ['불씨', '열정']],
    '토': [['흙내음', '편안함'], ['언덕', '쉼'], ['돌담', '든든함'], ['고요', '평정'], ['밤톨', '알참']],
    '금': [['서리', '맑음'], ['달빛', '정갈함'], ['유리결', '투명함'], ['종소리', '여운'], ['은빛', '단정함']],
    '수': [['이슬', '맑음'], ['새벽', '시작'], ['물결', '흐름'], ['빗소리', '위로'], ['강물', '포용']]
  };
  var EN_ADJ = ['mellow', 'quiet', 'golden', 'gentle', 'slow', 'clear', 'soft', 'warm', 'little', 'honey'];
  var EN_NOUN = {
    '목': ['grove', 'fern', 'leaf', 'sprout'], '화': ['ember', 'glow', 'sunset', 'spark'],
    '토': ['amber', 'clay', 'dune', 'hearth'], '금': ['frost', 'silver', 'glass', 'chime'],
    '수': ['dew', 'tide', 'rain', 'river']
  };
  var BRAND_WORD = {
    '목': ['새순', '숲', '이파리', '풀잎', '초록', '나무', '싹', '덩굴'],
    '화': ['노을', '햇살', '온기', '불씨', '등불', '볕', '다솜', '화롯가'],
    '토': ['흙', '돌담', '언덕', '마루', '밭', '고요', '터', '담'],
    '금': ['서리', '달빛', '유리', '종소리', '결', '은빛', '보석', '쇠북'],
    '수': ['이슬', '새벽', '물결', '빗소리', '강', '바다', '안개', '실개천']
  };
  var BRAND_SUF = ['공방', '다방', '상회', '마켓', '스튜디오', '랩', '하우스', '살롱', '작업실', '상점'];
  var EN_BRAND = {
    '목': ['Green', 'Leaf', 'Sprout', 'Grove'], '화': ['Sun', 'Ember', 'Glow', 'Warm'],
    '토': ['Earth', 'Clay', 'Stone', 'Field'], '금': ['Silver', 'Frost', 'Clear', 'Fine'],
    '수': ['Blue', 'Dew', 'River', 'Rain']
  };
  var EN_SUF = ['Studio', 'Atelier', 'Works', 'House', 'Lab'];

  function initialOf(ch) {
    var code = ch.charCodeAt(0) - 0xAC00;
    if (code < 0 || code > 11171) return '';
    return HANGUL_INIT[Math.floor(code / 588)] || '';
  }
  function elOfSyl(ch) { return CONS_EL_FULL[initialOf(ch)] || ''; }
  function shuffleTake(arr, n) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a.slice(0, n);
  }

  function genNames(aEl, bEl, surname, n) {
    var A = NAME_SYL[aEl], B = NAME_SYL[bEl] || A;
    var out = [], seen = {}, guard = 0;
    while (out.length < n && guard++ < 300) {
      var a = A[Math.floor(Math.random() * A.length)];
      var b = B[Math.floor(Math.random() * B.length)];
      if (!a || !b || a[0] === b[0]) continue;
      var nm = a[0] + b[0];
      if (seen[nm] || NAME_BLOCK.indexOf(nm) >= 0) continue;
      seen[nm] = 1;
      out.push({
        t: (surname || '') + nm,
        s: a[1] + ' + ' + b[1] + ' · ' + aEl + ELHAN[aEl] + (bEl && bEl !== aEl ? '+' + bEl + ELHAN[bEl] : '') + ' 기운',
        extra: null
      });
    }
    return out;
  }
  function genNicks(aEl, bEl) {
    var out = [];
    var nouns = shuffleTake(KO_NOUN[aEl], 4);
    var mods = shuffleTake(KO_MOD, 4);
    nouns.forEach(function (nn, i) {
      out.push({ t: mods[i] + ' ' + nn[0], s: josa(nn[1], '을', '를') + ' 담은 ' + aEl + ' 기운', extra: null });
    });
    var enAdj = shuffleTake(EN_ADJ, 3);
    var enNoun = shuffleTake(EN_NOUN[aEl], 3);
    enAdj.forEach(function (adj, i) {
      out.push({ t: adj + ' ' + enNoun[i], s: 'SNS 아이디·핸들', extra: '@' + adj + enNoun[i] });
    });
    if (bEl && bEl !== aEl) {
      var bn = shuffleTake(KO_NOUN[bEl], 2), bm = shuffleTake(KO_MOD, 2);
      bn.forEach(function (nn, i) {
        out.push({ t: bm[i] + ' ' + nn[0], s: josa(nn[1], '을', '를') + ' 담은 ' + bEl + ' 기운', extra: null });
      });
    }
    return out;
  }
  function genBrands(aEl, bEl) {
    var out = [];
    var words = shuffleTake(BRAND_WORD[aEl], 3);
    var sufs = shuffleTake(BRAND_SUF, 3);
    words.forEach(function (w, i) {
      out.push({ t: w + sufs[i], s: '상호 후보 · ' + aEl + ELHAN[aEl] + ' 기운', extra: null });
    });
    if (bEl && bEl !== aEl) {
      var w2 = shuffleTake(BRAND_WORD[bEl], 2), s2 = shuffleTake(BRAND_SUF, 2);
      w2.forEach(function (w, i) {
        out.push({ t: w + s2[i], s: '상호 후보 · ' + bEl + ELHAN[bEl] + ' 기운', extra: null });
      });
      var mix = BRAND_WORD[aEl][Math.floor(Math.random() * BRAND_WORD[aEl].length)] + BRAND_WORD[bEl][Math.floor(Math.random() * BRAND_WORD[bEl].length)];
      out.push({ t: mix, s: '두 기운을 합친 조합 · ' + aEl + '+' + bEl, extra: null });
    }
    var en = EN_BRAND[aEl], es = shuffleTake(EN_SUF, 2);
    for (var i = 0; i < 2; i++) out.push({ t: en[(i + Math.floor(Math.random() * en.length)) % en.length] + ' ' + es[i], s: '영문 상호', extra: null });
    return out;
  }

  function nameItem(it) {
    return '<div class="name-item"><div class="nm">' + esc(it.t) + '</div>' +
      (it.extra ? '<div class="dm" style="font-family:var(--latin);letter-spacing:.04em;color:var(--gold-2)">' + esc(it.extra) + '</div>' : '') +
      '<div class="dm">' + esc(it.s) + '</div></div>';
  }

  function mountNaming(box, r) {
    if (!box) return;
    var ys = yongsin(r).el;
    var second = r.minEl.key !== ys ? r.minEl.key : null;
    var st = { mode: 'nick', surname: '' };

    box.innerHTML =
      '<div class="seg wide" id="nameMode">' +
      '<button type="button" data-nm="nick" aria-pressed="true">✨ 별명·닉네임</button>' +
      '<button type="button" data-nm="name" aria-pressed="false">👶 이름·개명</button>' +
      '<button type="button" data-nm="brand" aria-pressed="false">🏪 가게·브랜드</button>' +
      '</div>' +
      '<div class="name-surname" id="nameSurname" hidden>' +
      '<label class="label" for="surnameIn">성씨 <em>선택 — 비워도 됩니다</em></label>' +
      '<input type="text" id="surnameIn" maxlength="2" placeholder="예: 김">' +
      '<p class="hint">성씨는 화면 조합에만 쓰이고 저장되지 않습니다.</p>' +
      '</div>' +
      '<div id="nameOut"></div>' +
      '<div class="name-actions">' +
      '<button class="btn btn-ghost btn-sm" id="nameMore" type="button">🎲 다른 이름 더 추천받기</button>' +
      '<button class="btn btn-ghost btn-sm" id="nameCopy" type="button">📋 결과 복사하기</button>' +
      '</div>' +
      '<div class="name-legend">초성–오행 기준 · <b>ㄱ·ㅋ = 木 목</b> · <b>ㄴ·ㄷ·ㄹ·ㅌ = 火 화</b> · <b>ㅇ·ㅎ = 土 토</b> · <b>ㅅ·ㅈ·ㅊ = 金 금</b> · <b>ㅁ·ㅂ·ㅍ = 水 수</b><br>내게 필요한 ' + josa(ys, '과', '와') + ' ' + ys + '(' + ELHAN[ys] + ')' + (second ? ' 그리고 부족한 ' + second + '(' + ELHAN[second] + ')' : '') + ' 기운의 초성으로 골랐습니다. 재미로 보는 제안이니 출생신고·개명 전에는 가족과 상의하세요.</div>';

    var out = box.querySelector('#nameOut');
    var surnameWrap = box.querySelector('#nameSurname');
    var surnameIn = box.querySelector('#surnameIn');
    var current = [];

    function render() {
      var list;
      if (st.mode === 'name') list = genNames(ys, second || ys, st.surname, 6);
      else if (st.mode === 'brand') list = genBrands(ys, second);
      else list = genNicks(ys, second);
      current = list;
      var html = '<p class="note mt14">' + (st.mode === 'name'
        ? '이름 두 글자의 초성을 ' + ys + (second ? '·' + second : '') + ' 기운으로 맞췄습니다. 마음에 드는 조합을 골라 성씨와 붙여 보세요.'
        : st.mode === 'brand'
          ? '가게·블로그·채널 이름에 쓸 수 있는 조합입니다. 짧게 부를 수 있는 쪽이 오래 남습니다.'
          : 'SNS·유튜브·활동명으로 쓸 수 있는 별명입니다. 부르기 편한 것을 고르세요.') + '</p>' +
        '<div class="name-list">' + list.map(nameItem).join('') + '</div>';
      if (st.mode === 'name') {
        var syl = shuffleTake(NAME_SYL[ys], 6);
        html += '<p class="note" style="margin-top:12px">추천 글자 · ' + syl.map(function (s2) { return '<b style="color:var(--gold-2);font-weight:400">' + s2[0] + '</b>(' + s2[1] + ')'; }).join(' · ') + '</p>';
      }
      out.innerHTML = html;
    }

    var modeBox = box.querySelector('#nameMode');
    modeBox.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-nm]'); if (!b) return;
      st.mode = b.getAttribute('data-nm');
      Array.prototype.forEach.call(modeBox.querySelectorAll('button'), function (x) {
        x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
      });
      surnameWrap.hidden = st.mode !== 'name';
      render();
    });
    if (surnameIn) {
      surnameIn.addEventListener('input', function () {
        st.surname = surnameIn.value.trim().slice(0, 2);
        if (st.mode === 'name') render();
      });
    }
    box.querySelector('#nameMore').addEventListener('click', render);
    box.querySelector('#nameCopy').addEventListener('click', function () {
      var title = st.mode === 'name' ? '이름·개명 글자' : st.mode === 'brand' ? '가게·브랜드명' : '별명·닉네임';
      var lines = ['[단비 사주 작명] ' + title + ' · ' + r.yearHanja + '년생 ' + r.dayGanHan + '일간 (' + r.strength.label + ')'];
      lines.push((st.mode === 'name' ? '필요한 기운' : '기운') + ' · ' + ys + '(' + ELHAN[ys] + ')' + (second ? ' + 부족 ' + second : ''));
      current.forEach(function (it) { lines.push('· ' + it.t + (it.extra ? ' (' + it.extra + ')' : '') + ' — ' + it.s); });
      lines.push('무료로 보기 → https://ymi9595-tech.github.io/ymi9595/saju-tarot/');
      copyText(lines.join('\n'));
    });
    render();
  }

  /* ======================================================================
     9. 내보내기
     ====================================================================== */
  global.Insight = {
    yongsin: yongsin, shinsal: shinsal, monthly: monthly, wealth: wealth,
    secWealth: secWealth, secShinsal: secShinsal, secYear: secYear,
    secGaewoon: secGaewoon, secHealth: secHealth,
    secNaming: function () {
      return { num: '11', title: '🏷️ 내 사주 맞춤 작명 · 별명 · 브랜드명', tagline: '용신 · 부족 오행 기반', body: '<div id="nameMount"></div>' };
    },
    mountNaming: mountNaming,
    nameSamples: function (r) {
      var ys = yongsin(r).el, second = r.minEl.key !== ys ? r.minEl.key : null;
      return { nick: genNicks(ys, second), name: genNames(ys, second || ys, '', 3), brand: genBrands(ys, second) };
    },
    gaewoon: function (r) { return GAEWOON[yongsin(r).el]; },
    health: function (r) { return HEALTH_BY_EL[r.minEl.key]; },
    yearOneLine: function (r) {
      var mon = monthly(r);
      return '2027년 ' + mon.best.map(function (x) { return x.m; }).join('·') + '월이 열리고 ' + mon.care.map(function (x) { return x.m; }).join('·') + '월은 조심';
    },
    mountQna: mountQna, answer: answer,
    QLIST: QLIST,
    tarotQuestions: TAROT_Q, tarotAnswer: tarotAnswer,
    crystalQuestions: CRYSTAL_Q, crystalAnswer: crystalAnswer
  };
})(typeof window !== 'undefined' ? window : globalThis);
