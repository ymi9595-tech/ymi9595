/* ==========================================================================
   당장 가볼까? · 싱가포르 — klook.js
   클룩(Klook) 제휴 링크 — 동네 6곳 · 테마 6가지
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
    gardens: { ko: '가든스 바이 더 베이 입장권', en: 'Gardens by the Bay ticket', ja: 'ガーデンズ・バイ・ザ・ベイ チケット', zh: '滨海湾花园门票' },
    skypark: { ko: '마리나베이 샌즈 스카이파크', en: 'Marina Bay Sands SkyPark', ja: 'マリーナベイサンズ スカイパーク', zh: '滨海湾金沙空中花园' },
    flyer: { ko: '싱가포르 플라이어', en: 'Singapore Flyer', ja: 'シンガポール・フライヤー', zh: '新加坡摩天轮' },
    river: { ko: '싱가포르 리버 크루즈', en: 'Singapore River Cruise', ja: 'シンガポール リバークルーズ', zh: '新加坡河游船' },
    uss: { ko: '유니버설 스튜디오 싱가포르', en: 'Universal Studios Singapore', ja: 'ユニバーサル・スタジオ・シンガポール', zh: '新加坡环球影城' },
    ocean: { ko: '싱가포르 오셔나리움', en: 'Singapore Oceanarium', ja: 'シンガポール オセアナリウム', zh: '新加坡海洋馆' },
    cable: { ko: '싱가포르 케이블카', en: 'Singapore Cable Car', ja: 'シンガポール ケーブルカー', zh: '新加坡缆车' },
    luge: { ko: '센토사 스카이라인 루지', en: 'Skyline Luge Sentosa', ja: 'スカイライン ルージュ セントーサ', zh: '圣淘沙天际线斜坡滑车' },
    safari: { ko: '나이트 사파리', en: 'Night Safari Singapore', ja: 'ナイトサファリ', zh: '夜间野生动物园' },
    pass: { ko: '싱가포르 투어리스트 패스', en: 'Singapore Tourist Pass', ja: 'シンガポール ツーリストパス', zh: '新加坡旅游通行卡' },
    ezlink: { ko: '이지링크 카드', en: 'EZ-Link card', ja: 'EZ-Link カード', zh: 'EZ-Link 卡' },
    jewel: { ko: '주얼 캐노피 파크', en: 'Jewel Canopy Park', ja: 'ジュエル キャノピーパーク', zh: '星耀樟宜星空花园' },
    artscience: { ko: '아트사이언스 뮤지엄', en: 'ArtScience Museum', ja: 'アートサイエンス ミュージアム', zh: '艺术科学博物馆' },
    foodtour: { ko: '싱가포르 미식 투어', en: 'Singapore food tour', ja: 'シンガポール フードツアー', zh: '新加坡美食之旅' },
    citytour: { ko: '싱가포르 시티 투어', en: 'Singapore city tour', ja: 'シンガポール 市内ツアー', zh: '新加坡市区游' },
    bike: { ko: '이스트 코스트 자전거', en: 'East Coast Park bike rental', ja: 'イーストコースト レンタサイクル', zh: '东海岸自行车租赁' },
    lounge: { ko: '창이공항 라운지', en: 'Changi Airport lounge', ja: 'チャンギ空港 ラウンジ', zh: '樟宜机场贵宾室' }
  };

  var PICKS = {
    marina: ['gardens', 'skypark', 'flyer', 'river'],
    sentosa: ['uss', 'ocean', 'cable', 'luge'],
    chinatown: ['river', 'gardens', 'pass', 'ezlink'],
    kampong: ['citytour', 'foodtour', 'pass'],
    orchard: ['gardens', 'flyer', 'citytour'],
    changi: ['jewel', 'bike', 'lounge'],
    first: ['gardens', 'skypark', 'river'],
    universal: ['uss', 'ocean', 'cable'],
    food: ['foodtour', 'pass'],
    rainy: ['ocean', 'artscience', 'jewel'],
    night: ['safari', 'skypark', 'river'],
    heritage: ['citytour', 'foodtour', 'pass']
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
