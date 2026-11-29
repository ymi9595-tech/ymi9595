/* ==========================================================================
   WORLD PLAYGROUND — World Kitchen art
   Six street dishes, each built from separate SVG layers so a visitor can
   place them one tap at a time. Stage is 500×500.
   ========================================================================== */
(function () {
  'use strict';

  function ic(d) {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>';
  }

  var DISHES = [
    /* ------------------------------------------------------------ bibimbap */
    {
      id: 'bibimbap',
      code: 'KR',
      country: { en: 'Korea', ko: '한국' },
      name: { en: 'Bibimbap', ko: '비빔밥' },
      tag: { en: 'stone bowl · rice', ko: '돌솥 · 밥' },
      time: { en: '20 min · serves 1', ko: '20분 · 1인분' },
      vessel: '<ellipse cx="250" cy="352" rx="196" ry="40" fill="#D9CFC4" opacity=".55"/>' +
        '<path d="M74 288c0 64 79 118 176 118s176-54 176-118z" fill="#2C2B33"/>' +
        '<ellipse cx="250" cy="288" rx="176" ry="62" fill="#3B3A44"/>' +
        '<ellipse cx="250" cy="284" rx="158" ry="50" fill="#4C4A56"/>' +
        '<path d="M104 276c26-18 66-26 110-26" fill="none" stroke="#6E6B7A" stroke-width="4" stroke-linecap="round" opacity=".7"/>',
      layers: [
        {
          id: 'rice', name: { en: 'Rice', ko: '밥' },
          icon: ic('<path d="M4 15c3-4 13-4 16 0"/><path d="M5 18h14"/><path d="M9 10c1-2 5-2 6 0"/>'),
          svg: '<g><ellipse cx="250" cy="282" rx="104" ry="38" fill="#FFFCF2"/>' +
            '<ellipse cx="250" cy="276" rx="90" ry="30" fill="#FFFFFF"/>' +
            '<g fill="#F2EBD9"><circle cx="210" cy="272" r="2.4"/><circle cx="238" cy="266" r="2"/><circle cx="268" cy="274" r="2.4"/><circle cx="290" cy="268" r="2"/></g></g>'
        },
        {
          id: 'spinach', name: { en: 'Spinach namul', ko: '시금치 나물' },
          icon: ic('<path d="M12 20c0-6 0-10 0-14"/><path d="M12 12c-4 0-6-2-6-5 4 0 6 2 6 5z"/><path d="M12 9c4 0 6-2 6-5-4 0-6 2-6 5z"/>'),
          svg: '<g transform="translate(168 268)"><g fill="#2F7A46">' +
            '<path d="M0 0c-14-10-14-22 2-26 10-2 16 6 14 14-2 8-8 14-16 12z"/>' +
            '<path d="M18 6c-12-4-16-16-4-24 10-6 20 0 20 8s-6 16-16 16z"/>' +
            '<path d="M-2 14c-14 0-20-10-10-20 8-8 20-4 22 4s-4 16-12 16z"/></g></g>'
        },
        {
          id: 'sprouts', name: { en: 'Bean sprouts', ko: '콩나물' },
          icon: ic('<path d="M7 20V9M12 20V7M17 20v-11"/><circle cx="7" cy="8" r="1.6"/><circle cx="12" cy="6" r="1.6"/><circle cx="17" cy="8" r="1.6"/>'),
          svg: '<g transform="translate(300 258)">' +
            '<g stroke="#F4EEDC" stroke-width="3.4" stroke-linecap="round">' +
            '<path d="M0 22c2-10 1-18-1-24"/><path d="M10 24c2-9 2-18 0-26"/><path d="M20 22c2-8 1-16-2-22"/><path d="M-8 20c2-8 0-14-3-18"/><path d="M28 20c1-6 0-12-3-16"/></g>' +
            '<g fill="#E8D98F"><circle cx="-1" cy="-3" r="3"/><circle cx="10" cy="-3" r="3"/><circle cx="18" cy="0" r="2.6"/><circle cx="-11" cy="2" r="2.4"/><circle cx="25" cy="4" r="2.2"/></g></g>'
        },
        {
          id: 'carrot', name: { en: 'Carrot', ko: '당근' },
          icon: ic('<path d="M4 20l9-9"/><path d="M13 11c2-3 6-4 7-3s-1 5-4 6z"/><path d="M6 18l3 2"/>'),
          svg: '<g transform="translate(214 244) rotate(-8)">' +
            '<g fill="#F08A2E"><rect x="0" y="0" width="46" height="6" rx="3"/><rect x="6" y="10" width="44" height="6" rx="3"/><rect x="-4" y="20" width="40" height="6" rx="3"/><rect x="12" y="30" width="46" height="6" rx="3"/></g></g>'
        },
        {
          id: 'mushroom', name: { en: 'Shiitake', ko: '표고버섯' },
          icon: ic('<path d="M4 13c0-5 3.6-8 8-8s8 3 8 8z"/><path d="M10 13v7h4v-7"/>'),
          svg: '<g transform="translate(176 316)">' +
            '<g fill="#8A6042"><path d="M0 8c-2-12 6-20 16-18s16 12 12 20z"/><path d="M30 12c-2-10 4-18 14-16s14 10 10 18z"/><path d="M-16 16c-2-9 4-16 12-14s12 9 9 16z"/></g>' +
            '<g fill="#C89A72" opacity=".8"><ellipse cx="14" cy="2" rx="9" ry="3"/><ellipse cx="43" cy="6" rx="7" ry="2.4"/></g></g>'
        },
        {
          id: 'beef', name: { en: 'Beef', ko: '소고기' },
          icon: ic('<path d="M4 12c0-4 4-7 8-7s8 3 8 7-4 7-8 7-8-3-8-7z"/><path d="M9 10c2 2 4 2 6 0"/>'),
          svg: '<g transform="translate(268 316)">' +
            '<g fill="#9B5136"><rect x="0" y="0" width="26" height="12" rx="5" transform="rotate(-8)"/><rect x="30" y="6" width="24" height="12" rx="5" transform="rotate(6 30 6)"/><rect x="8" y="16" width="26" height="11" rx="5" transform="rotate(-4 8 16)"/></g>' +
            '<g fill="#C47553" opacity=".7"><rect x="4" y="3" width="16" height="3" rx="1.5" transform="rotate(-8)"/><rect x="34" y="9" width="14" height="3" rx="1.5"/></g></g>'
        },
        {
          id: 'egg', name: { en: 'Egg yolk', ko: '달걀 노른자' },
          icon: ic('<circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="8.4"/>'),
          svg: '<g><ellipse cx="250" cy="268" rx="34" ry="24" fill="#FFFDF4"/><ellipse cx="250" cy="266" rx="26" ry="18" fill="#FFFFFF"/>' +
            '<circle cx="250" cy="266" r="15" fill="#F5B32D"/><circle cx="245" cy="261" r="5" fill="#FFD877" opacity=".8"/></g>'
        },
        {
          id: 'gochujang', name: { en: 'Gochujang', ko: '고추장' },
          icon: ic('<path d="M12 4c4 0 6 3 6 7s-3 9-6 9-6-5-6-9 2-7 6-7z"/><path d="M9 8c1-1 5-1 6 0"/>'),
          svg: '<g transform="translate(296 288)">' +
            '<path d="M0 6c-4-10 4-18 14-16s18 12 12 20c-6 8-22 6-26-4z" fill="#C0302A"/>' +
            '<path d="M4 4c2-4 8-6 12-4" fill="none" stroke="#E4574B" stroke-width="3" stroke-linecap="round"/></g>'
        }
      ],
      note: {
        en: 'Bibimbap means “mixed rice”: everything is arranged in a circle first, then stirred together at the table with a spoon, so the gochujang coats every grain.',
        ko: '비빔밥은 ‘섞은 밥’이라는 뜻이에요. 재료를 둥글게 담아 내고, 식탁에서 숟가락으로 싹 섞어 고추장이 밥알마다 배도록 합니다.'
      },
      steps: [
        { en: 'Cook the rice and keep it warm.', ko: '밥을 짓고 따뜻하게 둡니다.' },
        { en: 'Blanch spinach and bean sprouts separately, season each with sesame oil, salt and garlic.', ko: '시금치와 콩나물을 따로 데쳐 참기름·소금·마늘로 각각 무칩니다.' },
        { en: 'Julienne the carrot, slice the shiitake and beef, and fry each quickly.', ko: '당근은 채 썰고 표고와 소고기는 얇게 썰어 각각 빠르게 볶습니다.' },
        { en: 'Arrange everything over the rice, drop the yolk in the middle, add gochujang and mix at the table.', ko: '밥 위에 둥글게 담고 가운데 노른자를 올린 뒤 고추장을 넣고 식탁에서 비벼 먹습니다.' }
      ]
    },

    /* -------------------------------------------------------------- ramen */
    {
      id: 'ramen',
      code: 'JP',
      country: { en: 'Japan', ko: '일본' },
      name: { en: 'Shoyu ramen', ko: '쇼유 라멘' },
      tag: { en: 'noodles · broth', ko: '면 · 국물' },
      time: { en: '25 min · serves 1', ko: '25분 · 1인분' },
      vessel: '<ellipse cx="250" cy="368" rx="176" ry="34" fill="#D9CFC4" opacity=".5"/>' +
        '<path d="M92 272c0 56 70 100 158 100s158-44 158-100z" fill="#E8E2D8"/>' +
        '<ellipse cx="250" cy="272" rx="158" ry="52" fill="#FBF6EC"/>' +
        '<ellipse cx="250" cy="268" rx="142" ry="44" fill="#B4703A"/>' +
        '<path d="M120 264c30-14 70-20 108-18" fill="none" stroke="#D99659" stroke-width="3" opacity=".5"/>',
      layers: [
        {
          id: 'noodles', name: { en: 'Noodles', ko: '면' },
          icon: ic('<path d="M4 8c4 4 8-4 12 0s4-2 4-2"/><path d="M4 14c4 4 8-4 12 0s4-2 4-2"/><path d="M4 20c4 4 8-4 12 0"/>'),
          svg: '<g stroke="#F2D27A" stroke-width="6" fill="none" stroke-linecap="round">' +
            '<path d="M150 262c22 16 44-10 66 2s40 10 60-2 34-6 46 4"/>' +
            '<path d="M146 280c24 14 46-12 68 0s42 8 62-4 32-6 44 2"/>' +
            '<path d="M156 296c22 12 42-10 62 0s38 8 56-4 30-4 40 2"/></g>'
        },
        {
          id: 'chashu', name: { en: 'Chashu pork', ko: '차슈' },
          icon: ic('<circle cx="12" cy="12" r="7"/><path d="M9 12c2-2 4-2 6 0"/>'),
          svg: '<g transform="translate(186 252)">' +
            '<circle cx="0" cy="0" r="20" fill="#B4735A"/><circle cx="0" cy="0" r="20" fill="none" stroke="#8A4F3C" stroke-width="3"/>' +
            '<circle cx="0" cy="0" r="10" fill="#D9A38C"/><circle cx="0" cy="0" r="4" fill="#8A4F3C" opacity=".7"/>' +
            '<circle cx="38" cy="6" r="18" fill="#B4735A"/><circle cx="38" cy="6" r="18" fill="none" stroke="#8A4F3C" stroke-width="3"/>' +
            '<circle cx="38" cy="6" r="8" fill="#D9A38C"/></g>'
        },
        {
          id: 'egg', name: { en: 'Soft egg', ko: '반숙 달걀' },
          icon: ic('<ellipse cx="12" cy="12" rx="7" ry="8.6"/><circle cx="12" cy="12" r="3.4"/>'),
          svg: '<g transform="translate(296 264) rotate(12)">' +
            '<ellipse cx="0" cy="0" rx="24" ry="17" fill="#FFFDF4"/>' +
            '<ellipse cx="0" cy="0" rx="14" ry="9" fill="#F2A93B"/>' +
            '<ellipse cx="-4" cy="-3" rx="5" ry="3" fill="#FFCF73" opacity=".85"/></g>'
        },
        {
          id: 'nori', name: { en: 'Nori', ko: '김' },
          icon: ic('<rect x="5" y="4" width="14" height="16" rx="1.6"/><path d="M8 8h8M8 12h8M8 16h5"/>'),
          svg: '<g transform="translate(300 240) rotate(8)">' +
            '<rect x="0" y="0" width="58" height="40" rx="4" fill="#2C3A34"/>' +
            '<rect x="4" y="4" width="50" height="32" rx="2" fill="#1F2B27"/>' +
            '<g stroke="#43564E" stroke-width="1.4" opacity=".8"><path d="M10 8v24M22 8v24M34 8v24M46 8v24"/></g></g>'
        },
        {
          id: 'naruto', name: { en: 'Naruto', ko: '나루토(어묵)' },
          icon: ic('<circle cx="12" cy="12" r="7.4"/><path d="M12 6.4c2 3 2 8 0 11s2 0 2 0"/>'),
          svg: '<g transform="translate(212 296)">' +
            '<circle cx="0" cy="0" r="17" fill="#FFF6F0"/><circle cx="0" cy="0" r="17" fill="none" stroke="#E9D2C6" stroke-width="2.6"/>' +
            '<path d="M-6-12c5 7 5 17 0 24 4 1 10 0 12-2-5-7-5-15 0-22-3-1-8-1-12 0z" fill="#F08C9B"/></g>'
        },
        {
          id: 'scallion', name: { en: 'Scallion', ko: '쪽파' },
          icon: ic('<circle cx="8" cy="10" r="2.6"/><circle cx="15" cy="15" r="2.6"/><circle cx="10" cy="18" r="2"/>'),
          svg: '<g fill="#5FA557">' +
            '<circle cx="252" cy="252" r="4"/><circle cx="266" cy="258" r="4"/><circle cx="246" cy="268" r="3.4"/><circle cx="278" cy="250" r="3.4"/>' +
            '<circle cx="236" cy="248" r="3"/><circle cx="286" cy="266" r="3.4"/><circle cx="258" cy="278" r="3"/></g>' +
            '<circle cx="272" cy="270" r="3.6" fill="#7CC06E"/><circle cx="240" cy="258" r="3" fill="#7CC06E"/>'
        }
      ],
      note: {
        en: 'Ramen is eaten fast, while the noodles still have a bite — and slurping is not rude in Japan; it cools the noodle and says you are enjoying it.',
        ko: '라멘은 면이 살아 있을 때 빠르게 먹어요. 일본에서 후루룩 소리 내는 건 실례가 아니라, 면을 식히고 맛있게 먹고 있다는 인사입니다.'
      },
      steps: [
        { en: 'Warm the broth with soy, mirin and a little garlic — do not boil it hard.', ko: '간장·미림·마늘을 넣은 국물을 따뜻하게 데웁니다. 팔팔 끓이지 않아요.' },
        { en: 'Boil the noodles to the packet time, then drain them well.', ko: '면을 봉지에 적힌 시간만큼 삶아 물기를 확실히 뺍니다.' },
        { en: 'Ladle broth into the bowl, add noodles, then pork, nori, naruto and half an egg.', ko: '그릇에 국물을 붓고 면을 담은 뒤 차슈·김·나루토·반숙 달걀을 올립니다.' },
        { en: 'Finish with scallion and eat straight away.', ko: '쪽파를 뿌려 바로 먹습니다.' }
      ]
    },

    /* ------------------------------------------------------------- banh mi */
    {
      id: 'banhmi',
      code: 'VN',
      country: { en: 'Vietnam', ko: '베트남' },
      name: { en: 'Bánh mì', ko: '반미' },
      tag: { en: 'baguette · pickles', ko: '바게트 · 절임' },
      time: { en: '15 min · serves 1', ko: '15분 · 1인분' },
      vessel: '<ellipse cx="250" cy="356" rx="200" ry="36" fill="#D9CFC4" opacity=".45"/>' +
        '<ellipse cx="250" cy="340" rx="180" ry="52" fill="#FBF6EC" stroke="#EFE3D2" stroke-width="3"/>' +
        '<path d="M120 330c40-22 220-22 260 0" fill="none" stroke="#E8DAC6" stroke-width="3" opacity=".8"/>',
      layers: [
        {
          id: 'bread', name: { en: 'Baguette', ko: '바게트' },
          icon: ic('<path d="M3 16c4-8 12-13 18-13-1 8-8 14-18 13z"/><path d="M8 12l3 2M13 9l3 2"/>'),
          svg: '<g transform="translate(250 300)">' +
            '<path d="M-150 10c0-30 46-46 150-46s150 16 150 46-46 34-150 34S-150 40-150 10z" fill="#E0A75C"/>' +
            '<path d="M-150 10c0-30 46-46 150-46s150 16 150 46-46 20-150 20-150-6-150-20z" fill="#EDBB77"/>' +
            '<path d="M-140 2c40-16 240-16 280 0" fill="none" stroke="#FFF1DC" stroke-width="5" opacity=".55"/>' +
            '<g fill="#C98B45" opacity=".65"><ellipse cx="-90" cy="18" rx="16" ry="6"/><ellipse cx="-30" cy="24" rx="18" ry="6"/><ellipse cx="40" cy="22" rx="16" ry="6"/><ellipse cx="100" cy="16" rx="14" ry="5"/></g></g>'
        },
        {
          id: 'pate', name: { en: 'Pâté', ko: '파테' },
          icon: ic('<path d="M5 15c0-4 3-7 7-7s7 3 7 7-3 5-7 5-7-1-7-5z"/><path d="M9 8V5h6v3"/>'),
          svg: '<g transform="translate(250 300)"><path d="M-120 4c30-14 210-14 240 0l-4 12c-40 12-192 12-232 0z" fill="#9B6A4C"/>' +
            '<path d="M-110 6c40-10 180-10 220 0" fill="none" stroke="#B98A68" stroke-width="3"/></g>'
        },
        {
          id: 'pork', name: { en: 'Grilled pork', ko: '구운 고기' },
          icon: ic('<rect x="4" y="8" width="16" height="8" rx="3" transform="rotate(-8 12 12)"/><path d="M8 11h8"/>'),
          svg: '<g transform="translate(250 296) rotate(-3)">' +
            '<g fill="#B4633C"><rect x="-124" y="-4" width="86" height="14" rx="6"/><rect x="-20" y="-6" width="96" height="14" rx="6"/><rect x="66" y="-2" width="70" height="13" rx="6"/></g>' +
            '<g fill="#D98B60" opacity=".7"><rect x="-114" y="0" width="66" height="4" rx="2"/><rect x="-10" y="-2" width="76" height="4" rx="2"/></g></g>'
        },
        {
          id: 'pickle', name: { en: 'Pickled carrot & daikon', ko: '당근·무 절임' },
          icon: ic('<path d="M4 18l10-10M7 19l10-10"/><path d="M15 6l3-2 2 3-2 2z"/>'),
          svg: '<g transform="translate(250 288)">' +
            '<g stroke-linecap="round" stroke-width="5" fill="none">' +
            '<path d="M-118 6c20-10 40-6 58 2" stroke="#F2A03D"/>' +
            '<path d="M-70 2c18-8 34-4 50 4" stroke="#F7E7D2"/>' +
            '<path d="M10 4c20-10 42-6 60 2" stroke="#F2A03D"/>' +
            '<path d="M56 0c16-6 30-2 44 4" stroke="#F7E7D2"/>' +
            '<path d="M-20 8c16-6 30-2 44 4" stroke="#F2A03D"/></g></g>'
        },
        {
          id: 'cucumber', name: { en: 'Cucumber', ko: '오이' },
          icon: ic('<path d="M5 17l12-12"/><circle cx="16" cy="8" r="3.4"/><circle cx="8" cy="16" r="2"/>'),
          svg: '<g transform="translate(250 282)">' +
            '<g fill="#8FBF6A"><rect x="-108" y="0" width="52" height="9" rx="4" transform="rotate(-6 -108 0)"/><rect x="-6" y="2" width="54" height="9" rx="4" transform="rotate(4 -6 2)"/><rect x="88" y="-2" width="44" height="9" rx="4"/></g>' +
            '<g fill="#CFE6B0" opacity=".9"><rect x="-100" y="3" width="36" height="3" rx="1.5"/><rect x="4" y="5" width="36" height="3" rx="1.5"/></g></g>'
        },
        {
          id: 'herb', name: { en: 'Cilantro & chilli', ko: '고수와 고추' },
          icon: ic('<path d="M12 20V8"/><path d="M12 8c-4 0-6-2-6-5 4 0 6 2 6 5z"/><path d="M12 12c4 0 6-2 6-5-4 0-6 2-6 5z"/>'),
          svg: '<g transform="translate(250 276)">' +
            '<g fill="#3F8C4A">' +
            '<path d="M-100-2c-10-8-6-18 4-18s14 8 10 14-8 8-14 4z"/>' +
            '<path d="M-80 0c-8-8-2-18 8-16s12 10 6 16-10 6-14 0z"/>' +
            '<path d="M40-4c-8-8-2-18 8-16s12 10 6 16-10 6-14 0z"/>' +
            '<path d="M64-2c-10-8-6-18 4-18s14 8 10 14-8 8-14 4z"/></g>' +
            '<path d="M-40-6c14-4 30-4 44 2" fill="none" stroke="#D64545" stroke-width="6" stroke-linecap="round"/>' +
            '<path d="M-14-8c10-2 20-2 28 0" fill="none" stroke="#F06B6B" stroke-width="3"/></g>'
        }
      ],
      note: {
        en: 'Bánh mì is a French baguette that Vietnam kept and refilled: pâté and mayonnaise from the French kitchen, pickles, coriander and chilli from the Vietnamese one.',
        ko: '반미는 프랑스식 바게트를 베트남이 그대로 물려받아 다시 채운 음식이에요. 파테와 마요네즈는 프랑스 부엌에서, 절임·고수·고추는 베트남 부엌에서 왔습니다.'
      },
      steps: [
        { en: 'Warm the baguette until the crust crackles, then open it.', ko: '바게트를 겉이 바삭해질 때까지 데워 반으로 가릅니다.' },
        { en: 'Spread pâté on one side, mayonnaise on the other.', ko: '한쪽엔 파테, 다른 쪽엔 마요네즈를 바릅니다.' },
        { en: 'Layer the grilled pork, pickled carrot and daikon, cucumber.', ko: '구운 고기, 당근·무 절임, 오이를 차례로 올립니다.' },
        { en: 'Finish with coriander and chilli, and press it shut for a minute.', ko: '고수와 고추를 올리고 잠시 눌러 모양을 잡습니다.' }
      ]
    },

    /* --------------------------------------------------------- bubble tea */
    {
      id: 'bubbletea',
      code: 'TW',
      country: { en: 'Taiwan', ko: '대만' },
      name: { en: 'Bubble tea', ko: '버블티' },
      tag: { en: 'milk tea · pearls', ko: '밀크티 · 타피오카' },
      time: { en: '10 min · serves 1', ko: '10분 · 1인분' },
      vessel: '<ellipse cx="250" cy="420" rx="120" ry="22" fill="#D9CFC4" opacity=".45"/>' +
        '<path d="M186 168h128l-16 244c-2 14-14 24-30 24h-38c-16 0-28-10-30-24z" fill="rgba(255,255,255,.55)" stroke="rgba(150,120,130,.25)" stroke-width="3"/>' +
        '<path d="M192 262h116l-13 150c-2 12-12 20-26 20h-38c-14 0-24-8-26-20z" fill="#D9A77C" opacity=".55"/>',
      layers: [
        {
          id: 'pearls', name: { en: 'Tapioca pearls', ko: '타피오카 펄' },
          icon: ic('<circle cx="8" cy="9" r="2.6"/><circle cx="15" cy="8" r="2.6"/><circle cx="11" cy="15" r="2.6"/><circle cx="17" cy="15" r="2.2"/>'),
          svg: '<g fill="#3A2A26">' +
            '<circle cx="222" cy="392" r="11"/><circle cx="250" cy="398" r="11"/><circle cx="278" cy="392" r="11"/>' +
            '<circle cx="236" cy="374" r="11"/><circle cx="264" cy="374" r="11"/><circle cx="250" cy="382" r="10"/>' +
            '<circle cx="208" cy="378" r="8"/><circle cx="292" cy="378" r="8"/>' +
            '<circle cx="250" cy="396" r="9" fill="#4E3A34"/></g>' +
            '<g fill="#6B5148" opacity=".7"><circle cx="219" cy="388" r="3"/><circle cx="247" cy="394" r="3"/><circle cx="275" cy="388" r="3"/><circle cx="233" cy="370" r="3"/></g>'
        },
        {
          id: 'ice', name: { en: 'Ice', ko: '얼음' },
          icon: ic('<rect x="5" y="5" width="7" height="7" rx="2"/><rect x="12" y="12" width="7" height="7" rx="2"/>'),
          svg: '<g fill="#FFFFFF" opacity=".55" stroke="#CFE6F2" stroke-width="1.6">' +
            '<rect x="206" y="290" width="30" height="26" rx="6" transform="rotate(-12 206 290)"/>' +
            '<rect x="246" y="300" width="28" height="24" rx="6" transform="rotate(8 246 300)"/>' +
            '<rect x="272" y="278" width="26" height="22" rx="6" transform="rotate(16 272 278)"/></g>'
        },
        {
          id: 'milk', name: { en: 'Milk tea', ko: '밀크티' },
          icon: ic('<path d="M6 8h12l-2 12H8z"/><path d="M9 8V5h6v3"/>'),
          svg: '<g><path d="M194 268h112l-12 142c-2 10-10 16-22 16h-44c-12 0-20-6-22-16z" fill="#E3B98F" opacity=".92"/>' +
            '<path d="M198 300h104l-10 110c-2 8-8 14-18 14h-48c-10 0-16-6-18-14z" fill="#D9A77C" opacity=".5"/>' +
            '<path d="M200 276c30 8 70 8 100 0" fill="none" stroke="#FFF3E2" stroke-width="6" opacity=".5"/></g>'
        },
        {
          id: 'straw', name: { en: 'Straw', ko: '빨대' },
          icon: ic('<path d="M9 21L15 3"/><path d="M12 3h5"/>'),
          svg: '<g><rect x="280" y="112" width="16" height="196" rx="7" fill="#F26D8A" transform="rotate(4 280 112)"/>' +
            '<path d="M281 130l14-4M280 160l14-4M279 190l14-4M278 220l14-4M277 250l14-4" stroke="#FFFFFF" stroke-width="3" opacity=".55"/></g>'
        },
        {
          id: 'lid', name: { en: 'Lid', ko: '뚜껑' },
          icon: ic('<path d="M4 12h16"/><path d="M6 12c0-4 3-6 6-6s6 2 6 6"/>'),
          svg: '<g><path d="M178 166h144c6 0 10 4 10 10s-4 10-10 10H178c-6 0-10-4-10-10s4-10 10-10z" fill="#FFFDF8" stroke="rgba(150,120,130,.3)" stroke-width="2.6"/>' +
            '<path d="M196 176h108" stroke="rgba(150,120,130,.35)" stroke-width="2"/></g>'
        }
      ],
      note: {
        en: 'Bubble tea started in a Taichung tea shop in the 1980s. The pearls are cassava starch cooked in syrup, and the fat straw exists so you get tea and pearls in one pull.',
        ko: '버블티는 1980년대 타이중의 한 찻집에서 시작됐어요. 펄은 타피오카 전분을 시럽에 삶은 것이고, 굵은 빨대는 차와 펄을 한 번에 빨아 먹으라고 있는 것이에요.'
      },
      steps: [
        { en: 'Cook the tapioca pearls until chewy, then rest them in brown sugar syrup.', ko: '타피오카 펄을 쫀득해질 때까지 삶아 흑설탕 시럽에 담가 둡니다.' },
        { en: 'Brew a strong black tea and let it cool.', ko: '진하게 우린 홍차를 식힙니다.' },
        { en: 'Shake tea with milk and ice — shaking is what makes the foam.', ko: '홍차에 우유와 얼음을 넣고 흔듭니다. 거품은 흔들어야 생겨요.' },
        { en: 'Put the pearls in the cup first, pour the tea over, add the straw.', ko: '컵에 펄을 먼저 넣고 차를 부은 뒤 빨대를 꽂습니다.' }
      ]
    },

    /* --------------------------------------------------------------- taco */
    {
      id: 'taco',
      code: 'MX',
      country: { en: 'Mexico', ko: '멕시코' },
      name: { en: 'Tacos al pastor', ko: '타코 알 파스토르' },
      tag: { en: 'corn tortilla · pork', ko: '옥수수 또르띠야 · 돼지고기' },
      time: { en: '30 min · serves 2', ko: '30분 · 2인분' },
      vessel: '<ellipse cx="250" cy="360" rx="190" ry="44" fill="#D9CFC4" opacity=".45"/>' +
        '<ellipse cx="250" cy="340" rx="170" ry="58" fill="#FBF6EC" stroke="#EFE3D2" stroke-width="3"/>' +
        '<path d="M120 330c50-16 210-16 260 0" fill="none" stroke="#EDE0CC" stroke-width="3"/>',
      layers: [
        {
          id: 'tortilla', name: { en: 'Corn tortillas', ko: '옥수수 또르띠야' },
          icon: ic('<path d="M3 15c3-7 12-7 15 0z"/><path d="M6 15c2-4 7-4 9 0"/>'),
          svg: '<g>' +
            '<path d="M118 316c8-52 76-76 132-76s124 24 132 76z" fill="#F2C66A"/>' +
            '<path d="M126 312c10-44 72-64 124-64s114 20 124 64z" fill="#F8DA96"/>' +
            '<path d="M160 306c14-30 52-44 90-44s76 14 90 44" fill="none" stroke="#E0AE4E" stroke-width="3" opacity=".6"/>' +
            '<path d="M170 320c10-26 44-38 80-38s70 12 80 38" fill="#F8DA96"/>' +
            '<path d="M176 318c12-22 42-32 74-32s62 10 74 32" fill="#FBE7B4"/>' +
            '<g fill="#C9893C" opacity=".55"><ellipse cx="180" cy="304" rx="6" ry="2.6"/><ellipse cx="228" cy="292" rx="6" ry="2.6"/><ellipse cx="268" cy="296" rx="6" ry="2.6"/><ellipse cx="312" cy="306" rx="6" ry="2.6"/></g></g>'
        },
        {
          id: 'pineapple', name: { en: 'Pineapple', ko: '파인애플' },
          icon: ic('<path d="M12 20c-4 0-6-3-6-6s3-6 6-6 6 3 6 6-2 6-6 6z"/><path d="M12 8V4M9 6l1 2M15 6l-1 2"/>'),
          svg: '<g transform="translate(250 288)" fill="#F2C14E">' +
            '<path d="M-86 6c-6-10 2-18 12-16s14 10 8 18z"/>' +
            '<path d="M34 2c-4-10 6-16 15-12s10 12 3 16z"/>' +
            '<path d="M-24 0c-4-8 4-14 12-10s8 10 2 12z"/></g>'
        },
        {
          id: 'pork', name: { en: 'Marinated pork', ko: '양념 돼지고기' },
          icon: ic('<circle cx="10" cy="10" r="4"/><circle cx="16" cy="14" r="3.4"/><circle cx="9" cy="16" r="2.6"/>'),
          svg: '<g fill="#A83E2A">' +
            '<circle cx="212" cy="286" r="16"/><circle cx="246" cy="278" r="15"/><circle cx="280" cy="286" r="16"/><circle cx="232" cy="298" r="14"/><circle cx="266" cy="300" r="13"/>' +
            '<circle cx="196" cy="298" r="11"/><circle cx="300" cy="298" r="11"/></g>' +
            '<g fill="#C4573A" opacity=".8"><circle cx="208" cy="282" r="6"/><circle cx="242" cy="274" r="5"/><circle cx="276" cy="282" r="6"/></g>' +
            '<g fill="#6B2A1C"><circle cx="250" cy="296" r="4"/></g>'
        },
        {
          id: 'onion', name: { en: 'Onion & cilantro', ko: '양파와 고수' },
          icon: ic('<path d="M4 14c4-4 12-4 16 0"/><path d="M7 11c2-2 3-2 4 0"/><path d="M13 11c2-2 3-2 4 0"/>'),
          svg: '<g fill="#FFFDF6" opacity=".95">' +
            '<circle cx="204" cy="272" r="4"/><circle cx="222" cy="266" r="4"/><circle cx="240" cy="272" r="4"/><circle cx="258" cy="264" r="4"/><circle cx="278" cy="270" r="4"/><circle cx="296" cy="264" r="4"/>' +
            '<circle cx="214" cy="282" r="3.4"/><circle cx="250" cy="284" r="3.4"/><circle cx="286" cy="282" r="3.4"/></g>' +
            '<g fill="#3F8C4A"><path d="M196 268c-6-6-2-12 4-10s6 8 2 10z"/><path d="M266 262c-6-6-2-12 4-10s6 8 2 10z"/><path d="M300 272c-6-6-2-12 4-10s6 8 2 10z"/></g>'
        },
        {
          id: 'salsa', name: { en: 'Salsa', ko: '살사' },
          icon: ic('<path d="M5 15c0-4 3-7 7-7s7 3 7 7z"/><path d="M12 8V5"/>'),
          svg: '<g><path d="M192 258c10-10 26-12 38-6 8-8 24-8 32 0 12-2 22 6 20 16-14 10-72 10-90 0z" fill="#C0302A" opacity=".9"/>' +
            '<g fill="#E4574B"><circle cx="216" cy="262" r="5"/><circle cx="242" cy="258" r="4"/><circle cx="266" cy="262" r="5"/></g></g>'
        },
        {
          id: 'lime', name: { en: 'Lime', ko: '라임' },
          icon: ic('<circle cx="10" cy="12" r="6"/><path d="M16 6l4-2-2 4z"/><path d="M8 12h4"/>'),
          svg: '<g transform="translate(320 300)">' +
            '<path d="M0 0a20 20 0 0 1 0 40" fill="#8FBF4A"/>' +
            '<path d="M2 6a16 16 0 0 1 0 28" fill="#CFE6A0"/>' +
            '<g stroke="#A8CF70" stroke-width="1.6"><path d="M6 8l8 12M6 20l6 8M6 32l4-4"/></g></g>'
        }
      ],
      note: {
        en: 'Tacos are eaten with the hand, folded once — and al pastor comes from Lebanese shawarma brought to Puebla, which is why the pork is marinated with chilli and pineapple.',
        ko: '타코는 손으로 한 번 접어 먹는 음식이에요. 알 파스토르는 레바논의 샤와르마가 푸에블라에 전해진 것이라, 고추와 파인애플로 고기를 재웁니다.'
      },
      steps: [
        { en: 'Marinate thin pork in guajillo chilli, achiote, orange juice and vinegar.', ko: '얇게 썬 돼지고기를 과히요 고추·아나토·오렌지주스·식초에 재웁니다.' },
        { en: 'Sear it hot and fast so the edges char.', ko: '센 불에 빠르게 구워 가장자리를 태웁니다.' },
        { en: 'Warm the corn tortillas on a dry pan until they smell nutty.', ko: '마른 팬에 옥수수 또르띠야를 올려 고소한 냄새가 날 때까지 데웁니다.' },
        { en: 'Fill with pork, pineapple, onion, coriander and salsa; squeeze lime over the top.', ko: '고기·파인애플·양파·고수·살사를 올리고 라임을 짜서 마무리합니다.' }
      ]
    },

    /* ----------------------------------------------------------- croissant */
    {
      id: 'croissant',
      code: 'FR',
      country: { en: 'France', ko: '프랑스' },
      name: { en: 'Croissant & café', ko: '크루아상과 카페' },
      tag: { en: 'pastry · coffee', ko: '페이스트리 · 커피' },
      time: { en: '5 min · serves 1', ko: '5분 · 1인분' },
      vessel: '<ellipse cx="250" cy="352" rx="196" ry="40" fill="#D9CFC4" opacity=".4"/>' +
        '<ellipse cx="250" cy="330" rx="184" ry="60" fill="#FBF6EC" stroke="#EFE3D2" stroke-width="3"/>' +
        '<path d="M100 322c50-18 250-18 300 0" fill="none" stroke="#EDE0CC" stroke-width="3"/>',
      layers: [
        {
          id: 'croissant', name: { en: 'Croissant', ko: '크루아상' },
          icon: ic('<path d="M4 16c0-7 5-11 8-11s8 4 8 11c-4-2-12-2-16 0z"/><path d="M8 8l2 6M16 8l-2 6"/>'),
          svg: '<g transform="translate(232 300) rotate(-6)">' +
            '<path d="M-116 22c-6-18 6-34 26-34 10 0 16 6 22 14 10-14 24-20 38-20s28 6 38 20c6-8 12-14 22-14 20 0 32 16 26 34-6 16-34 26-74 26s-68-10-74-26z" fill="#E0A75C"/>' +
            '<path d="M-96 12c2-12 10-18 22-16 8 2 12 8 14 16-12-4-24-4-36 0z" fill="#EBBF82"/>' +
            '<path d="M-44 2c8-10 22-14 36-10 12 4 18 12 20 20-18-8-38-10-56-10z" fill="#EBBF82"/>' +
            '<path d="M20 10c2-8 8-14 16-16 12-2 20 4 22 16-12-4-26-4-38 0z" fill="#EBBF82"/>' +
            '<g stroke="#C98B45" stroke-width="2.4" opacity=".55" fill="none"><path d="M-30 18c8-6 18-8 28-6"/><path d="M10 20c8-4 16-4 24 0"/></g></g>'
        },
        {
          id: 'butter', name: { en: 'Butter', ko: '버터' },
          icon: ic('<rect x="5" y="9" width="14" height="9" rx="2"/><path d="M8 9V6h8v3"/>'),
          svg: '<g transform="translate(196 316) rotate(-8)"><rect x="0" y="0" width="34" height="18" rx="4" fill="#FCE9A8"/>' +
            '<rect x="0" y="0" width="34" height="7" rx="3" fill="#FFF3CB"/>' +
            '<path d="M4 14h26" stroke="#F0D070" stroke-width="2"/></g>'
        },
        {
          id: 'jam', name: { en: 'Apricot jam', ko: '살구잼' },
          icon: ic('<path d="M4 14c3-6 13-6 16 0z"/><path d="M12 8V5"/><circle cx="12" cy="4" r="1.6"/>'),
          svg: '<g transform="translate(262 322)"><path d="M0 6c-6-8 2-16 12-14s18 8 14 16c-4 6-20 4-26-2z" fill="#E8823C"/>' +
            '<path d="M4 2c4-4 12-4 16 0" fill="none" stroke="#F7B072" stroke-width="3" stroke-linecap="round"/></g>'
        },
        {
          id: 'coffee', name: { en: 'Espresso', ko: '에스프레소' },
          icon: ic('<path d="M5 8h11v6a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z"/><path d="M16 10h3a2 2 0 0 1 0 4h-3"/>'),
          svg: '<g transform="translate(330 268)">' +
            '<ellipse cx="0" cy="46" rx="40" ry="10" fill="#D9CFC4" opacity=".6"/>' +
            '<path d="M-34 0h68l-6 36c-1 6-6 10-12 10h-32c-6 0-11-4-12-10z" fill="#FFFDF8" stroke="#E4D6C8" stroke-width="2.6"/>' +
            '<ellipse cx="0" cy="0" rx="34" ry="10" fill="#F7EFE3"/>' +
            '<ellipse cx="0" cy="2" rx="26" ry="7" fill="#6B4326"/>' +
            '<path d="M30 10c12-2 16 6 12 14" fill="none" stroke="#E4D6C8" stroke-width="4"/>' +
            '<path d="M-14-46c-6-8 4-12 0-20M6-46c-6-8 4-12 0-20" stroke="#D8C8BC" stroke-width="3" fill="none" stroke-linecap="round" opacity=".8"/></g>'
        }
      ],
      note: {
        en: 'The croissant is Viennese, not French — but France made it its own by folding butter into the dough again and again until it shatters.',
        ko: '크루아상은 사실 프랑스가 아니라 빈에서 온 빵이에요. 다만 프랑스가 반죽에 버터를 거듭 접어 넣어, 한입에 바스러지는 결을 완성했습니다.'
      },
      steps: [
        { en: 'Take the croissant out of the oven warm and let it rest two minutes.', ko: '따뜻할 때 꺼내 두어 분 둡니다.' },
        { en: 'Pull it apart with your hands — a knife presses the layers flat.', ko: '손으로 찢어 먹습니다. 칼을 대면 결이 눌려요.' },
        { en: 'Dip the torn edge in coffee, not the whole thing.', ko: '찢은 끝만 커피에 적십니다. 통째로 담그지 않아요.' },
        { en: 'Apricot jam goes on the side, never inside.', ko: '살구잼은 옆에. 안에 바르지 않습니다.' }
      ]
    }
  ];

  window.WPArtFood = { DISHES: DISHES };
})();
