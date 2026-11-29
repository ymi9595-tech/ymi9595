/* ==========================================================================
   당장 가볼까? · 싱가포르 하루 코스 (Singapore Day-Trip Courses)
   data.js — 6 quarters, one 1-day course each, in KR / EN / JP / CN.
   --------------------------------------------------------------------------
   사진은 모두 위키미디어 공용의 실제 촬영 사진이고, 출처는 credits.js 에 있습니다.
   수정은 tools/zones.json 을 고친 뒤 tools/build_data.py 를 다시 돌립니다.
   ========================================================================== */
const REGIONS = [
 {
  "id": "all",
  "ko": "전체",
  "en": "All",
  "ja": "すべて",
  "zh": "全部"
 },
 {
  "id": "bay",
  "ko": "베이·시내",
  "en": "Bay & downtown",
  "ja": "ベイ・市内",
  "zh": "海湾·市区"
 },
 {
  "id": "south",
  "ko": "남부 섬",
  "en": "Southern islands",
  "ja": "南部の島",
  "zh": "南部岛屿"
 },
 {
  "id": "heritage",
  "ko": "문화 지구",
  "en": "Heritage quarters",
  "ja": "文化地区",
  "zh": "文化街区"
 },
 {
  "id": "garden",
  "ko": "정원·오차드",
  "en": "Gardens & Orchard",
  "ja": "庭園・オーチャード",
  "zh": "花园·乌节"
 },
 {
  "id": "east",
  "ko": "동부",
  "en": "East",
  "ja": "東部",
  "zh": "东部"
 }
];

/* ==========================================================================
   당장 가볼까? · 싱가포르 — UI 문구 (KR / EN)
   JP / CN 은 assets/ui-ja-zh.js 가 이어서 채웁니다.
   ========================================================================== */
const UI = {
  ko: {
    brand: '당장 가볼까?',
    brandSub: '싱가포르 하루 코스',
    kicker: '한 섬, 여섯 동네',
    heroSub: '바로 출발, 싱가포르 하루 코스',
    h1a: '당장',
    h1b: '가볼까?',
    lede: '창이공항이나 시내 MRT역에서 내려서부터 하루. 마리나 베이, 센토사, 차이나타운, 리틀 인디아, 오차드, 창이까지 여섯 동네를 도착역에서 시작하는 당일치기 코스로 소개합니다. 사진은 모두 실제 촬영이고, 안쪽에는 그 동네에서 먹는 음식까지 담았어요.',
    dice: '오늘 어디 갈까?',
    share: '공유',
    shareDone: '링크를 복사했어요',
    shareFail: '공유할 수 없어요',
    trust1: '6개 동네',
    trust2: 'MRT역에서 시작',
    trust3: '실제 촬영 사진',
    pickTitle: '어디로 갈까요?',
    pickSub: '동네로 골라도 되고, 카드를 눌러 하루 코스를 봐도 좋아요.',
    findTitle: '어디로, 무엇을 하러 갈까요?',
    findLead: '동네 이름이나 하고 싶은 일을 한 단어로 적어 보세요. 취향 칩을 누르면 그 테마의 코스만 남습니다.',
    findPlaceholder: '동네·테마·키워드 — 예: 야경, 센토사, 호커',
    findTaste: '취향으로 고르기',
    findAll: '전체',
    findClear: '지우기',
    findResult: (c, t) => `동네 ${c}곳 · 테마 ${t}가지가 맞습니다`,
    findTasteOnly: (name, t) => `‘${name}’ 테마 ${t}가지 — 아래 테마 코스에서 골라 보세요`,
    findNone: '맞는 곳이 없습니다. “야경”, “호커”, “해변”처럼 짧게 써 보세요.',
    findNoneCity: '맞는 동네가 없습니다.',
    findNoneTheme: '맞는 테마가 없습니다.',
    pracTitle: '하루 실용 정보',
    pracMove: '이동',
    pracBudget: '예산 (1인, 어림)',
    pracBack: '귀환',
    pracStops: (n) => `${n}곳 · 당일치기`,
    pracNote: '요금과 운영 시간은 시기·행사에 따라 달라집니다. 떠나기 전에 한 번 더 확인하세요. 식당·카페 이름은 싣지 않습니다.',
    count: (n) => `동네 ${n}곳`,
    viewCourse: '하루 코스 보기',
    start: '출발',
    course: '1일 코스',
    courseOne: '당일치기',
    courseMeta: (n, t) => `${n}곳 · ${t}`,
    hubLabel: '여기서 시작',
    hubNoteDefault: '도착하면 여기서부터 코스가 시작됩니다.',
    google: '구글 지도',
    naver: '오픈스트리트맵',
    foodTitle: '이 동네에서 먹는 것',
    foodSub: '식당 이름 대신, 그 동네 사람들이 먹는 음식만 골랐어요.',
    photosTitle: '실제 풍경',
    photosSub: '모두 위키미디어 공용의 실제 촬영 사진입니다.',
    alsoTitle: '시간이 남으면',
    tipTitle: '한 줄 팁',
    credits: '사진 출처',
    creditsTitle: '사진 출처와 라이선스',
    creditsNote: '아래 사진은 위키미디어 공용에서 가져왔습니다. 각 사진의 촬영자와 라이선스를 적어 두었어요.',
    close: '닫기',
    back: '목록으로',
    next: '다른 곳',
    home: '처음으로',
    notFound: '없는 곳이에요',
    moved: '이동',
    phase: { start: '출발', morning: '오전', lunch: '점심', afternoon: '오후', evening: '저녁', return: '귀환' },
    dayOne: '당일치기 하루 코스',
    langName: '한국어',
    by: '단비랩',
    footer: '단비랩이 만든 무료 여행 노트 · 제휴 링크 포함 · 개인정보 수집 없음',
    stripB: '내리는 곳에서 시작합니다.',
    strip: '창이공항, 베이프런트, 차이나타운, 하버프런트처럼 내리는 역에서 코스가 열리고, 저녁에는 다시 그 역으로 돌아옵니다.',
    navCity: '동네별 여행',
    navTheme: '테마별 당일 코스',
    sideHint: '가고 싶은 곳을 누르면 하루 코스가 바로 열립니다.',
    sideCount: (n) => `${n}곳`,
    themeCount: (n) => `테마 ${n}가지`,
    themeTabCount: (n) => `${n}가지`,
    themeTag: '테마 코스',
    quickCity: '동네',
    quickTheme: '테마',
    themeTitle: '무엇을 하러 갈까요?',
    themeSub: '첫 방문, 센토사 액티비티, 호커 미식, 비 오는 날, 야경·나이트 사파리, 페라나칸 골목 — 여섯 가지 테마마다 하루 코스가 있습니다.',
    themeBack: '테마 목록으로',
    nextTheme: '다른 테마',
    nextCity: '다른 동네',
    dayTheme: '테마 하루 코스',
    placesTitle: '이 테마의 장소',
    placesSub: '지역으로 걸러 볼 수 있습니다.',
    placesCount: (n) => `${n}곳`,
    condsTitle: '알아 두면 좋은 것',
    regionAll: '전체',
    ariaRegion: '지역',
    ariaJump: '동네 바로가기',
    ariaQuick: '빠른 이동',
    ariaMenu: '여행 메뉴',
    ariaLang: '언어 선택',
    navOpen: '메뉴 열기',
    navClose: '메뉴 닫기',
    pwaAdd: '홈 화면에 추가',
    skip: '본문으로 건너뛰기',
    booksTitle: '📚 단비랩 책',
    booksSub: '이 코스와 함께 보면 좋은 책.',
    booksShelf: '책 보기',
    booksSideHint: '',
    booksCount: (n) => `${n}권`,
    bookBuy: '보기',
    bookPages: (p) => `${p}쪽`,
    bookWas: (p) => `${p}`,
    bookInDetail: '함께 보면 좋은 책',
    bookExcerpt: '맛보기',
    bookAlso: '책 더 보기',
    countryKR: '한국',
    countryJP: '일본',
    heroThemeBtn: '테마 전체 보기',
    legalBtn: '이용 안내 · Legal & Privacy',
    countrySG: '싱가포르',
    countryTW: '대만',
    countryVN: '베트남',
    ariaCountry: '나라 선택'
  },
  en: {
    brand: 'Go Now?',
    brandSub: 'Singapore in One Day',
    kicker: 'One island, six quarters',
    heroSub: 'Ready-to-Go Singapore Day Trips',
    h1a: 'Go',
    h1b: 'now?',
    lede: 'Step off the MRT and the day starts there. Six quarters — Marina Bay, Sentosa, Chinatown, Little India, Orchard and Changi — as one-day routes that begin at the station you arrive at, with real photographs and the food each neighbourhood is known for.',
    dice: 'Surprise me',
    share: 'Share',
    shareDone: 'Link copied',
    shareFail: 'Could not share',
    trust1: '6 quarters',
    trust2: 'Start at an MRT station',
    trust3: 'Real photographs',
    pickTitle: 'Where to?',
    pickSub: 'Filter by area, or open a card to see the whole day.',
    findTitle: 'Where to, and what for?',
    findLead: 'Type a neighbourhood or the thing you want to do, or press a taste chip to keep only that theme.',
    findPlaceholder: 'Area, theme or keyword — lights, Sentosa, hawker',
    findTaste: 'Pick by taste',
    findAll: 'All',
    findClear: 'Clear',
    findResult: (c, t) => `${c} quarters · ${t} themes match`,
    findTasteOnly: (name, t) => `‘${name}’ — ${t} theme, see the course below`,
    findNone: 'Nothing matched. Try a shorter word such as “lights”, “hawker” or “beach”.',
    findNoneCity: 'No quarter matched.',
    findNoneTheme: 'No theme matched.',
    pracTitle: 'The day at a glance',
    pracMove: 'Getting around',
    pracBudget: 'Budget (per person, rough)',
    pracBack: 'Getting back',
    pracStops: (n) => `${n} stops · one day`,
    pracNote: 'Fares and hours change with the season and events — check once before you go. We never list restaurant or café names.',
    count: (n) => `${n} quarters`,
    viewCourse: 'See the day',
    start: 'Start',
    course: '1-day course',
    courseOne: 'One day',
    courseMeta: (n, t) => `${n} stops · ${t}`,
    hubLabel: 'Start here',
    hubNoteDefault: 'This is where your day begins.',
    google: 'Google Maps',
    naver: 'OpenStreetMap',
    foodTitle: 'What this quarter eats',
    foodSub: 'No restaurant names — just the dishes locals are known for.',
    photosTitle: 'Real views',
    photosSub: 'Every photograph here was really taken. Sources are Wikimedia Commons.',
    alsoTitle: 'If you have more time',
    tipTitle: 'One tip',
    credits: 'Photo credits',
    creditsTitle: 'Photo credits and licences',
    creditsNote: 'These photographs come from Wikimedia Commons. Photographer and licence are listed for each.',
    close: 'Close',
    back: 'All quarters',
    next: 'Another place',
    home: 'Home',
    notFound: 'No such place',
    moved: 'Getting there',
    phase: { start: 'Start', morning: 'Morning', lunch: 'Lunch', afternoon: 'Afternoon', evening: 'Evening', return: 'Return' },
    dayOne: 'One-day course',
    langName: 'English',
    by: 'Danbi Lab',
    footer: 'A free travel notebook by Danbi Lab · some booking links are affiliate · no data collected',
    stripB: 'Every route starts where you arrive.',
    strip: 'At Changi Airport, Bayfront, Chinatown or HarbourFront — the course opens at the exit you walk out of, and comes back there in the evening.',
    navCity: 'By quarter',
    navTheme: 'One-day themes',
    sideHint: 'Press a place and its day course opens.',
    sideCount: (n) => `${n} places`,
    themeCount: (n) => `${n} themes`,
    themeTabCount: (n) => `${n} courses`,
    themeTag: 'Theme course',
    quickCity: 'Quarters',
    quickTheme: 'Themes',
    themeTitle: 'What kind of day?',
    themeSub: 'First visit, Sentosa adrenaline, hawker food, a rainy day, lights and Night Safari, Peranakan lanes — each of the six has its own day.',
    themeBack: 'All themes',
    nextTheme: 'Another theme',
    nextCity: 'Another quarter',
    dayTheme: 'The theme day',
    placesTitle: 'Places in this theme',
    placesSub: 'Filter by area.',
    placesCount: (n) => `${n} places`,
    condsTitle: 'Worth knowing',
    regionAll: 'All',
    ariaRegion: 'Area',
    ariaJump: 'Jump to a quarter',
    ariaQuick: 'Quick jump',
    ariaMenu: 'Travel menu',
    ariaLang: 'Language',
    navOpen: 'Open menu',
    navClose: 'Close menu',
    pwaAdd: 'Add to home screen',
    skip: 'Skip to content',
    booksTitle: '📚 DanbiLab books',
    booksSub: 'Books that go with this course.',
    booksShelf: 'See books',
    booksSideHint: '',
    booksCount: (n) => `${n} books`,
    bookBuy: 'Open',
    bookPages: (p) => `${p} pp.`,
    bookWas: (p) => `${p}`,
    bookInDetail: 'A book for this course',
    bookExcerpt: 'Excerpt',
    bookAlso: 'More books',
    countryKR: 'Korea',
    countryJP: 'Japan',
    heroThemeBtn: 'All themes',
    legalBtn: 'Legal & Privacy',
    countrySG: 'Singapore',
    countryTW: 'Taiwan',
    countryVN: 'Vietnam',
    ariaCountry: 'Choose a country'
  }
};

