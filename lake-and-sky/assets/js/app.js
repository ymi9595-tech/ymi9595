/* =========================================================
   LAKE & SKY — app.js
   Everything runs in the browser. No personal data is sent.
   ========================================================= */
(function () {
  'use strict';

  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var html = document.documentElement;

  /* ---------------------------------------------------------
     Language
     --------------------------------------------------------- */
  var lang = 'kr';
  try { lang = localStorage.getItem('ls-lang') || 'kr'; } catch (e) {}
  var listeners = [];
  var META = {
    kr: {
      title: 'LAKE & SKY — 호수와 하늘 사이, 잠시 머무는 시간 | 안성 금광저수지 전망 카페 콘셉트',
      desc: '안성 금광저수지와 금광호수 하늘전망대를 마주하는 전망 카페 \'LAKE & SKY\' 건축 콘셉트 시안. 지금의 호수 풍경, 사계절, 오늘의 일출·일몰, 안성 여행 코스까지.'
    },
    en: {
      title: 'LAKE & SKY — A moment above the lake | Geumgwang Reservoir, Anseong',
      desc: 'An architectural concept for a view café facing Geumgwang Reservoir and the Anseong sky observatory — the lake now, the four seasons, today\'s sunrise and sunset, and a day out in Anseong.'
    }
  };
  function setLang(l) {
    lang = l;
    html.setAttribute('data-lang', l);
    html.setAttribute('lang', l === 'kr' ? 'ko' : 'en');
    document.title = META[l].title;
    var md = document.querySelector('meta[name="description"]');
    if (md) md.setAttribute('content', META[l].desc);
    $$('[data-lang-btn]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-lang-btn') === l));
    });
    try { localStorage.setItem('ls-lang', l); } catch (e) {}
    listeners.forEach(function (fn) { try { fn(); } catch (e) {} });
  }
  $$('[data-lang-btn]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-lang-btn')); });
  });
  if (lang !== 'kr') setLang(lang);

  /* ---------------------------------------------------------
     Header + drawer
     --------------------------------------------------------- */
  var header = $('#siteHeader');
  function onScroll() {
    if (window.scrollY > 48) header.classList.add('is-solid');
    else header.classList.remove('is-solid');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var drawer = $('#drawer'), openBtn = $('#drawerOpen'), closeBtn = $('#drawerClose');
  drawer.setAttribute('inert', '');
  function openDrawer() {
    drawer.removeAttribute('inert');
    drawer.setAttribute('aria-hidden', 'false');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }
  function closeDrawer() {
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    openBtn.focus();
  }
  openBtn.addEventListener('click', openDrawer);
  closeBtn.addEventListener('click', closeDrawer);
  $$('#drawer a').forEach(function (a) { a.addEventListener('click', closeDrawer); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer.getAttribute('aria-hidden') === 'false') closeDrawer();
  });

  /* ---------------------------------------------------------
     Reveal on scroll
     --------------------------------------------------------- */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    $$('[data-reveal]').forEach(function (el) { io.observe(el); });
  } else {
    $$('[data-reveal]').forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------------------------------------------------------
     Sun calculation (NOAA / SunCalc method)
     lat 37.008, lon 127.279 — Geumgwang Reservoir, Anseong
     --------------------------------------------------------- */
  var LAT = 37.008, LON = 127.279;
  var RAD = Math.PI / 180, DAY_MS = 86400000, J1970 = 2440588, J2000 = 2451545;

  function toJulian(d) { return d.valueOf() / DAY_MS - 0.5 + J1970; }
  function fromJulian(j) { return new Date((j + 0.5 - J1970) * DAY_MS); }

  function sunTimes(date) {
    var lw = RAD * -LON, phi = RAD * LAT;
    var d = toJulian(date) - J2000;
    var n = Math.round(d - 0.0009 - lw / (2 * Math.PI));
    var ds = 0.0009 + lw / (2 * Math.PI) + n;
    var M = RAD * (357.5291 + 0.98560028 * ds);
    var C = RAD * (1.9148 * Math.sin(M) + 0.02 * Math.sin(2 * M) + 0.0003 * Math.sin(3 * M));
    var P = RAD * 102.9372;
    var L = M + C + P + Math.PI;
    var dec = Math.asin(Math.sin(L) * Math.sin(RAD * 23.4397));
    var Jt = J2000 + ds + 0.0053 * Math.sin(M) - 0.0069 * Math.sin(2 * L);
    var cosH = (Math.sin(RAD * -0.833) - Math.sin(phi) * Math.sin(dec)) / (Math.cos(phi) * Math.cos(dec));
    var H = Math.acos(Math.max(-1, Math.min(1, cosH)));
    return {
      rise: fromJulian(Jt - H / (2 * Math.PI)),
      noon: fromJulian(Jt),
      set: fromJulian(Jt + H / (2 * Math.PI))
    };
  }

  function kst(date) {
    return new Date(date.getTime() + 9 * 3600 * 1000);
  }
  function fmtHM(date) {
    var k = kst(date);
    var h = k.getUTCHours(), m = k.getUTCMinutes();
    return (h < 10 ? '0' : '') + h + ':' + (m < 10 ? '0' : '') + m;
  }
  function fmtDur(ms) {
    if (ms < 0) ms = 0;
    var total = Math.floor(ms / 60000);
    var h = Math.floor(total / 60), m = total % 60;
    if (lang === 'kr') return (h > 0 ? h + '시간 ' : '') + m + '분';
    if (h > 0) return h + 'h ' + m + 'm';
    return m + ' min';
  }

  var todaySun = null;
  function paintSun() {
    var now = new Date();
    var t = sunTimes(now);
    todaySun = t;

    var lengthMs = t.set - t.rise;
    var lh = Math.floor(lengthMs / 3600000), lm = Math.round((lengthMs % 3600000) / 60000);

    $('#sunRise').textContent = fmtHM(t.rise);
    $('#sunSet').textContent = fmtHM(t.set);
    $('#sunGolden').textContent = fmtHM(new Date(t.set.getTime() - 30 * 60000));
    $('#sunLength').textContent = lh + (lang === 'kr' ? '시간 ' : 'h ') + lm + (lang === 'kr' ? '분' : 'm');

    $('#barRise').textContent = fmtHM(t.rise);
    $('#barNoon').textContent = fmtHM(t.noon);
    $('#barSet').textContent = fmtHM(t.set);

    $('#heroSunset').textContent = fmtHM(t.set);
    $('#heroSunsetEn').textContent = fmtHM(t.set);
    $('#drawerSunset').textContent = fmtHM(t.set);
    $('#drawerGolden').textContent = fmtHM(new Date(t.set.getTime() - 30 * 60000));
    $('#drawerSunsetEn').textContent = fmtHM(t.set);

    var clock = fmtHM(now);
    $('#nowClock').textContent = clock;
    $('#nowClockEn').textContent = clock;

    var pct = Math.max(0, Math.min(1, (now - t.rise) / (t.set - t.rise)));
    $('#dayFill').style.width = (pct * 100) + '%';
    $('#dayDot').style.left = (pct * 100) + '%';

    var golden = new Date(t.set.getTime() - 30 * 60000);
    var cdKr, cdEn;
    if (now < t.rise) {
      cdKr = '일출까지 ' + fmtDur(t.rise - now);
      cdEn = 'Sunrise in ' + fmtDur(t.rise - now);
    } else if (now < golden) {
      cdKr = '골든아워까지 ' + fmtDur(golden - now);
      cdEn = 'Golden hour in ' + fmtDur(golden - now);
    } else if (now < t.set) {
      cdKr = '일몰까지 ' + fmtDur(t.set - now);
      cdEn = 'Sunset in ' + fmtDur(t.set - now);
    } else {
      cdKr = '오늘 해가 졌습니다 · 내일 일출 ' + fmtHM(sunTimes(new Date(now.getTime() + DAY_MS)).rise);
      cdEn = 'The sun has set · sunrise tomorrow ' + fmtHM(sunTimes(new Date(now.getTime() + DAY_MS)).rise);
    }
    $('#countdownText').textContent = cdKr;
    $('#countdownTextEn').textContent = cdEn;

    paintSlotTimes();
  }

  /* ---------------------------------------------------------
     Live board (time-of-day)
     --------------------------------------------------------- */
  var currentSlot = 'day', manualSlot = false;
  function slotForNow() {
    var now = new Date(), t = todaySun || sunTimes(now);
    var dawnStart = t.rise.getTime() - 90 * 60000;
    var dawnEnd = t.rise.getTime() + 75 * 60000;
    var goldenStart = t.set.getTime() - 45 * 60000;
    var goldenEnd = t.set.getTime() + 25 * 60000;
    var n = now.getTime();
    if (n >= dawnStart && n < dawnEnd) return 'dawn';
    if (n >= goldenStart && n < goldenEnd) return 'golden';
    if (n >= dawnEnd && n < goldenStart) return 'day';
    return 'night';
  }
  function paintSlotTimes() {
    var t = todaySun || sunTimes(new Date());
    var map = {
      dawn: fmtHM(new Date(t.rise.getTime() - 30 * 60000)),
      day: fmtHM(t.noon),
      golden: fmtHM(new Date(t.set.getTime() - 30 * 60000)),
      night: '21:00'
    };
    Object.keys(map).forEach(function (k) {
      var el = $('[data-slot-time="' + k + '"]');
      if (el) el.textContent = map[k];
    });
  }
  function showSlot(slot, fromUser) {
    currentSlot = slot;
    if (fromUser) manualSlot = true;
    $$('#liveMedia figure').forEach(function (f) {
      f.classList.toggle('is-active', f.getAttribute('data-slot') === slot);
    });
    $$('[data-slot-btn]').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-slot-btn') === slot);
      b.setAttribute('aria-selected', String(b.getAttribute('data-slot-btn') === slot));
    });
  }
  $$('[data-slot-btn]').forEach(function (b) {
    b.addEventListener('click', function () { showSlot(b.getAttribute('data-slot-btn'), true); });
  });

  /* ---------------------------------------------------------
     Weather — Open-Meteo (no key, no personal data)
     --------------------------------------------------------- */
  var WMO = {
    0: ['맑음', 'Clear'], 1: ['대체로 맑음', 'Mainly clear'], 2: ['구름 조금', 'Partly cloudy'],
    3: ['흐림', 'Overcast'], 45: ['안개', 'Fog'], 48: ['서리 안개', 'Rime fog'],
    51: ['약한 이슬비', 'Light drizzle'], 53: ['이슬비', 'Drizzle'], 55: ['진한 이슬비', 'Dense drizzle'],
    56: ['어는 이슬비', 'Freezing drizzle'], 57: ['어는 이슬비', 'Freezing drizzle'],
    61: ['약한 비', 'Light rain'], 63: ['비', 'Rain'], 65: ['강한 비', 'Heavy rain'],
    66: ['어는 비', 'Freezing rain'], 67: ['어는 비', 'Freezing rain'],
    71: ['약한 눈', 'Light snow'], 73: ['눈', 'Snow'], 75: ['많은 눈', 'Heavy snow'], 77: ['싸락눈', 'Snow grains'],
    80: ['약한 소나기', 'Light showers'], 81: ['소나기', 'Showers'], 82: ['강한 소나기', 'Violent showers'],
    85: ['소나기 눈', 'Snow showers'], 86: ['강한 소나기 눈', 'Heavy snow showers'],
    95: ['천둥번개', 'Thunderstorm'], 96: ['우박 동반 뇌우', 'Thunderstorm with hail'], 99: ['강한 뇌우', 'Severe thunderstorm']
  };
  var ICONS = { clear: '☀', part: '◑', cloud: '☁', fog: '≋', rain: '☂', snow: '❄', storm: '⚡' };
  function iconFor(code) {
    if (code === 0) return ICONS.clear;
    if (code <= 2) return ICONS.part;
    if (code === 3) return ICONS.cloud;
    if (code <= 48) return ICONS.fog;
    if (code <= 67) return ICONS.rain;
    if (code <= 77) return ICONS.snow;
    if (code <= 82) return ICONS.rain;
    if (code <= 86) return ICONS.snow;
    return ICONS.storm;
  }
  var wx = null, wxError = false, wxStamp = 0, wxTries = 0;

  function readCache() {
    try {
      var raw = localStorage.getItem('ls-wx');
      if (!raw) return null;
      var o = JSON.parse(raw);
      if (!o || typeof o.temp !== 'number') return null;
      if (Date.now() - o.at > 6 * 3600 * 1000) return null;
      return o;
    } catch (e) { return null; }
  }
  function writeCache(o) {
    try { localStorage.setItem('ls-wx', JSON.stringify(o)); } catch (e) {}
  }

  function paintWeather() {
    var desc = $('#wxDesc');
    if (!wx && !wxError) {
      desc.textContent = lang === 'kr' ? '안성 금광면 · 불러오는 중' : 'Geumgwang, Anseong · loading';
      return;
    }
    if (!wx) {
      $('#wxTemp').textContent = '—';
      desc.textContent = lang === 'kr' ? '날씨를 불러오지 못했습니다' : 'Weather unavailable';
      $('#wxWind').textContent = '—';
      $('#wxHum').textContent = '—';
      $('#wxCloud').textContent = '—';
      $('#wxIcon').textContent = '◌';
      return;
    }
    var row = WMO[wx.code] || ['—', '—'];
    $('#wxTemp').textContent = Math.round(wx.temp) + '°';
    desc.textContent = (lang === 'kr' ? '안성 금광면 · ' : 'Geumgwang · ') + row[lang === 'kr' ? 0 : 1];
    $('#wxWind').textContent = Math.round(wx.wind) + ' m/s';
    $('#wxHum').textContent = Math.round(wx.hum) + '%';
    $('#wxCloud').textContent = Math.round(wx.cloud) + '%';
    $('#wxIcon').textContent = iconFor(wx.code);
    var note = $('#wxNote');
    if (note) {
      if (wx.cached) {
        var k = kst(new Date(wx.at));
        var hh = ('0' + k.getUTCHours()).slice(-2), mm = ('0' + k.getUTCMinutes()).slice(-2);
        note.textContent = lang === 'kr'
          ? '최근 관측 ' + hh + ':' + mm + ' · Open-Meteo'
          : 'Last reading ' + hh + ':' + mm + ' · Open-Meteo';
      } else {
        note.textContent = lang === 'kr' ? '실시간 · 10분마다 갱신 · Open-Meteo' : 'Live · updated every 10 min · Open-Meteo';
      }
    }
  }
  function loadWeather() {
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' + LAT + '&longitude=' + LON +
      '&current=temperature_2m,relative_humidity_2m,weather_code,cloud_cover,wind_speed_10m' +
      '&timezone=Asia%2FSeoul';
    fetch(url, { cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.json(); })
      .then(function (d) {
        var c = d && d.current;
        if (!c || typeof c.temperature_2m !== 'number') throw new Error('shape');
        wx = { temp: c.temperature_2m, hum: c.relative_humidity_2m, code: c.weather_code, cloud: c.cloud_cover, wind: c.wind_speed_10m, at: Date.now(), cached: false };
        wxError = false; wxTries = 0;
        writeCache(wx);
        paintWeather();
      })
      .catch(function () {
        wxTries++;
        var c = readCache();
        if (c && !wx) { wx = c; wx.cached = true; wxError = false; paintWeather(); }
        if (wxTries < 3) {
          setTimeout(loadWeather, 2500 * wxTries);
        } else if (!wx) {
          wxError = true; paintWeather();
        }
      });
  }
  listeners.push(paintWeather);

  /* ---------------------------------------------------------
     Seasons
     --------------------------------------------------------- */
  var SEASONS = {
    spring: {
      en: 'Spring', title: ['봄', 'Spring'],
      desc: ['물가의 벚꽃이 먼저 피고, 둘레길이 분홍빛으로 길을 엽니다. 바람이 잦아든 오전 아홉 시 전이 가장 고요합니다.',
             'Blossom opens by the water first, and the path turns pink. Before nine in the morning, when the wind drops, it is quietest.'],
      peak: ['4월 초 · 벚꽃', 'Early April · blossom'],
      light: ['06:30 — 09:00', '06:30 — 09:00'],
      seat: ['테라스 끝, 물가 쪽', 'End of the terrace, by the water']
    },
    summer: {
      en: 'Summer', title: ['여름', 'Summer'],
      desc: ['짙은 녹음이 호수를 감싸고, 정오의 물빛은 짙은 청록으로 바뀝니다. 해가 긴 계절이라 노을은 저녁 일곱 시를 넘어서까지 이어집니다.',
             'Deep green closes around the lake and the noon water turns a dark teal. The days are long, and the light holds past seven.'],
      peak: ['7월 중순 · 짙은 녹음', 'Mid-July · deep green'],
      light: ['18:00 — 20:00', '18:00 — 20:00'],
      seat: ['그늘 진 라운지', 'The shaded lounge']
    },
    autumn: {
      en: 'Autumn', title: ['가을', 'Autumn'],
      desc: ['금북정맥의 능선이 붉게 물들면 호수는 거울이 됩니다. 바람 없는 아침, 물 위의 단풍이 가장 선명합니다.',
             'When the ridges turn red the lake becomes a mirror. On a still morning the colour on the water is sharpest.'],
      peak: ['10월 말 — 11월 초 · 단풍', 'Late Oct – early Nov · foliage'],
      light: ['15:30 — 17:00', '15:30 — 17:00'],
      seat: ['2층 창가 좌석', 'Second-floor window seat']
    },
    winter: {
      en: 'Winter', title: ['겨울', 'Winter'],
      desc: ['눈이 내린 날의 호수는 소리가 사라집니다. 낮은 해가 길게 비스듬히 들어와 테라스 바닥을 밝힙니다.',
             'On a snowy day the lake loses its sound. The low sun comes in sideways and lights the terrace floor.'],
      peak: ['1월 · 설경', 'January · snow'],
      light: ['15:00 — 16:30', '15:00 — 16:30'],
      seat: ['큰 창 앞', 'By the tall window']
    }
  };
  var seasonNow = 'spring';

  function paintSeason(key) {
    seasonNow = key;
    var s = SEASONS[key], i = lang === 'kr' ? 0 : 1;
    $$('[data-season-img]').forEach(function (img) {
      img.classList.toggle('is-active', img.getAttribute('data-season-img') === key);
    });
    $$('[data-season]').forEach(function (b) {
      b.setAttribute('aria-selected', String(b.getAttribute('data-season') === key));
    });
    $('[data-season-en]').textContent = s.en;
    $('[data-season-title]').textContent = s.title[i];
    $('[data-season-desc]').textContent = s.desc[i];
    $('[data-season-peak]').textContent = s.peak[i];
    $('[data-season-light]').textContent = s.light[i];
    $('[data-season-seat]').textContent = s.seat[i];
  }
  $$('[data-season]').forEach(function (b) {
    b.addEventListener('click', function () { paintSeason(b.getAttribute('data-season')); });
  });
  listeners.push(function () { paintSeason(seasonNow); });
  function seasonOfMonth(m) {
    if (m >= 3 && m <= 5) return 'spring';
    if (m >= 6 && m <= 8) return 'summer';
    if (m >= 9 && m <= 11) return 'autumn';
    return 'winter';
  }
  seasonNow = seasonOfMonth(kst(new Date()).getUTCMonth() + 1);

  /* ---------------------------------------------------------
     Gallery filter + lightbox
     --------------------------------------------------------- */
  var items = $$('.gal-item');
  $$('.gal-filters button').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      $$('.gal-filters button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      items.forEach(function (it) {
        var show = f === 'all' || it.getAttribute('data-cat') === f;
        it.classList.toggle('hide', !show);
      });
    });
  });

  var lb = $('#lightbox'), lbImg = $('#lbImg'), lbCap = $('#lbCap'), lbCount = $('#lbCount');
  var list = [], idx = 0;
  function visibleItems() { return items.filter(function (it) { return !it.classList.contains('hide'); }); }
  function openLb(it) {
    list = visibleItems();
    idx = list.indexOf(it);
    paintLb();
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function paintLb() {
    if (!list.length) return;
    idx = (idx + list.length) % list.length;
    var it = list[idx], img = it.querySelector('img');
    lbImg.src = img.getAttribute('src');
    lbImg.alt = img.getAttribute('alt') || '';
    lbCap.textContent = it.getAttribute(lang === 'kr' ? 'data-caption-kr' : 'data-caption-en') || '';
    lbCount.textContent = (idx + 1) + ' / ' + list.length;
  }
  function closeLb() { lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; }
  items.forEach(function (it) { it.addEventListener('click', function () { openLb(it); }); });
  $('#lbClose').addEventListener('click', closeLb);
  $('#lbPrev').addEventListener('click', function () { idx--; paintLb(); });
  $('#lbNext').addEventListener('click', function () { idx++; paintLb(); });
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  document.addEventListener('keydown', function (e) {
    if (lb.getAttribute('aria-hidden') !== 'false') return;
    if (e.key === 'Escape') closeLb();
    if (e.key === 'ArrowLeft') { idx--; paintLb(); }
    if (e.key === 'ArrowRight') { idx++; paintLb(); }
  });
  listeners.push(function () { if (lb.getAttribute('aria-hidden') === 'false') paintLb(); });

  /* ---------------------------------------------------------
     Reservation draft (local only — nothing is sent)
     --------------------------------------------------------- */
  var form = $('#draftForm'), draftBox = $('#draftBox'), draftText = $('#draftText');
  function localizeForm() {
    var sel = $('#fType');
    if (sel) {
      Array.prototype.forEach.call(sel.options, function (o) {
        if (!o.getAttribute('data-kr')) o.setAttribute('data-kr', o.textContent);
        o.textContent = lang === 'kr' ? o.getAttribute('data-kr') : (o.getAttribute('data-en') || o.getAttribute('data-kr'));
      });
    }
    var note = $('#fNote');
    if (note) {
      note.placeholder = lang === 'kr'
        ? '예: 노을 시간에 맞춰 테라스를 쓰고 싶습니다.'
        : 'e.g. We would like the terrace at sunset.';
    }
  }
  listeners.push(localizeForm);
  localizeForm();
  function fmtDate(v) {
    if (!v) return lang === 'kr' ? '날짜 미정' : 'date to be decided';
    var d = new Date(v + 'T00:00:00+09:00');
    if (isNaN(d)) return v;
    if (lang === 'kr') return kst(d).getUTCFullYear() + '년 ' + (kst(d).getUTCMonth() + 1) + '월 ' + kst(d).getUTCDate() + '일';
    var months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    return months[kst(d).getUTCMonth()] + ' ' + kst(d).getUTCDate() + ', ' + kst(d).getUTCFullYear();
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var sel = $('#fType');
    var type = sel.options[sel.selectedIndex];
    var typeTxt = lang === 'kr' ? type.value : (type.getAttribute('data-en') || type.value);
    var date = fmtDate($('#fDate').value);
    var people = $('#fPeople').value ? $('#fPeople').value + (lang === 'kr' ? '명' : ' people') : (lang === 'kr' ? '인원 미정' : 'party size to be decided');
    var note = $('#fNote').value.trim();

    var lines;
    if (lang === 'kr') {
      lines = [
        '안녕하세요, LAKE & SKY 문의드립니다.',
        '',
        '· 문의 종류 : ' + typeTxt,
        '· 희망 날짜 : ' + date,
        '· 인원 : ' + people
      ];
      if (note) lines.push('· 하고 싶은 것 : ' + note);
      lines.push('', '가능한 시간과 조건을 알려주시면 감사하겠습니다.', '감사합니다.');
    } else {
      lines = [
        'Hello, I would like to ask about LAKE & SKY.',
        '',
        '· Enquiry : ' + typeTxt,
        '· Preferred date : ' + date,
        '· Party : ' + people
      ];
      if (note) lines.push('· What I have in mind : ' + note);
      lines.push('', 'I would be grateful for availability and terms.', 'Thank you.');
    }
    draftText.value = lines.join('\n');
    draftBox.classList.add('is-open');
    draftText.focus();
    draftText.select();
  });
  $('#copyDraft').addEventListener('click', function () {
    var status = $('#copyStatus');
    var done = function () { status.textContent = lang === 'kr' ? '복사되었습니다' : 'Copied'; setTimeout(function () { status.textContent = ''; }, 2400); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(draftText.value).then(done, function () { draftText.select(); document.execCommand('copy'); done(); });
    } else {
      draftText.select(); document.execCommand('copy'); done();
    }
  });

  /* ---------------------------------------------------------
     Clocks
     --------------------------------------------------------- */
  paintSun();
  paintWeather();
  loadWeather();
  setInterval(function () { paintSun(); }, 30000);
  setInterval(loadWeather, 600000);

  if (!manualSlot) showSlot(slotForNow());
  setInterval(function () { if (!manualSlot) showSlot(slotForNow()); }, 60000);

  listeners.push(paintSun);
  listeners.push(function () { if (!manualSlot) showSlot(slotForNow()); });
  paintSeason(seasonNow);

  /* smooth anchor offset for fixed header */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (id.length < 2) return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      var y = t.getBoundingClientRect().top + window.pageYOffset - (id === '#home' ? 0 : 84);
      window.scrollTo({ top: y, behavior: 'smooth' });
    });
  });
})();
