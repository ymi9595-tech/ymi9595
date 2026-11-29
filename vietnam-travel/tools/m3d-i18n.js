  /* ======================================================================
     2. 화면 문구 (KR / EN / JP / CN)
     ====================================================================== */
  var I18N = {
    ko: {
      kicker: '360° 3D 지도', title: '입체 베트남 지도 위에서, 다섯 도시를 손으로 돌려 보세요',
      sub: '하노이·다낭·호이안·호치민·나트랑·푸꾸옥을 실제 위도·경도 그대로 세운 입체 지도입니다. 옆으로 밀어 360°로 돌리고, 벌려 확대하고, 도시를 누르면 그 도시의 하루 코스가 열립니다.',
      hint: '옆으로 밀어 돌리기 · 두 손가락으로 확대 · 도시를 눌러 보세요',
      auto: '자동 회전', reset: '전체 보기', tonight: '밤', today: '낮',
      seas: ['남중국해 · SOUTH CHINA SEA', '라오스 방향 · INLAND', '남쪽 바다 · SOUTHERN SEA', '통킹만 · GULF OF TONKIN'],
      loading: '입체 지도를 세우는 중…',
      fbTitle: '이 기기에서는 3D 지도를 켤 수 없습니다', fbSub: '아래 도시 칩에서 하루 코스를 바로 열 수 있어요.',
      spots: '이 코스의 명소', course: '하루 코스 보기', themes: '테마로 보기', close: '닫기',
      canvasAria: '입체 베트남 지도 — 화살표 키로 돌리고, 더하기·빼기로 확대합니다.',
      labelAria: function (n) { return n + ' — 지도에서 보기'; }
    },
    en: {
      kicker: '360° 3D map', title: 'Five Vietnamese cities, turned in your hand',
      sub: 'Hanoi, Da Nang and Hoi An, Ho Chi Minh City, Nha Trang and Phu Quoc standing at their real latitude and longitude on a relief map of Vietnam. Swipe to spin it 360°, pinch to zoom, and tap a city to open its one-day course.',
      hint: 'Swipe sideways to spin · pinch to zoom · tap a city',
      auto: 'Auto-spin', reset: 'Whole country', tonight: 'Night', today: 'Day',
      seas: ['South China Sea', 'Inland — Laos', 'Southern Sea', 'Gulf of Tonkin'],
      loading: 'Building the relief map…',
      fbTitle: '3D cannot start on this device', fbSub: 'Pick a city below to open its course.',
      spots: 'On this course', course: 'Open the day course', themes: 'By theme', close: 'Close',
      canvasAria: '3D relief map of Vietnam — arrow keys spin, plus and minus zoom.',
      labelAria: function (n) { return n + ' — show on the map'; }
    },
    ja: {
      kicker: '360° 3Dマップ', title: '立体のベトナム地図の上で、五つの街を手で回してみてください',
      sub: 'ハノイ・ダナンとホイアン・ホーチミン・ニャチャン・フーコックを実際の緯度・経度のままに立てた立体地図です。横にスワイプして360°回し、ピンチで拡大、街を押すとその街の1日コースが開きます。',
      hint: '横にスワイプで回転 · ピンチで拡大 · 街をタップ',
      auto: '自動回転', reset: '全体を見る', tonight: '夜', today: '昼',
      seas: ['南シナ海', '内陸 — ラオス方面', '南の海', 'トンキン湾'],
      loading: '立体地図を組み立てています…',
      fbTitle: 'この端末では3Dを表示できません', fbSub: '下の街からコースを開けます。',
      spots: 'このコースの見どころ', course: '1日コースを見る', themes: 'テーマで見る', close: '閉じる',
      canvasAria: 'ベトナムの立体地図 — 矢印キーで回転、＋・−で拡大。',
      labelAria: function (n) { return n + ' — 地図で見る'; }
    },
    zh: {
      kicker: '360° 3D 地图', title: '在立体的越南地图上，用手转动五座城市',
      sub: '把河内、岘港与会安、胡志明市、芽庄、富国岛按真实经纬度立起来的立体地图。左右滑动旋转 360°，双指放大，点一下城市就会打开那里的一日路线。',
      hint: '左右滑动旋转 · 双指放大 · 点城市查看',
      auto: '自动旋转', reset: '看全国', tonight: '夜', today: '昼',
      seas: ['南海', '内陆 — 老挝方向', '南部海域', '北部湾'],
      loading: '正在搭建立体地图…',
      fbTitle: '这台设备无法显示 3D', fbSub: '可以从下面的城市打开路线。',
      spots: '这条路线上的看点', course: '打开一日路线', themes: '按主题看', close: '关闭',
      canvasAria: '越南立体地图 — 方向键旋转，＋、－放大。',
      labelAria: function (n) { return n + ' — 在地图上查看'; }
    }
  };