const CITIES = [
 {
  "id": "marina",
  "emoji": "🌃",
  "region": "bay",
  "tint": "#F0704C",
  "name": {
   "ko": "마리나 베이",
   "en": "Marina Bay",
   "ja": "マリーナベイ",
   "zh": "滨海湾"
  },
  "sub": {
   "ko": "마리나 베이 · 가든스 바이 더 베이",
   "en": "Marina Bay & Gardens by the Bay",
   "ja": "マリーナベイ・ガーデンズ・バイ・ザ・ベイ",
   "zh": "滨海湾·滨海湾花园"
  },
  "tag": {
   "ko": "머라이언에서 시작해 슈퍼트리 야경까지",
   "en": "From the Merlion to the Supertrees after dark",
   "ja": "マーライオンからスーパーツリーの夜景まで",
   "zh": "从鱼尾狮到擎天树夜景"
  },
  "intro": {
   "ko": "싱가포르가 한 장면으로 모이는 곳입니다. 만(灣)을 따라 머라이언 동상, 에스플러네이드, 헬릭스 브리지, 가든스 바이 더 베이가 걸어서 이어지고, 해가 지면 마리나 베이 샌즈와 슈퍼트리에 불이 들어옵니다. 하루의 마지막을 여기서 보내고 싶어지는 코스입니다.",
   "en": "This is where Singapore gathers into a single postcard. A walkable loop of water links the Merlion, the Esplanade, the Helix Bridge and Gardens by the Bay, and after sunset the towers and Supertrees light up. The kind of day you want to end slowly.",
   "ja": "シンガポールが一枚の絵になる場所です。湾に沿ってマーライオン、エスプラネード、ヘリックスブリッジ、ガーデンズ・バイ・ザ・ベイが歩いてつながり、日が沈むとマリーナベイ・サンズとスーパーツリーに灯が入ります。一日の最後をここで過ごしたくなるコースです。",
   "zh": "新加坡在这里汇成一张明信片。沿着海湾，鱼尾狮、滨海艺术中心、螺旋桥和滨海湾花园可以一路走过去；日落之后，滨海湾金沙和擎天树亮起灯。这是一条让人想把一天留到最后的路线。"
  },
  "transport": {
   "ko": "도보 + MRT",
   "en": "Walk + MRT",
   "ja": "徒歩＋MRT",
   "zh": "步行＋地铁"
  },
  "duration": {
   "ko": "약 10시간",
   "en": "About 10 hours",
   "ja": "約10時間",
   "zh": "约10小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "저녁 야경",
    "en": "Evening lights",
    "ja": "夜の夜景",
    "zh": "夜晚灯光"
   },
   {
    "ko": "실내 돔",
    "en": "Domes indoors",
    "ja": "屋内ドーム",
    "zh": "室内温室"
   }
  ],
  "hub": {
   "ko": "베이프런트역 (CE1·DT16)",
   "en": "Bayfront MRT (CE1·DT16)",
   "ja": "ベイフロント駅（CE1・DT16）",
   "zh": "海湾舫站（CE1·DT16）",
   "q": "Bayfront MRT Station Singapore",
   "note": {
    "ko": "다운타운선(DT16)과 서클선(CE1)이 만나는 역입니다. B출구로 나오면 가든스 바이 더 베이가 도보 5분, C·D출구 쪽으로 걸으면 마리나 베이 샌즈와 아트사이언스 뮤지엄입니다. 짐은 역이나 샌즈 몰 보관함에 맡기세요.",
    "en": "Where the Downtown Line (DT16) meets the Circle Line (CE1). Exit B puts you five minutes from Gardens by the Bay; exits C and D lead to Marina Bay Sands and the ArtScience Museum. Leave bags in a station or mall locker.",
    "ja": "ダウンタウン線（DT16）とサークル線（CE1）が交わる駅です。B出口からガーデンズ・バイ・ザ・ベイまで徒歩5分、C・D出口側に歩けばマリーナベイ・サンズとアートサイエンス・ミュージアムです。荷物は駅やモールのロッカーへ。",
    "zh": "市区线（DT16）与环线（CE1）在此交汇。B出口步行5分钟到滨海湾花园；C、D出口通往滨海湾金沙和艺术科学博物馆。行李可寄存在地铁站或商场的储物柜。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "머라이언에서 슈퍼트리 야경까지",
     "en": "From the Merlion to the Supertrees",
     "ja": "マーライオンからスーパーツリーの夜景まで",
     "zh": "从鱼尾狮到擎天树夜景"
    },
    "meta": {
     "ko": "10곳 · 약 10시간 · 도보 6km",
     "en": "10 stops · about 10 hours · 6 km on foot",
     "ja": "10か所・約10時間・徒歩6km",
     "zh": "10个地点，约10小时，步行6公里"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:30",
      "name": {
       "ko": "머라이언 파크",
       "en": "Merlion Park",
       "ja": "マーライオンパーク",
       "zh": "鱼尾狮公园"
      },
      "q": "Merlion Park Singapore",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "래플스 플레이스역(NS26·EW14) H출구에서 도보 5분. 머라이언 동상 뒤로 마리나 베이 샌즈가 겹쳐 보이는 자리가 사진 한 장의 기본값입니다. 오전에는 역광이 덜합니다.",
       "en": "Five minutes on foot from Raffles Place MRT (NS26/EW14), exit H. The classic frame puts the Merlion in front and Marina Bay Sands behind — the light is softer before noon.",
       "ja": "ラッフルズ・プレイス駅（NS26・EW14）H出口から徒歩5分。マーライオンの後ろにマリーナベイ・サンズが重なる場所が定番の一枚です。午前は逆光が少なめです。",
       "zh": "从莱佛士坊站（NS26·EW14）H出口步行5分钟。鱼尾狮在前、滨海湾金沙在后的角度就是标准照；上午逆光较少。"
      },
      "photo": "marina-p1"
     },
     {
      "phase": "morning",
      "time": "10:10",
      "name": {
       "ko": "에스플러네이드 & 헬릭스 브리지",
       "en": "Esplanade & Helix Bridge",
       "ja": "エスプラネード＆ヘリックスブリッジ",
       "zh": "滨海艺术中心与螺旋桥"
      },
      "q": "Esplanade Theatres on the Bay Singapore",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "만을 왼쪽에 두고 걷는 산책로. 에스플러네이드의 가시 돋친 지붕을 지나 헬릭스 브리지를 건너면 아트사이언스 뮤지엄과 샌즈가 정면입니다. 낮에는 그늘이 적으니 모자와 물을 챙기세요.",
       "en": "A waterside walk with the bay on your left. Past the spiky Esplanade roof, the Helix Bridge brings you face to face with the ArtScience Museum and the towers. Shade is scarce at midday — hat and water.",
       "ja": "湾を左に見ながら歩く遊歩道。エスプラネードのトゲのある屋根を過ぎ、ヘリックスブリッジを渡るとアートサイエンス・ミュージアムとタワーが正面です。昼は日陰が少ないので帽子と水を。",
       "zh": "海湾在左侧的滨水步道。走过滨海艺术中心的尖顶屋顶，再穿过螺旋桥，艺术科学博物馆和金沙就在正前方。中午遮阴少，带好帽子和水。"
      }
     },
     {
      "phase": "morning",
      "time": "11:00",
      "name": {
       "ko": "아트사이언스 뮤지엄 (선택)",
       "en": "ArtScience Museum (optional)",
       "ja": "アートサイエンス・ミュージアム（任意）",
       "zh": "艺术科学博物馆（可选）"
      },
      "q": "ArtScience Museum Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "연꽃 모양 건물 안 teamLab 전시. 비가 오거나 더운 날 오전을 실내에서 보내기 좋습니다. 입장 마감은 17시, 성인 약 S$35부터.",
       "en": "teamLab's immersive floors inside the lotus-shaped building — a good indoor morning when it rains or the heat peaks. Last entry around 5 p.m.; adult tickets from about S$35.",
       "ja": "蓮の形の建物の中にあるチームラボの展示。雨の日や暑い日の午前を屋内で過ごすのに向いています。最終入場は17時ごろ、大人約S$35から。",
       "zh": "莲花形建筑里的 teamLab 沉浸展。下雨或太热的上午适合待在室内。最后入场约17点，成人票约S$35起。"
      }
     },
     {
      "phase": "lunch",
      "time": "12:30",
      "name": {
       "ko": "베이프런트 푸드코트",
       "en": "Bayfront food court",
       "ja": "ベイフロントのフードコート",
       "zh": "海湾舫美食广场"
      },
      "q": "Rasapura Masters Marina Bay Sands",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "샌즈 지하의 라사푸라 마스터스에서 국수·치킨라이스·사테를 한 번에. 냉방이 세니 얇은 겉옷이 있으면 좋습니다. 예산은 1인 S$10~18.",
       "en": "Rasapura Masters under the Sands mall does noodles, chicken rice and satay in one hall. The air-conditioning is fierce — a thin layer helps. Budget S$10–18 a head.",
       "ja": "サンズ地下のラサプラ・マスターズで麺・チキンライス・サテを一度に。冷房が強いので薄い羽織りがあると安心。予算は一人S$10〜18。",
       "zh": "金沙地下的 Rasapura Masters 一次吃到面、鸡饭和沙爹。空调很冷，带件薄外套。人均约S$10–18。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "가든스 바이 더 베이 · 두 돔",
       "en": "Gardens by the Bay · the two domes",
       "ja": "ガーデンズ・バイ・ザ・ベイ・2つのドーム",
       "zh": "滨海湾花园·两大温室"
      },
      "q": "Gardens by the Bay Flower Dome Singapore",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "플라워 돔과 클라우드 포레스트를 이어서 봅니다. 클라우드 포레스트에는 35m 실내 폭포가 있고, 분무는 10·12·14·16·18·20시. 비거주자 성인 두 돔 S$46입니다.",
       "en": "Flower Dome then Cloud Forest. Cloud Forest holds a 35 m indoor waterfall, with misting at 10, 12, 2, 4, 6 and 8. The two-dome ticket is S$46 for a non-resident adult.",
       "ja": "フラワードームとクラウドフォレストを続けて見ます。クラウドフォレストには35mの屋内滝があり、ミストは10・12・14・16・18・20時。非居住者大人の2ドーム券はS$46。",
       "zh": "花穹和云雾林连着看。云雾林有35米室内瀑布，喷雾时间为10、12、14、16、18、20点。非居民成人两馆票S$46。"
      },
      "photo": "marina-p3"
     },
     {
      "phase": "afternoon",
      "time": "16:30",
      "name": {
       "ko": "슈퍼트리 그로브 & OCBC 스카이웨이",
       "en": "Supertree Grove & OCBC Skyway",
       "ja": "スーパーツリー・グローブ＆OCBCスカイウェイ",
       "zh": "擎天树林与OCBC空中步道"
      },
      "q": "Supertree Grove Gardens by the Bay",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "25~50m 높이의 나무 모양 구조물 아래를 걷습니다. 스카이웨이(성인 S$14)는 22m 높이의 128m 다리로, 해 질 무렵 줄이 짧아집니다.",
       "en": "Walk beneath structures 25–50 m tall. The OCBC Skyway (S$14 adult) is a 128 m bridge 22 m up, and the queue shortens towards sunset.",
       "ja": "高さ25〜50mの木の形をした構造物の下を歩きます。スカイウェイ（大人S$14）は高さ22m・128mの橋で、夕方には列が短くなります。",
       "zh": "在25–50米高的树形结构下穿行。OCBC空中步道（成人S$14）是22米高、128米长的桥，傍晚排队会短一些。"
      },
      "photo": "marina-p2"
     },
     {
      "phase": "evening",
      "time": "18:00",
      "name": {
       "ko": "마리나 베이 샌즈 스카이파크",
       "en": "Marina Bay Sands SkyPark",
       "ja": "マリーナベイ・サンズ・スカイパーク",
       "zh": "滨海湾金沙空中花园"
      },
      "q": "Marina Bay Sands SkyPark Observation Deck",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "56층 전망대에서 만과 도시를 내려다봅니다. 17시 이후는 피크 요금 성인 S$39. 일몰 30분 전에 올라가면 낮과 밤을 한 번에 봅니다.",
       "en": "The Level 56 deck looks down on the bay and the grid of the city. After 5 p.m. it is peak rate, S$39 adult. Go up half an hour before sunset and you get both lights.",
       "ja": "56階の展望台から湾と街を見下ろします。17時以降はピーク料金で大人S$39。日の入り30分前に上がれば昼と夜を一度に見られます。",
       "zh": "56层观景台俯瞰海湾和城市。17点后为高峰价，成人S$39。日落前半小时上去，白天和夜景一次看完。"
      }
     },
     {
      "phase": "evening",
      "time": "19:45",
      "name": {
       "ko": "스펙트라 라이트 쇼",
       "en": "Spectra light show",
       "ja": "スペクトラ・ライトショー",
       "zh": "光谱水舞秀"
      },
      "q": "Spectra Light and Water Show Marina Bay Sands",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "이벤트 플라자 앞 물 위에서 매일 20시·21시(금·토는 22시 추가) 15분. 무료입니다. 좋은 자리는 19:30에 잡으세요.",
       "en": "Fifteen minutes of water and light on the Event Plaza waterfront daily at 8 and 9 p.m., with a 10 p.m. show on Fridays and Saturdays. Free — claim a spot by 7:30.",
       "ja": "イベントプラザ前の水面で毎日20時・21時（金・土は22時も）15分間。無料です。良い場所は19時30分に確保を。",
       "zh": "活动广场水面上每晚20点、21点各15分钟（周五、周六加开22点）。免费，19:30前去占位。"
      }
     },
     {
      "phase": "evening",
      "time": "20:30",
      "name": {
       "ko": "가든 랩소디",
       "en": "Garden Rhapsody",
       "ja": "ガーデン・ラプソディ",
       "zh": "花园狂想曲"
      },
      "q": "Supertree Grove Garden Rhapsody",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "19:45·20:45 두 번, 슈퍼트리에 음악을 맞춰 불이 들어옵니다. 무료이고 잔디에 누워 보는 사람이 많습니다.",
       "en": "At 7:45 and 8:45 the Supertrees light to music. Free, and most people lie back on the grass to watch.",
       "ja": "19時45分・20時45分の2回、スーパーツリーが音楽に合わせて光ります。無料で、芝生に寝転んで見る人が多いです。",
       "zh": "19:45、20:45各一场，擎天树随音乐亮灯。免费，很多人躺在草地上看。"
      }
     },
     {
      "phase": "return",
      "time": "21:30",
      "name": {
       "ko": "베이프런트역",
       "en": "Bayfront MRT",
       "ja": "ベイフロント駅",
       "zh": "海湾舫站"
      },
      "q": "Bayfront MRT Station Singapore",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "다운타운선 막차 전에 여유 있게. 저녁을 더 하고 싶으면 샌즈 몰이나 클라크 키까지 걸어가도 됩니다.",
       "en": "Back before the last Downtown Line train. For a longer evening, walk on to the Sands mall or all the way to Clarke Quay.",
       "ja": "ダウンタウン線の終電前にゆとりを持って。もう少し夜を楽しむならサンズのモールやクラーク・キーまで歩いても。",
       "zh": "赶在市区线末班车前从容返回。想继续夜游，可以走到金沙商场或克拉码头。"
      }
     }
    ]
   }
  ],
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早餐"
    },
    "emoji": "🍞",
    "dish": {
     "ko": "카야 토스트 · 반숙 계란",
     "en": "Kaya toast & soft-boiled eggs",
     "ja": "カヤトーストと半熟卵",
     "zh": "咖椰吐司配半熟蛋"
    },
    "note": {
     "ko": "코피(Kopi) 한 잔과 함께 S$5~8. 싱가포르식 아침의 기본입니다.",
     "en": "With a cup of kopi, about S$5–8. This is the Singapore breakfast.",
     "ja": "コピ（Kopi）と一緒にS$5〜8。シンガポール式の朝ごはんの基本です。",
     "zh": "配一杯咖啡（Kopi），约S$5–8，是新加坡早餐的基本款。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "昼",
     "zh": "午餐"
    },
    "emoji": "🍗",
    "dish": {
     "ko": "하이난 치킨라이스 · 락사",
     "en": "Hainanese chicken rice · laksa",
     "ja": "海南鶏飯・ラクサ",
     "zh": "海南鸡饭·叻沙"
    },
    "note": {
     "ko": "푸드코트에서 한 그릇 S$6~10. 락사는 코코넛 국물의 매콤한 국수입니다.",
     "en": "S$6–10 a bowl in a food court. Laksa is the coconut, chilli noodle soup.",
     "ja": "フードコートで一杯S$6〜10。ラクサはココナッツ仕立ての辛い麺です。",
     "zh": "美食广场一碗S$6–10。叻沙是椰浆辣汤面。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🍧",
    "dish": {
     "ko": "아이스 캉콩",
     "en": "Ice kachang",
     "ja": "アイス・カチャン",
     "zh": "红豆冰"
    },
    "note": {
     "ko": "얼음·시럽·콩·젤리로 만드는 더위용 디저트. S$3~5.",
     "en": "Shaved ice, syrup, beans and jelly — the hot-afternoon answer. S$3–5.",
     "ja": "氷・シロップ・豆・ゼリーの暑さ対策デザート。S$3〜5。",
     "zh": "刨冰、糖浆、豆子和果冻，专治午后酷热。S$3–5。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夜",
     "zh": "晚餐"
    },
    "emoji": "🦀",
    "dish": {
     "ko": "칠리 크랩 · 사테",
     "en": "Chilli crab · satay",
     "ja": "チリクラブ・サテ",
     "zh": "辣椒螃蟹·沙爹"
    },
    "note": {
     "ko": "강변이나 푸드코트에서 여럿이 나눠 먹기. 칠리 크랩은 1kg 기준 S$80 전후입니다.",
     "en": "Shared at a riverside table or a food court. Chilli crab runs around S$80 a kilo.",
     "ja": "川沿いやフードコートで何人かで分けて。チリクラブは1kgでS$80前後です。",
     "zh": "在河边或美食广场几个人分着吃。辣椒螃蟹每公斤约S$80。"
    }
   }
  ],
  "photos": [
   {
    "file": "marina-cover",
    "cap": {
     "ko": "해 질 무렵의 마리나 베이 샌즈",
     "en": "Marina Bay Sands at dusk",
     "ja": "夕暮れのマリーナベイ・サンズ",
     "zh": "黄昏时的滨海湾金沙"
    }
   },
   {
    "file": "marina-p1",
    "cap": {
     "ko": "머라이언 파크",
     "en": "Merlion Park",
     "ja": "マーライオンパーク",
     "zh": "鱼尾狮公园"
    }
   },
   {
    "file": "marina-p2",
    "cap": {
     "ko": "슈퍼트리 그로브",
     "en": "Supertree Grove",
     "ja": "スーパーツリー・グローブ",
     "zh": "擎天树林"
    }
   },
   {
    "file": "marina-p3",
    "cap": {
     "ko": "플라워 돔 안",
     "en": "Inside the Flower Dome",
     "ja": "フラワードームの中",
     "zh": "花穹内部"
    }
   },
   {
    "file": "marina-p4",
    "cap": {
     "ko": "헬릭스 브리지와 마리나 베이",
     "en": "Helix Bridge and Marina Bay",
     "ja": "ヘリックスブリッジとマリーナベイ",
     "zh": "螺旋桥与滨海湾"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "플로럴 판타지",
     "en": "Floral Fantasy",
     "ja": "フローラル・ファンタジー",
     "zh": "奇幻花园"
    },
    "q": "Floral Fantasy Gardens by the Bay",
    "desc": {
     "ko": "가든스 동쪽의 작은 실내 정원. 꽃과 조명이 어우러진 20분 코스입니다.",
     "en": "A small indoor garden on the east side of the Gardens — twenty minutes of flowers and light.",
     "ja": "ガーデンズ東側の小さな屋内庭園。花と光の20分コースです。",
     "zh": "花园东侧的小型室内花园，花与灯光约20分钟。"
    }
   },
   {
    "name": {
     "ko": "싱가포르 플라이어",
     "en": "Singapore Flyer",
     "ja": "シンガポール・フライヤー",
     "zh": "新加坡摩天观景轮"
    },
    "q": "Singapore Flyer",
    "desc": {
     "ko": "한 바퀴 30분, 성인 S$46. 10~22시. 해 질 무렵 탑승하면 만이 한 바퀴 보입니다.",
     "en": "Thirty minutes a turn, S$46 adult, 10 a.m. to 10 p.m. Ride at sunset and the whole bay comes round.",
     "ja": "一周30分、大人S$46。10〜22時。日の入り時に乗れば湾が一周見えます。",
     "zh": "一圈30分钟，成人S$46，10–22点。日落时乘坐可环看整个海湾。"
    }
   },
   {
    "name": {
     "ko": "클라크 키",
     "en": "Clarke Quay",
     "ja": "クラーク・キー",
     "zh": "克拉码头"
    },
    "q": "Clarke Quay Singapore",
    "desc": {
     "ko": "강변 식당과 바. 쇼가 끝난 뒤 한 잔 더 하기 좋은 곳입니다.",
     "en": "Riverside restaurants and bars — where to take the evening after the shows.",
     "ja": "川沿いのレストランとバー。ショーの後にもう一杯に良い場所です。",
     "zh": "河畔餐厅和酒吧，看完秀后小酌一杯的好去处。"
    }
   }
  ],
  "tip": {
   "ko": "스펙트라 쇼는 20시·21시, 금·토는 22시 추가. 가든 랩소디는 19:45·20:45. 두 쇼 사이가 40분이라 순서를 맞추면 한 번에 봅니다.",
   "en": "Spectra at 8 and 9 p.m. (plus 10 on Fri–Sat); Garden Rhapsody at 7:45 and 8:45. The forty minutes between them fits both into one evening.",
   "ja": "スペクトラは20時・21時（金・土は22時も）。ガーデン・ラプソディは19時45分・20時45分。40分差なので順番を合わせれば一度に見られます。",
   "zh": "光谱秀20点、21点（周五六加22点）；花园狂想曲19:45、20:45。中间隔40分钟，安排得好一晚能看完两场。"
  }
 },
 {
  "id": "sentosa",
  "emoji": "🎢",
  "region": "south",
  "tint": "#E2603F",
  "name": {
   "ko": "센토사",
   "en": "Sentosa",
   "ja": "セントーサ",
   "zh": "圣淘沙"
  },
  "sub": {
   "ko": "센토사 섬 · 유니버설 스튜디오",
   "en": "Sentosa Island & Universal Studios",
   "ja": "セントーサ島・ユニバーサル・スタジオ",
   "zh": "圣淘沙岛·环球影城"
  },
  "tag": {
   "ko": "놀이공원 아침, 해변 저녁",
   "en": "Theme park in the morning, beach by late afternoon",
   "ja": "午前はテーマパーク、夕方はビーチ",
   "zh": "上午主题乐园，傍晚海滩"
  },
  "intro": {
   "ko": "섬 하나가 놀이공원입니다. 유니버설 스튜디오 싱가포르, 싱가포르 오셔나리움, 스카이라인 루지, 실로소·팔라완 해변이 한 섬에 모여 있고 케이블카와 모노레일이 이들을 잇습니다. 하루를 꽉 채우려면 아침 일찍 들어가세요.",
   "en": "One island, one big playground. Universal Studios Singapore, the Singapore Oceanarium, Skyline Luge and the Siloso and Palawan beaches all sit on the same island, linked by monorail and cable car. Go early to fit it all in.",
   "ja": "島ひとつが遊園地です。ユニバーサル・スタジオ・シンガポール、シンガポール・オセアナリウム、スカイライン・ルージュ、シロソ・パラワンビーチが同じ島に集まり、ケーブルカーとモノレールが結びます。一日を満たすなら朝早く入島を。",
   "zh": "一座岛就是一个大乐园。新加坡环球影城、新加坡海洋馆、天际线斜坡滑车、西乐索和巴拉湾海滩都在同一座岛上，缆车和单轨列车把它们串起来。想玩满一天就早点进岛。"
  },
  "transport": {
   "ko": "MRT + 모노레일 + 케이블카",
   "en": "MRT + monorail + cable car",
   "ja": "MRT＋モノレール＋ケーブルカー",
   "zh": "地铁＋单轨＋缆车"
  },
  "duration": {
   "ko": "약 11시간",
   "en": "About 11 hours",
   "ja": "約11時間",
   "zh": "约11小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "테마파크",
    "en": "Theme park",
    "ja": "テーマパーク",
    "zh": "主题乐园"
   },
   {
    "ko": "해변",
    "en": "Beach",
    "ja": "ビーチ",
    "zh": "海滩"
   }
  ],
  "hub": {
   "ko": "하버프런트역 · 비보시티 3층",
   "en": "HarbourFront MRT · VivoCity L3",
   "ja": "ハーバーフロント駅・ビボシティ3階",
   "zh": "港湾站·怡丰城3楼",
   "q": "HarbourFront MRT Station Singapore",
   "note": {
    "ko": "센토사 익스프레스는 비보시티 3층 Lobby L에서 탑니다. 입도 요금 1인 S$4(섬 안 이동과 돌아오는 편은 무료), 07~24시. 케이블카는 하버프런트 타워2 15층에서 타고 08:45~22시입니다.",
    "en": "The Sentosa Express leaves from VivoCity Level 3, Lobby L. Entry is S$4 a person (rides inside the island and the return are free), 7 a.m. to midnight. The cable car boards on Level 15 of HarbourFront Tower 2, 8:45 a.m. to 10 p.m.",
    "ja": "セントーサ・エクスプレスはビボシティ3階Lobby Lから。入島料は一人S$4（島内移動と帰りの乗車は無料）、7〜24時。ケーブルカーはハーバーフロント・タワー2の15階から、8時45分〜22時。",
    "zh": "圣淘沙捷运在怡丰城3楼 Lobby L 上车。入岛费每人S$4（岛内移动和回程免费），7–24点。缆车在港湾塔2的15楼乘坐，8:45–22点。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "유니버설 스튜디오에서 실로소 해변까지",
     "en": "Universal Studios to Siloso Beach",
     "ja": "ユニバーサル・スタジオからシロソビーチまで",
     "zh": "从环球影城到西乐索海滩"
    },
    "meta": {
     "ko": "7곳 · 약 11시간 · 모노레일 3회",
     "en": "7 stops · about 11 hours · 3 monorail rides",
     "ja": "7か所・約11時間・モノレール3回",
     "zh": "7个地点，约11小时，单轨3次"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:00",
      "name": {
       "ko": "하버프런트역 → 비보시티",
       "en": "HarbourFront MRT → VivoCity",
       "ja": "ハーバーフロント駅→ビボシティ",
       "zh": "港湾站→怡丰城"
      },
      "q": "VivoCity Singapore",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "NE1·CC29. 비보시티 3층 Lobby L에서 센토사 익스프레스 탑승. 컨택트리스 카드로 개찰하고 1인 S$4입니다.",
       "en": "NE1/CC29. Take the Sentosa Express from VivoCity Level 3, Lobby L. Tap a contactless card at the gate — S$4 a person.",
       "ja": "NE1・CC29。ビボシティ3階Lobby Lからセントーサ・エクスプレスに乗ります。コンタクトレスカードで改札、一人S$4。",
       "zh": "NE1·CC29。在怡丰城3楼 Lobby L 搭乘圣淘沙捷运，刷感应卡进站，每人S$4。"
      }
     },
     {
      "phase": "morning",
      "time": "09:30",
      "name": {
       "ko": "유니버설 스튜디오 싱가포르",
       "en": "Universal Studios Singapore",
       "ja": "ユニバーサル・スタジオ・シンガポール",
       "zh": "新加坡环球影城"
      },
      "q": "Universal Studios Singapore",
      "move": {
       "ko": "모노레일 1정거장 + 도보 10분",
       "en": "1 monorail stop + 10 min walk",
       "ja": "モノレール1駅＋徒歩10分",
       "zh": "单轨1站＋步行10分钟"
      },
      "desc": {
       "ko": "10시 개장. 날짜 지정 입장권이 성인 S$76~89입니다. 오전에 인기 놀이기구(트랜스포머·미이라)를 먼저 타세요. 익스프레스 패스는 S$80~140 추가.",
       "en": "Gates open at 10. A dated one-day ticket is S$76–89 for adults. Do the big rides (Transformers, the Mummy) before lunch; Universal Express adds S$80–140.",
       "ja": "10時開園。日付指定の1日券は大人S$76〜89。午前中に人気アトラクション（トランスフォーマー・ミイラ）を先に。エクスプレスパスはS$80〜140追加。",
       "zh": "10点开园。指定日期一日票成人S$76–89。上午先玩热门项目（变形金刚、木乃伊）；快速通行证另加S$80–140。"
      },
      "photo": "sentosa-p1"
     },
     {
      "phase": "lunch",
      "time": "13:00",
      "name": {
       "ko": "RWS 말레이시아 푸드스트리트",
       "en": "RWS Malaysian Food Street",
       "ja": "RWSマレーシアン・フードストリート",
       "zh": "名胜世界马来西亚美食街"
      },
      "q": "Malaysian Food Street Resorts World Sentosa",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "국수·논야·사테를 한자리에서. 1인 S$10~15. 점심 피크를 30분만 비켜도 자리가 납니다.",
       "en": "Noodles, nasi lemak and satay in one hall, S$10–15 a head. Shifting lunch half an hour either way gets you a table.",
       "ja": "麺・ナシアレマ・サテが一か所に。一人S$10〜15。昼のピークを30分ずらすだけで席が取れます。",
       "zh": "面、椰浆饭和沙爹集中在一处，人均S$10–15。错开午餐高峰半小时就有位子。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "싱가포르 오셔나리움",
       "en": "Singapore Oceanarium",
       "ja": "シンガポール・オセアナリウム",
       "zh": "新加坡海洋馆"
      },
      "q": "Singapore Oceanarium Sentosa",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "2025년 7월 S.E.A. 아쿠아리움 자리에 문을 연 대형 수족관입니다. 성인 S$55, 3~4시간. 냉방이 강해 아이와 함께라면 특히 좋습니다.",
       "en": "The large aquarium that opened in July 2025 where S.E.A. Aquarium used to be. S$55 adult, three to four hours, and heavily air-conditioned — a good call with children.",
       "ja": "2025年7月にS.E.A.アクアリウムの跡地に開館した大型水族館。大人S$55、3〜4時間。冷房が効いているので子ども連れに特に良いです。",
       "zh": "2025年7月在原 S.E.A. 海洋馆位置开放的大型水族馆。成人S$55，3–4小时；冷气很足，带孩子尤其合适。"
      },
      "photo": "sentosa-p3"
     },
     {
      "phase": "afternoon",
      "time": "16:00",
      "name": {
       "ko": "스카이라인 루지 & 스카이라이드",
       "en": "Skyline Luge & Skyride",
       "ja": "スカイライン・ルージュ＆スカイライド",
       "zh": "天际线斜坡滑车与吊椅"
      },
      "q": "Skyline Luge Sentosa",
      "move": {
       "ko": "모노레일 임비아역",
       "en": "Monorail to Imbiah",
       "ja": "モノレールでインビア駅",
       "zh": "单轨到英比奥站"
      },
      "desc": {
       "ko": "케이블로 올라가 루지로 내려오는 코스. 2회권이면 충분히 즐깁니다. 오후에는 그늘이 많은 코스를 고르세요.",
       "en": "Chairlift up, luge down. Two rides is plenty; pick the shadier track in the afternoon.",
       "ja": "リフトで上がり、ルージュで下るコース。2回券で十分楽しめます。午後は日陰の多いコースを選んで。",
       "zh": "吊椅上坡、滑车下坡。两趟就够玩；下午选遮阴多的赛道。"
      }
     },
     {
      "phase": "afternoon",
      "time": "17:30",
      "name": {
       "ko": "실로소 해변",
       "en": "Siloso Beach",
       "ja": "シロソビーチ",
       "zh": "西乐索海滩"
      },
      "q": "Siloso Beach Sentosa",
      "move": {
       "ko": "비치 셔틀 5분",
       "en": "Beach shuttle 5 min",
       "ja": "ビーチシャトル5分",
       "zh": "海滩接驳5分钟"
      },
      "desc": {
       "ko": "섬 서쪽 해변. 해수욕보다 발 담그고 걷기 좋습니다. 해 질 무렵 모래 위에서 한 시간이면 충분합니다.",
       "en": "The island's western beach. Better for walking with your feet in the water than for a swim; an hour on the sand at sunset is enough.",
       "ja": "島の西側のビーチ。泳ぐより足をつけて歩くのが気持ちいい。日の入り時に砂の上で一時間あれば十分です。",
       "zh": "岛西侧的海滩。比起游泳，更适合踩着水走；日落时在沙滩上待一小时就够。"
      },
      "photo": "sentosa-p2"
     },
     {
      "phase": "evening",
      "time": "19:00",
      "name": {
       "ko": "윙스 오브 타임",
       "en": "Wings of Time",
       "ja": "ウィングス・オブ・タイム",
       "zh": "时光之翼"
      },
      "q": "Wings of Time Sentosa",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "19:40·20:40 두 번, 20분 야외 물·불꽃 쇼. 좌석이 지정되어 있어 온라인 예약이 편합니다.",
       "en": "A twenty-minute outdoor water and firework show at 7:40 and 8:40. Seats are assigned, so book online.",
       "ja": "19時40分・20時40分の2回、20分の屋外ウォーター・花火ショー。指定席なのでオンライン予約が楽です。",
       "zh": "19:40、20:40两场，20分钟水上烟花秀。座位是指定的，网上预订更方便。"
      },
      "photo": "sentosa-p4"
     },
     {
      "phase": "return",
      "time": "20:30",
      "name": {
       "ko": "하버프런트역",
       "en": "HarbourFront MRT",
       "ja": "ハーバーフロント駅",
       "zh": "港湾站"
      },
      "q": "HarbourFront MRT Station Singapore",
      "move": {
       "ko": "모노레일 + MRT",
       "en": "Monorail + MRT",
       "ja": "モノレール＋MRT",
       "zh": "单轨＋地铁"
      },
      "desc": {
       "ko": "비치역에서 센토사 익스프레스로 비보시티까지. 막차는 24시입니다.",
       "en": "Beach Station back to VivoCity on the Sentosa Express; the last train is at midnight.",
       "ja": "ビーチ駅からセントーサ・エクスプレスでビボシティへ。終電は24時です。",
       "zh": "从海滩站坐圣淘沙捷运回怡丰城，末班车24点。"
      }
     }
    ]
   }
  ],
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早餐"
    },
    "emoji": "☕",
    "dish": {
     "ko": "카야 토스트 · 코피",
     "en": "Kaya toast & kopi",
     "ja": "カヤトーストとコピ",
     "zh": "咖椰吐司配咖啡"
    },
    "note": {
     "ko": "비보시티 안 카페에서 간단히. S$5~8.",
     "en": "Quickly at a VivoCity café, S$5–8.",
     "ja": "ビボシティ内のカフェで手早く。S$5〜8。",
     "zh": "在怡丰城里的咖啡馆简单吃，S$5–8。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "昼",
     "zh": "午餐"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "논야 · 락사",
     "en": "Nasi lemak · laksa",
     "ja": "ナシアレマ・ラクサ",
     "zh": "椰浆饭·叻沙"
    },
    "note": {
     "ko": "RWS 푸드스트리트에서. S$10~15.",
     "en": "At the RWS food street, S$10–15.",
     "ja": "RWSフードストリートで。S$10〜15。",
     "zh": "在名胜世界美食街，S$10–15。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🥥",
    "dish": {
     "ko": "코코넛 아이스크림",
     "en": "Coconut ice cream",
     "ja": "ココナッツアイス",
     "zh": "椰子冰淇淋"
    },
    "note": {
     "ko": "해변에서 먹는 S$5 안팎의 디저트.",
     "en": "A S$5 beach dessert.",
     "ja": "ビーチで食べるS$5前後のデザート。",
     "zh": "海滩上约S$5的甜点。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夜",
     "zh": "晚餐"
    },
    "emoji": "🍔",
    "dish": {
     "ko": "해변 버거 · 시푸드",
     "en": "Beach burgers & seafood",
     "ja": "ビーチバーガー・シーフード",
     "zh": "海滩汉堡·海鲜"
    },
    "note": {
     "ko": "실로소·팔라완 해변가 식당. 쇼 전에 30분 여유를 두세요.",
     "en": "Beachfront places at Siloso and Palawan — leave thirty minutes before the show.",
     "ja": "シロソ・パラワンのビーチ沿い。ショーの30分前には切り上げて。",
     "zh": "西乐索、巴拉湾海滩边的餐厅；看秀前留30分钟。"
    }
   }
  ],
  "photos": [
   {
    "file": "sentosa-cover",
    "cap": {
     "ko": "케이블카에서 본 센토사",
     "en": "Sentosa from the cable car",
     "ja": "ケーブルカーから見たセントーサ",
     "zh": "缆车上看圣淘沙"
    }
   },
   {
    "file": "sentosa-p1",
    "cap": {
     "ko": "유니버설 스튜디오 입구",
     "en": "Universal Studios entrance",
     "ja": "ユニバーサル・スタジオ入口",
     "zh": "环球影城入口"
    }
   },
   {
    "file": "sentosa-p2",
    "cap": {
     "ko": "실로소 해변",
     "en": "Siloso Beach",
     "ja": "シロソビーチ",
     "zh": "西乐索海滩"
    }
   },
   {
    "file": "sentosa-p3",
    "cap": {
     "ko": "싱가포르 오셔나리움",
     "en": "Singapore Oceanarium",
     "ja": "シンガポール・オセアナリウム",
     "zh": "新加坡海洋馆"
    }
   },
   {
    "file": "sentosa-p4",
    "cap": {
     "ko": "윙스 오브 타임",
     "en": "Wings of Time",
     "ja": "ウィングス・オブ・タイム",
     "zh": "时光之翼"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "팔라완 비치",
     "en": "Palawan Beach",
     "ja": "パラワンビーチ",
     "zh": "巴拉湾海滩"
    },
    "q": "Palawan Beach Sentosa",
    "desc": {
     "ko": "매달린 다리로 작은 섬에 건너갈 수 있는 가족 해변. 무료 셔틀로 5분.",
     "en": "A family beach with a rope bridge to a tiny islet, five minutes by free shuttle.",
     "ja": "吊り橋で小さな島へ渡れる家族向けビーチ。無料シャトルで5分。",
     "zh": "有吊桥通往小岛的亲子海滩，免费接驳5分钟。"
    }
   },
   {
    "name": {
     "ko": "센토사 보드워크",
     "en": "Sentosa Boardwalk",
     "ja": "セントーサ・ボードウォーク",
     "zh": "圣淘沙木栈道"
    },
    "q": "Sentosa Boardwalk",
    "desc": {
     "ko": "비보시티에서 섬까지 걸어 들어가는 무료 산책로. 아침에 걷기 좋습니다.",
     "en": "Walk into Sentosa from VivoCity for free — best in the morning.",
     "ja": "ビボシティから島まで歩いて入れる無料の遊歩道。朝が気持ちいい。",
     "zh": "从怡丰城步行进岛的免费栈道，早上走最舒服。"
    }
   },
   {
    "name": {
     "ko": "마담 투소",
     "en": "Madame Tussauds",
     "ja": "マダム・タッソー",
     "zh": "杜莎夫人蜡像馆"
    },
    "q": "Madame Tussauds Singapore",
    "desc": {
     "ko": "임비아 룩아웃 근처의 실내 밀랍인형관. 비 오는 날 대안입니다.",
     "en": "The indoor wax museum near Imbiah Lookout — a rainy-day substitute.",
     "ja": "インビア・ルックアウト近くの屋内蝋人形館。雨の日の代替に。",
     "zh": "英比奥瞭望台附近的室内蜡像馆，下雨天的备选。"
    }
   }
  ],
  "tip": {
   "ko": "유니버설 스튜디오는 10시 개장, 11월은 대체로 20시 폐장입니다. 날짜마다 다르니 전날 앱에서 확인하고, 입장권도 날짜를 정해 사두세요.",
   "en": "Universal Studios opens at 10 and mostly closes at 8 in November. Hours vary by date — check the app the day before and buy a dated ticket.",
   "ja": "ユニバーサル・スタジオは10時開園、11月はおおむね20時閉園。日によって違うので前日にアプリで確認し、日付指定券を買っておきましょう。",
   "zh": "环球影城10点开园，11月大多20点闭园。每天不同，前一天在App确认，并提前买好指定日期门票。"
  }
 },
 {
  "id": "chinatown",
  "emoji": "🏮",
  "region": "bay",
  "tint": "#C9483A",
  "name": {
   "ko": "차이나타운",
   "en": "Chinatown",
   "ja": "チャイナタウン",
   "zh": "牛车水"
  },
  "sub": {
   "ko": "차이나타운 · 클라크 키",
   "en": "Chinatown & Clarke Quay",
   "ja": "チャイナタウン・クラークキー",
   "zh": "牛车水·克拉码头"
  },
  "tag": {
   "ko": "사원과 상점가, 강변의 밤",
   "en": "Temples, shophouses and the river at night",
   "ja": "寺院と商店街、川辺の夜",
   "zh": "寺庙、店屋与河畔夜色"
  },
  "intro": {
   "ko": "싱가포르에서 가장 오래된 동네 중 하나입니다. 불치사원과 티안혹키엔 사원, 골목 상점가, 그리고 저녁이 되면 불이 켜지는 클라크 키와 보트 키가 강을 따라 이어집니다. 낮에는 시장과 사원, 밤에는 강변 식당과 바 — 한 동네에서 두 얼굴을 봅니다.",
   "en": "One of the oldest quarters in Singapore. The Buddha Tooth Relic Temple, Thian Hock Keng, the shop-house lanes, then Clarke Quay and Boat Quay lighting up along the river. Markets and temples by day, riverside tables and bars by night — two faces in one neighbourhood.",
   "ja": "シンガポールで最も古い街のひとつ。仏歯寺とティアン・ホック・ケン、路地の商店街、そして夜になると灯が入るクラーク・キーとボート・キーが川沿いに続きます。昼は市場と寺院、夜は川辺のレストランとバー。ひとつの街で二つの顔を見ます。",
   "zh": "新加坡最古老的街区之一。佛牙寺、天福宫、小巷店屋，入夜后克拉码头和驳船码头沿河亮灯。白天是市场和寺庙，夜晚是河边餐桌和酒吧——同一个街区，两张面孔。"
  },
  "transport": {
   "ko": "도보 + MRT",
   "en": "Walk + MRT",
   "ja": "徒歩＋MRT",
   "zh": "步行＋地铁"
  },
  "duration": {
   "ko": "약 9시간",
   "en": "About 9 hours",
   "ja": "約9時間",
   "zh": "约9小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "저녁 강변",
    "en": "Riverside evening",
    "ja": "夜の川辺",
    "zh": "河畔夜晚"
   },
   {
    "ko": "시장·사원",
    "en": "Markets & temples",
    "ja": "市場・寺院",
    "zh": "市场·寺庙"
   }
  ],
  "hub": {
   "ko": "차이나타운역 (NE4·DT19)",
   "en": "Chinatown MRT (NE4·DT19)",
   "ja": "チャイナタウン駅（NE4・DT19）",
   "zh": "牛车水站（NE4·DT19）",
   "q": "Chinatown MRT Station Singapore",
   "note": {
    "ko": "노스이스트선과 다운타운선이 만나는 역입니다. A출구로 나오면 파고다 스트리트, 사원은 도보 5분. 짐은 역 보관함에 맡기세요.",
    "en": "Where the North East Line meets the Downtown Line. Exit A opens onto Pagoda Street, with the temple five minutes away. Use the station lockers.",
    "ja": "ノースイースト線とダウンタウン線が交わる駅。A出口を出るとパゴダ・ストリート、寺院まで徒歩5分。荷物は駅のロッカーへ。",
    "zh": "东北线与市区线交汇。A出口就是宝塔街，寺庙步行5分钟。行李寄存在站内储物柜。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "불치사원에서 클라크 키 야경까지",
     "en": "From the Buddha Tooth Temple to Clarke Quay",
     "ja": "仏歯寺からクラーク・キーの夜景まで",
     "zh": "从佛牙寺到克拉码头夜景"
    },
    "meta": {
     "ko": "9곳 · 약 9시간 · 도보 7km",
     "en": "9 stops · about 9 hours · 7 km on foot",
     "ja": "9か所・約9時間・徒歩7km",
     "zh": "9个地点，约9小时，步行7公里"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:30",
      "name": {
       "ko": "차이나타운역",
       "en": "Chinatown MRT",
       "ja": "チャイナタウン駅",
       "zh": "牛车水站"
      },
      "q": "Chinatown MRT Station Singapore",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "A출구에서 파고다 스트리트로. 아침에는 상점이 아직 문을 열기 전이라 골목이 조용합니다.",
       "en": "Exit A into Pagoda Street. Before the shops open the lanes are almost empty.",
       "ja": "A出口からパゴダ・ストリートへ。朝は店がまだ開いておらず路地が静かです。",
       "zh": "A出口进入宝塔街。早上店铺未开，巷子很安静。"
      }
     },
     {
      "phase": "morning",
      "time": "09:50",
      "name": {
       "ko": "불치사원 & 박물관",
       "en": "Buddha Tooth Relic Temple",
       "ja": "仏歯寺＆博物館",
       "zh": "佛牙寺与博物馆"
      },
      "q": "Buddha Tooth Relic Temple Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "4층짜리 당나라 양식 사원. 1층 예불당, 4층 사리탑. 어깨와 무릎을 가리는 복장이 필요합니다. 무료, 07~17시.",
       "en": "A four-storey Tang-style temple: the prayer hall below, the relic chamber on the fourth floor. Cover shoulders and knees. Free, 7 a.m. to 5 p.m.",
       "ja": "4階建ての唐様式の寺院。1階は礼拝堂、4階に舎利塔。肩と膝を隠す服装が必要です。無料、7〜17時。",
       "zh": "四层唐式寺庙，一层礼佛堂、四层佛牙舍利。需遮肩遮膝。免费，7–17点。"
      },
      "photo": "chinatown-cover"
     },
     {
      "phase": "morning",
      "time": "10:50",
      "name": {
       "ko": "티안혹키엔 사원",
       "en": "Thian Hock Keng Temple",
       "ja": "ティアン・ホック・ケン寺院",
       "zh": "天福宫"
      },
      "q": "Thian Hock Keng Temple Singapore",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "1840년대 복건성 이민자들이 바다 신 마조에게 감사하며 지은 사원. 용마루 장식과 낮은 문턱이 인상적입니다. 무료.",
       "en": "Built in the 1840s by Hokkien immigrants in thanks to Mazu, goddess of the sea. Look up at the roof ridge, and step over the low thresholds. Free.",
       "ja": "1840年代に福建の移民が海の神マズーに感謝して建てた寺院。屋根の飾りと低い敷居が印象的。無料。",
       "zh": "1840年代福建移民为答谢海神妈祖而建。屋脊装饰和低门槛很有味道。免费。"
      },
      "photo": "chinatown-p3"
     },
     {
      "phase": "morning",
      "time": "11:40",
      "name": {
       "ko": "앤시앙 힐 & 클럽 스트리트",
       "en": "Ann Siang Hill & Club Street",
       "ja": "アンシアン・ヒル＆クラブ・ストリート",
       "zh": "安详山与客纳街"
      },
      "q": "Ann Siang Hill Singapore",
      "move": {
       "ko": "도보 6분",
       "en": "Walk 6 min",
       "ja": "徒歩6分",
       "zh": "步行6分钟"
      },
      "desc": {
       "ko": "언덕길에 카페와 작은 숍이 늘어선 골목. 11시 전후가 한산합니다.",
       "en": "A hill lane of cafés and small shops — quiet around eleven.",
       "ja": "坂道にカフェや小さな店が並ぶ路地。11時前後が空いています。",
       "zh": "坡道上的咖啡馆和小店，11点左右最清静。"
      }
     },
     {
      "phase": "lunch",
      "time": "12:30",
      "name": {
       "ko": "맥스웰 푸드센터",
       "en": "Maxwell Food Centre",
       "ja": "マクスウェル・フードセンター",
       "zh": "麦士威熟食中心"
      },
      "q": "Maxwell Food Centre Singapore",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "티엔티엔 치킨라이스(작은 접시 S$5), 죽, 생강차. 11:30~13:00은 줄이 길어 12:30 이후가 낫습니다. 월요일 휴무 가게가 많습니다.",
       "en": "Tian Tian chicken rice (S$5 small), congee, ginger tea. The 11:30–1 queue is long, so after half past twelve is kinder. Many stalls close on Mondays.",
       "ja": "ティエンティエンのチキンライス（小S$5）、粥、ジンジャーティー。11時30分〜13時は行列が長いので12時30分以降が楽です。月曜休みの店が多い。",
       "zh": "天天鸡饭（小份S$5）、粥、姜茶。11:30–13:00排队长，12:30以后更好。不少摊位周一休息。"
      },
      "photo": "th-food"
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "차이나타운 컴플렉스 & 스미스 스트리트",
       "en": "Chinatown Complex & Smith Street",
       "ja": "チャイナタウン・コンプレックス＆スミス・ストリート",
       "zh": "牛车水大厦与史密斯街"
      },
      "q": "Chinatown Complex Market Singapore",
      "move": {
       "ko": "도보 6분",
       "en": "Walk 6 min",
       "ja": "徒歩6分",
       "zh": "步行6分钟"
      },
      "desc": {
       "ko": "2층 푸드센터와 1층 시장. 건어물·약재·기념품을 한 번에 볼 수 있습니다. 현금이 편합니다.",
       "en": "A wet market below and a food centre above — dried goods, herbs and souvenirs in one loop. Cash is easier.",
       "ja": "1階が市場、2階がフードセンター。乾物・漢方・土産を一度に。現金が便利です。",
       "zh": "楼下菜市场、楼上熟食中心，干货、药材、纪念品一次看完。现金更方便。"
      }
     },
     {
      "phase": "afternoon",
      "time": "15:30",
      "name": {
       "ko": "스리 마리암만 사원",
       "en": "Sri Mariamman Temple",
       "ja": "スリ・マリアマン寺院",
       "zh": "马里安曼兴都庙"
      },
      "q": "Sri Mariamman Temple Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "싱가포르에서 가장 오래된 힌두 사원(1827). 화려한 고푸람이 길 끝에서 보입니다. 신발을 벗고, 예배 시간에는 조용히.",
       "en": "Singapore's oldest Hindu temple (1827), its gopuram visible from the end of the street. Shoes off, quiet during prayers.",
       "ja": "シンガポール最古のヒンドゥー寺院（1827年）。華やかなゴープラムが通りの端から見えます。靴を脱ぎ、礼拝中は静かに。",
       "zh": "新加坡最古老的印度庙（1827年），街尾就能看到华丽的塔门。脱鞋，礼拜时保持安静。"
      }
     },
     {
      "phase": "afternoon",
      "time": "16:30",
      "name": {
       "ko": "보트 키 → 클라크 키 산책",
       "en": "Boat Quay → Clarke Quay walk",
       "ja": "ボート・キー→クラーク・キー散歩",
       "zh": "驳船码头→克拉码头散步"
      },
      "q": "Boat Quay Singapore",
      "move": {
       "ko": "도보 15분",
       "en": "Walk 15 min",
       "ja": "徒歩15分",
       "zh": "步行15分钟"
      },
      "desc": {
       "ko": "강을 따라 걷는 길. 낮에는 그늘이 적고, 해 질 무렵부터 강변 식당이 문을 엽니다.",
       "en": "Follow the river. Little shade by day, and the riverside kitchens open as the light goes.",
       "ja": "川沿いの道。昼は日陰が少なく、夕方から川辺の店が開きます。",
       "zh": "沿河步道。白天遮阴少，傍晚河边餐厅陆续开门。"
      },
      "photo": "chinatown-p4"
     },
     {
      "phase": "evening",
      "time": "18:00",
      "name": {
       "ko": "싱가포르 리버 크루즈",
       "en": "Singapore River Cruise",
       "ja": "シンガポール・リバー・クルーズ",
       "zh": "新加坡河游船"
      },
      "q": "Singapore River Cruise Clarke Quay Jetty",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "40분 범보트 순환, 성인 S$28. 클라크 키 19:45·20:45 출발 레이저 쇼 크루즈는 S$38입니다.",
       "en": "A forty-minute bumboat loop, S$28 adult. The laser-show cruise leaves Clarke Quay at 7:45 and 8:45 for S$38.",
       "ja": "40分のバンボート周遊、大人S$28。クラーク・キー19時45分・20時45分発のレーザーショークルーズはS$38。",
       "zh": "40分钟驳船环游，成人S$28。克拉码头19:45、20:45出发的激光秀游船为S$38。"
      }
     },
     {
      "phase": "evening",
      "time": "19:30",
      "name": {
       "ko": "클라크 키 저녁",
       "en": "Dinner at Clarke Quay",
       "ja": "クラーク・キーで夕食",
       "zh": "克拉码头晚餐"
      },
      "q": "Clarke Quay Singapore",
      "move": {
       "ko": "도보 3분",
       "en": "Walk 3 min",
       "ja": "徒歩3分",
       "zh": "步行3分钟"
      },
      "desc": {
       "ko": "강변 식당에서 칠리 크랩이나 사테. 주말 저녁은 예약이 좋습니다.",
       "en": "Chilli crab or satay at a riverside table. Book ahead at weekends.",
       "ja": "川辺の店でチリクラブやサテ。週末の夜は予約が安心です。",
       "zh": "河边吃辣椒螃蟹或沙爹。周末晚餐最好订位。"
      },
      "photo": "chinatown-p2"
     },
     {
      "phase": "return",
      "time": "21:00",
      "name": {
       "ko": "차이나타운역",
       "en": "Chinatown MRT",
       "ja": "チャイナタウン駅",
       "zh": "牛车水站"
      },
      "q": "Chinatown MRT Station Singapore",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "강변에서 차이나타운으로 돌아와 마무리. 늦게까지 있으려면 클라크 키역(NE5)이 더 가깝습니다.",
       "en": "Walk back through the lanes, or use Clarke Quay MRT (NE5) if you stay late.",
       "ja": "川辺からチャイナタウンへ戻って終了。遅くまでいるならクラーク・キー駅（NE5）が近いです。",
       "zh": "从河边走回牛车水收尾；待得晚就从克拉码头站（NE5）走。"
      }
     }
    ]
   }
  ],
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早餐"
    },
    "emoji": "🫓",
    "dish": {
     "ko": "로티 프라타",
     "en": "Roti prata",
     "ja": "ロティ・プラタ",
     "zh": "印度煎饼"
    },
    "note": {
     "ko": "바삭한 인도식 납작빵에 커리. S$3~6.",
     "en": "Flaky flatbread with curry, S$3–6.",
     "ja": "サクサクのインド式平パンにカレー。S$3〜6。",
     "zh": "酥脆印度煎饼配咖喱，S$3–6。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "昼",
     "zh": "午餐"
    },
    "emoji": "🍚",
    "dish": {
     "ko": "하이난 치킨라이스",
     "en": "Hainanese chicken rice",
     "ja": "海南鶏飯",
     "zh": "海南鸡饭"
    },
    "note": {
     "ko": "맥스웰의 티엔티엔이 유명합니다. 작은 접시 S$5.",
     "en": "Tian Tian at Maxwell is the famous one — S$5 small.",
     "ja": "マクスウェルのティエンティエンが有名。小S$5。",
     "zh": "麦士威的天天最有名，小份S$5。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🥞",
    "dish": {
     "ko": "쿠에 팬케이크 · 아이스 캉콩",
     "en": "Kueh & ice kachang",
     "ja": "クエ・アイスカチャン",
     "zh": "糕点与红豆冰"
    },
    "note": {
     "ko": "시장 골목에서 파는 작은 떡과 얼음 디저트. S$2~5.",
     "en": "Small cakes and shaved ice from the market lanes, S$2–5.",
     "ja": "市場の路地で売る小さな餅と氷デザート。S$2〜5。",
     "zh": "市场巷子里的小糕点和刨冰，S$2–5。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夜",
     "zh": "晚餐"
    },
    "emoji": "🦐",
    "dish": {
     "ko": "칠리 크랩 · 사테",
     "en": "Chilli crab & satay",
     "ja": "チリクラブ・サテ",
     "zh": "辣椒螃蟹·沙爹"
    },
    "note": {
     "ko": "보트 키·클라크 키 강변에서. 칠리 크랩 1kg S$80 전후.",
     "en": "On the Boat Quay and Clarke Quay waterfront; chilli crab around S$80 a kilo.",
     "ja": "ボート・キー・クラーク・キーの川辺で。チリクラブ1kg S$80前後。",
     "zh": "驳船码头、克拉码头河边；辣椒螃蟹每公斤约S$80。"
    }
   }
  ],
  "photos": [
   {
    "file": "chinatown-cover",
    "cap": {
     "ko": "불치사원",
     "en": "Buddha Tooth Relic Temple",
     "ja": "仏歯寺",
     "zh": "佛牙寺"
    }
   },
   {
    "file": "chinatown-p1",
    "cap": {
     "ko": "차이나타운 상점가",
     "en": "Chinatown shophouses",
     "ja": "チャイナタウンの店屋",
     "zh": "牛车水店屋"
    }
   },
   {
    "file": "chinatown-p2",
    "cap": {
     "ko": "클라크 키 야경",
     "en": "Clarke Quay at night",
     "ja": "クラーク・キーの夜景",
     "zh": "克拉码头夜景"
    }
   },
   {
    "file": "chinatown-p3",
    "cap": {
     "ko": "티안혹키엔 사원",
     "en": "Thian Hock Keng",
     "ja": "ティアン・ホック・ケン",
     "zh": "天福宫"
    }
   },
   {
    "file": "chinatown-p4",
    "cap": {
     "ko": "보트 키",
     "en": "Boat Quay",
     "ja": "ボート・キー",
     "zh": "驳船码头"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "마리나 베이",
     "en": "Marina Bay",
     "ja": "マリーナベイ",
     "zh": "滨海湾"
    },
    "q": "Marina Bay Singapore",
    "desc": {
     "ko": "보트 키에서 만을 따라 20분 걸으면 머라이언과 샌즈입니다.",
     "en": "Twenty minutes along the bay from Boat Quay brings you to the Merlion and the Sands.",
     "ja": "ボート・キーから湾沿いに20分歩くとマーライオンとサンズ。",
     "zh": "从驳船码头沿海湾走20分钟就是鱼尾狮和金沙。"
    }
   },
   {
    "name": {
     "ko": "포트 캐닝 파크",
     "en": "Fort Canning Park",
     "ja": "フォート・カニング・パーク",
     "zh": "福康宁公园"
    },
    "q": "Fort Canning Park Singapore",
    "desc": {
     "ko": "언덕 위의 옛 요새 공원. 나무 그늘이 많아 낮에도 걷기 좋습니다.",
     "en": "The old hilltop fort park, deep in shade even at midday.",
     "ja": "丘の上の旧要塞公園。木陰が多く昼でも歩きやすい。",
     "zh": "山丘上的旧要塞公园，树荫多，中午也能走。"
    }
   },
   {
    "name": {
     "ko": "티옹 바루",
     "en": "Tiong Bahru",
     "ja": "ティオン・バル",
     "zh": "中峇鲁"
    },
    "q": "Tiong Bahru Singapore",
    "desc": {
     "ko": "1930년대 아파트와 동네 빵집·카페가 남은 골목. MRT 2정거장.",
     "en": "1930s flats, a neighbourhood bakery and cafés — two MRT stops away.",
     "ja": "1930年代の集合住宅と街のパン屋・カフェが残る路地。MRT2駅。",
     "zh": "1930年代组屋与社区面包店、咖啡馆，地铁2站。"
    }
   }
  ],
  "tip": {
   "ko": "사원은 어깨와 무릎을 가려야 들어갈 수 있습니다. 얇은 스카프 하나면 두 사원 모두 해결됩니다.",
   "en": "Temples want shoulders and knees covered — one light scarf covers both visits.",
   "ja": "寺院は肩と膝を隠す必要があります。薄いスカーフ一枚で二つの寺院とも大丈夫です。",
   "zh": "进寺庙要遮肩遮膝，一条薄围巾就能应付两处。"
  }
 },
 {
  "id": "kampong",
  "emoji": "🕌",
  "region": "heritage",
  "tint": "#B0603C",
  "name": {
   "ko": "리틀 인디아",
   "en": "Little India",
   "ja": "リトル・インディア",
   "zh": "小印度"
  },
  "sub": {
   "ko": "리틀 인디아 · 캄퐁 글램",
   "en": "Little India & Kampong Glam",
   "ja": "リトル・インディア・カンポン・グラム",
   "zh": "小印度·甘榜格南"
  },
  "tag": {
   "ko": "인도와 아랍, 두 동네의 색",
   "en": "Two quarters, two palettes",
   "ja": "インドとアラブ、二つの街の色",
   "zh": "印度与阿拉伯，两种街区的颜色"
  },
  "intro": {
   "ko": "지하철 두 정거장 사이에 다른 나라가 두 개 있습니다. 리틀 인디아는 사리와 향신료, 화환 냄새가 골목을 채우고, 캄퐁 글램은 술탄 모스크를 중심으로 카페와 벽화, 아랍 스트리트의 직물 가게가 이어집니다. 사진이 잘 나오는 동네입니다.",
   "en": "Two countries sit two MRT stops apart. Little India fills its lanes with saris, spices and flower garlands; Kampong Glam circles the Sultan Mosque with cafés, murals and the fabric shops of Arab Street. A quarter that photographs well.",
   "ja": "MRT二駅の間に別の国が二つあります。リトル・インディアはサリーとスパイス、花輪の香りが路地を満たし、カンポン・グラムはサルタン・モスクを中心にカフェと壁画、アラブ・ストリートの布屋が続きます。写真がよく撮れる街です。",
   "zh": "两站地铁之间有两个“国家”。小印度的巷子满是纱丽、香料和花环；甘榜格南围绕苏丹回教堂，咖啡店、壁画和亚拉街的布店一路延伸。很上镜的街区。"
  },
  "transport": {
   "ko": "도보 + MRT",
   "en": "Walk + MRT",
   "ja": "徒歩＋MRT",
   "zh": "步行＋地铁"
  },
  "duration": {
   "ko": "약 8시간",
   "en": "About 8 hours",
   "ja": "約8時間",
   "zh": "约8小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "사원·모스크",
    "en": "Temples & mosque",
    "ja": "寺院・モスク",
    "zh": "寺庙·回教堂"
   },
   {
    "ko": "골목 사진",
    "en": "Lane photography",
    "ja": "路地の写真",
    "zh": "巷拍"
   }
  ],
  "hub": {
   "ko": "리틀 인디아역 (NE7·DT12)",
   "en": "Little India MRT (NE7·DT12)",
   "ja": "リトル・インディア駅（NE7・DT12）",
   "zh": "小印度站（NE7·DT12）",
   "q": "Little India MRT Station Singapore",
   "note": {
    "ko": "C출구로 나오면 부팔로 로드입니다. 술탄 모스크까지는 도보 25분, 더우면 MRT로 부기스까지 2정거장을 이용하세요.",
    "en": "Exit C puts you on Buffalo Road. The Sultan Mosque is a 25-minute walk, or two MRT stops to Bugis if the heat wins.",
    "ja": "C出口を出るとバッファロー・ロード。サルタン・モスクまで徒歩25分、暑ければMRTでブギスまで2駅を。",
    "zh": "C出口就是水牛路。走到苏丹回教堂约25分钟；太热就坐地铁两站到武吉士。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "스리 베이라마칼리암만에서 하지 레인까지",
     "en": "From Sri Veeramakaliamman to Haji Lane",
     "ja": "スリ・ベイラマカリアンマンからハジ・レーンまで",
     "zh": "从维拉玛卡里雅曼兴都庙到哈芝巷"
    },
    "meta": {
     "ko": "8곳 · 약 8시간 · 도보 5km",
     "en": "8 stops · about 8 hours · 5 km on foot",
     "ja": "8か所・約8時間・徒歩5km",
     "zh": "8个地点，约8小时，步行5公里"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:30",
      "name": {
       "ko": "리틀 인디아역",
       "en": "Little India MRT",
       "ja": "リトル・インディア駅",
       "zh": "小印度站"
      },
      "q": "Little India MRT Station Singapore",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "C출구에서 세랑군 로드로. 아침부터 화환 가게와 향신료 가게가 문을 엽니다.",
       "en": "Exit C onto Serangoon Road. The garland and spice shops are already open.",
       "ja": "C出口からセランゴン・ロードへ。朝から花輪屋とスパイス屋が開いています。",
       "zh": "C出口到实龙岗路，花环店和香料店一早已开门。"
      }
     },
     {
      "phase": "morning",
      "time": "09:45",
      "name": {
       "ko": "스리 베이라마칼리암만 사원",
       "en": "Sri Veeramakaliamman Temple",
       "ja": "スリ・ベイラマカリアンマン寺院",
       "zh": "维拉玛卡里雅曼兴都庙"
      },
      "q": "Sri Veeramakaliamman Temple Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "1855년에 세워진 인도 사원. 아침 예배 시간에는 북소리가 울립니다. 무료, 신발을 벗고 들어갑니다.",
       "en": "An Indian temple founded in 1855; drums during the morning prayers. Free, shoes off at the door.",
       "ja": "1855年建立のヒンドゥー寺院。朝の礼拝では太鼓が響きます。無料、靴を脱いで入ります。",
       "zh": "1855年建的印度庙，早晨礼拜时有鼓声。免费，进门脱鞋。"
      },
      "photo": "kampong-p2"
     },
     {
      "phase": "morning",
      "time": "10:40",
      "name": {
       "ko": "리틀 인디아 상점가",
       "en": "Little India shops",
       "ja": "リトル・インディアの商店街",
       "zh": "小印度商店街"
      },
      "q": "Serangoon Road Little India Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "사리 가게, 화환 가게, 금은방. 사진을 찍을 때는 상인에게 먼저 손짓하는 게 좋습니다.",
       "en": "Sari shops, garland stalls, goldsmiths. Ask with a gesture before you photograph the stalls.",
       "ja": "サリー屋、花輪屋、金銀店。写真を撮る前に店主にひとつジェスチャーを。",
       "zh": "纱丽店、花环摊、金铺。拍照前先向店主示意。"
      }
     },
     {
      "phase": "morning",
      "time": "11:30",
      "name": {
       "ko": "테카 센터",
       "en": "Tekka Centre",
       "ja": "テッカ・センター",
       "zh": "竹脚中心"
      },
      "q": "Tekka Centre Singapore",
      "move": {
       "ko": "도보 4분",
       "en": "Walk 4 min",
       "ja": "徒歩4分",
       "zh": "步行4分钟"
      },
      "desc": {
       "ko": "1층 습시장과 사리 상점, 2층 푸드센터. 인도식 아침(도사·바투라)을 여기서 먹습니다.",
       "en": "Wet market and sari stalls below, a food centre above — have an Indian breakfast of dosa or bhatura here.",
       "ja": "1階は市場とサリー店、2階はフードセンター。インド式の朝食（ドーサ・バトゥーラ）をここで。",
       "zh": "楼下菜市场和纱丽店，楼上熟食中心；在这里吃印度式早餐（多萨、巴图拉）。"
      },
      "photo": "kampong-p3"
     },
     {
      "phase": "lunch",
      "time": "12:30",
      "name": {
       "ko": "테카 푸드코트 점심",
       "en": "Lunch at Tekka",
       "ja": "テッカで昼食",
       "zh": "竹脚午餐"
      },
      "q": "Tekka Centre Food Court",
      "move": {
       "ko": "같은 건물",
       "en": "Same building",
       "ja": "同じ建物",
       "zh": "同一栋楼"
      },
      "desc": {
       "ko": "도사 S$3~5, 비리아니 S$6~8. 채식 메뉴가 많고, 손으로 먹는 사람도 많습니다.",
       "en": "Dosa S$3–5, biryani S$6–8. Plenty of vegetarian options, and plenty of people eating with their hands.",
       "ja": "ドーサS$3〜5、ビリヤニS$6〜8。ベジタリアンも多く、手で食べる人も多いです。",
       "zh": "多萨S$3–5，印度香饭S$6–8。素食选择多，用手吃的人也不少。"
      }
     },
     {
      "phase": "afternoon",
      "time": "13:30",
      "name": {
       "ko": "무스타파 센터",
       "en": "Mustafa Centre",
       "ja": "ムスタファ・センター",
       "zh": "慕达发中心"
      },
      "q": "Mustafa Centre Singapore",
      "move": {
       "ko": "도보 7분",
       "en": "Walk 7 min",
       "ja": "徒歩7分",
       "zh": "步行7分钟"
      },
      "desc": {
       "ko": "24시간 대형 상점. 향신료·과자·기념품을 한 번에 사기 좋습니다. 좁은 통로가 미로 같습니다.",
       "en": "A 24-hour department store for spices, sweets and souvenirs in one sweep — narrow aisles, maze-like.",
       "ja": "24時間営業の大型店。スパイス・菓子・土産を一度に。狭い通路は迷路のよう。",
       "zh": "24小时大型商店，香料、糖果、纪念品一次买齐；通道狭窄像迷宫。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:30",
      "name": {
       "ko": "술탄 모스크",
       "en": "Sultan Mosque",
       "ja": "サルタン・モスク",
       "zh": "苏丹回教堂"
      },
      "q": "Sultan Mosque Singapore",
      "move": {
       "ko": "MRT 2정거장 + 도보 5분",
       "en": "2 MRT stops + 5 min walk",
       "ja": "MRT2駅＋徒歩5分",
       "zh": "地铁2站＋步行5分钟"
      },
      "desc": {
       "ko": "1824년 세워진 싱가포르 최대 모스크. 금색 돔과 낮은 담장. 무료이며 예배 시간 외에 관람합니다. 복장은 어깨·무릎을 가립니다.",
       "en": "Singapore's largest mosque, founded in 1824 — a gold dome above a low wall. Free, outside prayer times; shoulders and knees covered.",
       "ja": "1824年建立のシンガポール最大のモスク。金色のドームと低い塀。無料、礼拝時間外に見学。肩と膝を隠します。",
       "zh": "新加坡最大的回教堂，建于1824年，金顶与矮墙。免费，礼拜时间外参观；需遮肩遮膝。"
      },
      "photo": "kampong-cover"
     },
     {
      "phase": "afternoon",
      "time": "15:30",
      "name": {
       "ko": "하지 레인 & 아랍 스트리트",
       "en": "Haji Lane & Arab Street",
       "ja": "ハジ・レーン＆アラブ・ストリート",
       "zh": "哈芝巷与亚拉街"
      },
      "q": "Haji Lane Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "벽화와 작은 편집숍, 카페가 늘어선 좁은 골목. 아랍 스트리트에서는 직물과 향수를 봅니다.",
       "en": "Murals, tiny boutiques and cafés in a narrow lane; Arab Street is for fabric and perfume.",
       "ja": "壁画と小さなセレクトショップ、カフェが並ぶ狭い路地。アラブ・ストリートでは布と香水を。",
       "zh": "壁画、小店和咖啡馆挤在窄巷里；亚拉街看布料和香水。"
      },
      "photo": "kampong-p1"
     },
     {
      "phase": "evening",
      "time": "17:30",
      "name": {
       "ko": "부기스 정션",
       "en": "Bugis Junction",
       "ja": "ブギス・ジャンクション",
       "zh": "武吉士商场"
      },
      "q": "Bugis Junction Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "더위를 피해 몰 안으로. 저녁 전에 잠깐 앉아 쉬기 좋습니다.",
       "en": "Step into the mall to cool down and sit before dinner.",
       "ja": "モールに入って涼み、夕食前に少し休憩。",
       "zh": "进商场避暑，晚餐前坐下歇一会儿。"
      }
     },
     {
      "phase": "evening",
      "time": "18:30",
      "name": {
       "ko": "캄퐁 글램 저녁",
       "en": "Dinner in Kampong Glam",
       "ja": "カンポン・グラムで夕食",
       "zh": "甘榜格南晚餐"
      },
      "q": "Arab Street Singapore restaurants",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "터키·중동 음식이나 인도 커리. 해가 지면 모스크가 조명에 비칩니다.",
       "en": "Turkish or Middle Eastern plates, or an Indian curry. After dark the mosque is lit.",
       "ja": "トルコ・中東料理かインドカレー。日が落ちるとモスクがライトアップされます。",
       "zh": "土耳其、中东菜或印度咖喱。天黑后回教堂会亮灯。"
      }
     },
     {
      "phase": "return",
      "time": "20:00",
      "name": {
       "ko": "부기스역",
       "en": "Bugis MRT",
       "ja": "ブギス駅",
       "zh": "武吉士站"
      },
      "q": "Bugis MRT Station Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "이스트웨스트선과 다운타운선. 숙소가 리틀 인디아 쪽이면 MRT로 두 정거장입니다.",
       "en": "East West and Downtown lines; two stops back to Little India if you are staying there.",
       "ja": "イーストウエスト線とダウンタウン線。リトル・インディア方面の宿なら2駅です。",
       "zh": "东西线与市区线；住小印度方向的话两站回去。"
      }
     }
    ]
   }
  ],
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早餐"
    },
    "emoji": "🫓",
    "dish": {
     "ko": "도사 · 바투라",
     "en": "Dosa & bhatura",
     "ja": "ドーサ・バトゥーラ",
     "zh": "多萨·巴图拉"
    },
    "note": {
     "ko": "테카 센터 2층에서 S$3~5. 채식 아침입니다.",
     "en": "On the second floor of Tekka Centre, S$3–5 — a vegetarian breakfast.",
     "ja": "テッカ・センター2階でS$3〜5。ベジタリアンの朝食。",
     "zh": "竹脚中心二楼，S$3–5，素食早餐。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "昼",
     "zh": "午餐"
    },
    "emoji": "🍛",
    "dish": {
     "ko": "비리아니 · 남빵",
     "en": "Biryani & naan",
     "ja": "ビリヤニ・ナン",
     "zh": "印度香饭·馕"
    },
    "note": {
     "ko": "향신료가 진한 한 접시. S$6~10.",
     "en": "A spice-heavy plate, S$6–10.",
     "ja": "スパイスの効いた一皿。S$6〜10。",
     "zh": "香料味浓的一盘，S$6–10。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🫖",
    "dish": {
     "ko": "테 타릭 · 카야 토스트",
     "en": "Teh tarik & kaya toast",
     "ja": "テ・タリックとカヤトースト",
     "zh": "拉茶与咖椰吐司"
    },
    "note": {
     "ko": "인도식 밀크티와 토스트. S$3~5.",
     "en": "Pulled milk tea and toast, S$3–5.",
     "ja": "インド式ミルクティーとトースト。S$3〜5。",
     "zh": "印度拉茶配吐司，S$3–5。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夜",
     "zh": "晚餐"
    },
    "emoji": "🍢",
    "dish": {
     "ko": "미 고렝 · 사테",
     "en": "Mee goreng & satay",
     "ja": "ミーゴレン・サテ",
     "zh": "马来炒面·沙爹"
    },
    "note": {
     "ko": "캄퐁 글램 골목에서. 1인 S$15~25.",
     "en": "In the Kampong Glam lanes, S$15–25 a head.",
     "ja": "カンポン・グラムの路地で。一人S$15〜25。",
     "zh": "在甘榜格南巷子里，人均S$15–25。"
    }
   }
  ],
  "photos": [
   {
    "file": "kampong-cover",
    "cap": {
     "ko": "술탄 모스크",
     "en": "Sultan Mosque",
     "ja": "サルタン・モスク",
     "zh": "苏丹回教堂"
    }
   },
   {
    "file": "kampong-p1",
    "cap": {
     "ko": "하지 레인",
     "en": "Haji Lane",
     "ja": "ハジ・レーン",
     "zh": "哈芝巷"
    }
   },
   {
    "file": "kampong-p2",
    "cap": {
     "ko": "스리 베이라마칼리암만",
     "en": "Sri Veeramakaliamman",
     "ja": "スリ・ベイラマカリアンマン",
     "zh": "维拉玛卡里雅曼兴都庙"
    }
   },
   {
    "file": "kampong-p3",
    "cap": {
     "ko": "테카 센터",
     "en": "Tekka Centre",
     "ja": "テッカ・センター",
     "zh": "竹脚中心"
    }
   },
   {
    "file": "kampong-p4",
    "cap": {
     "ko": "아랍 스트리트",
     "en": "Arab Street",
     "ja": "アラブ・ストリート",
     "zh": "亚拉街"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "리틀 인디아 벽화",
     "en": "Little India murals",
     "ja": "リトル・インディアの壁画",
     "zh": "小印度壁画"
    },
    "q": "Little India murals Singapore",
    "desc": {
     "ko": "골목 곳곳에 그려진 벽화. 걸으면서 찾는 재미가 있습니다.",
     "en": "Murals painted through the back lanes — half the fun is finding them.",
     "ja": "路地のあちこちに描かれた壁画。歩きながら探す楽しみがあります。",
     "zh": "巷子里各处的壁画，边走边找很有意思。"
    }
   },
   {
    "name": {
     "ko": "부기스 플러스",
     "en": "Bugis+",
     "ja": "ブギス＋",
     "zh": "Bugis+"
    },
    "q": "Bugis+ Singapore",
    "desc": {
     "ko": "젊은 브랜드와 푸드코트가 있는 몰. 부기스 정션과 연결됩니다.",
     "en": "A younger mall of labels and a food court, linked to Bugis Junction.",
     "ja": "若いブランドとフードコートのモール。ブギス・ジャンクションとつながります。",
     "zh": "年轻品牌和美食广场，与武吉士商场相连。"
    }
   },
   {
    "name": {
     "ko": "차임스",
     "en": "Chijmes",
     "ja": "チャイムス",
     "zh": "赞美广场"
    },
    "q": "Chijmes Singapore",
    "desc": {
     "ko": "옛 수도원 건물이 식당가가 된 곳. 저녁 조명이 예쁩니다.",
     "en": "An old convent turned restaurant courtyard — best after dark.",
     "ja": "旧修道院がレストラン街になった場所。夜の灯りがきれいです。",
     "zh": "旧修道院改成的餐饮庭院，晚上灯光很美。"
    }
   }
  ],
  "tip": {
   "ko": "두 동네 모두 사원·모스크가 있는 생활 공간입니다. 어깨를 가리는 옷과 편한 신발을 신고, 예배 시간에는 조용히 지나가세요.",
   "en": "Both quarters are living neighbourhoods with working temples and a mosque. Cover your shoulders, wear easy shoes, and keep quiet during prayers.",
   "ja": "どちらの街も寺院・モスクのある生活空間です。肩を隠す服と歩きやすい靴で、礼拝中は静かに。",
   "zh": "两个街区都是有寺庙、回教堂的生活社区。遮肩、穿好走的鞋，礼拜时安静经过。"
  }
 },
 {
  "id": "orchard",
  "emoji": "🌿",
  "region": "garden",
  "tint": "#5B8C5A",
  "name": {
   "ko": "오차드",
   "en": "Orchard",
   "ja": "オーチャード",
   "zh": "乌节"
  },
  "sub": {
   "ko": "오차드 로드 · 보타닉 가든",
   "en": "Orchard Road & Botanic Gardens",
   "ja": "オーチャード・ロード・ボタニック・ガーデン",
   "zh": "乌节路·植物园"
  },
  "tag": {
   "ko": "쇼핑가 뒤편의 열대 정원",
   "en": "The garden behind the shopping street",
   "ja": "ショッピング街の裏手にある熱帯の庭",
   "zh": "购物街背后的热带花园"
  },
  "intro": {
   "ko": "오차드 로드는 싱가포르 쇼핑의 중심이고, 한 정거장 옆에는 유네스코 세계유산인 보타닉 가든이 있습니다. 오전에는 정원을 걷고, 오후에는 몰에서 더위를 피하고, 저녁에는 오차드의 불빛을 보는 순서가 좋습니다.",
   "en": "Orchard Road is where Singapore shops, and one stop away sits the Botanic Gardens, a UNESCO World Heritage site. Walk the garden in the morning, escape the heat in the malls after lunch, and see Orchard lit up at dusk.",
   "ja": "オーチャード・ロードはシンガポールの買い物の中心、その一駅隣にはユネスコ世界遺産のボタニック・ガーデンがあります。午前は庭を歩き、午後はモールで暑さを避け、夕方はオーチャードの灯りを見る順番がいいです。",
   "zh": "乌节路是新加坡的购物中心，隔一站就是联合国教科文世界遗产植物园。上午逛园子，午后进商场避暑，傍晚看乌节路的灯光。"
  },
  "transport": {
   "ko": "도보 + MRT",
   "en": "Walk + MRT",
   "ja": "徒歩＋MRT",
   "zh": "步行＋地铁"
  },
  "duration": {
   "ko": "약 8시간",
   "en": "About 8 hours",
   "ja": "約8時間",
   "zh": "约8小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "아침 정원",
    "en": "Garden mornings",
    "ja": "朝の庭",
    "zh": "清晨花园"
   },
   {
    "ko": "실내 쇼핑",
    "en": "Indoor shopping",
    "ja": "屋内ショッピング",
    "zh": "室内购物"
   }
  ],
  "hub": {
   "ko": "오차드역 (NS22·TE14)",
   "en": "Orchard MRT (NS22·TE14)",
   "ja": "オーチャード駅（NS22・TE14）",
   "zh": "乌节站（NS22·TE14）",
   "q": "Orchard MRT Station Singapore",
   "note": {
    "ko": "NS22·TE14. ION 오차드 지하로 바로 이어집니다. 보타닉 가든은 보타닉 가든역(DT9)이 가깝습니다.",
    "en": "NS22/TE14, opening straight into ION Orchard below ground. For the Botanic Gardens, Botanic Gardens MRT (DT9) is closer.",
    "ja": "NS22・TE14。IONオーチャードの地下に直結。ボタニック・ガーデンはボタニック・ガーデン駅（DT9）が近いです。",
    "zh": "NS22·TE14，地下直通ION商场。去植物园则 botanical gardens 站（DT9）更近。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "보타닉 가든에서 오차드의 밤까지",
     "en": "Botanic Gardens to Orchard after dark",
     "ja": "ボタニック・ガーデンからオーチャードの夜まで",
     "zh": "从植物园到乌节夜色"
    },
    "meta": {
     "ko": "8곳 · 약 8시간 · 도보 5km",
     "en": "8 stops · about 8 hours · 5 km on foot",
     "ja": "8か所・約8時間・徒歩5km",
     "zh": "8个地点，约8小时，步行5公里"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:00",
      "name": {
       "ko": "보타닉 가든역",
       "en": "Botanic Gardens MRT",
       "ja": "ボタニック・ガーデン駅",
       "zh": "植物园站"
      },
      "q": "Botanic Gardens MRT Station Singapore",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "DT9. A출구에서 정원으로 바로 이어집니다. 아침 공기가 하루 중 가장 시원합니다.",
       "en": "DT9, exit A straight into the gardens — the coolest air of the day.",
       "ja": "DT9。A出口から庭へ直結。朝の空気が一日で一番涼しいです。",
       "zh": "DT9，A出口直通园区；清晨是一天中最凉的时候。"
      }
     },
     {
      "phase": "morning",
      "time": "09:15",
      "name": {
       "ko": "싱가포르 보타닉 가든",
       "en": "Singapore Botanic Gardens",
       "ja": "シンガポール・ボタニック・ガーデン",
       "zh": "新加坡植物园"
      },
      "q": "Singapore Botanic Gardens",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "1859년에 조성된 열대 정원, 2015년 유네스코 세계유산. 무료, 05~24시. 넓어서 보고 싶은 곳을 먼저 정하세요.",
       "en": "A tropical garden laid out in 1859 and made a UNESCO site in 2015. Free, 5 a.m. to midnight — pick two corners rather than trying to see it all.",
       "ja": "1859年に造られた熱帯の庭園、2015年にユネスコ世界遺産。無料、5〜24時。広いので見たい場所を先に決めて。",
       "zh": "1859年开辟的热带园林，2015年列入世界遗产。免费，5–24点；园子很大，先挑两个角落看。"
      },
      "photo": "orchard-p1"
     },
     {
      "phase": "morning",
      "time": "10:15",
      "name": {
       "ko": "내셔널 오키드 가든",
       "en": "National Orchid Garden",
       "ja": "ナショナル・オーキッド・ガーデン",
       "zh": "国家胡姬花园"
      },
      "q": "National Orchid Garden Singapore",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "1,000종이 넘는 난. 비거주자 성인 S$15, 08:30~19시(입장 마감 18시). 한 시간이면 충분합니다.",
       "en": "More than a thousand orchid species. S$15 for a non-resident adult, 8:30 a.m. to 7 p.m. (last entry 6). An hour is enough.",
       "ja": "1,000種以上のラン。非居住者大人S$15、8時30分〜19時（最終入場18時）。一時間で十分です。",
       "zh": "一千多种兰花。非居民成人S$15，8:30–19点（最后入场18点）。一小时足够。"
      },
      "photo": "orchard-p2"
     },
     {
      "phase": "morning",
      "time": "11:30",
      "name": {
       "ko": "스완 레이크",
       "en": "Swan Lake",
       "ja": "スワン・レイク",
       "zh": "天鹅湖"
      },
      "q": "Swan Lake Singapore Botanic Gardens",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "호수 주변 그늘길. 다람쥐와 도마뱀이 자주 보이고, 벤치가 많아 쉬기 좋습니다.",
       "en": "A shaded loop around the lake — squirrels, monitor lizards and plenty of benches.",
       "ja": "湖の周りの木陰の道。リスやオオトカゲがよく見え、ベンチも多い。",
       "zh": "湖边的林荫道，常能看到松鼠和巨蜥，长椅也多。"
      }
     },
     {
      "phase": "lunch",
      "time": "12:30",
      "name": {
       "ko": "데мп시 힐",
       "en": "Dempsey Hill",
       "ja": "デンプシー・ヒル",
       "zh": "登布西山"
      },
      "q": "Dempsey Hill Singapore",
      "move": {
       "ko": "버스 10분",
       "en": "Bus 10 min",
       "ja": "バス10分",
       "zh": "巴士10分钟"
      },
      "desc": {
       "ko": "정원 남쪽의 옛 영국군 막사가 식당·카페로 바뀐 곳. 1인 S$20~35, 그늘이 많습니다.",
       "en": "Old British barracks south of the gardens, now restaurants and cafés in the trees. S$20–35 a head.",
       "ja": "庭園南側の旧英軍兵舎がレストラン・カフェに。一人S$20〜35、木陰が多い。",
       "zh": "植物园南侧旧英军宿舍改成的餐厅和咖啡馆，人均S$20–35，树荫多。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "오차드 로드",
       "en": "Orchard Road",
       "ja": "オーチャード・ロード",
       "zh": "乌节路"
      },
      "q": "Orchard Road Singapore",
      "move": {
       "ko": "MRT 3정거장",
       "en": "3 MRT stops",
       "ja": "MRT3駅",
       "zh": "地铁3站"
      },
      "desc": {
       "ko": "ION·파라곤·탕 플라자 등 몰이 이어집니다. 에어컨이 세니 얇은 겉옷을 챙기세요.",
       "en": "ION, Paragon, Tang Plaza and more, one after another. The air-conditioning is strong — bring a layer.",
       "ja": "ION・パラゴン・タン・プラザなどモールが続きます。冷房が強いので薄い羽織りを。",
       "zh": "ION、百丽宫、董厦等商场一路相连。空调很冷，带件薄外套。"
      },
      "photo": "orchard-cover"
     },
     {
      "phase": "afternoon",
      "time": "15:30",
      "name": {
       "ko": "ION 오차드",
       "en": "ION Orchard",
       "ja": "IONオーチャード",
       "zh": "ION乌节"
      },
      "q": "ION Orchard Singapore",
      "move": {
       "ko": "도보 3분",
       "en": "Walk 3 min",
       "ja": "徒歩3分",
       "zh": "步行3分钟"
      },
      "desc": {
       "ko": "지하 상점가와 디저트. 카야 토스트나 아이스 캉콩으로 잠깐 쉬어 갑니다.",
       "en": "Basement shops and dessert — a kaya toast or ice kachang pause.",
       "ja": "地下のショップとデザート。カヤトーストやアイスカチャンでひと休み。",
       "zh": "地下店铺和甜品，用咖椰吐司或红豆冰歇一下。"
      },
      "photo": "orchard-p3"
     },
     {
      "phase": "evening",
      "time": "17:00",
      "name": {
       "ko": "에메랄드 힐",
       "en": "Emerald Hill",
       "ja": "エメラルド・ヒル",
       "zh": "翡翠山"
      },
      "q": "Emerald Hill Singapore",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "오차드 옆 조용한 페라나칸 셔터하우스 골목. 사진 찍기 좋고 사람이 적습니다.",
       "en": "A quiet lane of Peranakan shophouses beside Orchard — photogenic, and almost empty.",
       "ja": "オーチャード脇の静かなプラナカン店屋の路地。写真向きで人が少ない。",
       "zh": "乌节旁安静的土生华人店屋小巷，好拍且人少。"
      },
      "photo": "orchard-p4"
     },
     {
      "phase": "evening",
      "time": "18:30",
      "name": {
       "ko": "오차드 저녁",
       "en": "Dinner on Orchard",
       "ja": "オーチャードで夕食",
       "zh": "乌节晚餐"
      },
      "q": "Orchard Road Singapore restaurants",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "몰 안 식당이나 근처 호커. 한 정거장 거리의 뉴턴 서커스는 사테로 유명합니다.",
       "en": "A mall restaurant, or a hawker centre nearby — Newton Circus, one stop away, is known for satay.",
       "ja": "モール内のレストランか近くのホーカー。一駅先のニュートン・サーカスはサテで有名です。",
       "zh": "商场餐厅或附近熟食中心；一站外的纽顿圈以沙爹出名。"
      }
     },
     {
      "phase": "return",
      "time": "20:00",
      "name": {
       "ko": "오차드역",
       "en": "Orchard MRT",
       "ja": "オーチャード駅",
       "zh": "乌节站"
      },
      "q": "Orchard MRT Station Singapore",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "NS22·TE14. 숙소 방향에 따라 다운타운선이나 노스사우스선을 이용하세요.",
       "en": "NS22/TE14 — Downtown or North South line depending on where you stay.",
       "ja": "NS22・TE14。宿の方向に合わせてダウンタウン線かノースサウス線を。",
       "zh": "NS22·TE14，按住宿方向选市区线或南北线。"
      }
     }
    ]
   }
  ],
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早餐"
    },
    "emoji": "🍞",
    "dish": {
     "ko": "카야 토스트 · 반숙란",
     "en": "Kaya toast & soft eggs",
     "ja": "カヤトーストと半熟卵",
     "zh": "咖椰吐司配半熟蛋"
    },
    "note": {
     "ko": "정원 가기 전에 S$5~8로 든든하게.",
     "en": "S$5–8 before the garden walk.",
     "ja": "庭の前にS$5〜8でしっかり。",
     "zh": "逛园前S$5–8吃饱。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "昼",
     "zh": "午餐"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "락사 · 치킨라이스",
     "en": "Laksa & chicken rice",
     "ja": "ラクサ・チキンライス",
     "zh": "叻沙·鸡饭"
    },
    "note": {
     "ko": "데мп시 힐이나 몰 푸드코트에서 S$12~20.",
     "en": "At Dempsey Hill or a mall food court, S$12–20.",
     "ja": "デンプシー・ヒルかモールのフードコートでS$12〜20。",
     "zh": "登布西山或商场美食广场，S$12–20。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🍧",
    "dish": {
     "ko": "아이스 캉콩",
     "en": "Ice kachang",
     "ja": "アイスカチャン",
     "zh": "红豆冰"
    },
    "note": {
     "ko": "ION 지하에서 S$3~5.",
     "en": "In ION's basement, S$3–5.",
     "ja": "IONの地下でS$3〜5。",
     "zh": "ION地下，S$3–5。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夜",
     "zh": "晚餐"
    },
    "emoji": "🍢",
    "dish": {
     "ko": "사테 · 해산물",
     "en": "Satay & seafood",
     "ja": "サテ・シーフード",
     "zh": "沙爹·海鲜"
    },
    "note": {
     "ko": "뉴턴 서커스 호커센터가 가깝습니다. 1인 S$15~25.",
     "en": "Newton Circus is one stop away, S$15–25 a head.",
     "ja": "ニュートン・サーカスが一駅。一人S$15〜25。",
     "zh": "纽顿圈一站路，人均S$15–25。"
    }
   }
  ],
  "photos": [
   {
    "file": "orchard-cover",
    "cap": {
     "ko": "오차드 로드의 몰",
     "en": "A mall on Orchard Road",
     "ja": "オーチャード・ロードのモール",
     "zh": "乌节路商场"
    }
   },
   {
    "file": "orchard-p1",
    "cap": {
     "ko": "보타닉 가든 밴드스탠드",
     "en": "Botanic Gardens bandstand",
     "ja": "ボタニック・ガーデンのバンドスタンド",
     "zh": "植物园音乐台"
    }
   },
   {
    "file": "orchard-p2",
    "cap": {
     "ko": "내셔널 오키드 가든",
     "en": "National Orchid Garden",
     "ja": "ナショナル・オーキッド・ガーデン",
     "zh": "国家胡姬花园"
    }
   },
   {
    "file": "orchard-p3",
    "cap": {
     "ko": "ION 오차드",
     "en": "ION Orchard",
     "ja": "IONオーチャード",
     "zh": "ION乌节"
    }
   },
   {
    "file": "orchard-p4",
    "cap": {
     "ko": "에메랄드 힐",
     "en": "Emerald Hill",
     "ja": "エメラルド・ヒル",
     "zh": "翡翠山"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "뉴턴 서커스 호커센터",
     "en": "Newton Circus Hawker Centre",
     "ja": "ニュートン・サーカス・ホーカーセンター",
     "zh": "纽顿圈熟食中心"
    },
    "q": "Newton Food Centre Singapore",
    "desc": {
     "ko": "사테와 해산물로 유명한 야간 호커센터. MRT 한 정거장.",
     "en": "The satay-and-seafood hawker centre, a stop away and best at night.",
     "ja": "サテとシーフードで有名な夜のホーカーセンター。MRT一駅。",
     "zh": "以沙爹和海鲜出名的夜市熟食中心，地铁一站。"
    }
   },
   {
    "name": {
     "ko": "부킷 티마 자연보호구",
     "en": "Bukit Timah Nature Reserve",
     "ja": "ブキ・ティマ自然保護区",
     "zh": "武吉知马自然保护区"
    },
    "q": "Bukit Timah Nature Reserve",
    "desc": {
     "ko": "싱가포르에서 가장 높은 언덕(163m)의 열대우림. 아침 등산로가 좋습니다.",
     "en": "Rainforest on Singapore's highest hill (163 m) — a good morning climb.",
     "ja": "シンガポール最高峰（163m）の熱帯雨林。朝のハイキングに。",
     "zh": "新加坡最高丘陵（163米）的热带雨林，适合清晨徒步。"
    }
   },
   {
    "name": {
     "ko": "클루니 코트",
     "en": "Cluny Court",
     "ja": "クルニー・コート",
     "zh": "Cluny Court"
    },
    "q": "Cluny Court Singapore",
    "desc": {
     "ko": "식물원 북쪽 입구 근처의 작은 몰과 카페. 정원 산책 뒤 커피 한 잔.",
     "en": "A small mall and cafés by the gardens' north gate — coffee after the walk.",
     "ja": "植物園北口近くの小さなモールとカフェ。散歩の後の一杯に。",
     "zh": "植物园北门附近的小商场和咖啡馆，散步后喝一杯。"
    }
   }
  ],
  "tip": {
   "ko": "보타닉 가든은 무료지만 오키드 가든만 입장료가 있습니다. 정원에는 모기가 있으니 기피제를 챙기면 좋습니다.",
   "en": "The Botanic Gardens are free; only the Orchid Garden charges. Mosquitoes live there too — bring repellent.",
   "ja": "ボタニック・ガーデンは無料ですが、オーキッド・ガーデンだけ入場料があります。蚊がいるので虫よけを。",
   "zh": "植物园免费，只有胡姬花园收费。园里有蚊子，带上防蚊液。"
  }
 },
 {
  "id": "changi",
  "emoji": "✈️",
  "region": "east",
  "tint": "#3D7EA6",
  "name": {
   "ko": "창이",
   "en": "Changi",
   "ja": "チャンギ",
   "zh": "樟宜"
  },
  "sub": {
   "ko": "주얼 창이 · 동부 해안",
   "en": "Jewel Changi & East Coast",
   "ja": "ジュエル・チャンギ・イーストコースト",
   "zh": "星耀樟宜·东海岸"
  },
  "tag": {
   "ko": "공항 안의 폭포, 동쪽의 바다",
   "en": "A waterfall in the airport, the sea in the east",
   "ja": "空港の中の滝、東の海",
   "zh": "机场里的瀑布，东部的海"
  },
  "intro": {
   "ko": "창이 공항은 공항이 아니라 목적지입니다. 주얼 창이의 40m 실내 폭포와 캐노피 파크, 그리고 공항에서 버스로 20분 거리의 동부 해안 공원과 창이 빌리지까지 — 비행 전후로 반나절을 쓸 수 있는 동쪽 코스입니다.",
   "en": "Changi is not just an airport; it is a destination. Jewel's 40 m indoor waterfall and Canopy Park, then East Coast Park and Changi Village twenty minutes away by bus — half a day in the east, before or after a flight.",
   "ja": "チャンギ空港は空港ではなく目的地です。ジュエルの40m屋内滝とキャノピー・パーク、そして空港からバス20分のイーストコースト・パークとチャンギ・ビレッジまで。フライトの前後に半日使える東側のコースです。",
   "zh": "樟宜不只是机场，而是目的地。星耀樟宜40米室内瀑布和星空花园，再坐20分钟巴士到东海岸公园和樟宜村——飞行前后都能用掉半天的东部路线。"
  },
  "transport": {
   "ko": "MRT + 버스",
   "en": "MRT + bus",
   "ja": "MRT＋バス",
   "zh": "地铁＋巴士"
  },
  "duration": {
   "ko": "약 7시간",
   "en": "About 7 hours",
   "ja": "約7時間",
   "zh": "约7小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "비행 전후",
    "en": "Before / after a flight",
    "ja": "フライト前後",
    "zh": "航班前后"
   },
   {
    "ko": "실내",
    "en": "Indoors",
    "ja": "屋内",
    "zh": "室内"
   }
  ],
  "hub": {
   "ko": "창이공항역 (CG2) · T3",
   "en": "Changi Airport MRT (CG2) · T3",
   "ja": "チャンギ空港駅（CG2）・T3",
   "zh": "樟宜机场站（CG2）·T3",
   "q": "Changi Airport MRT Station Singapore",
   "note": {
    "ko": "CG2. T3 지하에 역이 있고 주얼은 T1과 바로 연결됩니다. 짐은 T3 지하 짐 보관소나 조기 체크인 카운터를 이용하세요(항공사별로 다릅니다).",
    "en": "CG2. The station sits under T3, and Jewel connects directly to T1. Left luggage is in the T3 basement; early check-in depends on the airline.",
    "ja": "CG2。T3の地下に駅があり、ジュエルはT1と直結。荷物はT3地下のロッカーか早期チェックインカウンターを（航空会社による）。",
    "zh": "CG2，车站在T3地下，星耀樟宜与T1直通。行李放T3地下寄存处，或使用提前托运（视航空公司而定）。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "주얼의 폭포에서 창이 해변까지",
     "en": "From the Jewel waterfall to Changi Beach",
     "ja": "ジュエルの滝からチャンギ・ビーチまで",
     "zh": "从星耀瀑布到樟宜海滩"
    },
    "meta": {
     "ko": "7곳 · 약 7시간 · MRT + 버스",
     "en": "7 stops · about 7 hours · MRT + bus",
     "ja": "7か所・約7時間・MRT＋バス",
     "zh": "7个地点，约7小时，地铁＋巴士"
    },
    "steps": [
     {
      "phase": "start",
      "time": "10:00",
      "name": {
       "ko": "주얼 창이",
       "en": "Jewel Changi",
       "ja": "ジュエル・チャンギ",
       "zh": "星耀樟宜"
      },
      "q": "Jewel Changi Airport",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "T3에서 도보 5분. 40m 높이 레인 보텍스가 건물 가운데로 떨어집니다. 입장 무료.",
       "en": "Five minutes from T3. The 40 m Rain Vortex falls through the middle of the building — free to see.",
       "ja": "T3から徒歩5分。40mのレイン・ボルテックスが建物の中央に落ちます。入場無料。",
       "zh": "从T3步行5分钟。40米高的雨漩涡从建筑中央落下，免费观看。"
      },
      "photo": "changi-cover"
     },
     {
      "phase": "morning",
      "time": "10:30",
      "name": {
       "ko": "캐노피 파크",
       "en": "Canopy Park",
       "ja": "キャノピー・パーク",
       "zh": "星空花园"
      },
      "q": "Jewel Canopy Park",
      "move": {
       "ko": "엘리베이터 5층",
       "en": "Lift to Level 5",
       "ja": "エレベーターで5階",
       "zh": "电梯到5楼"
      },
      "desc": {
       "ko": "5층. 입장 성인 S$8, 디스커버리 슬라이드·미스티 볼·토피어리 워크가 포함됩니다. 넷·미로는 별도 S$13.90~24.90.",
       "en": "Level 5. Entry is S$8 and covers the Discovery Slides, Foggy Bowls and Topiary Walk; the nets and mazes cost S$13.90–24.90 more.",
       "ja": "5階。入場S$8でディスカバリー・スライド・フォギー・ボウル・トピアリー・ウォーク込み。ネット・迷路は別途S$13.90〜24.90。",
       "zh": "5楼。门票S$8含探索滑梯、雾碗和修剪花园；网和迷宫另收S$13.90–24.90。"
      }
     },
     {
      "phase": "lunch",
      "time": "12:00",
      "name": {
       "ko": "주얼 푸드코트",
       "en": "Jewel food court",
       "ja": "ジュエルのフードコート",
       "zh": "星耀美食广场"
      },
      "q": "Jewel Changi Food Court",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "B2에 로컬 음식점이 모여 있습니다. 티엔티엔 치킨라이스 세트 S$11 등. 1인 S$12~20.",
       "en": "Local names gather on B2 — Tian Tian chicken rice set at S$11, for one. S$12–20 a head.",
       "ja": "B2にローカル店が集まります。ティエンティエンのチキンライスセットS$11など。一人S$12〜20。",
       "zh": "B2聚集本地餐厅，天天鸡饭套餐S$11等。人均S$12–20。"
      }
     },
     {
      "phase": "afternoon",
      "time": "13:00",
      "name": {
       "ko": "포레스트 밸리",
       "en": "Forest Valley",
       "ja": "フォレスト・バレー",
       "zh": "森林谷"
      },
      "q": "Jewel Forest Valley",
      "move": {
       "ko": "도보 3분",
       "en": "Walk 3 min",
       "ja": "徒歩3分",
       "zh": "步行3分钟"
      },
      "desc": {
       "ko": "4층 규모의 실내 정원. 폭포를 아래에서 올려다보는 자리가 시원합니다.",
       "en": "Four floors of indoor planting; the view up the waterfall from the base is the coolest spot.",
       "ja": "4フロア分の屋内庭園。滝を下から見上げる場所が涼しいです。",
       "zh": "四层高的室内绿园，从底部仰望瀑布最凉快。"
      },
      "photo": "changi-p1"
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "창이 빌리지",
       "en": "Changi Village",
       "ja": "チャンギ・ビレッジ",
       "zh": "樟宜村"
      },
      "q": "Changi Village Singapore",
      "move": {
       "ko": "MRT 2정거장 + 버스 15분",
       "en": "2 MRT stops + bus 15 min",
       "ja": "MRT2駅＋バス15分",
       "zh": "地铁2站＋巴士15分钟"
      },
      "desc": {
       "ko": "옛 마을 분위기의 호커센터와 부두. 느슨한 오후를 보내기 좋습니다. 나시 레막으로 유명합니다.",
       "en": "An old village hawker centre and jetty — a slow afternoon, and the nasi lemak is famous.",
       "ja": "昔ながらのホーカーセンターと桟橋。のんびりした午後に。ナシアレマが有名です。",
       "zh": "老村风格的熟食中心和码头，适合慢悠悠的下午；椰浆饭很有名。"
      }
     },
     {
      "phase": "afternoon",
      "time": "15:30",
      "name": {
       "ko": "창이 비치 파크",
       "en": "Changi Beach Park",
       "ja": "チャンギ・ビーチ・パーク",
       "zh": "樟宜海滩公园"
      },
      "q": "Changi Beach Park Singapore",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "비행기가 낮게 내려오는 해변. 산책로가 이어지고 그늘이 많습니다.",
       "en": "A beach where planes come in low; a shaded path runs along it.",
       "ja": "飛行機が低く降りてくるビーチ。木陰の遊歩道が続きます。",
       "zh": "飞机低空掠过的海滩，有林荫步道。"
      },
      "photo": "changi-p4"
     },
     {
      "phase": "evening",
      "time": "17:00",
      "name": {
       "ko": "이스트 코스트 파크",
       "en": "East Coast Park",
       "ja": "イーストコースト・パーク",
       "zh": "东海岸公园"
      },
      "q": "East Coast Park Singapore",
      "move": {
       "ko": "버스 20분",
       "en": "Bus 20 min",
       "ja": "バス20分",
       "zh": "巴士20分钟"
      },
      "desc": {
       "ko": "해안 자전거길과 사테 거리. 해 질 무렵 바람이 좋습니다.",
       "en": "A seafront cycle path and satay row — best in the evening breeze.",
       "ja": "海沿いのサイクリングロードとサテ通り。夕方の風が気持ちいい。",
       "zh": "海边自行车道和沙爹街，傍晚有风最舒服。"
      },
      "photo": "changi-p3"
     },
     {
      "phase": "evening",
      "time": "18:30",
      "name": {
       "ko": "이스트 코스트 사테",
       "en": "Satay at East Coast",
       "ja": "イーストコーストでサテ",
       "zh": "东海岸沙爹"
      },
      "q": "East Coast Lagoon Food Village",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "바닷가 푸드센터에서 사테·칠리 크랩. 1인 S$15~25. 모래 위 테이블이 있습니다.",
       "en": "Satay and chilli crab at the beachside food village, S$15–25 a head — some tables are on the sand.",
       "ja": "海辺のフードセンターでサテ・チリクラブ。一人S$15〜25。砂の上のテーブルもあります。",
       "zh": "海边熟食中心吃沙爹、辣椒螃蟹，人均S$15–25，有的桌子就在沙滩上。"
      }
     },
     {
      "phase": "return",
      "time": "20:00",
      "name": {
       "ko": "창이공항역",
       "en": "Changi Airport MRT",
       "ja": "チャンギ空港駅",
       "zh": "樟宜机场站"
      },
      "q": "Changi Airport MRT Station Singapore",
      "move": {
       "ko": "버스 + MRT 약 40분",
       "en": "Bus + MRT about 40 min",
       "ja": "バス＋MRT約40分",
       "zh": "巴士＋地铁约40分钟"
      },
      "desc": {
       "ko": "공항으로 돌아와 마무리. 비행이 늦으면 주얼 라이트 쇼(20·21시)를 보고 들어가세요.",
       "en": "Back to the airport. If your flight is late, catch the Jewel light show at 8 or 9 before you go in.",
       "ja": "空港に戻って終了。フライトが遅ければジュエルのライトショー（20・21時）を見てから。",
       "zh": "回到机场收尾。航班晚的话，看完星耀灯光秀（20、21点）再进关。"
      }
     }
    ]
   }
  ],
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早餐"
    },
    "emoji": "🥐",
    "dish": {
     "ko": "카야 토스트 · 코피",
     "en": "Kaya toast & kopi",
     "ja": "カヤトーストとコピ",
     "zh": "咖椰吐司配咖啡"
    },
    "note": {
     "ko": "주얼이나 T3에서 S$6~9.",
     "en": "At Jewel or T3, S$6–9.",
     "ja": "ジュエルかT3でS$6〜9。",
     "zh": "星耀或T3，S$6–9。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "昼",
     "zh": "午餐"
    },
    "emoji": "🍗",
    "dish": {
     "ko": "치킨라이스 세트",
     "en": "Chicken rice set",
     "ja": "チキンライスセット",
     "zh": "鸡饭套餐"
    },
    "note": {
     "ko": "주얼 B2 티엔티엔 세트 S$11.",
     "en": "The Tian Tian set at Jewel B2 is S$11.",
     "ja": "ジュエルB2のティエンティエンセットS$11。",
     "zh": "星耀B2天天套餐S$11。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🍩",
    "dish": {
     "ko": "나시 레막",
     "en": "Nasi lemak",
     "ja": "ナシアレマ",
     "zh": "椰浆饭"
    },
    "note": {
     "ko": "창이 빌리지에서 S$4~7.",
     "en": "At Changi Village, S$4–7.",
     "ja": "チャンギ・ビレッジでS$4〜7。",
     "zh": "樟宜村，S$4–7。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夜",
     "zh": "晚餐"
    },
    "emoji": "🍢",
    "dish": {
     "ko": "사테 · 칠리 크랩",
     "en": "Satay & chilli crab",
     "ja": "サテ・チリクラブ",
     "zh": "沙爹·辣椒螃蟹"
    },
    "note": {
     "ko": "이스트 코스트 라군 푸드빌리지. 1인 S$15~25.",
     "en": "East Coast Lagoon Food Village, S$15–25 a head.",
     "ja": "イーストコースト・ラグーン・フードビレッジ。一人S$15〜25。",
     "zh": "东海岸泻湖熟食村，人均S$15–25。"
    }
   }
  ],
  "photos": [
   {
    "file": "changi-cover",
    "cap": {
     "ko": "주얼 레인 보텍스",
     "en": "The Jewel Rain Vortex",
     "ja": "ジュエル・レイン・ボルテックス",
     "zh": "星耀雨漩涡"
    }
   },
   {
    "file": "changi-p1",
    "cap": {
     "ko": "주얼 내부",
     "en": "Inside Jewel",
     "ja": "ジュエル内部",
     "zh": "星耀内部"
    }
   },
   {
    "file": "changi-p2",
    "cap": {
     "ko": "창이공항 T3",
     "en": "Changi Airport T3",
     "ja": "チャンギ空港T3",
     "zh": "樟宜机场T3"
    }
   },
   {
    "file": "changi-p3",
    "cap": {
     "ko": "이스트 코스트 파크",
     "en": "East Coast Park",
     "ja": "イーストコースト・パーク",
     "zh": "东海岸公园"
    }
   },
   {
    "file": "changi-p4",
    "cap": {
     "ko": "창이 해안 산책로",
     "en": "Changi coastal walk",
     "ja": "チャンギ海岸の遊歩道",
     "zh": "樟宜海岸步道"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "캐노피 브리지",
     "en": "Canopy Bridge",
     "ja": "キャノピー・ブリッジ",
     "zh": "星空之桥"
    },
    "q": "Jewel Canopy Bridge",
    "desc": {
     "ko": "주얼 5층의 유리 바닥 다리. 폭포를 가장 가까이 보는 자리입니다.",
     "en": "The glass-floored bridge on Jewel's fifth level — the closest view of the falls.",
     "ja": "ジュエル5階のガラス床の橋。滝を最も近くで見る場所。",
     "zh": "星耀5楼的玻璃地板桥，离瀑布最近的位置。"
    }
   },
   {
    "name": {
     "ko": "파시르 리스 공원",
     "en": "Pasir Ris Park",
     "ja": "パシル・リス公園",
     "zh": "白沙公园"
    },
    "q": "Pasir Ris Park Singapore",
    "desc": {
     "ko": "동쪽 해안의 맹그로브 산책로. 새와 게를 보려면 아침이 좋습니다.",
     "en": "Mangrove boardwalks on the east coast — go early for birds and crabs.",
     "ja": "東海岸のマングローブ遊歩道。鳥やカニは朝がいいです。",
     "zh": "东海岸的红树林步道，早上看鸟和螃蟹最好。"
    }
   },
   {
    "name": {
     "ko": "창이 T2 · T3 전망대",
     "en": "Changi T2 / T3 viewing malls",
     "ja": "チャンギT2・T3展望エリア",
     "zh": "樟宜T2·T3观景商场"
    },
    "q": "Changi Airport Terminal 3",
    "desc": {
     "ko": "비행기를 보며 시간을 보내는 공항 안 전망 구역. 출국 전 마지막 한 시간에.",
     "en": "Airport corners for watching planes — good for the last hour before departure.",
     "ja": "飛行機を見ながら過ごす空港内の展望エリア。出国前の最後の一時間に。",
     "zh": "机场里看飞机的角落，适合登机前最后一小时。"
    }
   }
  ],
  "tip": {
   "ko": "주얼 라이트 쇼는 월~목 20·21시, 금~일 20·21·22시. 비행 전이면 캐노피 파크보다 폭포 쪽이 시간을 덜 씁니다.",
   "en": "The Jewel light show runs at 8 and 9 p.m. (plus 10 on Fri–Sun). Before a flight, the waterfall side costs less time than Canopy Park.",
   "ja": "ジュエルのライトショーは月〜木20・21時、金〜日20・21・22時。フライト前ならキャノピー・パークより滝側が時間を取られません。",
   "zh": "星耀灯光秀周一至周四20、21点，周五至周日20、21、22点。赶飞机的话，瀑布这边比星空花园省时间。"
  }
 }
];

const TASTES = [
 {
  "id": "first",
  "emoji": "🦁",
  "ko": "첫 방문",
  "en": "First visit",
  "ja": "初めて",
  "zh": "初次到访"
 },
 {
  "id": "universal",
  "emoji": "🎢",
  "ko": "놀이공원",
  "en": "Theme park",
  "ja": "テーマパーク",
  "zh": "主题乐园"
 },
 {
  "id": "food",
  "emoji": "🍜",
  "ko": "호커 미식",
  "en": "Hawker food",
  "ja": "ホーカー",
  "zh": "熟食中心"
 },
 {
  "id": "rainy",
  "emoji": "🌧️",
  "ko": "비 오는 날",
  "en": "Rainy day",
  "ja": "雨の日",
  "zh": "雨天"
 },
 {
  "id": "night",
  "emoji": "🌙",
  "ko": "야경·사파리",
  "en": "Night & Safari",
  "ja": "夜景・サファリ",
  "zh": "夜景·动物园"
 },
 {
  "id": "heritage",
  "emoji": "🏘️",
  "ko": "페라나칸",
  "en": "Peranakan",
  "ja": "プラナカン",
  "zh": "土生华人"
 }
];
