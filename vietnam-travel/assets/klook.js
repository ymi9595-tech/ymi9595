/* ==========================================================================
   당장 가볼까? · 베트남 — klook.js
   클룩(Klook) 제휴 링크 — 도시 5곳 · 테마 7가지
   --------------------------------------------------------------------------
   추적은 www.klook.com 주소 뒤의 aid=145582 로만 됩니다.
   (s.klook.com 단축 링크는 추적되지 않으므로 쓰지 않습니다.)
   각 코스에 어울리는 상품을 검색 주소로 연결합니다 — 모두 실제로 열리는 주소입니다.
   ========================================================================== */
(function () {
  'use strict';

  var AID = '145582';
  var LOCALE = { ko: 'ko', en: 'en-US', ja: 'ja', zh: 'zh-CN' };

  var P = {
    bana: { ko: '바나힐 케이블카 · 골든브리지', en: 'Ba Na Hills cable car & Golden Bridge', ja: 'バーナーヒルズ ケーブルカーとゴールデンブリッジ', zh: '巴拿山缆车·金桥' },
    halong: { ko: '하롱베이 크루즈', en: 'Ha Long Bay cruise', ja: 'ハロン湾クルーズ', zh: '下龙湾游船' },
    mekong: { ko: '메콩 델타 투어', en: 'Mekong Delta tour', ja: 'メコン川デルタツアー', zh: '湄公河三角洲一日游' },
    hoiAn: { ko: '호이안 투어 · 랜턴 만들기', en: 'Hoi An tour & lantern making', ja: 'ホイアンツアー・ランタン作り', zh: '会安游览·灯笼制作' },
    danangTour: { ko: '다낭 시티 투어', en: 'Da Nang city tour', ja: 'ダナン市内ツアー', zh: '岘港市区游' },
    hanoiTour: { ko: '하노이 시티 투어', en: 'Hanoi city tour', ja: 'ハノイ市内ツアー', zh: '河内市区游' },
    hanoiFood: { ko: '하노이 미식 투어', en: 'Hanoi street food tour', ja: 'ハノイ食べ歩きツアー', zh: '河内街头美食之旅' },
    saigonTour: { ko: '호치민 시티 투어', en: 'Saigon city tour', ja: 'ホーチミン市内ツアー', zh: '胡志明市游览' },
    cuchi: { ko: '꾸찌 지하터널', en: 'Cu Chi tunnels', ja: 'クチの地下トンネル', zh: '古芝地道' },
    landmark: { ko: '랜드마크81 스카이뷰', en: 'Landmark 81 SkyView', ja: 'ランドマーク81 スカイビュー', zh: '地标81观景台' },
    hopping: { ko: '나트랑 호핑 투어', en: 'Nha Trang island hopping', ja: 'ニャチャン島めぐり', zh: '芽庄四岛游' },
    mud: { ko: '나트랑 머드 온천', en: 'Nha Trang mud bath', ja: 'ニャチャン泥温泉', zh: '芽庄泥浆浴' },
    vinpearl: { ko: '빈펄랜드 나트랑', en: 'Vinpearl Land Nha Trang', ja: 'ビンパールランド ニャチャン', zh: '珍珠岛乐园（芽庄）' },
    honThom: { ko: '혼톰 케이블카', en: 'Hon Thom cable car', ja: 'ホントム ケーブルカー', zh: '香岛缆车' },
    vinwonders: { ko: '빈원더스 푸꾸옥', en: 'VinWonders Phu Quoc', ja: 'ビンワンダーズ フーコック', zh: '珍珠奇幻乐园（富国岛）' },
    phuquocTour: { ko: '푸꾸옥 섬 투어', en: 'Phu Quoc island tour', ja: 'フーコック島ツアー', zh: '富国岛出海游' },
    spa: { ko: '베트남 마사지 · 스파', en: 'Vietnamese massage & spa', ja: 'ベトナム マッサージ・スパ', zh: '越南按摩·水疗' },
    esim: { ko: '베트남 eSIM · 유심', en: 'Vietnam eSIM & SIM', ja: 'ベトナム eSIM・SIM', zh: '越南 eSIM / 电话卡' },
    pickup: { ko: '공항 픽업 · 차량', en: 'Airport transfer', ja: '空港送迎', zh: '机场接送' },
    nightTour: { ko: '야시장 · 야경 투어', en: 'Night market & evening tour', ja: '夜市・夜景ツアー', zh: '夜市·夜景游' }
  };

  var PICKS = {
    danang: ['bana', 'hoiAn', 'danangTour', 'pickup'],
    hanoi: ['halong', 'hanoiFood', 'hanoiTour', 'esim'],
    hcmc: ['mekong', 'cuchi', 'landmark', 'pickup'],
    nhatrang: ['hopping', 'vinpearl', 'mud', 'esim'],
    phuquoc: ['honThom', 'vinwonders', 'phuquocTour', 'esim'],
    food: ['hanoiFood', 'hoiAn', 'nightTour'],
    cafe: ['hanoiTour', 'hoiAn'],
    night: ['nightTour', 'hoiAn', 'danangTour'],
    tour: ['bana', 'halong', 'mekong'],
    healing: ['spa', 'mud', 'vinpearl'],
    family: ['bana', 'vinpearl', 'vinwonders'],
    beach: ['hopping', 'honThom', 'phuquocTour']
  };

  var TX = {
    ko: {
      kicker: 'Klook · 제휴',
      title: function (n) { return n + '에서 미리 예약'; },
      body: '이 코스에서 만나는 곳들을 줄 서기 전에 예약해 두면 하루가 조금 더 가벼워집니다.',
      cta: '클룩에서 보기',
      note: '제휴 링크입니다 — 이 링크로 예약하면 단비랩에 수수료가 들어오고, 예약 가격은 같습니다.'
    },
    en: {
      kicker: 'Klook partner',
      title: function (n) { return 'Book ' + n + ' before you go'; },
      body: 'The stops on this course, booked before you queue — it makes the day lighter.',
      cta: 'See on Klook',
      note: 'Affiliate link — booking through it sends Danbi Lab a small commission, and your price stays the same.'
    },
    ja: {
      kicker: 'Klook 提携',
      title: function (n) { return n + 'を事前予約'; },
      body: 'このコースで訪れる場所を、並ぶ前に予約しておくと一日が少し楽になります。',
      cta: 'Klookで見る',
      note: '提携リンクです — ここから予約するとDanbiLabに手数料が入りますが、予約の金額は変わりません。'
    },
    zh: {
      kicker: 'Klook 合作',
      title: function (n) { return n + '提前预订'; },
      body: '把这条路线上的门票先订好，排队之前买好，一天会轻松一点。',
      cta: '在 Klook 查看',
      note: '推广链接：通过此链接预订，DanbiLab 会获得少量佣金，您的预订价格不变。'
    }
  };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function url(lang, q) {
    var l = LOCALE[lang] || LOCALE.ko;
    return 'https://www.klook.com/' + l + '/search/result/?query=' + encodeURIComponent(q) + '&aid=' + AID;
  }

  function sectionHTML(lang, kind, data) {
    if (!data || !data.id) return '';
    var t = TX[lang] || TX.ko;
    var keys = PICKS[data.id] || [];
    if (!keys.length) return '';
    var name = (data.name && (data.name[lang] || data.name.ko)) || '';
    var title = t.title(name);
    var links = keys.map(function (k) {
      var p = P[k];
      if (!p) return '';
      var label = p[lang] || p.en || p.ko;
      return '<a class="kl-link" href="' + esc(url(lang, label)) + '" target="_blank" rel="sponsored noopener noreferrer">' +
        '<span>' + esc(label) + '</span><span aria-hidden="true">↗</span></a>';
    }).join('');
    return '<section class="klook" aria-label="' + esc(title) + '">\n' +
      '      <div class="kl-tx">\n' +
      '        <p class="kl-k">' + esc(t.kicker) + '</p>\n' +
      '        <h3>' + esc(title) + '</h3>\n' +
      '        <p class="kl-b">' + esc(t.body) + '</p>\n' +
      '      </div>\n' +
      '      <div class="kl-links">' + links + '</div>\n' +
      '      <p class="kl-note">' + esc(t.note) + '</p>\n' +
      '    </section>';
  }

  window.KLOOK = { aid: AID, url: url, sectionHTML: sectionHTML };
})();
