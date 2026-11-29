  /* ======================================================================
     1. 지도에 세울 곳 — 실제 위도·경도, 조형물, 라벨 자리
     ====================================================================== */
  /* off: 조형물을 핀에서 얼마나 비껴 둘지(지도 단위), lbl: 라벨을 어느 쪽에 붙일지(px) */
  var PLACES = [
    { id: 'hanoi',    lat: 21.0285, lon: 105.8542, model: 'hanoi',    off: [ 1.55,  0.55], rot: -0.30, lbl: [ 30,  -10] },
    { id: 'danang',   lat: 16.0544, lon: 108.2022, model: 'danang',   off: [ 1.35, -0.55], rot:  0.26, lbl: [ 28,   14] },
    { id: 'hcmc',     lat: 10.7769, lon: 106.7009, model: 'hcmc',     off: [-1.35,  0.62], rot:  0.34, lbl: [-30,   -6] },
    { id: 'nhatrang', lat: 12.2388, lon: 109.1967, model: 'nhatrang', off: [ 1.30,  0.45], rot: -0.24, lbl: [ 28,    8] },
    { id: 'phuquoc',  lat: 10.2200, lon: 103.9600, model: 'phuquoc',  off: [-1.20,  0.30], rot:  0.18, ms: 0.82, lbl: [-30,   10] }
  ];

  /* 바다 이름 — 지도 여백을 채우는 지명 (동·서·남) */
  var SEAS = [
    { lat: 13.90, lon: 110.40 },
    { lat: 20.55, lon: 103.05 },
    { lat: 7.90, lon: 107.40 },
    { lat: 21.05, lon: 109.75 }
  ];

  /* 이 도시에서 함께 볼 만한 테마 (assets/themes.js 의 id) */
  var CITY_THEMES = {
    hanoi:    ['food', 'cafe', 'night'],
    danang:   ['tour', 'beach', 'night'],
    hcmc:     ['food', 'cafe', 'night'],
    nhatrang: ['beach', 'family', 'healing'],
    phuquoc:  ['beach', 'healing', 'family']
  };
