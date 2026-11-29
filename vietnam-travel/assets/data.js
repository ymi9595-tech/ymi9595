/* ==========================================================================
   당장 가볼까? · 베트남 하루 코스 (Vietnam Day-Trip Courses)
   data.js — 5 cities and 7 themes, one 1-day course each, in KR / EN / JP / CN.
   --------------------------------------------------------------------------
   사진은 모두 위키미디어 공용의 실제 촬영 사진이고, 출처는 credits.js 에 있습니다.
   수정은 tools/make_content.py 로 zones.json · themes.json 을 고친 뒤
   tools/build_data.py 를 다시 돌립니다.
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
  "id": "north",
  "ko": "북부",
  "en": "North",
  "ja": "北部",
  "zh": "北部"
 },
 {
  "id": "central",
  "ko": "중부",
  "en": "Central",
  "ja": "中部",
  "zh": "中部"
 },
 {
  "id": "south",
  "ko": "남부",
  "en": "South",
  "ja": "南部",
  "zh": "南部"
 },
 {
  "id": "island",
  "ko": "섬",
  "en": "Islands",
  "ja": "島",
  "zh": "海岛"
 }
];

/* ==========================================================================
   당장 가볼까? · 베트남 — UI 문구 (KR / EN)
   JP / CN 은 assets/ui-ja-zh.js 가 이어서 채웁니다.
   ========================================================================== */
