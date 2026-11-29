  /* ======================================================================
     1. 지도에 세울 곳 — 실제 위도·경도, 조형물, 라벨 자리
     ====================================================================== */
  /* off: 조형물을 핀에서 얼마나 비껴 둘지(지도 단위), lbl: 라벨을 어느 쪽에 붙일지(px) */
  var PLACES = [
    { id: 'taipei',   lat: 25.0330, lon: 121.5654, model: 'taipei',   off: [-1.35,  0.75], rot:  0.20, lbl: [-30, -14] },
    { id: 'jiufen',   lat: 25.1096, lon: 121.8446, model: 'jiufen',   off: [ 1.15,  0.45], rot: -0.26, lbl: [ 30,  -8] },
    { id: 'taichung', lat: 24.1477, lon: 120.6736, model: 'taichung', off: [-1.45,  0.35], rot:  0.30, lbl: [-32,  10] },
    { id: 'kaohsiung', lat: 22.6273, lon: 120.3014, model: 'kaohsiung', off: [-1.30, -0.55], rot: -0.22, lbl: [-32, -12] },
    { id: 'hualien',  lat: 23.9911, lon: 121.6111, model: 'hualien',  off: [ 1.25, -0.30], rot:  0.16, lbl: [ 30,  12] }
  ];

  /* 바다 이름 — 지도 여백을 채우는 지명 */
  var SEAS = [
    { lat: 24.30, lon: 119.55 },
    { lat: 23.10, lon: 122.55 },
    { lat: 21.65, lon: 121.10 },
    { lat: 26.05, lon: 121.40 }
  ];

  /* 이 도시에서 함께 볼 만한 테마 (assets/themes.js 의 id) */
  var CITY_THEMES = {
    taipei: ['first', 'nightmarket', 'tea', 'family'],
    jiufen: ['lantern', 'tea'],
    taichung: ['nightmarket', 'family'],
    kaohsiung: ['nightmarket', 'harbour'],
    hualien: ['hotspring']
  };
