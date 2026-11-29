/* 테마별 하루 코스 — tools/themes.json 에서 생성 */
const THEMES = [
 {
  "id": "first",
  "emoji": "🦁",
  "tint": "#F0704C",
  "name": {
   "ko": "첫 방문 클래식",
   "en": "First-timer's classic",
   "ja": "初めての定番",
   "zh": "初次到访经典"
  },
  "sub": {
   "ko": "머라이언 · 마리나 베이 · 가든스",
   "en": "Merlion · Marina Bay · Gardens",
   "ja": "マーライオン・マリーナベイ・ガーデンズ",
   "zh": "鱼尾狮·滨海湾·花园"
  },
  "tag": {
   "ko": "하루에 싱가포르의 얼굴을 다 보는 코스",
   "en": "The whole postcard in one day",
   "ja": "一日でシンガポールの顔を全部見るコース",
   "zh": "一天看完新加坡的门面"
  },
  "intro": {
   "ko": "처음 싱가포르에 오면 이 코스 하나면 됩니다. 머라이언에서 시작해 만을 한 바퀴 돌고, 해 질 무렵 가든스 바이 더 베이로 넘어가 야경으로 마무리합니다. 이동은 대부분 걸어서 되고, 힘들면 MRT 한두 정거장으로 끊습니다.",
   "en": "If it is your first time in Singapore, this is the one course you need. Start at the Merlion, walk a loop around the bay, move to Gardens by the Bay before sunset and finish with the lights. Almost all of it is on foot, with a stop or two on the MRT when the heat wins.",
   "ja": "初めてシンガポールに来たらこのコース一つになります。マーライオンから始まり湾を一周し、夕暮れ時にガーデンズ・バイ・ザ・ベイへと進み、夜景に仕上げます。移動はほとんど歩いて行き、大変であればMRT 1、2駅で切れます。",
   "zh": "当您第一次来到新加坡时，这门课程就是您所需要的。从鱼尾狮出发，绕海湾一周，日落时分前往滨海湾花园，最后欣赏夜景。大部分旅行都是步行完成的，但如果有困难，您可以在一两个地铁站停下来。"
  },
  "transport": {
   "ko": "도보 + MRT",
   "en": "Walk + MRT",
   "ja": "徒歩+ MRT",
   "zh": "步行+地铁"
  },
  "duration": {
   "ko": "약 11시간",
   "en": "About 11 hours",
   "ja": "約11時間",
   "zh": "约11小时"
  },
  "hub": {
   "ko": "래플스 플레이스역 (NS26·EW14)",
   "en": "Raffles Place MRT (NS26·EW14)",
   "ja": "ラッフルズ・プレイス駅（NS26・EW14）",
   "zh": "莱佛士坊站（NS26·EW14）",
   "q": "Raffles Place MRT Station Singapore",
   "note": {
    "ko": "노스사우스선과 이스트웨스트선이 만나는 다운타운 한가운데 역입니다. H출구로 나오면 머라이언 파크까지 5분. 짐은 역 보관함에 맡기고 가볍게 시작하세요.",
    "en": "Right in the middle of downtown, where the North South and East West lines cross. Exit H puts you five minutes from Merlion Park. Leave the bag in a station locker.",
    "ja": "ノースサウス線と東西線が出会うダウンタウンの真ん中の駅です。 H出口から出るとマーライオンパークまで5分。荷物は駅のロッカーに預けて軽く始めてください。",
    "zh": "这是位于市中心的车站，南北线和东西线在此交汇。从H出口出来，步行5分钟即可到达鱼尾狮公园。将行李放在车站储物柜中并启动灯。"
   }
  },
  "seasons": [
   {
    "ko": "첫 방문",
    "en": "First visit",
    "ja": "初訪問",
    "zh": "第一次访问"
   },
   {
    "ko": "도보 중심",
    "en": "Mostly walking",
    "ja": "徒歩中心",
    "zh": "步行中心"
   },
   {
    "ko": "야경",
    "en": "Evening lights",
    "ja": "夜景",
    "zh": "夜景"
   }
  ],
  "places": [
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "머라이언 파크",
     "en": "Merlion Park",
     "ja": "マーライオンパーク",
     "zh": "鱼尾狮公园"
    },
    "q": "Merlion Park Singapore",
    "note": {
     "ko": "싱가포르의 상징. 오전이 사람이 적고 빛이 좋습니다.",
     "en": "The symbol of the city — quieter and better lit in the morning.",
     "ja": "シンガポールのシンボル。午前この人が少なく、光が良いです。",
     "zh": "新加坡的象征。早上人比较少，光线也比较好。"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "가든스 바이 더 베이",
     "en": "Gardens by the Bay",
     "ja": "ガーデンズ・バイ・ザ・ベイ",
     "zh": "滨海湾花园"
    },
    "q": "Gardens by the Bay Singapore",
    "note": {
     "ko": "두 돔과 슈퍼트리. 저녁 7:45·8:45 가든 랩소디.",
     "en": "Two domes and the Supertrees; Garden Rhapsody at 7:45 and 8:45.",
     "ja": "2つのドームとスーパーツリー。夕方7:45・8:45ガーデンラプソディ。",
     "zh": "两个圆顶和一棵超级树。花园狂想曲 晚上 7:45 和 8:45"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "마리나 베이 샌즈 스카이파크",
     "en": "Marina Bay Sands SkyPark",
     "ja": "マリーナベイ・サンズ・スカイパーク",
     "zh": "滨海湾金沙空中花园"
    },
    "q": "Marina Bay Sands SkyPark Observation Deck",
    "note": {
     "ko": "56층 전망대. 일몰 30분 전이 가장 좋습니다.",
     "en": "The Level 56 deck — best half an hour before sunset.",
     "ja": "56階展望台。日没の30分前が最高です。",
     "zh": "56楼观景台。日落前30分钟最佳。"
    }
   },
   {
    "region": "bay",
    "name": {
     "ko": "싱가포르 플라이어",
     "en": "Singapore Flyer",
     "ja": "シンガポール・フライヤー",
     "zh": "新加坡摩天观景轮"
    },
    "q": "Singapore Flyer",
    "note": {
     "ko": "한 바퀴 30분. 만 전체를 내려다봅니다.",
     "en": "Thirty minutes a turn, looking down on the whole bay.",
     "ja": "一輪30分。全体を見下ろしてください。",
     "zh": "每圈30分钟。可以俯瞰整个海湾。"
    }
   },
   {
    "region": "bay",
    "name": {
     "ko": "클라크 키",
     "en": "Clarke Quay",
     "ja": "クラーク・キー",
     "zh": "克拉码头"
    },
    "q": "Clarke Quay Singapore",
    "note": {
     "ko": "쇼가 끝난 뒤 한 잔. 강변 불빛이 예쁩니다.",
     "en": "A last drink after the shows, with the river lit up.",
     "ja": "ショーが終わった後の一杯。川辺の光がきれいです。",
     "zh": "演出结束后喝一杯。河边的灯光很漂亮。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "머라이언에서 야경까지, 하루에 다",
    "en": "Merlion to night lights in one day",
    "ja": "マーライオンから夜景まで一日で",
    "zh": "从鱼尾狮到夜景，一天走完"
   },
   "meta": {
    "ko": "8곳 · 약 11시간 · 도보 7km",
    "en": "8 stops · about 11 hours · 7 km on foot",
    "ja": "8か所・約11時間・徒歩7km",
    "zh": "8个地点，约11小时，步行7公里"
   },
   "steps": [
    {
     "phase": "start",
     "time": "09:00",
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
      "ko": "래플스 플레이스역 H출구에서 5분. 동상 앞에서 사진을 한 장 남기고 만을 따라 걷기 시작합니다.",
      "en": "Five minutes from Raffles Place exit H. Take the photograph, then start walking the bay.",
      "ja": "ラッフルズプレイス駅H出口から5分。像の前で一枚の写真を残し、湾に沿って歩き始めます。",
      "zh": "距莱佛士坊站 H 出口 5 分钟。我在雕像前拍了一张照片，然后开始沿着海湾散步。"
     }
    },
    {
     "phase": "morning",
     "time": "09:40",
     "name": {
      "ko": "에스플러네이드 · 헬릭스 브리지",
      "en": "Esplanade & Helix Bridge",
      "ja": "エスプラネード・ヘリックスブリッジ",
      "zh": "滨海艺术中心·螺旋桥"
     },
     "q": "Esplanade Theatres on the Bay Singapore",
     "move": {
      "ko": "도보 12분",
      "en": "Walk 12 min",
      "ja": "徒歩12分",
      "zh": "步行12分钟"
     },
     "desc": {
      "ko": "만을 왼쪽에 두고 걷습니다. 헬릭스 브리지에서 아트사이언스 뮤지엄과 샌즈가 한 장면에 들어옵니다.",
      "en": "Walk with the bay on your left; from the Helix Bridge the ArtScience Museum and the towers line up in one frame.",
      "ja": "湾を左に置いて歩きます。ヘリックスブリッジでは、アートサイエンスミュージアムとサンズが1シーンに入ります。",
      "zh": "沿着左边的海湾走。从螺旋桥出发，艺术科学博物馆和金沙城融为一体。"
     }
    },
    {
     "phase": "morning",
     "time": "10:30",
     "name": {
      "ko": "가든스 바이 더 베이 · 두 돔",
      "en": "Gardens by the Bay · two domes",
      "ja": "ガーデンズ・バイ・ザ・ベイ・2つのドーム",
      "zh": "滨海湾花园·两大温室"
     },
     "q": "Gardens by the Bay Flower Dome Singapore",
     "move": {
      "ko": "도보 15분",
      "en": "Walk 15 min",
      "ja": "徒歩15分",
      "zh": "步行15分钟"
     },
     "desc": {
      "ko": "플라워 돔과 클라우드 포레스트. 오전에는 사람이 적어 천천히 봅니다. 두 돔 성인 S$46.",
      "en": "Flower Dome and Cloud Forest, quieter in the morning. S$46 adult for both domes.",
      "ja": "フラワードームとクラウドフォレスト。午前中は人が少なくゆっくりと見ます。 2つのドーム大人S$46。",
      "zh": "花穹和云林。早上人比较少，所以慢慢来。两个圆顶成人 46 新元。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:30",
     "name": {
      "ko": "베이프런트 점심",
      "en": "Lunch at Bayfront",
      "ja": "ベイフロントで昼食",
      "zh": "海湾舫午餐"
     },
     "q": "Rasapura Masters Marina Bay Sands",
     "move": {
      "ko": "도보 10분",
      "en": "Walk 10 min",
      "ja": "徒歩10分",
      "zh": "步行10分钟"
     },
     "desc": {
      "ko": "샌즈 지하 푸드코트에서 치킨라이스나 국수. 1인 S$10~18.",
      "en": "Chicken rice or noodles at the Sands food court, S$10–18 a head.",
      "ja": "サンズ地下フードコートでチキンライスや麺。 1人S$10～18。",
      "zh": "金沙地下美食广场的鸡饭或面条。每人10~18新元。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "슈퍼트리 그로브 · 스카이웨이",
      "en": "Supertree Grove & Skyway",
      "ja": "スーパーツリー・グローブ・スカイウェイ",
      "zh": "擎天树林·空中步道"
     },
     "q": "Supertree Grove Gardens by the Bay",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "나무 구조물 아래를 걷고, 스카이웨이(성인 S$14)에 올라 22m 높이에서 만을 봅니다.",
      "en": "Walk beneath the trees, then climb the Skyway (S$14 adult) for the bay at 22 m.",
      "ja": "木造の建物の下を歩き、スカイウェイ（大人S $ 14）に登り、22メートルの高さで湾を見ます。",
      "zh": "走在木结构下，爬上 Skyway（成人 14 新元），从 22m 的高处俯瞰海湾。"
     }
    },
    {
     "phase": "afternoon",
     "time": "15:30",
     "name": {
      "ko": "아트사이언스 뮤지엄",
      "en": "ArtScience Museum",
      "ja": "アートサイエンス・ミュージアム",
      "zh": "艺术科学博物馆"
     },
     "q": "ArtScience Museum Singapore",
     "move": {
      "ko": "도보 12분",
      "en": "Walk 12 min",
      "ja": "徒歩12分",
      "zh": "步行12分钟"
     },
     "desc": {
      "ko": "비가 오거나 더우면 여기서 한 시간 반. teamLab 전시가 시원합니다. 성인 S$35부터.",
      "en": "Ninety minutes indoors if it rains or the heat peaks — teamLab, and strong air-conditioning. From S$35.",
      "ja": "雨が降ったり暑い場合は、ここで1時間半。 teamLab展が涼しい大人S$35から。",
      "zh": "如果下雨或很热，请在这里停留一个半小时。 teamLab 的展览很酷。成人 35 新元起。"
     }
    },
    {
     "phase": "evening",
     "time": "17:30",
     "name": {
      "ko": "스카이파크 전망대",
      "en": "SkyPark Observation Deck",
      "ja": "スカイパーク展望台",
      "zh": "空中花园观景台"
     },
     "q": "Marina Bay Sands SkyPark Observation Deck",
     "move": {
      "ko": "도보 12분",
      "en": "Walk 12 min",
      "ja": "徒歩12分",
      "zh": "步行12分钟"
     },
     "desc": {
      "ko": "일몰 30분 전에 올라가 낮과 밤을 한 번에. 17시 이후 성인 S$39.",
      "en": "Go up half an hour before sunset and see both day and night. After 5 p.m. it is S$39.",
      "ja": "日没の30分前に上がり、昼と夜を一度に。 17時以降大人S$39。",
      "zh": "日落前 30 分钟上山，同时享受白天和黑夜。 17:00 后成人 39 新元。"
     }
    },
    {
     "phase": "evening",
     "time": "19:45",
     "name": {
      "ko": "스펙트라 · 가든 랩소디",
      "en": "Spectra & Garden Rhapsody",
      "ja": "スペクトラ・ガーデンラプソディ",
      "zh": "光谱秀·花园狂想曲"
     },
     "q": "Spectra Light and Water Show Marina Bay Sands",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "20시 스펙트라(15분, 무료)를 보고 20:45 가든 랩소디로 이동합니다. 두 쇼 사이 40분.",
      "en": "Spectra at 8 (fifteen minutes, free), then Garden Rhapsody at 8:45 — forty minutes between them.",
      "ja": "20時スペクタ（15分、無料）を見て20:45ガーデンラプソディに行きます。 2つのショー間40分。",
      "zh": "20:00 观看《Spectra》（15 分钟，免费），20:45 观看《花园狂想曲》。两场演出之间间隔 40 分钟。"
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
      "ko": "다운타운선으로 숙소까지. 더 있고 싶으면 클라크 키까지 걸어가세요.",
      "en": "Downtown Line home, or walk on to Clarke Quay if you are not done.",
      "ja": "ダウンタウン線で宿泊施設まで。もっと欲しいなら、クラークキーまで歩いてください。",
      "zh": "乘坐市中心线前往您的住所。如果您想停留更长时间，可以步行前往克拉码头。"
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
    "emoji": "🍞",
    "dish": {
     "ko": "카야 토스트",
     "en": "Kaya toast",
     "ja": "カヤトースト",
     "zh": "咖椰吐司"
    },
    "note": {
     "ko": "S$5~8. 커피 한 잔과 함께.",
     "en": "S$5–8 with a coffee.",
     "ja": "S$5～8。一杯のコーヒーと。",
     "zh": "5~8新元。配上一杯咖啡。"
    }
   },
   {
    "slot": {
     "ko": "점심",
     "en": "Lunch",
     "ja": "ランチ",
     "zh": "午餐"
    },
    "emoji": "🍗",
    "dish": {
     "ko": "치킨라이스",
     "en": "Chicken rice",
     "ja": "チキンライス",
     "zh": "鸡饭"
    },
    "note": {
     "ko": "푸드코트 한 그릇 S$6~10.",
     "en": "S$6–10 a bowl in a food court.",
     "ja": "フードコートしたボウルS$6～10。",
     "zh": "一碗食物花费 6-10 新元。"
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
     "ja": "アイスカンコン",
     "zh": "冰空空心"
    },
    "note": {
     "ko": "오후 더위에 S$3~5.",
     "en": "S$3–5 against the afternoon heat.",
     "ja": "午後の暑さでS$3～5。",
     "zh": "下午炎热时3-5新元。"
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
     "ko": "칠리 크랩 · 사테",
     "en": "Chilli crab & satay",
     "ja": "チリカニ・サテ",
     "zh": "辣椒蟹·沙爹"
    },
    "note": {
     "ko": "강변에서 여럿이 나눠 먹기.",
     "en": "Shared at a riverside table.",
     "ja": "川辺でたくさん分けて食べる。",
     "zh": "和别人一起在河边吃饭。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "복장",
     "en": "What to wear",
     "ja": "服装",
     "zh": "服装"
    },
    "v": {
     "ko": "반팔·반바지에 모자. 사원에 들를 계획이면 얇은 스카프.",
     "en": "Shorts and a hat; a light scarf if you add a temple.",
     "ja": "半袖・ショーツに帽子。寺院に立ち寄る予定なら薄いスカーフ。",
     "zh": "短袖、短裤和帽子。如果您打算参观寺庙，请带一条薄围巾。"
    }
   },
   {
    "k": {
     "ko": "비",
     "en": "Rain",
     "ja": "雨",
     "zh": "雨"
    },
    "v": {
     "ko": "오후 소나기가 잦습니다. 우산보다 얇은 우비가 편합니다.",
     "en": "Afternoon showers are common; a thin rain jacket beats an umbrella.",
     "ja": "午後のシャワーが頻繁に発生します。傘より薄いレインコートが楽です。",
     "zh": "下午经常有阵雨。薄薄的雨衣比雨伞更舒服。"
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
     "ko": "1인 S$100~150 (두 돔·스카이파크·식사 포함).",
     "en": "S$100–150 a head including both domes, SkyPark and meals.",
     "ja": "1人S$100～150（両ドーム・スカイパーク・食事含む）。",
     "zh": "每人100~150新元（包括两个圆顶、空中公园和餐食）。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-first",
    "cap": {
     "ko": "머라이언과 마리나 베이",
     "en": "The Merlion and Marina Bay",
     "ja": "マーライオンとマリーナベイ",
     "zh": "鱼尾狮与滨海湾"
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
    "file": "marina-cover",
    "cap": {
     "ko": "저녁의 마리나 베이 샌즈",
     "en": "Marina Bay Sands in the evening",
     "ja": "夕暮れのマリーナベイ・サンズ",
     "zh": "傍晚的滨海湾金沙"
    }
   },
   {
    "file": "marina-p4",
    "cap": {
     "ko": "헬릭스 브리지",
     "en": "Helix Bridge",
     "ja": "ヘリックスブリッジ",
     "zh": "螺旋桥"
    }
   }
  ],
  "tip": {
   "ko": "스펙트라 20시, 가든 랩소디 20:45. 순서를 바꾸면 둘 다 놓칩니다. 자리는 15분 전에 잡으세요.",
   "en": "Spectra at 8, Garden Rhapsody at 8:45 — reverse them and you miss both. Claim a spot fifteen minutes early.",
   "ja": "スペクトラ20時、ガーデンラプソディ20:45。順番を入れ替えるとどちらも見逃します。席は15分前にキャッチしてください。",
   "zh": "光谱 20:00，花园狂想曲 20:45。如果你改变顺序，你就会错过两者。请提前15分钟预订座位。"
  }
 },
 {
  "id": "universal",
  "emoji": "🎡",
  "tint": "#D9543C",
  "name": {
   "ko": "센토사 액티비티",
   "en": "Sentosa adrenaline",
   "ja": "セントーサ・アクティビティ",
   "zh": "圣淘沙玩乐"
  },
  "sub": {
   "ko": "유니버설 · 루지 · 해변",
   "en": "Universal · luge · beach",
   "ja": "ユニバーサル・ルージュ・ビーチ",
   "zh": "环球影城·滑车·海滩"
  },
  "tag": {
   "ko": "놀이기구부터 해변 일몰까지",
   "en": "From the rides to the sunset on the sand",
   "ja": "アトラクションからビーチの夕日まで",
   "zh": "从过山车到海滩日落"
  },
  "intro": {
   "ko": "센토사에서 하루를 가장 알차게 쓰는 순서입니다. 아침 일찍 유니버설 스튜디오에 들어가 오후 2시까지 놀이기구를 몰아 타고, 수족관과 루지로 몸을 식힌 뒤 해변에서 해를 봅니다. 아이와 함께라면 수족관을 점심 뒤로 미루세요.",
   "en": "The fullest way to spend a Sentosa day: into Universal Studios early, rides until two, then the aquarium and the luge to cool down, and the beach for sunset. With children, push the aquarium after lunch.",
   "ja": "セントーサで一日を最も充実して使う順番です。朝早くユニバーサル・スタジオに入り、午後2時までアトラクションを続けて乗り、水族館とルージュで体を冷やしてからビーチで夕日を見ます。子ども連れなら水族館を昼食後に回してください。",
   "zh": "这是把圣淘沙一天用到最满的顺序。一早进环球影城，下午两点前把热门项目玩完，再到海洋馆和斜坡滑车降降温，最后在海边看日落。带孩子的话，把海洋馆挪到午饭后。"
  },
  "transport": {
   "ko": "모노레일 + 도보",
   "en": "Monorail + walking",
   "ja": "モノレール+徒歩",
   "zh": "单轨电车+步行"
  },
  "duration": {
   "ko": "약 12시간",
   "en": "About 12 hours",
   "ja": "約12時間",
   "zh": "约12小时"
  },
  "hub": {
   "ko": "비보시티 3층 · 센토사 익스프레스",
   "en": "VivoCity L3 · Sentosa Express",
   "ja": "ビボシティ3階・セントーサ・エクスプレス",
   "zh": "怡丰城3楼·圣淘沙捷运",
   "q": "VivoCity Singapore",
   "note": {
    "ko": "하버프런트역에서 비보시티로 바로 이어집니다. 3층 Lobby L에서 모노레일, 1인 S$4. 09시 전에 도착하면 개장 줄을 앞에서 설 수 있습니다.",
    "en": "HarbourFront MRT leads straight into VivoCity. The monorail leaves from Lobby L on Level 3, S$4 a person; arrive before nine to be near the front of the opening queue.",
    "ja": "ハーバーフロント駅からビボシティへ直結。 3階ロビーLでモノレール、1人S$4。 09時前に到着したら、改装列を前から立てることができます。",
    "zh": "它从 Harbourfront 车站直接通往怡丰城。从 3 楼 L 大厅出发的单轨列车，每人 4 新元。如果您在 09:00 之前到达，您可以排在开门队列的前面。"
   }
  },
  "seasons": [
   {
    "ko": "놀이공원",
    "en": "Theme park",
    "ja": "遊園地",
    "zh": "游乐园"
   },
   {
    "ko": "가족",
    "en": "Family",
    "ja": "家族",
    "zh": "家庭"
   },
   {
    "ko": "해변",
    "en": "Beach",
    "ja": "ビーチ",
    "zh": "海滩"
   }
  ],
  "places": [
   {
    "region": "south",
    "hot": true,
    "name": {
     "ko": "유니버설 스튜디오 싱가포르",
     "en": "Universal Studios Singapore",
     "ja": "ユニバーサル・スタジオ・シンガポール",
     "zh": "新加坡环球影城"
    },
    "q": "Universal Studios Singapore",
    "note": {
     "ko": "10시 개장. 성인 S$76~89, 어린이 S$69.",
     "en": "Opens at 10. S$76–89 adult, S$69 child.",
     "ja": "10時オープン。大人S$76～89、子供S$69。",
     "zh": "10点开门。成人 76-89 新元，儿童 69 新元。"
    }
   },
   {
    "region": "south",
    "hot": true,
    "name": {
     "ko": "싱가포르 오셔나리움",
     "en": "Singapore Oceanarium",
     "ja": "シンガポール・オセアナリウム",
     "zh": "新加坡海洋馆"
    },
    "q": "Singapore Oceanarium Sentosa",
    "note": {
     "ko": "성인 S$55. 3~4시간.",
     "en": "S$55 adult; three to four hours.",
     "ja": "大人S$55。 3～4時間。",
     "zh": "成人 55 新元。 3至4小时。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "스카이라인 루지",
     "en": "Skyline Luge",
     "ja": "スカイライン・ルージュ",
     "zh": "天际线斜坡滑车"
    },
    "q": "Skyline Luge Sentosa",
    "note": {
     "ko": "리프트로 올라가 루지로 내려오기. 2회권 추천.",
     "en": "Chairlift up, luge down; two rides is right.",
     "ja": "リフトに上がり、ルージュに降りてください。 2回券おすすめ。",
     "zh": "乘电梯上去，乘雪橇下来。推荐二次票。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "실로소 해변",
     "en": "Siloso Beach",
     "ja": "シロソビーチ",
     "zh": "西乐索海滩"
    },
    "q": "Siloso Beach Sentosa",
    "note": {
     "ko": "해 질 무렵 산책. 발 담그기 좋습니다.",
     "en": "Walk it at sunset, feet in the water.",
     "ja": "夕暮れ時の散歩。足を浸すのに最適です。",
     "zh": "夕阳下散步。非常适合泡脚。"
    }
   },
   {
    "region": "south",
    "name": {
     "ko": "윙스 오브 타임",
     "en": "Wings of Time",
     "ja": "ウィングス・オブ・タイム",
     "zh": "时光之翼"
    },
    "q": "Wings of Time Sentosa",
    "note": {
     "ko": "19:40·20:40 야외 쇼. 지정석.",
     "en": "Outdoor show at 7:40 and 8:40, assigned seats.",
     "ja": "19:40・20:40 屋外ショー。指定席。",
     "zh": "19:40·20:40 户外表演。预留座位。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "개장과 함께 들어가 해변에서 마무리",
    "en": "In at opening, out on the beach",
    "ja": "開園と同時に入り、ビーチで締める",
    "zh": "开园就进，海滩收尾"
   },
   "meta": {
    "ko": "6곳 · 약 12시간 · 모노레일 2회",
    "en": "6 stops · about 12 hours · 2 monorail rides",
    "ja": "6か所・約12時間・モノレール2回",
    "zh": "6个地点，约12小时，单轨2次"
   },
   "steps": [
    {
     "phase": "start",
     "time": "08:50",
     "name": {
      "ko": "비보시티 → 센토사",
      "en": "VivoCity → Sentosa",
      "ja": "ビボシティ→セントーサ",
      "zh": "怡丰城→圣淘沙"
     },
     "q": "VivoCity Singapore",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "3층 Lobby L에서 모노레일. 개장 10분 전에 유니버설 게이트에 서려면 09시 전 출발이 좋습니다.",
      "en": "Monorail from Lobby L, Level 3 — leave before nine to be at the Universal gate ten minutes before opening.",
      "ja": "3階ロビーLからモノレール。開場10分前にユニバーサルゲートに立つには09時前の出発がおすすめです。",
      "zh": "从 3 楼 L 大厅乘坐单轨列车。 09:00前出发建议在环球门开放前10分钟到达。"
     }
    },
    {
     "phase": "morning",
     "time": "09:10",
     "name": {
      "ko": "유니버설 스튜디오",
      "en": "Universal Studios",
      "ja": "ユニバーサル・スタジオ",
      "zh": "环球影城"
     },
     "q": "Universal Studios Singapore",
     "move": {
      "ko": "모노레일 1정거장",
      "en": "1 monorail stop",
      "ja": "モノレール1駅",
      "zh": "单轨电车 1 站"
     },
     "desc": {
      "ko": "10시 개장과 함께 입장. 트랜스포머·미이라·쥬라기 공원 순서로. 점심 전에 큰 것들을 끝냅니다.",
      "en": "In at ten. Transformers, the Mummy, Jurassic World in that order — clear the big ones before lunch.",
      "ja": "10時開場と一緒に入場。トランスフォーマー・ミイラ・ジュラ紀公園順に。ランチの前に大きなものを終了します。",
      "zh": "10点开门时入场。依次是《变形金刚》、《木乃伊》、《侏罗纪公园》。午餐前完成重要的事情。"
     }
    },
    {
     "phase": "lunch",
     "time": "13:00",
     "name": {
      "ko": "RWS 푸드스트리트",
      "en": "RWS Food Street",
      "ja": "RWSフードストリート",
      "zh": "名胜世界美食街"
     },
     "q": "Malaysian Food Street Resorts World Sentosa",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "국수·논야·사테. 1인 S$10~15. 30분만 피크를 비켜도 자리가 납니다.",
      "en": "Noodles, nasi lemak, satay, S$10–15 — shift half an hour and there is a table.",
      "ja": "麺・田野・サテ。 1人S$10～15。 30分だけピークを空けても席があります。",
      "zh": "面条、娘惹、沙爹。每人10~15新元。即使离开山顶30分钟也能获得位置。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:15",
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
      "ko": "실내에서 두 시간 반. 냉방이 강해 오후 더위를 피하기 좋습니다. 성인 S$55.",
      "en": "Two and a half hours indoors, strong air-conditioning — the answer to the afternoon heat. S$55 adult.",
      "ja": "屋内で2時間半。冷房が強く、午後の暑さを避けてください。大人S$55。",
      "zh": "室内两个半小时。凉爽感很强，非常适合躲避午后的炎热。成人 55 新元。"
     }
    },
    {
     "phase": "afternoon",
     "time": "16:30",
     "name": {
      "ko": "스카이라인 루지",
      "en": "Skyline Luge",
      "ja": "スカイライン・ルージュ",
      "zh": "天际线斜坡滑车"
     },
     "q": "Skyline Luge Sentosa",
     "move": {
      "ko": "모노레일 임비아",
      "en": "Monorail to Imbiah",
      "ja": "モノレールインビア",
      "zh": "单轨铁路因比亚"
     },
     "desc": {
      "ko": "리프트로 올라가 루지로 내려옵니다. 2회면 충분하고, 마지막은 해 질 무렵이 재미있습니다.",
      "en": "Lift up, luge down. Two runs is enough; the last one as the light goes is the fun one.",
      "ja": "リフトに上がり、ルージュまで降ります。 2回で十分で、最後は日没頃が面白いです。",
      "zh": "乘电梯上去，乘雪橇下来。两节就够了，最后一节日落时分很有趣。"
     }
    },
    {
     "phase": "evening",
     "time": "17:45",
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
      "zh": "海滩班车 5 分钟"
     },
     "desc": {
      "ko": "모래 위에서 해를 보고 저녁. 해변 식당이나 편의점 김밥으로 가볍게.",
      "en": "Sunset on the sand, then a light dinner at a beach place.",
      "ja": "砂の上で太陽を見て夕方。ビーチダイニングやコンビニのキンバップで軽く。",
      "zh": "傍晚时分，看着太阳落在沙滩上。用海滩餐厅或便利店的紫菜包饭来提神醒脑。"
     }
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
      "ko": "19:40 쇼. 20분. 좌석이 지정되어 있어 일찍 가서 줄 설 필요는 없습니다.",
      "en": "The 7:40 show, twenty minutes. Seats are assigned, so no need to queue early.",
      "ja": "19:40 ショー。 20分。座席が指定されており、早く行って並ぶ必要はありません。",
      "zh": "19点40分演出。 20分钟。座位是指定的，因此您不必早去排队等候。"
     }
    },
    {
     "phase": "return",
     "time": "20:30",
     "name": {
      "ko": "비보시티",
      "en": "VivoCity",
      "ja": "ビボシティ",
      "zh": "怡丰城"
     },
     "q": "HarbourFront MRT Station Singapore",
     "move": {
      "ko": "모노레일",
      "en": "Monorail",
      "ja": "モノレール",
      "zh": "单轨铁路"
     },
     "desc": {
      "ko": "비치역에서 모노레일로 돌아와 하버프런트역. 막차 24시.",
      "en": "Beach Station back by monorail to HarbourFront; the last train is at midnight.",
      "ja": "ビーチ駅からモノレールに戻り、ハーバーフロント駅。終電24時。",
      "zh": "从海滩站 (Beach Station) 乘坐单轨列车返回港湾站 (Harbourfront Station)。末班车24点。"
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
     "ko": "카야 토스트",
     "en": "Kaya toast",
     "ja": "カヤトースト",
     "zh": "咖椰吐司"
    },
    "note": {
     "ko": "비보시티에서 S$5~8.",
     "en": "At VivoCity, S$5–8.",
     "ja": "ビボシティでS$5～8。",
     "zh": "怡丰城 5-8 新元。"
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
     "ko": "락사 · 논야",
     "en": "Laksa & nasi lemak",
     "ja": "ラクサ・論野",
     "zh": "叻沙·娘惹"
    },
    "note": {
     "ko": "RWS 푸드스트리트 S$10~15.",
     "en": "RWS food street, S$10–15.",
     "ja": "RWS フードストリート S$10～15。",
     "zh": "圣淘沙名胜世界美食街 10~15 新元。"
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
     "ko": "해변에서 S$5.",
     "en": "S$5 on the beach.",
     "ja": "ビーチでS$5。",
     "zh": "海滩 5 新元。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🍔",
    "dish": {
     "ko": "비치 버거",
     "en": "Beach burgers",
     "ja": "ビーチバーガー",
     "zh": "海滩汉堡"
    },
    "note": {
     "ko": "실로소 해변가에서.",
     "en": "Along Siloso Beach.",
     "ja": "シロッソのビーチで。",
     "zh": "在西罗索海滩。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "복장",
     "en": "What to wear",
     "ja": "服装",
     "zh": "服装"
    },
    "v": {
     "ko": "수영복 위에 입을 가벼운 옷과 슬리퍼. 락커를 쓰면 짐이 줄어듭니다.",
     "en": "Light clothes over swimwear and sandals; a locker lightens the day.",
     "ja": "水着の上に着る軽い服とスリッパ。ロッカーを使うと荷物が減ります。",
     "zh": "穿在泳衣外面的轻便衣服和拖鞋。使用储物柜可以减少您的行李。"
    }
   },
   {
    "k": {
     "ko": "비",
     "en": "Rain",
     "ja": "雨",
     "zh": "雨"
    },
    "v": {
     "ko": "놀이기구는 대부분 비에 멈춥니다. 수족관을 오후로 미루면 안전합니다.",
     "en": "Most rides stop in heavy rain — keeping the aquarium for the afternoon is the safe order.",
     "ja": "乗り物はほとんど雨で止まります。水族館を午後に延ばすと安全です。",
     "zh": "大多数游乐设施因下雨而停止。推迟到下午去水族馆是安全的。"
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
     "ko": "1인 S$150~200 (USS·수족관·루지 포함).",
     "en": "S$150–200 a head including Universal, the aquarium and the luge.",
     "ja": "1人S$150～200（USS・水族館・ルージュ含む）。",
     "zh": "每人150~200新元（包括USS、水族馆、雪橇）。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-universal",
    "cap": {
     "ko": "유니버설 스튜디오",
     "en": "Universal Studios",
     "ja": "ユニバーサル・スタジオ",
     "zh": "环球影城"
    }
   },
   {
    "file": "sentosa-cover",
    "cap": {
     "ko": "케이블카에서 본 섬",
     "en": "The island from the cable car",
     "ja": "ケーブルカーから見た島",
     "zh": "缆车上看岛屿"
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
    "file": "sentosa-p4",
    "cap": {
     "ko": "윙스 오브 타임",
     "en": "Wings of Time",
     "ja": "ウィングス・オブ・タイム",
     "zh": "时光之翼"
    }
   }
  ],
  "tip": {
   "ko": "유니버설 입장권은 날짜 지정입니다. 비 오는 날로 바꿀 수 없으니 일기예보를 보고 사세요. 익스프레스 패스는 주말에만 값어치가 있습니다.",
   "en": "Universal tickets are dated and non-refundable — check the forecast before you buy. Express Pass earns its price mostly at weekends.",
   "ja": "ユニバーサル入場券は日付指定です。雨の日に変えられないので、天気予報を見て買ってください。 Expressパスは週末にのみ値段があります。",
   "zh": "通用门票适用于特定日期。不能改成下雨天，所以要查看天气预报。快速通行证只在周末才值得。"
  }
 },
 {
  "id": "food",
  "emoji": "🍜",
  "tint": "#C9622E",
  "name": {
   "ko": "호커 미식",
   "en": "Hawker food day",
   "ja": "ホーカー美食",
   "zh": "熟食中心美食"
  },
  "sub": {
   "ko": "맥스웰 · 테카 · 올드 에어포트",
   "en": "Maxwell · Tekka · Old Airport Road",
   "ja": "マクスウェル・テッカ・オールドエアポート",
   "zh": "麦士威·竹脚·旧机场路"
  },
  "tag": {
   "ko": "싱가포르 사람들이 매일 먹는 것",
   "en": "What Singapore actually eats every day",
   "ja": "シンガポールの人が毎日食べているもの",
   "zh": "新加坡人每天真正在吃的"
  },
  "intro": {
   "ko": "싱가포르의 진짜 식당은 호커센터입니다. 맥스웰의 치킨라이스, 테카의 인도식, 올드 에어포트 로드의 로컬 백반까지 — 하루에 네 끼를 조금씩 나눠 먹는 코스입니다. 관광지보다 값이 싸고, 대신 줄과 자리 싸움이 있습니다.",
   "en": "Singapore's real restaurant is the hawker centre. Chicken rice at Maxwell, Indian food at Tekka, local rice plates at Old Airport Road — four small meals across one day. Cheaper than the tourist places, with queues and table-hunting instead.",
   "ja": "シンガポールの本物のレストランはホッカーセンターです。マクスウェルのチキンライス、テッカのインド式、オールドエアポートロードの地元の白斑まで - 一日に四食を少しずつ分けて食べるコースです。観光地よりも安く、代わりに行と席の戦いがあります。",
   "zh": "新加坡真正的餐厅是小贩中心。麦克斯韦的鸡饭、竹脚的印度菜、旧机场路的当地白米饭——这是一天吃四顿小餐的套餐。比旅游景点便宜，但要排队、抢座位。"
  },
  "transport": {
   "ko": "MRT + 도보",
   "en": "MRT + walking",
   "ja": "MRT+徒歩",
   "zh": "地铁+步行"
  },
  "duration": {
   "ko": "약 10시간",
   "en": "About 10 hours",
   "ja": "約10時間",
   "zh": "约10小时"
  },
  "hub": {
   "ko": "맥스웰역 (TE18)",
   "en": "Maxwell MRT (TE18)",
   "ja": "マクスウェル駅（TE18）",
   "zh": "麦士威站（TE18）",
   "q": "Maxwell MRT Station Singapore",
   "note": {
    "ko": "톰슨-이스트코스트선. A출구로 나오면 맥스웰 푸드센터가 바로 앞입니다. 아침 8시 반이면 대부분의 가게가 문을 엽니다.",
    "en": "Thomson–East Coast Line; exit A faces Maxwell Food Centre. By half past eight most stalls are open.",
    "ja": "トンプソン - 東海岸線。 A出口から出るとマックスウェルフードセンターがすぐ前です。朝8時半の場合、ほとんどのお店がドアを開けます。",
    "zh": "汤普森-东海岸线。从A出口出来，麦士威熟食中心就在你的面前。大多数商店早上 8:30 开门。"
   }
  },
  "seasons": [
   {
    "ko": "미식",
    "en": "Food",
    "ja": "グルメ",
    "zh": "美食家"
   },
   {
    "ko": "저예산",
    "en": "Low budget",
    "ja": "低予算",
    "zh": "低预算"
   },
   {
    "ko": "현지인",
    "en": "Local",
    "ja": "現地人",
    "zh": "本地的"
   }
  ],
  "places": [
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "맥스웰 푸드센터",
     "en": "Maxwell Food Centre",
     "ja": "マクスウェル・フードセンター",
     "zh": "麦士威熟食中心"
    },
    "q": "Maxwell Food Centre Singapore",
    "note": {
     "ko": "티엔티엔 치킨라이스, 죽, 생강차.",
     "en": "Tian Tian chicken rice, congee, ginger tea.",
     "ja": "ティエンティエンのチキンライス、粥、ジンジャーティー。",
     "zh": "天天鸡饭、粥、姜茶。"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "차이나타운 컴플렉스",
     "en": "Chinatown Complex",
     "ja": "チャイナタウン・コンプレックス",
     "zh": "牛车水大厦"
    },
    "q": "Chinatown Complex Market Singapore",
    "note": {
     "ko": "2층 푸드센터. claypot rice와 국수.",
     "en": "The upstairs food centre — claypot rice and noodles.",
     "ja": "2階のフードセンター。土鍋ご飯と麺。",
     "zh": "二楼熟食中心。砂锅饭和面食。"
    }
   },
   {
    "region": "heritage",
    "hot": true,
    "name": {
     "ko": "테카 센터",
     "en": "Tekka Centre",
     "ja": "テッカ・センター",
     "zh": "竹脚中心"
    },
    "q": "Tekka Centre Singapore",
    "note": {
     "ko": "도사·비리아니·테 타릭.",
     "en": "Dosa, biryani, teh tarik.",
     "ja": "ドーサ・ビリヤニ・テ・タリク。",
     "zh": "多萨、印度香饭、拉茶。"
    }
   },
   {
    "region": "bay",
    "name": {
     "ko": "라우 파 삿",
     "en": "Lau Pa Sat",
     "ja": "ラウ・パ・サット",
     "zh": "老巴刹"
    },
    "q": "Lau Pa Sat Singapore",
    "note": {
     "ko": "저녁 7시부터 사테 거리가 열립니다.",
     "en": "The satay street opens at seven in the evening.",
     "ja": "夕方7時からサテ通りが開きます。",
     "zh": "沙爹街晚上 7 点开门。"
    }
   },
   {
    "region": "east",
    "name": {
     "ko": "올드 에어포트 로드",
     "en": "Old Airport Road",
     "ja": "オールド・エアポート・ロード",
     "zh": "旧机场路"
    },
    "q": "Old Airport Road Food Centre",
    "note": {
     "ko": "로컬 백반과 로락. 줄이 길지만 빠릅니다.",
     "en": "Local rice plates and rojak; long queues that move fast.",
     "ja": "ローカルの経済飯とロジャ。列は長いですが進みは速いです。",
     "zh": "本地经济饭和罗惹。队伍虽长但很快。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "아침부터 저녁까지 네 끼",
    "en": "Four meals, morning to night",
    "ja": "朝から夜まで四食",
    "zh": "从早到晚四顿"
   },
   "meta": {
    "ko": "6곳 · 약 10시간 · MRT 4회",
    "en": "6 stops · about 10 hours · 4 MRT rides",
    "ja": "6か所・約10時間・MRT4回",
    "zh": "6个地点，约10小时，地铁4次"
   },
   "steps": [
    {
     "phase": "start",
     "time": "08:30",
     "name": {
      "ko": "맥스웰 푸드센터",
      "en": "Maxwell Food Centre",
      "ja": "マクスウェル・フードセンター",
      "zh": "麦士威熟食中心"
     },
     "q": "Maxwell Food Centre Singapore",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "아침부터 치킨라이스를 먹는 사람이 많습니다. 티엔티엔은 10시에 열고 월요일 휴무. 대신 다른 죽집과 생강차로 시작해도 좋습니다.",
      "en": "Plenty of people eat chicken rice for breakfast. Tian Tian opens at ten and closes Mondays; start with congee and ginger tea instead.",
      "ja": "朝からチキンライスを食べる人が多いです。ティエンティエンは10時にオープンし、月曜日は休業。代わりに、別の竹屋や生姜茶から始めてもいいです。",
      "zh": "许多人早上吃鸡饭。 Tientien 上午 10 点开门，每周一休息。相反，你可以从其他粥和姜茶开始。"
     }
    },
    {
     "phase": "morning",
     "time": "10:00",
     "name": {
      "ko": "차이나타운 컴플렉스",
      "en": "Chinatown Complex",
      "ja": "チャイナタウン・コンプレックス",
      "zh": "牛车水大厦"
     },
     "q": "Chinatown Complex Market Singapore",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "2층 푸드센터에서 claypot rice 한 그릇. 1층 시장에서 건어물과 향신료를 구경합니다.",
      "en": "A claypot rice at the upstairs food centre, then the wet market below for dried goods and spices.",
      "ja": "2階フードセンターでclaypot riceのボウル。 1階市場で干物とスパイスを見学します。",
      "zh": "二楼熟食中心的一碗煲仔饭。一楼的市场可以选购干鱼和香料。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:00",
     "name": {
      "ko": "라우 파 삿",
      "en": "Lau Pa Sat",
      "ja": "ラウ・パ・サット",
      "zh": "老巴刹"
     },
     "q": "Lau Pa Sat Singapore",
     "move": {
      "ko": "MRT 1정거장 + 도보 5분",
      "en": "1 MRT stop + 5 min walk",
      "ja": "MRT 1駅+徒歩5分",
      "zh": "1个地铁站+步行5分钟"
     },
     "desc": {
      "ko": "철제 구조의 오래된 시장 건물. 점심에는 주변 직장인들로 가득합니다. 사테는 저녁에 더 좋습니다.",
      "en": "The old iron market hall, packed with office workers at lunch. Satay is better here after dark.",
      "ja": "鉄の構造の古い市場の建物。ランチには周辺の会社員がいっぱいです。サテは夕方に良いです。",
      "zh": "一座钢结构的旧市场建筑。午餐时间，这里挤满了上班族。晚餐最好吃沙爹。"
     }
    },
    {
     "phase": "afternoon",
     "time": "14:00",
     "name": {
      "ko": "테카 센터",
      "en": "Tekka Centre",
      "ja": "テッカ・センター",
      "zh": "竹脚中心"
     },
     "q": "Tekka Centre Singapore",
     "move": {
      "ko": "MRT 2정거장",
      "en": "2 MRT stops",
      "ja": "MRT 2駅",
      "zh": "地铁 2 站"
     },
     "desc": {
      "ko": "오후 간식으로 도사와 테 타릭. 사리 가게와 화환 가게를 구경합니다. S$5 안쪽.",
      "en": "Dosa and teh tarik for the afternoon, then the sari and garland stalls. Under S$5.",
      "ja": "午後のおやつとして土佐とテタリック。サリーショップと花輪店を見学します。 S$5の中。",
      "zh": "下午茶的薄饼和拉茶。参观纱丽店和花环店。 5新元以内。"
     }
    },
    {
     "phase": "afternoon",
     "time": "16:00",
     "name": {
      "ko": "캄퐁 글램 산책",
      "en": "Walk Kampong Glam",
      "ja": "カンポン・グラム散歩",
      "zh": "甘榜格南散步"
     },
     "q": "Arab Street Singapore",
     "move": {
      "ko": "MRT 2정거장",
      "en": "2 MRT stops",
      "ja": "MRT 2駅",
      "zh": "地铁 2 站"
     },
     "desc": {
      "ko": "술탄 모스크와 하지 레인. 다음 끼까지 걸어서 소화합니다.",
      "en": "Sultan Mosque and Haji Lane — walk off lunch before the next meal.",
      "ja": "スルタンモスクと下車レーン。次のキットまで歩いて消化します。",
      "zh": "苏丹清真寺和哈芝巷。我通过步行直到下一顿饭来消化它。"
     }
    },
    {
     "phase": "evening",
     "time": "18:00",
     "name": {
      "ko": "올드 에어포트 로드",
      "en": "Old Airport Road",
      "ja": "オールド・エアポート・ロード",
      "zh": "旧机场路"
     },
     "q": "Old Airport Road Food Centre",
     "move": {
      "ko": "MRT + 버스 25분",
      "en": "MRT + bus 25 min",
      "ja": "MRT +バス25分",
      "zh": "地铁 + 巴士 25 分钟"
     },
     "desc": {
      "ko": "싱가포르에서 가장 큰 푸드센터 중 하나. 로락과 백반, 국수. 저녁 7시 전에 가면 줄이 짧습니다.",
      "en": "One of the biggest food centres on the island — rojak, rice plates, noodles. Before seven the queues are shorter.",
      "ja": "シンガポール最大のフードセンターの一つ。ロラックと白斑、麺。夕方の7時前に行くと行が短くなります。",
      "zh": "新加坡最大的熟食中心之一。 Lorak、白米饭和面条。如果你晚上7点前去的话，队伍会更短。"
     }
    },
    {
     "phase": "return",
     "time": "20:00",
     "name": {
      "ko": "다운타운으로",
      "en": "Back downtown",
      "ja": "ダウンタウンへ",
      "zh": "回市区"
     },
     "q": "Dakota MRT Station Singapore",
     "move": {
      "ko": "MRT",
      "en": "MRT",
      "ja": "MRT",
      "zh": "捷运"
     },
     "desc": {
      "ko": "다코타역(CC8)에서 서클선으로. 배가 부르면 걸어서 소화하세요.",
      "en": "Dakota MRT (CC8) on the Circle Line — walk a little if you are full.",
      "ja": "ダコタ駅（CC8）からサークル線へ。船が呼んだら歩いて消化してください。",
      "zh": "从达科他站 (CC8) 乘坐环线。吃饱了就步行消化。"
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
    "emoji": "🍚",
    "dish": {
     "ko": "치킨라이스 · 죽",
     "en": "Chicken rice & congee",
     "ja": "チキンライス・お粥",
     "zh": "鸡饭·粥"
    },
    "note": {
     "ko": "S$5~8.",
     "en": "S$5–8.",
     "ja": "S$5～8。",
     "zh": "5~8新元。"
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
     "ko": "클레이팟 라이스",
     "en": "Claypot rice",
     "ja": "クレイポットライス",
     "zh": "煲仔饭"
    },
    "note": {
     "ko": "S$6~10.",
     "en": "S$6–10.",
     "ja": "S$6～10。",
     "zh": "6~10新元。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🫓",
    "dish": {
     "ko": "도사 · 테 타릭",
     "en": "Dosa & teh tarik",
     "ja": "土佐・テタリック",
     "zh": "道教·Te Tarik"
    },
    "note": {
     "ko": "S$5 안쪽.",
     "en": "Under S$5.",
     "ja": "S$5の中。",
     "zh": "5新元以内。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🥗",
    "dish": {
     "ko": "로락 · 국수",
     "en": "Rojak & noodles",
     "ja": "ロラック・麺",
     "zh": "洛拉克·面条"
    },
    "note": {
     "ko": "S$6~12.",
     "en": "S$6–12.",
     "ja": "S$6～12。",
     "zh": "6~12新元。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "현금",
     "en": "Cash",
     "ja": "現金",
     "zh": "现金"
    },
    "v": {
     "ko": "카드도 되지만 작은 가게는 현금이 확실합니다. S$50이면 하루 충분.",
     "en": "Cards mostly work, but small stalls prefer cash; S$50 covers the day.",
     "ja": "カードにもなりますが、小さなお店は現金が確実です。 S$50なら一日で十分。",
     "zh": "可以刷卡，但小商店肯定接受现金。 50新元足够一天。"
    }
   },
   {
    "k": {
     "ko": "시간",
     "en": "Timing",
     "ja": "時間",
     "zh": "时间"
    },
    "v": {
     "ko": "11:30~13:00은 피하세요. 30분만 비켜도 줄이 절반입니다.",
     "en": "Avoid 11:30–1; half an hour either side halves the queue.",
     "ja": "11:30～13:00は避けてください。 30分だけ飛んでも行は半分です。",
     "zh": "避开11:30~13:00。如果只停留 30 分钟，队伍的长度就会减少一半。"
    }
   },
   {
    "k": {
     "ko": "예절",
     "en": "Etiquette",
     "ja": "礼儀",
     "zh": "礼仪"
    },
    "v": {
     "ko": "트레이를 반납하고, 자리는 티슈 대신 눈으로 잡습니다. 사진은 상인에게 먼저.",
     "en": "Return your tray, claim seats with a look rather than tissue, and ask before photographing stalls.",
     "ja": "トレイを返却し、席はティッシュの代わりに目でキャッチします。写真は商人に先に。",
     "zh": "归还托盘后，用眼睛而不是纸巾扶住座椅。照片首先发送给商家。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-food",
    "cap": {
     "ko": "호커센터 안",
     "en": "Inside a hawker centre",
     "ja": "ホーカーセンターの中",
     "zh": "熟食中心内部"
    }
   },
   {
    "file": "chinatown-p1",
    "cap": {
     "ko": "차이나타운 상점가",
     "en": "Chinatown lanes",
     "ja": "チャイナタウンの路地",
     "zh": "牛车水巷子"
    }
   },
   {
    "file": "kampong-p3",
    "cap": {
     "ko": "테카 센터 시장",
     "en": "Tekka Centre market",
     "ja": "テッカ・センターの市場",
     "zh": "竹脚中心市场"
    }
   },
   {
    "file": "chinatown-p2",
    "cap": {
     "ko": "저녁의 클라크 키",
     "en": "Clarke Quay in the evening",
     "ja": "夕方のクラーク・キー",
     "zh": "傍晚的克拉码头"
    }
   }
  ],
  "tip": {
   "ko": "월요일에 문을 닫는 유명 가게가 많습니다. 티엔티엔도 월요일 휴무이니, 월요일이면 다른 가게로 대체하세요.",
   "en": "Many famous stalls close on Mondays — Tian Tian included. Have a backup if your day is a Monday.",
   "ja": "月曜日に休業する有名店がたくさんあります。ティエンティエンも月曜日は休業ですので、月曜日の場合は別のお店に置き換えてください。",
   "zh": "许多受欢迎的商店周一都关门。 TNT N 周一也关门，所以周一去另一家商店。"
  }
 },
 {
  "id": "rainy",
  "emoji": "🌧️",
  "tint": "#4E7FA8",
  "name": {
   "ko": "비 오는 날",
   "en": "Rainy-day indoors",
   "ja": "雨の日の屋内",
   "zh": "雨天室内"
  },
  "sub": {
   "ko": "수족관 · 아트사이언스 · 주얼",
   "en": "Aquarium · ArtScience · Jewel",
   "ja": "水族館・アートサイエンス・ジュエル",
   "zh": "海洋馆·艺术科学·星耀"
  },
  "tag": {
   "ko": "우산 없이 하루를 보내는 법",
   "en": "A whole day without an umbrella",
   "ja": "傘なしで一日を過ごす方法",
   "zh": "不带伞过一天的方法"
  },
  "intro": {
   "ko": "싱가포르의 비는 오후에 몰아서 짧게 내립니다. 이 코스는 이동을 MRT와 실내 통로로만 잇고, 비가 와도 멈추지 않는 곳만 골랐습니다. 아이와 함께라면 더 편한 순서입니다.",
   "en": "Singapore's rain comes in short afternoon bursts. This course links everything by MRT and covered walkways, and only stops at places that do not care about the weather. Easier still with children.",
   "ja": "シンガポールの雨は午後に運転し、短く降ります。このコースは移動をMRTと屋内通路にのみつなぎ、雨が降っても止まらないところだけ選びました。子どもといえばもっと楽な順番です。",
   "zh": "新加坡下午的雨时间短且大。该路线仅将移动连接至捷运和室内通道，并且只选择即使下雨也不会停止的地方。如果您带着孩子，这是一个更简单的过程。"
  },
  "transport": {
   "ko": "MRT + 실내 통로",
   "en": "MRT + covered walkways",
   "ja": "MRT+屋内通路",
   "zh": "捷运+室内通道"
  },
  "duration": {
   "ko": "약 9시간",
   "en": "About 9 hours",
   "ja": "約9時間",
   "zh": "约9小时"
  },
  "hub": {
   "ko": "베이프런트역 (CE1·DT16)",
   "en": "Bayfront MRT (CE1·DT16)",
   "ja": "ベイフロント駅（CE1・DT16）",
   "zh": "海湾舫站（CE1·DT16）",
   "q": "Bayfront MRT Station Singapore",
   "note": {
    "ko": "B출구가 가든스, C·D출구가 샌즈 몰과 연결됩니다. 비가 오면 지하 통로로 거의 다 이어집니다.",
    "en": "Exit B connects to the Gardens, exits C and D to the Sands mall; in rain, the underground links cover most of it.",
    "ja": "B出口がガーデンズ、C・D出口がサンズモールと繋がります。雨が降ると、地下通路に近づきます。",
    "zh": "B 出口连接花园，C 和 D 出口连接金沙购物中心。下雨时，几乎完全通向地下通道。"
   }
  },
  "seasons": [
   {
    "ko": "우기",
    "en": "Wet season",
    "ja": "ウギ",
    "zh": "雨季"
   },
   {
    "ko": "가족",
    "en": "Family",
    "ja": "家族",
    "zh": "家庭"
   },
   {
    "ko": "실내",
    "en": "Indoors",
    "ja": "屋内",
    "zh": "室内"
   }
  ],
  "places": [
   {
    "region": "south",
    "hot": true,
    "name": {
     "ko": "싱가포르 오셔나리움",
     "en": "Singapore Oceanarium",
     "ja": "シンガポール・オセアナリウム",
     "zh": "新加坡海洋馆"
    },
    "q": "Singapore Oceanarium Sentosa",
    "note": {
     "ko": "실내 수족관, 3~4시간. 성인 S$55.",
     "en": "Indoor aquarium, three to four hours, S$55 adult.",
     "ja": "室内水族館、3～4時間。大人S$55。",
     "zh": "室内水族馆，3-4小时。成人 55 新元。"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "아트사이언스 뮤지엄",
     "en": "ArtScience Museum",
     "ja": "アートサイエンス・ミュージアム",
     "zh": "艺术科学博物馆"
    },
    "q": "ArtScience Museum Singapore",
    "note": {
     "ko": "teamLab 전시. 17시 입장 마감.",
     "en": "teamLab exhibitions; last entry around 5.",
     "ja": "teamLabの展示。 17時入場締め切り。",
     "zh": "团队实验室展览。入场截止时间为 17:00。"
    }
   },
   {
    "region": "east",
    "hot": true,
    "name": {
     "ko": "주얼 캐노피 파크",
     "en": "Jewel Canopy Park",
     "ja": "ジュエル・キャノピー・パーク",
     "zh": "星耀星空花园"
    },
    "q": "Jewel Canopy Park",
    "note": {
     "ko": "5층 실내 놀이 정원. 성인 S$8.",
     "en": "The Level 5 indoor play garden, S$8.",
     "ja": "5階屋内遊園地。大人S$8。",
     "zh": "5楼室内游乐园。成人 8 新元。"
    }
   },
   {
    "region": "bay",
    "name": {
     "ko": "마리나 베이 샌즈 몰",
     "en": "Marina Bay Sands mall",
     "ja": "マリーナベイ・サンズ・モール",
     "zh": "滨海湾金沙商场"
    },
    "q": "The Shoppes at Marina Bay Sands",
    "note": {
     "ko": "지하运河과 푸드코트. 비 피하기 좋습니다.",
     "en": "Underground canal and food court — a good rain shelter.",
     "ja": "地下运河とフードコート。避けないでください。",
     "zh": "地下河和美食广场。最好避免下雨。"
    }
   },
   {
    "region": "bay",
    "name": {
     "ko": "싱가포르 플라이어",
     "en": "Singapore Flyer",
     "ja": "シンガポール・フライヤー",
     "zh": "新加坡摩天观景轮"
    },
    "q": "Singapore Flyer",
    "note": {
     "ko": "캡슐 안은 비를 맞지 않습니다. 성인 S$46.",
     "en": "The capsule keeps you dry; S$46 adult.",
     "ja": "カプセルの中は雨に合わない。大人S$46。",
     "zh": "胶囊内不会下雨。成人 46 新元。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "비를 피해 만과 공항을 잇는 하루",
    "en": "Bay to airport, out of the rain",
    "ja": "雨を避けて湾と空港をつなぐ一日",
    "zh": "避开雨水，串起海湾与机场"
   },
   "meta": {
    "ko": "5곳 · 약 9시간 · MRT 3회",
    "en": "5 stops · about 9 hours · 3 MRT rides",
    "ja": "5か所・約9時間・MRT3回",
    "zh": "5个地点，约9小时，地铁3次"
   },
   "steps": [
    {
     "phase": "start",
     "time": "09:30",
     "name": {
      "ko": "아트사이언스 뮤지엄",
      "en": "ArtScience Museum",
      "ja": "アートサイエンス・ミュージアム",
      "zh": "艺术科学博物馆"
     },
     "q": "ArtScience Museum Singapore",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "베이프런트역 D출구에서 도보 5분. 비가 오는 날 아침은 여기서 시작하세요. teamLab 전시는 두 시간이면 충분합니다.",
      "en": "Five minutes from Bayfront exit D. On a wet morning, start here — two hours covers teamLab.",
      "ja": "ベイフロント駅D出口から徒歩5分。雨の日の朝はここから。teamLabの展示は二時間で十分です。",
      "zh": "距海湾舫站D出口步行5分钟。雨天早晨从这里开始；teamLab展览两小时足够。"
     }
    },
    {
     "phase": "morning",
     "time": "11:30",
     "name": {
      "ko": "샌즈 몰 · 지하 운하",
      "en": "Sands mall & canal",
      "ja": "サンズ・モール・地下運河",
      "zh": "金沙商场·地下运河"
     },
     "q": "The Shoppes at Marina Bay Sands",
     "move": {
      "ko": "실내 도보 5분",
      "en": "5 min indoors",
      "ja": "屋内徒歩5分",
      "zh": "室内步行5分钟"
     },
     "desc": {
      "ko": "지하에 보트가 다니는 운하가 있습니다. 점심은 푸드코트나 라사푸라에서. 비가 그치기를 기다리기 좋습니다.",
      "en": "There is a canal with boats in the basement; lunch at the food court. A good place to wait out a shower.",
      "ja": "地下にボートが運行する運河があります。ランチはフードコートやラサプラで。雨が降るのを待つのに最適です。",
      "zh": "有地下运河，可供船只通行。午餐在美食广场或 Rasapura 享用。等雨停也挺好的。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:30",
     "name": {
      "ko": "싱가포르 오셔나리움",
      "en": "Singapore Oceanarium",
      "ja": "シンガポール・オセアナリウム",
      "zh": "新加坡海洋馆"
     },
     "q": "Singapore Oceanarium Sentosa",
     "move": {
      "ko": "MRT + 모노레일 30분",
      "en": "MRT + monorail 30 min",
      "ja": "MRT + モノレール 30分",
      "zh": "地铁 + 单轨电车 30 分钟"
     },
     "desc": {
      "ko": "비 오는 오후의 정답. 실내에서 두세 시간, 아이와 함께라면 더 오래. 성인 S$55.",
      "en": "The answer to a wet afternoon: two or three hours indoors, longer with children. S$55 adult.",
      "ja": "雨の午後の正解。屋内で2〜3時間、子供と一緒ならもっと長く。大人S$55。",
      "zh": "一个下雨的下午的答案。室内两到三个小时，带孩子的时间更长。成人 55 新元。"
     }
    },
    {
     "phase": "afternoon",
     "time": "16:30",
     "name": {
      "ko": "주얼 창이",
      "en": "Jewel Changi",
      "ja": "ジュエル・チャンギ",
      "zh": "星耀樟宜"
     },
     "q": "Jewel Changi Airport",
     "move": {
      "ko": "MRT + 모노레일 40분",
      "en": "MRT + monorail 40 min",
      "ja": "MRT + モノレール 40分",
      "zh": "地铁 + 单轨电车 40 分钟"
     },
     "desc": {
      "ko": "실내 폭포와 숲. 비가 와도 폭포는 더 멋집니다. 캐노피 파크는 5층.",
      "en": "The indoor waterfall and forest — rain only improves the waterfall. Canopy Park is on level 5.",
      "ja": "屋内滝と森。雨が降っても滝はもっと素敵です。キャノピーパークは5階。",
      "zh": "室内瀑布和森林。即使下雨的时候，瀑布也更加美丽。树冠公园位于五楼。"
     }
    },
    {
     "phase": "evening",
     "time": "18:30",
     "name": {
      "ko": "주얼에서 저녁",
      "en": "Dinner at Jewel",
      "ja": "ジュエルで夕食",
      "zh": "星耀晚餐"
     },
     "q": "Jewel Changi Food Court",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "B2 푸드코트에서 로컬 음식. 20시 라이트 쇼를 보고 나옵니다.",
      "en": "Local food on B2, then the 8 p.m. light show before you leave.",
      "ja": "B2フードコートで地元の食べ物。 20時ライトショーを見て出ます。",
      "zh": "B2 美食广场提供当地美食。 20:00看完灯光秀我们就出发了。"
     }
    },
    {
     "phase": "return",
     "time": "20:30",
     "name": {
      "ko": "창이공항역",
      "en": "Changi Airport MRT",
      "ja": "チャンギ空港駅",
      "zh": "樟宜机场站"
     },
     "q": "Changi Airport MRT Station Singapore",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "MRT로 시내까지 40분. 비행기가 있으면 그대로 체크인 카운터로.",
      "en": "Forty minutes back downtown by MRT, or straight to check-in if you are flying.",
      "ja": "MRTで市内まで40分。飛行機があればそのままチェックインカウンターへ。",
      "zh": "乘地铁 40 分钟即可到达市中心。如果您有航班，请直接前往值机柜台。"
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
     "ko": "카야 토스트",
     "en": "Kaya toast",
     "ja": "カヤトースト",
     "zh": "咖椰吐司"
    },
    "note": {
     "ko": "샌즈 몰에서 S$6~9.",
     "en": "At the Sands mall, S$6–9.",
     "ja": "サンズモールでS$6～9。",
     "zh": "金沙购物中心 6-9 新元。"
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
     "ko": "拉克萨 · 국수",
     "en": "Laksa & noodles",
     "ja": "拉克萨・麺",
     "zh": "面条"
    },
    "note": {
     "ko": "푸드코트 S$10~15.",
     "en": "Food court, S$10–15.",
     "ja": "フードコートS$10～15。",
     "zh": "美食广场10~15新元。"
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
     "ko": "주얼 디저트",
     "en": "Jewel desserts",
     "ja": "ジュエルデザート",
     "zh": "宝石甜点"
    },
    "note": {
     "ko": "B2에 디저트 가게가 많습니다.",
     "en": "Plenty of dessert on B2.",
     "ja": "B2にはデザートショップがたくさんあります。",
     "zh": "B2에 디저트 і게і 많습니다。"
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
     "ko": "치킨라이스",
     "en": "Chicken rice",
     "ja": "チキンライス",
     "zh": "鸡饭"
    },
    "note": {
     "ko": "주얼 B2, S$11 세트.",
     "en": "Jewel B2, S$11 set.",
     "ja": "ジュエルB2、S$11セット。",
     "zh": "Jewel B2，11 新元一套。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "준비물",
     "en": "Pack",
     "ja": "準備",
     "zh": "需要准备什么"
    },
    "v": {
     "ko": "접이식 우산과 방수 파우치. 신발은 젖어도 되는 것으로.",
     "en": "A folding umbrella and a waterproof pouch; shoes that can get wet.",
     "ja": "折りたたみ傘と防水ポーチ。靴は濡れても良いことで。",
     "zh": "请注意。 신발은 젖어도 되는 것으로。"
    }
   },
   {
    "k": {
     "ko": "이동",
     "en": "Getting around",
     "ja": "移動",
     "zh": "移动"
    },
    "v": {
     "ko": "MRT 역과 몰이 지하로 이어지는 구간이 많습니다. 지도를 미리 보고 실내 동선을 잡으세요.",
     "en": "Many MRT stations link underground to malls — plan the indoor route on the map.",
     "ja": "MRT駅とモールが地下につながる区間が多いです。地図をプレビューして屋内銅線をつかみます。",
     "zh": "许多地铁站和购物中心都在地下。预览地图并规划您的室内路线。"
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
     "ko": "1인 S$120~160 (수족관·아트사이언스·캐노피 포함).",
     "en": "S$120–160 a head including the aquarium, ArtScience and Canopy Park.",
     "ja": "1人S$120～160（水族館・アートサイエンス・キャノピー含む）。",
     "zh": "每人120~160新元（包括水族馆、艺术科学、天篷）。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-rainy",
    "cap": {
     "ko": "아트사이언스 뮤지엄",
     "en": "ArtScience Museum",
     "ja": "アートサイエンス・ミュージアム",
     "zh": "艺术科学博物馆"
    }
   },
   {
    "file": "changi-cover",
    "cap": {
     "ko": "주얼 레인 보텍스",
     "en": "Jewel Rain Vortex",
     "ja": "ジュエル・レイン・ボルテックス",
     "zh": "星耀雨漩涡"
    }
   },
   {
    "file": "sentosa-p3",
    "cap": {
     "ko": "오셔나리움",
     "en": "The Oceanarium",
     "ja": "オセアナリウム",
     "zh": "海洋馆"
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
   }
  ],
  "tip": {
   "ko": "우기는 11월~1월, 소나기는 보통 30~60분입니다. 일정을 미리 취소하지 말고 한 시간만 기다려 보세요.",
   "en": "The wet season runs November to January, and showers usually last thirty to sixty minutes — wait one out rather than cancelling the day.",
   "ja": "雨季は11月～1月、シャワーは通常30～60分です。スケジュールを事前にキャンセルせずに1時間待ってください。",
   "zh": "雨季为 11 月至 1 月，阵雨通常持续 30 至 60 分钟。不要提前取消日程，只需等待一个小时即可。"
  }
 },
 {
  "id": "night",
  "emoji": "🌙",
  "tint": "#4A4E8C",
  "name": {
   "ko": "야경 & 나이트 사파리",
   "en": "Lights & Night Safari",
   "ja": "夜景＆ナイトサファリ",
   "zh": "夜景与夜间动物园"
  },
  "sub": {
   "ko": "스카이파크 · 만다이",
   "en": "SkyPark · Mandai",
   "ja": "スカイパーク・マンダイ",
   "zh": "空中花园·万礼"
  },
  "tag": {
   "ko": "해 질 때부터 자정까지",
   "en": "From sunset to midnight",
   "ja": "日没から真夜中まで",
   "zh": "从日落到午夜"
  },
  "intro": {
   "ko": "싱가포르의 밤은 두 가지 얼굴입니다. 하나는 마리나 베이의 유리와 조명, 다른 하나는 만다이 숲의 어둠과 동물 소리입니다. 이 코스는 해 질 무렵 전망대에서 시작해 나이트 사파리에서 끝납니다. 이동이 길어 택시를 한 번 쓰면 편합니다.",
   "en": "Singapore's night has two faces: the glass and light of Marina Bay, and the dark and animal sounds of Mandai. This course starts on a rooftop at sunset and ends in the Night Safari. One taxi in the middle makes it easy.",
   "ja": "シンガポールの夜は2つの顔です。一つはマリーナ湾のガラスと照明、もう一つはマンダイの森の闇と動物の音です。このコースは、夕暮れ時の展望台から始まり、ナイトサファリで終わります。移動が長く、タクシーを一度乗せば楽です。",
   "zh": "新加坡的夜晚有两张面孔。一是滨海湾的玻璃和灯光，二是万礼森林的黑暗和动物的叫声。课程从日落时的天文台开始，到夜间野生动物园结束。由于行程较长，乘坐出租车比较方便。"
  },
  "transport": {
   "ko": "MRT + 버스 + 택시",
   "en": "MRT + bus + taxi",
   "ja": "MRT+バス+タクシー",
   "zh": "地铁+巴士+出租车"
  },
  "duration": {
   "ko": "약 7시간 (17시~24시)",
   "en": "About 7 hours (5 p.m.–midnight)",
   "ja": "約7時間（17時～24時）",
   "zh": "约7小时（17:00 - 24:00）"
  },
  "hub": {
   "ko": "베이프런트역 (CE1·DT16)",
   "en": "Bayfront MRT (CE1·DT16)",
   "ja": "ベイフロント駅（CE1・DT16）",
   "zh": "海湾舫站（CE1·DT16）",
   "q": "Bayfront MRT Station Singapore",
   "note": {
    "ko": "낮에는 가든스를, 밤에는 스카이파크와 쇼를 위해 여기서 시작합니다. 만다이로 갈 때는 그랩이 40분·S$25 전후로 편합니다.",
    "en": "Start here for the Gardens by day and the SkyPark and shows by night. A Grab to Mandai takes about forty minutes and S$25.",
    "ja": "日中はガーデンズを、夜はスカイパークやショーのためにここから始めます。マンダイで行く時はグラブが40分・S$25前後で楽です。",
    "zh": "从这里开始白天参观花园，晚上参观空中公园和表演。去万礼的话，Grab 很方便，40 分钟大约 25 新元。"
   }
  },
  "seasons": [
   {
    "ko": "야경",
    "en": "Night views",
    "ja": "夜景",
    "zh": "夜景"
   },
   {
    "ko": "동물",
    "en": "Animals",
    "ja": "動物",
    "zh": "动物"
   },
   {
    "ko": "늦은 귀가",
    "en": "Late finish",
    "ja": "遅い帰宅",
    "zh": "迟到回家"
   }
  ],
  "places": [
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "마리나 베이 샌즈 스카이파크",
     "en": "Marina Bay Sands SkyPark",
     "ja": "マリーナベイ・サンズ・スカイパーク",
     "zh": "滨海湾金沙空中花园"
    },
    "q": "Marina Bay Sands SkyPark Observation Deck",
    "note": {
     "ko": "일몰과 야경을 한 번에. 17시 이후 S$39.",
     "en": "Sunset and city lights at once; S$39 after 5 p.m.",
     "ja": "夕日と夜景を一度に。 17時以降S$39。",
     "zh": "日落和夜景同时呈现。 17:00 后 39 新元。"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "스펙트라 · 가든 랩소디",
     "en": "Spectra & Garden Rhapsody",
     "ja": "スペクトラ・ガーデンラプソディ",
     "zh": "光谱秀·花园狂想曲"
    },
    "q": "Spectra Light and Water Show Marina Bay Sands",
    "note": {
     "ko": "20시, 20:45. 둘 다 무료.",
     "en": "8 p.m. and 8:45, both free.",
     "ja": "20時、20:45。両方無料。",
     "zh": "20:00、20:45。两者都是免费的。"
    }
   },
   {
    "region": "north",
    "hot": true,
    "name": {
     "ko": "나이트 사파리",
     "en": "Night Safari",
     "ja": "ナイトサファリ",
     "zh": "夜间野生动物园"
    },
    "q": "Night Safari Singapore",
    "note": {
     "ko": "18~24시. 성인 S$58, 트램 포함.",
     "en": "6 p.m. to midnight, S$58 adult including the tram.",
     "ja": "18～24時。大人S$58、トラム付き。",
     "zh": "18-24 小时。成人 58 新元，包含电车费用。"
    }
   },
   {
    "region": "bay",
    "name": {
     "ko": "클라크 키",
     "en": "Clarke Quay",
     "ja": "クラーク・キー",
     "zh": "克拉码头"
    },
    "q": "Clarke Quay Singapore",
    "note": {
     "ko": "강변 야경과 마지막 한 잔.",
     "en": "River lights and a last drink.",
     "ja": "川辺の夜景と最後の一杯。",
     "zh": "欣赏河边夜景，最后喝一杯。"
    }
   },
   {
    "region": "north",
    "name": {
     "ko": "싱가포르 동물원",
     "en": "Singapore Zoo",
     "ja": "シンガポール動物園",
     "zh": "新加坡动物园"
    },
    "q": "Singapore Zoo",
    "note": {
     "ko": "낮에 오면 사파리와 함께 볼 수 있습니다.",
     "en": "Come in the day and pair it with the Safari.",
     "ja": "日中に来たら、サファリと一緒に見ることができます。",
     "zh": "如果你白天来的话，你可以通过狩猎来观赏它。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "전망대 일몰에서 나이트 사파리까지",
    "en": "Rooftop sunset to the Night Safari",
    "ja": "展望台の夕日からナイトサファリまで",
    "zh": "从观景台日落到夜间动物园"
   },
   "meta": {
    "ko": "6곳 · 약 7시간 · 택시 1회",
    "en": "6 stops · about 7 hours · 1 taxi",
    "ja": "6か所・約7時間・タクシー1回",
    "zh": "6个地点，约7小时，出租车1次"
   },
   "steps": [
    {
     "phase": "start",
     "time": "17:00",
     "name": {
      "ko": "스카이파크 전망대",
      "en": "SkyPark Observation Deck",
      "ja": "スカイパーク展望台",
      "zh": "空中花园观景台"
     },
     "q": "Marina Bay Sands SkyPark Observation Deck",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "일몰 30분 전에 올라갑니다. 56층에서 만과 도시, 그리고 멀리 항구까지. 17시 이후 성인 S$39.",
      "en": "Up half an hour before sunset: the bay, the city grid and the port beyond. S$39 after 5 p.m.",
      "ja": "日没の30分前に登ります。 56階から湾と都市、そして遠く港まで。 17時以降大人S$39。",
      "zh": "日落前30分钟上山。从56层到海湾，到城市，到遥远的港口。 17:00 后成人 39 新元。"
     }
    },
    {
     "phase": "evening",
     "time": "18:15",
     "name": {
      "ko": "가든스 산책",
      "en": "Gardens walk",
      "ja": "ガーデンズ散歩",
      "zh": "花园散步"
     },
     "q": "Gardens by the Bay Singapore",
     "move": {
      "ko": "도보 12분",
      "en": "Walk 12 min",
      "ja": "徒歩12分",
      "zh": "步行12分钟"
     },
     "desc": {
      "ko": "해가 진 뒤 슈퍼트리 아래를 걷습니다. 조명이 켜지면 낮과 전혀 다른 얼굴입니다.",
      "en": "Walk under the Supertrees after sunset — the lights make it a different place.",
      "ja": "太陽の後、スーパーツリーの下を歩きます。照明が点灯すると、昼とまったく違う顔です。",
      "zh": "太阳落山后，步行到擎天树下。当灯光亮起时，看起来与白天完全不同。"
     }
    },
    {
     "phase": "evening",
     "time": "19:00",
     "name": {
      "ko": "베이프런트 저녁",
      "en": "Dinner at Bayfront",
      "ja": "ベイフロントで夕食",
      "zh": "海湾舫晚餐"
     },
     "q": "Rasapura Masters Marina Bay Sands",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "쇼 전에 40분 안에 먹을 수 있는 것. 푸드코트나 샌즈 몰 식당.",
      "en": "Something you can finish in forty minutes before the shows — food court or a mall restaurant.",
      "ja": "ショー前に40分以内に食べられるもの。フードコートやサンズモールレストラン。",
      "zh": "演出前 40 分钟内可以吃的东西。美食广场或金沙购物中心餐厅。"
     }
    },
    {
     "phase": "evening",
     "time": "19:45",
     "name": {
      "ko": "스펙트라 & 가든 랩소디",
      "en": "Spectra & Garden Rhapsody",
      "ja": "スペクトラ・ガーデンラプソディ",
      "zh": "光谱秀·花园狂想曲"
     },
     "q": "Spectra Light and Water Show Marina Bay Sands",
     "move": {
      "ko": "도보 8분",
      "en": "Walk 8 min",
      "ja": "徒歩8分",
      "zh": "步行8分钟"
     },
     "desc": {
      "ko": "20시 스펙트라, 20:45 가든 랩소디. 15분짜리 두 쇼 사이에 자리를 옮깁니다.",
      "en": "Spectra at 8, Garden Rhapsody at 8:45 — two fifteen-minute shows, one short walk apart.",
      "ja": "20時スペクタ、20:45ガーデンラプソディ。 15分の2つのショーの間に場所を移動します。",
      "zh": "20:00 光谱、20:45 花园狂想曲。它发生在两场 15 分钟的演出之间。"
     }
    },
    {
     "phase": "evening",
     "time": "21:00",
     "name": {
      "ko": "만다이로 이동",
      "en": "To Mandai",
      "ja": "マンダイへ移動",
      "zh": "前往万礼"
     },
     "q": "Night Safari Singapore",
     "move": {
      "ko": "택시 40분",
      "en": "Taxi 40 min",
      "ja": "タクシー40分",
      "zh": "乘坐出租车 40 分钟"
     },
     "desc": {
      "ko": "그랩이나 택시로 40분, S$25 전후. MRT로 가려면 카티브역에서 M2 버스로 갈아탑니다.",
      "en": "Grab or taxi, forty minutes and about S$25; by MRT, change to the M2 bus at Khatib.",
      "ja": "Grabかタクシーで40分、S$25前後。MRTならカティブ駅でM2バスに乗り換えます。",
      "zh": "打车约40分钟、S$25左右。坐地铁则在卡迪站换乘M2巴士。"
     }
    },
    {
     "phase": "evening",
     "time": "21:45",
     "name": {
      "ko": "나이트 사파리",
      "en": "Night Safari",
      "ja": "ナイトサファリ",
      "zh": "夜间野生动物园"
     },
     "q": "Night Safari Singapore",
     "move": {
      "ko": "도보 2분",
      "en": "Walk 2 min",
      "ja": "徒歩2分",
      "zh": "步行2分钟"
     },
     "desc": {
      "ko": "트램 30분과 산책로 1~2개. 입장 마감 23:15, 트램 막차 23:20. 성인 S$58.",
      "en": "A thirty-minute tram and one or two walking trails. Last entry 11:15 p.m., last tram 11:20. S$58 adult.",
      "ja": "トラム30分と遊歩道1～2本。入場締切23:15、トラム終電23:20。大人S$58。",
      "zh": "乘坐电车和 1-2 条步道 30 分钟。最后入场时间为 23:15，末班车时间为 23:20。成人 58 新元。"
     }
    },
    {
     "phase": "return",
     "time": "23:00",
     "name": {
      "ko": "숙소로",
      "en": "Back to the hotel",
      "ja": "宿へ",
      "zh": "回酒店"
     },
     "q": "Night Safari Singapore",
     "move": {
      "ko": "택시 40분",
      "en": "Taxi 40 min",
      "ja": "タクシー40分",
      "zh": "乘坐出租车 40 分钟"
     },
     "desc": {
      "ko": "만다이에는 심야 대중교통이 드뭅니다. 택시 승강장에서 그랩을 부르세요.",
      "en": "Late public transport at Mandai is thin — call a Grab from the taxi stand.",
      "ja": "マンダイには深夜公共交通機関がまれです。タクシー乗り場でグラブを呼んでください。",
      "zh": "万礼的深夜公共交通很少见。从出租车站呼叫 Grab。"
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
    "emoji": "🍜",
    "dish": {
     "ko": "푸드코트 국수",
     "en": "Food court noodles",
     "ja": "フードコート麺",
     "zh": "美食广场面条"
    },
    "note": {
     "ko": "쇼 전 40분 안에. S$10~15.",
     "en": "In forty minutes before the show, S$10–15.",
     "ja": "ショー前の40分以内に。 S$10～15。",
     "zh": "演出前40分钟内。 10~15新元。"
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
     "ko": "사파리 입구에서.",
     "en": "At the Safari entrance.",
     "ja": "サファリの入り口で。",
     "zh": "在野生动物园入口处。"
    }
   },
   {
    "slot": {
     "ko": "야식",
     "en": "Late bite",
     "ja": "夜食",
     "zh": "深夜小吃"
    },
    "emoji": "🍢",
    "dish": {
     "ko": "사테",
     "en": "Satay",
     "ja": "サテ",
     "zh": "沙爹"
    },
    "note": {
     "ko": "시내로 돌아와 클라크 키에서.",
     "en": "Back in town at Clarke Quay.",
     "ja": "ダウンタウンに戻り、クラークキーから。",
     "zh": "回到市中心和克拉码头。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "복장",
     "en": "What to wear",
     "ja": "服装",
     "zh": "服装"
    },
    "v": {
     "ko": "긴 바지와 모기 기피제. 사파리는 숲이라 모기가 있습니다.",
     "en": "Long trousers and mosquito repellent — the Safari is forest.",
     "ja": "長いズボンと蚊の忌避剤。サファリは森と蚊があります。",
     "zh": "长裤和驱蚊剂。 Safari是森林，所以有蚊子。"
    }
   },
   {
    "k": {
     "ko": "시간",
     "en": "Timing",
     "ja": "時間",
     "zh": "时间"
    },
    "v": {
     "ko": "사파리 입장 마감 23:15. 21:45에 도착하면 트램과 산책로 하나가 적당합니다.",
     "en": "Safari last entry is 11:15; arriving at 9:45 leaves time for the tram and one trail.",
     "ja": "サファリ入場締め切り 23:15。 21:45に到着すると、トラムと遊歩道が1つ適しています。",
     "zh": "Safari 入场截止时间为 23:15。 21:45到达，一趟电车和一趟长廊比较合适。"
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
     "ko": "1인 S$120~150 (전망대·사파리·택시 포함).",
     "en": "S$120–150 a head including the deck, Safari and taxi.",
     "ja": "1人S$120～150（展望台・サファリ・タクシー含む）。",
     "zh": "每人120~150新元（包括天文台、游猎和出租车）。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-night",
    "cap": {
     "ko": "마리나 베이의 밤",
     "en": "Marina Bay at night",
     "ja": "マリーナベイの夜",
     "zh": "滨海湾夜色"
    }
   },
   {
    "file": "marina-cover",
    "cap": {
     "ko": "샌즈와 만",
     "en": "The Sands and the bay",
     "ja": "サンズと湾",
     "zh": "金沙与海湾"
    }
   },
   {
    "file": "marina-p2",
    "cap": {
     "ko": "밤의 슈퍼트리",
     "en": "Supertrees after dark",
     "ja": "夜のスーパーツリー",
     "zh": "夜晚的擎天树"
    }
   },
   {
    "file": "chinatown-p2",
    "cap": {
     "ko": "클라크 키",
     "en": "Clarke Quay",
     "ja": "クラーク・キー",
     "zh": "克拉码头"
    }
   }
  ],
  "tip": {
   "ko": "나이트 사파리는 입장 시간대를 고르는 예약제입니다. 21:00 이후 시간대를 미리 예약하면 이동이 늦어도 안전합니다.",
   "en": "Night Safari sells timed entry — book a slot after 9 p.m. and a late taxi cannot cost you the visit.",
   "ja": "ナイトサファリは入場時間帯を選ぶ予約制です。 21:00以降のタイムゾーンの事前予約は、移動が遅くても安全です。",
   "zh": "夜间野生动物园是一个预订系统，允许您选择进入时间。如果提前预订21:00之后的时段，即使晚点出行也很安全。"
  }
 },
 {
  "id": "heritage",
  "emoji": "🏘️",
  "tint": "#A05A3C",
  "name": {
   "ko": "페라나칸 골목",
   "en": "Peranakan lanes",
   "ja": "プラナカンの路地",
   "zh": "土生华人巷弄"
  },
  "sub": {
   "ko": "카통 · 티옹 바루 · 캄퐁 글램",
   "en": "Katong · Tiong Bahru · Kampong Glam",
   "ja": "カトン・ティオンバル・カンポングラム",
   "zh": "加东·中峇鲁·甘榜格南"
  },
  "tag": {
   "ko": "색과 타일, 오래된 동네의 오후",
   "en": "Colour, tile and old neighbourhood afternoons",
   "ja": "色とタイル、古い街の午後",
   "zh": "色彩、花砖与老街区的午后"
  },
  "intro": {
   "ko": "관광지 사이에 남은 오래된 동네를 걷는 코스입니다. 카통의 파스텔 셔터하우스, 티옹 바루의 1930년대 아파트, 캄퐁 글램의 모스크와 벽화. 사진을 좋아한다면 하루가 짧습니다.",
   "en": "A day in the old neighbourhoods left between the sights: Katong's pastel shophouses, Tiong Bahru's 1930s flats, Kampong Glam's mosque and murals. If you like photographing streets, the day is short.",
   "ja": "観光地の間に残る古い近所を歩くコースです。カトンのパステルシャッターハウス、ティオンバルの1930年代のアパート、カンポングラムのモスクと壁画。写真が好きなら一日が短いです。",
   "zh": "本路线是为了步行穿过旅游景点之间的旧街区。加东的柔和百叶窗房屋、中峇鲁的 1930 年代公寓、甘榜格南的清真寺和壁画。如果您喜欢摄影，那么白天很短。"
  },
  "transport": {
   "ko": "MRT + 도보 + 버스",
   "en": "MRT + walking + bus",
   "ja": "MRT+徒歩+バス",
   "zh": "地铁+步行+公交"
  },
  "duration": {
   "ko": "약 9시간",
   "en": "About 9 hours",
   "ja": "約9時間",
   "zh": "约9小时"
  },
  "hub": {
   "ko": "파야 레바르역 (EW8·CC9)",
   "en": "Paya Lebar MRT (EW8·CC9)",
   "ja": "パヤ・レバー駅（EW8・CC9）",
   "zh": "巴耶利峇站（EW8·CC9）",
   "q": "Paya Lebar MRT Station Singapore",
   "note": {
    "ko": "이스트웨스트선과 서클선이 만나는 역. 카통까지 도보 15분이거나 버스 두 정거장입니다.",
    "en": "East West meets Circle Line here; Katong is a fifteen-minute walk or two bus stops away.",
    "ja": "イーストウエスト線とサークル線が出会う駅。カトンまで徒歩15分、バス2駅です。",
    "zh": "东西线和环线交汇的车站。步行 15 分钟或乘坐两站巴士即可到达加东。"
   }
  },
  "seasons": [
   {
    "ko": "사진",
    "en": "Photography",
    "ja": "写真",
    "zh": "照片"
   },
   {
    "ko": "골목",
    "en": "Backstreets",
    "ja": "路地",
    "zh": "胡同"
   },
   {
    "ko": "카페",
    "en": "Cafés",
    "ja": "カフェ",
    "zh": "咖啡馆"
   }
  ],
  "places": [
   {
    "region": "east",
    "hot": true,
    "name": {
     "ko": "쿤셍 로드 셔터하우스",
     "en": "Koon Seng Road shophouses",
     "ja": "クンセン・ロードの店屋",
     "zh": "坤成路店屋"
    },
    "q": "Koon Seng Road Singapore",
    "note": {
     "ko": "파스텔 색 셔터하우스. 카통의 대표 사진.",
     "en": "Pastel shophouses — the photograph of Katong.",
     "ja": "パステルカラーのシャッターハウス。カトンの代表的な写真。",
     "zh": "柔和的彩色百叶窗房子。加东的代表照片。"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "페라나칸 박물관",
     "en": "Peranakan Museum",
     "ja": "プラナカン博物館",
     "zh": "土生文化馆"
    },
    "q": "Peranakan Museum Singapore",
    "note": {
     "ko": "타일·가구·자수. 1시간이면 알찹니다.",
     "en": "Tile, furniture and embroidery; an hour is rich.",
     "ja": "タイル・家具・刺繍。 1時間であれば分かります。",
     "zh": "瓷砖、家具、刺绣。一个小时就可以了。"
    }
   },
   {
    "region": "bay",
    "hot": true,
    "name": {
     "ko": "티옹 바루",
     "en": "Tiong Bahru",
     "ja": "ティオン・バル",
     "zh": "中峇鲁"
    },
    "q": "Tiong Bahru Singapore",
    "note": {
     "ko": "1930년대 아파트, 빵집, 카페.",
     "en": "1930s flats, bakeries, cafés.",
     "ja": "1930年代のアパート、パン屋、カフェ。",
     "zh": "20 世纪 30 年代的公寓、面包店、咖啡馆。"
    }
   },
   {
    "region": "heritage",
    "name": {
     "ko": "술탄 모스크",
     "en": "Sultan Mosque",
     "ja": "サルタン・モスク",
     "zh": "苏丹回教堂"
    },
    "q": "Sultan Mosque Singapore",
    "note": {
     "ko": "금색 돔과 주변 상점가.",
     "en": "The gold dome and the lanes around it.",
     "ja": "金色のドームと周辺の商店街。",
     "zh": "金圆顶和周围的购物街。"
    }
   },
   {
    "region": "heritage",
    "name": {
     "ko": "하지 레인",
     "en": "Haji Lane",
     "ja": "ハジ・レーン",
     "zh": "哈芝巷"
    },
    "q": "Haji Lane Singapore",
    "note": {
     "ko": "벽화와 작은 숍.",
     "en": "Murals and small shops.",
     "ja": "壁画と小さなショップ。",
     "zh": "壁画和小商店。"
    }
   }
  ],
  "course": {
   "title": {
    "ko": "카통에서 캄퐁 글램까지, 색을 따라",
    "en": "Katong to Kampong Glam, following colour",
    "ja": "カトンからカンポン・グラムまで色をたどる",
    "zh": "从加东到甘榜格南，跟着颜色走"
   },
   "meta": {
    "ko": "6곳 · 약 9시간 · MRT 3회",
    "en": "6 stops · about 9 hours · 3 MRT rides",
    "ja": "6か所・約9時間・MRT3回",
    "zh": "6个地点，约9小时，地铁3次"
   },
   "steps": [
    {
     "phase": "start",
     "time": "09:30",
     "name": {
      "ko": "파야 레바르역",
      "en": "Paya Lebar MRT",
      "ja": "パヤ・レバー駅",
      "zh": "巴耶利峇站"
     },
     "q": "Paya Lebar MRT Station Singapore",
     "move": {
      "ko": "출발",
      "en": "Start",
      "ja": "出発",
      "zh": "出发"
     },
     "desc": {
      "ko": "여기서 카통 방향으로 걸어 들어갑니다. 아침에는 상점이 적어 골목이 조용합니다.",
      "en": "Walk from here into Katong; in the morning the lanes are quiet and the shutters still down.",
      "ja": "ここからカトン方向に歩きます。朝は店が少なく路地が静かです。",
      "zh": "从这里步行前往加东。早上，小巷里很安静，因为商店很少。"
     }
    },
    {
     "phase": "morning",
     "time": "09:50",
     "name": {
      "ko": "쿤셍 로드",
      "en": "Koon Seng Road",
      "ja": "クンセン・ロード",
      "zh": "坤成路"
     },
     "q": "Koon Seng Road Singapore",
     "move": {
      "ko": "도보 12분",
      "en": "Walk 12 min",
      "ja": "徒歩12分",
      "zh": "步行12分钟"
     },
     "desc": {
      "ko": "파스텔 색 셔터하우스가 이어지는 골목. 사람이 사는 집이니 문 앞에서는 조용히, 사진은 길에서.",
      "en": "A lane of pastel shophouses. People live here — keep quiet by the doors and photograph from the street.",
      "ja": "パステルカラーのシャッターハウスが続く路地。人が住む家だからドアの前では静かに、写真は道から。",
      "zh": "一条小巷通向色彩柔和的百叶窗房屋。既然是民宅，门前要安静，在街上拍照。"
     }
    },
    {
     "phase": "morning",
     "time": "10:40",
     "name": {
      "ko": "카통 커피 & 카페",
      "en": "Katong coffee",
      "ja": "カトンのコーヒー",
      "zh": "加东咖啡"
     },
     "q": "Katong Singapore cafés",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "카통은 카페와 빵집이 많은 동네입니다. 카야 토스트나 코피 한 잔으로 쉬어 갑니다.",
      "en": "Katong is a neighbourhood of cafés and bakeries — a kaya toast and a kopi.",
      "ja": "カトンはカフェやパン屋さんが多い町です。カヤトーストやコピ一杯で休んでいきます。",
      "zh": "加东是一个拥有许多咖啡馆和面包店的街区。享用一些咖椰吐司或一杯咖啡放松一下。"
     }
    },
    {
     "phase": "lunch",
     "time": "12:00",
     "name": {
      "ko": "카통 락사",
      "en": "Katong laksa",
      "ja": "カトンのラクサ",
      "zh": "加东叻沙"
     },
     "q": "Katong Laksa Singapore",
     "move": {
      "ko": "도보 5분",
      "en": "Walk 5 min",
      "ja": "徒歩5分",
      "zh": "步行5分钟"
     },
     "desc": {
      "ko": "카통은 락사로 유명합니다. 숟가락만으로 먹는 짧은 면. S$6~8.",
      "en": "Katong is famous for laksa — short noodles you eat with a spoon, S$6–8.",
      "ja": "カトンはラクサで有名です。スプーンだけで食べる短い麺。 S$6～8。",
      "zh": "加东以叻沙而闻名。短面条，只需用勺子即可食用。 6~8新元。"
     }
    },
    {
     "phase": "afternoon",
     "time": "13:30",
     "name": {
      "ko": "페라나칸 박물관",
      "en": "Peranakan Museum",
      "ja": "プラナカン博物館",
      "zh": "土生文化馆"
     },
     "q": "Peranakan Museum Singapore",
     "move": {
      "ko": "버스 + MRT 30분",
      "en": "Bus + MRT 30 min",
      "ja": "バス+ MRT 30分",
      "zh": "巴士+地铁 30 分钟"
     },
     "desc": {
      "ko": "페라나칸 문화의 타일·가구·자수. 월요일 휴관이니 확인하세요. 1시간 반.",
      "en": "Peranakan tile, furniture and embroidery — closed Mondays, so check. Ninety minutes.",
      "ja": "フェラナカン文化のタイル・家具・刺繍。月曜日休館ですのでご確認ください。 1時間半。",
      "zh": "土生华人文化的瓷砖、家具和刺绣。请注意，周一闭馆。 1个半小时。"
     }
    },
    {
     "phase": "afternoon",
     "time": "15:30",
     "name": {
      "ko": "티옹 바루",
      "en": "Tiong Bahru",
      "ja": "ティオン・バル",
      "zh": "中峇鲁"
     },
     "q": "Tiong Bahru Singapore",
     "move": {
      "ko": "MRT 2정거장",
      "en": "2 MRT stops",
      "ja": "MRT 2駅",
      "zh": "地铁 2 站"
     },
     "desc": {
      "ko": "1930년대 아파트 골목과 동네 빵집. 시장 위 푸드센터도 있습니다.",
      "en": "1930s flats, a neighbourhood bakery, and a food centre above the market.",
      "ja": "1930年代のアパートの路地と近所のパン屋。市場の上のフードセンターもあります。",
      "zh": "20 世纪 30 年代的公寓小巷和当地面包店。市场上方还有一个美食中心。"
     }
    },
    {
     "phase": "evening",
     "time": "17:30",
     "name": {
      "ko": "술탄 모스크",
      "en": "Sultan Mosque",
      "ja": "サルタン・モスク",
      "zh": "苏丹回教堂"
     },
     "q": "Sultan Mosque Singapore",
     "move": {
      "ko": "MRT 20분",
      "en": "MRT 20 min",
      "ja": "MRT 20分",
      "zh": "地铁20分钟"
     },
     "desc": {
      "ko": "해 질 무렵의 금색 돔. 예배 시간은 관람을 피하고, 어깨와 무릎을 가립니다.",
      "en": "The gold dome at dusk; avoid prayer times, and cover shoulders and knees.",
      "ja": "夕暮れ時の金色のドーム。礼拝時間は観覧を避け、肩と膝を覆います。",
      "zh": "夕阳下的金色圆顶。在礼拜期间避开观众并遮盖肩膀和膝盖。"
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
      "ko": "아랍 스트리트에서 터키·중동 음식이나 인도 커리. 하지 레인 벽화는 밤에도 좋습니다.",
      "en": "Turkish or Middle Eastern food on Arab Street, or an Indian curry; Haji Lane's murals work at night too.",
      "ja": "アラブストリートでトルコ・中東料理やインドカレー。しないレーン壁画は夜にも良いです。",
      "zh": "阿拉伯街供应土耳其/中东美食或印度咖喱。哈芝巷的壁画晚上也很棒。"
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
      "ko": "다운타운선으로 숙소까지. 더 걸으려면 차임스까지 10분입니다.",
      "en": "Downtown Line home, or ten minutes on foot to Chijmes if you want one more stop.",
      "ja": "ダウンタウン線で宿泊施設まで。さらに歩くにはチャイムズまで10分です。",
      "zh": "乘坐市中心线前往您的住所。如果您想走得更远，步行 10 分钟即可到达 Chimes。"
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
    "emoji": "🍞",
    "dish": {
     "ko": "카야 토스트",
     "en": "Kaya toast",
     "ja": "カヤトースト",
     "zh": "咖椰吐司"
    },
    "note": {
     "ko": "카통 카페에서 S$5~8.",
     "en": "At a Katong café, S$5–8.",
     "ja": "カトンカフェでS$5～8。",
     "zh": "加东咖啡馆 5-8 新元。"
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
     "ko": "카통 락사",
     "en": "Katong laksa",
     "ja": "カトンラクサ",
     "zh": "加东叻沙"
    },
    "note": {
     "ko": "S$6~8. 숟가락으로 먹는 짧은 면.",
     "en": "S$6–8, short noodles eaten with a spoon.",
     "ja": "S$6～8。スプーンで食べる短い綿。",
     "zh": "6~8新元。用勺子吃的短面条。"
    }
   },
   {
    "slot": {
     "ko": "간식",
     "en": "Snack",
     "ja": "おやつ",
     "zh": "小吃"
    },
    "emoji": "🧁",
    "dish": {
     "ko": "티옹 바루 빵집",
     "en": "Tiong Bahru bakery",
     "ja": "ティオンバルパン屋",
     "zh": "中峇鲁面包店"
    },
    "note": {
     "ko": "동네 빵집에서 S$3~6.",
     "en": "S$3–6 at the neighbourhood bakery.",
     "ja": "近所のパン屋でS$3～6。",
     "zh": "当地面包店 3-6 新元。"
    }
   },
   {
    "slot": {
     "ko": "저녁",
     "en": "Dinner",
     "ja": "夕方",
     "zh": "晚餐"
    },
    "emoji": "🥙",
    "dish": {
     "ko": "터키·중동 음식",
     "en": "Turkish & Middle Eastern",
     "ja": "トルコ・中東料理",
     "zh": "土耳其/中东食品"
    },
    "note": {
     "ko": "아랍 스트리트에서 1인 S$15~25.",
     "en": "On Arab Street, S$15–25 a head.",
     "ja": "アラブストリートで1人S$15～25。",
     "zh": "阿拉伯街每人 15-25 新元。"
    }
   }
  ],
  "conds": [
   {
    "k": {
     "ko": "복장",
     "en": "What to wear",
     "ja": "服装",
     "zh": "服装"
    },
    "v": {
     "ko": "모스크를 위해 어깨·무릎을 가리는 옷. 편한 신발.",
     "en": "Shoulders and knees covered for the mosque, and easy shoes.",
     "ja": "モスクのために肩・膝を覆う服。快適な靴。",
     "zh": "清真寺遮盖肩膀和膝盖的衣服。舒适的鞋子。"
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
     "ko": "사람이 사는 골목입니다. 문 앞에서는 조용히, 얼굴은 허락을 받고.",
     "en": "These lanes are homes — quiet by the doors, and ask before faces.",
     "ja": "人が住む路地です。ドアの前では静かに、顔は許されて。",
     "zh": "这是一条人们居住的胡同。在门前保持安静，并请求允许看你的脸。"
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
     "ko": "1인 S$60~90 (박물관·식사 포함).",
     "en": "S$60–90 a head including the museum and meals.",
     "ja": "1人S$60～90（博物館・食事含む）。",
     "zh": "每人60~90新元（包括博物馆和餐食）。"
    }
   }
  ],
  "photos": [
   {
    "file": "th-heritage",
    "cap": {
     "ko": "쿤셍 로드 셔터하우스",
     "en": "Koon Seng Road shophouses",
     "ja": "クンセン・ロードの店屋",
     "zh": "坤成路店屋"
    }
   },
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
    "file": "orchard-p4",
    "cap": {
     "ko": "에메랄드 힐",
     "en": "Emerald Hill",
     "ja": "エメラルド・ヒル",
     "zh": "翡翠山"
    }
   }
  ],
  "tip": {
   "ko": "페라나칸 박물관은 월요일 휴관입니다. 카통 셔터하우스는 아침 10시 이전이 사람이 가장 적습니다.",
   "en": "The Peranakan Museum closes on Mondays, and Katong's shophouses are emptiest before ten.",
   "ja": "プラナカン博物館は月曜休館。カトンの店屋は午前10時前が最も空いています。",
   "zh": "土生文化馆每周一闭馆。加东店屋上午10点前最少人。"
  }
 }
];
