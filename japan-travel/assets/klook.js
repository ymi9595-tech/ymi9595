/* ==========================================================================
   당장 가볼까? · klook.js
   클룩(Klook) 제휴 파트너 링크 — 일본 도시 5곳 · 테마 8가지
   --------------------------------------------------------------------------
   추적은 www.klook.com 주소 뒤의 aid=145582 로만 됩니다.
   (s.klook.com 단축 링크는 추적되지 않으므로 쓰지 않습니다.)
   일본 도시는 모두 도시 이름 검색으로 보냅니다 (검색 결과 페이지도 추적됩니다).
   테마는 그 테마에 맞는 검색어로 보냅니다 — 링크는 모두 실제로 열리는 주소입니다.
   --------------------------------------------------------------------------
   새 도시·테마를 추가할 때: CITY_PAGE / CITY_QUERY / THEME_QUERY 에 한 줄만 넣으면
   해당 페이지에 안내 띠가 자동으로 붙습니다. 항목이 없으면 띠를 그리지 않습니다.
   ========================================================================== */
(function () {
  'use strict';

  var AID = '145582';
  var LOCALE = { ko: 'ko', en: 'en-US', ja: 'ja', zh: 'zh-CN' };

  /* 클룩에 도시 페이지가 있는 곳 — 지금은 모두 검색으로 보냅니다 */
  var CITY_PAGE = {};

  /* 도시 이름 검색 */
  var CITY_QUERY = {
    tokyo:   { ko: '도쿄', en: 'Tokyo', ja: '東京', zh: '东京' },
    osaka:   { ko: '오사카', en: 'Osaka', ja: '大阪', zh: '大阪' },
    kyoto:   { ko: '교토', en: 'Kyoto', ja: '京都', zh: '京都' },
    fukuoka: { ko: '후쿠오카', en: 'Fukuoka', ja: '福岡', zh: '福冈' },
    sapporo: { ko: '삿포로', en: 'Sapporo', ja: '札幌', zh: '札幌' }
  };

  /* 테마 8가지 — 그 테마로 실제 예약되는 것들에 맞춘 검색어 */
  var THEME_QUERY = {
    onsen:    { ko: '온천 료칸', en: 'onsen ryokan', ja: '温泉 旅館', zh: '温泉 旅馆' },
    food:     { ko: '미식 투어', en: 'food tour', ja: 'グルメツアー', zh: '美食之旅' },
    night:    { ko: '야경 전망대', en: 'night view', ja: '夜景', zh: '夜景' },
    anime:    { ko: '애니메이션', en: 'anime', ja: 'アニメ', zh: '动漫' },
    heritage: { ko: '교토 버스 투어', en: 'Kyoto tour', ja: '京都 バスツアー', zh: '京都 巴士游' },
    first:    { ko: '오사카 패스', en: 'Osaka pass', ja: '大阪 周遊パス', zh: '大阪 周游卡' },
    fuji:     { ko: '후지산 투어', en: 'Mount Fuji tour', ja: '富士山 ツアー', zh: '富士山 一日游' },
    hokkaido: { ko: '삿포로 투어', en: 'Sapporo tour', ja: '札幌 ツアー', zh: '札幌 一日游' }
  };

  var TX = {
    ko: {
      kicker: 'Klook · 제휴',
      cityTitle: function (n) { return n + '의 투어·티켓'; },
      cityBody: '이 코스에서 만나는 곳들을 미리 예약할 수 있어요 — 입장권, 기모노 대여, 로프웨이, 공항 열차처럼 줄 서기 전에 사 두면 좋은 것들입니다.',
      themeTitle: function (n) { return '클룩에서 둘러보는 ' + n; },
      themeBody: '이 테마의 코스와 어울리는 투어·티켓을 클룩에서 한 번에 찾아볼 수 있어요.',
      cta: '클룩에서 보기',
      note: '제휴 링크입니다 — 이 링크로 예약하면 단비랩에 수수료가 들어오고, 예약 가격은 같습니다.'
    },
    en: {
      kicker: 'Klook partner',
      cityTitle: function (n) { return n + ' tours & tickets'; },
      cityBody: 'Book the stops of this day before you go — admission tickets, kimono rental, ropeways, airport trains: the things worth buying before you queue.',
      themeTitle: function (n) { return n + ' on Klook'; },
      themeBody: 'Tours and tickets that go with this theme, in one search.',
      cta: 'See on Klook',
      note: 'Affiliate link — booking through it sends Danbi Lab a small commission, and your price stays the same.'
    },
    ja: {
      kicker: 'Klook 提携',
      cityTitle: function (n) { return n + 'のツアー・チケット'; },
      cityBody: 'このコースで訪れる場所を先に予約できます。入場券、着物レンタル、ロープウェイ、空港列車など、並ぶ前に買っておきたいもの。',
      themeTitle: function (n) { return '「' + n + '」をKlookで'; },
      themeBody: 'このテーマのコースに合うツアー・チケットをKlookでまとめて探せます。',
      cta: 'Klookで見る',
      note: '提携リンクです — ここから予約するとDanbiLabに手数料が入りますが、予約の金額は変わりません。'
    },
    zh: {
      kicker: 'Klook 合作',
      cityTitle: function (n) { return n + '的门票与行程'; },
      cityBody: '把这条路线上的门票先订好——入场券、和服租借、缆车、机场列车，排队之前先买好更省时间。',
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
