/* ==========================================================================
   당장 가볼까? · klook.js
   클룩(Klook) 제휴 파트너 링크 — 도시 10곳 · 테마 23가지
   --------------------------------------------------------------------------
   추적은 www.klook.com 주소 뒤의 aid=145582 로만 됩니다.
   (s.klook.com 단축 링크는 추적되지 않으므로 쓰지 않습니다.)
   도시 페이지가 있는 곳은 그 도시 페이지로, 없는 곳은 그 도시 이름 검색으로 보냅니다.
   테마는 그 테마에 맞는 검색어로 보냅니다 — 링크는 모두 실제로 열리는 주소입니다.
   --------------------------------------------------------------------------
   새 도시·테마를 추가할 때: CITY_PAGE / CITY_QUERY / THEME_QUERY 에 한 줄만 넣으면
   해당 페이지에 안내 띠가 자동으로 붙습니다. 항목이 없으면 띠를 그리지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var AID = '145582';
  var LOCALE = { ko: 'ko', en: 'en-US', ja: 'ja', zh: 'zh-CN' };

  /* 클룩에 도시 페이지가 있는 곳 (2026-11-29 확인) */
  var CITY_PAGE = {
    seoul: 'destination/c13-seoul/',
    busan: 'destination/c46-busan/',
    jeju: 'destination/c20544-jeju/',
    gyeongju: 'destination/c8928-gyeongju/',
    yeosu: 'destination/c703649-yeosu/',
    sokcho: 'destination/c11054-sokcho/'
  };

  /* 도시 페이지가 없어 도시 이름으로 검색하는 곳 */
  var CITY_QUERY = {
    gangneung: { ko: '강릉', en: 'Gangneung', ja: '江陵', zh: '江陵' },
    jeonju: { ko: '전주', en: 'Jeonju', ja: '全州', zh: '全州' },
    damyang: { ko: '담양', en: 'Damyang', ja: '潭陽', zh: '潭阳' },
    anseong: { ko: '안성', en: 'Anseong', ja: '安城', zh: '安城' }
  };

  /* 테마 23가지 — 그 테마로 실제 예약되는 것들에 맞춘 검색어 */
  var THEME_QUERY = {
    mountain: { ko: '케이블카', en: 'cable car', ja: 'ケーブルカー', zh: '缆车' },
    coast: { ko: '요트', en: 'yacht', ja: 'ヨット', zh: '游艇' },
    play: { ko: '테마파크', en: 'theme park', ja: 'テーマパーク', zh: '主题乐园' },
    market: { ko: '전통시장', en: 'traditional market', ja: '伝統市場', zh: '传统市场' },
    festival: { ko: '축제', en: 'festival', ja: 'お祭り', zh: '庆典' },
    onsen: { ko: '온천', en: 'hot spring', ja: '温泉', zh: '温泉' },
    hanok: { ko: '한복', en: 'hanbok', ja: '韓服', zh: '韩服' },
    farm: { ko: '농장', en: 'farm', ja: '農場', zh: '农场' },
    animal: { ko: '동물원', en: 'zoo', ja: '動物園', zh: '动物园' },
    night: { ko: '야경', en: 'night view', ja: '夜景', zh: '夜景' },
    hotel: { ko: '호텔', en: 'hotel', ja: 'ホテル', zh: '酒店' },
    beauty: { ko: '스파', en: 'spa', ja: 'スパ', zh: '水疗' },
    drama: { ko: '드라마', en: 'K-drama', ja: '韓ドラ', zh: '韩剧' },
    dog: { ko: '애견', en: 'dog', ja: '犬', zh: '狗狗' },
    healing: { ko: '힐링', en: 'healing', ja: 'ヒーリング', zh: '疗愈' },
    hidden: { ko: '프라이빗', en: 'private tour', ja: 'プライベート', zh: '私人' },
    photo: { ko: '스냅', en: 'photoshoot', ja: 'スナップ', zh: '旅拍' },
    retro: { ko: '군산', en: 'Gunsan', ja: '群山', zh: '群山' },
    sunrise: { ko: '일출', en: 'sunrise', ja: '日の出', zh: '日出' },
    camp: { ko: '캠핑', en: 'camping', ja: 'キャンプ', zh: '露营' },
    museum: { ko: '박물관', en: 'museum', ja: '博物館', zh: '博物馆' },
    seasons: { ko: '벚꽃', en: 'cherry blossom', ja: '桜', zh: '樱花' }
  };

  var TX = {
    ko: {
      kicker: 'Klook · 제휴',
      cityTitle: function (n) { return n + '의 투어·티켓'; },
      cityBody: '이 코스에서 만나는 곳들을 미리 예약할 수 있어요 — 입장권, 한복 대여, 케이블카, 공항철도처럼 줄 서기 전에 사 두면 좋은 것들입니다.',
      themeTitle: function (n) { return '클룩에서 둘러보는 ' + n; },
      themeBody: '이 테마의 코스와 어울리는 투어·티켓을 클룩에서 한 번에 찾아볼 수 있어요.',
      cta: '클룩에서 보기',
      note: '제휴 링크입니다 — 이 링크로 예약하면 단비랩에 수수료가 들어오고, 예약 가격은 같습니다.'
    },
    en: {
      kicker: 'Klook partner',
      cityTitle: function (n) { return n + ' tours & tickets'; },
      cityBody: 'Book the stops of this day before you go — admission tickets, hanbok rental, cable cars, airport rail: the things worth buying before you queue.',
      themeTitle: function (n) { return n + ' on Klook'; },
      themeBody: 'Tours and tickets that go with this theme, in one search.',
      cta: 'See on Klook',
      note: 'Affiliate link — booking through it sends Danbi Lab a small commission, and your price stays the same.'
    },
    ja: {
      kicker: 'Klook 提携',
      cityTitle: function (n) { return n + 'のツアー・チケット'; },
      cityBody: 'このコースで訪れる場所を先に予約できます。入場券、韓服レンタル、ケーブルカー、空港鉄道など、並ぶ前に買っておきたいもの。',
      themeTitle: function (n) { return '「' + n + '」をKlookで'; },
      themeBody: 'このテーマのコースに合うツアー・チケットをKlookでまとめて探せます。',
      cta: 'Klookで見る',
      note: '提携リンクです — ここから予約するとDanbiLabに手数料が入りますが、予約の金額は変わりません。'
    },
    zh: {
      kicker: 'Klook 合作',
      cityTitle: function (n) { return n + '的门票与行程'; },
      cityBody: '把这条路线上的门票先订好——入场券、韩服租借、缆车、机场铁路，排队之前先买好更省时间。',
      themeTitle: function (n) { return n + ' · 在 Klook 查看'; },
      themeBody: '与这个主题相配的一日游和门票，一次搜出来。',
      cta: '在 Klook 查看',
      note: '推广链接：通过此链接预订，DanbiLab 会获得少量佣金，您的预订价格不变。'
    }
  };

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function build(lang, path) {
    var l = LOCALE[lang] || LOCALE.ko;
    return 'https://www.klook.com/' + l + '/' + path + (path.indexOf('?') > -1 ? '&' : '?') + 'aid=' + AID;
  }

  function pick(dict, lang, key) {
    var row = dict[key];
    if (!row) return '';
    return row[lang] || row.ko || row.en || '';
  }

  /* 도시 하나의 클룩 주소 (없으면 '') */
  function cityUrl(lang, id) {
    if (CITY_PAGE[id]) return build(lang, CITY_PAGE[id]);
    var q = pick(CITY_QUERY, lang, id);
    return q ? build(lang, 'search/result/?query=' + encodeURIComponent(q)) : '';
  }

  /* 테마 하나의 클룩 주소 (없으면 '') */
  function themeUrl(lang, id) {
    var q = pick(THEME_QUERY, lang, id);
    return q ? build(lang, 'search/result/?query=' + encodeURIComponent(q)) : '';
  }

  /* 상세 페이지에 붙는 안내 띠 */
  function sectionHTML(lang, kind, data) {
    if (!data || !data.id) return '';
    var t = TX[lang] || TX.ko;
    var href = kind === 'city' ? cityUrl(lang, data.id) : themeUrl(lang, data.id);
    if (!href) return '';
    var name = (data.name && (data.name[lang] || data.name.ko)) || '';
    var title = kind === 'city' ? t.cityTitle(name) : t.themeTitle(name);
    var body = kind === 'city' ? t.cityBody : t.themeBody;
    return '<section class="klook" aria-label="' + esc(title) + '">\n' +
      '      <div class="kl-tx">\n' +
      '        <p class="kl-k">' + esc(t.kicker) + '</p>\n' +
      '        <h3>' + esc(title) + '</h3>\n' +
      '        <p class="kl-b">' + esc(body) + '</p>\n' +
      '      </div>\n' +
      '      <a class="kl-go" href="' + esc(href) + '" target="_blank" rel="sponsored noopener noreferrer">' +
      '<span>' + esc(t.cta) + '</span><span aria-hidden="true">↗</span></a>\n' +
      '      <p class="kl-note">' + esc(t.note) + '</p>\n' +
      '    </section>';
  }

  window.KLOOK = {
    aid: AID,
    cityUrl: cityUrl,
    themeUrl: themeUrl,
    sectionHTML: sectionHTML
  };
})();
