  /* ======================================================================
     1. 지도에 세울 곳 — 실제 위도·경도, 조형물, 라벨 자리
     ====================================================================== */
  /* off: 조형물을 핀에서 얼마나 비껴 둘지(지도 단위), lbl: 라벨을 어느 쪽에 붙일지(px) */
  var PLACES = [
    { id: 'tokyo',   lat: 35.6812, lon: 139.7671, model: 'tokyo',    off: [ 1.5, -0.4], rot: -0.26, lbl: [ 26, -12] },
    { id: 'osaka',   lat: 34.7024, lon: 135.4959, model: 'osaka',    off: [-1.5, -0.5], rot:  0.30, lbl: [-26,  10] },
    { id: 'kyoto',   lat: 34.9858, lon: 135.7588, model: 'kyoto',    off: [ 1.3,  0.6], rot:  0.16, lbl: [ 24,  16] },
    { id: 'fukuoka', lat: 33.5904, lon: 130.4017, model: 'fukuoka',  off: [-1.2, -0.6], rot: -0.34, lbl: [-24, -14] },
    { id: 'sapporo', lat: 43.0687, lon: 141.3508, model: 'sapporo',  off: [ 1.4,  0.4], rot:  0.22, lbl: [ 26,   8] }
  ];

  /* 바다 이름 — 지도 여백을 채우는 지명 */
  var SEAS = [
    { lat: 40.60, lon: 136.10 },
    { lat: 34.70, lon: 143.40 },
    { lat: 31.90, lon: 128.30 }
  ];

  /* 이 도시에서 함께 볼 만한 테마 (assets/themes.js 의 id) */
  var CITY_THEMES = {
    tokyo:   ['night', 'anime', 'food'],
    osaka:   ['food', 'first', 'night'],
    kyoto:   ['heritage', 'onsen', 'food'],
    fukuoka: ['food', 'onsen', 'first'],
    sapporo: ['hokkaido', 'food', 'night']
  };
