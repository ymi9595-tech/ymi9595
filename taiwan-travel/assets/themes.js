/* 테마별 하루 코스 — tools/themes/*.json 에서 생성 (tools/build_data.py) */
const THEMES = [
 {
  "id": "first",
  "emoji": "🎒",
  "tint": "#F0704C",
  "name": {
   "ko": "첫 대만 클래식",
   "en": "First-timer's classic",
   "ja": "はじめての台湾定番",
   "zh": "初次到访台湾经典"
  },
  "sub": {
   "ko": "고궁박물원 · 101 · 스린 · 라오허",
   "en": "Palace Museum · 101 · Shilin · Raohe",
   "ja": "故宮博物院・101・士林・饒河",
   "zh": "故宫博物院・101・士林・饶河"
  },
  "tag": {
   "ko": "처음이라면 이 하루면 대만의 얼굴을 다 봅니다",
   "en": "One day, and you have seen Taiwan's face",
   "ja": "はじめてなら、この一日で台湾の顔がわかります",
   "zh": "第一次来，这一天就能看完台湾的门面"
  },
  "intro": {
   "ko": "처음 대만에 오면 이 코스 하나면 됩니다. 오전에는 국립고궁박물원에서 중국 황실의 그릇과 그림을 보고, 점심은 옆 시장에서 먹고, 오후에는 중정기념당과 타이베이 101을 지나 해 질 무렵 산에 올라 도시를 내려다봅니다. 마지막은 라오허 야시장. 이동은 지하철과 짧은 산책로로 끝납니다.",
   "en": "If it is your first time in Taiwan, this is the one course you need. Imperial porcelain and painting at the National Palace Museum in the morning, lunch in the market beside it, then Chiang Kai-shek Memorial Hall and Taipei 101, and a hilltop at dusk to look back down at the city. Raohe night market closes the day.",
   "ja": "初めて台湾に来たらこのコース一つになります。午前には国立故宮博物院で中国皇室の器と絵を見て、昼食は隣の市場で食べ、午後には中正記念堂と台北101を通り過ぎる頃に山に上がって街を見下ろします。最後はラオハナイトマーケット。移動は地下鉄と短い遊歩道で終わります。",
   "zh": "当你第一次来台湾时，这个课程就是你所需要的。上午在国立故宫博物院观赏中国皇家器皿和绘画，在隔壁的市场享用午餐，下午经过中正纪念堂和台北101，在日落时爬山俯瞰整个城市。最后一个是饶河夜市。旅程以乘坐地铁和一小段步行结束。"
  },
  "seasons": [
   {
    "ko": "첫 방문",
    "en": "First visit",
    "ja": "初訪問",
    "zh": "第一次访问"
   },
   {
    "ko": "실내 위주 오전",
    "en": "Indoors in the morning",
    "ja": "屋内中心午前",
    "zh": "早晨以室内为主"
   },
   {
    "ko": "일몰 산책",
    "en": "Sunset walk",
    "ja": "夕日を散歩",
    "zh": "日落漫步"
   }
  ],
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
  "hub": {
   "ko": "타이베이역 (台北車站)",
   "en": "Taipei Main Station",
   "q": "台北車站",
   "note": {
    "ko": "고궁박물원은 타이베이역에서 紅線으로 士林까지 간 뒤 버스로 15분입니다. 08:40까지 역을 나서면 09:20에는 입장할 수 있습니다.",
    "en": "For the Palace Museum, take the Red line to Shilin then a bus for fifteen minutes. Leave the station by 08:40 and you are inside by 09:20.",
    "ja": "故宮博物院は台北駅から紅線で士林まで行き、バスで15分です。 08:40まで駅を出ると09:20に入場できます。",
    "zh": "从台北车站搭乘地铁至士林站，仅需 15 分钟即可抵达国立故宫博物院。如果您在08:40之前出站，则可以在09:20进站。"
   },
   "ja": "台北駅 (台北車站)",
   "zh": "台北车站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "국립고궁박물원",
     "en": "National Palace Museum",
     "ja": "国立故宮博物院",
     "zh": "国立故宫博物院"
    },
    "q": "國立故宮博物院",
    "note": {
     "ko": "입장 NT$350, 09:00~17:00. 가장 유명한 세 점만 봐도 두 시간.",
     "en": "NT$350, 9 to 5. The three famous pieces alone take two hours.",
     "ja": "入場NT$350、09:00～17:00。最も有名な3点だけ見ても2時間。",
     "zh": "门票NT$350，09:00~17:00。光是看最著名的三幅画就需要两个小时。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "타이베이 101 전망대",
     "en": "Taipei 101 observatory",
     "ja": "台北101展望台",
     "zh": "台北101观景台"
    },
    "q": "台北101 觀景台",
    "note": {
     "ko": "89층 성인 NT$600, 마지막 입장 20:15.",
     "en": "The 89th floor, NT$600, last entry 20:15.",
     "ja": "89階大人NT$600、最終入場20:15。",
     "zh": "89楼，成人NT$600，最后入场20:15。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "중정기념당",
     "en": "Chiang Kai-shek Memorial Hall",
     "ja": "中正記念堂",
     "zh": "中正纪念堂"
    },
    "q": "中正紀念堂",
    "note": {
     "ko": "매시 정각 위병 교대, 무료.",
     "en": "Guard change on the hour, free.",
     "ja": "毎時の正覚衛兵シフト、無料。",
     "zh": "警卫每小时整点换班，免费。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "라오허 야시장",
     "en": "Raohe Night Market",
     "ja": "ラオハナイトマーケット",
     "zh": "饶河夜市"
    },
    "q": "饒河街觀光夜市",
    "note": {
     "ko": "쑹산역 5번 출구, 17시~자정.",
     "en": "Songshan exit 5, from 5 p.m. to midnight.",
     "ja": "松山駅5番出口、17時～真夜中。",
     "zh": "松山站5号出口，17:00-午夜。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "샹산 (코끼리산)",
     "en": "Xiangshan (Elephant Mountain)",
     "ja": "上山（象山）",
     "zh": "象山"
    },
    "q": "象山 步道",
    "note": {
     "ko": "101이 가장 잘 보이는 20분 등산로. 계단이 가파릅니다.",
     "en": "A twenty-minute climb with the best view of 101; the steps are steep.",
     "ja": "101が最もよく見える20分登山道。階段が急である。",
     "zh": "20分钟的徒步路线，最佳景观101。楼梯很陡。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "고궁에서 101, 샹산 일몰, 라오허까지",
    "en": "Palace Museum, 101, sunset on Xiangshan, Raohe",
    "ja": "故宮から101、上山日没、ラオハへ",
    "zh": "从故宫到101、香山日落、饶河"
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
     "time": "08:40",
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
      "ko": "紅線으로 士林까지 10분, 역 앞 버스로 박물원까지 15분. 이지카드를 미리 충전하세요.",
      "en": "Ten minutes on the Red line to Shilin, then fifteen by bus to the museum. Top up the EasyCard first.",
      "ja": "紅線で士林まで10分、駅前バスで博物館まで15分。イージーカードを事前に充電してください。",
      "zh": "乘火车10分钟到西民，在车站前乘公交车15分钟到博物馆。请提前为悠游卡充值。"
     }
    },
    {
     "phase": "morning",
     "time": "09:20",
     "name": {
      "ko": "국립고궁박물원",
      "en": "National Palace Museum",
      "ja": "国立故宮博物院",
      "zh": "国立故宫博物院"
     },
     "q": "國立故宮博物院",
     "move": {
      "ko": "지하철 + 버스 25분",
      "en": "MRT + bus 25 min",
      "ja": "地下鉄+バス25分",
      "zh": "地铁+公交车25分钟"
     },
     "desc": {
      "ko": "3층 옥기실과 2층 회화실, 그리고 毛公鼎·翠玉白菜. 단체 관광객은 10시 30분에 몰리니 그 전에 3층부터 보세요.",
      "en": "Jade on the third floor, painting on the second, and the Mao Gong ding and the jadeite cabbage. Tour groups arrive at 10:30 — take the third floor first.",
      "ja": "3階屋根室と2階絵画室、そして毛公鼎・翠玉白菜。団体観光客は10時30分に集まるので、その前に3階から見てください。",
      "zh": "三楼玉器室，二楼画室，还有毛公——鼎·翠玉白菜。团体游客10:30集合，请在此之前到3楼查看。"
     },
     "photo": "th-first"
    },
    {
     "phase": "lunch",
     "time": "12:20",
     "name": {
      "ko": "스린 시장 점심",
      "en": "Lunch at Shilin Market",
      "ja": "スリン市場ランチ",
      "zh": "士林市场午餐"
     },
     "q": "士林市場",
     "move": {
      "ko": "버스 15분",
      "en": "Bus 15 min",
      "ja": "バス15分",
      "zh": "乘巴士15分钟"
     },
     "desc": {
      "ko": "지하 식당가에서 蚵仔煎(굴오믈렛)과 大雞排(닭튀김). 낮에는 야시장보다 훨씬 한산합니다.",
      "en": "Downstairs: oyster omelette and a big fried chicken cutlet. Far quieter by day than the night market above.",
      "ja": "地下食堂街で蚵仔煎（牡蠣）と大雞排（鶏揚げ）。日中はナイトマーケットよりはるかに寒いです。",
      "zh": "地下餐厅有蚵仔煎和大鸡排。比白天的夜市安静很多。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "중정기념당",
      "en": "Chiang Kai-shek Memorial Hall",
      "ja": "中正記念堂",
      "zh": "中正纪念堂"
     },
     "q": "中正紀念堂",
     "move": {
      "ko": "지하철 20분",
      "en": "MRT 20 min",
      "ja": "地下鉄20分",
      "zh": "乘地铁20分钟"
     },
     "desc": {
      "ko": "광장이 넓어 사진이 시원합니다. 정각 위병 교대를 맞추려면 14:55에 도착하세요.",
      "en": "A big square and a clean photograph. Aim to arrive at 14:55 for the hourly guard change.",
      "ja": "広場が広く、写真が涼しい。直角の衛兵交代を合わせるには14:55に到着します。",
      "zh": "广场很大，照片很酷。请于 14:55 抵达，准时换班。"
     }
    },
    {
     "phase": "afternoon",
     "time": "15:20",
     "name": {
      "ko": "타이베이 101",
      "en": "Taipei 101",
      "ja": "台北101",
      "zh": "台北101"
     },
     "q": "台北101 觀景台",
     "move": {
      "ko": "지하철 8분",
      "en": "MRT 8 min",
      "ja": "地下鉄8分",
      "zh": "乘地铁8分钟"
     },
     "desc": {
      "ko": "89층 전망대. 매표소는 사무동 1층입니다(2026년 7월부터). 해 지기 전에 올라가면 낮과 밤을 한 번에 봅니다.",
      "en": "The 89th floor; the ticket desk is on the office tower's ground floor. Go up before sunset and you get both lights.",
      "ja": "89階展望台。切符売り場は事務洞1階です（2026年7月から）。なる前に上がると、昼と夜を一度に見る",
      "zh": "89层观景台。售票处位于办公楼一楼（2026年7月起）。如果你在太阳落山之前上去，你可以同时看到白天和黑夜。"
     }
    },
    {
     "phase": "afternoon",
     "time": "17:00",
     "name": {
      "ko": "샹산 일몰",
      "en": "Sunset on Xiangshan",
      "ja": "上山日没",
      "zh": "象山日落"
     },
     "q": "象山 步道",
     "move": {
      "ko": "지하철 10분 + 등산 20분",
      "en": "MRT 10 min + 20 min climb",
      "ja": "地下鉄10分+登山20分",
      "zh": "地铁10分钟+徒步20分钟"
     },
     "desc": {
      "ko": "101이 정면으로 보이는 바위 전망대. 계단이 가파르고 물을 팔지 않으니 미리 사 두세요. 해는 17시 20분 무렵 집니다.",
      "en": "A rock ledge facing 101 head-on. The steps are steep and nobody sells water — bring it. Sunset is around 17:20.",
      "ja": "101が正面に見える岩展望台。階段が急で水を売らないので、あらかじめ購入してください。年は17時20分頃になります。",
      "zh": "可以直接看到101的岩石展望台。楼梯很陡，而且他们不卖水，所以要提前买。 17点20分左右太阳落山。"
     }
    },
    {
     "phase": "evening",
     "time": "18:40",
     "name": {
      "ko": "라오허 야시장",
      "en": "Raohe Night Market",
      "ja": "ラオハナイトマーケット",
      "zh": "饶河夜市"
     },
     "q": "饒河街觀光夜市",
     "move": {
      "ko": "지하철 12분",
      "en": "MRT 12 min",
      "ja": "地下鉄12分",
      "zh": "乘地铁12分钟"
     },
     "desc": {
      "ko": "입구 후추빵부터. 약초탕과 오징어국수로 저녁을 채우고, 마지막은 망고빙수.",
      "en": "Pepper bun at the entrance, then herbal soup and squid noodles, and mango ice to finish.",
      "ja": "入り口コショウパンから。薬草湯とイカ麺で夕食を満たし、最後はマンゴー氷水。",
      "zh": "来自入口处的胡椒面包。晚餐是药材炖汤和鱿鱼面，最后是芒果刨冰。"
     }
    },
    {
     "phase": "evening",
     "time": "20:10",
     "name": {
      "ko": "쑹산문화창의단지 야경",
      "en": "Songshan park after dark",
      "ja": "松山文化創意団地の夜景",
      "zh": "松山文创园区夜景"
     },
     "q": "松山文創園區",
     "move": {
      "ko": "도보 15분",
      "en": "Walk 15 min",
      "ja": "徒歩15分",
      "zh": "步行15分钟"
     },
     "desc": {
      "ko": "야시장에서 걸어 10분. 붉은 벽돌 창고에 불이 들어오고 사람이 빠진 101이 다시 보입니다.",
      "en": "Ten minutes on foot from the market: the brick warehouses lit up and 101 again, with the crowd gone.",
      "ja": "ナイトマーケットから徒歩10分。赤レンガの倉庫に火が入り、人が落ちた101が再び見えます。",
      "zh": "距离夜市步行10分钟。红砖仓库里的灯亮了，又看到101，空无一人。"
     }
    },
    {
     "phase": "return",
     "time": "21:00",
     "name": {
      "ko": "타이베이역",
      "en": "Taipei Main Station",
      "ja": "台北駅",
      "zh": "台北车站"
     },
     "q": "台北車站",
     "move": {
      "ko": "지하철 10분",
      "en": "MRT 10 min",
      "ja": "地下鉄10分",
      "zh": "乘地铁10分钟"
     },
     "desc": {
      "ko": "쑹산선으로 한 번에. 막차는 자정 무렵입니다.",
      "en": "One ride on the Songshan line; trains until around midnight.",
      "ja": "松山線で一度に。終電は真夜中頃です。",
      "zh": "松山线一站。最后一班火车是在午夜左右。"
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
    "emoji": "🥛",
    "dish": {
     "ko": "콩국 · 유탸오",
     "en": "Soy milk · youtiao",
     "ja": "大豆・ユタオ",
     "zh": "黄豆汤·鱼条"
    },
    "note": {
     "ko": "역 근처 아침집은 06시에 엽니다.",
     "en": "Breakfast shops near the station open at six.",
     "ja": "駅近くの朝食ハウスは06時にオープンします。",
     "zh": "车站附近的早餐餐厅营业时间为06:00。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🦪",
    "dish": {
     "ko": "굴오믈렛 · 닭튀김",
     "en": "Oyster omelette · fried chicken",
     "ja": "カキオムレツ・フライドフライ",
     "zh": "蚵仔煎·炸鸡"
    },
    "note": {
     "ko": "스린 시장 지하.",
     "en": "Under Shilin Market.",
     "ja": "スリン市場地下。",
     "zh": "士林市场地下一层。"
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
     "ko": "망고빙수",
     "en": "Mango shaved ice",
     "ja": "マンゴー氷水",
     "zh": "芒果刨冰"
    },
    "note": {
     "ko": "여름이면 곳곳에, 겨울이면 딸기로 바뀝니다.",
     "en": "Mango in summer, strawberry in winter.",
     "ja": "夏なら随所に、冬ならいちごに変わります。",
     "zh": "夏天，它们无处不在，冬天，它们就变成了草莓。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🥟",
    "dish": {
     "ko": "후추빵 · 약초탕",
     "en": "Pepper bun · herbal soup",
     "ja": "コショウパン・薬草湯",
     "zh": "胡椒面包·药材汤"
    },
    "note": {
     "ko": "라오허 입구와 안쪽.",
     "en": "At the entrance and deeper in at Raohe.",
     "ja": "ラオハの入り口と内側。",
     "zh": "饶河入口及内部。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "처음 방문",
     "en": "First visit",
     "ja": "初めての訪問",
     "zh": "第一次访问"
    },
    "v": {
     "ko": "대만의 대표 장면을 한 번에 모았습니다.",
     "en": "Every signature scene in one line.",
     "ja": "台湾の代表シーンを一度に集めました。",
     "zh": "台湾代表性场景集于一处。"
    }
   },
   {
    "k": {
     "ko": "비 오는 날",
     "en": "Rainy day",
     "ja": "雨の日",
     "zh": "下雨天"
    },
    "v": {
     "ko": "오전은 박물원, 오후는 101 실내라 우산만 있으면 됩니다.",
     "en": "Museum in the morning, 101 indoors after — one umbrella is enough.",
     "ja": "午前は博物館、午後は101室内なので傘だけでいいです。",
     "zh": "上午在博物馆，下午在101内，所以只需要带把伞就可以了。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "입장료 두 곳 NT$950 + 식사·교통 NT$800 안팎.",
     "en": "Two tickets NT$950 plus about NT$800 for food and transport.",
     "ja": "入場料2ヶ所NT$950+食事・交通NT$800前後。",
     "zh": "两个地方的门票是新台币950元+餐费和交通在新台币800元左右。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-first",
    "cap": {
     "ko": "국립고궁박물원",
     "en": "The National Palace Museum",
     "ja": "国立故宮博物院",
     "zh": "国立故宫博物院"
    }
   },
   {
    "file": "taipei-p2",
    "cap": {
     "ko": "중정기념당",
     "en": "Chiang Kai-shek Memorial Hall",
     "ja": "中正記念堂",
     "zh": "中正纪念堂"
    }
   },
   {
    "file": "taipei-p3",
    "cap": {
     "ko": "101 전망대의 도시",
     "en": "The city from Taipei 101",
     "ja": "101展望台の街",
     "zh": "101个天文台城市"
    }
   },
   {
    "file": "taipei-p4",
    "cap": {
     "ko": "라오허 야시장",
     "en": "Raohe Night Market",
     "ja": "ラオハナイトマーケット",
     "zh": "饶河夜市"
    }
   }
  ],
  "tip": {
   "ko": "고궁박물원은 월요일도 열지만(연중무휴) 단체 관광객 시간(10:30~12:00)을 피하는 게 좋습니다. 101은 2027년 1월 18일부터 값이 오릅니다.",
   "en": "The Palace Museum opens daily, but avoid the tour-group window (10:30–12:00). Taipei 101 raises its ticket on 18 January 2027.",
   "ja": "故宮博物院は月曜日も開かれますが（年中無休）団体観光客時間（10:30～12:00）を避けるのが良いでしょう。 101は2027年1月18日から値が上がります。",
   "zh": "故宫博物院周一也开放（全年开放），但最好避开团体旅游时间（10:30-12:00）。 101 将从 2027 年 1 月 18 日起升值。"
  }
 },
 {
  "id": "nightmarket",
  "emoji": "🍢",
  "tint": "#E07A3F",
  "name": {
   "ko": "야시장 미식",
   "en": "Night-market crawl",
   "ja": "夜市グルメ",
   "zh": "夜市美食"
  },
  "sub": {
   "ko": "닝샤 · 화시제 · 라오허 · 스린",
   "en": "Ningxia · Huaxi · Raohe · Shilin",
   "ja": "寧夏・華西街・饒河・士林",
   "zh": "宁夏・华西街・饶河・士林"
  },
  "tag": {
   "ko": "네 곳을 걸으며 저녁을 네 번 먹는 하루",
   "en": "Four markets, four dinners",
   "ja": "四つの夜市を歩き、夕食を四回",
   "zh": "走四个夜市，吃四顿晚饭"
  },
  "intro": {
   "ko": "대만의 야시장은 관광지가 아니라 저녁 식당입니다. 이 코스는 네 곳을 골라 15시 30분부터 밤 10시까지 조금씩 먹으며 걷습니다. 대다오청에서 말린 오징어 냄새로 시작해 닝샤의 굴오믈렛, 화시제의 뱀탕 골목(무섭다면 지나가기만), 라오허의 후추빵, 스린의 닭튀김으로 끝납니다. 한 곳에서 배불리 먹지 말고 네 번 나눠 드세요.",
   "en": "Taiwan's night markets are not attractions; they are the dinner table. This course walks four of them from 15:30 to ten, eating a little at each: dried squid in the air at Dadaocheng, oyster omelette at Ningxia, Huaxi's snake-soup lane (walk past if you like), the pepper bun at Raohe, fried chicken at Shilin. Do not fill up in one place — eat four times.",
   "ja": "台湾のナイトマーケットは観光地ではなく、夕食レストランです。このコースは4つの場所を選び、15時30分から夜10時まで少しずつ食べながら歩きます。大淘庁で乾燥したイカの匂いで始まり、寧夏のカキオムレツ、和時制の蛇湯路地（怖いなら通り過ぎるだけ）、ラオハーのコショウパン、スリンの鶏揚げで終わります。一箇所でお腹いっぱい食べないで4回分けてお召し上がりください。",
   "zh": "台湾的夜市是晚餐餐厅，不是旅游景点。在这个课程中，您选择四个地方，在下午 15:30 到 10:00 期间一边吃一点东西一边散步。从大稻城的鱿鱼干的香味开始，到宁夏的蚵仔煎、花世界街的蛇汤胡同（害怕的就路过）、饶河的辣椒包、石林的炸鸡结束。不要一次吃饱，而是分四份吃。"
  },
  "seasons": [
   {
    "ko": "저녁 코스",
    "en": "An evening course",
    "ja": "ディナーコース",
    "zh": "晚餐课程"
   },
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "비 와도 됨",
    "en": "Works in rain",
    "ja": "雨が降る",
    "zh": "下雨也没关系"
   }
  ],
  "transport": {
   "ko": "지하철 + 도보",
   "en": "MRT + walking",
   "ja": "地下鉄+徒歩",
   "zh": "地铁+步行"
  },
  "duration": {
   "ko": "약 7시간",
   "en": "About 7 hours",
   "ja": "約7時間",
   "zh": "约7小时"
  },
  "hub": {
   "ko": "타이베이역 (台北車站)",
   "en": "Taipei Main Station",
   "q": "台北車站",
   "note": {
    "ko": "닝샤 야시장은 中山역에서 도보 8분, 대다오청은 北門역에서 10분입니다. 15시에 역에서 나와 北門역 방향으로 걸으면 동선이 자연스럽습니다.",
    "en": "Ningxia market is eight minutes on foot from Zhongshan station, Dadaocheng ten from Beimen. Leave the station at three and walk towards Beimen.",
    "ja": "寧夏ナイトマーケットは中山駅から徒歩8分、大泰庁は北門駅から10分です。 15時に駅から出て北門駅に向かって歩くと銅線が自然になります。",
    "zh": "宁夏夜市距离中山站有8分钟步行路程，大稻埕距离北门站有10分钟步行路程。如果15:00出站，往北门站方向走，路线就自然了。"
   },
   "ja": "台北駅 (台北車站)",
   "zh": "台北车站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "닝샤 야시장",
     "en": "Ningxia Night Market",
     "ja": "寧夏ナイトマーケット",
     "zh": "宁夏夜市"
    },
    "q": "寧夏夜市",
    "note": {
     "ko": "17:00~01:00, 中山역 1번 출구. 굴오믈렛과 돼지간 탕.",
     "en": "5 p.m. to 1 a.m., Zhongshan exit 1 — oyster omelette and pork-liver soup.",
     "ja": "17:00～01:00、中山駅1番出口。ガムオムレツとブタの間のお湯。",
     "zh": "17:00~01:00，中山站1号出口。蚵仔煎和猪肝汤。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "화시제 야시장",
     "en": "Huaxi Street Night Market",
     "ja": "和視祭ナイトマーケット",
     "zh": "华西街夜市"
    },
    "q": "華西街夜市",
    "note": {
     "ko": "龍山寺 옆. 뱀탕 골목으로 유명하지만 다른 노점도 많습니다.",
     "en": "Beside Longshan Temple; famous for its snake-soup lane, but plenty of other stalls.",
     "ja": "龍山寺の隣。バンタン路地で有名ですが、他の露店も多いです。",
     "zh": "龙山寺旁边。它以炖蛇巷而闻名，但也有许多其他街头摊位。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "라오허 야시장",
     "en": "Raohe Night Market",
     "ja": "ラオハナイトマーケット",
     "zh": "饶河夜市"
    },
    "q": "饒河街觀光夜市",
    "note": {
     "ko": "17:00~24:00, 松山역 5번 출구.",
     "en": "5 p.m. to midnight, Songshan exit 5.",
     "ja": "17:00～24:00、松山駅5番出口。",
     "zh": "17:00~24:00，松山站5号出口。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "스린 야시장",
     "en": "Shilin Night Market",
     "ja": "スリンナイトマーケット",
     "zh": "士林夜市"
    },
    "q": "士林夜市",
    "note": {
     "ko": "16:00~24:00, 劍潭역 1번 출구. 가장 크고 가장 붐빕니다.",
     "en": "4 p.m. to midnight, Jiantan exit 1 — the biggest and busiest.",
     "ja": "16:00～24:00、劍潭駅1番出口。最大で最も混雑しています。",
     "zh": "16:00~24:00，元吉站1号出口。这是最大、最拥挤的。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "대다오청 · 디화제",
     "en": "Dadaocheng & Dihua Street",
     "ja": "大田清・デ話題",
     "zh": "稻城·迪化街"
    },
    "q": "迪化街",
    "note": {
     "ko": "해 질 무렵이 가장 예쁜 오래된 상가 거리.",
     "en": "The old shop street, prettiest at dusk.",
     "ja": "夕暮れ時が最もきれいな古い商店街。",
     "zh": "夕阳下最美的老商业街。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "디화제에서 스린까지, 네 번의 저녁",
    "en": "Dihua Street to Shilin: four dinners",
    "ja": "デ話題からスリンまで、4回の夜",
    "zh": "从迪化街到士林，四个晚上"
   },
   "meta": {
    "ko": "8곳 · 약 7시간 · 지하철 4회",
    "en": "8 stops · about 7 hours · four MRT rides",
    "ja": "8か所・約7時間・地下鉄4回",
    "zh": "8 个地点，约 7 小时，乘坐 4 次地铁"
   },
   "steps": [
    {
     "phase": "start",
     "time": "15:30",
     "name": {
      "ko": "타이베이역 · 北門역",
      "en": "Taipei Main · Beimen",
      "ja": "台北駅・北門駅",
      "zh": "台北车站·北门车站"
     },
     "q": "北門站",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "지하철 한 정거장. 北門역 2번 출구로 나오면 옛 성문이 보이고, 그 너머가 디화제입니다.",
      "en": "One stop on the MRT. Beimen exit 2 puts the old city gate in front of you, and Dihua Street beyond it.",
      "ja": "地下鉄一駅。 北門駅2番出口から出ると、古い城門が見え、その向こうがデ話題です。",
      "zh": "地铁一站。从北门站2号出口出来，就是老城门，再往前就是迪化街。"
     }
    },
    {
     "phase": "afternoon",
     "time": "15:50",
     "name": {
      "ko": "디화제 · 대다오청",
      "en": "Dihua Street, Dadaocheng",
      "ja": "デ話題・大忠清",
      "zh": "迪化街和稻城"
     },
     "q": "迪化街 台北",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "말린 오징어·한약·차·건어물이 늘어선 오래된 상가 거리. 워밍업으로 땅콩 과자 하나, 찻집에서 한 잔. 해가 지기 전 처마선이 예쁩니다.",
      "en": "Old shopfronts stacked with dried squid, herbs, tea and dried fish. Warm up with a peanut brittle and a glass of tea; the eaves are at their best before sunset.",
      "ja": "干しイカ・漢方薬・茶・干物が並ぶ古い商店街。ウォーミングアップでピーナッツスイーツ一つ、茶屋で一杯。日が沈む前に軒先がきれいです。",
      "zh": "一条古老的商业街，两旁摆满了鱿鱼干、药材、茶叶、鱼干。为了热身，我在茶馆吃了一份花生零食和一杯茶。太阳落山前，屋檐很漂亮。"
     },
     "photo": "th-tea"
    },
    {
     "phase": "evening",
     "time": "17:00",
     "name": {
      "ko": "닝샤 야시장",
      "en": "Ningxia Night Market",
      "ja": "寧夏ナイトマーケット",
      "zh": "宁夏夜市"
     },
     "q": "寧夏夜市",
     "move": {
      "ko": "지하철 8분",
      "en": "MRT 8 min",
      "ja": "地下鉄8分",
      "zh": "乘地铁8分钟"
     },
     "desc": {
      "ko": "1차 저녁. 蚵仔煎(굴오믈렛), 豬肝湯(돼지간 탕), 麻油雞(참기름 닭탕)을 한 접시씩. 길이가 400m라 끝까지 걸어 보세요.",
      "en": "First dinner: oyster omelette, pork-liver soup, sesame-oil chicken, a plate of each. The street is 400 m long — walk the whole thing.",
      "ja": "一次夜。 蚵仔煎（かきオムレツ）、豬肝湯（豚肝湯）、麻油雞（ごま油鶏湯）を一皿ずつ。長さ400mで最後まで歩いてみてください。",
      "zh": "第一顿晚餐。蚵仔煎、猪肝汤、麻油鸡各一盘。长400m，走到尽头。"
     }
    },
    {
     "phase": "evening",
     "time": "18:20",
     "name": {
      "ko": "화시제 야시장",
      "en": "Huaxi Street Night Market",
      "ja": "和視祭ナイトマーケット",
      "zh": "华西街夜市"
     },
     "q": "華西街夜市",
     "move": {
      "ko": "지하철 6분",
      "en": "MRT 6 min",
      "ja": "地下鉄6分",
      "zh": "乘地铁6分钟"
     },
     "desc": {
      "ko": "아치형 지붕 아래 노점이 이어집니다. 뱀탕집은 구경만 해도 되고, 胡椒餅(후추빵)과 麻糬(찹쌀떡)은 꼭 드세요.",
      "en": "Stalls under an arched roof. Look at the snake shops if you like; do eat the pepper bun and the mochi.",
      "ja": "アーチ型屋根の下に露点が続きます。蛇湯屋は見物だけでもいいし、胡椒餅（コショウパン）と麻糬（もち米餅）はぜひお召し上がりください。",
      "zh": "拱形屋顶下，摊位一字排开。你可以看看炖蛇餐厅，但一定要尝尝胡椒面包和麻糬（糯米糕）。"
     }
    },
    {
     "phase": "evening",
     "time": "19:10",
     "name": {
      "ko": "룽산사 야간",
      "en": "Longshan Temple at night",
      "ja": "龍山寺夜間",
      "zh": "龙山寺的夜景"
     },
     "q": "龍山寺 台北",
     "move": {
      "ko": "도보 3분",
      "en": "Walk 3 min",
      "ja": "徒歩3分",
      "zh": "步行3分钟"
     },
     "desc": {
      "ko": "밤의 사당은 낮과 다릅니다. 등불 아래에서 기도하는 사람들, 향 연기, 종소리. 21시 45분까지 열려 있습니다.",
      "en": "The temple at night is another place: lantern light, incense, bells, people praying. Open until 21:45.",
      "ja": "夜の寺院は昼とは異なります。ランタンの下で祈る人々、香の煙、鐘。 21時45分まで開いています。",
      "zh": "晚上的神社和白天不一样。人们在灯笼下祈祷，香火缭绕，钟声敲响。营业至 21:45。"
     }
    },
    {
     "phase": "evening",
     "time": "20:00",
     "name": {
      "ko": "라오허 야시장",
      "en": "Raohe Night Market",
      "ja": "ラオハナイトマーケット",
      "zh": "饶河夜市"
     },
     "q": "饒河街觀光夜市",
     "move": {
      "ko": "지하철 8분",
      "en": "MRT 8 min",
      "ja": "地下鉄8分",
      "zh": "乘地铁8分钟"
     },
     "desc": {
      "ko": "3차. 입구 후추빵은 줄이 길어도 10분, 그다음 약초탕과 오징어국수. 쑹산역 5번 출구 바로 앞입니다.",
      "en": "Third stop: ten minutes in the entrance queue for the pepper bun, then herbal soup and squid noodles. Songshan exit 5 is at the gate.",
      "ja": "3次。入り口コショウパンは、列が長くても10分、その後ハーブとイカ麺。松山駅5番出口のすぐ前です。",
      "zh": "第三。入口处排了很长的队，买胡椒面包，10分钟，然后是药材汤和鱿鱼面。位于松山站5号出口前。"
     }
    },
    {
     "phase": "evening",
     "time": "21:00",
     "name": {
      "ko": "스린 야시장",
      "en": "Shilin Night Market",
      "ja": "スリンナイトマーケット",
      "zh": "士林夜市"
     },
     "q": "士林夜市",
     "move": {
      "ko": "지하철 12분",
      "en": "MRT 12 min",
      "ja": "地下鉄12分",
      "zh": "乘地铁12分钟"
     },
     "desc": {
      "ko": "마지막. 大雞排(닭튀김)과 珍珠奶茶, 그리고 地瓜球(고구마 볼). 지하 식당가와 골목이 이어져 있어 끝이 잘 안 보입니다.",
      "en": "The last one: a big fried chicken cutlet, bubble tea, sweet-potato balls. The basement food hall and the lanes run into each other — it is hard to find the end.",
      "ja": "最後。 大雞排（鶏揚げ）と珍珠奶茶、そして地瓜球（さつまいもボール）。地下食堂街と路地が続いており、端がよく見えません。",
      "zh": "最后的。 大鸡排、珍珠奶茶、地瓜球。地下餐厅区和巷子是相连的，很难看到尽头。"
     }
    },
    {
     "phase": "return",
     "time": "22:20",
     "name": {
      "ko": "타이베이역",
      "en": "Taipei Main Station",
      "ja": "台北駅",
      "zh": "台北车站"
     },
     "q": "台北車站",
     "move": {
      "ko": "지하철 8분",
      "en": "MRT 8 min",
      "ja": "地下鉄8分",
      "zh": "乘地铁8分钟"
     },
     "desc": {
      "ko": "劍潭역에서 紅線으로 4정거장. 막차는 자정 무렵까지 있습니다.",
      "en": "Four stops on the Red line from Jiantan; trains until around midnight.",
      "ja": "劍潭駅から紅線で4駅。終車は真夜中頃まであります。",
      "zh": "从剑潭站乘坐红线 4 站即可到达。最后一班火车运行至午夜左右。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "1차",
     "en": "First",
     "ja": "一次",
     "zh": "第一名"
    },
    "emoji": "🦪",
    "dish": {
     "ko": "굴오믈렛 · 돼지간 탕",
     "en": "Oyster omelette · pork-liver soup",
     "ja": "ガムオムレツ・豚の湯",
     "zh": "蚵仔煎·猪肝汤"
    },
    "note": {
     "ko": "닝샤. 1접시 NT$70~100.",
     "en": "Ningxia; NT$70–100 a plate.",
     "ja": "寧夏。 1皿NT$70~100。",
     "zh": "宁夏.每盘新台币70~100元。"
    }
   },
   {
    "slot": {
     "ko": "2차",
     "en": "Second",
     "ja": "二次",
     "zh": "第二名"
    },
    "emoji": "🥮",
    "dish": {
     "ko": "후추빵 · 찹쌀떡",
     "en": "Pepper bun · mochi",
     "ja": "コショウパン・もち米餅",
     "zh": "胡椒面包、糯米糕"
    },
    "note": {
     "ko": "화시제. 후추빵은 갓 나온 것만 사세요.",
     "en": "Huaxi; only buy a pepper bun straight from the oven.",
     "ja": "話題制。コショウパンは新鮮なものだけ買ってください。",
     "zh": "华瑟杰。只买新鲜制作的胡椒面包。"
    }
   },
   {
    "slot": {
     "ko": "3차",
     "en": "Third",
     "ja": "三次",
     "zh": "第三名"
    },
    "emoji": "🦑",
    "dish": {
     "ko": "약초탕 · 오징어국수",
     "en": "Herbal soup · squid noodles",
     "ja": "薬草湯・イカ麺",
     "zh": "药材炖汤·鱿鱼面"
    },
    "note": {
     "ko": "라오허 안쪽.",
     "en": "Deep inside Raohe.",
     "ja": "ラオハの奥。",
     "zh": "饶河境内。"
    }
   },
   {
    "slot": {
     "ko": "4차",
     "en": "Fourth",
     "ja": "4次",
     "zh": "第四名"
    },
    "emoji": "🍗",
    "dish": {
     "ko": "닭튀김 · 고구마 볼",
     "en": "Fried chicken · sweet-potato balls",
     "ja": "チキンフライ・サツマイモボール",
     "zh": "炸鸡·红薯丸子"
    },
    "note": {
     "ko": "스린. 닭튀김은 둘이 나눠도 큽니다.",
     "en": "Shilin; one cutlet is enough for two.",
     "ja": "スリン。鶏の揚げ物は二人で分けても大きいです。",
     "zh": "石林。炸鸡份量很大，可以两个人分享。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "저녁만 비운 날",
     "en": "A free evening",
     "ja": "夕方だけ空いた日",
     "zh": "只有晚上空虚的一天"
    },
    "v": {
     "ko": "15시 30분에 시작해 22시에 끝납니다.",
     "en": "Runs 15:30 to 22:00.",
     "ja": "15時30分に始まり22時に終わります。",
     "zh": "15:30开始，22:00结束。"
    }
   },
   {
    "k": {
     "ko": "비 오는 날",
     "en": "Rainy day",
     "ja": "雨の日",
     "zh": "下雨天"
    },
    "v": {
     "ko": "화시제와 스린은 지붕이 있어 우산만 있으면 됩니다.",
     "en": "Huaxi and Shilin are covered; an umbrella covers the rest.",
     "ja": "化試剤とスリンは屋根があり、傘だけでいいです。",
     "zh": "花世界街和士林都有屋顶，所以你只需要带把伞就可以了。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "1인 NT$600~800이면 네 곳을 다 먹습니다.",
     "en": "NT$600–800 eats all four markets.",
     "ja": "1人NT$600～800なら、4つの場所をすべて食べます。",
     "zh": "四个地方都可以吃，每人新台币600-800元。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-nightmarket",
    "cap": {
     "ko": "야시장 노점",
     "en": "Night-market stalls",
     "ja": "ナイトマーケット露店",
     "zh": "夜市摊位"
    }
   },
   {
    "file": "taipei-p4",
    "cap": {
     "ko": "라오허 야시장",
     "en": "Raohe Night Market",
     "ja": "ラオハナイトマーケット",
     "zh": "饶河夜市"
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
   },
   {
    "file": "taichung-p3",
    "cap": {
     "ko": "펑자 야시장",
     "en": "Fengjia Night Market",
     "ja": "パンジャナイトマーケット",
     "zh": "逢甲夜市"
    }
   }
  ],
  "tip": {
   "ko": "야시장은 18~20시가 가장 붐빕니다. 값은 대부분 정찰제이고 현금이 편합니다 — 1,000 NT$짜리는 잘 안 받습니다. 쓰레기는 노점 옆 봉투에.",
   "en": "Peak crush is 18:00–20:00. Prices are mostly fixed and cash is easier — NT$1,000 notes are unwelcome. Bin your rubbish in the bags beside the stalls.",
   "ja": "夜市場は18～20時が一番混んでいます。値は主に偵察制であり、現金が楽です - 1,000 NT $の額はうまくいきません。ゴミは露店横の封筒に。",
   "zh": "夜市在18:00至20:00期间最为拥挤。价格大多固定，现金也很方便，1000元新台币很少接受。垃圾放在摊位旁边的袋子里。"
  }
 },
 {
  "id": "tea",
  "emoji": "🍵",
  "tint": "#8FAE6B",
  "name": {
   "ko": "차와 감성 골목",
   "en": "Tea and old lanes",
   "ja": "茶と路地",
   "zh": "茶与巷弄"
  },
  "sub": {
   "ko": "디화제 · 화산1914 · 마오콩",
   "en": "Dihua Street · Huashan 1914 · Maokong",
   "ja": "迪化街・華山1914・猫空",
   "zh": "迪化街・华山1914・猫空"
  },
  "tag": {
   "ko": "한 잔씩 마시며 오래 걷는 하루",
   "en": "A day of slow walking and small cups",
   "ja": "一杯ずつ飲みながらゆっくり歩く一日",
   "zh": "一杯一杯地喝茶，慢慢走一天"
  },
  "intro": {
   "ko": "타이베이에서 차는 마시는 것보다 앉아 있는 일에 가깝습니다. 오래된 상가 거리 디화제에서 찻집 하나를 고르고, 옛 술 공장을 고친 화산1914에서 커피를 마시고, 해 질 무렵에는 곤돌라를 타고 산 위 마오콩에 올라 차를 마시며 도시 불빛을 봅니다. 걸음은 느리고 앉는 시간이 많은 코스입니다.",
   "en": "In Taipei, tea is less about drinking than about sitting. Pick one teahouse on the old shop street of Dihua, take coffee in the converted wine factory at Huashan 1914, and at dusk ride the gondola up to Maokong for tea above the city lights. Slow steps, a lot of sitting.",
   "ja": "台北では、お茶は飲むよりも座っていることに近いです。旧商店街のデ話題で茶屋を選び、旧酒工場を直した火山1914でコーヒーを飲み、夕暮れ頃にはゴンドラに乗って山の上のマオコンに上がり、お茶を飲みながら街の光を眺めます。ペースはゆっくりと座る時間が多いコースです。",
   "zh": "在台北，喝茶与其说是喝茶，不如说是坐着的事情。在老商业街迪化街挑一家茶店，在老酒厂改造的华山1914喝咖啡，日落时分坐缆车上山猫空，喝茶看城市灯光。这是一个需要缓慢行走并花费大量时间坐着的路线。"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "비 오는 날",
    "en": "Good in rain",
    "ja": "雨の日",
    "zh": "下雨天"
   },
   {
    "ko": "해 질 무렵",
    "en": "At dusk",
    "ja": "夕暮れ時",
    "zh": "日落时"
   }
  ],
  "transport": {
   "ko": "지하철 + 곤돌라 + 도보",
   "en": "MRT + gondola + walking",
   "ja": "地下鉄+ゴンドラ+徒歩",
   "zh": "地铁+缆车+步行"
  },
  "duration": {
   "ko": "약 10시간",
   "en": "About 10 hours",
   "ja": "約10時間",
   "zh": "约10小时"
  },
  "hub": {
   "ko": "북문역 (北門站)",
   "en": "Beimen Station",
   "q": "北門站",
   "note": {
    "ko": "타이베이역에서 한 정거장. 2번 출구로 나오면 옛 성문과 디화제가 이어집니다. 저녁에는 動物園역에서 마오콩 곤돌라를 타고 내려오니, 하루권 대신 편도로 사는 게 낫습니다.",
    "en": "One stop from Taipei Main; exit 2 leads to the old gate and Dihua Street. In the evening you come down by the Maokong gondola from the Zoo station, so buy one-way tickets rather than a day pass.",
    "ja": "台北駅から一駅。 2番出口から出ると、古い城門とデ話題が続きます。夕方には、動物園駅でマオコンゴンドラに乗って降りてくるので、一日券の代わりに片道で暮らす方がいいです。",
    "zh": "距台北车站一站。从2号出口出来，就能看到古城门和Dihwaje。晚上从教保公园站坐猫空缆车下来，所以最好买单程票而不是一日票。"
   },
   "ja": "北門駅（北門站）",
   "zh": "北门站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "디화제 찻집",
     "en": "Dihua Street teahouses",
     "ja": "デ話題茶屋",
     "zh": "迪化街茶馆"
    },
    "q": "迪化街 茶",
    "note": {
     "ko": "오래된 상가 안쪽에 작은 찻집이 여럿 있습니다.",
     "en": "Several small teahouses sit inside the old shopfronts.",
     "ja": "古い商店街の内側に小さな茶屋がたくさんあります。",
     "zh": "老购物中心内有几家小茶馆。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "화산1914 창의문화단지",
     "en": "Huashan 1914 Creative Park",
     "ja": "火山1914創造文化団地",
     "zh": "华山1914创意文化园区"
    },
    "q": "華山1914文化創意產業園區",
    "note": {
     "ko": "옛 주류공장. 무료로 들어가고 카페·서점·전시가 있습니다.",
     "en": "An old winery, free to enter, with cafés, a bookshop and exhibitions.",
     "ja": "旧酒類工場。無料で入ってカフェ・書店・展示があります。",
     "zh": "老酒厂。免费入场，里面有咖啡馆、书店、展览。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "마오콩 찻집 거리",
     "en": "Maokong teahouses",
     "ja": "マオコン茶屋街",
     "zh": "猫空茶楼街"
    },
    "q": "貓空 茶",
    "note": {
     "ko": "곤돌라 종점에서 도보 10분, 산등성이 찻집들.",
     "en": "Ten minutes from the gondola terminus, teahouses along the ridge.",
     "ja": "ゴンドラ終点から徒歩10分、山登り茶屋。",
     "zh": "从缆车尽头步行10分钟，山脊上有茶馆。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "쑹산문화창의단지",
     "en": "Songshan Cultural Park",
     "ja": "松山文化創造団地",
     "zh": "松山文创综合体"
    },
    "q": "松山文創園區",
    "note": {
     "ko": "담배공장을 고친 공원, 서점과 카페.",
     "en": "A tobacco factory turned park with a bookshop and cafés.",
     "ja": "タバコ工場を修理した公園、書店、カフェ。",
     "zh": "由烟草厂改建而成的公园、书店和咖啡馆。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "다다오청 부두",
     "en": "Dadaocheng wharf",
     "ja": "ダダオチョン桟橋",
     "zh": "大稻埕码头"
    },
    "q": "大稻埕碼頭",
    "note": {
     "ko": "강가 노을과 배. 저녁 산책로.",
     "en": "River sunset and boats; an evening walk.",
     "ja": "川沿いの夕焼けと船。夜の遊歩道。",
     "zh": "日落和河边的小船。晚上散步。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "디화제 찻집에서 마오콩 야경까지",
    "en": "Dihua teahouse to Maokong at night",
    "ja": "デ話題茶屋から真豆の夜景まで",
    "zh": "从迪化街茶馆到猫空夜景"
   },
   "meta": {
    "ko": "8곳 · 약 10시간 · 곤돌라 1회",
    "en": "8 stops · about 10 hours · one gondola ride",
    "ja": "8ヶ所・約10時間・ゴンドラ1回",
    "zh": "8 个地点，约 10 小时，乘坐 1 趟缆车"
   },
   "steps": [
    {
     "phase": "start",
     "time": "10:00",
     "name": {
      "ko": "北門역 · 디화제",
      "en": "Beimen · Dihua Street",
      "ja": "北門駅・デ話題",
      "zh": "北门站·迪化街"
     },
     "q": "北門站",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "성문을 지나 디화제로. 10시에는 상점이 막 문을 열고, 차 상자 뚜껑을 열어 냄새를 맡게 해 줍니다.",
      "en": "Through the gate onto Dihua Street. At ten the shops are just opening and the tea sellers lift the lids for you to smell.",
      "ja": "城門を通り過ぎてデ話題に。 10時には店がただドアを開け、お茶箱のふたを開けて臭いがする。",
      "zh": "穿过城门，前往迪化街。 10点，店刚开门，茶盒盖打开让你闻一闻。"
     }
    },
    {
     "phase": "morning",
     "time": "10:40",
     "name": {
      "ko": "찻집 한 곳",
      "en": "One teahouse",
      "ja": "お茶屋",
      "zh": "一个茶馆"
     },
     "q": "迪化街 茶館",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "골목 안쪽 찻집에서 동방미인(東方美人)이나 우롱 한 잔. 1인 NT$200~350, 다기를 놓고 우려 주는 집이면 앉아서 마시는 시간이 40분쯤 됩니다.",
      "en": "A teahouse off the main street for Dongfang Meiren or an oolong: NT$200–350 a person, and forty minutes of sitting if they brew it at the table.",
      "ja": "路地の中の茶屋で東方美人やウーロン一杯。 1人NT$200～350、茶器を置いて憂慮する家なら座って飲む時間が40分ほどになります。",
      "zh": "在巷子里的茶馆喝一杯东方美人或乌龙。每人200-350新台币，如果是在摆茶泡茶的房子里，可以坐下来喝40分钟左右。"
     },
     "photo": "th-tea"
    },
    {
     "phase": "lunch",
     "time": "12:10",
     "name": {
      "ko": "디화제 점심",
      "en": "Lunch on Dihua",
      "ja": "デ話題ランチ",
      "zh": "迪化街午餐"
     },
     "q": "迪化街 美食",
     "move": {
      "ko": "도보 3분",
      "en": "Walk 3 min",
      "ja": "徒歩3分",
      "zh": "步行3分钟"
     },
     "desc": {
      "ko": "국수 한 그릇과 滷味(루웨이, 조림 반찬). 오래된 상가 사이 골목 식당이 값싸고 맛있습니다.",
      "en": "A bowl of noodles and a plate of braised things (滷味). The lanes between the old shops are cheap and good.",
      "ja": "麺のボウルと滷味（ルウェイ、煮込みおかず）。古い商店街の間の路地レストランは安くておいしいです。",
      "zh": "一碗面条和卤味。老商场之间的巷子里的餐馆，便宜又好吃。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:20",
     "name": {
      "ko": "화산1914",
      "en": "Huashan 1914",
      "ja": "火山1914",
      "zh": "火山1914"
     },
     "q": "華山1914文化創意產業園區",
     "move": {
      "ko": "도보 25분 또는 버스 10분",
      "en": "Walk 25 min or bus 10 min",
      "ja": "徒歩25分またはバス10分",
      "zh": "步行25分钟或乘坐巴士10分钟"
     },
     "desc": {
      "ko": "붉은 벽돌 공장 사이로 나무가 자랍니다. 전시는 무료인 것도 있고, 카페에 앉아 한 시간을 보내기 좋습니다.",
      "en": "Trees growing between red-brick factory buildings. Some exhibitions are free, and the cafés are made for an hour of doing nothing.",
      "ja": "赤レンガ工場の間に木が成長します。展示は無料のものもあり、カフェに座って一時間を過ごすのに最適です。",
      "zh": "红砖工厂之间生长着树木。有些展览是免费的，在咖啡馆里坐上一个小时是个不错的地方。"
     }
    },
    {
     "phase": "afternoon",
     "time": "15:10",
     "name": {
      "ko": "쑹산문화창의단지",
      "en": "Songshan Cultural Park",
      "ja": "松山文化創造団地",
      "zh": "松山文创综合体"
     },
     "q": "松山文創園區",
     "move": {
      "ko": "버스 15분",
      "en": "Bus 15 min",
      "ja": "バス15分",
      "zh": "乘巴士15分钟"
     },
     "desc": {
      "ko": "옛 담배공장. 연못 앞 잔디에서 101이 보이고, 안쪽 서점이 조용합니다. 이 사이에 커피 한 잔.",
      "en": "The old tobacco factory: 101 above the lawn by the pond, a quiet bookshop inside. Coffee in between.",
      "ja": "古いタバコ工場。池の前の芝生から101が見え、奥の書店が静かです。この間にコーヒー1杯。",
      "zh": "老烟草厂。从池塘前的草坪可以看到101，里面的书店很安静。中间喝了一杯咖啡。"
     }
    },
    {
     "phase": "afternoon",
     "time": "16:30",
     "name": {
      "ko": "마오콩 곤돌라",
      "en": "Maokong Gondola",
      "ja": "マオコンゴンドラ",
      "zh": "猫空缆车"
     },
     "q": "貓空纜車",
     "move": {
      "ko": "지하철 15분 + 곤돌라 20분",
      "en": "MRT 15 min + gondola 20 min",
      "ja": "地下鉄15分+ゴンドラ20分",
      "zh": "地铁15分钟+缆车20分钟"
     },
     "desc": {
      "ko": "動物園역에서 곤돌라로 20분, 편도 NT$120. 유리바닥 칸은 대기 20분이 더 걸립니다. 올라가면서 타이베이 분지가 통째로 내려다보입니다.",
      "en": "Twenty minutes from the Zoo station, NT$120 each way. The glass-bottomed cabins cost another twenty minutes of queueing. The whole Taipei basin opens up on the way.",
      "ja": "動物園駅からゴンドラで20分、片道NT$120。ガラス床のカーンは大気に20分かかります。上がると台北盆地が丸ごと見渡せます。",
      "zh": "从教保花园站乘坐缆车20分钟，单程120元新台币。玻璃地板隔间需要额外等待 20 分钟。往上走，可以看到整个台北盆地。"
     }
    },
    {
     "phase": "evening",
     "time": "17:20",
     "name": {
      "ko": "마오콩 찻집",
      "en": "Tea on Maokong",
      "ja": "マオコン茶屋",
      "zh": "猫空茶馆"
     },
     "q": "貓空 茶館",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "산등성이 찻집에서 철관음 한 잔. 해가 지면 도시 불빛이 계곡 아래로 깔립니다. 1인 NT$300부터, 2시간 앉아도 눈치 주지 않습니다.",
      "en": "Tieguanyin at a ridge teahouse. After sunset the city lights spread out below the valley — from NT$300 a person, and nobody hurries you out after two hours.",
      "ja": "山登り茶屋で鉄管音のグラス。太陽が沈むと、街の光が谷の下に敷かれます。 1人NT$300から、2時間座っても気づいてくれません。",
      "zh": "山脊茶馆的一杯铁观音。当太阳落山时，城市的灯光落在山谷中。每人新台币300元起，坐上2个小时也不会有人注意到。"
     },
     "photo": "th-tea2"
    },
    {
     "phase": "return",
     "time": "19:40",
     "name": {
      "ko": "타이베이역",
      "en": "Taipei Main Station",
      "ja": "台北駅",
      "zh": "台北车站"
     },
     "q": "台北車站",
     "move": {
      "ko": "곤돌라 20분 + 지하철 20분",
      "en": "Gondola 20 min + MRT 20 min",
      "ja": "ゴンドラ20分+地下鉄20分",
      "zh": "缆车20分钟+地铁20分钟"
     },
     "desc": {
      "ko": "곤돌라 막차는 21시 전후입니다. 놓치면 버스로 내려와야 하니 19시 30분에는 내려오세요.",
      "en": "The last gondola down is around nine; miss it and you take the bus. Start down by 19:30.",
      "ja": "ゴンドラ終電は21時前後です。逃したらバスで降りなければならないので、19時30分には降りてください。",
      "zh": "最后一班缆车出发时间为 21:00 左右。如果错过了就得坐公交车下来了，所以19:30下来。"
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
     "ko": "땅콩 과자 · 콩국",
     "en": "Peanut brittle · soy milk",
     "ja": "ピーナッツお菓子・大豆",
     "zh": "花生零食和豆汤"
    },
    "note": {
     "ko": "디화제 상점에서 갓 만든 과자.",
     "en": "Fresh from the Dihua shops.",
     "ja": "デ話題の店で作りたてのお菓子。",
     "zh": "迪化街店新鲜出炉的小吃。"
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
     "ko": "국수 · 루웨이",
     "en": "Noodles · braised sides",
     "ja": "麺・ルーウェイ",
     "zh": "面·卤味"
    },
    "note": {
     "ko": "골목 식당에서 NT$150 안팎.",
     "en": "Around NT$150 in a lane shop.",
     "ja": "路地レストランでNT$150前後。",
     "zh": "巷子里的餐馆大约150新台币。"
    }
   },
   {
    "slot": {
     "ko": "오후",
     "en": "Afternoon",
     "ja": "午後",
     "zh": "下午"
    },
    "emoji": "☕",
    "dish": {
     "ko": "커피 · 차",
     "en": "Coffee or tea",
     "ja": "コーヒー・紅茶",
     "zh": "咖啡·茶"
    },
    "note": {
     "ko": "화산1914와 쑹산의 카페.",
     "en": "The cafés at Huashan and Songshan.",
     "ja": "火山1914と松山のカフェ。",
     "zh": "华山1914和嵩山咖啡馆。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍵",
    "dish": {
     "ko": "마오콩 차 · 찻집 간식",
     "en": "Maokong tea · teahouse snacks",
     "ja": "マオコン茶・お茶のおやつ",
     "zh": "猫空茶·茶馆小吃"
    },
    "note": {
     "ko": "차와 함께 나오는 말린 과일·견과.",
     "en": "Dried fruit and nuts that come with the tea.",
     "ja": "お茶と一緒に出てくるドライフルーツ・ナッツ。",
     "zh": "干果和坚果配茶。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "혼자 걷기",
     "en": "Walking alone",
     "ja": "一人で歩く",
     "zh": "独自行走"
    },
    "v": {
     "ko": "앉는 시간이 많아 혼자여도 어색하지 않습니다.",
     "en": "Lots of sitting — comfortable on your own.",
     "ja": "座る時間が多くて、一人でも厄介ではありません。",
     "zh": "坐着的时间很多，所以即使一个人也不会感到尴尬。"
    }
   },
   {
    "k": {
     "ko": "비 오는 날",
     "en": "Rainy day",
     "ja": "雨の日",
     "zh": "下雨天"
    },
    "v": {
     "ko": "찻집·공원·곤돌라 모두 비를 피할 수 있습니다.",
     "en": "Teahouses, the park and the gondola all keep you dry.",
     "ja": "茶屋・公園・ゴンドラともに雨を避けることができます。",
     "zh": "茶馆、公园、贡多拉都提供避雨的场所。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "차 두 번과 곤돌라 포함 1인 NT$900 안팎.",
     "en": "About NT$900 with two teas and the gondola.",
     "ja": "車2回とゴンドラ付き1人NT$900前後。",
     "zh": "每人约新台币900元，包含两次游乐设施和一次缆车。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-tea",
    "cap": {
     "ko": "디화제의 찻집",
     "en": "A teahouse on Dihua Street",
     "ja": "デ話題の茶屋",
     "zh": "迪化街茶馆"
    }
   },
   {
    "file": "th-tea2",
    "cap": {
     "ko": "마오콩의 차 상",
     "en": "A tea table on Maokong",
     "ja": "マオコンの車賞",
     "zh": "猫空茶像"
    }
   },
   {
    "file": "th-tea3",
    "cap": {
     "ko": "화산1914 붉은 벽돌",
     "en": "The brick yards of Huashan 1914",
     "ja": "火山1914年赤レンガ",
     "zh": "华山1914红砖"
    }
   },
   {
    "file": "taipei-p3",
    "cap": {
     "ko": "마오콩에서 본 도시",
     "en": "The city from Maokong",
     "ja": "マオコンから見た都市",
     "zh": "从猫空看到的城市"
    }
   }
  ],
  "tip": {
   "ko": "마오콩 곤돌라는 월요일 정비로 쉬는 경우가 있습니다. 방문 전에 운행 여부를 확인하고, 차는 두 번째 우린 잎이 가장 좋습니다 — 첫 잔은 버리세요.",
   "en": "The Maokong gondola sometimes closes Mondays for maintenance — check before you go. The second brew is the best cup; throw the first away.",
   "ja": "マオコンゴンドラは月曜日のメンテナンスで休む場合があります。訪問前に運行しているかどうかを確認し、車は2番目の私たちの葉が最高です - 最初のグラスは捨ててください。",
   "zh": "猫空缆车可能会在周一关闭以进行维护。在参观之前检查一下是否有茶，第二杯茶是最好的——扔掉第一杯茶。"
  }
 },
 {
  "id": "lantern",
  "emoji": "🏮",
  "tint": "#D9722F",
  "name": {
   "ko": "지우펀·스펀 천등",
   "en": "Jiufen & Shifen lanterns",
   "ja": "九份・十分の天灯",
   "zh": "九份・十分天灯"
  },
  "sub": {
   "ko": "스펀 폭포 · 천등 · 지우펀 야경",
   "en": "Shifen waterfall · sky lanterns · Jiufen at night",
   "ja": "十分の滝・天灯・九份の夜景",
   "zh": "十分瀑布・天灯・九份夜景"
  },
  "tag": {
   "ko": "오후에 출발해 등불만 보고 오는 코스",
   "en": "Leave after lunch, come back by lantern light",
   "ja": "午後に出て、灯りだけ見て帰るコース",
   "zh": "下午出发，只看灯火的路线"
  },
  "intro": {
   "ko": "지우펀과 스펀은 낮보다 해 진 뒤가 좋습니다. 13시에 루이팡으로 내려가 핑시선을 타고 스펀 폭포를 보고, 철길 위에서 천등을 올리고, 다시 지우펀으로 올라가 홍등이 켜진 계단 골목에서 저녁을 먹습니다. 낮 코스와 겹치지 않게 짠 반나절 일정입니다.",
   "en": "Jiufen and Shifen are better after dark. Down to Ruifang at one, the Pingxi line to Shifen waterfall, a sky lantern from the tracks, then back up to Jiufen for dinner among lit lanterns on the steps. A half-day route that does not repeat the daylight course.",
   "ja": "ジウパンとスパンは日中よりなった後が良いです。 13時にルイパンに降りて、ピンシ線に乗ってスパンの滝を見て、鉄道の上から天灯を上げ、再びジウパンに上がって紅灯のついた階段の路地で夕食をとります。昼コースと重ならないように編んだ半日の日程です。",
   "zh": "九份和十分日落后的景色比白天更好。 13:00下瑞芳，坐平溪线，看十分瀑布，在铁路上放天灯，再上九份，在红灯笼巷吃晚饭。此行程为半日行程，与日间课程不重叠。"
  },
  "seasons": [
   {
    "ko": "오후·저녁",
    "en": "Afternoon to night",
    "ja": "午後・夕方",
    "zh": "下午/晚上"
   },
   {
    "ko": "비 오는 날 운치",
    "en": "Lovely in rain",
    "ja": "雨の日の風情",
    "zh": "一个下雨天"
   },
   {
    "ko": "주말 혼잡",
    "en": "Busy weekends",
    "ja": "週末の混雑",
    "zh": "周末人群"
   }
  ],
  "transport": {
   "ko": "기차 + 버스",
   "en": "Train + bus",
   "ja": "電車+バス",
   "zh": "火车+巴士"
  },
  "duration": {
   "ko": "약 9시간",
   "en": "About 9 hours",
   "ja": "約9時間",
   "zh": "约9小时"
  },
  "hub": {
   "ko": "루이팡역 (瑞芳車站)",
   "en": "Ruifang Station",
   "q": "瑞芳車站",
   "note": {
    "ko": "12시 30분 타이베이발 구간차를 타면 13시 20분 루이팡입니다. 여기서 핑시선 1일권(NT$80)을 사고, 저녁에 지우펀에서 내려올 버스 막차 시간을 확인하세요.",
    "en": "The 12:30 local from Taipei reaches Ruifang at 13:20. Buy the Pingxi day pass (NT$80) and check the last bus down from Jiufen in the evening.",
    "ja": "12時30分台北発区間車に乗れば13時20分ルイパンです。ここでPingship Line 1日券（NT $ 80）を購入し、夕方にジウファンから降りるバスの最後の時間を確認してください。",
    "zh": "如果从台北乘坐12:30的区间列车，13:20到达瑞芳。在这里购买平溪线一日车票（新台币80元），查一下晚上从九份出发的末班车时间。"
   },
   "ja": "ルイパン駅（瑞芳車站）",
   "zh": "瑞芳站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "스펀 폭포",
     "en": "Shifen Waterfall",
     "ja": "スパン滝",
     "zh": "十分瀑布"
    },
    "q": "十分瀑布",
    "note": {
     "ko": "타이완에서 가장 넓은 폭포, 무료.",
     "en": "Taiwan's widest waterfall, free.",
     "ja": "台湾で最も広い滝、無料。",
     "zh": "台湾最大的瀑布，免费。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "스펀 천등",
     "en": "Shifen sky lanterns",
     "ja": "スパン天灯",
     "zh": "十分天灯"
    },
    "q": "十分老街 天燈",
    "note": {
     "ko": "4면 NT$250 안팎, 철길 위에서.",
     "en": "Around NT$250 for four sides, on the tracks.",
     "ja": "4面NT$250前後、鉄道の上から。",
     "zh": "4面约新台币250元，铁路上。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "지우펀 계단 골목",
     "en": "Jiufen's lantern steps",
     "ja": "ジウファン階段の路地",
     "zh": "九份楼梯巷"
    },
    "q": "九份老街",
    "note": {
     "ko": "해 진 뒤 홍등이 가장 예쁩니다.",
     "en": "Best once the lanterns are lit.",
     "ja": "された後、ホンドンが最もきれいです。",
     "zh": "日落后的红灯笼最美。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "징퉁 탄광 마을",
     "en": "Jingtong coal town",
     "ja": "京都炭鉱村",
     "zh": "井通煤矿村"
    },
    "q": "菁桐車站",
    "note": {
     "ko": "핑시선 종점, 나무 역사.",
     "en": "The end of the line, a wooden station.",
     "ja": "ピンシーラインの終点、木の歴史。",
     "zh": "平溪线总站，木制历史。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "허우퉁 고양이 마을",
     "en": "Houtong cat village",
     "ja": "ホトゥン猫村",
     "zh": "猴硐猫村"
    },
    "q": "猴硐貓村",
    "note": {
     "ko": "기차로 두 정거장.",
     "en": "Two stops back up the line.",
     "ja": "電車で2駅。",
     "zh": "坐火车两站。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "스펀 폭포와 천등, 지우펀 야경",
    "en": "Shifen waterfall and lanterns, Jiufen at night",
    "ja": "スパン滝と天灯、ジウパンの夜景",
    "zh": "十分瀑布、天灯、九份夜景"
   },
   "meta": {
    "ko": "7곳 · 약 9시간 · 기차 4회",
    "en": "7 stops · about 9 hours · four trains",
    "ja": "7か所・約9時間・電車4回",
    "zh": "7 个地点，约 9 小时，4 趟列车"
   },
   "steps": [
    {
     "phase": "start",
     "time": "12:30",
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
      "ko": "동부 간선 구간차로 루이팡까지 50분. 차 안에서 도시락을 사 먹고, 창가 자리를 잡으세요.",
      "en": "Fifty minutes on an east-coast local to Ruifang. Buy a lunchbox and take a window seat.",
      "ja": "東部幹線区間車でルイパンまで50分。車の中でお弁当を買って食べて、窓辺の席をつかみましょう。",
      "zh": "乘东干线50分钟可达瑞芳。在车上买盒饭，然后找个靠窗的座位。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:30",
     "name": {
      "ko": "루이팡역 · 핑시선",
      "en": "Ruifang · the Pingxi line",
      "ja": "ルイパン駅・ピンシー線",
      "zh": "平溪线瑞芳站"
     },
     "q": "瑞芳車站",
     "move": {
      "ko": "기차 50분",
      "en": "Train 50 min",
      "ja": "電車50分",
      "zh": "乘电车50分钟"
     },
     "desc": {
      "ko": "1일권 NT$80. 열차는 시간당 두 대 정도라, 스펀에서 내려 다음 열차 시간을 먼저 확인하세요.",
      "en": "The NT$80 day pass. Trains run about twice an hour — at Shifen, check the next one before you walk off.",
      "ja": "1日券NT$80。列車は1時間あたり2台程度で、スパンから降りて次の列車時間をまず確認してください。",
      "zh": "一日通票新台币80元。每小时大约有两趟车，所以在十分下车先查一下下一趟车的时间。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:10",
     "name": {
      "ko": "스펀 폭포",
      "en": "Shifen Waterfall",
      "ja": "スパン滝",
      "zh": "十分瀑布"
     },
     "q": "十分瀑布",
     "move": {
      "ko": "기차 12분 + 도보 20분",
      "en": "Train 12 min + walk 20 min",
      "ja": "電車12分＋徒歩20分",
      "zh": "乘电车12分钟+步行20分钟"
     },
     "desc": {
      "ko": "철길을 따라 20분 걸으면 넓은 폭포가 나옵니다. 무료이고, 물보라가 시원합니다. 비 온 뒤가 가장 물이 많습니다.",
      "en": "Twenty minutes along the road from the station and the wide curtain appears. Free, and cool with spray; best after rain.",
      "ja": "鉄道沿いに20分歩くと広い滝が出ます。無料で、水しぶきがクールです。雨の後が最も水が多いです。",
      "zh": "沿着铁路步行20分钟，就会来到宽阔的瀑布。它是免费的，而且喷雾很清爽。下雨后水最多。"
     }
    },
    {
     "phase": "afternoon",
     "time": "15:30",
     "name": {
      "ko": "스펀 천등",
      "en": "Shifen sky lantern",
      "ja": "スパン天灯",
      "zh": "十分天灯"
     },
     "q": "十分老街 天燈",
     "move": {
      "ko": "도보 20분",
      "en": "Walk 20 min",
      "ja": "徒歩20分",
      "zh": "步行20分钟"
     },
     "desc": {
      "ko": "철길 위에서 4면 천등에 소원을 적습니다. 색마다 뜻이 달라(빨강=행운, 노랑=돈, 분홍=사랑) 골라 쓰면 됩니다. 기차가 오면 선로 밖으로 비키세요.",
      "en": "Write wishes on four sides of a lantern standing on the tracks. Each colour means something — red for luck, yellow for money, pink for love. Step off the rails when a train comes.",
      "ja": "鉄道の上から四面の天灯に願いを書きます。色ごとに意味が違う（赤＝幸運、黄色＝お金、ピンク＝愛）選んで使えばいいです。電車が来たら線路を出てください。",
      "zh": "把你的愿望写在铁轨上的四个天灯上。每种颜色都有不同的含义（红色=幸运，黄色=金钱，粉色=爱情），因此您可以选择使用哪一种。当火车来时，请离开铁轨。"
     }
    },
    {
     "phase": "evening",
     "time": "16:40",
     "name": {
      "ko": "징퉁",
      "en": "Jingtong",
      "ja": "ジントゥン",
      "zh": "京通"
     },
     "q": "菁桐車站",
     "move": {
      "ko": "기차 10분",
      "en": "Train 10 min",
      "ja": "電車10分",
      "zh": "乘电车10分钟"
     },
     "desc": {
      "ko": "핑시선 종점의 나무 역사. 탄광 폐터널과 옛 사무소가 남아 있고, 해 질 무렵 불이 들어오면 영화 같습니다.",
      "en": "The wooden terminus of the line: a disused mine tunnel, old offices, and lights coming on at dusk.",
      "ja": "ピンシー線の終点の木の歴史。炭鉱廃トンネルと昔の事務所が残っていて、夕暮れ時に火が入ってくると映画のようです。",
      "zh": "平溪线末端树的历史。废弃的煤矿隧道和旧办公室依然存在，黄昏时分灯光亮起，就像一场电影。"
     }
    },
    {
     "phase": "evening",
     "time": "17:50",
     "name": {
      "ko": "지우펀 홍등 골목",
      "en": "Jiufen's lantern lanes",
      "ja": "ジウファン紅灯路地",
      "zh": "九份红灯巷"
     },
     "q": "九份老街",
     "move": {
      "ko": "기차 25분 + 버스 15분",
      "en": "Train 25 min + bus 15 min",
      "ja": "電車25分＋バス15分",
      "zh": "乘坐电车25分钟+乘坐巴士15分钟"
     },
     "desc": {
      "ko": "루이팡으로 돌아와 버스로 지우펀에 오릅니다. 18시가 지나면 계단 골목의 홍등이 켜지고, 안개가 끼면 영화 《천과 지》의 장면이 됩니다.",
      "en": "Back to Ruifang and up by bus. After six the lanterns on the steps come on, and with a little mist it becomes the film A City of Sadness.",
      "ja": "ルイパンに戻り、バスでジウファンに上がります。 18時が過ぎると階段路地の紅灯が点灯し、霧が挟むと映画《天と地》の場面になります。",
      "zh": "返回瑞芳，搭乘巴士前往九份。 18:00以后，楼梯巷里的红灯亮起，雾气袭来，就成了电影《天与地》里的场景。"
     },
     "photo": "th-lantern"
    },
    {
     "phase": "evening",
     "time": "18:40",
     "name": {
      "ko": "지우펀 저녁",
      "en": "Dinner in Jiufen",
      "ja": "九份ディナー",
      "zh": "九份晚餐"
     },
     "q": "九份 美食",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "토란 경단과 산나물, 그리고 찻집 한 곳. 창가 자리에서 골목 불빛을 내려다보며 먹습니다.",
      "en": "Taro balls, mountain greens, and one teahouse. Take the window and look down on the lanterns while you eat.",
      "ja": "Taro dumplings, wild greens, and a teahouse.路地の灯りを見下ろす窓際の席で食事をする。",
      "zh": "芋头饺子、野菜和茶馆。我坐在靠窗的座位上吃饭，低头看着巷子里的灯光。"
     }
    },
    {
     "phase": "return",
     "time": "20:00",
     "name": {
      "ko": "타이베이역",
      "en": "Taipei Main Station",
      "ja": "台北駅",
      "zh": "台北车站"
     },
     "q": "台北車站",
     "move": {
      "ko": "버스 20분 + 기차 50분",
      "en": "Bus 20 min + train 50 min",
      "ja": "20 minutes by bus + 50 minutes by train",
      "zh": "乘坐巴士20分钟+乘坐电车50分钟"
     },
     "desc": {
      "ko": "지우펀에서 루이팡으로 내려와 기차로 돌아옵니다. 지우펀발 타이베이 직행 버스(1062)도 21시 전후까지 있습니다.",
      "en": "Bus down to Ruifang, train back. Direct buses from Jiufen to Taipei (1062) also run until about nine.",
      "ja": "九份から瑞芳まで下り、電車で戻ります。九份から台北行きの直通バス(1062番)も21時頃まで運行しています。",
      "zh": "从九份出发，下至瑞芳，然后乘火车返回。还有直达巴士（1062）从九份到台北，截止时间约为 21:00。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍱",
    "dish": {
     "ko": "기차 도시락",
     "en": "Railway lunchbox",
     "ja": "電車弁当",
     "zh": "火车饭盒"
    },
    "note": {
     "ko": "타이베이역 매표소 옆에서.",
     "en": "By the ticket hall at Taipei Main.",
     "ja": "Next to the Taipei Station ticket office.",
     "zh": "台北车站售票处旁边。"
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
     "ko": "땅콩 아이스크림롤",
     "en": "Peanut ice-cream roll",
     "ja": "ピーナッツアイスクリームロール",
     "zh": "花生冰淇淋卷"
    },
    "note": {
     "ko": "스펀 철길 옆.",
     "en": "Beside the Shifen tracks.",
     "ja": "十分鉄道の隣です。",
     "zh": "十分铁路旁边。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍡",
    "dish": {
     "ko": "토란 경단 · 산나물",
     "en": "Taro balls · mountain greens",
     "ja": "トラン団子・山菜",
     "zh": "芋头饺子、野菜"
    },
    "note": {
     "ko": "지우펀 계단 골목.",
     "en": "On Jiufen's steps.",
     "ja": "九份階段横丁。",
     "zh": "九份楼梯巷。"
    }
   },
   {
    "slot": {
     "ko": "야식",
     "en": "Late",
     "ja": "夜食",
     "zh": "深夜小吃"
    },
    "emoji": "🍵",
    "dish": {
     "ko": "찻집 차 · 말린 과일",
     "en": "Teahouse tea · dried fruit",
     "ja": "お茶・ドライフルーツ",
     "zh": "茶室茶和干果"
    },
    "note": {
     "ko": "지우펀 찻집은 21시까지.",
     "en": "Jiufen teahouses close around nine.",
     "ja": "ジウパン茶屋は21時まで。",
     "zh": "九份茶馆营业至21:00。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "반나절",
     "en": "Half a day",
     "ja": "半日",
     "zh": "半天"
    },
    "v": {
     "ko": "12시 30분 출발이면 충분합니다.",
     "en": "Leaving at 12:30 is enough.",
     "ja": "12時30分出発で十分です。",
     "zh": "12:30出发就足够了。"
    }
   },
   {
    "k": {
     "ko": "사진",
     "en": "Photography",
     "ja": "写真",
     "zh": "照片"
    },
    "v": {
     "ko": "홍등과 천등은 해 진 뒤가 훨씬 예쁩니다.",
     "en": "Lanterns photograph far better after dark.",
     "ja": "ホンドゥンとチョンドゥンはヘジン後がはるかにきれいです。",
     "zh": "日落后红灯笼和天灯更漂亮。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "천등 NT$250 + 기차·버스 NT$300 안팎.",
     "en": "NT$250 for the lantern plus about NT$300 of trains and buses.",
     "ja": "天灯NT$250+電車・バスNT$300前後。",
     "zh": "天灯250元+火车/巴士约300元。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-lantern",
    "cap": {
     "ko": "저녁의 지우펀",
     "en": "Jiufen in the evening",
     "ja": "夕方のジウファン",
     "zh": "九份的傍晚"
    }
   },
   {
    "file": "jiufen-p1",
    "cap": {
     "ko": "스펀의 천등",
     "en": "A sky lantern at Shifen",
     "ja": "スパンの天灯",
     "zh": "十分的天灯"
    }
   },
   {
    "file": "jiufen-p3",
    "cap": {
     "ko": "지우펀 계단",
     "en": "The Jiufen steps",
     "ja": "ジウパン階段",
     "zh": "九份楼梯"
    }
   },
   {
    "file": "jiufen-p4",
    "cap": {
     "ko": "핑시선",
     "en": "The Pingxi line",
     "ja": "ピンシーライン",
     "zh": "平溪线"
    }
   }
  ],
  "tip": {
   "ko": "천등은 바람이 센 날 잘 올라가지 않습니다. 비가 와도 대부분의 가게가 지붕 아래에서 팔기 때문에 가능합니다. 지우펀에서 내려오는 막차·막버스 시간을 꼭 확인하세요.",
   "en": "Sky lanterns struggle in strong wind. Rain is fine — most stalls sell from under a roof. Always check the last bus or train down from Jiufen.",
   "ja": "天灯は風が強い日には上がりません。雨が降ってもほとんどのお店が屋根の下で売れるので可能です。ジウパンから降りる終車・幕バス時間をぜひご確認ください。",
   "zh": "有风的天天灯不好放。即使下雨也是可能的，因为大多数商店都在自家屋檐下销售。请务必查看从九份出发的末班车时间。"
  }
 },
 {
  "id": "hotspring",
  "emoji": "♨️",
  "tint": "#C9A0B8",
  "name": {
   "ko": "온천 · 힐링",
   "en": "Hot springs and rest",
   "ja": "温泉・癒やし",
   "zh": "温泉・疗愈"
  },
  "sub": {
   "ko": "베이터우 · 지열곡",
   "en": "Beitou · Thermal Valley",
   "ja": "北投・地熱谷",
   "zh": "北投・地热谷"
  },
  "tag": {
   "ko": "지하철로 닿는 유황 온천, 하루 반나절",
   "en": "Sulphur springs a subway ride from town",
   "ja": "地下鉄で行ける硫黄温泉、半日",
   "zh": "坐地铁就能到的硫磺温泉，半天"
  },
  "intro": {
   "ko": "베이터우는 타이베이역에서 지하철로 30분입니다. 유황 냄새가 역에서부터 나고, 1913년 일본식 공중목욕탕을 박물관으로 고친 건물, 김이 오르는 지열곡, 그리고 골목마다 들어앉은 목욕탕이 이어집니다. 오전에 박물관과 지열곡을 보고, 점심을 먹고, 오후에 한 번 몸을 담그고, 강가 산책으로 마무리하는 하루입니다.",
   "en": "Beitou is thirty minutes from Taipei Main by MRT. The sulphur smell starts at the station: a 1913 Japanese-era bathhouse turned museum, a steaming thermal valley, and bathhouses tucked into every lane. Museum and valley in the morning, lunch, a soak in the afternoon, and a walk along the river to finish.",
   "ja": "北投は台北駅から地下鉄で30分です。硫黄の匂いが駅から出て、1913年に和風公衆浴場を博物館に直した建物、海が上がる地熱曲、そして路地ごとに入った浴室が続いています。午前中に博物館や地熱曲を見て、昼食を食べ、午後に一度身を浸し、川沿いの散策で仕上げる一日です。",
   "zh": "北投距离台北车站有30分钟地铁车程。硫磺味从车站传来，1913年的日式公共澡堂改造成博物馆，热气腾腾的地热谷，每个小巷里都有澡堂。这一天，早上参观博物馆和地热谷，吃午餐，下午泡个澡，最后在河边散步。"
  },
  "seasons": [
   {
    "ko": "겨울",
    "en": "Winter",
    "ja": "冬",
    "zh": "冬天"
   },
   {
    "ko": "비 오는 날",
    "en": "Rainy days",
    "ja": "雨の日",
    "zh": "下雨天"
   },
   {
    "ko": "비수기 쾌적",
    "en": "Quiet on weekdays",
    "ja": "オフシーズン快適",
    "zh": "淡季舒适"
   }
  ],
  "transport": {
   "ko": "지하철 + 도보",
   "en": "MRT + walking",
   "ja": "地下鉄+徒歩",
   "zh": "地铁+步行"
  },
  "duration": {
   "ko": "약 8시간",
   "en": "About 8 hours",
   "ja": "約8時間",
   "zh": "约8小时"
  },
  "hub": {
   "ko": "신베이터우역 (新北投站)",
   "en": "Xinbeitou Station",
   "q": "新北投站",
   "note": {
    "ko": "타이베이역에서 淡水信義線으로 北投까지 간 뒤 한 정거장 갈아타면 新北投입니다. 역 안내소에서 목욕탕 지도를 받으세요. 수건은 대개 대여 NT$50, 없으면 사야 합니다.",
    "en": "Tamsui–Xinyi line to Beitou, then one stop up to Xinbeitou. Take a bathhouse map from the station desk; most places rent a towel for NT$50 or expect you to buy one.",
    "ja": "台北駅から淡水信義線で北投まで行った後、ある停留所に乗り換えれば新北投です。駅案内所でお風呂の地図を入手してください。タオルは通常レンタルNT$50、なければ購入する必要があります。",
    "zh": "从台北车站搭乘新线至北投，转一站至新北投。从车站问讯处获取澡堂地图。毛巾的租费一般是新台币50元，没有的话就得买。"
   },
   "ja": "新ベイターウ駅（新北投站）",
   "zh": "新北投站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "베이터우 온천박물관",
     "en": "Beitou Hot Spring Museum",
     "ja": "北投温泉博物館",
     "zh": "北投温泉博物馆"
    },
    "q": "北投溫泉博物館",
    "note": {
     "ko": "무료, 09:00~17:00, 월요일 휴관.",
     "en": "Free, 9 to 5, closed Mondays.",
     "ja": "無料、09:00～17:00、月曜日休館。",
     "zh": "免费，09:00~17:00，周一闭馆。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "지열곡 (地熱谷)",
     "en": "Thermal Valley",
     "ja": "地熱曲（地熱谷）",
     "zh": "地热谷"
    },
    "q": "地熱谷",
    "note": {
     "ko": "수증기가 솟는 유황 못. 09:00~17:00.",
     "en": "A sulphur pool under steam, 9 to 5.",
     "ja": "水蒸気が湧く硫黄釘。 09:00～17:00。",
     "zh": "硫磺池里冒着蒸汽。 09:00~17:00。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "대중탕",
     "en": "Public baths",
     "ja": "大浴場",
     "zh": "公共浴室"
    },
    "q": "北投 公共浴池",
    "note": {
     "ko": "대중탕 NT$60~100, 프라이빗 욕실 NT$800부터.",
     "en": "Public baths NT$60–100; private rooms from NT$800.",
     "ja": "大浴場NT$60～100、プライベートバスルームNT$800から。",
     "zh": "公共浴池新台币60~100元起，私人浴池新台币800元起。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "베이터우 도서관",
     "en": "Beitou Library",
     "ja": "北投図書館",
     "zh": "北投图书馆"
    },
    "q": "北投圖書館",
    "note": {
     "ko": "나무로 지은 도서관, 무료.",
     "en": "A library built of wood, free to enter.",
     "ja": "木製の図書館、無料。",
     "zh": "木制图书馆，免费。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "우라이 온천",
     "en": "Wulai",
     "ja": "浦井温泉",
     "zh": "乌来温泉"
    },
    "q": "烏來溫泉",
    "note": {
     "ko": "산속 온천 마을, 버스로 1시간.",
     "en": "A mountain hot-spring village, an hour by bus.",
     "ja": "山中温泉村、バスで1時間。",
     "zh": "山温泉村，公交车1小时。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "베이터우에서 반나절 몸을 담그는 하루",
    "en": "A day of soaking in Beitou",
    "ja": "北投で半日体を浸す日",
    "zh": "北投泡半天"
   },
   "meta": {
    "ko": "7곳 · 약 8시간 · 지하철 2회",
    "en": "7 stops · about 8 hours · two MRT rides",
    "ja": "7か所・約8時間・地下鉄2回",
    "zh": "7 个地点，约 8 小时，乘坐 2 次地铁"
   },
   "steps": [
    {
     "phase": "start",
     "time": "10:00",
     "name": {
      "ko": "新北投역",
      "en": "Xinbeitou Station",
      "ja": "新北投役",
      "zh": "新北京站"
     },
     "q": "新北投站",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "역을 나서면 유황 냄새와 함께 개울이 흐릅니다. 개울을 따라 10분 걸으면 박물관입니다.",
      "en": "Step out and the stream runs beside you with the sulphur smell on it. Ten minutes upstream is the museum.",
      "ja": "駅を出ると硫黄の匂いとともに小川が流れます。小川沿いに10分歩くと博物館です。",
      "zh": "出了车站，一股股硫磺味的小溪流淌而过。沿着溪流步行10分钟即可到达博物馆。"
     }
    },
    {
     "phase": "morning",
     "time": "10:20",
     "name": {
      "ko": "베이터우 온천박물관",
      "en": "Beitou Hot Spring Museum",
      "ja": "北投温泉博物館",
      "zh": "北投温泉博物馆"
     },
     "q": "北投溫泉博物館",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "1913년 일본식 공중목욕탕. 2층 다다미 홀과 1층 욕탕 구조가 그대로 남아 있습니다. 무료, 월요일 휴관.",
      "en": "A 1913 Japanese public bathhouse: a tatami hall upstairs, the bath structure intact below. Free, closed Mondays.",
      "ja": "1913年和風公衆浴場。 2階の畳ホールと1階の浴室構造がそのまま残っています。無料、月曜日休館。",
      "zh": "1913年的日本公共澡堂。二楼的榻榻米大厅和一楼的澡堂结构保存完好。免费，周一闭馆。"
     }
    },
    {
     "phase": "morning",
     "time": "11:20",
     "name": {
      "ko": "지열곡",
      "en": "Thermal Valley",
      "ja": "地熱曲",
      "zh": "地热谷"
     },
     "q": "地熱谷",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "연못 전체가 수증기로 덮여 있습니다. 09:00~17:00, 월요일 휴관. 입구에서 삶은 옥수수(溫泉蛋 대신)를 파는 노점이 있습니다.",
      "en": "The whole pool disappears into steam. 9 to 5, closed Mondays; stalls at the gate sell corn boiled in the spring water.",
      "ja": "池全体が水蒸気で覆われています。 09:00～17:00、月曜日休館。入り口で煮たトウモロコシ（溫泉タンパク質の代わり）を売る露店があります。",
      "zh": "整个池塘都被水蒸气覆盖了。 09:00~17:00，每周一闭馆。入口处有一个卖煮玉米（而不是温泉蛋）的摊位。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:10",
     "name": {
      "ko": "베이터우 점심",
      "en": "Lunch in Beitou",
      "ja": "北投ランチ",
      "zh": "北投午餐"
     },
     "q": "北投 美食",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "온천채(溫泉菜, 유황으로 익힌 채소)와 국수. 시장 골목 식당은 1인 NT$150 안팎입니다.",
      "en": "Spring vegetables and noodles; the market lanes run about NT$150 a head.",
      "ja": "温泉菜（溫泉菜、硫黄で煮た野菜）と麺。市場の路地レストランは1人NT$150前後です。",
      "zh": "Oncheonchae（用硫磺煮的蔬菜）和面条。市场巷子里的餐厅人均消费约新台币150元。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:30",
     "name": {
      "ko": "대중탕 한 번",
      "en": "A soak",
      "ja": "大浴場1回",
      "zh": "一次在公共浴室"
     },
     "q": "北投 公共浴池",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "대중탕은 NT$60~100, 프라이빗 욕실은 NT$800부터입니다. 유황물은 옷과 은장식을 변색시키니 빼 두세요. 30~40분이면 충분합니다.",
      "en": "Public baths are NT$60–100; a private room from NT$800. Sulphur stains clothes and silver, so leave both in the locker. Thirty to forty minutes is enough.",
      "ja": "大浴場はNT$60～100、プライベートバスルームはNT$800からです。硫黄水は服と銀装式を変色させてください。 30～40分で十分です。",
      "zh": "公共浴池60-100元，包租800元起。避免使用硫磺水，因为它会使衣服和银饰褪色。 30-40分钟就够了。"
     },
     "photo": "th-hotspring"
    },
    {
     "phase": "afternoon",
     "time": "15:00",
     "name": {
      "ko": "베이터우 도서관 · 개울 산책",
      "en": "Library and the stream walk",
      "ja": "北投図書館・小川散策",
      "zh": "北投图书馆·溪涧步道"
     },
     "q": "北投圖書館",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "나무로 지은 도서관(무료)에 들어가 2층 창가에 앉아 보세요. 그 앞 개울 산책로가 20분 이어집니다. 몸이 따뜻한 채로 걷기 좋습니다.",
      "en": "Step into the wooden library (free) and take the first-floor window; the stream path outside runs twenty minutes, ideal while you are still warm.",
      "ja": "木造の図書館（無料）に入り、2階の窓辺に座ってみてください。その前の小川遊歩道が20分続きます。体が暖かいまま歩くのに最適です。",
      "zh": "进入木制图书馆（免费），坐在二楼靠窗的位置。前面的小溪小道持续20分钟。身体暖和的时候散步很好。"
     }
    },
    {
     "phase": "evening",
     "time": "16:40",
     "name": {
      "ko": "石牌 저녁",
      "en": "Dinner at Shipai",
      "ja": "石牌夜",
      "zh": "石头晚餐"
     },
     "q": "石牌 美食",
     "move": {
      "ko": "지하철 8분",
      "en": "MRT 8 min",
      "ja": "地下鉄8分",
      "zh": "乘地铁8分钟"
     },
     "desc": {
      "ko": "한 정거장 내려온 石牌는 시장 골목 식당이 많은 동네입니다. 牛肉麵(우육면) 한 그릇으로 하루를 닫으세요.",
      "en": "One stop back down, Shipai is a neighbourhood of market-lane restaurants. Close the day with a bowl of beef noodles.",
      "ja": "ある停留所が降りてきた石牌は、市場路地の食堂が多い町です。 牛肉麵（牛肉麵）のボウルで一日を閉じてください。",
      "zh": "距酒店一站之遥的 Seok 牌是一个拥有许多市场小巷餐馆的街区。用一碗牛肉面结束你的一天。"
     }
    },
    {
     "phase": "return",
     "time": "18:00",
     "name": {
      "ko": "타이베이역",
      "en": "Taipei Main Station",
      "ja": "台北駅",
      "zh": "台北车站"
     },
     "q": "台北車站",
     "move": {
      "ko": "지하철 20분",
      "en": "MRT 20 min",
      "ja": "地下鉄20分",
      "zh": "乘地铁20分钟"
     },
     "desc": {
      "ko": "紅線으로 한 번에. 온천 후에는 물을 많이 마시고 일찍 자는 게 좋습니다.",
      "en": "One ride on the Red line. Drink water after a soak and go to bed early.",
      "ja": "紅線で一度に。温泉後は水をたくさん飲んで早く寝るのがいいです。",
      "zh": "一下子就出现了一条红线。泡完温泉后，最好多喝水，早点睡觉。"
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
    "emoji": "🥛",
    "dish": {
     "ko": "콩국 · 토스트",
     "en": "Soy milk · toast",
     "ja": "豆汁・トースト",
     "zh": "豆汤·吐司"
    },
    "note": {
     "ko": "베이터우 시장 골목.",
     "en": "In the Beitou market lanes.",
     "ja": "北投市場路地。",
     "zh": "北投市场胡同。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🥬",
    "dish": {
     "ko": "온천채 · 국수",
     "en": "Spring vegetables · noodles",
     "ja": "温泉菜・麺",
     "zh": "温泉茶·面条"
    },
    "note": {
     "ko": "유황물로 데친 채소가 이 동네의 별미.",
     "en": "Vegetables blanched in the spring water are the local speciality.",
     "ja": "硫黄水で茹でた野菜がこの町の美味しさ。",
     "zh": "硫磺水煮的蔬菜是这附近的美味佳肴。"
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
     "ko": "온천 삶은 옥수수",
     "en": "Spring-boiled corn",
     "ja": "温泉ゆでトウモロコシ",
     "zh": "温泉煮玉米"
    },
    "note": {
     "ko": "지열곡 입구 노점.",
     "en": "From the stall at the Thermal Valley gate.",
     "ja": "地熱曲入口露店。",
     "zh": "地热谷入口处的摊位。"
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
     "ko": "우육면",
     "en": "Beef noodle soup",
     "ja": "牛肉面",
     "zh": "牛肉面"
    },
    "note": {
     "ko": "石牌 시장 골목.",
     "en": "Shipai market lanes.",
     "ja": "石牌市場路地。",
     "zh": "石材市场胡同。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "겨울",
     "en": "Winter",
     "ja": "冬",
     "zh": "冬天"
    },
    "v": {
     "ko": "10~15도일 때 온천이 가장 좋습니다.",
     "en": "Best at 10–15°C.",
     "ja": "10～15度の時に温泉が一番です。",
     "zh": "泡温泉的最佳温度是10到15度。"
    }
   },
   {
    "k": {
     "ko": "비 오는 날",
     "en": "Rainy day",
     "ja": "雨の日",
     "zh": "下雨天"
    },
    "v": {
     "ko": "박물관·목욕탕·도서관 모두 실내입니다.",
     "en": "Museum, baths and library are all indoors.",
     "ja": "博物館・風呂・図書館ともに室内です。",
     "zh": "博物馆、公共浴室、图书馆都在室内。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "대중탕 기준 1인 NT$500 안팎.",
     "en": "About NT$500 with a public bath.",
     "ja": "大浴場の標準1人NT$500前後。",
     "zh": "公共浴场的费用约为新台币500元/人。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-hotspring",
    "cap": {
     "ko": "베이터우 목욕탕",
     "en": "A Beitou bathhouse",
     "ja": "北投風呂",
     "zh": "北投浴场"
    }
   },
   {
    "file": "th-hotspring2",
    "cap": {
     "ko": "지열곡의 수증기",
     "en": "Steam at the Thermal Valley",
     "ja": "地熱曲の水蒸気",
     "zh": "来自地热谷的蒸汽"
    }
   },
   {
    "file": "th-hotspring3",
    "cap": {
     "ko": "베이터우 개울",
     "en": "The Beitou stream",
     "ja": "北投小川",
     "zh": "北投溪"
    }
   },
   {
    "file": "taipei-cover",
    "cap": {
     "ko": "타이베이로 돌아가는 길",
     "en": "Back towards the city",
     "ja": "台北に戻る道",
     "zh": "返回台北途中"
    }
   }
  ],
  "tip": {
   "ko": "유황 온천은 은 장신구와 밝은 옷을 변색시킵니다. 목욕 전후로 물을 한 컵씩, 술을 마신 뒤에는 들어가지 마세요. 대중탕은 대개 수건 대여가 있고, 프라이빗 욕실은 주말에 예약이 필요합니다.",
   "en": "Sulphur discolours silver and pale clothes. Drink a glass of water before and after, and never go in after drinking. Public baths usually rent towels; private rooms need booking at weekends.",
   "ja": "硫黄温泉は銀の装飾品と明るい服を変色させます。お風呂の前後に水を一杯ずつ、お酒を飲んだ後は入らないでください。大浴場は通常タオルのレンタルがあり、プライベートバスルームは週末の予約が必要です。",
   "zh": "硫磺泉会使银首饰和明亮的衣服失去光泽。洗澡前后喝一杯水，饮酒后不要进去。公共浴室通常提供毛巾租赁服务，私人浴室周末需要预订。"
  }
 },
 {
  "id": "harbour",
  "emoji": "⚓",
  "tint": "#4E86A8",
  "name": {
   "ko": "항구와 야경 · 지룽",
   "en": "Harbour and lights: Keelung",
   "ja": "港と夜景・基隆",
   "zh": "港口与夜景・基隆"
  },
  "sub": {
   "ko": "지룽 · 정빈 · 허핑다오",
   "en": "Keelung · Zhengbin · Heping Island",
   "ja": "基隆・正浜・和平島",
   "zh": "基隆・正滨・和平岛"
  },
  "tag": {
   "ko": "타이베이에서 기차로 50분, 바다 도시 하루",
   "en": "Fifty minutes by train to a sea town",
   "ja": "台北から汽車で50分、海の町の一日",
   "zh": "从台北坐火车50分钟，海边小城的一天"
  },
  "intro": {
   "ko": "지룽은 타이베이의 항구입니다. 기차로 50분이면 바람에 소금기가 섞이고, 어시장과 컬러 하우스, 파도가 깎은 기암 해안이 차례로 나옵니다. 낮에는 정빈 어항과 허핑다오 해안을 걷고, 해 질 무렵 언덕 위에서 항구를 내려다본 뒤, 미아오커우 야시장에서 저녁을 먹고 돌아옵니다.",
   "en": "Keelung is Taipei's harbour. Fifty minutes by train and the wind tastes of salt; the fish market, the painted houses and a coast cut by waves follow one another. Walk Zhengbin harbour and the Heping Island shore by day, look down on the port from a hill at dusk, and eat dinner at Miaokou night market before the train back.",
   "ja": "一龍は台北の港です。電車で50分で風に塩気が混じり、魚市場とカラーハウス、波が削られた奇岩海岸が順番に出ます。日中は鄭ビン漁港とハッピンダオ海岸を歩き、夕暮れ時の丘の上から港を見下ろした後、ミアオコウ夜市で夕食を食べて帰ります。",
   "zh": "基隆是台北的港口。乘坐50分钟的火车，您将到达鱼市、色彩缤纷的房子以及被海浪冲刷而成的奇形海岸，风中夹杂着咸味的空气。白天，我们在正滨渔港和和平岛海滩散步，在山上俯瞰港口日落，然后在庙口夜市吃完晚饭返回。"
  },
  "seasons": [
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   },
   {
    "ko": "비 잦음",
    "en": "Often wet",
    "ja": "雨頻度",
    "zh": "经常下雨"
   },
   {
    "ko": "일몰",
    "en": "Sunset",
    "ja": "日没",
    "zh": "日落"
   }
  ],
  "transport": {
   "ko": "기차 + 버스 + 도보",
   "en": "Train + bus + walking",
   "ja": "電車+バス+徒歩",
   "zh": "火车+巴士+步行"
  },
  "duration": {
   "ko": "약 10시간",
   "en": "About 10 hours",
   "ja": "約10時間",
   "zh": "约10小时"
  },
  "hub": {
   "ko": "지룽역 (基隆車站)",
   "en": "Keelung Station",
   "q": "基隆車站",
   "note": {
    "ko": "타이베이역에서 구간차로 45~55분, 이지카드로 NT$60 안팎입니다. 역을 나오면 바로 항구이고, 오른쪽으로 5분 걸으면 미아오커우 야시장입니다.",
    "en": "Forty-five to fifty-five minutes from Taipei Main on a local, around NT$60 on an EasyCard. The harbour is in front of the station; Miaokou night market is five minutes to the right.",
    "ja": "台北駅から区間車で45～55分、イージーカードでNT$60前後です。駅を出るとすぐに港で、右に5分歩くとミアオコウナイトマーケットです。",
    "zh": "距离台北车站 45 至 55 分钟车程，悠游卡票价约新台币 60 元。出了车站就到了港口，向右走5分钟就到了庙口夜市。"
   },
   "ja": "九龍駅（基隆車站）",
   "zh": "基隆站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "정빈 어항 컬러 하우스",
     "en": "Zhengbin fishing harbour",
     "ja": "チョンビン漁港カラーハウス",
     "zh": "正滨渔港彩色屋"
    },
    "q": "正濱漁港",
    "note": {
     "ko": "형형색색 집들이 물에 비치는 항구.",
     "en": "Painted houses mirrored in the harbour.",
     "ja": "色とりどりの家が水に映る港。",
     "zh": "港口里色彩缤纷的房屋倒映在水中。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "허핑다오 공원",
     "en": "Heping Island Park",
     "ja": "ハッピンダオ公園",
     "zh": "和平岛公园"
    },
    "q": "和平島公園",
    "note": {
     "ko": "입장 NT$120, 파도가 깎은 기암과 바다 수영장.",
     "en": "NT$120; wave-cut rock and a seawater pool.",
     "ja": "入場NT$120、波が削られた奇岩と海プール。",
     "zh": "门票新台币120元，海浪冲刷而成的奇岩怪石，还有海洋泳池。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "미아오커우 야시장",
     "en": "Miaokou Night Market",
     "ja": "ミアオコウナイトマーケット",
     "zh": "庙口夜市"
    },
    "q": "基隆廟口夜市",
    "note": {
     "ko": "낮에도 열고 밤 12시까지. 타이완에서 가장 오래된 야시장 중 하나.",
     "en": "Open by day and until midnight; one of Taiwan's oldest night markets.",
     "ja": "日中も開いて夜12時まで。台湾で最も古いナイトマーケットの一つ。",
     "zh": "白天营业至午夜 12 点。台湾最古老的夜市之一。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "차오징 공원",
     "en": "Chaojing Park",
     "ja": "チャオジン公園",
     "zh": "潮景公园"
    },
    "q": "潮境公園",
    "note": {
     "ko": "바다를 향한 언덕 공원, 무료.",
     "en": "A hill park facing the sea, free.",
     "ja": "海に面した丘公園、無料。",
     "zh": "面向大海的山坡公园，免费。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "왕유구 (망우곡)",
     "en": "Wangyou Valley",
     "ja": "王油区（マンウソク）",
     "zh": "王裕谷（万国谷）"
    },
    "q": "望幽谷",
    "note": {
     "ko": "항구와 바다를 함께 보는 잔디 언덕.",
     "en": "A grassy valley with both the port and the open sea.",
     "ja": "港と海を一緒に見る草の丘。",
     "zh": "一座绿草如茵的小山，俯瞰着港口和大海。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "정빈 어항에서 미아오커우 저녁까지",
    "en": "Zhengbin harbour to Miaokou dinner",
    "ja": "チョンビン漁港からミアオカウの夜まで",
    "zh": "晚上从正滨渔港到庙口"
   },
   "meta": {
    "ko": "8곳 · 약 10시간 · 버스 3회",
    "en": "8 stops · about 10 hours · three buses",
    "ja": "8か所・約10時間・バス3回",
    "zh": "8个地点，约10小时，3辆巴士"
   },
   "steps": [
    {
     "phase": "start",
     "time": "11:00",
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
      "ko": "서쪽 4번 승강장의 지룽행 구간차. 앉아서 갈 수 있고, 창가에 바다가 먼저 나옵니다.",
      "en": "The Keelung local from platform 4 west. You will get a seat, and the sea shows up at the window first.",
      "ja": "西4番乗り場の地龍行区間車。座って行くことができ、窓辺に海が先に出ます。",
      "zh": "往基隆方向的区间列车在西4号站台，可以坐下来先从窗户看到大海。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:00",
     "name": {
      "ko": "미아오커우 점심",
      "en": "Lunch at Miaokou",
      "ja": "ミアオコウランチ",
      "zh": "庙口午餐"
     },
     "q": "基隆廟口夜市",
     "move": {
      "ko": "기차 55분",
      "en": "Train 55 min",
      "ja": "電車55分",
      "zh": "乘电车55分钟"
     },
     "desc": {
      "ko": "낮에도 절반쯤 문을 엽니다. 鼎邊趖(쌀 반죽 수프), 天婦羅(어묵 튀김), 泡泡冰(얼음 디저트)을 드세요. 야시장은 저녁에 다시 오니 지금은 가볍게.",
      "en": "Half the stalls open by day: dingbiancuo (rice-ribbon soup), tempura fish cake, and paopaobing, a slushy dessert. You come back at night — keep this light.",
      "ja": "日中も半分くらいの扉を開きます。 鼎邊趖（米生地スープ）、天部羅（魚墨揚げ）、泡泡冰（氷デザート）をお召し上がりください。夜市場は夕方にまた来るので今は軽く。",
      "zh": "白天大约有一半的时间开放。试试鼎边趖（面糊汤）、天妇罗（炸鱼饼）和泡泡冰（冰甜点）。夜市晚上才回来，所以现在就放松一下吧。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:20",
     "name": {
      "ko": "정빈 어항",
      "en": "Zhengbin harbour",
      "ja": "チョンビン漁港",
      "zh": "正滨渔港"
     },
     "q": "正濱漁港",
     "move": {
      "ko": "버스 15분",
      "en": "Bus 15 min",
      "ja": "バス15分",
      "zh": "乘巴士15分钟"
     },
     "desc": {
      "ko": "어선이 정박한 작은 항구에 알록달록한 집들이 늘어섰습니다. 물이 잔잔한 날에는 집과 하늘이 그대로 비칩니다. 카페 한 곳에서 창밖을 보세요.",
      "en": "Fishing boats and a row of painted houses. On a still day the houses and sky are mirrored whole. Take a café window and look out.",
      "ja": "漁船が停泊した小さな港に、とても緑豊かな家が立ち並びました。水が穏やかな日には家と空がそのまま映ります。カフェ一箇所で窓の外を見てください。",
      "zh": "色彩缤纷的房屋排列在停泊着渔船的小港口里。在水面平静的日子里，房屋和天空的倒影清晰可见。看看窗外是一家咖啡馆。"
     },
     "photo": "th-harbour"
    },
    {
     "phase": "afternoon",
     "time": "14:40",
     "name": {
      "ko": "허핑다오 공원",
      "en": "Heping Island Park",
      "ja": "ハッピンダオ公園",
      "zh": "和平岛公园"
     },
     "q": "和平島公園",
     "move": {
      "ko": "버스 10분",
      "en": "Bus 10 min",
      "ja": "バス10分",
      "zh": "乘巴士10分钟"
     },
     "desc": {
      "ko": "입장 NT$120. 파도가 1,000만 년 깎은 기암 사이로 목재 보행로가 이어집니다. 해수 수영장은 여름에만 열고, 바람이 강한 날은 입구에서 통제합니다.",
      "en": "NT$120. A timber walkway runs between rocks the sea has cut for ten million years. The seawater pool opens in summer only; on windy days the gate closes.",
      "ja": "入場NT$120。波が1,000万年削られた奇岩の間に木材歩行路が続きます。海水プールは夏のみ開いており、風の強い日は入り口で制御されます。",
      "zh": "门票新台币120元。一条木制步道在形状奇特的岩石之间延伸，这些岩石经过一千万年的海浪侵蚀而成。海水游泳池仅在夏季开放，大风天入口关闭。"
     },
     "photo": "th-harbour2"
    },
    {
     "phase": "afternoon",
     "time": "16:00",
     "name": {
      "ko": "차오징 공원",
      "en": "Chaojing Park",
      "ja": "チャオジン公園",
      "zh": "潮景公园"
     },
     "q": "潮境公園",
     "move": {
      "ko": "버스 8분",
      "en": "Bus 8 min",
      "ja": "バス8分",
      "zh": "乘巴士8分钟"
     },
     "desc": {
      "ko": "언덕에 놓인 거대한 소라 조형물과 바다. 잔디에 앉아 파도를 보기 좋습니다. 무료.",
      "en": "A giant shell sculpture on a hill above the water, and grass to sit on and watch the swell. Free.",
      "ja": "丘の上に置かれた巨大なソラ造形物と海。草の上に座って波を見てください。無料。",
      "zh": "山上和海上的巨大海螺雕塑。坐在草地上看海浪真是太好了。自由的。"
     }
    },
    {
     "phase": "evening",
     "time": "17:10",
     "name": {
      "ko": "왕유구 일몰",
      "en": "Sunset at Wangyou Valley",
      "ja": "王油区夕日",
      "zh": "望鱼谷夕阳"
     },
     "q": "望幽谷",
     "move": {
      "ko": "도보 15분",
      "en": "Walk 15 min",
      "ja": "徒歩15分",
      "zh": "步行15分钟"
     },
     "desc": {
      "ko": "잔디 골짜기를 따라 내려가면 지룽 항구와 섬이 한 화면에 들어옵니다. 해는 17시 20분 무렵. 계단이 있으니 신발을 확인하세요.",
      "en": "Down the grassy valley and the harbour and its island line up together. Sunset around 17:20; there are steps, so check your shoes.",
      "ja": "草の谷に沿って降りると、一龍港と島が一画面に入ります。年は17時20分頃。階段があるので靴を確認してください。",
      "zh": "沿着绿草如茵的山谷走下去，基隆港和岛屿映入眼帘。 17点20分左右太阳落山。有楼梯，所以检查一下你的鞋子。"
     }
    },
    {
     "phase": "evening",
     "time": "18:40",
     "name": {
      "ko": "미아오커우 야시장",
      "en": "Miaokou Night Market",
      "ja": "ミアオコウナイトマーケット",
      "zh": "庙口夜市"
     },
     "q": "基隆廟口夜市",
     "move": {
      "ko": "버스 25분",
      "en": "Bus 25 min",
      "ja": "バス25分",
      "zh": "乘巴士25分钟"
     },
     "desc": {
      "ko": "2차, 이번엔 저녁으로. 營養三明治(튀김 샌드위치), 螃蟹羹(게 수프), 綿綿冰. 골목이 좁아 줄이 길어도 금방 빠집니다.",
      "en": "Round two, properly: a fried sandwich (營養三明治), crab soup, and shaved ice. The lanes are narrow, but the queues move.",
      "ja": "二次、今回は夕方へ。 營養三明治（揚げサンドイッチ）、螃蟹羹（かにスープ）、綿綿冰。路地が狭くて細くてもすぐに抜けます。",
      "zh": "第二次，这次是吃饭。 营养三明治（炸三明治）、螃蟹羹（蟹汤）、绵绵冰。巷子很窄，所以即使队伍很长，移动的速度也很快。"
     }
    },
    {
     "phase": "return",
     "time": "20:20",
     "name": {
      "ko": "지룽역 → 타이베이",
      "en": "Keelung back to Taipei",
      "ja": "九龍駅→台北",
      "zh": "基隆站 → 台北市"
     },
     "q": "基隆車站",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "타이베이행 구간차는 20~30분 간격으로 23시 전후까지 있습니다. 기차에서 항구 불빛이 한 번 더 보입니다.",
      "en": "Locals to Taipei every twenty to thirty minutes until about eleven — the harbour lights show once more from the train.",
      "ja": "台北行きの区間車は20～30分間隔で23時前後まであります。電車で港の光がもう一度見えます。",
      "zh": "前往台北的火车每 20 至 30 分钟一班，直至 23:00 左右。从火车上再次可以看到港口的灯光。"
     }
    }
   ]
  },
  "food": [
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍲",
    "dish": {
     "ko": "딩볜쒀 · 어묵 튀김",
     "en": "Rice-ribbon soup · fish cake",
     "ja": "鈴炒め・おまけ揚げ",
     "zh": "丁边段·炸鱼饼"
    },
    "note": {
     "ko": "미아오커우 입구 노점.",
     "en": "Stalls at the Miaokou entrance.",
     "ja": "ミアオコウ入口露店。",
     "zh": "庙口门口的一个摊位。"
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
     "ko": "파오파오빙",
     "en": "Paopaobing slush",
     "ja": "パオパオビング",
     "zh": "泡泡饼"
    },
    "note": {
     "ko": "얼음을 대패로 밀어 만든 디저트.",
     "en": "Shaved ice beaten to a slush.",
     "ja": "氷をルーペでプッシュしたデザート。",
     "zh": "用刨冰碎冰制成的甜点。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🥪",
    "dish": {
     "ko": "튀김 샌드위치 · 게 수프",
     "en": "Fried sandwich · crab soup",
     "ja": "天ぷらサンドイッチ・カニスープ",
     "zh": "炸三明治、蟹汤"
    },
    "note": {
     "ko": "지룽의 명물 두 가지.",
     "en": "Keelung's two signatures.",
     "ja": "二龍の名物二つ。",
     "zh": "基隆的两个特产。"
    }
   },
   {
    "slot": {
     "ko": "야식",
     "en": "Late",
     "ja": "夜食",
     "zh": "深夜小吃"
    },
    "emoji": "🦀",
    "dish": {
     "ko": "해산물 · 조개 수프",
     "en": "Seafood · clam soup",
     "ja": "シーフード・貝のスープ",
     "zh": "海鲜蛤蜊汤"
    },
    "note": {
     "ko": "항구 도시답게 해산물이 쌉니다.",
     "en": "A port town, so the seafood is cheap.",
     "ja": "港町らしくシーフードが安いです。",
     "zh": "由于是港口城市，海鲜价格便宜。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "반나절",
     "en": "Half a day",
     "ja": "半日",
     "zh": "半天"
    },
    "v": {
     "ko": "11시 출발이면 충분합니다.",
     "en": "Leaving at eleven is enough.",
     "ja": "11時出発で十分です。",
     "zh": "11点出发就足够了。"
    }
   },
   {
    "k": {
     "ko": "비 오는 날",
     "en": "Rainy day",
     "ja": "雨の日",
     "zh": "下雨天"
    },
    "v": {
     "ko": "지룽은 비가 잦습니다 — 우비가 우산보다 낫습니다.",
     "en": "Keelung is wet; a rain jacket beats an umbrella.",
     "ja": "飢餓は雨が多い - 雨雨は傘よりも優れています。",
     "zh": "基隆经常下雨，雨衣比雨伞好。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "기차·버스·입장료·식사 1인 NT$800 안팎.",
     "en": "About NT$800 for trains, buses, entry and food.",
     "ja": "電車・バス・入場料・食事1人NT$800前後。",
     "zh": "火车、巴士、门票、餐费每人约新台币800元。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-harbour",
    "cap": {
     "ko": "정빈 어항의 컬러 하우스",
     "en": "The painted houses of Zhengbin",
     "ja": "チョンビン漁港のカラーハウス",
     "zh": "正滨渔港彩色屋"
    }
   },
   {
    "file": "th-harbour2",
    "cap": {
     "ko": "허핑다오 해안",
     "en": "The Heping Island shore",
     "ja": "ハッピンダオ海岸",
     "zh": "和平岛海岸"
    }
   },
   {
    "file": "th-harbour3",
    "cap": {
     "ko": "왕유구에서 본 지룽",
     "en": "Keelung from Wangyou Valley",
     "ja": "王有区から見たジルン",
     "zh": "从望鱼谷看基隆"
    }
   },
   {
    "file": "th-harbour4",
    "cap": {
     "ko": "지룽 항구",
     "en": "Keelung harbour",
     "ja": "九龍港",
     "zh": "基隆港"
    }
   }
  ],
  "tip": {
   "ko": "지룽은 1년에 200일 넘게 비가 옵니다. 방수 신발과 얇은 우비를 챙기고, 허핑다오 해수욕장은 바람이 세면 닫히니 입구 안내를 확인하세요.",
   "en": "It rains more than 200 days a year in Keelung. Bring waterproof shoes and a light rain jacket; Heping Island's seawater pool closes when the wind picks up.",
   "ja": "一龍は1年に200日以上雨が降ります。防水シューズと薄いレインコートを手に入れ、ハッピンダオ海水浴場は風が強く閉まるので、入り口案内を確認してください。",
   "zh": "基隆一年有200多天下雨。带上防水鞋和薄雨衣。和平岛海滩风大时会关闭，因此请查看入口信息。"
  }
 },
 {
  "id": "family",
  "emoji": "🧺",
  "tint": "#E4A94F",
  "name": {
   "ko": "가족 · 체험",
   "en": "Family hands-on day",
   "ja": "家族・体験",
   "zh": "亲子・体验"
  },
  "sub": {
   "ko": "잉거 도자기 · 싼샤 염색",
   "en": "Yingge pottery · Sanxia indigo",
   "ja": "鶯歌の陶芸・三峡の藍染",
   "zh": "莺歌陶艺・三峡蓝染"
  },
  "tag": {
   "ko": "아이 손으로 만드는 하루 — 도자기와 쪽빛 염색",
   "en": "A day made by hand: clay and indigo",
   "ja": "子どもの手でつくる一日 — 陶芸と藍染",
   "zh": "用孩子的手做出来的一天——陶艺与蓝染"
  },
  "intro": {
   "ko": "기차로 40분이면 잉거입니다. 도자기 박물관에서 옛 가마를 보고, 물레나 손빚기로 그릇 하나를 만들고, 점심 뒤에는 버스로 20분 떨어진 싼샤 옛 거리에서 쪽빛 염색을 합니다. 만든 그릇은 나중에 택배로 받을 수 있고, 염색한 손수건은 그날 들고 나옵니다. 아이와 함께 걷기 좋은 낮은 코스입니다.",
   "en": "Forty minutes by train is Yingge, Taiwan's pottery town: kilns in a museum, then a bowl thrown or pinched by hand. After lunch, twenty minutes by bus to Sanxia's old street for indigo dyeing. Your pot is posted on later; the dyed cloth comes home that day. A gentle route made for walking with children.",
   "ja": "電車で40分ならインガーです。陶器博物館で昔の窯を見て、ムレや手作りで鉢を作って、ランチの後にはバスで20分離れた三社旧通りで側色染めをします。作ったボウルは後で宅配便で受け取ることができ、染めたハンカチはその日持ち上げます。子供と一緒に歩くのに良い低コースです。",
   "zh": "Inger距离酒店有40分钟火车车程。您可以在陶瓷博物馆参观老窑，使用陶轮或手工制作碗，午餐后在三峡老街（乘公交车 20 分钟）染靛蓝。稍后您可以通过快递收到您制作的碗，染色的手帕将在当天送达。这是一条低矮的路线，非常适合带孩子一起散步。"
  },
  "seasons": [
   {
    "ko": "주말 가족",
    "en": "Family weekends",
    "ja": "週末の家族",
    "zh": "周末家庭"
   },
   {
    "ko": "비 오는 날",
    "en": "Rainy days",
    "ja": "雨の日",
    "zh": "下雨天"
   },
   {
    "ko": "연중",
    "en": "All year",
    "ja": "年中",
    "zh": "全年"
   }
  ],
  "transport": {
   "ko": "기차 + 버스 + 도보",
   "en": "Train + bus + walking",
   "ja": "電車+バス+徒歩",
   "zh": "火车+巴士+步行"
  },
  "duration": {
   "ko": "약 8시간",
   "en": "About 8 hours",
   "ja": "約8時間",
   "zh": "约8小时"
  },
  "hub": {
   "ko": "잉거역 (鶯歌車站)",
   "en": "Yingge Station",
   "q": "鶯歌車站",
   "note": {
    "ko": "타이베이역에서 구간차로 40분, NT$40 안팎입니다. 역에서 박물관까지 도보 10분. 체험은 미리 예약하면 대기 없이 들어갑니다.",
    "en": "Forty minutes and about NT$40 from Taipei Main on a local. The museum is ten minutes on foot. Book a workshop ahead and you walk straight in.",
    "ja": "台北駅から区間車で40分、NT$40前後です。駅から博物館まで徒歩10分。体験はあらかじめ予約すると待機せずに入ります。",
    "zh": "距离台北车站约40分钟车程，车费约新台币40元。从车站步行10分钟即可到达博物馆。如果提前预约体验，无需等待即可入场。"
   },
   "ja": "インガ駅（鶯歌車站）",
   "zh": "莺歌站"
  },
  "places": [
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "잉거 세라믹 박물관",
     "en": "Yingge Ceramics Museum",
     "ja": "インガーセラミック博物館",
     "zh": "莺歌陶瓷博物馆"
    },
    "q": "鶯歌陶瓷博物館",
    "note": {
     "ko": "입장 NT$80, 월요일 휴관. 아이 체험실이 따로 있습니다.",
     "en": "NT$80, closed Mondays, with a hands-on room for children.",
     "ja": "入場NT$80、月曜日休館。子供体験室が別にあります。",
     "zh": "门票新台币80元，每周一闭馆。有独立的儿童体验室。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "도자기 체험",
     "en": "Pottery workshop",
     "ja": "陶器体験",
     "zh": "陶艺体验"
    },
    "q": "鶯歌 手拉坯",
    "note": {
     "ko": "물레·손빚기 1시간 NT$300~500, 택배 별도.",
     "en": "An hour of wheel or hand-building, NT$300–500; posting is extra.",
     "ja": "ムレ・手作り1時間NT$300～500、宅配便別途。",
     "zh": "陶艺/手作一小时新台币300~500元，不含运费。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "싼샤 옛 거리",
     "en": "Sanxia Old Street",
     "ja": "三社旧通り",
     "zh": "三峡老街"
    },
    "q": "三峽老街",
    "note": {
     "ko": "붉은 벽돌 아케이드와 清水祖師廟.",
     "en": "Red-brick arcades and the Qingshui Zushi temple.",
     "ja": "赤レンガのアーケードと清水祖師廟。",
     "zh": "红砖拱廊和净水寺寺。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "쪽빛 염색 체험",
     "en": "Indigo dyeing workshop",
     "ja": "サイドライト染め体験",
     "zh": "靛蓝染色体验"
    },
    "q": "三峽 藍染",
    "note": {
     "ko": "손수건 NT$350 안팎, 1시간.",
     "en": "About NT$350 for a scarf or cloth, one hour.",
     "ja": "ハンカチNT$350前後、1時間。",
     "zh": "手帕约NT$350，1小时。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "잉거 옛 거리",
     "en": "Yingge Old Street",
     "ja": "インガーの古い通り",
     "zh": "莺歌老街"
    },
    "q": "鶯歌老街",
    "note": {
     "ko": "그릇 가게와 찻집이 늘어선 거리.",
     "en": "A street of pottery shops and teahouses.",
     "ja": "ボウル屋さんと茶屋が並ぶ街。",
     "zh": "街道两旁布满了陶器店和茶馆。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "도자기 빚고 쪽빛으로 물들이는 하루",
    "en": "Throw a bowl, dye a cloth",
    "ja": "陶器を借りて側光で染める日",
    "zh": "制作陶器并用靛蓝染色的一天"
   },
   "meta": {
    "ko": "8곳 · 약 8시간 · 기차 2회 · 버스 2회",
    "en": "8 stops · about 8 hours · two trains, two buses",
    "ja": "8か所・約8時間・電車2回・バス2回",
    "zh": "8个地点，约8小时，2趟火车，2趟巴士"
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
      "ko": "서쪽 승강장의 잉거·타오위안 방면 구간차. 40분이면 도착하고, 아이와 앉아 갈 수 있습니다.",
      "en": "The local towards Yingge and Taoyuan from the west platforms. Forty minutes, with seats for the children.",
      "ja": "西乗り場のインガー・桃園方面区間車。 40分で到着し、子供と座って行くことができます。",
      "zh": "西站台往莺歌、桃园方向的区间车。您可以在 40 分钟内到达并与您的孩子坐下来。"
     }
    },
    {
     "phase": "morning",
     "time": "09:50",
     "name": {
      "ko": "잉거 세라믹 박물관",
      "en": "Yingge Ceramics Museum",
      "ja": "インガーセラミック博物館",
      "zh": "莺歌陶瓷博物馆"
     },
     "q": "鶯歌陶瓷博物館",
     "move": {
      "ko": "기차 40분 + 도보 10분",
      "en": "Train 40 min + walk 10 min",
      "ja": "電車40分＋徒歩10分",
      "zh": "乘电车40分钟+步行10分钟"
     },
     "desc": {
      "ko": "입장 NT$80. 옛 가마(蛇窯)와 타이완 도자기의 흐름을 한 층에 담았고, 지하 체험실에서 아이들이 흙을 만질 수 있습니다. 월요일 휴관.",
      "en": "NT$80. A snake kiln and the story of Taiwanese ceramics on one floor, with a basement room where children can get their hands in clay. Closed Mondays.",
      "ja": "入場NT$80。古窯と台湾陶器の流れを一階に収め、地下体験室で子供たちが土に触れることができます。月曜日休館。",
      "zh": "门票新台币80元。一层包含古窑和台湾陶瓷的流动，地下体验室孩子们可以触摸粘土。每周一休息。"
     }
    },
    {
     "phase": "morning",
     "time": "11:10",
     "name": {
      "ko": "도자기 체험",
      "en": "Pottery workshop",
      "ja": "陶器体験",
      "zh": "陶艺体验"
     },
     "q": "鶯歌 手拉坯",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "물레는 30분이면 그릇 하나, 손빚기는 1시간. 완성품은 굽고 유약을 발라 3~4주 뒤 택배로 옵니다(한국 배송 가능, 비용 별도). 아이는 6세부터 물레를 잡습니다.",
      "en": "Thirty minutes on the wheel for one bowl, an hour for hand-building. Pieces are fired and glazed, then posted in three or four weeks (international posting costs extra). Children can take the wheel from six.",
      "ja": "ムレは30分でボウル一つ、手作りは1時間。完成品は焼いて釉薬を塗って3〜4週後、宅配便で来ます（韓国配送可能、費用別）。子供は6歳からムレをつかみます。",
      "zh": "陶轮上制作一个碗需要30分钟，手工制作一个碗需要1小时。成品经过烘烤、上釉，3至4周后通过快递运送（可运送到韩国，费用另计）。孩子们从六岁开始旋转。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:40",
     "name": {
      "ko": "잉거 옛 거리 점심",
      "en": "Lunch on Yingge Old Street",
      "ja": "インガーオールドストリートランチ",
      "zh": "莺歌老街午餐"
     },
     "q": "鶯歌老街",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "그릇 가게 사이에 국수집과 찻집이 있습니다. 1인 NT$150 안팎. 식후에 그릇 가게를 한 바퀴 돌면 값이 생각보다 쌉니다.",
      "en": "Noodle shops and teahouses among the pottery shops, around NT$150 a head. A lap of the shops afterwards is cheaper than you expect.",
      "ja": "ボウル店の間に麺屋や茶屋があります。 1人NT$150前後。食後にボウル屋さんを一輪回すと値が思ったより安いです。",
      "zh": "陶器店之间有一家面馆和一家茶馆。每人约新台币150元。如果你吃完饭后去陶器店看看，你会发现价格比你想象的要便宜。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "싼샤 옛 거리",
      "en": "Sanxia Old Street",
      "ja": "三社旧通り",
      "zh": "三峡老街"
     },
     "q": "三峽老街",
     "move": {
      "ko": "버스 20분",
      "en": "Bus 20 min",
      "ja": "バス20分",
      "zh": "乘巴士20分钟"
     },
     "desc": {
      "ko": "붉은 벽돌 아케이드가 200m 이어지고, 끝에 清水祖師廟가 있습니다. 조각이 정교해 아이들과 한 바퀴 돌며 찾아보기 좋습니다.",
      "en": "Two hundred metres of red-brick arcade ending at the Qingshui Zushi temple, whose carving is worth a slow lap with children.",
      "ja": "赤レンガのアーケードが200m続き、最後に清水祖師廟があります。彫刻が精巧で子供たちと一輪回って探してみてください。",
      "zh": "红砖拱廊持续200m，尽头就是贵水城寺。雕刻精美，非常适合带孩子去逛逛、寻找。"
     },
     "photo": "th-family2"
    },
    {
     "phase": "afternoon",
     "time": "15:00",
     "name": {
      "ko": "쪽빛 염색",
      "en": "Indigo dyeing",
      "ja": "サイドライト染色",
      "zh": "靛蓝染色"
     },
     "q": "三峽 藍染",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "싼샤는 옛날 쪽빛 염색 마을이었습니다. 손수건이나 천가방을 묶어 물들이는 1시간 체험, NT$350 안팎. 묶는 방식에 따라 무늬가 달라집니다.",
      "en": "Sanxia was an indigo-dyeing town. An hour tying and dipping a cloth or tote for about NT$350 — how you tie it decides the pattern.",
      "ja": "三社は昔ながらの染めた町でした。ハンカチや布袋を結んで染める1時間体験、NT$350前後。結び方によって柄が変わります。",
      "zh": "三峡是一个古老的蓝染村。一小时的手帕或布袋扎染体验，费用约新台币350元。图案根据打结方法的不同而不同。"
     },
     "photo": "th-family"
    },
    {
     "phase": "evening",
     "time": "16:30",
     "name": {
      "ko": "싼샤 간식",
      "en": "A Sanxia snack",
      "ja": "三社のおやつ",
      "zh": "三沙小吃"
     },
     "q": "三峽 金牛角",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "싼샤의 金牛角(황금 뿔 빵)은 갓 구운 것이 다릅니다. 하나씩 들고 강변 산책로를 15분 걸으면 하루가 정리됩니다.",
      "en": "Sanxia's golden-horn bread is another thing straight from the oven. One each, then fifteen minutes on the riverside path.",
      "ja": "三社の金牛角（黄金の角パン）は焼きたてのものが違います。一つずつ持ち、川沿いの遊歩道を15分歩くと一日が整理されます。",
      "zh": "三峡金角面包的不同之处在于它是新鲜出炉的。随身携带一件，沿着河边步道步行 15 分钟即可结束您的一天。"
     }
    },
    {
     "phase": "return",
     "time": "17:30",
     "name": {
      "ko": "타이베이역",
      "en": "Taipei Main Station",
      "ja": "台北駅",
      "zh": "台北车站"
     },
     "q": "台北車站",
     "move": {
      "ko": "버스 40분 + 지하철",
      "en": "Bus 40 min + MRT",
      "ja": "バス40分+地下鉄",
      "zh": "乘坐巴士+地铁40分钟"
     },
     "desc": {
      "ko": "싼샤에서 타이베이행 버스가 20분 간격으로 있습니다. 恩主公 병원 앞 정류장에서 타면 시내까지 40분.",
      "en": "Buses to Taipei leave every twenty minutes from the stop by Enzhugong Hospital — forty minutes into the city.",
      "ja": "三社から台北行きのバスが20分間隔です。 恩主公病院前の停留所から乗れば市内まで40分。",
      "zh": "每20分钟有一班巴士从三峡到台北。如果在北城宫医院前的公交车站乘坐公交车，需要40分钟才能到达市区。"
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
    "emoji": "🥛",
    "dish": {
     "ko": "콩국 · 토스트",
     "en": "Soy milk · toast",
     "ja": "豆汁・トースト",
     "zh": "豆汤·吐司"
    },
    "note": {
     "ko": "타이베이역 지하.",
     "en": "Under Taipei Main Station.",
     "ja": "台北駅地下。",
     "zh": "台北车站地下。"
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
     "ko": "국수 · 루웨이",
     "en": "Noodles · braised sides",
     "ja": "麺・ルーウェイ",
     "zh": "面·卤味"
    },
    "note": {
     "ko": "잉거 옛 거리.",
     "en": "On Yingge Old Street.",
     "ja": "インガーの古い通り。",
     "zh": "莺歌老街。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🥐",
    "dish": {
     "ko": "진뉴자오 (황금 뿔 빵)",
     "en": "Jinniujiao horn bread",
     "ja": "ジンニューザオ（ゴールデンホーンパン）",
     "zh": "金牛枣（金角面包）"
    },
    "note": {
     "ko": "싼샤에서 갓 구운 것.",
     "en": "Straight from the oven in Sanxia.",
     "ja": "三社で焼き上げたもの。",
     "zh": "三沙新鲜出炉。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍲",
    "dish": {
     "ko": "훠궈 · 만두",
     "en": "Hotpot · dumplings",
     "ja": "鍋・餃子",
     "zh": "火锅·饺子"
    },
    "note": {
     "ko": "타이베이로 돌아와 아이와 함께.",
     "en": "Back in Taipei, with the children.",
     "ja": "台北に戻り、子供と一緒に。",
     "zh": "带着孩子回台北。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "아이와 함께",
     "en": "With children",
     "ja": "子供と",
     "zh": "带着孩子"
    },
    "v": {
     "ko": "이동이 짧고 앉을 곳이 많습니다.",
     "en": "Short hops and plenty of places to sit.",
     "ja": "移動が短く、座る場所が多いです。",
     "zh": "车程很短，而且有很多地方可以坐。"
    }
   },
   {
    "k": {
     "ko": "비 오는 날",
     "en": "Rainy day",
     "ja": "雨の日",
     "zh": "下雨天"
    },
    "v": {
     "ko": "박물관·체험·아케이드 모두 지붕이 있습니다.",
     "en": "Museum, workshops and arcade are all covered.",
     "ja": "博物館・体験・アーケードともに屋根があります。",
     "zh": "博物馆、体验馆和拱廊都有屋顶。"
    }
   },
   {
    "k": {
     "ko": "예산",
     "en": "Budget",
     "ja": "予算",
     "zh": "预算"
    },
    "v": {
     "ko": "성인 1인 체험 두 개 포함 NT$1,200 안팎.",
     "en": "About NT$1,200 an adult with both workshops.",
     "ja": "大人1人体験2個付きNT$1,200前後。",
     "zh": "一位成人约新台币1,200元，包含两次体验。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-family",
    "cap": {
     "ko": "쪽빛 염색",
     "en": "Indigo dyeing",
     "ja": "サイドライト染色",
     "zh": "靛蓝染色"
    }
   },
   {
    "file": "th-family2",
    "cap": {
     "ko": "싼샤 옛 거리",
     "en": "Sanxia Old Street",
     "ja": "三社旧通り",
     "zh": "三峡老街"
    }
   },
   {
    "file": "th-family3",
    "cap": {
     "ko": "잉거의 도자기",
     "en": "Pottery at Yingge",
     "ja": "インガーの陶器",
     "zh": "英格的陶器"
    }
   },
   {
    "file": "taipei-p1",
    "cap": {
     "ko": "타이베이로 돌아오는 길",
     "en": "On the way back to Taipei",
     "ja": "台北に戻る道",
     "zh": "返回台北途中"
    }
   }
  ],
  "tip": {
   "ko": "도자기 체험은 주말 오전이 가장 붐빕니다. 평일 오전이나 15시 이후가 한산하고, 완성품 택배는 한국까지 보낼 수 있지만 3~4주 걸립니다. 염색한 천은 마르는 데 30분쯤 걸리니 마지막 순서로 두세요.",
   "en": "Pottery workshops are busiest on weekend mornings; a weekday or after three is calmer. Pieces can be posted to Korea, but allow three to four weeks. Dyed cloth takes half an hour to dry, so leave it last.",
   "ja": "陶器体験は週末の午前が最も混雑しています。平日午前や15時以降が寒山し、完成品宅配便は韓国まで送ることができますが3～4週間かかります。染めた布は乾くのに30分ほどかかりますので、最後の順に置いてください。",
   "zh": "陶艺体验活动在周末早上最为拥挤。工作日早上或 15:00 之后是最繁忙的时间。成品可以运送到韩国，但需要3-4周。染色的织物大约需要 30 分钟才能干燥，因此请将其留在最后一步。"
  }
 }
];
