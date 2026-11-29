/* ==========================================================================
   WORLD PLAYGROUND — small line icons for ten countries
   64×64, single colour, stroke only — used by the souvenir maker, the memory
   game and the name card.
   ========================================================================== */
(function () {
  'use strict';

  function svg(inner) {
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + inner + '</svg>';
  }

  var PLACES = [
    {
      code: 'KR', accent: '#D8505C', soft: '#FFE3DA',
      name: { en: 'Korea', ko: '대한민국' }, city: { en: 'Seoul', ko: '서울' },
      landmark: { en: 'Gyeongbokgung', ko: '경복궁' },
      icon: svg('<path d="M6 27 32 13l26 14"/><path d="M10 27h44"/><rect x="16" y="30" width="7" height="22" rx="1"/><rect x="41" y="30" width="7" height="22" rx="1"/><path d="M23 52V38a9 9 0 0 1 18 0v14"/><path d="M6 55h52"/>')
    },
    {
      code: 'JP', accent: '#B33A3A', soft: '#FFE1E1',
      name: { en: 'Japan', ko: '일본' }, city: { en: 'Tokyo', ko: '도쿄' },
      landmark: { en: 'Sensō-ji', ko: '센소지' },
      icon: svg('<path d="M8 22c8-4 16-6 24-6s16 2 24 6"/><path d="M11 22v33M53 22v33"/><path d="M14 31h36"/><path d="M18 31v24M46 31v24"/><path d="M20 15h24"/>')
    },
    {
      code: 'SG', accent: '#1F7A8C', soft: '#DDF1F2',
      name: { en: 'Singapore', ko: '싱가포르' }, city: { en: 'Singapore', ko: '싱가포르' },
      landmark: { en: 'Marina Bay Sands', ko: '마리나베이샌즈' },
      icon: svg('<path d="M6 25c8-5 16-7 26-7s18 2 26 7l-3 6c-7-4-14-6-23-6s-16 2-23 6z"/><path d="M12 31v24M24 28v27M40 28v27M52 31v24"/><path d="M6 57h52"/>')
    },
    {
      code: 'TW', accent: '#2F6E5E', soft: '#DDF0E6',
      name: { en: 'Taiwan', ko: '대만' }, city: { en: 'Taipei', ko: '타이베이' },
      landmark: { en: 'Taipei 101', ko: '타이베이 101' },
      icon: svg('<path d="M24 57V49h16v8"/><path d="M25 49 27 41h10l2 8"/><path d="M27 41l1.6-8h6.8l1.6 8"/><path d="M28.6 33l1.4-8h4.6l1.4 8"/><path d="M30 25l1-7h2l1 7"/><path d="M32 18v-6"/><path d="M14 57h36"/>')
    },
    {
      code: 'VN', accent: '#C0552F', soft: '#FDE6D8',
      name: { en: 'Vietnam', ko: '베트남' }, city: { en: 'Hanoi', ko: '하노이' },
      landmark: { en: 'Hoàn Kiếm Lake', ko: '호안끼엠 호수' },
      icon: svg('<path d="M8 38 32 12l24 26"/><path d="M4 40c10 4 18 6 28 6s18-2 28-6"/><path d="M20 50c8 3 16 3 24 0"/><path d="M12 57h40"/>')
    },
    {
      code: 'FR', accent: '#3D5A80', soft: '#E2EAF4',
      name: { en: 'France', ko: '프랑스' }, city: { en: 'Paris', ko: '파리' },
      landmark: { en: 'Eiffel Tower', ko: '에펠탑' },
      icon: svg('<path d="M18 57c3-10 7-20 10-30h8c3 10 7 20 10 30"/><path d="M28 27h8l-2-9h-4z"/><path d="M32 18V9"/><path d="M20 40h24"/><path d="M26 30h12"/><path d="M12 57h40"/>')
    },
    {
      code: 'IN', accent: '#C2185B', soft: '#FBE0E9',
      name: { en: 'India', ko: '인도' }, city: { en: 'Agra', ko: '아그라' },
      landmark: { en: 'Taj Mahal', ko: '타지마할' },
      icon: svg('<path d="M20 57V38a12 12 0 0 1 24 0v19"/><path d="M32 26v-6"/><path d="M27 20a5 5 0 0 1 10 0"/><rect x="8" y="38" width="6" height="19" rx="2"/><rect x="50" y="38" width="6" height="19" rx="2"/><path d="M20 44h24"/><path d="M6 57h52"/>')
    },
    {
      code: 'MA', accent: '#1E7A5F', soft: '#DCF0E7',
      name: { en: 'Morocco', ko: '모로코' }, city: { en: 'Marrakech', ko: '마라케시' },
      landmark: { en: 'Koutoubia', ko: '쿠투비아' },
      icon: svg('<rect x="22" y="20" width="20" height="37" rx="2"/><path d="M22 27h20"/><path d="M26 34h4v7h-4zM34 34h4v7h-4z"/><path d="M32 12v8"/><path d="M14 57h36"/><path d="M18 57V48h28v9"/>')
    },
    {
      code: 'GB-SCT', accent: '#2F4B3C', soft: '#E0EBE2',
      name: { en: 'Scotland', ko: '스코틀랜드' }, city: { en: 'Edinburgh', ko: '에든버러' },
      landmark: { en: 'Edinburgh Castle', ko: '에든버러 성' },
      icon: svg('<path d="M10 57V28h8v-6h6v6h8v-6h6v6h8v-6h6v29"/><path d="M26 57V42h12v15"/><path d="M8 57h48"/><path d="M32 22V8l10 4-10 4"/>')
    },
    {
      code: 'MX', accent: '#B5651D', soft: '#FBEBD8',
      name: { en: 'Mexico', ko: '멕시코' }, city: { en: 'Mexico City', ko: '멕시코시티' },
      landmark: { en: 'Chichén Itzá', ko: '치첸이트사' },
      icon: svg('<path d="M32 12v6"/><path d="M26 18h12v6H26z"/><path d="M21 24h22v6H21z"/><path d="M16 30h32v6H16z"/><path d="M11 36h42v6H11z"/><path d="M6 42h52v6H6z"/><path d="M6 57h52"/><path d="M28 48h8v9h-8z"/>')
    }
  ];

  window.WPArtIcons = {
    PLACES: PLACES,
    icon: function (code, color) {
      var p = PLACES.filter(function (x) { return x.code === code; })[0] || PLACES[0];
      return p.icon.replace('<svg ', '<svg style="color:' + (color || p.accent) + '" ');
    }
  };
})();
