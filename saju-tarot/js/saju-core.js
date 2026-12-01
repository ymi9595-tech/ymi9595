/* ==========================================================================
   단비 사주·타로 — 사주/별자리/전생 계산 엔진 (모두 브라우저 안에서만 계산)
   ========================================================================== */
(function (global) {
  'use strict';

  var GAN = ['甲', '乙', '丙', '丁', '戊', '己', '庚', '辛', '壬', '癸'];
  var GAN_KO = ['갑', '을', '병', '정', '무', '기', '경', '신', '임', '계'];
  var ZHI = ['子', '丑', '寅', '卯', '辰', '巳', '午', '未', '申', '酉', '戌', '亥'];
  var ZHI_KO = ['자', '축', '인', '묘', '진', '사', '오', '미', '신', '유', '술', '해'];
  var ZHI_ANIMAL = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  var EL = ['목', '화', '토', '금', '수'];           // 0목 1화 2토 3금 4수
  var EL_HANJA = ['木', '火', '土', '金', '水'];
  var EL_GAN = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4];       // 천간 → 오행 index
  var EL_ZHI = [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4]; // 지지 → 오행 index
  var JANGGAN = {
    '子': ['癸'], '丑': ['己', '癸', '辛'], '寅': ['甲', '丙', '戊'], '卯': ['乙'],
    '辰': ['戊', '乙', '癸'], '巳': ['丙', '戊', '庚'], '午': ['丁', '己'], '未': ['己', '丁', '乙'],
    '申': ['庚', '壬', '戊'], '酉': ['辛'], '戌': ['戊', '辛', '丁'], '亥': ['壬', '甲']
  };
  var JANGGAN_W = { 1: [1], 2: [0.7, 0.3], 3: [0.6, 0.25, 0.15] };
  var JEOL = { '小寒': 1, '立春': 2, '惊蛰': 3, '清明': 4, '立夏': 5, '芒种': 6, '小暑': 7, '立秋': 8, '白露': 9, '寒露': 10, '立冬': 11, '大雪': 0 };
  var JEOL_KO = { '小寒': '소한', '立春': '입춘', '惊蛰': '경칩', '清明': '청명', '立夏': '입하', '芒种': '망종', '小暑': '소서', '立秋': '입추', '白露': '백로', '寒露': '한로', '立冬': '입동', '大雪': '대설' };
  var HOUR_RANGE = ['23:00–00:59', '01:00–02:59', '03:00–04:59', '05:00–06:59', '07:00–08:59', '09:00–10:59', '11:00–12:59', '13:00–14:59', '15:00–16:59', '17:00–18:59', '19:00–20:59', '21:00–22:59'];
  var MID_HOUR = [0.5, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 22];
  var WEEKDAY = ['일', '월', '화', '수', '목', '금', '토'];

  function mod(n, m) { return ((n % m) + m) % m; }

  function jdn(y, m, d) {
    var a = Math.floor((14 - m) / 12), y2 = y + 4800 - a, m2 = m + 12 * a - 3;
    return d + Math.floor((153 * m2 + 2) / 5) + 365 * y2 + Math.floor(y2 / 4) - Math.floor(y2 / 100) + Math.floor(y2 / 400) - 32045;
  }

  /* --- 60갑자 유틸 --- */
  function ganOf(i) { return mod(i, 10); }
  function zhiOf(i) { return mod(i, 12); }
  function combineIndex(gan, zhi) {
    for (var i = 0; i < 60; i++) if (mod(i, 10) === gan && mod(i, 12) === zhi) return i;
    return 0;
  }
  function yearGanzhiIndex(year) { return mod(year - 4, 60); }

  /* --- 절기 계산 (표준시 CST → 한국 KST +1시간 보정) --- */
  function addDays(y, m, d, n) {
    var t = Date.UTC(y, m - 1, d) + n * 86400000;
    var dt = new Date(t);
    return [dt.getUTCFullYear(), dt.getUTCMonth() + 1, dt.getUTCDate()];
  }

  function collectTerms(y, m, d) {
    var probes = [[y, m, d], addDays(y, m, d, -45), addDays(y, m, d, 45), addDays(y, m, d, -370), addDays(y, m, d, 370)];
    var seen = {}, list = [];
    for (var p = 0; p < probes.length; p++) {
      var pr = probes[p];
      var lunar;
      try { lunar = global.Solar.fromYmd(pr[0], pr[1], pr[2]).getLunar(); } catch (e) { continue; }
      var table = lunar.getJieQiTable();
      for (var name in JEOL) {
        if (!Object.prototype.hasOwnProperty.call(JEOL, name)) continue;
        var s = table[name];
        if (!s) continue;
        var sy = s.getYear(), sm = s.getMonth(), sd = s.getDay(), sh = s.getHour(), smi = s.getMinute(), ss = s.getSecond();
        // 라이브러리는 중국 표준시(UTC+8) 기준 → 한국 표준시(UTC+9)는 +1시간
        var utc = Date.UTC(sy, sm - 1, sd, sh, smi, ss) - 8 * 3600000;
        var key = name + '@' + utc;
        if (seen[key]) continue;
        seen[key] = 1;
        list.push({ name: name, ko: JEOL_KO[name], branch: JEOL[name], utc: utc, cst: [sy, sm, sd, sh, smi] });
      }
    }
    list.sort(function (a, b) { return a.utc - b.utc; });
    return list;
  }

  function kstLabel(utc) {
    var dt = new Date(utc + 9 * 3600000);
    return dt.getUTCFullYear() + '.' + pad2(dt.getUTCMonth() + 1) + '.' + pad2(dt.getUTCDate()) + ' ' + pad2(dt.getUTCHours()) + ':' + pad2(dt.getUTCMinutes());
  }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* --- 십성 --- */
  function tenGod(dayGan, targetGan) {
    var de = EL_GAN[dayGan], te = EL_GAN[targetGan];
    var same = (dayGan % 2) === (targetGan % 2);
    if (te === de) return same ? '비견' : '겁재';
    if (te === mod(de + 1, 5)) return same ? '식신' : '상관';
    if (te === mod(de + 2, 5)) return same ? '편재' : '정재';
    if (te === mod(de + 3, 5)) return same ? '편관' : '정관';
    return same ? '편인' : '정인';
  }
  var TG_GROUP = { '비견': '비겁', '겁재': '비겁', '식신': '식상', '상관': '식상', '편재': '재성', '정재': '재성', '편관': '관성', '정관': '관성', '편인': '인성', '정인': '인성' };

  /* --- 서양 별자리 --- */
  function sunSign(m, d) {
    var table = [[1, 20], [2, 19], [3, 21], [4, 20], [5, 21], [6, 21], [7, 23], [8, 23], [9, 23], [10, 23], [11, 22], [12, 22]];
    var idx = 9; // 12/22 이후 기본값 = 염소자리
    for (var i = 0; i < table.length; i++) {
      if (m > table[i][0] || (m === table[i][0] && d >= table[i][1])) idx = i;
    }
    // idx 0 = 물병(1/20), 1 = 물고기 ... 9 = 염소(12/22)
    var order = ['aquarius', 'pisces', 'aries', 'taurus', 'gemini', 'cancer', 'leo', 'virgo', 'libra', 'scorpio', 'sagittarius', 'capricorn'];
    return order[idx];
  }

  /* --- 전생 캐릭터 --- */
  var PAST = [
    { title: '달빛 아래 시를 쓰던 한양의 이야기꾼', one: '밤이면 사람들을 모아 이야기를 들려주던 사람. 노래와 글솜씨로 마을의 슬픔을 달래 주었습니다.',
      gift: '말과 글로 사람의 마음을 움직이는 재능', habit: '남의 이야기를 지어내 과장하는 버릇', match: '토끼띠 · 물고기자리' },
    { title: '실크로드를 누비던 대담한 무역상', one: '낙타와 함께 사막을 건너 낯선 물건을 들여오던 상인. 먼 곳의 소문을 누구보다 먼저 알았습니다.',
      gift: '새로운 기회를 알아보는 눈과 흥정의 감각', habit: '한 번에 너무 크게 베팅하는 습관', match: '말띠 · 사자자리' },
    { title: '왕실 도자기를 빚던 고집 센 장인', one: '한 번 마음에 들지 않으면 밤새 다시 빚던 도공. 손끝에서 나온 그릇이 궁궐로 들어갔습니다.',
      gift: '완성도를 끝까지 끌어올리는 손끝의 기술', habit: '완벽하지 않으면 시작도 못 하는 버릇', match: '닭띠 · 처녀자리' },
    { title: '별자리를 관측하던 첨성대의 천문학자', one: '밤하늘을 오래 바라보며 계절과 별의 움직임을 기록하던 사람. 하늘의 변화로 사람들의 일정을 정해 주었습니다.',
      gift: '큰 흐름을 읽고 때를 기다리는 지혜', habit: '생각만 하고 실행을 미루는 습관', match: '호랑이띠 · 물병자리' },
    { title: '산속 절에서 약초를 캐던 의녀', one: '약초를 캐고 사람을 돌보던 사람. 말없이 손을 잡아 주는 것만으로 병이 나았다는 이야기가 남아 있습니다.',
      gift: '사람의 아픔을 알아채고 돌보는 힘', habit: '내 몫을 챙기지 않고 다 내주는 버릇', match: '양띠 · 게자리' },
    { title: '국경을 지키던 조용한 궁수', one: '성을 등지고 서서 단 한 발로 적을 막던 사람. 공을 자랑하지 않아 이름은 오래 남지 않았습니다.',
      gift: '결정적인 순간에 집중해 쏘아 맞히는 힘', habit: '혼자 견디다가 다 터뜨리는 버릇', match: '개띠 · 전갈자리' },
    { title: '장터에서 노래를 팔던 유랑 악사', one: '가진 것은 악기 하나뿐이었지만 어디서든 사람을 웃게 만들던 사람. 돈보다 사람의 표정을 모았습니다.',
      gift: '분위기를 바꾸고 사람을 즐겁게 하는 재능', habit: '즐거운 일에 돈을 다 쓰는 습관', match: '원숭이띠 · 사수자리' },
    { title: '서고를 지키던 고요한 기록관', one: '먼지 쌓인 책을 정리하고 남의 이름을 기록하던 사람. 역사의 뒷면을 가장 잘 알고 있었습니다.',
      gift: '정보를 모으고 정리해 남기는 능력', habit: '남의 이야기만 하고 내 이야기를 안 하는 버릇', match: '소띠 · 염소자리' },
    { title: '바닷길을 여는 뱃사공', one: '날씨를 읽고 배를 띄우던 사람. 큰 물결 앞에서도 목소리를 높이지 않았습니다.',
      gift: '위험을 감지하고 흐름을 타는 감각', habit: '중요한 것을 혼자 결정해 버리는 습관', match: '돼지띠 · 물고기자리' },
    { title: '궁궐의 잔치를 설계하던 연회 기획자', one: '백 사람의 자리와 순서를 손바닥 보듯 짜던 사람. 누구 하나 소외되지 않는 자리를 만들었습니다.',
      gift: '사람과 자리를 짜 맞추는 기획력', habit: '모두를 만족시키려다 정작 지치는 버릇', match: '쥐띠 · 천칭자리' },
    { title: '국경 시장에서 통역을 하던 말쟁이', one: '여러 나라 말을 섞어 쓰며 다툼을 말리던 사람. 말 한마디로 전쟁을 막았다는 이야기가 전합니다.',
      gift: '언어와 눈치로 사람 사이를 잇는 능력', habit: '재미로 말을 보태는 습관', match: '원숭이띠 · 쌍둥이자리' },
    { title: '불을 다스리던 대장간의 장인', one: '쇠를 두드려 농기구와 칼을 만들던 사람. 뜨거운 것을 다루면서도 손을 데지 않았습니다.',
      gift: '강한 압박 속에서 형태를 만들어 내는 힘', habit: '화가 나면 참지 않고 내뱉는 습관', match: '호랑이띠 · 양자리' },
    { title: '기와집을 짓던 목수', one: '나무의 결을 읽고 집을 세우던 사람. 백 년 뒤에도 서 있는 집을 남겼습니다.',
      gift: '기반을 다지고 오래 가는 것을 만드는 힘', habit: '준비만 하다 시작을 미루는 습관', match: '소띠 · 황소자리' },
    { title: '그림으로 사람을 위로하던 민화 화공', one: '까치와 호랑이를 그려 집집마다 복을 빌어 주던 사람. 값은 받지 않고 웃음으로 받았습니다.',
      gift: '감각으로 사람의 기분을 바꾸는 재능', habit: '값을 제대로 부르지 못하는 버릇', match: '토끼띠 · 사자자리' },
    { title: '깊은 산의 은둔 스승', one: '세상에 나오지 않고 제자만 길렀던 사람. 가르침은 입보다 행동으로 남겼습니다.',
      gift: '한 분야를 깊게 파고드는 집중력', habit: '혼자만의 세계에 오래 머무는 습관', match: '뱀띠 · 물병자리' },
    { title: '항구의 등대를 지키던 사람', one: '밤마다 불을 밝혀 배를 인도하던 사람. 정작 자기 배는 작은 것으로 만족했습니다.',
      gift: '다른 사람의 길을 밝혀 주는 힘', habit: '내 필요를 뒤로 미루는 버릇', match: '개띠 · 물고기자리' },
    { title: '왕의 잘못을 말하던 신하', one: '목숨을 걸고 바른말을 했던 사람. 미움을 사도 기록은 남겼습니다.',
      gift: '옳은 것을 끝까지 말하는 용기', habit: '옳음만 앞세워 관계를 상하게 하는 습관', match: '말띠 · 사자자리' },
    { title: '들판의 씨앗을 연구하던 농학자', one: '한 알의 씨앗을 몇 해씩 관찰해 풍년의 방법을 찾던 사람. 서두르지 않았습니다.',
      gift: '꾸준히 관찰하고 결실로 바꾸는 힘', habit: '결과가 늦으면 스스로를 의심하는 버릇', match: '양띠 · 처녀자리' },
    { title: '사찰의 종소리를 만드는 범종 장인', one: '소리의 울림을 위해 몇 달을 매달리던 사람. 그 종소리는 백 리 밖까지 갔습니다.',
      gift: '하나에 오래 매달려 깊이를 만드는 힘', habit: '한 가지에 너무 오래 붙잡히는 습관', match: '닭띠 · 염소자리' },
    { title: '먼 나라 사신을 맞던 접빈객', one: '낯선 사람을 집처럼 편하게 만드는 솜씨로 나라의 얼굴이 되었던 사람.',
      gift: '낯선 사람을 편하게 만드는 환대의 재능', habit: '체면을 위해 무리하게 쓰는 습관', match: '쥐띠 · 천칭자리' }
  ];

  /* --- 해시태그 --- */
  var TAG_GAN = {
    '甲': ['#갓생기질', '#밀어붙이는사람'], '乙': ['#은근한집요함', '#관계부자'],
    '丙': ['#인간비타민', '#표현력깡패'], '丁': ['#조용한카리스마', '#직관쇼'],
    '戊': ['#걸어다니는안정감', '#믿고맡기는사람'], '己': ['#실속형인간', '#챙김의달인'],
    '庚': ['#결단력갑', '#칼같은정리'], '辛': ['#디테일장인', '#럭셔리취향'],
    '壬': ['#큰그림그리는사람', '#자유로운영혼'], '癸': ['#감성충전중', '#공감요정']
  };
  var TAG_STRENGTH = { '신강': ['#내길은내가연다', '#추진력과다'], '신약': ['#눈치빠른사람', '#섬세한생존력'], '중화': ['#밸런스장인', '#올라운더'] };
  var TAG_MONEY = ['#재테크감각', '#소비통제필요', '#N잡러기질', '#월급루팡탈출'];

  /* ---------- 본체 ---------- */
  function compute(opt) {
    opt = opt || {};
    var C = global.SajuContent;
    var y = parseInt(opt.y, 10), m = parseInt(opt.m, 10), d = parseInt(opt.d, 10);
    var hour = (opt.hour === undefined || opt.hour === null || opt.hour === '' || opt.hour === -1 || opt.hour === 'unknown') ? -1 : parseInt(opt.hour, 10);
    var gender = opt.gender === 'm' ? 'm' : 'f';
    var cal = opt.cal === 'lunar' ? 'lunar' : 'solar';
    var leap = !!opt.leap;
    var warn = [];

    if (!(y >= 1920 && y <= 2030)) return { ok: false, error: '연도는 1920년부터 2030년까지 입력할 수 있습니다.' };
    if (!(m >= 1 && m <= 12)) return { ok: false, error: '월을 다시 확인해 주세요.' };
    if (!(d >= 1 && d <= 31)) return { ok: false, error: '일을 다시 확인해 주세요.' };
    if (typeof global.Solar === 'undefined') return { ok: false, error: '만세력 계산 모듈을 불러오지 못했습니다. 새로고침 해 주세요.' };

    var sy = y, sm = m, sd = d;
    var lunarInfo = null;

    if (cal === 'lunar') {
      var lunar, solar;
      try {
        lunar = global.Lunar.fromYmd(y, leap ? -m : m, d);
        solar = lunar.getSolar();
        sy = solar.getYear(); sm = solar.getMonth(); sd = solar.getDay();
      } catch (e) {
        return { ok: false, error: '음력 ' + y + '년 ' + m + '월 ' + d + '일' + (leap ? '(윤달)' : '') + '에 해당하는 날짜를 찾지 못했습니다. 윤달 여부를 확인해 주세요.' };
      }
      var back;
      try { back = global.Solar.fromYmd(sy, sm, sd).getLunar(); } catch (e2) { back = null; }
      if (back && (Math.abs(back.getMonth()) !== m || back.getDay() !== d)) {
        return { ok: false, error: '음력 ' + y + '년 ' + m + '월 ' + d + '일에 해당하는 날이 없습니다(그 달은 ' + (back ? '윤달/일수 차이' : '날짜 오류') + '). 날짜를 다시 확인해 주세요.' };
      }
      lunarInfo = { y: y, m: m, d: d, leap: leap };
    } else {
      var s = global.Solar.fromYmd(sy, sm, sd);
      if (s.getYear() !== sy || s.getMonth() !== sm || s.getDay() !== sd) return { ok: false, error: '해당 양력 날짜가 존재하지 않습니다.' };
      var l2 = s.getLunar();
      lunarInfo = { y: l2.getYear(), m: Math.abs(l2.getMonth()), d: l2.getDay(), leap: l2.getMonth() < 0 };
    }

    /* 일진 */
    var jd = jdn(sy, sm, sd);
    var dayIdx = mod(jd + 49, 60);
    var dayGan = ganOf(dayIdx), dayZhi = zhiOf(dayIdx);

    /* 절기 */
    var terms = collectTerms(sy, sm, sd);
    var midHour = hour >= 0 ? MID_HOUR[hour] : 12;
    var birthUtc = Date.UTC(sy, sm - 1, sd, Math.floor(midHour), Math.round((midHour % 1) * 60), 0) - 9 * 3600000;

    var monthTerm = null, nextTerm = null, prevTerm = null;
    for (var i = 0; i < terms.length; i++) {
      if (terms[i].utc <= birthUtc) { monthTerm = terms[i]; prevTerm = terms[i]; }
      if (terms[i].utc > birthUtc) { nextTerm = terms[i]; break; }
    }
    if (!monthTerm) monthTerm = terms[0];
    if (!nextTerm) nextTerm = terms[terms.length - 1];

    var yearTerms = terms.filter(function (t) { return t.name === '立春'; });
    var sajuYear = sy;
    for (var k = 0; k < yearTerms.length; k++) {
      if (yearTerms[k].utc <= birthUtc) {
        var dd = new Date(yearTerms[k].utc + 9 * 3600000);
        sajuYear = dd.getUTCFullYear();
      }
    }
    var yi = yearGanzhiIndex(sajuYear);
    var yearGan = ganOf(yi), yearZhi = zhiOf(yi);

    /* 월주 */
    var monthBranch = monthTerm.branch;
    var monthOrder = mod(monthBranch - 2, 12);
    var monthGan = mod(yearGan * 2 + 2 + monthOrder, 10);

    /* 시주 */
    var hGan = null;
    if (hour >= 0) hGan = mod((dayGan % 5) * 2 + hour, 10);

    /* 시간 경계 경고 */
    if (hour >= 0 && nextTerm) {
      var midMin = birthUtc - 3600000; // 시(hour) 범위 시작
      var midMax = birthUtc + 3600000;
      if ((nextTerm.utc > midMin && nextTerm.utc < midMax) || (monthTerm.utc > midMin && monthTerm.utc < midMax)) {
        warn.push('태어난 시간대에 절입(節入)이 걸쳐 있어 월주가 달라질 수 있습니다. 정확한 출생 시각을 알면 더 정확합니다.');
      }
    }
    if (hour === 0) warn.push('자시(23:00–00:59)는 자정 기준으로 일주를 계산했습니다. 23시 이전 출생이면 일주가 하루 앞설 수 있습니다.');
    if (hour < 0) warn.push('태어난 시간을 모르면 시주(時柱)를 제외한 3주 6자로 풀이합니다. 월주 경계는 정오 기준으로 계산했습니다.');

    /* 오행 점수 */
    var score = [0, 0, 0, 0, 0];
    var pillars = [
      { key: 'year', label: '년주', gan: yearGan, zhi: yearZhi, title: '조상·초년' },
      { key: 'month', label: '월주', gan: monthGan, zhi: monthBranch, title: '부모·청년' },
      { key: 'day', label: '일주', gan: dayGan, zhi: dayZhi, title: '나·배우자' },
      { key: 'hour', label: '시주', gan: hGan, zhi: hour >= 0 ? hour : null, title: '자녀·말년' }
    ];
    pillars.forEach(function (p) {
      if (p.gan !== null && p.gan !== undefined) {
        score[EL_GAN[p.gan]] += 1;
        p.ganEl = EL_GAN[p.gan];
        p.ganKo = GAN_KO[p.gan];
        p.ganHan = GAN[p.gan];
      }
      if (p.zhi !== null && p.zhi !== undefined) {
        p.zhiKo = ZHI_KO[p.zhi];
        p.zhiHan = ZHI[p.zhi];
        p.zhiEl = EL_ZHI[p.zhi];
        var jg = JANGGAN[ZHI[p.zhi]];
        var w = JANGGAN_W[jg.length] || [1];
        for (var j = 0; j < jg.length; j++) score[EL_GAN[GAN.indexOf(jg[j])]] += w[j];
        p.janggan = jg;
      }
    });
    var total = score.reduce(function (a, b) { return a + b; }, 0) || 1;
    var pct = score.map(function (v) { return Math.round((v / total) * 1000) / 10; });
    var diff = Math.round((100 - pct.reduce(function (a, b) { return a + b; }, 0)) * 10) / 10;
    var maxIdx = 0, minIdx = 0;
    for (var e = 1; e < 5; e++) { if (pct[e] > pct[maxIdx]) maxIdx = e; if (pct[e] < pct[minIdx]) minIdx = e; }
    pct[maxIdx] = Math.round((pct[maxIdx] + diff) * 10) / 10;

    var elements = EL.map(function (name, idx) {
      return { key: name, hanja: EL_HANJA[idx], pct: pct[idx], score: Math.round(score[idx] * 10) / 10, idx: idx };
    });

    /* 십성 */
    var tenGodCount = { '비견': 0, '겁재': 0, '식신': 0, '상관': 0, '편재': 0, '정재': 0, '편관': 0, '정관': 0, '편인': 0, '정인': 0 };
    var tgWeights = { '비견': 0, '겁재': 0, '식신': 0, '상관': 0, '편재': 0, '정재': 0, '편관': 0, '정관': 0, '편인': 0, '정인': 0 };
    ['year', 'month', 'hour'].forEach(function (k2) {
      var p = pillars.filter(function (x) { return x.key === k2; })[0];
      if (p && p.gan !== null && p.gan !== undefined) { var t = tenGod(dayGan, p.gan); tenGodCount[t]++; tgWeights[t] += 1; p.ganGod = t; }
    });
    pillars.forEach(function (p) {
      if (p.zhi !== null && p.zhi !== undefined) {
        var jg = JANGGAN[ZHI[p.zhi]];
        var t2 = tenGod(dayGan, GAN.indexOf(jg[0]));
        tenGodCount[t2]++;
        tgWeights[t2] += 1;
        p.zhiGod = t2;
        if (p.key === 'day') p.ganGod = '일원';
      }
    });

    var groupScore = { '비겁': 0, '식상': 0, '재성': 0, '관성': 0, '인성': 0 };
    for (var g in tgWeights) groupScore[TG_GROUP[g]] += tgWeights[g];

    /* 신강·신약 */
    var dayEl = EL_GAN[dayGan];
    var help = groupScore['비겁'] + groupScore['인성'];
    var drain = groupScore['식상'] + groupScore['재성'] + groupScore['관성'];
    var monthEl = EL_ZHI[monthBranch];
    var bonus = 0;
    if (monthEl === dayEl) bonus = 1.6;
    else if (monthEl === mod(dayEl + 4, 5)) bonus = 1.1;
    else if (monthEl === mod(dayEl + 1, 5)) bonus = 0.3;
    var strengthScore = help - drain + bonus;
    var strength = strengthScore >= 1.5 ? '신강' : (strengthScore <= -1.0 ? '신약' : '중화');

    /* 대운 */
    var isYangYear = (yearGan % 2 === 0);
    var forward = (isYangYear && gender === 'm') || (!isYangYear && gender === 'f');
    var days = forward ? (nextTerm.utc - birthUtc) / 86400000 : (birthUtc - monthTerm.utc) / 86400000;
    var ageExact = days / 3;
    var startAge = Math.max(1, Math.floor(ageExact));
    var daewoon = [];
    var baseIdx = combineIndex(monthGan, monthBranch);
    for (var q = 1; q <= 8; q++) {
      var pi = mod(baseIdx + (forward ? q : -q), 60);
      daewoon.push({
        order: q,
        ageFrom: startAge + (q - 1) * 10,
        gan: GAN[ganOf(pi)], zhi: ZHI[zhiOf(pi)],
        ganKo: GAN_KO[ganOf(pi)], zhiKo: ZHI_KO[zhiOf(pi)],
        el: EL[EL_GAN[ganOf(pi)]]
      });
    }

    /* 별자리 */
    var signKey = sunSign(sm, sd);
    var sign = C.SIGN.filter(function (s2) { return s2.key === signKey; })[0] || C.SIGN[0];

    /* --- 60갑자 일주 · 계절 조후 --- */
    var D = global.SajuDeep || null;
    var iljuKey = GAN[dayGan] + ZHI[dayZhi];
    var ilju = D ? D.ILJU[iljuKey] : null;
    var seasonKey = D ? D.SEASON_OF[ZHI[monthBranch]] : 'winter';
    var seasonKo = D ? D.SEASON_KO[seasonKey] : '겨울';
    var johu = D ? D.JOHU[GAN[dayGan]][seasonKey] : null;

    /* 요약 카드 */
    var WEEK = WEEKDAY[new Date(Date.UTC(sy, sm - 1, sd)).getUTCDay()];
    var dm = C.DAY_MASTER[GAN[dayGan]];
    var godEntries = Object.keys(groupScore).map(function (k3) { return { group: k3, score: Math.round(groupScore[k3] * 10) / 10 }; });
    godEntries.sort(function (a, b) { return b.score - a.score; });
    var topGroup = godEntries[0].group;
    var GROUP_TAG = { '재성': '#돈의흐름을읽는사람', '관성': '#책임지는사람', '식상': '#만들어내는사람', '인성': '#배우는사람', '비겁': '#사람모으는힘' };

    /* 전생 — 일주(60) × 십성 × 강약 × 계절 조합 */
    var past = buildPast(D, iljuKey, ilju, topGroup, strength, seasonKey, seasonKo, johu, dayZhi, sign);

    var tags = [];
    tags.push(TAG_GAN[GAN[dayGan]][0]);
    if (ilju) tags.push(ilju.tag);
    tags.push(TAG_STRENGTH[strength][0]);
    tags.push(GROUP_TAG[topGroup] || TAG_MONEY[maxIdx % TAG_MONEY.length]);
    tags = tags.filter(function (t, i2, arr) { return arr.indexOf(t) === i2; }).slice(0, 4);

    var charLine = (ilju ? ilju.k + ' · ' : dm.kw[0] + ' · ') + seasonKo + '의 ' + EL[dayEl] + ' · ' +
      (D ? D.STRENGTH[strength].flow : (strength === '신강' ? '내 힘으로 밀고 나가는 결' : strength === '신약' ? '주변을 살피며 길을 찾는 결' : '균형으로 판을 굴리는 결'));

    return {
      ok: true,
      input: { cal: cal, y: y, m: m, d: d, leap: leap, hour: hour, gender: gender, name: (opt.name || '').trim() },
      solar: { y: sy, m: sm, d: sd, weekday: WEEK },
      lunar: lunarInfo,
      pillars: pillars,
      elements: elements,
      maxEl: elements[maxIdx], minEl: elements[minIdx],
      tenGodCount: tenGodCount,
      groupScore: groupScore,
      godEntries: godEntries,
      strength: { score: Math.round(strengthScore * 10) / 10, label: strength },
      daewoon: { forward: forward, dir: forward ? '순행' : '역행', startAge: startAge, ageExact: Math.round(ageExact * 10) / 10, days: Math.round(days * 10) / 10, list: daewoon },
      monthTerm: monthTerm, nextTerm: nextTerm,
      jieqiLabel: monthTerm.ko + '(' + kline(monthTerm) + ') 이후 ' + ZHI_KO[monthBranch] + '월',
      sign: sign,
      past: past,
      iljuKey: iljuKey,
      ilju: ilju,
      season: { key: seasonKey, ko: seasonKo, tag: D ? D.SEASON_TAG[seasonKey] : '' },
      johu: johu,
      topGroup: topGroup,
      dayMaster: dm,
      dayGanKo: GAN_KO[dayGan],
      dayGanHan: GAN[dayGan],
      dayEl: EL[dayEl],
      yearAnimal: ZHI_ANIMAL[yearZhi],
      yearKo: GAN_KO[yearGan] + ZHI_KO[yearZhi],
      yearHanja: GAN[yearGan] + ZHI[yearZhi],
      sajuYear: sajuYear,
      tags: tags,
      charLine: charLine,
      warn: warn
    };
  }

  function kline(t) {
    var dt = new Date(t.utc + 9 * 3600000);
    return (dt.getUTCMonth() + 1) + '/' + dt.getUTCDate() + ' ' + pad2(dt.getUTCHours()) + ':' + pad2(dt.getUTCMinutes());
  }

  /* ---- 전생 리포트: 일주 60 × 십성 × 강약 × 계절 ---- */
  var YUKHAP_OF = { '子': '丑', '丑': '子', '寅': '亥', '亥': '寅', '卯': '戌', '戌': '卯', '辰': '酉', '酉': '辰', '巳': '申', '申': '巳', '午': '未', '未': '午' };
  var SEASON_SCENE = {
    spring: '봄에 태어나 새것을 시작하는 계절의 기운을 타고났습니다',
    summer: '여름에 태어나 사람을 밝히는 계절의 기운을 타고났습니다',
    autumn: '가을에 태어나 마무리하는 계절의 기운을 타고났습니다',
    winter: '겨울에 태어나 조용히 준비하는 계절의 기운을 타고났습니다'
  };
  var GROUP_GIFT = {
    '재성': '사람과 물건 사이에서 값을 만들어 내는 감각',
    '관성': '규칙을 세우고 끝까지 책임지는 힘',
    '식상': '만들어서 보여 주고 마음을 움직이는 재능',
    '인성': '배운 것을 정리해 남에게 건네는 힘',
    '비겁': '사람을 모으고 함께 판을 키우는 힘'
  };

  function buildPast(D, iljuKey, ilju, topGroup, strength, seasonKey, seasonKo, johu, dayZhi, sign) {
    if (!D || !D.PAST[iljuKey] || !ilju) {
      return PAST[mod(iljuKey.length * 7, PAST.length)];
    }
    var p = D.PAST[iljuKey];
    var needKo = johu ? johu.need : '토';
    var partnerZhi = YUKHAP_OF[ZHI[dayZhi]];
    var mood = { '신강': '그 힘이 남보다 조금 더 강해, 밀고 나가는 자리에서 빛났습니다', '신약': '그 힘이 섬세해, 사람의 마음을 살피는 자리에서 빛났습니다', '중화': '그 힘이 균형을 이뤄, 판을 조율하는 자리에서 빛났습니다' }[strength];
    return {
      title: p.role,
      one: p.scene + ' ' + SEASON_SCENE[seasonKey] + '. ' + mood + '.',
      gift: GROUP_GIFT[topGroup] + ' — 지금의 ' + ilju.img + ' 같은 결이 그 재능에 따뜻한 온도를 더합니다.',
      habit: D.STRENGTH[strength].rest + ' ' + (johu ? johu.fix : ''),
      match: ZHI_ANIMAL[ZHI.indexOf(partnerZhi)] + '띠 · ' + needKo + ' 기운이 강한 사람',
      tags: [ilju.tag, D.SEASON_TAG[seasonKey], '#전생의기질'],
      oneLine: ilju.img + ' — ' + seasonKo + '의 기운을 타고난 ' + ilju.k
    };
  }

  /* ---------- 궁합 ---------- */
  var SAMHAP = [['申', '子', '辰'], ['亥', '卯', '未'], ['寅', '午', '戌'], ['巳', '酉', '丑']];
  var YUKHAP = [['子', '丑'], ['寅', '亥'], ['卯', '戌'], ['辰', '酉'], ['巳', '申'], ['午', '未']];
  var CHUNG = [['子', '午'], ['丑', '未'], ['寅', '申'], ['卯', '酉'], ['辰', '戌'], ['巳', '亥']];
  var HYUNG = [['寅', '巳'], ['巳', '申'], ['寅', '申'], ['丑', '戌'], ['戌', '未'], ['丑', '未'], ['子', '卯']];
  var WONJIN = [['子', '未'], ['丑', '午'], ['寅', '酉'], ['卯', '申'], ['辰', '亥'], ['巳', '戌']];
  var HAE = [['子', '未'], ['丑', '午'], ['寅', '巳'], ['卯', '辰'], ['申', '亥'], ['酉', '戌']];
  var PA = [['子', '酉'], ['午', '卯'], ['巳', '申'], ['寅', '亥'], ['辰', '丑'], ['戌', '未']];

  function hasPair(list, a, b) {
    for (var i = 0; i < list.length; i++) {
      if ((list[i][0] === a && list[i][1] === b) || (list[i][0] === b && list[i][1] === a)) return true;
    }
    return false;
  }
  function inSameGroup(groups, a, b) {
    for (var i = 0; i < groups.length; i++) if (groups[i].indexOf(a) >= 0 && groups[i].indexOf(b) >= 0) return true;
    return false;
  }

  function branchRelation(a, b) {
    if (a === b) return { type: 'same', score: 0.55, label: '같은 지지', desc: '같은 기운이 겹쳐 편안하지만, 서로 물러서지 않으면 답답해질 수 있습니다.' };
    if (inSameGroup(SAMHAP, a, b)) return { type: 'samhap', score: 1, label: '삼합(三合)', desc: '서로의 부족한 부분을 채워 주는 최고의 조합입니다. 함께하면 일이 커집니다.' };
    if (hasPair(YUKHAP, a, b)) return { type: 'yukhap', score: 0.95, label: '육합(六合)', desc: '눈이 마주치면 통하는 사이입니다. 말하지 않아도 마음이 맞습니다.' };
    if (hasPair(CHUNG, a, b)) return { type: 'chung', score: 0.15, label: '상충(相沖)', desc: '부딪히는 기운입니다. 자극이 되기도 하지만 서로의 방식을 존중해야 오래갑니다.' };
    if (hasPair(HYUNG, a, b)) return { type: 'hyung', score: 0.35, label: '형(刑)', desc: '서로의 약점을 건드리기 쉬운 관계입니다. 말투 하나로 크게 다툴 수 있습니다.' };
    if (hasPair(WONJIN, a, b)) return { type: 'wonjin', score: 0.3, label: '원진(怨嗔)', desc: '애증이 교차하는 관계입니다. 끌리지만 서운함이 쌓이기 쉽습니다.' };
    if (hasPair(PA, a, b)) return { type: 'pa', score: 0.3, label: '파(破)', desc: '작은 균열이 쌓이는 관계입니다. 사소한 서운함을 그때그때 풀어야 합니다.' };
    if (hasPair(HAE, a, b)) return { type: 'hae', score: 0.4, label: '해(害)', desc: '작은 오해가 생기기 쉬운 관계입니다. 확인과 설명을 자주 하세요.' };
    return { type: 'plain', score: 0.55, label: '무난한 관계', desc: '특별한 충돌도, 강한 끌림도 없는 잔잔한 조합입니다.' };
  }

  function elRelation(a, b) {
    var ai = EL.indexOf(a), bi = EL.indexOf(b);
    if (ai === bi) return { type: 'same', score: 0.7, label: '같은 오행', desc: '기질이 비슷해 편하게 통하지만 같은 약점을 함께 가집니다.' };
    if (mod(ai + 1, 5) === bi) return { type: 'saeng', score: 1, label: a + '→' + b + ' 상생', desc: '내가 상대를 살려 주는 흐름입니다. 상대가 편안함을 느낍니다.' };
    if (mod(bi + 1, 5) === ai) return { type: 'saeng', score: 1, label: b + '→' + a + ' 상생', desc: '상대가 나를 채워 주는 흐름입니다. 나도 모르게 의지하게 됩니다.' };
    if (mod(ai + 2, 5) === bi) return { type: 'geuk', score: 0.35, label: a + '→' + b + ' 상극', desc: '내가 상대를 누르는 구조입니다. 관계의 주도권이 내게 쏠릴 수 있습니다.' };
    if (mod(bi + 2, 5) === ai) return { type: 'geuk', score: 0.35, label: b + '→' + a + ' 상극', desc: '상대의 기운이 나를 누릅니다. 무심코 맞춰 주며 지칠 수 있습니다.' };
    return { type: 'plain', score: 0.6, label: '무난', desc: '서로 간섭하지 않는 담백한 관계입니다.' };
  }

  /* ---- 궁합 상세 데이터 ---- */
  var TG_ROLE = {
    '비견': { role: '또 다른 나 같은 사람', look: '친구처럼 편하지만 자존심이 부딪히면 서로 물러서지 않습니다.' },
    '겁재': { role: '경쟁하며 자극하는 사람', look: '함께 있으면 의욕이 오르지만 비교하는 마음이 먼저 생기기 쉽습니다.' },
    '식신': { role: '내가 편하게 돌보고 키우는 사람', look: '상대 앞에서 마음이 느슨해지고 표현이 자연스러워집니다.' },
    '상관': { role: '내가 자꾸 고치고 싶은 사람', look: '애정이 잔소리로 나가기 쉬워 말투를 한 번 더 곱씹어야 합니다.' },
    '편재': { role: '내가 크게 베풀고 싶은 사람', look: '통 크게 해 주고 싶어지지만 지출이 앞서기 쉽습니다.' },
    '정재': { role: '내가 책임지고 챙기고 싶은 사람', look: '생활을 함께 꾸리는 감각이 잘 맞습니다.' },
    '편관': { role: '나를 긴장시키는 사람', look: '상대의 기준이 나를 압박할 수 있어 존중의 언어가 필요합니다.' },
    '정관': { role: '나를 세워 주는 사람', look: '상대 앞에서 태도가 바르게 되고 신뢰가 쌓입니다.' },
    '편인': { role: '나를 이해해 주는 사람', look: '말하지 않아도 통하는 부분이 있지만 서로 혼자만의 시간이 필요합니다.' },
    '정인': { role: '나를 채워 주는 사람', look: '상대가 곁에 있으면 마음이 안정되고 배우는 것이 많습니다.' }
  };
  var TG_TALK = { '식신': 20, '상관': 12, '정인': 18, '편인': 11, '정재': 15, '편재': 12, '정관': 15, '편관': 8, '비견': 16, '겁재': 10 };
  var EL_EFFECT = {
    '목': '새로운 시작과 기획이 잘 풀립니다', '화': '표현과 추진에 힘이 붙습니다', '토': '생활이 안정되고 중심이 잡힙니다',
    '금': '정리와 결단이 빨라집니다', '수': '생각이 깊어지고 유연해집니다'
  };
  var FIX_BY_TYPE = {
    chung: '다툰 날에는 결론을 내지 말고 하루 뒤에 다시 이야기하세요. 부딪히는 기운은 시간을 두면 열기가 빠집니다.',
    hyung: '말투를 한 단계 부드럽게 바꾸는 것만으로 절반이 풀립니다. 지적 대신 부탁의 형태로 말하세요.',
    wonjin: '서운한 것을 쌓아 두면 애증으로 뒤집힙니다. 그날 안에 한 문장으로 말해 두세요.',
    hae: '확인하지 않고 넘겨짚는 습관이 오해를 만듭니다. 결정 전에 한 번 물어보세요.',
    pa: '작은 약속을 지키는 것이 이 관계의 접착제입니다. 약속은 작게 잡고 꼭 지키세요.',
    geuk: '상대를 바꾸려 하지 말고 역할을 나누세요. 내가 정할 일과 상대가 정할 일을 나누면 눌리는 느낌이 사라집니다.',
    plain: '다툰 뒤에는 화해의 신호를 먼저 보내세요. 이 관계는 먼저 손 내미는 쪽이 이깁니다.'
  };

  function clamp100(v) { return Math.max(20, Math.min(98, Math.round(v))); }
  function bandOf(s) { return s >= 80 ? 'high' : s >= 66 ? 'good' : s >= 50 ? 'mid' : 'low'; }
  function elPctOf(p, key) {
    var e = p.elements.filter(function (x) { return x.key === key; })[0];
    return e ? e.pct : 0;
  }

  function yearFlowFor(p, year, label) {
    var gi = yearGanzhiIndex(year);
    var g = ganOf(gi), z = zhiOf(gi);
    var god = tenGod(p.pillars[2].gan, g);
    var grp = TG_GROUP[god];
    var rel = branchRelation(ZHI[p.pillars[2].zhi], ZHI[z]);
    var base = {
      '비겁': '내 힘이 겹치는 해입니다. 밀어붙이는 일은 잘 되지만 사람 사이에 자존심 다툼이 늘 수 있습니다.',
      '식상': '표현과 결과물이 밖으로 나오는 해입니다. 만들고 내놓는 일 — 발행·전시·판매가 잘 풀립니다.',
      '재성': '돈과 사람이 함께 움직이는 해입니다. 계약·거래·수입 구조를 손보기에 가장 좋은 때입니다.',
      '관성': '책임과 자리가 늘어나는 해입니다. 승진·계약·공식 절차에서 결과가 나옵니다.',
      '인성': '배움과 회복의 해입니다. 공부·자격·정리에 시간을 쓰면 다음 판이 열립니다.'
    }[grp];
    var relLine = (rel.type === 'chung')
      ? '다만 일지와 ' + rel.label + '이 걸려 이사·이직처럼 생활의 틀이 흔들릴 수 있으니 큰 결정은 서두르지 마세요.'
      : (rel.type === 'yukhap' || rel.type === 'samhap')
        ? '일지와 ' + rel.label + '이 들어 관계·동거·계약이 자연스럽게 이어집니다.'
        : (rel.type === 'hyung' || rel.type === 'wonjin')
          ? '일지와 ' + rel.label + '이 걸려 가까운 사이에서 서운함이 쌓이기 쉬우니 표현을 자주 하세요.'
          : '일지와는 무난하게 지나가, 큰 변동 없이 쌓아 가는 해입니다.';
    return { label: label, god: god, group: grp, branch: ZHI_ANIMAL[z] + '띠', text: base + ' ' + relLine, relType: rel.type };
  }

  function compatibility(a, b) {
    var A = compute(a), B = compute(b);
    if (!A.ok) return { ok: false, error: '첫 번째 사람: ' + A.error };
    if (!B.ok) return { ok: false, error: '두 번째 사람: ' + B.error };

    var aZhi = ZHI[zhiOf(yearGanzhiIndex(A.sajuYear))];
    var bZhi = ZHI[zhiOf(yearGanzhiIndex(B.sajuYear))];
    var zodiac = branchRelation(aZhi, bZhi);
    var dayZhiRel = branchRelation(ZHI[A.pillars[2].zhi], ZHI[B.pillars[2].zhi]);
    var socialRel = branchRelation(ZHI[A.pillars[1].zhi], ZHI[B.pillars[1].zhi]);
    var el = elRelation(A.dayEl, B.dayEl);

    var zodiacScore = zodiac.score * 35;
    var elScore = el.score * 32;
    var dzScore = dayZhiRel.score * 22;
    var fillScore = 0;
    var afill = A.minEl.key, bfill = B.minEl.key;
    var fillNotes = [];
    if (elPctOf(A, bfill) >= 25) { fillScore += 6; fillNotes.push('내 사주에 많은 ' + bfill + ' 기운이 상대의 부족한 기운을 채워 줍니다.'); }
    if (elPctOf(B, afill) >= 25) { fillScore += 6; fillNotes.push('상대 사주에 많은 ' + afill + ' 기운이 내 부족함을 채워 줍니다.'); }

    var totalScore = Math.round(Math.min(100, zodiacScore + elScore + dzScore + fillScore + 4));

    var good = [], care = [];
    if (zodiac.score >= 0.7) good.push(zodiac.desc); else care.push(zodiac.desc);
    if (el.score >= 0.7) good.push(el.desc); else care.push(el.desc);
    if (dayZhiRel.type === 'samhap' || dayZhiRel.type === 'yukhap') good.push('태어난 날의 지지가 ' + dayZhiRel.label + '으로 맞아, 가까이 지낼수록 편안합니다.');
    fillNotes.forEach(function (n) { good.push(n); });
    if (zodiac.type === 'chung' || zodiac.type === 'wonjin' || zodiac.type === 'hyung') care.push(zodiac.desc);
    if (el.type === 'geuk') care.push(el.desc);
    if (dayZhiRel.type === 'chung') care.push('생활 리듬과 취향이 정반대인 부분이 있습니다. 함께 사는 결정은 속도를 늦추세요.');
    if (!care.length) care.push('특별히 부딪힐 지점은 적지만, 익숙해지면 무심해지기 쉽습니다. 표현을 아끼지 마세요.');

    /* ---- 십성 양방향 ---- */
    var tgA = tenGod(A.pillars[2].gan, B.pillars[2].gan);
    var tgB = tenGod(B.pillars[2].gan, A.pillars[2].gan);
    var roleA = TG_ROLE[tgA], roleB = TG_ROLE[tgB];

    /* ---- 오행 보완 ---- */
    var fillAB = Math.min(12, Math.round(elPctOf(B, afill) / 3));
    var fillBA = Math.min(12, Math.round(elPctOf(A, bfill) / 3));
    var elLines = [];
    elLines.push('내 사주는 ' + A.minEl.key + ' 기운이 ' + A.minEl.pct + '%로 가장 적고, ' + A.maxEl.key + ' 기운이 ' + A.maxEl.pct + '%로 가장 많습니다. 상대는 ' + B.minEl.key + ' ' + B.minEl.pct + '% · ' + B.maxEl.key + ' ' + B.maxEl.pct + '%입니다.');
    if (elPctOf(B, afill) >= 20) elLines.push('상대의 ' + afill + ' 기운(' + elPctOf(B, afill) + '%)이 내 부족한 자리를 채워 줍니다. 함께 있으면 ' + EL_EFFECT[afill] + '.');
    if (elPctOf(A, bfill) >= 20) elLines.push('반대로 나는 상대에게 ' + bfill + ' 기운(' + elPctOf(A, bfill) + '%)을 보태 주는 사람입니다. ' + (B.input.name || '상대') + ' 곁에서 ' + EL_EFFECT[bfill] + '.');
    if (elPctOf(B, afill) < 20 && elPctOf(A, bfill) < 20) elLines.push('서로의 부족한 기운이 겹치지 않아, 채워 주는 힘은 약한 편입니다. 대신 생활 습관으로 그 자리를 메우면 됩니다.');

    /* ---- 4대 점수 ---- */
    var ai2 = EL.indexOf(A.dayEl), bi2 = EL.indexOf(B.dayEl);
    var saengAB = mod(ai2 + 1, 5) === bi2, saengBA = mod(bi2 + 1, 5) === ai2;
    var geukAB = mod(ai2 + 2, 5) === bi2, geukBA = mod(bi2 + 2, 5) === ai2;
    var loveScore = clamp100(zodiac.score * 30 + dayZhiRel.score * 45 + el.score * 25);
    var talkScore = clamp100(15 + el.score * 35 + socialRel.score * 25 + (TG_TALK[tgA] + TG_TALK[tgB]) / 2);
    var moneyScore = clamp100(20 + (geukAB || geukBA ? 20 : (ai2 === bi2 ? 10 : 15)) + fillAB + fillBA + socialRel.score * 20);
    var workScore = clamp100(18 + socialRel.score * 35 + el.score * 20 + (saengAB || saengBA ? 15 : 8));
    /* 종합 점수 = 전통 3축 + 4대 영역 평균을 함께 반영 */
    var avg4 = (loveScore + talkScore + moneyScore + workScore) / 4;
    totalScore = Math.round(Math.min(100, totalScore * 0.55 + avg4 * 0.45));

    var LOVE_TIP = {
      high: '끌림이 오래가는 조합입니다. 서로의 자리를 인정하면 관계가 삶의 중심이 됩니다.',
      good: '좋아하는 마음이 생활로 이어지는 사이입니다. 표현을 아끼지 않으면 훨씬 편안해집니다.',
      mid: '끌림과 서운함이 번갈아 오는 사이입니다. 중요한 대화는 감정이 가라앉았을 때 하세요.',
      low: '지금은 끌림보다 이해가 먼저 필요한 사이입니다. 서두르지 말고 천천히 쌓으세요.'
    };
    var TALK_TIP = {
      high: '말이 통하는 게 이 관계의 가장 큰 자산입니다. 고민이 생기면 대화로 바로 풀립니다.',
      good: '대화의 온도가 비슷합니다. 다만 한쪽이 말을 독점하지 않도록 순서를 정해 두세요.',
      mid: '전하는 방식이 다릅니다. 말로 할지, 글로 할지 한 번 맞춰 보세요.',
      low: '같은 말도 다르게 들리는 사이입니다. 요점을 세 문장으로 줄여 말하면 오해가 줄어듭니다.'
    };
    var MONEY_TIP = {
      high: '돈을 보는 관점이 잘 맞습니다. 함께 계획을 세우면 재산이 빨리 늘어납니다.',
      good: '한 사람은 벌고 한 사람은 지키는 구조가 맞습니다. 통장과 역할을 나누세요.',
      mid: '쓰는 속도와 기준이 다릅니다. 큰 지출은 정해진 날에 함께 결정하세요.',
      low: '금전 기준이 서로 달라 부딪히기 쉽습니다. 공동 지출은 금액과 한도를 먼저 정하세요.'
    };
    var WORK_TIP = {
      high: '함께 일하면 시너지가 큽니다. 동업이나 공동 작업을 고려해도 좋습니다.',
      good: '일의 템포가 비슷합니다. 역할만 나누면 오래 함께 일할 수 있습니다.',
      mid: '속도가 다른 편입니다. 마감과 확인 시점을 미리 정해 두세요.',
      low: '작업 방식이 정반대입니다. 동업보다 각자 맡아 결과만 맞추는 쪽이 낫습니다.'
    };
    var scores = [
      { key: 'love', label: '애정·인연운', icon: '💗', score: loveScore,
        lines: ['겉궁합 ' + zodiac.label + ' — ' + zodiac.desc, '속궁합 ' + dayZhiRel.label + ' — ' + dayZhiRel.desc, LOVE_TIP[bandOf(loveScore)]] },
      { key: 'talk', label: '대화·소통 호흡', icon: '💬', score: talkScore,
        lines: ['일간 오행 ' + el.label + ' — ' + el.desc, '월지 관계 ' + socialRel.label + ' — ' + socialRel.desc, TALK_TIP[bandOf(talkScore)]] },
      { key: 'money', label: '금전·재물 합', icon: '💰', score: moneyScore,
        lines: ['일간의 재성 흐름이 ' + (geukAB || geukBA ? '서로의 돈을 키우는 방향으로 놓여 있습니다.' : ai2 === bi2 ? '같은 자리에 있어 기준이 비슷합니다.' : '간섭하지 않는 담백한 자리입니다.'), '오행 보완 — 상대에게서 내 부족한 ' + afill + ' 기운을 ' + elPctOf(B, afill) + '%, 내가 상대의 ' + bfill + ' 기운을 ' + elPctOf(A, bfill) + '% 채워 줍니다. ' + (fillAB + fillBA >= 14 ? '생활에서 빈 곳을 잘 메우는 사이입니다.' : '빈 자리는 생활 습관으로 메워야 합니다.'), MONEY_TIP[bandOf(moneyScore)]] },
      { key: 'work', label: '일·동업 호흡', icon: '🤝', score: workScore,
        lines: ['월지 관계 ' + socialRel.label + ' — ' + socialRel.desc, '일간 오행은 ' + (saengAB || saengBA ? '서로를 살려 주는 상생 관계입니다.' : '서로 간섭하지 않는 관계입니다.'), WORK_TIP[bandOf(workScore)]] }
    ];

    /* ---- 갈등 포인트와 화해법 ---- */
    var conflictPoints = [];
    if (zodiac.type !== 'plain' && zodiac.type !== 'same') conflictPoints.push('첫인상 자리(띠)에서 ' + zodiac.label + ' — ' + zodiac.desc);
    if (dayZhiRel.type !== 'plain' && dayZhiRel.type !== 'same') conflictPoints.push('가까이 지낼 때(일지) ' + dayZhiRel.label + ' — ' + dayZhiRel.desc);
    if (el.type === 'geuk') conflictPoints.push('일간 오행 ' + el.label + ' — ' + el.desc);
    if (tgA === '상관' || tgA === '편관') conflictPoints.push('내가 상대를 볼 때 ' + tgA + ' — ' + roleA.look);
    if (tgB === '상관' || tgB === '편관') conflictPoints.push('상대가 나를 볼 때 ' + tgB + ' — ' + roleB.look);
    if (!conflictPoints.length) conflictPoints.push('크게 부딪히는 자리는 없습니다. 대신 익숙해지면 무심해지는 것이 이 관계의 유일한 위험입니다.');

    var fixes = [];
    var fixTypes = [zodiac.type, dayZhiRel.type, el.type === 'geuk' ? 'geuk' : ''];
    fixTypes.forEach(function (t) {
      if (!t) return;
      var f = FIX_BY_TYPE[t];
      if (f && fixes.indexOf(f) < 0) fixes.push(f);
    });
    if (fixes.length < 2) fixes.push(FIX_BY_TYPE.plain);
    fixes = fixes.slice(0, 3);

    /* ---- 2026 병오년 · 2027 정미년 ---- */
    var years = [
      { year: 2026, label: '2026 병오년', a: yearFlowFor(A, 2026, '2026 병오년'), b: yearFlowFor(B, 2026, '2026 병오년') },
      { year: 2027, label: '2027 정미년', a: yearFlowFor(A, 2027, '2027 정미년'), b: yearFlowFor(B, 2027, '2027 정미년') }
    ];
    years.forEach(function (y) {
      if (y.a.group === y.b.group) {
        y.joint = '두 사람 모두 ' + y.a.group + '의 해라 같은 방향으로 움직입니다. 함께 결정하면 속도가 붙습니다.';
      } else {
        y.joint = '한 사람은 ' + y.a.group + ', 다른 사람은 ' + y.b.group + '의 해입니다. 서로의 속도를 맞추는 것이 이 해의 관건입니다.';
      }
    });

    /* ---- 핵심 조언 3가지 ---- */
    var bestScore = scores.slice().sort(function (x1, x2) { return x2.score - x1.score; })[0];
    var weakScore = scores.slice().sort(function (x1, x2) { return x1.score - x2.score; })[0];
    var BEST_ACT = {
      love: '두 사람만의 시간을 정기적으로 잡으세요. 이 관계는 함께 있는 시간이 곧 연료입니다.',
      talk: '중요한 이야기는 대화로 먼저 꺼내세요. 이 관계는 말이 트일 때 가장 강합니다.',
      money: '돈에 대한 계획을 함께 세우세요. 이 관계는 같이 계산할 때 재산이 늘어납니다.',
      work: '함께 하는 일을 하나 만드세요. 이 관계는 같이 움직일 때 가장 빛납니다.'
    };
    var WEAK_FIX = {
      love: '애정은 표현으로 확인하세요. 마음에 있다고 전해지지 않습니다.',
      talk: '말투를 한 번 더 부드럽게. 같은 내용도 어떻게 말하느냐가 이 관계의 온도를 바꿉니다.',
      money: '큰 지출은 정해진 날 함께 결정하고, 각자 쓸 돈은 따로 두세요.',
      work: '일은 역할을 나눠 맡기세요. 같이 하려다 서로의 방식을 고치려 들면 상처가 남습니다.'
    };
    var advice = [
      BEST_ACT[bestScore.key],
      WEAK_FIX[weakScore.key],
      (elPctOf(B, afill) >= 20 || elPctOf(A, bfill) >= 20)
        ? '서로의 부족한 기운을 채워 주는 사이입니다. 힘들 때 혼자 견디지 말고 상대에게 먼저 말하세요.'
        : '서로의 빈자리가 겹치는 사이입니다. 기대하기보다 각자 채우고, 채운 것을 나누는 쪽이 오래갑니다.'
    ];

    return {
      ok: true, A: A, B: B, score: totalScore,
      zodiac: zodiac, el: el, dayZhi: dayZhiRel, social: socialRel,
      zodiacLabel: ZODIAC_LABEL(aZhi) + ' × ' + ZODIAC_LABEL(bZhi),
      good: good, care: care,
      headline: totalScore >= 85 ? '천생연분, 손발이 척척' : totalScore >= 70 ? '노력하면 오래 가는 인연' : totalScore >= 55 ? '서로 다른 점이 매력인 사이' : '부딪히지만 배울 것이 많은 사이',
      detail: {
        outer: { label: zodiac.label, desc: zodiac.desc, score: Math.round(zodiac.score * 100),
          line: '처음 만났을 때의 인상과 주변에서 보는 모습입니다. ' + zodiac.desc },
        inner: { label: dayZhiRel.label, desc: dayZhiRel.desc, score: Math.round(dayZhiRel.score * 100),
          line: '가까이 지내며 생활 리듬과 동거·결혼의 호흡을 봅니다. ' + dayZhiRel.desc },
        social: { label: socialRel.label, desc: socialRel.desc, score: Math.round(socialRel.score * 100),
          line: '같이 일하거나 함께 움직일 때의 템포입니다. ' + socialRel.desc },
        elements: { aMin: A.minEl.key, bMin: B.minEl.key, fillAB: fillAB, fillBA: fillBA, lines: elLines },
        scores: scores,
        tenGod: {
          aToB: { name: tgA, role: roleA.role, look: roleA.look },
          bToA: { name: tgB, role: roleB.role, look: roleB.look }
        },
        conflict: { points: conflictPoints, fixes: fixes },
        years: years,
        advice: advice
      }
    };
  }

  function ZODIAC_LABEL(z) { return ZODIAC_NAME[z]; }
  var ZODIAC_NAME = {};
  var animals = ['쥐', '소', '호랑이', '토끼', '용', '뱀', '말', '양', '원숭이', '닭', '개', '돼지'];
  ZHI.forEach(function (z, i) { ZODIAC_NAME[z] = animals[i] + '띠'; });

  global.SajuCore = {
    compute: compute,
    compatibility: compatibility,
    branchRelation: branchRelation,
    elRelation: elRelation,
    sunSign: sunSign,
    GAN: GAN, ZHI: ZHI, GAN_KO: GAN_KO, ZHI_KO: ZHI_KO, EL: EL, EL_HANJA: EL_HANJA,
    EL_GAN: EL_GAN, EL_ZHI: EL_ZHI, JANGGAN: JANGGAN, HOUR_RANGE: HOUR_RANGE,
    tenGod: tenGod, mod: mod, yearGanzhiIndex: yearGanzhiIndex,
    ZHI_ANIMAL: ZHI_ANIMAL, PAST: PAST
  };
})(typeof window !== 'undefined' ? window : globalThis);
