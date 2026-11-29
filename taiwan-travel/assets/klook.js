/* ==========================================================================
   당장 가볼까? · klook.js
   클룩(Klook) 제휴 파트너 링크 — 대만 다섯 곳 · 테마 7가지
   --------------------------------------------------------------------------
   추적은 www.klook.com 주소 뒤의 aid=145582 로만 됩니다.
   (s.klook.com 단축 링크는 추적되지 않으므로 쓰지 않습니다.)
   대만 도시는 모두 도시 이름 검색으로 보냅니다 (검색 결과 페이지도 추적됩니다).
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
    taipei: { ko: '타이베이', en: 'Taipei', ja: '台北', zh: '台北' },
    jiufen: { ko: '지우펀', en: 'Jiufen', ja: '九份', zh: '九份' },
    taichung: { ko: '타이중', en: 'Taichung', ja: '台中', zh: '台中' },
    kaohsiung: { ko: '가오슝', en: 'Kaohsiung', ja: '高雄', zh: '高雄' },
    hualien: { ko: '화롄', en: 'Hualien', ja: '花蓮', zh: '花莲' }
  };

  /* 테마 8가지 — 그 테마로 실제 예약되는 것들에 맞춘 검색어 */
  var THEME_QUERY = {
    first:      { ko: '타이베이 101', en: 'Taipei 101', ja: '台北101', zh: '台北101' },
    nightmarket: { ko: '야시장 투어', en: 'night market tour', ja: '夜市ツアー', zh: '夜市之旅' },
    tea:        { ko: '마오콩 케이블카', en: 'Maokong gondola', ja: '猫空ロープウェイ', zh: '猫空缆车' },
    lantern:    { ko: '지우펀 스펀 투어', en: 'Jiufen Shifen tour', ja: '九份 十分 ツアー', zh: '九份 十分 一日游' },
    hotspring:  { ko: '베이터우 온천', en: 'Beitou hot spring', ja: '北投温泉', zh: '北投温泉' },
    harbour:    { ko: '지룽 투어', en: 'Keelung tour', ja: '基隆ツアー', zh: '基隆 一日游' },
    family:     { ko: '잉거 도자기 체험', en: 'Yingge pottery', ja: '鶯歌 陶芸体験', zh: '莺歌 陶艺体验' }
  };

  var TX = {
    ko: {
      kicker: 'Klook · 제휴',
      cityTitle: function (n) { return n + '의 투어·티켓'; },
      cityBody: '이 코스에서 만나는 곳들을 미리 예약할 수 있어요 — 101 전망대, 공항철도, 온천, 지우펀 투어처럼 줄 서기 전에 사 두면 좋은 것들입니다.',
      themeTitle: function (n) { return '클룩에서 둘러보는 ' + n; },
      themeBody: '이 테마의 코스와 어울리는 투어·티켓을 클룩에서 한 번에 찾아볼 수 있어요.',
      cta: '클룩에서 보기',
      note: '제휴 링크입니다 — 이 링크로 예약하면 단비랩에 수수료가 들어오고, 예약 가격은 같습니다.'
    },
    en: {
      kicker: 'Klook partner',
      cityTitle: function (n) { return n + ' tours & tickets'; },
      cityBody: 'Book the stops of this day before you go — the 101 observatory, airport trains, hot springs, a Jiufen tour: the things worth buying before you queue.',
      themeTitle: function (n) { return n + ' on Klook'; },
      themeBody: 'Tours and tickets that go with this theme, in one search.',
      cta: 'See on Klook',
      note: 'Affiliate link — booking through it sends Danbi Lab a small commission, and your price stays the same.'
    },
    ja: {
      kicker: 'Klook 提携',
      cityTitle: function (n) { return n + 'のツアー・チケット'; },
      cityBody: 'このコースで訪れる場所を先に予約できます。101の展望台、空港鉄道、温泉、九份ツアーなど、並ぶ前に買っておきたいもの。',
      themeTitle: function (n) { return '「' + n + '」をKlookで'; },
      themeBody: 'このテーマのコースに合うツアー・チケットをKlookでまとめて探せます。',
      cta: 'Klookで見る',
      note: '提携リンクです — ここから予約するとDanbiLabに手数料が入りますが、予約の金額は変わりません。'
    },
    zh: {
      kicker: 'Klook 合作',
      cityTitle: function (n) { return n + '的门票与行程'; },
      cityBody: '把这条路线上的门票先订好——101观景台、机场捷运、温泉、九份一日游，排队之前先买好更省时间。',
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
