/* ==========================================================================
   당장 가볼까? · Japan Day-Trip Courses
   data.js — 5 cities, one 1-day course each (ko / en, ja / zh 는 tools/i18n_build.py)
   --------------------------------------------------------------------------
   Adding a new city: copy one block into CITIES.
   Course steps use phase: start | morning | lunch | afternoon | evening | return
   Every place needs a `q` — the words typed into Google Maps.
   Food entries are dishes only (no shop names), as the user asked.
   ========================================================================== */

const REGIONS = [
  { id: 'all',      ko: '전체', ja: '全体', zh: '全部', en: 'All' },
  { id: 'kanto',    ko: '간토', ja: '関東', zh: '关东', en: 'Kanto' },
  { id: 'kansai',   ko: '간사이', ja: '関西', zh: '关西', en: 'Kansai' },
  { id: 'kyushu',   ko: '규슈', ja: '九州', zh: '九州', en: 'Kyushu' },
  { id: 'hokkaido', ko: '홋카이도', ja: '北海道', zh: '北海道', en: 'Hokkaido' }
];

const UI = {
  ko: {
    brand: '당장 가볼까?',
    brandSub: '바로 출발, 일본 하루 코스',
    kicker: '일본 한 바퀴',
    heroSub: '바로 출발, 일본 하루 코스',
    h1a: '당장',
    h1b: '가볼까?',
    lede: '역에 내려서부터 하루. 도쿄역, 오사카 난바, 교토역, 하카타역, 삿포로역처럼 내리는 자리에서 시작해 저녁 야경까지 이어지는 당일치기 코스로 일본 다섯 도시를, 그리고 온천·료칸, 미식·시장, 야경, 애니메이션 성지, 고도(古都), 첫 일본 여행, 후지산, 홋카이도까지 여덟 가지 테마로 소개합니다. 안쪽에는 그 동네에서 먹는 음식까지 담았어요.',
    dice: '오늘 어디 갈까?',
    share: '공유',
    shareDone: '링크를 복사했어요',
    shareFail: '공유할 수 없어요',
    trust1: '도시 5곳',
    trust2: '도착역에서 시작',
    trust3: '4개 국어',
    pickTitle: '어디로 갈까요?',
    pickSub: '지역으로 골라도 되고, 카드를 눌러 하루 코스를 봐도 좋아요.',
    findTitle: '어디로, 무엇을 하러 갈까요?',
    findLead: '지역 이름이나 하고 싶은 일을 한 단어로 적어 보세요. 취향 칩을 누르면 그 테마의 코스만 남습니다.',
    findPlaceholder: '지역·테마·키워드 — 예: 온천, 교토, 라멘',
    findTaste: '취향으로 고르기',
    findAll: '전체',
    findClear: '지우기',
    findResult: (c, t) => `도시 ${c}곳 · 테마 ${t}가지가 맞습니다`,
    findTasteOnly: (name, t) => `‘${name}’ 테마 ${t}가지 — 아래 테마 코스에서 골라 보세요`,
    findNone: '맞는 곳이 없습니다. “온천”, “라멘”, “야경”처럼 짧게 써 보세요.',
    findNoneCity: '맞는 도시가 없습니다.',
    findNoneTheme: '맞는 테마가 없습니다.',
    pracTitle: '하루 실용 정보',
    pracMove: '이동',
    pracBudget: '예산 (1인, 어림)',
    pracBack: '귀환',
    pracStops: (n) => `${n}곳 · 당일치기`,
    pracNote: '요금과 운행 시간은 출발지·시기에 따라 달라집니다. 떠나기 전에 한 번 더 확인하세요. 식당·카페 이름은 싣지 않습니다.',
    count: (n) => `도시 ${n}곳`,
    viewCourse: '하루 코스 보기',
    start: '출발',
    course: '1일 코스',
    courseOne: '당일치기',
    courseMeta: (n, t) => `${n}곳 · ${t}`,
    hubLabel: '여기서 시작',
    hubNoteDefault: '도착하면 여기서부터 코스가 시작됩니다.',
    google: '구글 지도',
    naver: '애플 지도',
    foodTitle: '이 동네에서 먹는 것',
    foodSub: '식당 이름 대신, 그 동네 사람들이 먹는 음식만 골랐어요.',
    photosTitle: '실제 풍경',
    photosSub: '모두 위키미디어 공용의 실제 촬영 사진입니다.',
    alsoTitle: '시간이 남으면',
    tipTitle: '한 줄 팁',
    credits: '사진 출처',
    creditsTitle: '사진 출처와 라이선스',
    creditsNote: '이 사진들은 위키미디어 공용(Wikimedia Commons)에서 가져왔습니다. 사진마다 촬영자와 라이선스를 적었습니다.',
    close: '닫기',
    back: '목록으로',
    next: '다른 도시',
    home: '처음으로',
    notFound: '없는 도시예요',
    moved: '이동',
    phase: { start: '출발', morning: '오전', lunch: '점심', afternoon: '오후', evening: '저녁', return: '귀환' },
    dayOne: '당일치기 하루 코스',
    langName: '한국어',
    by: '단비랩',
    countryKR: '한국',
    countryJP: '일본',
    countrySG: '싱가포르',
    countryTW: '대만',
    countryVN: '베트남',
    footer: '단비랩이 만든 무료 여행 노트 · 제휴 링크 포함 · 개인정보 수집 없음',
    stripB: '도착하는 역에서 시작합니다.',
    strip: '도쿄역, 난바역, 교토역, 하카타역, 삿포로역처럼 내리는 자리에서 코스가 열리고, 저녁에는 다시 그 역으로 돌아옵니다. 테마 코스도 출발역·공항이 정해져 있어요.',
    booksTitle: '📚 단비랩 여행 책',
    booksSub: '이 사이트에 담은 길과 동네를 더 깊이 다룬 단비랩 전자책입니다.',
    booksShelf: '전체 서가 보기',
    booksSideHint: '여행·일본 체험 전자책',
    booksCount: (n) => `${n}권`,
    bookBuy: '스마트스토어에서 보기',
    bookPages: (p) => `${p}쪽`,
    bookWas: (p) => `정가 ${p}`,
    bookInDetail: '이 코스와 함께 보면 좋은 책',
    bookExcerpt: '맛보기',
    bookAlso: '책 더 보기'
  },
  en: {
    brand: 'Go Now?',
    brandSub: 'Japan on a one-day course',
    kicker: 'A round of Japan',
    heroSub: 'Japan on a one-day course',
    h1a: 'Go',
    h1b: 'now?',
    lede: 'From the station you step out of. One-day courses that begin at Tokyo Station, Namba in Osaka, Kyoto Station, Hakata Station or Sapporo Station and run to the night view — five Japanese cities, plus eight themes: hot springs and ryokan, food markets, night views, anime districts, old capitals, a first trip to Japan, Mount Fuji and Hokkaido. Each course ends with what that town eats.',
    dice: 'Surprise me',
    share: 'Share',
    shareDone: 'Link copied',
    shareFail: 'Could not share',
    trust1: '5 cities',
    trust2: 'Starting at the station',
    trust3: 'Four languages',
    pickTitle: 'Where to?',
    pickSub: 'Filter by region, or open a card to see the whole day.',
    findTitle: 'Where to, and what for?',
    findLead: 'Type a town or the thing you want to do, or press a taste chip to keep only that theme.',
    findPlaceholder: 'Place, theme or keyword — e.g. onsen, Kyoto, ramen',
    findTaste: 'Pick by taste',
    findAll: 'All',
    findClear: 'Clear',
    findResult: (c, t) => `${c} cities · ${t} themes match`,
    findTasteOnly: (name, t) => `‘${name}’ — ${t} theme, see the course below`,
    findNone: 'Nothing matches. Try a short word like “onsen”, “ramen” or “night view”.',
    findNoneCity: 'No city matched.',
    findNoneTheme: 'No theme matched.',
    pracTitle: 'The day at a glance',
    pracMove: 'Getting around',
    pracBudget: 'Budget (per person, rough)',
    pracBack: 'Getting back',
    pracStops: (n) => `${n} stops · one day`,
    pracNote: 'Fares and timetables change with the origin and the season. Check once more before you go. No restaurant or café names are listed.',
    count: (n) => `${n} cities`,
    viewCourse: 'See the day',
    start: 'Start',
    course: '1-day course',
    courseOne: 'One day',
    courseMeta: (n, t) => `${n} stops · ${t}`,
    hubLabel: 'Start here',
    hubNoteDefault: 'This is where your day begins.',
    google: 'Google Maps',
    naver: 'Apple Maps',
    foodTitle: 'What this town eats',
    foodSub: 'No restaurant names — just the dishes locals are known for.',
    photosTitle: 'Real views',
    photosSub: 'Every photograph here was really taken. Sources are Wikimedia Commons.',
    alsoTitle: 'If you have more time',
    tipTitle: 'One tip',
    credits: 'Photo credits',
    creditsTitle: 'Photo credits and licences',
    creditsNote: 'These photographs come from Wikimedia Commons. Photographer and licence are listed for each.',
    close: 'Close',
    back: 'All cities',
    next: 'Another city',
    home: 'Home',
    notFound: 'No such city',
    moved: 'Getting there',
    phase: { start: 'Start', morning: 'Morning', lunch: 'Lunch', afternoon: 'Afternoon', evening: 'Evening', return: 'Return' },
    dayOne: 'One-day course',
    langName: 'English',
    by: 'Danbi Lab',
    ariaMenu: 'Travel menu',
    ariaJump: 'Jump to a city',
    ariaRegion: 'Region',
    ariaLang: 'Language',
    pwaAdd: 'Add to Home Screen',
    countryKR: 'Korea',
    countryJP: 'Japan',
    countrySG: 'Singapore',
    countryTW: 'Taiwan',
    countryVN: 'Vietnam',
    footer: 'A free travel notebook by Danbi Lab · some booking links are affiliate · no data collected',
    stripB: 'Every route starts where you arrive.',
    strip: 'At Tokyo Station, Namba, Kyoto Station, Hakata Station or Sapporo Station — the course opens at the exit you walk out of, and comes back there in the evening.',
    booksTitle: '📚 DanbiLab Books',
    booksSub: 'DanbiLab e-books that go deeper into the routes and towns on this site.',
    booksShelf: 'See all books',
    booksSideHint: 'Travel & Japan experience e-books',
    booksCount: (n) => `${n} books`,
    bookBuy: 'Open on Payhip',
    bookPages: (p) => `${p} pp.`,
    bookWas: (p) => `list ${p}`,
    bookInDetail: 'A DanbiLab book for this course',
    bookExcerpt: 'Excerpt',
    bookAlso: 'More books'
  }
};

