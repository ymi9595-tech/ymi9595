/* 테마별 하루 코스 — tools/themes.json 에서 생성 */
const THEMES = [
 {
  "id": "food",
  "emoji": "🍜",
  "tint": "#E2705B",
  "name": {
   "ko": "미식 — 쌀국수와 반미",
   "en": "Food — pho & banh mi",
   "ja": "グルメ — 米麺とバインミー",
   "zh": "美食 — 河粉和 越南法棍"
  },
  "sub": {
   "ko": "포 · 반미 · 분짜 · 까오러우",
   "en": "Pho, banh mi, bun cha, cao lau",
   "ja": "ポ・バンミ・パン・カオラウ",
   "zh": "河粉、越南法棍、烤肉米线、Cao Lau"
  },
  "tag": {
   "ko": "하루 네 끼로 베트남을 읽는 코스",
   "en": "Reading Vietnam in four meals",
   "ja": "1日4食でベトナムを読むコース",
   "zh": "一日四餐读懂越南课程"
  },
  "intro": {
   "ko": "베트남 음식은 지역마다 다릅니다. 북쪽은 맑고 짠 국물, 중부는 매콤하고 진하며, 남쪽은 달고 향이 강합니다. 이 코스는 하노이에서 아침을 먹고, 점심에 중부의 국수를, 저녁에 남부의 구이를 먹는 식으로 하루에 세 지역을 맛보게 짭니다. 식당 이름은 싣지 않고, 음식과 먹는 방법만 적었습니다.",
   "en": "Vietnamese food changes by region: the north is clear and savoury, the centre spicy and rich, the south sweet and fragrant. This course tastes three regions in a day — breakfast in the north, central noodles at noon, southern grills at night. We never name restaurants; only the dishes and how they are eaten.",
   "ja": "ベトナム料理は地域によって異なります。北は澄んだ塩辛いスープ、中部は辛くて濃く、南は甘く香りが強い。このコースはハノイで朝を食べ、昼食に中部の麺を、夕方に南部の焼きを食べるように一日に３つの地域を味わう。食堂の名前は載せず、食べ物と食べ方だけが少なかった。",
   "zh": "越南美食因地区而异。北方清咸，中部辛辣浓郁，南方甜而香。该课程可以让您在一天内品尝三个地区：早餐在河内，午餐在中部地区面条，晚餐在南部地区烧烤。没有包括餐厅的名称，只有食物和如何吃。"
  },
  "transport": {
   "ko": "도보 + 그랩",
   "en": "On foot + Grab",
   "ja": "徒歩+グラブ",
   "zh": "步行+抓取"
  },
  "duration": {
   "ko": "약 11시간",
   "en": "About 11 hours",
   "ja": "約11時間",
   "zh": "约11小时"
  },
  "hub": {
   "ko": "하노이 호안끼엠 호수 북쪽",
   "en": "North of Hoan Kiem Lake, Hanoi",
   "ja": "ハノイ ホアンキエム湖の北",
   "zh": "河内 还剑湖以北",
   "q": "Hoan Kiem Lake Hanoi",
   "note": {
    "ko": "아침은 36거리의 노점에서 시작합니다. 하루 종일 걷기 때문에 편한 신발이 중요하고, 물은 1리터 이상 드세요.",
    "en": "Start at the stalls of the Old Quarter. You will walk all day — comfortable shoes matter, and drink more than a litre of water.",
    "ja": "朝は36通りの露店から始まります。一日中歩くので快適な靴が大切で、水は1リットル以上お召し上がりください。",
    "zh": "早晨从 36 街的一个街头小贩开始。由于您要步行一整天，舒适的鞋子很重要，并且至少喝 1 升水。"
   }
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "아침 노점",
    "en": "Morning stalls",
    "ja": "朝露店",
    "zh": "早餐摊"
   },
   {
    "ko": "야시장",
    "en": "Night markets",
    "ja": "ナイトマーケット",
    "zh": "夜市"
   }
  ],
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "36거리 아침 노점",
     "en": "Old Quarter breakfast stalls",
     "ja": "36通りの朝の露店",
     "zh": "36街早摊"
    },
    "q": "pho stall Hanoi Old Quarter",
    "note": {
     "ko": "쌀국수와 반미가 3만~5만 동. 아침 6~9시가 가장 신선합니다.",
     "en": "Pho and banh mi at 30,000–50,000 dong; six to nine in the morning is when it is best.",
     "ja": "米麺と半米が3万～5万ドン。朝6～9時が一番新鮮です。",
     "zh": "米粉和越南法棍的价格是30,000-50,000越南盾。早上六点到九点是最新鲜的。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "분짜 골목",
     "en": "Bun cha lanes",
     "ja": "ブンチャーの路地",
     "zh": "班贾胡同"
    },
    "q": "bun cha Hanoi",
    "note": {
     "ko": "숯불 고기와 국물, 쌀면. 점심 11시 30분~13시가 피크입니다.",
     "en": "Charcoal pork, broth and noodles — peak from 11:30 to one.",
     "ja": "炭火肉とスープ、米綿。ランチ11時30分～13時がピークです。",
     "zh": "炭烤肉、肉汤、米粉。午餐高峰期为 11:30 至 13:00。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "호이안 시장",
     "en": "Hoi An market",
     "ja": "ホイアン市場",
     "zh": "会安市场"
    },
    "q": "Hoi An central market",
    "note": {
     "ko": "까오러우와 흰장미 만두를 파는 시장. 오전 7시부터 문을 엽니다.",
     "en": "The market for cao lau and white rose dumplings, open from seven.",
     "ja": "カオラウと白バラ餃子を売る市場。午前7時からドアを開きます。",
     "zh": "卖草肉和白玫瑰饺子的市场。早上 7 点开始营业。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "다낭 해산물 거리",
     "en": "Da Nang seafood streets",
     "ja": "ダナンシーフードストリート",
     "zh": "岘港海鲜街"
    },
    "q": "Da Nang seafood street My Khe",
    "note": {
     "ko": "무게로 파는 조개·새우·게. 값을 먼저 확인하세요.",
     "en": "Clams, prawns and crab by weight — agree the price first.",
     "ja": "重量で売る貝・えび・かに。値を最初に確認してください。",
     "zh": "蛤、虾、蟹按重量出售。首先检查该值。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "벤탄시장 식당가",
     "en": "Ben Thanh food stalls",
     "ja": "ベンタン市場のレストラン",
     "zh": "滨城市场餐厅"
    },
    "q": "Ben Thanh Market food stalls",
    "note": {
     "ko": "콤땀·반쎄오·분. 관광지 가격이니 흥정하세요.",
     "en": "Com tam, banh xeo, bun — tourist prices, so haggle.",
     "ja": "コムタム・バインセオ・分。観光地の価格なのでお楽しみください。",
     "zh": "Com Tam、Banh Xeo、Bun。这些是旅游价格，所以要协商。"
    }
   },
   {
    "region": "island",
    "name": {
     "ko": "푸꾸옥 야시장",
     "en": "Phu Quoc night market",
     "ja": "フーコックナイトマーケット",
     "zh": "富国岛夜市"
    },
    "q": "Dinh Cau night market Phu Quoc",
    "note": {
     "ko": "오징어·가리비·게를 골라 바로 구워 먹습니다.",
     "en": "Choose squid, scallops and crab and have them grilled on the spot.",
     "ja": "イカ・ホタテ・カニを選んですぐ焼いて食べます。",
     "zh": "选择鱿鱼、扇贝和螃蟹，立即烧烤。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "아침 쌀국수, 점심 분짜, 저녁 게",
    "en": "Pho, bun cha, crab",
    "ja": "朝米麺、昼食、夕食",
    "zh": "早餐米粉，午餐烤肉米线，晚餐螃蟹"
   },
   "meta": {
    "ko": "7곳 · 약 11시간 · 도보 8km",
    "en": "7 stops · about 11 hours · 8 km on foot",
    "ja": "7ヶ所・約11時間・徒歩8km",
    "zh": "7 个地点，约 11 小时，步行 8 公里"
   },
   "steps": [
    {
     "phase": "start",
     "time": "07:00",
     "name": {
      "ko": "쌀국수 아침",
      "en": "Pho for breakfast",
      "ja": "米麺の朝",
      "zh": "米线早餐"
     },
     "q": "pho Hanoi breakfast",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "하노이의 아침은 쌀국수로 시작합니다. 국물은 소고기와 정향·팔각으로 내고, 고수와 라임은 기호대로 넣습니다. 4만~6만 동.",
      "en": "Hanoi mornings start with pho: beef broth scented with clove and star anise, coriander and lime added to taste. 40,000–60,000 dong.",
      "ja": "ハノイの朝は米麺で始まります。スープは牛肉とクローブ・八角で出し、コリアンダーとライムは好みで入れます。 4万～6万ドン。",
      "zh": "河内的早晨从河粉开始。汤由牛肉、丁香和八角制成，并根据需要添加香菜和酸橙。 40,000-60,000 盾。"
     },
     "photo": "th-food"
    },
    {
     "phase": "morning",
     "time": "08:30",
     "name": {
      "ko": "시장에서 반미",
      "en": "Banh mi at the market",
      "ja": "市場でバインミー",
      "zh": "市场上的 越南法棍"
     },
     "q": "banh mi stall Hanoi",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "바게트에 파테·고기·오이·절인 무·고수를 넣습니다. 사 먹으면서 시장을 한 바퀴 돌면 아침 시장의 속도를 알게 됩니다.",
      "en": "Baguette with pâté, pork, cucumber, pickled daikon and coriander. Eat it while walking the market and you learn the speed of a Hanoi morning.",
      "ja": "バゲットにパテ・肉・キュウリ・マリネ大根・コリアンダーを入れます。買いながら市場を一周すると、朝の市場の速度を知ることができます。",
      "zh": "将肉酱、肉、黄瓜、腌萝卜和香菜加入法棍面包中。如果你一边买东西、一边吃东西，在市场里走一圈，你就会了解早市的节奏。"
     },
     "photo": "th-food"
    },
    {
     "phase": "morning",
     "time": "10:00",
     "name": {
      "ko": "커피와 과일",
      "en": "Coffee and fruit",
      "ja": "コーヒーと果物",
      "zh": "咖啡和水果"
     },
     "q": "cafe sua da Hanoi",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "카페 쓰어다(연유 커피) 한 잔과 망고·파파야 한 접시. 더위가 오기 전에 30분 쉬어 갑니다.",
      "en": "A ca phe sua da and a plate of mango or papaya — thirty minutes of shade before the heat.",
      "ja": "カフェ煮る（軟乳コーヒー）一杯とマンゴー・パパイヤ一皿。暑さが来る前に30分休んでください。",
      "zh": "一杯Cafe Tsuoda（加炼乳的咖啡）和一盘芒果和木瓜。在炎热天气到来之前，让我们休息 30 分钟。"
     },
     "photo": "th-cafe"
    },
    {
     "phase": "lunch",
     "time": "11:45",
     "name": {
      "ko": "분짜 점심",
      "en": "Bun cha lunch",
      "ja": "パンランチ",
      "zh": "面包茶午餐"
     },
     "q": "bun cha Hanoi",
     "move": {
      "ko": "그랩 10분",
      "en": "Grab 10 min",
      "ja": "グラブ10分",
      "zh": "抓紧10分钟"
     },
     "desc": {
      "ko": "숯불 돼지고기를 국물에 적셔 쌀면·채소와 함께 먹습니다. 6만~8만 동. 점심시간에는 자리가 없으니 조금 일찍 가세요.",
      "en": "Grilled pork dipped in broth with noodles and herbs — 60,000–80,000 dong. Tables fill at noon, so go early.",
      "ja": "炭火豚肉をスープに浸し、米綿・野菜と一緒に食べます。 6万～8万ドン。ランチタイムには席がないので少し早めに行ってください。",
      "zh": "将炭烤猪肉浸泡在肉汤中，与米粉和蔬菜一起食用。 60,000-80,000 盾。午餐时间没有座位，所以要早点去。"
     },
     "photo": "th-food"
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "중부의 국수 — 미꽝",
      "en": "Mi quang, the centre's noodle",
      "ja": "中部の麺 — ミカン",
      "zh": "中央面条 — My Quang"
     },
     "q": "mi quang Da Nang",
     "move": {
      "ko": "그랩 (또는 이동)",
      "en": "Grab (transfer)",
      "ja": "グラブ（または移動）",
      "zh": "抓住（或移动）"
     },
     "desc": {
      "ko": "강황 국수에 새우·돼지고기·땅콩·찹쌀 크래커를 올립니다. 국물이 적어 비빔에 가깝습니다. 5만~7만 동.",
      "en": "Turmeric noodles with prawns, pork, peanuts and a sesame cracker; barely any broth, closer to a dry noodle. 50,000–70,000 dong.",
      "ja": "ウコン麺にエビ・豚肉・ピーナッツ・もち米クラッカーを載せます。スープが少なくビビンに近い。 5万～7万ドン。",
      "zh": "在姜黄面上放上虾、猪肉、花生和糯米饼。肉汤较少，所以更接近拌饭。 50,000-70,000 盾。"
     },
     "photo": "th-food"
    },
    {
     "phase": "evening",
     "time": "18:00",
     "name": {
      "ko": "저녁 — 게와 구이",
      "en": "Crab and grills for dinner",
      "ja": "夕方 — カニと焼き",
      "zh": "晚餐——烤螃蟹"
     },
     "q": "grilled seafood Vietnam",
     "move": {
      "ko": "그랩 + 도보",
      "en": "Grab + walk",
      "ja": "グラブ+徒歩",
      "zh": "抓取 + 步行"
     },
     "desc": {
      "ko": "남부의 저녁은 해산물 구이와 게 요리입니다. 무게로 주문하고 값을 확인한 뒤, 맥주 한 잔과 함께. 1인 20만~30만 동.",
      "en": "A southern dinner is grilled seafood and crab, ordered by weight with the price agreed, and a cold beer. 200,000–300,000 dong a head.",
      "ja": "南部の夕食はシーフード焼きとかに料理です。重量で注文し、値を確認した後、ビールのガラスと一緒に。 1人20万～30万ドン。",
      "zh": "南方晚餐包括烤海鲜和螃蟹。按重量订购，查看价格，然后喝一杯啤酒。每人20万-30万盾。"
     },
     "photo": "th-food"
    },
    {
     "phase": "return",
     "time": "21:00",
     "name": {
      "ko": "야시장 디저트",
      "en": "Night-market dessert",
      "ja": "ナイトマーケットのデザート",
      "zh": "夜市甜品"
     },
     "q": "Vietnamese dessert che",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "쩨(che)는 코코넛 밀크에 콩·젤리·과일을 넣은 달콤한 디저트입니다. 2만~3만 동으로 하루를 닫습니다.",
      "en": "Che — coconut milk with beans, jelly and fruit — closes the day for 20,000–30,000 dong.",
      "ja": "チェはココナッツミルクに豆・ゼリー・フルーツを入れた甘いデザートです。 2万～3万ドンで一日を閉めます。",
      "zh": "Che 是一种用豆子、果冻和水果在椰奶中制成的甜点。当天收盘价为 20,000-30,000 盾。"
     }
    }
   ]
  },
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
     "ko": "포 (쌀국수)",
     "en": "Pho",
     "ja": "ぽ(米麺)",
     "zh": "河粉（米粉）"
    },
    "note": {
     "ko": "4만~6만 동. 고수는 빼 달라고 해도 됩니다.",
     "en": "40,000–60,000 dong; ask without coriander if you like.",
     "ja": "4万～6万ドン。固守は除くようにしてもいいです。",
     "zh": "40,000-60,000 盾。你可以要求把香菜去掉。"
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
     "ko": "분짜 · 미꽝",
     "en": "Bun cha & mi quang",
     "ja": "ブンチャー・ミークアン",
     "zh": "邦贾·广南面"
    },
    "note": {
     "ko": "북쪽은 분짜, 중부는 미꽝. 5만~8만 동.",
     "en": "Bun cha in the north, mi quang in the centre — 50,000–80,000 dong.",
     "ja": "北側は盆地、中部はミークアン。 5万～8万ドン。",
     "zh": "北部有Buncha，中部有Mi Quang。 50,000 至 80,000 盾。"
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
     "ko": "카페 쓰어다",
     "en": "Ca phe sua da",
     "ja": "カフェを書く",
     "zh": "写一家咖啡馆"
    },
    "note": {
     "ko": "연유 커피. 2만~3만 동.",
     "en": "Condensed-milk coffee, 20,000–30,000 dong.",
     "ja": "ミルクコーヒー。 2万～3万ドン。",
     "zh": "炼乳咖啡。 20,000-30,000 盾。"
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
     "ko": "해산물 구이 · 게",
     "en": "Grilled seafood & crab",
     "ja": "シーフード焼き・カニ",
     "zh": "烤海鲜·螃蟹"
    },
    "note": {
     "ko": "무게로 주문, 값 확인. 1인 20만~30만 동.",
     "en": "Ordered by weight — 200,000–300,000 dong a head.",
     "ja": "重量で注文、値を確認。 1人20万～30万ドン。",
     "zh": "按重量订购，检查价值。每人20万-30万盾。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "물",
     "en": "Water",
     "ja": "水",
     "zh": "水"
    },
    "v": {
     "ko": "끓인 물이나 생수를 드세요. 수돗물은 마시지 않습니다.",
     "en": "Drink boiled or bottled water; not from the tap.",
     "ja": "沸騰したお湯やミネラルウォーターをお召し上がりください。水道水は飲みません。",
     "zh": "喝开水或瓶装水。我不喝自来水。"
    }
   },
   {
    "k": {
     "ko": "값",
     "en": "Prices",
     "ja": "値",
     "zh": "值"
    },
    "v": {
     "ko": "해산물은 무게로 팔기 때문에 주문 전에 1kg 가격을 확인하세요.",
     "en": "Seafood is sold by weight — confirm the price per kilo before ordering.",
     "ja": "シーフードは重量で販売されていますので、ご注文前に1kgの価格をご確認ください。",
     "zh": "海鲜是按重量出售的，所以点餐前请先确认一下1公斤的价格。"
    }
   },
   {
    "k": {
     "ko": "매운맛",
     "en": "Heat",
     "ja": "辛い味",
     "zh": "辣"
    },
    "v": {
     "ko": "고추와 소스는 따로 달라고 하면 조절됩니다.",
     "en": "Ask for chilli and sauce on the side and you control the heat.",
     "ja": "唐辛子とソースは別にしてもらうと調節されます。",
     "zh": "如果您单独要求，辣椒和酱汁可以调整。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-food",
    "cap": {
     "ko": "포 보 한 그릇",
     "en": "A bowl of pho bo",
     "ja": "ポボハンボウル",
     "zh": "一碗河粉"
    }
   },
   {
    "file": "hanoi-p4",
    "cap": {
     "ko": "36거리의 아침",
     "en": "Morning in the Old Quarter",
     "ja": "36通りの朝",
     "zh": "36街的早晨"
    }
   },
   {
    "file": "hcmc-p2",
    "cap": {
     "ko": "시장의 식당가",
     "en": "Food stalls at the market",
     "ja": "市場のレストラン",
     "zh": "市场里的餐馆"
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
   }
  ],
  "tip": {
   "ko": "위생이 걱정되면 사람이 많은 집을 고르세요. 회전이 빠른 집이 재료가 신선합니다.",
   "en": "If hygiene worries you, choose the busiest stall: fast turnover means fresh food.",
   "ja": "衛生が気になったら、人が多い家を選んでください。回転が速い家が材料が新鮮です。",
   "zh": "如果注重卫生，就选择人多的房子。食材很新鲜，因为食物周转很快。"
  }
 },
 {
  "id": "cafe",
  "emoji": "☕",
  "tint": "#A9714B",
  "name": {
   "ko": "에그커피와 감성 카페",
   "en": "Egg coffee & café corners",
   "ja": "エッグコーヒーと感性カフェ",
   "zh": "鸡蛋咖啡和情感咖啡馆"
  },
  "sub": {
   "ko": "에그커피 · 소금커피 · 골목 카페",
   "en": "Egg coffee, salted coffee, lane cafés",
   "ja": "エッグコーヒー・塩コーヒー・路地カフェ",
   "zh": "鸡蛋咖啡·盐咖啡·巷子咖啡馆"
  },
  "tag": {
   "ko": "커피로 하루를 천천히 흘려보내는 코스",
   "en": "A day that moves at the speed of a coffee",
   "ja": "コーヒーで一日をゆっくり流すコース",
   "zh": "用咖啡让一天慢慢过去的套餐"
  },
  "intro": {
   "ko": "베트남은 세계에서 커피를 가장 많이 마시는 나라 중 하나이고, 마시는 방식도 독특합니다. 연유를 넣은 카페 쓰어다, 노른자를 거품처럼 올린 에그커피, 소금을 넣은 소금커피가 대표입니다. 이 코스는 하노이의 오래된 카페에서 시작해 골목 카페를 두어 곳 들르고, 해 질 무렵 옥상 카페에서 하루를 마무리합니다. 한 곳에 40분씩 앉아 있어도 하루가 됩니다.",
   "en": "Vietnam is one of the world's great coffee countries, and it drinks coffee its own way: ca phe sua da with condensed milk, egg coffee with a whipped yolk cap, salted coffee. Start in an old Hanoi café, drop into a couple of lane cafés, and finish on a rooftop at dusk. Forty minutes at each and the day is made.",
   "ja": "ベトナムは世界でコーヒーを最も多く飲む国の一つであり、飲み方もユニークです。軟乳を入れたカフェを使って、黄身を泡立てたエッグコーヒー、塩を入れた塩コーヒーが代表です。このコースは、ハノイの古いカフェで始まり、路地カフェを置く場所に立ち寄り、夕暮れ時の屋上カフェで一日を終えます。一箇所に40分ずつ座っていても一日になります。",
   "zh": "越南是世界上喝咖啡最多的国家之一，其饮用方法也很独特。代表产品有炼乳咖啡tsouda、蛋黄泡沫咖啡、加盐的盐咖啡等。课程从河内的一家老咖啡馆开始，在几家小巷咖啡馆停留，并在日落时分在屋顶咖啡馆结束一天的行程。即使在一个地方坐 40 分钟也能度过一天。"
  },
  "transport": {
   "ko": "도보 + 그랩",
   "en": "On foot + Grab",
   "ja": "徒歩+グラブ",
   "zh": "步行+抓取"
  },
  "duration": {
   "ko": "약 9시간",
   "en": "About 9 hours",
   "ja": "約9時間",
   "zh": "约9小时"
  },
  "hub": {
   "ko": "하노이 호안끼엠 호수",
   "en": "Hoan Kiem Lake, Hanoi",
   "ja": "ハノイ ホアンキエム湖",
   "zh": "河内 还剑湖",
   "q": "Hoan Kiem Lake Hanoi",
   "note": {
    "ko": "호수 주변에 오래된 카페가 모여 있습니다. 오전 9시 이전에 가면 창가 자리를 잡기 쉽습니다.",
    "en": "The old cafés cluster around the lake; before nine you can still get a window seat.",
    "ja": "湖の周りに古いカフェが集まっています。午前9時前に行くと窓辺の席をとりやすくなります。",
    "zh": "老咖啡馆聚集在湖边。如果你早上9点之前去，很容易就能找到靠窗的座位。"
   }
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "오전",
    "en": "Mornings",
    "ja": "午前",
    "zh": "早上"
   },
   {
    "ko": "옥상 카페",
    "en": "Rooftops",
    "ja": "屋上カフェ",
    "zh": "屋顶咖啡馆"
   }
  ],
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "에그커피 골목",
     "en": "Egg-coffee lane",
     "ja": "エッグコーヒーの路地",
     "zh": "鸡蛋咖啡巷"
    },
    "q": "egg coffee Hanoi",
    "note": {
     "ko": "2층 카페가 많습니다. 계단이 좁으니 가방을 잘 챙기세요.",
     "en": "Mostly second-floor cafés with narrow stairs — mind your bag.",
     "ja": "2階カフェが多いです。階段が狭いので、バッグをよく手に入れてください。",
     "zh": "二楼有很多咖啡馆。楼梯比较窄，所以要带好行李。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "호안끼엠 호수 카페",
     "en": "Hoan Kiem lakeside cafés",
     "ja": "ホアンキエム湖カフェ",
     "zh": "还剑湖咖啡馆"
    },
    "q": "cafe Hoan Kiem Lake",
    "note": {
     "ko": "호수를 보는 창가 자리가 인기입니다.",
     "en": "Window seats over the lake go first.",
     "ja": "湖を見る窓際席が人気です。",
     "zh": "俯瞰湖景的靠窗座位很受欢迎。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "호이안 강변 카페",
     "en": "Hoi An riverside cafés",
     "ja": "ホイアンリバーサイドカフェ",
     "zh": "会安河畔咖啡馆"
    },
    "q": "Hoi An riverside cafe",
    "note": {
     "ko": "랜턴이 켜지는 18시 이후가 가장 예쁩니다.",
     "en": "Best after six, when the lanterns come on.",
     "ja": "ランタンが点灯する18時以降が最もきれいです。",
     "zh": "18：00点灯后最美。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "호치민 카페 아파트",
     "en": "The Cafe Apartments",
     "ja": "ホーチミンカフェアパートメント",
     "zh": "胡志明咖啡厅公寓"
    },
    "q": "Cafe Apartment Ho Chi Minh City",
    "note": {
     "ko": "층마다 다른 카페·가게. 엘리베이터 대신 계단을 쓰세요.",
     "en": "A different café or shop per floor; take the stairs.",
     "ja": "階ごとに異なるカフェ・お店。エレベーターの代わりに階段を使ってください。",
     "zh": "每层楼都有不同的咖啡馆和商店。走楼梯而不是乘电梯。"
    }
   },
   {
    "region": "island",
    "name": {
     "ko": "푸꾸옥 해변 카페",
     "en": "Phu Quoc beach cafés",
     "ja": "フーコックビーチカフェ",
     "zh": "富国岛海滩咖啡馆"
    },
    "q": "beach cafe Phu Quoc",
    "note": {
     "ko": "선베드와 함께 커피를 마실 수 있습니다.",
     "en": "Coffee with a sunbed.",
     "ja": "サンベッドと一緒にコーヒーを飲むことができます。",
     "zh": "您可以在日光浴床上喝咖啡。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "아침 에그커피, 저녁 옥상 카페",
    "en": "Egg coffee, then a rooftop",
    "ja": "朝のエッグコーヒー、夕方の屋上カフェ",
    "zh": "早上喝鸡蛋咖啡，晚上喝屋顶咖啡馆"
   },
   "meta": {
    "ko": "6곳 · 약 9시간 · 도보 4km",
    "en": "6 stops · about 9 hours · 4 km on foot",
    "ja": "6ヶ所・約9時間・徒歩4km",
    "zh": "6 个地点，约 9 小时，步行 4 公里"
   },
   "steps": [
    {
     "phase": "start",
     "time": "09:00",
     "name": {
      "ko": "에그커피",
      "en": "Egg coffee",
      "ja": "エッグコーヒー",
      "zh": "鸡蛋咖啡"
     },
     "q": "Cafe Giang egg coffee Hanoi",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "노른자와 연유를 거품처럼 올린 커피. 뜨겁게 나오면 숟가락으로 거품부터 먹습니다. 3만~4만 동.",
      "en": "Whipped yolk and condensed milk over strong coffee — eat the foam with a spoon first. 30,000–40,000 dong.",
      "ja": "卵黄と軟乳を泡立てたコーヒー。熱く出るとスプーンで泡から食べます。 3万～4万ドン。",
      "zh": "咖啡上面有蛋黄和炼乳，就像泡沫一样。出来后趁热先用勺子吃泡沫。 30,000-40,000 盾。"
     },
     "photo": "th-cafe"
    },
    {
     "phase": "morning",
     "time": "10:30",
     "name": {
      "ko": "호수 산책과 두 번째 커피",
      "en": "Lake walk and a second cup",
      "ja": "湖の散歩と2番目のコーヒー",
      "zh": "湖边漫步和第二杯咖啡"
     },
     "q": "Hoan Kiem Lake Hanoi",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "호수를 한 바퀴 돌고 창가 카페에 앉습니다. 사람 구경이 이 도시의 절반입니다.",
      "en": "One lap of the lake, then a window seat. Watching people is half of this city.",
      "ja": "湖を一周して窓辺のカフェに座ります。人口径はこの街の半分です。",
      "zh": "我绕湖散步，坐在靠窗的咖啡馆里。这座城市的一半都是在观看的人。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:30",
     "name": {
      "ko": "점심과 카페",
      "en": "Lunch and a café",
      "ja": "ランチとカフェ",
      "zh": "午餐和咖啡馆"
     },
     "q": "bun cha Hanoi",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "가벼운 점심 뒤에는 카페에서 40분. 베트남 카페는 오래 앉아 있어도 눈치를 주지 않습니다.",
      "en": "A light lunch, then forty minutes in a café. Nobody hurries you out of a Vietnamese café.",
      "ja": "軽いランチの後はカフェで40分。ベトナムのカフェは長く座っていても気づかない。",
      "zh": "享用简单的午餐后，您可以在咖啡馆度过 40 分钟。在越南咖啡馆里，即使你坐的时间很长，人们也不会注意到你。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:30",
     "name": {
      "ko": "골목 카페",
      "en": "A lane café",
      "ja": "路地カフェ",
      "zh": "胡同咖啡馆"
     },
     "q": "Hanoi cafe old quarter",
     "move": {
      "ko": "그랩 10분",
      "en": "Grab 10 min",
      "ja": "グラブ10分",
      "zh": "抓紧10分钟"
     },
     "desc": {
      "ko": "36거리의 좁은 골목 카페는 2층 창밖으로 지붕과 빨래가 보입니다. 카페 무이(소금커피)를 한 잔.",
      "en": "Second-floor windows in the Old Quarter show rooftops and laundry. Order a ca phe muoi — salted coffee.",
      "ja": "36通りの狭い路地カフェは2階窓の外に屋根と洗濯物が見えます。カフェムイ（塩コーヒー）を一杯。",
      "zh": "在36街的窄巷咖啡馆里，从二楼的窗户就可以看到屋顶和洗衣房。一杯Cafe Mui（盐咖啡）。"
     }
    },
    {
     "phase": "evening",
     "time": "17:30",
     "name": {
      "ko": "옥상 카페",
      "en": "Rooftop café",
      "ja": "屋上カフェ",
      "zh": "屋顶咖啡馆"
     },
     "q": "rooftop cafe Hanoi",
     "move": {
      "ko": "그랩 12분",
      "en": "Grab 12 min",
      "ja": "グラブ 12分",
      "zh": "抓紧12分钟"
     },
     "desc": {
      "ko": "해 질 무렵 옥상에 올라가면 도시가 붉게 물듭니다. 노을 시간은 30분뿐이니 30분 전에 도착하세요.",
      "en": "Up on a roof at sunset the city turns red. The good light lasts half an hour — arrive before it.",
      "ja": "夕暮れ時に屋上に登ると、街は赤く染まります。遊ぶ時間は30分だけなので、30分前に到着してください。",
      "zh": "如果你在日落时登上屋顶，整座城市都会变成红色。距离日落只有30分钟，所以请提前30分钟到达。"
     }
    },
    {
     "phase": "return",
     "time": "19:30",
     "name": {
      "ko": "저녁과 마무리",
      "en": "Dinner and a last cup",
      "ja": "夕方と仕上げ",
      "zh": "晚餐和结束"
     },
     "q": "Hanoi Old Quarter",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "가벼운 저녁 뒤 마지막 한 잔은 코코넛 커피나 카페 쓰어다. 밤 10시면 카페가 하나둘 닫습니다.",
      "en": "A light dinner, then one last coconut coffee or ca phe sua da. Cafés close around ten.",
      "ja": "軽い夕方の後、最後の一杯はココナッツコーヒーやカフェを使う。夜10時、カフェは1、2つ閉まります。",
      "zh": "简单的晚餐后，最后一杯是椰子咖啡或咖啡厅咖啡。晚上10点，咖啡馆一家又一家关门。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早上"
    },
    "emoji": "☕",
    "dish": {
     "ko": "에그커피 · 반미",
     "en": "Egg coffee & banh mi",
     "ja": "エッグコーヒー・バインミー",
     "zh": "鸡蛋咖啡·越南法棍"
    },
    "note": {
     "ko": "3만~5만 동.",
     "en": "30,000–50,000 dong.",
     "ja": "3万～5万ドン。",
     "zh": "30,000-50,000 盾。"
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
     "ko": "가벼운 분짜",
     "en": "A light bun cha",
     "ja": "軽めのブンチャー",
     "zh": "轻本查"
    },
    "note": {
     "ko": "5만~7만 동.",
     "en": "50,000–70,000 dong.",
     "ja": "5万～7万ドン。",
     "zh": "50,000-70,000 盾。"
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
     "ko": "4만~5만 동.",
     "en": "40,000–50,000 dong.",
     "ja": "4万～5万ドン。",
     "zh": "40,000-50,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍰",
    "dish": {
     "ko": "카페 디저트",
     "en": "Café dessert",
     "ja": "カフェデザート",
     "zh": "咖啡馆甜点"
    },
    "note": {
     "ko": "바인 플란(커스터드)과 커피. 5만 동 안팎.",
     "en": "Flan and coffee, around 50,000 dong.",
     "ja": "バインフラン（カスタード）とコーヒー。 5万ドンの内外。",
     "zh": "藤果馅饼（蛋奶冻）和咖啡。 5万盾左右。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "카페 예절",
     "en": "Café manners",
     "ja": "カフェ礼節",
     "zh": "咖啡馆礼仪"
    },
    "v": {
     "ko": "오래 앉아 있어도 되지만, 자리가 좁으면 한 잔 더 시키는 것이 예의입니다.",
     "en": "Lingering is fine; in a small room, ordering another cup is the courtesy.",
     "ja": "長く座っていてもいいのですが、席が狭ければさらに一杯にするのが礼儀です。",
     "zh": "可以坐很长时间，但如果座位有限，多点一杯饮料是有礼貌的。"
    }
   },
   {
    "k": {
     "ko": "얼음",
     "en": "Ice",
     "ja": "氷",
     "zh": "冰"
    },
    "v": {
     "ko": "얼음은 대부분 정수로 만듭니다. 길거리 얼음이 걱정되면 얼음 없이 주문하세요.",
     "en": "Most ice is made from filtered water; ask for no ice if you would rather not risk street ice.",
     "ja": "氷はほとんど整数で作られています。路上で氷が気になる場合は、氷なしで注文してください。",
     "zh": "冰主要由纯净水制成。如果您担心街上有冰，可以点不加冰的。"
    }
   },
   {
    "k": {
     "ko": "와이파이",
     "en": "Wi-fi",
     "ja": "Wi-Fi",
     "zh": "无线上网"
    },
    "v": {
     "ko": "카페 대부분이 무료 와이파이를 제공합니다.",
     "en": "Most cafés have free wi-fi.",
     "ja": "カフェのほとんどは無料のWi-Fiを提供しています。",
     "zh": "大多数咖啡馆都提供免费无线网络连接。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-cafe",
    "cap": {
     "ko": "에그커피 한 잔",
     "en": "A cup of egg coffee",
     "ja": "エッグコーヒー1杯",
     "zh": "一杯鸡蛋咖啡"
    }
   },
   {
    "file": "hanoi-p3",
    "cap": {
     "ko": "성당 앞 카페 골목",
     "en": "The café lanes by the cathedral",
     "ja": "大聖堂の前のカフェの路地",
     "zh": "大教堂前的咖啡馆小巷"
    }
   },
   {
    "file": "hanoi-cover",
    "cap": {
     "ko": "호수와 카페",
     "en": "The lake and its cafés",
     "ja": "湖とカフェ",
     "zh": "湖和咖啡馆"
    }
   },
   {
    "file": "hcmc-p4",
    "cap": {
     "ko": "저녁의 골목",
     "en": "A lane in the evening",
     "ja": "夕方の路地",
     "zh": "傍晚的小巷"
    }
   }
  ],
  "tip": {
   "ko": "에그커피는 뜨거울 때 거품이 가장 좋습니다. 식으면 비린 맛이 나니 천천히, 그러나 오래 두지는 마세요.",
   "en": "Egg coffee is at its best hot; cooled, the foam turns. Drink slowly but do not let it sit.",
   "ja": "エッグコーヒーは熱いときに泡が最高です。冷やしたら、ビリン味が出るのでゆっくり、しかし長く置かないでください。",
   "zh": "鸡蛋咖啡热时起泡效果最好。冷却后有腥味，所以要慢慢地做，但不要太久。"
  }
 },
 {
  "id": "night",
  "emoji": "🏮",
  "tint": "#B05A78",
  "name": {
   "ko": "야시장과 랜턴 야경",
   "en": "Night markets & lanterns",
   "ja": "ナイトマーケットとランタンの夜景",
   "zh": "夜市和灯笼夜景"
  },
  "sub": {
   "ko": "호이안 랜턴 · 용다리 · 부이비엔",
   "en": "Hoi An lanterns, Dragon Bridge, Bui Vien",
   "ja": "ホイアンランタン・龍橋・ブイビエン",
   "zh": "会安灯笼·龙桥·碧文"
  },
  "tag": {
   "ko": "해가 지면 시작되는 베트남의 하루",
   "en": "Vietnam's day starts when the sun drops",
   "ja": "太陽の下で始まるベトナムの日",
   "zh": "越南的一天从日落开始"
  },
  "intro": {
   "ko": "베트남의 밤은 낮보다 활기가 있습니다. 호이안은 해가 지면 등불이 켜지고, 다낭의 용다리는 주말 밤에 불을 뿜고, 호치민의 부이비엔은 새벽까지 시끄럽습니다. 이 코스는 오후 늦게 시작해 자정 전에 끝납니다. 낮에 더위에 지쳤다면 이 코스만 따로 해도 좋습니다.",
   "en": "Vietnamese nights are livelier than the days. Hoi An lights its lanterns at dusk, the Da Nang dragon breathes fire on weekend nights, and Bui Vien in Saigon is loud until dawn. This course starts late in the afternoon and ends before midnight — a good stand-alone if the heat has worn you out.",
   "ja": "ベトナムの夜は昼よりも活気があります。ホイアンは日が沈むとランタンが点灯し、ダナンのドラゴンは週末の夜に火を吹き、ホーチミンのブイビエンは夜明けまで騒々しいです。このコースは午後遅く始まり、深夜前に終了します。日中暑さに疲れたらこのコースだけを別にしてもいいです。",
   "zh": "越南的夜晚比白天更加热闹。会安的灯笼会在日落时分亮起，岘港的龙桥在周末晚上灯火通明，胡志明市的碧文街则喧闹到黎明。该课程在下午晚些时候开始，在午夜之前结束。如果你厌倦了白天的炎热，你可以单独学习这门课程。"
  },
  "transport": {
   "ko": "그랩 + 도보",
   "en": "Grab + on foot",
   "ja": "グラブ+徒歩",
   "zh": "抓取 + 步行"
  },
  "duration": {
   "ko": "약 7시간",
   "en": "About 7 hours",
   "ja": "約7時間",
   "zh": "约7小时"
  },
  "hub": {
   "ko": "다낭 한강 동쪽",
   "en": "East bank of the Han River, Da Nang",
   "ja": "ダナン ハン川の東岸",
   "zh": "岘港 韩江东岸",
   "q": "Dragon Bridge Da Nang",
   "note": {
    "ko": "해 질 무렵 시작해 용다리 쇼(토·일 21시)를 보고 호이안으로 넘어가는 순서가 좋습니다.",
    "en": "Start at dusk, catch the dragon show (Sat–Sun, 9 p.m.), then cross to Hoi An.",
    "ja": "夕暮れ頃から始まり、龍橋ショー（土・日21時）を見てホイアンに進む順番が良いです。",
    "zh": "最好在日落时分出发，观看龙桥表演（周六和周日 21:00），然后前往会安。"
   }
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "주말 불쇼",
    "en": "Weekend fire show",
    "ja": "週末のブルショー",
    "zh": "周末消防表演"
   },
   {
    "ko": "보름 랜턴",
    "en": "Full-moon lanterns",
    "ja": "ボルムランタン",
    "zh": "满月灯笼"
   }
  ],
  "places": [
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "호이안 야시장",
     "en": "Hoi An night market",
     "ja": "ホイアンナイトマーケット",
     "zh": "会安夜市"
    },
    "q": "Hoi An Night Market",
    "note": {
     "ko": "18시부터 등불이 켜집니다. 강에 등불 배를 띄우는 체험 3만 동.",
     "en": "Lanterns from six; floating one on the river costs 30,000 dong.",
     "ja": "18時からランタンが点灯します。川にランタン船を浮かべる体験3万ドン。",
     "zh": "灯光将于18:00开始亮灯。 30,000盾体验在河上漂浮的灯笼船。"
    }
   },
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "용다리",
     "en": "Dragon Bridge",
     "ja": "龍橋",
     "zh": "龙桥"
    },
    "q": "Dragon Bridge Da Nang",
    "note": {
     "ko": "토·일 21시 불·물 쇼. 15분 전에 도착하세요.",
     "en": "Fire and water at nine on Sat–Sun; arrive fifteen minutes early.",
     "ja": "土・日21時火・水ショー。 15分前に到着してください。",
     "zh": "周六和周日 21:00 举行火与水表演。请提前15分钟到达。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "하노이 주말 야시장",
     "en": "Hanoi weekend night market",
     "ja": "ハノイ週末ナイトマーケット",
     "zh": "河内周末夜市"
    },
    "q": "Hanoi weekend night market Hang Dao",
    "note": {
     "ko": "금·토·일 저녁에 항다오 거리가 보행자 거리가 됩니다.",
     "en": "Hang Dao becomes a walking street on Fri–Sun evenings.",
     "ja": "金・土・日の夕方に杭田尾通りが歩行者通りとなります。",
     "zh": "每逢周五、周六、周日晚上，航道街就变成步行街。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "부이비엔 거리",
     "en": "Bui Vien street",
     "ja": "ブイビエン通り",
     "zh": "碧文街"
    },
    "q": "Bui Vien Walking Street",
    "note": {
     "ko": "밤 10시 이후가 가장 붐빕니다.",
     "en": "Busiest after ten.",
     "ja": "夜10時以降が一番混んでいます。",
     "zh": "晚上10点以后是最拥挤的。"
    }
   },
   {
    "region": "island",
    "name": {
     "ko": "푸꾸옥 딘꺼우 야시장",
     "en": "Dinh Cau night market",
     "ja": "フーコックディンコウナイトマーケット",
     "zh": "富国岛亭丘夜市"
    },
    "q": "Dinh Cau Night Market Phu Quoc",
    "note": {
     "ko": "해산물 구이와 진주·후추 가게가 함께 있습니다.",
     "en": "Grilled seafood alongside pearls and pepper.",
     "ja": "シーフード焼きと真珠・胡椒のお店が一緒にあります。",
     "zh": "还有海鲜烧烤店和珍珠胡椒店。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "노을, 랜턴, 야시장",
    "en": "Sunset, lanterns, market",
    "ja": "夕焼け、ランタン、ナイトマーケット",
    "zh": "日落、灯笼、夜市"
   },
   "meta": {
    "ko": "7곳 · 약 7시간 · 밤 이동 2회",
    "en": "7 stops · about 7 hours · two night transfers",
    "ja": "7か所・約7時間・夜移動2回",
    "zh": "7 个地点，约 7 小时，2 晚行程"
   },
   "steps": [
    {
     "phase": "start",
     "time": "16:30",
     "name": {
      "ko": "한강 노을",
      "en": "Sunset on the Han River",
      "ja": "漢江の夕焼け",
      "zh": "汉江日落"
     },
     "q": "Han River Da Nang sunset",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "다낭 한강변에서 해가 진 뒤 다리에 불이 들어옵니다. 강변 카페에서 한 잔 하며 기다리면 좋습니다.",
      "en": "On the Han River bank the bridge lights come on after sunset. Wait for it from a riverside café.",
      "ja": "ダナン漢江辺で日が沈んだ後、橋に火が入ってきます。川辺のカフェで一杯で待つといいです。",
      "zh": "太阳落山后，岘港的汉江上的桥梁亮起了灯光。在等待的时候，到河边的咖啡馆喝一杯也是个好主意。"
     },
     "photo": "danang-cover"
    },
    {
     "phase": "evening",
     "time": "18:00",
     "name": {
      "ko": "호이안으로",
      "en": "To Hoi An",
      "ja": "ホイアンへ",
      "zh": "前往 会安"
     },
     "q": "Hoi An Ancient Town",
     "move": {
      "ko": "그랩 35분",
      "en": "Grab 35 min",
      "ja": "グラブ35分",
      "zh": "抓紧35分钟"
     },
     "desc": {
      "ko": "해가 진 뒤 호이안으로 넘어갑니다. 낮보다 사람이 많지만 등불 덕분에 골목이 더 밝습니다.",
      "en": "Cross to Hoi An after dark. More people than by day, but the lanterns make the lanes brighter.",
      "ja": "太陽の後、ホイアンに進みます。日よりも人が多いですが、ランタンのおかげで路地が明るいです。",
      "zh": "太阳落山后，我们前往会安。人比白天多，但巷子里因为灯笼的缘故显得更加明亮。"
     }
    },
    {
     "phase": "evening",
     "time": "18:40",
     "name": {
      "ko": "호이안 랜턴 골목",
      "en": "Hoi An lantern lanes",
      "ja": "ホイアンランタン路地",
      "zh": "会安灯笼巷"
     },
     "q": "Hoi An lanterns night",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "안호이 다리와 강변에 오색 등불이 걸립니다. 보름에는 강에 등불을 띄우는 사람이 특히 많습니다.",
      "en": "Lanterns in every colour hang along the An Hoi bridge and the riverbank. On the full moon the river is thick with floating lights.",
      "ja": "アンホイ橋と川辺に五色の灯りがかかります。ボルムには川に灯りを浮かべる人が特に多いです。",
      "zh": "安会大桥和河边都挂满了五色灯笼。满月的时候，河上放灯笼的人特别多。"
     },
     "photo": "th-night"
    },
    {
     "phase": "evening",
     "time": "19:30",
     "name": {
      "ko": "야시장 저녁",
      "en": "Night-market dinner",
      "ja": "ナイトマーケットディナー",
      "zh": "夜市晚餐"
     },
     "q": "Hoi An Night Market",
     "move": {
      "ko": "도보 6분",
      "en": "Walk 6 min",
      "ja": "徒歩6分",
      "zh": "步行6分钟"
     },
     "desc": {
      "ko": "야시장 좌판에서 꼬치구이·반미·까오러우를 조금씩. 앉을 자리는 골목 안쪽이 덜 붐빕니다.",
      "en": "Skewers, banh mi and cao lau in small portions from the stalls. Seats deeper in the lane are less crowded.",
      "ja": "夜市場座板で串焼き・バインミー・カオラウを少しずつ。座る席は路地の内側があまり混雑していません。",
      "zh": "夜市摊位上有一点烤串、越南三明治和曹刘。巷子里的座位区人烟稀少。"
     },
     "photo": "th-night"
    },
    {
     "phase": "evening",
     "time": "20:40",
     "name": {
      "ko": "용다리 불쇼 (토·일)",
      "en": "Dragon Bridge fire show (Sat–Sun)",
      "ja": "龍橋ブルショー（土・日）",
      "zh": "龙桥火焰表演（周六/周日）"
     },
     "q": "Dragon Bridge Da Nang",
     "move": {
      "ko": "그랩 40분",
      "en": "Grab 40 min",
      "ja": "グラブ 40分",
      "zh": "抓紧40分钟"
     },
     "desc": {
      "ko": "토·일요일 21시, 용이 불과 물을 뿜습니다. 15분 전에 강 건너편에서 보면 전체가 한눈에 들어옵니다. 평일에는 조명만 켜집니다.",
      "en": "At nine on Saturday and Sunday the dragon breathes fire and water. From the far bank, fifteen minutes early, you see all of it. On weekdays it is lit but quiet.",
      "ja": "土・日曜日21時、龍がわずか水を吹きます。 15分前に川の向かいから見ると、全体が一目でわかります。平日は照明のみが点灯します。",
      "zh": "周六、周日21:00，龙喷火喷水。如果提前15分钟向河对岸看去，就能一览全貌。灯只在工作日打开。"
     },
     "photo": "danang-p1"
    },
    {
     "phase": "evening",
     "time": "22:00",
     "name": {
      "ko": "야시장 마무리",
      "en": "Last stop at the market",
      "ja": "ナイトマーケット仕上げ",
      "zh": "夜市结束"
     },
     "q": "Da Nang night market",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "다낭 야시장에서 코코넛 아이스크림이나 과일 한 접시로 마무리합니다. 11시면 대부분 닫습니다.",
      "en": "Finish at the Da Nang night market with coconut ice cream or a plate of fruit. Most stalls close by eleven.",
      "ja": "ダナンのナイトマーケットでココナッツアイスクリームやフルーツのプレートで仕上げます。 11時はほとんど閉じます。",
      "zh": "最后在岘港夜市享用一盘椰子冰淇淋或水果。最接近11点。"
     }
    },
    {
     "phase": "return",
     "time": "23:00",
     "name": {
      "ko": "숙소로",
      "en": "Back to the hotel",
      "ja": "宿泊施設へ",
      "zh": "前往住宿"
     },
     "q": "Da Nang",
     "move": {
      "ko": "그랩 12분",
      "en": "Grab 12 min",
      "ja": "グラブ 12分",
      "zh": "抓紧12分钟"
     },
     "desc": {
      "ko": "밤 11시 이후에는 그랩이 조금 늦게 잡힙니다. 미리 불러 두세요.",
      "en": "After eleven Grabs take longer — call one before you need it.",
      "ja": "夜11時以降、グラブは少し遅れて捕まえます。あらかじめ呼んでおいてください。",
      "zh": "晚上 11 点之后，Grab 才可以使用。请提前致电。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍢",
    "dish": {
     "ko": "야시장 꼬치구이",
     "en": "Market skewers",
     "ja": "ナイトマーケット串焼き",
     "zh": "夜市烤串"
    },
    "note": {
     "ko": "한 꼬치 1만~2만 동.",
     "en": "10,000–20,000 dong a skewer.",
     "ja": "一串1万～2万ドン。",
     "zh": "一根串的价格是10,000-20,000盾。"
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
     "ko": "3만~4만 동.",
     "en": "30,000–40,000 dong.",
     "ja": "3万～4万ドン。",
     "zh": "30,000-40,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "야식",
     "en": "Late",
     "ja": "夜食",
     "zh": "深夜小吃"
    },
    "emoji": "🍜",
    "dish": {
     "ko": "까오러우",
     "en": "Cao lau",
     "ja": "カオラウ",
     "zh": "曹楼"
    },
    "note": {
     "ko": "호이안에서만. 4만~6만 동.",
     "en": "Only in Hoi An — 40,000–60,000 dong.",
     "ja": "ホイアンでのみ。 4万～6万ドン。",
     "zh": "仅限会安。 40,000-60,000 盾。"
    }
   },
   {
    "slot": {
     "ko": "음료",
     "en": "Drink",
     "ja": "飲み物",
     "zh": "喝"
    },
    "emoji": "🍺",
    "dish": {
     "ko": "생맥주",
     "en": "Fresh beer",
     "ja": "生ビール",
     "zh": "生啤酒"
    },
    "note": {
     "ko": "한 잔 2만 동 안팎.",
     "en": "Around 20,000 dong a glass.",
     "ja": "一杯2万ドン前後。",
     "zh": "一杯饮料的价格约为20,000盾。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "소매치기",
     "en": "Pickpockets",
     "ja": "スリープ",
     "zh": "扒手"
    },
    "v": {
     "ko": "야시장처럼 붐비는 곳에서는 가방을 앞으로 메세요.",
     "en": "In crowds like the night market, wear your bag in front.",
     "ja": "ナイトマーケットのように混んでいる場所では、バッグを前に入れてください。",
     "zh": "在夜市等人流密集的地方，请携带行李前行。"
    }
   },
   {
    "k": {
     "ko": "귀환",
     "en": "Getting back",
     "ja": "帰還",
     "zh": "返回"
    },
    "v": {
     "ko": "밤 11시 이후에는 그랩 요금이 오릅니다.",
     "en": "Grab prices rise after eleven.",
     "ja": "夜11時以降はグラップ料金が上がります。",
     "zh": "晚上 11 点后 Grab 票价会上涨。"
    }
   },
   {
    "k": {
     "ko": "불쇼",
     "en": "Fire show",
     "ja": "ブルショー",
     "zh": "火表演"
    },
    "v": {
     "ko": "용다리 쇼는 토·일만. 우천 시 취소될 수 있습니다.",
     "en": "The dragon show runs Sat–Sun only, and rain can cancel it.",
     "ja": "龍橋ショーは土・日のみ。雨天時にキャンセルされることがあります。",
     "zh": "龙桥秀只在周六和周日举行。下雨时可能会取消。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-night",
    "cap": {
     "ko": "호이안의 밤",
     "en": "Hoi An at night",
     "ja": "ホイアンの夜",
     "zh": "会安夜"
    }
   },
   {
    "file": "danang-cover",
    "cap": {
     "ko": "용다리와 불꽃",
     "en": "The Dragon Bridge and fireworks",
     "ja": "龍橋と炎",
     "zh": "龙桥和火焰"
    }
   },
   {
    "file": "danang-p4",
    "cap": {
     "ko": "랜턴이 켜진 골목",
     "en": "Lantern-lit lanes",
     "ja": "ランタンがついた路地",
     "zh": "灯笼照亮的小巷"
    }
   },
   {
    "file": "hcmc-p4",
    "cap": {
     "ko": "부이비엔의 밤",
     "en": "Bui Vien at night",
     "ja": "ブイビエンの夜",
     "zh": "碧文市的夜晚"
    }
   }
  ],
  "tip": {
   "ko": "랜턴 사진은 조리개를 열고 삼각대 없이 찍으려면 손을 강에 기대세요. 야시장 좌판은 현금이 편합니다.",
   "en": "For lantern photographs, brace your hands on the railing if you have no tripod. Cash is easier at the stalls.",
   "ja": "ランタンの写真は絞りを開き、三脚なしで撮るには手を川に期待してください。ナイトマーケットの座席は現金が楽です。",
   "zh": "要在没有三脚架的情况下使用开放光圈拍摄灯笼照片，请将手放在河边。夜市摊位现金很方便。"
  }
 },
 {
  "id": "tour",
  "emoji": "🚌",
  "tint": "#5B8C5A",
  "name": {
   "ko": "데이투어 — 바나힐·메콩·하롱베이",
   "en": "Day tours — Ba Na, Mekong, Ha Long",
   "ja": "デイツアー — バナヒル・メコン・ハロンベイ",
   "zh": "一日游——巴拿山、湄公河、下龙湾"
  },
  "sub": {
   "ko": "바나힐 · 메콩 델타 · 하롱베이",
   "en": "Ba Na Hills, Mekong Delta, Ha Long Bay",
   "ja": "バナヒル・メコンデルタ・ハロンベイ",
   "zh": "巴拿山、湄公河三角洲、下龙湾"
  },
  "tag": {
   "ko": "차로 한 시간만 나가면 풍경이 바뀝니다",
   "en": "An hour out of town and the scenery changes",
   "ja": "車で1時間だけ出ると風景が変わります",
   "zh": "仅仅一个小时的车程，风景就变了。"
  },
  "intro": {
   "ko": "베트남의 대표 당일 투어는 세 곳입니다. 다낭에서는 산 위 테마파크 바나힐, 호치민에서는 메콩 델타의 수로, 하노이에서는 하롱베이의 석회암 섬입니다. 셋 다 아침 일찍 나가 오후 늦게 돌아오는 코스이고, 어느 것을 골라도 하루가 꽉 찹니다. 아래 일정은 바나힐 기준으로 짰습니다.",
   "en": "Vietnam's three classic day trips: Ba Na Hills from Da Nang, the Mekong Delta waterways from Saigon, and the limestone islands of Ha Long Bay from Hanoi. Each leaves early and returns late, and each fills a day. The route below follows Ba Na Hills.",
   "ja": "ベトナムの代表日帰りツアーは3か所です。ダナンでは山の上のテーマパークバナヒル、ホーチミンではメコンデルタの水路、ハノイではハロンベイの石灰岩島です。三朝早く出て午後遅く帰ってくるコースで、どれを選んでも一日がいっぱいです。以下のスケジュールはバナヒル基準で編まれています。",
   "zh": "越南有代表性的一日游有3个。在岘港，是山顶主题公园巴拿山，在胡志明市，是湄公河三角洲的水道，在河内，是下龙湾的石灰岩岛屿。这三门课程都是早上开始，下午晚些时候返回，无论您选择哪一门，您的一天都会充实。以下时间表以巴拿山为准。"
  },
  "transport": {
   "ko": "차량 + 케이블카",
   "en": "Car + cable car",
   "ja": "車両+ケーブルカー",
   "zh": "车辆+缆车"
  },
  "duration": {
   "ko": "약 10시간",
   "en": "About 10 hours",
   "ja": "約10時間",
   "zh": "约10小时"
  },
  "hub": {
   "ko": "다낭 시내 호텔",
   "en": "Your hotel in Da Nang",
   "ja": "ダナン市内のホテル",
   "zh": "岘港市区酒店",
   "q": "Ba Na Hills Da Nang",
   "note": {
    "ko": "픽업은 보통 8시~8시 30분. 바나힐은 산 위라 시내보다 5~7도 시원하니 얇은 겉옷을 챙기세요.",
    "en": "Pickup is usually eight to eight-thirty. Ba Na is five to seven degrees cooler than the city — bring a thin layer.",
    "ja": "ピックアップは通常8時～8時30分。バナヒルはサンウィラのダウンタウンより5〜7度涼しいので、薄い上着を取ります。",
    "zh": "接客时间通常为 8:00 至 8:30。由于巴拿山在山上，比市区凉爽5到7度，所以要带一件薄外套。"
   }
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "건기",
    "en": "Dry season",
    "ja": "乾期",
    "zh": "旱季"
   },
   {
    "ko": "산 위 안개",
    "en": "Mountain mist",
    "ja": "山の上の霧",
    "zh": "山上有雾"
   }
  ],
  "places": [
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "바나힐 · 골든브리지",
     "en": "Ba Na Hills & Golden Bridge",
     "ja": "バナヒル・ゴールデンブリッジ",
     "zh": "巴拿山·金桥"
    },
    "q": "Golden Bridge Ba Na Hills",
    "note": {
     "ko": "케이블카 포함 90만 동 안팎. 오전 9시 전에 오르면 단체 관광객보다 앞섭니다.",
     "en": "Around 900,000 dong with the cable car; up before nine and you beat the tour groups.",
     "ja": "ケーブルカー付き90万ドン内外。午前9時前に登ると、団体観光客よりも前になります。",
     "zh": "包括缆车在内大约90万盾。如果早上9点之前登山，你就会领先于团体游客。"
    }
   },
   {
    "region": "south",
    "hot": true,
    "name": {
     "ko": "메콩 델타 (미토)",
     "en": "Mekong Delta at My Tho",
     "ja": "メコンデルタ（水戸）",
     "zh": "湄公河三角洲（美萩）"
    },
    "q": "Mekong Delta My Tho",
    "note": {
     "ko": "호치민에서 2시간. 배를 타고 수로와 과수원을 봅니다.",
     "en": "Two hours from Saigon; boats through waterways and orchards.",
     "ja": "ホーチミンから2時間。船に乗って水路と果樹園を見てください。",
     "zh": "距离胡志明市2小时车程。乘船游览水道和果园。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "하롱베이",
     "en": "Ha Long Bay",
     "ja": "ハロンベイ",
     "zh": "下龙湾"
    },
    "q": "Ha Long Bay",
    "note": {
     "ko": "하노이에서 편도 2시간 30분. 하루 크루즈가 5만~7만 원.",
     "en": "Two and a half hours each way from Hanoi; day cruises US$40–60.",
     "ja": "ハノイから片道2時間30分。 1日クルーズが5万～7万ウォン。",
     "zh": "从河内单程 2 小时 30 分钟。一日游船费用为5万至7万韩元。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "오행산",
     "en": "Marble Mountains",
     "ja": "五行山",
     "zh": "大理石山"
    },
    "q": "Marble Mountains Da Nang",
    "note": {
     "ko": "바나힐 가는 길에 잠깐 들를 수 있습니다.",
     "en": "An easy stop on the way to Ba Na.",
     "ja": "バナヒルへの途中でしばらく立ち寄ることができます。",
     "zh": "您可以在前往巴拿山的途中短暂停留。"
    }
   },
   {
    "region": "island",
    "name": {
     "ko": "혼톰 케이블카",
     "en": "Hon Thom cable car",
     "ja": "ホントムケーブルカー",
     "zh": "汉汤姆缆车"
    },
    "q": "Hon Thom cable car Phu Quoc",
    "note": {
     "ko": "푸꾸옥의 섬 투어. 왕복 65만 동 안팎.",
     "en": "Phu Quoc's island crossing, around 650,000 dong return.",
     "ja": "フーコックの島ツアー。往復65万ドンの内外。",
     "zh": "富国岛游览。往返约65万盾。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "아침 8시 출발, 저녁 6시 귀환",
    "en": "Out at eight, back by six",
    "ja": "朝8時出発、夕方6時帰還",
    "zh": "早上8点出发，下午6点返回"
   },
   "meta": {
    "ko": "6곳 · 약 10시간 · 차량 이동",
    "en": "6 stops · about 10 hours · by car",
    "ja": "6か所・約10時間・車両移動",
    "zh": "6个地点，约10小时，车辆接送"
   },
   "steps": [
    {
     "phase": "start",
     "time": "08:00",
     "name": {
      "ko": "호텔 픽업",
      "en": "Hotel pickup",
      "ja": "ホテルピックアップ",
      "zh": "酒店接送"
     },
     "q": "Ba Na Hills Da Nang",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "투어 차량이나 그랩으로 바나힐 입구까지 45분. 표는 케이블카가 포함된 것으로 사세요.",
      "en": "Forty-five minutes by tour car or Grab to the Ba Na entrance. Buy the ticket that includes the cable car.",
      "ja": "ツアー車やグラブでバナヒルの入り口まで45分。表にはケーブルカーが含まれています。",
      "zh": "乘坐旅游车或Grab 45分钟即可到达巴拿山入口。购买包含缆车的门票。"
     },
     "photo": "th-family"
    },
    {
     "phase": "morning",
     "time": "09:00",
     "name": {
      "ko": "케이블카",
      "en": "The cable car",
      "ja": "ケーブルカー",
      "zh": "缆车"
     },
     "q": "Ba Na Hills cable car",
     "move": {
      "ko": "케이블카 20분",
      "en": "Cable car 20 min",
      "ja": "ケーブルカー 20分",
      "zh": "缆车20分钟"
     },
     "desc": {
      "ko": "약 5.8km, 세계에서 가장 긴 단선 케이블카 중 하나입니다. 구름 위로 올라가면 기온이 뚝 떨어집니다.",
      "en": "About 5.8 km, one of the longest single-span cable cars anywhere. It climbs into cloud and the temperature drops.",
      "ja": "約5.8km、世界最長の単線ケーブルカーの一つです。雲の上に上がると、気温が下がります。",
      "zh": "全长约 5.8 公里，是世界上最长的单轨缆车之一。当你升到云层之上时，温度会下降。"
     },
     "photo": "th-family"
    },
    {
     "phase": "morning",
     "time": "09:40",
     "name": {
      "ko": "골든브리지",
      "en": "Golden Bridge",
      "ja": "ゴールデンブリッジ",
      "zh": "金桥"
     },
     "q": "Golden Bridge Ba Na Hills",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "거대한 두 손이 다리를 받치고 있는 곳. 오전 9~10시가 단체 관광객보다 한 발 앞서는 시간입니다. 안개가 끼면 다리가 구름에 떠 보입니다.",
      "en": "Two enormous hands hold up a footbridge. Nine to ten in the morning is a step ahead of the groups; in mist the bridge seems to float.",
      "ja": "巨大な両手が足を支えているところ。午前9～10時が団体観光客より一歩先の時間です。霧があると、橋が雲に浮かびます。",
      "zh": "两只巨大的手支撑着双腿。上午9-10点是跟团游客提前一步的时间。当有雾的时候，这座桥就像漂浮在云端。"
     },
     "photo": "th-family"
    },
    {
     "phase": "lunch",
     "time": "12:00",
     "name": {
      "ko": "산 위 점심",
      "en": "Lunch up the mountain",
      "ja": "山の上のランチ",
      "zh": "山上吃午饭"
     },
     "q": "Ba Na Hills restaurant",
     "move": {
      "ko": "도보",
      "en": "Walk",
      "ja": "歩く",
      "zh": "步行"
     },
     "desc": {
      "ko": "산 위 뷔페나 식당에서 점심. 뷔페는 1인 25만 동 안팎이고, 표에 포함된 투어도 많습니다.",
      "en": "Lunch at one of the mountain buffets or restaurants — around 250,000 dong, and often included in tour tickets.",
      "ja": "山の上のビュッフェやレストランでランチ。ビュッフェは1人25万ドンの内外で、チケットに含まれるツアーも多いです。",
      "zh": "在山上的自助餐厅或餐厅享用午餐。自助餐人均25万盾左右，门票里包含很多旅游项目。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:30",
     "name": {
      "ko": "프랑스 마을과 놀이공원",
      "en": "French village & rides",
      "ja": "フランスの村と遊園地",
      "zh": "法国村庄和游乐园"
     },
     "q": "Ba Na Hills French village",
     "move": {
      "ko": "도보",
      "en": "Walk",
      "ja": "歩く",
      "zh": "步行"
     },
     "desc": {
      "ko": "프랑스 마을을 옮겨 놓은 골목과 실내 놀이공원이 있습니다. 오후에는 안개가 걷히는 때가 많아 전망이 좋아집니다.",
      "en": "A French village rebuilt in the hills, plus an indoor amusement park. Afternoon often clears the mist and the views open.",
      "ja": "フランスの村を移した路地と屋内遊園地があります。午後には霧が歩く時が多く、見通しが良くなります。",
      "zh": "这里有一条小巷和一个类似法国村庄的室内游乐园。到了下午，雾往往会消散，视野也会变好。"
     }
    },
    {
     "phase": "evening",
     "time": "16:30",
     "name": {
      "ko": "하산과 귀환",
      "en": "Down and back",
      "ja": "下山と帰還",
      "zh": "下降和返回"
     },
     "q": "Da Nang",
     "move": {
      "ko": "케이블카 + 차량 45분",
      "en": "Cable car + 45 min",
      "ja": "ケーブルカー+車両45分",
      "zh": "缆车+车程45分钟"
     },
     "desc": {
      "ko": "16시 30분쯤 내려와 다낭으로 돌아옵니다. 저녁은 한강변에서 먹고 용다리 조명을 보세요.",
      "en": "Down around four-thirty and back to Da Nang. Dinner by the Han River, then the bridge lights.",
      "ja": "16時30分ごろ降りてダナンに戻ります。夕方は漢江辺で食べてヨン橋の照明を見てください。",
      "zh": "16:30左右下来，返回岘港。在汉江边吃晚饭，看龙桥灯光。"
     }
    }
   ]
  },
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
     "ko": "호텔 조식 · 반미",
     "en": "Hotel breakfast or banh mi",
     "ja": "ホテル朝食・バンミ",
     "zh": "酒店早餐 · 越南三明治"
    },
    "note": {
     "ko": "출발 전에 간단히.",
     "en": "Something quick before departure.",
     "ja": "出発前に簡単に。",
     "zh": "出发前短暂停留。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍲",
    "dish": {
     "ko": "산 위 뷔페",
     "en": "Mountain buffet",
     "ja": "山の上のビュッフェ",
     "zh": "山上的自助餐"
    },
    "note": {
     "ko": "1인 25만 동 안팎, 표 포함도 많음.",
     "en": "Around 250,000 dong, often included.",
     "ja": "1人25万ドンの内外、表込みも多い。",
     "zh": "人均25万盾左右，含门票。"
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
     "ko": "아이스크림",
     "en": "Ice cream",
     "ja": "アイスクリーム",
     "zh": "冰淇淋"
    },
    "note": {
     "ko": "산 위는 시원해도 자외선이 강합니다.",
     "en": "Cool air, strong sun — ice cream helps.",
     "ja": "山の上は涼しくても紫外線が強いです。",
     "zh": "山上虽然凉爽，但紫外线也很强。"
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
     "ko": "미꽝 · 해산물",
     "en": "Mi quang or seafood",
     "ja": "ミークアン・シーフード",
     "zh": "广南面·海鲜"
    },
    "note": {
     "ko": "다낭 시내에서 1인 10만~20만 동.",
     "en": "Back in Da Nang, 100,000–200,000 dong a head.",
     "ja": "ダナン市内で1人10万～20万ドン。",
     "zh": "岘港市每人100,000-200,000盾。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "복장",
     "en": "Clothing",
     "ja": "服装",
     "zh": "服装"
    },
    "v": {
     "ko": "산 위는 5~7도 시원합니다. 얇은 겉옷과 편한 신발.",
     "en": "The mountain is 5–7 degrees cooler — a thin layer and good shoes.",
     "ja": "山の上は5～7度涼しいです。薄い上着と快適な靴。",
     "zh": "山上5到7度凉爽。轻便的外套和舒适的鞋子。"
    }
   },
   {
    "k": {
     "ko": "표",
     "en": "Tickets",
     "ja": "テーブル",
     "zh": "表"
    },
    "v": {
     "ko": "케이블카 포함 표인지 확인하세요. 별도면 90만 동이 더 듭니다.",
     "en": "Check that the cable car is included; separately it is 900,000 dong.",
     "ja": "ケーブルカーが含まれていることを確認してください。別にすると90万ドンが増えます。",
     "zh": "确保您的门票包含缆车。如果分开的话要多花90万盾。"
    }
   },
   {
    "k": {
     "ko": "날씨",
     "en": "Weather",
     "ja": "天気",
     "zh": "天气"
    },
    "v": {
     "ko": "안개가 짙으면 골든브리지가 보이지 않을 수 있습니다.",
     "en": "Thick mist can hide the Golden Bridge entirely.",
     "ja": "霧が濃いと、ゴールデンブリッジが見えないことがあります。",
     "zh": "如果雾很浓的话，金桥可能就看不到了。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-family",
    "cap": {
     "ko": "골든브리지",
     "en": "The Golden Bridge",
     "ja": "ゴールデンブリッジ",
     "zh": "金桥"
    }
   },
   {
    "file": "th-tour",
    "cap": {
     "ko": "하롱베이",
     "en": "Ha Long Bay",
     "ja": "ハロンベイ",
     "zh": "下龙湾"
    }
   },
   {
    "file": "danang-p3",
    "cap": {
     "ko": "오행산",
     "en": "The Marble Mountains",
     "ja": "五行山",
     "zh": "大理石山"
    }
   },
   {
    "file": "nhatrang-p2",
    "cap": {
     "ko": "케이블카",
     "en": "A cable car over the water",
     "ja": "ケーブルカー",
     "zh": "缆车"
    }
   }
  ],
  "tip": {
   "ko": "바나힐 입장권은 전날 온라인으로 사면 줄을 덜 섭니다. 골든브리지는 오전 9시 이전이 가장 한산합니다.",
   "en": "Buy Ba Na tickets online the day before to skip a queue. The Golden Bridge is quietest before nine.",
   "ja": "バナヒルの入場券は前日オンラインで買うと少なくなります。ゴールデンブリッジは午前9時以前が最も寒いです。",
   "zh": "如果您前一天在网上购买巴拿山门票，就可以避免排队。金桥上午 9 点之前最为繁忙。"
  }
 },
 {
  "id": "healing",
  "emoji": "💆",
  "tint": "#8A7FA8",
  "name": {
   "ko": "마사지와 리조트 힐링",
   "en": "Massage & resort slow days",
   "ja": "マッサージとリゾートヒーリング",
   "zh": "按摩和度假村疗愈"
  },
  "sub": {
   "ko": "스파 · 머드온천 · 리조트 풀",
   "en": "Spas, mud baths, resort pools",
   "ja": "スパ・マッド温泉・リゾートプール",
   "zh": "水疗中心、泥浴、度假村泳池"
  },
  "tag": {
   "ko": "아무것도 안 해도 되는 하루",
   "en": "A day where nothing has to happen",
   "ja": "何もしなくてもいい一日",
   "zh": "不需要做任何事情的一天"
  },
  "intro": {
   "ko": "베트남의 마사지와 스파는 값이 착하고 수준이 고릅니다. 해변 도시에는 머드 온천과 스파가, 리조트에는 인피니티 풀이 있습니다. 이 코스는 오전에 가볍게 걷고, 낮에 마사지나 온천에 들어가고, 오후에는 풀에서 책을 읽는 식으로 짰습니다. 예약은 전날 저녁에 하면 시간을 아낍니다.",
   "en": "Massage and spas in Vietnam are kind on the wallet and varied in quality. Beach towns have mud baths and spas; resorts have infinity pools. This day walks a little in the morning, soaks in the middle, and reads by a pool in the afternoon. Book the evening before and save an hour.",
   "ja": "ベトナムのマッサージとスパは値段が良く、レベルが均一です。ビーチシティにはマッド温泉とスパがあり、リゾートにはインフィニティプールがあります。このコースは午前中に軽く歩き、昼間はマッサージや温泉に入り、午後はプールで本を読むように編みました。予約は前日の夕方にすれば時間がかかります。",
   "zh": "越南的按摩和水疗价格合理且质量上乘。海滩小镇拥有泥泉和水疗中心，度假村设有无边泳池。本课程旨在早上轻松散步，白天享受按摩或泡温泉，下午在泳池边看书。前一天晚上预订可以节省时间。"
  },
  "transport": {
   "ko": "그랩 + 도보",
   "en": "Grab + on foot",
   "ja": "グラブ+徒歩",
   "zh": "抓取 + 步行"
  },
  "duration": {
   "ko": "약 8시간",
   "en": "About 8 hours",
   "ja": "約8時間",
   "zh": "约8小时"
  },
  "hub": {
   "ko": "나트랑 해변가",
   "en": "The Nha Trang beachfront",
   "ja": "ニャチャンの海岸通り",
   "zh": "芽庄海滨",
   "q": "Nha Trang Beach",
   "note": {
    "ko": "해변을 따라 스파와 온천이 늘어서 있습니다. 예약은 호텔 프런트나 온라인으로 하세요.",
    "en": "Spas and baths line the beachfront. Book through your hotel desk or online.",
    "ja": "ビーチ沿いのスパと温泉が並んでいます。予約はホテルのフロントまたはオンラインで行ってください。",
    "zh": "海滩上分布着水疗中心和温泉。请在酒店前台或网上预订。"
   }
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "우기 실내",
    "en": "Indoors when it rains",
    "ja": "梅雨屋内",
    "zh": "雨季室内"
   },
   {
    "ko": "오후 풀",
    "en": "Afternoon pools",
    "ja": "午後のプール",
    "zh": "下午泳池"
   }
  ],
  "places": [
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "나트랑 머드 온천",
     "en": "Nha Trang mud baths",
     "ja": "ニャチャンマッド温泉",
     "zh": "芽庄泥温泉"
    },
    "q": "Nha Trang mud bath",
    "note": {
     "ko": "1인 30만~50만 동. 수건·수영복 대여 포함이 많습니다.",
     "en": "300,000–500,000 dong, often with towel and swimwear.",
     "ja": "1人30万～50万ドン。タオル・水着レンタル込みが多いです。",
     "zh": "每人30万-50万盾。通常包括毛巾和泳衣租赁服务。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "호이안 스파",
     "en": "Hoi An spas",
     "ja": "ホイアンスパ",
     "zh": "会安水疗中心"
    },
    "q": "Hoi An spa",
    "note": {
     "ko": "60분 마사지 20만~30만 동.",
     "en": "Sixty-minute massage, 200,000–300,000 dong.",
     "ja": "60分マッサージ20万～30万ドン。",
     "zh": "60分钟按摩200,000-300,000盾。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "호치민 스파",
     "en": "Ho Chi Minh City spas",
     "ja": "ホーチミンスパ",
     "zh": "胡志明水疗中心"
    },
    "q": "spa District 1 Ho Chi Minh City",
    "note": {
     "ko": "1군에 깨끗한 스파가 많습니다. 예약이 안전합니다.",
     "en": "Plenty of clean spas in District 1; booking is safer.",
     "ja": "1群にきれいなスパが多いです。予約は安全です。",
     "zh": "第一区有很多干净的水疗中心。您的预订是安全的。"
    }
   },
   {
    "region": "island",
    "name": {
     "ko": "푸꾸옥 리조트 풀",
     "en": "Phu Quoc resort pools",
     "ja": "フーコックリゾートプール",
     "zh": "富国岛度假村泳池"
    },
    "q": "Phu Quoc resort pool",
    "note": {
     "ko": "리조트 데이패스를 파는 곳도 있습니다.",
     "en": "Some resorts sell day passes.",
     "ja": "リゾートデイパスを販売する場所もあります。",
     "zh": "有些地方出售度假村一日通行证。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "하노이 스파",
     "en": "Hanoi spas",
     "ja": "ハノイスパ",
     "zh": "河内水疗中心"
    },
    "q": "Hanoi spa old quarter",
    "note": {
     "ko": "36거리 안에 작은 스파가 많습니다.",
     "en": "Small spas throughout the Old Quarter.",
     "ja": "36通りの中に小さなスパがたくさんあります。",
     "zh": "36条街道内有许多小型温泉浴场。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "걷고, 담그고, 눕는 하루",
    "en": "Walk, soak, lie down",
    "ja": "歩く、浸す、横になる日",
    "zh": "散步、泡澡、躺着的一天"
   },
   "meta": {
    "ko": "5곳 · 약 8시간 · 예약 2건",
    "en": "5 stops · about 8 hours · two bookings",
    "ja": "5か所・約8時間・予約2件",
    "zh": "5个地点，约8小时，2次预约"
   },
   "steps": [
    {
     "phase": "start",
     "time": "08:30",
     "name": {
      "ko": "해변 산책",
      "en": "Beach walk",
      "ja": "ビーチウォーキング",
      "zh": "海滩漫步"
     },
     "q": "Nha Trang Beach",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "아침 해변을 30분 걷습니다. 모래가 발목을 잡아주는 느낌이 하루의 시작으로 좋습니다.",
      "en": "Thirty minutes along the water. Sand under your feet is a good way to start.",
      "ja": "朝のビーチを30分歩きます。砂が足首をつかむ感じが一日の始まりとして良いです。",
      "zh": "早上在海滩散步30分钟。沙子压住脚踝的感觉是新的一天的良好开始。"
     },
     "photo": "nhatrang-cover"
    },
    {
     "phase": "morning",
     "time": "09:30",
     "name": {
      "ko": "카페에서 아침",
      "en": "Breakfast at a café",
      "ja": "カフェでの朝",
      "zh": "在咖啡馆吃早餐"
     },
     "q": "beach cafe Nha Trang",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "과일과 커피로 가볍게. 오늘은 일정이 적으니 천천히 드세요.",
      "en": "Fruit and coffee, slowly — there is not much on the schedule today.",
      "ja": "果物とコーヒーで軽く。今日はスケジュールが少ないのでゆっくりお召し上がりください。",
      "zh": "用水果和咖啡来提神。今天计划不多，慢慢吃吧。"
     }
    },
    {
     "phase": "lunch",
     "time": "11:30",
     "name": {
      "ko": "머드 온천",
      "en": "Mud bath",
      "ja": "マッド温泉",
      "zh": "泥泉"
     },
     "q": "Nha Trang mud bath",
     "move": {
      "ko": "그랩 15분",
      "en": "Grab 15 min",
      "ja": "グラブ 15分",
      "zh": "抓紧15分钟"
     },
     "desc": {
      "ko": "머드 욕조에 20분, 이어서 온천수와 수영장. 1인 30만~50만 동. 샤워 시설이 있으니 수영복과 속옷을 따로 챙기세요.",
      "en": "Twenty minutes in the mud, then the mineral pools — 300,000–500,000 dong. There are showers, so pack swimwear and a change separately.",
      "ja": "マッドバスに20分、続いて温泉水とプール。 1人30万～50万ドン。シャワーがあるので、水着と下着を別々に手に入れてください。",
      "zh": "泥浆浴20分钟，然后是温泉水和游泳池。每人30万-50万盾。有淋浴设施，所以请自备泳衣和内衣。"
     },
     "photo": "nhatrang-cover"
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "점심과 휴식",
      "en": "Lunch and rest",
      "ja": "ランチとリラクゼーション",
      "zh": "午餐和休息"
     },
     "q": "Nha Trang seafood restaurant",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "가벼운 점심 뒤 호텔에서 1시간 낮잠. 이 코스에서 낮잠은 일정입니다.",
      "en": "A light lunch, then an hour's nap at the hotel. On this course the nap is on the itinerary.",
      "ja": "軽いランチの後、ホテルで1時間昼寝。このコースで昼寝は予定です。",
      "zh": "简单的午餐后，在酒店小憩一小时。午睡是这门课程的常规部分。"
     }
    },
    {
     "phase": "afternoon",
     "time": "16:00",
     "name": {
      "ko": "스파 마사지",
      "en": "Spa massage",
      "ja": "スパマッサージ",
      "zh": "水疗按摩"
     },
     "q": "Nha Trang spa",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "60~90분 전신 마사지 25만~40만 동. 팁은 보통 5만 동 안팎입니다. 예약할 때 강도를 말해 두세요.",
      "en": "Sixty to ninety minutes, 250,000–400,000 dong, with a tip of about 50,000. Tell them the pressure you want when you book.",
      "ja": "60～90分全身マッサージ25万～40万ドン。ヒントは通常5万ドンの内外です。予約時に強盗を教えてください。",
      "zh": "60-90 分钟全身按摩 250,000-400,000 越南盾。小费一般在5万盾左右。请在预订时注明强度。"
     },
     "photo": "nhatrang-cover"
    },
    {
     "phase": "return",
     "time": "18:30",
     "name": {
      "ko": "해변 저녁",
      "en": "Dinner by the sea",
      "ja": "ビーチディナー",
      "zh": "海滩之夜"
     },
     "q": "Nha Trang Beach",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "해변 식당에서 가벼운 저녁. 술은 한 잔만, 내일을 위해 일찍 들어가세요.",
      "en": "A light dinner at a beach restaurant. One drink, then an early night.",
      "ja": "ビーチダイニングルームで軽い夜。お酒は一杯だけ、明日のために早く入ってください。",
      "zh": "在海滩餐厅享用清淡的晚餐。喝一杯，明天早点回家。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早上"
    },
    "emoji": "🍉",
    "dish": {
     "ko": "과일 · 커피",
     "en": "Fruit & coffee",
     "ja": "フルーツ・コーヒー",
     "zh": "水果·咖啡"
    },
    "note": {
     "ko": "호텔 조식이나 해변 카페.",
     "en": "Hotel breakfast or a beach café.",
     "ja": "ホテルの朝食やビーチカフェ。",
     "zh": "酒店早餐或海滩咖啡馆。"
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
     "ko": "가벼운 쌀국수",
     "en": "A light pho",
     "ja": "軽い米麺",
     "zh": "轻米粉"
    },
    "note": {
     "ko": "4만~6만 동.",
     "en": "40,000–60,000 dong.",
     "ja": "4万～6万ドン。",
     "zh": "40,000-60,000 盾。"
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
     "ko": "코코넛 워터",
     "en": "Coconut water",
     "ja": "ココナッツウォーター",
     "zh": "椰子水"
    },
    "note": {
     "ko": "해변 노점 2만 동.",
     "en": "20,000 dong from a beach stall.",
     "ja": "ビーチ露店2万ドン。",
     "zh": "沙滩摊2万盾。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🐟",
    "dish": {
     "ko": "해산물 구이",
     "en": "Grilled seafood",
     "ja": "シーフード焼き",
     "zh": "烤海鲜"
    },
    "note": {
     "ko": "1인 15만~25만 동.",
     "en": "150,000–250,000 dong a head.",
     "ja": "1人15万～25万ドン。",
     "zh": "每人150,000-250,000盾。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "예약",
     "en": "Booking",
     "ja": "予約",
     "zh": "预约"
    },
    "v": {
     "ko": "주말과 저녁 시간은 전날 예약하세요.",
     "en": "Book a day ahead for weekends and evenings.",
     "ja": "週末と夜の時間は前日に予約してください。",
     "zh": "周末和晚上，请提前一天预订。"
    }
   },
   {
    "k": {
     "ko": "팁",
     "en": "Tip",
     "ja": "ヒント",
     "zh": "提示"
    },
    "v": {
     "ko": "마사지 팁은 5만 동 안팎이 보통입니다.",
     "en": "A massage tip of about 50,000 dong is normal.",
     "ja": "マッサージのヒントは5万ドンの内外が普通です。",
     "zh": "平均按摩小费约为50,000盾。"
    }
   },
   {
    "k": {
     "ko": "소지품",
     "en": "Belongings",
     "ja": "所持品",
     "zh": "财物"
    },
    "v": {
     "ko": "귀중품은 락커에 맡기고 들어가세요.",
     "en": "Leave valuables in the locker.",
     "ja": "貴重品はロッカーにお任せください。",
     "zh": "进入前请将贵重物品存放在储物柜中。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-healing",
    "cap": {
     "ko": "리조트의 풀",
     "en": "A resort pool",
     "ja": "リゾートのプール",
     "zh": "度假村的游泳池"
    }
   },
   {
    "file": "nhatrang-cover",
    "cap": {
     "ko": "해변의 아침",
     "en": "Morning on the beach",
     "ja": "ビーチの朝",
     "zh": "早上在海滩上"
    }
   },
   {
    "file": "nhatrang-p4",
    "cap": {
     "ko": "맑은 바다",
     "en": "Clear water",
     "ja": "澄んだ海",
     "zh": "清澈的大海"
    }
   },
   {
    "file": "phuquoc-cover",
    "cap": {
     "ko": "해 질 무렵",
     "en": "At dusk",
     "ja": "夕暮れ時",
     "zh": "日落时"
    }
   }
  ],
  "tip": {
   "ko": "머드 온천은 옷이 상할 수 있으니 흰 수영복은 피하세요. 마사지 전후로 물을 한 잔씩 드세요.",
   "en": "Mud can stain — avoid white swimwear. Drink a glass of water before and after the massage.",
   "ja": "マッド温泉は服が傷つくことがありますので、白い水着は避けてください。マッサージの前後に水を一杯ずつお召し上がりください。",
   "zh": "泥温泉会损坏你的衣服，所以避免穿白色泳衣。按摩前后喝一杯水。"
  }
 },
 {
  "id": "family",
  "emoji": "🎡",
  "tint": "#D98C3F",
  "name": {
   "ko": "가족 · 테마파크",
   "en": "Family & theme parks",
   "ja": "家族・テーマパーク",
   "zh": "家庭·主题公园"
  },
  "sub": {
   "ko": "바나힐 · 빈펄랜드 · 빈원더스",
   "en": "Ba Na Hills, Vinpearl, VinWonders",
   "ja": "バナヒル・ビンパーランド・ビンワンダース",
   "zh": "巴拿山·珍珠岛·Vin Wonders"
  },
  "tag": {
   "ko": "아이와 함께 하루를 꽉 채우는 코스",
   "en": "A full day with children",
   "ja": "子供と一日をいっぱいにするコース",
   "zh": "课程让您的孩子度过充实的一天"
  },
  "intro": {
   "ko": "베트남에는 아이와 갈 만한 테마파크가 여럿 있습니다. 다낭의 바나힐, 나트랑의 빈펄랜드, 푸꾸옥의 빈원더스가 대표적이고, 셋 다 케이블카로 들어갑니다. 이 코스는 나트랑의 빈펄랜드를 기준으로 짰습니다. 오전에 물놀이를 하고, 점심 뒤 실내 아쿠아리움에서 더위를 피하고, 해 질 무렵 해변으로 돌아옵니다.",
   "en": "Vietnam has several parks that work with children: Ba Na Hills at Da Nang, Vinpearl Land at Nha Trang, VinWonders at Phu Quoc — all reached by cable car. This route follows Vinpearl Land in Nha Trang: water in the morning, the aquarium through the hot middle of the day, back to the beach at dusk.",
   "ja": "ベトナムには子供と行くテーマパークがたくさんあります。ダナンのバナヒル、ニャチャンのビンパーランド、フーコックのビンワンダースが代表的で、三田ケーブルカーに入ります。このコースは、ニャチャンのビンパーランドに基づいて編まれています。午前中に水遊びをして、ランチの後、室内水族館で暑さを避け、夕暮れ時にビーチに戻ります。",
   "zh": "越南有几个主题公园非常适合带孩子去参观。代表性景点包括岘港的巴拿山、芽庄的珍珠岛和富国岛的 Vin Wonders，这三个景点都可以乘坐缆车到达。该球场是根据芽庄 Vinpearl Land 设计的。早上在水中玩耍，午餐后在室内水族馆避暑，日落时返回海滩。"
  },
  "transport": {
   "ko": "그랩 + 케이블카",
   "en": "Grab + cable car",
   "ja": "グラブ+ケーブルカー",
   "zh": "出租车 + 缆车"
  },
  "duration": {
   "ko": "약 10시간",
   "en": "About 10 hours",
   "ja": "約10時間",
   "zh": "约10小时"
  },
  "hub": {
   "ko": "나트랑 남쪽 케이블카 역",
   "en": "The cable-car station south of Nha Trang",
   "ja": "ニャチャン南のケーブルカー駅",
   "zh": "芽庄南侧缆车站",
   "q": "Vinpearl cable car Nha Trang",
   "note": {
    "ko": "케이블카 역까지 시내에서 20분. 표는 케이블카+입장 묶음이 이득입니다. 유모차는 케이블카에 접어서 태웁니다.",
    "en": "Twenty minutes from town. Combined cable-car-and-entry tickets are the better buy. Strollers fold for the cable car.",
    "ja": "ケーブルカー駅まで市内から20分。表はケーブルカー＋入場束がお得です。ベビーカーはケーブルカーに折りたたみます。",
    "zh": "从市中心到缆车站20分钟。套票包含缆车+门票。婴儿车可以折叠起来带上缆车。"
   }
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "건기 물놀이",
    "en": "Water fun in the dry season",
    "ja": "乾季水遊び",
    "zh": "旱季玩水"
   },
   {
    "ko": "실내 아쿠아리움",
    "en": "Indoor aquarium",
    "ja": "屋内水族館",
    "zh": "室内水族馆"
   }
  ],
  "places": [
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "빈펄랜드 나트랑",
     "en": "Vinpearl Land Nha Trang",
     "ja": "ビンパーランド・ニャチャン",
     "zh": "芽庄珍珠度假村"
    },
    "q": "Vinpearl Land Nha Trang",
    "note": {
     "ko": "워터파크·아쿠아리움·놀이기구. 하루가 필요합니다.",
     "en": "Water park, aquarium and rides — a full day.",
     "ja": "ウォーターパーク・水族館・乗り物。一日が必要です。",
     "zh": "水上乐园、水族馆、游乐设施。需要一天时间。"
    }
   },
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "바나힐",
     "en": "Ba Na Hills",
     "ja": "バナヒル",
     "zh": "巴拿山"
    },
    "q": "Ba Na Hills",
    "note": {
     "ko": "골든브리지와 실내 놀이공원. 산 위라 시원합니다.",
     "en": "Golden Bridge and an indoor park; cooler up the mountain.",
     "ja": "ゴールデンブリッジと屋内遊園地。サンウィラクールです。",
     "zh": "金桥和室内游乐园。山上很凉快。"
    }
   },
   {
    "region": "island",
    "hot": true,
    "name": {
     "ko": "빈원더스 푸꾸옥",
     "en": "VinWonders Phu Quoc",
     "ja": "ビンワンダースプーコック",
     "zh": "富国岛文旺德酒店"
    },
    "q": "VinWonders Phu Quoc",
    "note": {
     "ko": "섬 북쪽의 대형 테마파크. 워터파크와 아쿠아리움.",
     "en": "The big park in the north, with water park and aquarium.",
     "ja": "島北の大型テーマパーク。ウォーターパークと水族館。",
     "zh": "位于岛北侧的大型主题公园。水上乐园和水族馆。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "나트랑 해변",
     "en": "Nha Trang Beach",
     "ja": "ニャチャンビーチ",
     "zh": "芽庄海滩"
    },
    "q": "Nha Trang Beach",
    "note": {
     "ko": "파도가 잔해 아이와 물놀이하기 좋습니다.",
     "en": "Calm waves, good for small swimmers.",
     "ja": "波が残骸の子供と水遊びをするのに最適です。",
     "zh": "海浪非常适合和孩子们一起玩水。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "수상인형극",
     "en": "Water puppet theatre",
     "ja": "水上人形劇",
     "zh": "水上木偶戏"
    },
    "q": "water puppet theatre Ho Chi Minh City",
    "note": {
     "ko": "호치민에도 수상인형극 공연장이 있습니다.",
     "en": "Ho Chi Minh City has its own water-puppet theatre.",
     "ja": "ホーチミンにも水上人形劇会場があります。",
     "zh": "胡志明市还有一个水上木偶剧院。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "물놀이, 아쿠아리움, 해변",
    "en": "Water, aquarium, beach",
    "ja": "水遊び、水族館、ビーチ",
    "zh": "水上乐园、水族馆、海滩"
   },
   "meta": {
    "ko": "5곳 · 약 10시간 · 케이블카 1회",
    "en": "5 stops · about 10 hours · one cable-car ride",
    "ja": "5か所・約10時間・ケーブルカー1回",
    "zh": "5 个地点，约 10 小时，乘坐 1 次缆车"
   },
   "steps": [
    {
     "phase": "start",
     "time": "08:30",
     "name": {
      "ko": "케이블카로 섬에",
      "en": "Cable car to the island",
      "ja": "ケーブルカーで島へ",
      "zh": "乘缆车上岛"
     },
     "q": "Vinpearl cable car Nha Trang",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "3,320m 케이블카로 바다를 건넙니다. 아이들이 가장 좋아하는 구간입니다. 유리창 쪽에 서면 바다가 발밑으로 지나갑니다.",
      "en": "A 3,320-metre crossing over the sea — usually the children's favourite part. Stand by the glass and the water passes under your feet.",
      "ja": "3,320mケーブルカーで海を渡ります。子どもたちが一番好きな区間です。ガラス窓側に立つと海が足元に通ります。",
      "zh": "乘坐3,320m的缆车穿越大海。这是孩子们最喜欢的部分。当你站在玻璃窗前时，大海从你的脚下走过。"
     },
     "photo": "nhatrang-p2"
    },
    {
     "phase": "morning",
     "time": "09:30",
     "name": {
      "ko": "워터파크",
      "en": "Water park",
      "ja": "ウォーターパーク",
      "zh": "水上乐园"
     },
     "q": "Vinpearl water park Nha Trang",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "오전에 물놀이를 먼저 하세요. 오후에는 햇빛이 강해집니다. 튜브와 구명조끼는 대여됩니다.",
      "en": "Do the water first: the afternoon sun is stronger. Tubes and life jackets are for hire.",
      "ja": "午前中に水遊びを始めましょう。午後は日光が強くなります。チューブとライフジャケットはレンタルされます。",
      "zh": "早上第一件事就是去玩水。下午的阳光变得更强。救生圈和救生衣可供出租。"
     },
     "photo": "nhatrang-p4"
    },
    {
     "phase": "lunch",
     "time": "12:30",
     "name": {
      "ko": "점심",
      "en": "Lunch",
      "ja": "ランチ",
      "zh": "午餐"
     },
     "q": "Vinpearl Land restaurant",
     "move": {
      "ko": "도보",
      "en": "Walk",
      "ja": "歩く",
      "zh": "步行"
     },
     "desc": {
      "ko": "공원 안 식당은 값이 조금 비쌉니다. 뷔페를 사 두거나, 간식으로 버티고 저녁을 일찍 먹는 방법도 있습니다.",
      "en": "Food inside the park costs more. Either take the buffet or snack through and eat dinner early.",
      "ja": "公園の中のレストランは少し高価です。ビュッフェを買ったり、おやつで食べたり、早めに夕食を食べたりする方法もあります。",
      "zh": "公园里的餐厅有点贵。您还可以储备自助餐，或者只吃零食并早点吃晚餐。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "아쿠아리움",
      "en": "Aquarium",
      "ja": "水族館",
      "zh": "水族馆"
     },
     "q": "Vinpearl aquarium Nha Trang",
     "move": {
      "ko": "도보 6분",
      "en": "Walk 6 min",
      "ja": "徒歩6分",
      "zh": "步行6分钟"
     },
     "desc": {
      "ko": "실내 아쿠아리움에서 더위를 피합니다. 터널 수조와 상어 지대가 아이들에게 인기입니다.",
      "en": "The indoor aquarium is where you hide from the heat: a tunnel tank and the sharks draw the children.",
      "ja": "屋内水族館で暑さを避けます。トンネル水槽やサメ地帯が子供たちに人気です。",
      "zh": "避免室内水族箱内的高温。隧道水槽和鲨鱼区很受孩子们的欢迎。"
     },
     "photo": "nhatrang-p4"
    },
    {
     "phase": "evening",
     "time": "17:30",
     "name": {
      "ko": "해변으로 귀환",
      "en": "Back to the beach",
      "ja": "ビーチに戻る",
      "zh": "返回海滩"
     },
     "q": "Nha Trang Beach",
     "move": {
      "ko": "케이블카 + 그랩",
      "en": "Cable car + Grab",
      "ja": "ケーブルカー+グラブ",
      "zh": "缆车 + 抓斗"
     },
     "desc": {
      "ko": "해 질 무렵 다시 케이블카를 타고 돌아옵니다. 저녁은 해변에서 가볍게, 아이가 지쳤으면 숙소 근처에서 드세요.",
      "en": "Cross back by cable car at dusk. Dinner light by the beach — or near the hotel if the children are done.",
      "ja": "夕暮れ時にケーブルカーに戻ります。夕方はビーチで軽く、子供が疲れたら宿泊施設の近くでお召し上がりください。",
      "zh": "日落时分，再次乘坐缆车返回。在海滩上享用便餐，或者如果您的孩子累了，可以在住宿附近用餐。"
     }
    },
    {
     "phase": "return",
     "time": "20:00",
     "name": {
      "ko": "숙소로",
      "en": "Back to the hotel",
      "ja": "宿泊施設へ",
      "zh": "前往住宿"
     },
     "q": "Nha Trang Beach",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "아이들은 대개 케이블카에서 잠듭니다. 수영복은 따로 비닐에 넣어 두세요.",
      "en": "Children usually fall asleep on the cable car. Bag the wet swimwear separately.",
      "ja": "子供たちは通常ケーブルカーで寝ます。水着は別々にビニールに入れておいてください。",
      "zh": "孩子们通常会在缆车上睡着。将泳衣存放在单独的塑料袋中。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "아침",
     "en": "Breakfast",
     "ja": "朝",
     "zh": "早上"
    },
    "emoji": "🥐",
    "dish": {
     "ko": "호텔 조식",
     "en": "Hotel breakfast",
     "ja": "ホテルの朝食",
     "zh": "酒店早餐"
    },
    "note": {
     "ko": "출발 전 든든히.",
     "en": "Eat well before leaving.",
     "ja": "出発前に心強く。",
     "zh": "出发前放松一下。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍕",
    "dish": {
     "ko": "공원 식당",
     "en": "Park restaurant",
     "ja": "公園レストラン",
     "zh": "公园餐厅"
    },
    "note": {
     "ko": "1인 15만~25만 동.",
     "en": "150,000–250,000 dong a head.",
     "ja": "1人15万～25万ドン。",
     "zh": "每人150,000-250,000盾。"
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
     "ko": "아이스크림",
     "en": "Ice cream",
     "ja": "アイスクリーム",
     "zh": "冰淇淋"
    },
    "note": {
     "ko": "공원 안 5만 동 안팎.",
     "en": "Around 50,000 dong inside.",
     "ja": "公園内5万ドンの内外。",
     "zh": "公园内约50,000盾。"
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
     "ko": "해변 쌀국수",
     "en": "Beachside pho",
     "ja": "ビーチ米麺",
     "zh": "海滩河粉"
    },
    "note": {
     "ko": "아이도 먹기 좋은 맑은 국물.",
     "en": "A clear broth that suits children.",
     "ja": "子供も食べやすい澄んだスープ。",
     "zh": "连小孩子都可以喝的清汤。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "표",
     "en": "Tickets",
     "ja": "テーブル",
     "zh": "表"
    },
    "v": {
     "ko": "케이블카+입장 묶음 표가 이득입니다. 키 제한 놀이기구를 확인하세요.",
     "en": "Combined tickets are better value; check height limits on rides.",
     "ja": "ケーブルカー＋入場束表がゲインです。キー制限乗り物を確認してください。",
     "zh": "缆车+门票套票很划算。检查是否有高度限制的游乐设施。"
    }
   },
   {
    "k": {
     "ko": "준비물",
     "en": "What to bring",
     "ja": "準備",
     "zh": "需要准备什么"
    },
    "v": {
     "ko": "수영복·자외선 차단제·여벌 옷·물.",
     "en": "Swimwear, sunscreen, a change of clothes, water.",
     "ja": "水着・紫外線遮断剤・ハチ服・水。",
     "zh": "泳衣、防晒霜、额外的衣服、水。"
    }
   },
   {
    "k": {
     "ko": "안전",
     "en": "Safety",
     "ja": "安全",
     "zh": "安全"
    },
    "v": {
     "ko": "워터파크에서는 아이와 팔찌에 이름을 적어 두세요.",
     "en": "At the water park, write a name on the child's wristband.",
     "ja": "ウォーターパークでは、子供とブレスレットに名前を書き留めてください。",
     "zh": "在水上公园，将您孩子的名字写在手镯上。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-family",
    "cap": {
     "ko": "골든브리지",
     "en": "The Golden Bridge",
     "ja": "ゴールデンブリッジ",
     "zh": "金桥"
    }
   },
   {
    "file": "th-tour",
    "cap": {
     "ko": "케이블카에서 본 바다",
     "en": "The sea from the cable car",
     "ja": "ケーブルカーから見た海",
     "zh": "从缆车上看到的海"
    }
   },
   {
    "file": "nhatrang-p2",
    "cap": {
     "ko": "혼째 케이블카",
     "en": "The Hon Tre cable car",
     "ja": "ホーンケーブルカー",
     "zh": "本车缆车"
    }
   },
   {
    "file": "nhatrang-cover",
    "cap": {
     "ko": "해변",
     "en": "The beach",
     "ja": "ビーチ",
     "zh": "海滩"
    }
   }
  ],
  "tip": {
   "ko": "물놀이복은 아침 일찍 입혀 가세요. 공원 안 사물함은 오전에 차는 편입니다.",
   "en": "Dress the children in swimwear before you arrive; lockers fill up in the morning.",
   "ja": "水遊び服は朝早く着てください。公園内のロッカーは午前中は車の方です。",
   "zh": "请一早穿上泳衣。公园里的储物柜往往在早上就被装满了。"
  }
 },
 {
  "id": "beach",
  "emoji": "🏖️",
  "tint": "#3C93B0",
  "name": {
   "ko": "섬과 해변 — 호핑과 스노클링",
   "en": "Islands & beaches",
   "ja": "島とビーチ — ホッピングとシュノーケリング",
   "zh": "岛屿和海滩 — 跳跃和浮潜"
  },
  "sub": {
   "ko": "나트랑 호핑 · 푸꾸옥 · 안방",
   "en": "Nha Trang island hopping, Phu Quoc, An Bang",
   "ja": "ニャチャンホッピング・フーコック・お部屋",
   "zh": "芽庄跳水·富国岛·安邦"
  },
  "tag": {
   "ko": "배를 타고 섬을 도는 하루",
   "en": "A day of islands by boat",
   "ja": "船に乗って島を回る日",
   "zh": "乘船游览岛屿一天"
  },
  "intro": {
   "ko": "베트남 중부와 남부의 바다는 4~8월에 가장 맑습니다. 나트랑에서는 배를 타고 혼문·혼땀을 도는 호핑 투어가 흔하고, 푸꾸옥은 사오·켐·롱 세 해변이 대표적입니다. 이 코스는 나트랑 호핑 투어를 기준으로, 오전에 두 섬에서 스노클링을 하고 오후에 해변에서 쉬는 흐름입니다. 배멀미가 있다면 약을 미리 드세요.",
   "en": "The sea along central and southern Vietnam is clearest from April to August. Nha Trang runs boat tours around Hon Mun and Hon Tam; Phu Quoc has Sao, Kem and Long beaches. This route follows a Nha Trang island-hopping day: snorkelling at two islands in the morning, rest on a beach in the afternoon. If boats make you queasy, take something beforehand.",
   "ja": "ベトナム中部と南部の海は4〜8月に最も晴れです。ニャチャンでは船に乗ってホンムン・ホンタムを回るホッピングツアーが一般的で、フーコックはサオ・ケム・ロングセビーチが代表的です。このコースは、ニャチャンホッピングツアーを基準に、午前に両島でシュノーケリングをして午後にビーチで休む流れです。船酔いがある場合は、薬を事前にお召し上がりください。",
   "zh": "越南中部和南部的海水在四月至八月期间最为清澈。在芽庄，乘船游览很常见，富国岛、Sao、Kem 和 Long Se 海滩具有代表性。本课程以芽庄跳岛游为基础，上午在两个岛屿浮潜，下午在海滩休息。如果晕船，请提前服药。"
  },
  "transport": {
   "ko": "배 + 그랩",
   "en": "Boat + Grab",
   "ja": "船+グラブ",
   "zh": "船+抓斗"
  },
  "duration": {
   "ko": "약 9시간",
   "en": "About 9 hours",
   "ja": "約9時間",
   "zh": "约9小时"
  },
  "hub": {
   "ko": "나트랑 까우다 부두",
   "en": "Cau Da pier, Nha Trang",
   "ja": "ニャチャン カウダ桟橋",
   "zh": "芽庄 桥达码头",
   "q": "Cau Da port Nha Trang",
   "note": {
    "ko": "호핑 투어는 보통 8시 30분 출발, 15시 30분 귀항입니다. 투어에 점심과 스노클링 장비가 포함되는 경우가 많습니다.",
    "en": "Tours usually leave at 8:30 and return by 15:30, with lunch and snorkelling gear often included.",
    "ja": "ホッピングツアーは通常8時30分出発、15時30分帰港です。ツアーにはランチやシュノーケリング用具が含まれることがよくあります。",
    "zh": "跳跃之旅通常于8:30出发，15:30返回。旅行通常包括午餐和浮潜设备。"
   }
  },
  "seasons": [
   {
    "ko": "4~8월 맑음",
    "en": "Clear: Apr–Aug",
    "ja": "4～8月晴れ",
    "zh": "四月至八月阳光明媚"
   },
   {
    "ko": "9~12월 파도",
    "en": "Swell: Sep–Dec",
    "ja": "9～12月の波",
    "zh": "9月至12月波浪"
   },
   {
    "ko": "우기 스콜",
    "en": "Wet-season storms",
    "ja": "우기 스콜",
    "zh": "季风飑"
   }
  ],
  "places": [
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "혼문",
     "en": "Hon Mun",
     "ja": "混乱",
     "zh": "本门"
    },
    "q": "Hon Mun Nha Trang",
    "note": {
     "ko": "스노클링·다이빙 포인트. 산호가 남아 있는 구역이 있습니다.",
     "en": "The snorkelling and diving spot; some coral survives here.",
     "ja": "シュノーケリング・ダイビングポイント。サンゴが残っているエリアがあります。",
     "zh": "浮潜和潜水点。有些地区还残留着珊瑚。"
    }
   },
   {
    "region": "central",
    "hot": true,
    "name": {
     "ko": "혼땀",
     "en": "Hon Tam",
     "ja": "ホンタム",
     "zh": "Hon Tam（岛）"
    },
    "q": "Hon Tam Nha Trang",
    "note": {
     "ko": "해변과 풀이 있는 섬. 투어 점심이 여기서 나오기도 합니다.",
     "en": "An island with beach and pool; many tours serve lunch here.",
     "ja": "ビーチとプールがある島。ツアーランチがここから出ることもあります。",
     "zh": "一个有海滩和草地的岛屿。旅游午餐也在这里提供。"
    }
   },
   {
    "region": "island",
    "hot": true,
    "name": {
     "ko": "사오비치",
     "en": "Sao Beach",
     "ja": "サオビーチ",
     "zh": "绍海滩"
    },
    "q": "Sao Beach Phu Quoc",
    "note": {
     "ko": "푸꾸옥에서 가장 하얀 모래.",
     "en": "The whitest sand on Phu Quoc.",
     "ja": "フーコックで最も白い砂。",
     "zh": "富国岛最白的沙子。"
    }
   },
   {
    "region": "central",
    "name": {
     "ko": "안방 해변",
     "en": "An Bang Beach",
     "ja": "バンバンビーチ",
     "zh": "安邦海滩"
    },
    "q": "An Bang Beach Hoi An",
    "note": {
     "ko": "호이안에서 10분. 해변 식당이 늘어서 있습니다.",
     "en": "Ten minutes from Hoi An, lined with beach restaurants.",
     "ja": "ホイアンから10分。ビーチレストランが並んでいます。",
     "zh": "距会安 10 分钟路程。海滩餐厅鳞次栉比。"
    }
   },
   {
    "region": "island",
    "name": {
     "ko": "켐 비치",
     "en": "Kem Beach",
     "ja": "ケムビーチ",
     "zh": "坎姆海滩"
    },
    "q": "Kem Beach Phu Quoc",
    "note": {
     "ko": "푸꾸옥 남쪽의 긴 백사장. 리조트 구역이 많습니다.",
     "en": "The long white beach in the south, much of it resort frontage.",
     "ja": "フーコック南の長い白い砂浜。リゾートエリアが多いです。",
     "zh": "富国岛以南的长长的白色沙滩。有很多度假区。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "두 섬에서 스노클링, 오후엔 해변",
    "en": "Two islands, then the beach",
    "ja": "2 つの島でシュノーケリング、午後のビーチ",
    "zh": "下午在两个岛屿浮潜、海滩"
   },
   "meta": {
    "ko": "5곳 · 약 9시간 · 배 1척",
    "en": "5 stops · about 9 hours · one boat",
    "ja": "5ヶ所・約9時間・船1隻",
    "zh": "5 个地点，约 9 小时，1 艘船"
   },
   "steps": [
    {
     "phase": "start",
     "time": "08:00",
     "name": {
      "ko": "까우다 부두",
      "en": "Cau Da pier",
      "ja": "カウダ桟橋",
      "zh": "考达码头"
     },
     "q": "Cau Da port Nha Trang",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "부두에서 배에 오릅니다. 자외선 차단제는 물에 들어가기 30분 전에 바르세요. 방수 가방이 있으면 좋습니다.",
      "en": "Board at the pier. Sunscreen goes on thirty minutes before you swim, and a dry bag helps.",
      "ja": "桟橋から船に登る。日焼け止め剤は水に入る30分前に塗布してください。防水バッグがあれば良いです。",
      "zh": "在码头登船。入水前30分钟涂抹防晒霜。最好有一个防水袋。"
     },
     "photo": "nhatrang-p4"
    },
    {
     "phase": "morning",
     "time": "09:30",
     "name": {
      "ko": "혼문 스노클링",
      "en": "Snorkelling at Hon Mun",
      "ja": "混乱シュノーケリング",
      "zh": "本门浮潜"
     },
     "q": "Hon Mun snorkelling",
     "move": {
      "ko": "배 40분",
      "en": "Boat 40 min",
      "ja": "船40分",
      "zh": "乘船40分钟"
     },
     "desc": {
      "ko": "물이 맑은 날에는 5~10m 아래 산호와 물고기가 보입니다. 구명조끼는 반드시 입으세요. 장비는 투어에 포함되는 경우가 많습니다.",
      "en": "On a clear day coral and fish show five to ten metres down. Wear the life jacket. Gear is usually included in the tour.",
      "ja": "水が晴れた日には5～10m下のサンゴと魚が見えます。ライフジャケットは必ず着てください。機器はツアーに含まれることがよくあります。",
      "zh": "海水清澈的日子里，可以在水下5至10米处看到珊瑚和鱼。一定要穿救生衣。旅行团中通常包含设备。"
     },
     "photo": "nhatrang-p4"
    },
    {
     "phase": "lunch",
     "time": "12:00",
     "name": {
      "ko": "섬 점심",
      "en": "Island lunch",
      "ja": "島ランチ",
      "zh": "岛上午餐"
     },
     "q": "Hon Tam Nha Trang",
     "move": {
      "ko": "배 15분",
      "en": "Boat 15 min",
      "ja": "船15分",
      "zh": "乘船15分钟"
     },
     "desc": {
      "ko": "투어 점심은 보통 해산물과 밥, 과일입니다. 채식이 필요하면 예약할 때 말하세요.",
      "en": "Tour lunch is usually seafood, rice and fruit. Mention vegetarian when you book.",
      "ja": "ツアーランチは通常シーフードやご飯、果物です。ベジタリアンが必要な場合は、予約時に話してください。",
      "zh": "旅游午餐通常包括海鲜、米饭和水果。如果您需要素食餐点，请在预订时注明。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "혼땀 해변",
      "en": "Hon Tam beach",
      "ja": "ホンタムビーチ",
      "zh": "汉谭海滩"
     },
     "q": "Hon Tam Nha Trang",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "해변 선베드에서 한 시간 눕습니다. 그늘과 양산을 먼저 잡으세요.",
      "en": "An hour on a sunbed. Claim shade and an umbrella first.",
      "ja": "ビーチサンベッドで一時間横になります。日陰と量産を最初にキャッチしてください。",
      "zh": "在海滩上的日光浴床上躺一个小时。首先抓住遮阳伞和遮阳伞。"
     },
     "photo": "nhatrang-cover"
    },
    {
     "phase": "evening",
     "time": "16:30",
     "name": {
      "ko": "귀항과 해변 저녁",
      "en": "Back and dinner",
      "ja": "帰港とビーチの夜",
      "zh": "返回港口并晚上在海滩"
     },
     "q": "Nha Trang Beach",
     "move": {
      "ko": "배 + 도보",
      "en": "Boat + walk",
      "ja": "船+徒歩",
      "zh": "乘船+步行"
     },
     "desc": {
      "ko": "부두로 돌아와 해변 쪽으로 걸어 저녁을 먹습니다. 그을린 피부에는 수분이 필요합니다.",
      "en": "Back at the pier, walk to the beachfront for dinner. Sunburnt skin wants water.",
      "ja": "桟橋に戻り、ビーチに向かって歩いて夕食を食べます。日焼けした肌には水分が必要です。",
      "zh": "返回码头，步行前往海滩并享用晚餐。晒黑的皮肤需要水分。"
     }
    },
    {
     "phase": "return",
     "time": "19:30",
     "name": {
      "ko": "숙소로",
      "en": "Back to the hotel",
      "ja": "宿泊施設へ",
      "zh": "前往住宿"
     },
     "q": "Nha Trang Beach",
     "move": {
      "ko": "도보 12분",
      "en": "Walk 12 min",
      "ja": "徒歩12分",
      "zh": "步行12分钟"
     },
     "desc": {
      "ko": "수영복과 장비는 민물로 헹궈 두세요. 바닷물을 그대로 두면 냄새가 남습니다.",
      "en": "Rinse swimwear and gear in fresh water; salt left to dry smells.",
      "ja": "水着と装備は淡水で洗い流してください。海水をそのままにすると臭いが残ります。",
      "zh": "用淡水冲洗泳衣和装备。如果你让海水保持原样，气味就会残留下来。"
     }
    }
   ]
  },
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
     "ko": "출발 전 반미",
     "en": "Banh mi before the boat",
     "ja": "出発前のバインミー",
     "zh": "出发前的越南三明治"
    },
    "note": {
     "ko": "배멀미가 있으면 가볍게.",
     "en": "Keep it light if boats bother you.",
     "ja": "船酔いがあれば軽く。",
     "zh": "如果你晕船，请轻一点。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍤",
    "dish": {
     "ko": "투어 점심",
     "en": "Tour lunch",
     "ja": "ツアーランチ",
     "zh": "旅游午餐"
    },
    "note": {
     "ko": "보통 포함. 채식은 미리 요청.",
     "en": "Usually included; ask for vegetarian ahead.",
     "ja": "通常含まれています。ベジタリアンは事前にリクエスト。",
     "zh": "通常包括在内。素食餐点需提前要求。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🍍",
    "dish": {
     "ko": "과일",
     "en": "Fruit",
     "ja": "果物",
     "zh": "水果"
    },
    "note": {
     "ko": "배 위에서 파인애플·수박.",
     "en": "Pineapple and watermelon on the boat.",
     "ja": "船の上からパイナップル・スイカ。",
     "zh": "船上有菠萝和西瓜。"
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
     "ko": "해산물",
     "en": "Seafood",
     "ja": "シーフード",
     "zh": "海鲜"
    },
    "note": {
     "ko": "해변 식당에서 1인 15만~25만 동.",
     "en": "Beach restaurants, 150,000–250,000 dong a head.",
     "ja": "ビーチレストランで1人15万～25万ドン。",
     "zh": "海滩餐厅每人 150,000-250,000 越南盾。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "자외선",
     "en": "Sun",
     "ja": "紫外線",
     "zh": "紫外线"
    },
    "v": {
     "ko": "리프 세이프 자외선 차단제를 쓰고, 2시간마다 바르세요.",
     "en": "Use reef-safe sunscreen and reapply every two hours.",
     "ja": "リーフセーフ日焼け止めをかけて、2時間ごとに塗ってください。",
     "zh": "使用 Reef Safe 防晒霜，每两小时涂抹一次。"
    }
   },
   {
    "k": {
     "ko": "배멀미",
     "en": "Sea sickness",
     "ja": "船酔い",
     "zh": "晕船"
    },
    "v": {
     "ko": "출발 30분 전에 약을 드세요.",
     "en": "Take seasickness tablets thirty minutes before boarding.",
     "ja": "出発の30分前に薬を飲んでください。",
     "zh": "请在出发前 30 分钟服药。"
    }
   },
   {
    "k": {
     "ko": "산호",
     "en": "Coral",
     "ja": "サンゴ",
     "zh": "珊瑚"
    },
    "v": {
     "ko": "산호를 밟거나 만지지 마세요.",
     "en": "Do not stand on or touch the coral.",
     "ja": "サンゴを踏んだり触ったりしないでください。",
     "zh": "请勿踩踏或触摸珊瑚。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-beach",
    "cap": {
     "ko": "켐 비치",
     "en": "Kem Beach",
     "ja": "ケムビーチ",
     "zh": "坎姆海滩"
    }
   },
   {
    "file": "nhatrang-p4",
    "cap": {
     "ko": "혼문의 바다",
     "en": "The water at Hon Mun",
     "ja": "ホンムンの海",
     "zh": "混乱之海"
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
    "file": "nhatrang-p2",
    "cap": {
     "ko": "케이블카",
     "en": "The cable car",
     "ja": "ケーブルカー",
     "zh": "缆车"
    }
   }
  ],
  "tip": {
   "ko": "우기(9~12월)에는 파도 때문에 투어가 취소될 수 있습니다. 전날 저녁에 운영 여부를 확인하세요.",
   "en": "In the rainy months (Sep–Dec) swell can cancel tours — check the evening before.",
   "ja": "雨期（9～12月）には波のためツアーがキャンセルされることがあります。前日の夜に動作するかどうかを確認してください。",
   "zh": "雨季（9 月至 12 月）期间，游览可能会因海浪而取消。前一天晚上查看是否有空位。"
  }
 }
];