const UI = {
  ko: {
    brand: '당장 가볼까?',
    brandSub: '베트남 하루 코스',
    kicker: '한 나라, 다섯 도시',
    heroSub: '바로 출발, 베트남 하루 코스',
    h1a: '당장',
    h1b: '가볼까?',
    lede: '하노이, 다낭과 호이안, 호치민, 나트랑, 푸꾸옥 — 베트남 다섯 도시를 도착 공항에서 시작하는 하루 코스로 소개합니다. 쌀국수와 반미, 에그커피, 야시장과 랜턴, 바나힐과 하롱베이까지. 사진은 모두 실제 촬영이고, 도시마다 그곳에서 먹는 음식도 담았어요.',
    dice: '오늘 어디 갈까?',
    share: '공유',
    shareDone: '링크를 복사했어요',
    shareFail: '공유할 수 없어요',
    trust1: '5개 도시',
    trust2: '도착 공항에서 시작',
    trust3: '실제 촬영 사진',
    pickTitle: '어디로 갈까요?',
    pickSub: '도시로 골라도 되고, 카드를 눌러 하루 코스를 봐도 좋아요.',
    findTitle: '어디로, 무엇을 하러 갈까요?',
    findLead: '도시 이름이나 하고 싶은 일을 한 단어로 적어 보세요. 취향 칩을 누르면 그 테마의 코스만 남습니다.',
    findPlaceholder: '도시·테마·키워드 — 예: 야시장, 호이안, 쌀국수',
    findTaste: '취향으로 고르기',
    findAll: '전체',
    findClear: '지우기',
    findResult: (c, t) => `도시 ${c}곳 · 테마 ${t}가지가 맞습니다`,
    findTasteOnly: (name, t) => `‘${name}’ 테마 ${t}가지 — 아래 테마 코스에서 골라 보세요`,
    findNone: '맞는 곳이 없습니다. “야시장”, “쌀국수”, “해변”처럼 짧게 써 보세요.',
    findNoneCity: '맞는 도시가 없습니다.',
    findNoneTheme: '맞는 테마가 없습니다.',
    pracTitle: '하루 실용 정보',
    pracMove: '이동',
    pracBudget: '예산 (1인, 어림)',
    pracBack: '귀환',
    pracStops: (n) => `${n}곳 · 당일치기`,
    pracNote: '요금과 운영 시간은 시기·행사에 따라 달라집니다. 떠나기 전에 한 번 더 확인하세요. 식당·카페 이름은 싣지 않습니다.',
    count: (n) => `도시 ${n}곳`,
    viewCourse: '하루 코스 보기',
    start: '출발',
    course: '1일 코스',
    courseOne: '당일치기',
    courseMeta: (n, t) => `${n}곳 · ${t}`,
    hubLabel: '여기서 시작',
    hubNoteDefault: '도착하면 여기서부터 코스가 시작됩니다.',
    google: '구글 지도',
    naver: '오픈스트리트맵',
    foodTitle: '이 도시에서 먹는 것',
    foodSub: '식당 이름 대신, 그 도시 사람들이 먹는 음식만 골랐어요.',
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
    stripB: '내리는 공항에서 시작합니다.',
    strip: '노이바이·다낭·떤선녓·깜란·푸꾸옥 공항에서 코스가 열리고, 저녁에는 다시 그 도시로 돌아옵니다.',
    navCity: '도시별 여행',
    navTheme: '테마별 당일 코스',
    sideHint: '가고 싶은 곳을 누르면 하루 코스가 바로 열립니다.',
    sideCount: (n) => `${n}곳`,
    themeCount: (n) => `테마 ${n}가지`,
    themeTabCount: (n) => `${n}가지`,
    themeTag: '테마 코스',
    quickCity: '도시',
    quickTheme: '테마',
    themeTitle: '무엇을 하러 갈까요?',
    themeSub: '쌀국수와 반미, 에그커피와 카페, 야시장과 랜턴, 바나힐·메콩·하롱베이 데이투어, 마사지와 리조트, 가족 테마파크, 섬과 해변 — 일곱 가지 테마마다 하루 코스가 있습니다.',
    themeBack: '테마 목록으로',
    nextTheme: '다른 테마',
    nextCity: '다른 도시',
    dayTheme: '테마 하루 코스',
    placesTitle: '이 테마의 장소',
    placesSub: '지역으로 걸러 볼 수 있습니다.',
    placesCount: (n) => `${n}곳`,
    condsTitle: '알아 두면 좋은 것',
    regionAll: '전체',
    ariaRegion: '지역',
    ariaJump: '도시 바로가기',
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
    brandSub: 'Vietnam in One Day',
    kicker: 'One country, five cities',
    heroSub: 'Ready-to-Go Vietnam Day Trips',
    h1a: 'Go',
    h1b: 'now?',
    lede: 'Hanoi, Da Nang and Hoi An, Ho Chi Minh City, Nha Trang and Phu Quoc — five Vietnamese cities as one-day routes that begin at the airport you land in. Pho and banh mi, egg coffee, night markets and lanterns, Ba Na Hills and Ha Long Bay. Every photograph is real, and each city comes with the food it eats.',
    dice: 'Surprise me',
    share: 'Share',
    shareDone: 'Link copied',
    shareFail: 'Could not share',
    trust1: '5 cities',
    trust2: 'Start at the airport',
    trust3: 'Real photographs',
    pickTitle: 'Where to?',
    pickSub: 'Pick a city, or open a card to see the whole day.',
    findTitle: 'Where to, and what for?',
    findLead: 'Type a city or the thing you want to do, or press a taste chip to keep only that theme.',
    findPlaceholder: 'City, theme or keyword — night market, Hoi An, pho',
    findTaste: 'Pick by taste',
    findAll: 'All',
    findClear: 'Clear',
    findResult: (c, t) => `${c} cities · ${t} themes match`,
    findTasteOnly: (name, t) => `‘${name}’ — ${t} theme, see the course below`,
    findNone: 'Nothing matched. Try a shorter word such as “market”, “pho” or “beach”.',
    findNoneCity: 'No city matched.',
    findNoneTheme: 'No theme matched.',
    pracTitle: 'The day at a glance',
    pracMove: 'Getting around',
    pracBudget: 'Budget (per person, rough)',
    pracBack: 'Getting back',
    pracStops: (n) => `${n} stops · one day`,
    pracNote: 'Fares and hours change with the season and events — check once before you go. We never list restaurant or café names.',
    count: (n) => `${n} cities`,
    viewCourse: 'See the day',
    start: 'Start',
    course: '1-day course',
    courseOne: 'One day',
    courseMeta: (n, t) => `${n} stops · ${t}`,
    hubLabel: 'Start here',
    hubNoteDefault: 'This is where your day begins.',
    google: 'Google Maps',
    naver: 'OpenStreetMap',
    foodTitle: 'What this city eats',
    foodSub: 'No restaurant names — just the dishes the city is known for.',
    photosTitle: 'Real views',
    photosSub: 'Every photograph here was really taken. Sources are Wikimedia Commons.',
    alsoTitle: 'If you have more time',
    tipTitle: 'One tip',
    credits: 'Photo credits',
    creditsTitle: 'Photo credits and licences',
    creditsNote: 'These photographs come from Wikimedia Commons. Photographer and licence are listed for each.',
    close: 'Close',
    back: 'All cities',
    next: 'Another place',
    home: 'Home',
    notFound: 'No such place',
    moved: 'Getting there',
    phase: { start: 'Start', morning: 'Morning', lunch: 'Lunch', afternoon: 'Afternoon', evening: 'Evening', return: 'Return' },
    dayOne: 'One-day course',
    langName: 'English',
    by: 'Danbi Lab',
    footer: 'A free travel notebook by Danbi Lab · some booking links are affiliate · no data collected',
    stripB: 'Every route starts at the airport.',
    strip: 'Noi Bai, Da Nang, Tan Son Nhat, Cam Ranh or Phu Quoc — the course opens at the airport you land in and comes back to that city at night.',
    navCity: 'By city',
    navTheme: 'One-day themes',
    sideHint: 'Press a place and its day course opens.',
    sideCount: (n) => `${n} places`,
    themeCount: (n) => `${n} themes`,
    themeTabCount: (n) => `${n} courses`,
    themeTag: 'Theme course',
    quickCity: 'Cities',
    quickTheme: 'Themes',
    themeTitle: 'What kind of day?',
    themeSub: 'Pho and banh mi, egg coffee and café corners, night markets and lanterns, Ba Na, Mekong and Ha Long day tours, massage and resorts, theme parks with children, islands and beaches — seven themes, seven days.',
    themeBack: 'All themes',
    nextTheme: 'Another theme',
    nextCity: 'Another city',
    dayTheme: 'The theme day',
    placesTitle: 'Places in this theme',
    placesSub: 'Filter by area.',
    placesCount: (n) => `${n} places`,
    condsTitle: 'Worth knowing',
    regionAll: 'All',
    ariaRegion: 'Area',
    ariaJump: 'Jump to a city',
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
  "id": "danang",
  "emoji": "🏮",
  "region": "central",
  "tint": "#E2705B",
  "name": {
   "ko": "다낭·호이안",
   "en": "Da Nang & Hoi An",
   "ja": "ダナン・ホイアン",
   "zh": "岘港、会安"
  },
  "sub": {
   "ko": "다낭 · 호이안 · 안방",
   "en": "Da Nang, Hoi An & An Bang",
   "ja": "ダナン・ホイアン・お部屋",
   "zh": "岘港·会安·安邦"
  },
  "tag": {
   "ko": "한강의 용다리에서 호이안 랜턴까지",
   "en": "From the Dragon Bridge to Hoi An's lanterns",
   "ja": "漢江の龍橋からホイアンランタンまで",
   "zh": "从汉江龙桥到会安灯笼"
  },
  "intro": {
   "ko": "다낭은 바다와 강이 만나는 도시이고, 거기서 차로 30분만 남쪽으로 내려가면 호이안의 노란 벽 골목이 나옵니다. 오전에는 다낭에서 시장과 바다를 보고, 해 질 무렵 호이안으로 넘어가 등불이 켜지는 강변을 걷는 것이 이 코스의 뼈대입니다. 이동은 대부분 그랩 한 번에 10~20분, 호이안만 조금 멉니다.",
   "en": "Da Nang is where the sea meets a river, and thirty minutes south of it the yellow walls of Hoi An begin. See the market and the beach in Da Nang in the morning, then cross to Hoi An as the light drops and walk the riverbank as the lanterns come on. Almost every hop is a ten- or twenty-minute Grab ride; only Hoi An is further out.",
   "ja": "ダナンは海と川が出会う都市で、そこから車で30分ほど南に降りると、ホイアンの黄色い壁の路地が出ます。午前にはダナンで市場と海を見て、夕暮れ頃ホイアンに渡って灯りが灯る川辺を歩くのがこのコースの骨格です。移動はほとんどグラブ一度に10～20分、ホイアンだけ少し遠いです。",
   "zh": "岘港是一座海与河交汇的城市，向南行驶30分钟，就会发现会安的黄墙小巷。这个路线的基础是早上去岘港看看市场和大海，然后在日落时前往会安，沿着灯笼点亮的河边散步。大多数行程乘坐 Grab 需要 10 至 20 分钟，只有会安距离稍远一些。"
  },
  "transport": {
   "ko": "그랩 + 도보",
   "en": "Grab + on foot",
   "ja": "グラブ+徒歩",
   "zh": "抓取 + 步行"
  },
  "duration": {
   "ko": "약 12시간",
   "en": "About 12 hours",
   "ja": "約12時間",
   "zh": "约12小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "2~8월 건기",
    "en": "Dry: Feb–Aug",
    "ja": "2～8月乾季",
    "zh": "二月至八月为旱季"
   },
   {
    "ko": "저녁 랜턴",
    "en": "Lanterns after dark",
    "ja": "夕方ランタン",
    "zh": "晚上灯笼"
   }
  ],
  "hub": {
   "ko": "다낭 국제공항 (DAD)",
   "en": "Da Nang International Airport (DAD)",
   "ja": "ダナン国際空港（DAD）",
   "zh": "岘港国际机场（DAD）",
   "q": "Da Nang International Airport",
   "note": {
    "ko": "공항에서 한강 시내까지 차로 15분, 그랩 10만~15만 동입니다. 호이안까지는 40분에 35만 동 안팎. 짐은 숙소에 먼저 두거나 공항 1층 보관소에 맡기고, 가벼운 배낭 하나로 하루를 도세요. 공항에서 시내로 나가는 12번 버스도 있지만 짐이 있으면 그랩이 편합니다.",
    "en": "Fifteen minutes by car from the airport to the Han River, about 100,000–150,000 dong on Grab; Hoi An is forty minutes and around 350,000 dong. Drop your bags at the hotel or the left-luggage desk on the ground floor and do the day with one small backpack. Local bus 12 runs into town, but with luggage Grab is easier.",
    "ja": "空港から漢江市内まで車で15分、グラブ10万～15万ドンです。ホイアンまでは40分で35万ドン内外。荷物は宿泊施設に先に置くか、空港1階の保管所に預けて、軽いバックパック一つで一日を助けてください。空港から市内に出る12番バスもありますが、荷物があればグラブが楽です。",
    "zh": "从机场到汉江市中心需要15分钟车程，乘坐Grab车费为10万至15万盾。 40分钟到会安的费用约为350,000盾。先将行李寄存在住宿处或机场一楼的储藏室，然后轻装上阵，开始新的一天。还有 12 路巴士从机场到市区，但如果您有行李，Grab 也很方便。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "아침은 시장에서, 저녁은 랜턴 아래에서",
     "en": "Market breakfast, lantern evening",
     "ja": "朝は市場で、夕方はランタンの下で",
     "zh": "市场早餐，灯笼下晚餐"
    },
    "meta": {
     "ko": "11곳 · 약 12시간 · 그랩 20분 이내",
     "en": "11 stops · about 12 hours · every hop under 20 minutes",
     "ja": "11ヶ所・約12時間・グラブ20分以内",
     "zh": "11 个地点，约 12 小时，距 Grab 不到 20 分钟"
    },
    "steps": [
     {
      "phase": "start",
      "time": "08:30",
      "name": {
       "ko": "한시장 (한 마켓)",
       "en": "Han Market",
       "ja": "ハンマーケット（ハンマーケット）",
       "zh": "汉市场（汉市场）"
      },
      "q": "Han Market Da Nang",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "다낭에서 가장 오래된 시장입니다. 1층은 식료품과 건어물, 2층은 옷과 천. 아침에는 시장 안 국수집에서 쌀국수(포)나 미꽝 한 그릇으로 시작하세요. 5만 동이면 충분합니다.",
       "en": "The city's oldest market: groceries and dried fish downstairs, cloth and clothes above. Start with a bowl of pho or mi quang at one of the stalls inside — 50,000 dong covers it.",
       "ja": "ダナンで最も古い市場です。 1階は食料品と干物、2階は服と布。朝は、市場の中の麺の中で、米麺（ポ）やミカンのボウルから始めてください。 5万ドンで十分です。",
       "zh": "这是岘港最古老的市场。一楼是杂货和干鱼，二楼是衣服和布料。在市场的面馆享用一碗河粉或广南面开始新的一天。 5万盾就够了。"
      },
      "photo": "danang-p1"
     },
     {
      "phase": "morning",
      "time": "09:30",
      "name": {
       "ko": "다낭 대성당 (핑크 성당)",
       "en": "Da Nang Cathedral",
       "ja": "ダナン大聖堂（ピンク大聖堂）",
       "zh": "岘港大教堂（烤肉米线红大教堂）"
      },
      "q": "Da Nang Cathedral",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "1923년 프랑스가 세운 성당으로 분홍빛 외벽 때문에 '핑크 성당'으로 불립니다. 미사 시간이 아니면 안에는 들어갈 수 없지만, 담장 밖에서 사진 한 장은 남길 만합니다. 오전 햇빛이 정면으로 들어옵니다.",
       "en": "Built by the French in 1923 and known as the Pink Church for its walls. You cannot go inside outside Mass, but the view from the gate is worth a photograph — the light hits it head-on in the morning.",
       "ja": "1923年フランスが建てた大聖堂で、ピンクの外壁のために「ピンク大聖堂」と呼ばれます。ミサ時間でなければ中には入ることができませんが、フェンスの外から写真一枚は残すだけです。午前の日光が正面に入ります。",
       "zh": "这座大教堂于1923年由法国建造，因其外墙呈烤肉米线红色而被称为“烤肉米线红大教堂”。除非是大众时间，否则你不能进去，但值得在栅栏外拍照。早晨的阳光直射进来。"
      },
      "photo": "danang-p1"
     },
     {
      "phase": "morning",
      "time": "10:10",
      "name": {
       "ko": "한강변과 용다리",
       "en": "Han River & Dragon Bridge",
       "ja": "漢江辺と龍橋",
       "zh": "汉江边和永达里"
      },
      "q": "Dragon Bridge Da Nang",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "강을 따라 산책로가 이어지고, 용 모양 다리가 강을 가로지릅니다. 낮에는 다리 위를 걸을 수 있고, 주말 밤 9시에는 용이 불과 물을 뿜는 쇼를 합니다. 낮에 미리 자리를 봐 두면 밤에 편합니다.",
       "en": "A promenade runs along the water under the dragon-shaped bridge. Walk across it by day; on weekend nights at nine the dragon breathes fire and water. Scout the spot now and the evening is easy.",
       "ja": "川沿いの遊歩道が続き、龍の橋が川を渡ります。日中は橋の上を歩くことができ、週末の夜9時には龍がわずか水を吹くショーをします。日中にあらかじめ席を見ておけば夜に楽です。",
       "zh": "一条步道沿着河流而行，一座龙形桥横跨河流。白天可以在桥上漫步，周末晚上9点有喷火喷水的龙表演。如果白天提前预定位置，晚上会更舒服。"
      },
      "photo": "danang-p1"
     },
     {
      "phase": "morning",
      "time": "11:00",
      "name": {
       "ko": "미케 해변",
       "en": "My Khe Beach",
       "ja": "ミケビーチ",
       "zh": "美溪海滩"
      },
      "q": "My Khe Beach Da Nang",
      "move": {
       "ko": "그랩 12분",
       "en": "Grab 12 min",
       "ja": "グラブ 12分",
       "zh": "抓紧12分钟"
      },
      "desc": {
       "ko": "다낭 시내에서 차로 10분이면 닿는 긴 백사장입니다. 오전에는 파도가 잔하고 그늘이 적으니 모자와 물을 챙기세요. 해변 산책로를 따라 카페가 늘어서 있어 수영하지 않아도 한 시간은 금방 갑니다.",
       "en": "A long stretch of sand ten minutes from the centre. Mornings are calm but shade is scarce — hat and water. Cafés line the promenade, so an hour passes even without swimming.",
       "ja": "ダナン市内から車で10分で到着する長い白い砂浜です。午前中は波が残り、日陰が少ないので、帽子と水を持ってください。海辺の遊歩道に沿ってカフェが並んでおり、泳ぐ必要がない時間はすぐに行きます。",
       "zh": "这是一片绵长的白色沙滩，从岘港市中心开车10分钟即可到达。早上海浪温和，几乎没有阴凉处，因此请带上帽子和水。沿着海滨长廊，咖啡馆鳞次栉比，即使不游泳，一个小时也很快过去。"
      },
      "photo": "danang-p2"
     },
     {
      "phase": "lunch",
      "time": "12:30",
      "name": {
       "ko": "미케 해산물 점심",
       "en": "Seafood lunch by My Khe",
       "ja": "ミケシーフードランチ",
       "zh": "美溪海鲜午餐"
      },
      "q": "My Khe Beach seafood restaurant Da Nang",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "해변 뒤편 골목의 해산물 식당에서 조개·새우·오징어를 무게로 주문합니다. 1인 20만~30만 동이면 충분하고, 가격은 주문 전에 확인하세요. 점심 뒤에는 그늘이 있는 카페에서 30분 쉬어 가는 것을 권합니다.",
       "en": "Behind the beach, seafood places sell clams, prawns and squid by weight — 200,000–300,000 dong a head, and always ask the price first. After lunch, rest half an hour in a shaded café.",
       "ja": "ビーチ裏側路地のシーフード食堂で貝・海老・イカを重さで注文します。 1人20万～30万ドンで十分で、価格はご注文前にご確認ください。ランチの後には日陰のあるカフェで30分休んで行くことをお勧めします。",
       "zh": "在海滩后面小巷里的海鲜餐厅，你可以按重量点蛤蜊、虾和鱿鱼。一个人20万-30万盾就够了，点之前查一下价格。午餐后，我们建议您在阴凉的咖啡馆休息 30 分钟。"
      },
      "photo": "danang-p2"
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "오행산 (마블 마운틴)",
       "en": "Marble Mountains",
       "ja": "五行山（マーブルマウンテン）",
       "zh": "五行山 (五行山)"
      },
      "q": "Marble Mountains Da Nang",
      "move": {
       "ko": "그랩 20분",
       "en": "Grab 20 min",
       "ja": "グラブ 20分",
       "zh": "抓紧20分钟"
      },
      "desc": {
       "ko": "대리석 산 다섯 봉우리 중 수산(Thuy Son)에 동굴 사원과 전망대가 모여 있습니다. 계단이 많고 엘리베이터도 있으니 무릎이 안 좋으면 리프트를 쓰세요. 입장 4만 동, 정상에서 다낭 해안이 한눈에 보입니다.",
       "en": "Of the five marble peaks, Thuy Son holds the cave temples and the viewpoints. There are many stairs — take the lift if your knees complain. Entry is 40,000 dong, and the whole Da Nang coast opens up from the top.",
       "ja": "大理石の山の5つのピークの中で、水山に洞窟寺院と展望台が集まっています。階段が多くてエレベーターもあるので、膝が悪い場合はリフトを使ってください。入場4万棟、頂上からダナン海岸が一目でわかります。",
       "zh": "在五行山的五座山峰中，水山 (Thuy Son) 拥有众多石窟寺庙和观景台。楼梯很多，有电梯，所以如果膝盖不好的话，就乘电梯吧。门票4万盾，从上面可以一览岘港海岸。"
      },
      "photo": "danang-p3"
     },
     {
      "phase": "afternoon",
      "time": "15:40",
      "name": {
       "ko": "호이안으로 이동",
       "en": "On to Hoi An",
       "ja": "ホイアンに行く",
       "zh": "前往会安"
      },
      "q": "Hoi An Ancient Town",
      "move": {
       "ko": "그랩 35분",
       "en": "Grab 35 min",
       "ja": "グラブ35分",
       "zh": "抓紧35分钟"
      },
      "desc": {
       "ko": "다낭에서 남쪽으로 30km, 차로 35~40분입니다. 호이안 입장권은 12만 동이고 고대도시 안의 다섯 곳을 볼 수 있습니다. 숙소가 호이안이라면 짐을 풀고 나오면 됩니다.",
       "en": "Thirty kilometres south, thirty-five to forty minutes by car. The old-town ticket is 120,000 dong and covers five sights inside. If you are staying in Hoi An, drop your bag first.",
       "ja": "ダナンから南へ30km、車で35～40分です。ホイアン入場券は12万ドンで、古代都市内の5か所を見ることができます。宿泊施設がホイアンの場合は、荷物を解放してください。",
       "zh": "位于岘港以南30公里处，车程35-40分钟。会安门票12万越南盾，可以参观古城的五个地方。如果您的住宿在会安，您可以收拾行李离开。"
      },
      "photo": "danang-p4"
     },
     {
      "phase": "afternoon",
      "time": "16:30",
      "name": {
       "ko": "호이안 고대도시",
       "en": "Hoi An Ancient Town",
       "ja": "ホイアン古代都市",
       "zh": "会安古城"
      },
      "q": "Hoi An Ancient Town",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "17세기 교역항의 골목이 그대로 남아 있습니다. 일본인 다리, 푸키엔 회관, 옛 집들이 입장권으로 열리고, 벽은 노란색으로 통일되어 있습니다. 해가 기울기 시작하면 골목이 가장 예쁜 시간입니다.",
       "en": "The lanes of a seventeenth-century trading port, kept whole: the Japanese Bridge, the Fujian assembly hall, old merchant houses — all on the ticket, all against yellow walls. The hour before sunset is when the lanes look their best.",
       "ja": "17世紀の貿易港の路地がそのまま残っています。日本人橋、フキエン会館、旧家が入場券で開き、壁は黄色で統一されています。太陽が傾き始めると、路地は最もきれいな時間です。",
       "zh": "17世纪贸易港口的小巷仍然完好无损。日本桥、福建会馆、老房子都是凭门票开放的，墙壁统一为黄色。当太阳开始落山时，小巷是最美丽的。"
      },
      "photo": "danang-p4"
     },
     {
      "phase": "evening",
      "time": "18:00",
      "name": {
       "ko": "깜낌 바구니배 (선택)",
       "en": "Cam Kim basket boat (optional)",
       "ja": "点滅バスケット船（オプション）",
       "zh": "惊人的篮子船（可选）"
      },
      "q": "Cam Kim basket boat Hoi An",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "투본강 건너 깜낌의 대나무 바구니배를 30분 타 볼 수 있습니다. 1인 10만 동 안팎. 물 위에서 보는 석양이 좋지만, 배를 타지 않아도 강변에서 같은 해를 볼 수 있습니다.",
       "en": "Across the Thu Bon, thirty minutes in a bamboo basket boat at Cam Kim, around 100,000 dong a head. The sunset from the water is lovely — but the same sun sets over the riverbank for free.",
       "ja": "ツボン川を渡って点滅する竹バスケット船を30分乗ることができます。 1人10万ドンの内外。水の上から夕日が良いですが、船に乗らなくても川沿いの同じ年が見えます。",
       "zh": "您可以乘坐竹篮船 30 分钟穿越秋盆河。人均10万盾左右。从水上看日落很不错，但不用坐船，从河边也能看到同样的日落。"
      },
      "photo": "danang-p4"
     },
     {
      "phase": "evening",
      "time": "19:00",
      "name": {
       "ko": "호이안 야시장과 랜턴",
       "en": "Hoi An night market & lanterns",
       "ja": "ホイアンナイトマーケットとランタン",
       "zh": "会安夜市和灯笼"
      },
      "q": "Hoi An Night Market",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "안호이 다리 주변과 야시장에 등불이 켜집니다. 강에 등불 배를 띄우는 체험은 3만 동, 랜턴 하나는 5만 동 안팎. 저녁은 까오러우 한 그릇과 흰장미 만두로 마무리하세요. 사람이 많은 골목에서는 가방을 앞으로 메세요.",
       "en": "Lanterns come on around the An Hoi bridge and the night market. Floating a paper lantern on the river costs 30,000 dong; a lantern to carry, about 50,000. Finish with a bowl of cao lau and a plate of white rose dumplings — and wear your bag in front in the crowds.",
       "ja": "アンホイ橋の周りとナイトマーケットにランタンが点灯します。川にランタン船を浮かべる体験は3万ドン、ランタン一つは5万ドン前後。夕方はカオラウなボウルと白バラ餃子で仕上げてください。人が多い路地では、バッグを前方に送ってください。",
       "zh": "安海桥周围和夜市都点亮了灯笼。河上放灯笼船的体验费用为3万盾，一盏灯笼的价格约为5万盾。以一碗草楼和白玫瑰饺子结束您的夜晚。在拥挤的小巷里，拎着包往前走。"
      },
      "photo": "danang-p4"
     },
     {
      "phase": "return",
      "time": "21:00",
      "name": {
       "ko": "다낭으로 귀환",
       "en": "Back to Da Nang",
       "ja": "ダナンに帰還",
       "zh": "返回岘港"
      },
      "q": "Da Nang",
      "move": {
       "ko": "그랩 40분",
       "en": "Grab 40 min",
       "ja": "グラブ 40分",
       "zh": "抓紧40分钟"
      },
      "desc": {
       "ko": "호이안에서 다낭까지 밤에도 그랩이 잡힙니다(35만~45만 동). 주말 밤에는 용다리 쇼가 21시에 시작하니, 다낭에 묵는다면 강변에 들렀다 들어가세요.",
       "en": "Grab runs back to Da Nang late as well (350,000–450,000 dong). On weekend nights the Dragon Bridge show starts at nine — stop by the river if you are sleeping in Da Nang.",
       "ja": "ホイアンからダナンまで夜にもグラブが釣れます（35万～45万ドン）。週末の夜には龍橋ショーが21時に始まるので、ダナンに泊まるなら川辺に立ち寄って入ってください。",
       "zh": "即使在夜间也可以使用 Grab 从会安前往岘港（350,000-450,000 越南盾）。周末晚上，龙桥表演从 21:00 开始，所以如果你住在岘港，可以在河边停下来进入。"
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
     "zh": "早上"
    },
    "emoji": "🥖",
    "dish": {
     "ko": "반미 · 베트남 커피",
     "en": "Banh mi & Vietnamese coffee",
     "ja": "バインミー・ベトナムコーヒー",
     "zh": "越南法棍·越南咖啡"
    },
    "note": {
     "ko": "바삭한 바게트에 고기·오이·고수. 노점 기준 2만~3만 동, 커피 한 잔 2만 동.",
     "en": "A crisp baguette with pork, cucumber and coriander — 20,000–30,000 dong from a stall, coffee another 20,000.",
     "ja": "カリカリのバゲットに肉・キュウリ・コリアンダー。露店基準2万～3万ドン、コーヒー1杯2万ドン。",
     "zh": "脆皮法棍面包上有肉、黄瓜和香菜。一个路边摊要2万到3万盾，一杯咖啡要2万盾。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🦐",
    "dish": {
     "ko": "미꽝 · 해산물 구이",
     "en": "Mi quang & grilled seafood",
     "ja": "ミークアン・シーフード焼き",
     "zh": "广南面·烤海鲜"
    },
    "note": {
     "ko": "미꽝은 강황 국수에 새우와 땅콩. 해산물은 무게로 주문하니 값을 먼저 확인하세요.",
     "en": "Mi quang is turmeric noodles with prawns and peanuts. Seafood is sold by weight, so confirm the price first.",
     "ja": "ミカンはウコンの麺にエビとピーナッツ。シーフードは重量で注文するので、値を最初に確認してください。",
     "zh": "Mi Quang 是姜黄面条，配以虾和花生。海鲜是按重量点的，所以先查一下价格。"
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
     "ko": "코코넛 커피",
     "en": "Coconut coffee",
     "ja": "ココナッツコーヒー",
     "zh": "椰子咖啡"
    },
    "note": {
     "ko": "코코넛 아이스크림 위에 커피를 부은 다낭의 간식. 4만~5만 동.",
     "en": "Coffee poured over coconut ice cream — Da Nang's afternoon answer, 40,000–50,000 dong.",
     "ja": "ココナッツアイスクリームの上にコーヒーを注いだダナンの軽食。 4万～5万ドン。",
     "zh": "将咖啡浇在椰子冰淇淋上制成的岘港小吃。 40,000-50,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "까오러우 · 흰장미 만두",
     "en": "Cao lau & white rose dumplings",
     "ja": "カオラウ・白バラ餃子",
     "zh": "会安捞面·白玫瑰饺子"
    },
    "note": {
     "ko": "호이안에서만 먹는 두꺼운 국수와 새우 만두. 한 그릇 4만~6만 동.",
     "en": "The thick noodles and shrimp dumplings you only find in Hoi An — 40,000–60,000 dong a bowl.",
     "ja": "ホイアンでのみ食べる厚い麺とエビ餃子。 1ボウル4万～6万ドン。",
     "zh": "粗面和虾饺只有在会安才有。一碗要40,000-60,000盾。"
    }
   }
  ],
  "photos": [
   {
    "file": "danang-cover",
    "cap": {
     "ko": "해 질 무렵의 한강과 용다리",
     "en": "The Han River and Dragon Bridge at dusk",
     "ja": "夕暮れ時の漢江と龍橋",
     "zh": "汉江和永达里日落"
    }
   },
   {
    "file": "danang-p1",
    "cap": {
     "ko": "한강과 시내",
     "en": "The Han River through the city",
     "ja": "漢江とダウンタウン",
     "zh": "汉江和市中心"
    }
   },
   {
    "file": "danang-p2",
    "cap": {
     "ko": "미케 해변",
     "en": "My Khe Beach",
     "ja": "ミケビーチ",
     "zh": "美溪海滩"
    }
   },
   {
    "file": "danang-p3",
    "cap": {
     "ko": "오행산의 석상",
     "en": "Stone figures at the Marble Mountains",
     "ja": "五行山の石像",
     "zh": "五行山石像"
    }
   },
   {
    "file": "danang-p4",
    "cap": {
     "ko": "호이안의 노란 골목",
     "en": "A yellow lane in Hoi An",
     "ja": "ホイアンの黄色い路地",
     "zh": "会安的黄色胡同"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "바나힐 · 골든브리지",
     "en": "Ba Na Hills & Golden Bridge",
     "ja": "バナヒル・ゴールデンブリッジ",
     "zh": "巴拿山·金桥"
    },
    "q": "Golden Bridge Ba Na Hills",
    "desc": {
     "ko": "케이블카로 오르는 산 위 테마파크. 골든브리지와 프랑스 마을이 있고, 입장(케이블카 포함) 90만 동 안팎. 반나절이 필요합니다.",
     "en": "A cable-car theme park in the mountains: the Golden Bridge and a French village, about 900,000 dong including the cable car. Allow half a day.",
     "ja": "ケーブルカーに登る山の上のテーマパーク。ゴールデンブリッジとフランスの村があり、入場（ケーブルカー含む）90万ドン内外。半日が必要です。",
     "zh": "位于山上的主题公园，可乘坐缆车到达。这里有金桥和法国村，门票（包括缆车）大约90万盾。需要半天时间。"
    }
   },
   {
    "name": {
     "ko": "안방 해변",
     "en": "An Bang Beach",
     "ja": "バンバンビーチ",
     "zh": "安邦海滩"
    },
    "q": "An Bang Beach Hoi An",
    "desc": {
     "ko": "호이안에서 차로 10분. 해변 식당에서 저녁을 먹고 랜턴 골목으로 돌아오는 동선이 좋습니다.",
     "en": "Ten minutes from Hoi An by car — dinner at a beach restaurant, then back to the lantern lanes.",
     "ja": "ホイアンから車で10分。ビーチダイニングルームで夕食を食べてランタンの路地に戻ってくる銅線をお勧めします。",
     "zh": "距会安 10 分钟车程。在海滩餐厅吃晚饭然后返回灯笼巷是一个不错的路线。"
    }
   },
   {
    "name": {
     "ko": "응우하인선 길",
     "en": "Son Tra Peninsula",
     "ja": "グヌハイン線の道",
     "zh": "五贤山路"
    },
    "q": "Son Tra Peninsula Da Nang",
    "desc": {
     "ko": "다낭 북동쪽의 반도. 해안 도로를 따라 올라가면 원숭이가 나오고, 정상에서 도시가 내려다보입니다.",
     "en": "The peninsula northeast of Da Nang: a coastal road up, monkeys on the way, and the whole city below.",
     "ja": "ダナン北東の半島。沿岸道路に沿って登ると猿が出て、頂上から街を見下ろす。",
     "zh": "岘港东北部的一个半岛。如果沿着沿海公路走下去，你会看到猴子，从上面可以看到这座城市。"
    }
   }
  ],
  "tip": {
   "ko": "용다리 불쇿는 토·일요일 21시. 호이안 입장권은 17시 이후 야시장 매표소에서도 살 수 있고, 우기(9~12월)에는 오후 소나기가 잦으니 얇은 우비를 챙기세요.",
   "en": "The dragon breathes fire at nine on Saturday and Sunday nights. Hoi An tickets are sold at the night-market booth after five, and in the rainy months (Sep–Dec) afternoon showers are common — bring a thin poncho.",
   "ja": "ヨンダルブルシェンは土・日曜日21時。ホイアン入場券は17時以降ナイトマーケットのチケット売り場でも買えます。",
   "zh": "龙桥火灾发生时间为周六、周日21:00。 17:00后也可在夜市售票处购买会安门票。雨季（9 月至 12 月）下午经常下阵雨，因此请带上轻便的雨衣。"
  }
 },
 {
  "id": "hanoi",
  "emoji": "🏛️",
  "region": "north",
  "tint": "#C9752F",
  "name": {
   "ko": "하노이",
   "en": "Hanoi",
   "ja": "ハノイ",
   "zh": "河内"
  },
  "sub": {
   "ko": "하노이 · 호안끼엠 · 36거리",
   "en": "Hanoi, Hoan Kiem & the Old Quarter",
   "ja": "ハノイ・ホアンキエム・36通り",
   "zh": "河内·还剑·36条街"
  },
  "tag": {
   "ko": "호수 한 바퀴, 커피 한 잔, 천 년의 골목",
   "en": "A lake, a coffee, a thousand years of lanes",
   "ja": "湖のホイール、一杯のコーヒー、千年の路地",
   "zh": "环湖一圈，一杯咖啡，千年巷子"
  },
  "intro": {
   "ko": "하노이는 걸어서 보는 도시입니다. 호안끼엠 호수를 중심으로 사당·성당·시장·호수가 반경 2km 안에 모여 있어, 오전과 오후에 한 바퀴씩 돌면 하루가 됩니다. 다만 호치민 묘소는 오전에만 열기 때문에 순서를 그것에 맞춰야 합니다. 커피와 맥주, 그리고 골목의 소음이 이 도시의 인상입니다.",
   "en": "Hanoi is a walking city. Around Hoan Kiem Lake, temples, a cathedral, markets and the water itself sit inside two kilometres — one loop in the morning, one in the afternoon, and the day is full. The Ho Chi Minh Mausoleum only opens in the morning, so the order follows that. Coffee, beer and the noise of the lanes are what you take home.",
   "ja": "ハノイは歩いて見る都市です。ホアンキエム湖を中心に祠堂・大聖堂・市場・湖が半径2km以内に集まっており、午前と午後に一輪ずつ回れば一日になります。ちょうどホーチミンの墓所は午前にだけ開くので順序をそれに合わせなければなりません。コーヒーとビール、そして路地の騒音がこの街の印象です。",
   "zh": "河内是一座您步行探索的城市。以还剑湖为中心，方圆2公里内聚集了神社、大教堂、市场、湖泊，所以上午和下午一圈就够玩一天了。不过，胡志明陵墓只在早上开放，所以必须遵守顺序。咖啡、啤酒、巷子里的喧闹，给了我对这座城市的印象。"
  },
  "transport": {
   "ko": "도보 + 그랩",
   "en": "On foot + Grab",
   "ja": "徒歩+グラブ",
   "zh": "步行+抓取"
  },
  "duration": {
   "ko": "약 12시간",
   "en": "About 12 hours",
   "ja": "約12時間",
   "zh": "约12小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "10~4월 서늘",
    "en": "Cool: Oct–Apr",
    "ja": "10～4月涼しい",
    "zh": "十月至四月凉爽"
   },
   {
    "ko": "주말 야시장",
    "en": "Weekend night market",
    "ja": "週末ナイトマーケット",
    "zh": "周末夜市"
   }
  ],
  "hub": {
   "ko": "노이바이 국제공항 (HAN)",
   "en": "Noi Bai International Airport (HAN)",
   "ja": "ノイバイ国際空港（HAN）",
   "zh": "内排国际机场（HAN）",
   "q": "Noi Bai International Airport",
   "note": {
    "ko": "공항에서 호안끼엠까지 차로 40~50분, 그랩 35만~45만 동입니다. 공항버스 86번은 4만 5천 동으로 시내 중심까지 갑니다. 시내 이동은 걸어서 되고, 멀리 갈 때만 그랩을 부르세요. 오토바이 택시(그랩바이크)는 짐이 없으면 가장 빠릅니다.",
    "en": "Forty to fifty minutes from the airport to Hoan Kiem by car, 350,000–450,000 dong on Grab. Bus 86 costs 45,000 dong into the centre. Inside the centre you walk; call a Grab only for the far stops. A Grab bike is fastest if you have no luggage.",
    "ja": "空港からホアンキエムまで車で40～50分、グラブ35万～45万ドンです。空港バス86番は4万5千洞で市内中心まで行きます。市内移動は歩いて行き、遠くに行くときだけグラブを呼んでください。オートバイタクシー（グラブバイク）は、荷物がなければ最も速いです。",
    "zh": "从机场到还剑需要40-50分钟车程，Grab费用为350,000-450,000盾。 86 路机场巴士前往市中心，票价 45,000 盾。步行游览城市，仅在距离较远的地方才叫 Grab。摩托车出租车（Grabbike）是没有行李时最快的。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "호수에서 묘소로, 다시 골목으로",
     "en": "Lake, mausoleum, back to the lanes",
     "ja": "湖から墓地へ、また路地へ",
     "zh": "从湖边到墓地再回到巷子"
    },
    "meta": {
     "ko": "12곳 · 약 12시간 · 도보 6km",
     "en": "12 stops · about 12 hours · 6 km on foot",
     "ja": "12ヶ所・約12時間・徒歩6km",
     "zh": "12个地点，约12小时，步行6公里"
    },
    "steps": [
     {
      "phase": "start",
      "time": "08:00",
      "name": {
       "ko": "호안끼엠 호수",
       "en": "Hoan Kiem Lake",
       "ja": "ホアンキエム湖",
       "zh": "还剑湖"
      },
      "q": "Hoan Kiem Lake Hanoi",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "호수 둘레는 1.7km, 한 바퀴 25분입니다. 아침에는 호숫가에서 태극권을 하는 사람들과 조깅하는 사람들이 섞여 있습니다. 호수 가운데 거북탑은 하노이의 상징입니다.",
       "en": "The lake is 1.7 km around — twenty-five minutes at a stroll. Mornings mix tai chi by the water with joggers. Turtle Tower in the middle is the city's emblem.",
       "ja": "湖の周りは1.7km、一輪25分です。朝は湖畔で太極拳をする人とジョギングする人が混ざっています。湖の中でカメの塔はハノイのシンボルです。",
       "zh": "湖周长1.7公里，绕一圈需要25分钟。早上，湖边有打太极拳、慢跑的人。湖中央的龟塔是河内的象征。"
      },
      "photo": "hanoi-cover"
     },
     {
      "phase": "morning",
      "time": "08:40",
      "name": {
       "ko": "응옥선 사당",
       "en": "Ngoc Son Temple",
       "ja": "ゴックソン寺",
       "zh": "玉山寺"
      },
      "q": "Ngoc Son Temple Hanoi",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "호수 북쪽 붉은 다리를 건너면 작은 사당이 나옵니다. 입장 3만 동. 거대한 거북 표본과 검을 돌려준 왕의 이야기가 있습니다. 20분이면 충분합니다.",
       "en": "Across the red bridge at the north end sits a small temple, 30,000 dong to enter, with a giant turtle specimen and the tale of the king who returned his sword. Twenty minutes is enough.",
       "ja": "湖の北の赤い橋を渡ると小さな寺院が出ます。入場3万ドン。巨大なカメの標本と剣を返した王の物語があります。 20分で十分です。",
       "zh": "过了湖北侧的红桥，就会看到一座小神社。入场费30,000盾。有这样一个故事：一位国王归还了一只巨龟标本和一把剑。 20分钟就够了。"
      },
      "photo": "hanoi-cover"
     },
     {
      "phase": "morning",
      "time": "09:15",
      "name": {
       "ko": "호치민 묘소 · 바딘 광장",
       "en": "Ho Chi Minh Mausoleum",
       "ja": "ホーチミン墓所・バディン広場",
       "zh": "胡志明陵墓、巴亭广场"
      },
      "q": "Ho Chi Minh Mausoleum",
      "move": {
       "ko": "그랩 15분",
       "en": "Grab 15 min",
       "ja": "グラブ 15分",
       "zh": "抓紧15分钟"
      },
      "desc": {
       "ko": "오전 7시 30분~10시 30분에만 열고 월·금요일은 닫습니다. 어깨와 무릎을 가리는 복장이 필요하고, 가방은 맡겨야 합니다. 줄이 길면 40분까지 보세요. 광장과 대통령궁, 호치민의 집도 함께 둘러봅니다.",
       "en": "Open 7:30–10:30 only, closed Monday and Friday. Shoulders and knees covered, bags checked in. The queue can take forty minutes. The square, the Presidential Palace and Ho Chi Minh's stilt house are all on the same block.",
       "ja": "午前7時30分～10時30分にのみ開き、月・金曜日は閉まります。肩と膝を覆う服装が必要で、バッグは預けなければなりません。行が長い場合は40分まで見てください。広場や大統領宮、ホーチミンの家も一緒に巡ります。",
       "zh": "仅上午 7:30 至 10:30 开放，周一和周五休息。您必须穿着遮盖肩膀和膝盖的衣服，并将包留在后面。如果队伍很长，最多等待 40 分钟。我们还参观了广场、总统府和胡志明故居。"
      },
      "photo": "hanoi-p1"
     },
     {
      "phase": "morning",
      "time": "10:45",
      "name": {
       "ko": "문묘 (반미에우)",
       "en": "Temple of Literature",
       "ja": "文明（バンミエウ）",
       "zh": "文庙（Ban Mieu）"
      },
      "q": "Temple of Literature Hanoi",
      "move": {
       "ko": "그랩 10분",
       "en": "Grab 10 min",
       "ja": "グラブ10分",
       "zh": "抓紧10分钟"
      },
      "desc": {
       "ko": "1070년에 세운 베트남 첫 대학입니다. 마당마다 연못과 비석이 있고, 고요합니다. 입장 3만 동. 오전의 마지막 일정으로 두면 더위를 피할 수 있습니다.",
       "en": "Vietnam's first university, founded in 1070: courtyards, a pond, stone steles, and quiet. Entry 30,000 dong. Make it the last morning stop to dodge the heat.",
       "ja": "1070年に建てたベトナム初の大学です。庭ごとに池と碑があり、静かです。入場3万ドン。午前の最後のスケジュールにしておくと、暑さを避けることができます。",
       "zh": "它是越南第一所大学，成立于1070年。每个院子里都有池塘和纪念碑，很安静。入场费30,000盾。你可以把它作为早上的最后一件事来避免炎热。"
      },
      "photo": "hanoi-p2"
     },
     {
      "phase": "lunch",
      "time": "12:00",
      "name": {
       "ko": "분짜 점심",
       "en": "Bun cha lunch",
       "ja": "パンランチ",
       "zh": "面包茶午餐"
      },
      "q": "Bun cha Hanoi",
      "move": {
       "ko": "그랩 10분",
       "en": "Grab 10 min",
       "ja": "グラブ10分",
       "zh": "抓紧10分钟"
      },
      "desc": {
       "ko": "숯불에 구운 돼지고기를 새콤한 국물에 적셔 먹는 분짜. 1인 6만~8만 동입니다. 점심시간에는 현지 직장인들로 붐비니 12시 전에 들어가세요.",
       "en": "Grilled pork in a sweet-sour broth with noodles — 60,000–80,000 dong a head. Locals fill the place at noon, so arrive before twelve.",
       "ja": "炭火で焼いた豚肉を甘酸っぱいスープに濡らして食べるブンチャー。 1人6万～8万ドンです。ランチタイムには地元の会社員で賑わい12時前に入ってください。",
       "zh": "Buncha 是用木炭烤猪肉并浸泡在酸汤中。每人花费60,000至80,000盾。午餐时间这里挤满了当地上班族，所以要在12点之前进去。"
      },
      "photo": "hanoi-p4"
     },
     {
      "phase": "afternoon",
      "time": "13:30",
      "name": {
       "ko": "성요셉 성당",
       "en": "St Joseph's Cathedral",
       "ja": "聖ヨセフ大聖堂",
       "zh": "圣约瑟夫大教堂"
      },
      "q": "St Joseph's Cathedral Hanoi",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "1886년에 지은 신고딕 성당입니다. 회색 첨탑과 낡은 벽이 골목 끝에서 갑자기 나타납니다. 미사가 아니면 안은 못 들어가지만, 앞 광장의 카페에서 올려다보는 각도가 좋습니다.",
       "en": "A neo-Gothic cathedral from 1886 — grey spires and weathered walls appearing at the end of a lane. Outside Mass you cannot go in, but the cafés on the square look up at it nicely.",
       "ja": "1886年に建てられた新ゴシック大聖堂です。灰色の尖塔と古い壁が路地の端に突然現れます。ミサじゃないと中は入らないけど、前広場のカフェから見上げる角度がいいです。",
       "zh": "这是一座建于1886年的新哥特式大教堂。灰色的尖顶和古老的墙壁突然出现在小巷的尽头。如果不是人多的话是不能进去的，但是从前面广场的咖啡厅向上看的角度还是不错的。"
      },
      "photo": "hanoi-p3"
     },
     {
      "phase": "afternoon",
      "time": "14:10",
      "name": {
       "ko": "에그커피 한 잔",
       "en": "Egg coffee",
       "ja": "エッグコーヒー1杯",
       "zh": "一杯鸡蛋咖啡"
      },
      "q": "Cafe Giang egg coffee Hanoi",
      "move": {
       "ko": "도보 6분",
       "en": "Walk 6 min",
       "ja": "徒歩6分",
       "zh": "步行6分钟"
      },
      "desc": {
       "ko": "노른자와 연유를 거품처럼 올린 커피가 하노이에서 시작됐습니다. 3만~4만 동. 골목 안 2층 카페에 올라가면 창밖으로 지붕들이 보입니다.",
       "en": "Coffee crowned with whipped egg yolk and condensed milk began here — 30,000–40,000 dong. Climb to a second-floor café in a lane and the rooftops open up.",
       "ja": "卵黄と軟乳を泡立てたコーヒーがハノイで始まりました。 3万～4万ドン。路地内の2階のカフェに上がると窓の外に屋根が見えます。",
       "zh": "咖啡上面加有蛋黄和炼乳状的泡沫，起源于河内。 30,000-40,000 盾。如果你上了巷子里二楼的咖啡馆，窗外就能看到屋顶。"
      },
      "photo": "hanoi-p3"
     },
     {
      "phase": "afternoon",
      "time": "15:00",
      "name": {
       "ko": "동쑤언 시장과 36거리",
       "en": "Dong Xuan Market & the Old Quarter",
       "ja": "東蘇市場と36通り",
       "zh": "同春市场和 36 街"
      },
      "q": "Dong Xuan Market Hanoi",
      "move": {
       "ko": "도보 15분",
       "en": "Walk 15 min",
       "ja": "徒歩15分",
       "zh": "步行15分钟"
      },
      "desc": {
       "ko": "36거리'는 골목마다 다른 물건을 파는 데서 온 이름입니다. 동쑤언 시장은 하노이에서 가장 큰 실내 시장으로 건어물·천·생활용품이 가득합니다. 값을 부르면 깎는 것이 기본입니다.",
       "en": "The '36 streets' are named for the trade of each lane. Dong Xuan is the biggest covered market in the city — dried goods, cloth, household things. Haggling is expected.",
       "ja": "「36通り」は路地ごとに異なるものを売るところから来た名前です。東荘市場はハノイ最大の屋内市場で、干物・泉・生活用品がいっぱいです。値を呼ぶと削るのが基本です。",
       "zh": "“36街”这个名字的由来是因为每条巷子里都出售不同的商品。同春市场是河内最大的室内市场，出售干鱼、织物和家居用品。基本规则是降价。"
      },
      "photo": "hanoi-p4"
     },
     {
      "phase": "evening",
      "time": "16:30",
      "name": {
       "ko": "탕롱 수상인형극",
       "en": "Thang Long Water Puppet Theatre",
       "ja": "タンロン水上人形劇",
       "zh": "升龙水上木偶戏"
      },
      "q": "Thang Long Water Puppet Theatre",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "물 위에서 인형을 움직이는 하노이의 전통 공연입니다. 50분, 좌석 등급에 따라 10만~20만 동. 호안끼엠 호수 북쪽 극장에서 하루 여러 번 공연합니다.",
       "en": "Puppets worked on water — Hanoi's own theatre. Fifty minutes, 100,000–200,000 dong by seat. Several shows a day at the theatre north of Hoan Kiem Lake.",
       "ja": "水上で人形を動かすハノイの伝統公演です。 50分、座席等級に応じて10万～20万ドン。ホアンキエム湖北の劇場で一日何度も公演。",
       "zh": "这是河内的传统表演，涉及在水上移动木偶。 50 分钟，100,000-200,000 越南盾，具体取决于座位等级。还剑湖以北的剧院每天都有数场表演。"
      },
      "photo": "hanoi-cover"
     },
     {
      "phase": "evening",
      "time": "18:30",
      "name": {
       "ko": "따히엔 맥주거리",
       "en": "Ta Hien beer corner",
       "ja": "タヒエンビール通り",
       "zh": "打贤啤酒街"
      },
      "q": "Ta Hien Street Hanoi",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "골목에 의자가 길까지 나와 있고, 생맥주 한 잔이 2만 동 안팎입니다. 저녁은 근처 노점의 반미나 구이로 가볍게. 주말 밤에는 사람이 아주 많습니다.",
       "en": "Chairs spill into the lane and a fresh beer is around 20,000 dong. Dinner is a banh mi or something grilled at a nearby stall. Weekend nights are packed.",
       "ja": "路地に椅子が道まで出ていて、生ビールの一杯が2万ドンの内外です。夕方は近くの露店のバインミーや焼きで軽く。週末の夜には人がとても多いです。",
       "zh": "一直到街上都有椅子，一杯生啤酒2万盾左右。晚餐时，您可以享用附近街头小贩提供的清淡三明治或烧烤餐。周末晚上这里非常拥挤。"
      },
      "photo": "hanoi-p4"
     },
     {
      "phase": "evening",
      "time": "19:30",
      "name": {
       "ko": "주말 야시장",
       "en": "Weekend night market",
       "ja": "週末ナイトマーケット",
       "zh": "周末夜市"
      },
      "q": "Hanoi weekend night market Hang Dao",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "금·토·일 저녁에 항다오 거리가 보행자 거리로 바뀌고 야시장이 섭니다. 옷·기념품·먹거리가 늘어서고, 사진 찍기 좋은 조명이 많습니다.",
       "en": "On Friday, Saturday and Sunday evenings Hang Dao becomes a walking street with a night market: clothes, souvenirs, snacks and plenty of light for photographs.",
       "ja": "金・土・日の夕方に杭田尾通りが歩行者通りに変わり、夜市が立ちます。服・お土産・食べ物が並び、写真撮りやすい照明が多いです。",
       "zh": "周五、周六、周日晚上，航道街变成步行街，夜市开业。里面摆满了很多衣服、纪念品、食物，还有很多适合拍照的灯光。"
      },
      "photo": "hanoi-p4"
     },
     {
      "phase": "return",
      "time": "21:00",
      "name": {
       "ko": "숙소로",
       "en": "Back to the hotel",
       "ja": "宿泊施設へ",
       "zh": "前往住宿"
      },
      "q": "Hoan Kiem Lake Hanoi",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "호안끼엠 호수는 밤 10시까지 불이 켜져 있습니다. 호수를 한 바퀴 돌고 들어가면 하루가 정리됩니다.",
       "en": "The lake stays lit until ten. One last turn around it and the day closes.",
       "ja": "ホアンキエム湖は夜10時まで点灯しています。湖を一周して入ると、一日が整理されます。",
       "zh": "还剑湖灯火通明直至晚上 10 点。绕湖绕一圈，您的一天就结束了。"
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
     "zh": "早上"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "쌀국수 (포 보)",
     "en": "Pho bo",
     "ja": "米麺（ポボ）",
     "zh": "米粉（Pho Bo）"
    },
    "note": {
     "ko": "소고기 국물에 쌀면. 노점 4만~6만 동, 매장 7만 동 안팎.",
     "en": "Rice noodles in beef broth — 40,000–60,000 dong at a stall, around 70,000 in a shop.",
     "ja": "牛肉のスープに米綿。露店4万～6万ドン、店舗7万ドンの内外。",
     "zh": "牛肉汤米粉。路边摊售价4万-6万盾，商店售价7万盾左右。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🥢",
    "dish": {
     "ko": "분짜",
     "en": "Bun cha",
     "ja": "ブンチャー",
     "zh": "烤肉米线"
    },
    "note": {
     "ko": "숯불 돼지고기와 국물, 쌀면. 6만~8만 동.",
     "en": "Charcoal pork, broth and rice noodles — 60,000–80,000 dong.",
     "ja": "炭火豚肉とスープ、米綿。 6万～8万ドン。",
     "zh": "炭烤猪肉、肉汤和米粉。 60,000-80,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "☕",
    "dish": {
     "ko": "에그커피",
     "en": "Egg coffee",
     "ja": "エッグコーヒー",
     "zh": "鸡蛋咖啡"
    },
    "note": {
     "ko": "노른자 거품을 올린 진한 커피. 3만~4만 동.",
     "en": "Strong coffee under a cap of whipped yolk — 30,000–40,000 dong.",
     "ja": "卵黄の泡を上げた濃いコーヒー。 3万～4万ドン。",
     "zh": "浓郁的咖啡上面有蛋黄泡沫。 30,000-40,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍺",
    "dish": {
     "ko": "생맥주 · 구이",
     "en": "Fresh beer & grilled skewers",
     "ja": "生ビール・焼き",
     "zh": "生啤酒、烧烤食品"
    },
    "note": {
     "ko": "따히엔 골목의 생맥주 한 잔 2만 동, 구이 몇 꼬치로 저녁.",
     "en": "A glass of bia hoi on Ta Hien is 20,000 dong; a few skewers make the dinner.",
     "ja": "タヒエン路地の生ビールの一杯2万ドン、焼きカップル串で夕方。",
     "zh": "一杯多贤巷的生啤酒要2万盾，晚餐还有几串烤串。"
    }
   }
  ],
  "photos": [
   {
    "file": "hanoi-cover",
    "cap": {
     "ko": "호안끼엠 호수와 거북탑",
     "en": "Hoan Kiem Lake and Turtle Tower",
     "ja": "ホアンキエム湖とカメの塔",
     "zh": "还剑湖和海龟塔"
    }
   },
   {
    "file": "hanoi-p1",
    "cap": {
     "ko": "호치민 묘소",
     "en": "The Ho Chi Minh Mausoleum",
     "ja": "ホーチミン墓地",
     "zh": "胡志明陵墓"
    }
   },
   {
    "file": "hanoi-p2",
    "cap": {
     "ko": "문묘의 정문",
     "en": "The gate of the Temple of Literature",
     "ja": "文明の正門",
     "zh": "文庙正门"
    }
   },
   {
    "file": "hanoi-p3",
    "cap": {
     "ko": "성요셉 성당",
     "en": "St Joseph's Cathedral",
     "ja": "聖ヨセフ大聖堂",
     "zh": "圣约瑟夫大教堂"
    }
   },
   {
    "file": "hanoi-p4",
    "cap": {
     "ko": "36거리의 오토바이",
     "en": "Motorbikes in the Old Quarter",
     "ja": "36通りのオートバイ",
     "zh": "36街摩托车"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "하롱베이 당일 투어",
     "en": "Ha Long Bay day tour",
     "ja": "ハロンベイ日帰りツアー",
     "zh": "下龙湾一日游"
    },
    "q": "Ha Long Bay",
    "desc": {
     "ko": "하노이에서 편도 2시간 30분. 하루 크루즈가 1인 5만~7만 원 선이고, 새벽 출발·밤 귀환입니다. 하루를 통째로 비워야 합니다.",
     "en": "Two and a half hours each way from Hanoi. A day cruise runs about US$40–60 a head, leaving early and returning late — it takes the whole day.",
     "ja": "ハノイから片道2時間30分。一日クルーズが1人5万～7万ウォン線で、夜明け出発・夜帰還です。一日を丸ごと空にしなければなりません。",
     "zh": "从河内单程 2 小时 30 分钟。一日游船费用约为每人 50,000 至 70,000 韩元，清晨出发，晚上返回。你必须留出一整天的时间。"
    }
   },
   {
    "name": {
     "ko": "닌빈 · 짱안",
     "en": "Ninh Binh & Trang An",
     "ja": "ニンビン・チャンアン",
     "zh": "宁平·长安"
    },
    "q": "Trang An Ninh Binh",
    "desc": {
     "ko": "하노이에서 2시간. 배를 타고 석회암 절벽 사이 수로를 지나는 풍경이 하롱베이의 육지판으로 불립니다.",
     "en": "Two hours from Hanoi — a boat through limestone gorges, often called Ha Long Bay on land.",
     "ja": "ハノイから2時間。船に乗って石灰岩の崖の間の水路を通る風景がハロン湾の陸上プレートと呼ばれています。",
     "zh": "距河内 2 小时。乘船穿过石灰岩悬崖之间的水道的景色被称为下龙湾的陆地板块。"
    }
   },
   {
    "name": {
     "ko": "기찻길 카페",
     "en": "Train Street cafés",
     "ja": "茶道カフェ",
     "zh": "铁路咖啡馆"
    },
    "q": "Hanoi Train Street",
    "desc": {
     "ko": "기차가 지나가는 골목의 카페. 통제가 잦아 카페 예약이나 안내를 통해 들어가야 하고, 기차 시간은 지켜야 합니다.",
     "en": "Cafés that line a working railway lane. Access is often restricted — go with a café booking or guide and mind the train times.",
     "ja": "電車が通る路地のカフェ。制御が頻繁にカフェの予約や案内を通じて入る必要があり、電車時間は守らなければなりません。",
     "zh": "火车经过的小巷里的咖啡馆。经常有限制，所以你必须预约或通过导游才能进入咖啡馆，而且你必须遵守火车时间。"
    }
   }
  ],
  "tip": {
   "ko": "묘소는 월·금요일 휴관이고 10시 30분에 닫습니다. 주말 야시장은 금·토·일 저녁만. 오토바이가 많은 도로는 일정한 속도로 그냥 건너면 됩니다.",
   "en": "The mausoleum closes on Monday and Friday and shuts at 10:30. The night market runs Friday to Sunday evenings only. On a road full of motorbikes, cross at a steady pace and they flow around you.",
   "ja": "墓所は月・金曜日休館で10時30分に閉まります。週末の夜市場は金・土・日夕のみ。オートバイの多い道路は一定の速度でただ渡ります。",
   "zh": "墓地每周一、周五闭馆，截止时间为10:30。周末夜市仅在周五、周六和周日晚上开放。在摩托车较多的道路上，保持匀速行驶即可。"
  }
 },
 {
  "id": "hcmc",
  "emoji": "🌆",
  "region": "south",
  "tint": "#4F7FA8",
  "name": {
   "ko": "호치민",
   "en": "Ho Chi Minh City",
   "ja": "ホーチミン",
   "zh": "胡志明市"
  },
  "sub": {
   "ko": "호치민 · 사이공 · 부이비엔",
   "en": "Ho Chi Minh City, Saigon & Bui Vien",
   "ja": "ホーチミン・サイゴン・ブイビエン",
   "zh": "胡志明市·西贡·碧文市"
  },
  "tag": {
   "ko": "오전은 역사, 오후는 카페, 밤은 골목",
   "en": "History in the morning, cafés, then the lanes",
   "ja": "午前は歴史、午後はカフェ、夜は路地",
   "zh": "早上历史，下午咖啡馆，晚上小巷"
  },
  "intro": {
   "ko": "베트남에서 가장 빠른 도시입니다. 1군 안에 성당·우체국·통일궁·전쟁기념관이 도보 거리로 늘어서 있어, 오전에 역사 한 묶음을 보고 오후에는 카페와 전망대로 올라갔다가 밤에 부이비엔으로 내려오는 코스가 자연스럽습니다. 더위와 오토바이만 견디면 하루가 꽉 찹니다.",
   "en": "The fastest city in Vietnam. In District 1 the cathedral, the post office, the Reunification Palace and the war museum sit within walking distance, so the day shapes itself: history in the morning, a café and a skyscraper in the afternoon, Bui Vien after dark. Endure the heat and the motorbikes and the day is full.",
   "ja": "ベトナム最速の都市です。 1群の中に大聖堂・郵便局・統一宮・戦争記念館が徒歩圏内に並んでおり、午前に歴史の束を見て午後にはカフェや展望台に上がり、夜にブイビエンに降りるコースが自然です。暑さとバイクに耐えれば、一日がいっぱいになります。",
   "zh": "它是越南最快的城市。在第一区，大教堂、邮局、统一宫、韩国战争纪念馆都在步行范围内，所以早上看一段历史，下午去咖啡馆和天文台，然后晚上下来碧文是自然的路线。如果你能忍受炎热和摩托车，你的一天就会很充实。"
  },
  "transport": {
   "ko": "도보 + 그랩",
   "en": "On foot + Grab",
   "ja": "徒歩+グラブ",
   "zh": "步行+抓取"
  },
  "duration": {
   "ko": "약 13시간",
   "en": "About 13 hours",
   "ja": "約13時間",
   "zh": "约13小时"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "12~4월 건기",
    "en": "Dry: Dec–Apr",
    "ja": "12～4月乾期",
    "zh": "十二月至四月为旱季"
   },
   {
    "ko": "우기 스콜",
    "en": "Wet-season showers",
    "ja": "우기 스콜",
    "zh": "季风飑"
   }
  ],
  "hub": {
   "ko": "떤선녓 국제공항 (SGN)",
   "en": "Tan Son Nhat International Airport (SGN)",
   "ja": "タンソンニャット国際空港（SGN）",
   "zh": "新山一国际机场（SGN）",
   "q": "Tan Son Nhat International Airport",
   "note": {
    "ko": "공항이 시내에 붙어 있어 1군까지 차로 20~30분, 그랩 15만 동 안팎입니다. 109번·152번 버스도 시내로 들어갑니다. 도보 이동이 기본이지만 오후에는 더워서 2~3km는 그랩을 쓰는 편이 낫습니다.",
    "en": "The airport sits inside the city: twenty to thirty minutes to District 1 and about 150,000 dong on Grab. Buses 109 and 152 also run downtown. You will walk most of it, but in the afternoon take a Grab for anything over two or three kilometres.",
    "ja": "空港が市内に付いており、1群まで車で20～30分、グラブ15万ドンの内外です。 109番・152番バスも市内に入ります。徒歩移動が基本ですが、午後は暑くて2～3kmはグラブを使う方が良いです。",
    "zh": "机场位于市区，所以开车到第一区需要20至30分钟，Grab费用约为15万盾。 109路和152路公交车也进城。步行基本，但下午天气炎热，2-3公里最好使用Grab。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "벤탄에서 랜드마크81까지, 사이공 하루",
     "en": "Ben Thanh to Landmark 81",
     "ja": "ベンタンからランドマーク81まで、サイゴンの日",
     "zh": "一日内从滨城 (Ben Thanh) 前往西贡 Landmark 81"
    },
    "meta": {
     "ko": "11곳 · 약 13시간 · 도보 7km",
     "en": "11 stops · about 13 hours · 7 km on foot",
     "ja": "11か所・約13時間・徒歩7km",
     "zh": "11个地点，约13小时，步行7公里"
    },
    "steps": [
     {
      "phase": "start",
      "time": "08:00",
      "name": {
       "ko": "벤탄시장",
       "en": "Ben Thanh Market",
       "ja": "벤탄시장",
       "zh": "滨城市场"
      },
      "q": "Ben Thanh Market Ho Chi Minh City",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "1914년에 문을 연 시장으로 사이공의 중심입니다. 아침에는 안쪽 식당가에서 쌀국수나 콤땀으로 시작하세요. 시장 안에서는 값을 부르면 20~30% 깎는 것이 보통입니다.",
       "en": "Open since 1914 and still the centre of Saigon. Start with pho or com tam at the food stalls inside. Prices start high — 20–30% off is normal.",
       "ja": "1914年にオープンした市場でサイゴンの中心です。朝は内側のレストランで米麺やコムタムで始めてください。市場の中では値を呼ぶと20～30％削るのが普通です。",
       "zh": "该市场于 1914 年开业，是西贡的中心。在酒店内的餐厅享用河粉或 碎米饭，开始新的一天。市场上，价格下调20-30%是很常见的。"
      },
      "photo": "hcmc-p2"
     },
     {
      "phase": "morning",
      "time": "09:10",
      "name": {
       "ko": "사이공 노트르담 성당 · 중앙우체국",
       "en": "Notre-Dame Basilica & Central Post Office",
       "ja": "サイゴンノートルダム大聖堂・中央郵便局",
       "zh": "西贡圣母大教堂·中央邮局"
      },
      "q": "Saigon Notre-Dame Basilica",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "1880년에 지은 붉은 벽돌 성당과, 에펠이 설계에 관여했다는 우체국이 마주 보고 있습니다. 성당은 보수 공사로 내부 관람이 제한될 때가 많고, 우체국은 지금도 우편 업무를 합니다.",
       "en": "A red-brick basilica from 1880 faces the post office that Eiffel is said to have had a hand in. The basilica is often closed for restoration; the post office still sells stamps.",
       "ja": "1880年に建てられた赤レンガ大聖堂と、エッフェルが設計に関与したという郵便局が向き合っています。大聖堂は保守工事で内部観覧が制限されることが多く、郵便局は今でも郵便業務を行っています。",
       "zh": "建于1880年的红砖大教堂和据说由埃菲尔铁塔参与设计的邮局面对面。由于翻修，大教堂内部的参观经常受到限制，邮局仍然经营邮政服务。"
      },
      "photo": "hcmc-p1"
     },
     {
      "phase": "morning",
      "time": "10:00",
      "name": {
       "ko": "통일궁",
       "en": "Reunification Palace",
       "ja": "統一宮",
       "zh": "统一宫"
      },
      "q": "Independence Palace Ho Chi Minh City",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "1975년 4월 30일 북베트남 탱크가 철문을 밀고 들어온 곳입니다. 1960년대 그대로 남은 회의실·집무실·지하 지휘소를 볼 수 있습니다. 입장 6만 5천 동, 1시간이면 충분합니다.",
       "en": "Where a North Vietnamese tank pushed through the gates on 30 April 1975. The meeting rooms, offices and basement command post are left as they were in the 1960s. Entry 65,000 dong; an hour is enough.",
       "ja": "1975年4月30日、北ベトナムのタンクが鉄扉を押し込んだところです。 1960年代そのまま残った会議室・執務室・地下指揮所が見られます。入場6万5千ドン、1時間で十分です。",
       "zh": "这里是1975年4月30日北越坦克推开铁门的地方。可以看到仍保留着1960年代风格的会议室、办公室和地下指挥中心。门票65,000盾，1小时就够了。"
      },
      "photo": "hcmc-p3"
     },
     {
      "phase": "morning",
      "time": "11:15",
      "name": {
       "ko": "전쟁기념관",
       "en": "War Remnants Museum",
       "ja": "戦争記念館",
       "zh": "战争纪念馆"
      },
      "q": "War Remnants Museum Ho Chi Minh City",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "베트남 전쟁의 사진과 기록을 모은 박물관입니다. 사진이 강렬하니 마음의 준비가 필요합니다. 입장 4만 동, 1시간~1시간 30분.",
       "en": "Photographs and records of the Vietnam War. The images are strong — go prepared. Entry 40,000 dong, an hour to ninety minutes.",
       "ja": "ベトナム戦争の写真と記録を集めた博物館です。写真が強烈なので心の準備が必要です。入場4万棟、1時間～1時間30分。",
       "zh": "该博物馆收藏越南战争的照片和记录。照片强度大，需要做好心理准备。入场费40,000盾，时间1小时至1小时30分钟。"
      },
      "photo": "hcmc-p3"
     },
     {
      "phase": "lunch",
      "time": "12:50",
      "name": {
       "ko": "콤땀 점심",
       "en": "Com tam lunch",
       "ja": "コムタムランチ",
       "zh": "碎米饭午餐"
      },
      "q": "Com tam Ho Chi Minh City",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "깨진 쌀밥에 구운 돼지고기·계란찜·피클을 올린 남부의 점심. 5만~7만 동. 점심 뒤에는 실내에서 30분 쉬는 것이 좋습니다.",
       "en": "Broken rice with grilled pork, steamed egg and pickles — the southern lunch, 50,000–70,000 dong. Rest indoors for half an hour after.",
       "ja": "割れた米飯に焼いた豚肉・卵蒸し・ピクルスをあげた南部のランチ。 5万～7万ドン。ランチの後は屋内で30分休むことをお勧めします。",
       "zh": "南方午餐，碎米配上烤猪肉、蒸鸡蛋和泡菜。 50,000-70,000 盾。建议午餐后在室内休息30分钟。"
      },
      "photo": "hcmc-p2"
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "카페 한 잔",
       "en": "An afternoon café",
       "ja": "カフェ一杯",
       "zh": "一杯咖啡"
      },
      "q": "specialty coffee District 1 Ho Chi Minh City",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "1군에는 로스터리 카페가 많습니다. 베트남 커피는 진하고, 연유를 넣은 카페 쓰어다·카페 무이(소금커피)가 요즘 인기입니다. 5만~8만 동.",
       "en": "District 1 is full of roasteries. Vietnamese coffee is strong; ca phe sua da and salted coffee (ca phe muoi) are what everyone orders now — 50,000–80,000 dong.",
       "ja": "1群にはロースタリーカフェが多いです。ベトナムコーヒーは濃く、軟乳を入れたカフェスーダ・カフェムイ（塩コーヒー）が最近人気です。 5万～8万ドン。",
       "zh": "第一区有很多烘焙咖啡馆。越南咖啡很浓，最近很流行用炼乳制作的Café Tsuda和Café Mui（盐咖啡）。 50,000 至 80,000 盾。"
      },
      "photo": "hcmc-p4"
     },
     {
      "phase": "afternoon",
      "time": "15:30",
      "name": {
       "ko": "랜드마크 81 전망대",
       "en": "Landmark 81 SkyView",
       "ja": "ランドマーク81展望台",
       "zh": "地标81观景台"
      },
      "q": "Landmark 81 SkyView Ho Chi Minh City",
      "move": {
       "ko": "그랩 20분",
       "en": "Grab 20 min",
       "ja": "グラブ 20分",
       "zh": "抓紧20分钟"
      },
      "desc": {
       "ko": "베트남에서 가장 높은 빌딩(461m)의 79~81층 전망대. 입장 24만 동 안팎이고, 해 질 무렵에 올라가면 강과 도시가 한 번에 보입니다. 예약 없이도 들어갈 수 있습니다.",
       "en": "The observation floors of Vietnam's tallest building (461 m), around 240,000 dong. Go up before sunset and the river and the whole city are in one view. No booking needed.",
       "ja": "ベトナムで最も高いビル（461m）の79～81階展望台。入場24万ドンの内外で、夕暮れ時に登ると川と都市が一度に見えます。予約なしで入ることができます。",
       "zh": "越南最高建筑（461m）79层至81层的观景台。门票大约是24万盾，如果你在日落时上去，你可以同时看到河流和城市。不用预约就可以进去。"
      },
      "photo": "hcmc-cover"
     },
     {
      "phase": "evening",
      "time": "17:30",
      "name": {
       "ko": "사이공강 산책",
       "en": "Saigon River walk",
       "ja": "サイゴン川の散歩",
       "zh": "西贡河滨步道"
      },
      "q": "Bach Dang Wharf Saigon",
      "move": {
       "ko": "그랩 15분",
       "en": "Grab 15 min",
       "ja": "グラブ 15分",
       "zh": "抓紧15分钟"
      },
      "desc": {
       "ko": "박당 부두에서 강을 따라 산책로가 이어집니다. 대형 크루즈가 오가고, 맞은편에 비텍스코 타워가 솟아 있습니다. 저녁 배를 타려면 1시간 코스가 20만~30만 동.",
       "en": "A promenade runs along the river from Bach Dang wharf, with big boats passing and the Bitexco tower across the water. An evening river cruise is an hour and 200,000–300,000 dong.",
       "ja": "一泊桟橋から川沿いの遊歩道が続いています。大型クルーズが行き来し、向かいにビテスコタワーが湧き出ています。夕方の船に乗るには1時間コースが20万～30万ドン。",
       "zh": "从 Bach Dang 码头出发，有一条沿着河流延伸的长廊。大型游轮来来往往，Bitexco 塔耸立在对面。如果想乘坐晚间的船，一小时的行程费用为20万至30万盾。"
      },
      "photo": "hcmc-cover"
     },
     {
      "phase": "evening",
      "time": "18:40",
      "name": {
       "ko": "응우옌후에 보행자거리",
       "en": "Nguyen Hue walking street",
       "ja": "グンヨンフーの歩行者距離",
       "zh": "阮惠步行街"
      },
      "q": "Nguyen Hue Walking Street",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "시청사 앞 광장에서 강까지 이어지는 보행자 거리입니다. 저녁에 조명이 켜지고, 시청사는 프랑스 식민지 시절 건물로 가장 사진이 잘 나오는 자리입니다.",
       "en": "The pedestrian boulevard from the People's Committee building to the river. Lights come on in the evening, and the colonial-era committee building is the photograph everyone takes.",
       "ja": "市庁舎前広場から川まで続く歩行者通りです。夕方に照明が点灯し、市庁舎はフランスの植民地時代の建物で最も写真がよく出てくるスポットです。",
       "zh": "这是一条从市政厅前的广场一直延伸到河边的步行街。晚上灯火通明的市政厅是法国殖民时期的建筑，是最上镜的景点。"
      },
      "photo": "hcmc-cover"
     },
     {
      "phase": "evening",
      "time": "19:40",
      "name": {
       "ko": "부이비엔 거리",
       "en": "Bui Vien street",
       "ja": "ブイビエン通り",
       "zh": "碧文街"
      },
      "q": "Bui Vien Walking Street",
      "move": {
       "ko": "도보 8분",
       "en": "Walk 8 min",
       "ja": "徒歩8分",
       "zh": "步行8分钟"
      },
      "desc": {
       "ko": "배낭여행자 거리로 유명한 골목입니다. 저녁에는 바와 길거리 음식이 가득하고, 소리와 사람이 많습니다. 조용한 저녁을 원하면 한 블록 옆 골목을 고르세요.",
       "en": "The backpacker lane: bars and street food at night, loud and crowded. For a quiet dinner, pick the parallel street one block over.",
       "ja": "バックパック旅行者通りとして有名な路地です。夕方にはバーや通りの食べ物がいっぱいで、音や人が多いです。静かな夜が欲しいなら、1ブロックの横の路地を選んでください。",
       "zh": "这条小巷因背包客而闻名。晚上，这里有很多酒吧和街头小吃，噪音很大，人也很多。如果您想要一个安静的夜晚，请选择一个街区外的小巷。"
      },
      "photo": "hcmc-p4"
     },
     {
      "phase": "return",
      "time": "21:30",
      "name": {
       "ko": "숙소로",
       "en": "Back to the hotel",
       "ja": "宿泊施設へ",
       "zh": "前往住宿"
      },
      "q": "District 1 Ho Chi Minh City",
      "move": {
       "ko": "그랩 10분",
       "en": "Grab 10 min",
       "ja": "グラブ10分",
       "zh": "抓紧10分钟"
      },
      "desc": {
       "ko": "밤에도 그랩이 잘 잡힙니다. 휴대폰을 손에 들고 걷지 말고, 가방은 몸 앞쪽으로 두세요.",
       "en": "Grab works well at night. Keep your phone out of your hand and your bag in front.",
       "ja": "夜もグラブがしっかりと捕まっています。携帯電話を手に持って歩かないで、バッグは体の前に置いてください。",
       "zh": "即使在晚上，抓斗也能很好地工作。走路时不要手里拿着手机，并将包放在身前。"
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
     "zh": "早上"
    },
    "emoji": "🥖",
    "dish": {
     "ko": "반미",
     "en": "Banh mi",
     "ja": "バインミー",
     "zh": "越南法棍"
    },
    "note": {
     "ko": "호치민의 아침은 반미 한 개. 2만~3만 동, 커피까지 5만 동.",
     "en": "A banh mi is the Saigon breakfast — 20,000–30,000 dong, or 50,000 with coffee.",
     "ja": "ホーチミンの朝はバインミー一本。 2万～3万ドン、コーヒーまで5万ドン。",
     "zh": "胡志明市的早餐是越南法棍。 2万到3万盾，连咖啡也要5万盾。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍚",
    "dish": {
     "ko": "콤땀",
     "en": "Com tam",
     "ja": "コムタム",
     "zh": "碎米饭"
    },
    "note": {
     "ko": "깨진 쌀밥과 구운 고기. 5만~7만 동.",
     "en": "Broken rice with grilled pork — 50,000–70,000 dong.",
     "ja": "壊れた米と焼き肉。 5万～7万ドン。",
     "zh": "碎米和烤肉。 50,000-70,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🥤",
    "dish": {
     "ko": "카페 무이 (소금커피)",
     "en": "Salted coffee",
     "ja": "カフェムイ（塩コーヒー）",
     "zh": "Cafe Mui（盐咖啡）"
    },
    "note": {
     "ko": "연유와 소금을 넣은 진한 커피. 5만 동 안팎.",
     "en": "Strong coffee with condensed milk and salt — around 50,000 dong.",
     "ja": "軟乳と塩を入れた濃いコーヒー。 5万ドンの内外。",
     "zh": "浓咖啡加炼乳和盐。 5万盾左右。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🦀",
    "dish": {
     "ko": "반쎄오 · 게 요리",
     "en": "Banh xeo & crab",
     "ja": "バインセオ・カニ料理",
     "zh": "Banh Xeo · 螃蟹菜肴"
    },
    "note": {
     "ko": "바삭한 베트남식 부침개에 채소를 싸 먹습니다. 1인 10만 동 안팎.",
     "en": "Crisp turmeric pancakes wrapped in leaves with herbs — around 100,000 dong a head.",
     "ja": "カリカリのベトナム料理のチケットに野菜を包み込みます。 1人10万ドンの内外。",
     "zh": "吃脆脆的越南煎饼包裹的蔬菜。人均10万盾左右。"
    }
   }
  ],
  "photos": [
   {
    "file": "hcmc-cover",
    "cap": {
     "ko": "밤의 랜드마크81과 사이공강",
     "en": "Landmark 81 and the Saigon River at night",
     "ja": "夜のランドマーク81とサイゴン川",
     "zh": "地标 81 和西贡河在晚上"
    }
   },
   {
    "file": "hcmc-p1",
    "cap": {
     "ko": "노트르담 성당",
     "en": "Notre-Dame Basilica",
     "ja": "ノートルダム大聖堂",
     "zh": "巴黎圣母院"
    }
   },
   {
    "file": "hcmc-p2",
    "cap": {
     "ko": "벤탄시장",
     "en": "Ben Thanh Market",
     "ja": "벤탄시장",
     "zh": "滨城市场"
    }
   },
   {
    "file": "hcmc-p3",
    "cap": {
     "ko": "통일궁",
     "en": "The Reunification Palace",
     "ja": "統一宮",
     "zh": "统一宫"
    }
   },
   {
    "file": "hcmc-p4",
    "cap": {
     "ko": "부이비엔 거리의 밤",
     "en": "Bui Vien at night",
     "ja": "ブイビエン通りの夜",
     "zh": "碧文街的夜景"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "메콩 델타 당일 투어",
     "en": "Mekong Delta day tour",
     "ja": "メコンデルタ日帰りツアー",
     "zh": "湄公河三角洲一日游"
    },
    "q": "Mekong Delta My Tho",
    "desc": {
     "ko": "호치민에서 2시간. 배를 타고 수로와 코코넛 과수원을 지나고, 꿀차와 과일을 맛봅니다. 반나절~하루.",
     "en": "Two hours from the city: boats through waterways and coconut gardens, honey tea and fruit. Half a day to a full one.",
     "ja": "ホーチミンから2時間。船に乗って水路とココナッツ果樹園を通り過ぎ、蜂蜜茶や果物を味わう。半日～一日。",
     "zh": "距离胡志明市2小时车程。乘船穿过水道和椰林，品尝蜂蜜茶和水果。半天到一天。"
    }
   },
   {
    "name": {
     "ko": "꾸찌 지하터널",
     "en": "Cu Chi tunnels",
     "ja": "クチ地下トンネル",
     "zh": "古芝地下隧道"
    },
    "q": "Cu Chi tunnels",
    "desc": {
     "ko": "베트남 전쟁 때 판 지하 터널. 호치민에서 1시간 30분, 반나절 투어로 다녀옵니다.",
     "en": "The tunnel network dug during the war — ninety minutes away, done as a half-day tour.",
     "ja": "ベトナム戦争時の板地下トンネル。ホーチミンから1時間30分、半日ツアーで行きます。",
     "zh": "越南战争期间挖掘的地下隧道。半日游从胡志明市出发需要1小时30分钟。"
    }
   },
   {
    "name": {
     "ko": "카페 아파트",
     "en": "The Cafe Apartments",
     "ja": "カフェアパートメント",
     "zh": "咖啡厅公寓"
    },
    "q": "Cafe Apartment Ho Chi Minh City",
    "desc": {
     "ko": "응우옌후에 거리의 옛 아파트가 카페·가게로 바뀐 건물. 층마다 다른 가게가 있어 오르내리는 재미가 있습니다.",
     "en": "An old apartment block on Nguyen Hue turned into cafés and shops, one per floor — worth climbing.",
     "ja": "ングウエンフエ通りの旧アパートメントがカフェ・店に変わった建物。フロアごとに異なるお店があり、上り下りが楽しいです。",
     "zh": "阮惠街 (Nguyen Hue Street) 上的一栋前公寓楼现已改建为咖啡馆和商店。每层都有不同的商店，上下都很有趣。"
    }
   }
  ],
  "tip": {
   "ko": "오토바이 도로는 일정한 속도로 건너세요. 4~11월 우기에는 오후 4시 전후 소나기가 30분씩 쏟아집니다. 박물관은 월요일 휴관인 곳이 많습니다.",
   "en": "Cross the motorbike traffic at a steady pace. In the wet months (Apr–Nov) a downpour hits around four and lasts half an hour. Many museums close on Mondays.",
   "ja": "オートバイの道路は一定の速度でスキップします。 4～11月の雨期には午後4時前後のシャワーが30分ずつ注がれます。博物館は月曜日の休館である場所がたくさんあります。",
   "zh": "以恒定速度穿过摩托车道路。 4月至11月的雨季，下午4点左右阵雨持续30分钟。许多博物馆周一闭馆。"
  }
 },
 {
  "id": "nhatrang",
  "emoji": "🌊",
  "region": "central",
  "tint": "#3F8FA6",
  "name": {
   "ko": "나트랑",
   "en": "Nha Trang",
   "ja": "ニャチャン",
   "zh": "芽庄"
  },
  "sub": {
   "ko": "나트랑 · 혼째 · 담시장",
   "en": "Nha Trang, Hon Tre & Dam Market",
   "ja": "ニャチャン・ホンセ・ダム市場",
   "zh": "芽庄·Hon Tre·大坝市场"
  },
  "tag": {
   "ko": "새벽 바다, 낮에는 섬, 밤에는 해산물",
   "en": "Dawn swim, islands by day, seafood at night",
   "ja": "夜明けの海、日中は島、夜はシーフード",
   "zh": "黎明时分大海，白天岛屿，晚上海鲜"
  },
  "intro": {
   "ko": "나트랑은 아침 6시에 이미 수영하는 사람들로 가득한 도시입니다. 6km 백사장이 시내 앞에 펼쳐져 있고, 배를 타면 20분 안에 섬이 나옵니다. 오전에는 시장과 참 탑을 보고, 오후에는 케이블카로 섬에 건너가고, 저녁에는 야시장에서 해산물을 굽는 하루가 나트랑의 기본값입니다.",
   "en": "By six in the morning Nha Trang is already full of swimmers. Six kilometres of sand run along the city, and a boat puts you on an island in twenty minutes. Market and Cham towers in the morning, the cable car to the islands in the afternoon, grilled seafood at the night market: that is the Nha Trang day.",
   "ja": "ニャチャンは朝6時にすでに泳いでいる人でいっぱいの街です。 6kmの白い砂浜が市内前に広がっており、船に乗ると20分で島が出ます。午前には市場と真の塔を見て、午後にはケーブルカーで島に渡り、夕方には夜市場でシーフードを焼く日がニャチャンのデフォルトです。",
   "zh": "芽庄是一座早上 6 点就挤满了游泳者的城市。 6公里长的白色沙滩在城前延伸，如果乘船20分钟即可到达岛屿。早上逛市场和占婆塔，下午坐缆车过岛，晚上去夜市烤海鲜，是芽庄默认的一天。"
  },
  "transport": {
   "ko": "도보 + 그랩 + 케이블카",
   "en": "Walk + Grab + cable car",
   "ja": "徒歩+グラブ+ケーブルカー",
   "zh": "步行+搭车+缆车"
  },
  "duration": {
   "ko": "약 12시간",
   "en": "About 12 hours",
   "ja": "約12時間",
   "zh": "约12小时"
  },
  "seasons": [
   {
    "ko": "1~8월 건기",
    "en": "Dry: Jan–Aug",
    "ja": "1～8月の乾季",
    "zh": "一月至八月为旱季"
   },
   {
    "ko": "9~12월 우기",
    "en": "Rain: Sep–Dec",
    "ja": "9～12月雨期",
    "zh": "9月至12月雨季"
   },
   {
    "ko": "새벽 수영",
    "en": "Dawn swims",
    "ja": "夜明けの水泳",
    "zh": "黎明游泳"
   }
  ],
  "hub": {
   "ko": "깜란 국제공항 (CXR)",
   "en": "Cam Ranh International Airport (CXR)",
   "ja": "カムラン国際空港（CXR）",
   "zh": "金兰国际机场（CXR）",
   "q": "Cam Ranh International Airport",
   "note": {
    "ko": "공항에서 시내까지 35~45분, 그랩 30만~40만 동입니다. 공항버스도 시내 호텔 앞까지 다닙니다. 시내는 해변을 따라 길게 늘어서 있어 걸어서 다닐 수 있고, 혼째 섬은 케이블카나 배로 갑니다.",
    "en": "Thirty-five to forty-five minutes into town, 300,000–400,000 dong on Grab; airport buses also stop at the hotels. The city runs along the beach and is walkable; Hon Tre is reached by cable car or boat.",
    "ja": "空港から市内まで35～45分、グラブ30万～40万ドンです。空港バスも市内ホテルの正面まで行きます。市内はビーチ沿いに長く並んでおり、歩いて歩くことができ、本島はケーブルカーや船で行きます。",
    "zh": "从机场到市区需要35-45分钟，Grab费用为300,000-400,000盾。机场巴士也停在城市酒店门前。该镇位于一条长长的海滩沿岸，因此您可以步行，并且可以乘坐缆车或乘船到达Hon Tra岛。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "새벽 바다에서 야시장 해산물까지",
     "en": "Dawn swim to night-market seafood",
     "ja": "夜明けの海から夜市のシーフードまで",
     "zh": "从黎明的大海到夜市的海鲜"
    },
    "meta": {
     "ko": "9곳 · 약 14시간 · 케이블카 1회",
     "en": "9 stops · about 14 hours · one cable-car ride",
     "ja": "9か所・約14時間・ケーブルカー1回",
     "zh": "9 个地点，约 14 小时，乘坐 1 次缆车"
    },
    "steps": [
     {
      "phase": "start",
      "time": "06:00",
      "name": {
       "ko": "나트랑 해변 일출",
       "en": "Sunrise on Nha Trang Beach",
       "ja": "ニャチャンビーチ日の出",
       "zh": "芽庄海滩日出"
      },
      "q": "Nha Trang Beach",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "해가 뜨기 전부터 현지 사람들이 수영하고 배드민턴을 칩니다. 수영복은 숙소에서 입고 나오세요. 해변 산책로에는 야자수 그늘이 이어집니다.",
       "en": "Before sunrise locals are already swimming and playing badminton. Wear your swimwear from the hotel; the promenade is shaded by palms.",
       "ja": "日の出前から地元の人々が泳ぎ、バドミントンを打ちます。水着は宿泊施設で着てください。ビーチの遊歩道にはヤシの木陰が続きます。",
       "zh": "当地人在太阳升起之前游泳和打羽毛球。请在住宿处穿着泳衣。海滩长廊被棕榈树遮荫。"
      },
      "photo": "nhatrang-cover"
     },
     {
      "phase": "morning",
      "time": "07:30",
      "name": {
       "ko": "담시장 아침",
       "en": "Dam Market breakfast",
       "ja": "胆市場の朝",
       "zh": "早上在水坝市场"
      },
      "q": "Dam Market Nha Trang",
      "move": {
       "ko": "도보 12분",
       "en": "Walk 12 min",
       "ja": "徒歩12分",
       "zh": "步行12分钟"
      },
      "desc": {
       "ko": "나트랑의 재래시장입니다. 안쪽 식당에서 쌀국수나 반미로 아침을 먹고, 건어물과 커피를 구경하세요. 시장 건물은 원형이라 한 바퀴 돌면 다 봅니다.",
       "en": "The city's main market. Breakfast on pho or banh mi at the stalls inside, then wander the dried fish and coffee. The building is round — one lap covers it.",
       "ja": "ニャチャンの在来市場です。内側のダイニングルームで米麺や半米で朝を食べ、干物やコーヒーを眺めましょう。市場の建物は円形だと一輪回すと全部見る。",
       "zh": "这是芽庄的一个传统市场。您可以在内部餐厅享用越南河粉或越南三明治作为早餐，然后享用干鱼和咖啡。市场建筑是圆形的，一转身就可以看到一切。"
      },
      "photo": "nhatrang-p3"
     },
     {
      "phase": "morning",
      "time": "09:00",
      "name": {
       "ko": "포나가르 참 탑",
       "en": "Po Nagar Cham Towers",
       "ja": "ポナガルチャームタワー",
       "zh": "Ponagar Cham 上衣"
      },
      "q": "Po Nagar Cham Towers",
      "move": {
       "ko": "도보 15분",
       "en": "Walk 15 min",
       "ja": "徒歩15分",
       "zh": "步行15分钟"
      },
      "desc": {
       "ko": "7~12세기에 세운 참파 왕국의 탑이 언덕 위에 남아 있습니다. 붉은 벽돌과 계단식 지붕, 안쪽의 석상. 입장 3만 동. 오전 빛이 벽돌 색을 가장 잘 살립니다.",
       "en": "Towers of the Champa kingdom from the seventh to twelfth centuries, up on a hill: red brick, stepped roofs, stone figures inside. Entry 30,000 dong — morning light suits the brick.",
       "ja": "7～12世紀に建てられたチャンパ王国の塔が丘の上に残っています。赤レンガとカスケード屋根、内側のガーゴイル。入場3万ドン。午前の光がレンガ色を最もよく生かします。",
       "zh": "山上还保留着一座建于 7 世纪至 12 世纪的占巴王国塔楼。红砖砌成，屋顶呈梯田状，里面还有石像。入场费30,000盾。晨光最能衬托出砖的颜色。"
      },
      "photo": "nhatrang-p1"
     },
     {
      "phase": "morning",
      "time": "10:30",
      "name": {
       "ko": "나트랑 대성당",
       "en": "Nha Trang Cathedral",
       "ja": "ニャチャン大聖堂",
       "zh": "芽庄大教堂"
      },
      "q": "Nha Trang Cathedral",
      "move": {
       "ko": "그랩 8분",
       "en": "Grab 8 min",
       "ja": "グラブ8分",
       "zh": "抓紧8分钟"
      },
      "desc": {
       "ko": "언덕 위 석조 성당입니다. 1886년 프랑스가 지었고, 계단을 올라가면 시내와 바다가 내려다보입니다. 미사 시간에는 조용히 관람하세요.",
       "en": "A stone church on a hill, built by the French in 1886. Climb the steps and the city and the sea lie below. Keep quiet during Mass.",
       "ja": "丘の上の石造りの大聖堂。 1886年にフランスが建てられ、階段を上ると市内と海が見渡せます。ミサ時間には静かに観覧してください。",
       "zh": "这是一座建在山上的石头大教堂。它于1886年建于法国，登上楼梯可以俯瞰城市和大海。弥撒期间请安静观看。"
      },
      "photo": "nhatrang-p2"
     },
     {
      "phase": "lunch",
      "time": "11:45",
      "name": {
       "ko": "해산물 점심",
       "en": "Seafood lunch",
       "ja": "シーフードランチ",
       "zh": "海鲜午餐"
      },
      "q": "Nha Trang seafood restaurant",
      "move": {
       "ko": "도보 15분",
       "en": "Walk 15 min",
       "ja": "徒歩15分",
       "zh": "步行15分钟"
      },
      "desc": {
       "ko": "나트랑은 조개구이와 게로 유명합니다. 해변 뒤편 식당가에서 무게로 주문하고, 값을 먼저 확인하세요. 1인 20만~35만 동.",
       "en": "Nha Trang is known for grilled shellfish and crab. Order by weight at the places behind the beach and confirm the price — 200,000–350,000 dong a head.",
       "ja": "ニャチャンは貝焼きとカニで有名です。ビーチの裏側のレストランで重量で注文し、値を最初に確認してください。 1人20万～35万ドン。",
       "zh": "芽庄以烤蛤蜊和螃蟹而闻名。在海滩后面的餐厅按重量点餐，并先检查价格。每人200,000-350,000盾。"
      },
      "photo": "nhatrang-p3"
     },
     {
      "phase": "afternoon",
      "time": "13:00",
      "name": {
       "ko": "혼째 케이블카 · 빈펄랜드",
       "en": "Hon Tre cable car & Vinpearl",
       "ja": "本線ケーブルカー・ビンパーランド",
       "zh": "本野缆车·珍珠乐园"
      },
      "q": "Vinpearl cable car Nha Trang",
      "move": {
       "ko": "그랩 20분",
       "en": "Grab 20 min",
       "ja": "グラブ 20分",
       "zh": "抓紧20分钟"
      },
      "desc": {
       "ko": "3,320m 케이블카로 바다를 건너 혼째 섬에 닿습니다. 섬에는 워터파크·아쿠아리움·놀이공원이 있는 빈펄랜드가 있고, 케이블카 왕복과 입장이 묶인 표가 있습니다. 오후 내내 쓸 계획이라면 13시 전에 출발하세요.",
       "en": "A 3,320-metre cable car crosses the water to Hon Tre, where Vinpearl's water park, aquarium and rides sit. Combined cable-car-and-entry tickets are sold. If you want the whole afternoon there, leave before one.",
       "ja": "3,320mケーブルカーで海を渡り、ひとり目の島に届きます。島にはウォーターパーク・アクアリウム・遊園地があるビンパーランドがあり、ケーブルカー往復と入場が結ばれた切符があります。午後を通して使う予定の場合は、13時前に出発してください。",
       "zh": "乘坐3,320m缆车过海到达Hon Tra岛。岛上有Vinpearl Land，里面有水上乐园、水族馆、游乐园，门票包含往返缆车和门票。如果您打算度过整个下午，请在 13:00 之前离开。"
      },
      "photo": "nhatrang-p2"
     },
     {
      "phase": "evening",
      "time": "17:00",
      "name": {
       "ko": "머드 온천 · 스파",
       "en": "Mud bath & spa",
       "ja": "マッド温泉・スパ",
       "zh": "泥浆温泉/水疗中心"
      },
      "q": "Nha Trang mud bath",
      "move": {
       "ko": "그랩 20분",
       "en": "Grab 20 min",
       "ja": "グラブ 20分",
       "zh": "抓紧20分钟"
      },
      "desc": {
       "ko": "나트랑의 머드 온천은 관광객과 현지인 모두에게 인기입니다. 1인 30만~50만 동, 수건과 수영복 대여가 포함된 곳이 많습니다. 하루의 피로를 여기서 풀고 저녁으로 넘어가세요.",
       "en": "The mud baths suit locals and visitors alike: 300,000–500,000 dong a head, often with towel and swimwear rental. Wash the day off here before dinner.",
       "ja": "ニャチャンのマッド温泉は観光客や地元の人に人気です。 1人30万～50万ドン、タオルと水着レンタルが含まれているところが多いです。一日の疲れをここで解いて夕方に進んでください。",
       "zh": "芽庄的泥浴深受游客和当地人的欢迎。许多地方的费用为每人 300,000 至 500,000 越南盾，包括毛巾和泳衣租赁。在这里缓解一天的疲劳，继续享用晚餐。"
      },
      "photo": "nhatrang-cover"
     },
     {
      "phase": "evening",
      "time": "19:00",
      "name": {
       "ko": "야시장과 해산물 저녁",
       "en": "Night market dinner",
       "ja": "ナイトマーケットとシーフードディナー",
       "zh": "夜市和海鲜大餐"
      },
      "q": "Nha Trang night market",
      "move": {
       "ko": "그랩 15분",
       "en": "Grab 15 min",
       "ja": "グラブ 15分",
       "zh": "抓紧15分钟"
      },
      "desc": {
       "ko": "해변 근처 야시장에서 오징어·새우·조개를 골라 구워 먹습니다. 옥수수 구이와 코코넛 아이스크림도 꼭 드세요. 좌판 가격은 흥정이 됩니다.",
       "en": "Pick squid, prawns and clams at the night market near the beach and have them grilled. Grilled corn and coconut ice cream are the dessert. Stall prices are negotiable.",
       "ja": "ビーチ近くのナイトマーケットでイカ・エビ・貝を選んで焼いて食べます。トウモロコシの焼きやココナッツアイスクリームもぜひお召し上がりください。座板価格は興政になります。",
       "zh": "在海滩附近的夜市选择并烧烤鱿鱼、虾和蛤蜊。一定要尝尝烤玉米和椰子冰淇淋。摊位价格可以商量。"
      },
      "photo": "nhatrang-p3"
     },
     {
      "phase": "return",
      "time": "21:00",
      "name": {
       "ko": "숙소로",
       "en": "Back to the hotel",
       "ja": "宿泊施設へ",
       "zh": "前往住宿"
      },
      "q": "Nha Trang Beach",
      "move": {
       "ko": "도보 15분",
       "en": "Walk 15 min",
       "ja": "徒歩15分",
       "zh": "步行15分钟"
      },
      "desc": {
       "ko": "해변 산책로는 밤 11시까지 사람이 다닙니다. 파도 소리를 들으며 한 바퀴 돌고 들어가세요.",
       "en": "The promenade stays busy until eleven. Walk one lap with the waves and turn in.",
       "ja": "ビーチの遊歩道は夜11時まで人が通っています。波の音を聞きながら、一周して回ってください。",
       "zh": "直到晚上 11 点，海滨长廊仍然人头攒动。一边聆听海浪的声音，一边旋转。"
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
     "zh": "早上"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "쌀국수 · 반미",
     "en": "Pho & banh mi",
     "ja": "米麺・バインミー",
     "zh": "米粉·越南法棍"
    },
    "note": {
     "ko": "시장 안 식당에서 3만~5만 동. 아침 일찍 문을 엽니다.",
     "en": "Thirty to fifty thousand dong at the market stalls, open early.",
     "ja": "市場内食堂で3万～5万ドン。朝早くドアを開きます。",
     "zh": "市场里的餐馆30,000-50,000盾。早上很早就开门了。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🦀",
    "dish": {
     "ko": "조개구이 · 게",
     "en": "Grilled shellfish & crab",
     "ja": "貝焼き・カニ",
     "zh": "烤蛤蜊和螃蟹"
    },
    "note": {
     "ko": "무게로 주문하고 값을 확인하세요. 1인 20만~35만 동.",
     "en": "Ordered by weight — check the price. 200,000–350,000 dong a head.",
     "ja": "重量で注文して値を確認してください。 1人20万～35万ドン。",
     "zh": "按重量订购并检查价值。每人200,000-350,000盾。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🌽",
    "dish": {
     "ko": "옥수수 구이 · 코코넛 아이스크림",
     "en": "Grilled corn & coconut ice cream",
     "ja": "トウモロコシの焼き・ココナッツアイスクリーム",
     "zh": "烤玉米·椰子冰淇淋"
    },
    "note": {
     "ko": "해변 야시장에서 1만~3만 동.",
     "en": "Ten to thirty thousand dong at the beach night market.",
     "ja": "ビーチナイトマーケットから1万～3万ドン。",
     "zh": "海滩夜市10,000-30,000盾。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🦑",
    "dish": {
     "ko": "오징어 구이 · 해산물",
     "en": "Grilled squid & seafood",
     "ja": "イカ焼き・シーフード",
     "zh": "烤鱿鱼·海鲜"
    },
    "note": {
     "ko": "야시장에서 골라 구워 먹습니다. 1인 15만~25만 동.",
     "en": "Choose and grill at the night market — 150,000–250,000 dong a head.",
     "ja": "ナイトマーケットから選んで焼いて食べます。 1人15万～25万ドン。",
     "zh": "到夜市捡起来烤着吃。每人150,000-250,000盾。"
    }
   }
  ],
  "photos": [
   {
    "file": "nhatrang-cover",
    "cap": {
     "ko": "나트랑 해변의 아침",
     "en": "Morning on Nha Trang Beach",
     "ja": "ニャチャンビーチの朝",
     "zh": "芽庄海滩的早晨"
    }
   },
   {
    "file": "nhatrang-p1",
    "cap": {
     "ko": "포나가르 참 탑",
     "en": "The Po Nagar Cham Towers",
     "ja": "ポナガルチャームタワー",
     "zh": "Ponagar Cham 上衣"
    }
   },
   {
    "file": "nhatrang-p2",
    "cap": {
     "ko": "혼째로 가는 케이블카",
     "en": "The cable car to Hon Tre",
     "ja": "ひとりで行くケーブルカー",
     "zh": "前往 Honche 的缆车"
    }
   },
   {
    "file": "nhatrang-p3",
    "cap": {
     "ko": "나트랑 만의 해안선",
     "en": "The Nha Trang coastline",
     "ja": "ニャチャン湾の海岸線",
     "zh": "芽庄湾海岸线"
    }
   },
   {
    "file": "nhatrang-p4",
    "cap": {
     "ko": "혼문 섬의 바다",
     "en": "The water at Hon Mun",
     "ja": "ホンムン島の海",
     "zh": "本门岛的海"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "혼문 스노클링",
     "en": "Hon Mun snorkelling",
     "ja": "混乱シュノーケリング",
     "zh": "本门浮潜"
    },
    "q": "Hon Mun snorkelling Nha Trang",
    "desc": {
     "ko": "나트랑 앞바다의 섬에서 스노클링·다이빙. 배 투어가 반나절 30만~50만 동.",
     "en": "Snorkelling and diving off the islands in front of the city — half-day boat tours, 300,000–500,000 dong.",
     "ja": "ニャチャンの沖合の島でシュノーケリング・ダイビング。船ツアーが半日30万～50万ドン。",
     "zh": "在芽庄海岸附近的岛屿上浮潜和潜水。半日游船费用为30万至50万盾。"
    }
   },
   {
    "name": {
     "ko": "바호 폭포",
     "en": "Ba Ho waterfalls",
     "ja": "バホ滝",
     "zh": "巴霍瀑布"
    },
    "q": "Ba Ho Waterfall Nha Trang",
    "desc": {
     "ko": "시내에서 45분. 계곡을 따라 세 개의 폭포를 오르는 곳으로, 반나절이면 다녀옵니다.",
     "en": "Forty-five minutes out: three waterfalls up a stream, done in half a day.",
     "ja": "市内から45分。渓谷に沿って3つの滝を登る場所で、半日であれば行きます。",
     "zh": "距离市中心 45 分钟。是一个可以沿着山谷攀登三个瀑布的地方，半天就可以到达。"
    }
   },
   {
    "name": {
     "ko": "양떼 목장",
     "en": "Ninh Thuan sheep fields",
     "ja": "羊群牧場",
     "zh": "绵羊牧场"
    },
    "q": "Ninh Thuan sheep field",
    "desc": {
     "ko": "나트랑에서 남쪽으로 1시간. 초원의 양떼와 바다가 만나는 풍경으로 사진이 잘 나옵니다.",
     "en": "An hour south, where sheep graze between dry fields and the sea — a good camera hour.",
     "ja": "ニャチャンから南へ1時間。草原の群れと海が出会う風景で、写真がよく出てきます。",
     "zh": "距芽庄以南 1 小时车程。草地上的羊群与大海相遇的景色非常适合拍照。"
    }
   }
  ],
  "tip": {
   "ko": "우기(9~12월)에는 오후 파도가 높아 섬 투어가 취소되기도 합니다. 케이블카·빈펄랜드 표는 전날 저녁에 미리 사 두면 줄을 덜 섭니다.",
   "en": "In the rainy months (Sep–Dec) afternoon swell can cancel island tours. Buy cable-car and Vinpearl tickets the evening before and skip a queue.",
   "ja": "雨期（9～12月）には午後の波が高く島ツアーがキャンセルされることもあります。ケーブルカー・ビンパーランド票は前日の夕方にあらかじめ買っておけば行が少なくなります。",
   "zh": "雨季（9 月至 12 月），海岛游可能会因午后海浪较大而取消。如果您在前一天晚上提前购买缆车和珍珠岛门票，就可以避免排队等候。"
  }
 },
 {
  "id": "phuquoc",
  "emoji": "🏝️",
  "region": "island",
  "tint": "#2F9C8A",
  "name": {
   "ko": "푸꾸옥",
   "en": "Phu Quoc",
   "ja": "フーコック",
   "zh": "富国岛"
  },
  "sub": {
   "ko": "푸꾸옥 · 혼톰 · 사오비치",
   "en": "Phu Quoc, Hon Thom & Sao Beach",
   "ja": "フーコック・ホントム・サオビーチ",
   "zh": "富国岛 · Hon Thom · Sao 海滩"
  },
  "tag": {
   "ko": "케이블카로 건너는 섬, 저녁은 야시장에서",
   "en": "Cable car to the islands, seafood at the market",
   "ja": "ケーブルカーに渡る島、夜は夜市場で",
   "zh": "缆车过岛，夜市晚餐"
  },
  "intro": {
   "ko": "푸꾸옥은 베트남 남서쪽 끝의 섬입니다. 섬 절반이 국립공원이고, 해변은 사오·켐·롱 세 곳이 대표적입니다. 낮에는 케이블카로 혼톰 섬에 건너가 물놀이를 하고, 해 질 무렵 선셋타운으로 돌아와 야시장에서 해산물을 굽는 흐름이 가장 자연스럽습니다. 섬 안 이동은 그랩이 기본이고, 리조트가 멀면 하루 차를 부르는 편이 낫습니다.",
   "en": "Phu Quoc is the island at Vietnam's southwestern tip: half of it national park, with Sao, Kem and Long beaches the three you hear about. Cross by cable car to Hon Thom by day, come back to Sunset Town for the evening, and grill seafood at the night market — that is the shape of the day. Grab works on the island; if your resort is far out, hire a car for the day.",
   "ja": "フーコックはベトナム南西端の島です。島の半分が国立公園で、ビーチはサオ・ケム・ロングの3つが代表的です。日中はケーブルカーでホントム島に渡って水遊びをして、夕暮れ時にサンセットタウンに戻り、夜市場でシーフードを焼く流れが最も自然です。島内の移動はグラブが基本であり、リゾートが遠い場合は一日車を呼ぶほうが良いです。",
   "zh": "富国岛是越南西南端的一个岛屿。岛的一半是国家公园，三个具有代表性的海滩是 Sao、Kem 和 Long。最自然的方式就是白天坐缆车到Hon Thom岛玩水，日落时分返回日落小镇在夜市烧烤海鲜。 Grab是环岛出行的基本方式，如果度假村距离较远，最好叫一天的车。"
  },
  "transport": {
   "ko": "그랩 + 케이블카",
   "en": "Grab + cable car",
   "ja": "グラブ+ケーブルカー",
   "zh": "出租车 + 缆车"
  },
  "duration": {
   "ko": "약 12시간",
   "en": "About 12 hours",
   "ja": "約12時間",
   "zh": "约12小时"
  },
  "seasons": [
   {
    "ko": "11~4월 건기",
    "en": "Dry: Nov–Apr",
    "ja": "11～4月乾期",
    "zh": "十一月至四月为旱季"
   },
   {
    "ko": "5~10월 우기",
    "en": "Rain: May–Oct",
    "ja": "5～10月雨期",
    "zh": "5月-10月雨季"
   },
   {
    "ko": "해 질 무렵",
    "en": "Sunset hours",
    "ja": "夕暮れ時",
    "zh": "日落时"
   }
  ],
  "hub": {
   "ko": "푸꾸옥 국제공항 (PQC)",
   "en": "Phu Quoc International Airport (PQC)",
   "ja": "フーコック国際空港（PQC）",
   "zh": "富国国际机场（PQC）",
   "q": "Phu Quoc International Airport",
   "note": {
    "ko": "공항에서 롱비치까지 15분, 남쪽 선셋타운까지 40분입니다. 그랩이 잘 잡히고, 리조트 셔틀도 있습니다. 섬 남쪽(혼톰 케이블카·선셋타운)과 북쪽(사오비치)이 서로 멀어 하루에 둘 다 넣으면 이동이 깁니다.",
    "en": "Fifteen minutes to Long Beach, forty to Sunset Town in the south. Grab is easy and resorts run shuttles. The south (Hon Thom cable car, Sunset Town) and the north (Sao Beach) are far apart — fitting both into one day means a lot of driving.",
    "ja": "空港からロングビーチまで15分、南サンセットタウンまで40分です。グラブがよく取れ、リゾートシャトルもあります。島の南（ホントムケーブルカー・サンセットタウン）と北（サオビーチ）が互いに離れて一日に両方入れると移動が長くなります。",
    "zh": "从机场前往长滩只需 15 分钟，向南前往日落镇只需 40 分钟。 Grab很好，还有度假村班车。岛的南边（Hon Thom缆车、日落小镇）和北边（Sao海滩）距离较远，所以如果您把它们都放在一天内，行程会很长。"
   }
  },
  "courses": [
   {
    "title": {
     "ko": "롱비치 아침, 혼톰 바다, 야시장 저녁",
     "en": "Long Beach morning, Hon Thom sea, market night",
     "ja": "ロングビーチ朝、ホントム海、ナイトマーケットディナー",
     "zh": "长滩早上，汉汤姆海滩，夜市晚上"
    },
    "meta": {
     "ko": "8곳 · 약 12시간 · 케이블카 1회",
     "en": "8 stops · about 12 hours · one cable-car ride",
     "ja": "8か所・約12時間・ケーブルカー1回",
     "zh": "8 个地点，约 12 小时，乘坐 1 次缆车"
    },
    "steps": [
     {
      "phase": "start",
      "time": "08:30",
      "name": {
       "ko": "롱비치 산책",
       "en": "Long Beach",
       "ja": "ロングビーチの散歩",
       "zh": "长滩步行街"
      },
      "q": "Long Beach Phu Quoc",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "공항에서 가장 가까운 긴 해변입니다. 아침에는 파도가 잔하고 사람이 적습니다. 해변 카페에서 과일과 커피로 아침을 먹고 시작하세요.",
       "en": "The long beach closest to the airport: calm water, few people in the morning. Breakfast on fruit and coffee at a beach café.",
       "ja": "空港に最も近い長いビーチです。朝は波が残り、人が少ない。ビーチカフェでフルーツとコーヒーで朝食を食べ始めましょう。",
       "zh": "这是距离机场最近的长海滩。早晨，海浪平静，人烟稀少。您可以在海滩咖啡馆享用包含水果和咖啡的早餐。"
      },
      "photo": "phuquoc-cover"
     },
     {
      "phase": "morning",
      "time": "09:40",
      "name": {
       "ko": "사오비치",
       "en": "Sao Beach",
       "ja": "サオビーチ",
       "zh": "绍海滩"
      },
      "q": "Sao Beach Phu Quoc",
      "move": {
       "ko": "그랩 30분",
       "en": "Grab 30 min",
       "ja": "グラブ30分",
       "zh": "抓紧30分钟"
      },
      "desc": {
       "ko": "푸꾸옥에서 가장 하얀 모래로 알려진 해변입니다. 오전에는 그늘이 되는 야자수가 많고, 수영하기 좋습니다. 해변 입구에 주차비와 선베드 요금이 따로 있습니다.",
       "en": "The whitest sand on the island. Mornings have shade under the palms and good swimming. Parking and sunbeds are charged separately at the entrance.",
       "ja": "フーコックで最も白い砂として知られるビーチです。午前には日陰になるヤシの木が多く、泳ぐのもいいです。ビーチエントランスには駐車料金とサンベッド料金が別途あります。",
       "zh": "这个海滩以拥有富国岛最白的沙子而闻名。早上有很多棕榈树遮荫，很适合游泳。海滩入口处有单独的停车场和日光浴床费用。"
      },
      "photo": "phuquoc-p3"
     },
     {
      "phase": "morning",
      "time": "11:30",
      "name": {
       "ko": "진주 농장 · 후추 농장",
       "en": "Pearl & pepper farms",
       "ja": "パールファーム・コショウファーム",
       "zh": "珍珠园·胡椒园"
      },
      "q": "Phu Quoc pearl farm",
      "move": {
       "ko": "그랩 20분",
       "en": "Grab 20 min",
       "ja": "グラブ 20分",
       "zh": "抓紧20分钟"
      },
      "desc": {
       "ko": "푸꾸옥은 진주 양식과 후추로 유명합니다. 농장에 들러 재배 과정을 보고 살 수 있습니다. 가격은 흥정이 되고, 진주는 집에서 빛을 봐야 진가를 알 수 있으니 신중하세요.",
       "en": "The island is known for cultured pearls and pepper. Farms let you see the process and buy. Prices are negotiable — and remember pearls only show their real colour in daylight, so buy carefully.",
       "ja": "フーコックは真珠の様式とコショウで有名です。農場に立ち寄って栽培過程を見て生きることができます。価格は興政になり、真珠は家で光を見なければ真価がわかるので注意してください。",
       "zh": "富国岛以珍珠养殖和胡椒而闻名。您可以顺便参观农场，看看种植过程，然后买点东西。价格可以议价，珍珠只有在家里看到才能欣赏，所以要小心。"
      },
      "photo": "phuquoc-p2"
     },
     {
      "phase": "lunch",
      "time": "12:40",
      "name": {
       "ko": "해산물 점심",
       "en": "Seafood lunch",
       "ja": "シーフードランチ",
       "zh": "海鲜午餐"
      },
      "q": "Phu Quoc seafood restaurant",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "섬 해산물은 게·새우·조개가 중심입니다. 무게로 주문하고 값을 먼저 확인하세요. 1인 20만~30만 동.",
       "en": "Island seafood means crab, prawns and shellfish, sold by weight — confirm the price first. 200,000–300,000 dong a head.",
       "ja": "島のシーフードはカニ・エビ・貝が中心です。重量で注文し、値を最初に確認してください。 1人20万～30万ドン。",
       "zh": "岛上海鲜主要有螃蟹、虾、蛤等。按重量订购并先检查价值。每人20万-30万盾。"
      },
      "photo": "phuquoc-p2"
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "혼톰 케이블카",
       "en": "Hon Thom cable car",
       "ja": "ホントムケーブルカー",
       "zh": "汉汤姆缆车"
      },
      "q": "Hon Thom cable car Phu Quoc",
      "move": {
       "ko": "그랩 25분",
       "en": "Grab 25 min",
       "ja": "グラブ 25分",
       "zh": "抓紧25分钟"
      },
      "desc": {
       "ko": "약 7.9km로 세계에서 가장 긴 케이블카 중 하나입니다. 바다 위로 15분, 섬에 닿으면 워터파크와 해변이 있습니다. 왕복 65만 동 안팎이고, 오후 5시 전에 돌아오는 편이 좋습니다.",
       "en": "At about 7.9 km, one of the longest cable cars in the world: fifteen minutes over open water to an island with a water park and beaches. Around 650,000 dong return — come back before five.",
       "ja": "約7.9kmで、世界最長のケーブルカーの一つです。海上で15分、島に触れるとウォーターパークとビーチがあります。往復65万ドンの内外で、午後5時前に帰る方が良いです。",
       "zh": "它全长约 7.9 公里，是世界上最长的缆车之一。距海面 15 分钟路程，当您到达岛上时，您会发现一个水上公园和一个海滩。往返费用约65万盾，最好下午5点前返回。"
      },
      "photo": "phuquoc-p1"
     },
     {
      "phase": "evening",
      "time": "17:30",
      "name": {
       "ko": "선셋타운",
       "en": "Sunset Town",
       "ja": "サンセットタウン",
       "zh": "日落小镇"
      },
      "q": "Sunset Town Phu Quoc",
      "move": {
       "ko": "케이블카 + 그랩",
       "en": "Cable car + Grab",
       "ja": "ケーブルカー+グラブ",
       "zh": "缆车 + 抓斗"
      },
      "desc": {
       "ko": "혼톰에서 돌아오는 케이블카 끝이 선셋타운입니다. 지중해를 옮겨 놓은 듯한 골목과 계단, 바다를 향한 광장이 있고, 해 질 무렵 조명이 켜집니다. 저녁 9시 전후 불꽃놀이가 있는 날도 있습니다.",
       "en": "The cable car lands at Sunset Town: Mediterranean-style lanes and stairs, a square facing the sea, lights coming on at dusk. Some nights there are fireworks around nine.",
       "ja": "ホントムから帰るケーブルカーの先がサンセットタウンです。地中海を移したような路地や階段、海に面した広場があり、夕暮れ時の照明が点灯します。夕方9時前後に花火大会がある日もあります。",
       "zh": "从Hon Thom返回的缆车终点站是日落镇。这里有仿佛穿越到地中海的小巷和楼梯，还有面朝大海的广场，黄昏时分灯光亮起。有时晚上 9 点左右会有烟花表演。"
      },
      "photo": "phuquoc-p4"
     },
     {
      "phase": "evening",
      "time": "19:00",
      "name": {
       "ko": "딘꺼우 야시장",
       "en": "Dinh Cau night market",
       "ja": "ディンコウナイトマーケット",
       "zh": "亭丘夜市"
      },
      "q": "Dinh Cau Night Market Phu Quoc",
      "move": {
       "ko": "그랩 30분",
       "en": "Grab 30 min",
       "ja": "グラブ30分",
       "zh": "抓紧30分钟"
      },
      "desc": {
       "ko": "푸꾸옥의 야시장은 해산물로 유명합니다. 오징어·가리비·게를 골라 바로 구워 먹고, 진주·후추·생선소스도 살 수 있습니다. 좌판 흥정은 기본입니다.",
       "en": "The island's night market is a seafood market first: pick squid, scallops and crab and have them grilled, and buy pearls, pepper and fish sauce too. Bargaining at the stalls is normal.",
       "ja": "フーコックのナイトマーケットはシーフードで有名です。イカ・ホタテ・カニを選んですぐ焼いて食べ、真珠・コショウ・魚ソースも買えます。座板興政は基本です。",
       "zh": "富国岛的夜市以其海鲜而闻名。可以选择鱿鱼、扇贝、螃蟹来烤着吃，还可以买珍珠、辣椒、鱼露。在摊位上讨价还价是基本的。"
      },
      "photo": "phuquoc-p2"
     },
     {
      "phase": "return",
      "time": "21:00",
      "name": {
       "ko": "숙소로",
       "en": "Back to the resort",
       "ja": "宿泊施設へ",
       "zh": "前往住宿"
      },
      "q": "Long Beach Phu Quoc",
      "move": {
       "ko": "그랩 20분",
       "en": "Grab 20 min",
       "ja": "グラブ 20分",
       "zh": "抓紧20分钟"
      },
      "desc": {
       "ko": "섬 안 그랩은 밤 10시까지 잘 잡힙니다. 리조트가 북쪽이면 기사에게 위치를 미리 보여 주세요.",
       "en": "Grabs run until about ten. If your resort is up north, show the driver the pin before you set off.",
       "ja": "島の中のグラブは夜10時までよく捕らえられます。リゾートが北の場合は、記事に場所を事前に表示してください。",
       "zh": "岛上的外卖服务截止到晚上 10 点。如果您的度假村位于北部，请提前向司机展示您的位置。"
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
     "zh": "早上"
    },
    "emoji": "🥖",
    "dish": {
     "ko": "반미 · 열대 과일",
     "en": "Banh mi & tropical fruit",
     "ja": "バインミー・トロピカルフルーツ",
     "zh": "越南法棍·热带水果"
    },
    "note": {
     "ko": "해변 카페에서 5만 동 안팎. 망고·용과·람부탄이 흔합니다.",
     "en": "Around 50,000 dong at a beach café; mango, dragon fruit and rambutan are everywhere.",
     "ja": "ビーチカフェで5万ドンの内外。マンゴー・ドラゴン・ランブータンが一般的です。",
     "zh": "海滩咖啡馆大约50,000盾。芒果、火龙果和红毛丹很常见。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🦐",
    "dish": {
     "ko": "게 · 새우 요리",
     "en": "Crab & prawns",
     "ja": "かに・えび料理",
     "zh": "蟹和虾菜肴"
    },
    "note": {
     "ko": "무게로 주문. 1인 20만~30만 동.",
     "en": "Sold by weight — 200,000–300,000 dong a head.",
     "ja": "重量で注文。 1人20万～30万ドン。",
     "zh": "按重量订购。每人20万-30万盾。"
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
     "ja": "ココナッツアイスクリーム",
     "zh": "椰子冰淇淋"
    },
    "note": {
     "ko": "코코넛 껍질에 담아 주는 섬의 간식. 3만~4만 동.",
     "en": "Served in the shell — the island's dessert, 30,000–40,000 dong.",
     "ja": "ココナッツの殻に盛ってくれる島のおやつ。 3万～4万ドン。",
     "zh": "一种装在椰子壳里的海岛小吃。 30,000-40,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🦑",
    "dish": {
     "ko": "오징어 구이 · 야시장 해산물",
     "en": "Grilled squid & market seafood",
     "ja": "イカ焼き・ナイトマーケットシーフード",
     "zh": "烤鱿鱼·夜市海鲜"
    },
    "note": {
     "ko": "야시장에서 골라 구워 먹습니다. 1인 15만~25만 동.",
     "en": "Chosen and grilled at the night market — 150,000–250,000 dong a head.",
     "ja": "ナイトマーケットから選んで焼いて食べます。 1人15万～25万ドン。",
     "zh": "到夜市捡起来烤着吃。每人150,000-250,000盾。"
    }
   }
  ],
  "photos": [
   {
    "file": "phuquoc-cover",
    "cap": {
     "ko": "롱비치의 석양",
     "en": "Sunset on Long Beach",
     "ja": "ロングビーチの夕日",
     "zh": "长滩的日落"
    }
   },
   {
    "file": "phuquoc-p1",
    "cap": {
     "ko": "혼톰 케이블카",
     "en": "The Hon Thom cable car",
     "ja": "ホントムケーブルカー",
     "zh": "汉汤姆缆车"
    }
   },
   {
    "file": "phuquoc-p2",
    "cap": {
     "ko": "야시장의 해산물",
     "en": "Seafood at the night market",
     "ja": "ナイトマーケットのシーフード",
     "zh": "夜市的海鲜"
    }
   },
   {
    "file": "phuquoc-p3",
    "cap": {
     "ko": "사오비치",
     "en": "Sao Beach",
     "ja": "サオビーチ",
     "zh": "绍海滩"
    }
   },
   {
    "file": "phuquoc-p4",
    "cap": {
     "ko": "선셋타운의 밤",
     "en": "Sunset Town at night",
     "ja": "サンセットタウンの夜",
     "zh": "日落小镇的夜晚"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "오징어 낚시",
     "en": "Night squid fishing",
     "ja": "イカ釣り",
     "zh": "钓鱿鱼"
    },
    "q": "Phu Quoc squid fishing boat",
    "desc": {
     "ko": "해 질 무렵 배를 타고 나가 오징어를 낚습니다. 2~3시간, 1인 25만 동 안팎.",
     "en": "Boats head out at dusk to fish for squid — two or three hours, around 250,000 dong a head.",
     "ja": "夕暮れ時に船に乗って出てイカを釣ります。 2～3時間、1人25万ドンの内外。",
     "zh": "日落时分，我们乘船出海捕鱿鱼。 2-3小时，人均25万盾左右。"
    }
   },
   {
    "name": {
     "ko": "빈원더스",
     "en": "VinWonders",
     "ja": "ビンワンダース",
     "zh": "豆子奇迹"
    },
    "q": "VinWonders Phu Quoc",
    "desc": {
     "ko": "섬 북쪽의 대형 테마파크. 워터파크와 아쿠아리움이 있고, 하루가 필요합니다.",
     "en": "The big theme park in the north, with a water park and aquarium — a full day.",
     "ja": "島北の大型テーマパーク。ウォーターパークと水族館があり、一日が必要です。",
     "zh": "位于岛北侧的大型主题公园。有水上乐园和水族馆，需要一天的时间。"
    }
   },
   {
    "name": {
     "ko": "그랜드월드",
     "en": "Grand World",
     "ja": "グランドワールド",
     "zh": "大世界"
    },
    "q": "Grand World Phu Quoc",
    "desc": {
     "ko": "베네치아를 옮겨 놓은 쇼핑·공연 단지. 밤에 조명과 곤돌라가 예쁘고, 입장은 무료입니다.",
     "en": "A Venice-styled shopping and show complex; gondolas and lights at night, free to enter.",
     "ja": "ヴェネツィアを移したショッピング・公演団地。夜の照明とゴンドラがきれいで、入場は無料です。",
     "zh": "类似威尼斯的购物和表演中心。晚上的灯光和缆车很漂亮，而且免费入场。"
    }
   }
  ],
  "tip": {
   "ko": "우기(5~10월)에는 오후 스콜이 잦아 케이블카 운행이 멈출 때가 있습니다. 자외선이 강하니 자외선 차단제를 두 번 바르세요.",
   "en": "In the wet months (May–Oct) afternoon storms can stop the cable car. The sun is strong — reapply sunscreen twice a day.",
   "ja": "雨期（5～10月）には午後のスコールが頻繁にケーブルカーの運行が止まる場合があります。紫外線が強いので、紫外線遮断剤を2回塗ってください。",
   "zh": "雨季期间（5月至10月），下午暴风雨频繁，缆车可能会停止运营。紫外线很强，所以要涂两遍防晒霜。"
  }
 }
];

const TASTES = [
 {
  "id": "food",
  "emoji": "🍜",
  "ko": "쌀국수·반미",
  "en": "Pho & banh mi",
  "ja": "フォー・バインミー",
  "zh": "河粉·法棍"
 },
 {
  "id": "cafe",
  "emoji": "☕",
  "ko": "에그커피",
  "en": "Egg coffee",
  "ja": "エッグコーヒー",
  "zh": "鸡蛋咖啡"
 },
 {
  "id": "night",
  "emoji": "🏮",
  "ko": "야시장·랜턴",
  "en": "Night market",
  "ja": "夜市・ランタン",
  "zh": "夜市·灯笼"
 },
 {
  "id": "tour",
  "emoji": "🚌",
  "ko": "데이투어",
  "en": "Day tours",
  "ja": "日帰りツアー",
  "zh": "一日游"
 },
 {
  "id": "healing",
  "emoji": "💆",
  "ko": "마사지·힐링",
  "en": "Spa & healing",
  "ja": "スパ・癒し",
  "zh": "按摩·疗愈"
 },
 {
  "id": "family",
  "emoji": "🎡",
  "ko": "가족·테마파크",
  "en": "Family parks",
  "ja": "家族・テーマパーク",
  "zh": "亲子·乐园"
 },
 {
  "id": "beach",
  "emoji": "🏖️",
  "ko": "섬·해변",
  "en": "Islands & beaches",
  "ja": "島・ビーチ",
  "zh": "海岛·海滩"
 }
];
