const THEMES = [
/* ------------------------------------------------------------ 01 온천·료칸 */
{
  id: 'onsen', emoji: '♨️', tint: '#9BD3C4',
  name: { ko: '온천 · 료칸 힐링', en: 'Hot springs & ryokan' },
  sub: { ko: '하루를 내려놓는 물과 온도', en: 'A day given to water and warmth' },
  tag: { ko: '노천탕 · 료칸 · 계곡', en: 'Open-air baths, ryokan, a gorge' },
  intro: {
    ko: '신주쿠에서 85분이면 하코네입니다. 로망스카를 타고 올라가 낮에는 호수와 화산 계곡을 보고, 오후에는 노천탕에 들어가고, 저녁은 료칸에서 나온 요리를 먹습니다. 짐은 역 보관함에 맡기고 수건과 세면도구만 챙기세요.',
    en: 'Eighty-five minutes from Shinjuku and you are in Hakone. Ride the Romancecar up, spend the day at the lake and the volcanic valley, take an open-air bath in the afternoon, and eat a ryokan dinner before the train back. Leave the luggage at the station and carry only a towel.'
  },
  seasons: [{ ko: '겨울 눈', en: 'Snow' }, { ko: '가을 단풍', en: 'Autumn leaves' }, { ko: '사계절', en: 'All year' }],
  transport: { ko: '전철 + 버스 + 도보', en: 'Train + bus + walking' },
  duration: { ko: '약 12시간', en: 'About 12 hours' },
  hub: {
    ko: '하코네유모토역', en: 'Hakone-Yumoto Station', q: '하코네유모토역',
    note: {
      ko: '신주쿠에서 오다큐 로망스카로 85분, 환승 없이 닿습니다. 역 앞에서 온천 거리와 버스가 시작됩니다.',
      en: 'Eighty-five minutes from Shinjuku on the Odakyu Romancecar with no change. The onsen street and the buses start at the station door.'
    }
  },
  course: {
    title: { ko: '하코네 — 호수와 노천탕, 료칸 저녁', en: 'Hakone — the lake, a bath, a ryokan dinner' },
    meta: { ko: '7곳 · 약 12시간 · 이동 2시간 30분', en: '7 stops · about 12 hours · 2.5 h travelling' },
    steps: [
      { phase: 'start', time: '08:40', name: { ko: '신주쿠역', en: 'Shinjuku Station' }, q: '신주쿠역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '오다큐 로망스카는 전 좌석 지정입니다. 미리 예약하고 창가 자리를 잡으면 다마강 계곡이 따라옵니다.', en: 'The Romancecar is all reserved seats. Book ahead and take a window: the Tama river valley runs alongside.' } },
      { phase: 'morning', time: '10:10', name: { ko: '하코네유모토', en: 'Hakone-Yumoto' }, q: '하코네유모토역', move: { ko: '전철 약 85분', en: 'Train, about 85 min' },
        desc: { ko: '역 안 상점가에서 온천만두와 수건을 사고, 등산철도로 소운잔까지 올라갑니다.', en: 'Buy an onsen bun and a towel in the station shops, then take the mountain railway up to Sounzan.', photo: 'th-onsen' } },
      { phase: 'morning', time: '11:20', name: { ko: '오와쿠다니', en: 'Owakudani' }, q: '오와쿠다니', move: { ko: '철도+로프웨이 약 40분', en: 'Railway + ropeway, about 40 min' },
        desc: { ko: '유황 연기가 솟는 화산 계곡. 검은 달걀 하나를 까 먹고, 날이 맑으면 후지산이 정면에 보입니다.', en: 'A volcanic valley of sulphur steam. Peel one black egg and, on a clear day, Fuji is straight ahead.' } },
      { phase: 'lunch', time: '12:40', name: { ko: '아시노코 호수', en: 'Lake Ashi' }, q: '아시노코', move: { ko: '로프웨이+해적선 약 30분', en: 'Ropeway + boat, about 30 min' },
        desc: { ko: '호수를 가로지르는 배를 타고 모토하코네까지. 배 위에서 물 위의 도리이를 봅니다. 점심은 항구 근처에서.', en: 'Cross the lake by boat to Moto-Hakone and see the torii standing in the water. Lunch near the harbour.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '온천 거리', en: 'The onsen street' }, q: '하코네유모토 온천', move: { ko: '버스 약 35분', en: 'Bus, about 35 min' },
        desc: { ko: '유모토로 돌아와 족욕탕이나 당일 온천에 들어갑니다. 노천탕은 대개 15시부터 손님을 받습니다.', en: 'Back to Yumoto for a foot bath or a day-use bath. Most open-air baths take day guests from three.' } },
      { phase: 'evening', time: '17:30', name: { ko: '료칸 저녁', en: 'Ryokan dinner' }, q: '하코네유모토 료칸', move: { ko: '도보', en: 'On foot' },
        desc: { ko: '당일 이용이 가능한 료칸에서 가이세키를 먹습니다. 예약할 때 당일 식사 가능 여부를 꼭 확인하세요.', en: 'A kaiseki dinner at a ryokan that takes day guests — confirm that when you book.', photo: 'th-onsen-p2' } },
      { phase: 'return', time: '19:40', name: { ko: '하코네유모토역', en: 'Hakone-Yumoto Station' }, q: '하코네유모토역', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '신주쿠행 로망스카의 막차는 20시 전후입니다. 표는 아침에 돌아오는 시간으로 미리 사 두세요.', en: 'The last Romancecar to Shinjuku leaves around eight — buy the return with a time in the morning.' } },
      { phase: 'return', time: '21:10', name: { ko: '신주쿠역', en: 'Shinjuku Station' }, q: '신주쿠역', move: { ko: '전철 약 85분', en: 'Train, about 85 min' },
        desc: { ko: '도착하면 바로 지하철로 갈아탈 수 있습니다. 온천 뒤라 발이 가볍습니다.', en: 'The subway is right there when you arrive, and after a bath your feet are light.' } }
    ]
  },
  conds: [
    { k: { ko: '준비물', en: 'What to bring' }, v: { ko: '수건, 세면도구, 여벌 양말, 500엔 동전', en: 'Towel, toiletries, spare socks, ¥100 coins' } },
    { k: { ko: '문신', en: 'Tattoos' }, v: { ko: '일부 온천은 문신 입장을 제한합니다. 개인탕(가족탕)을 예약하면 확실합니다.', en: 'Some baths restrict tattoos — a private bath (kashikiri) avoids the question.' } },
    { k: { ko: '예약', en: 'Booking' }, v: { ko: '당일 식사·개인탕은 주말에 마감이 빠릅니다. 3일 전에는 예약하세요.', en: 'Day meals and private baths sell out early at weekends — book three days ahead.' } }
  ],
  places: [
    { name: { ko: '하코네 유모토', en: 'Hakone Yumoto' }, region: 'kanto', q: '하코네유모토', note: { ko: '가장 가까운 온천 마을. 당일치기 손님을 받는 곳이 많습니다.', en: 'The closest onsen town, with plenty of day-use baths.' } },
    { name: { ko: '오와쿠다니', en: 'Owakudani' }, region: 'kanto', q: '오와쿠다니', note: { ko: '화산 연기와 검은 달걀. 로프웨이로 올라갑니다.', en: 'Volcanic steam and black eggs, reached by ropeway.' } },
    { name: { ko: '아시노코 호수', en: 'Lake Ashi' }, region: 'kanto', q: '아시노코', note: { ko: '물 위의 도리이와 유람선. 맑은 날 후지산.', en: 'A torii in the water, sightseeing boats and, on clear days, Fuji.' } },
    { name: { ko: '센고쿠하라', en: 'Sengokuhara' }, region: 'kanto', q: '센고쿠하라', note: { ko: '가을 억새밭이 은빛으로 물드는 고원.', en: 'A plateau of silver pampas grass in autumn.' } },
    { name: { ko: '아타미', en: 'Atami' }, region: 'kanto', q: '아타미 온천', note: { ko: '도쿄에서 신칸센 40분, 바다를 보는 온천.', en: 'Forty minutes from Tokyo by Shinkansen, with baths over the sea.' } },
    { name: { ko: '이즈 온천', en: 'Izu hot springs' }, region: 'kanto', q: '이즈 온천', note: { ko: '바다와 산을 함께 끼고 도는 온천 마을들.', en: 'Onsen towns between the mountains and the sea.' } },
    { name: { ko: '기노사키 온천', en: 'Kinosaki Onsen' }, region: 'kansai', q: '기노사키 온천', note: { ko: '유카타를 입고 다리 일곱 개를 건너며 일곱 탕을 도는 마을.', en: 'Seven baths across seven canals, walked in a yukata.' } },
    { name: { ko: '아리마 온천', en: 'Arima Onsen' }, region: 'kansai', q: '아리마 온천', note: { ko: '고베 뒤편, 일본에서 가장 오래된 온천 중 하나.', en: 'Behind Kobe, one of the oldest baths in Japan.' } },
    { name: { ko: '벳푸', en: 'Beppu' }, region: 'kyushu', q: '벳푸 온천', note: { ko: '온천수 양이 일본 최대. 지옥순례와 모래탕.', en: 'Japan’s biggest volume of hot water, with hells and sand baths.' } },
    { name: { ko: '유후인', en: 'Yufuin' }, region: 'kyushu', q: '유후인', note: { ko: '유후다케 아래의 조용한 온천 마을.', en: 'A quiet onsen town under Mount Yufu.' } },
    { name: { ko: '노보리베쓰', en: 'Noboribetsu' }, region: 'hokkaido', q: '노보리베쓰', note: { ko: '지옥골 계곡과 유황 온천, 홋카이도 최고의 온천 마을.', en: 'A sulphur valley and Hokkaido’s best-known bath town.' } },
    { name: { ko: '조잔케이', en: 'Jozankei' }, region: 'hokkaido', q: '조잔케이', note: { ko: '삿포로에서 버스 60분, 계곡 노천탕.', en: 'An hour from Sapporo to gorge-side open-air baths.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '주먹밥 · 온천만두', en: 'Rice balls · onsen buns' }, note: { ko: '전철을 타기 전에 역에서.', en: 'At the station before the train.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍜', dish: { ko: '산소바 · 와사비 소바', en: 'Mountain soba · wasabi soba' }, note: { ko: '호수 근처 가게는 14시에 닫는 곳이 많습니다.', en: 'Lakeside kitchens often close at two.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🥚', dish: { ko: '검은 달걀 · 온천 푸딩', en: 'Black egg · onsen pudding' }, note: { ko: '오와쿠다니에서 하나, 하나는 길에서.', en: 'One at Owakudani, one for the road.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍱', dish: { ko: '가이세키 · 사시미 · 지역 술', en: 'Kaiseki · sashimi · local sake' }, note: { ko: '료칸 당일 식사는 예약이 필수입니다.', en: 'A ryokan dinner needs a booking.' } }
  ],
  photos: [
    { file: 'th-onsen', cap: { ko: '하코네 유모토의 온천 거리', en: 'The onsen street at Hakone Yumoto' } },
    { file: 'th-onsen-p2', cap: { ko: '료칸의 노천탕', en: 'An open-air bath at a ryokan' } }
  ],
  tip: { ko: '오와쿠다니는 유황 농도가 높은 날 통행이 제한될 수 있습니다. 로프웨이 운행 여부를 아침에 확인하세요.', en: 'Owakudani can close when sulphur levels are high — check the ropeway in the morning.' }
},

/* ------------------------------------------------------------ 02 미식·시장 */
{
  id: 'food', emoji: '🍜', tint: '#FFC46B',
  name: { ko: '미식 · 시장 먹방', en: 'Food markets & eating' },
  sub: { ko: '아침 시장에서 밤 골목까지', en: 'From the morning market to a night alley' },
  tag: { ko: '시장 · 라멘 · 타코야키 · 야타이', en: 'Markets, ramen, takoyaki, yatai' },
  intro: {
    ko: '일본 여행에서 가장 확실한 즐거움은 먹는 일입니다. 오사카 난바를 중심으로 구로몬 시장에서 아침을, 신세카이에서 점심을, 도톤보리에서 저녁을 먹는 하루입니다. 이동은 짧고, 먹는 양은 많습니다.',
    en: 'The surest pleasure of a trip to Japan is eating. A day built around Namba in Osaka: breakfast at Kuromon Market, lunch in Shinsekai, dinner in Dotonbori. Short walks, long meals.'
  },
  seasons: [{ ko: '사계절', en: 'All year' }, { ko: '겨울 게', en: 'Winter crab' }, { ko: '가을 산물', en: 'Autumn produce' }],
  transport: { ko: '지하철 + 도보', en: 'Subway + walking' },
  duration: { ko: '약 10시간', en: 'About 10 hours' },
  hub: {
    ko: '난바역', en: 'Namba Station', q: '난바역',
    note: {
      ko: '오사카 미식의 중심. 시장·골목·강변이 모두 도보 15분 안에 있습니다.',
      en: 'The middle of Osaka eating: market, alleys and riverside all within fifteen minutes on foot.'
    }
  },
  course: {
    title: { ko: '난바 — 아침 시장부터 밤 골목까지', en: 'Namba — market breakfast to a night alley' },
    meta: { ko: '8곳 · 약 10시간 · 도보 6km', en: '8 stops · about 10 hours · 6 km on foot' },
    steps: [
      { phase: 'start', time: '08:50', name: { ko: '난바역', en: 'Namba Station' }, q: '난바역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '배고픈 채로 출발하세요. 오늘은 걷는 것보다 먹는 사이가 짧습니다.', en: 'Leave hungry. Today the gaps between meals are short.' } },
      { phase: 'morning', time: '09:10', name: { ko: '구로몬 시장', en: 'Kuromon Market' }, q: '구로몬 시장', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '참치 손질하는 가게, 가리비 굽는 냄새, 성게 덮밥. 서서 먹고 다음 좌판으로.', en: 'Tuna being cut, scallops on the grill, sea urchin on rice. Eat standing, move on.', photo: 'th-food' } },
      { phase: 'morning', time: '11:00', name: { ko: '구로몬 뒷골목 커피', en: 'Coffee behind the market' }, q: '니혼바시 커피', move: { ko: '도보 약 5분', en: 'Walk, about 5 min' },
        desc: { ko: '시장 뒤 오래된 찻집에서 한 잔. 오사카의 아침 커피는 진하고 쌉니다.', en: 'An old coffee house behind the market: dark, cheap, Osaka morning coffee.' } },
      { phase: 'lunch', time: '12:20', name: { ko: '신세카이 쿠시카츠', en: 'Kushikatsu in Shinsekai' }, q: '신세카이', move: { ko: '지하철 약 15분', en: 'Subway, about 15 min' },
        desc: { ko: '꼬치에 튀김옷을 입혀 바삭하게. 소스는 한 번만 찍는 게 규칙입니다.', en: 'Skewers fried crisp, and the one rule: dip once, never twice.', photo: 'th-food-p2' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '니혼바시 · 센니치마에', en: 'Nihonbashi & Sennichimae' }, q: '센니치마에', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
        desc: { ko: '오래된 상점가와 도구 가게 사이로 단팥빵, 타코야키, 아이스크림이 이어집니다.', en: 'Old arcades and tool shops, with bean buns, takoyaki and ice cream in between.' } },
      { phase: 'evening', time: '16:00', name: { ko: '도톤보리 리버워크', en: 'Dotonbori riverwalk' }, q: '도톤보리', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '강을 따라 걷다가 사람 많은 간판 앞에서 사진. 해 질 무렵 네온이 켜집니다.', en: 'Walk the canal and stop at the crowded signs for the photo. The neon comes on at dusk.' } },
      { phase: 'evening', time: '18:00', name: { ko: '오코노미야키 저녁', en: 'Okonomiyaki dinner' }, q: '오코노미야키', move: { ko: '도보 약 8분', en: 'Walk, about 8 min' },
        desc: { ko: '철판 앞자리에서 반죽이 익는 걸 보며 기다립니다. 맥주 한 잔과 함께.', en: 'Sit at the griddle, watch the batter set, and have a beer.' } },
      { phase: 'return', time: '20:00', name: { ko: '난바역', en: 'Namba Station' }, q: '난바역', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '배부른 채로 걸어서 역까지. 야식은 편의점에서 하나쯤.', en: 'Walk back full. A convenience-store snack for later is allowed.' } }
    ]
  },
  conds: [
    { k: { ko: '예산', en: 'Budget' }, v: { ko: '1인 8,000~15,000엔. 시장에서 조금씩, 저녁은 한 끼 제대로.', en: '¥8,000–15,000 a person: small plates by day, one proper dinner.' } },
    { k: { ko: '주의', en: 'Watch out' }, v: { ko: '시장은 현금만 받는 곳이 많습니다. 1,000엔 지폐를 준비하세요.', en: 'Many market stalls take cash only — carry ¥1,000 notes.' } },
    { k: { ko: '알레르기', en: 'Allergies' }, v: { ko: '가게 이름보다 재료를 물어보세요. 밀·갑각류·땅콩이 흔합니다.', en: 'Ask about ingredients rather than names. Wheat, shellfish and peanuts are common.' } }
  ],
  places: [
    { name: { ko: '구로몬 시장', en: 'Kuromon Market' }, region: 'kansai', q: '구로몬 시장', note: { ko: '오사카의 부엌. 150개 가게가 580미터에 붙어 있습니다.', en: 'Osaka’s kitchen: 150 shops along 580 metres.' } },
    { name: { ko: '도톤보리', en: 'Dotonbori' }, region: 'kansai', q: '도톤보리', note: { ko: '간판과 냄새의 거리. 밤이 본체입니다.', en: 'Signs and smells — the street is really a night place.' } },
    { name: { ko: '신세카이', en: 'Shinsekai' }, region: 'kansai', q: '신세카이', note: { ko: '쿠시카츠와 츠텐카쿠, 1912년의 놀이터.', en: 'Kushikatsu and Tsutenkaku, a 1912 amusement district.' } },
    { name: { ko: '우라난바', en: 'Ura-Namba' }, region: 'kansai', q: '우라난바', note: { ko: '관광객보다 동네 사람이 많은 골목 술집.', en: 'Backstreet bars where locals outnumber visitors.' } },
    { name: { ko: '쿠로몬 시장 아침', en: 'Market breakfasts' }, region: 'kansai', q: '구로몬 시장 아침', note: { ko: '9시부터 문을 엽니다. 11시면 줄이 길어집니다.', en: 'Open from nine; by eleven the queues are long.' } },
    { name: { ko: '니시키 시장', en: 'Nishiki Market' }, region: 'kansai', q: '니시키 시장', note: { ko: '교토의 400미터 실내 시장. 절임과 말차.', en: 'Kyoto’s 400-metre covered market: pickles and matcha.' } },
    { name: { ko: '니조 시장', en: 'Nijo Market' }, region: 'hokkaido', q: '니조 시장', note: { ko: '삿포로의 게와 성게, 아침 해산물덮밥.', en: 'Sapporo crab, sea urchin and morning seafood bowls.' } },
    { name: { ko: '하카타 가와바타', en: 'Kawabata, Hakata' }, region: 'kyushu', q: '가와바타 상점가', note: { ko: '명란과 식기, 400미터 지붕 아래.', en: 'Mentaiko and ceramics under one 400-metre roof.' } },
    { name: { ko: '나카스 야타이', en: 'Nakasu yatai' }, region: 'kyushu', q: '나카스 야타이', note: { ko: '강 위의 포장마차. 라멘과 오뎅.', en: 'Riverside food carts: ramen and oden.' } },
    { name: { ko: '아메요코', en: 'Ameyoko' }, region: 'kanto', q: '아메요코', note: { ko: '우에노의 시장 상점가. 간식과 해산물.', en: 'Ueno’s market street: snacks and seafood.' } },
    { name: { ko: '쓰키지 장외시장', en: 'Tsukiji Outer Market' }, region: 'kanto', q: '쓰키지 장외시장', note: { ko: '도쿄 아침의 기준. 참치와 달걀말이.', en: 'The standard Tokyo breakfast: tuna and rolled egg.' } },
    { name: { ko: '오모이데요코초', en: 'Omoide Yokocho' }, region: 'kanto', q: '오모이데요코초', note: { ko: '신주쿠의 야키토리 골목.', en: 'Shinjuku’s yakitori lane.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🐟', dish: { ko: '해산물덮밥 · 가리비구이', en: 'Seafood bowl · grilled scallops' }, note: { ko: '시장에서 서서 먹는 첫 끼.', en: 'The first meal, eaten standing at the market.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍢', dish: { ko: '쿠시카츠 · 돈부리', en: 'Kushikatsu · rice bowls' }, note: { ko: '신세카이 골목에서.', en: 'In a Shinsekai lane.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🐙', dish: { ko: '타코야키 · 호르몬 · 크레페', en: 'Takoyaki · pork buns · crepes' }, note: { ko: '강변을 걸으며 하나씩.', en: 'One at a time along the canal.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🥞', dish: { ko: '오코노미야키 · 야키소바', en: 'Okonomiyaki · yakisoba' }, note: { ko: '철판 앞자리에 앉아서.', en: 'At a griddle counter.' } }
  ],
  photos: [
    { file: 'th-food', cap: { ko: '구로몬 시장의 좌판', en: 'Stalls at Kuromon Market' } },
    { file: 'th-food-p2', cap: { ko: '신세카이의 쿠시카츠', en: 'Kushikatsu in Shinsekai' } }
  ],
  tip: { ko: '시장은 오후 5시면 대부분 닫습니다. 저녁 먹방은 도톤보리와 우라난바로 넘어가세요.', en: 'Most market stalls close at five — move to Dotonbori and Ura-Namba for the evening.' }
},

/* ------------------------------------------------------------ 03 야경·전망대 */
{
  id: 'night', emoji: '🌃', tint: '#8FA8DB',
  name: { ko: '야경 · 전망대', en: 'Night views & observatories' },
  sub: { ko: '해가 진 뒤의 도시를 오르는 코스', en: 'A day that climbs as the city lights up' },
  tag: { ko: '전망대 · 다리 · 네온', en: 'Observatories, bridges, neon' },
  intro: {
    ko: '도쿄의 야경은 높이에서 봐야 합니다. 오후에 시부야 스카이에 올라 낮의 도시를 보고, 오다이바로 이동해 바다와 다리를 보고, 마지막에는 도쿄타워 아래에서 불을 올려다봅니다. 낮 코스이면서 저녁에 완성되는 하루입니다.',
    en: 'Tokyo’s night is best seen from height. Go up Shibuya Sky in the afternoon for the day view, move to Odaiba for the water and the bridge, and finish under Tokyo Tower looking up at the lights. A daytime route that is finished after dark.'
  },
  seasons: [{ ko: '사계절', en: 'All year' }, { ko: '겨울 맑은 밤', en: 'Clear winter nights' }],
  transport: { ko: 'JR + 유리카모메 + 도보', en: 'JR + Yurikamome + walking' },
  duration: { ko: '약 9시간', en: 'About 9 hours' },
  hub: {
    ko: '시부야역', en: 'Shibuya Station', q: '시부야역',
    note: {
      ko: '스카이 전망대가 역 위에 있습니다. 짐은 역 코인로커에 맡기고 몸만 올라가세요.',
      en: 'The Sky observatory sits on top of the station. Use a locker and go up with nothing in your hands.'
    }
  },
  course: {
    title: { ko: '시부야에서 도쿄타워까지, 해 질 무렵', en: 'Shibuya to Tokyo Tower, through dusk' },
    meta: { ko: '6곳 · 약 9시간 · 이동 1시간 40분', en: '6 stops · about 9 hours · 1 h 40 travelling' },
    steps: [
      { phase: 'start', time: '14:00', name: { ko: '시부야역', en: 'Shibuya Station' }, q: '시부야역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '스카이 입장은 시간 지정제입니다. 해 지기 40분 전 시간을 예약하면 낮과 밤을 한 번에 봅니다.', en: 'Shibuya Sky is timed entry. Book a slot forty minutes before sunset and you get both versions.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '시부야 스카이', en: 'Shibuya Sky' }, q: '시부야 스카이', move: { ko: '도보 약 3분', en: 'Walk, about 3 min' },
        desc: { ko: '229미터 옥상. 스크램블 교차로가 아래로 내려다보이고, 날이 맑으면 후지산과 스카이라인이 함께 보입니다.', en: 'A 229-metre roof over the scramble crossing, with Fuji and the skyline on a clear day.', photo: 'th-night' } },
      { phase: 'afternoon', time: '16:00', name: { ko: '오다이바', en: 'Odaiba' }, q: '오다이바', move: { ko: 'JR+유리카모메 약 35분', en: 'JR + Yurikamome, about 35 min' },
        desc: { ko: '바다 위로 지나는 무인 전철. 창밖으로 레인보우 브리지가 통째로 지나갑니다.', en: 'The driverless train over the water — the Rainbow Bridge fills the window.' } },
      { phase: 'evening', time: '17:20', name: { ko: '레인보우 브리지', en: 'Rainbow Bridge' }, q: '레인보우 브리지', move: { ko: '유리카모메 약 12분', en: 'Yurikamome, about 12 min' },
        desc: { ko: '보행 산책로(프로메나드)는 무료입니다. 바람이 세니 겉옷을 꼭 챙기세요.', en: 'The pedestrian promenade is free. It is windy up there — bring a layer.' } },
      { phase: 'evening', time: '18:40', name: { ko: '도쿄타워', en: 'Tokyo Tower' }, q: '도쿄타워', move: { ko: '전철 약 35분', en: 'Train, about 35 min' },
        desc: { ko: '150미터 전망대에 올라가거나, 아래 공원에서 올려다보기. 밤 8시까지 불이 들어옵니다.', en: 'Go up to the 150-metre deck, or stand in the park below and look up. The lights stay on until eight.', photo: 'th-night-p2' } },
      { phase: 'return', time: '20:00', name: { ko: '하마마쓰초역', en: 'Hamamatsucho Station' }, q: '하마마쓰초역', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '타워에서 걸어서 역까지. 여기서 야마노테선으로 어디든 돌아갑니다.', en: 'Walk from the tower to the station, and the Yamanote line takes you anywhere.' } }
    ]
  },
  conds: [
    { k: { ko: '예약', en: 'Booking' }, v: { ko: '시부야 스카이는 시간 지정 예약제. 해 질 무렵 시간대가 가장 빨리 팔립니다.', en: 'Shibuya Sky is timed-entry; the sunset slot sells out first.' } },
    { k: { ko: '날씨', en: 'Weather' }, v: { ko: '비가 오면 유리창에 물방울이 맺혀 전망이 흐려집니다. 맑은 날로 잡으세요.', en: 'Rain beads the glass. Pick a clear day.' } },
    { k: { ko: '복장', en: 'Clothing' }, v: { ko: '옥상과 다리 위는 바람이 셉니다. 겉옷과 편한 신발.', en: 'Rooftops and bridges are windy — a layer and comfortable shoes.' } }
  ],
  places: [
    { name: { ko: '시부야 스카이', en: 'Shibuya Sky' }, region: 'kanto', q: '시부야 스카이', note: { ko: '229미터 옥상, 스크램블 교차로가 아래.', en: 'A 229-metre roof above the scramble.' } },
    { name: { ko: '도쿄도청 전망실', en: 'Tokyo Metropolitan Government Building' }, region: 'kanto', q: '도쿄도청 전망실', note: { ko: '무료, 45층, 서쪽 빌딩숲.', en: 'Free, 45th floor, the western skyline.' } },
    { name: { ko: '도쿄타워', en: 'Tokyo Tower' }, region: 'kanto', q: '도쿄타워', note: { ko: '빛의 탑. 아래에서 올려다보는 것도 좋습니다.', en: 'A tower of light, good from below too.' } },
    { name: { ko: '레인보우 브리지', en: 'Rainbow Bridge' }, region: 'kanto', q: '레인보우 브리지', note: { ko: '무료 보행 산책로에서 바다와 시내.', en: 'A free promenade over the bay.' } },
    { name: { ko: '롯폰기 힐스', en: 'Roppongi Hills' }, region: 'kanto', q: '롯폰기 힐스', note: { ko: '도쿄타워를 정면으로 보는 전망대.', en: 'The deck that faces Tokyo Tower.' } },
    { name: { ko: '오다이바 해변', en: 'Odaiba beach' }, region: 'kanto', q: '오다이바', note: { ko: '모래사장에서 다리와 야경.', en: 'Bridge and lights from the sand.' } },
    { name: { ko: '아베노 하루카스', en: 'Abeno Harukas' }, region: 'kansai', q: '아베노 하루카스', note: { ko: '오사카 300미터 전망대.', en: 'Osaka’s 300-metre deck.' } },
    { name: { ko: '우메다 공중정원', en: 'Umeda Sky Building' }, region: 'kansai', q: '우메다 공중정원', note: { ko: '두 빌딩을 잇는 옥상 정원.', en: 'A rooftop garden bridging two towers.' } },
    { name: { ko: '고베 기타노 이진칸', en: 'Kitano, Kobe' }, region: 'kansai', q: '고베 기타노', note: { ko: '언덕 위 저택에서 내려다보는 항구의 불빛.', en: 'Harbour lights from a hill of old houses.' } },
    { name: { ko: '모이와야마', en: 'Moiwa' }, region: 'hokkaido', q: '모이와야마 전망대', note: { ko: '삿포로의 바둑판 불빛.', en: 'The grid of Sapporo, lit.' } },
    { name: { ko: '후쿠오카타워', en: 'Fukuoka Tower' }, region: 'kyushu', q: '후쿠오카타워', note: { ko: '하카타만과 시내를 함께.', en: 'The bay and the city at once.' } },
    { name: { ko: '나가사키 이나사산', en: 'Inasa, Nagasaki' }, region: 'kyushu', q: '이나사산 전망대', note: { ko: '일본 3대 야경으로 꼽히는 항구 도시.', en: 'One of Japan’s three great night views.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '☕', dish: { ko: '토스트 · 커피', en: 'Toast · coffee' }, note: { ko: '늦게 시작하는 날이니 가볍게.', en: 'A light start on a late day.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍔', dish: { ko: '시부야 골목의 정식 · 버거', en: 'A set lunch or burger in Shibuya' }, note: { ko: '전망대 앞은 줄이 깁니다. 한 블록 뒤로.', en: 'Queues at the tower — go a block back.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🍰', dish: { ko: '디저트 · 아이스크림', en: 'Dessert · ice cream' }, note: { ko: '오다이바 쇼핑몰 안에서.', en: 'Inside an Odaiba mall.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍜', dish: { ko: '라멘 · 이자카야', en: 'Ramen · izakaya' }, note: { ko: '하마마쓰초 골목에서 마무리.', en: 'Finish in a Hamamatsucho lane.' } }
  ],
  photos: [
    { file: 'th-night', cap: { ko: '시부야 스카이에서 본 도쿄', en: 'Tokyo from Shibuya Sky' } },
    { file: 'th-night-p2', cap: { ko: '도쿄타워의 밤', en: 'Tokyo Tower at night' } }
  ],
  tip: { ko: '전망대는 날씨로 닫히기도 합니다. 예약 전에 당일 운행 안내를 확인하고, 취소 규정을 읽어 두세요.', en: 'Observatories close for weather. Check the day’s notice and the cancellation terms before booking.' }
},

/* ------------------------------------------------------------ 04 애니·서브컬처 */
{
  id: 'anime', emoji: '🎮', tint: '#C9B6E4',
  name: { ko: '애니메이션 · 서브컬처 성지', en: 'Anime & subculture districts' },
  sub: { ko: '아키하바라에서 나카노까지, 굿즈의 하루', en: 'Akihabara to Nakano, a day of goods' },
  tag: { ko: '아키하바라 · 이케부쿠로 · 나카노', en: 'Akihabara, Ikebukuro, Nakano' },
  intro: {
    ko: '도쿄의 서브컬처는 한 동네에 모여 있지 않습니다. 아키하바라의 전자·피규어 거리, 이케부쿠로의 캐릭터 숍, 나카노 브로드웨이의 중고 골목이 각각 다른 결을 냅니다. 오타쿠의 하루는 이 세 곳을 잇는 JR 한 줄이면 됩니다.',
    en: 'Tokyo subculture is not in one place. Akihabara has the electronics and figures, Ikebukuro the character shops, Nakano Broadway the second-hand lanes. One JR line links all three.'
  },
  seasons: [{ ko: '사계절', en: 'All year' }],
  transport: { ko: 'JR + 도보', en: 'JR + walking' },
  duration: { ko: '약 10시간', en: 'About 10 hours' },
  hub: {
    ko: '아키하바라역', en: 'Akihabara Station', q: '아키하바라역',
    note: {
      ko: '전자 상가 출구와 애니메이션 숍 출구가 따로 있습니다. 짐은 역 코인로커에 맡기세요.',
      en: 'The electronics exits and the anime exits are different doors. Lockers are inside the station.'
    }
  },
  course: {
    title: { ko: '아키하바라에서 나카노 브로드웨이까지', en: 'Akihabara to Nakano Broadway' },
    meta: { ko: '7곳 · 약 10시간 · JR 3회', en: '7 stops · about 10 hours · 3 JR rides' },
    steps: [
      { phase: 'start', time: '10:00', name: { ko: '아키하바라역', en: 'Akihabara Station' }, q: '아키하바라역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '전기 거리 출구로 나오면 라디오 회관과 옛 상점이 정면입니다. 상점은 10시에 문을 엽니다.', en: 'Take the Electric Town exit: the Radio Kaikan and old shops are straight ahead. They open at ten.' } },
      { phase: 'morning', time: '10:20', name: { ko: '아키하바라 전자 거리', en: 'Akihabara Electric Town' }, q: '아키하바라', move: { ko: '도보', en: 'On foot' },
        desc: { ko: '부품 가게, 중고 카메라, 피규어 숍이 층층이 쌓여 있습니다. 중고 게임숍은 오전이 한산합니다.', en: 'Parts shops, used cameras and figure stores stacked floor by floor. Mornings are quiet in the used-game shops.', photo: 'th-anime' } },
      { phase: 'lunch', time: '12:20', name: { ko: '이케부쿠로', en: 'Ikebukuro' }, q: '이케부쿠로', move: { ko: 'JR 약 20분', en: 'JR, about 20 min' },
        desc: { ko: '오토메 로드와 캐릭터 숍가. 점심은 지하 식당가에서 라멘 한 그릇.', en: 'Otome Road and the character shops. Lunch is a bowl downstairs.' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '선샤인 60', en: 'Sunshine 60' }, q: '선샤인 60', move: { ko: '도보 약 12분', en: 'Walk, about 12 min' },
        desc: { ko: '빌딩 안에 수족관과 전망대, 캐릭터 굿즈 숍이 함께 있습니다. 비 오는 날에도 하루가 됩니다.', en: 'An aquarium, an observatory and character shops in one tower — a whole rainy day if you need one.' } },
      { phase: 'afternoon', time: '16:00', name: { ko: '나카노', en: 'Nakano' }, q: '나카노', move: { ko: 'JR 약 15분', en: 'JR, about 15 min' },
        desc: { ko: '나카노 브로드웨이 2~4층은 중고 만화·피규어·장난감의 미로입니다. 가격표가 붙은 것만 골라도 충분해요.', en: 'Floors two to four of Nakano Broadway are a maze of used manga, figures and toys. Stick to the labelled prices.', photo: 'th-anime-p2' } },
      { phase: 'evening', time: '18:00', name: { ko: '신주쿠', en: 'Shinjuku' }, q: '신주쿠', move: { ko: 'JR 약 5분', en: 'JR, about 5 min' },
        desc: { ko: '저녁은 신주쿠 골목에서. 가라오케 한 시간으로 하루를 닫는 것도 방법입니다.', en: 'Dinner in a Shinjuku lane, and an hour of karaoke closes the day well.' } },
      { phase: 'return', time: '20:30', name: { ko: '신주쿠역', en: 'Shinjuku Station' }, q: '신주쿠역', move: { ko: '도보', en: 'On foot' },
        desc: { ko: '신주쿠역은 도쿄 어디로든 이어집니다. 사 온 굿즈는 짐에 넣고 마무리.', en: 'Shinjuku reaches the whole city. Pack the goods away and finish.' } }
    ]
  },
  conds: [
    { k: { ko: '예산', en: 'Budget' }, v: { ko: '교통·식사 5,000엔 + 굿즈는 마음대로. 중고는 카드 가능, 개인 상점은 현금.', en: '¥5,000 for transport and food, plus whatever the goods cost. Chains take cards; small shops may not.' } },
    { k: { ko: '쇼핑', en: 'Shopping' }, v: { ko: '면세 카운터는 여권이 필요합니다. 여권을 들고 다니세요.', en: 'Tax-free counters need your passport — carry it.' } },
    { k: { ko: '사진', en: 'Photos' }, v: { ko: '가게 안 진열은 촬영 금지가 많습니다. 표시를 먼저 보세요.', en: 'Many shops forbid photographing displays. Look for the sign first.' } }
  ],
  places: [
    { name: { ko: '아키하바라', en: 'Akihabara' }, region: 'kanto', q: '아키하바라', note: { ko: '전자·피규어·중고 게임의 중심.', en: 'The centre of electronics, figures and used games.' } },
    { name: { ko: '이케부쿠로', en: 'Ikebukuro' }, region: 'kanto', q: '이케부쿠로', note: { ko: '캐릭터 숍과 오토메 로드.', en: 'Character shops and Otome Road.' } },
    { name: { ko: '나카노 브로드웨이', en: 'Nakano Broadway' }, region: 'kanto', q: '나카노 브로드웨이', note: { ko: '중고 만화·피규어의 미로.', en: 'A maze of used manga and figures.' } },
    { name: { ko: '지유가오카', en: 'Jiyugaoka' }, region: 'kanto', q: '지유가오카', note: { ko: '소품과 카페, 한적한 골목.', en: 'Small goods, cafés and quiet lanes.' } },
    { name: { ko: '오다이바 건담', en: 'Odaiba Gundam' }, region: 'kanto', q: '오다이바 유니콘 건담', note: { ko: '실물 크기 건담 조형물.', en: 'A life-size Gundam statue.' } },
    { name: { ko: '덴덴타운', en: 'Den Den Town' }, region: 'kansai', q: '덴덴타운', note: { ko: '오사카의 전자·애니 거리.', en: 'Osaka’s electronics and anime street.' } },
    { name: { ko: '교토 국제만화박물관', en: 'Kyoto International Manga Museum' }, region: 'kansai', q: '교토 국제만화박물관', note: { ko: '벽 전체가 만화책인 도서관.', en: 'A library with manga covering the walls.' } },
    { name: { ko: '나카메구로', en: 'Nakameguro' }, region: 'kanto', q: '나카메구로', note: { ko: '강변 카페와 잡화, 사진 좋은 골목.', en: 'Canal-side cafés and photo lanes.' } },
    { name: { ko: '하라주쿠', en: 'Harajuku' }, region: 'kanto', q: '하라주쿠', note: { ko: '패션과 소품, 사람 구경.', en: 'Fashion, small goods and people-watching.' } },
    { name: { ko: '아메무라', en: 'Amemura' }, region: 'kansai', q: '아메무라', note: { ko: '오사카의 빈티지숍과 스케이트 문화.', en: 'Osaka’s vintage shops and skate culture.' } },
    { name: { ko: '오타루', en: 'Otaru' }, region: 'hokkaido', q: '오타루', note: { ko: '유리 공방과 오르골당.', en: 'Glass workshops and a music-box hall.' } },
    { name: { ko: '만다라케', en: 'Mandarake' }, region: 'kanto', q: '만다라케', note: { ko: '중고 만화·동인지의 본산.', en: 'The home of used manga and doujinshi.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍞', dish: { ko: '토스트 · 커피', en: 'Toast · coffee' }, note: { ko: '아키하바라 골목의 옛 찻집에서.', en: 'In an old coffee house off the main street.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍜', dish: { ko: '라멘 · 규동', en: 'Ramen · gyudon' }, note: { ko: '이케부쿠로 지하 식당가.', en: 'The basement floors at Ikebukuro.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🍡', dish: { ko: '크레페 · 타이야키', en: 'Crepe · taiyaki' }, note: { ko: '걷다가 하나씩.', en: 'One at a time while walking.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍢', dish: { ko: '이자카야 · 야키토리', en: 'Izakaya · yakitori' }, note: { ko: '신주쿠 골목에서.', en: 'In a Shinjuku lane.' } }
  ],
  photos: [
    { file: 'th-anime', cap: { ko: '아키하바라의 전자 거리', en: 'Electric Town, Akihabara' } },
    { file: 'th-anime-p2', cap: { ko: '나카노 브로드웨이의 숍', en: 'A shop inside Nakano Broadway' } }
  ],
  tip: { ko: '중고 숍은 보통 11시에 열고 20시에 닫습니다. 큰 숍은 면세 카운터가 따로 있어요.', en: 'Used shops generally open at eleven and shut at eight; bigger ones have a separate tax-free counter.' }
},

/* ------------------------------------------------------------ 05 고도(古都) */
{
  id: 'heritage', emoji: '⛩️', tint: '#D9B98C',
  name: { ko: '교토 · 나라 고도', en: 'The old capitals: Kyoto & Nara' },
  sub: { ko: '천 년의 절과 골목을 걷는 하루', en: 'A day of temples and lanes a thousand years old' },
  tag: { ko: '신사 · 절 · 돌계단 · 사슴', en: 'Shrines, temples, stone steps, deer' },
  intro: {
    ko: '교토와 나라는 40분 거리라 하루에 함께 볼 수 있습니다. 아침에 후시미 이나리를 오르고, 낮에는 나라 공원의 사슴과 도다이지를 보고, 저녁에 다시 교토로 돌아와 기온 골목을 걷는 코스입니다. 걷는 시간이 길어 편한 신발이 중요해요.',
    en: 'Kyoto and Nara are forty minutes apart, so they fit into one day: climb Fushimi Inari in the morning, see the deer and Todaji in Nara at midday, and come back to Kyoto for the Gion lanes at dusk. You will walk a lot — wear your best shoes.'
  },
  seasons: [{ ko: '봄 벚꽃', en: 'Cherry blossoms' }, { ko: '가을 단풍', en: 'Autumn leaves' }, { ko: '사계절', en: 'All year' }],
  transport: { ko: 'JR + 버스 + 도보', en: 'JR + bus + walking' },
  duration: { ko: '약 12시간', en: 'About 12 hours' },
  hub: {
    ko: '교토역', en: 'Kyoto Station', q: '교토역',
    note: {
      ko: 'JR 나라선으로 나라까지 45분. 짐은 교토역 코인로커에 맡기고 두 도시만 오가세요.',
      en: 'The JR Nara line reaches Nara in forty-five minutes. Leave the bag at Kyoto Station and move between the two cities.'
    }
  },
  course: {
    title: { ko: '후시미 이나리 — 나라 — 기온', en: 'Fushimi Inari — Nara — Gion' },
    meta: { ko: '7곳 · 약 12시간 · 도보 12km', en: '7 stops · about 12 hours · 12 km on foot' },
    steps: [
      { phase: 'start', time: '08:00', name: { ko: '교토역', en: 'Kyoto Station' }, q: '교토역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '나라선으로 후시미이나리까지 5분. 아침 8시의 도리이는 거의 비어 있습니다.', en: 'Two stops on the Nara line and five minutes to Fushimi-Inari. At eight the gates are nearly empty.' } },
      { phase: 'morning', time: '08:20', name: { ko: '후시미 이나리 대사', en: 'Fushimi Inari Taisha' }, q: '후시미 이나리 대사', move: { ko: 'JR 약 5분', en: 'JR, about 5 min' },
        desc: { ko: '센본도리이를 지나 요츠츠지까지 30분. 여우 석상과 작은 돌탑이 길을 따라 늘어섭니다.', en: 'Through the thousand gates to Yotsutsuji in thirty minutes, past fox statues and little stone towers.', photo: 'th-heritage' } },
      { phase: 'morning', time: '10:20', name: { ko: '나라 공원', en: 'Nara Park' }, q: '나라 공원', move: { ko: 'JR 약 50분', en: 'JR, about 50 min' },
        desc: { ko: '역에서 걸어 15분이면 사슴이 있는 공원. 사슴전병을 들고 있으면 몰려옵니다.', en: 'Fifteen minutes from the station the deer are everywhere. Hold a biscuit and they will find you.', photo: 'th-heritage-p2' } },
      { phase: 'lunch', time: '12:00', name: { ko: '도다이지', en: 'Todaji' }, q: '도다이지', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
        desc: { ko: '대불전의 목조 건물은 세계에서 가장 큰 축에 듭니다. 점심은 나라마치 골목에서.', en: 'The Great Buddha hall is among the largest wooden buildings anywhere. Lunch in the Naramachi lanes.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '가스가타이샤', en: 'Kasuga Taisha' }, q: '가스가타이샤', move: { ko: '버스 약 10분', en: 'Bus, about 10 min' },
        desc: { ko: '숲길을 따라 이어지는 붉은 등롱. 3,000개 등불이 걸린 참배길이 인상적입니다.', en: 'A forest path of vermilion lanterns — three thousand of them along the approach.' } },
      { phase: 'evening', time: '16:40', name: { ko: '기온 · 하나미코지', en: 'Gion & Hanamikoji' }, q: '기온', move: { ko: 'JR 약 50분', en: 'JR, about 50 min' },
        desc: { ko: '교토로 돌아와 찻집 골목을 걷습니다. 해 질 무렵 목조 집에 불이 하나둘 들어옵니다.', en: 'Back in Kyoto, walk the tea-house lanes as the wooden fronts light up one by one.' } },
      { phase: 'evening', time: '18:30', name: { ko: '폰토초 저녁', en: 'Dinner on Pontocho' }, q: '폰토초', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
        desc: { ko: '가모가와를 낀 좁은 골목에서 오반자이와 사케. 예약 없이 가면 18시 이전이 안전합니다.', en: 'Obanzai and sake in a narrow lane on the Kamo river. Without a booking, go before six.' } },
      { phase: 'return', time: '20:00', name: { ko: '교토역', en: 'Kyoto Station' }, q: '교토역', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
        desc: { ko: '야사카 신사 앞에서 지하철로 한 번에. 교토의 막차는 이릅니다.', en: 'The subway from Yasaka Shrine is direct. Kyoto’s last trains are early.' } }
    ]
  },
  conds: [
    { k: { ko: '걷기', en: 'Walking' }, v: { ko: '하루 12킬로미터. 계단과 돌길이 많아 편한 신발이 필수입니다.', en: 'Twelve kilometres a day, with stairs and stone lanes — good shoes are not optional.' } },
    { k: { ko: '예절', en: 'Etiquette' }, v: { ko: '기온은 주민이 사는 곳입니다. 골목 한가운데로 걷고, 사람을 향해 사진을 찍지 마세요.', en: 'Gion is a residential district: walk in the middle of the lane and never photograph people.' } },
    { k: { ko: '입장', en: 'Entry' }, v: { ko: '도다이지 대불전은 17시 30분 마감. 가스가타이샤는 17시에 닫습니다.', en: 'Todaji’s Great Buddha hall closes at 5:30; Kasuga Taisha at five.' } }
  ],
  places: [
    { name: { ko: '후시미 이나리', en: 'Fushimi Inari' }, region: 'kansai', q: '후시미 이나리', note: { ko: '만 개의 도리이. 아침 8시가 비어 있습니다.', en: 'Ten thousand gates, empty at eight in the morning.' } },
    { name: { ko: '도다이지', en: 'Todaji' }, region: 'kansai', q: '도다이지', note: { ko: '대불과 가장 큰 목조 건물.', en: 'The Great Buddha and a vast wooden hall.' } },
    { name: { ko: '가스가타이샤', en: 'Kasuga Taisha' }, region: 'kansai', q: '가스가타이샤', note: { ko: '3,000개의 등롱과 숲길.', en: 'Three thousand lanterns along a forest path.' } },
    { name: { ko: '기요미즈데라', en: 'Kiyomizudera' }, region: 'kansai', q: '기요미즈데라', note: { ko: '절벽 위 무대에서 시내 전망.', en: 'The cliff stage over the city.' } },
    { name: { ko: '니시키 시장', en: 'Nishiki Market' }, region: 'kansai', q: '니시키 시장', note: { ko: '교토의 부엌, 400미터 실내 시장.', en: 'Kyoto’s kitchen: 400 covered metres.' } },
    { name: { ko: '산넨자카', en: 'Sannenzaka' }, region: 'kansai', q: '산넨자카', note: { ko: '돌계단 골목과 찻집.', en: 'Stone steps and tea houses.' } },
    { name: { ko: '아라시야마', en: 'Arashiyama' }, region: 'kansai', q: '아라시야마', note: { ko: '대나무숲과 도게쓰교.', en: 'The bamboo grove and Togetsukyo bridge.' } },
    { name: { ko: '나라마치', en: 'Naramachi' }, region: 'kansai', q: '나라마치', note: { ko: '옛 상가 주택이 남은 골목.', en: 'Lanes of old merchant houses.' } },
    { name: { ko: '우지', en: 'Uji' }, region: 'kansai', q: '우지', note: { ko: '말차의 고장. 강변 찻집과 뵤도인.', en: 'The home of matcha, with riverside tea houses.' } },
    { name: { ko: '후시미 술골목', en: 'Fushimi sake district' }, region: 'kansai', q: '후시미주조', note: { ko: '운하를 낀 양조장 거리.', en: 'Brewery lanes along a canal.' } },
    { name: { ko: '히가시야마', en: 'Higashiyama' }, region: 'kansai', q: '히가시야마', note: { ko: '절과 골목이 겹겹이 이어지는 언덕.', en: 'A hillside of temples stacked one behind another.' } },
    { name: { ko: '도후쿠지', en: 'Tofukuji' }, region: 'kansai', q: '도후쿠지', note: { ko: '계곡을 내려다보는 츠텐교.', en: 'The Tsutenkyo bridge over a gorge.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '이나리즈시', en: 'Inari sushi' }, note: { ko: '여우 신사 앞의 유부초밥.', en: 'Fried-tofu sushi by the fox shrine.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍜', dish: { ko: '나라 소바 · 가키노하즈시', en: 'Nara soba · persimmon-leaf sushi' }, note: { ko: '나라마치 골목에서.', en: 'In the Naramachi lanes.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🍡', dish: { ko: '사슴전병 · 말차 디저트', en: 'Deer biscuits · matcha sweets' }, note: { ko: '사슴에게 하나, 나에게 하나.', en: 'One for the deer, one for you.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍶', dish: { ko: '오반자이 · 사케', en: 'Obanzai · sake' }, note: { ko: '폰토초의 작은 가게에서.', en: 'At a small Pontocho counter.' } }
  ],
  photos: [
    { file: 'th-heritage', cap: { ko: '후시미 이나리의 도리이', en: 'The gates at Fushimi Inari' } },
    { file: 'th-heritage-p2', cap: { ko: '나라 공원의 사슴', en: 'Deer in Nara Park' } }
  ],
  tip: { ko: '교토와 나라 사이 JR은 45~50분입니다. 급행과 보통이 섞여 있으니 탑승 전에 확인하세요.', en: 'The JR between Kyoto and Nara takes 45–50 minutes; rapid and local trains alternate, so check before boarding.' }
},

/* ------------------------------------------------------------ 06 첫 일본 여행 */
{
  id: 'first', emoji: '🎒', tint: '#8FD0B4',
  name: { ko: '가성비 · 첫 일본 여행', en: 'A first trip, on a budget' },
  sub: { ko: '처음 와도 실수하지 않는 하루', en: 'A first day that is hard to get wrong' },
  tag: { ko: '오사카 · 교통 · 예산', en: 'Osaka, transport, budget' },
  intro: {
    ko: '처음 일본에 오면 표와 노선이 어렵게 느껴집니다. 그래서 오사카를 골랐습니다. 공항에서 40분, 지하철 한 줄로 시내가 이어지고, 1,000엔짜리 한 끼가 어디에나 있습니다. 이 코스는 이동을 최소로 하고 실패하지 않는 선택지만 모았어요.',
    en: 'On a first trip the tickets and the lines can feel like a wall, so this day is built on Osaka: forty minutes from the airport, one subway line through the centre, and a good meal for a thousand yen anywhere. Travel is kept short and the choices are the safe ones.'
  },
  seasons: [{ ko: '봄', en: 'Spring' }, { ko: '가을', en: 'Autumn' }, { ko: '사계절', en: 'All year' }],
  transport: { ko: '지하철 중심 + 도보', en: 'Mostly subway, plus walking' },
  duration: { ko: '약 9시간', en: 'About 9 hours' },
  hub: {
    ko: '난바역', en: 'Namba Station', q: '난바역',
    note: {
      ko: '공항에서 난카이선으로 40분, 환승 한 번이면 닿습니다. 역 안 관광안내소에서 지하철 1일권을 사세요.',
      en: 'Forty minutes from the airport on the Nankai line, one change. Buy a one-day subway pass at the station information desk.'
    }
  },
  course: {
    title: { ko: '난바 — 오사카성 — 우메다', en: 'Namba — Osaka Castle — Umeda' },
    meta: { ko: '7곳 · 약 9시간 · 지하철 3회', en: '7 stops · about 9 hours · 3 rides' },
    steps: [
      { phase: 'start', time: '09:30', name: { ko: '난바역', en: 'Namba Station' }, q: '난바역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '1일권을 사고 일본어가 안 되면 화면 속 한국어·영어 안내를 쓰면 됩니다. 역 직원에게 “오사카조” 한 마디면 통합니다.', en: 'Buy the day pass; if Japanese fails, the machines have English. One word to the staff — “Osakajo” — is enough.' } },
      { phase: 'morning', time: '10:00', name: { ko: '도톤보리 산책', en: 'A walk along Dotonbori' }, q: '도톤보리', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '낮의 도톤보리는 사진 찍기 좋습니다. 글리코 간판 앞에서 한 장, 강 건너편에서 또 한 장.', en: 'By day Dotonbori is easy to photograph — one at the Glico sign, one from across the canal.', photo: 'th-first' } },
      { phase: 'morning', time: '11:00', name: { ko: '오사카성', en: 'Osaka Castle' }, q: '오사카성', move: { ko: '지하철 약 20분', en: 'Subway, about 20 min' },
        desc: { ko: '입장료 600엔, 8층 전망대까지 엘리베이터가 있습니다. 성 앞 공원은 무료예요.', en: '¥600 to enter, with a lift to the eighth-floor deck. The park outside is free.', photo: 'th-first-p2' } },
      { phase: 'lunch', time: '13:00', name: { ko: '우메다 점심', en: 'Lunch in Umeda' }, q: '우메다', move: { ko: '지하철 약 15분', en: 'Subway, about 15 min' },
        desc: { ko: '백화점 지하 식당가가 가장 실패가 적습니다. 1,000엔 안쪽 정식이 많아요.', en: 'Department-store basement floors are the safest bet — set meals under a thousand yen.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '우메다 공중정원', en: 'Umeda Sky Building' }, q: '우메다 공중정원', move: { ko: '도보 약 12분', en: 'Walk, about 12 min' },
        desc: { ko: '1,500엔의 전망대. 굳이 안 올라가도 주변 빌딩 카페에서 비슷한 풍경을 볼 수 있습니다.', en: '¥1,500 for the deck — or a similar view from a café in a nearby tower for the price of a coffee.' } },
      { phase: 'evening', time: '16:30', name: { ko: '신사이바시', en: 'Shinsaibashi' }, q: '신사이바시', move: { ko: '지하철 약 10분', en: 'Subway, about 10 min' },
        desc: { ko: '600미터 지붕 아래 상점가. 면세점과 약국, 기념품이 한 줄에 있습니다.', en: 'Six hundred covered metres of shops: tax-free stores, drugstores and souvenirs in one line.' } },
      { phase: 'evening', time: '18:30', name: { ko: '난바 저녁', en: 'Dinner in Namba' }, q: '난바', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '오코노미야키나 타코야키로 마무리. 줄이 긴 집은 옆집도 맛이 비슷합니다.', en: 'Finish with okonomiyaki or takoyaki. If the queue is long, the next shop is just as good.' } },
      { phase: 'return', time: '20:00', name: { ko: '난바역', en: 'Namba Station' }, q: '난바역', move: { ko: '도보 약 8분', en: 'Walk, about 8 min' },
        desc: { ko: '숙소가 난바 근처라면 걸어서, 아니면 지하철 한 번. 하루권이 아직 살아 있습니다.', en: 'Walk if you are staying near Namba, otherwise one ride — the day pass is still valid.' } }
    ]
  },
  conds: [
    { k: { ko: '예산', en: 'Budget' }, v: { ko: '지하철 1일권 800~1,000엔 + 입장 600엔 + 식사 3,000엔 = 5,000엔 안쪽', en: 'Subway day pass ¥800–1,000, castle ¥600, meals ¥3,000 — under ¥5,000' } },
    { k: { ko: '교통카드', en: 'Transit card' }, v: { ko: 'ICOCA·Suica 한 장이면 편의점·자판기까지 됩니다. 역 발매기에서 충전하세요.', en: 'One ICOCA or Suica card covers shops and vending machines — top it up at the machines.' } },
    { k: { ko: '언어', en: 'Language' }, v: { ko: '역·백화점·큰 가게는 영어 안내가 있습니다. 화면을 보여 주는 게 가장 빠릅니다.', en: 'Stations, department stores and chains have English signage; showing a screen is the fastest way.' } }
  ],
  places: [
    { name: { ko: '도톤보리', en: 'Dotonbori' }, region: 'kansai', q: '도톤보리', note: { ko: '사진과 먹거리, 첫날의 기준점.', en: 'The first-day anchor: photos and food.' } },
    { name: { ko: '오사카성', en: 'Osaka Castle' }, region: 'kansai', q: '오사카성', note: { ko: '600엔, 엘리베이터 있음.', en: '¥600, with a lift.' } },
    { name: { ko: '우메다', en: 'Umeda' }, region: 'kansai', q: '우메다', note: { ko: '백화점과 지하 식당가.', en: 'Department stores and basement food halls.' } },
    { name: { ko: '신사이바시', en: 'Shinsaibashi' }, region: 'kansai', q: '신사이바시', note: { ko: '지붕 있는 상점가.', en: 'A covered shopping street.' } },
    { name: { ko: '신세카이', en: 'Shinsekai' }, region: 'kansai', q: '신세카이', note: { ko: '쿠시카츠 한 끼.', en: 'A cheap kushikatsu lunch.' } },
    { name: { ko: '가이유칸', en: 'Kaiyukan' }, region: 'kansai', q: '가이유칸', note: { ko: '비 오는 날의 대안.', en: 'The rainy-day plan.' } },
    { name: { ko: '교토', en: 'Kyoto' }, region: 'kansai', q: '교토역', note: { ko: '한 시간이면 닿는 두 번째 도시.', en: 'An hour away, if you have a second day.' } },
    { name: { ko: '나라', en: 'Nara' }, region: 'kansai', q: '나라 공원', note: { ko: '사슴과 대불, 반나절 코스.', en: 'Deer and the Great Buddha, half a day.' } },
    { name: { ko: '고베', en: 'Kobe' }, region: 'kansai', q: '고베', note: { ko: '항구와 기타노 언덕.', en: 'A harbour and the Kitano hillside.' } },
    { name: { ko: '히메지성', en: 'Himeji Castle' }, region: 'kansai', q: '히메지성', note: { ko: '신칸센 40분, 가장 아름다운 성.', en: 'Forty minutes by Shinkansen: the finest castle in Japan.' } },
    { name: { ko: '유니버설 스튜디오 재팬', en: 'Universal Studios Japan' }, region: 'kansai', q: '유니버설 스튜디오 재팬', note: { ko: '하루 종일이 필요한 곳.', en: 'A place that needs a whole day.' } },
    { name: { ko: '공항', en: 'Kansai Airport' }, region: 'kansai', q: '간사이 국제공항', note: { ko: '난바에서 40분, 라피트를 타면 편합니다.', en: 'Forty minutes from Namba on the Rapit.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🥪', dish: { ko: '편의점 샌드위치 · 커피', en: 'Convenience-store sandwich · coffee' }, note: { ko: '일본 편의점은 첫날의 좋은 선생님입니다.', en: 'A Japanese convenience store is a good first teacher.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍱', dish: { ko: '정식 · 돈부리', en: 'Set meal · rice bowl' }, note: { ko: '1,000엔 안쪽 메뉴가 많습니다.', en: 'Plenty of menus under ¥1,000.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🍦', dish: { ko: '타코야키 · 아이스크림', en: 'Takoyaki · ice cream' }, note: { ko: '도톤보리에서 하나.', en: 'One in Dotonbori.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🥞', dish: { ko: '오코노미야키', en: 'Okonomiyaki' }, note: { ko: '줄이 긴 집보다 옆집.', en: 'The shop next to the queue.' } }
  ],
  photos: [
    { file: 'th-first', cap: { ko: '낮의 도톤보리', en: 'Dotonbori by day' } },
    { file: 'th-first-p2', cap: { ko: '오사카성과 해자', en: 'Osaka Castle and its moat' } }
  ],
  tip: { ko: '처음에는 1일권보다 IC카드가 편합니다. 개찰에서 한 번만 대면 되고, 남은 잔액은 편의점에서도 쓸 수 있어요.', en: 'For a first trip an IC card beats a day pass: tap once at the gate, and the balance works in convenience stores too.' }
},

/* ------------------------------------------------------------ 07 후지산·자연 */
{
  id: 'fuji', emoji: '🗻', tint: '#A8C4E0',
  name: { ko: '후지산 · 호수 자연', en: 'Mount Fuji & the lakes' },
  sub: { ko: '신주쿠에서 버스로, 산과 호수 하루', en: 'A bus from Shinjuku to the mountain and the lakes' },
  tag: { ko: '후지산 · 호수 · 전망 · 온천', en: 'Fuji, lakes, views, a hot spring' },
  intro: {
    ko: '후지산은 멀리서 봐야 좋습니다. 신주쿠에서 고속버스로 두 시간이면 가와구치코, 호수 다섯 개 중 가장 큰 호수입니다. 오전에 산이 가장 잘 보이고, 오후에는 구름이 걸립니다. 그래서 이 코스는 아침 일찍 출발합니다.',
    en: 'Fuji is best from a distance. Two hours by highway bus from Shinjuku puts you at Kawaguchiko, the largest of the five lakes. The mountain shows itself in the morning and hides behind cloud by afternoon — so this route leaves early.'
  },
  seasons: [{ ko: '가을 단풍', en: 'Autumn leaves' }, { ko: '겨울 맑은 날', en: 'Clear winter days' }, { ko: '여름 등산', en: 'Summer climbing' }],
  transport: { ko: '고속버스 + 버스 + 로프웨이', en: 'Highway bus + local bus + ropeway' },
  duration: { ko: '약 12시간', en: 'About 12 hours' },
  hub: {
    ko: '신주쿠 고속버스터미널', en: 'Shinjuku Expressway Bus Terminal', q: '바스타 신주쿠',
    note: {
      ko: '신주쿠역 남쪽, 바스타 신주쿠에서 가와구치코행 버스가 30분 간격으로 있습니다. 예약이 필수입니다.',
      en: 'Buses for Kawaguchiko leave Busta Shinjuku, south of the station, every half hour. Booking is essential.'
    }
  },
  course: {
    title: { ko: '가와구치코 — 호수와 로프웨이, 온천', en: 'Kawaguchiko — the lake, the ropeway, a bath' },
    meta: { ko: '6곳 · 약 12시간 · 버스 4회', en: '6 stops · about 12 hours · 4 buses' },
    steps: [
      { phase: 'start', time: '07:20', name: { ko: '바스타 신주쿠', en: 'Busta Shinjuku' }, q: '바스타 신주쿠', move: { ko: '출발', en: 'Start' },
        desc: { ko: '7시 30분 전후 버스가 가장 좋습니다. 산이 보이는 시간은 오전 열 시까지입니다.', en: 'Take the bus around seven thirty: the mountain is usually visible until ten.' } },
      { phase: 'morning', time: '09:40', name: { ko: '가와구치코역', en: 'Kawaguchiko Station' }, q: '가와구치코역', move: { ko: '고속버스 약 2시간', en: 'Highway bus, about 2 h' },
        desc: { ko: '역 앞 관광안내소에서 호수 순환버스 2일권을 사세요. 짐은 역 로커에 맡깁니다.', en: 'Buy the two-day lake bus pass at the station desk, and leave your bag in a locker.', photo: 'th-fuji' } },
      { phase: 'morning', time: '10:10', name: { ko: '오이시 공원', en: 'Oishi Park' }, q: '오이시 공원', move: { ko: '버스 약 20분', en: 'Bus, about 20 min' },
        desc: { ko: '호수 너머로 후지산이 통째로 담기는 자리. 여름 라벤더, 가을 코키아가 앞을 채웁니다.', en: 'The spot where the whole mountain sits across the water — lavender in summer, kochia in autumn.' } },
      { phase: 'lunch', time: '12:00', name: { ko: '호수 남쪽 점심', en: 'Lunch on the south shore' }, q: '가와구치코', move: { ko: '버스 약 20분', en: 'Bus, about 20 min' },
        desc: { ko: '호수 남쪽 가게에서 호시노(볶은 면)나 우동 한 그릇. 창가 자리는 산을 봅니다.', en: 'A bowl of houtou noodles or udon on the south shore, with the mountain in the window.' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '가치카치 로프웨이', en: 'Kachikachi Ropeway' }, q: '가치카치 로프웨이', move: { ko: '버스 약 15분', en: 'Bus, about 15 min' },
        desc: { ko: '3분이면 정상. 전망대에서 호수와 산이 한 화면에 들어옵니다. 구름이 오면 아쉬워도 호수만으로 충분합니다.', en: 'Three minutes to the top, with lake and mountain in one frame. If cloud comes in, the lake alone is worth it.', photo: 'th-fuji-p2' } },
      { phase: 'evening', time: '16:00', name: { ko: '호수 온천', en: 'A lakeside bath' }, q: '가와구치코 온천', move: { ko: '버스 약 15분', en: 'Bus, about 15 min' },
        desc: { ko: '당일 입욕이 가능한 온천에서 한 시간. 산을 보는 노천탕이 있는 곳도 있습니다.', en: 'An hour in a day-use bath — some have open-air pools facing the mountain.' } },
      { phase: 'return', time: '18:00', name: { ko: '가와구치코역', en: 'Kawaguchiko Station' }, q: '가와구치코역', move: { ko: '버스 약 15분', en: 'Bus, about 15 min' },
        desc: { ko: '신주쿠행 버스는 저녁 6~8시에 몰립니다. 미리 예약하고 20분 전에 도착하세요.', en: 'Evening buses to Shinjuku cluster between six and eight — book ahead and arrive twenty minutes early.' } },
      { phase: 'return', time: '20:20', name: { ko: '바스타 신주쿠', en: 'Busta Shinjuku' }, q: '바스타 신주쿠', move: { ko: '고속버스 약 2시간', en: 'Highway bus, about 2 h' },
        desc: { ko: '도착하면 신주쿠 골목에서 늦은 저녁. 하루의 마무리는 야키토리 한 꼬치.', en: 'A late dinner in a Shinjuku lane — one skewer to close the day.' } }
    ]
  },
  conds: [
    { k: { ko: '예약', en: 'Booking' }, v: { ko: '신주쿠↔가와구치코 고속버스는 주말에 매진됩니다. 1주일 전에 예약하세요.', en: 'Weekend buses sell out — book a week ahead.' } },
    { k: { ko: '날씨', en: 'Weather' }, v: { ko: '오전에 산이 보일 확률이 높습니다. 흐린 날은 호수와 온천 위주로.', en: 'Mornings are clearest; on cloudy days plan around the lake and the baths.' } },
    { k: { ko: '복장', en: 'Clothing' }, v: { ko: '호수는 도쿄보다 5도쯤 낮습니다. 겉옷을 챙기세요.', en: 'The lake runs about five degrees cooler than Tokyo — bring a layer.' } }
  ],
  places: [
    { name: { ko: '가와구치코', en: 'Lake Kawaguchiko' }, region: 'kanto', q: '가와구치코', note: { ko: '다섯 호수 중 가장 크고 교통이 편합니다.', en: 'The largest of the five lakes and the easiest to reach.' } },
    { name: { ko: '오이시 공원', en: 'Oishi Park' }, region: 'kanto', q: '오이시 공원', note: { ko: '호수 너머 후지산이 가장 잘 담기는 자리.', en: 'The classic frame of Fuji across the water.' } },
    { name: { ko: '가치카치 로프웨이', en: 'Kachikachi Ropeway' }, region: 'kanto', q: '가치카치 로프웨이', note: { ko: '3분에 오르는 전망대.', en: 'A three-minute ride to the lookout.' } },
    { name: { ko: '호수 온천', en: 'Lakeside onsen' }, region: 'kanto', q: '가와구치코 온천', note: { ko: '당일 입욕 가능한 곳이 여럿 있습니다.', en: 'Several take day guests.' } },
    { name: { ko: '하코네', en: 'Hakone' }, region: 'kanto', q: '하코네', note: { ko: '산의 동쪽, 같은 날 묶기엔 벅찹니다.', en: 'East of the mountain — too much for the same day.' } },
    { name: { ko: '후지산 등산', en: 'Climbing Fuji' }, region: 'kanto', q: '후지산 등산', note: { ko: '7~9월 개산. 당일치기는 새벽 출발이 필수입니다.', en: 'July to September only, and a day climb needs a pre-dawn start.' } },
    { name: { ko: '시라이토 폭포', en: 'Shiraito Falls' }, region: 'kanto', q: '시라이토 폭포', note: { ko: '후지산 눈 녹은 물이 만든 폭포.', en: 'Falls made of snowmelt from the mountain.' } },
    { name: { ko: '아라쿠라야마 센겐 신사', en: 'Arakura Sengen Shrine' }, region: 'kanto', q: '아라쿠라야마 센겐 신사', note: { ko: '오층탑과 후지산이 겹치는 사진 자리.', en: 'The pagoda and Fuji in one frame.' } },
    { name: { ko: '후지큐 하이랜드', en: 'Fuji-Q Highland' }, region: 'kanto', q: '후지큐 하이랜드', note: { ko: '산 아래 놀이공원, 하루가 필요합니다.', en: 'A theme park at the foot of the mountain.' } },
    { name: { ko: '모토스 호수', en: 'Lake Motosu' }, region: 'kanto', q: '모토스호', note: { ko: '1,000엔 지폐 속의 그 산.', en: 'The mountain on the thousand-yen note.' } },
    { name: { ko: '아시노코', en: 'Lake Ashi' }, region: 'kanto', q: '아시노코', note: { ko: '호수 위의 도리이.', en: 'A torii standing in the lake.' } },
    { name: { ko: '후지요시다', en: 'Fujiyoshida' }, region: 'kanto', q: '후지요시다', note: { ko: '거리 끝에 산이 서는 사진 자리.', en: 'The street that ends at the mountain.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '주먹밥 · 커피', en: 'Rice balls · coffee' }, note: { ko: '버스 터미널에서 사 두세요.', en: 'Buy them at the bus terminal.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍜', dish: { ko: '호시노 · 우동', en: 'Houtou noodles · udon' }, note: { ko: '된장 국물에 호박과 야채.', en: 'Miso broth with pumpkin and vegetables.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🍦', dish: { ko: '소프트아이스 · 멜론', en: 'Soft ice cream · melon' }, note: { ko: '호수 전망 카페에서.', en: 'At a café with the lake in front.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍢', dish: { ko: '야키토리 · 이자카야', en: 'Yakitori · izakaya' }, note: { ko: '신주쿠로 돌아와서.', en: 'Back in Shinjuku.' } }
  ],
  photos: [
    { file: 'th-fuji', cap: { ko: '가와구치코 너머의 후지산', en: 'Fuji beyond Lake Kawaguchiko' } },
    { file: 'th-fuji-p2', cap: { ko: '로프웨이에서 본 호수', en: 'The lake from the ropeway' } }
  ],
  tip: { ko: '고속버스가 매진이면 JR 후지큐코선으로 오쓰키까지 가서 갈아타도 갑니다. 두 시간 반쯤 걸립니다.', en: 'If the bus is full, the JR Fujikyuko line via Otsuki works too — about two and a half hours.' }
},

/* ------------------------------------------------------------ 08 홋카이도 */
{
  id: 'hokkaido', emoji: '❄️', tint: '#9BC2D6',
  name: { ko: '홋카이도 사계절', en: 'Hokkaido through the seasons' },
  sub: { ko: '삿포로에서 오타루, 눈과 바다', en: 'Sapporo to Otaru, snow and sea' },
  tag: { ko: '눈 · 항구 · 라벤더 · 해산물', en: 'Snow, harbours, lavender, seafood' },
  intro: {
    ko: '홋카이도의 하루는 계절로 색이 바뀝니다. 2월에는 눈 축제와 눈길, 6월에는 라일락, 7월에는 라벤더, 12월에는 항구의 불빛입니다. 이 코스는 삿포로에서 오타루로 넘어갔다가 돌아오는 가장 기본형입니다.',
    en: 'A day in Hokkaido changes colour by season: snow festival in February, lilacs in June, lavender in July, harbour lights in December. This is the basic loop: Sapporo out to Otaru and back.'
  },
  seasons: [{ ko: '여름 라벤더', en: 'Summer lavender' }, { ko: '겨울 눈', en: 'Winter snow' }, { ko: '가을 단풍', en: 'Autumn leaves' }],
  transport: { ko: 'JR + 도보 + 전차', en: 'JR + walking + tram' },
  duration: { ko: '약 10시간', en: 'About 10 hours' },
  hub: {
    ko: '삿포로역', en: 'Sapporo Station', q: '삿포로역',
    note: {
      ko: 'JR 하코다테 본선으로 오타루까지 35분. 쾌속이면 한 번에 갑니다.',
      en: 'Thirty-five minutes to Otaru on the JR Hakodate main line — a rapid runs direct.'
    }
  },
  course: {
    title: { ko: '삿포로 — 오타루 — 삿포로', en: 'Sapporo — Otaru — Sapporo' },
    meta: { ko: '7곳 · 약 10시간 · JR 2회', en: '7 stops · about 10 hours · 2 JR rides' },
    steps: [
      { phase: 'start', time: '09:00', name: { ko: '삿포로역', en: 'Sapporo Station' }, q: '삿포로역', move: { ko: '출발', en: 'Start' },
        desc: { ko: '니조 시장에서 아침을 먹고 나서 오타루로 넘어갑니다. 시장은 9시에 엽니다.', en: 'Breakfast at Nijo Market first, then out to Otaru. The market opens at nine.' } },
      { phase: 'morning', time: '09:10', name: { ko: '니조 시장', en: 'Nijo Market' }, q: '니조 시장', move: { ko: '도보 약 15분', en: 'Walk, about 15 min' },
        desc: { ko: '게와 성게, 연어알로 아침. 겨울에는 탄푸시리(게 수프)도 있습니다.', en: 'Crab, sea urchin and salmon roe — and crab soup in winter.', photo: 'th-hokkaido' } },
      { phase: 'morning', time: '10:40', name: { ko: '오타루 운하', en: 'Otaru Canal' }, q: '오타루 운하', move: { ko: 'JR 약 40분', en: 'JR, about 40 min' },
        desc: { ko: '운하를 따라 돌창고가 늘어섭니다. 밤에는 가스등이 켜지지만, 낮에도 충분히 예쁩니다.', en: 'Stone warehouses along the canal. The gas lamps come on at night, but the day is lovely too.' } },
      { phase: 'lunch', time: '12:20', name: { ko: '오타루 스시', en: 'Sushi in Otaru' }, q: '오타루 스시', move: { ko: '도보 약 10분', en: 'Walk, about 10 min' },
        desc: { ko: '스시가도에는 20곳 넘는 가게가 붙어 있습니다. 점심 세트가 저녁보다 훨씬 저렴해요.', en: 'Twenty-odd shops on Sushi Street, and the lunch sets cost a fraction of dinner.', photo: 'th-hokkaido-p2' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '오타루 오르골당', en: 'Otaru Music Box Museum' }, q: '오타루 오르골당', move: { ko: '도보 약 12분', en: 'Walk, about 12 min' },
        desc: { ko: '증기시계 앞 오르골 가게. 유리 공방도 골목마다 있어 구경만 해도 좋습니다.', en: 'The music-box hall by the steam clock; glass workshops fill the lanes around it.' } },
      { phase: 'evening', time: '16:10', name: { ko: '삿포로 오도리', en: 'Odori, Sapporo' }, q: '오도리 공원', move: { ko: 'JR 약 40분', en: 'JR, about 40 min' },
        desc: { ko: '돌아와서 오도리 공원을 걷고, 겨울이면 눈 축제 회장을 봅니다. 2월 초가 절정입니다.', en: 'Back to walk Odori Park — in February this is the snow festival ground.' } },
      { phase: 'evening', time: '18:00', name: { ko: '스스키노 저녁', en: 'Dinner in Susukino' }, q: '스스키노', move: { ko: '지하철 약 5분', en: 'Subway, about 5 min' },
        desc: { ko: '징기스칸이나 해산물 이자카야. 골목 안쪽 가게가 값이 착합니다.', en: 'Grilled lamb or a seafood izakaya — the lanes further in are cheaper.' } },
      { phase: 'return', time: '19:40', name: { ko: '삿포로역', en: 'Sapporo Station' }, q: '삿포로역', move: { ko: '지하철 약 5분', en: 'Subway, about 5 min' },
        desc: { ko: '지하철 두 정거장. 눈이 오는 날엔 지하 보도를 따라 걷는 게 따뜻합니다.', en: 'Two subway stops — and on snowy nights the underground walkway is warmer.' } }
    ]
  },
  conds: [
    { k: { ko: '겨울 준비', en: 'Winter kit' }, v: { ko: '미끄럼 방지 신발과 장갑. 1~2월은 영하 10도까지 내려갑니다.', en: 'Grip soles and gloves; January and February fall to minus ten.' } },
    { k: { ko: '운행', en: 'Trains' }, v: { ko: '폭설이면 JR이 지연됩니다. 오타루행은 한 시간에 3~4편입니다.', en: 'Heavy snow delays the JR; three or four trains an hour to Otaru.' } },
    { k: { ko: '계절', en: 'Season' }, v: { ko: '라벤더(7월, 비에이·후라노)는 이 코스에 넣기 어렵습니다. 하루를 따로 쓰세요.', en: 'Lavender in Biei and Furano needs its own day.' } }
  ],
  places: [
    { name: { ko: '오타루 운하', en: 'Otaru Canal' }, region: 'hokkaido', q: '오타루 운하', note: { ko: '돌창고와 가스등, 겨울 눈의 항구.', en: 'Stone warehouses, gas lamps, a snowy harbour.' } },
    { name: { ko: '오타루 스시가도', en: 'Otaru Sushi Street' }, region: 'hokkaido', q: '오타루 스시', note: { ko: '점심 세트가 저렴합니다.', en: 'Lunch sets are the value here.' } },
    { name: { ko: '삿포로 눈 축제', en: 'Sapporo Snow Festival' }, region: 'hokkaido', q: '삿포로 눈 축제', note: { ko: '2월 초, 오도리 공원.', en: 'Early February in Odori Park.' } },
    { name: { ko: '모이와야마', en: 'Moiwa' }, region: 'hokkaido', q: '모이와야마 전망대', note: { ko: '겨울 밤의 바둑판 불빛.', en: 'The winter grid of lights.' } },
    { name: { ko: '조잔케이', en: 'Jozankei' }, region: 'hokkaido', q: '조잔케이', note: { ko: '계곡 온천, 버스 60분.', en: 'Gorge hot springs, an hour by bus.' } },
    { name: { ko: '비에이', en: 'Biei' }, region: 'hokkaido', q: '비에이', note: { ko: '여름 언덕과 라벤더. 하루가 필요합니다.', en: 'Summer hills and lavender — a day of its own.' } },
    { name: { ko: '후라노', en: 'Furano' }, region: 'hokkaido', q: '후라노', note: { ko: '7월 라벤더밭.', en: 'Lavender fields in July.' } },
    { name: { ko: '노보리베쓰', en: 'Noboribetsu' }, region: 'hokkaido', q: '노보리베쓰', note: { ko: '지옥골과 유황 온천.', en: 'A hell valley and sulphur baths.' } },
    { name: { ko: '하코다테', en: 'Hakodate' }, region: 'hokkaido', q: '하코다테', note: { ko: '야경과 아침 시장, 신칸센으로 4시간.', en: 'Night view and morning market, four hours by Shinkansen.' } },
    { name: { ko: '삿포로 맥주 박물관', en: 'Sapporo Beer Museum' }, region: 'hokkaido', q: '삿포로 맥주 박물관', note: { ko: '1876년 건물에서 시음.', en: 'Tasting in an 1876 building.' } },
    { name: { ko: '홋카이도 신궁', en: 'Hokkaido Shrine' }, region: 'hokkaido', q: '홋카이도 신궁', note: { ko: '숲 속 신궁, 5월 벚꽃.', en: 'A shrine in the woods, cherries in May.' } },
    { name: { ko: '시로이 코이비토 파크', en: 'Shiroi Koibito Park' }, region: 'hokkaido', q: '시로이 코이비토 파크', note: { ko: '과자 공장과 정원.', en: 'A chocolate factory and garden.' } }
  ],
  food: [
    { slot: { ko: '아침', en: 'Breakfast' }, emoji: '🦀', dish: { ko: '게 · 성게 · 연어알 덮밥', en: 'Crab, sea urchin and salmon roe bowl' }, note: { ko: '니조 시장에서.', en: 'At Nijo Market.' } },
    { slot: { ko: '점심', en: 'Lunch' }, emoji: '🍣', dish: { ko: '오타루 스시', en: 'Otaru sushi' }, note: { ko: '점심 세트로.', en: 'Order the lunch set.' } },
    { slot: { ko: '간식', en: 'Snack' }, emoji: '🍦', dish: { ko: '소프트아이스 · 유바', en: 'Soft ice cream · yuba' }, note: { ko: '홋카이도 우유 아이스크림은 다릅니다.', en: 'Hokkaido milk ice cream is its own thing.' } },
    { slot: { ko: '저녁', en: 'Dinner' }, emoji: '🍖', dish: { ko: '징기스칸 · 해산물 이자카야', en: 'Jingisukan · seafood izakaya' }, note: { ko: '스스키노 골목에서.', en: 'In a Susukino lane.' } }
  ],
  photos: [
    { file: 'th-hokkaido', cap: { ko: '오타루 운하의 겨울', en: 'Otaru Canal in winter' } },
    { file: 'th-hokkaido-p2', cap: { ko: '오타루의 스시', en: 'Sushi in Otaru' } }
  ],
  tip: { ko: '삿포로 눈 축제 기간(2월 초)에는 숙소가 몇 달 전에 매진됩니다. 최소 두 달 전에 예약하세요.', en: 'During the snow festival in early February, rooms sell out months ahead — book at least two months out.' }
}
];
