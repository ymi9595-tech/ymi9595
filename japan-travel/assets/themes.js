/* ==========================================================================
   당장 가볼까? · Japan Day-Trip Courses
   themes.js — 8 one-day themes (ko / en; ja / zh 는 tools/i18n_build.py)
   --------------------------------------------------------------------------
   Every theme: name / tag / intro / hub (station or airport), one day course,
   key conditions (conds), representative places (places), local dishes only,
   photographs from Wikimedia Commons.
   ========================================================================== */

const THEMES = [
/* ------------------------------------------------------------ 01 온천·료칸 */
{
  id: 'onsen', emoji: '♨️', tint: '#9BD3C4',
  name: { ko: '온천 · 료칸 힐링', ja: '温泉・旅館でひと休み', zh: '温泉与旅馆疗愈', en: 'Hot springs & ryokan' },
  sub: { ko: '하루를 내려놓는 물과 온도', ja: '一日をゆだねる湯と温度', zh: '把一天交给水和温度', en: 'A day given to water and warmth' },
  tag: { ko: '노천탕 · 료칸 · 계곡', ja: '露天風呂・旅館・渓谷', zh: '露天温泉·旅馆·溪谷', en: 'Open-air baths, ryokan, a gorge' },
  intro: {
    ko: '신주쿠에서 85분이면 하코네입니다. 로망스카를 타고 올라가 낮에는 호수와 화산 계곡을 보고, 오후에는 노천탕에 들어가고, 저녁은 료칸에서 나온 요리를 먹습니다. 짐은 역 보관함에 맡기고 수건과 세면도구만 챙기세요.', ja: '新宿から85分なら箱根です。ロマンスカに乗り、日中は湖と火山渓谷を見て、午後には露天風呂に入り、夕方は旅館からの料理を食べます。荷物は駅の保管箱に預け、タオルとバスアメニティだけを手に入れてください。', zh: '箱根距新宿85分钟车程。白天坐浪漫特快上去看看湖泊和火山谷，下午泡露天浴池，晚上吃旅馆的食物。将行李寄存在车站储物柜中，只需携带毛巾和洗漱用品即可。',
    en: 'Eighty-five minutes from Shinjuku and you are in Hakone. Ride the Romancecar up, spend the day at the lake and the volcanic valley, take an open-air bath in the afternoon, and eat a ryokan dinner before the train back. Leave the luggage at the station and carry only a towel.'
  },
  seasons: [{ ko: '겨울 눈', ja: '冬の雪', zh: '冬天的雪', en: 'Snow' }, { ko: '가을 단풍', ja: '秋の紅葉', zh: '秋天的树叶', en: 'Autumn leaves' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
  transport: { ko: '전철 + 버스 + 도보', ja: '電車+バス+徒歩', zh: '火车+巴士+步行', en: 'Train + bus + walking' },
  duration: { ko: '약 12시간', ja: '約12時間', zh: '约12小时', en: 'About 12 hours' },
  hub: {
    ko: '하코네유모토역', ja: '箱根湯本駅', zh: '箱根汤本站', en: 'Hakone-Yumoto Station', q: '하코네유모토역',
    note: {
      ko: '신주쿠에서 오다큐 로망스카로 85분, 환승 없이 닿습니다. 역 앞에서 온천 거리와 버스가 시작됩니다.', ja: '新宿から小田急ロマンスカで85分、乗り換えなしで届きます。駅前から温泉街とバスが始まります。', zh: '从新宿乘坐小田急浪漫特快需要85分钟，无需换乘。温泉街和巴士的起点都在车站前。',
      en: 'Eighty-five minutes from Shinjuku on the Odakyu Romancecar with no change. The onsen street and the buses start at the station door.'
    }
  },
  course: {
    title: { ko: '하코네 — 호수와 노천탕, 료칸 저녁', ja: '箱根 — 湖と露天風呂、旅館の夜', zh: '箱根 — 湖、露天浴池、旅馆晚餐', en: 'Hakone — the lake, a bath, a ryokan dinner' },
    meta: { ko: '7곳 · 약 12시간 · 이동 2시간 30분', ja: '7か所・約12時間・移動2時間30分', zh: '7个地点，约12小时，行程2小时30分钟', en: '7 stops · about 12 hours · 2.5 h travelling' },
    steps: [
      { phase: 'start', time: '08:40', name: { ko: '신주쿠역', ja: '新宿駅', zh: '新宿站', en: 'Shinjuku Station' }, q: '신주쿠역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '오다큐 로망스카는 전 좌석 지정입니다. 미리 예약하고 창가 자리를 잡으면 다마강 계곡이 따라옵니다.', ja: '小田急ロマンスカは全席指定です。あらかじめ予約して窓口をとると、多摩川渓谷がついてきます。', zh: '小田急浪漫特快全部为指定席。如果提前预约并抢到靠窗的座位，多摩川谷就会跟着你。', en: 'The Romancecar is all reserved seats. Book ahead and take a window: the Tama river valley runs alongside.' } },
      { phase: 'morning', time: '10:10', name: { ko: '하코네유모토', ja: '箱根湯本', zh: '箱根汤本', en: 'Hakone-Yumoto' }, q: '하코네유모토역', move: { ko: '전철 약 85분', ja: '電車約85分', zh: '火车约。 85分钟', en: 'Train, about 85 min' },
        desc: { ko: '역 안 상점가에서 온천만두와 수건을 사고, 등산철도로 소운잔까지 올라갑니다.', ja: '駅の中商店街で温泉餃子とタオルを買い、登山鉄道で雲雲山まで上がります。', zh: '在车站内的商店街购买热腾腾的饺子和毛巾，然后乘坐山区铁路前往早云山。', en: 'Buy an onsen bun and a towel in the station shops, then take the mountain railway up to Sounzan.', photo: 'th-onsen' } },
      { phase: 'morning', time: '11:20', name: { ko: '오와쿠다니', ja: '大涌谷', zh: '大涌谷', en: 'Owakudani' }, q: '오와쿠다니', move: { ko: '철도+로프웨이 약 40분', ja: '鉄道+ロープウェイ約40分', zh: '铁路+索道约40分钟', en: 'Railway + ropeway, about 40 min' },
        desc: { ko: '유황 연기가 솟는 화산 계곡. 검은 달걀 하나를 까 먹고, 날이 맑으면 후지산이 정면에 보입니다.', ja: '硫黄煙が湧く火山渓谷。黒い卵を一つ食べ、日が晴れると富士山が正面に見えます。', zh: '硫磺烟雾升腾的火山山谷。我敲碎一个黑鸡蛋，如果天气晴朗，我可以看到富士山在我面前。', en: 'A volcanic valley of sulphur steam. Peel one black egg and, on a clear day, Fuji is straight ahead.' } },
      { phase: 'lunch', time: '12:40', name: { ko: '아시노코 호수', ja: '芦ノ湖', zh: '芦之湖', en: 'Lake Ashi' }, q: '아시노코', move: { ko: '로프웨이+해적선 약 30분', ja: 'ロープウェイ+海賊船約30分', zh: '索道+海盗船约30分钟', en: 'Ropeway + boat, about 30 min' },
        desc: { ko: '호수를 가로지르는 배를 타고 모토하코네까지. 배 위에서 물 위의 도리이를 봅니다. 점심은 항구 근처에서.', ja: '湖を横切る船に乗って元箱根まで。船の上から水の上の鳥居を見る。ランチは港の近くで。', zh: '乘船过湖前往元箱根。从船上观赏水面上的鸟居。在港口附近吃午餐。', en: 'Cross the lake by boat to Moto-Hakone and see the torii standing in the water. Lunch near the harbour.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '온천 거리', ja: '温泉街', zh: '温泉街', en: 'The onsen street' }, q: '하코네유모토 온천', move: { ko: '버스 약 35분', ja: 'バス約35分', zh: '巴士约35分钟', en: 'Bus, about 35 min' },
        desc: { ko: '유모토로 돌아와 족욕탕이나 당일 온천에 들어갑니다. 노천탕은 대개 15시부터 손님을 받습니다.', ja: '湯本に戻って足湯や当日温泉に入ります。露天風呂は通常15時からゲストを受け取ります。', zh: '返回汤本，泡足浴或日浴。露天浴池通常从15:00开始接待客人。', en: 'Back to Yumoto for a foot bath or a day-use bath. Most open-air baths take day guests from three.' } },
      { phase: 'evening', time: '17:30', name: { ko: '료칸 저녁', ja: '旅館の夜', zh: '旅馆晚餐', en: 'Ryokan dinner' }, q: '하코네유모토 료칸', move: { ko: '도보', ja: '歩く', zh: '步行', en: 'On foot' },
        desc: { ko: '당일 이용이 가능한 료칸에서 가이세키를 먹습니다. 예약할 때 당일 식사 가능 여부를 꼭 확인하세요.', ja: '当日利用可能な旅館で懐石を食べます。予約時に当日の食事可否を必ずご確認ください。', zh: '我们在可以当日使用的旅馆吃怀石料理。预订时，请务必查看当日餐食的供应情况。', en: 'A kaiseki dinner at a ryokan that takes day guests — confirm that when you book.', photo: 'th-onsen-p2' } },
      { phase: 'return', time: '19:40', name: { ko: '하코네유모토역', ja: '箱根湯本駅', zh: '箱根汤本站', en: 'Hakone-Yumoto Station' }, q: '하코네유모토역', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '신주쿠행 로망스카의 막차는 20시 전후입니다. 표는 아침에 돌아오는 시간으로 미리 사 두세요.', ja: '新宿行きロマンスカーの終電は20時前後です。切符は朝のうちに復路の時間で買っておいてください。', zh: '回新宿的浪漫特快末班车在20点左右。回程票请在早上就按时间买好。', en: 'The last Romancecar to Shinjuku leaves around eight — buy the return with a time in the morning.' } },
      { phase: 'return', time: '21:10', name: { ko: '신주쿠역', ja: '新宿駅', zh: '新宿站', en: 'Shinjuku Station' }, q: '신주쿠역', move: { ko: '전철 약 85분', ja: '電車約85分', zh: '火车约。 85分钟', en: 'Train, about 85 min' },
        desc: { ko: '도착하면 바로 지하철로 갈아탈 수 있습니다. 온천 뒤라 발이 가볍습니다.', ja: '着けばすぐ地下鉄に乗り換えられます。温泉のあとは足が軽いです。', zh: '到站就能直接换地铁。泡过温泉，脚步都轻了。', en: 'The subway is right there when you arrive, and after a bath your feet are light.' } }
    ]
  },
  conds: [
    { k: { ko: '준비물', ja: '準備', zh: '需要准备什么', en: 'What to bring' }, v: { ko: '수건, 세면도구, 여벌 양말, 500엔 동전', ja: 'タオル、バスアメニティ、蜂の靴下、500円硬貨', zh: '毛巾、洗漱用品、备用袜子、500日元硬币', en: 'Towel, toiletries, spare socks, ¥100 coins' } },
    { k: { ko: '문신', ja: 'タトゥー', zh: '纹身', en: 'Tattoos' }, v: { ko: '일부 온천은 문신 입장을 제한합니다. 개인탕(가족탕)을 예약하면 확실합니다.', ja: '一部の温泉はタトゥーの入場を制限しています。個人湯（家族湯）を予約すれば確実です。', zh: '有些水疗中心限制纹身者进入。如果您预订私人浴室（家庭浴室），您可以放心。', en: 'Some baths restrict tattoos — a private bath (kashikiri) avoids the question.' } },
    { k: { ko: '예약', ja: '予約', zh: '预约', en: 'Booking' }, v: { ko: '당일 식사·개인탕은 주말에 마감이 빠릅니다. 3일 전에는 예약하세요.', ja: '当日の食事・個人湯は週末に締め切りが早いです。 3日前に予約してください。', zh: '周末的当日餐点和私人浴室很快就卖完。请提前3天预约。', en: 'Day meals and private baths sell out early at weekends — book three days ahead.' } }
  ],
  places: [
    { name: { ko: '하코네 유모토', ja: '箱根湯本', zh: '箱根汤本', en: 'Hakone Yumoto' }, region: 'kanto', q: '하코네유모토', note: { ko: '가장 가까운 온천 마을. 당일치기 손님을 받는 곳이 많습니다.', ja: '最寄りの温泉街。日帰り客を受ける場所が多いです。', zh: '最近的温泉小镇。有很多地方接受一日游的客人。', en: 'The closest onsen town, with plenty of day-use baths.' } },
    { name: { ko: '오와쿠다니', ja: '大涌谷', zh: '大涌谷', en: 'Owakudani' }, region: 'kanto', q: '오와쿠다니', note: { ko: '화산 연기와 검은 달걀. 로프웨이로 올라갑니다.', ja: '火山の煙と黒い卵。ロープウェイに登ります。', zh: '火山烟雾和黑蛋。乘索道上去。', en: 'Volcanic steam and black eggs, reached by ropeway.' } },
    { name: { ko: '아시노코 호수', ja: '芦ノ湖', zh: '芦之湖', en: 'Lake Ashi' }, region: 'kanto', q: '아시노코', note: { ko: '물 위의 도리이와 유람선. 맑은 날 후지산.', ja: '水上の鳥居とクルーズ船。晴れた日の富士山。', zh: '鸟居门和水面上的游船。晴天的富士山。', en: 'A torii in the water, sightseeing boats and, on clear days, Fuji.' } },
    { name: { ko: '센고쿠하라', ja: '仙石原', zh: '仙石原', en: 'Sengokuhara' }, region: 'kanto', q: '센고쿠하라', note: { ko: '가을 억새밭이 은빛으로 물드는 고원.', ja: '秋にはススキ野原が銀色に染まる高原。', zh: '秋天芒草把高原染成银色的地方。', en: 'A plateau of silver pampas grass in autumn.' } },
    { name: { ko: '아타미', ja: '熱海', zh: '热海', en: 'Atami' }, region: 'kanto', q: '아타미 온천', note: { ko: '도쿄에서 신칸센 40분, 바다를 보는 온천.', ja: '東京から新幹線40分、海を見る温泉。', zh: '从东京乘坐新干线40分钟，可欣赏海景的温泉。', en: 'Forty minutes from Tokyo by Shinkansen, with baths over the sea.' } },
    { name: { ko: '이즈 온천', ja: '伊豆温泉', zh: '伊豆温泉', en: 'Izu hot springs' }, region: 'kanto', q: '이즈 온천', note: { ko: '바다와 산을 함께 끼고 도는 온천 마을들.', ja: '海と山を一緒に挟んで回る温泉街。', zh: '依山傍海的温泉村。', en: 'Onsen towns between the mountains and the sea.' } },
    { name: { ko: '기노사키 온천', ja: '城崎温泉', zh: '城崎温泉', en: 'Kinosaki Onsen' }, region: 'kansai', q: '기노사키 온천', note: { ko: '유카타를 입고 다리 일곱 개를 건너며 일곱 탕을 도는 마을.', ja: '浴衣を着て橋七本を渡り、七湯を回る町。', zh: '可以穿浴衣、跨七座桥、绕七个浴场的村庄。', en: 'Seven baths across seven canals, walked in a yukata.' } },
    { name: { ko: '아리마 온천', ja: '有馬温泉', zh: '有马温泉', en: 'Arima Onsen' }, region: 'kansai', q: '아리마 온천', note: { ko: '고베 뒤편, 일본에서 가장 오래된 온천 중 하나.', ja: '神戸の裏側、日本で最も古い温泉の一つ。', zh: '位于神户后面，日本最古老的温泉之一。', en: 'Behind Kobe, one of the oldest baths in Japan.' } },
    { name: { ko: '벳푸', ja: '別府', zh: '别府', en: 'Beppu' }, region: 'kyushu', q: '벳푸 온천', note: { ko: '온천수 양이 일본 최대. 지옥순례와 모래탕.', ja: '温泉水量が日本最大。地獄巡礼と砂湯。', zh: '温泉水量为日本第一。地狱朝圣和沙浴。', en: 'Japan’s biggest volume of hot water, with hells and sand baths.' } },
    { name: { ko: '유후인', ja: '由布院', zh: '由布院', en: 'Yufuin' }, region: 'kyushu', q: '유후인', note: { ko: '유후다케 아래의 조용한 온천 마을.', ja: '由布岳下の静かな温泉街。', zh: '由布山下的宁静温泉小镇。', en: 'A quiet onsen town under Mount Yufu.' } },
    { name: { ko: '노보리베쓰', ja: '登別', zh: '登别', en: 'Noboribetsu' }, region: 'hokkaido', q: '노보리베쓰', note: { ko: '지옥골 계곡과 유황 온천, 홋카이도 최고의 온천 마을.', ja: '地獄谷と硫黄温泉、北海道最高の温泉街。', zh: '地狱谷和硫磺温泉，北海道最好的温泉小镇。', en: 'A sulphur valley and Hokkaido’s best-known bath town.' } },
    { name: { ko: '조잔케이', ja: '定山渓', zh: '定山溪', en: 'Jozankei' }, region: 'hokkaido', q: '조잔케이', note: { ko: '삿포로에서 버스 60분, 계곡 노천탕.', ja: '札幌からバス60分、渓谷露天風呂。', zh: '从札幌乘坐巴士60分钟，山谷中的露天浴池。', en: 'An hour from Sapporo to gorge-side open-air baths.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '주먹밥 · 온천만두', ja: 'おにぎり・温泉餃子', zh: '汤圆、热饺子', en: 'Rice balls · onsen buns' }, note: { ko: '전철을 타기 전에 역에서.', ja: '電車に乗る前に駅で。', zh: '上火车前在车站。', en: 'At the station before the train.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍜', dish: { ko: '산소바 · 와사비 소바', ja: '山荘・わさびそば', zh: '荞麦面和芥末荞麦面', en: 'Mountain soba · wasabi soba' }, note: { ko: '호수 근처 가게는 14시에 닫는 곳이 많습니다.', ja: '湖の近くのお店は14時に閉まるところが多いです。', zh: '湖边很多商店14:00就打烊了。', en: 'Lakeside kitchens often close at two.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🥚', dish: { ko: '검은 달걀 · 온천 푸딩', ja: '黒卵・温泉プリン', zh: '黑鸡蛋、温泉布丁', en: 'Black egg · onsen pudding' }, note: { ko: '오와쿠다니에서 하나, 하나는 길에서.', ja: '大涌谷から一つ、一つは道で。', zh: '一张来自大涌谷，一张来自公路。', en: 'One at Owakudani, one for the road.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍱', dish: { ko: '가이세키 · 사시미 · 지역 술', ja: '懐石・刺身・地方酒', zh: '怀石料理、生鱼片、当地酒', en: 'Kaiseki · sashimi · local sake' }, note: { ko: '료칸 당일 식사는 예약이 필수입니다.', ja: '旅館当日の食事は予約が必須です。', zh: '日式旅馆的当日餐点需要预订。', en: 'A ryokan dinner needs a booking.' } }
  ],
  photos: [
    { file: 'th-onsen', cap: { ko: '하코네 유모토의 온천 거리', ja: '箱根湯本の温泉街', zh: '箱根汤本的温泉街', en: 'The onsen street at Hakone Yumoto' } },
    { file: 'th-onsen-p2', cap: { ko: '료칸의 노천탕', ja: '旅館の露天風呂', zh: '旅馆的露天浴池', en: 'An open-air bath at a ryokan' } }
  ],
  tip: { ko: '오와쿠다니는 유황 농도가 높은 날 통행이 제한될 수 있습니다. 로프웨이 운행 여부를 아침에 확인하세요.', ja: '大涌谷は硫黄濃度の高い日の通行が制限される場合があります。ロープウェイの運行を朝ご確認ください。', zh: '在硫含量高的日子里，进入大涌谷可能会受到限制。早上检查索道是否运行。', en: 'Owakudani can close when sulphur levels are high — check the ropeway in the morning.' }
},

/* ------------------------------------------------------------ 02 미식·시장 */
{
  id: 'food', emoji: '🍜', tint: '#FFC46B',
  name: { ko: '미식 · 시장 먹방', ja: '市場とグルメ食べ歩き', zh: '市场与美食边走边逛', en: 'Food markets & eating' },
  sub: { ko: '아침 시장에서 밤 골목까지', ja: '朝市から夜の路地まで', zh: '从早市到夜巷', en: 'From the morning market to a night alley' },
  tag: { ko: '시장 · 라멘 · 타코야키 · 야타이', ja: '市場・ラーメン・たこ焼き・屋台', zh: '市场·拉面·章鱼烧·屋台', en: 'Markets, ramen, takoyaki, yatai' },
  intro: {
    ko: '일본 여행에서 가장 확실한 즐거움은 먹는 일입니다. 오사카 난바를 중심으로 구로몬 시장에서 아침을, 신세카이에서 점심을, 도톤보리에서 저녁을 먹는 하루입니다. 이동은 짧고, 먹는 양은 많습니다.', ja: '日本旅行で一番確実な楽しみは食べることです。大阪難波を中心に黒門市場で朝を、新成会でランチを、道頓堀で夕食を食べる一日です。移動は短く、食べる量が多いです。', zh: '在日本旅行最明显的乐趣之一就是吃。这一天以大阪难波为中心，早餐在黑门市场，午餐在新世界，晚餐在道顿堀。路程短，吃的食物量大。',
    en: 'The surest pleasure of a trip to Japan is eating. A day built around Namba in Osaka: breakfast at Kuromon Market, lunch in Shinsekai, dinner in Dotonbori. Short walks, long meals.'
  },
  seasons: [{ ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }, { ko: '겨울 게', ja: '冬カニ', zh: '冬蟹', en: 'Winter crab' }, { ko: '가을 산물', ja: '秋産物', zh: '秋季农产品', en: 'Autumn produce' }],
  transport: { ko: '지하철 + 도보', ja: '地下鉄+徒歩', zh: '地铁+步行', en: 'Subway + walking' },
  duration: { ko: '약 10시간', ja: '約10時間', zh: '约10小时', en: 'About 10 hours' },
  hub: {
    ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station', q: '난바역',
    note: {
      ko: '오사카 미식의 중심. 시장·골목·강변이 모두 도보 15분 안에 있습니다.', ja: '大阪グルメの中心。市場・路地・川辺がいずれも徒歩15分以内です。', zh: '大阪的美食中心。市场、小巷、河边都在步行15分钟之内。',
      en: 'The middle of Osaka eating: market, alleys and riverside all within fifteen minutes on foot.'
    }
  },
  course: {
    title: { ko: '난바 — 아침 시장부터 밤 골목까지', ja: '難波 — 朝市から夜の路地まで', zh: '难波 — 从早市到夜巷', en: 'Namba — market breakfast to a night alley' },
    meta: { ko: '8곳 · 약 10시간 · 도보 6km', ja: '8ヶ所・約10時間・徒歩6km', zh: '8个地点，约10小时，步行6公里', en: '8 stops · about 10 hours · 6 km on foot' },
    steps: [
      { phase: 'start', time: '08:50', name: { ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station' }, q: '난바역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '배고픈 채로 출발하세요. 오늘은 걷는 것보다 먹는 사이가 짧습니다.', ja: '空腹のまま出発してください。今日は歩くより食べるのが短いです。', zh: '饿着肚子开始。今天我吃饭的时间比走路的时间还少。', en: 'Leave hungry. Today the gaps between meals are short.' } },
      { phase: 'morning', time: '09:10', name: { ko: '구로몬 시장', ja: '黒門市場', zh: '黑门市场', en: 'Kuromon Market' }, q: '구로몬 시장', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '참치 손질하는 가게, 가리비 굽는 냄새, 성게 덮밥. 서서 먹고 다음 좌판으로.', ja: 'マグロのお手入れをするお店、ホタテ焼きの匂い、ウニ丼。立って食べて次の座板に。', zh: '金枪鱼店，烤扇贝的香味，还有海胆盖饭。站着吃，然后前往下一个摊位。', en: 'Tuna being cut, scallops on the grill, sea urchin on rice. Eat standing, move on.', photo: 'th-food' } },
      { phase: 'morning', time: '11:00', name: { ko: '구로몬 뒷골목 커피', ja: '黒門裏路地コーヒー', zh: '黑门后巷咖啡', en: 'Coffee behind the market' }, q: '니혼바시 커피', move: { ko: '도보 약 5분', ja: '徒歩約5分', zh: '步行约5分钟', en: 'Walk, about 5 min' },
        desc: { ko: '시장 뒤 오래된 찻집에서 한 잔. 오사카의 아침 커피는 진하고 쌉니다.', ja: '市場の後ろの古い茶屋で一杯。大阪の朝のコーヒーは濃くて安いです。', zh: '在市场后面的老茶馆喝一杯。大阪早晨的咖啡又浓又苦。', en: 'An old coffee house behind the market: dark, cheap, Osaka morning coffee.' } },
      { phase: 'lunch', time: '12:20', name: { ko: '신세카이 쿠시카츠', ja: '新世海隆勝', zh: '新世界炸串', en: 'Kushikatsu in Shinsekai' }, q: '신세카이', move: { ko: '지하철 약 15분', ja: '地下鉄約15分', zh: '乘坐地铁约15分钟', en: 'Subway, about 15 min' },
        desc: { ko: '꼬치에 튀김옷을 입혀 바삭하게. 소스는 한 번만 찍는 게 규칙입니다.', ja: '串に揚げ服を着てカリカリ。ソースは一度だけ撮るのがルールです。', zh: '将肉串裹上面糊，使其酥脆。规则是只沾一次酱汁。', en: 'Skewers fried crisp, and the one rule: dip once, never twice.', photo: 'th-food-p2' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '니혼바시 · 센니치마에', ja: '日本橋・千日前', zh: '日本桥·千日前', en: 'Nihonbashi & Sennichimae' }, q: '센니치마에', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
        desc: { ko: '오래된 상점가와 도구 가게 사이로 단팥빵, 타코야키, 아이스크림이 이어집니다.', ja: '古い商店街と道具屋の間に、小豆パン、たこ焼き、アイスクリームが続いています。', zh: '甜甜的红豆包、章鱼烧和冰淇淋排列在古老的购物街和工具店之间的街道上。', en: 'Old arcades and tool shops, with bean buns, takoyaki and ice cream in between.' } },
      { phase: 'evening', time: '16:00', name: { ko: '도톤보리 리버워크', ja: '道頓堀リバーウォーク', zh: '道顿堀河滨步道', en: 'Dotonbori riverwalk' }, q: '도톤보리', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '강을 따라 걷다가 사람 많은 간판 앞에서 사진. 해 질 무렵 네온이 켜집니다.', ja: '川に沿って歩く人多くの看板の前で写真。日没時にネオンが点灯します。', zh: '沿着河边散步时在拥挤的招牌前拍摄的照片。霓虹灯在日落时亮起。', en: 'Walk the canal and stop at the crowded signs for the photo. The neon comes on at dusk.' } },
      { phase: 'evening', time: '18:00', name: { ko: '오코노미야키 저녁', ja: 'お好み焼きディナー', zh: '御好烧晚餐', en: 'Okonomiyaki dinner' }, q: '오코노미야키', move: { ko: '도보 약 8분', ja: '徒歩約8分', zh: '步行约8分钟', en: 'Walk, about 8 min' },
        desc: { ko: '철판 앞자리에서 반죽이 익는 걸 보며 기다립니다. 맥주 한 잔과 함께.', ja: '鉄板の前で生地が熟しているのを見ながら待ちます。ビールのガラスと一緒に。', zh: '我在铁板前等着，看着面团煮熟。配上一杯啤酒。', en: 'Sit at the griddle, watch the batter set, and have a beer.' } },
      { phase: 'return', time: '20:00', name: { ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station' }, q: '난바역', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '배부른 채로 걸어서 역까지. 야식은 편의점에서 하나쯤.', ja: 'お腹いっぱいのまま歩いて駅まで。夜食はコンビニで一つぐらい。', zh: '吃饱了肚子，我向车站走去。便利店的深夜小吃。', en: 'Walk back full. A convenience-store snack for later is allowed.' } }
    ]
  },
  conds: [
    { k: { ko: '예산', ja: '予算', zh: '预算', en: 'Budget' }, v: { ko: '1인 8,000~15,000엔. 시장에서 조금씩, 저녁은 한 끼 제대로.', ja: '1人8,000～15,000円。市場で少しずつ、夕方は一食ちゃんと。', zh: '每人8,000日元至15,000日元。在市场逛了一会儿，晚餐吃一顿丰盛的饭菜。', en: '¥8,000–15,000 a person: small plates by day, one proper dinner.' } },
    { k: { ko: '주의', ja: '注意', zh: '小心', en: 'Watch out' }, v: { ko: '시장은 현금만 받는 곳이 많습니다. 1,000엔 지폐를 준비하세요.', ja: '市場は現金だけを受け取るところが多いです。 1,000円札をご用意ください。', zh: '许多市场只接受现金。准备好1000日元的纸币。', en: 'Many market stalls take cash only — carry ¥1,000 notes.' } },
    { k: { ko: '알레르기', ja: 'アレルギー', zh: '过敏', en: 'Allergies' }, v: { ko: '가게 이름보다 재료를 물어보세요. 밀·갑각류·땅콩이 흔합니다.', ja: 'お店の名前より材料を聞いてみてください。小麦・甲殻類・ピーナッツが一般的です。', zh: '询问成分而不是商店名称。小麦、甲壳类动物和花生很常见。', en: 'Ask about ingredients rather than names. Wheat, shellfish and peanuts are common.' } }
  ],
  places: [
    { name: { ko: '구로몬 시장', ja: '黒門市場', zh: '黑门市场', en: 'Kuromon Market' }, region: 'kansai', q: '구로몬 시장', note: { ko: '오사카의 부엌. 150개 가게가 580미터에 붙어 있습니다.', ja: '大阪の台所。 150店が580メートルに付いています。', zh: '大阪的厨房。 580米范围内分布着150家商店。', en: 'Osaka’s kitchen: 150 shops along 580 metres.' } },
    { name: { ko: '도톤보리', ja: '道頓堀', zh: '道顿堀', en: 'Dotonbori' }, region: 'kansai', q: '도톤보리', note: { ko: '간판과 냄새의 거리. 밤이 본체입니다.', ja: '看板と臭いの通り。夜が本体です。', zh: '标志和气味之间的距离。夜是主体。', en: 'Signs and smells — the street is really a night place.' } },
    { name: { ko: '신세카이', ja: '新世海', zh: '新世界', en: 'Shinsekai' }, region: 'kansai', q: '신세카이', note: { ko: '쿠시카츠와 츠텐카쿠, 1912년의 놀이터.', ja: '釧勝と通天閣、1912年の遊び場。', zh: '炸串和通天阁，1912年的游乐场。', en: 'Kushikatsu and Tsutenkaku, a 1912 amusement district.' } },
    { name: { ko: '우라난바', ja: 'ウラナンバ', zh: '乌拉南巴', en: 'Ura-Namba' }, region: 'kansai', q: '우라난바', note: { ko: '관광객보다 동네 사람이 많은 골목 술집.', ja: '観光客より近所の人が多い路地パブ。', zh: '巷子里的酒吧，当地人比游客多。', en: 'Backstreet bars where locals outnumber visitors.' } },
    { name: { ko: '쿠로몬 시장 아침', ja: '黒門市場朝', zh: '黑门市场的早晨', en: 'Market breakfasts' }, region: 'kansai', q: '구로몬 시장 아침', note: { ko: '9시부터 문을 엽니다. 11시면 줄이 길어집니다.', ja: '9時からドアを開きます。 11時は行が長くなります。', zh: '9点开始营业。到了11点，队伍就变得更长了。', en: 'Open from nine; by eleven the queues are long.' } },
    { name: { ko: '니시키 시장', ja: '錦市場', zh: '锦市场', en: 'Nishiki Market' }, region: 'kansai', q: '니시키 시장', note: { ko: '교토의 400미터 실내 시장. 절임과 말차.', ja: '京都の400メートル屋内市場。漬物と抹茶。', zh: '京都400米室内市场。泡菜和抹茶。', en: 'Kyoto’s 400-metre covered market: pickles and matcha.' } },
    { name: { ko: '니조 시장', ja: '二条市場', zh: '二条市场', en: 'Nijo Market' }, region: 'hokkaido', q: '니조 시장', note: { ko: '삿포로의 게와 성게, 아침 해산물덮밥.', ja: '札幌のカニとウニ、朝のシーフード丼。', zh: '札幌蟹和海胆，早上的海鲜盖饭。', en: 'Sapporo crab, sea urchin and morning seafood bowls.' } },
    { name: { ko: '하카타 가와바타', ja: '博多川端', zh: '博多川端', en: 'Kawabata, Hakata' }, region: 'kyushu', q: '가와바타 상점가', note: { ko: '명란과 식기, 400미터 지붕 아래.', ja: '明太子と食器、400メートルの屋根の下。', zh: '明太鱼子和餐具，位于屋顶下400米处。', en: 'Mentaiko and ceramics under one 400-metre roof.' } },
    { name: { ko: '나카스 야타이', ja: '中洲屋台', zh: '中洲亚泰', en: 'Nakasu yatai' }, region: 'kyushu', q: '나카스 야타이', note: { ko: '강 위의 포장마차. 라멘과 오뎅.', ja: '川の上の屋台。ラーメンとおでん。', zh: '河边的小吃摊。拉面和奥登。', en: 'Riverside food carts: ramen and oden.' } },
    { name: { ko: '아메요코', ja: 'アメ横', zh: '阿美横子', en: 'Ameyoko' }, region: 'kanto', q: '아메요코', note: { ko: '우에노의 시장 상점가. 간식과 해산물.', ja: '上野の市場商店街。軽食とシーフード。', zh: '上野的市场商店街。小吃和海鲜。', en: 'Ueno’s market street: snacks and seafood.' } },
    { name: { ko: '쓰키지 장외시장', ja: '築地場外市場', zh: '筑地场外市场', en: 'Tsukiji Outer Market' }, region: 'kanto', q: '쓰키지 장외시장', note: { ko: '도쿄 아침의 기준. 참치와 달걀말이.', ja: '東京朝の目安。マグロと卵が。', zh: '东京晨标。金枪鱼和蛋卷。', en: 'The standard Tokyo breakfast: tuna and rolled egg.' } },
    { name: { ko: '오모이데요코초', ja: 'おもいで横町', zh: '思出横丁', en: 'Omoide Yokocho' }, region: 'kanto', q: '오모이데요코초', note: { ko: '신주쿠의 야키토리 골목.', ja: '新宿の焼き鳥路地。', zh: '新宿的烤鸡肉串胡同。', en: 'Shinjuku’s yakitori lane.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🐟', dish: { ko: '해산물덮밥 · 가리비구이', ja: 'シーフード丼・ホタテ焼き', zh: '海鲜盖饭·烤扇贝', en: 'Seafood bowl · grilled scallops' }, note: { ko: '시장에서 서서 먹는 첫 끼.', ja: '市場に立って食べる初食。', zh: '我在市场上站着吃的第一顿饭。', en: 'The first meal, eaten standing at the market.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍢', dish: { ko: '쿠시카츠 · 돈부리', ja: 'くしかつ・どんぶり', zh: '炸串·盖饭', en: 'Kushikatsu · rice bowls' }, note: { ko: '신세카이 골목에서.', ja: '新セカイ路地で。', zh: '在新世界胡同里。', en: 'In a Shinsekai lane.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🐙', dish: { ko: '타코야키 · 호르몬 · 크레페', ja: 'たこ焼き・ホルモン・クレープ', zh: '章鱼烧·激素·可丽饼', en: 'Takoyaki · pork buns · crepes' }, note: { ko: '강변을 걸으며 하나씩.', ja: '川辺を歩いて一つずつ。', zh: '沿着河边走着，一一的。', en: 'One at a time along the canal.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🥞', dish: { ko: '오코노미야키 · 야키소바', ja: 'お好み焼き・焼きそば', zh: '御好烧·炒面', en: 'Okonomiyaki · yakisoba' }, note: { ko: '철판 앞자리에 앉아서.', ja: '鉄板の前に座って。', zh: '坐在铁板前面。', en: 'At a griddle counter.' } }
  ],
  photos: [
    { file: 'th-food', cap: { ko: '구로몬 시장의 좌판', ja: '黒門市場の座板', zh: '黑门市场摊位', en: 'Stalls at Kuromon Market' } },
    { file: 'th-food-p2', cap: { ko: '오사카의 타코야키', ja: '大阪のたこ焼き', zh: '大阪的章鱼烧', en: 'Takoyaki in Osaka' } }
  ],
  tip: { ko: '시장은 오후 5시면 대부분 닫습니다. 저녁 먹방은 도톤보리와 우라난바로 넘어가세요.', ja: '市場は午後5時でほとんど閉じます。夕食の食べ物は道頓堀と浦南バに行きます。', zh: '大多数市场在下午5点收盘。晚餐时，前往道顿堀和乌兰南巴。', en: 'Most market stalls close at five — move to Dotonbori and Ura-Namba for the evening.' }
},

/* ------------------------------------------------------------ 03 야경·전망대 */
{
  id: 'night', emoji: '🌃', tint: '#8FA8DB',
  name: { ko: '야경 · 전망대', ja: '夜景・展望台', zh: '夜景与展望台', en: 'Night views & observatories' },
  sub: { ko: '해가 진 뒤의 도시를 오르는 코스', ja: '太陽の後の街を登るコース', zh: '日落后爬城路线', en: 'A day that climbs as the city lights up' },
  tag: { ko: '전망대 · 다리 · 네온', ja: '展望台・橋・ネオン', zh: '观景台、桥梁、霓虹灯', en: 'Observatories, bridges, neon' },
  intro: {
    ko: '도쿄의 야경은 높이에서 봐야 합니다. 오후에 시부야 스카이에 올라 낮의 도시를 보고, 오다이바로 이동해 바다와 다리를 보고, 마지막에는 도쿄타워 아래에서 불을 올려다봅니다. 낮 코스이면서 저녁에 완성되는 하루입니다.', ja: '東京の夜景は高さから見なければなりません。午後に渋谷のスカイに上がり昼の街を見て、お台場に移動して海と橋を見て、最後には東京タワーの下から火を見上げます。昼コースでありながら夕方に完成する一日です。', zh: '东京的夜景一定要从高处看。下午，登上涩谷天空看白天的城市，然后前往台场看海和桥，最后抬头看东京塔下面的灯光。虽然是白天的课程，但是晚上就完成了。',
    en: 'Tokyo’s night is best seen from height. Go up Shibuya Sky in the afternoon for the day view, move to Odaiba for the water and the bridge, and finish under Tokyo Tower looking up at the lights. A daytime route that is finished after dark.'
  },
  seasons: [{ ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }, { ko: '겨울 맑은 밤', ja: '冬の晴れた夜', zh: '冬天晴朗的夜晚', en: 'Clear winter nights' }],
  transport: { ko: 'JR + 유리카모메 + 도보', ja: 'JR+ゆりかもめ+徒歩', zh: 'JR + 百合鸥号 + 步行', en: 'JR + Yurikamome + walking' },
  duration: { ko: '약 9시간', ja: '約9時間', zh: '约9小时', en: 'About 9 hours' },
  hub: {
    ko: '시부야역', ja: '渋谷駅', zh: '涩谷站', en: 'Shibuya Station', q: '시부야역',
    note: {
      ko: '스카이 전망대가 역 위에 있습니다. 짐은 역 코인로커에 맡기고 몸만 올라가세요.', ja: 'スカイ展望台が駅の上にあります。ジムは駅コインロッカーに任せて、体だけ上がってください。', zh: '天空观测站位于车站上方。将行李寄存在车站的投币式储物柜中，然后上楼即可。',
      en: 'The Sky observatory sits on top of the station. Use a locker and go up with nothing in your hands.'
    }
  },
  course: {
    title: { ko: '시부야에서 도쿄타워까지, 해 질 무렵', ja: '渋谷から東京タワーまで、夕暮れ頃', zh: '从涩谷到东京塔，日落时分', en: 'Shibuya to Tokyo Tower, through dusk' },
    meta: { ko: '6곳 · 약 9시간 · 이동 1시간 40분', ja: '6か所・約9時間・移動1時間40分', zh: '6个地点，约9小时，行程1小时40分钟', en: '6 stops · about 9 hours · 1 h 40 travelling' },
    steps: [
      { phase: 'start', time: '14:00', name: { ko: '시부야역', ja: '渋谷駅', zh: '涩谷站', en: 'Shibuya Station' }, q: '시부야역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '스카이 입장은 시간 지정제입니다. 해 지기 40분 전 시간을 예약하면 낮과 밤을 한 번에 봅니다.', ja: 'スカイ入場は時間指定制です。 40分前の時間を予約すると、昼と夜を一度に表示できます。', zh: '进入天空是有时间限制的。如果您在日落前40分钟预订时段，您可以同时看到白天和黑夜。', en: 'Shibuya Sky is timed entry. Book a slot forty minutes before sunset and you get both versions.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '시부야 스카이', ja: '渋谷スカイ', zh: '涩谷天空', en: 'Shibuya Sky' }, q: '시부야 스카이', move: { ko: '도보 약 3분', ja: '徒歩約3分', zh: '步行约3分钟', en: 'Walk, about 3 min' },
        desc: { ko: '229미터 옥상. 스크램블 교차로가 아래로 내려다보이고, 날이 맑으면 후지산과 스카이라인이 함께 보입니다.', ja: '229メートル屋上。スクランブルの交差点を見下ろし、日が晴れると富士山とスカイラインが一緒に見えます。', zh: '229米屋顶。下面可以看到紧急交叉路口，天气晴朗时，可以看到富士山和天际线。', en: 'A 229-metre roof over the scramble crossing, with Fuji and the skyline on a clear day.', photo: 'th-night' } },
      { phase: 'afternoon', time: '16:00', name: { ko: '오다이바', ja: 'お台場', zh: '台场', en: 'Odaiba' }, q: '오다이바', move: { ko: 'JR+유리카모메 약 35분', ja: 'JR+ゆりかもめ約35分', zh: 'JR + 百合鸥号 约10分钟35分钟', en: 'JR + Yurikamome, about 35 min' },
        desc: { ko: '바다 위로 지나는 무인 전철. 창밖으로 레인보우 브리지가 통째로 지나갑니다.', ja: '海を通る無人電車。窓の外にレインボーブリッジが丸ごと通ります。', zh: '无人驾驶列车驶过大海。整个彩虹桥从窗外掠过。', en: 'The driverless train over the water — the Rainbow Bridge fills the window.' } },
      { phase: 'evening', time: '17:20', name: { ko: '레인보우 브리지', ja: 'レインボーブリッジ', zh: '彩虹桥', en: 'Rainbow Bridge' }, q: '레인보우 브리지', move: { ko: '유리카모메 약 12분', ja: 'ゆりかもめ約12分', zh: '百合海鸥约12分钟', en: 'Yurikamome, about 12 min' },
        desc: { ko: '보행 산책로(프로메나드)는 무료입니다. 바람이 세니 겉옷을 꼭 챙기세요.', ja: '歩行遊歩道（プロメナード）は無料です。風が強いので、アウターウェアをぜひご用意ください。', zh: '步行长廊（promenade）是免费的。风很大，一定要带外套。', en: 'The pedestrian promenade is free. It is windy up there — bring a layer.' } },
      { phase: 'evening', time: '18:40', name: { ko: '도쿄타워', ja: '東京タワー', zh: '东京塔', en: 'Tokyo Tower' }, q: '도쿄타워', move: { ko: '전철 약 35분', ja: '電車約35分', zh: '火车约。 35分钟', en: 'Train, about 35 min' },
        desc: { ko: '150미터 전망대에 올라가거나, 아래 공원에서 올려다보기. 밤 8시까지 불이 들어옵니다.', ja: '150メートルの展望台に登るか、下の公園から見下ろす。夜8時まで火が入ってきます。', zh: '登上150米高的观景台或从下面的公园向上眺望。灯一直亮到晚上八点。', en: 'Go up to the 150-metre deck, or stand in the park below and look up. The lights stay on until eight.', photo: 'th-night-p2' } },
      { phase: 'return', time: '20:00', name: { ko: '하마마쓰초역', ja: '浜松町駅', zh: '滨松町站', en: 'Hamamatsucho Station' }, q: '하마마쓰초역', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '타워에서 걸어서 역까지. 여기서 야마노테선으로 어디든 돌아갑니다.', ja: 'タワーから歩いて駅まで。ここで山手線にどこにも戻ります。', zh: '从塔步行到车站。从这里您可以在山手线的任何地方返回。', en: 'Walk from the tower to the station, and the Yamanote line takes you anywhere.' } }
    ]
  },
  conds: [
    { k: { ko: '예약', ja: '予約', zh: '预约', en: 'Booking' }, v: { ko: '시부야 스카이는 시간 지정 예약제. 해 질 무렵 시간대가 가장 빨리 팔립니다.', ja: '渋谷スカイは時間指定予約制。夕暮れ時のタイムゾーンが一番早く売れます。', zh: 'Shibuya Sky 需要在特定时间进行预订。日落时分，座位售完最快。', en: 'Shibuya Sky is timed-entry; the sunset slot sells out first.' } },
    { k: { ko: '날씨', ja: '天気', zh: '天气', en: 'Weather' }, v: { ko: '비가 오면 유리창에 물방울이 맺혀 전망이 흐려집니다. 맑은 날로 잡으세요.', ja: '雨が降ると、ガラス窓に水滴が付いてビューが曇ります。晴れた日にキャッチしてください。', zh: '下雨时，窗户上会形成水滴，遮挡视线。确保这是一个阳光明媚的日子。', en: 'Rain beads the glass. Pick a clear day.' } },
    { k: { ko: '복장', ja: '服装', zh: '服装', en: 'Clothing' }, v: { ko: '옥상과 다리 위는 바람이 셉니다. 겉옷과 편한 신발.', ja: '屋上と橋の上には風があります。上着と快適な靴。', zh: '屋顶和桥上风很大。外套和舒适的鞋子。', en: 'Rooftops and bridges are windy — a layer and comfortable shoes.' } }
  ],
  places: [
    { name: { ko: '시부야 스카이', ja: '渋谷スカイ', zh: '涩谷天空', en: 'Shibuya Sky' }, region: 'kanto', q: '시부야 스카이', note: { ko: '229미터 옥상, 스크램블 교차로가 아래.', ja: '229メートルの屋上、スクランブル交差点が下。', zh: '229m屋顶，下方为爬行路口。', en: 'A 229-metre roof above the scramble.' } },
    { name: { ko: '도쿄도청 전망실', ja: '東京都庁展望室', zh: '东京都厅展望室', en: 'Tokyo Metropolitan Government Building' }, region: 'kanto', q: '도쿄도청 전망실', note: { ko: '무료, 45층, 서쪽 빌딩숲.', ja: '無料、45階、西の建物の森。', zh: '免费，西楼森林45层。', en: 'Free, 45th floor, the western skyline.' } },
    { name: { ko: '도쿄타워', ja: '東京タワー', zh: '东京塔', en: 'Tokyo Tower' }, region: 'kanto', q: '도쿄타워', note: { ko: '빛의 탑. 아래에서 올려다보는 것도 좋습니다.', ja: '光の塔。下から見上げるのも良いです。', zh: '光之塔。从下面往上看也很舒服。', en: 'A tower of light, good from below too.' } },
    { name: { ko: '레인보우 브리지', ja: 'レインボーブリッジ', zh: '彩虹桥', en: 'Rainbow Bridge' }, region: 'kanto', q: '레인보우 브리지', note: { ko: '무료 보행 산책로에서 바다와 시내.', ja: '無料歩行トレイルで海とダウンタウン。', zh: '通往大海和溪流的免费步行道。', en: 'A free promenade over the bay.' } },
    { name: { ko: '롯폰기 힐스', ja: '六本木ヒルズ', zh: '六本木新城', en: 'Roppongi Hills' }, region: 'kanto', q: '롯폰기 힐스', note: { ko: '도쿄타워를 정면으로 보는 전망대.', ja: '東京タワーを正面から見る展望台。', zh: '眺望东京塔的展望台。', en: 'The deck that faces Tokyo Tower.' } },
    { name: { ko: '오다이바 해변', ja: 'お台場ビーチ', zh: '台场海滩', en: 'Odaiba beach' }, region: 'kanto', q: '오다이바', note: { ko: '모래사장에서 다리와 야경.', ja: '砂浜の橋と夜景。', zh: '沙滩上的桥梁和夜景。', en: 'Bridge and lights from the sand.' } },
    { name: { ko: '아베노 하루카스', ja: 'あべのハルカス', zh: '阿倍野遥', en: 'Abeno Harukas' }, region: 'kansai', q: '아베노 하루카스', note: { ko: '오사카 300미터 전망대.', ja: '大阪300メートル展望台。', zh: '大阪300米展望台。', en: 'Osaka’s 300-metre deck.' } },
    { name: { ko: '우메다 공중정원', ja: '梅田公衆庭園', zh: '梅田水上花园', en: 'Umeda Sky Building' }, region: 'kansai', q: '우메다 공중정원', note: { ko: '두 빌딩을 잇는 옥상 정원.', ja: '二つの建物を結ぶ屋上庭園。', zh: '连接两座建筑物的屋顶花园。', en: 'A rooftop garden bridging two towers.' } },
    { name: { ko: '고베 기타노 이진칸', ja: '神戸北野二神館', zh: '神户北野异人馆', en: 'Kitano, Kobe' }, region: 'kansai', q: '고베 기타노', note: { ko: '언덕 위 저택에서 내려다보는 항구의 불빛.', ja: '丘の上の邸宅を見下ろす港の光。', zh: '从山上的宅邸看到港口的灯火。', en: 'Harbour lights from a hill of old houses.' } },
    { name: { ko: '모이와야마', ja: 'もいわ山', zh: '藻岩山', en: 'Moiwa' }, region: 'hokkaido', q: '모이와야마 전망대', note: { ko: '삿포로의 바둑판 불빛.', ja: '札幌の市松模様のライト。', zh: '札幌的棋盘灯。', en: 'The grid of Sapporo, lit.' } },
    { name: { ko: '후쿠오카타워', ja: '福岡タワー', zh: '福冈塔', en: 'Fukuoka Tower' }, region: 'kyushu', q: '후쿠오카타워', note: { ko: '하카타만과 시내를 함께.', ja: '博多湾と市内を一緒に。', zh: '博多湾和城市连在一起。', en: 'The bay and the city at once.' } },
    { name: { ko: '나가사키 이나사산', ja: '長崎稲佐山', zh: '长崎稻佐山', en: 'Inasa, Nagasaki' }, region: 'kyushu', q: '이나사산 전망대', note: { ko: '일본 3대 야경으로 꼽히는 항구 도시.', ja: '日本三大夜景に数えられる港町。', zh: '被誉为日本三大夜景之一的港口城市。', en: 'One of Japan’s three great night views.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '☕', dish: { ko: '토스트 · 커피', ja: 'トースト・コーヒー', zh: '吐司·咖啡', en: 'Toast · coffee' }, note: { ko: '늦게 시작하는 날이니 가볍게.', ja: '遅く始まる日だから軽く。', zh: '今天开始的时间比较晚，所以放轻松。', en: 'A light start on a late day.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍔', dish: { ko: '시부야 골목의 정식 · 버거', ja: '渋谷路地の定食・バーガー', zh: '涩谷巷的美食和汉堡', en: 'A set lunch or burger in Shibuya' }, note: { ko: '전망대 앞은 줄이 깁니다. 한 블록 뒤로.', ja: '展望台の前は細い。 1ブロック戻る。', zh: '展望台前的队伍很长。退一步。', en: 'Queues at the tower — go a block back.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍰', dish: { ko: '디저트 · 아이스크림', ja: 'デザート・アイスクリーム', zh: '甜点·冰淇淋', en: 'Dessert · ice cream' }, note: { ko: '오다이바 쇼핑몰 안에서.', ja: 'お台場ショッピングモールの中で。', zh: '台场购物中心内。', en: 'Inside an Odaiba mall.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍜', dish: { ko: '라멘 · 이자카야', ja: 'ラーメン・居酒屋', zh: '拉面·居酒屋', en: 'Ramen · izakaya' }, note: { ko: '하마마쓰초 골목에서 마무리.', ja: '浜松町路地で仕上げ。', zh: '在滨松町胡同结束。', en: 'Finish in a Hamamatsucho lane.' } }
  ],
  photos: [
    { file: 'th-night', cap: { ko: '시부야 스카이에서 본 도쿄', ja: '渋谷スカイから見た東京', zh: '从涩谷天空看东京', en: 'Tokyo from Shibuya Sky' } },
    { file: 'th-night-p2', cap: { ko: '도쿄타워의 밤', ja: '東京タワーの夜', zh: '东京塔在晚上', en: 'Tokyo Tower at night' } }
  ],
  tip: { ko: '전망대는 날씨로 닫히기도 합니다. 예약 전에 당일 운행 안내를 확인하고, 취소 규정을 읽어 두세요.', ja: '展望台は天候で閉鎖されます。予約前に当日の運行案内を確認し、キャンセル規定をお読みください。', zh: '展望台可能因天气原因关闭。预订前请确认当天的运营信息并阅读取消政策。', en: 'Observatories close for weather. Check the day’s notice and the cancellation terms before booking.' }
},

/* ------------------------------------------------------------ 04 애니·서브컬처 */
{
  id: 'anime', emoji: '🎮', tint: '#C9B6E4',
  name: { ko: '애니메이션 · 서브컬처 성지', ja: 'アニメ・サブカル聖地', zh: '动漫与亚文化圣地', en: 'Anime & subculture districts' },
  sub: { ko: '아키하바라에서 나카노까지, 굿즈의 하루', ja: '秋葉原から中野まで、グッズの日', zh: '从秋叶原到中野，一天的货', en: 'Akihabara to Nakano, a day of goods' },
  tag: { ko: '아키하바라 · 이케부쿠로 · 나카노', ja: '秋葉原・池袋・中野', zh: '秋叶原·池袋·中野', en: 'Akihabara, Ikebukuro, Nakano' },
  intro: {
    ko: '도쿄의 서브컬처는 한 동네에 모여 있지 않습니다. 아키하바라의 전자·피규어 거리, 이케부쿠로의 캐릭터 숍, 나카노 브로드웨이의 중고 골목이 각각 다른 결을 냅니다. 오타쿠의 하루는 이 세 곳을 잇는 JR 한 줄이면 됩니다.', ja: '東京のサブカルチャーはある近所に集まっていません。秋葉原の電子・フィギュア街、池袋のキャラクターショップ、中野ブロードウェイの中古路地がそれぞれ違う決まりをします。オタクの一日は、この3つの場所をつなぐJR一行であれば良いです。', zh: '东京的亚文化并不集中在一个街区。秋叶原的电子手办一条街、池袋的手办店、中野百老汇的二手胡同各有不同的结果。御宅族的一天距离这三个地方只有一条JR线。',
    en: 'Tokyo subculture is not in one place. Akihabara has the electronics and figures, Ikebukuro the character shops, Nakano Broadway the second-hand lanes. One JR line links all three.'
  },
  seasons: [{ ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
  transport: { ko: 'JR + 도보', ja: 'JR+徒歩', zh: 'JR+步行', en: 'JR + walking' },
  duration: { ko: '약 10시간', ja: '約10時間', zh: '约10小时', en: 'About 10 hours' },
  hub: {
    ko: '아키하바라역', ja: '秋葉原駅', zh: '秋叶原站', en: 'Akihabara Station', q: '아키하바라역',
    note: {
      ko: '전자 상가 출구와 애니메이션 숍 출구가 따로 있습니다. 짐은 역 코인로커에 맡기세요.', ja: '電子商店街の出口とアニメショップの出口が別々にあります。荷物は駅コインロッカーにお任せください。', zh: '电器店和动漫店有单独的出口。将行李寄存在车站的投币式储物柜中。',
      en: 'The electronics exits and the anime exits are different doors. Lockers are inside the station.'
    }
  },
  course: {
    title: { ko: '아키하바라에서 나카노 브로드웨이까지', ja: '秋葉原から中野ブロードウェイまで', zh: '从秋叶原到中野百老汇', en: 'Akihabara to Nakano Broadway' },
    meta: { ko: '7곳 · 약 10시간 · JR 3회', ja: '7か所・約10時間・JR 3回', zh: '7处、约10小时、JR 3次', en: '7 stops · about 10 hours · 3 JR rides' },
    steps: [
      { phase: 'start', time: '10:00', name: { ko: '아키하바라역', ja: '秋葉原駅', zh: '秋叶原站', en: 'Akihabara Station' }, q: '아키하바라역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '전기 거리 출구로 나오면 라디오 회관과 옛 상점이 정면입니다. 상점은 10시에 문을 엽니다.', ja: '電気通り出口から出ると、ラジオ会館と旧店が正面です。店は10時にドアを開けます。', zh: '从电器街出口出来，广播厅和老店就在前面。商店十点开门。', en: 'Take the Electric Town exit: the Radio Kaikan and old shops are straight ahead. They open at ten.' } },
      { phase: 'morning', time: '10:20', name: { ko: '아키하바라 전자 거리', ja: '秋葉原電子通り', zh: '秋叶原电子街', en: 'Akihabara Electric Town' }, q: '아키하바라', move: { ko: '도보', ja: '歩く', zh: '步行', en: 'On foot' },
        desc: { ko: '부품 가게, 중고 카메라, 피규어 숍이 층층이 쌓여 있습니다. 중고 게임숍은 오전이 한산합니다.', ja: 'パーツショップ、中古カメラ、フィギュアショップが階層がたまっています。中古ゲームショップは午前が寒山です。', zh: '这里有成堆的零件店、二手相机和模型店。早上的二手游戏店很安静。', en: 'Parts shops, used cameras and figure stores stacked floor by floor. Mornings are quiet in the used-game shops.', photo: 'th-anime' } },
      { phase: 'lunch', time: '12:20', name: { ko: '이케부쿠로', ja: '池袋', zh: '池袋', en: 'Ikebukuro' }, q: '이케부쿠로', move: { ko: 'JR 약 20분', ja: 'JR約20分', zh: 'JR 约20分钟', en: 'JR, about 20 min' },
        desc: { ko: '오토메 로드와 캐릭터 숍가. 점심은 지하 식당가에서 라멘 한 그릇.', ja: 'おとめロードとキャラクターショップが。ランチは地下レストランでラーメンしたボウル。', zh: '乙女路和角色商店街。午餐时，我在地下餐厅吃了一碗拉面。', en: 'Otome Road and the character shops. Lunch is a bowl downstairs.' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '선샤인 60', ja: 'サンシャイン60', zh: '阳光60', en: 'Sunshine 60' }, q: '선샤인 60', move: { ko: '도보 약 12분', ja: '徒歩約12分', zh: '步行约12分钟', en: 'Walk, about 12 min' },
        desc: { ko: '빌딩 안에 수족관과 전망대, 캐릭터 굿즈 숍이 함께 있습니다. 비 오는 날에도 하루가 됩니다.', ja: 'ビルの中には水族館や展望台、キャラクターグッズショップが並んでいます。雨の日にも一日になります。', zh: '馆内设有水族馆、展望台、角色商品店等。即使是下雨天，也变成了白天。', en: 'An aquarium, an observatory and character shops in one tower — a whole rainy day if you need one.' } },
      { phase: 'afternoon', time: '16:00', name: { ko: '나카노', ja: '中野', zh: '中野', en: 'Nakano' }, q: '나카노', move: { ko: 'JR 약 15분', ja: 'JR約15分', zh: 'JR 约15分钟', en: 'JR, about 15 min' },
        desc: { ko: '나카노 브로드웨이 2~4층은 중고 만화·피규어·장난감의 미로입니다. 가격표가 붙은 것만 골라도 충분해요.', ja: '中野ブロードウェイ2～4階は中古漫画・フィギュア・おもちゃの迷路です。価格表がついたものだけ選んでも十分です。', zh: '中野百老汇的2至4楼是二手漫画、人物和玩具的迷宫。只要挑选有价格标签的就足够了。', en: 'Floors two to four of Nakano Broadway are a maze of used manga, figures and toys. Stick to the labelled prices.', photo: 'th-anime-p2' } },
      { phase: 'evening', time: '18:00', name: { ko: '신주쿠', ja: '新宿', zh: '新宿', en: 'Shinjuku' }, q: '신주쿠', move: { ko: 'JR 약 5분', ja: 'JR約5分', zh: 'JR 约5分钟', en: 'JR, about 5 min' },
        desc: { ko: '저녁은 신주쿠 골목에서. 가라오케 한 시간으로 하루를 닫는 것도 방법입니다.', ja: '夕方は新宿路地で。カラオケ一時間で一日を閉めるのも方法です。', zh: '在新宿的小巷里吃晚饭。另一种方式是用一个小时的卡拉 OK 来结束一天。', en: 'Dinner in a Shinjuku lane, and an hour of karaoke closes the day well.' } },
      { phase: 'return', time: '20:30', name: { ko: '신주쿠역', ja: '新宿駅', zh: '新宿站', en: 'Shinjuku Station' }, q: '신주쿠역', move: { ko: '도보', ja: '歩く', zh: '步行', en: 'On foot' },
        desc: { ko: '신주쿠역은 도쿄 어디로든 이어집니다. 사 온 굿즈는 짐에 넣고 마무리.', ja: '新宿駅は東京のどこにでも繋がります。買ってきたグッズは荷物に入れて仕上げ。', zh: '新宿站通往东京的任何地方。将购买的商品放入行李箱即可完成。', en: 'Shinjuku reaches the whole city. Pack the goods away and finish.' } }
    ]
  },
  conds: [
    { k: { ko: '예산', ja: '予算', zh: '预算', en: 'Budget' }, v: { ko: '교통·식사 5,000엔 + 굿즈는 마음대로. 중고는 카드 가능, 개인 상점은 현금.', ja: '交通・食事5,000円＋グッズは勝手に。中古はカード可能、個人ショップは現金。', zh: '交通和餐食5000日元+无限量商品。购买二手商品可以刷卡，私人商店也可以使用现金。', en: '¥5,000 for transport and food, plus whatever the goods cost. Chains take cards; small shops may not.' } },
    { k: { ko: '쇼핑', ja: 'ショッピング', zh: '购物', en: 'Shopping' }, v: { ko: '면세 카운터는 여권이 필요합니다. 여권을 들고 다니세요.', ja: '免税カウンターにはパスポートが必要です。パスポートを運んでください。', zh: '退税柜台需要护照。随身携带护照。', en: 'Tax-free counters need your passport — carry it.' } },
    { k: { ko: '사진', ja: '写真', zh: '照片', en: 'Photos' }, v: { ko: '가게 안 진열은 촬영 금지가 많습니다. 표시를 먼저 보세요.', ja: '店内の陳列は撮影禁止が多いです。最初にマークを見てください。', zh: '很多情况下，店内禁止拍照。先看标志。', en: 'Many shops forbid photographing displays. Look for the sign first.' } }
  ],
  places: [
    { name: { ko: '아키하바라', ja: '秋葉原', zh: '秋叶原', en: 'Akihabara' }, region: 'kanto', q: '아키하바라', note: { ko: '전자·피규어·중고 게임의 중심.', ja: '電子・フィギュア・中古ゲームの中心。', zh: '电子产品、模型和二手游戏的中心。', en: 'The centre of electronics, figures and used games.' } },
    { name: { ko: '이케부쿠로', ja: '池袋', zh: '池袋', en: 'Ikebukuro' }, region: 'kanto', q: '이케부쿠로', note: { ko: '캐릭터 숍과 오토메 로드.', ja: 'キャラクターショップとオートメロード。', zh: '角色商店和乙女路。', en: 'Character shops and Otome Road.' } },
    { name: { ko: '나카노 브로드웨이', ja: '中野ブロードウェイ', zh: '中野百老汇', en: 'Nakano Broadway' }, region: 'kanto', q: '나카노 브로드웨이', note: { ko: '중고 만화·피규어의 미로.', ja: '中古漫画・フィギュアの迷路。', zh: '二手漫画和人物的迷宫。', en: 'A maze of used manga and figures.' } },
    { name: { ko: '지유가오카', ja: '自由が丘', zh: '自由之丘', en: 'Jiyugaoka' }, region: 'kanto', q: '지유가오카', note: { ko: '소품과 카페, 한적한 골목.', ja: '小物やカフェ、静かな路地。', zh: '道具、咖啡馆和安静的小巷。', en: 'Small goods, cafés and quiet lanes.' } },
    { name: { ko: '오다이바 건담', ja: 'お台場ガンダム', zh: '台场高达', en: 'Odaiba Gundam' }, region: 'kanto', q: '오다이바 유니콘 건담', note: { ko: '실물 크기 건담 조형물.', ja: '実物大ガンダム造形物。', zh: '真人大小的高达雕塑。', en: 'A life-size Gundam statue.' } },
    { name: { ko: '덴덴타운', ja: 'デンデンタウン', zh: '登登镇', en: 'Den Den Town' }, region: 'kansai', q: '덴덴타운', note: { ko: '오사카의 전자·애니 거리.', ja: '大阪の電子・アニメ通り。', zh: '大阪的电子动漫一条街。', en: 'Osaka’s electronics and anime street.' } },
    { name: { ko: '교토 국제만화박물관', ja: '京都国際漫画博物館', zh: '京都国际漫画博物馆', en: 'Kyoto International Manga Museum' }, region: 'kansai', q: '교토 국제만화박물관', note: { ko: '벽 전체가 만화책인 도서관.', ja: '壁全体が漫画本の図書館。', zh: '整个墙壁都贴满了漫画书的图书馆。', en: 'A library with manga covering the walls.' } },
    { name: { ko: '나카메구로', ja: '中目黒', zh: '中目黑', en: 'Nakameguro' }, region: 'kanto', q: '나카메구로', note: { ko: '강변 카페와 잡화, 사진 좋은 골목.', ja: '川沿いのカフェや雑貨、写真の良い路地。', zh: '河边的咖啡馆、杂货、拍照的好巷子。', en: 'Canal-side cafés and photo lanes.' } },
    { name: { ko: '하라주쿠', ja: '原宿', zh: '原宿', en: 'Harajuku' }, region: 'kanto', q: '하라주쿠', note: { ko: '패션과 소품, 사람 구경.', ja: 'ファッションと小道具、人口径。', zh: '时尚、道具和人们的观看。', en: 'Fashion, small goods and people-watching.' } },
    { name: { ko: '아메무라', ja: 'あめむら', zh: '雨村', en: 'Amemura' }, region: 'kansai', q: '아메무라', note: { ko: '오사카의 빈티지숍과 스케이트 문화.', ja: '大阪のヴィンテージショップとスケート文化。', zh: '大阪的古董店和滑板文化。', en: 'Osaka’s vintage shops and skate culture.' } },
    { name: { ko: '오타루', ja: '小樽', zh: '小樽', en: 'Otaru' }, region: 'hokkaido', q: '오타루', note: { ko: '유리 공방과 오르골당.', ja: 'ガラス工房とオルゴール党。', zh: '玻璃工坊和八音盒厅。', en: 'Glass workshops and a music-box hall.' } },
    { name: { ko: '만다라케', ja: 'マンダラケ', zh: '曼达拉克', en: 'Mandarake' }, region: 'kanto', q: '만다라케', note: { ko: '중고 만화·동인지의 본산.', ja: '中古漫画・同人誌の本産。', zh: '二手漫画和同人志之家。', en: 'The home of used manga and doujinshi.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍞', dish: { ko: '토스트 · 커피', ja: 'トースト・コーヒー', zh: '吐司·咖啡', en: 'Toast · coffee' }, note: { ko: '아키하바라 골목의 옛 찻집에서.', ja: '秋葉原の路地の古い茶屋で。', zh: '秋叶原小巷里的一家老茶馆。', en: 'In an old coffee house off the main street.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍜', dish: { ko: '라멘 · 규동', ja: 'ラーメン・牛洞', zh: '拉面·牛丼', en: 'Ramen · gyudon' }, note: { ko: '이케부쿠로 지하 식당가.', ja: '池袋地下食堂街。', zh: '池袋的地下餐饮区。', en: 'The basement floors at Ikebukuro.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍡', dish: { ko: '크레페 · 타이야키', ja: 'クレープ・大焼き', zh: '薄饼·鲷鱼烧', en: 'Crepe · taiyaki' }, note: { ko: '걷다가 하나씩.', ja: '歩いて一つずつ。', zh: '一边走一边一一进行。', en: 'One at a time while walking.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍢', dish: { ko: '이자카야 · 야키토리', ja: '居酒屋・焼き鳥', zh: '居酒屋·烤鸡肉串', en: 'Izakaya · yakitori' }, note: { ko: '신주쿠 골목에서.', ja: '新宿路地で。', zh: '新宿的一条小巷里。', en: 'In a Shinjuku lane.' } }
  ],
  photos: [
    { file: 'th-anime', cap: { ko: '아키하바라의 전자 거리', ja: '秋葉原の電子通り', zh: '秋叶原电子街', en: 'Electric Town, Akihabara' } },
    { file: 'th-anime-p2', cap: { ko: '나카노 브로드웨이의 숍', ja: '中野ブロードウェイのショップ', zh: '中野百老汇的商店', en: 'A shop inside Nakano Broadway' } }
  ],
  tip: { ko: '중고 숍은 보통 11시에 열고 20시에 닫습니다. 큰 숍은 면세 카운터가 따로 있어요.', ja: '中古ショップは通常11時にオープンし、20時に閉まります。大きなショップは免税カウンターが別にあります。', zh: '二手店通常11:00开门，20:00关门。大型商店有单独的免税柜台。', en: 'Used shops generally open at eleven and shut at eight; bigger ones have a separate tax-free counter.' }
},

/* ------------------------------------------------------------ 05 고도(古都) */
{
  id: 'heritage', emoji: '⛩️', tint: '#D9B98C',
  name: { ko: '교토 · 나라 고도', ja: '京都・奈良の古都', zh: '京都·奈良古都', en: 'The old capitals: Kyoto & Nara' },
  sub: { ko: '천 년의 절과 골목을 걷는 하루', ja: '千年の寺院と路地を歩く日', zh: '一日走遍千年古刹和小巷', en: 'A day of temples and lanes a thousand years old' },
  tag: { ko: '신사 · 절 · 돌계단 · 사슴', ja: '神社・寺・石階段・鹿', zh: '神社、寺庙、石阶、鹿', en: 'Shrines, temples, stone steps, deer' },
  intro: {
    ko: '교토와 나라는 40분 거리라 하루에 함께 볼 수 있습니다. 아침에 후시미 이나리를 오르고, 낮에는 나라 공원의 사슴과 도다이지를 보고, 저녁에 다시 교토로 돌아와 기온 골목을 걷는 코스입니다. 걷는 시간이 길어 편한 신발이 중요해요.', ja: '京都と国は40分で、一日に一緒に見ることができます。朝に伏見稲荷を登り、日中は奈良公園の鹿と東大寺を見て、夕方にまた京都に戻って祇園路地を歩くコースです。歩く時間が長く、快適な靴が重要です。', zh: '京都和奈良相距40分钟，因此您可以在一天内同时游览它们。此行程包括早上爬伏见稻荷大社，白天在奈良公园看鹿和东大寺，晚上返回京都漫步祗园巷。由于您将步行很长时间，因此舒适的鞋子很重要。',
    en: 'Kyoto and Nara are forty minutes apart, so they fit into one day: climb Fushimi Inari in the morning, see the deer and Todaji in Nara at midday, and come back to Kyoto for the Gion lanes at dusk. You will walk a lot — wear your best shoes.'
  },
  seasons: [{ ko: '봄 벚꽃', ja: '春の桜', zh: '春天的樱花', en: 'Cherry blossoms' }, { ko: '가을 단풍', ja: '秋の紅葉', zh: '秋天的树叶', en: 'Autumn leaves' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
  transport: { ko: 'JR + 버스 + 도보', ja: 'JR+バス+徒歩', zh: 'JR + 巴士 + 步行', en: 'JR + bus + walking' },
  duration: { ko: '약 12시간', ja: '約12時間', zh: '约12小时', en: 'About 12 hours' },
  hub: {
    ko: '교토역', ja: '京都駅', zh: '京都站', en: 'Kyoto Station', q: '교토역',
    note: {
      ko: 'JR 나라선으로 나라까지 45분. 짐은 교토역 코인로커에 맡기고 두 도시만 오가세요.', ja: 'JR奈良線で奈良まで45分。ジムは京都駅コインロッカーに任せて、二つの都市だけ行きましょう。', zh: '乘坐 JR 奈良线45分钟即可到达奈良。将行李寄存在京都站的投币式储物柜中，然后在两个城市之间旅行。',
      en: 'The JR Nara line reaches Nara in forty-five minutes. Leave the bag at Kyoto Station and move between the two cities.'
    }
  },
  course: {
    title: { ko: '후시미 이나리 — 나라 — 기온', ja: '伏見稲荷 — 奈良 — 祇園', zh: '伏见稻荷 — 奈良 — 只园', en: 'Fushimi Inari — Nara — Gion' },
    meta: { ko: '7곳 · 약 12시간 · 도보 12km', ja: '7ヶ所・約12時間・徒歩12km', zh: '7个地点，约12小时，步行12公里', en: '7 stops · about 12 hours · 12 km on foot' },
    steps: [
      { phase: 'start', time: '08:00', name: { ko: '교토역', ja: '京都駅', zh: '京都站', en: 'Kyoto Station' }, q: '교토역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '나라선으로 후시미이나리까지 5분. 아침 8시의 도리이는 거의 비어 있습니다.', ja: '奈良線で伏見稲荷まで5分。朝8時の鳥居はほぼ空です。', zh: '乘坐奈良线5分钟即可到达伏见稻荷大社。早上8点的鸟居门几乎空无一人。', en: 'Two stops on the Nara line and five minutes to Fushimi-Inari. At eight the gates are nearly empty.' } },
      { phase: 'morning', time: '08:20', name: { ko: '후시미 이나리 대사', ja: '伏見稲荷大使', zh: '伏见稻荷大使', en: 'Fushimi Inari Taisha' }, q: '후시미 이나리 대사', move: { ko: 'JR 약 5분', ja: 'JR約5分', zh: 'JR 约5分钟', en: 'JR, about 5 min' },
        desc: { ko: '센본도리이를 지나 요츠츠지까지 30분. 여우 석상과 작은 돌탑이 길을 따라 늘어섭니다.', ja: '千本通りを通って四ツ津まで30分。キツネのガーゴイルと小さな石の塔が道に沿って伸びます。', zh: '经过千本鸟居约30分钟到达四辻寺。道路两旁有狐狸雕像和小石塔。', en: 'Through the thousand gates to Yotsutsuji in thirty minutes, past fox statues and little stone towers.', photo: 'th-heritage' } },
      { phase: 'morning', time: '10:20', name: { ko: '나라 공원', ja: '奈良公園', zh: '奈良公园', en: 'Nara Park' }, q: '나라 공원', move: { ko: 'JR 약 50분', ja: 'JR約50分', zh: 'JR 约50分钟', en: 'JR, about 50 min' },
        desc: { ko: '역에서 걸어 15분이면 사슴이 있는 공원. 사슴전병을 들고 있으면 몰려옵니다.', ja: '駅から徒歩15分で鹿のある公園。鹿戦病を持っていると集まってきます。', zh: '从车站步行15分钟即可到达有鹿的公园。如果你拿着鹿饼，它们就会涌向你。', en: 'Fifteen minutes from the station the deer are everywhere. Hold a biscuit and they will find you.', photo: 'th-heritage-p2' } },
      { phase: 'lunch', time: '12:00', name: { ko: '도다이지', ja: '東大寺', zh: '东大寺', en: 'Todaji' }, q: '도다이지', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
        desc: { ko: '대불전의 목조 건물은 세계에서 가장 큰 축에 듭니다. 점심은 나라마치 골목에서.', ja: '大仏殿の木造建物は世界最大の軸に立っています。ランチは奈良町路地で。', zh: '大佛殿的木结构建筑是世界上最大的建筑之一。午餐是在奈良町胡同。', en: 'The Great Buddha hall is among the largest wooden buildings anywhere. Lunch in the Naramachi lanes.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '가스가타이샤', ja: 'ガスガタイシャ', zh: '春日大社', en: 'Kasuga Taisha' }, q: '가스가타이샤', move: { ko: '버스 약 10분', ja: 'バス約10分', zh: '巴士约10分钟', en: 'Bus, about 10 min' },
        desc: { ko: '숲길을 따라 이어지는 붉은 등롱. 3,000개 등불이 걸린 참배길이 인상적입니다.', ja: '森の道に沿って続く赤い灯籠。 3,000個の灯りがかかった参道が印象的です。', zh: '林间小道上挂满了红灯笼。拥有3,000个灯笼的神社参道令人印象深刻。', en: 'A forest path of vermilion lanterns — three thousand of them along the approach.' } },
      { phase: 'evening', time: '16:40', name: { ko: '기온 · 하나미코지', ja: '祇園・花見こじ', zh: '只园·花见小路', en: 'Gion & Hanamikoji' }, q: '기온', move: { ko: 'JR 약 50분', ja: 'JR約50分', zh: 'JR 约50分钟', en: 'JR, about 50 min' },
        desc: { ko: '교토로 돌아와 찻집 골목을 걷습니다. 해 질 무렵 목조 집에 불이 하나둘 들어옵니다.', ja: '京都に戻り、茶屋路地を歩きます。夕暮れ時に木造家に火が1つ2つ入ってきます。', zh: '返回京都，漫步茶屋胡同。夕阳西下，一栋栋木屋里的灯光亮了起来。', en: 'Back in Kyoto, walk the tea-house lanes as the wooden fronts light up one by one.' } },
      { phase: 'evening', time: '18:30', name: { ko: '폰토초 저녁', ja: 'ポント秒夜', zh: '先斗町晚上', en: 'Dinner on Pontocho' }, q: '폰토초', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
        desc: { ko: '가모가와를 낀 좁은 골목에서 오반자이와 사케. 예약 없이 가면 18시 이전이 안전합니다.', ja: '鴨川を挟んだ狭い路地でおばんざいと酒。予約なしで行くと18時以前が安全です。', zh: '鸭川沿岸的狭窄小巷里的小饭菜和清酒。如果没有预约去的话，18:00之前去是安全的。', en: 'Obanzai and sake in a narrow lane on the Kamo river. Without a booking, go before six.' } },
      { phase: 'return', time: '20:00', name: { ko: '교토역', ja: '京都駅', zh: '京都站', en: 'Kyoto Station' }, q: '교토역', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
        desc: { ko: '야사카 신사 앞에서 지하철로 한 번에. 교토의 막차는 이릅니다.', ja: '八坂神社の前から地下鉄で一度に。京都の終電は早いです。', zh: '从八坂神社前乘坐地铁仅需一程。京都的末班车很早。', en: 'The subway from Yasaka Shrine is direct. Kyoto’s last trains are early.' } }
    ]
  },
  conds: [
    { k: { ko: '걷기', ja: '歩く', zh: '步行', en: 'Walking' }, v: { ko: '하루 12킬로미터. 계단과 돌길이 많아 편한 신발이 필수입니다.', ja: '1日12キロメートル。階段や石の道が多く、快適な靴が必須です。', zh: '每天12公里。由于有很多楼梯和石路，舒适的鞋子是必不可少的。', en: 'Twelve kilometres a day, with stairs and stone lanes — good shoes are not optional.' } },
    { k: { ko: '예절', ja: '礼儀', zh: '礼仪', en: 'Etiquette' }, v: { ko: '기온은 주민이 사는 곳입니다. 골목 한가운데로 걷고, 사람을 향해 사진을 찍지 마세요.', ja: '気温は住民が住む場所です。路地の真ん中に歩いて、人に向かって写真を撮らないでください。', zh: '祗园是居民居住的地方。走在巷子中间，不要对着人拍照。', en: 'Gion is a residential district: walk in the middle of the lane and never photograph people.' } },
    { k: { ko: '입장', ja: '入場', zh: '入口', en: 'Entry' }, v: { ko: '도다이지 대불전은 17시 30분 마감. 가스가타이샤는 17시에 닫습니다.', ja: '東大寺大仏殿は17時30分締め切り。ガスガタイシャは17時に閉まります。', zh: '东大寺大佛殿闭馆时间为17:30。春日大社于17:00关门。', en: 'Todaji’s Great Buddha hall closes at 5:30; Kasuga Taisha at five.' } }
  ],
  places: [
    { name: { ko: '후시미 이나리', ja: '伏見稲荷', zh: '伏见稻荷', en: 'Fushimi Inari' }, region: 'kansai', q: '후시미 이나리', note: { ko: '만 개의 도리이. 아침 8시가 비어 있습니다.', ja: '万本鳥居。朝8時が空です。', zh: '万鸟居。早上8点，空荡荡的。', en: 'Ten thousand gates, empty at eight in the morning.' } },
    { name: { ko: '도다이지', ja: '東大寺', zh: '东大寺', en: 'Todaji' }, region: 'kansai', q: '도다이지', note: { ko: '대불과 가장 큰 목조 건물.', ja: '大仏と最大の木造建物。', zh: '大佛和最大的木结构建筑。', en: 'The Great Buddha and a vast wooden hall.' } },
    { name: { ko: '가스가타이샤', ja: 'ガスガタイシャ', zh: '春日大社', en: 'Kasuga Taisha' }, region: 'kansai', q: '가스가타이샤', note: { ko: '3,000개의 등롱과 숲길.', ja: '3,000個の灯籠と森林道。', zh: '3000个灯笼和林间小路。', en: 'Three thousand lanterns along a forest path.' } },
    { name: { ko: '기요미즈데라', ja: '清水寺', zh: '清水寺', en: 'Kiyomizudera' }, region: 'kansai', q: '기요미즈데라', note: { ko: '절벽 위 무대에서 시내 전망.', ja: '崖の上の舞台からダウンタ​​ウンの眺め。', zh: '从悬崖上的舞台可​​以看到城市的景色。', en: 'The cliff stage over the city.' } },
    { name: { ko: '니시키 시장', ja: '錦市場', zh: '锦市场', en: 'Nishiki Market' }, region: 'kansai', q: '니시키 시장', note: { ko: '교토의 부엌, 400미터 실내 시장.', ja: '京都の台所、400メートル屋内市場。', zh: '京都的厨房，400米的室内市场。', en: 'Kyoto’s kitchen: 400 covered metres.' } },
    { name: { ko: '산넨자카', ja: '三年坂', zh: '三年坂', en: 'Sannenzaka' }, region: 'kansai', q: '산넨자카', note: { ko: '돌계단 골목과 찻집.', ja: '石階段の路地と茶屋。', zh: '石阶巷和茶馆。', en: 'Stone steps and tea houses.' } },
    { name: { ko: '아라시야마', ja: '嵐山', zh: '岚山', en: 'Arashiyama' }, region: 'kansai', q: '아라시야마', note: { ko: '대나무숲과 도게쓰교.', ja: '竹林と戸月橋。', zh: '竹林和渡月桥。', en: 'The bamboo grove and Togetsukyo bridge.' } },
    { name: { ko: '나라마치', ja: '奈良町', zh: '奈良町', en: 'Naramachi' }, region: 'kansai', q: '나라마치', note: { ko: '옛 상가 주택이 남은 골목.', ja: '旧商店街の住宅が残った路地。', zh: '一条小巷，保留着古老的商品房。', en: 'Lanes of old merchant houses.' } },
    { name: { ko: '우지', ja: '宇治', zh: '乌兹', en: 'Uji' }, region: 'kansai', q: '우지', note: { ko: '말차의 고장. 강변 찻집과 뵤도인.', ja: '抹茶の故障。川沿いの喫茶店とパドイン。', zh: '抹茶的分解。河边茶馆和平等院。', en: 'The home of matcha, with riverside tea houses.' } },
    { name: { ko: '후시미 술골목', ja: '伏見酒路', zh: '伏见酒巷', en: 'Fushimi sake district' }, region: 'kansai', q: '후시미주조', note: { ko: '운하를 낀 양조장 거리.', ja: '運河のある醸造所の通り。', zh: '运河旁边的啤酒厂街。', en: 'Brewery lanes along a canal.' } },
    { name: { ko: '히가시야마', ja: '東山', zh: '东山', en: 'Higashiyama' }, region: 'kansai', q: '히가시야마', note: { ko: '절과 골목이 겹겹이 이어지는 언덕.', ja: '寺と路地が重なり合う丘。', zh: '一座小山，两旁都是寺庙和小巷。', en: 'A hillside of temples stacked one behind another.' } },
    { name: { ko: '도후쿠지', ja: '東福寺', zh: '东福寺', en: 'Tofukuji' }, region: 'kansai', q: '도후쿠지', note: { ko: '계곡을 내려다보는 츠텐교.', ja: '渓谷を見下ろす通天橋。', zh: '通天桥俯瞰山谷。', en: 'The Tsutenkyo bridge over a gorge.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '이나리즈시', ja: '稲荷市', zh: '稻荷寿司', en: 'Inari sushi' }, note: { ko: '여우 신사 앞의 유부초밥.', ja: 'キツネ神社前の人妻寿司。', zh: '狐狸神社前的豆腐寿司。', en: 'Fried-tofu sushi by the fox shrine.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍜', dish: { ko: '나라 소바 · 가키노하즈시', ja: '奈良そば・垣の葉市', zh: '奈良荞麦面·柿叶寿司', en: 'Nara soba · persimmon-leaf sushi' }, note: { ko: '나라마치 골목에서.', ja: '奈良町の路地で。', zh: '奈良町胡同内。', en: 'In the Naramachi lanes.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍡', dish: { ko: '사슴전병 · 말차 디저트', ja: '鹿前病・抹茶デザート', zh: '鹿饼·抹茶甜品', en: 'Deer biscuits · matcha sweets' }, note: { ko: '사슴에게 하나, 나에게 하나.', ja: '鹿に一つ、私に一つ。', zh: '一张给鹿，一张给我。', en: 'One for the deer, one for you.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍶', dish: { ko: '오반자이 · 사케', ja: 'おばんざい・酒', zh: '尾万菜·清酒', en: 'Obanzai · sake' }, note: { ko: '폰토초의 작은 가게에서.', ja: 'ポントチョの小さなお店で。', zh: '先斗町的一家小商店里。', en: 'At a small Pontocho counter.' } }
  ],
  photos: [
    { file: 'th-heritage', cap: { ko: '후시미 이나리의 도리이', ja: '伏見稲荷の鳥居', zh: '伏见稻荷的鸟居', en: 'The gates at Fushimi Inari' } },
    { file: 'th-heritage-p2', cap: { ko: '나라 공원의 사슴전병 가게', ja: '奈良公園の鹿せんべい売り場', zh: '奈良公园的鹿饼摊', en: 'A deer-cracker stall in Nara Park' } }
  ],
  tip: { ko: '교토와 나라 사이 JR은 45~50분입니다. 급행과 보통이 섞여 있으니 탑승 전에 확인하세요.', ja: '京都と奈良間のJRは45～50分です。急行と普通が混ざっているので、搭乗前にご確認ください。', zh: '京都和奈良之间的 JR 车程为45-50分钟。有快车和普通车的混合班次，因此请在登机前检查。', en: 'The JR between Kyoto and Nara takes 45–50 minutes; rapid and local trains alternate, so check before boarding.' }
},

/* ------------------------------------------------------------ 06 첫 일본 여행 */
{
  id: 'first', emoji: '🎒', tint: '#8FD0B4',
  name: { ko: '가성비 · 첫 일본 여행', ja: 'コスパ重視・初めての日本旅行', zh: '性价比·第一次去日本', en: 'A first trip, on a budget' },
  sub: { ko: '처음 와도 실수하지 않는 하루', ja: '初めて来ても間違えない日', zh: '即使是第一次也不会犯错的一天', en: 'A first day that is hard to get wrong' },
  tag: { ko: '오사카 · 교통 · 예산', ja: '大阪・交通・予算', zh: '大阪·交通·预算', en: 'Osaka, transport, budget' },
  intro: {
    ko: '처음 일본에 오면 표와 노선이 어렵게 느껴집니다. 그래서 오사카를 골랐습니다. 공항에서 40분, 지하철 한 줄로 시내가 이어지고, 1,000엔짜리 한 끼가 어디에나 있습니다. 이 코스는 이동을 최소로 하고 실패하지 않는 선택지만 모았어요.', ja: '初めて日本に来ると、チケットや路線が難しく感じられます。だから大阪を選びました。空港から40分、地下鉄一行で市内が続いて、1,000円の一食がどこにでもあります。このコースは移動を最小にして失敗しない選択ですが集めました。', zh: '当你第一次来到日本时，门票和路线似乎很困难。所以我选择了大阪。距离机场40分钟，一条地铁线连接城市，1000日元的饭菜随处可见。本课程仅收集需要最少移动且不会失败的选项。',
    en: 'On a first trip the tickets and the lines can feel like a wall, so this day is built on Osaka: forty minutes from the airport, one subway line through the centre, and a good meal for a thousand yen anywhere. Travel is kept short and the choices are the safe ones.'
  },
  seasons: [{ ko: '봄', ja: '春', zh: '春天', en: 'Spring' }, { ko: '가을', ja: '秋', zh: '秋天', en: 'Autumn' }, { ko: '사계절', ja: '四季', zh: '四个季节', en: 'All year' }],
  transport: { ko: '지하철 중심 + 도보', ja: '地下鉄中心+徒歩', zh: '地铁中心+步行', en: 'Mostly subway, plus walking' },
  duration: { ko: '약 9시간', ja: '約9時間', zh: '约9小时', en: 'About 9 hours' },
  hub: {
    ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station', q: '난바역',
    note: {
      ko: '공항에서 난카이선으로 40분, 환승 한 번이면 닿습니다. 역 안 관광안내소에서 지하철 1일권을 사세요.', ja: '空港から南海線で40分、乗り換え1回で到着します。駅内観光案内所で地下鉄1日券をお買い求めください。', zh: '从机场乘坐南海线需40分钟，换乘一趟。在车站内的旅游信息中心购买一日地铁通票。',
      en: 'Forty minutes from the airport on the Nankai line, one change. Buy a one-day subway pass at the station information desk.'
    }
  },
  course: {
    title: { ko: '난바 — 오사카성 — 우메다', ja: '難波 - 大阪城 - 梅田', zh: '难波 — 大阪城 — 梅田', en: 'Namba — Osaka Castle — Umeda' },
    meta: { ko: '7곳 · 약 9시간 · 지하철 3회', ja: '7か所・約9時間・地下鉄3回', zh: '7个地点，约9小时，乘坐3次地铁', en: '7 stops · about 9 hours · 3 rides' },
    steps: [
      { phase: 'start', time: '09:30', name: { ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station' }, q: '난바역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '1일권을 사고 일본어가 안 되면 화면 속 한국어·영어 안내를 쓰면 됩니다. 역 직원에게 “오사카조” 한 마디면 통합니다.', ja: '1日券を買って日本語にならなければ、画面の中の韓国語・英語の案内を書けばいいです。駅職員に「大阪城」の一言で通じます。', zh: '如果您购买一日通票并且不会说日语，则可以在屏幕上用韩语和英语写下说明。只需对车站工作人员说“Osaka-jo”即可。', en: 'Buy the day pass; if Japanese fails, the machines have English. One word to the staff — “Osakajo” — is enough.' } },
      { phase: 'morning', time: '10:00', name: { ko: '도톤보리 산책', ja: '道頓堀散歩', zh: '道顿堀步行', en: 'A walk along Dotonbori' }, q: '도톤보리', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '낮의 도톤보리는 사진 찍기 좋습니다. 글리코 간판 앞에서 한 장, 강 건너편에서 또 한 장.', ja: '日中の道頓堀は写真を撮るのに最適です。グリコの看板の前で一枚、川を渡ってもう一枚。', zh: '白天的道顿堀非常适合拍照。一张是在格力高标志前拍的，另一张是在河对岸拍的。', en: 'By day Dotonbori is easy to photograph — one at the Glico sign, one from across the canal.', photo: 'th-first' } },
      { phase: 'morning', time: '11:00', name: { ko: '오사카성', ja: '大阪城', zh: '大阪城', en: 'Osaka Castle' }, q: '오사카성', move: { ko: '지하철 약 20분', ja: '地下鉄約20分', zh: '乘坐地铁约20分钟', en: 'Subway, about 20 min' },
        desc: { ko: '입장료 600엔, 8층 전망대까지 엘리베이터가 있습니다. 성 앞 공원은 무료예요.', ja: '入場料600円、8階展望台までエレベーターがあります。城前公園は無料です。', zh: '门票600日元，有电梯到8楼观景台。城堡前的公园是免费的。', en: '¥600 to enter, with a lift to the eighth-floor deck. The park outside is free.', photo: 'th-first-p2' } },
      { phase: 'lunch', time: '13:00', name: { ko: '우메다 점심', ja: '梅田ランチ', zh: '梅田午餐', en: 'Lunch in Umeda' }, q: '우메다', move: { ko: '지하철 약 15분', ja: '地下鉄約15分', zh: '乘坐地铁约15分钟', en: 'Subway, about 15 min' },
        desc: { ko: '백화점 지하 식당가가 가장 실패가 적습니다. 1,000엔 안쪽 정식이 많아요.', ja: 'デパートの地下レストランが最も失敗が少ない。 1,000円の中正式が多いです。', zh: '百货公司地下室的餐厅区域出现故障的可能性最小。 1000日元以下的套餐有很多。', en: 'Department-store basement floors are the safest bet — set meals under a thousand yen.' } },
      { phase: 'afternoon', time: '14:30', name: { ko: '우메다 공중정원', ja: '梅田公衆庭園', zh: '梅田水上花园', en: 'Umeda Sky Building' }, q: '우메다 공중정원', move: { ko: '도보 약 12분', ja: '徒歩約12分', zh: '步行约12分钟', en: 'Walk, about 12 min' },
        desc: { ko: '1,500엔의 전망대. 굳이 안 올라가도 주변 빌딩 카페에서 비슷한 풍경을 볼 수 있습니다.', ja: '1,500円の展望台。あえて上がっても、周辺のビルカフェで同様の風景を見ることができます。', zh: '观景台1,500日元。即使不上去，在附近大楼的咖啡馆里也能看到类似的景色。', en: '¥1,500 for the deck — or a similar view from a café in a nearby tower for the price of a coffee.' } },
      { phase: 'evening', time: '16:30', name: { ko: '신사이바시', ja: '心斎橋', zh: '心斋桥', en: 'Shinsaibashi' }, q: '신사이바시', move: { ko: '지하철 약 10분', ja: '地下鉄約10分', zh: '乘坐地铁约10分钟', en: 'Subway, about 10 min' },
        desc: { ko: '600미터 지붕 아래 상점가. 면세점과 약국, 기념품이 한 줄에 있습니다.', ja: '600メートル屋根の下の商店街。免税店や薬局、お土産が一列にあります。', zh: '600米屋顶下的商业街。免税店、药店、纪念品一排排。', en: 'Six hundred covered metres of shops: tax-free stores, drugstores and souvenirs in one line.' } },
      { phase: 'evening', time: '18:30', name: { ko: '난바 저녁', ja: '難波の夜', zh: '难波晚餐', en: 'Dinner in Namba' }, q: '난바', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '오코노미야키나 타코야키로 마무리. 줄이 긴 집은 옆집도 맛이 비슷합니다.', ja: 'お好み焼きやたこ焼きで仕上げ。細長い家は隣の家も味が似ています。', zh: '最后以御好烧或章鱼烧结束。隔壁的餐厅排了很长的队，食物也差不多。', en: 'Finish with okonomiyaki or takoyaki. If the queue is long, the next shop is just as good.' } },
      { phase: 'return', time: '20:00', name: { ko: '난바역', ja: '難波駅', zh: '难波站', en: 'Namba Station' }, q: '난바역', move: { ko: '도보 약 8분', ja: '徒歩約8分', zh: '步行约8分钟', en: 'Walk, about 8 min' },
        desc: { ko: '숙소가 난바 근처라면 걸어서, 아니면 지하철 한 번. 하루권이 아직 살아 있습니다.', ja: '宿が難波の近くなら歩いて、あるいは地下鉄一回。日券はまだ生きています。', zh: '如果你的住宿在难波附近，步行或乘坐地铁。一日票仍然有售。', en: 'Walk if you are staying near Namba, otherwise one ride — the day pass is still valid.' } }
    ]
  },
  conds: [
    { k: { ko: '예산', ja: '予算', zh: '预算', en: 'Budget' }, v: { ko: '지하철 1일권 800~1,000엔 + 입장 600엔 + 식사 3,000엔 = 5,000엔 안쪽', ja: '地下鉄1日券800～1,000円＋入場600円＋食事3,000円＝5,000円内', zh: '地铁一日券800-1,000日元+门票600日元+餐费3,000日元=5,000日元左右', en: 'Subway day pass ¥800–1,000, castle ¥600, meals ¥3,000 — under ¥5,000' } },
    { k: { ko: '교통카드', ja: '交通カード', zh: '交通卡', en: 'Transit card' }, v: { ko: 'ICOCA·Suica 한 장이면 편의점·자판기까지 됩니다. 역 발매기에서 충전하세요.', ja: 'ICOCA・Suica一枚であればコンビニ・自動販売機までとなります。駅発売機で充電してください。', zh: '只需一张 ICOCA 或 Suica 卡，即可前往便利店和自动售货机。在车站自动售货机充值。', en: 'One ICOCA or Suica card covers shops and vending machines — top it up at the machines.' } },
    { k: { ko: '언어', ja: '言語', zh: '语言', en: 'Language' }, v: { ko: '역·백화점·큰 가게는 영어 안내가 있습니다. 화면을 보여 주는 게 가장 빠릅니다.', ja: '駅・百貨店・大きなお店には英語案内があります。画面を表示するのが最速です。', zh: '车站、百货公司、大型商店都有英文指导。最快的方法是显示屏幕。', en: 'Stations, department stores and chains have English signage; showing a screen is the fastest way.' } }
  ],
  places: [
    { name: { ko: '도톤보리', ja: '道頓堀', zh: '道顿堀', en: 'Dotonbori' }, region: 'kansai', q: '도톤보리', note: { ko: '사진과 먹거리, 첫날의 기준점.', ja: '写真と食べ物、初日の基準点。', zh: '照片、食物和第一天的参考点。', en: 'The first-day anchor: photos and food.' } },
    { name: { ko: '오사카성', ja: '大阪城', zh: '大阪城', en: 'Osaka Castle' }, region: 'kansai', q: '오사카성', note: { ko: '600엔, 엘리베이터 있음.', ja: '600円、エレベーターあり。', zh: '600日元，有电梯。', en: '¥600, with a lift.' } },
    { name: { ko: '우메다', ja: '梅田', zh: '梅田', en: 'Umeda' }, region: 'kansai', q: '우메다', note: { ko: '백화점과 지하 식당가.', ja: 'デパートと地下レストラン。', zh: '百货商店和地下餐厅。', en: 'Department stores and basement food halls.' } },
    { name: { ko: '신사이바시', ja: '心斎橋', zh: '心斋桥', en: 'Shinsaibashi' }, region: 'kansai', q: '신사이바시', note: { ko: '지붕 있는 상점가.', ja: '屋根のある商店街。', zh: '有屋顶的购物街。', en: 'A covered shopping street.' } },
    { name: { ko: '신세카이', ja: '新世海', zh: '新世界', en: 'Shinsekai' }, region: 'kansai', q: '신세카이', note: { ko: '쿠시카츠 한 끼.', ja: 'クシカツ一食。', zh: '一顿炸串。', en: 'A cheap kushikatsu lunch.' } },
    { name: { ko: '가이유칸', ja: '海遊館', zh: '海游馆', en: 'Kaiyukan' }, region: 'kansai', q: '가이유칸', note: { ko: '비 오는 날의 대안.', ja: '雨の日の代替。', zh: '雨天的替代品。', en: 'The rainy-day plan.' } },
    { name: { ko: '교토', ja: '京都', zh: '京都', en: 'Kyoto' }, region: 'kansai', q: '교토역', note: { ko: '한 시간이면 닿는 두 번째 도시.', ja: '一時間で届く第二都市。', zh: '一小时内到达的第二个城市。', en: 'An hour away, if you have a second day.' } },
    { name: { ko: '나라', ja: '国', zh: '国家', en: 'Nara' }, region: 'kansai', q: '나라 공원', note: { ko: '사슴과 대불, 반나절 코스.', ja: '鹿と大仏、半日コース。', zh: '鹿与大佛，半天课程。', en: 'Deer and the Great Buddha, half a day.' } },
    { name: { ko: '고베', ja: '神戸', zh: '神户', en: 'Kobe' }, region: 'kansai', q: '고베', note: { ko: '항구와 기타노 언덕.', ja: '港と北野の丘。', zh: '港口和北野山。', en: 'A harbour and the Kitano hillside.' } },
    { name: { ko: '히메지성', ja: '姫路城', zh: '姬路城', en: 'Himeji Castle' }, region: 'kansai', q: '히메지성', note: { ko: '신칸센 40분, 가장 아름다운 성.', ja: '新幹線40分、最も美しい城。', zh: '乘坐新干线40分钟，最美的城堡。', en: 'Forty minutes by Shinkansen: the finest castle in Japan.' } },
    { name: { ko: '유니버설 스튜디오 재팬', ja: 'ユニバーサルスタジオジャパン', zh: '日本环球影城', en: 'Universal Studios Japan' }, region: 'kansai', q: '유니버설 스튜디오 재팬', note: { ko: '하루 종일이 필요한 곳.', ja: '一日中必要な場所。', zh: '你需要一整天的地方。', en: 'A place that needs a whole day.' } },
    { name: { ko: '공항', ja: '空港', zh: '机场', en: 'Kansai Airport' }, region: 'kansai', q: '간사이 국제공항', note: { ko: '난바에서 40분, 라피트를 타면 편합니다.', ja: '難波から40分、ラピットに乗れば楽です。', zh: '距离难波40分钟，乘坐Rapi:t也很方便。', en: 'Forty minutes from Namba on the Rapit.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🥪', dish: { ko: '편의점 샌드위치 · 커피', ja: 'コンビニサンドイッチ・コーヒー', zh: '便利店三明治和咖啡', en: 'Convenience-store sandwich · coffee' }, note: { ko: '일본 편의점은 첫날의 좋은 선생님입니다.', ja: '日本のコンビニは初日の良い先生です。', zh: '日本的便利店是第一天的好老师。', en: 'A Japanese convenience store is a good first teacher.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍱', dish: { ko: '정식 · 돈부리', ja: '正式・どんぶり', zh: '套餐·盖饭', en: 'Set meal · rice bowl' }, note: { ko: '1,000엔 안쪽 메뉴가 많습니다.', ja: '1,000円内メニューが多いです。', zh: '1000日元以内的菜单有很多。', en: 'Plenty of menus under ¥1,000.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍦', dish: { ko: '타코야키 · 아이스크림', ja: 'たこ焼き・アイスクリーム', zh: '章鱼烧·冰淇淋', en: 'Takoyaki · ice cream' }, note: { ko: '도톤보리에서 하나.', ja: '道頓堀から一つ。', zh: '道顿堀有一间。', en: 'One in Dotonbori.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🥞', dish: { ko: '오코노미야키', ja: 'お好み焼き', zh: '御好烧', en: 'Okonomiyaki' }, note: { ko: '줄이 긴 집보다 옆집.', ja: '綺麗な家よりも隣の家。', zh: '隔壁家已经排起了长队。', en: 'The shop next to the queue.' } }
  ],
  photos: [
    { file: 'th-first', cap: { ko: '낮의 도톤보리', ja: '昼の道頓堀', zh: '白天的道顿堀', en: 'Dotonbori by day' } },
    { file: 'th-first-p2', cap: { ko: '오사카성과 해자', ja: '大阪城と堀', zh: '大阪城和护城河', en: 'Osaka Castle and its moat' } }
  ],
  tip: { ko: '처음에는 1일권보다 IC카드가 편합니다. 개찰에서 한 번만 대면 되고, 남은 잔액은 편의점에서도 쓸 수 있어요.', ja: '最初は1日券よりICカードが楽です。改札で一度だけ対面され、残りの残高はコンビニでも使えます。', zh: '首先，IC卡比一日通票更方便。只需在检票口刷一次，剩余余额即可在便利店消费。', en: 'For a first trip an IC card beats a day pass: tap once at the gate, and the balance works in convenience stores too.' }
},

/* ------------------------------------------------------------ 07 후지산·자연 */
{
  id: 'fuji', emoji: '🗻', tint: '#A8C4E0',
  name: { ko: '후지산 · 호수 자연', ja: '富士山と湖の自然', zh: '富士山与湖泊自然', en: 'Mount Fuji & the lakes' },
  sub: { ko: '신주쿠에서 버스로, 산과 호수 하루', ja: '新宿からバスで、山と湖の日', zh: '从新宿乘坐巴士一日游山湖', en: 'A bus from Shinjuku to the mountain and the lakes' },
  tag: { ko: '후지산 · 호수 · 전망 · 온천', ja: '富士山・湖・展望・温泉', zh: '富士山、湖泊、景观、温泉', en: 'Fuji, lakes, views, a hot spring' },
  intro: {
    ko: '후지산은 멀리서 봐야 좋습니다. 신주쿠에서 고속버스로 두 시간이면 가와구치코, 호수 다섯 개 중 가장 큰 호수입니다. 오전에 산이 가장 잘 보이고, 오후에는 구름이 걸립니다. 그래서 이 코스는 아침 일찍 출발합니다.', ja: '富士山は遠くから見るべきです。新宿から高速バスで2時間なら川口湖、湖の5つの中で最大の湖です。午前中に山が最もよく見え、午後には雲がかかります。だからこのコースは朝早く出発します。', zh: '富士山从远处看很漂亮。河口湖是五个湖中最大的一个，距离新宿有两个小时的高速巴士车程。早上看山最好，下午看云。所以这门课程一大早就开始了。',
    en: 'Fuji is best from a distance. Two hours by highway bus from Shinjuku puts you at Kawaguchiko, the largest of the five lakes. The mountain shows itself in the morning and hides behind cloud by afternoon — so this route leaves early.'
  },
  seasons: [{ ko: '가을 단풍', ja: '秋の紅葉', zh: '秋天的树叶', en: 'Autumn leaves' }, { ko: '겨울 맑은 날', ja: '冬の晴れた日', zh: '冬日阳光灿烂的日子', en: 'Clear winter days' }, { ko: '여름 등산', ja: '夏の登山', zh: '夏季远足', en: 'Summer climbing' }],
  transport: { ko: '고속버스 + 버스 + 로프웨이', ja: '高速バス+バス+ロープウェイ', zh: '高速巴士+巴士+索道', en: 'Highway bus + local bus + ropeway' },
  duration: { ko: '약 12시간', ja: '約12時間', zh: '约12小时', en: 'About 12 hours' },
  hub: {
    ko: '신주쿠 고속버스터미널', ja: '新宿高速バスターミナル', zh: '新宿高速巴士总站', en: 'Shinjuku Expressway Bus Terminal', q: '바스타 신주쿠',
    note: {
      ko: '신주쿠역 남쪽, 바스타 신주쿠에서 가와구치코행 버스가 30분 간격으로 있습니다. 예약이 필수입니다.', ja: '新宿駅南、バスタ新宿から川口湖行きのバスが30分間隔であります。予約は必須です。', zh: '前往河口湖的巴士从新宿站以南的 Busta Shinjuku 出发，每30分钟一班。需预约。',
      en: 'Buses for Kawaguchiko leave Busta Shinjuku, south of the station, every half hour. Booking is essential.'
    }
  },
  course: {
    title: { ko: '가와구치코 — 호수와 로프웨이, 온천', ja: '川口湖 — 湖とロープウェイ、温泉', zh: '河口湖 — 湖泊、索道和温泉', en: 'Kawaguchiko — the lake, the ropeway, a bath' },
    meta: { ko: '6곳 · 약 12시간 · 버스 4회', ja: '6か所・約12時間・バス4回', zh: '6个地点，约12小时，4辆巴士', en: '6 stops · about 12 hours · 4 buses' },
    steps: [
      { phase: 'start', time: '07:20', name: { ko: '바스타 신주쿠', ja: 'バスタ新宿', zh: '巴斯塔新宿', en: 'Busta Shinjuku' }, q: '바스타 신주쿠', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '7시 30분 전후 버스가 가장 좋습니다. 산이 보이는 시간은 오전 열 시까지입니다.', ja: '7時30分前後のバスが最適です。山が見える時間は午前10時までです。', zh: '7:30左右的巴士最好。直到上午10点才能看到这座山。', en: 'Take the bus around seven thirty: the mountain is usually visible until ten.' } },
      { phase: 'morning', time: '09:40', name: { ko: '가와구치코역', ja: '川口湖駅', zh: '河口湖站', en: 'Kawaguchiko Station' }, q: '가와구치코역', move: { ko: '고속버스 약 2시간', ja: '高速バス約2時間', zh: '高速巴士约2小时', en: 'Highway bus, about 2 h' },
        desc: { ko: '역 앞 관광안내소에서 호수 순환버스 2일권을 사세요. 짐은 역 로커에 맡깁니다.', ja: '駅前観光案内所で湖循環バス2日券をお買い求めください。荷物は駅ロッカーに任せられます。', zh: '在车站前的旅游信息中心购买2天环湖巴士票。将行李寄存在车站储物柜中。', en: 'Buy the two-day lake bus pass at the station desk, and leave your bag in a locker.', photo: 'th-fuji' } },
      { phase: 'morning', time: '10:10', name: { ko: '오이시 공원', ja: '大石公園', zh: '大石公园', en: 'Oishi Park' }, q: '오이시 공원', move: { ko: '버스 약 20분', ja: 'バス約20分', zh: '巴士约20分钟', en: 'Bus, about 20 min' },
        desc: { ko: '호수 너머로 후지산이 통째로 담기는 자리. 여름 라벤더, 가을 코키아가 앞을 채웁니다.', ja: '湖越しに富士山が丸ごと盛る席。夏のラベンダー、秋のコキアが前を埋めます。', zh: '可以看到湖外富士山全貌的地方。夏季的薰衣草和秋季的地肤子充满了前面。', en: 'The spot where the whole mountain sits across the water — lavender in summer, kochia in autumn.' } },
      { phase: 'lunch', time: '12:00', name: { ko: '호수 남쪽 점심', ja: '湖の南ランチ', zh: '湖南午餐', en: 'Lunch on the south shore' }, q: '가와구치코', move: { ko: '버스 약 20분', ja: 'バス約20分', zh: '巴士约20分钟', en: 'Bus, about 20 min' },
        desc: { ko: '호수 남쪽 가게에서 호시노(볶은 면)나 우동 한 그릇. 창가 자리는 산을 봅니다.', ja: '湖南のお店で星野（炒めた麺）やうどんの器。窓辺の席は山を見ます。', zh: '在湖南的一家商店里吃一碗星野（炒面）或乌冬面。靠窗的座位可以看到山景。', en: 'A bowl of houtou noodles or udon on the south shore, with the mountain in the window.' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '가치카치 로프웨이', ja: 'バチカチロープウェイ', zh: '胜胜索道', en: 'Kachikachi Ropeway' }, q: '가치카치 로프웨이', move: { ko: '버스 약 15분', ja: 'バス約15分', zh: '巴士约15分钟', en: 'Bus, about 15 min' },
        desc: { ko: '3분이면 정상. 전망대에서 호수와 산이 한 화면에 들어옵니다. 구름이 오면 아쉬워도 호수만으로 충분합니다.', ja: '3分なら正常。展望台から湖と山が一画面に入ります。雲が来たら、残念ながら湖だけで十分です。', zh: '3分钟是正常的。从展望台上，湖光山色尽收眼底。即使云来了，光有湖就足够了。', en: 'Three minutes to the top, with lake and mountain in one frame. If cloud comes in, the lake alone is worth it.', photo: 'th-fuji-p2' } },
      { phase: 'evening', time: '16:00', name: { ko: '호수 온천', ja: '湖温泉', zh: '湖温泉', en: 'A lakeside bath' }, q: '가와구치코 온천', move: { ko: '버스 약 15분', ja: 'バス約15分', zh: '巴士约15分钟', en: 'Bus, about 15 min' },
        desc: { ko: '당일 입욕이 가능한 온천에서 한 시간. 산을 보는 노천탕이 있는 곳도 있습니다.', ja: '当日入浴ができる温泉で1時間。山を見る露天風呂があるところもあります。', zh: '当天可泡温泉1小时。有些地方还设有露天浴池，可欣赏山景。', en: 'An hour in a day-use bath — some have open-air pools facing the mountain.' } },
      { phase: 'return', time: '18:00', name: { ko: '가와구치코역', ja: '川口湖駅', zh: '河口湖站', en: 'Kawaguchiko Station' }, q: '가와구치코역', move: { ko: '버스 약 15분', ja: 'バス約15分', zh: '巴士约15分钟', en: 'Bus, about 15 min' },
        desc: { ko: '신주쿠행 버스는 저녁 6~8시에 몰립니다. 미리 예약하고 20분 전에 도착하세요.', ja: '新宿行きのバスは夕方6～8時に集まります。事前に予約して20分前に到着してください。', zh: '前往新宿的巴士运行时间为下午6点至8点。提前预订并提前20分钟到达。', en: 'Evening buses to Shinjuku cluster between six and eight — book ahead and arrive twenty minutes early.' } },
      { phase: 'return', time: '20:20', name: { ko: '바스타 신주쿠', ja: 'バスタ新宿', zh: '巴斯塔新宿', en: 'Busta Shinjuku' }, q: '바스타 신주쿠', move: { ko: '고속버스 약 2시간', ja: '高速バス約2時間', zh: '高速巴士约2小时', en: 'Highway bus, about 2 h' },
        desc: { ko: '도착하면 신주쿠 골목에서 늦은 저녁. 하루의 마무리는 야키토리 한 꼬치.', ja: '到着したら新宿路地で遅い夜。一日の仕上げは焼き鳥の串焼き。', zh: '抵达后，已是傍晚时分，在新宿胡同里。以一串烤鸡肉串结束这一天。', en: 'A late dinner in a Shinjuku lane — one skewer to close the day.' } }
    ]
  },
  conds: [
    { k: { ko: '예약', ja: '予約', zh: '预约', en: 'Booking' }, v: { ko: '신주쿠↔가와구치코 고속버스는 주말에 매진됩니다. 1주일 전에 예약하세요.', ja: '新宿↔川口湖高速バスは週末に完売します。 1週間前に予約してください。', zh: '新宿↔河口湖高速巴士周末售完。请提前1周预约。', en: 'Weekend buses sell out — book a week ahead.' } },
    { k: { ko: '날씨', ja: '天気', zh: '天气', en: 'Weather' }, v: { ko: '오전에 산이 보일 확률이 높습니다. 흐린 날은 호수와 온천 위주로.', ja: '午前中に山が見える可能性が高いです。曇りの日は湖と温泉中心に。', zh: '早上看到山的机会很大。阴天主要游览湖泊、温泉。', en: 'Mornings are clearest; on cloudy days plan around the lake and the baths.' } },
    { k: { ko: '복장', ja: '服装', zh: '服装', en: 'Clothing' }, v: { ko: '호수는 도쿄보다 5도쯤 낮습니다. 겉옷을 챙기세요.', ja: '湖は東京より5度ほど低いです。上着を手に入れてください。', zh: '该湖比东京凉爽约5度。带一些外套。', en: 'The lake runs about five degrees cooler than Tokyo — bring a layer.' } }
  ],
  places: [
    { name: { ko: '가와구치코', ja: '川口湖', zh: '河口湖', en: 'Lake Kawaguchiko' }, region: 'kanto', q: '가와구치코', note: { ko: '다섯 호수 중 가장 크고 교통이 편합니다.', ja: '五湖の中で一番大きく、交通が楽です。', zh: '它是五湖中最大的一个，交通便利。', en: 'The largest of the five lakes and the easiest to reach.' } },
    { name: { ko: '오이시 공원', ja: '大石公園', zh: '大石公园', en: 'Oishi Park' }, region: 'kanto', q: '오이시 공원', note: { ko: '호수 너머 후지산이 가장 잘 담기는 자리.', ja: '湖を越えて富士山が一番よく収まる場所。', zh: '这里是拍摄湖外富士山的最佳地点。', en: 'The classic frame of Fuji across the water.' } },
    { name: { ko: '가치카치 로프웨이', ja: 'バチカチロープウェイ', zh: '胜胜索道', en: 'Kachikachi Ropeway' }, region: 'kanto', q: '가치카치 로프웨이', note: { ko: '3분에 오르는 전망대.', ja: '3分に上がる展望台。', zh: '3分钟即可到达观景台。', en: 'A three-minute ride to the lookout.' } },
    { name: { ko: '호수 온천', ja: '湖温泉', zh: '湖温泉', en: 'Lakeside onsen' }, region: 'kanto', q: '가와구치코 온천', note: { ko: '당일 입욕 가능한 곳이 여럿 있습니다.', ja: '当日入浴可能な場所がたくさんあります。', zh: '当天可以泡澡的地方有很多。', en: 'Several take day guests.' } },
    { name: { ko: '하코네', ja: '箱根', zh: '箱根', en: 'Hakone' }, region: 'kanto', q: '하코네', note: { ko: '산의 동쪽, 같은 날 묶기엔 벅찹니다.', ja: '山の東、同じ日に結びつくには降ります。', zh: '山东侧，当天很难凑齐。', en: 'East of the mountain — too much for the same day.' } },
    { name: { ko: '후지산 등산', ja: '富士山登山', zh: '登山', en: 'Climbing Fuji' }, region: 'kanto', q: '후지산 등산', note: { ko: '7~9월 개산. 당일치기는 새벽 출발이 필수입니다.', ja: '7～9月開山。日帰りは夜明けの出発が必須です。', zh: '大约七月到九月。对于一日游来说，清晨出发是必要的。', en: 'July to September only, and a day climb needs a pre-dawn start.' } },
    { name: { ko: '시라이토 폭포', ja: '白糸の滝', zh: '白丝瀑布', en: 'Shiraito Falls' }, region: 'kanto', q: '시라이토 폭포', note: { ko: '후지산 눈 녹은 물이 만든 폭포.', ja: '富士山雪溶けた水が作った滝。', zh: '富士山积雪融化形成的瀑布。', en: 'Falls made of snowmelt from the mountain.' } },
    { name: { ko: '아라쿠라야마 센겐 신사', ja: '荒倉山千軒神社', zh: '新仓山浅间神社', en: 'Arakura Sengen Shrine' }, region: 'kanto', q: '아라쿠라야마 센겐 신사', note: { ko: '오층탑과 후지산이 겹치는 사진 자리.', ja: '五重塔と富士山が重なる写真席。', zh: '五层宝塔和富士山重叠的拍照地点。', en: 'The pagoda and Fuji in one frame.' } },
    { name: { ko: '후지큐 하이랜드', ja: '富士急ハイランド', zh: '富士急乐园', en: 'Fuji-Q Highland' }, region: 'kanto', q: '후지큐 하이랜드', note: { ko: '산 아래 놀이공원, 하루가 필요합니다.', ja: '山の下で遊園地、一日が必要です。', zh: '山下的游乐园，需要一天时间。', en: 'A theme park at the foot of the mountain.' } },
    { name: { ko: '모토스 호수', ja: 'モトス湖', zh: '本栖湖', en: 'Lake Motosu' }, region: 'kanto', q: '모토스호', note: { ko: '1,000엔 지폐 속의 그 산.', ja: '1,000円紙幣の中のその山。', zh: '1000日元纸币上的山。', en: 'The mountain on the thousand-yen note.' } },
    { name: { ko: '아시노코', ja: '芦ノ湖', zh: '芦之子', en: 'Lake Ashi' }, region: 'kanto', q: '아시노코', note: { ko: '호수 위의 도리이.', ja: '湖の上の鳥居。', zh: '湖边的鸟居。', en: 'A torii standing in the lake.' } },
    { name: { ko: '후지요시다', ja: '藤吉', zh: '藤吉田', en: 'Fujiyoshida' }, region: 'kanto', q: '후지요시다', note: { ko: '거리 끝에 산이 서는 사진 자리.', ja: '通りの端に山が立つ写真席。', zh: '街道尽头有一座山，是一个拍照地点。', en: 'The street that ends at the mountain.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🍙', dish: { ko: '주먹밥 · 커피', ja: 'おにぎり・コーヒー', zh: '饭团·咖啡', en: 'Rice balls · coffee' }, note: { ko: '버스 터미널에서 사 두세요.', ja: 'バスターミナルで買ってください。', zh: '在巴士总站购买。', en: 'Buy them at the bus terminal.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍜', dish: { ko: '호시노 · 우동', ja: '星野・うどん', zh: '星野·乌冬面', en: 'Houtou noodles · udon' }, note: { ko: '된장 국물에 호박과 야채.', ja: '味噌汁にカボチャと野菜。', zh: '南瓜和蔬菜在豆酱汤里。', en: 'Miso broth with pumpkin and vegetables.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍦', dish: { ko: '소프트아이스 · 멜론', ja: 'ソフトアイス・メロン', zh: '软冰和甜瓜', en: 'Soft ice cream · melon' }, note: { ko: '호수 전망 카페에서.', ja: '湖の眺めカフェで。', zh: '在湖景咖啡馆。', en: 'At a café with the lake in front.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍢', dish: { ko: '야키토리 · 이자카야', ja: '焼き鳥・居酒屋', zh: '烤鸡肉串·居酒屋', en: 'Yakitori · izakaya' }, note: { ko: '신주쿠로 돌아와서.', ja: '新宿に戻って。', zh: '回到新宿。', en: 'Back in Shinjuku.' } }
  ],
  photos: [
    { file: 'th-fuji', cap: { ko: '가와구치코 너머의 후지산', ja: '川口湖越しの富士山', zh: '河口湖畔的富士山', en: 'Fuji beyond Lake Kawaguchiko' } },
    { file: 'th-fuji-p2', cap: { ko: '로프웨이에서 본 호수', ja: 'ロープウェイから見た湖', zh: '从索道上看到的湖', en: 'The lake from the ropeway' } }
  ],
  tip: { ko: '고속버스가 매진이면 JR 후지큐코선으로 오쓰키까지 가서 갈아타도 갑니다. 두 시간 반쯤 걸립니다.', ja: '高速バスが売り切れの場合はJR富士急行線で大月まで行き、乗り換えも行きます。 2時間半かかります。', zh: '如果高速巴士售完，也可以乘坐JR富士急行线到大月站换乘。需要两个半小时。', en: 'If the bus is full, the JR Fujikyuko line via Otsuki works too — about two and a half hours.' }
},

/* ------------------------------------------------------------ 08 홋카이도 */
{
  id: 'hokkaido', emoji: '❄️', tint: '#9BC2D6',
  name: { ko: '홋카이도 사계절', ja: '北海道の四季', zh: '北海道的四季', en: 'Hokkaido through the seasons' },
  sub: { ko: '삿포로에서 오타루, 눈과 바다', ja: '札幌から小樽、雪、海', zh: '从札幌到小樽，雪与海', en: 'Sapporo to Otaru, snow and sea' },
  tag: { ko: '눈 · 항구 · 라벤더 · 해산물', ja: '雪・港・ラベンダー・シーフード', zh: '雪、波特酒、薰衣草、海鲜', en: 'Snow, harbours, lavender, seafood' },
  intro: {
    ko: '홋카이도의 하루는 계절로 색이 바뀝니다. 2월에는 눈 축제와 눈길, 6월에는 라일락, 7월에는 라벤더, 12월에는 항구의 불빛입니다. 이 코스는 삿포로에서 오타루로 넘어갔다가 돌아오는 가장 기본형입니다.', ja: '北海道の一日は季節に色が変わります。 2月には雪祭りと雪道、6月にはライラック、7月にはラベンダー、12月には港の光です。このコースは札幌から小樽へ渡って戻ってくる最も基本型です。', zh: '北海道一天的颜色随着季节的变化而变化。二月有雪节和雪花，六月有丁香花，七月有薰衣草，十二月有港口灯光。这是最基本的路线，从札幌到小樽再返回。',
    en: 'A day in Hokkaido changes colour by season: snow festival in February, lilacs in June, lavender in July, harbour lights in December. This is the basic loop: Sapporo out to Otaru and back.'
  },
  seasons: [{ ko: '여름 라벤더', ja: '夏ラベンダー', zh: '夏季薰衣草', en: 'Summer lavender' }, { ko: '겨울 눈', ja: '冬の雪', zh: '冬天的雪', en: 'Winter snow' }, { ko: '가을 단풍', ja: '秋の紅葉', zh: '秋天的树叶', en: 'Autumn leaves' }],
  transport: { ko: 'JR + 도보 + 전차', ja: 'JR+徒歩+電車', zh: 'JR+步行+电车', en: 'JR + walking + tram' },
  duration: { ko: '약 10시간', ja: '約10時間', zh: '约10小时', en: 'About 10 hours' },
  hub: {
    ko: '삿포로역', ja: '札幌駅', zh: '札幌站', en: 'Sapporo Station', q: '삿포로역',
    note: {
      ko: 'JR 하코다테 본선으로 오타루까지 35분. 쾌속이면 한 번에 갑니다.', ja: 'JR函館本線で小樽まで35分。快速なら一度に行きます。', zh: '乘坐JR函馆本线到小樽约35分钟。如果是快车的话，就一口气过去。',
      en: 'Thirty-five minutes to Otaru on the JR Hakodate main line — a rapid runs direct.'
    }
  },
  course: {
    title: { ko: '삿포로 — 오타루 — 삿포로', ja: '札幌 - 小樽 - 札幌', zh: '札幌 — 小樽 — 札幌', en: 'Sapporo — Otaru — Sapporo' },
    meta: { ko: '7곳 · 약 10시간 · JR 2회', ja: '7か所・約10時間・JR 2回', zh: '7个地点，约10小时，乘坐2趟 JR', en: '7 stops · about 10 hours · 2 JR rides' },
    steps: [
      { phase: 'start', time: '09:00', name: { ko: '삿포로역', ja: '札幌駅', zh: '札幌站', en: 'Sapporo Station' }, q: '삿포로역', move: { ko: '출발', ja: '出発', zh: '出发', en: 'Start' },
        desc: { ko: '니조 시장에서 아침을 먹고 나서 오타루로 넘어갑니다. 시장은 9시에 엽니다.', ja: '二条市場で朝を食べてから小樽に行きます。市場は9時に開きます。', zh: '在二条市场吃完早餐后，我们就出发前往小樽。市场九点开市。', en: 'Breakfast at Nijo Market first, then out to Otaru. The market opens at nine.' } },
      { phase: 'morning', time: '09:10', name: { ko: '니조 시장', ja: '二条市場', zh: '二条市场', en: 'Nijo Market' }, q: '니조 시장', move: { ko: '도보 약 15분', ja: '徒歩約15分', zh: '步行约15分钟', en: 'Walk, about 15 min' },
        desc: { ko: '게와 성게, 연어알로 아침. 겨울에는 탄푸시리(게 수프)도 있습니다.', ja: 'カニとウニ、サーモンの卵で朝。冬にはタンプシリ（カニスープ）もあります。', zh: '早餐有螃蟹、海胆和鲑鱼子。冬天还有tanpusiri（螃蟹汤）。', en: 'Crab, sea urchin and salmon roe — and crab soup in winter.', photo: 'th-hokkaido' } },
      { phase: 'morning', time: '10:40', name: { ko: '오타루 운하', ja: '小樽運河', zh: '小樽运河', en: 'Otaru Canal' }, q: '오타루 운하', move: { ko: 'JR 약 40분', ja: 'JR約40分', zh: 'JR 约40分钟', en: 'JR, about 40 min' },
        desc: { ko: '운하를 따라 돌창고가 늘어섭니다. 밤에는 가스등이 켜지지만, 낮에도 충분히 예쁩니다.', ja: '運河に沿って石倉庫が増えます。夜はガス灯が点灯しますが、日中も十分にきれいです。', zh: '运河沿岸有石头仓库。晚上有煤气灯照明，但白天也很漂亮。', en: 'Stone warehouses along the canal. The gas lamps come on at night, but the day is lovely too.' } },
      { phase: 'lunch', time: '12:20', name: { ko: '오타루 스시', ja: '小樽寿司', zh: '小樽寿司', en: 'Sushi in Otaru' }, q: '오타루 스시', move: { ko: '도보 약 10분', ja: '徒歩約10分', zh: '步行约10分钟', en: 'Walk, about 10 min' },
        desc: { ko: '스시가도에는 20곳 넘는 가게가 붙어 있습니다. 점심 세트가 저녁보다 훨씬 저렴해요.', ja: '寿司街道には20店以上のお店がついています。ランチセットは夕方よりはるかに安いです。', zh: '寿司街有20多家店铺。午餐套餐比晚餐便宜很多。', en: 'Twenty-odd shops on Sushi Street, and the lunch sets cost a fraction of dinner.', photo: 'th-hokkaido-p2' } },
      { phase: 'afternoon', time: '14:00', name: { ko: '오타루 오르골당', ja: '小樽オルゴール党', zh: '小樽音乐盒堂', en: 'Otaru Music Box Museum' }, q: '오타루 오르골당', move: { ko: '도보 약 12분', ja: '徒歩約12分', zh: '步行约12分钟', en: 'Walk, about 12 min' },
        desc: { ko: '증기시계 앞 오르골 가게. 유리 공방도 골목마다 있어 구경만 해도 좋습니다.', ja: '蒸気時計の前のオルゴール店。ガラス工房も路地ごとにあり、口径だけでもいいです。', zh: '蒸汽钟前的音乐盒店。每个巷子里还有玻璃作坊，随便逛逛也不错。', en: 'The music-box hall by the steam clock; glass workshops fill the lanes around it.' } },
      { phase: 'evening', time: '16:10', name: { ko: '삿포로 오도리', ja: '札幌大通', zh: '札幌大通', en: 'Odori, Sapporo' }, q: '오도리 공원', move: { ko: 'JR 약 40분', ja: 'JR約40分', zh: 'JR 约40分钟', en: 'JR, about 40 min' },
        desc: { ko: '돌아와서 오도리 공원을 걷고, 겨울이면 눈 축제 회장을 봅니다. 2월 초가 절정입니다.', ja: '帰ってきて大通公園を歩き、冬なら雪まつり会場を見ます。 2月上旬が絶頂です。', zh: '回来后，我会在大通公园散步，看看冬天的冰雪节场地。二月初是旺季。', en: 'Back to walk Odori Park — in February this is the snow festival ground.' } },
      { phase: 'evening', time: '18:00', name: { ko: '스스키노 저녁', ja: 'すすきの夜', zh: '薄野晚餐', en: 'Dinner in Susukino' }, q: '스스키노', move: { ko: '지하철 약 5분', ja: '地下鉄約5分', zh: '乘坐地铁约5分钟', en: 'Subway, about 5 min' },
        desc: { ko: '징기스칸이나 해산물 이자카야. 골목 안쪽 가게가 값이 착합니다.', ja: 'ジンギスカンやシーフードの伊坂屋。路地の内側のお店は値段が良いです。', zh: '成吉思汗或海鲜居酒屋。巷子里的商店价格都不错。', en: 'Grilled lamb or a seafood izakaya — the lanes further in are cheaper.' } },
      { phase: 'return', time: '19:40', name: { ko: '삿포로역', ja: '札幌駅', zh: '札幌站', en: 'Sapporo Station' }, q: '삿포로역', move: { ko: '지하철 약 5분', ja: '地下鉄約5分', zh: '乘坐地铁约5分钟', en: 'Subway, about 5 min' },
        desc: { ko: '지하철 두 정거장. 눈이 오는 날엔 지하 보도를 따라 걷는 게 따뜻합니다.', ja: '地下鉄2駅。雪が降る日には地下歩道に沿って歩くのが暖かいです。', zh: '两个地铁站。下雪天，走在地下人行道上很暖和。', en: 'Two subway stops — and on snowy nights the underground walkway is warmer.' } }
    ]
  },
  conds: [
    { k: { ko: '겨울 준비', ja: '冬の準備', zh: '冬季准备', en: 'Winter kit' }, v: { ko: '미끄럼 방지 신발과 장갑. 1~2월은 영하 10도까지 내려갑니다.', ja: '滑り止めの靴と手袋。 1～2月は零下10度まで降ります。', zh: '防滑鞋和手套。一月至二月，气温降至-10摄氏度。', en: 'Grip soles and gloves; January and February fall to minus ten.' } },
    { k: { ko: '운행', ja: '運行', zh: '操作', en: 'Trains' }, v: { ko: '폭설이면 JR이 지연됩니다. 오타루행은 한 시간에 3~4편입니다.', ja: '大雪の場合、JRは遅れます。小樽行きは1時間に3～4便です。', zh: '如果下大雪，JR就会延误。每小时有3至4班航班飞往小樽。', en: 'Heavy snow delays the JR; three or four trains an hour to Otaru.' } },
    { k: { ko: '계절', ja: '季節', zh: '季节', en: 'Season' }, v: { ko: '라벤더(7월, 비에이·후라노)는 이 코스에 넣기 어렵습니다. 하루를 따로 쓰세요.', ja: 'ラベンダー（7月、美瑛・富良野）はこのコースに入れにくいです。一日を別に書いてください。', zh: '薰衣草（7月，美瑛/富良野）很难包含在本课程中。留出一天时间。', en: 'Lavender in Biei and Furano needs its own day.' } }
  ],
  places: [
    { name: { ko: '오타루 운하', ja: '小樽運河', zh: '小樽运河', en: 'Otaru Canal' }, region: 'hokkaido', q: '오타루 운하', note: { ko: '돌창고와 가스등, 겨울 눈의 항구.', ja: 'イルカとガス灯、冬の雪の港。', zh: '一个由石头仓库、煤气灯和冬雪组成的港口。', en: 'Stone warehouses, gas lamps, a snowy harbour.' } },
    { name: { ko: '오타루 스시가도', ja: '小樽寿司街道', zh: '小樽寿司路', en: 'Otaru Sushi Street' }, region: 'hokkaido', q: '오타루 스시', note: { ko: '점심 세트가 저렴합니다.', ja: 'ランチセットが安いです。', zh: '午餐套餐很便宜。', en: 'Lunch sets are the value here.' } },
    { name: { ko: '삿포로 눈 축제', ja: '札幌雪まつり', zh: '札幌冰雪节', en: 'Sapporo Snow Festival' }, region: 'hokkaido', q: '삿포로 눈 축제', note: { ko: '2월 초, 오도리 공원.', ja: '2月上旬、大通公園。', zh: '二月初，大通公园。', en: 'Early February in Odori Park.' } },
    { name: { ko: '모이와야마', ja: 'もいわ山', zh: '藻岩山', en: 'Moiwa' }, region: 'hokkaido', q: '모이와야마 전망대', note: { ko: '겨울 밤의 바둑판 불빛.', ja: '冬の夜の市松模様のライト。', zh: '冬夜的棋盘灯。', en: 'The winter grid of lights.' } },
    { name: { ko: '조잔케이', ja: '定山渓', zh: '定山溪', en: 'Jozankei' }, region: 'hokkaido', q: '조잔케이', note: { ko: '계곡 온천, 버스 60분.', ja: '渓谷温泉、バス60分。', zh: '山谷温泉，乘巴士60分钟。', en: 'Gorge hot springs, an hour by bus.' } },
    { name: { ko: '비에이', ja: '美瑛', zh: '学士', en: 'Biei' }, region: 'hokkaido', q: '비에이', note: { ko: '여름 언덕과 라벤더. 하루가 필요합니다.', ja: '夏の丘とラベンダー。一日が必要です。', zh: '夏季的山丘和薰衣草。需要一天时间。', en: 'Summer hills and lavender — a day of its own.' } },
    { name: { ko: '후라노', ja: '富良野', zh: '富良野', en: 'Furano' }, region: 'hokkaido', q: '후라노', note: { ko: '7월 라벤더밭.', ja: '7月のラベンダー畑。', zh: '七月的薰衣草田。', en: 'Lavender fields in July.' } },
    { name: { ko: '노보리베쓰', ja: '登別', zh: '登别', en: 'Noboribetsu' }, region: 'hokkaido', q: '노보리베쓰', note: { ko: '지옥골과 유황 온천.', ja: '地獄と硫黄温泉。', zh: '地狱谷和硫磺温泉。', en: 'A hell valley and sulphur baths.' } },
    { name: { ko: '하코다테', ja: '函館', zh: '函馆', en: 'Hakodate' }, region: 'hokkaido', q: '하코다테', note: { ko: '야경과 아침 시장, 신칸센으로 4시간.', ja: '夜景と朝市場、新幹線で4時間。', zh: '夜景和早市，乘坐新干线4小时。', en: 'Night view and morning market, four hours by Shinkansen.' } },
    { name: { ko: '삿포로 맥주 박물관', ja: '札幌ビール博物館', zh: '札幌啤酒博物馆', en: 'Sapporo Beer Museum' }, region: 'hokkaido', q: '삿포로 맥주 박물관', note: { ko: '1876년 건물에서 시음.', ja: '1876年の建物で試飲。', zh: '在一座1876年的建筑中品尝。', en: 'Tasting in an 1876 building.' } },
    { name: { ko: '홋카이도 신궁', ja: '北海道神宮', zh: '北海道神宫', en: 'Hokkaido Shrine' }, region: 'hokkaido', q: '홋카이도 신궁', note: { ko: '숲 속 신궁, 5월 벚꽃.', ja: '森の中の神宮、5月の桜。', zh: '神社林中，五月樱花。', en: 'A shrine in the woods, cherries in May.' } },
    { name: { ko: '시로이 코이비토 파크', ja: '白井こいびと公園', zh: '白色恋人公园', en: 'Shiroi Koibito Park' }, region: 'hokkaido', q: '시로이 코이비토 파크', note: { ko: '과자 공장과 정원.', ja: 'お菓子工場と庭園。', zh: '糖果厂和花园。', en: 'A chocolate factory and garden.' } }
  ],
  food: [
    { slot: { ko: '아침', ja: '朝', zh: '早上', en: 'Breakfast' }, emoji: '🦀', dish: { ko: '게 · 성게 · 연어알 덮밥', ja: 'カニ・ウニ・サーモン卵丼', zh: '螃蟹、海胆、鲑鱼子盖饭', en: 'Crab, sea urchin and salmon roe bowl' }, note: { ko: '니조 시장에서.', ja: '二条市場で。', zh: '在二条市场。', en: 'At Nijo Market.' } },
    { slot: { ko: '점심', ja: 'ランチ', zh: '午餐', en: 'Lunch' }, emoji: '🍣', dish: { ko: '오타루 스시', ja: '小樽寿司', zh: '小樽寿司', en: 'Otaru sushi' }, note: { ko: '점심 세트로.', ja: 'ランチセットで。', zh: '作为午餐套餐。', en: 'Order the lunch set.' } },
    { slot: { ko: '간식', ja: 'おやつ', zh: '小吃', en: 'Snack' }, emoji: '🍦', dish: { ko: '소프트아이스 · 유바', ja: 'ソフトアイス・ゆば', zh: '软冰腐竹', en: 'Soft ice cream · yuba' }, note: { ko: '홋카이도 우유 아이스크림은 다릅니다.', ja: '北海道ミルクアイスクリームは違います。', zh: '北海道牛奶冰淇淋则不同。', en: 'Hokkaido milk ice cream is its own thing.' } },
    { slot: { ko: '저녁', ja: '夕方', zh: '晚餐', en: 'Dinner' }, emoji: '🍖', dish: { ko: '징기스칸 · 해산물 이자카야', ja: 'ジンギスカン・シーフード居酒屋', zh: '成吉思汗·海鲜居酒屋', en: 'Jingisukan · seafood izakaya' }, note: { ko: '스스키노 골목에서.', ja: 'すすきの路地で。', zh: '薄野胡同里。', en: 'In a Susukino lane.' } }
  ],
  photos: [
    { file: 'th-hokkaido', cap: { ko: '오타루 운하의 겨울', ja: '小樽運河の冬', zh: '小樽运河的冬天', en: 'Otaru Canal in winter' } },
    { file: 'th-hokkaido-p2', cap: { ko: '오타루역의 연어알 덮밥', ja: '小樽駅のいくら丼', zh: '小樽站的鲑鱼子盖饭', en: 'A salmon roe bowl at Otaru Station' } }
  ],
  tip: { ko: '삿포로 눈 축제 기간(2월 초)에는 숙소가 몇 달 전에 매진됩니다. 최소 두 달 전에 예약하세요.', ja: '札幌雪まつり期間（2月上旬）には、宿泊施設が数ヶ月前に完売となります。少なくとも2か月前に予約してください。', zh: '札幌冰雪节（二月初）期间，住宿会提前几个月售完。至少提前两个月预订。', en: 'During the snow festival in early February, rooms sell out months ahead — book at least two months out.' }
}
];

/* --------------------------------------------------------------------------
   UI strings for the theme layer (테마 화면에서만 쓰는 문구 — data.js 의 UI 에 합칩니다)
   -------------------------------------------------------------------------- */
Object.assign(UI.ko, {
  navCity: '도시별 여행',
  navTheme: '테마별 당일 코스',
  navOpen: '메뉴 열기',
  navClose: '메뉴 닫기',
  sideHint: '가고 싶은 곳을 누르면 하루 코스가 바로 열립니다.',
  quickCity: '도시',
  quickTheme: '테마',
  ariaQuick: '빠른 이동',
  sideCount: (n) => `${n}곳`,
  themeTitle: '무엇을 하러 갈까요?',
  themeSub: '온천과 료칸, 시장과 미식, 야경, 애니메이션 성지, 교토와 나라, 첫 일본 여행, 후지산, 홋카이도 — 여덟 가지 테마마다 대표 추천지와 당일 하루 코스가 있습니다.',
  themeCount: (n) => `테마 ${n}가지`,
  themeTag: '테마',
  heroThemeBtn: '테마 전체 보기',
  placesTitle: '대표 추천지',
  placesSub: '지역으로 골라 보세요. 위치와 조건을 함께 적었습니다.',
  placesCount: (n) => `${n}곳`,
  condsTitle: '핵심 조건',
  themeBack: '테마 목록',
  nextTheme: '다른 테마',
  nextCity: '다른 도시',
  regionAll: '전체',
  allThemes: '테마 전체',
  dayTheme: '테마 하루 코스'
});
Object.assign(UI.en, {
  navCity: 'Cities',
  navTheme: 'Day themes',
  navOpen: 'Open menu',
  navClose: 'Close menu',
  sideHint: 'Tap a place and its one-day course opens.',
  quickCity: 'Cities',
  quickTheme: 'Themes',
  ariaQuick: 'Quick jump',
  sideCount: (n) => `${n}`,
  themeTitle: 'What would you like to do?',
  themeSub: 'Hot springs and ryokan, food markets, night views, anime districts, the old capitals, a first trip, Mount Fuji, Hokkaido — eight themes, each with places to go and a one-day course.',
  themeCount: (n) => `${n} themes`,
  themeTag: 'Theme',
  heroThemeBtn: 'See all themes',
  placesTitle: 'Places to go',
  placesSub: 'Filter by region; locations and conditions are noted for each.',
  placesCount: (n) => `${n} places`,
  condsTitle: 'Key conditions',
  themeBack: 'All themes',
  nextTheme: 'Another theme',
  nextCity: 'Another city',
  regionAll: 'All',
  allThemes: 'All themes',
  dayTheme: 'One-day theme'
});
