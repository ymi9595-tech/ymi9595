/* ============================================================
   나만의 아이디어 창고 — 📅 농사달력 · 🌾 농업사이트·AI 가이드
   자료 1: 영미 님이 보내주신 인쇄물 3장 (안성·중부지방 기준)
           · 과수·특용수 11종 연간 관리 달력
           · 노지 밭 나물 15종 연간 재배·수확 캘린더
           · 주요 작물 재배·비료·농약 종합 시기표 13종
   자료 2: 「농업 관련 필수 사이트 모음과 AI 활용 완전 가이드」
   이 파일은 두 탭의 화면만 그립니다. 기존 아이디어·스크랩 데이터는
   건드리지 않습니다.
   ============================================================ */
(function () {
  'use strict';

  /* ── 작은 도구 ─────────────────────────────────────── */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var KIND = {
    prune:   { c: '#8E74B8', l: '전정' },
    flower:  { c: '#DE8FA6', l: '꽃관리' },
    thin:    { c: '#DE9A54', l: '열매솎기' },
    bag:     { c: '#D9B94C', l: '봉지씌우기' },
    harvest: { c: '#BF5A4E', l: '수확' },
    cut:     { c: '#6B96C2', l: '삽목' },
    spray:   { c: '#84AF7C', l: '약제 살포' },
    sow:     { c: '#A98457', l: '파종·정식' },
    fert:    { c: '#4F8E86', l: '비료' }
  };

  /* "12~2월" · "3~6월" · "4월" · "5~6월(봄)·10~11월(가을)" → [12,1,2] */
  function monthsOf(str) {
    var out = [];
    var parts = String(str).split('·');
    for (var p = 0; p < parts.length; p++) {
      var seg = parts[p].replace(/\([^)]*\)/g, '').replace(/월/g, '').replace(/\s/g, '');
      var two = seg.split('~');
      if (two.length === 2) {
        var a = parseInt(two[0], 10), b = parseInt(two[1], 10);
        if (isNaN(a) || isNaN(b)) continue;
        var m = a, guard = 0;
        while (guard++ < 12) {
          out.push(m);
          if (m === b) break;
          m = m === 12 ? 1 : m + 1;
        }
      } else {
        var one = parseInt(two[0], 10);
        if (!isNaN(one)) out.push(one);
      }
    }
    return out;
  }

  function hasMonth(task, m) {
    if (!task._ms) task._ms = monthsOf(task.m);
    for (var i = 0; i < task._ms.length; i++) if (task._ms[i] === m) return true;
    return false;
  }

  function bar(kind) { return KIND[kind] ? KIND[kind].c : '#C0B4A4'; }

  var NOW_MONTH = (new Date()).getMonth() + 1;

  /* ══════════════════════════════════════════════════════
     1. 과수·특용수 11종
     ══════════════════════════════════════════════════════ */
  var FRUIT = [
    { n: '복숭아', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '약제 살포', k: 'spray', m: '3~9월' },
      { t: '꽃따기', k: 'flower', m: '4월' },
      { t: '열매솎기', k: 'thin', m: '5월' },
      { t: '봉지씌우기', k: 'bag', m: '5~6월' },
      { t: '삽목', k: 'cut', m: '6~7월' },
      { t: '수확', k: 'harvest', m: '7~9월' }],
      pests: '세균구멍병, 탄저병, 복숭아순나방, 진딧물 등',
      tip: '봉지는 병해충 피해와 약제 오염을 줄이는 데 효과적 (품종에 따라 생략 가능)' },

    { n: '체리', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '약제 살포', k: 'spray', m: '3~6월' },
      { t: '꽃관리', k: 'flower', m: '4월' },
      { t: '열매솎기', k: 'thin', m: '5월' },
      { t: '수확', k: 'harvest', m: '5~6월' },
      { t: '삽목', k: 'cut', m: '6~7월' }],
      pests: '잿빛곰팡이병, 세균병, 응애, 진딧물 등',
      tip: '비가림 재배를 하면 열과가 줄고, 수분수 품종을 함께 심어야 결실이 좋다' },

    { n: '사과대추', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '약제 살포', k: 'spray', m: '4~9월' },
      { t: '꽃관리', k: 'flower', m: '5~6월' },
      { t: '열매솎기', k: 'thin', m: '6~7월' },
      { t: '삽목', k: 'cut', m: '6~7월' },
      { t: '수확', k: 'harvest', m: '9~10월' }],
      pests: '탄저병, 흰가루병, 진딧물, 응애 등',
      tip: '수분수 품종을 함께 심고, 과다 착과하면 품질이 떨어진다' },

    { n: '단감나무', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '삽목', k: 'cut', m: '3~4월' },
      { t: '약제 살포', k: 'spray', m: '4~9월' },
      { t: '꽃봉오리 솎기', k: 'flower', m: '5월' },
      { t: '열매솎기', k: 'thin', m: '6~7월' },
      { t: '봉지씌우기', k: 'bag', m: '6~7월' },
      { t: '수확', k: 'harvest', m: '10~11월' }],
      pests: '탄저병, 둥근무늬낙엽병, 감나무응애, 깍지벌레 등',
      tip: '봉지는 품종에 따라 실시 (떫은감은 생략하는 경우가 많다)' },

    { n: '블루베리', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '약제 살포', k: 'spray', m: '3~8월' },
      { t: '수확', k: 'harvest', m: '6~8월' },
      { t: '삽목(녹지삽)', k: 'cut', m: '6~7월' }],
      pests: '잿빛곰팡이병, 탄저병, 응애, 진딧물 등',
      tip: '산성토양(pH 4.5~5.5)을 유지하고, 여러 품종을 함께 심어 수분을 돕는다 (삽목은 휴면지삽 12~2월도 가능)' },

    { n: '사과나무', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '삽목', k: 'cut', m: '3~4월' },
      { t: '약제 살포', k: 'spray', m: '4~9월' },
      { t: '꽃속기', k: 'flower', m: '4~5월' },
      { t: '봉지씌우기', k: 'bag', m: '5~6월' },
      { t: '열매솎기', k: 'thin', m: '6월' },
      { t: '수확', k: 'harvest', m: '9~11월' }],
      pests: '탄저병, 갈반병, 점무늬병, 사과혹진딧물, 응애 등',
      tip: '봉지는 품종에 따라 실시 (유기재배는 생략 가능)' },

    { n: '매실나무', sub: '과실', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '삽목', k: 'cut', m: '2~3월' },
      { t: '꽃관리', k: 'flower', m: '3~4월' },
      { t: '약제 살포', k: 'spray', m: '4~9월' },
      { t: '수확', k: 'harvest', m: '6~7월' }],
      pests: '세균구멍병, 잿빛곰팡이병, 복숭아순나방, 진딧물 등',
      tip: '수확 시기는 용도(청, 장아찌 등)에 따라 달라진다' },

    { n: '뽕나무', sub: '오디/잎', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '삽목', k: 'cut', m: '3~4월' },
      { t: '약제 살포', k: 'spray', m: '4~7월' },
      { t: '오디 수확', k: 'harvest', m: '5~6월' },
      { t: '잎 수확', k: 'harvest', m: '6~7월' }],
      pests: '잎마름병, 녹병, 진딧물, 깍지벌레 등',
      tip: '잎(뽕잎)을 수확한 뒤에는 가벼운 전정으로 새순을 유도한다' },

    { n: '두릅', sub: '새순', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '약제 살포', k: 'spray', m: '3~5월' },
      { t: '삽목', k: 'cut', m: '3~4월' },
      { t: '새순 수확', k: 'harvest', m: '4~5월' }],
      pests: '잿빛곰팡이병, 점무늬병, 진딧물 등',
      tip: '수확 후 강한 전정은 피하고 새순 회복을 살핀다' },

    { n: '오가피나무', sub: '잎/열매/뿌리', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '삽목', k: 'cut', m: '3~4월' },
      { t: '잎·순 수확', k: 'harvest', m: '4~6월' },
      { t: '약제 살포', k: 'spray', m: '4~9월' },
      { t: '열매 수확', k: 'harvest', m: '8~10월' }],
      pests: '탄저병, 흰가루병, 진딧물, 응애 등',
      tip: '이용 부위(잎·순, 열매, 뿌리)에 따라 수확 시기가 다르다' },

    { n: '화살나무', sub: '어린순/관상', tasks: [
      { t: '전정', k: 'prune', m: '12~2월' },
      { t: '약제 살포', k: 'spray', m: '3~6월' },
      { t: '어린순 수확', k: 'harvest', m: '4~5월' },
      { t: '삽목', k: 'cut', m: '6~7월' }],
      pests: '탄저병, 흰가루병, 진딧물 등',
      tip: '어린순은 데쳐서 나물로 이용하고, 관상용은 생육 형태에 맞게 관리한다' }
  ];

  var FRUIT_STEPS = [
    { c: '#8E74B8', t: '전정(가지치기)', li: ['시기: 대부분 12~2월 (휴면기)', '병든가지, 교차가지, 안쪽가지 제거', '나무 종류에 따라 전정 방법이 다름'] },
    { c: '#DE8FA6', t: '꽃따기 · 꽃솎기', li: ['시기: 개화기~개화 직후', '불필요한 꽃을 일부 제거', '착과량 조절, 과실 품질 향상'] },
    { c: '#DE9A54', t: '열매솎기', li: ['시기: 5~7월 (작물별 상이)', '너무 많은 열매를 솎아', '크고 품질 좋은 과실 생산'] },
    { c: '#D9B94C', t: '봉지씌우기', li: ['시기: 대체로 5~6월', '병해충 피해, 약제 오염, 햇빛 피해 감소', '품종에 따라 생략 가능'] },
    { c: '#6B96C2', t: '삽목(번식)', li: ['시기: 수종별로 다름 (대체로 2~4월 또는 6~7월)', '건강한 가지를 10~15cm로 잘라 잎 정리', '흙에 꽂아 심고 충분히 관수, 발근까지 습도 유지'] },
    { c: '#BF5A4E', t: '수확(채취)', li: ['작물별 적정 시기에 수확', '너무 이르거나 늦으면 품질 저하', '수확 후 저장·가공 방법 확인'] }
  ];

  var SPRAY_WARN = [
    '농약은 <b>작물별·병해충별로 등록 여부</b>를 반드시 확인하고 사용해야 합니다.',
    '라벨의 <b>희석배수, 살포 횟수, 수확 전 안전사용기준</b>을 준수해야 합니다.',
    '개화기에는 <b>벌 보호</b> 및 주변 작물 비산에 주의해야 합니다.',
    '병해충 발생을 확인한 뒤 <b>필요한 경우에만</b> 방제해야 합니다.',
    '공식 정보: 농약안전정보시스템 <a href="https://psis.rda.go.kr" target="_blank" rel="noopener noreferrer">psis.rda.go.kr</a>'
  ];

  /* ══════════════════════════════════════════════════════
     2. 노지 밭 나물 15종
     ══════════════════════════════════════════════════════ */
  var NAMUL = [
    { n: '삼잎국화', zone: 'A', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '4~8월' }],
      tip: '잎이 넓어 잡초 억제 효과가 크고, 수시로 수확하며 순지르기(가을 파종도 가능)',
      eat: '데쳐서 무침, 국, 장아찌' },

    { n: '섬쑥부쟁이(부지깽이)', zone: 'A', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '4~6월' }],
      tip: '생명력이 강하고, 봄철 순을 뽑아 주면 곁가지가 풍성해짐 (가을 파종도 가능)',
      eat: '데쳐서 무침, 볶음' },

    { n: '곤드레', zone: 'A', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '4~6월' }],
      tip: '배수가 양호해야 하고, 한여름 고온에 주의 (가을 파종도 가능)',
      eat: '데쳐서 무침, 곤드레밥' },

    { n: '눈개승마', zone: 'A', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '4~5월' }],
      tip: '초기 성장이 느리므로 제초를 철저히 (가을 파종도 가능)',
      eat: '숙회, 나물, 장아찌 (삼겹살과 궁합)' },

    { n: '미역취', zone: 'B', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '5~7월' }],
      tip: '적응력이 강하지만 초기 잡초 관리가 중요 (가을 파종도 가능)',
      eat: '나물무침, 국' },

    { n: '취나물(참취)', zone: 'B', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '4~6월' }],
      tip: '초기 제초가 필수 (가을 파종도 가능)',
      eat: '데쳐서 들기름·들깨 무침' },

    { n: '참나물', zone: 'B', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~4월' }, { t: '수확', k: 'harvest', m: '4~6월' }],
      tip: '반그늘을 선호하고 강한 직사광선을 피함 (가을 파종도 가능)',
      eat: '생채, 무침, 국' },

    { n: '방풍나물(식방풍)', zone: 'C', life: '다년생', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~5월' }, { t: '수확', k: 'harvest', m: '4~10월' }],
      tip: '배수가 잘 되는 사질양토, 과습 주의 (가을 파종도 가능)',
      eat: '생채, 초고추장무침, 장아찌, 부침' },

    { n: '우슬(쇠무릎)', zone: 'C', life: '다년생', tasks: [
      { t: '파종', k: 'sow', m: '3~4월' },
      { t: '어린잎 수확', k: 'harvest', m: '5~6월' },
      { t: '뿌리 수확', k: 'harvest', m: '9~10월' }],
      tip: '직근성으로 뿌리가 깊게 뻗고, 뿌리는 약용으로 쓴다',
      eat: '어린잎 나물, 뿌리 약용' },

    { n: '신선초(명일엽)', zone: 'C', life: '다년생 · 내한성 약함', tasks: [
      { t: '파종·정식', k: 'sow', m: '3~5월' }, { t: '수확', k: 'harvest', m: '4~10월' }],
      tip: '생명력은 강하지만 겨울 동해 방지(짚·부직포)가 필요',
      eat: '데쳐서 무침, 튀김, 장아찌' },

    { n: '달래', zone: 'D', life: '다년생', tasks: [
      { t: '수확', k: 'harvest', m: '3~4월' }, { t: '종구 식재', k: 'sow', m: '9~10월' }],
      tip: '가을에 알뿌리로 심되 너무 깊지 않게',
      eat: '달래간장, 무침, 된장찌개' },

    { n: '참비름나물', zone: 'D', life: '한해살이', tasks: [
      { t: '파종', k: 'sow', m: '4~6월' }, { t: '수확', k: 'harvest', m: '5~10월' }],
      tip: '더위에 강하고, 씨가 떨어져 자연 번식',
      eat: '데쳐서 무침, 국, 볶음' },

    { n: '냉이', zone: 'D', life: '두해살이', tasks: [
      { t: '수확', k: 'harvest', m: '2~5월' }, { t: '파종', k: 'sow', m: '9~10월' }],
      tip: '가을에 파종해 겨울을 나고 이른 봄에 수확',
      eat: '나물무침, 된장국, 냉이밥' },

    { n: '월동춘채', zone: 'D', life: '한~두해살이', tasks: [
      { t: '수확', k: 'harvest', m: '12~3월' }, { t: '가을 파종', k: 'sow', m: '9~11월' }],
      tip: '혹한기에는 비닐 터널로 보온',
      eat: '겉절이, 무침, 국' },

    { n: '누리대(누룩치)', zone: 'D', life: '다년생', tasks: [
      { t: '수확', k: 'harvest', m: '4~5월' }],
      tip: '발아율이 낮아 서늘하고 습한 곳에서 소량 시도',
      eat: '데쳐서 무침' }
  ];

  var NAMUL_ZONES = [
    { z: 'A', h: '핵심 다년생', d: '잎이 넓어 잡초 억제를 노리는 자리', li: ['삼잎국화', '섬쑥부쟁이', '곤드레', '눈개승마'], c: '#A98457' },
    { z: 'B', h: '보혈·항균 산나물', d: '반그늘~해가 든 자리', li: ['미역취', '취나물(참취)', '참나물'], c: '#84AF7C' },
    { z: 'C', h: '햇볕 아래 잎채소류', d: '배수 좋은 사질양토', li: ['방풍나물(식방풍)', '우슬(쇠무릎)', '신선초(명일엽)'], c: '#6B96C2' },
    { z: 'D', h: '계절을 넘나드는 조기·별미 채소', d: '겨울~이른 봄 수확을 맡는 자리', li: ['달래', '참비름나물', '냉이', '월동춘채', '누리대(누룩치)'], c: '#BF5A4E' }
  ];

  var NAMUL_MONTHS = [
    { t: '1~2월 (겨울)', li: ['월동춘채(터널 시 잎 수확)', '보온 상태 점검', '다년생 나물 월동 관리', '이른 봄 계획 수립'] },
    { t: '3~4월 (이른 봄)', li: ['달래 종구 식재', '대부분 나물 파종·정식 (삼잎국화·섬쑥부쟁이·곤드레·눈개승마·미역취·취나물·참나물·방풍나물·우슬·신선초·누리대)', '냉이·월동춘채 수확 시작', '초기 잡초·제초 관리'] },
    { t: '5~6월 (봄~초여름)', li: ['참비름 파종', '다년생 나물 분곁 수확', '배수 및 통풍 점검', '삼잎국화 순지르기'] },
    { t: '7~8월 (한여름)', li: ['참비름 꽃봉 성장·수확', '삼잎국화·방풍나물·신선초 수확', '고온다습 시 무름병 주의'] },
    { t: '9~10월 (가을)', li: ['월동춘채·냉이·달래 파종', '다년생 나물 가을 파종 (섬쑥부쟁이·곤드레·취나물)', '방풍나물·신선초 가을 수확'] },
    { t: '11~12월 (겨울 준비)', li: ['월동 준비', '다년생 뿌리 관리', '월동춘채 터널 보온 유지', '겨울 휴식기'] }
  ];

  var NAMUL_TIPS = [
    '봄(3~6월)이 가장 풍성한 시기 — 대부분 나물의 새순이 올라옵니다.',
    '가을(9~10월)에 월동춘채·냉이·달래를 심으면 겨울과 이른 봄에도 수확이 이어집니다.',
    '한여름(7~8월)은 참비름·방풍나물·신선초가 중심 — 고온다습한 날은 무름병을 살핍니다.'
  ];

  /* ══════════════════════════════════════════════════════
     3. 주요 밭작물 13종
     ══════════════════════════════════════════════════════ */
  var FIELD = [
    { n: '고추', pick: 1, sow: '4~5월 (정식)', sowT: '정식', har: '7~10월',
      f: [['재배기간', '70~85일 (육묘 기간 별도)'], ['적온', '20~30℃'],
          ['비료', '정식 2주 후, 1~2개월 간격 — 퇴비·복합비료(질소·인산·칼륨)'],
          ['병해충', '진딧물, 총채벌레, 탄저병, 역병'],
          ['농약(예시)', '살충제(아바멕틴 등)·살균제(안코제브 등) — 발생 시, 장마 전후'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 2~3년)'],
          ['심기 전', '연작 피하기, 배수 좋은 토양'],
          ['수확 주의', '너무 늦으면 매운맛이 줄고 병해가 늘어남']] },

    { n: '김장배추', pick: 1, sow: '7~8월 파종 · 8~9월 정식', sowT: '파종', har: '10~11월',
      f: [['재배기간', '70~85일'], ['적온', '15~22℃'],
          ['비료', '정식 2~3주 후 2~3회 — 퇴비·복합비료(질소·인산·칼륨)'],
          ['병해충', '배추좀나방, 진딧물, 무름병, 노균병'],
          ['농약(예시)', '살충제(BT제·에마멕틴벤조에이트)·살균제(메탈락실 등) — 어린잎 피해 시, 장마철'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 3~4년)'],
          ['심기 전', '석회로 토양 산도 조절(pH 6.0~6.5)'],
          ['수확 주의', '서리 전에 수확, 늦으면 결구 불량']] },

    { n: '들깨(종실용)', pick: 1, sow: '4~5월', sowT: '파종', har: '9~10월',
      f: [['재배기간', '120~150일'], ['적온', '20~30℃'],
          ['비료', '파종 2~3주 후, 개화 전후 — 퇴비·복합비료·칼륨비료'],
          ['병해충', '진딧물, 잎벌레, 녹병, 잎마름병'],
          ['농약(예시)', '살충제(아바멕틴 등)·살균제(트리플루미졸 등) — 해충 발생 시, 잎 병징 시'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 2~3년)'],
          ['심기 전', '배수 좋은 토양, 햇빛 충분히'],
          ['수확 주의', '비 올 때 수확을 피하고 완전히 건조 후 탈곡']] },

    { n: '참깨', pick: 1, sow: '4~5월', sowT: '파종', har: '9~10월',
      f: [['재배기간', '90~120일'], ['적온', '20~30℃'],
          ['비료', '파종 2~3주 후, 개화기 — 퇴비·복합비료·칼륨비료'],
          ['병해충', '잎마름병, 역병, 진딧물, 잎벌레'],
          ['농약(예시)', '살충제(아세타미프리드 등)·살균제(메탈락실 등) — 병해충 발생 시'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 2~3년)'],
          ['심기 전', '고온다습을 피하고 배수 관리'],
          ['수확 주의', '꼬투리가 벌어지기 전 수확, 건조 후 탈곡']] },

    { n: '콩·서리태', pick: 1, sow: '5~6월', sowT: '파종', har: '9~10월',
      f: [['재배기간', '100~120일'], ['적온', '20~30℃'],
          ['비료', '파종 3주 후, 개화기~결실기 — 퇴비·복합비료·칼륨비료·석회'],
          ['병해충', '노린재, 진딧물, 탄저병, 잎마름병'],
          ['농약(예시)', '살충제(비펜트린 등)·살균제(만코제브 등) — 생육기, 꼬투리 형성기'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 2~3년)'],
          ['심기 전', '배수 좋은 토양, 연작 주의'],
          ['수확 주의', '비 오기 전 수확, 완전히 말린 후 저장']] },

    { n: '고구마', pick: 1, sow: '3~4월 모종 · 5~6월 정식', sowT: '모종·정식', har: '9~10월',
      f: [['재배기간', '120~150일'], ['적온', '20~30℃'],
          ['비료', '정식 3~4주 후 1~2회 — 퇴비·복합비료·칼륨비료'],
          ['병해충', '덧날개붉나방, 고구마뿌리혹썩음병'],
          ['농약(예시)', '살충제(BT제 등)·살균제(프로클로라즈 등) — 잎 피해 발생 시'],
          ['씨앗', '실온 건조 보관(1~2년)'],
          ['심기 전', '너무 비옥한 토양은 덩굴만 자람'],
          ['수확 주의', '비 오기 전 수확, 상처 없이 캐기']] },

    { n: '감자', pick: 1, sow: '2~3월 (씨감자)', sowT: '씨감자', har: '5~6월',
      f: [['재배기간', '90~110일'], ['적온', '15~20℃'],
          ['비료', '싹난 후, 꽃 필 때 1~2회 — 퇴비·복합비료·칼륨비료'],
          ['병해충', '감자역병, 진딧물, 나방류 해충'],
          ['농약(예시)', '살균제(메탈락실 등)·살충제 — 싹난 직후, 병 발생 시'],
          ['씨앗', '건조·통풍 보관(실온, 1~2년)'],
          ['심기 전', '씨감자 소독, 북주기, 배수 관리'],
          ['수확 주의', '비 오기 전 수확, 완전히 말려 저장']] },

    { n: '무', sow: '8~9월 (가을무)', sowT: '파종', har: '10~11월',
      f: [['재배기간', '60~70일'], ['적온', '15~20℃'],
          ['비료', '정식 2~3주 후 2~3회 — 복합비료·요소·칼륨비료'],
          ['병해충', '버특잎벌레, 배추좀나방, 무름병, 노균병'],
          ['농약(예시)', '살충제(BT제 등)·살균제(안코제브 등) — 싹난 직후, 병 발생 시'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 3~5년)'],
          ['심기 전', '토양 산도 조절, 배수 좋은 토양'],
          ['수확 주의', '너무 늦으면 열근·바람들이, 적기 수확']] },

    { n: '옥수수', sow: '4~5월', sowT: '파종', har: '7~8월',
      f: [['재배기간', '70~90일'], ['적온', '20~30℃'],
          ['비료', '파종 3주 후, 수엽 나올 때 — 퇴비·복합비료·질소·칼륨'],
          ['병해충', '조명나방, 진딧물, 깨씨무늬병'],
          ['농약(예시)', '살충제(스피노사드 등)·살균제(안코제브 등) — 해충 발생 시, 병 발생 시'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 3~5년)'],
          ['심기 전', '서리 피해 주의, 배수 좋은 토양'],
          ['수확 주의', '수엽이 갈색으로 변하면 적기 수확, 늦으면 맛 저하']] },

    { n: '쪽파', sow: '3~4월(봄) 또는 8~9월(가을)', sowT: '파종', har: '5~6월(봄) 또는 10~11월(가을)',
      f: [['재배기간', '50~70일'], ['적온', '15~25℃'],
          ['비료', '정식 2~3주 후 1~2회 — 퇴비·복합비료·질소비료'],
          ['병해충', '총채벌레, 파굴파리'],
          ['농약(예시)', '살충제(스피노사드 등) — 해충 발생 시'],
          ['씨앗', '건조·밀봉 냉장(4~5℃)'],
          ['심기 전', '배수 좋은 토양'],
          ['수확 주의', '잎이 누렇게 되면 적기 수확']] },

    { n: '마늘', sow: '9~10월 (가을 파종)', sowT: '파종', har: '5~6월',
      f: [['재배기간', '220~250일'], ['적온', '10~20℃'],
          ['비료', '정식 3~4주 후 2~3회(겨울 전·이른 봄·구비대기) — 퇴비·복합비료·질소·칼륨'],
          ['병해충', '뿌리응애, 고자리파리, 잎마름병, 녹병'],
          ['농약(예시)', '살충제(토양살충제 등)·살균제(안코제브 등) — 초기 생육기, 병 발생 시'],
          ['씨앗', '건조·통풍 보관(실온, 1~2년)'],
          ['심기 전', '심을 때 싹이 난 것은 피하기, 배수 좋은 토양'],
          ['수확 주의', '잎이 70~80% 말랐을 때 수확, 비 오기 전 수확']] },

    { n: '양파', sow: '9~10월 (육묘)', sowT: '육묘', har: '5~6월',
      f: [['재배기간', '180~220일'], ['적온', '10~20℃'],
          ['비료', '정식 3주 후 2~3회 — 퇴비·복합비료·칼륨비료'],
          ['병해충', '총채벌레, 고자리파리, 노균병, 잎마름병'],
          ['농약(예시)', '살충제(스피노사드 등)·살균제(메탈락실 등) — 해충 발생 시, 병 발생 시'],
          ['씨앗', '건조·통풍 보관(실온, 1~2년)'],
          ['심기 전', '건강한 모종 선택, 배수 좋은 토양'],
          ['수확 주의', '잎이 쓰러지면 수확, 비 오기 전 수확 후 건조']] },

    { n: '갓', sow: '3~4월(봄) 또는 8~9월(가을)', sowT: '파종', har: '5~6월(봄) 또는 10~11월(가을)',
      f: [['재배기간', '50~70일'], ['적온', '15~20℃'],
          ['비료', '정식 2~3주 후 1~2회 — 퇴비·복합비료·질소비료'],
          ['병해충', '버특잎벌레, 배추좀나방, 노균병'],
          ['농약(예시)', '살충제(BT제 등)·살균제(안코제브 등) — 싹난 직후, 병 발생 시'],
          ['씨앗', '건조·밀봉 냉장(4~5℃, 2~3년)'],
          ['심기 전', '씨앗을 얇게 뿌리고 건조 상태로 보관'],
          ['수확 주의', '잎이 너무 크면 질겨지므로 적기 수확']] }
  ];

  var FERT = [
    { n: '퇴비', d: '토양 개량, 유기물 공급 — 파종·정식 전' },
    { n: '질소비료(요소)', d: '잎과 줄기 생육 촉진 — 생육 초·중기' },
    { n: '인산비료', d: '뿌리 발달, 꽃·열매 형성 — 정식 후' },
    { n: '칼륨비료', d: '병해 저항성, 품질 향상 — 결실기' },
    { n: '복합비료(N-P-K)', d: '균형 잡힌 영양 공급 — 생육 전반' }
  ];
  var PESTICIDE = [
    { n: '살충제', d: '진딧물·나방·총채벌레 등 해충 방제 (아바멕틴, 스피노사드, 인독사카브 등)' },
    { n: '살균제', d: '탄저병·노균병·역병 등 병 방제 (안코제브, 메탈락실, 트리플루미졸 등)' },
    { n: '토양살충제', d: '뿌리응애·고자리파리 등 토양 해충 방제 (입제, 토양관주)' },
    { n: 'BT제(생물농약)', d: '나방 애벌레 등 전 반병 방제 (인체·환경에 비교적 안전)' }
  ];
  var BEFORE_PLANT = [
    '배수가 잘 되는 토양 준비 (물 빠짐이 좋지 않으면 뿌리 썩음)',
    '토양 산도 확인 (대부분 pH 6.0~6.5가 적정)',
    '연작 피해를 피하고 작물별 적정 간격 유지',
    '씨앗은 신선한 것을 쓰고 발아율 확인',
    '병해충이 있었던 밭은 토양 소독 또는 작물 변경 고려'
  ];
  var SEED_KEEP = [
    '완전히 건조시킨 후 밀봉 보관',
    '서늘하고 어두운 곳 (4~5℃ 냉장 보관 권장)',
    '습기를 피하고 직사광선 차단',
    '작물별 보관 가능 기간: 보통 2~5년',
    '발아율이 떨어지면 새 씨앗 사용'
  ];
  var PEST_WARN = [
    '작물과 병해충에 등록된 약제만 사용',
    '사용 시기·희석배수·살포 횟수 준수',
    '수확 전 안전사용기준(살포 마지막 시기) 확인',
    '보호장비(마스크, 장갑, 긴옷) 착용',
    '바람이 강할 때는 살포하지 않기'
  ];
  var HARVEST_WARN = [
    '작물별 적기 수확을 지켜 품질과 저장성 확보',
    '너무 늦게 수확하면 맛과 품질이 떨어지고 병해 증가',
    '수확 전 농약 안전사용기준 준수',
    '수확 후 충분히 건조하여 장기 보관',
    '상처 없이 수확하여 저장 중 부패 방지'
  ];

  /* ══════════════════════════════════════════════════════
     화면 그리기 — 농사달력
     ══════════════════════════════════════════════════════ */
  var fcState = { group: 'all', month: NOW_MONTH, built: false };

  function stripHTML(tasks) {
    var h = '';
    for (var m = 1; m <= 12; m++) {
      var bars = '';
      for (var i = 0; i < tasks.length; i++) {
        if (hasMonth(tasks[i], m)) bars += '<span class="b" style="background:' + bar(tasks[i].k) + '"></span>';
      }
      h += '<div class="fc-cell' + (m === fcState.month ? ' hl' : '') + '" data-m="' + m + '">' +
             '<span class="mn">' + m + '</span>' + bars + '</div>';
    }
    return '<div class="fc-strip" role="img" aria-label="1월부터 12월까지 작업 시기">' + h + '</div>';
  }

  function tasksHTML(tasks) {
    var h = '';
    for (var i = 0; i < tasks.length; i++) {
      var t = tasks[i];
      var hit = fcState.month && hasMonth(t, fcState.month);
      h += '<li' + (hit ? ' class="hit"' : '') + '><i style="background:' + bar(t.k) + '"></i>' +
           esc(t.t) + ' <b>' + esc(t.m) + '</b></li>';
    }
    return '<ul class="fc-tasks">' + h + '</ul>';
  }

  function monthState(tasks) {
    if (!fcState.month) return '';
    for (var i = 0; i < tasks.length; i++) if (hasMonth(tasks[i], fcState.month)) return 'on';
    return 'off';
  }

  function fruitCard(c) {
    var st = monthState(c.tasks);
    return '<article class="fc-card ' + st + '">' +
      '<div class="fc-card-head"><h4>' + esc(c.n) + '</h4>' +
        '<span class="fc-badge">' + esc(c.sub) + '</span>' +
        '<span class="fc-state' + (st === 'on' ? ' now' : '') + '">' +
          (fcState.month ? (st === 'on' ? fcState.month + '월 작업 있음' : fcState.month + '월 작업 없음') : '') +
        '</span></div>' +
      stripHTML(c.tasks) + tasksHTML(c.tasks) +
      '<dl class="fc-meta">' +
        '<div><dt>병해충</dt><dd>' + esc(c.pests) + '</dd></div>' +
        '<div><dt>포인트</dt><dd class="tip">' + esc(c.tip) + '</dd></div>' +
      '</dl></article>';
  }

  function namulCard(c) {
    var st = monthState(c.tasks);
    return '<article class="fc-card ' + st + '">' +
      '<div class="fc-card-head"><h4>' + esc(c.n) + '</h4>' +
        '<span class="fc-badge">' + esc(c.zone) + '구역 · ' + esc(c.life) + '</span>' +
        '<span class="fc-state' + (st === 'on' ? ' now' : '') + '">' +
          (fcState.month ? (st === 'on' ? fcState.month + '월 작업 있음' : fcState.month + '월 작업 없음') : '') +
        '</span></div>' +
      stripHTML(c.tasks) + tasksHTML(c.tasks) +
      '<dl class="fc-meta">' +
        '<div><dt>포인트</dt><dd>' + esc(c.tip) + '</dd></div>' +
        '<div><dt>먹는 법</dt><dd class="tip">' + esc(c.eat) + '</dd></div>' +
      '</dl></article>';
  }

  function fieldCard(c) {
    var tasks = [
      { t: c.sowT, k: 'sow', m: c.sow },
      { t: '수확', k: 'harvest', m: c.har }
    ];
    var st = monthState(tasks);
    var facts = '';
    for (var i = 0; i < c.f.length; i++) {
      facts += '<div><dt>' + esc(c.f[i][0]) + '</dt><dd>' + esc(c.f[i][1]) + '</dd></div>';
    }
    return '<article class="fc-card ' + st + '">' +
      '<div class="fc-card-head"><h4>' + esc(c.n) + '</h4>' +
        (c.pick ? '<span class="fc-badge pick">체크한 작물</span>' : '') +
        '<span class="fc-state' + (st === 'on' ? ' now' : '') + '">' +
          (fcState.month ? (st === 'on' ? fcState.month + '월 작업 있음' : fcState.month + '월 작업 없음') : '') +
        '</span></div>' +
      stripHTML(tasks) + tasksHTML(tasks) +
      '<dl class="fc-meta">' +
        '<div><dt>파종</dt><dd>' + esc(c.sow) + '</dd></div>' +
        '<div><dt>수확</dt><dd>' + esc(c.har) + '</dd></div>' +
      '</dl>' +
      '<dl class="fc-facts">' + facts + '</dl>' +
      '</article>';
  }

  function sumPanel() {
    if (!fcState.month) return '';
    var groups = [
      { key: 'fruit', label: '🍑 과수·특용수', list: FRUIT },
      { key: 'namul', label: '🌿 노지 나물', list: NAMUL },
      { key: 'field', label: '🥬 밭작물', list: FIELD }
    ];
    var html = '';
    var total = 0;
    for (var g = 0; g < groups.length; g++) {
      if (fcState.group !== 'all' && fcState.group !== groups[g].key) continue;
      var items = '';
      var cnt = 0;
      for (var i = 0; i < groups[g].list.length; i++) {
        var c = groups[g].list[i];
        var ts = [];
        if (groups[g].key === 'field') {
          if (monthsOf(c.sow).indexOf(fcState.month) >= 0) ts.push(c.sowT);
          if (monthsOf(c.har).indexOf(fcState.month) >= 0) ts.push('수확');
        } else {
          for (var j = 0; j < c.tasks.length; j++) {
            if (hasMonth(c.tasks[j], fcState.month)) ts.push(c.tasks[j].t);
          }
        }
        if (!ts.length) continue;
        cnt++;
        items += '<span class="fc-sum-item"><b>' + esc(c.n) + '</b> · ' + esc(ts.join(' / ')) + '</span>';
      }
      total += cnt;
      if (!cnt) continue;
      html += '<div class="fc-sum-group"><div class="fc-sum-gt">' + groups[g].label +
              ' <span class="cnt">' + cnt + '종</span></div>' +
              '<div class="fc-sum-items">' + items + '</div></div>';
    }
    if (!html) {
      html = '<div class="fc-sum-empty">' + fcState.month + '월에 정해 둔 작업이 없습니다. 다른 달을 눌러 보세요.</div>';
    }
    return '<section class="fc-sum" aria-live="polite"><div class="fc-sum-head">' +
      '<h3>📌 ' + fcState.month + '월에 할 일</h3>' +
      '<span class="sub">' + total + '가지 작물 · ' +
      (fcState.group === 'all' ? '과수·나물·밭작물 전체' :
        (fcState.group === 'fruit' ? '과수·특용수' : fcState.group === 'namul' ? '노지 나물' : '밭작물')) +
      ' 기준</span></div>' + html + '</section>';
  }

  function secVisible(key) {
    return fcState.group === 'all' || fcState.group === key;
  }

  function paintFarmcal() {
    var host = document.getElementById('fcBody');
    if (!host) return;
    var h = '';

    h += sumPanel();

    if (secVisible('fruit')) {
      h += '<section class="fc-sec" id="fcFruit"><div class="fc-sec-head">' +
        '<h3>🍑 과수·특용수 11종</h3><span class="cnt">노지재배</span></div>' +
        '<p class="fc-sec-note">노지재배 기준입니다. 전정·꽃관리·열매솎기·봉지·수확·삽목 시기를 한눈에 보고, ' +
        '약제는 반드시 등록 약제만 사용하세요.</p><div class="fc-cards">';
      for (var i = 0; i < FRUIT.length; i++) h += fruitCard(FRUIT[i]);
      h += '</div></section>';

      h += '<div class="fc-box"><h4>🔧 관리 6단계</h4><div class="fc-steps">';
      for (var s = 0; s < FRUIT_STEPS.length; s++) {
        var st = FRUIT_STEPS[s];
        h += '<div class="fc-step"><h5><span class="num" style="background:' + st.c + '">' + (s + 1) + '</span>' +
             esc(st.t) + '</h5><ul>';
        for (var k = 0; k < st.li.length; k++) h += '<li>' + esc(st.li[k]) + '</li>';
        h += '</ul></div>';
      }
      h += '</div></div>';

      h += '<div class="fc-warn"><h4>⚠️ 약제 살포 시 주의사항</h4><ul>';
      for (var w = 0; w < SPRAY_WARN.length; w++) h += '<li>' + SPRAY_WARN[w] + '</li>';
      h += '</ul></div>';
    }

    if (secVisible('namul')) {
      h += '<section class="fc-sec" id="fcNamul"><div class="fc-sec-head">' +
        '<h3>🌿 노지 밭 나물 15종</h3><span class="cnt">A~D구역</span></div>' +
        '<p class="fc-sec-note">인쇄물 제목은 14종으로 되어 있지만 실제 표에는 15줄(누리대 포함)이 실려 있어 ' +
        '보내주신 내용 그대로 15종을 옮겼습니다. A~D구역은 밭 배치 예시입니다.</p><div class="fc-cards">';
      for (var n = 0; n < NAMUL.length; n++) h += namulCard(NAMUL[n]);
      h += '</div></section>';

      h += '<div class="fc-box"><h4>🗺️ 밭 구역 배치 예시</h4><div class="fc-zones">';
      for (var z = 0; z < NAMUL_ZONES.length; z++) {
        var zn = NAMUL_ZONES[z];
        h += '<div class="fc-zone"><div class="fc-zone-h"><span class="t" style="background:' + zn.c + '">' +
             zn.z + '</span>' + esc(zn.h) + '</div><p>' + esc(zn.d) + '</p><ul>';
        for (var q = 0; q < zn.li.length; q++) h += '<li>' + esc(zn.li[q]) + '</li>';
        h += '</ul></div>';
      }
      h += '</div></div>';

      h += '<div class="fc-box"><h4>📆 월별 핵심 작업 요약</h4><div class="fc-zones">';
      for (var m2 = 0; m2 < NAMUL_MONTHS.length; m2++) {
        h += '<div class="fc-zone"><div class="fc-zone-h">' + esc(NAMUL_MONTHS[m2].t) + '</div><ul>';
        for (var l = 0; l < NAMUL_MONTHS[m2].li.length; l++) h += '<li>' + esc(NAMUL_MONTHS[m2].li[l]) + '</li>';
        h += '</ul></div>';
      }
      h += '</div></div>';

      h += '<div class="fc-box"><h4>💡 달력 활용 꿀팁</h4><ul class="fc-tips">';
      for (var t2 = 0; t2 < NAMUL_TIPS.length; t2++) h += '<li>' + esc(NAMUL_TIPS[t2]) + '</li>';
      h += '</ul></div>';
    }

    if (secVisible('field')) {
      h += '<section class="fc-sec" id="fcField"><div class="fc-sec-head">' +
        '<h3>🥬 주요 밭작물 13종</h3><span class="cnt">체크 7종</span></div>' +
        '<p class="fc-sec-note">인쇄물에는 “체크한 7개 + 추가 7개(총 14종)”라고 적혀 있지만 표에는 13줄이 실려 있습니다. ' +
        '표에 체크되어 있던 7가지에는 <b>체크한 작물</b> 표시를 했습니다.</p><div class="fc-cards">';
      for (var f = 0; f < FIELD.length; f++) h += fieldCard(FIELD[f]);
      h += '</div></section>';

      h += '<div class="fc-box"><h4>🧪 주요 비료 종류와 역할</h4><div class="fc-zones">';
      for (var fe = 0; fe < FERT.length; fe++) {
        h += '<div class="fc-zone"><div class="fc-zone-h">' + esc(FERT[fe].n) + '</div><p>' +
             esc(FERT[fe].d) + '</p></div>';
      }
      h += '</div></div>';

      h += '<div class="fc-box"><h4>🧴 주요 농약 종류</h4><div class="fc-zones">';
      for (var pe = 0; pe < PESTICIDE.length; pe++) {
        h += '<div class="fc-zone"><div class="fc-zone-h">' + esc(PESTICIDE[pe].n) + '</div><p>' +
             esc(PESTICIDE[pe].d) + '</p></div>';
      }
      h += '</div></div>';

      h += '<div class="fc-box"><h4>🌱 심기 전 공통 주의사항</h4><ul class="fc-tips">';
      for (var bp = 0; bp < BEFORE_PLANT.length; bp++) h += '<li>' + esc(BEFORE_PLANT[bp]) + '</li>';
      h += '</ul></div>';

      h += '<div class="fc-box"><h4>🌾 씨앗 보관법</h4><ul class="fc-tips">';
      for (var sk = 0; sk < SEED_KEEP.length; sk++) h += '<li>' + esc(SEED_KEEP[sk]) + '</li>';
      h += '</ul></div>';

      h += '<div class="fc-warn"><h4>✅ 농약 사용 시 꼭 지키세요</h4><ul>';
      for (var pw = 0; pw < PEST_WARN.length; pw++) h += '<li>' + esc(PEST_WARN[pw]) + '</li>';
      h += '</ul><h4 style="margin-top:11px">🍎 수확 시기 공통 주의사항</h4><ul>';
      for (var hw = 0; hw < HARVEST_WARN.length; hw++) h += '<li>' + esc(HARVEST_WARN[hw]) + '</li>';
      h += '</ul></div>';
    }

    h += '<p class="fc-src">자료: 영미 님이 보내주신 인쇄물 3장(안성·중부지방 기준) · 농촌진흥청 ' +
      '<a href="https://www.nongsaro.go.kr" target="_blank" rel="noopener noreferrer">농사로</a>(작물별 농작업 일정) · ' +
      '<a href="https://psis.rda.go.kr" target="_blank" rel="noopener noreferrer">농약안전정보시스템</a>. ' +
      '품종·기후에 따라 시기가 다를 수 있고, 농약은 반드시 등록된 약제만 사용하세요.</p>';

    host.innerHTML = h;

    var chips = host.parentNode.querySelectorAll('.fc-chip[data-month]');
    for (var c2 = 0; c2 < chips.length; c2++) {
      chips[c2].setAttribute('aria-pressed', String(parseInt(chips[c2].dataset.month, 10) === fcState.month));
    }
    var anys = host.parentNode.querySelectorAll('.fc-chip[data-any]');
    for (var a2 = 0; a2 < anys.length; a2++) {
      anys[a2].setAttribute('aria-pressed', String(fcState.month === 0));
    }
  }

  /* ══════════════════════════════════════════════════════
     4. 농업사이트 · AI 가이드 자료
     ══════════════════════════════════════════════════════ */
  var SITE_GROUPS = [
    { t: '① 농업기술 · 재배 정보', list: [
      { n: '농사로', tag: '필수', u: 'https://www.nongsaro.go.kr',
        d: ['작물별 재배 기술', '병해충 및 생리장해', '토양·비료·농약 정보', '농업기술 동영상'] },
      { n: '농촌진흥청', u: 'https://www.rda.go.kr',
        d: ['최신 농업 연구 성과', '신품종 개발', '농업 정책 및 기술 보급', '농업 관련 연구자료'] },
      { n: '국립원예특작과학원', u: 'https://www.nihhs.go.kr',
        d: ['과수·채소·화훼 재배', '체리 등 과수 연구', '품종과 재배 기술', '시설원예 및 스마트팜'] },
      { n: '국립농업과학원', u: 'https://www.naas.go.kr',
        d: ['토양 분석 및 비료', '농업환경과 미생물', '농업기계와 스마트농업', '친환경 농업 기술'] }
    ]},
    { t: '② 농업 기상 · 토양 · 병충해', table: 1, list: [
      { n: '기상청 날씨누리', u: 'https://www.weather.go.kr', d: '농업 기상, 강수량, 기온' },
      { n: '농업기상정보(농진청)', u: 'https://weather.rda.go.kr', d: '농업기상 관측 및 예측' },
      { n: '흙토람', u: 'https://soil.rda.go.kr', d: '토양검정, 비료 사용량' },
      { n: '국가농작물병해충관리시스템', u: 'https://ncpms.rda.go.kr', d: '병해충 발생 및 방제 정보' },
      { n: '농약안전정보시스템', u: 'https://psis.rda.go.kr', d: '농약 등록 및 사용 기준' }
    ]},
    { t: '③ 지원금 · 교육 · 정책', table: 1, list: [
      { n: '농림축산식품부', u: 'https://www.mafra.go.kr', d: '농업 정책 및 지원사업' },
      { n: '농림사업정보시스템(AgriX)', u: 'https://uni.agrix.go.kr', d: '농업 보조사업 신청·관리' },
      { n: '농업교육포털', u: 'https://agriedu.net', d: '농업 온라인 교육' },
      { n: '귀농귀촌종합센터(그린대로)', u: 'https://www.greendaero.go.kr', d: '귀농·귀촌 정보와 교육' },
      { n: '농촌인적자원개발센터', u: 'https://hrd.rda.go.kr', d: '농업기술 및 교육자료' }
    ]},
    { t: '④ 농산물 판매 · 가격 · 유통', table: 1, list: [
      { n: '농넷', u: 'https://www.nongnet.or.kr', d: '농산물 유통·가격 정보' },
      { n: 'KAMIS', u: 'https://www.kamis.or.kr', d: '농산물 소매·도매 가격' },
      { n: 'aT 한국농수산식품유통공사', u: 'https://www.at.or.kr', d: '농산물 유통 및 수출' },
      { n: '공공데이터포털', u: 'https://www.data.go.kr', d: '농업 관련 공공데이터·API' },
      { n: '농식품정보누리', u: 'https://www.foodnuri.go.kr', d: '농식품 소비·영양 정보' }
    ]}
  ];

  var ANSEONG = [
    '주간농사정보', '작목별 재배기술', '병해충 발생 및 방제정보', '토양검정',
    '과수 ICT 시스템', '농산물 가공지원센터', '농업인 교육 및 지원사업'
  ];
  var ANSEONG_EDU = [
    '스마트 귀농귀촌학과', '농창업학과', '지역농산물개발학과',
    '농업인 유튜브·AI 영상교육', '스마트 중소농업인 경영·마케팅 교육', '농업인 AI 활용 온라인 홍보교육'
  ];

  var AI_SITES = [
    { n: 'AI 이삭이', tag: '우선 활용 추천', u: 'https://www.nongsaro.go.kr',
      d: ['농업기술 질문 및 상담', '작물 재배 정보 탐색', '병해충 사진 분석 기능', '농촌진흥청 검증 자료 기반 정보 제공'] },
    { n: 'AI 병해충 영상진단 (NCPMS)', u: 'https://ncpms.rda.go.kr/npms/dgnss/ai/Guide.np',
      d: ['작물 사진으로 병해충 의심 증상 분석', 'AI 판독 결과 확인', '지원 작물과 진단 가능 범위 확인'] },
    { n: 'ASTIS 농업과학기술정보서비스', u: 'https://astis.rda.go.kr',
      d: ['24시간 AI 영농상담', '토양검정 신청', '미생물 배양 신청', '병해충 진단 의뢰', '농산물 안전분석 신청'] }
  ];

  var AI_TOOLS = [
    { n: 'ChatGPT', u: 'https://chatgpt.com',
      d: ['작물별 재배 매뉴얼 만들기', '농사 일정표 작성', '병해충 사진 1차 분석', '농장 운영·사업계획', '농산물 홍보문구'] },
    { n: 'Gemini', u: 'https://gemini.google.com',
      d: ['농업 관련 자료 검색', '사진과 문서 분석', '구글 서비스와 연계한 업무', '농장 데이터 분석'] },
    { n: 'NotebookLM', u: 'https://notebooklm.google.com',
      d: ['농업기술 PDF 자료 모으기', '체리 재배 전문자료 분석', '여러 농업 연구자료 비교', '근거 있는 재배 매뉴얼'] },
    { n: 'Claude', u: 'https://claude.ai',
      d: ['긴 농업 연구자료 정리', '농장 사업계획서', '농업 관련 보고서', '운영 매뉴얼 제작'] },
    { n: 'Canva', u: 'https://www.canva.com',
      d: ['농산물 포장 디자인', '농장 안내판·메뉴판', '체험 프로그램 홍보물', '농산물 카드뉴스'] },
    { n: 'Google Sheets', u: 'https://sheets.google.com',
      d: ['파종·수확 일정 관리', '농자재 재고 관리', '생산량·판매량 기록', '수익·지출 자동 계산'] },
    { n: 'Make', u: 'https://www.make.com',
      d: ['농사 기록 자동 저장', '일정 알림', '판매 데이터 자동 정리', '홍보 콘텐츠 발행 연결'] },
    { n: 'Google Earth', u: 'https://earth.google.com',
      d: ['농장 위성사진 확인', '주변 지형·경사 확인', '농장 배치 계획', '주차장·체험장 동선 구상'] }
  ];

  var CROP_AI = [
    { t: '① 체리 과수원', d: ['품종별 개화·수확 시기', '수분수 배치 및 수분 관리', '전정·시비·관수 일정', '열과 및 우천 피해 대책', '병충해 예방 및 관리'] },
    { t: '② 계절 텃밭', d: ['월별 파종·정식 일정', '작물별 혼작 및 윤작 계획', '채소 궁합 분석', '수확 후 저장 및 건조', '제철 요리 레시피 개발'] },
    { t: '③ 체험농장', d: ['계절별 체험 프로그램 개발', '어린이 농업 교육자료', '체험 예약 및 고객 관리', '체험 키트 개발', '농장 홍보 및 온라인 마케팅'] },
    { t: '④ 농산물 가공', d: ['가지·양파·우엉 가루 제조', '우거지와 나물 건조', '가공 수율과 원가 계산', '상품 포장 및 브랜드 개발', '식품 표시와 안전 기준 확인'] }
  ];

  var PROMPTS = [
    { t: '농업 전문가 만들기', who: '기본 컨설턴트',
      text: '너는 농촌진흥청 농업기술 자료와 국내외 농업 연구자료를 바탕으로 답변하는 전문 농업 컨설턴트다.\n' +
        '내 농장은 경기도 안성에 위치한다.\n\n' +
        '다음 기준으로 답변하라.\n' +
        '1. 중부지방 기후에 적합한 재배 방법\n' +
        '2. 작물별 품종 추천과 선정 근거\n' +
        '3. 월별 농작업 일정\n' +
        '4. 토양 및 비료 관리\n' +
        '5. 병해충 예방과 방제\n' +
        '6. 관수 및 기상재해 대책\n' +
        '7. 예상 생산량과 수익성\n' +
        '8. 초보자가 실수하기 쉬운 부분\n\n' +
        '농촌진흥청, 농사로, 농업기술센터 등 공식 자료를 우선 참고하라.\n' +
        '확인된 사실, 연구자료, 추정치를 구분하고 출처와 기준 날짜를 표시하라. 근거가 없는 내용은 만들어내지 마라.' },

    { t: '체리 재배 전문가', who: '체리 530평',
      text: '경기도 안성에서 약 530평 규모의 체험형 체리 농장을 운영하려고 한다.\n\n' +
        '체리 재배 전문 농업기술사 수준으로 다음 내용을 설계하라.\n' +
        '1. 중부지방 적합 품종 5개 비교\n' +
        '2. 품종별 개화기와 수확기\n' +
        '3. 수분수 조합 및 식재 배치\n' +
        '4. 나무 간격과 식재 가능 주수\n' +
        '5. 토양검정 및 배수 개선\n' +
        '6. 월별 전정·시비·관수 계획\n' +
        '7. 비가림 시설과 열과 방지\n' +
        '8. 병해충 관리\n' +
        '9. 연간 관리비와 예상 수익\n' +
        '10. 체리 수확 체험 프로그램\n\n' +
        '안성 지역 기후와 실제 재배 조건을 고려하고 공식 연구자료를 근거로 작성하라.' },

    { t: '농장 사진으로 문제 진단', who: '사진 진단',
      text: '첨부한 농작물 사진을 분석해줘.\n' +
        '다음 항목을 구분해서 설명해줘.\n' +
        '1. 사진에서 관찰되는 증상\n' +
        '2. 가능한 병해충 또는 생리장해 원인\n' +
        '3. 원인별 구별 방법\n' +
        '4. 추가로 촬영해야 할 사진\n' +
        '5. 토양과 수분 상태 확인 방법\n' +
        '6. 우선적인 예방 및 관리 방법\n' +
        '7. 농약 사용이 필요한 경우 공식 등록 여부 확인 방법\n\n' +
        '확실하지 않은 진단은 단정하지 말고 가능한 원인을 순서대로 제시해줘.' },

    { t: '농장 자동 운영 시스템', who: '자동화 설계',
      text: '나의 농장을 AI와 자동화 시스템으로 운영하고 싶다.\n\n' +
        '농장 구성:\n' +
        '- 체리 과수원\n' +
        '- 계절별 텃밭\n' +
        '- 농산물 수확 체험\n' +
        '- 농산물 가공 및 판매\n' +
        '- 무인카페\n\n' +
        '다음 업무를 자동화하는 시스템을 설계해줘.\n' +
        '1. 날씨와 농작업 일정 관리\n' +
        '2. 농작업 기록 자동화\n' +
        '3. 농자재 재고 관리\n' +
        '4. 수확량 기록\n' +
        '5. 고객 예약 관리\n' +
        '6. 온라인 판매 관리\n' +
        '7. 블로그와 SNS 홍보\n' +
        '8. 매출과 비용 분석\n\n' +
        'ChatGPT, Google Sheets, Make, Notion 등을 활용하고 초기 투자비용을 최소화해줘.\n' +
        '실제 구현 가능한 기능과 추가 개발이 필요한 기능을 구분해줘.' },

    { t: '해외 농업기술 연구', who: '해외 사례',
      text: '한국뿐 아니라 미국, 일본, 네덜란드, 이탈리아, 스페인, 호주 등 해외 농업 선진국의 농업기술을 조사해줘.\n\n' +
        '조사 분야:\n' +
        '1. 체리 재배 신기술\n' +
        '2. 소규모 농장 자동화\n' +
        '3. AI 병해충 진단\n' +
        '4. 스마트 관수 및 토양관리\n' +
        '5. 농산물 건조와 가공\n' +
        '6. 농촌 체험 프로그램\n' +
        '7. 농산물 프리미엄 브랜드\n' +
        '8. 농업의 온라인 판매 시스템\n\n' +
        '각 국가의 공식 농업기관과 연구기관 자료를 우선 조사하고 영어·일본어 자료도 활용해줘.\n' +
        '한국 안성의 530평 농장에서 실제 적용할 수 있는 아이디어와 예상 비용, 장단점을 비교해줘.' }
  ];

  var FLOW = [
    { h: '농업 데이터 수집', p: '기상청 · 농사로 · 토양검정 · 농장 사진 · 작업 기록' },
    { h: 'AI 분석·판단 보조', p: 'ChatGPT · Gemini · AI 이삭이 · NotebookLM' },
    { h: '농장 관리 시스템', p: 'Google Sheets · Notion · Make' },
    { h: '재배 관리', p: '농작업 · 관수 · 수확 기록' },
    { h: '판매 관리', p: '재고 · 주문 · 매출' },
    { h: '체험 관리', p: '예약 · 고객 · 교육' },
    { h: '홍보 관리', p: '블로그 · 유튜브 · SNS' }
  ];

  var LEARN = [
    ['농업기술 자료 찾기', '농사로'], ['농장 문제 상담', 'AI 이삭이'],
    ['병해충 진단', 'NCPMS'], ['토양과 비료', '흙토람'],
    ['재배 전문자료 분석', 'NotebookLM'], ['농장 일정과 기록', 'Google Sheets'],
    ['농장 자동화', 'Make'], ['농산물 마케팅', 'ChatGPT · Canva']
  ];

  /* ══════════════════════════════════════════════════════
     화면 그리기 — 농업사이트·AI 가이드
     ══════════════════════════════════════════════════════ */
  function siteCards(g) {
    var h = '';
    for (var i = 0; i < g.list.length; i++) {
      var s = g.list[i];
      h += '<article class="ag-card"><div class="top"><h4>' + esc(s.n) + '</h4>' +
        (s.tag ? '<span class="tagline">' + esc(s.tag) + '</span>' : '') + '</div>';
      if (s.d && s.d.length) {
        if (typeof s.d === 'string') h += '<p class="ag-sub">' + esc(s.d) + '</p>';
        else {
          h += '<ul>';
          for (var j = 0; j < s.d.length; j++) h += '<li>' + esc(s.d[j]) + '</li>';
          h += '</ul>';
        }
      }
      h += '<a class="go" href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">바로가기' +
        ' <span class="u">' + esc(s.u.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</span></a></article>';
    }
    return h;
  }

  function siteTable(g) {
    var h = '<table class="ag-table"><thead><tr><th>사이트</th><th>주요 활용</th><th>주소</th></tr></thead><tbody>';
    for (var i = 0; i < g.list.length; i++) {
      var s = g.list[i];
      h += '<tr><td class="nm">' + esc(s.n) + '</td><td>' + esc(s.d) + '</td>' +
        '<td><a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">바로가기</a>' +
        '<span class="mono">' + esc(s.u.replace(/^https?:\/\//, '').replace(/\/$/, '')) + '</span></td></tr>';
    }
    return h + '</tbody></table>';
  }

  function paintAgro() {
    var host = document.getElementById('agBody');
    if (!host) return;
    var h = '';

    /* 1. 필수 사이트 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">1</span>' +
      '<h3>국내 농업 필수 사이트</h3></div>' +
      '<p class="ag-sub">즐겨찾기만 해 두는 곳이 아니라, AI와 함께 쓰는 자료가 됩니다. 아래 주소는 모두 공식 사이트입니다.</p>';
    for (var g = 0; g < SITE_GROUPS.length; g++) {
      var grp = SITE_GROUPS[g];
      h += '<div class="fc-box" style="margin-top:11px"><h4>' + esc(grp.t) + '</h4>';
      h += grp.table ? siteTable(grp) : '<div class="ag-grid">' + siteCards(grp) + '</div>';
      h += '</div>';
    }
    h += '</section>';

    /* 2. 안성 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">2</span>' +
      '<h3>안성에서 농사를 짓는다면</h3></div>' +
      '<div class="fc-box"><h4>🏛️ 안성시 농업기술센터</h4>' +
      '<div class="fc-zones"><div class="fc-zone"><div class="fc-zone-h">여기서 확인할 수 있는 것</div><ul>';
    for (var a = 0; a < ANSEONG.length; a++) h += '<li>' + esc(ANSEONG[a]) + '</li>';
    h += '</ul></div><div class="fc-zone"><div class="fc-zone-h">2026년 교육계획에 있는 과정</div><ul>';
    for (var e = 0; e < ANSEONG_EDU.length; e++) h += '<li>' + esc(ANSEONG_EDU[e]) + '</li>';
    h += '</ul></div></div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:11px">' +
      '<a class="ag-link" href="https://www.anseong.go.kr/farm/main.do" target="_blank" rel="noopener noreferrer">안성시 농업기술센터 바로가기 →</a>' +
      '<a class="ag-link" href="https://www.anseong.go.kr/farm/contents.do?mId=0401000000" target="_blank" rel="noopener noreferrer">2026년 교육 안내 보기 →</a>' +
      '</div></div></section>';

    /* 3. AI 사이트 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">3</span>' +
      '<h3>AI를 직접 활용할 수 있는 농업 사이트</h3></div>' +
      '<p class="ag-sub">기존 농업 정보 사이트에 AI 기능이 실제로 들어와 있습니다. 먼저 여기부터 써 보세요.</p>' +
      '<div class="ag-grid">' + siteCards({ list: AI_SITES }) + '</div>' +
      '<div class="ag-note"><b>주의</b> — AI 병해충 진단은 모든 작물을 지원하지 않습니다. ' +
      '국가농작물병해충관리시스템에서 작물별 지원 여부를 확인해야 합니다. ' +
      'AI 결과만으로 농약을 고르거나 방제하지 말고, 공식 등록 정보와 농업기술센터의 확인을 거치는 것이 안전합니다.</div>' +
      '</section>';

    /* 4. AI 도구 8 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">4</span>' +
      '<h3>농사에 활용할 AI 도구 8가지</h3></div>' +
      '<div class="ag-grid">' + siteCards({ list: AI_TOOLS }) + '</div></section>';

    /* 5. 작물별 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">5</span>' +
      '<h3>작물별 AI 활용 방법</h3></div>' +
      '<p class="ag-sub">농장에서는 작물마다 필요한 정보가 다릅니다. 아래처럼 나눠 관리하면 좋습니다.</p>' +
      '<div class="ag-grid">';
    for (var c = 0; c < CROP_AI.length; c++) {
      h += '<article class="ag-card"><div class="top"><h4>' + esc(CROP_AI[c].t) + '</h4></div><ul>';
      for (var d = 0; d < CROP_AI[c].d.length; d++) h += '<li>' + esc(CROP_AI[c].d[d]) + '</li>';
      h += '</ul></article>';
    }
    h += '</div></section>';

    /* 6. 프롬프트 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">6</span>' +
      '<h3>바로 복사해서 쓰는 농사 프롬프트 5개</h3></div>' +
      '<p class="ag-sub">📋 버튼을 누르면 그대로 복사됩니다. ChatGPT·Gemini·Claude 어디에나 붙여 넣으세요.</p>';
    for (var p = 0; p < PROMPTS.length; p++) {
      h += '<article class="pr-card"><div class="pr-head">' +
        '<h4><span>' + (p + 1) + '.</span> ' + esc(PROMPTS[p].t) + '</h4>' +
        '<span class="who">' + esc(PROMPTS[p].who) + '</span>' +
        '<button class="cp-btn" type="button" data-cp="' + p + '">📋 복사</button></div>' +
        '<pre class="pr-text">' + esc(PROMPTS[p].text) + '</pre></article>';
    }
    h += '</section>';

    /* 7. 자동화 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">7</span>' +
      '<h3>AI 스마트 농장 운영 시스템 구조</h3></div>' +
      '<div class="ag-flow">';
    for (var f = 0; f < FLOW.length; f++) {
      h += '<div><h5>' + esc(FLOW[f].h) + '</h5><p>' + esc(FLOW[f].p) + '</p></div>';
    }
    h += '</div><div class="ag-note">AI가 작업을 추천하더라도 <b>관수·농약 살포·시비</b> 같은 실제 실행은 ' +
      '현장 확인과 사람의 승인을 거치도록 설계하는 것이 좋습니다.</div></section>';

    /* 8. 학습 순서 */
    h += '<section class="ag-sec"><div class="ag-sec-head"><span class="num">8</span>' +
      '<h3>농업 사이트와 AI, 이 순서로 배우면 좋습니다</h3></div>' +
      '<div class="fc-box"><table class="ag-table"><thead><tr><th>순서</th><th>공부할 내용</th><th>활용 도구</th></tr></thead><tbody>';
    for (var l = 0; l < LEARN.length; l++) {
      h += '<tr><td class="nm">' + (l + 1) + '</td><td>' + esc(LEARN[l][0]) + '</td><td>' + esc(LEARN[l][1]) + '</td></tr>';
    }
    h += '</tbody></table></div></section>';

    h += '<p class="fc-src">자료: 「농업 관련 필수 사이트 모음과 AI 활용 완전 가이드」(2026-11-29) · ' +
      '사이트 주소는 각 기관 공식 홈페이지 기준.</p>';

    host.innerHTML = h;
  }

  /* ── 프롬프트 복사 ─────────────────────────────────── */
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('on');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.classList.remove('on'); }, 1800);
  }

  function copyText(text, done) {
    function legacy() {
      try {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        done(ok);
      } catch (e) { done(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, legacy);
    } else legacy();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.cp-btn');
    if (!b) return;
    var item = PROMPTS[parseInt(b.dataset.cp, 10)];
    if (!item) return;
    copyText(item.text, function (ok) {
      if (ok) {
        b.classList.add('done');
        b.textContent = '✓ 복사했어요';
        setTimeout(function () { b.classList.remove('done'); b.textContent = '📋 복사'; }, 1800);
        toast('프롬프트를 복사했어요');
      } else {
        toast('복사가 안 되면 프롬프트를 길게 눌러 선택해 주세요');
      }
    });
  });

  /* ── 달력 필터 클릭 ────────────────────────────────── */
  document.addEventListener('click', function (e) {
    var g = e.target.closest && e.target.closest('.fc-chip[data-group]');
    if (g) {
      fcState.group = g.dataset.group;
      var all = document.querySelectorAll('.fc-chip[data-group]');
      for (var i = 0; i < all.length; i++) all[i].setAttribute('aria-pressed', String(all[i] === g));
      paintFarmcal();
      return;
    }
    var m = e.target.closest && e.target.closest('.fc-chip[data-month]');
    if (m) {
      var v = parseInt(m.dataset.month, 10);
      fcState.month = (v === fcState.month) ? 0 : v;
      paintFarmcal();
      return;
    }
    var any = e.target.closest && e.target.closest('.fc-chip[data-any]');
    if (any) {
      fcState.month = 0;
      paintFarmcal();
    }
  });

  /* ── 탭 훅 ─────────────────────────────────────────── */
  window.__farmcalShown = function () {
    if (!fcState.built) {
      fcState.built = true;
      paintFarmcal();
    }
  };
  window.__agroaiShown = function () {
    if (!window.__agroBuilt) {
      window.__agroBuilt = true;
      paintAgro();
    }
  };
})();
