/* ==========================================================================
   당장 가볼까? · 대만 하루 코스 (Taiwan Day-Trip Courses)
   data.js — 다섯 곳, 한 곳에 하루 코스 하나씩. KR / EN / JP / CN.
   --------------------------------------------------------------------------
   사진은 모두 위키미디어 공용의 실제 촬영 사진이고, 출처는 credits.js 에 있습니다.
   수정은 tools/cities/*.json 을 고친 뒤 tools/build_data.py 를 다시 돌립니다.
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
  "id": "east",
  "ko": "동부",
  "en": "East",
  "ja": "東部",
  "zh": "东部"
 }
];

const UI = {
  ko:   {
    brand: "당장 가볼까?",
    brandSub: "바로 출발, 대만 하루 코스",
    kicker: "대만 한 바퀴",
    heroSub: "바로 출발, 대만 하루 코스",
    h1a: "당장",
    h1b: "가볼까?",
    lede: "역에 내려서부터 하루. 타이베이역, 루이팡역, 타이중역, 가오슝역, 화롄역처럼 내리는 자리에서 시작해 저녁 야시장까지 이어지는 당일치기 코스로 대만 다섯 곳을, 그리고 야시장 미식, 차와 골목, 지우펀·스펀 천등, 온천, 항구 야경, 가족 체험, 첫 대만까지 일곱 가지 테마로 소개합니다. 안쪽에는 그 동네에서 먹는 것까지 담았어요.",
    dice: "오늘 어디 갈까?",
    share: "공유",
    shareDone: "링크를 복사했어요",
    shareFail: "공유할 수 없어요",
    trust1: "다섯 곳",
    trust2: "도착역에서 시작",
    trust3: "실제 촬영 사진",
    pickTitle: "어디로 갈까요?",
    pickSub: "권역으로 골라도 되고, 카드를 눌러 하루 코스를 봐도 좋아요.",
    findTitle: "어디로, 무엇을 하러 갈까요?",
    findLead: "지명이나 하고 싶은 일을 한 단어로 적어 보세요. 취향 칩을 누르면 그 테마의 코스만 남습니다.",
    findPlaceholder: "지역·테마·키워드 — 예: 야시장, 지우펀, 버블티",
    findTaste: "취향으로 고르기",
    findAll: "전체",
    findClear: "지우기",
    findResult: (c, t) => `도시 ${c}곳 · 테마 ${t}가지가 맞습니다`,
    findTasteOnly: (name, t) => `‘${name}’ 테마 ${t}가지 — 아래 테마 코스에서 골라 보세요`,
    findNone: "맞는 곳이 없습니다. “야시장”, “온천”, “지우펀”처럼 짧게 써 보세요.",
    findNoneCity: "맞는 도시가 없습니다.",
    findNoneTheme: "맞는 테마가 없습니다.",
    pracTitle: "하루 실용 정보",
    pracMove: "이동",
    pracBudget: "예산 (1인, 어림)",
    pracBack: "귀환",
    pracStops: (n) => `${n}곳 · 당일치기`,
    pracNote: "요금과 운행 시간은 시기·구간에 따라 달라집니다. 떠나기 전에 한 번 더 확인하세요. 식당·카페 이름은 싣지 않습니다.",
    count: (n) => `도시 ${n}곳`,
    viewCourse: "하루 코스 보기",
    start: "출발",
    course: "1일 코스",
    courseOne: "당일치기",
    courseMeta: (n, t) => `${n}곳 · ${t}`,
    hubLabel: "여기서 시작",
    hubNoteDefault: "도착하면 여기서부터 코스가 시작됩니다.",
    google: "구글 지도",
    naver: "애플 지도",
    foodTitle: "이 동네에서 먹는 것",
    foodSub: "식당 이름 대신, 그 동네 사람들이 먹는 것만 골랐어요.",
    photosTitle: "실제 풍경",
    photosSub: "모두 위키미디어 공용의 실제 촬영 사진입니다.",
    alsoTitle: "시간이 남으면",
    tipTitle: "한 줄 팁",
    credits: "사진 출처",
    creditsTitle: "사진 출처와 라이선스",
    creditsNote: "이 사진들은 위키미디어 공용(Wikimedia Commons)에서 가져왔습니다. 사진마다 촬영자와 라이선스를 적었습니다.",
    close: "닫기",
    back: "목록으로",
    next: "다른 도시",
    nextCity: "다른 도시",
    nextTheme: "다른 테마",
    home: "처음으로",
    notFound: "없는 곳이에요",
    moved: "이동",
    dayOne: "당일치기 하루 코스",
    langName: "한국어",
    by: "단비랩",
    countryKR: "한국",
    countryJP: "일본",
    countrySG: "싱가포르",
    countryTW: "대만",
    countryVN: "베트남",
    footer: "단비랩이 만든 무료 여행 노트 · 제휴 링크 포함 · 개인정보 수집 없음",
    stripB: "도착하는 역에서 시작합니다.",
    strip: "타이베이역, 루이팡역, 타이중역, 가오슝역, 화롄역처럼 내리는 자리에서 코스가 열리고, 저녁에는 다시 그 역으로 돌아옵니다. 테마 코스도 출발역이 정해져 있어요.",
    navCity: "도시별 여행",
    navTheme: "테마별 당일 코스",
    navOpen: "메뉴 열기",
    navClose: "메뉴 닫기",
    ariaQuick: "빠른 이동",
    sideHint: "가고 싶은 곳을 누르면 하루 코스가 바로 열립니다.",
    sideCount: (n) => `${n}곳`,
    quickCity: "도시",
    quickTheme: "테마",
    regionAll: "전체",
    themeCount: (n) => `테마 ${n}가지`,
    themeTag: "테마 코스",
    themeBack: "테마 목록으로",
    themeTitle: "무엇을 하러 갈까요?",
    themeSub: "야시장 미식, 차와 골목, 지우펀·스펀 천등, 온천, 항구 야경, 가족 체험, 첫 대만 — 일곱 가지 테마마다 대표 코스가 있습니다.",
    placesTitle: "이 코스에서 만나는 곳",
    placesSub: "한 곳을 누르면 지도 검색으로 이어집니다.",
    placesCount: (n) => `${n}곳`,
    condsTitle: "이 테마에 맞는 때와 조건",
    dayTheme: "그날의 동선",
    phase: {"start": "출발", "morning": "오전", "lunch": "점심", "afternoon": "오후", "evening": "저녁", "return": "귀환"}
  },
  en:   {
    brand: "Go Now?",
    brandSub: "Taiwan on a one-day course",
    kicker: "A round of Taiwan",
    heroSub: "Taiwan on a one-day course",
    h1a: "Go",
    h1b: "now?",
    lede: "From the station you step out of. One-day courses that begin at Taipei Main Station, Ruifang, Taichung, Kaohsiung or Hualien and run to the night market — five places in Taiwan, plus seven themes: night-market food, tea and old lanes, Jiufen and Shifen lanterns, hot springs, harbour nights, family days out and the first-timer’s loop. Each course ends with what that town eats.",
    dice: "Surprise me",
    share: "Share",
    shareDone: "Link copied",
    shareFail: "Could not share",
    trust1: "5 places",
    trust2: "Starting at the station",
    trust3: "Real photographs",
    pickTitle: "Where to?",
    pickSub: "Filter by region, or open a card to see the whole day.",
    findTitle: "Where to, and what for?",
    findLead: "Type a place or the thing you want to do, or press a taste chip to keep only that theme.",
    findPlaceholder: "Place, theme or keyword — e.g. night market, Jiufen, bubble tea",
    findTaste: "Pick by taste",
    findAll: "All",
    findClear: "Clear",
    findResult: (c, t) => `${c} places · ${t} themes match`,
    findTasteOnly: (name, t) => `‘${name}’ — ${t} theme, see the courses below`,
    findNone: "Nothing matches. Try a short word like “night market”, “hot spring” or “Jiufen”.",
    findNoneCity: "No place matches.",
    findNoneTheme: "No theme matches.",
    pracTitle: "Practical, for the day",
    pracMove: "Getting around",
    pracBudget: "Budget (one person, rough)",
    pracBack: "Getting back",
    pracStops: (n) => `${n} stops · one day`,
    pracNote: "Fares and hours shift with season and section — check once more before you go. We do not list restaurant names.",
    count: (n) => `${n} places`,
    viewCourse: "Open the day course",
    start: "Start",
    course: "One-day course",
    courseOne: "One day",
    courseMeta: (n, t) => `${n} stops · ${t}`,
    hubLabel: "Start here",
    hubNoteDefault: "The course begins here when you arrive.",
    google: "Google Maps",
    naver: "Apple Maps",
    foodTitle: "What this town eats",
    foodSub: "No restaurant names — only the dishes the people here actually eat.",
    photosTitle: "The real place",
    photosSub: "Every photograph is real, from Wikimedia Commons.",
    alsoTitle: "If there is time",
    tipTitle: "One line of advice",
    credits: "Photo credits",
    creditsTitle: "Photo credits and licences",
    creditsNote: "These photographs come from Wikimedia Commons. Each one lists its photographer and licence.",
    close: "Close",
    back: "Back to the list",
    next: "Another city",
    nextCity: "Another city",
    nextTheme: "Another theme",
    home: "Back to the start",
    notFound: "No such place",
    moved: "Move",
    dayOne: "A one-day course",
    langName: "English",
    by: "Danbi Lab",
    countryKR: "Korea",
    countryJP: "Japan",
    countrySG: "Singapore",
    countryTW: "Taiwan",
    countryVN: "Vietnam",
    footer: "A free travel notebook by Danbi Lab · affiliate links included · no personal data collected",
    stripB: "It starts at the station you arrive at.",
    strip: "Courses open where you get off — Taipei Main, Ruifang, Taichung, Kaohsiung, Hualien — and come back to that same station in the evening. Theme courses name their own starting station.",
    navCity: "By city",
    navTheme: "One-day themes",
    navOpen: "Open the menu",
    navClose: "Close the menu",
    ariaQuick: "Jump to",
    sideHint: "Press a place and its day course opens.",
    sideCount: (n) => `${n} places`,
    quickCity: "City",
    quickTheme: "Theme",
    regionAll: "All",
    themeCount: (n) => `${n} themes`,
    themeTag: "Theme course",
    themeBack: "Back to themes",
    themeTitle: "What are you going for?",
    themeSub: "Night markets, tea and old lanes, Jiufen and Shifen lanterns, hot springs, harbour lights, family workshops, the first-timer’s loop — seven themes, each with its own day.",
    placesTitle: "On this course",
    placesSub: "Press one to open it in a map search.",
    placesCount: (n) => `${n} places`,
    condsTitle: "When it works best",
    dayTheme: "The day, step by step",
    phase: {"start": "Start", "morning": "Morning", "lunch": "Lunch", "afternoon": "Afternoon", "evening": "Evening", "return": "Back"}
  },
  ja:   {
    brand: "今行きましょうか？",
    brandSub: "すぐ出発、台湾一日コース",
    kicker: "台湾ひと回り",
    heroSub: "すぐ出発、台湾一日コース",
    h1a: "すぐ",
    h1b: "行こうかな？",
    lede: "駅に降りたところから一日。台北駅、瑞芳駅、台中駅、高雄駅、花蓮駅のように降りる場所から始まり、夜の夜市まで続く日帰りコースで台湾の五つの街を、そして夜市グルメ、茶と路地、九份・十分の天灯、温泉、港の夜景、家族で体験、はじめての台湾まで七つのテーマで紹介します。中にはその街で食べるものも入っています。",
    dice: "今日どこに行きますか？",
    share: "共有",
    shareDone: "リンクをコピーしました。",
    shareFail: "共有できません。",
    trust1: "五つの街",
    trust2: "到着駅からスタート",
    trust3: "実際に撮った写真",
    pickTitle: "どこに行きますか？",
    pickSub: "圏域で選んでもいいし、カードを押して一日コースを見てもいいですよ。",
    findTitle: "どこで、何に行きますか？",
    findLead: "地名ややってみたいことを一言で。好みのチップを押すと、そのテーマのコースだけが残ります。",
    findPlaceholder: "地域・テーマ・キーワード — 例：夜市、九份、タピオカ",
    findTaste: "好みで選ぶ",
    findAll: "全体",
    findClear: "クリア",
    findNone: "見つかりません。「夜市」「温泉」「九份」のように短く入れてみてください。",
    findNoneCity: "正しい都市はありません。",
    findNoneTheme: "正しいテーマはありません。",
    pracTitle: "一日実用情報",
    pracMove: "移動",
    pracBudget: "予算（1人、子供）",
    pracBack: "帰還",
    pracNote: "料金と運行時間は時期・区間により異なります。出発前にもう一度確認してください。食堂・カフェ名は載せません。",
    viewCourse: "一日コースを見る",
    start: "出発",
    course: "1日コース",
    courseOne: "日帰り",
    hubLabel: "ここから始める",
    hubNoteDefault: "到着すると、ここからコースが始まります。",
    google: "Googleマップ",
    naver: "アップルの地図",
    foodTitle: "この近所で食べるもの",
    foodSub: "レストラン名の代わりに、その近所の人々が食べるものだけ選びました。",
    photosTitle: "本物の風景",
    photosSub: "全てWikiメディア共用の実際の撮影写真です。",
    alsoTitle: "時間が残っていたら",
    tipTitle: "一行のヒント",
    credits: "写真ソース",
    creditsTitle: "写真の出典とライセンス",
    creditsNote: "これらの写真はウィキメディア コモンズからのものです。写真ごとに、撮影者とライセンスを書き留めました。",
    close: "閉じる",
    back: "リストする",
    next: "別の都市",
    nextCity: "別の都市",
    nextTheme: "さまざまなテーマ",
    home: "初めて",
    notFound: "ないところです。",
    moved: "移動",
    dayOne: "日帰り日コース",
    langName: "韓国語",
    by: "ダンビーラップ",
    countryKR: "韓国",
    countryJP: "日本",
    countrySG: "シンガポール",
    countryTW: "台湾",
    countryVN: "ベトナム",
    footer: "ダンビーラップが作った無料旅行ノート・提携リンク付き・個人情報収集なし",
    stripB: "到着する駅から始まります。",
    strip: "台北駅、瑞芳駅、台中駅、高雄駅、花蓮駅のように降りる場所からコースが始まり、夜にはまたその駅に戻ります。テーマコースも出発駅が決まっています。",
    navCity: "街から選ぶ",
    navTheme: "テーマ別の一日コース",
    navOpen: "メニューを開く",
    navClose: "メニューを閉じる",
    ariaQuick: "クイック移動",
    sideHint: "行きたい場所を押すと一日コースが開きます。",
    quickCity: "都市",
    quickTheme: "テーマ",
    regionAll: "全体",
    themeTag: "テーマコース",
    themeBack: "テーマリストとして",
    themeTitle: "何をしに行きますか？",
    themeSub: "夜市グルメ、茶と路地、九份・十分の天灯、温泉、港の夜景、家族で体験、はじめての台湾 — 七つのテーマにそれぞれ一日コースがあります。",
    placesTitle: "このコースで出会う場所",
    placesSub: "1つの場所をタップすると地図検索につながります。",
    condsTitle: "このテーマに合う時期と条件",
    dayTheme: "その日の流れ",
    findResult: (c, t) => `都市${c}か所 · テーマ${t}件が該当します`,
    findTasteOnly: (name, t) => `「${name}」のテーマが${t}件 — 下のテーマコースから選んでください`,
    pracStops: (n) => `${n}か所 · 日帰り`,
    count: (n) => `都市${n}か所`,
    courseMeta: (n, t) => `${n}か所 · ${t}`,
    sideCount: (n) => `${n}か所`,
    themeCount: (n) => `テーマ${n}件`,
    placesCount: (n) => `${n}か所`,
    phase: {"start": "出発", "morning": "午前", "lunch": "昼", "afternoon": "午後", "evening": "夕方", "return": "帰着"}
  },
  zh:   {
    brand: "我们应该马上走吗？",
    brandSub: "马上出发，台湾一日游",
    kicker: "环游台湾",
    heroSub: "马上出发，台湾一日游",
    h1a: "现在",
    h1b: "我们该走了吗？",
    lede: "从车站下车的那一刻开始一天。台北站、瑞芳站、台中站、高雄站、花莲站这样下车的地方出发，一直走到夜晚夜市的一日路线：台湾五个地方，加上夜市美食、茶与巷弄、九份十分天灯、温泉、港口夜景、亲子体验、第一次来台湾七个主题。里面也写了那个地方吃什么。",
    dice: "今天我们应该去哪里？",
    share: "分享",
    shareDone: "我复制了链接",
    shareFail: "无法分享",
    trust1: "五个地方",
    trust2: "从到达车站开始",
    trust3: "真实拍摄的照片",
    pickTitle: "我们应该去哪里？",
    pickSub: "您可以按地区选择或点击卡片查看每日课程。",
    findTitle: "我们应该去哪里，我们应该做什么？",
    findLead: "把地名或想做的事写成一个词。按口味标签，只留下那个主题的路线。",
    findPlaceholder: "地区・主题・关键词——例：夜市、九份、珍珠奶茶",
    findTaste: "根据自己的口味选择",
    findAll: "全部",
    findClear: "清晰",
    findNone: "没有符合的。试试「夜市」「温泉」「九份」这样的短词。",
    findNoneCity: "没有合适的城市。",
    findNoneTheme: "没有合适的主题。",
    pracTitle: "一天的实用信息",
    pracMove: "移动",
    pracBudget: "预算（每人，大约）",
    pracBack: "返回",
    pracNote: "票价和运行时间根据时间和路段而有所不同。离开前再检查一次。餐馆和咖啡馆的名称不包括在内。",
    viewCourse: "查看一日课程",
    start: "出发",
    course: "1天课程",
    courseOne: "一日游",
    hubLabel: "从这里开始",
    hubNoteDefault: "一旦您到达，课程就从这里开始。",
    google: "谷歌地图",
    naver: "苹果地图",
    foodTitle: "这个小镇有什么好吃的",
    foodSub: "我没有选择餐厅名称，而是只选择了附近的人吃的东西。",
    photosTitle: "真实的风景",
    photosSub: "这些都是来自维基共享资源的真实照片。",
    alsoTitle: "If there is time left",
    tipTitle: "one line tip",
    credits: "photo source",
    creditsTitle: "Photo source and license",
    creditsNote: "这些照片来自维基共享资源。对于每张照片，我都写下了摄影师和许可证。",
    close: "关闭",
    back: "列出",
    next: "another city",
    nextCity: "another city",
    nextTheme: "different themes",
    home: "第一次",
    notFound: "这是一个不存在的地方",
    moved: "移动",
    dayOne: "一日课程",
    langName: "韩语",
    by: "丹碧实验室",
    countryKR: "韩国",
    countryJP: "日本",
    countrySG: "新加坡",
    countryTW: "台湾",
    countryVN: "越南",
    footer: "丹碧实验室创建的免费游记 · 包含附属链接 · 不收集个人信息",
    stripB: "从你下车的车站开始。",
    strip: "从台北站、瑞芳站、台中站、高雄站、花莲站下车的地方开始，晚上再回到同一个车站。主题路线也定好了出发车站。",
    navCity: "按城市逛",
    navTheme: "主题一日路线",
    navOpen: "打开菜单",
    navClose: "关闭菜单",
    ariaQuick: "快速旅行",
    sideHint: "点想去的地方，一日路线马上打开。",
    quickCity: "城市",
    quickTheme: "主题",
    regionAll: "全部",
    themeTag: "主题课程",
    themeBack: "到主题列表",
    themeTitle: "想去做什么？",
    themeSub: "夜市美食、茶与巷弄、九份十分天灯、温泉、港口夜景、亲子体验、第一次来台湾——七个主题各有一条一日路线。",
    placesTitle: "这条路线上的地方",
    placesSub: "单击一个位置即可进行地图搜索。",
    condsTitle: "适合这个主题的时机与条件",
    dayTheme: "当天的动线",
    findResult: (c, t) => `城市${c}处 · 主题${t}个符合`,
    findTasteOnly: (name, t) => `「${name}」主题共${t}个 — 从下面的主题路线里挑一个`,
    pracStops: (n) => `${n}个地点 · 一日`,
    count: (n) => `城市${n}处`,
    courseMeta: (n, t) => `${n}个地点 · ${t}`,
    sideCount: (n) => `${n}处`,
    themeCount: (n) => `主题${n}个`,
    placesCount: (n) => `${n}处`,
    phase: {"start": "出发", "morning": "上午", "lunch": "午餐", "afternoon": "下午", "evening": "傍晚", "return": "返回"}
  }
};

const CITIES = [
 {
  "id": "taipei",
  "emoji": "🏙️",
  "region": "north",
  "tint": "#F0704C",
  "name": {
   "ko": "타이베이",
   "en": "Taipei",
   "ja": "台北",
   "zh": "台北"
  },
  "sub": {
   "ko": "타이베이 · 신베이 시내",
   "en": "Taipei & New Taipei",
   "ja": "台北・新北",
   "zh": "台北・新北"
  },
  "tag": {
   "ko": "용산사에서 라오허 야시장까지, 한 도시의 하루",
   "en": "Longshan Temple to Raohe night market in a day",
   "ja": "龍山寺から饒河夜市まで、ひとつの街の一日",
   "zh": "从龙山寺到饶河夜市，一座城市的一天"
  },
  "intro": {
   "ko": "타이베이는 하루면 충분합니다 — 적어도 한 바퀴는. 타이베이역에서 지하철 두 정거장이면 1738년의 용산사가 나오고, 그 옆으로 시먼딩의 네온, 중정기념당의 넓은 광장, 융캉제의 우육면, 다안삼림공원의 그늘, 101의 유리 엘리베이터, 라오허의 후추빵까지 한 줄로 이어집니다. 도보와 지하철만으로 이어지는 동선이라, 비가 와도 우산 하나로 하루가 됩니다.",
   "en": "Taipei gives you a whole loop in a day. Two MRT stops from Taipei Main Station is Longshan Temple, founded in 1738; from there the day runs through Ximending's neon, the wide square at Chiang Kai-shek Memorial Hall, beef noodles on Yongkang Street, the shade of Daan Forest Park, the glass lift at Taipei 101 and a pepper bun at Raohe. It all links up on foot and by MRT, so one umbrella covers a rainy day.",
   "ja": "台北は1日で十分です - 少なくとも1つの車輪は。台北駅から地下鉄二駅であれば1738年の龍山寺が出て、その横に西門のネオン、中正記念堂の広々とした広場、ユンカンジェの牛肉面、ダアン森林公園の陰、101のガラスエレベーター、ラオハーのペッパーパンまで一列に。徒歩と地下鉄だけにつながる銅線なので、雨が降っても傘ひとつで一日になります。",
   "zh": "台北一天就足够了——至少一次。距离台北站两站地铁就是1738的龙山寺，旁边是西门町的霓虹灯、中正纪念堂的宽阔广场、永康街的牛肉面、大安森林公园的光影、101的玻璃电梯、饶河的辣椒包。由于路线仅通过步行和地铁连接，即使下雨，您只需一把雨伞即可度过一天。"
  },
  "transport": {
   "ko": "지하철 + 도보",
   "en": "MRT + walking",
   "ja": "地下鉄+徒歩",
   "zh": "地铁+步行"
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
    "ko": "겨울·봄이 걷기 좋음",
    "en": "Best walking Nov–Apr",
    "ja": "冬・春が歩きやすい",
    "zh": "冬天和春天都适合散步"
   },
   {
    "ko": "비 오는 날",
    "en": "Rainy days",
    "ja": "雨の日",
    "zh": "下雨天"
   }
  ],
  "hub": {
   "ko": "타이베이역 (台北車站)",
   "en": "Taipei Main Station",
   "q": "台北車站",
   "note": {
    "ko": "공항철도(A1)·고속철·대만철도·지하철 2개 노선이 한 건물에서 만납니다. 지하 1층 상가에서 이지카드(悠遊卡)를 사고, 코인로커에 짐을 맡기세요. 공항철도로 타이위안 공항에서 35~50분, NT$150입니다.",
    "en": "Airport MRT (A1), high-speed rail, TRA and two MRT lines all meet inside one building. Buy an EasyCard in the B1 arcade and leave the bag in a coin locker. From Taoyuan Airport it is 35–50 minutes and NT$150 on the airport line.",
    "ja": "空港鉄道（A1）・高速鉄道・台湾鉄道・地下鉄の2本の路線がある建物で出会います。地下1階の商店街で悠遊卡を買い、コインロッカーに荷物を預けてください。空港鉄道で台元空港から35～50分、NT$150です。",
    "zh": "机场铁路（A1）、高铁、台铁、地铁两条线路在同一栋大楼内交汇。在地下一层购物中心购买悠游卡，然后将行李寄存在投币式储物柜中。从太原机场乘坐机场铁路35-50分钟，票价新台币150元。"
   },
   "ja": "台北駅 (台北車站)",
   "zh": "台北车站"
  },
  "courses": [
   {
    "title": {
     "ko": "용산사에서 라오허 야시장까지",
     "en": "Longshan Temple to Raohe night market",
     "ja": "龍山寺からラオハ夜市場まで",
     "zh": "从龙山寺到饶河夜市"
    },
    "meta": {
     "ko": "9곳 · 약 11시간 · 지하철 6회",
     "en": "9 stops · about 11 hours · six MRT rides",
     "ja": "9か所・約11時間・地下鉄6回",
     "zh": "9 个地点，约 11 小时，乘坐 6 次地铁"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:00",
      "name": {
       "ko": "타이베이역",
       "en": "Taipei Main Station",
       "ja": "台北駅",
       "zh": "台北车站"
      },
      "q": "台北車站",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "지하 1층에서 이지카드를 사고(카드값 NT$100 + 충전) 짐을 맡깁니다. 지하 상가와 지하철 표지가 복잡하니, 파란색 板南線(반난선) 표지를 따라가세요.",
       "en": "Buy an EasyCard in B1 (NT$100 for the card, plus top-up) and drop the bag in a locker. The underground arcade is a maze — follow the blue Bannan Line signs.",
       "ja": "地下1階でイージーカードを買い(カード値NT$100+充電)荷物を預けます。地下商店街と地下鉄標識が複雑なので、青い板南線（反乱線）標識をたどってください。",
       "zh": "地下一层买一张悠游卡（卡面值新台币100元+充值），寄存行李。地下商场和地铁指示牌比较复杂，按照蓝色板南线指示牌走就可以了。"
      }
     },
     {
      "phase": "morning",
      "time": "09:20",
      "name": {
       "ko": "룽산사 (용산사)",
       "en": "Longshan Temple",
       "ja": "龍山寺（龍山寺）",
       "zh": "龙山寺（龙山寺）"
      },
      "q": "龍山寺 台北",
      "move": {
       "ko": "지하철 4분",
       "en": "MRT 4 min",
       "ja": "地下鉄4分",
       "zh": "乘地铁4分钟"
      },
      "desc": {
       "ko": "반난선으로 두 정거장. 1738년에 세운 사당으로, 아침에는 지역 어른들이 기도하고 종이 울립니다. 무료이고 06:00부터 열며, 폭포와 연못이 있는 앞마당이 가장 조용합니다.",
       "en": "Two stops on the Bannan Line. A temple from 1738 where the neighbourhood's elders pray and bells ring in the morning. Free, open from 6 a.m.; the courtyard with the waterfall and pond is quietest now.",
       "ja": "反乱線で2駅。 1738年に建てられた寺院で、朝は地元の大人が祈り、紙を鳴らします。無料で06:00からオープンし、滝と池のある前庭が最も静かです。",
       "zh": "板南线两站。这座神社建于 1738 年，当地成年人祈祷，早晨钟声响起。从06:00开始免费开放，有瀑布和池塘的前院是最安静的。"
      },
      "photo": "taipei-p1"
     },
     {
      "phase": "morning",
      "time": "10:20",
      "name": {
       "ko": "시먼딩",
       "en": "Ximending",
       "ja": "シモンディング",
       "zh": "西门町"
      },
      "q": "西門町",
      "move": {
       "ko": "지하철 3분",
       "en": "MRT 3 min",
       "ja": "地下鉄3分",
       "zh": "乘地铁3分钟"
      },
      "desc": {
       "ko": "한 정거장이면 청년 거리입니다. 붉은 벽돌의 옛 극장 西門紅樓을 중심으로 거리 공연과 편집숍이 늘어섭니다. 12시 전에는 한산해서 사진이 잘 나옵니다.",
       "en": "One stop to Taipei's youth quarter. Street performers and small shops circle the red-brick Ximen Red House, an old theatre. Before noon it is empty enough for photographs.",
       "ja": "一駅であれば青年街です。赤レンガの旧劇場西門紅樓を中心に通り公演と編集ショップが増えます。 12時前は寒山して写真がよく出てきます。",
       "zh": "青年街仅一站之遥。红砖老戏院西门周围，街头表演和精选商店鳞次栉比。 12点前很安静，所以照片拍得很好。"
      }
     },
     {
      "phase": "morning",
      "time": "11:10",
      "name": {
       "ko": "중정기념당",
       "en": "Chiang Kai-shek Memorial Hall",
       "ja": "中正記念堂",
       "zh": "中正纪念堂"
      },
      "q": "中正紀念堂",
      "move": {
       "ko": "지하철 6분",
       "en": "MRT 6 min",
       "ja": "地下鉄6分",
       "zh": "乘地铁6分钟"
      },
      "desc": {
       "ko": "샤오난먼선 두 정거장. 흰 대리석과 파란 지붕의 기념당이 넓은 광장 끝에 서 있고, 양옆에 국립극장과 음악청이 마주 봅니다. 경비병 교대는 매시 정각, 무료이며 09:00~18:00입니다.",
       "en": "Two stops on the Songshan-Xindian line. White marble under a blue roof at the end of a wide square, with the National Theater and Concert Hall facing each other across it. The guard change is on the hour; free, 9 a.m. to 6 p.m.",
       "ja": "シャオナンマン線2駅。白い大理石と青い屋根の記念堂が広々とした広場の端に立っており、両隣に国立劇場と音楽庁が向かいます。警備兵交代は毎時定刻、無料で09:00～18:00です。",
       "zh": "小南门线两站。宽阔的广场尽头矗立着一座白色大理石、蓝色屋顶的纪念馆，两侧是国家剧院和音乐厅。警卫每小时整点换班，免费，工作时间为 09:00 至 18:00。"
      },
      "photo": "taipei-p2"
     },
     {
      "phase": "lunch",
      "time": "12:40",
      "name": {
       "ko": "융캉제 점심",
       "en": "Lunch on Yongkang Street",
       "ja": "ユングカンジェランチ",
       "zh": "永康街午餐"
      },
      "q": "永康街",
      "move": {
       "ko": "지하철 5분",
       "en": "MRT 5 min",
       "ja": "地下鉄5分",
       "zh": "乘地铁5分钟"
      },
      "desc": {
       "ko": "동먼역 5번 출구에서 골목으로 들어가면 우육면집과 딤섬집이 줄지어 있습니다. 12시 30분~13시 30분이 가장 붐비니 조금 일찍 또는 늦게. 식후에는 골목 안 망고빙수집.",
       "en": "Out of Dongmen exit 5 and into the lanes: beef noodle shops and dim sum counters one after another. Half past twelve to half past one is the crush — go early or late, and finish with mango shaved ice down a side alley.",
       "ja": "東門駅5番出口から路地に入ると、牛肉面集と点心が並んでいます。 12時30分～13時30分が一番賑わい、少し早めまたは遅く。食後には路地内マンゴー氷収集。",
       "zh": "从东门站5号出口走进巷子，牛肉面馆、点心馆鳞次栉比。 12:30到13:30是最繁忙的时间，所以要早一点或晚一点去。吃完晚饭，去巷子里的芒果刨冰店。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "다안삼림공원",
       "en": "Daan Forest Park",
       "ja": "ダアン森林公園",
       "zh": "大安森林公园"
      },
      "q": "大安森林公園",
      "move": {
       "ko": "지하철 4분",
       "en": "MRT 4 min",
       "ja": "地下鉄4分",
       "zh": "乘地铁4分钟"
      },
      "desc": {
       "ko": "도심 한가운데 26헥타르의 숲. 연못가 벤치와 느티나무 그늘이 타이베이에서 가장 시원한 자리입니다. 다리에 힘을 빼고 30분만 앉아 있으면 오후가 가벼워집니다.",
       "en": "Twenty-six hectares of trees in the middle of the city. The benches by the pond and the camphor shade are the coolest seat in Taipei — half an hour here resets the afternoon.",
       "ja": "都心の真ん中に26ヘクタールの森。池はベンチとケヤキの色合いが台北で最も涼しい場所です。足に力を抜いて30分だけ座ると午後が軽くなります。",
       "zh": "位于城市中心的一片26公顷的森林。池边的长凳和榉树的树荫，是台北最酷的地方。只要放松双腿，坐 30 分钟，下午就会感觉轻松。"
      }
     },
     {
      "phase": "afternoon",
      "time": "15:00",
      "name": {
       "ko": "타이베이 101 전망대",
       "en": "Taipei 101 observatory",
       "ja": "台北101展望台",
       "zh": "台北101观景台"
      },
      "q": "台北101 觀景台",
      "move": {
       "ko": "지하철 6분",
       "en": "MRT 6 min",
       "ja": "地下鉄6分",
       "zh": "乘地铁6分钟"
      },
      "desc": {
       "ko": "89층 전망대 성인 NT$600, 10:00~21:00(마지막 입장 20:15). 2026년 7월부터 매표소와 입구가 사무동 1층으로 옮겼으니 쇼핑몰 5층으로 올라가지 마세요. 2027년 1월 18일부터 일반권이 NT$800으로 오릅니다.",
       "en": "The 89th-floor deck is NT$600 for adults, 10 a.m. to 9 p.m. (last entry 8:15). Since July 2026 the ticket desk and entrance have moved to the office tower's ground floor — do not go up to the mall's fifth floor. The standard ticket rises to NT$800 on 18 January 2027.",
       "ja": "89階展望台大人NT$600、10:00～21:00（最終入場20:15）。 2026年7月からチケット売り場と入口が事務洞1階に移ったので、ショッピングモール5階に上がらないでください。 2027年1月18日から一般券がNT$800に上がります。",
       "zh": "89楼观景台：成人NT$600，10:00~21:00（最后入场20:15）。自2026年7月起，售票处和入口已移至办公楼一楼，请勿前往商场五楼。 2027年1月18日起，普通票价涨至新台币800元。"
      },
      "photo": "taipei-p3"
     },
     {
      "phase": "afternoon",
      "time": "16:50",
      "name": {
       "ko": "쑹산문화창의단지",
       "en": "Songshan Cultural Park",
       "ja": "松山文化創造団地",
       "zh": "松山文创综合体"
      },
      "q": "松山文創園區",
      "move": {
       "ko": "지하철 8분",
       "en": "MRT 8 min",
       "ja": "地下鉄8分",
       "zh": "乘地铁8分钟"
      },
      "desc": {
       "ko": "옛 담배공장을 고친 공원. 붉은 벽돌 창고마다 전시와 서점, 카페가 들어와 있고, 연못 앞 잔디에서 101이 다시 보입니다. 전시는 무료인 것도 많습니다.",
       "en": "A tobacco factory turned park: brick warehouses hold exhibitions, a bookshop and cafés, and Taipei 101 reappears above the lawn by the pond. Plenty of the shows are free.",
       "ja": "古いタバコ工場を修理した公園。赤レンガ倉庫ごとに展示や書店、カフェが入っており、池の前の芝生で101が再び見えます。展示は無料のものも多いです。",
       "zh": "由旧烟厂改建而成的公园。每个红砖仓库里都设有展览、书店和咖啡馆，从池塘前的草坪上又可以看到101。许多展览都是免费的。"
      }
     },
     {
      "phase": "evening",
      "time": "18:20",
      "name": {
       "ko": "라오허 야시장",
       "en": "Raohe Night Market",
       "ja": "ラオハナイトマーケット",
       "zh": "饶河夜市"
      },
      "q": "饒河街觀光夜市",
      "move": {
       "ko": "지하철 10분",
       "en": "MRT 10 min",
       "ja": "地下鉄10分",
       "zh": "乘地铁10分钟"
      },
      "desc": {
       "ko": "쑹산역 5번 출구를 나오면 바로 야시장 입구입니다. 입구의 후추빵집 줄이 길어도 금방 빠지고, 안쪽으로 약초탕·오징어국수·굴오믈렛이 이어집니다. 17시부터 자정까지.",
       "en": "Songshan exit 5 opens straight onto the market. The pepper-bun queue at the entrance moves fast; inside come herbal soup, squid noodles and oyster omelette. Open from 5 p.m. to midnight.",
       "ja": "松山駅5番出口を出るとすぐに夜市の入り口です。入り口の胡椒屋根が長くてもすぐ抜け、奥に薬草湯・イカ麺・カキオムレツが続きます。 17時から真夜中まで。",
       "zh": "从松山站5号出口出来，就是夜市的入口。胡椒面包店门口的队伍虽然很长，但移动得很快，里面的药材汤、鱿鱼面、蚵仔煎还在继续。从 17:00 到午夜。"
      },
      "photo": "taipei-p4"
     },
     {
      "phase": "return",
      "time": "20:40",
      "name": {
       "ko": "타이베이역",
       "en": "Taipei Main Station",
       "ja": "台北駅",
       "zh": "台北车站"
      },
      "q": "台北車站",
      "move": {
       "ko": "지하철 12분",
       "en": "MRT 12 min",
       "ja": "地下鉄12分",
       "zh": "乘地铁12分钟"
      },
      "desc": {
       "ko": "쑹산선으로 한 번에 돌아옵니다. 지하철 막차는 자정 무렵까지 있고, 짐 찾을 시간을 생각해 30분은 남겨 두세요.",
       "en": "The Songshan line runs straight back. Trains go until around midnight; keep half an hour for collecting your bag.",
       "ja": "松山線で一度に戻ります。地下鉄終車は真夜中頃まであり、荷物探しの時間を考えて30分は残しておいてください。",
       "zh": "一口气返回松山线。最后一趟地铁列车运行至午夜左右，因此请留出 30 分钟时间领取行李。"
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
    "emoji": "🥛",
    "dish": {
     "ko": "콩국 · 유탸오 · 샤오롱바오",
     "en": "Soy milk, youtiao, soup dumplings",
     "ja": "大豆国・ユタオ・シャオロンバオ",
     "zh": "豆汤、油条、小笼包"
    },
    "note": {
     "ko": "타이베이식 아침은 따뜻한 콩국에 튀긴 반죽. 줄이 길어도 회전이 빠릅니다.",
     "en": "Taipei breakfast is warm soy milk with fried dough. Queues look worse than they move.",
     "ja": "台北式の朝は暖かい大豆に揚げた生地。ラインが長くても回転が速くなります。",
     "zh": "台北风味的早餐是热豆汤炸面团。即使队伍很长，转弯也很快。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "우육면 · 딤섬",
     "en": "Beef noodle soup · dim sum",
     "ja": "牛肉面・点心",
     "zh": "牛肉面·点心"
    },
    "note": {
     "ko": "융캉제 골목. 국물은 진하고 면은 굵습니다.",
     "en": "In the Yongkang lanes: dark broth, thick noodles.",
     "ja": "ユングカンジェ路地。スープは濃く、綿は太いです。",
     "zh": "永康街胡同。汤很浓，面条很粗。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🧋",
    "dish": {
     "ko": "버블티 · 망고빙수",
     "en": "Bubble tea · mango shaved ice",
     "ja": "バブルティー・マンゴー氷水",
     "zh": "珍珠奶茶·芒果刨冰"
    },
    "note": {
     "ko": "타이완이 버블티의 고향입니다. 얼음 양은 '少冰'으로 부탁하세요.",
     "en": "Taiwan invented bubble tea. Ask for 'less ice' — 少冰.",
     "ja": "台湾はバブルティーの故郷です。氷の量は「少冰」でお願いします。",
     "zh": "台湾是珍珠奶茶的故乡。请要求“少量冰块”。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🌶️",
    "dish": {
     "ko": "후추빵 · 굴오믈렛 · 약초탕",
     "en": "Pepper bun · oyster omelette · herbal soup",
     "ja": "コショウパン・カキオムレツ・薬草湯",
     "zh": "胡椒面包、蚵仔煎、药材汤"
    },
    "note": {
     "ko": "라오허 야시장에서 한 줄로 이어 먹습니다.",
     "en": "Eat down one line at Raohe market.",
     "ja": "ラオハナイトマーケットで一列につながります。",
     "zh": "饶河夜市排着吃。"
    }
   }
  ],
  "photos": [
   {
    "file": "taipei-cover",
    "cap": {
     "ko": "타이베이 101과 신이 스카이라인",
     "en": "Taipei 101 above the Xinyi skyline",
     "ja": "台北101と新井スカイライン",
     "zh": "台北 101 和信义天际线"
    }
   },
   {
    "file": "taipei-p1",
    "cap": {
     "ko": "룽산사 앞마당",
     "en": "The courtyard of Longshan Temple",
     "ja": "龍山寺前庭",
     "zh": "龙山寺前院"
    }
   },
   {
    "file": "taipei-p2",
    "cap": {
     "ko": "중정기념당과 광장",
     "en": "Chiang Kai-shek Memorial Hall",
     "ja": "中正記念堂と広場",
     "zh": "中正纪念堂及广场"
    }
   },
   {
    "file": "taipei-p3",
    "cap": {
     "ko": "101 전망대에서 본 도시",
     "en": "The city from the 101 observatory",
     "ja": "101展望台から見た都市",
     "zh": "从101展望台看到的城市"
    }
   },
   {
    "file": "taipei-p4",
    "cap": {
     "ko": "라오허 야시장 입구",
     "en": "The entrance to Raohe Night Market",
     "ja": "ラオハ夜市の入り口",
     "zh": "饶河夜市门口"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "국립고궁박물원",
     "en": "National Palace Museum",
     "ja": "国立故宮博物院",
     "zh": "国立故宫博物院"
    },
    "q": "國立故宮博物院",
    "desc": {
     "ko": "베이징 자금성의 소장품 70만 점. 입장 NT$350, 반나절이 필요합니다.",
     "en": "700,000 pieces from the Forbidden City. NT$350 and half a day.",
     "ja": "北京紫禁城の所蔵品70万点。入場NT$350、半日が必要です。",
     "zh": "北京故宫藏品70万件。入场费为新台币350元，需要半天时间。"
    }
   },
   {
    "name": {
     "ko": "단수이",
     "en": "Tamsui",
     "ja": "ダンス",
     "zh": "淡水"
    },
    "q": "淡水老街",
    "desc": {
     "ko": "지하철 종점, 강과 바다가 만나는 노을. 저녁 코스로 좋습니다.",
     "en": "The end of the MRT line, where river meets sea at sunset.",
     "ja": "地下鉄の終点、川と海が出会う夕焼け。夕方コースでいいですね。",
     "zh": "地铁的最后一站，河海交汇处的日落。适合晚餐课程。"
    }
   },
   {
    "name": {
     "ko": "마오콩 곤돌라",
     "en": "Maokong Gondola",
     "ja": "マオコンゴンドラ",
     "zh": "猫空缆车"
    },
    "q": "貓空纜車",
    "desc": {
     "ko": "동물원역에서 산 위 찻집까지 20분, 편도 NT$120.",
     "en": "Twenty minutes from the zoo station to hillside teahouses, NT$120 each way.",
     "ja": "動物園駅から山上茶屋まで20分、片道NT$120。",
     "zh": "从动物园站到山上茶馆约20分钟，单程120元。"
    }
   }
  ],
  "tip": {
   "ko": "이지카드 한 장이면 지하철·버스·편의점·자전거가 다 됩니다. 지하철 요금은 20~25 NT$ 안팎이고, 101 전망대는 2027년 1월 18일부터 값이 오르니 그 전에 가면 이득입니다.",
   "en": "One EasyCard covers the MRT, buses, convenience stores and the bike share; a ride is around NT$20–25. The 101 ticket goes up on 18 January 2027, so going before then saves money.",
   "ja": "イージーカード一枚なら地下鉄・バス・コンビニ・自転車になります。地下鉄料金は20～25 NT$前後で、101展望台は2027年1月18日から値段が上がるので、その前に行けばお得です。",
   "zh": "只需一张悠游卡，即可乘坐地铁、公交、便利店、自行车。地铁票价约为20至25新台币，且101观景台自2027年1月18日起将涨价，因此在此之前前往比较有利。"
  }
 },
 {
  "id": "jiufen",
  "emoji": "🏮",
  "region": "north",
  "tint": "#E0A44C",
  "name": {
   "ko": "지우펀·예스진지",
   "en": "Jiufen & Pingxi",
   "ja": "九份・平渓",
   "zh": "九份・平溪"
  },
  "sub": {
   "ko": "지우펀 · 스펀 · 핑시선",
   "en": "Jiufen, Shifen & the Pingxi line",
   "ja": "九份・十分・平渓線",
   "zh": "九份、十分、平溪线"
  },
  "tag": {
   "ko": "산 위의 홍등 골목, 철길 위의 천등",
   "en": "Red lanterns on a hillside, sky lanterns on the tracks",
   "ja": "山の上の赤提灯の路地、線路の上の天灯",
   "zh": "山上的红灯笼巷，铁轨上的天灯"
  },
  "intro": {
   "ko": "루이팡역에서 버스로 15분 오르면 산비탈에 집이 겹겹이 붙은 지우펀이 나옵니다. 좁은 계단 골목에 홍등이 걸리고, 비가 오면 계곡 안개가 골목 끝까지 들어옵니다. 다시 내려와 핑시선 기차를 타면 허우퉁의 고양이, 스펀의 철길 천등, 징퉁의 탄광 마을이 한 줄로 이어집니다. 하루에 두 곳을 다 보려면 오전 9시 전에 루이팡에 도착해야 합니다.",
   "en": "Fifteen minutes by bus from Ruifang and the houses of Jiufen stack up the hillside, red lanterns over narrow stone steps and, on a wet day, cloud coming up the valley to the end of the alley. Back down, the Pingxi line links Houtong's cats, the sky lanterns on Shifen's tracks and Jingtong's old coal town. To do both halves in a day, be in Ruifang before nine.",
   "ja": "ルイパン駅からバスで15分上がると、山の坂に家が重なったジウパンが出ます。狭い階段の路地に洪水がかかり、雨が降ると谷の霧が路地の端まで入ります。再び降りて、Pingsy線の電車に乗ると、ホトゥンの猫、スパンの鉄道の天井、ジントンの炭鉱村が一列につながります。 1日に2つの場所をすべて見るには、午前9時前にルイパンに到着する必要があります。",
   "zh": "从瑞芳站乘坐巴士15分钟即可到达九份，这里的房屋依山而建。狭窄的楼梯巷子里挂着红灯，下雨的时候，谷雾就到了巷子的尽头。如果回来坐平溪线火车，侯硐的猫、十分的铁路天灯、京通的煤矿村都在一条线上。如果想一日游完两个地方，需要在上午9点之前到达瑞芳。"
  },
  "transport": {
   "ko": "기차 + 버스 + 핑시선",
   "en": "Train + bus + Pingxi line",
   "ja": "電車+バス+平視線",
   "zh": "火车+巴士+平溪线"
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
    "ko": "비 오는 날 운치",
    "en": "Misty in rain",
    "ja": "雨の日の風情",
    "zh": "一个下雨天"
   },
   {
    "ko": "주말은 붐빔",
    "en": "Crowded weekends",
    "ja": "週末はブームビーム",
    "zh": "周末人潮拥挤"
   }
  ],
  "hub": {
   "ko": "루이팡역 (瑞芳車站)",
   "en": "Ruifang Station",
   "q": "瑞芳車站",
   "note": {
    "ko": "타이베이역에서 구간차로 50분, 이지카드로 NT$50 안팎입니다. 역 앞에서 788·1062번 버스가 지우펀으로 올라가고(15분), 핑시선은 이 역에서 갈아탑니다. 짐은 역 코인로커에 맡기세요 — 지우펀 계단으로 끌고 갈 수 없습니다.",
    "en": "Fifty minutes from Taipei Main on a local train, around NT$50 on an EasyCard. Buses 788 and 1062 leave in front of the station for Jiufen (15 minutes), and the Pingxi line starts here. Leave bags in the station lockers — you cannot wheel them up Jiufen's steps.",
    "ja": "台北駅から区間車で50分、イージーカードでNT$50前後です。駅前から788・1062番バスがジウファンに上がり（15分）、ピン・シソンはこの駅で乗り換えます。荷物は駅コインロッカーに任せてください。",
    "zh": "距离台北车站 50 分钟车程，悠游卡票价约新台币 50 元。车站前搭乘788、1062路公车至九份（15分钟），在此站转乘平溪线。请将行李寄存在车站的投币式储物柜内——您不能将行李拖上九份楼梯。"
   },
   "ja": "ルイパン駅（瑞芳車站）",
   "zh": "瑞芳站"
  },
  "courses": [
   {
    "title": {
     "ko": "지우펀 홍등 골목과 스펀 천등",
     "en": "Jiufen's lantern lanes and a Shifen sky lantern",
     "ja": "ジウパン弘等路地とスパン天灯",
     "zh": "九份红灯巷和十分天灯"
    },
    "meta": {
     "ko": "9곳 · 약 12시간 · 기차 4회",
     "en": "9 stops · about 12 hours · four trains",
     "ja": "9か所・約12時間・電車4回",
     "zh": "9个地点，约12小时，4趟列车"
    },
    "steps": [
     {
      "phase": "start",
      "time": "08:30",
      "name": {
       "ko": "타이베이역 4A 승강장",
       "en": "Taipei Main Station, platform 4A",
       "ja": "台北駅4A乗り場",
       "zh": "台北车站4A站台"
      },
      "q": "台北車站",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "동부 간선(宜蘭 방면) 구간차를 타고 루이팡까지. 앉아서 가려면 4A 승강장에 10분 일찍 서세요. 차 안에서 아침 도시락을 사 먹어도 좋습니다.",
       "en": "Take an east-coast local (towards Yilan) to Ruifang. To get a seat, be on platform 4A ten minutes early. A station lunchbox is a fine breakfast on board.",
       "ja": "東部幹線（宜蘭方面）区間車に乗ってルイパンまで。座って行くには、4A乗り場に10分早く立ってください。お茶の中で朝弁当を買って食べてもいいです。",
       "zh": "乘坐东部干线（宜兰）区间列车至瑞芳。如需入座，请提前10分钟到达4A站台。您还可以购买盒装早餐并在车上享用。"
      }
     },
     {
      "phase": "morning",
      "time": "09:40",
      "name": {
       "ko": "루이팡역 앞 버스",
       "en": "The bus from Ruifang Station",
       "ja": "ルイパン駅前バス",
       "zh": "瑞芳站前公交车"
      },
      "q": "瑞芳火車站 公車站",
      "move": {
       "ko": "기차 50분 + 버스 15분",
       "en": "Train 50 min + bus 15 min",
       "ja": "電車50分＋バス15分",
       "zh": "乘电车50分钟 + 乘巴士15分钟"
      },
      "desc": {
       "ko": "역을 나와 왼쪽 정류장에서 788번(지우펀행)이나 1062번을 탑니다. 산길로 15분, 창밖에 기차역과 바다가 번갈아 보입니다.",
       "en": "Outside the station, the stop on the left takes bus 788 or 1062 up to Jiufen. Fifteen minutes of hill road, with the railway and the sea trading places out of the window.",
       "ja": "駅を出て左の停留所で788番（ジウパン行き）や1062番に乗ります。山道で15分、窓の外に鉄道駅と海が交互に見えます。",
       "zh": "出站后，在左侧站乘坐788路（开往九份）或1062路公交车。上山路15分钟，窗外就可以看到火车站和大海交替出现。"
      }
     },
     {
      "phase": "morning",
      "time": "10:10",
      "name": {
       "ko": "지우펀 계단 골목",
       "en": "Jiufen's stepped lanes",
       "ja": "ジウファン階段の路地",
       "zh": "九份楼梯巷"
      },
      "q": "九份老街",
      "move": {
       "ko": "버스 15분",
       "en": "Bus 15 min",
       "ja": "バス15分",
       "zh": "乘巴士15分钟"
      },
      "desc": {
       "ko": "버스에서 내려 7-11 옆 계단으로 들어가면 豎崎路 골목입니다. 홍등이 줄지어 걸린 계단이 지우펀의 그 사진이고, 10시에는 아직 사진이 깨끗합니다. 오후에는 여기서 걸을 수 없을 만큼 붐빕니다.",
       "en": "Off the bus, take the steps beside the convenience store into Shuchi Road — the lantern-hung staircase that is the picture of Jiufen. At ten it is still clean enough to photograph; by afternoon you can barely walk it.",
       "ja": "バスから降りて7-11横階段に入ると豎崎路路地です。紅灯が並んでいた階段がジウパンのその写真で、10時にはまだ写真が綺麗です。午後はここで歩けないほど賑わいます。",
       "zh": "下车后，走7-11旁边的楼梯，就到了与崎街的小巷。挂满红灯笼的楼梯是九份的照片，十点钟照片依然清晰。下午这里太拥挤了，无法步行。"
      },
      "photo": "jiufen-p3"
     },
     {
      "phase": "lunch",
      "time": "12:20",
      "name": {
       "ko": "지우펀 점심",
       "en": "Lunch in Jiufen",
       "ja": "ジウパンランチ",
       "zh": "九份午餐"
      },
      "q": "九份 芋圓",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "토란 경단(芋圓)과 산나물 요리, 그리고 찻집 한 곳. 계곡 쪽 창가 자리에 앉으면 안개가 골목을 넘어오는 게 보입니다. 찻집은 1인 NT$300 안팎부터.",
       "en": "Taro balls, mountain vegetables, and one teahouse. Take a window seat towards the valley and watch the cloud come over the roofs. Teahouses start around NT$300 a person.",
       "ja": "芋圓と山菜料理、そして茶屋のひとつ。渓谷側の窓辺に座ると霧が路地を越えてくるのが見えます。茶屋は1人NT$300前後から。",
       "zh": "芋头饺子、野菜、茶馆。如果你坐在山谷一侧的窗边，你可以看到小巷里飘来的雾气。茶馆价格每人新台币300元左右起。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "루이팡역 · 핑시선 1일권",
       "en": "Ruifang, and the Pingxi day pass",
       "ja": "ルイパン駅・ピンシー線1日券",
       "zh": "瑞芳站/平溪线1日票"
      },
      "q": "瑞芳車站",
      "move": {
       "ko": "버스 15분",
       "en": "Bus 15 min",
       "ja": "バス15分",
       "zh": "乘巴士15分钟"
      },
      "desc": {
       "ko": "다시 버스로 내려와 역 매표소에서 핑시선 1일권(NT$80)을 삽니다. 이권이면 허우퉁·스펀·징퉁을 마음대로 오르내릴 수 있습니다. 열차는 한 시간에 두세 대입니다.",
       "en": "Bus back down and buy the Pingxi Line one-day pass at the station (NT$80). It lets you hop on and off at Houtong, Shifen and Jingtong; trains run two or three an hour.",
       "ja": "再びバスに降りて駅のチケット売り場で平日1日券（NT$80）を買います。利権なら、ホトゥン・スパン・ジントンを勝手に上下させることができます。列車は1時間に2世代です。",
       "zh": "坐公车下去，到车站售票处买平溪线一日票（新台币80元）。有了这张票，你可以随心所欲地上下猴硐、十分、井筒。每小时有两到三趟火车。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:40",
      "name": {
       "ko": "허우퉁 고양이 마을",
       "en": "Houtong cat village",
       "ja": "ホトゥン猫村",
       "zh": "猴硐猫村"
      },
      "q": "猴硐貓村",
      "move": {
       "ko": "기차 6분",
       "en": "Train 6 min",
       "ja": "電車6分",
       "zh": "乘电车6分钟"
      },
      "desc": {
       "ko": "폐광 마을에 고양이가 사는 곳. 역 위 보행교를 건너면 고양이 다리와 마을 골목이 이어집니다. 간식은 사지 말고, 고양이를 안아 들지 마세요.",
       "en": "A former coal town where the cats stayed. Cross the footbridge over the tracks and the cat bridge leads into the lanes. Do not feed them and do not pick them up.",
       "ja": "廃鉱村に猫が住む場所。駅の上の歩行橋を渡ると、猫の足と村の路地が続きます。おやつは買わず、猫を抱きしめないでください。",
       "zh": "废弃矿村里有猫居住的地方。穿过车站上方的人行天桥后，猫桥与村庄小巷相连。不要购买零食，也不要挑选你的猫。"
      },
      "photo": "jiufen-p2"
     },
     {
      "phase": "afternoon",
      "time": "16:00",
      "name": {
       "ko": "스펀 천등",
       "en": "Shifen sky lanterns",
       "ja": "スパン天灯",
       "zh": "十分天灯"
      },
      "q": "十分老街 天燈",
      "move": {
       "ko": "기차 12분",
       "en": "Train 12 min",
       "ja": "電車12分",
       "zh": "乘电车12分钟"
      },
      "desc": {
       "ko": "철길 위에서 천등을 올립니다. 4면 한 개 NT$250 안팎이고, 면마다 색을 달리해 소원을 적습니다. 기차가 오면 피하고, 다 쓴 천등은 하늘로 올라가는 걸 끝까지 보세요. 폭포까지는 도보 20분.",
       "en": "Lanterns go up from the tracks themselves: around NT$250 for four sides, each in a different colour for a different wish. Step clear when a train comes, and watch yours until it is out of sight. Shifen waterfall is twenty minutes on foot.",
       "ja": "鉄道の上から天灯を上げます。 4面一本NT$250前後で、綿ごとに色を変えて願いを書きます。電車が来たら避け、使い尽くした天灯は空に上がるのを最後まで見てください。滝まで徒歩20分。",
       "zh": "我们在铁轨上放天灯。四面的价格约为新台币250元，每面都有不同的颜色，可以写下你的愿望。避开火车来时，看着用过的天灯升上天空，直到最后。步行20分钟到瀑布。"
      },
      "photo": "jiufen-p1"
     },
     {
      "phase": "evening",
      "time": "17:40",
      "name": {
       "ko": "징퉁 탄광 마을",
       "en": "Jingtong coal town",
       "ja": "京都炭鉱村",
       "zh": "井通煤矿村"
      },
      "q": "菁桐車站",
      "move": {
       "ko": "기차 10분",
       "en": "Train 10 min",
       "ja": "電車10分",
       "zh": "乘电车10分钟"
      },
      "desc": {
       "ko": "핑시선의 종점. 나무 역사와 탄광 폐터널, 그리고 기차가 다니던 흔적이 남아 있습니다. 해 질 무렵 역에 불이 들어오면 영화 세트장 같습니다.",
       "en": "The end of the line: a wooden station, a disused mine tunnel and the marks of the old railway. At dusk, when the station lights come on, it looks like a film set.",
       "ja": "平視線の終点。木の歴史と炭鉱廃トンネル、そして電車が通っていた跡が残っています。夕暮れ時に駅に火が入ると映画セット場のようです。",
       "zh": "平溪线终点站。这里有木制车站、废弃煤矿隧道和火车的痕迹。当车站在黄昏时亮起灯光时，看起来就像是电影场景。"
      }
     },
     {
      "phase": "evening",
      "time": "19:00",
      "name": {
       "ko": "루이팡 저녁",
       "en": "Dinner in Ruifang",
       "ja": "ルイパンディナー",
       "zh": "瑞芳晚餐"
      },
      "q": "瑞芳 美食",
      "move": {
       "ko": "기차 20분",
       "en": "Train 20 min",
       "ja": "電車20分",
       "zh": "乘电车20分钟"
      },
      "desc": {
       "ko": "루이팡 시장 골목에서 龍鳳腿(고기·생선 소시지 튀김)와 番薯粿(고구마 떡)를. 지우펀보다 값이 절반이고 줄도 짧습니다.",
       "en": "In the market lanes: longfengtui, a fried meat-and-fish sausage, and sweet-potato cakes. Half the price of Jiufen and a quarter of the queue.",
       "ja": "ルイパン市場の路地で龍鳳腿（肉・魚のソーセージフライ）と番薯粿（さつまいも餅）を。ジウファンより値が半分でラインも短い",
       "zh": "在瑞芳市场的巷子里吃龙凤腿和番薯粿。价格比九份便宜一半，而且队伍也更短。"
      }
     },
     {
      "phase": "return",
      "time": "20:20",
      "name": {
       "ko": "타이베이역",
       "en": "Taipei Main Station",
       "ja": "台北駅",
       "zh": "台北车站"
      },
      "q": "台北車站",
      "move": {
       "ko": "기차 50분",
       "en": "Train 50 min",
       "ja": "電車50分",
       "zh": "乘电车50分钟"
      },
      "desc": {
       "ko": "루이팡발 타이베이행 구간차는 20시대에 두세 대 있습니다. 놓치면 21시대 막차를 확인하고, 그 뒤에는 지우펀행 버스로 지룽을 거쳐 돌아오는 방법도 있습니다.",
       "en": "Two or three locals leave Ruifang for Taipei around eight. If you miss them, check the last trains at nine; after that, buses via Keelung still run.",
       "ja": "ルイパン発台北行きの区間車は20時代に2世代あります。見逃せば21時代の終車を確認し、その後にはジウパン行きバスで一隻を経て帰る方法もあります。",
       "zh": "20年代有二三趟区间巴士从瑞芳到台北。若错过，可查21:00末班车，再转乘巴士至九份，经基隆返回。"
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
    "emoji": "🍱",
    "dish": {
     "ko": "타이완 철도 도시락",
     "en": "Taiwanese railway lunchbox",
     "ja": "台湾鉄道弁当",
     "zh": "台铁饭盒"
    },
    "note": {
     "ko": "타이베이역 매표소 옆 台鐵便當. 차 안에서 김이 오르는 돼지고기 덮밥.",
     "en": "The TRA lunchbox counter by the ticket hall — pork over rice, still steaming on the train.",
     "ja": "台北駅のチケット売り場の横にある台鐵便當。お茶の中でキムが上がる豚丼。",
     "zh": "台北车站售票处旁边。车上热气腾腾的猪肉饭碗。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍡",
    "dish": {
     "ko": "토란 경단 · 산나물",
     "en": "Taro balls · mountain greens",
     "ja": "トラン団子・山菜",
     "zh": "芋头饺子、野菜"
    },
    "note": {
     "ko": "지우펀 계단 골목의 작은 가게들. 뜨거운 것과 얼음 넣은 것 둘 다 있습니다.",
     "en": "The small shops along Jiufen's steps do them hot and over ice.",
     "ja": "ジウファン階段の路地の小さなお店。熱いものと氷を入れたものの両方があります。",
     "zh": "九份楼梯巷的小商店。他们有热的和冰的。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🥜",
    "dish": {
     "ko": "스펀 땅콩 아이스크림롤",
     "en": "Shifen peanut ice-cream roll",
     "ja": "スパンピーナッツアイスクリームロール",
     "zh": "花生旋冰淇淋卷"
    },
    "note": {
     "ko": "얇은 크레이프에 땅콩가루와 아이스크림, 파슬리까지. 철길 옆에서.",
     "en": "Shaved peanut candy and ice cream in a thin crepe, with coriander — beside the tracks.",
     "ja": "薄いクレープにピーナッツ粉やアイスクリーム、パセリまで。鉄道の横から。",
     "zh": "薄饼配花生粉、冰淇淋和欧芹。紧邻铁轨。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍠",
    "dish": {
     "ko": "룽펑투이 · 고구마 떡",
     "en": "Longfengtui · sweet-potato cake",
     "ja": "龍鳳トイ・サツマイモ餅",
     "zh": "龙凤腿·红薯年糕"
    },
    "note": {
     "ko": "루이팡 시장 골목. 튀김 두 개에 NT$100 안팎.",
     "en": "Ruifang market lanes; two fried things for around NT$100.",
     "ja": "ルイパン市場の路地。 2つの揚げ物にNT$100前後。",
     "zh": "瑞芳市场胡同。两份薯条100元左右。"
    }
   }
  ],
  "photos": [
   {
    "file": "jiufen-cover",
    "cap": {
     "ko": "지우펀 아메이 찻집과 홍등",
     "en": "A-Mei Teahouse and the lanterns, Jiufen",
     "ja": "ジウパンあめい茶屋と紅灯",
     "zh": "九份阿美茶馆和红灯笼"
    }
   },
   {
    "file": "jiufen-p1",
    "cap": {
     "ko": "스펀 철길 위의 천등",
     "en": "A sky lantern on the tracks at Shifen",
     "ja": "スパン鉄道の上の天灯",
     "zh": "十分铁路上方的天灯"
    }
   },
   {
    "file": "jiufen-p2",
    "cap": {
     "ko": "허우퉁 고양이 마을",
     "en": "Houtong cat village",
     "ja": "ホトゥン猫村",
     "zh": "猴硐猫村"
    }
   },
   {
    "file": "jiufen-p3",
    "cap": {
     "ko": "지우펀 豎崎路 계단",
     "en": "The Shuchi Road steps, Jiufen",
     "ja": "ジウファン豎崎路階段",
     "zh": "九份竖崎路楼梯"
    }
   },
   {
    "file": "jiufen-p4",
    "cap": {
     "ko": "핑시선 기차",
     "en": "A Pingxi line train",
     "ja": "ピンシー線電車",
     "zh": "平溪线火车"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "진과스 금광 박물관",
     "en": "Jinguashi Gold Museum",
     "ja": "ジンゴス金鉱博物館",
     "zh": "金瓜石金矿博物馆"
    },
    "q": "黃金博物館",
    "desc": {
     "ko": "지우펀에서 버스 10분. 일본식 광산 사무소와 220kg 금괴. 무료 구역이 넓습니다.",
     "en": "Ten minutes by bus from Jiufen: a Japanese-era mining office and a 220 kg gold bar. Much of it is free.",
     "ja": "ジウパンからバス10分。和風鉱山事務所と220kgの金塊。無料エリアが広いです。",
     "zh": "从九份乘巴士10分钟。日式采矿办公室和220公斤金条。免费区域很大。"
    }
   },
   {
    "name": {
     "ko": "스펀 폭포",
     "en": "Shifen Waterfall",
     "ja": "スパン滝",
     "zh": "十分瀑布"
    },
    "q": "十分瀑布",
    "desc": {
     "ko": "타이완에서 가장 넓은 폭포. 스펀역에서 도보 20분, 무료.",
     "en": "Taiwan's widest waterfall, twenty minutes' walk from Shifen station, free.",
     "ja": "台湾で最も広い滝。スパン駅から徒歩20分、無料。",
     "zh": "台湾最宽的瀑布。十分站步行20分钟，免费。"
    }
   },
   {
    "name": {
     "ko": "지룽 야시장",
     "en": "Keelung Miaokou night market",
     "ja": "地龍夜市",
     "zh": "基隆夜市"
    },
    "q": "基隆廟口夜市",
    "desc": {
     "ko": "루이팡에서 기차 15분. 타이완에서 가장 오래된 야시장 중 하나.",
     "en": "Fifteen minutes by train from Ruifang; one of Taiwan's oldest night markets.",
     "ja": "ルイパンから電車で15分。台湾で最も古いナイトマーケットの一つ。",
     "zh": "从瑞芳乘火车15分钟。台湾最古老的夜市之一。"
    }
   }
  ],
  "tip": {
   "ko": "지우펀은 오전 10시 전이 사진도 걷기도 가장 좋습니다. 주말 오후에는 버스 대기 30분이 기본이고, 비 오는 날 계단은 미끄럽습니다. 핑시선 1일권은 루이팡역에서만 사고, 열차 시각표를 사진으로 찍어 두세요.",
   "en": "Jiufen is best before ten, for both photographs and walking. Weekend afternoons mean thirty-minute bus queues, and the steps are slippery in rain. Buy the Pingxi pass at Ruifang and photograph the timetable.",
   "ja": "ジウファンは午前10時の遷移写真も歩くのに最適です。週末の午後にはバス待ち30分が基本で、雨の日の階段は滑りやすいです。ピンシー線1日券はルイパン駅でのみ買い、列車の時刻表を写真で撮っておいてください。",
   "zh": "九份拍照或散步的最佳时间是上午10点之前。周末下午等公交车要30分钟，雨天楼梯很滑。仅在瑞芳站购买平溪线一日车票，并拍摄火车时刻表。"
  }
 },
 {
  "id": "taichung",
  "emoji": "🎡",
  "region": "central",
  "tint": "#7FB8A6",
  "name": {
   "ko": "타이중",
   "en": "Taichung",
   "ja": "台中",
   "zh": "台中"
  },
  "sub": {
   "ko": "타이중 시내 · 가오메이",
   "en": "Taichung city & Gaomei",
   "ja": "台中市内・高美",
   "zh": "台中市区・高美"
  },
  "tag": {
   "ko": "옛 안과 건물 아이스크림, 그리고 바다 위 일몰",
   "en": "Ice cream in an old eye clinic, sunset over the tidal flats",
   "ja": "旧眼科の建物でアイス、そして海に沈む夕日",
   "zh": "旧眼科楼里的冰淇淋，海上的日落"
  },
  "intro": {
   "ko": "타이중은 타이베이보다 느리고, 밥값이 조금 싸고, 골목이 넓습니다. 옛 안과 건물을 고친 아이스크림 가게에서 시작해 전통시장, 미술관, 젊은 골목 審計新村을 지나면 오후가 됩니다. 해 질 무렵에는 서쪽 바다의 가오메이 습지로 나가 바람개비와 갯벌 위로 지는 해를 보고, 돌아와 펑자 야시장에서 하루를 닫습니다.",
   "en": "Taichung is slower than Taipei, a little cheaper to eat in, and its lanes are wider. Start with ice cream in an old eye clinic, then a traditional market, the fine arts museum and the young shops of Shenji New Village, and the afternoon has gone. At dusk head west to the Gaomei wetlands for wind turbines and sunset over the mudflats, then come back and close the day at Fengjia night market.",
   "ja": "台中は台北より遅く、ご飯の値段が少し安く、路地が広いです。昔の眼科の建物を修理したアイスクリーム店で始まり、伝統市場、美術館、若い路地審計新村を過ぎると午後になります。夕暮れの頃には西海のカオメイ湿地に出て、風雨や干潟の上に負ける海を見て、戻ってパンジャナイトマーケットで一日を閉じます。",
   "zh": "台中比台北慢一点，吃的便宜一点，巷子更宽。从一栋翻新的老眼科大楼里的一家冰淇淋店出发，下午经过一个传统市场、一个美术馆、一条叫审计新村的年轻小巷。黄昏时分，前往西海的高美湿地，观赏风车和滩涂的日落，然后返回，在逢甲夜市结束一天的活动。"
  },
  "transport": {
   "ko": "고속철 + 버스 + 도보",
   "en": "High-speed rail + bus + walking",
   "ja": "高速鉄+バス+徒歩",
   "zh": "高铁+公交+步行"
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
    "ko": "가오메이 일몰",
    "en": "Gaomei at sunset",
    "ja": "カオメイサンセット",
    "zh": "高美日落"
   },
   {
    "ko": "비 적은 겨울",
    "en": "Dry winters",
    "ja": "雨の少ない冬",
    "zh": "冬季少雨"
   }
  ],
  "hub": {
   "ko": "타이중역 (台中車站)",
   "en": "Taichung Station",
   "q": "台中車站",
   "note": {
    "ko": "타이베이에서 고속철로 1시간(NT$700), 고속철 타이중역에서 시내까지는 지하철 綠線으로 20분입니다. 시내 코스는 옛 시가지의 타이중역(대만철도)에서 시작하는 게 편합니다 — 고속철역에서 버스로 25분. 짐은 역 코인로커에.",
    "en": "One hour from Taipei by high-speed rail (NT$700); from the HSR station the Green MRT line reaches the city in twenty minutes. The old-town course works best from the TRA Taichung Station — twenty-five minutes by bus from the HSR station. Leave bags in a station locker.",
    "ja": "台北から高速鉄道1時間（NT$700）、高速鉄台中駅から市内まで地下鉄綠線で20分です。市内コースは、旧市街の台中駅（台湾鉄道）からスタートするのが楽です - 高速鉄道駅からバスで25分。荷物は駅コインロッカーへ。",
    "zh": "从台北搭乘高铁需1小时（新台币700元），从台中高铁站搭乘地铁至市中心需20分钟。从老城区的台铁台中站开始您的市中心之旅非常方便——距离高铁站乘坐巴士 25 分钟。我把行李放在车站的投币式储物柜里。"
   },
   "ja": "台中駅（台中車站）",
   "zh": "台中站"
  },
  "courses": [
   {
    "title": {
     "ko": "옛 시가지에서 가오메이 일몰, 펑자 야시장까지",
     "en": "Old town to Gaomei sunset to Fengjia",
     "ja": "旧市街からカオメイサンセット、パンジャナイトマーケットまで",
     "zh": "从老城区到高美日落和逢甲夜市"
    },
    "meta": {
     "ko": "9곳 · 약 12시간 · 버스 4회",
     "en": "9 stops · about 12 hours · four buses",
     "ja": "9か所・約12時間・バス4回",
     "zh": "9个地点，约12小时，4辆巴士"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:30",
      "name": {
       "ko": "타이중역",
       "en": "Taichung Station",
       "ja": "台中駅",
       "zh": "台中站"
      },
      "q": "台中車站",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "붉은 벽돌의 옛 역사와 새 역사가 나란히 있습니다. 이지카드는 타이베이에서 산 것을 그대로 쓰고, 짐은 코인로커에 맡기세요. 1층 관광안내소에서 가오메이 버스 시간표를 받아 두면 오후가 편합니다.",
       "en": "The old red-brick station and the new one stand side by side. The EasyCard from Taipei works here; leave the bag in a locker. Pick up a Gaomei bus timetable at the tourist desk on the ground floor — it decides your afternoon.",
       "ja": "赤レンガの古い歴史と新しい歴史が並んでいます。イージーカードは台北で買ったものをそのまま使って、荷物はコインロッカーに預けてください。 1階観光案内所で高梅バス時刻表を受け取っておけば午後は楽です。",
       "zh": "红砖的新旧历史并存。使用在台北购买的悠游卡，将行李寄存在投币式储物柜内。如果在一楼旅游咨询中心拿到高美公交时刻表，下午就方便了。"
      }
     },
     {
      "phase": "morning",
      "time": "10:00",
      "name": {
       "ko": "미야하라 아이스크림",
       "en": "Miyahara ice cream",
       "ja": "宮原アイスクリーム",
       "zh": "宫原冰淇淋"
      },
      "q": "宮原眼科",
      "move": {
       "ko": "도보 3분",
       "en": "Walk 3 min",
       "ja": "徒歩3分",
       "zh": "步行3分钟"
      },
      "desc": {
       "ko": "1927년 안과 병원을 고친 가게입니다. 책장처럼 꾸민 벽 안쪽에서 아이스크림을 팔고, 2층은 찻집입니다. 한 컵 NT$180부터, 줄이 길면 2층 찻집으로 바로 올라가도 됩니다.",
       "en": "A 1927 eye clinic turned shop: ice cream served inside walls dressed as bookshelves, a teahouse upstairs. From NT$180 a cup; if the queue is long, go straight up to the teahouse.",
       "ja": "1927年の眼科病院を修理したお店です。本棚のように飾られた壁の内側でアイスクリームを売り、2階は茶屋です。一杯のNT$180から、列が長ければ2階の茶屋にすぐ上がってもいいです。",
       "zh": "这是一家1927年改建为眼科医院的商店。书柜般的墙内出售冰淇淋，二楼是茶室。每杯180元起，如果队伍很长，可以直接去二楼茶室。"
      },
      "photo": "taichung-p4"
     },
     {
      "phase": "morning",
      "time": "11:00",
      "name": {
       "ko": "제2시장",
       "en": "Second Market",
       "ja": "第2市場",
       "zh": "第二市场"
      },
      "q": "第二市場",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "1917년에 문을 연 육각형 시장. 가운데 홀을 둘러싸고 糯米腸(찹쌀 소시지)과 麻醬麵(참깨국수), 肉圓(고기 경단) 노점이 붙어 있습니다. 오전 11시가 가장 활기찹니다.",
       "en": "A hexagonal market from 1917. Stalls ring the central hall — sticky-rice sausage, sesame noodles, meat dumplings. Eleven in the morning is its liveliest hour.",
       "ja": "1917年にオープンした六角形市場。中央ホールを囲み、糯米腸（もち米ソーセージ）と麻醬麵（ゴマ麺）、肉圓（肉団子）の露店が付いています。午前11時が最も活気があります。",
       "zh": "六角市场于1917年开业。中心大厅周围有卖糯米香肠、芝麻面和肉饺子的摊位。上午11点是最忙的时间。"
      }
     },
     {
      "phase": "lunch",
      "time": "12:10",
      "name": {
       "ko": "국립대만미술관",
       "en": "National Taiwan Museum of Fine Arts",
       "ja": "国立台湾美術館",
       "zh": "国立台湾美术馆"
      },
      "q": "國立台灣美術館",
      "move": {
       "ko": "버스 10분",
       "en": "Bus 10 min",
       "ja": "バス10分",
       "zh": "乘巴士10分钟"
      },
      "desc": {
       "ko": "무료 입장(09:00~17:00, 월요일 휴관). 타이완 현대미술을 넓은 홀에 풀어 놓았고, 건물 뒤 공원과 조각마당까지 이어집니다. 점심은 미술관 주변 골목에서 국수 한 그릇으로.",
       "en": "Free (9–5, closed Mondays). Taiwanese modern art across open halls, running out into a sculpture garden behind. Lunch is a bowl of noodles in the lanes around it.",
       "ja": "無料入場（09:00～17:00、月曜日休館）。台湾現代美術を広々としたホールに解放し、建物の裏公園や彫刻庭まで続く。ランチは美術館周辺の路地で麺のボウルへ。",
       "zh": "免费入场（09:00~17:00，周一闭馆）。宽敞的大厅展示台湾当代艺术，一直延伸到建筑后面的公园和雕塑场。午餐时，我在博物馆附近的巷子里吃了一碗面条。"
      }
     },
     {
      "phase": "afternoon",
      "time": "14:00",
      "name": {
       "ko": "審計新村",
       "en": "Shenji New Village",
       "ja": "審計新村",
       "zh": "新村"
      },
      "q": "審計新村",
      "move": {
       "ko": "버스 8분",
       "en": "Bus 8 min",
       "ja": "バス8分",
       "zh": "乘巴士8分钟"
      },
      "desc": {
       "ko": "옛 회계 감사 사무소 숙소를 고친 작은 마을. 2층 난간 아래로 편집숍과 아이스크림집, 커피가 들어와 있고, 주말에는 작은 시장이 섭니다. 30~40분이면 충분합니다.",
       "en": "Old audit-office quarters turned a small village: shops, ice cream and coffee under the first-floor balconies, with a little market at weekends. Thirty or forty minutes is enough.",
       "ja": "旧会計監査事務所の宿を修理した小さな町。 2階手すりの下に編集ショップやアイスクリーム屋、コーヒーが入っていて、週末には小さな市場があります。 30～40分で十分です。",
       "zh": "一个小镇，以前的会计和审计办公室宿舍被翻新。二楼栏杆下有精选商店、冰淇淋店、咖啡店，周末还有一个小市场营业。 30-40分钟就够了。"
      }
     },
     {
      "phase": "afternoon",
      "time": "15:10",
      "name": {
       "ko": "무지개 마을",
       "en": "Rainbow Village",
       "ja": "虹の村",
       "zh": "彩虹村"
      },
      "q": "彩虹眷村",
      "move": {
       "ko": "버스 40분",
       "en": "Bus 40 min",
       "ja": "バス40分",
       "zh": "乘巴士40分钟"
      },
      "desc": {
       "ko": "한 노인이 벽마다 그림을 그려 남긴 옛 군인 마을. 무료, 08:00~18:00. 골목이 좁아 30분이면 다 봅니다. 여기서 가오메이까지는 버스 갈아타기가 번거로우니 택시(약 30분, NT$450 안팎)를 권합니다.",
       "en": "An old veterans' village painted wall by wall by one man. Free, 8 to 6; the lanes are small, so half an hour covers it. Getting from here to Gaomei by bus is a fuss — take a taxi, about thirty minutes and NT$450.",
       "ja": "一人の老人が壁ごとに絵を描いて残した古い兵士の村。無料、08:00～18:00。路地が狭くて30分であればみんな見てください。ここで、カオメイまではバス乗り換えが面倒なのでタクシー（約30分、NT$450前後）をお勧めします。",
       "zh": "一个古老的军事村庄，每面墙上都有一位老人留下的图画。免费，08:00~18:00。巷子很窄，30分钟就能看完所有的东西。由于从这里转乘巴士到高美比较麻烦，建议搭计程车（约30分钟，约新台币450元）。"
      },
      "photo": "taichung-p1"
     },
     {
      "phase": "evening",
      "time": "17:10",
      "name": {
       "ko": "가오메이 습지",
       "en": "Gaomei Wetlands",
       "ja": "カオメイ湿地",
       "zh": "高美湿地"
      },
      "q": "高美濕地",
      "move": {
       "ko": "택시 30분",
       "en": "Taxi 30 min",
       "ja": "タクシー30分",
       "zh": "乘坐出租车 30 分钟"
      },
      "desc": {
       "ko": "바람개비 줄이 바다 쪽으로 서 있고, 나무 보행로가 갯벌 위로 이어집니다. 일몰은 17시 20분 무렵 — 30분 전에 도착해 보행로 끝까지 걸어가세요. 신발은 벗고, 갯벌에 들어가지 않는 게 규칙입니다.",
       "en": "A row of wind turbines facing the sea and a timber boardwalk out over the tidal flats. Sunset is around 17:20 — arrive half an hour early and walk to the end of the boardwalk. Shoes off, and do not step into the mudflat itself.",
       "ja": "風車列が海に向かって立っており、木の歩行路が干潟の上につながります。日没は17時20分頃 - 30分前に到着し、歩行で最後まで歩いてください。靴は脱いで、干潟に入らないのがルールです。",
       "zh": "一排风车面向大海矗立，一条木制走道通向泥滩。日落时间约为 17:20 - 提前 30 分钟抵达并步行至步道尽头。规则是脱鞋，不要进入泥滩。"
      },
      "photo": "taichung-cover"
     },
     {
      "phase": "evening",
      "time": "19:10",
      "name": {
       "ko": "펑자 야시장",
       "en": "Fengjia Night Market",
       "ja": "パンジャナイトマーケット",
       "zh": "逢甲夜市"
      },
      "q": "逢甲夜市",
      "move": {
       "ko": "버스 50분",
       "en": "Bus 50 min",
       "ja": "バス50分",
       "zh": "乘巴士50分钟"
      },
      "desc": {
       "ko": "대학가 옆 골목 야시장. 大腸包小腸(찹쌀 소시지에 돼지 소시지), 炸雞排, 珍珠奶茶가 기본이고 골목마다 새 메뉴가 붙습니다. 18시 이후에는 사람이 많아 30분은 줄에 씁니다.",
       "en": "A night market in the lanes beside a university: sticky-rice sausage wrapped around a pork sausage, fried chicken cutlet, bubble tea — and something new on every lane. After six, budget thirty minutes of queueing.",
       "ja": "大学の隣の路地のナイトマーケット。 大腸包小腸（もち米ソーセージに豚ソーセージ）、炸雞排、珍珠奶茶が基本で、路地ごとに新しいメニューがつきます。 18時以降は人が多く、30分は行に書きます。",
       "zh": "夜市在大学旁边的巷子里。 以大肠包小肠、炸鸡排、珍珠奶茶为基础，每条巷子都增加了新的菜单。 18:00以后人很多，排队30分钟。"
      },
      "photo": "taichung-p3"
     },
     {
      "phase": "return",
      "time": "21:00",
      "name": {
       "ko": "타이중역 · 고속철",
       "en": "Taichung Station or the HSR",
       "ja": "台中駅・高速鉄道",
       "zh": "高铁台中站"
      },
      "q": "台中車站",
      "move": {
       "ko": "버스 25분",
       "en": "Bus 25 min",
       "ja": "バス25分",
       "zh": "乘巴士25分钟"
      },
      "desc": {
       "ko": "펑자에서 타이중역까지 버스로 25분, 고속철역까지는 40분입니다. 타이베이행 고속철 막차는 22시 30분 무렵이니 21시에는 움직이세요.",
       "en": "Twenty-five minutes to Taichung Station by bus, forty to the HSR. The last high-speed train to Taipei leaves around 22:30, so move by nine.",
       "ja": "パンジャから台中駅までバスで25分、高速鉄道駅まで40分です。台北行きの高速鉄道鉄道は22時30分頃なので、21時には移動してください。",
       "zh": "从逢甲乘坐巴士到台中站需要25分钟，到高铁站需要40分钟。最后一班开往台北的高铁发车时间为 22:30 左右，因此请在 21:00 之前抵达。"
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
    "emoji": "🥣",
    "dish": {
     "ko": "따몐깅 · 찹쌀 소시지",
     "en": "Da mian geng · sticky-rice sausage",
     "ja": "たまご・もち米ソーセージ",
     "zh": "大面庆·糯米肠"
    },
    "note": {
     "ko": "굵은 국수에 걸쭉한 국물. 제2시장 안에서.",
     "en": "Thick noodles in a starchy broth, inside the Second Market.",
     "ja": "太い麺にとろみとしたスープ。第2市場の中で。",
     "zh": "浓汤配粗面条。在第二市场。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "마장면 · 고기 경단",
     "en": "Sesame noodles · meat dumpling",
     "ja": "馬場面・肉団子",
     "zh": "麻酱面·肉团子"
    },
    "note": {
     "ko": "타이중 식당은 값이 싸고 양이 많습니다. 1인 NT$120이면 충분.",
     "en": "Taichung portions are generous and cheap — NT$120 covers lunch.",
     "ja": "台中レストランは安くて量が多い。 1人NT$120で十分。",
     "zh": "台中的餐馆价格便宜，而且份量很大。每人120新台币就够了。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🍨",
    "dish": {
     "ko": "아이스크림 · 버블티",
     "en": "Ice cream · bubble tea",
     "ja": "アイスクリーム・バブルティー",
     "zh": "冰淇淋·珍珠奶茶"
    },
    "note": {
     "ko": "미야하라에서 한 컵, 審計新村에서 한 잔.",
     "en": "A cup at Miyahara, a glass at Shenji.",
     "ja": "宮原で一杯、審計新村で一杯。",
     "zh": "宫原一杯，四季新村一杯。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍗",
    "dish": {
     "ko": "치킨커틀릿 · 대장포소장",
     "en": "Chicken cutlet · sausage in rice sausage",
     "ja": "チキンカツレット・大腸包所長",
     "zh": "鸡排·大肠肠"
    },
    "note": {
     "ko": "펑자 야시장 골목에서 하나씩.",
     "en": "One of each along the Fengjia lanes.",
     "ja": "パンジャナイトマーケットの路地で一つずつ。",
     "zh": "一一在逢甲夜市的小巷里。"
    }
   }
  ],
  "photos": [
   {
    "file": "taichung-cover",
    "cap": {
     "ko": "가오메이 습지의 바람개비와 일몰",
     "en": "Wind turbines at sunset, Gaomei",
     "ja": "カオメイ湿地の風雨と日没",
     "zh": "高美湿地的风车和日落"
    }
   },
   {
    "file": "taichung-p1",
    "cap": {
     "ko": "무지개 마을 벽화",
     "en": "The painted walls of Rainbow Village",
     "ja": "虹の村の壁画",
     "zh": "彩虹村壁画"
    }
   },
   {
    "file": "taichung-p2",
    "cap": {
     "ko": "국립대만미술관",
     "en": "The National Taiwan Museum of Fine Arts",
     "ja": "国立台湾美術館",
     "zh": "国立台湾美术馆"
    }
   },
   {
    "file": "taichung-p3",
    "cap": {
     "ko": "펑자 야시장",
     "en": "Fengjia Night Market",
     "ja": "パンジャナイトマーケット",
     "zh": "逢甲夜市"
    }
   },
   {
    "file": "taichung-p4",
    "cap": {
     "ko": "미야하라 옛 안과 건물",
     "en": "Miyahara, the old eye clinic",
     "ja": "宮原旧眼科ビル",
     "zh": "宫原老眼科诊所大楼"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "국가가극원",
     "en": "National Taichung Theater",
     "ja": "国家劇場",
     "zh": "国家歌剧院"
    },
    "q": "臺中國家歌劇院",
    "desc": {
     "ko": "안쪽 벽이 곡면으로 이어진 건물. 로비는 무료로 들어갈 수 있습니다.",
     "en": "A building of curved inner walls; the lobby is free to walk into.",
     "ja": "内壁が曲面につながった建物。ロビーは無料で入ることができます。",
     "zh": "具有弯曲内墙的建筑物。大堂免费进入。"
    }
   },
   {
    "name": {
     "ko": "중서 화훼시장",
     "en": "Zhongshe Flower Market",
     "ja": "中西花市場",
     "zh": "中西花卉市场"
    },
    "q": "中社花市",
    "desc": {
     "ko": "계절마다 꽃밭이 바뀌는 곳. 입장 NT$150 안팎, 사진 찍기 좋습니다.",
     "en": "Flower fields that change with the season; around NT$150 to enter.",
     "ja": "季節ごとに花畑が変わるところ。入場NT$150前後、写真を撮るのに最適です。",
     "zh": "花田随季节变换的地方。门票约新台币150元，非常适合拍照。"
    }
   },
   {
    "name": {
     "ko": "가오메이 대신 우치",
     "en": "Wuqi fishing port",
     "ja": "カオメイの代わりに内",
     "zh": "吴池代替高梅"
    },
    "q": "梧棲漁港",
    "desc": {
     "ko": "가오메이 옆 어항. 해산물 식당이 모여 있어 저녁을 여기서 해도 됩니다.",
     "en": "The fishing port next to Gaomei — seafood restaurants if you would rather eat before the bus back.",
     "ja": "カオメイの隣の漁港。シーフードレストランが集まっているので、夕方をここでもできます。",
     "zh": "高美旁边的渔港。这里有很多海鲜餐厅，所以你可以在这里吃晚餐。"
    }
   }
  ],
  "tip": {
   "ko": "가오메이는 물때와 일몰 시간을 보고 가세요. 겨울 일몰은 17시 10~30분이라 오후 일정을 앞당겨야 합니다. 무지개 마을에서 가오메이까지 버스는 배차가 뜸하니 택시를 섞는 편이 낫습니다.",
   "en": "Time Gaomei to the tide and the sunset — in winter it sets between 17:10 and 17:30, which pulls the afternoon earlier. Buses between Rainbow Village and Gaomei are thin; mix in a taxi.",
   "ja": "カオメイは水の時と夕日の時間を見て行きます。冬の日没は17時10～30分なので、午後の日程を早めなければなりません。レインボー村からカオメイまでバスは乗り物が灸るのでタクシーを混ぜたほうがいいです。",
   "zh": "当您去高美时，请检查潮汐和日落时间。冬季日落时间为晚上 10 点至 30 点，因此您需要提前安排下午的行程。从彩虹眷村到高美的公交车班次很少，所以最好乘坐出租车。"
  }
 },
 {
  "id": "kaohsiung",
  "emoji": "⛴️",
  "region": "south",
  "tint": "#5C9BD1",
  "name": {
   "ko": "가오슝",
   "en": "Kaohsiung",
   "ja": "高雄",
   "zh": "高雄"
  },
  "sub": {
   "ko": "가오슝 항 · 치진 · 롄츠탄",
   "en": "Kaohsiung Harbour, Cijin & Lotus Pond",
   "ja": "高雄港・旗津・蓮池潭",
   "zh": "高雄港・旗津・蓮池潭"
  },
  "tag": {
   "ko": "바다를 건너는 5분, 항구 도시의 하루",
   "en": "Five minutes across the water, a day in a port city",
   "ja": "海を渡る5分、港町の一日",
   "zh": "跨海5分钟，港口城市的一天"
  },
  "intro": {
   "ko": "가오슝은 대만에서 두 번째로 큰 도시이고, 처음부터 끝까지 항구 도시입니다. 롄츠탄 연못가의 용과 호랑이 탑에서 시작해 옛 창고를 고친 駁二 예술특구, 페리로 5분 거리의 치진 섬, 서자만의 일몰, 그리고 류허 야시장까지 하루가 이어집니다. 타이베이보다 확실히 덥고, 그래서 11월에서 3월이 걷기 좋은 계절입니다.",
   "en": "Kaohsiung is Taiwan's second city and a port from end to end. Start at the Dragon and Tiger Pagodas on Lotus Pond, carry on through the warehouses of the Pier-2 art district, cross five minutes of water to Cijin, watch the sun go down at Sizihwan, and finish at Liuhe night market. It is reliably hotter than Taipei, which makes November to March the walking season.",
   "ja": "高雄は台湾で2番目に大きい都市であり、最初から最後までの港町です。連津タン池の龍と虎の塔から始まり、旧倉庫を改装した駁二芸術特区、フェリーで5分の距離の秦津島、西沙湾の日没、そして龍河夜市まで一日が続いています。台北よりもしっかり暑いので、11月から3月が歩きやすい季節です。",
   "zh": "高雄是台湾第二大城市，是一个彻头彻尾的港口城市。这一天从莲池潭畔的龙虎塔开始，继续经过良都艺术区、旧仓库改造、5分钟渡轮可达的旗金岛、西子湾日落和六合夜市。肯定比台北热，所以11月到3月是散步的好季节。"
  },
  "transport": {
   "ko": "지하철 + 페리 + 도보",
   "en": "MRT + ferry + walking",
   "ja": "地下鉄+フェリー+徒歩",
   "zh": "地铁+轮渡+步行"
  },
  "duration": {
   "ko": "약 11시간",
   "en": "About 11 hours",
   "ja": "約11時間",
   "zh": "约11小时"
  },
  "seasons": [
   {
    "ko": "11~3월",
    "en": "November to March",
    "ja": "11～3月",
    "zh": "11月~3月"
   },
   {
    "ko": "항구 야경",
    "en": "Harbour nights",
    "ja": "港の夜景",
    "zh": "港口夜景"
   },
   {
    "ko": "여름은 더움",
    "en": "Hot summers",
    "ja": "夏は暑い",
    "zh": "夏天很热"
   }
  ],
  "hub": {
   "ko": "가오슝역 (高雄車站)",
   "en": "Kaohsiung Main Station",
   "q": "高雄車站",
   "note": {
    "ko": "타이베이에서 고속철로 1시간 35분(NT$1,490)이면 左營에 닿고, 左營에서 지하철 紅線으로 10분이면 가오슝역입니다. 대만철도로 오면 시내 한가운데에 바로 내립니다. 짐은 역 코인로커에.",
    "en": "High-speed rail from Taipei reaches Zuoying in about 1 hour 35 minutes (NT$1,490); the Red MRT line takes ten minutes from there to Kaohsiung Main. TRA trains put you in the middle of town directly. Use the station lockers.",
    "ja": "台北から高速鉄道1時間35分（NT$1,490）で左營に到着し、左營から地下鉄紅線で10分で高雄駅です。台湾鉄道に来ると、市内の真ん中にすぐ降ります。荷物は駅コインロッカーへ。",
    "zh": "从台北出发，搭乘高铁至左站需1小时35分钟（新台币1,490元），从左站搭乘地铁至高雄站需10分钟。如果乘坐台铁，就在市中心下车。我把行李放在车站的投币式储物柜里。"
   },
   "ja": "高雄駅（高雄車站）",
   "zh": "高雄站"
  },
  "courses": [
   {
    "title": {
     "ko": "롄츠탄에서 치진, 서자만 일몰까지",
     "en": "Lotus Pond, Cijin and sunset at Sizihwan",
     "ja": "連鉄からチジン、ソザマン日没まで",
     "zh": "从莲池潭到旗津、西寨湾日落"
    },
    "meta": {
     "ko": "9곳 · 약 11시간 · 지하철 5회 · 페리 1회",
     "en": "9 stops · about 11 hours · five MRT rides, one ferry",
     "ja": "9か所・約11時間・地下鉄5回・フェリー1回",
     "zh": "9 个地点，约 11 小时，5 趟地铁，1 趟渡轮"
    },
    "steps": [
     {
      "phase": "start",
      "time": "09:00",
      "name": {
       "ko": "가오슝역",
       "en": "Kaohsiung Main Station",
       "ja": "高雄駅",
       "zh": "高雄站"
      },
      "q": "高雄車站",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "지하철 紅線으로 左營까지 세 정거장. 이지카드는 그대로 쓰고, 하루 종일 지하철·버스·페리를 오갑니다.",
       "en": "Three stops on the Red line to Zuoying. The same EasyCard covers the MRT, buses and the ferry all day.",
       "ja": "地下鉄紅線で左營まで三駅。イージーカードはそのまま使い、一日中地下鉄・バス・フェリーを行きます。",
       "zh": "乘坐地铁红线向左行驶三站。我就直接用悠游卡，整天乘坐地铁、公交车、轮渡。"
      }
     },
     {
      "phase": "morning",
      "time": "09:35",
      "name": {
       "ko": "롄츠탄 · 용호탑",
       "en": "Lotus Pond · Dragon and Tiger Pagodas",
       "ja": "連邦・龍湖塔",
       "zh": "莲池滩·龙虎塔"
      },
      "q": "蓮池潭 龍虎塔",
      "move": {
       "ko": "지하철 8분 + 도보 15분",
       "en": "MRT 8 min + walk 15 min",
       "ja": "地下鉄8分＋徒歩15分",
       "zh": "地铁8分钟+步行15分钟"
      },
      "desc": {
       "ko": "연못 위로 다리가 이어지고, 용 입으로 들어가 호랑이 입으로 나오는 탑이 서 있습니다. 무료, 08:00~18:00. 아침에는 연못에 사찰이 비치고 산책하는 사람만 있습니다.",
       "en": "Bridges cross the pond to pagodas you enter through a dragon's mouth and leave through a tiger's. Free, 8 to 6. In the morning the temples are mirrored in the water and only walkers are about.",
       "ja": "池の上に橋が続いて、龍口に入り、虎口に出てくる塔が立っています。無料、08:00～18:00。朝は池に寺が映って散歩する人だけがいます。",
       "zh": "潭上有一座桥，一座入龙口、出虎口的塔。免费，08:00~18:00。早晨，寺庙倒映在池塘里，只有人们在行走。"
      },
      "photo": "kaohsiung-p1"
     },
     {
      "phase": "morning",
      "time": "10:50",
      "name": {
       "ko": "춘추각 · 공자묘",
       "en": "Spring and Autumn Pavilion",
       "ja": "春秋角・孔子廟",
       "zh": "春秋阁·夫子庙"
      },
      "q": "春秋閣 高雄",
      "move": {
       "ko": "도보 10분",
       "en": "Walk 10 min",
       "ja": "徒歩10分",
       "zh": "步行10分钟"
      },
      "desc": {
       "ko": "연못 북쪽의 육각 정자 두 채와 다리. 그 옆 공자묘는 붉은 담장에 노란 지붕으로, 사람이 적어 사진이 깨끗합니다.",
       "en": "Two hexagonal pavilions and a zigzag bridge on the north shore; beside them the Confucius Temple, red walls and yellow roof, with few people and clean photographs.",
       "ja": "池の北の六角精子の二つと橋。その横孔子廟は赤いフェンスに黄色い屋根で、人が少なく写真が綺麗です。",
       "zh": "池塘北侧有两座六角亭和一座桥。旁边的夫子庙，红墙黄顶，人少，所以照片清晰。"
      }
     },
     {
      "phase": "lunch",
      "time": "11:50",
      "name": {
       "ko": "옌청 점심",
       "en": "Lunch in Yancheng",
       "ja": "イェンチョンランチ",
       "zh": "盐城午餐"
      },
      "q": "鹽埕 美食",
      "move": {
       "ko": "지하철 15분",
       "en": "MRT 15 min",
       "ja": "地下鉄15分",
       "zh": "乘地铁15分钟"
      },
      "desc": {
       "ko": "오래된 항구 동네입니다. 오리 고기 덮밥, 어묵, 虱目魚(우유고기) 국물이 기본. 골목 국수집은 11시 30분부터 줄이 생깁니다.",
       "en": "The old port neighbourhood: duck rice, fish balls, milkfish soup. The noodle shops in the lanes start queueing at half eleven.",
       "ja": "古い港の近所。鴨肉丼、魚墨、虱目魚（牛乳肉）だしが基本。路地麺は11時30分から行ができます。",
       "zh": "这是一个老港口街区。鸭肉盖饭、鱼饼、虱目鱼汤是基础。巷子面馆从 11:30 起就开始排队。"
      }
     },
     {
      "phase": "afternoon",
      "time": "13:00",
      "name": {
       "ko": "駁二 예술특구",
       "en": "Pier-2 Art Center",
       "ja": "駁二芸術特区",
       "zh": "特别艺术区"
      },
      "q": "駁二藝術特區",
      "move": {
       "ko": "지하철 3분 + 도보 5분",
       "en": "MRT 3 min + walk 5 min",
       "ja": "地下鉄3分＋徒歩5分",
       "zh": "地铁3分钟+步行5分钟"
      },
      "desc": {
       "ko": "항구 창고를 고친 예술 구역. 야외 조형물은 무료로 볼 수 있고, 전시는 대개 NT$100~200입니다. 창고 사이로 경전철이 지나갑니다.",
       "en": "Harbour warehouses turned art district. The outdoor sculptures are free; exhibitions run NT$100–200. The light rail passes between the warehouses.",
       "ja": "港倉庫を修理したアートエリア。屋外造形物は無料で見ることができ、展示は通常NT$100～200です。倉庫の間に軽鉄道が通ります。",
       "zh": "由港口仓库改建而成的艺术区。户外雕塑可免费观赏，展品价格一般为新台币100-200元。轻轨在仓库之间穿过。"
      },
      "photo": "kaohsiung-p2"
     },
     {
      "phase": "afternoon",
      "time": "14:20",
      "name": {
       "ko": "치진 섬",
       "en": "Cijin Island",
       "ja": "チジン島",
       "zh": "旗津岛"
      },
      "q": "旗津",
      "move": {
       "ko": "도보 8분 + 페리 5분",
       "en": "Walk 8 min + ferry 5 min",
       "ja": "徒歩8分+フェリー5分",
       "zh": "步行 8 分钟 + 渡轮 5 分钟"
      },
      "desc": {
       "ko": "鼓山 페리에서 5분, 요금 NT$30(이지카드 가능)입니다. 05:00부터 새벽 2시까지, 5~15분 간격으로 다닙니다. 섬에 내려 자전거를 빌리면(시간당 NT$100 안팎) 해변 길을 한 바퀴 돌 수 있습니다. 해산물 건어물 골목과 등대, 검은 모래 해변이 있습니다.",
       "en": "Five minutes from Gushan pier for NT$30 (EasyCard works), running 5 a.m. to 2 a.m. every 5–15 minutes. Rent a bike on the island (about NT$100 an hour) and ride the coast road: a dried-seafood lane, a lighthouse and a black-sand beach.",
       "ja": "鼓山フェリーから5分、料金NT$30（イージーカード可）です。 05:00から午前2時まで、5～15分間隔でお越しください。島に降りて自転車を借りれば（1時間あたりNT$100前後）、ビーチの道を一周することができます。シーフードの干物の路地や灯台、黒い砂浜があります。",
       "zh": "距潭山渡轮5分钟，票价NT$30（可使用悠游卡）。凌晨 05:00 至 2:00，每 5 至 15 分钟一班。下岛租一辆自行车（每小时新台币100元左右），可以绕着海滩骑一圈。这里有海鲜干巷、灯塔、黑沙滩。"
      },
      "photo": "kaohsiung-p3"
     },
     {
      "phase": "afternoon",
      "time": "16:10",
      "name": {
       "ko": "서자만 · 다구 영국영사관",
       "en": "Sizihwan & the British Consulate",
       "ja": "ソザマン・ダグイギリス領事館",
       "zh": "徐子万和大邱英国领事馆"
      },
      "q": "打狗英國領事館",
      "move": {
       "ko": "페리 5분 + 도보 15분",
       "en": "Ferry 5 min + walk 15 min",
       "ja": "フェリー5分＋徒歩15分",
       "zh": "乘渡轮5分钟+步行15分钟"
      },
      "desc": {
       "ko": "언덕 위 붉은 벽돌 건물(입장 NT$99)에서 항구 입구가 한눈에 보입니다. 그 아래 서자만 해변에서 일몰을 봅니다 — 겨울 일몰은 17시 20분 무렵.",
       "en": "The red-brick consulate on the hill (NT$99) looks straight down the harbour mouth. Below it, Sizihwan beach is the sunset seat — around 17:20 in winter.",
       "ja": "丘の上の赤レンガの建物（エントリーNT $ 99）から港の入り口が一望できます。その下に西ザマンだけがビーチで夕日を見ます - 冬の夕日は17:20頃。",
       "zh": "山上的红砖建筑（门票NT$99）可以清楚地看到港口入口。下面，我在西子湾海滩观看日落——冬季日落时间在 17:20 左右。"
      }
     },
     {
      "phase": "evening",
      "time": "17:50",
      "name": {
       "ko": "광룽 부두 · 항구 야경",
       "en": "Guangrong Pier · harbour lights",
       "ja": "広龍桟橋・港夜景",
       "zh": "广龙码头及港口夜景"
      },
      "q": "光榮碼頭",
      "move": {
       "ko": "경전철 20분",
       "en": "Light rail 20 min",
       "ja": "軽電鉄20分",
       "zh": "乘坐轻轨20分钟"
      },
      "desc": {
       "ko": "경전철로 光榮碼頭에 내리면 85 빌딩과 항구 다리가 불을 켭니다. 바람이 시원하고, 사진 찍기 좋은 자리는 다리 위입니다.",
       "en": "Off the light rail at Guangrong Pier, the 85 Sky Tower and the harbour bridge switch on. The breeze is cool and the bridge is the photograph.",
       "ja": "軽電鉄で光榮碼頭に降りると、85ビルと港橋が点灯します。風が涼しく、写真を撮るのに良い場所は橋の上です。",
       "zh": "当你在轻轨站下车时，85大厦和港口大桥都亮起了灯光。风很凉，桥上是拍照的好地方。"
      }
     },
     {
      "phase": "evening",
      "time": "18:40",
      "name": {
       "ko": "류허 야시장",
       "en": "Liuhe Night Market",
       "ja": "龍河夜市",
       "zh": "六合夜市"
      },
      "q": "六合夜市",
      "move": {
       "ko": "지하철 12분",
       "en": "MRT 12 min",
       "ja": "地下鉄12分",
       "zh": "乘地铁12分钟"
      },
      "desc": {
       "ko": "아름다운 섬(美麗島)역 1번 출구 바로 앞. 파파야 우유, 해산물 죽, 오징어 수프가 유명합니다. 폭이 좁아 한 줄로 서서 먹습니다.",
       "en": "Straight out of Formosa Boulevard station, exit 1. Papaya milk, seafood porridge and squid soup are the standards; it is narrow enough that you eat standing in a line.",
       "ja": "美しい島駅1番出口のすぐ前。パパイヤミルク、シーフードお粥、イカスープが有名です。幅が狭くて一列に立って食べます。",
       "zh": "美丽岛站1号出口前。木瓜牛奶、海鲜粥、鱿鱼汤很有名。店面很窄，所以要排队才能吃。"
      },
      "photo": "kaohsiung-p4"
     },
     {
      "phase": "return",
      "time": "20:30",
      "name": {
       "ko": "가오슝역",
       "en": "Kaohsiung Main Station",
       "ja": "高雄駅",
       "zh": "高雄站"
      },
      "q": "高雄車站",
      "move": {
       "ko": "지하철 5분",
       "en": "MRT 5 min",
       "ja": "地下鉄5分",
       "zh": "乘地铁5分钟"
      },
      "desc": {
       "ko": "紅線으로 두 정거장. 타이베이행 고속철 막차는 左營에서 22시 전후에 끊깁니다. 다음 날 아침 출발이라면 역 근처에 묵는 편이 편합니다.",
       "en": "Two stops on the Red line. The last high-speed train to Taipei leaves Zuoying around ten; if you leave in the morning, stay near the station.",
       "ja": "紅線で2駅。台北行きの高速鉄道終車は左營から22時前後に切れます。翌朝出発なら駅近くに泊まる方が楽です。",
       "zh": "红线上两站。最后一班开往台北的高铁于 22:00 左右在左边出发。如果第二天早上出发的话，住在车站附近比较方便。"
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
    "emoji": "🍚",
    "dish": {
     "ko": "우유고기 죽 · 단백질 수프",
     "en": "Milkfish congee · egg soup",
     "ja": "牛乳肉お粥・たんぱくスープ",
     "zh": "奶肉粥、蛋白汤"
    },
    "note": {
     "ko": "가오슝 아침은 생선으로 시작합니다. 사발에 NT$80 안팎.",
     "en": "Kaohsiung mornings start with fish — around NT$80 a bowl.",
     "ja": "高雄の朝は魚で始まります。ボールにNT$80前後。",
     "zh": "高雄早餐从鱼开始。每碗约新台币80元。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🦆",
    "dish": {
     "ko": "오리 고기 덮밥 · 어묵",
     "en": "Duck rice · fish balls",
     "ja": "鴨肉丼・オオムシ",
     "zh": "鸭肉盖饭·鱼饼"
    },
    "note": {
     "ko": "옌청 골목. 1인 NT$120이면 배부릅니다.",
     "en": "The Yancheng lanes; NT$120 fills you.",
     "ja": "イェンチョン路地。 1人NT$120ならば配ります。",
     "zh": "盐城胡同。每人120新台币就够吃饱了。"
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
     "ko": "큰 그릇 빙수",
     "en": "A bucket of shaved ice",
     "ja": "大きなボウルかき氷",
     "zh": "大碗刨冰"
    },
    "note": {
     "ko": "치진 섬에서 둘이 먹어도 큰 그릇 하나. NT$100 안팎.",
     "en": "On Cijin one bowl feeds two — around NT$100.",
     "ja": "チジン島で二人が食べても大きなボウル一つ。 NT$100 内外。",
     "zh": "旗津岛两人份一大碗。新台币100元左右。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🥤",
    "dish": {
     "ko": "파파야 우유 · 해산물 죽",
     "en": "Papaya milk · seafood porridge",
     "ja": "パパイヤミルク・シーフードお粥",
     "zh": "木瓜牛奶海鲜粥"
    },
    "note": {
     "ko": "류허 야시장. 파파야 우유는 17시 이후가 진합니다.",
     "en": "At Liuhe; the papaya milk is thickest after five.",
     "ja": "龍河夜市。パパイヤミルクは17時以降が濃いです。",
     "zh": "六合夜市。 17:00后木瓜奶变得更浓稠。"
    }
   }
  ],
  "photos": [
   {
    "file": "kaohsiung-cover",
    "cap": {
     "ko": "가오슝 항과 85 빌딩",
     "en": "Kaohsiung harbour and the 85 Sky Tower",
     "ja": "高雄港と85ビル",
     "zh": "高雄港及85大楼"
    }
   },
   {
    "file": "kaohsiung-p1",
    "cap": {
     "ko": "롄츠탄 용호탑",
     "en": "The Dragon and Tiger Pagodas",
     "ja": "連峰龍龍塔",
     "zh": "莲池潭龙虎塔"
    }
   },
   {
    "file": "kaohsiung-p2",
    "cap": {
     "ko": "駁二 예술특구",
     "en": "Pier-2 Art Center",
     "ja": "駁二芸術特区",
     "zh": "特别艺术区"
    }
   },
   {
    "file": "kaohsiung-p3",
    "cap": {
     "ko": "치진 섬 해안",
     "en": "The coast of Cijin",
     "ja": "チジン島の海岸",
     "zh": "旗津岛海岸"
    }
   },
   {
    "file": "kaohsiung-p4",
    "cap": {
     "ko": "류허 야시장",
     "en": "Liuhe Night Market",
     "ja": "龍河夜市",
     "zh": "六合夜市"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "포광산",
     "en": "Fo Guang Shan",
     "ja": "砲鉱山",
     "zh": "普光山"
    },
    "q": "佛光山",
    "desc": {
     "ko": "거대한 불교 사원. 左營에서 버스 40분, 무료지만 반나절이 듭니다.",
     "en": "A vast Buddhist monastery, forty minutes by bus from Zuoying. Free, but it takes half a day.",
     "ja": "巨大な仏教寺院。 左營からバス40分、無料ですが半日がかかります。",
     "zh": "巨大的佛教寺庙。从左边坐公交车40分钟，免费，但是需要半天时间。"
    }
   },
   {
    "name": {
     "ko": "웨이우잉 국립예술문화센터",
     "en": "Weiwuying",
     "ja": "ウェイウイング国立芸術文化センター",
     "zh": "卫武营国家艺术文化中心"
    },
    "q": "衛武營國家藝術文化中心",
    "desc": {
     "ko": "지붕이 하나로 이어진 공연장. 로비와 공원은 무료.",
     "en": "A concert hall under one sweeping roof; lobby and park are free.",
     "ja": "屋根が一つにつながった会場。ロビーと公園は無料。",
     "zh": "一个只有一个屋顶的音乐厅。大堂和公园免费。"
    }
   },
   {
    "name": {
     "ko": "치산",
     "en": "Qishan",
     "ja": "チサン",
     "zh": "奇山"
    },
    "q": "旗山老街",
    "desc": {
     "ko": "바나나의 고장. 옛 거리와 老街 건물이 남아 있습니다.",
     "en": "Banana country, with an old street of colonial-era shopfronts.",
     "ja": "バナナの故障。旧通りと老街の建物が残っています。",
     "zh": "香蕉的分解。古老的街道和老街建筑依然存在。"
    }
   }
  ],
  "tip": {
   "ko": "가오슝은 5~9월에 35도까지 오릅니다. 걷는 코스는 11월~3월에 잡고, 여름에는 오전·저녁으로 나눠 움직이세요. 페리는 이지카드로 탈 수 있고, 치진 섬 자전거는 17시 이후 반납 시간을 확인하세요.",
   "en": "Kaohsiung reaches 35°C from May to September. Plan the walking between November and March, and split summer days into morning and evening. The ferry takes the EasyCard; check the bike return time on Cijin after five.",
   "ja": "高雄は5～9月に35度まで上がります。歩くコースは11月～3月にとり、夏には午前・夕方に分けて動かしてください。フェリーはイージーカードに乗ることができ、チジン島自転車は17時以降の返却時間をご確認ください。",
   "zh": "5月至9月高雄气温升至35度。从 11 月到 3 月参加步行课程，夏季将步行时间分为早上和晚上。可以凭悠游卡乘坐渡轮，查询旗津岛自行车的返程时间为17:00后。"
  }
 },
 {
  "id": "hualien",
  "emoji": "🏔️",
  "region": "east",
  "tint": "#8CB56B",
  "name": {
   "ko": "화롄·타이루거",
   "en": "Hualien & Taroko",
   "ja": "花蓮・太魯閣",
   "zh": "花莲・太鲁阁"
  },
  "sub": {
   "ko": "화롄 · 타이루거 · 치싱탄",
   "en": "Hualien, Taroko & Qixingtan",
   "ja": "花蓮・太魯閣・七星潭",
   "zh": "花莲・太鲁阁・七星潭"
  },
  "tag": {
   "ko": "대리석 협곡 입구에서 태평양 해변까지",
   "en": "From the marble gorge mouth to the Pacific shore",
   "ja": "大理石の峡谷の入口から太平洋の浜辺まで",
   "zh": "从大理石峡谷入口到太平洋海滨"
  },
  "intro": {
   "ko": "화롄은 산과 바다가 10분 거리에서 만나는 곳입니다. 기차에서 내려 버스로 50분이면 타이루거 협곡 입구의 대리석 벽이 나오고, 다시 내려오면 자갈 해변 치싱탄의 태평양이 나옵니다. 다만 2024년 4월 지진 이후 협곡 안쪽 보행로(사카당·옌쯔커우·주취둥·장춘사)는 아직 닫혀 있습니다 — 지금 갈 수 있는 곳을 정확히 알고 가는 게 이 코스의 핵심입니다.",
   "en": "In Hualien the mountains and the sea are ten minutes apart. Forty minutes by bus from the station and you are under the marble walls at the mouth of Taroko Gorge; come back down and the Pacific is at Qixingtan's pebble beach. Note what is closed: since the April 2024 earthquake the inner gorge trails — Shakadang, Yanzikou, Jiuqudong, Changchun Shrine — are still shut, so knowing exactly what is open is the point of this day.",
   "ja": "花蓮は山と海が10分先にあります。電車から降りてバスで50分であれば、タイルガー峡谷の入り口の大理石の壁が出て、また降りると砂利ビーチチシンタンの太平洋が出てきます。ただ、2024年4月の地震以来、峡谷の内側の歩行路（坂堂・イェンツカウ・チュチュン・長春寺）はまだ閉鎖されています。",
   "zh": "花莲是一个山与海交汇的地方，10分钟以内。下车后转乘巴士50分钟，即可到达太鲁阁峡谷入口处的大理石墙。再下来，就到了太平洋的七星潭卵石滩。然而，自2024年4月地震以来，峡谷内的步行道（萨卡当、燕子口、九曲洞和长春寺）仍然关闭——本次课程的关键是确切地知道你现在可以去哪里。"
  },
  "transport": {
   "ko": "기차 + 버스 + 도보",
   "en": "Train + bus + walking",
   "ja": "電車+バス+徒歩",
   "zh": "火车+巴士+步行"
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
    "ko": "비 많은 편",
    "en": "Rainy",
    "ja": "雨のほう",
    "zh": "雨很大"
   },
   {
    "ko": "태풍 후 확인",
    "en": "Check after typhoons",
    "ja": "台風後の確認",
    "zh": "台风过后检查"
   }
  ],
  "hub": {
   "ko": "화롄역 (花蓮車站)",
   "en": "Hualien Station",
   "q": "花蓮車站",
   "note": {
    "ko": "타이베이에서 太魯閣호·普悠瑪호로 2시간, NT$440입니다. 이 열차는 두 주 전부터 예약이 차니 미리 표를 잡으세요. 역 앞에서 台灣好行 310번이 타이루거 방문자센터까지 갑니다. 짐은 역 코인로커에.",
    "en": "Two hours and NT$440 from Taipei on the Taroko or Puyuma Express — these sell out two weeks ahead, so book early. Bus 310 (Taiwan Tourist Shuttle) leaves in front of the station for the Taroko visitor centre. Lockers at the station.",
    "ja": "台北から太魯閣号・普悠瑪号で2時間、NT$440です。この列車は2週間前から予約があったので、あらかじめチケットを取ってください。駅前から台灣好行310番がタイルガー訪問者センターまで行きます。荷物は駅コインロッカーへ。",
    "zh": "从台北乘坐台北水水快线2小时，NT$440。这班火车提前两周就被预订了，所以要提前买票。车站前搭乘台北线310线至太鲁阁游客中心。我把行李放在车站的投币式储物柜里。"
   },
   "ja": "花蓮駅（花蓮車站）",
   "zh": "花莲站"
  },
  "courses": [
   {
    "title": {
     "ko": "타이루거 입구와 치싱탄, 그리고 야시장",
     "en": "Taroko's open mouth, Qixingtan, then the night market",
     "ja": "タイルガーの入り口、チシンタン、ナイトマーケット",
     "zh": "太鲁阁入口、七星潭、夜市"
    },
    "meta": {
     "ko": "8곳 · 약 13시간 · 기차 2회",
     "en": "8 stops · about 13 hours · two trains",
     "ja": "8か所・約13時間・電車2回",
     "zh": "8 个地点，约 13 小时，2 趟列车"
    },
    "steps": [
     {
      "phase": "start",
      "time": "07:30",
      "name": {
       "ko": "타이베이역",
       "en": "Taipei Main Station",
       "ja": "台北駅",
       "zh": "台北车站"
      },
      "q": "台北車站",
      "move": {
       "ko": "출발",
       "en": "Start",
       "ja": "出発",
       "zh": "出发"
      },
      "desc": {
       "ko": "동부 간선 太魯閣호. 창가 오른쪽에 앉으면 란양평야와 태평양이 번갈아 지나갑니다. 차 안에서 도시락을 사 두세요 — 화롄에 닿으면 바로 버스로 갈아타야 합니다.",
       "en": "The Taroko Express down the east coast. Sit on the right for the Lanyang plain and then the Pacific. Buy a lunchbox on board — you change straight to the bus at Hualien.",
       "ja": "東部幹線太魯閣号。窓が右側に座ると、ランヤン平野と太平洋が交互に通過します。車の中でお弁当を買ってください - 花蓮に触れるとすぐにバスに乗り換える必要があります。",
       "zh": "东部干线泰妍线。如果你坐在窗子的右边，兰阳平原和太平洋交替经过。在车上带上盒装午餐——一到达花莲，您就需要转乘巴士。"
      }
     },
     {
      "phase": "morning",
      "time": "09:40",
      "name": {
       "ko": "화롄역 · 310번 버스",
       "en": "Hualien Station · bus 310",
       "ja": "花蓮駅・310番バス",
       "zh": "花莲车站·310路"
      },
      "q": "花蓮車站",
      "move": {
       "ko": "기차 2시간",
       "en": "Train 2 hours",
       "ja": "電車2時間",
       "zh": "乘火车2小时"
      },
      "desc": {
       "ko": "역 앞 정류장에서 310번(타이루거선)을 탑니다. 배차가 1시간 안팎이니 시간표를 먼저 확인하세요. 짐은 역 로커에 맡기고 가벼운 배낭만.",
       "en": "Bus 310 for Taroko leaves from the stop in front of the station, roughly hourly — check the timetable first. Bags in the locker, one light pack.",
       "ja": "駅前の停留所で310番（太鼓通り線）に乗ります。配車が1時間以内であるので、時刻表を最初に確認してください。ジムは駅ロッカーに任せて軽いバックパックだけ。",
       "zh": "在站前站乘坐310路（太鲁阁线）。出发时间约为一个小时，因此请先查看时间表。将行李寄存在车站储物柜，仅携带轻便背包。"
      }
     },
     {
      "phase": "morning",
      "time": "10:50",
      "name": {
       "ko": "타이루거 방문자센터",
       "en": "Taroko Visitor Centre",
       "ja": "タイルガービジターセンター",
       "zh": "樽贺游客中心"
      },
      "q": "太魯閣遊客中心",
      "move": {
       "ko": "버스 50분",
       "en": "Bus 50 min",
       "ja": "バス50分",
       "zh": "乘巴士50分钟"
      },
      "desc": {
       "ko": "대지 위에 전시관·매점·화장실이 모여 있습니다. 08:30~17:00, 매월 둘째 월요일 휴관. 여기서 오늘 열린 보행로 목록을 확인하세요 — 폐쇄 구간이 매달 바뀝니다.",
       "en": "The terrace holds the exhibition hall, a shop and toilets: 8:30 to 5, closed the second Monday of the month. Ask here for today's list of open trails — the closures change month to month.",
       "ja": "大地の上に展示館・売店・トイレが集まっています。 08:30～17:00、毎月第2月曜日休館。ここで今日開いている歩行路のリストを確認してください - 閉鎖区間は毎月変わります。",
       "zh": "场地内聚集了展览馆、商店和卫生间。 08:30~17:00，每月第二个周一闭馆。在这里查看今天开放的步行道列表——封闭路段每月都会变化。"
      }
     },
     {
      "phase": "morning",
      "time": "11:20",
      "name": {
       "ko": "타이루거 대지 보행로",
       "en": "Taroko Terrace trail",
       "ja": "タイルガー大地歩行路",
       "zh": "泰鲁加陆地走道"
      },
      "q": "太魯閣台地步道",
      "move": {
       "ko": "도보 3분",
       "en": "Walk 3 min",
       "ja": "徒歩3分",
       "zh": "步行3分钟"
      },
      "desc": {
       "ko": "방문자센터를 한 바퀴 도는 1km 보행로(부분 개방). 계곡 입구의 대리석 벽이 정면으로 보이고, 원숭이가 가끔 지나갑니다. 음식은 드러내지 말고 먹이를 주지 마세요.",
       "en": "A one-kilometre loop around the terrace, partly open. The marble wall at the gorge mouth fills the view, and macaques sometimes cross. Keep food out of sight and do not feed them.",
       "ja": "訪問者センターを一周する1km歩行路（部分開放）。谷の入り口の大理石の壁が正面に見え、猿が時々通り過ぎます。食べ物は露出せず、餌を与えないでください。",
       "zh": "环绕游客中心的1公里步行道（部分开放）。前面清晰可见山谷入口处的大理石墙，有时会有猴子经过。不要暴露食物或喂食。"
      },
      "photo": "hualien-p1"
     },
     {
      "phase": "lunch",
      "time": "12:20",
      "name": {
       "ko": "점심",
       "en": "Lunch",
       "ja": "ランチ",
       "zh": "午餐"
      },
      "q": "太魯閣遊客中心",
      "move": {
       "ko": "도보 2분",
       "en": "Walk 2 min",
       "ja": "徒歩2分",
       "zh": "步行2分钟"
      },
      "desc": {
       "ko": "방문자센터 매점에서 간단히, 또는 버스로 화롄 시내에 돌아가 扁食(만두 수프) 한 그릇. 협곡 안에는 식당이 거의 없습니다.",
       "en": "Something at the visitor centre shop, or ride back into Hualien for a bowl of wonton soup (扁食). There is almost nothing to eat inside the gorge.",
       "ja": "訪問者センター売店で簡単に、またはバスで花蓮市内に戻り扁食（餃子スープ）した器。峡谷の中にはレストランがほとんどありません。",
       "zh": "在游客中心售货亭快速喝一碗饺子汤，或乘坐巴士返回花莲市中心。峡谷内餐厅很少。"
      }
     },
     {
      "phase": "afternoon",
      "time": "13:10",
      "name": {
       "ko": "得卡倫 보행로",
       "en": "Dekalun trail",
       "ja": "得卡倫歩道",
       "zh": "得卡伦步行道"
      },
      "q": "得卡倫步道",
      "move": {
       "ko": "도보 5분",
       "en": "Walk 5 min",
       "ja": "徒歩5分",
       "zh": "步行5分钟"
      },
      "desc": {
       "ko": "대지에서 산으로 오르는 1.3km 계단길, 고저차 300m. 중간 전망대에서 협곡 입구가 내려다보입니다. 체력이 보통이면 전망대에서 돌아오세요 — 위쪽은 그늘이 적습니다.",
       "en": "A 1.3 km stair climb from the terrace, 300 m of ascent. The middle viewpoint looks down on the gorge mouth; turn around there unless you are fit — there is little shade above it.",
       "ja": "大地から山へ登る1.3km階段、高低車300m。中間展望台から峡谷の入り口を見渡せます。体力が普通の場合は、展望台から戻ってください - 上は日陰が少ないです。",
       "zh": "从陆地到山上有1.3公里的阶梯，高差300米。中间的观景台可以俯瞰峡谷入口。如果您的健康状况一般，请从观景台返回——顶部的阴影较少。"
      }
     },
     {
      "phase": "afternoon",
      "time": "15:10",
      "name": {
       "ko": "치싱탄",
       "en": "Qixingtan",
       "ja": "チシンタン",
       "zh": "七星潭"
      },
      "q": "七星潭",
      "move": {
       "ko": "버스 40분 (화롄역에서 308번)",
       "en": "Bus 40 min (308 from Hualien station)",
       "ja": "バス40分（花蓮駅から308番）",
       "zh": "버스 40분 (화롄역에서 308번)"
      },
      "desc": {
       "ko": "화롄 시내 북쪽의 자갈 해변. 파도가 검은 자갈을 굴리는 소리가 이 해변의 특징입니다. 200m만 들어가도 발목이 잠기니 해변에서는 발만 담그세요.",
       "en": "A pebble beach north of the city where the surf rolls black stones — that sound is the point. The drop is steep: ankle-deep only, right at the edge.",
       "ja": "花蓮のダウンタウンの北の砂利ビーチ。波が黒い小石を転がす音がこのビーチの特徴です。 200mだけ入っても足首がロックされるので、ビーチでは足だけ浸してください。",
       "zh": "花莲市中心以北的圆石滩。海浪拍打黑色卵石的声音是这个海滩的特色。刚走200m脚踝就湿透了，所以只在海滩泡脚。"
      },
      "photo": "hualien-p2"
     },
     {
      "phase": "evening",
      "time": "18:00",
      "name": {
       "ko": "동다먼 야시장",
       "en": "Dongdamen Night Market",
       "ja": "東ダマンナイトマーケット",
       "zh": "东大门夜市"
      },
      "q": "東大門夜市",
      "move": {
       "ko": "버스 20분",
       "en": "Bus 20 min",
       "ja": "バス20分",
       "zh": "乘巴士20分钟"
      },
      "desc": {
       "ko": "원주민 요리 구역과 일반 야시장 구역이 나뉘어 있습니다. 烤魷魚(구운 오징어), 대나무통밥, 剝皮辣椒雞湯(고추 닭탕)을 먹어 보세요. 18시부터 23시.",
       "en": "Split into an indigenous food section and the usual night-market rows: grilled squid, rice in bamboo, and chicken soup with peeled chillies. From 6 p.m. to 11.",
       "ja": "先住民料理エリアと一般ナイトマーケットエリアが分かれています。 烤魷魚（焼きイカ）、竹缶飯、剝皮辣椒雞湯（唐辛子鶏湯）を食べてみてください。 18時から23時。",
       "zh": "分为原住民美食区和一般夜市区。尝试烤鱿鱼（烤鱿鱼）、竹整米饭和剥皮辣椒鸡汤（红辣椒鸡汤）。 18:00 至 23:00。"
      },
      "photo": "hualien-p3"
     },
     {
      "phase": "return",
      "time": "19:40",
      "name": {
       "ko": "화롄역 → 타이베이",
       "en": "Hualien back to Taipei",
       "ja": "花蓮駅→台北",
       "zh": "花莲站 → 台北市"
      },
      "q": "花蓮車站",
      "move": {
       "ko": "버스 15분",
       "en": "Bus 15 min",
       "ja": "バス15分",
       "zh": "乘巴士15分钟"
      },
      "desc": {
       "ko": "야시장에서 역까지 버스 15분. 타이베이행 막차는 20시 전후에 끊기니 미리 표를 확인하세요. 하루 묵는다면 다음 날 아침 清水斷崖로 이어가기 좋습니다.",
       "en": "Fifteen minutes back to the station; the last train to Taipei goes around eight, so check tickets early. Staying the night? Qingshui Cliff is the next morning.",
       "ja": "夜市から駅までバス15分。台北行きの終車は20時前後に切れるので、あらかじめ表を確認してください。一日滞在する場合は、翌朝、清水斷崖につながります。",
       "zh": "从夜市乘坐巴士15分钟即可到达车站。前往台北的末班车于 20:00 左右出发，因此请提前查看车票。如果停留一天的话，第二天早上继续前往贞水断崖也是不错的选择。"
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
    "emoji": "🍱",
    "dish": {
     "ko": "철도 도시락",
     "en": "Railway lunchbox",
     "ja": "鉄道弁当",
     "zh": "铁路饭盒"
    },
    "note": {
     "ko": "기차 안에서. 池上 쌀로 지은 도시락이 유명합니다.",
     "en": "On the train; the Chishang-rice lunchbox is the one to get.",
     "ja": "電車の中で。 池上米で作ったお弁当が有名です。",
     "zh": "在火车上。用池塘里的米制作的饭盒很有名。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🥟",
    "dish": {
     "ko": "편식 (만두 수프)",
     "en": "Bianshi wonton soup",
     "ja": "定食（餃子スープ）",
     "zh": "挑食者（饺子汤）"
    },
    "note": {
     "ko": "화롄 시내의 얇은 만두 수프 한 그릇, NT$80 안팎.",
     "en": "Hualien's thin-skinned wonton soup, around NT$80 a bowl.",
     "ja": "花蓮のダウンタウンの薄い餃子スープのボウル、NT $ 80前後。",
     "zh": "花莲市区一碗薄饺子汤大约需要新台币80元。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🍦",
    "dish": {
     "ko": "땅콩 아이스크림 · 찹쌀떡",
     "en": "Peanut ice cream · mochi",
     "ja": "ピーナッツアイスクリーム・もち米餅",
     "zh": "花生冰淇淋·糯米糕"
    },
    "note": {
     "ko": "화롄의 찹쌀떡(麻糬)은 부드럽고, 땅콩 아이스크림과 잘 맞습니다.",
     "en": "Hualien's mochi is soft, and it goes with peanut ice cream.",
     "ja": "花蓮のもちもちは柔らかく、ピーナッツアイスクリームとよく合います。",
     "zh": "花莲的麻糬松软，与花生冰淇淋很相配。"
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
     "ko": "원주민 요리 · 구운 오징어",
     "en": "Indigenous dishes · grilled squid",
     "ja": "先住民料理・焼きイカ",
     "zh": "乡土美食·烤鱿鱼"
    },
    "note": {
     "ko": "동다먼 야시장 원주민 구역에서.",
     "en": "In the indigenous section at Dongdamen.",
     "ja": "東ダマンナイトマーケット先住民区域で。",
     "zh": "东大门夜市原住民区。"
    }
   }
  ],
  "photos": [
   {
    "file": "hualien-cover",
    "cap": {
     "ko": "칭수이 절벽",
     "en": "Qingshui Cliff",
     "ja": "青島崖",
     "zh": "清水崖"
    }
   },
   {
    "file": "hualien-p1",
    "cap": {
     "ko": "타이루거 협곡 입구",
     "en": "The mouth of Taroko Gorge",
     "ja": "タイルガー峡谷の入り口",
     "zh": "太鲁阁峡谷入口"
    }
   },
   {
    "file": "hualien-p2",
    "cap": {
     "ko": "치싱탄 자갈 해변",
     "en": "Qixingtan's pebble beach",
     "ja": "チシンタン砂利ビーチ",
     "zh": "七星潭圆石滩"
    }
   },
   {
    "file": "hualien-p3",
    "cap": {
     "ko": "동다먼 야시장",
     "en": "Dongdamen Night Market",
     "ja": "東ダマンナイトマーケット",
     "zh": "东大门夜市"
    }
   },
   {
    "file": "hualien-p4",
    "cap": {
     "ko": "리우강 협곡의 대리석 벽",
     "en": "The marble walls of Liwu gorge",
     "ja": "劉川峡谷の大理石の壁",
     "zh": "柳岗峡大理石壁"
    }
   }
  ],
  "also": [
   {
    "name": {
     "ko": "칭수이 절벽 · 충더 전망대",
     "en": "Qingshui Cliff · Chongde viewpoint",
     "ja": "青水崖・チャンダー展望台",
     "zh": "清水断崖和崇德观景台"
    },
    "q": "清水斷崖",
    "desc": {
     "ko": "산벽이 태평양으로 곧장 떨어지는 곳. 신청역에서 택시 15분. 지진·비 후에는 통제될 수 있습니다.",
     "en": "Where the mountain falls straight into the Pacific; fifteen minutes by taxi from Xincheng. Closed after quakes or heavy rain.",
     "ja": "山の壁が太平洋にまっすぐ落ちるところ。申請駅からタクシー15分。地震・雨後には制御されることがあります。",
     "zh": "那里的山壁直入太平洋。从申请站乘坐出租车 15 分钟。地震、雨后可以控制。"
    }
   },
   {
    "name": {
     "ko": "리위탄",
     "en": "Liyu Lake",
     "ja": "リウィタン",
     "zh": "利维坦"
    },
    "q": "鯉魚潭",
    "desc": {
     "ko": "화롄 남쪽의 호수. 자전거로 한 바퀴 40분.",
     "en": "A lake south of town; forty minutes around by bike.",
     "ja": "花蓮南の湖。自転車で1輪40分。",
     "zh": "花莲以南的一个湖。骑自行车40分钟。"
    }
   },
   {
    "name": {
     "ko": "루이수이 온천",
     "en": "Ruisui hot springs",
     "ja": "ルイスイ温泉",
     "zh": "瑞穗温泉"
    },
    "q": "瑞穗溫泉",
    "desc": {
     "ko": "화롄 남부의 온천 마을. 기차로 1시간, 하루 묵을 때.",
     "en": "A hot-spring town an hour south by train — for a night rather than a day.",
     "ja": "花蓮南部の温泉街。電車で1時間、一日泊まる時。",
     "zh": "花莲南部的一个温泉小镇。坐火车1小时，停留一天。"
    }
   }
  ],
  "tip": {
   "ko": "타이루거는 지금 '일부 개방'입니다. 2026년 11월 기준으로 사카당·옌쯔커우·주취둥·장춘사·훠란팅은 폐쇄, 대지 보행로와 더카룬, 톈샹 일부만 열려 있습니다. 天祥은 버스가 없어 차량·투어로만 갈 수 있고, 台8線은 하루 다섯 번(06:30~08:00, 10:00~10:05, 12:00~13:00, 15:00~15:05, 17:00~18:00)만 통행됩니다. 출발 전 관리처의 '公路步道開放' 페이지를 꼭 보세요.",
   "en": "Taroko is only partly open. As of November 2026 Shakadang, Yanzikou, Jiuqudong, Changchun Shrine and Huoran Pavilion are closed; only the terrace trail, Dekalun and parts of Tianxiang are walkable. Tianxiang has no bus — car or tour only — and Route 8 opens five times a day (06:30–08:00, 10:00–10:05, 12:00–13:00, 15:00–15:05, 17:00–18:00). Check the park's road-and-trail page before you go.",
   "ja": "タイルガーは今「一部開放」です。 2026年11月基準で坂堂・イェンツカウ・チュチュン・長春寺・フェランティングは閉鎖、大地歩行路とザカルン、天山一部のみ開かれています。 天祥はバスがなく車両・ツアーでしか行けず、台8線は1日5回（06:30～08:00、10:00～10:05、12:00～13:00、15:00～15:05、17:00～18:00）のみ通行します。出発前に管理先の「公路步道開放」ページをぜひご覧ください。",
   "zh": "Tyrooger 现在“部分开放”。截至2026年11月，萨卡当、燕子口、舟曲洞、长春寺、霍然亭关闭，仅场地走道及德卡润、天香部分开放。没有公交车，只能自驾或旅游前往，台八线每天只发五趟车（06:30~08:00、10:00~10:05、12:00~13:00、15:00~15:05、17:00~18:00）。出发前，请务必查看管理办公室的“公共道路交通管理”页面。"
  }
 }
];

const TASTES = [
 {
  "id": "first",
  "emoji": "🎒",
  "ko": "첫 대만",
  "en": "First visit",
  "ja": "初めての台湾",
  "zh": "初次到访"
 },
 {
  "id": "nightmarket",
  "emoji": "🍢",
  "ko": "야시장",
  "en": "Night market",
  "ja": "夜市",
  "zh": "夜市"
 },
 {
  "id": "tea",
  "emoji": "🍵",
  "ko": "차·골목",
  "en": "Tea & lanes",
  "ja": "茶と路地",
  "zh": "茶与巷弄"
 },
 {
  "id": "lantern",
  "emoji": "🏮",
  "ko": "천등",
  "en": "Lanterns",
  "ja": "天灯",
  "zh": "天灯"
 },
 {
  "id": "hotspring",
  "emoji": "♨️",
  "ko": "온천",
  "en": "Hot spring",
  "ja": "温泉",
  "zh": "温泉"
 },
 {
  "id": "harbour",
  "emoji": "⚓",
  "ko": "항구",
  "en": "Harbour",
  "ja": "港",
  "zh": "港口"
 },
 {
  "id": "family",
  "emoji": "🧺",
  "ko": "가족·체험",
  "en": "Family",
  "ja": "家族・体験",
  "zh": "亲子体验"
 }
];
