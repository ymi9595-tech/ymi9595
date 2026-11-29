const CITIES = [
  /* ----------------------------------------------------------------- TOKYO */
  {
    id: 'tokyo', region: 'kanto', emoji: '🗼', tint: '#FF9E7D',
    name: { ko: '도쿄', en: 'Tokyo' },
    sub: { ko: '도쿄도', en: 'Tokyo Metropolis' },
    tag: { ko: '옛 시장과 신사, 그리고 밤의 스카이라인', en: 'An old market, a shrine, a skyline at night' },
    intro: {
      ko: '도쿄는 하루에 다 볼 수 없는 도시지만, 야마노테선 하나면 충분합니다. 도쿄역에서 시계 방향으로 한 바퀴 돌면서 쓰키지의 아침, 아사쿠사의 부적 냄새, 하라주쿠의 나무 그늘, 신주쿠의 야경까지 담는 코스입니다. 지하철만 갈아타면 동선이 저절로 이어져요.',
      en: 'Tokyo cannot be seen in a day, but one loop on the Yamanote line comes close. Start at Tokyo Station and run clockwise: Tsukiji in the morning, the incense smoke of Asakusa, the trees of Harajuku, the lights of Shinjuku. The subway lines stitch it together for you.'
    },
    seasons: [{ ko: '봄 벚꽃', en: 'Cherry blossoms' }, { ko: '가을', en: 'Autumn' }, { ko: '사계절', en: 'All year' }],
    transport: { ko: '지하철 + JR + 도보', en: 'Subway + JR + walking' },
    duration: { ko: '약 12시간', en: 'About 12 hours' },
    hub: {
      ko: '도쿄역', en: 'Tokyo Station', q: '도쿄역',
      note: { ko: '신칸센·JR 야마노테선·마루노우치선이 한자리에서 만납니다. 마루노우치 지하 개찰 안 코인로커에 짐을 맡기고 가볍게 나오세요.', en: 'Shinkansen, the Yamanote line and the Marunouchi subway all meet here. Leave your bag in a locker inside the Marunouchi gates and travel light.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '도쿄역에서 신주쿠 야경까지', en: 'Tokyo Station to the Shinjuku lights' },
      meta: { ko: '10곳 · 약 12시간 · 지하철 6회', en: '10 stops · about 12 hours · 6 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '도쿄역', en: 'Tokyo Station' }, q: '도쿄역', move: { ko: '출발', en: 'Start' },
          desc: { ko: '마루노우치 북쪽 출구로 나오면 붉은 벽돌 역이 정면입니다. 짐을 맡기고 히비야선으로 한 정거장이면 쓰키지.', en: 'Leave by the Marunouchi north exit and the red brick station is in front of you. Drop the bag, then one stop on the Hibiya line to Tsukiji.' } },
        { phase: 'morning', time: '09:25', name: { ko: '쓰키지 장외시장', en: 'Tsukiji Outer Market' }, q: '쓰키지 장외시장', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
          desc: { ko: '좁은 골목에 참치덮밥집과 타마고야키 노점이 빼곡합니다. 10시가 지나면 줄이 길어지니 첫 끼는 여기서.', en: 'Tuna bowls and tamagoyaki stalls packed into narrow lanes. Queues grow after ten, so make this your first meal.', photo: 'tokyo-p1' } },
        { phase: 'morning', time: '10:40', name: { ko: '센소지 · 아사쿠사', en: 'Sensoji, Asakusa' }, q: '센소지', move: { ko: '지하철 약 20분', en: 'Subway, about 20 min' },
          desc: { ko: '가미나리몬을 지나 나카미세 상점가를 걸어 본당까지. 향로 연기를 몸에 끼얹으면 좋다는 말이 있습니다.', en: 'Through Kaminarimon, along Nakamise shopping street to the main hall. People say the incense smoke does you good — fan it over yourself.', photo: 'tokyo-p2' } },
        { phase: 'lunch', time: '12:10', name: { ko: '우에노 · 아메요코', en: 'Ueno & Ameyoko' }, q: '아메요코', move: { ko: '지하철 약 8분', en: 'Subway, about 8 min' },
          desc: { ko: '전쟁 직후 암시장에서 시작한 상점가. 좁은 골목 사이로 라멘집과 해산물 좌판이 이어집니다. 점심은 여기서 한 그릇.', en: 'A market that began as a black market after the war — ramen shops and fish stalls in the same narrow street. Lunch is a bowl here.' } },
        { phase: 'afternoon', time: '13:40', name: { ko: '시부야 스크램블 교차로', en: 'Shibuya Scramble Crossing' }, q: '시부야 스크램블 교차로', move: { ko: 'JR 약 30분', en: 'JR, about 30 min' },
          desc: { ko: '한 번에 수백 명이 건너는 교차로. 역 2층 통로에서 내려다보면 사람의 물결이 가장 잘 보입니다.', en: 'Hundreds of people cross at once. The second-floor walkway inside the station is the best place to watch the wave.', photo: 'tokyo-p3' } },
        { phase: 'afternoon', time: '15:00', name: { ko: '하라주쿠 · 메이지 신궁', en: 'Harajuku & Meiji Jingu' }, q: '메이지 신궁', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
          desc: { ko: '다케시타 거리의 소란을 지나 숲으로 들어가면 소리가 뚝 끊깁니다. 도심 한가운데의 신궁 숲은 하루 중 가장 조용한 구간이에요.', en: 'Cross Takeshita Street and step into the forest; the noise stops at once. The shrine woods in the middle of the city are the quietest stretch of the day.' } },
        { phase: 'afternoon', time: '16:40', name: { ko: '신주쿠 교엔', en: 'Shinjuku Gyoen' }, q: '신주쿠 교엔', move: { ko: 'JR 약 5분', en: 'JR, about 5 min' },
          desc: { ko: '에도 시대 다이묘 정원이 그대로 남은 곳. 입장은 마감 30분 전까지이고 월요일은 쉽니다. 늦으면 다음 코스로 넘어가세요.', en: 'A daimyo garden from the Edo period, kept whole. Last entry is 30 minutes before closing and it shuts on Mondays — if you are late, skip to the next stop.' } },
        { phase: 'evening', time: '18:00', name: { ko: '오모이데요코초', en: 'Omoide Yokocho' }, q: '오모이데요코초', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
          desc: { ko: '신주쿠역 서쪽의 야키토리 골목. 여섯 평 남짓한 가게에 여섯 명이 앉아 꼬치를 굽습니다. 저녁은 여기서.', en: 'A lane of yakitori counters west of Shinjuku Station — six seats to a shop, skewers over charcoal. Dinner is here.', photo: 'tokyo-p4' } },
        { phase: 'evening', time: '19:40', name: { ko: '도쿄도청 전망실', en: 'Tokyo Metropolitan Government Building' }, q: '도쿄도청 전망실', move: { ko: '도보 약 12분', en: 'Walk, about 12 min' },
          desc: { ko: '무료 전망실이 45층에 있습니다. 날이 맑으면 후지산까지 보이고, 밤에는 서쪽 빌딩숲이 통째로 불을 켭니다.', en: 'A free observatory on the 45th floor. On a clear day Fuji is out there; at night the whole western skyline switches on.' } },
        { phase: 'return', time: '21:00', name: { ko: '도쿄역', en: 'Tokyo Station' }, q: '도쿄역', move: { ko: 'JR 약 20분', en: 'JR, about 20 min' },
          desc: { ko: '신주쿠에서 야마노테선으로 한 번에 돌아옵니다. 막차는 자정 무렵까지 있지만, 짐 찾을 시간을 생각해 조금 일찍.', en: 'The Yamanote line runs back without a change. Trains go on until around midnight, but leave room to collect your bag.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍣', dish: { ko: '참치덮밥 · 타마고야키', en: 'Tuna bowl · tamagoyaki' }, note: { ko: '쓰키지 시장에서 갓 구운 달걀말이와 함께.', en: 'In Tsukiji, with a skewer of just-cooked rolled egg.' } },
      { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍜', dish: { ko: '라멘 · 우나기', en: 'Ramen · unagi' }, note: { ko: '아메요코 골목의 가게는 어디든 줄이 짧습니다.', en: 'The Ameyoko lanes all have short queues.' } },
      { slot: { ko: '간식', en: 'Snack' }, emoji: '🍦', dish: { ko: '크레페 · 멜론빵 · 소프트아이스', en: 'Crepe · melon pan · soft ice cream' }, note: { ko: '하라주쿠 다케시타 거리는 간식 거리입니다.', en: 'Takeshita Street in Harajuku is one long snack lane.' } },
      { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍢', dish: { ko: '야키토리 · 오뎅 · 생맥주', en: 'Yakitori · oden · draft beer' }, note: { ko: '오모이데요코초의 여섯 평 가게에서.', en: 'In a six-seat shop on Omoide Yokocho.' } }
    ],
    photos: [
      { file: 'tokyo-p1', cap: { ko: '쓰키지 장외시장의 아침', en: 'Morning at Tsukiji Outer Market' } },
      { file: 'tokyo-p2', cap: { ko: '아사쿠사 센소지의 가미나리몬', en: 'Kaminarimon at Sensoji, Asakusa' } },
      { file: 'tokyo-p3', cap: { ko: '시부야 스크램블 교차로', en: 'The Shibuya scramble crossing' } },
      { file: 'tokyo-p4', cap: { ko: '신주쿠 오모이데요코초', en: 'Omoide Yokocho in Shinjuku' } }
    ],
    also: [
      { name: { ko: '도쿄 국립박물관', en: 'Tokyo National Museum' }, q: '도쿄 국립박물관', desc: { ko: '우에노 공원 안. 비 오는 날의 좋은 선택.', en: 'Inside Ueno Park — the best choice on a rainy day.' } },
      { name: { ko: '오다이바', en: 'Odaiba' }, q: '오다이바', desc: { ko: '바다 위로 이어지는 유리온실 같은 거리와 야경.', en: 'A waterfront strip of glass and lights.' } },
      { name: { ko: '시모키타자와', en: 'Shimokitazawa' }, q: '시모키타자와', desc: { ko: '골목마다 빈티지숍과 작은 극장, 커피.', en: 'Vintage shops, tiny theatres and coffee in every lane.' } }
    ],
    tip: { ko: '신주쿠 교엔은 월요일 휴무, 입장 마감 30분 전입니다. 센소지는 오전 7시쯤이 사람이 가장 적어요.', en: 'Shinjuku Gyoen closes on Mondays and stops entry 30 minutes before closing. Sensoji is quietest around seven in the morning.' }
  },

  /* ----------------------------------------------------------------- OSAKA */
  {
    id: 'osaka', region: 'kansai', emoji: '🐙', tint: '#FFC46B',
    name: { ko: '오사카', en: 'Osaka' },
    sub: { ko: '오사카부', en: 'Osaka Prefecture' },
    tag: { ko: '시장과 성, 그리고 밤의 네온', en: 'A market, a castle, neon after dark' },
    intro: {
      ko: '오사카는 일본에서 가장 시끄럽고 가장 배부른 도시입니다. 난바에서 시작해 구로몬 시장, 오사카성, 신세카이, 그리고 도톤보리까지 미도스지선 한 줄로 이어집니다. 걷는 거리가 짧아 처음 온 사람에게도 편한 코스예요.',
      en: 'Osaka is the loudest and best-fed city in Japan. From Namba the Midosuji line alone links Kuromon Market, Osaka Castle, Shinsekai and Dotonbori. The walks are short, which makes it a forgiving first day.'
    },
    seasons: [{ ko: '봄', en: 'Spring' }, { ko: '가을', en: 'Autumn' }, { ko: '사계절', en: 'All year' }],
    transport: { ko: '지하철 + 도보', en: 'Subway + walking' },
    duration: { ko: '약 12시간', en: 'About 12 hours' },
    hub: {
      ko: '난바역', en: 'Namba Station', q: '난바역',
      note: { ko: '미도스지선·난카이선·요쓰바시선이 모이는 자리입니다. 공항에서 오는 난카이 라피트도 여기서 끝나요. 코인로커가 많은 편입니다.', en: 'The Midosuji, Nankai and Yotsubashi lines all meet here, and the Nankai Rapit from the airport ends at this platform. Plenty of lockers.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '구로몬 시장에서 도톤보리 밤까지', en: 'Kuromon Market to Dotonbori after dark' },
      meta: { ko: '9곳 · 약 12시간 · 지하철 6회', en: '9 stops · about 12 hours · 6 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '난바역', en: 'Namba Station' }, q: '난바역', move: { ko: '출발', en: 'Start' },
          desc: { ko: '13번 출구로 나와 도톤보리 방향이 아니라 남쪽으로 10분 걸으면 구로몬 시장입니다.', en: 'Take exit 13 and walk ten minutes south — away from Dotonbori — to Kuromon Market.' } },
        { phase: 'morning', time: '09:20', name: { ko: '구로몬 시장', en: 'Kuromon Market' }, q: '구로몬 시장', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
          desc: { ko: '580미터 골목에 150개 가게가 붙어 있습니다. 참치·성게·가리비를 그 자리에서 구워 먹는 아침.', en: 'Five hundred metres of lane with 150 shops. Tuna, sea urchin and scallops grilled in front of you — this is breakfast.', photo: 'osaka-p1' } },
        { phase: 'morning', time: '10:40', name: { ko: '오사카성', en: 'Osaka Castle' }, q: '오사카성', move: { ko: '지하철 약 20분', en: 'Subway, about 20 min' },
          desc: { ko: '해자 둘레를 한 바퀴 돌면 성이 물 위에 떠 있는 것처럼 보입니다. 천수각은 8층, 위층에서 시내가 내려다보입니다.', en: 'Walk the moat once and the keep seems to float. Eight floors up, the city opens below you.', photo: 'osaka-p2' } },
        { phase: 'lunch', time: '12:40', name: { ko: '신세카이', en: 'Shinsekai' }, q: '신세카이', move: { ko: '지하철 약 15분', en: 'Subway, about 15 min' },
          desc: { ko: '1912년의 놀이터를 닮은 동네. 쿠시카츠 가게가 줄지어 있고, 츠텐카쿠 탑 아래에서 점심을 먹습니다.', en: 'A district that still looks like its 1912 amusement park. Kushikatsu shops in a row, lunch under Tsutenkaku tower.', photo: 'osaka-p3' } },
        { phase: 'afternoon', time: '14:00', name: { ko: '아베노 하루카스', en: 'Abeno Harukas' }, q: '아베노 하루카스', move: { ko: '지하철 약 5분', en: 'Subway, about 5 min' },
          desc: { ko: '300미터 전망대. 오후에는 서쪽으로 오사카만이 보이고, 맑으면 아카시대교까지 이어집니다.', en: 'A 300-metre deck. In the afternoon Osaka Bay lies west, and on clear days the Akashi bridge.' } },
        { phase: 'afternoon', time: '15:40', name: { ko: '나카노시마', en: 'Nakanoshima' }, q: '나카노시마', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
          desc: { ko: '두 강 사이의 섬. 붉은 벽돌 시청과 오래된 은행 건물 사이로 강바람이 지나갑니다. 커피 한 잔 쉬어 가기 좋아요.', en: 'An island between two rivers, with a red brick city hall and old bank buildings. A good place to sit with a coffee.' } },
        { phase: 'evening', time: '17:00', name: { ko: '우메다 공중정원', en: 'Umeda Sky Building' }, q: '우메다 공중정원', move: { ko: '지하철 약 5분', en: 'Subway, about 5 min' },
          desc: { ko: '두 빌딩을 이은 옥상 정원. 해 질 무렵에 올라가면 도시가 천천히 불을 켜는 걸 볼 수 있습니다.', en: 'A rooftop garden bridging two towers. Go up at dusk and watch the city light itself slowly.' } },
        { phase: 'evening', time: '18:40', name: { ko: '도톤보리', en: 'Dotonbori' }, q: '도톤보리', move: { ko: '지하철 약 8분', en: 'Subway, about 8 min' },
          desc: { ko: '글리코 간판 앞은 늘 사진 찍는 사람들로 가득합니다. 강 건너 다리 위가 가장 잘 나오는 자리.', en: 'The Glico sign is always crowded with people taking the same photo. The bridge across the canal is the angle.', photo: 'osaka-p4' } },
        { phase: 'return', time: '20:40', name: { ko: '난바역', en: 'Namba Station' }, q: '난바역', move: { ko: '도보 약 8분', en: 'Walk, about 8 min' },
          desc: { ko: '도톤보리에서 걸어서 돌아옵니다. 막차 전에 짐 찾고 여유 있게.', en: 'Walk back from Dotonbori. Collect the bag well before the last train.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🐟', dish: { ko: '해산물덮밥 · 가리비구이', en: 'Seafood bowl · grilled scallops' }, note: { ko: '구로몬 시장에서 서서 먹는 아침.', en: 'Eaten standing up in Kuromon Market.' } },
      { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍢', dish: { ko: '쿠시카츠', en: 'Kushikatsu' }, note: { ko: '소스는 한 번만. 두 번 찍으면 안 됩니다.', en: 'One dip only — the sauce is shared, so never twice.' } },
      { slot: { ko: '간식', en: 'Snack' }, emoji: '🐙', dish: { ko: '타코야키 · 551 호르몬', en: 'Takoyaki · 551 pork buns' }, note: { ko: '도톤보리 골목의 뜨거운 것부터.', en: 'Something hot from a Dotonbori lane.' } },
      { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🥞', dish: { ko: '오코노미야키 · 모던야키 · 생맥주', en: 'Okonomiyaki · modan-yaki · draft beer' }, note: { ko: '철판 앞자리에 앉으면 만드는 걸 보며 먹습니다.', en: 'Sit at the griddle and watch it being made.' } }
    ],
    photos: [
      { file: 'osaka-p1', cap: { ko: '구로몬 시장의 해산물', en: 'Seafood at Kuromon Market' } },
      { file: 'osaka-p2', cap: { ko: '오사카성 천수각', en: 'The keep of Osaka Castle' } },
      { file: 'osaka-p3', cap: { ko: '신세카이와 츠텐카쿠', en: 'Shinsekai and Tsutenkaku' } },
      { file: 'osaka-p4', cap: { ko: '도톤보리 강변의 밤', en: 'Dotonbori at night' } }
    ],
    also: [
      { name: { ko: '가이유칸', en: 'Osaka Aquarium Kaiyukan' }, q: '가이유칸', desc: { ko: '고래상어가 도는 거대한 수조. 비 오는 날 대안.', en: 'A tank big enough for whale sharks — the rainy-day plan.' } },
      { name: { ko: '나카자키초', en: 'Nakazakicho' }, q: '나카자키초', desc: { ko: '우메다 옆의 오래된 골목, 작은 카페와 잡화점.', en: 'Old lanes beside Umeda, with tiny cafés and shops.' } },
      { name: { ko: '미노오 폭포', en: 'Minoo Falls' }, q: '미노오 폭포', desc: { ko: '시내에서 30분, 단풍 든 계곡 산책로.', en: 'Thirty minutes out: a maple gorge and a waterfall walk.' } }
    ],
    tip: { ko: '오사카성 천수각은 9시부터, 입장 마감은 16시 30분입니다. 구로몬 시장은 오후 5시면 대부분 문을 닫아요.', en: 'Osaka Castle opens at nine and stops entry at 4:30 p.m. Most of Kuromon Market shuts by five.' }
  },

  /* ----------------------------------------------------------------- KYOTO */
  {
    id: 'kyoto', region: 'kansai', emoji: '⛩️', tint: '#9BD3C4',
    name: { ko: '교토', en: 'Kyoto' },
    sub: { ko: '교토부', en: 'Kyoto Prefecture' },
    tag: { ko: '천 개의 도리이와 천 년의 골목', en: 'A thousand gates and a thousand years of lanes' },
    intro: {
      ko: '교토는 아침 일찍 움직이는 사람이 이깁니다. 8시 반에 후시미 이나리를 오르면 아직 아무도 없고, 그 뒤로 도후쿠지와 기요미즈데라, 니시키 시장, 폰토초까지 걸어서 이어집니다. 버스보다 지하철과 도보가 빠른 도시예요.',
      en: 'In Kyoto the early walker wins. Climb Fushimi Inari at half past eight and you have it to yourself; after that Tofukuji, Kiyomizudera, Nishiki Market and Pontocho follow on foot. Here the subway and your legs beat the buses.'
    },
    seasons: [{ ko: '봄 벚꽃', en: 'Cherry blossoms' }, { ko: '가을 단풍', en: 'Autumn leaves' }, { ko: '사계절', en: 'All year' }],
    transport: { ko: 'JR + 지하철 + 도보', en: 'JR + subway + walking' },
    duration: { ko: '약 11시간', en: 'About 11 hours' },
    hub: {
      ko: '교토역', en: 'Kyoto Station', q: '교토역',
      note: { ko: '신칸센과 JR, 지하철 가라스마선이 만납니다. 관광 안내소에서 버스 1일권 대신 지하철·도보 동선을 확인하세요.', en: 'Shinkansen, JR and the Karasuma subway meet here. At the tourist desk, ask for a subway-and-walking route rather than a bus pass.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '후시미 이나리에서 폰토초까지', en: 'Fushimi Inari to Pontocho' },
      meta: { ko: '8곳 · 약 11시간 · 도보 9km', en: '8 stops · about 11 hours · 9 km on foot' },
      steps: [
        { phase: 'start', time: '08:30', name: { ko: '교토역', en: 'Kyoto Station' }, q: '교토역', move: { ko: '출발', en: 'Start' },
          desc: { ko: '나라선으로 두 정거장, 후시미이나리역까지 5분입니다. 이 시간이면 도리이 앞이 거의 비어 있어요.', en: 'Two stops and five minutes on the Nara line to Fushimi-Inari. At this hour the gates are almost empty.' } },
        { phase: 'morning', time: '09:00', name: { ko: '후시미 이나리 대사', en: 'Fushimi Inari Taisha' }, q: '후시미 이나리 대사', move: { ko: 'JR 약 5분', en: 'JR, about 5 min' },
          desc: { ko: '센본도리이는 실제로 만 개가 넘습니다. 전부 오르면 왕복 두 시간, 사쿠라다니까지 40분이면 충분히 좋은 전망이 나옵니다.', en: 'There really are more than ten thousand gates. The full loop takes two hours; forty minutes up to Sakuradani already gives you the view.', photo: 'kyoto-p1' } },
        { phase: 'morning', time: '10:40', name: { ko: '도후쿠지', en: 'Tofukuji' }, q: '도후쿠지', move: { ko: 'JR 약 10분', en: 'JR, about 10 min' },
          desc: { ko: '츠텐교에서 계곡을 내려다보는 다리. 가을 단풍철에는 아침 8시 반에 문을 열 만큼 사람이 많습니다.', en: 'The Tsutenkyo bridge looks down into a gorge. In autumn it is busy enough that they open at eight thirty.', photo: 'kyoto-p2' } },
        { phase: 'lunch', time: '11:40', name: { ko: '산넨자카 · 니넨자카', en: 'Sannenzaka & Ninenzaka' }, q: '산넨자카', move: { ko: '버스 약 15분', en: 'Bus, about 15 min' },
          desc: { ko: '돌계단 골목에 기념품점과 찻집이 이어집니다. 점심은 이 골목 안에서 유도후나 소바로.', en: 'Stone-step lanes of souvenir shops and tea houses. Lunch here: yudofu or soba.' } },
        { phase: 'afternoon', time: '12:50', name: { ko: '기요미즈데라', en: 'Kiyomizudera' }, q: '기요미즈데라', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
          desc: { ko: '절벽 위 무대에서 시내가 통째로 보입니다. 입장 마감은 17시, 3월과 11월에는 야간 개장도 합니다.', en: 'The stage on the cliff looks over the whole city. Last entry is five, with evening openings in March and November.', photo: 'kyoto-p3' } },
        { phase: 'afternoon', time: '14:30', name: { ko: '니시키 시장', en: 'Nishiki Market' }, q: '니시키 시장', move: { ko: '버스 약 15분', en: 'Bus, about 15 min' },
          desc: { ko: '교토 사람의 부엌이라 불리는 400미터 실내 시장. 된장, 절임, 말차 디저트까지 골목에서 다 먹어 볼 수 있습니다.', en: 'A 400-metre covered market Kyoto calls its kitchen — miso, pickles and matcha sweets all along the lane.' } },
        { phase: 'evening', time: '15:50', name: { ko: '기온 · 야사카 신사', en: 'Gion & Yasaka Shrine' }, q: '야사카 신사', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
          desc: { ko: '하나미코지의 찻집 불빛이 하나둘 켜지는 시간. 사진은 골목 한가운데서, 사람을 향해 찍지 않기.', en: 'The hour the tea houses of Hanamikoji light up. Shoot from the middle of the lane, never at people.' } },
        { phase: 'evening', time: '17:30', name: { ko: '폰토초', en: 'Pontocho' }, q: '폰토초', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
          desc: { ko: '가모가와를 따라 1킬로미터, 폭 2미터의 골목에 저녁집이 늘어섭니다. 해가 지면 강바람이 시원합니다.', en: 'A kilometre of one narrow lane along the Kamo river, two metres wide, full of dinner places. The river breeze comes after sunset.', photo: 'kyoto-p4' } },
        { phase: 'return', time: '20:00', name: { ko: '교토역', en: 'Kyoto Station' }, q: '교토역', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
          desc: { ko: '야사카 신사 앞에서 지하철로 한 번에. 교토의 마지막 기차는 이르니 시간을 확인하세요.', en: 'The subway runs from Yasaka Shrine straight back. Kyoto trains finish early — check the last one.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '이나리즈시 · 주먹밥', en: 'Inari sushi · rice balls' }, note: { ko: '여우 신사 앞이라 유부초밥이 유명합니다.', en: 'A fox shrine, so the fried-tofu sushi is the local breakfast.' } },
      { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍲', dish: { ko: '유도후 · 니시메 니소바', en: 'Yudofu · nishin soba' }, note: { ko: '산넨자카 찻집에서 절벽 쪽 자리를 잡아 보세요.', en: 'Take a window seat in a Sannenzaka tea house.' } },
      { slot: { ko: '간식', en: 'Snack' }, emoji: '🍵', dish: { ko: '말차 디저트 · 아부리모치', en: 'Matcha sweets · aburi-mochi' }, note: { ko: '니시키 시장 골목에서 하나씩.', en: 'One at a time along Nishiki Market.' } },
      { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍶', dish: { ko: '오반자이 · 사케 · 야채 요리', en: 'Obanzai · sake · vegetable dishes' }, note: { ko: '폰토초의 작은 가게는 예약이 안전합니다.', en: 'Book a Pontocho counter if you can.' } }
    ],
    photos: [
      { file: 'kyoto-p1', cap: { ko: '후시미 이나리의 센본도리이', en: 'The thousand gates at Fushimi Inari' } },
      { file: 'kyoto-p2', cap: { ko: '도후쿠지 츠텐교', en: 'Tsutenkyo bridge at Tofukuji' } },
      { file: 'kyoto-p3', cap: { ko: '기요미즈데라의 무대', en: 'The stage at Kiyomizudera' } },
      { file: 'kyoto-p4', cap: { ko: '폰토초의 저녁', en: 'Evening on Pontocho' } }
    ],
    also: [
      { name: { ko: '아라시야마 대나무숲', en: 'Arashiyama bamboo grove' }, q: '아라시야마 대나무숲', desc: { ko: '오전 7시가 사람 없는 시간. 오후 코스에서 빼고 새벽으로.', en: 'Seven in the morning is empty — swap it in for the early slot.' } },
      { name: { ko: '긴카쿠지', en: 'Ginkakuji' }, q: '긴카쿠지', desc: { ko: '은각사의 정원과 철학의 길 산책.', en: 'The Silver Pavilion garden and the Philosopher’s Path.' } },
      { name: { ko: '나라 공원', en: 'Nara Park' }, q: '나라 공원', desc: { ko: 'JR 45분, 사슴과 도다이지. 하루를 더 쓸 수 있다면.', en: 'Forty-five minutes by JR: deer and Todaji, if you have another day.' } }
    ],
    tip: { ko: '기요미즈데라와 도후쿠지는 계절마다 입장 시간이 다릅니다. 11월 단풍철에는 오전 8시 이전에 도착하세요.', en: 'Entry times at Kiyomizudera and Tofukuji change with the season. In November, arrive before eight.' }
  },

  /* --------------------------------------------------------------- FUKUOKA */
  {
    id: 'fukuoka', region: 'kyushu', emoji: '🍜', tint: '#7EC8E3',
    name: { ko: '후쿠오카', en: 'Fukuoka' },
    sub: { ko: '후쿠오카현', en: 'Fukuoka Prefecture' },
    tag: { ko: '라멘과 야타이, 바다가 가까운 도시', en: 'Ramen, yatai stalls, the sea close by' },
    intro: {
      ko: '후쿠오카는 공항에서 지하철로 5분이면 시내라, 하루만 있어도 충분히 즐길 수 있는 도시입니다. 하카타역에서 다자이후까지 30분, 다시 돌아와 구시다 신사와 나카스 강변, 저녁에는 강 위의 야타이까지 이어지는 코스예요.',
      en: 'The airport is five subway minutes from downtown, which makes Fukuoka a city you can enjoy on a single day. From Hakata Station it is thirty minutes to Dazaifu and back to Kushida Shrine, the Nakasu riverside, and a yatai stall on the water at night.'
    },
    seasons: [{ ko: '봄', en: 'Spring' }, { ko: '가을', en: 'Autumn' }, { ko: '사계절', en: 'All year' }],
    transport: { ko: '지하철 + 니시테츠 + 도보', en: 'Subway + Nishitetsu + walking' },
    duration: { ko: '약 11시간', en: 'About 11 hours' },
    hub: {
      ko: '하카타역', en: 'Hakata Station', q: '하카타역',
      note: { ko: '산요 신칸센과 JR, 지하철이 한자리입니다. 공항철도도 이 역을 지나니 짐은 로커에 맡기세요.', en: 'The Sanyo Shinkansen, JR and the subway all meet here, and the airport line passes through. Use the lockers.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '다자이후에서 나카스 야타이까지', en: 'Dazaifu to a Nakasu yatai' },
      meta: { ko: '9곳 · 약 11시간 · 지하철 5회', en: '9 stops · about 11 hours · 5 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '하카타역', en: 'Hakata Station' }, q: '하카타역', move: { ko: '출발', en: 'Start' },
          desc: { ko: '지하철 공항선으로 두 정거장이면 오호리 공원. 짐을 맡기고 가볍게 나오세요.', en: 'Two stops on the airport subway line to Ohori Park. Leave the bag and go light.' } },
        { phase: 'morning', time: '09:20', name: { ko: '오호리 공원', en: 'Ohori Park' }, q: '오호리 공원', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
          desc: { ko: '성 해자를 그대로 연못으로 만든 공원. 둘레 2킬로미터를 걸으면 하루가 시작됩니다.', en: 'A castle moat turned into a pond. Two kilometres around it is a good way to start the day.', photo: 'fukuoka-p1' } },
        { phase: 'morning', time: '10:20', name: { ko: '다자이후 텐만구', en: 'Dazaifu Tenmangu' }, q: '다자이후 텐만구', move: { ko: '지하철+니시테츠 약 30분', en: 'Subway + Nishitetsu, about 30 min' },
          desc: { ko: '학문의 신을 모신 신사. 참배길의 매화와 도리이, 그리고 마메모치(콩떡) 하나.', en: 'A shrine to the god of learning — plum trees, torii, and a skewer of grilled mochi on the approach.', photo: 'fukuoka-p2' } },
        { phase: 'lunch', time: '12:10', name: { ko: '하카타 라멘', en: 'Hakata ramen' }, q: '하카타역 라멘', move: { ko: '지하철+니시테츠 약 35분', en: 'Subway + Nishitetsu, about 35 min' },
          desc: { ko: '돼지뼈 국물에 가는 면, 면을 더 달라고 하면 다시 삶아 줍니다. 하카타역 지하 라멘가도에서.', en: 'Thin noodles in pork broth — ask for a noodle refill and they boil another batch. Try the ramen floor under Hakata Station.' } },
        { phase: 'afternoon', time: '13:40', name: { ko: '구시다 신사', en: 'Kushida Shrine' }, q: '구시다 신사', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
          desc: { ko: '하카타 기온 야마카사 축제의 출발점. 화려한 장식 산(야마)이 신사 안에 전시되어 있습니다.', en: 'Where the Hakata Gion Yamakasa festival starts. Some of the festival floats are kept on the grounds.' } },
        { phase: 'afternoon', time: '14:40', name: { ko: '가와바타 상점가', en: 'Kawabata Shopping Arcade' }, q: '가와바타 상점가', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
          desc: { ko: '400미터 지붕 아래 상점가. 명란, 멘타이코, 오래된 식기 가게가 이어집니다.', en: 'Four hundred metres under one roof: mentaiko, dried fish and old ceramics shops.' } },
        { phase: 'evening', time: '16:00', name: { ko: '나카스 강변', en: 'Nakasu riverside' }, q: '나카스', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
          desc: { ko: '하카타와 텐진 사이의 섬. 해 질 무렵 강을 따라 걷다 보면 야타이 마차가 하나둘 문을 엽니다.', en: 'The island between Hakata and Tenjin. Walk the river at dusk and the yatai carts begin to open.' } },
        { phase: 'evening', time: '17:30', name: { ko: '모모치 · 후쿠오카타워', en: 'Momochi & Fukuoka Tower' }, q: '후쿠오카타워', move: { ko: '지하철 약 20분', en: 'Subway, about 20 min' },
          desc: { ko: '234미터 타워 전망대에서 하카타만과 시내가 한눈에. 해 질 무렵이 가장 좋습니다.', en: 'A 234-metre tower with Hakata Bay on one side and the city on the other. Dusk is the hour.', photo: 'fukuoka-p3' } },
        { phase: 'evening', time: '19:00', name: { ko: '나카스 야타이', en: 'Nakasu yatai stall' }, q: '나카스 야타이', move: { ko: '지하철 약 15분', en: 'Subway, about 15 min' },
          desc: { ko: '강 위에 차를 세우고 여는 포장마차. 돈코츠 라멘, 야키토리, 오뎅을 여덟 명이 나눠 앉아 먹습니다.', en: 'Carts parked by the river: tonkotsu ramen, yakitori, oden, eight stools to a stall.', photo: 'fukuoka-p4' } },
        { phase: 'return', time: '20:40', name: { ko: '하카타역', en: 'Hakata Station' }, q: '하카타역', move: { ko: '지하철 약 5분', en: 'Subway, about 5 min' },
          desc: { ko: '나카스에서 지하철 두 정거장. 공항까지도 여기서 10분입니다.', en: 'Two stops from Nakasu, and ten minutes on to the airport.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍚', dish: { ko: '명란 · 밥 · 된장국', en: 'Mentaiko · rice · miso soup' }, note: { ko: '하카타역 아침 식당에서 명란을 넉넉히.', en: 'A good spoon of mentaiko with breakfast at the station.' } },
      { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍜', dish: { ko: '돈코츠 라멘', en: 'Tonkotsu ramen' }, note: { ko: '가는 면, 반죽 추가(카에다마)가 기본입니다.', en: 'Thin noodles, and a noodle refill is the done thing.' } },
      { slot: { ko: '간식', en: 'Snack' }, emoji: '🍡', dish: { ko: '마메모치 · 우메가에모치', en: 'Mame-mochi · umegae-mochi' }, note: { ko: '다자이후 참배길에서 갓 구운 것.', en: 'Grilled on the Dazaifu approach.' } },
      { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🏮', dish: { ko: '야타이 라멘 · 야키토리 · 오뎅', en: 'Yatai ramen · yakitori · oden' }, note: { ko: '나카스 강변, 여덟 석짜리 포장마차에서.', en: 'At an eight-stool stall on the Nakasu river.' } }
    ],
    photos: [
      { file: 'fukuoka-p1', cap: { ko: '오호리 공원의 연못', en: 'The pond at Ohori Park' } },
      { file: 'fukuoka-p2', cap: { ko: '다자이후 텐만구', en: 'Dazaifu Tenmangu' } },
      { file: 'fukuoka-p3', cap: { ko: '모모치의 후쿠오카타워', en: 'Fukuoka Tower at Momochi' } },
      { file: 'fukuoka-p4', cap: { ko: '나카스 강변의 야타이', en: 'Yatai stalls on the Nakasu river' } }
    ],
    also: [
      { name: { ko: '이토시마 섬', en: 'Itoshima' }, q: '이토시마', desc: { ko: '버스 40분, 바다와 카페와 해변 신사.', en: 'Forty minutes by bus to sea, coffee and a beach shrine.' } },
      { name: { ko: '모지코 레트로', en: 'Mojiko Retro' }, q: '모지코', desc: { ko: 'JR 15분, 100년 된 항구 창고 거리.', en: 'Fifteen minutes by JR to a century-old port of warehouses.' } },
      { name: { ko: '야나가와', en: 'Yanagawa' }, q: '야나가와', desc: { ko: '니시테츠 45분, 뱃사공의 수로 마을.', en: 'Forty-five minutes on Nishitetsu to a canal town with punts.' } }
    ],
    tip: { ko: '야타이는 비 오는 날 쉬는 곳이 많고, 대부분 18시 이후에 엽니다. 다자이후는 오전 10시 전이 한산해요.', en: 'Many yatai stay shut in rain and most open after six. Dazaifu is quiet before ten in the morning.' }
  },

  /* --------------------------------------------------------------- SAPPORO */
  {
    id: 'sapporo', region: 'hokkaido', emoji: '❄️', tint: '#C9B6E4',
    name: { ko: '삿포로', en: 'Sapporo' },
    sub: { ko: '홋카이도', en: 'Hokkaido' },
    tag: { ko: '눈과 시장, 맥주와 양고기', en: 'Snow, a market, beer and lamb' },
    intro: {
      ko: '삿포로는 겨울 도시로 기억되지만, 여름에도 좋습니다. 삿포로역에서 니조 시장, 오도리 공원, 시계탑, 스스키노, 모이와야마 전망대까지 지하철과 버스로 하루에 담깁니다. 해가 일찍 지는 계절에는 야경 시간이 길어 오히려 좋아요.',
      en: 'Sapporo is remembered as a winter city, and it works in summer too. From Sapporo Station, Nijo Market, Odori Park, the clock tower, Susukino and the Moiwa lookout all fit into one day by subway and bus. When the sun sets early, the night view simply lasts longer.'
    },
    seasons: [{ ko: '여름', en: 'Summer' }, { ko: '겨울 눈', en: 'Snow' }, { ko: '사계절', en: 'All year' }],
    transport: { ko: '지하철 + 버스 + 도보', en: 'Subway + bus + walking' },
    duration: { ko: '약 11시간', en: 'About 11 hours' },
    hub: {
      ko: '삿포로역', en: 'Sapporo Station', q: '삿포로역',
      note: { ko: 'JR과 지하철 난보쿠선이 만납니다. 신치토세 공항에서 JR 쾌속으로 37분, 짐은 역 코인로커에.', en: 'JR and the Namboku subway line meet here. Thirty-seven minutes from New Chitose Airport on the rapid, with lockers in the station.' }
    },
    courses: [{
      id: 'oneday',
      title: { ko: '니조 시장에서 모이와야마 야경까지', en: 'Nijo Market to the Moiwa night view' },
      meta: { ko: '9곳 · 약 11시간 · 지하철 4회', en: '9 stops · about 11 hours · 4 rides' },
      steps: [
        { phase: 'start', time: '09:00', name: { ko: '삿포로역', en: 'Sapporo Station' }, q: '삿포로역', move: { ko: '출발', en: 'Start' },
          desc: { ko: '남쪽 출구로 나와 에키마에도리를 따라 15분 걸으면 니조 시장입니다. 지하철보다 걷는 편이 빠릅니다.', en: 'Leave by the south exit and walk fifteen minutes down Ekimae-dori to Nijo Market — faster than the subway.' } },
        { phase: 'morning', time: '09:20', name: { ko: '니조 시장', en: 'Nijo Market' }, q: '니조 시장', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
          desc: { ko: '게, 성게, 연어알이 얼음 위에 깔린 시장. 아침 식사는 해산물덮밥으로 시작하세요.', en: 'Crab, sea urchin and salmon roe on ice. Start the day with a seafood bowl here.', photo: 'sapporo-p1' } },
        { phase: 'morning', time: '10:30', name: { ko: '오도리 공원', en: 'Odori Park' }, q: '오도리 공원', move: { ko: '도보 약 12분', en: 'Walk, about 12 min' },
          desc: { ko: '도시를 동서로 가르는 1.5킬로미터 공원. 2월 눈축제, 여름에는 라일락과 맥주 정원이 열립니다.', en: 'A mile and a half of park cutting the city east to west — snow festival in February, lilacs and beer gardens in summer.', photo: 'sapporo-p2' } },
        { phase: 'morning', time: '11:20', name: { ko: '삿포로 시계탑', en: 'Sapporo Clock Tower' }, q: '삿포로 시계탑', move: { ko: '도보 약 5분', en: 'Walk, about 5 min' },
          desc: { ko: '1878년 농학교 연무장으로 지은 목조 건물. 시계는 지금도 매시 정각에 울립니다.', en: 'An 1878 drill hall for the agricultural school. The clock still strikes the hour.' } },
        { phase: 'lunch', time: '12:10', name: { ko: '스스키노 스프카레', en: 'Soup curry in Susukino' }, q: '스스키노', move: { ko: '지하철 약 5분', en: 'Subway, about 5 min' },
          desc: { ko: '삿포로가 만든 음식, 스프카레. 닭다리와 20가지 야채가 들어간 국물 카레로 점심.', en: 'Soup curry is Sapporo’s own dish — a thin, spiced broth with chicken leg and a pile of vegetables.' } },
        { phase: 'afternoon', time: '13:40', name: { ko: '홋카이도 신궁', en: 'Hokkaido Shrine' }, q: '홋카이도 신궁', move: { ko: '지하철 약 20분', en: 'Subway, about 20 min' },
          desc: { ko: '숲에 둘러싸인 신궁. 5월의 벚꽃과 6월의 라일락이 유명하고, 겨울에는 눈길 참배가 장관입니다.', en: 'A shrine inside a forest — famous for May cherries and June lilacs, and for its snow-covered approach in winter.', photo: 'sapporo-p3' } },
        { phase: 'afternoon', time: '15:20', name: { ko: '다누키코지 상점가', en: 'Tanukikoji Arcade' }, q: '다누키코지', move: { ko: '지하철 약 15분', en: 'Subway, about 15 min' },
          desc: { ko: '300미터 지붕 아래 상점가. 털모자, 목도리, 기념품과 오래된 식당이 섞여 있습니다.', en: 'Three hundred metres under one roof: hats, scarves, souvenirs and old diners.' } },
        { phase: 'evening', time: '16:40', name: { ko: '모이와야마 전망대', en: 'Moiwa lookout' }, q: '모이와야마 전망대', move: { ko: '전차+로프웨이 약 40분', en: 'Tram + ropeway, about 40 min' },
          desc: { ko: '로프웨이를 두 번 갈아타고 올라가면 삿포로 시내가 바둑판처럼 펼쳐집니다. 겨울에는 눈 위의 불빛이 특히 선명해요.', en: 'Two ropeways up, and the grid of Sapporo opens below. In winter the lights are sharpest against the snow.', photo: 'sapporo-p4' } },
        { phase: 'return', time: '19:30', name: { ko: '스스키노 · 삿포로역', en: 'Susukino, then Sapporo Station' }, q: '스스키노', move: { ko: '전차 약 20분', en: 'Tram, about 20 min' },
          desc: { ko: '내려와서 스스키노 골목에서 징기스칸 저녁, 그리고 지하철로 두 정거장이면 역입니다.', en: 'Come down for grilled lamb in a Susukino lane, then two subway stops back to the station.' } }
      ]
    }],
    food: [
      { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🦀', dish: { ko: '해산물덮밥 · 게 · 연어알', en: 'Seafood bowl · crab · salmon roe' }, note: { ko: '니조 시장에서 아침부터.', en: 'From first thing at Nijo Market.' } },
      { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍛', dish: { ko: '스프카레', en: 'Soup curry' }, note: { ko: '매운 정도를 고를 수 있습니다.', en: 'You pick the heat.' } },
      { slot: { ko: '간식', en: 'Snack' }, emoji: '🍈', dish: { ko: '멜론 · 소프트아이스', en: 'Melon · soft ice cream' }, note: { ko: '여름 멜론과 겨울 아이스크림 모두.', en: 'Summer melon, winter ice cream.' } },
      { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍖', dish: { ko: '징기스칸 · 삿포로 생맥주', en: 'Jingisukan · Sapporo draft beer' }, note: { ko: '양고기를 둥근 철판에 구워 먹는 삿포로식.', en: 'Lamb grilled on the domed iron plate, with a cold beer.' } }
    ],
    photos: [
      { file: 'sapporo-p1', cap: { ko: '니조 시장의 게와 성게', en: 'Crab and sea urchin at Nijo Market' } },
      { file: 'sapporo-p2', cap: { ko: '오도리 공원', en: 'Odori Park' } },
      { file: 'sapporo-p3', cap: { ko: '홋카이도 신궁의 참배길', en: 'The approach to Hokkaido Shrine' } },
      { file: 'sapporo-p4', cap: { ko: '모이와야마에서 본 삿포로', en: 'Sapporo from the Moiwa lookout' } }
    ],
    also: [
      { name: { ko: '오타루 운하', en: 'Otaru Canal' }, q: '오타루 운하', desc: { ko: 'JR 35분, 유리 공예와 초콜릿, 운하의 밤.', en: 'Thirty-five minutes by JR: glass, chocolate and the canal at night.' } },
      { name: { ko: '삿포로 맥주 박물관', en: 'Sapporo Beer Museum' }, q: '삿포로 맥주 박물관', desc: { ko: '1876년 공장 건물에서 시음까지.', en: 'An 1876 brewery building, with tasting at the end.' } },
      { name: { ko: '조잔케이 온천', en: 'Jozankei Onsen' }, q: '조잔케이 온천', desc: { ko: '시내에서 버스 60분, 계곡의 노천탕.', en: 'An hour by bus to a gorge of hot springs.' } }
    ],
    tip: { ko: '겨울에는 해가 16시면 집니다. 모이와야마 로프웨이는 16시 이전에 올라가세요. 니조 시장은 오후 5시면 닫습니다.', en: 'In winter the sun is down by four — be on the Moiwa ropeway before then. Nijo Market closes at five.' }
  }
];