const CITIES = [
  /* ----------------------------------------------------------------- TOKYO */
  {
    id: 'tokyo', region: 'kanto', emoji: '🗼', tint: '#FF9E7D',
    name: { ko: '도쿄', ja: '東京', zh: '东京', en: 'Tokyo' },
    sub: { ko: '도쿄도', ja: '東京都', zh: '东京', en: 'Tokyo Metropolis' },
    tag: { ko: '옛 시장과 신사, 그리고 밤의 스카이라인', ja: '昔ながらの市場と神社、夜のスカイライン', zh: '旧市场、神社与夜晚的天际线', en: 'An old market, a shrine, a skyline at night' },
    intro: {
      ko: '도쿄는 하루에 다 볼 수 없는 도시지만, 야마노테선 하나면 충분합니다. 도쿄역에서 시계 방향으로 한 바퀴 돌면서 쓰키지의 아침, 아사쿠사의 부적 냄새, 하라주쿠의 나무 그늘, 신주쿠의 야경까지 담는 코스입니다. 지하철만 갈아타면 동선이 저절로 이어져요.', ja: '東京は一日には見えない都市ですが、山手線一つで十分です。東京駅から時計回りに一輪回りながら築地の朝、浅草のお守りの匂い、原宿の木陰、新宿の夜景まで盛り込むコースです。地下鉄だけ乗り換えると銅線が自然につながります。', zh: '东京是一座一日游不可的城市，但山手线就足够了。从东京站出发，顺时针旋转一圈，包含筑地的早晨、浅草的佛牌香气、原宿的树荫、新宿的夜景。只要换乘地铁，路线就会自动继续。',
      en: 'Tokyo cannot be seen in a day, but one loop on the Yamanote line comes close. Start at Tokyo Station and run clockwise: Tsukiji in the morning, the incense smoke of Asakusa, the trees of Harajuku, the lights of Shinjuku. The subway lines stitch it together for you.'
    },
    seasons: [{ ko: '봄 벚꽃', ja: '春の桜', zh: '春天的樱花', en: 'Cherry blossoms' }, { ko: '가을', ja: '秋', zh: '秋天', en: 'Autumn' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
    transport: { ko: '지하철 + JR + 도보', ja: '地下鉄+JR+徒歩', zh: '地铁+JR+步行', en: 'Subway + JR + walking' },
    duration: { ko: '약 12시간', ja: '約12時間', zh: '约12小时', en: 'About 12 hours' },
    hub: {
      ko: '도쿄역', ja: '東京駅', zh: '东京站', en: 'Tokyo Station', q: '도쿄역',
      note: { ko: '신칸센·JR 야마노테선·마루노우치선이 한자리에서 만납니다. 마루노우치 지하 개찰 안 코인로커에 짐을 맡기고 가볍게 나오세요.', ja: '新幹線・JR山手線・丸ノ内線が一堂に会します。丸の内地下改札内コインロッカーに荷物を預けて軽く出てください。', zh: '新干线、JR山手线、丸之内线在一处交汇。将行李寄存在丸之内地下检票口内的投币式储物柜中，即可轻松出门。', en: 'Shinkansen, the Yamanote line and the Marunouchi subway all meet here. Leave your bag in a locker inside the Marunouchi gates and travel light.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '도쿄역에서 신주쿠 야경까지', ja: '東京駅から新宿夜景まで', zh: '从东京站到新宿夜景', en: 'Tokyo Station to the Shinjuku lights' },
      meta: { ko: '10곳 · 약 12시간 · 지하철 6회', ja: '10ヶ所・約12時間・地下鉄6回', zh: '10个地点，约12小时，乘坐6次地铁', en: '10 stops · about 12 hours · 6 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '도쿄역', ja: '東京駅', zh: '东京站', en: 'Tokyo Station' }, q: '도쿄역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
          desc: { ko: '마루노우치 북쪽 출구로 나오면 붉은 벽돌 역이 정면입니다. 짐을 맡기고 히비야선으로 한 정거장이면 쓰키지.', ja: '丸ノ内北口を出ると赤レンガの駅が正面です。荷物を預けて日比谷線で一駅、築地です。', zh: '从丸之内北口出来，红砖车站就在眼前。寄存行李后坐日比谷线一站就是筑地。', en: 'Leave by the Marunouchi north exit and the red brick station is in front of you. Drop the bag, then one stop on the Hibiya line to Tsukiji.' } },
        { phase: 'morning', time: '09:25', name: { ko: '쓰키지 장외시장', ja: '築地場外市場', zh: '筑地场外市场', en: 'Tsukiji Outer Market' }, q: '쓰키지 장외시장', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
          desc: { ko: '좁은 골목에 참치덮밥집과 타마고야키 노점이 빼곡합니다. 10시가 지나면 줄이 길어지니 첫 끼는 여기서.', ja: '狭い路地にマグロ丼屋と玉子焼きの露店が抜けます。 10時が過ぎると列が長くなるので最初の挟みはここ。', zh: '狭窄的小巷里遍布着金枪鱼盖饭店和玉子烧摊位。十点以后队伍会变长，所以第一顿饭就在这里吃吧。', en: 'Tuna bowls and tamagoyaki stalls packed into narrow lanes. Queues grow after ten, so make this your first meal.', photo: 'tokyo-p1' } },
        { phase: 'morning', time: '10:40', name: { ko: '센소지 · 아사쿠사', ja: '浅草寺・浅草', zh: '浅草寺·浅草', en: 'Sensoji, Asakusa' }, q: '센소지', move: { ko: '지하철 약 20분', ja: '地下鉄約20分', zh: '乘坐地铁约20分钟', en: 'Subway, about 20 min' },
          desc: { ko: '가미나리몬을 지나 나카미세 상점가를 걸어 본당까지. 향로 연기를 몸에 끼얹으면 좋다는 말이 있습니다.', ja: '雷門をくぐり、仲見世通りを歩いて本堂へ。香炉の煙を体にかけるとご利益があると言われています。', zh: '穿过雷门，沿着仲见世商店街走到正殿。据说把香炉的烟往身上拢一拢会有好运。', en: 'Through Kaminarimon, along Nakamise shopping street to the main hall. People say the incense smoke does you good — fan it over yourself.', photo: 'tokyo-p2' } },
        { phase: 'lunch', time: '12:10', name: { ko: '우에노 · 아메요코', ja: '上野・アメ横', zh: '上野·阿美横子', en: 'Ueno & Ameyoko' }, q: '아메요코', move: { ko: '지하철 약 8분', ja: '地下鉄約8分', zh: '乘坐地铁约8分钟', en: 'Subway, about 8 min' },
          desc: { ko: '전쟁 직후 암시장에서 시작한 상점가. 좁은 골목 사이로 라멘집과 해산물 좌판이 이어집니다. 점심은 여기서 한 그릇.', ja: '戦争直後に暗市場で始まった商店街。狭い路地の間には、ラーメン屋とシーフードの座板が続いています。ランチはここで一杯。', zh: '战后开始作为黑市的商店街。狭窄的小巷里遍布拉面馆和海鲜摊位。在这里吃一碗午餐。', en: 'A market that began as a black market after the war — ramen shops and fish stalls in the same narrow street. Lunch is a bowl here.' } },
        { phase: 'afternoon', time: '13:40', name: { ko: '시부야 스크램블 교차로', ja: '渋谷スクランブル交差点', zh: '涩谷 Scramble 十字路口', en: 'Shibuya Scramble Crossing' }, q: '시부야 스크램블 교차로', move: { ko: 'JR 약 30분', ja: 'JR約30分', zh: 'JR 约30分钟', en: 'JR, about 30 min' },
          desc: { ko: '한 번에 수백 명이 건너는 교차로. 역 2층 통로에서 내려다보면 사람의 물결이 가장 잘 보입니다.', ja: '一度に数百人が渡る交差点。駅2階通路を見下ろすと、人の波が一番よく見えます。', zh: '一个十字路口，一次有数百人通过。从车站二楼的通道往下看，最能看到人流。', en: 'Hundreds of people cross at once. The second-floor walkway inside the station is the best place to watch the wave.', photo: 'tokyo-p3' } },
        { phase: 'afternoon', time: '15:00', name: { ko: '하라주쿠 · 메이지 신궁', ja: '原宿・明治神宮', zh: '原宿·明治神宫', en: 'Harajuku & Meiji Jingu' }, q: '메이지 신궁', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
          desc: { ko: '다케시타 거리의 소란을 지나 숲으로 들어가면 소리가 뚝 끊깁니다. 도심 한가운데의 신궁 숲은 하루 중 가장 조용한 구간이에요.', ja: '竹下通りの騒ぎを通り過ぎて森に入ると、音が途切れる。都心の真ん中の神宮の森は一日の中で最も静かな区間です。', zh: '当你穿过喧闹的竹下通，进入森林时，声音就停止了。市中心的新宫森林是一天中最安静的地方。', en: 'Cross Takeshita Street and step into the forest; the noise stops at once. The shrine woods in the middle of the city are the quietest stretch of the day.' } },
        { phase: 'afternoon', time: '16:40', name: { ko: '신주쿠 교엔', ja: '新宿御苑', zh: '新宿御苑', en: 'Shinjuku Gyoen' }, q: '신주쿠 교엔', move: { ko: 'JR 약 5분', ja: 'JR約5分', zh: 'JR 约5分钟', en: 'JR, about 5 min' },
          desc: { ko: '에도 시대 다이묘 정원이 그대로 남은 곳. 입장은 마감 30분 전까지이고 월요일은 쉽니다. 늦으면 다음 코스로 넘어가세요.', ja: '江戸時代の大名庭園がそのまま残る場所。入園は閉園30分前まで、月曜日は休園です。遅れたら次の予定へ。', zh: '江户时代的大名庭园原样保留至今。闭园前30分钟停止入园，周一休园；来不及就直接去下一站。', en: 'A daimyo garden from the Edo period, kept whole. Last entry is 30 minutes before closing and it shuts on Mondays — if you are late, skip to the next stop.' } },
        { phase: 'evening', time: '18:00', name: { ko: '오모이데요코초', ja: 'おもいで横町', zh: '思出横丁', en: 'Omoide Yokocho' }, q: '오모이데요코초', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
          desc: { ko: '신주쿠역 서쪽의 야키토리 골목. 여섯 평 남짓한 가게에 여섯 명이 앉아 꼬치를 굽습니다. 저녁은 여기서.', ja: '新宿駅西口の焼き鳥横丁。6坪ほどの店に6人が座って串を焼きます。夕食はここで。', zh: '新宿站西口的烤鸡串小巷。六坪左右的小店里坐着六个人烤串，晚饭就在这里。', en: 'A lane of yakitori counters west of Shinjuku Station — six seats to a shop, skewers over charcoal. Dinner is here.', photo: 'tokyo-p4' } },
        { phase: 'evening', time: '19:40', name: { ko: '도쿄도청 전망실', ja: '東京都庁展望室', zh: '东京都厅展望室', en: 'Tokyo Metropolitan Government Building' }, q: '도쿄도청 전망실', move: { ko: '도보 약 12분', ja: '徒歩約12分', zh: '步行约12分钟', en: 'Walk, about 12 min' },
          desc: { ko: '무료 전망실이 45층에 있습니다. 날이 맑으면 후지산까지 보이고, 밤에는 서쪽 빌딩숲이 통째로 불을 켭니다.', ja: '無料の展望室が45階にあります。日が晴れると富士山まで見え、夜は西のビルの森が丸ごと火をつけます。', zh: '免费观察室位于45楼。天气晴朗的时候，甚至可以看到富士山，而到了晚上，西侧的建筑林立都被灯光照亮。', en: 'A free observatory on the 45th floor. On a clear day Fuji is out there; at night the whole western skyline switches on.' } },
        { phase: 'return', time: '21:00', name: { ko: '도쿄역', ja: '東京駅', zh: '东京站', en: 'Tokyo Station' }, q: '도쿄역', move: { ko: 'JR 약 20분', ja: 'JR約20分', zh: 'JR 约20分钟', en: 'JR, about 20 min' },
          desc: { ko: '신주쿠에서 야마노테선으로 한 번에 돌아옵니다. 막차는 자정 무렵까지 있지만, 짐 찾을 시간을 생각해 조금 일찍.', ja: '新宿から山手線に一度に戻ります。終車は真夜中頃まであるが、荷物探す時間を考えて少し早め。', zh: '从新宿乘坐山手线一趟返回。最后一班火车在午夜左右出发，但请早点出发，以便有时间领取行李。', en: 'The Yamanote line runs back without a change. Trains go on until around midnight, but leave room to collect your bag.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍣', dish: { ko: '참치덮밥 · 타마고야키', ja: 'マグロ丼・玉子焼', zh: '金枪鱼盖饭·玉子烧', en: 'Tuna bowl · tamagoyaki' }, note: { ko: '쓰키지 시장에서 갓 구운 달걀말이와 함께.', ja: '築地市場で焼きたての卵と一緒に。', zh: '搭配从筑地市场新鲜出炉的蛋卷。', en: 'In Tsukiji, with a skewer of just-cooked rolled egg.' } },
      { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍜', dish: { ko: '라멘 · 우나기', ja: 'ラーメン・うなぎ', zh: '拉面·鳗鱼', en: 'Ramen · unagi' }, note: { ko: '아메요코 골목의 가게는 어디든 줄이 짧습니다.', ja: 'アメ横の路地のお店はどこでも短いです。', zh: '阿美横巷每家商店的排队队伍都很短。', en: 'The Ameyoko lanes all have short queues.' } },
      { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍦', dish: { ko: '크레페 · 멜론빵 · 소프트아이스', ja: 'クレープ・メロンパン・ソフトアイス', zh: '可丽饼、哈密瓜面包、软冰', en: 'Crepe · melon pan · soft ice cream' }, note: { ko: '하라주쿠 다케시타 거리는 간식 거리입니다.', ja: '原宿竹下通りはおやつ通りです。', zh: '原宿竹下通是一条小吃街。', en: 'Takeshita Street in Harajuku is one long snack lane.' } },
      { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍢', dish: { ko: '야키토리 · 오뎅 · 생맥주', ja: '焼き鳥・おでん・生ビール', zh: '烤鸡肉串、关东煮、生啤酒', en: 'Yakitori · oden · draft beer' }, note: { ko: '오모이데요코초의 여섯 평 가게에서.', ja: 'おもいで横町の6坪店で。', zh: '思出横丁6坪店内。', en: 'In a six-seat shop on Omoide Yokocho.' } }
    ],
    photos: [
      { file: 'tokyo-p1', cap: { ko: '쓰키지 장외시장의 아침', ja: '築地場外市場の朝', zh: '筑地场外市场的早晨', en: 'Morning at Tsukiji Outer Market' } },
      { file: 'tokyo-p2', cap: { ko: '아사쿠사 센소지의 가미나리몬', ja: '浅草浅草寺の雷門', zh: '浅草浅草寺的雷门', en: 'Kaminarimon at Sensoji, Asakusa' } },
      { file: 'tokyo-p3', cap: { ko: '시부야 스크램블 교차로', ja: '渋谷スクランブル交差点', zh: '涩谷 Scramble 十字路口', en: 'The Shibuya scramble crossing' } },
      { file: 'tokyo-p4', cap: { ko: '신주쿠 오모이데요코초', ja: '新宿おもいで横町', zh: '新宿思出横丁', en: 'Omoide Yokocho in Shinjuku' } }
    ],
    also: [
      { name: { ko: '도쿄 국립박물관', ja: '東京国立博物館', zh: '东京国立博物馆', en: 'Tokyo National Museum' }, q: '도쿄 국립박물관', desc: { ko: '우에노 공원 안. 비 오는 날의 좋은 선택.', ja: '上野公園内。雨の日の良い選択。', zh: '上野公园内。雨天的好选择。', en: 'Inside Ueno Park — the best choice on a rainy day.' } },
      { name: { ko: '오다이바', ja: 'お台場', zh: '台场', en: 'Odaiba' }, q: '오다이바', desc: { ko: '바다 위로 이어지는 유리온실 같은 거리와 야경.', ja: '海の上に続くガラス温室のような通りと夜景。', zh: '如同玻璃温室般的街道和夜景延伸至大海。', en: 'A waterfront strip of glass and lights.' } },
      { name: { ko: '시모키타자와', ja: '下北沢', zh: '下北泽', en: 'Shimokitazawa' }, q: '시모키타자와', desc: { ko: '골목마다 빈티지숍과 작은 극장, 커피.', ja: '路地ごとにビンテージショップと小さな劇場、コーヒー。', zh: '每条巷子里都有古着店、小剧场、咖啡厅。', en: 'Vintage shops, tiny theatres and coffee in every lane.' } }
    ],
    tip: { ko: '신주쿠 교엔은 월요일 휴무, 입장 마감 30분 전입니다. 센소지는 오전 7시쯤이 사람이 가장 적어요.', ja: '新宿御苑は月曜日休業、入場締切の30分前です。浅草寺は午前7時ごろが一番少ないです。', zh: '新宿御苑每周一闭馆，闭馆前30分钟停止入场。浅草寺早上7点左右人潮最少。', en: 'Shinjuku Gyoen closes on Mondays and stops entry 30 minutes before closing. Sensoji is quietest around seven in the morning.' }
  },

  /* ----------------------------------------------------------------- OSAKA */
  {
    id: 'osaka', region: 'kansai', emoji: '🐙', tint: '#FFC46B',
    name: { ko: '오사카', ja: '大阪', zh: '大阪', en: 'Osaka' },
    sub: { ko: '오사카부', ja: '大阪府', zh: '大阪府', en: 'Osaka Prefecture' },
    tag: { ko: '시장과 성, 그리고 밤의 네온', ja: '市場と城、そして夜のネオン', zh: '市场、城堡与夜晚的霓虹', en: 'A market, a castle, neon after dark' },
    intro: {
      ko: '오사카는 일본에서 가장 시끄럽고 가장 배부른 도시입니다. 난바에서 시작해 구로몬 시장, 오사카성, 신세카이, 그리고 도톤보리까지 미도스지선 한 줄로 이어집니다. 걷는 거리가 짧아 처음 온 사람에게도 편한 코스예요.', ja: '大阪は、日本で最も騒々しくて最も忙しい街です。難波から始まり黒門市場、大阪城、新世海、道頓堀まで御堂筋線一列につながります。歩く距離が短くて初めて来た人にも楽なコースです。', zh: '大阪是日本最喧闹、最繁忙的城市。从难波出发，御堂筋线继续前往黑门市场、大阪城、新世界、道顿堀。步行距离很短，即使是初次来访的游客也能轻松上路。',
      en: 'Osaka is the loudest and best-fed city in Japan. From Namba the Midosuji line alone links Kuromon Market, Osaka Castle, Shinsekai and Dotonbori. The walks are short, which makes it a forgiving first day.'
    },
    seasons: [{ ko: '봄', ja: '春', zh: '春天', en: 'Spring' }, { ko: '가을', ja: '秋', zh: '秋天', en: 'Autumn' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
    transport: { ko: '지하철 + 도보', ja: '地下鉄+徒歩', zh: '地铁+步行', en: 'Subway + walking' },
    duration: { ko: '약 12시간', ja: '約12時間', zh: '约12小时', en: 'About 12 hours' },
    hub: {
      ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station', q: '난바역',
      note: { ko: '미도스지선·난카이선·요쓰바시선이 모이는 자리입니다. 공항에서 오는 난카이 라피트도 여기서 끝나요. 코인로커가 많은 편입니다.', ja: '御堂筋線・南海線・四ツ橋線が集まる場所です。空港から来る南海ラピットもここで終わります。コインロッカーが多い方です。', zh: '这里是御堂筋线、南海线、四桥线的交汇处。从机场出发的南海 Rapi:t 也到此结束。有很多投币式储物柜。', en: 'The Midosuji, Nankai and Yotsubashi lines all meet here, and the Nankai Rapit from the airport ends at this platform. Plenty of lockers.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '구로몬 시장에서 도톤보리 밤까지', ja: '黒門市場から道頓堀の夜まで', zh: '晚上从黑门市场到道顿堀', en: 'Kuromon Market to Dotonbori after dark' },
      meta: { ko: '9곳 · 약 12시간 · 지하철 6회', ja: '9か所・約12時間・地下鉄6回', zh: '9个地点，约12小时，乘坐6次地铁', en: '9 stops · about 12 hours · 6 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station' }, q: '난바역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
          desc: { ko: '13번 출구로 나와 도톤보리 방향이 아니라 남쪽으로 10분 걸으면 구로몬 시장입니다.', ja: '13番出口で出て道頓堀方向ではなく、南へ10分歩くと黒門市場です。', zh: '从13号出口出来，不往道顿堀方向，向南步行10分钟，就能到达黑门市场。', en: 'Take exit 13 and walk ten minutes south — away from Dotonbori — to Kuromon Market.' } },
        { phase: 'morning', time: '09:20', name: { ko: '구로몬 시장', ja: '黒門市場', zh: '黑门市场', en: 'Kuromon Market' }, q: '구로몬 시장', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
          desc: { ko: '580미터 골목에 150개 가게가 붙어 있습니다. 참치·성게·가리비를 그 자리에서 구워 먹는 아침.', ja: '580メートルの路地に150店があります。マグロ・ウニ・ホタテをその場で焼いて食べる朝。', zh: '580米的小巷里有150家商店。早餐有金枪鱼、海胆、扇贝等现场烤制。', en: 'Five hundred metres of lane with 150 shops. Tuna, sea urchin and scallops grilled in front of you — this is breakfast.', photo: 'osaka-p1' } },
        { phase: 'morning', time: '10:40', name: { ko: '오사카성', ja: '大阪城', zh: '大阪城', en: 'Osaka Castle' }, q: '오사카성', move: { ko: '지하철 약 20분', ja: '地下鉄約20分', zh: '乘坐地铁约20分钟', en: 'Subway, about 20 min' },
          desc: { ko: '해자 둘레를 한 바퀴 돌면 성이 물 위에 떠 있는 것처럼 보입니다. 천수각은 8층, 위층에서 시내가 내려다보입니다.', ja: '堀の周りを一周すると、城が水の上に浮いているように見えます。天守閣は8階、上階から市内を見渡せます。', zh: '如果你绕着护城河走一圈，城堡就像漂浮在水面上一样。天守阁共有8层，上层可以俯瞰整个城市。', en: 'Walk the moat once and the keep seems to float. Eight floors up, the city opens below you.', photo: 'osaka-p2' } },
        { phase: 'lunch', time: '12:40', name: { ko: '신세카이', ja: '新世海', zh: '新世界', en: 'Shinsekai' }, q: '신세카이', move: { ko: '지하철 약 15분', ja: '地下鉄約15分', zh: '乘坐地铁约15分钟', en: 'Subway, about 15 min' },
          desc: { ko: '1912년의 놀이터를 닮은 동네. 쿠시카츠 가게가 줄지어 있고, 츠텐카쿠 탑 아래에서 점심을 먹습니다.', ja: '1912年の遊び場に似た近所。釧勝店が並んでいて、通天閣の塔の下でランチを食べます。', zh: '1912年类似游乐场的街区。炸串店鳞次栉比，我们在通天阁下吃了午饭。', en: 'A district that still looks like its 1912 amusement park. Kushikatsu shops in a row, lunch under Tsutenkaku tower.', photo: 'osaka-p3' } },
        { phase: 'afternoon', time: '14:00', name: { ko: '아베노 하루카스', ja: 'あべのハルカス', zh: '阿倍野遥', en: 'Abeno Harukas' }, q: '아베노 하루카스', move: { ko: '지하철 약 5분', ja: '地下鉄約5分', zh: '乘坐地铁约5分钟', en: 'Subway, about 5 min' },
          desc: { ko: '300미터 전망대. 오후에는 서쪽으로 오사카만이 보이고, 맑으면 아카시대교까지 이어집니다.', ja: '300メートル展望台。午後には西に大阪湾が見え、澄んだら明石大橋まで続きます。', zh: '300米观景台。下午向西可以看到大阪湾，天气晴朗的话可以一直延伸到明石桥。', en: 'A 300-metre deck. In the afternoon Osaka Bay lies west, and on clear days the Akashi bridge.' } },
        { phase: 'afternoon', time: '15:40', name: { ko: '나카노시마', ja: '中之島', zh: '中之岛', en: 'Nakanoshima' }, q: '나카노시마', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
          desc: { ko: '두 강 사이의 섬. 붉은 벽돌 시청과 오래된 은행 건물 사이로 강바람이 지나갑니다. 커피 한 잔 쉬어 가기 좋아요.', ja: '2つの川の間の島。赤レンガの市庁舎と古い銀行の建物の間に川の風が通過します。一杯のコーヒーは休むのが好きです。', zh: '两条河流之间的岛屿。红砖市政厅和旧银行大楼之间吹过河风。喝杯咖啡休息一下真是太好了。', en: 'An island between two rivers, with a red brick city hall and old bank buildings. A good place to sit with a coffee.' } },
        { phase: 'evening', time: '17:00', name: { ko: '우메다 공중정원', ja: '梅田公衆庭園', zh: '梅田水上花园', en: 'Umeda Sky Building' }, q: '우메다 공중정원', move: { ko: '지하철 약 5분', ja: '地下鉄約5分', zh: '乘坐地铁约5分钟', en: 'Subway, about 5 min' },
          desc: { ko: '두 빌딩을 이은 옥상 정원. 해 질 무렵에 올라가면 도시가 천천히 불을 켜는 걸 볼 수 있습니다.', ja: '二つの建物を結ぶ屋上庭園。夕暮れ時に登ると、街がゆっくりと点灯しているのがわかります。', zh: '连接两座建筑物的屋顶花园。如果你在日落时分上去，你可以看到这座城市慢慢亮起来。', en: 'A rooftop garden bridging two towers. Go up at dusk and watch the city light itself slowly.' } },
        { phase: 'evening', time: '18:40', name: { ko: '도톤보리', ja: '道頓堀', zh: '道顿堀', en: 'Dotonbori' }, q: '도톤보리', move: { ko: '지하철 약 8분', ja: '地下鉄約8分', zh: '乘坐地铁约8分钟', en: 'Subway, about 8 min' },
          desc: { ko: '글리코 간판 앞은 늘 사진 찍는 사람들로 가득합니다. 강 건너 다리 위가 가장 잘 나오는 자리.', ja: 'グリコの看板の前はいつも写真を撮る人でいっぱいです。川を渡って橋の上が一番よく出る席。', zh: '格力高的招牌上总是挤满了拍照的人。最好的位置是在河对岸的桥上。', en: 'The Glico sign is always crowded with people taking the same photo. The bridge across the canal is the angle.', photo: 'osaka-p4' } },
        { phase: 'return', time: '20:40', name: { ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station' }, q: '난바역', move: { ko: '도보 약 8분', ja: '徒歩約8分', zh: '步行约8分钟', en: 'Walk, about 8 min' },
          desc: { ko: '도톤보리에서 걸어서 돌아옵니다. 막차 전에 짐 찾고 여유 있게.', ja: '道頓堀から歩いて帰ります。最後の車の前に荷物を探して余裕があります。', zh: '从道顿堀步行回来。慢慢来，在末班车之前领取行李。', en: 'Walk back from Dotonbori. Collect the bag well before the last train.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🐟', dish: { ko: '해산물덮밥 · 가리비구이', ja: 'シーフード丼・ホタテ焼き', zh: '海鲜盖饭·烤扇贝', en: 'Seafood bowl · grilled scallops' }, note: { ko: '구로몬 시장에서 서서 먹는 아침.', ja: '黒門市場に立って食べる朝。', zh: '在黑门市场吃早餐。', en: 'Eaten standing up in Kuromon Market.' } },
      { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍢', dish: { ko: '쿠시카츠', ja: 'クシカツ', zh: '炸串', en: 'Kushikatsu' }, note: { ko: '소스는 한 번만. 두 번 찍으면 안 됩니다.', ja: 'ソースは一度だけ。 2回撮ってはいけません。', zh: '只打一次酱。不要吃两次。', en: 'One dip only — the sauce is shared, so never twice.' } },
      { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🐙', dish: { ko: '타코야키 · 551 호르몬', ja: 'たこ焼き・551ホルモン', zh: '章鱼烧·551激素', en: 'Takoyaki · 551 pork buns' }, note: { ko: '도톤보리 골목의 뜨거운 것부터.', ja: '道頓堀路地の熱いものから。', zh: '先从道顿堀胡同的热门事物说起。', en: 'Something hot from a Dotonbori lane.' } },
      { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🥞', dish: { ko: '오코노미야키 · 모던야키 · 생맥주', ja: 'お好み焼き・モダン焼き・生ビール', zh: '御好烧、现代烧、生啤酒', en: 'Okonomiyaki · modan-yaki · draft beer' }, note: { ko: '철판 앞자리에 앉으면 만드는 걸 보며 먹습니다.', ja: '鉄板の前に座ると作るのを見ながら食べます。', zh: '如果你坐在铁板前，你可以观看它的制作过程并吃它。', en: 'Sit at the griddle and watch it being made.' } }
    ],
    photos: [
      { file: 'osaka-p1', cap: { ko: '구로몬 시장의 해산물', ja: '黒門市場のシーフード', zh: '黑门市场的海鲜', en: 'Seafood at Kuromon Market' } },
      { file: 'osaka-p2', cap: { ko: '오사카성 천수각', ja: '大阪城天守閣', zh: '大阪城天守阁', en: 'The keep of Osaka Castle' } },
      { file: 'osaka-p3', cap: { ko: '신세카이와 츠텐카쿠', ja: '新世界と通天閣', zh: '新世界和通天阁', en: 'Shinsekai and Tsutenkaku' } },
      { file: 'osaka-p4', cap: { ko: '도톤보리 강변의 밤', ja: '道頓堀川沿いの夜', zh: '道顿堀河畔的夜景', en: 'Dotonbori at night' } }
    ],
    also: [
      { name: { ko: '가이유칸', ja: '海遊館', zh: '海游馆', en: 'Osaka Aquarium Kaiyukan' }, q: '가이유칸', desc: { ko: '고래상어가 도는 거대한 수조. 비 오는 날 대안.', ja: 'ジンベエザメが回る巨大な水槽。雨の日の代替。', zh: '一个巨大的水箱里装满了鲸鲨。雨天的替代方案。', en: 'A tank big enough for whale sharks — the rainy-day plan.' } },
      { name: { ko: '나카자키초', ja: '中崎町', zh: '中崎町', en: 'Nakazakicho' }, q: '나카자키초', desc: { ko: '우메다 옆의 오래된 골목, 작은 카페와 잡화점.', ja: '梅田の隣の古い路地、小さなカフェや雑貨店。', zh: '梅田旁边的一条老巷子，有小咖啡馆和杂货店。', en: 'Old lanes beside Umeda, with tiny cafés and shops.' } },
      { name: { ko: '미노오 폭포', ja: 'みのお滝', zh: '箕面瀑布', en: 'Minoo Falls' }, q: '미노오 폭포', desc: { ko: '시내에서 30분, 단풍 든 계곡 산책로.', ja: '市内から30分、紅葉のある谷の遊歩道。', zh: '距离市中心30分钟路程，一条小径穿过满是秋叶的山谷。', en: 'Thirty minutes out: a maple gorge and a waterfall walk.' } }
    ],
    tip: { ko: '오사카성 천수각은 9시부터, 입장 마감은 16시 30분입니다. 구로몬 시장은 오후 5시면 대부분 문을 닫아요.', ja: '大阪城天守閣は9時から、入場締切は16時30分です。黒門市場は午後5時ならほとんど閉まります。', zh: '大阪城天守阁开放时间为9:00，最后入场时间为16:30。黑门市场大多在下午5点关门。', en: 'Osaka Castle opens at nine and stops entry at 4:30 p.m. Most of Kuromon Market shuts by five.' }
  },

  /* ----------------------------------------------------------------- KYOTO */
  {
    id: 'kyoto', region: 'kansai', emoji: '⛩️', tint: '#9BD3C4',
    name: { ko: '교토', ja: '京都', zh: '京都', en: 'Kyoto' },
    sub: { ko: '교토부', ja: '京都府', zh: '京都府', en: 'Kyoto Prefecture' },
    tag: { ko: '천 개의 도리이와 천 년의 골목', ja: '千の鳥居と千年の路地', zh: '千座鸟居与千年的巷子', en: 'A thousand gates and a thousand years of lanes' },
    intro: {
      ko: '교토는 아침 일찍 움직이는 사람이 이깁니다. 8시 반에 후시미 이나리를 오르면 아직 아무도 없고, 그 뒤로 도후쿠지와 기요미즈데라, 니시키 시장, 폰토초까지 걸어서 이어집니다. 버스보다 지하철과 도보가 빠른 도시예요.', ja: '京都は朝早く動く人が勝ちます。 8時半に伏見稲荷を登るとまだ誰もいないし、その後に東福寺や清水寺、錦市場、ポント町まで歩いていきます。バスより地下鉄や徒歩が早い都市です。', zh: '在京都，清晨行动的人获胜。 8点30分爬上伏见稻荷，那里还没有人，然后步行到东福寺、清水寺、锦市场、先斗町。这是一个地铁和步行都比公交车快的城市。',
      en: 'In Kyoto the early walker wins. Climb Fushimi Inari at half past eight and you have it to yourself; after that Tofukuji, Kiyomizudera, Nishiki Market and Pontocho follow on foot. Here the subway and your legs beat the buses.'
    },
    seasons: [{ ko: '봄 벚꽃', ja: '春の桜', zh: '春天的樱花', en: 'Cherry blossoms' }, { ko: '가을 단풍', ja: '秋の紅葉', zh: '秋天的树叶', en: 'Autumn leaves' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
    transport: { ko: 'JR + 지하철 + 도보', ja: 'JR+地下鉄+徒歩', zh: 'JR+地铁+步行', en: 'JR + subway + walking' },
    duration: { ko: '약 11시간', ja: '約11時間', zh: '约11小时', en: 'About 11 hours' },
    hub: {
      ko: '교토역', ja: '京都駅', zh: '京都站', en: 'Kyoto Station', q: '교토역',
      note: { ko: '신칸센과 JR, 지하철 가라스마선이 만납니다. 관광 안내소에서 버스 1일권 대신 지하철·도보 동선을 확인하세요.', ja: '新幹線とJR、地下鉄烏丸線が出会います。観光案内所でバス1日券の代わりに地下鉄・徒歩銅線を確認してください。', zh: '新干线、JR、地铁乌丸线在此交汇。无需购买一日巴士通行证，而是在旅游信息中心查看地铁和步行路线。', en: 'Shinkansen, JR and the Karasuma subway meet here. At the tourist desk, ask for a subway-and-walking route rather than a bus pass.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '후시미 이나리에서 폰토초까지', ja: '伏見稲荷からポント町まで', zh: '从伏见稻荷到先斗町', en: 'Fushimi Inari to Pontocho' },
      meta: { ko: '8곳 · 약 11시간 · 도보 9km', ja: '8ヶ所・約11時間・徒歩9km', zh: '8个地点，约11小时，步行9公里', en: '8 stops · about 11 hours · 9 km on foot' },
      steps: [
        { phase: 'start', time: '08:30', name: { ko: '교토역', ja: '京都駅', zh: '京都站', en: 'Kyoto Station' }, q: '교토역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
          desc: { ko: '나라선으로 두 정거장, 후시미이나리역까지 5분입니다. 이 시간이면 도리이 앞이 거의 비어 있어요.', ja: '奈良線で両駅、伏見稲荷駅まで5分です。この時間なら鳥居の前がほぼ空になります。', zh: '乘坐奈良线两站，5分钟即可到达伏见稻荷站。此时，鸟居前面几乎空无一人。', en: 'Two stops and five minutes on the Nara line to Fushimi-Inari. At this hour the gates are almost empty.' } },
        { phase: 'morning', time: '09:00', name: { ko: '후시미 이나리 대사', ja: '伏見稲荷大使', zh: '伏见稻荷大使', en: 'Fushimi Inari Taisha' }, q: '후시미 이나리 대사', move: { ko: 'JR 약 5분', ja: 'JR約5分', zh: 'JR 约5分钟', en: 'JR, about 5 min' },
          desc: { ko: '센본도리이는 실제로 만 개가 넘습니다. 전부 오르면 왕복 두 시간, 사쿠라다니까지 40분이면 충분히 좋은 전망이 나옵니다.', ja: '千本通りは実際には1つ以上です。全部上がると往復2時間、桜谷まで40分で十分な景色が出ます。', zh: '实际上有超过10,000个千本鸟居。如果一路爬上去，往返两个小时就可以看到不错的景色，或者40分钟就可以到达樱谷。', en: 'There really are more than ten thousand gates. The full loop takes two hours; forty minutes up to Sakuradani already gives you the view.', photo: 'kyoto-p1' } },
        { phase: 'morning', time: '10:40', name: { ko: '도후쿠지', ja: '東福寺', zh: '东福寺', en: 'Tofukuji' }, q: '도후쿠지', move: { ko: 'JR 약 10분', ja: 'JR約10分', zh: 'JR 约10分钟', en: 'JR, about 10 min' },
          desc: { ko: '츠텐교에서 계곡을 내려다보는 다리. 가을 단풍철에는 아침 8시 반에 문을 열 만큼 사람이 많습니다.', ja: '通天橋から渓谷を見下ろす橋。秋の紅葉には朝8時半に扉を開くほど人が多いです。', zh: '从通天桥俯瞰山谷的桥梁。红叶季节，人潮很多，早上8点30分就开门了。', en: 'The Tsutenkyo bridge looks down into a gorge. In autumn it is busy enough that they open at eight thirty.', photo: 'kyoto-p2' } },
        { phase: 'lunch', time: '11:40', name: { ko: '산넨자카 · 니넨자카', ja: '三年坂・二年坂', zh: '三年坂·二年坂', en: 'Sannenzaka & Ninenzaka' }, q: '산넨자카', move: { ko: '버스 약 15분', ja: 'バス約15分', zh: '巴士约15分钟', en: 'Bus, about 15 min' },
          desc: { ko: '돌계단 골목에 기념품점과 찻집이 이어집니다. 점심은 이 골목 안에서 유도후나 소바로.', ja: '石段の路地にお土産店やお茶屋が続いています。ランチはこの路地の中で柔道後やそばへ。', zh: '石阶小巷里遍布着纪念品商店和茶馆。午餐时，在这条小巷里吃汤道船荞麦面。', en: 'Stone-step lanes of souvenir shops and tea houses. Lunch here: yudofu or soba.' } },
        { phase: 'afternoon', time: '12:50', name: { ko: '기요미즈데라', ja: '清水寺', zh: '清水寺', en: 'Kiyomizudera' }, q: '기요미즈데라', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
          desc: { ko: '절벽 위 무대에서 시내가 통째로 보입니다. 입장 마감은 17시, 3월과 11월에는 야간 개장도 합니다.', ja: '崖の上の舞台では、ダウンタウンが丸ごと見えます。入場締切は17時、3月と11月には夜間開場も行います。', zh: '从悬崖上的舞台可以看到整个城市。最后入场时间为17:00，3月和11月晚上也开放。', en: 'The stage on the cliff looks over the whole city. Last entry is five, with evening openings in March and November.', photo: 'kyoto-p3' } },
        { phase: 'afternoon', time: '14:30', name: { ko: '니시키 시장', ja: '錦市場', zh: '锦市场', en: 'Nishiki Market' }, q: '니시키 시장', move: { ko: '버스 약 15분', ja: 'バス約15分', zh: '巴士约15分钟', en: 'Bus, about 15 min' },
          desc: { ko: '교토 사람의 부엌이라 불리는 400미터 실내 시장. 된장, 절임, 말차 디저트까지 골목에서 다 먹어 볼 수 있습니다.', ja: '京都人の台所と呼ばれる400メートル屋内市場。味噌、漬け物、抹茶デザートまで路地で食べることができます。', zh: '长达400米的室内市场，堪称京都人的厨房。胡同里的大酱、酱菜、抹茶甜品，应有尽有。', en: 'A 400-metre covered market Kyoto calls its kitchen — miso, pickles and matcha sweets all along the lane.' } },
        { phase: 'evening', time: '15:50', name: { ko: '기온 · 야사카 신사', ja: '祇園・八坂神社', zh: '只园·八坂神社', en: 'Gion & Yasaka Shrine' }, q: '야사카 신사', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
          desc: { ko: '하나미코지의 찻집 불빛이 하나둘 켜지는 시간. 사진은 골목 한가운데서, 사람을 향해 찍지 않기.', ja: '花見こじの茶屋の光が一、二点灯する時間。写真は路地の真ん中で、人に向かって撮らない。', zh: '花见小路茶馆的灯光也一一亮起。请勿在小巷中央或人群中拍照。', en: 'The hour the tea houses of Hanamikoji light up. Shoot from the middle of the lane, never at people.' } },
        { phase: 'evening', time: '17:30', name: { ko: '폰토초', ja: 'ポントチョ', zh: '先斗町', en: 'Pontocho' }, q: '폰토초', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
          desc: { ko: '가모가와를 따라 1킬로미터, 폭 2미터의 골목에 저녁집이 늘어섭니다. 해가 지면 강바람이 시원합니다.', ja: '鴨川沿いに1キロメートル、幅2メートルの路地に夕暮れが増えます。太陽が降ると川の風が涼しくなります。', zh: '沿着鸭川，长1公里、宽2米的小巷里遍布着晚餐餐厅。夕阳西下时，河风习习，凉爽宜人。', en: 'A kilometre of one narrow lane along the Kamo river, two metres wide, full of dinner places. The river breeze comes after sunset.', photo: 'kyoto-p4' } },
        { phase: 'return', time: '20:00', name: { ko: '교토역', ja: '京都駅', zh: '京都站', en: 'Kyoto Station' }, q: '교토역', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
          desc: { ko: '야사카 신사 앞에서 지하철로 한 번에. 교토의 마지막 기차는 이르니 시간을 확인하세요.', ja: '八坂神社の前から地下鉄で一度に。京都の最後の列車は早いので時間を確認してください。', zh: '从八坂神社前乘坐地铁仅需一程。京都的末班车很早，所以要查好时间。', en: 'The subway runs from Yasaka Shrine straight back. Kyoto trains finish early — check the last one.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '이나리즈시 · 주먹밥', ja: '稲荷市・おにぎり', zh: '稻荷寿司·饭团', en: 'Inari sushi · rice balls' }, note: { ko: '여우 신사 앞이라 유부초밥이 유명합니다.', ja: 'キツネ神社の前なので、湯布寿司が有名です。', zh: '因为在狐狸神社前面，所以以豆腐寿司而闻名。', en: 'A fox shrine, so the fried-tofu sushi is the local breakfast.' } },
      { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍲', dish: { ko: '유도후 · 니시메 니소바', ja: '柔道後・西めニソバ', zh: '汤豆腐·西目荞麦面', en: 'Yudofu · nishin soba' }, note: { ko: '산넨자카 찻집에서 절벽 쪽 자리를 잡아 보세요.', ja: '三年坂茶屋で崖の側をとってみてください。', zh: '在三年坂茶馆的悬崖边找个座位。', en: 'Take a window seat in a Sannenzaka tea house.' } },
      { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍵', dish: { ko: '말차 디저트 · 아부리모치', ja: '抹茶デザート・アブリモチ', zh: '抹茶甜点·油饼', en: 'Matcha sweets · aburi-mochi' }, note: { ko: '니시키 시장 골목에서 하나씩.', ja: '錦市場の路地から一つずつ。', zh: '一一在锦市场的小巷里。', en: 'One at a time along Nishiki Market.' } },
      { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍶', dish: { ko: '오반자이 · 사케 · 야채 요리', ja: 'おバンザイ・酒・野菜料理', zh: '尾万菜、清酒、蔬菜', en: 'Obanzai · sake · vegetable dishes' }, note: { ko: '폰토초의 작은 가게는 예약이 안전합니다.', ja: 'ポントチョの小さなお店は予約が安全です。', zh: '在先斗町的小商店预订是安全的。', en: 'Book a Pontocho counter if you can.' } }
    ],
    photos: [
      { file: 'kyoto-p1', cap: { ko: '후시미 이나리의 센본도리이', ja: '伏見稲荷の千本通', zh: '伏见稻荷的千本鸟居', en: 'The thousand gates at Fushimi Inari' } },
      { file: 'kyoto-p2', cap: { ko: '도후쿠지 츠텐교', ja: '東福寺通天橋', zh: '东福寺通天桥', en: 'Tsutenkyo bridge at Tofukuji' } },
      { file: 'kyoto-p3', cap: { ko: '기요미즈데라의 무대', ja: '清水寺の舞台', zh: '清水寺的舞台', en: 'The stage at Kiyomizudera' } },
      { file: 'kyoto-p4', cap: { ko: '폰토초의 저녁', ja: 'ポントチョの夜', zh: '先斗町的晚上', en: 'Evening on Pontocho' } }
    ],
    also: [
      { name: { ko: '아라시야마 대나무숲', ja: '嵐山竹林', zh: '岚山竹林', en: 'Arashiyama bamboo grove' }, q: '아라시야마 대나무숲', desc: { ko: '오전 7시가 사람 없는 시간. 오후 코스에서 빼고 새벽으로.', ja: '午前7時が人のない時間。午後コースから抜いて夜明けに。', zh: '早上7点是没什么人的时间。跳过下午的课程，去黎明。', en: 'Seven in the morning is empty — swap it in for the early slot.' } },
      { name: { ko: '긴카쿠지', ja: '銀閣寺', zh: '金阁寺', en: 'Ginkakuji' }, q: '긴카쿠지', desc: { ko: '은각사의 정원과 철학의 길 산책.', ja: '銀閣寺の庭園と哲学の道を散歩。', zh: '步行穿过银阁寺的花园和哲学家之路。', en: 'The Silver Pavilion garden and the Philosopher’s Path.' } },
      { name: { ko: '나라 공원', ja: '奈良公園', zh: '奈良公园', en: 'Nara Park' }, q: '나라 공원', desc: { ko: 'JR 45분, 사슴과 도다이지. 하루를 더 쓸 수 있다면.', ja: 'JR 45分、鹿と東大寺。一日をもっと使うことができれば。', zh: 'JR 45分钟，小鹿和东大寺。如果我能多待一天就好了。', en: 'Forty-five minutes by JR: deer and Todaji, if you have another day.' } }
    ],
    tip: { ko: '기요미즈데라와 도후쿠지는 계절마다 입장 시간이 다릅니다. 11월 단풍철에는 오전 8시 이전에 도착하세요.', ja: '清水寺と東福寺は季節ごとに入場時間が異なります。 11月の紅葉は午前8時前に到着してください。', zh: '清水寺和东福寺的开放时间根据季节有所不同。 11月秋叶季节，请在上午8点之前抵达。', en: 'Entry times at Kiyomizudera and Tofukuji change with the season. In November, arrive before eight.' }
  },

  /* --------------------------------------------------------------- FUKUOKA */
  {
    id: 'fukuoka', region: 'kyushu', emoji: '🍜', tint: '#7EC8E3',
    name: { ko: '후쿠오카', ja: '福岡', zh: '福冈', en: 'Fukuoka' },
    sub: { ko: '후쿠오카현', ja: '福岡県', zh: '福冈县', en: 'Fukuoka Prefecture' },
    tag: { ko: '라멘과 야타이, 바다가 가까운 도시', ja: 'ラーメンと屋台、海が近い街', zh: '拉面、屋台与靠近海的城市', en: 'Ramen, yatai stalls, the sea close by' },
    intro: {
      ko: '후쿠오카는 공항에서 지하철로 5분이면 시내라, 하루만 있어도 충분히 즐길 수 있는 도시입니다. 하카타역에서 다자이후까지 30분, 다시 돌아와 구시다 신사와 나카스 강변, 저녁에는 강 위의 야타이까지 이어지는 코스예요.', ja: '福岡は空港から地下鉄で5分でダウンタウンで、一日であっても十分に楽しめる都市です。博多駅から太宰府まで30分、また戻って久田神社と中洲川沿い、夕方には川上の屋台まで続くコースです。', zh: '福冈距离机场仅5分钟地铁车程，是一座只需一日即可充分游览的城市。这条路线从博多站到太宰府需要30分钟，然后返回栉田神社、中洲河畔，晚上还有河边的屋台。',
      en: 'The airport is five subway minutes from downtown, which makes Fukuoka a city you can enjoy on a single day. From Hakata Station it is thirty minutes to Dazaifu and back to Kushida Shrine, the Nakasu riverside, and a yatai stall on the water at night.'
    },
    seasons: [{ ko: '봄', ja: '春', zh: '春天', en: 'Spring' }, { ko: '가을', ja: '秋', zh: '秋天', en: 'Autumn' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
    transport: { ko: '지하철 + 니시테츠 + 도보', ja: '地下鉄+西鉄+徒歩', zh: '地铁+西铁+步行', en: 'Subway + Nishitetsu + walking' },
    duration: { ko: '약 11시간', ja: '約11時間', zh: '约11小时', en: 'About 11 hours' },
    hub: {
      ko: '하카타역', ja: '博多駅', zh: '博多站', en: 'Hakata Station', q: '하카타역',
      note: { ko: '산요 신칸센과 JR, 지하철이 한자리입니다. 공항철도도 이 역을 지나니 짐은 로커에 맡기세요.', ja: '山陽新幹線とJR、地下鉄が一座です。空港鉄道もこの駅を通ってジムはロッカーにお任せください。', zh: '山阳新干线、JR、地铁都在一处。机场铁路也经过此站，因此请将行李寄存在储物柜中。', en: 'The Sanyo Shinkansen, JR and the subway all meet here, and the airport line passes through. Use the lockers.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '다자이후에서 나카스 야타이까지', ja: '太宰府から中洲屋台へ', zh: '从太宰府到中洲屋台', en: 'Dazaifu to a Nakasu yatai' },
      meta: { ko: '9곳 · 약 11시간 · 지하철 5회', ja: '9か所・約11時間・地下鉄5回', zh: '9个地点，约11小时，乘坐5次地铁', en: '9 stops · about 11 hours · 5 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '하카타역', ja: '博多駅', zh: '博多站', en: 'Hakata Station' }, q: '하카타역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
          desc: { ko: '지하철 공항선으로 두 정거장이면 오호리 공원. 짐을 맡기고 가볍게 나오세요.', ja: '地下鉄空港線で2駅であれば大濠公園。荷物を預けて軽く出てください。', zh: '乘坐地铁机场线，距离大濠公园仅两站之遥。放下行李，轻装上阵。', en: 'Two stops on the airport subway line to Ohori Park. Leave the bag and go light.' } },
        { phase: 'morning', time: '09:20', name: { ko: '오호리 공원', ja: '大濠公園', zh: '大濠公园', en: 'Ohori Park' }, q: '오호리 공원', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
          desc: { ko: '성 해자를 그대로 연못으로 만든 공원. 둘레 2킬로미터를 걸으면 하루가 시작됩니다.', ja: '城堀をそのまま池で作った公園。周囲2キロメートルを歩くと一日が始まります。', zh: '一个有城堡护城河的公园变成了池塘。新的一天从绕周边步行2公里开始。', en: 'A castle moat turned into a pond. Two kilometres around it is a good way to start the day.', photo: 'fukuoka-p1' } },
        { phase: 'morning', time: '10:20', name: { ko: '다자이후 텐만구', ja: '太宰府天満宮', zh: '太宰府天满宫', en: 'Dazaifu Tenmangu' }, q: '다자이후 텐만구', move: { ko: '지하철+니시테츠 약 30분', ja: '地下鉄+西鉄約30分', zh: '地铁+西铁约30分钟', en: 'Subway + Nishitetsu, about 30 min' },
          desc: { ko: '학문의 신을 모신 신사. 참배길의 매화와 도리이, 그리고 마메모치(콩떡) 하나.', ja: '学問の神を祀った神社。参道の梅と鳥居、そしてまめもち（もちもち）一つ。', zh: '供奉学问之神的神社。前往神社的路上有梅花、鸟居和豆饼。', en: 'A shrine to the god of learning — plum trees, torii, and a skewer of grilled mochi on the approach.', photo: 'fukuoka-p2' } },
        { phase: 'lunch', time: '12:10', name: { ko: '하카타 라멘', ja: '博多ラーメン', zh: '博多拉面', en: 'Hakata ramen' }, q: '하카타역 라멘', move: { ko: '지하철+니시테츠 약 35분', ja: '地下鉄+西鉄約35分', zh: '地铁+西铁约35分钟', en: 'Subway + Nishitetsu, about 35 min' },
          desc: { ko: '돼지뼈 국물에 가는 면, 면을 더 달라고 하면 다시 삶아 줍니다. 하카타역 지하 라멘가도에서.', ja: '豚骨スープに行く麺、麺をもっとほしいと言えばまた煮てくれます。博多駅地下ラーメン街道から。', zh: '如果你要求细面或者更多的猪骨汤面，他们会再次煮。博多站地下拉面路。', en: 'Thin noodles in pork broth — ask for a noodle refill and they boil another batch. Try the ramen floor under Hakata Station.' } },
        { phase: 'afternoon', time: '13:40', name: { ko: '구시다 신사', ja: '櫛田神社', zh: '栉田神社', en: 'Kushida Shrine' }, q: '구시다 신사', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
          desc: { ko: '하카타 기온 야마카사 축제의 출발점. 화려한 장식 산(야마)이 신사 안에 전시되어 있습니다.', ja: '博多祇園山笠祭の出発点。華やかな装飾山（山）が神社の中に展示されています。', zh: '博多祗园山笠祭的起点。神社内展示着一座装饰华丽的山（yama）。', en: 'Where the Hakata Gion Yamakasa festival starts. Some of the festival floats are kept on the grounds.' } },
        { phase: 'afternoon', time: '14:40', name: { ko: '가와바타 상점가', ja: '川端商店街', zh: '川端商店街', en: 'Kawabata Shopping Arcade' }, q: '가와바타 상점가', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
          desc: { ko: '400미터 지붕 아래 상점가. 명란, 멘타이코, 오래된 식기 가게가 이어집니다.', ja: '400メートル屋根の下の商店街。明太子、メンタイコ、古い食器店が続きます。', zh: '400米高屋顶下的商业街。有鳕鱼子、明太子、旧餐具店。', en: 'Four hundred metres under one roof: mentaiko, dried fish and old ceramics shops.' } },
        { phase: 'evening', time: '16:00', name: { ko: '나카스 강변', ja: '中洲川辺', zh: '中洲河畔', en: 'Nakasu riverside' }, q: '나카스', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
          desc: { ko: '하카타와 텐진 사이의 섬. 해 질 무렵 강을 따라 걷다 보면 야타이 마차가 하나둘 문을 엽니다.', ja: '博多と天神の間の島。夕暮れ時、川沿いを歩いてみると、屋台馬車が1、2つの扉を開きます。', zh: '博多和天神之间的岛屿。夕阳西下，沿着河边散步，马车一辆一辆地开来。', en: 'The island between Hakata and Tenjin. Walk the river at dusk and the yatai carts begin to open.' } },
        { phase: 'evening', time: '17:30', name: { ko: '모모치 · 후쿠오카타워', ja: 'ももち・福岡タワー', zh: '百道·福冈塔', en: 'Momochi & Fukuoka Tower' }, q: '후쿠오카타워', move: { ko: '지하철 약 20분', ja: '地下鉄約20分', zh: '乘坐地铁约20分钟', en: 'Subway, about 20 min' },
          desc: { ko: '234미터 타워 전망대에서 하카타만과 시내가 한눈에. 해 질 무렵이 가장 좋습니다.', ja: '234メートルタワー展望台から博多湾と市内が一目で。夕暮れ時がベストです。', zh: '从234米高的塔楼观景台可将博多湾和城市的全景尽收眼底。最好的时间是日落前后。', en: 'A 234-metre tower with Hakata Bay on one side and the city on the other. Dusk is the hour.', photo: 'fukuoka-p3' } },
        { phase: 'evening', time: '19:00', name: { ko: '나카스 야타이', ja: '中洲屋台', zh: '中洲亚泰', en: 'Nakasu yatai stall' }, q: '나카스 야타이', move: { ko: '지하철 약 15분', ja: '地下鉄約15分', zh: '乘坐地铁约15分钟', en: 'Subway, about 15 min' },
          desc: { ko: '강 위에 차를 세우고 여는 포장마차. 돈코츠 라멘, 야키토리, 오뎅을 여덟 명이 나눠 앉아 먹습니다.', ja: '川の上に車を立てて開ける屋台。とんこつラーメン、焼き鳥、おでんを８人に分けて座って食べます。', zh: '河边停车开设的小吃摊。八个人坐下来吃猪骨拉面、烤鸡肉串和关东煮。', en: 'Carts parked by the river: tonkotsu ramen, yakitori, oden, eight stools to a stall.', photo: 'fukuoka-p4' } },
        { phase: 'return', time: '20:40', name: { ko: '하카타역', ja: '博多駅', zh: '博多站', en: 'Hakata Station' }, q: '하카타역', move: { ko: '지하철 약 5분', ja: '地下鉄約5分', zh: '乘坐地铁约5分钟', en: 'Subway, about 5 min' },
          desc: { ko: '나카스에서 지하철 두 정거장. 공항까지도 여기서 10분입니다.', ja: '中洲から地下鉄の2駅。空港までもここ10分です。', zh: '距中洲两站地铁。机场距离这里10分钟路程。', en: 'Two stops from Nakasu, and ten minutes on to the airport.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍚', dish: { ko: '명란 · 밥 · 된장국', ja: '明太子・ご飯・味噌汁', zh: '明太鱼子、米饭、味噌汤', en: 'Mentaiko · rice · miso soup' }, note: { ko: '하카타역 아침 식당에서 명란을 넉넉히.', ja: '博多駅朝食堂で明瞭を堪能。', zh: '博多站早餐店有很多明太鱼子。', en: 'A good spoon of mentaiko with breakfast at the station.' } },
      { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍜', dish: { ko: '돈코츠 라멘', ja: 'とんこつラーメン', zh: '猪骨拉面', en: 'Tonkotsu ramen' }, note: { ko: '가는 면, 반죽 추가(카에다마)가 기본입니다.', ja: '細い面、生地追加（かえだま）が基本です。', zh: '细面条和额外的面团（kaedama）是基础。', en: 'Thin noodles, and a noodle refill is the done thing.' } },
      { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍡', dish: { ko: '마메모치 · 우메가에모치', ja: 'まめもち・梅ヶ町', zh: '豆饼·梅枝饼', en: 'Mame-mochi · umegae-mochi' }, note: { ko: '다자이후 참배길에서 갓 구운 것.', ja: '太宰府参拝道で焼きたてのもの。', zh: '去太宰府神社途中新鲜出炉的。', en: 'Grilled on the Dazaifu approach.' } },
      { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🏮', dish: { ko: '야타이 라멘 · 야키토리 · 오뎅', ja: '屋台ラーメン・焼き鳥・おでん', zh: '屋台拉面、烤鸡肉串、关东煮', en: 'Yatai ramen · yakitori · oden' }, note: { ko: '나카스 강변, 여덟 석짜리 포장마차에서.', ja: '中洲川沿い、8席の屋台で。', zh: '中洲河畔，一个八人座的摊位上。', en: 'At an eight-stool stall on the Nakasu river.' } }
    ],
    photos: [
      { file: 'fukuoka-p1', cap: { ko: '오호리 공원의 연못', ja: '大濠公園の池', zh: '大濠公园的池塘', en: 'The pond at Ohori Park' } },
      { file: 'fukuoka-p2', cap: { ko: '다자이후 텐만구', ja: '太宰府天満宮', zh: '太宰府天满宫', en: 'Dazaifu Tenmangu' } },
      { file: 'fukuoka-p3', cap: { ko: '모모치의 후쿠오카타워', ja: 'ももちの福岡タワー', zh: '百道的福冈塔', en: 'Fukuoka Tower at Momochi' } },
      { file: 'fukuoka-p4', cap: { ko: '나카스 강변의 야타이', ja: '中洲川辺の屋台', zh: '中洲河畔的屋台', en: 'Yatai stalls on the Nakasu river' } }
    ],
    also: [
      { name: { ko: '이토시마 섬', ja: '糸島島', zh: '糸岛', en: 'Itoshima' }, q: '이토시마', desc: { ko: '버스 40분, 바다와 카페와 해변 신사.', ja: 'バス40分、海とカフェとビーチ神社。', zh: '乘坐巴士、大海、咖啡馆和海滩神社40分钟。', en: 'Forty minutes by bus to sea, coffee and a beach shrine.' } },
      { name: { ko: '모지코 레트로', ja: 'もじこレトロ', zh: '门司子复古', en: 'Mojiko Retro' }, q: '모지코', desc: { ko: 'JR 15분, 100년 된 항구 창고 거리.', ja: 'JR 15分、100年の港倉庫通り。', zh: 'JR 15分钟，有100年历史的港口仓库街。', en: 'Fifteen minutes by JR to a century-old port of warehouses.' } },
      { name: { ko: '야나가와', ja: '柳川', zh: '柳川', en: 'Yanagawa' }, q: '야나가와', desc: { ko: '니시테츠 45분, 뱃사공의 수로 마을.', ja: '西鉄45分、盗撮の水路村。', zh: '距离西铁船夫水道村45分钟。', en: 'Forty-five minutes on Nishitetsu to a canal town with punts.' } }
    ],
    tip: { ko: '야타이는 비 오는 날 쉬는 곳이 많고, 대부분 18시 이후에 엽니다. 다자이후는 오전 10시 전이 한산해요.', ja: 'ヤタイは雨の日の休憩所が多く、ほとんど18時以降に開きます。太宰府は午前10時前が寒山です。', zh: '雨天有很多亚泰休息区，大多在18:00以后开放。上午10点前太宰府很安静。', en: 'Many yatai stay shut in rain and most open after six. Dazaifu is quiet before ten in the morning.' }
  },

  /* --------------------------------------------------------------- SAPPORO */
  {
    id: 'sapporo', region: 'hokkaido', emoji: '❄️', tint: '#C9B6E4',
    name: { ko: '삿포로', ja: '札幌', zh: '札幌', en: 'Sapporo' },
    sub: { ko: '홋카이도', ja: '北海道', zh: '北海道', en: 'Hokkaido' },
    tag: { ko: '눈과 시장, 맥주와 양고기', ja: '雪と市場、ビールと子羊', zh: '雪与市场、啤酒与羊肉', en: 'Snow, a market, beer and lamb' },
    intro: {
      ko: '삿포로는 겨울 도시로 기억되지만, 여름에도 좋습니다. 삿포로역에서 니조 시장, 오도리 공원, 시계탑, 스스키노, 모이와야마 전망대까지 지하철과 버스로 하루에 담깁니다. 해가 일찍 지는 계절에는 야경 시간이 길어 오히려 좋아요.', ja: '札幌は冬の街として覚えていますが、夏にも良いです。札幌駅から二条市長、大通公園、時計塔、すすきの、茂和山展望台まで地下鉄とバスで一日に盛り込みます。年が早くなる季節には夜景時間が長く、むしろ良いです。', zh: '尽管札幌被认为是一座冬季城市，但夏季也很棒。从札幌站乘坐地铁和巴士，一日内可游览二条市场、大通公园、钟楼、薄野、藻岩山展望台。太阳落山早的季节，夜景时间更长，其实更好。',
      en: 'Sapporo is remembered as a winter city, and it works in summer too. From Sapporo Station, Nijo Market, Odori Park, the clock tower, Susukino and the Moiwa lookout all fit into one day by subway and bus. When the sun sets early, the night view simply lasts longer.'
    },
    seasons: [{ ko: '여름', ja: '夏', zh: '夏天', en: 'Summer' }, { ko: '겨울 눈', ja: '冬の雪', zh: '冬天的雪', en: 'Snow' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
    transport: { ko: '지하철 + 버스 + 도보', ja: '地下鉄+バス+徒歩', zh: '地铁+公交+步行', en: 'Subway + bus + walking' },
    duration: { ko: '약 11시간', ja: '約11時間', zh: '约11小时', en: 'About 11 hours' },
    hub: {
      ko: '삿포로역', ja: '札幌駅', zh: '札幌站', en: 'Sapporo Station', q: '삿포로역',
      note: { ko: 'JR과 지하철 난보쿠선이 만납니다. 신치토세 공항에서 JR 쾌속으로 37분, 짐은 역 코인로커에.', ja: 'JRと地下鉄南北線が出会います。新千歳空港からJR快速で37分、ジムは駅コインロッカーに。', zh: 'JR 和地铁南北线交汇。从新千岁机场乘坐JR快速列车37分钟。将行李寄存在车站的投币式储物柜内。', en: 'JR and the Namboku subway line meet here. Thirty-seven minutes from New Chitose Airport on the rapid, with lockers in the station.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '니조 시장에서 모이와야마 야경까지', ja: '二条市場から茅岩山夜景まで', zh: '从二条市场到藻岩山夜景', en: 'Nijo Market to the Moiwa night view' },
      meta: { ko: '9곳 · 약 11시간 · 지하철 4회', ja: '9か所・約11時間・地下鉄4回', zh: '9个地点，约11小时，乘坐4次地铁', en: '9 stops · about 11 hours · 4 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '삿포로역', ja: '札幌駅', zh: '札幌站', en: 'Sapporo Station' }, q: '삿포로역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
          desc: { ko: '남쪽 출구로 나와 에키마에도리를 따라 15분 걸으면 니조 시장입니다. 지하철보다 걷는 편이 빠릅니다.', ja: '南口から出て、駅前通りに沿って15分歩くと二条市場です。地下鉄より歩く方が速いです。', zh: '从南口出来，沿站前大道步行15分钟即可到达二条市场。步行比地铁更快。', en: 'Leave by the south exit and walk fifteen minutes down Ekimae-dori to Nijo Market — faster than the subway.' } },
        { phase: 'morning', time: '09:20', name: { ko: '니조 시장', ja: '二条市場', zh: '二条市场', en: 'Nijo Market' }, q: '니조 시장', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
          desc: { ko: '게, 성게, 연어알이 얼음 위에 깔린 시장. 아침 식사는 해산물덮밥으로 시작하세요.', ja: 'カニ、ウニ、サーモンの卵が氷の上に敷かれた市場。朝食はシーフード丼で始めてください。', zh: '市场上有冰镇的螃蟹、海胆和鲑鱼子。早餐从海鲜盖饭开始。', en: 'Crab, sea urchin and salmon roe on ice. Start the day with a seafood bowl here.', photo: 'sapporo-p1' } },
        { phase: 'morning', time: '10:30', name: { ko: '오도리 공원', ja: '大通公園', zh: '大通公园', en: 'Odori Park' }, q: '오도리 공원', move: { ko: '도보 약 12분', ja: '徒歩約12分', zh: '步行约12分钟', en: 'Walk, about 12 min' },
          desc: { ko: '도시를 동서로 가르는 1.5킬로미터 공원. 2월 눈축제, 여름에는 라일락과 맥주 정원이 열립니다.', ja: '都市を東西に分ける1.5キロメートルの公園。 2月の雪祭り、夏にはライラックとビールガーデンが開かれます。', zh: '长1.5公里的公园将城市从东向西分开。二月有冰雪节，夏季有丁香和啤酒花园。', en: 'A mile and a half of park cutting the city east to west — snow festival in February, lilacs and beer gardens in summer.', photo: 'sapporo-p2' } },
        { phase: 'morning', time: '11:20', name: { ko: '삿포로 시계탑', ja: '札幌時計塔', zh: '札幌钟楼', en: 'Sapporo Clock Tower' }, q: '삿포로 시계탑', move: { ko: '도보 약 5분', ja: '徒歩約5分', zh: '步行约5分钟', en: 'Walk, about 5 min' },
          desc: { ko: '1878년 농학교 연무장으로 지은 목조 건물. 시계는 지금도 매시 정각에 울립니다.', ja: '1878年、農学校演武場として建てられた木造建物。時計は今でも毎時正刻に鳴ります。', zh: '建于1878年的木结构建筑，原为农业学校的训练场。时钟仍然每小时整点敲响。', en: 'An 1878 drill hall for the agricultural school. The clock still strikes the hour.' } },
        { phase: 'lunch', time: '12:10', name: { ko: '스스키노 스프카레', ja: 'すすきのスープカレー', zh: '薄野汤咖喱', en: 'Soup curry in Susukino' }, q: '스스키노', move: { ko: '지하철 약 5분', ja: '地下鉄約5分', zh: '乘坐地铁约5分钟', en: 'Subway, about 5 min' },
          desc: { ko: '삿포로가 만든 음식, 스프카레. 닭다리와 20가지 야채가 들어간 국물 카레로 점심.', ja: '札幌が作った食べ物、スープカレー。鶏の足と20種類の野菜が入ったスープカレーでランチ。', zh: '札幌产食品，汤咖喱。午餐是汤咖喱鸡腿和20种蔬菜。', en: 'Soup curry is Sapporo’s own dish — a thin, spiced broth with chicken leg and a pile of vegetables.' } },
        { phase: 'afternoon', time: '13:40', name: { ko: '홋카이도 신궁', ja: '北海道神宮', zh: '北海道神宫', en: 'Hokkaido Shrine' }, q: '홋카이도 신궁', move: { ko: '지하철 약 20분', ja: '地下鉄約20分', zh: '乘坐地铁约20分钟', en: 'Subway, about 20 min' },
          desc: { ko: '숲에 둘러싸인 신궁. 5월의 벚꽃과 6월의 라일락이 유명하고, 겨울에는 눈길 참배가 장관입니다.', ja: '森に囲まれた神宮。 5月の桜と6月のライラックが有名で、冬には雪道参拝が壮観です。', zh: '被森林包围的神社。以五月的樱花和六月的丁香而闻名，冬季的白雪覆盖的神社更是蔚为壮观。', en: 'A shrine inside a forest — famous for May cherries and June lilacs, and for its snow-covered approach in winter.', photo: 'sapporo-p3' } },
        { phase: 'afternoon', time: '15:20', name: { ko: '다누키코지 상점가', ja: 'だぬきこじ商店街', zh: '狸小路商店街', en: 'Tanukikoji Arcade' }, q: '다누키코지', move: { ko: '지하철 약 15분', ja: '地下鉄約15分', zh: '乘坐地铁约15分钟', en: 'Subway, about 15 min' },
          desc: { ko: '300미터 지붕 아래 상점가. 털모자, 목도리, 기념품과 오래된 식당이 섞여 있습니다.', ja: '300メートル屋根の下の商店街。毛の帽子、ショール、お土産と古いレストランが混在しています。', zh: '300米高屋顶下的商业街。毛皮帽子、围巾、纪念品和老餐馆的混合体。', en: 'Three hundred metres under one roof: hats, scarves, souvenirs and old diners.' } },
        { phase: 'evening', time: '16:40', name: { ko: '모이와야마 전망대', ja: '茂和山展望台', zh: '藻岩山展望台', en: 'Moiwa lookout' }, q: '모이와야마 전망대', move: { ko: '전차+로프웨이 약 40분', ja: '電車+ロープウェイ約40分', zh: '电车+索道约40分钟', en: 'Tram + ropeway, about 40 min' },
          desc: { ko: '로프웨이를 두 번 갈아타고 올라가면 삿포로 시내가 바둑판처럼 펼쳐집니다. 겨울에는 눈 위의 불빛이 특히 선명해요.', ja: 'ロープウェイを2回乗り換えて登ると、札幌市内が市松模様のように広がります。冬には雪の上の光が特に鮮明です。', zh: '乘坐两次缆车上去，札幌的城市就像棋盘一样展开。冬天，雪地上的灯光尤其鲜艳。', en: 'Two ropeways up, and the grid of Sapporo opens below. In winter the lights are sharpest against the snow.', photo: 'sapporo-p4' } },
        { phase: 'return', time: '19:30', name: { ko: '스스키노 · 삿포로역', ja: 'すすきの・札幌駅', zh: '薄野·札幌站', en: 'Susukino, then Sapporo Station' }, q: '스스키노', move: { ko: '전차 약 20분', ja: '電車約20分', zh: '火车约。 20分钟', en: 'Tram, about 20 min' },
          desc: { ko: '내려와서 스스키노 골목에서 징기스칸 저녁, 그리고 지하철로 두 정거장이면 역입니다.', ja: '降りて、すすきの路地でジンギスカンの夕方、そして地下鉄で2駅であれば駅です。', zh: '下来在薄野巷吃成吉思汗晚餐，坐地铁两站路就到了。', en: 'Come down for grilled lamb in a Susukino lane, then two subway stops back to the station.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🦀', dish: { ko: '해산물덮밥 · 게 · 연어알', ja: 'シーフード丼・カニ・サーモン卵', zh: '海鲜盖饭、螃蟹、鲑鱼子', en: 'Seafood bowl · crab · salmon roe' }, note: { ko: '니조 시장에서 아침부터.', ja: '二条市場で朝から。', zh: '早上从二条市场出发。', en: 'From first thing at Nijo Market.' } },
      { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍛', dish: { ko: '스프카레', ja: 'スープカレー', zh: '汤咖喱', en: 'Soup curry' }, note: { ko: '매운 정도를 고를 수 있습니다.', ja: '辛い程度を選べます。', zh: '您可以选择自己的辣度。', en: 'You pick the heat.' } },
      { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍈', dish: { ko: '멜론 · 소프트아이스', ja: 'メロン・ソフトアイス', zh: '哈密瓜·软冰', en: 'Melon · soft ice cream' }, note: { ko: '여름 멜론과 겨울 아이스크림 모두.', ja: '夏のメロンと冬のアイスクリームの両方。', zh: '夏季的甜瓜和冬季的冰淇淋。', en: 'Summer melon, winter ice cream.' } },
      { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍖', dish: { ko: '징기스칸 · 삿포로 생맥주', ja: 'ジンギスカン・札幌生ビール', zh: '成吉思汗·札幌生啤酒', en: 'Jingisukan · Sapporo draft beer' }, note: { ko: '양고기를 둥근 철판에 구워 먹는 삿포로식.', ja: '子羊を丸い鉄板に焼いて食べる札幌式。', zh: '札幌风格，在圆形铁板上烤羊肉。', en: 'Lamb grilled on the domed iron plate, with a cold beer.' } }
    ],
    photos: [
      { file: 'sapporo-p1', cap: { ko: '니조 시장의 게와 성게', ja: '二条市場のカニとウニ', zh: '二条市场的螃蟹和海胆', en: 'Crab and sea urchin at Nijo Market' } },
      { file: 'sapporo-p2', cap: { ko: '오도리 공원', ja: '大通公園', zh: '大通公园', en: 'Odori Park' } },
      { file: 'sapporo-p3', cap: { ko: '홋카이도 신궁의 참배길', ja: '北海道神宮の参道', zh: '北海道神宫的参道', en: 'The approach to Hokkaido Shrine' } },
      { file: 'sapporo-p4', cap: { ko: '모이와야마에서 본 삿포로', ja: '茂和山から見た札幌', zh: '从藻岩山眺望札幌', en: 'Sapporo from the Moiwa lookout' } }
    ],
    also: [
      { name: { ko: '오타루 운하', ja: '小樽運河', zh: '小樽运河', en: 'Otaru Canal' }, q: '오타루 운하', desc: { ko: 'JR 35분, 유리 공예와 초콜릿, 운하의 밤.', ja: 'JR 35分、ガラスクラフトとチョコレート、運河の夜。', zh: 'JR 35分钟，玻璃艺术，巧克力，运河之夜。', en: 'Thirty-five minutes by JR: glass, chocolate and the canal at night.' } },
      { name: { ko: '삿포로 맥주 박물관', ja: '札幌ビール博物館', zh: '札幌啤酒博物馆', en: 'Sapporo Beer Museum' }, q: '삿포로 맥주 박물관', desc: { ko: '1876년 공장 건물에서 시음까지.', ja: '1876年工場建物から試飲まで。', zh: '从1876年的厂房到品尝。', en: 'An 1876 brewery building, with tasting at the end.' } },
      { name: { ko: '조잔케이 온천', ja: '定山渓温泉', zh: '定山溪温泉', en: 'Jozankei Onsen' }, q: '조잔케이 온천', desc: { ko: '시내에서 버스 60분, 계곡의 노천탕.', ja: '市内からバス60分、渓谷の露天風呂。', zh: '从市区坐巴士60分钟，山谷里的露天浴池。', en: 'An hour by bus to a gorge of hot springs.' } }
    ],
    tip: { ko: '겨울에는 해가 16시면 집니다. 모이와야마 로프웨이는 16시 이전에 올라가세요. 니조 시장은 오후 5시면 닫습니다.', ja: '冬には太陽が16時です。茂和山ロープウェイは16時前に登ってください。二条市長は午後5時に閉まります。', zh: '冬季，太阳在16:00落山。 16:00之前登上藻岩山索道。二条市场下午5点关门。', en: 'In winter the sun is down by four — be on the Moiwa ropeway before then. Nijo Market closes at five.' }
  }
];

/* ───────────── 취향 칩 (홈 통합 찾기) ─────────────
   id 는 themes.js 의 테마 id 와 같습니다. 칩을 누르면 그 테마만 남습니다. */
const TASTES = [
  { id: 'onsen',    emoji: '♨️', ko: '온천', ja: '温泉', zh: '温泉', en: 'Onsen' },
  { id: 'food',     emoji: '🍜', ko: '먹거리', ja: 'グルメ', zh: '美食', en: 'Food' },
  { id: 'night',    emoji: '🌃', ko: '야경', ja: '夜景', zh: '夜景', en: 'Night views' },
  { id: 'anime',    emoji: '🎮', ko: '애니', ja: 'アニメ', zh: '安妮', en: 'Anime' },
  { id: 'heritage', emoji: '⛩️', ko: '고도', ja: '古都', zh: '古都', en: 'Old capitals' },
  { id: 'fuji',     emoji: '🗻', ko: '후지산', ja: '富士山', zh: '富士山', en: 'Mount Fuji' },
  { id: 'hokkaido', emoji: '❄️', ko: '홋카이도', ja: '北海道', zh: '北海道', en: 'Hokkaido' },
  { id: 'first',    emoji: '🎒', ko: '첫 여행', ja: '初めての旅', zh: '第一次去日本', en: 'First trip' }
];
