  /* ======================================================================
     2. 화면 문구 (KR / EN / JP / CN)
     ====================================================================== */
  var I18N = {
    ko: {
      kicker: '360° 3D 지도', title: '입체 일본 열도 위에서, 다섯 도시를 손으로 돌려 보세요',
      sub: '도쿄·오사카·교토·후쿠오카·삿포로를 실제 위도·경도 그대로 세운 입체 지도입니다. 옆으로 밀어 360°로 돌리고, 벌려 확대하고, 도시를 누르면 그 도시의 하루 코스가 열립니다.',
      hint: '옆으로 밀어 돌리기 · 두 손가락으로 확대 · 도시를 눌러 보세요',
      auto: '자동 회전', reset: '전체 보기', tonight: '밤', today: '낮',
      seas: ['동해 · SEA OF JAPAN', '태평양 · PACIFIC', '동중국해 · EAST CHINA SEA'],
      loading: '입체 지도를 세우는 중…',
      fbTitle: '이 기기에서는 3D 지도를 켤 수 없습니다', fbSub: '아래 도시 칩에서 하루 코스를 바로 열 수 있어요.',
      spots: '이 코스의 명소', course: '하루 코스 보기', themes: '테마로 보기', close: '닫기',
      canvasAria: '입체 일본 열도 지도 — 화살표 키로 돌리고, 더하기·빼기로 확대합니다.',
      labelAria: function (n) { return n + ' — 지도에서 보기'; }
    },
    en: {
      kicker: '360° 3D map', title: 'Five Japanese cities, turned in your hand',
      sub: 'Tokyo, Osaka, Kyoto, Fukuoka and Sapporo standing at their real latitude and longitude on a relief map of Japan. Swipe to spin it 360°, pinch to zoom, and tap a city to open its one-day course.',
      hint: 'Swipe sideways to spin · pinch to zoom · tap a city',
      auto: 'Auto-spin', reset: 'Whole country', tonight: 'Night', today: 'Day',
      seas: ['Sea of Japan', 'Pacific Ocean', 'East China Sea'],
      loading: 'Building the relief map…',
      fbTitle: '3D cannot start on this device', fbSub: 'Pick a city below to open its course.',
      spots: 'On this course', course: 'Open the day course', themes: 'By theme', close: 'Close',
      canvasAria: '3D relief map of Japan — arrow keys spin, plus and minus zoom.',
      labelAria: function (n) { return n + ' — show on the map'; }
    },
    ja: {
      kicker: '360° 3Dマップ', title: '立体の日本列島の上で、五つの街を手で回してみてください',
      sub: '東京・大阪・京都・福岡・札幌を実際の緯度・経度のままに立てた立体地図です。横にスワイプして360°回し、ピンチで拡大、街を押すとその街の1日コースが開きます。',
      hint: '横にスワイプで回転 · ピンチで拡大 · 街をタップ',
      auto: '自動回転', reset: '全体を見る', tonight: '夜', today: '昼',
      seas: ['日本海', '太平洋', '東シナ海'],
      loading: '立体地図を組み立てています…',
      fbTitle: 'この端末では3Dを表示できません', fbSub: '下の街からコースを開けます。',
      spots: 'このコースの見どころ', course: '1日コースを見る', themes: 'テーマで見る', close: '閉じる',
      canvasAria: '日本の立体地図 — 矢印キーで回転、＋・−で拡大。',
      labelAria: function (n) { return n + ' — 地図で見る'; }
    },
    zh: {
      kicker: '360° 3D 地图', title: '在立体的日本列岛上，用手转动五座城市',
      sub: '把东京、大阪、京都、福冈、札幌按真实经纬度立起来的立体地图。左右滑动旋转 360°，双指放大，点一下城市就会打开那里的一日路线。',
      hint: '左右滑动旋转 · 双指放大 · 点城市查看',
      auto: '自动旋转', reset: '看全国', tonight: '夜', today: '昼',
      seas: ['日本海', '太平洋', '东海'],
      loading: '正在搭建立体地图…',
      fbTitle: '这台设备无法显示 3D', fbSub: '可以从下面的城市打开路线。',
      spots: '这条路线上的看点', course: '打开一日路线', themes: '按主题看', close: '关闭',
      canvasAria: '日本立体地图 — 方向键旋转，＋、－放大。',
      labelAria: function (n) { return n + ' — 在地图上查看'; }
    }
  };
