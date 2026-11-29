/* ==========================================================================
   단비랩 · 아마존 어소시에이트 추천 블록 (DanbiLab · Amazon picks)
   --------------------------------------------------------------------------
   세 사이트(kfood-pdf · korea-travel · playground)에 같은 모양의 추천 블록을
   그립니다. 각 페이지에는 컨테이너 한 줄과 스크립트 한 줄만 둡니다.

     <section id="amazon-picks" data-set="kfood" data-theme="green"></section>
     <script src="../amazon-picks.js?v=1" defer></script>

   · data-set   : kfood | travel | japan | coloring  (아래 SETS 의 키)
   · data-theme : green | warm  (기본 warm — 사이트 색에 맞춰 고릅니다)
   · 언어        : <html lang> 값을 그대로 따라갑니다. 페이지에서 언어를 바꾸면
                   (korea-travel · playground) 블록도 같이 다시 그려집니다.
   · 링크        : 모두 아마존 '검색' 주소에 어소시에이트 태그를 붙인 것입니다.
                   https://www.amazon.com/s?k=검색어&tag=danbilab20-20
                   ASIN 을 추측해 넣지 않습니다 — 검색이면 늘 실제 상품이 열립니다.
   · 표시        : 아마존 어소시에이트 고지 문구를 블록 안에 늘 함께 보여 줍니다.
                   (영어 문장은 아마존이 요구하는 정확한 문장 그대로)
   ========================================================================== */
(function () {
  'use strict';

  if (window.AmazonPicks) return;

  var TAG = 'danbilab20-20';
  var SEARCH = 'https://www.amazon.com/s';

  /* --------------------------------------------------------------- 문구 */

  var TX = {
    ko: {
      kicker: 'Amazon · 함께 보면 좋은 것',
      cta: '아마존에서 찾아보기',
      openNew: '새 창에서 열립니다',
      /* 아마존이 요구하는 영어 고지 문장은 언어와 상관없이 그대로 함께 적습니다. */
      disclosure: '아마존 어소시에이트 활동의 일환으로 이에 따른 일정액의 수수료를 제공받습니다. As an Amazon Associate I earn from qualifying purchases.',
      note: '값과 재고는 아마존에서 그날그날 다릅니다. 이미 있는 것이 있으면 그대로 쓰셔도 충분합니다.'
    },
    en: {
      kicker: 'Amazon · things that go with this',
      cta: 'Look on Amazon',
      openNew: 'Opens in a new tab',
      disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
      note: 'Prices and stock are whatever Amazon shows that day. If you already own one of these, that is plenty.'
    },
    ja: {
      kicker: 'Amazon · あわせて見たいもの',
      cta: 'Amazon で探す',
      openNew: '新しいタブで開きます',
      disclosure: 'Amazonアソシエイトとして、適格な購入から手数料を得ています。As an Amazon Associate I earn from qualifying purchases.',
      note: '価格と在庫はその日のAmazonの表示どおりです。すでにお持ちのものはそのままで十分です。'
    },
    zh: {
      kicker: 'Amazon · 可以一起看看',
      cta: '在亚马逊查看',
      openNew: '在新窗口打开',
      disclosure: '作为 Amazon Associate，我会从符合条件的购买中获得佣金。As an Amazon Associate I earn from qualifying purchases.',
      note: '价格和库存以当天亚马逊显示为准。已有的就照原样用，完全够。'
    }
  };

  /* --------------------------------------------------------------- 상품 */

  var SETS = {

    /* ── kfood-pdf — 농산물 손질·보관 카드에 어울리는 부엌 도구와 재료 ── */
    kfood: {
      title: { ko: '부엌에 두면 좋은 것', en: 'Things worth keeping in the kitchen' },
      lead: {
        ko: '카드에 적은 손질법과 요리를 그대로 해 보실 때 필요한 것만 여섯 가지로 골랐습니다. 아래 링크는 아마존 검색으로 열리고, 한국에서는 같은 물건을 더 가까운 곳에서 사실 수도 있습니다.',
        en: 'Six things that make the cards easier to cook from. Each link opens an Amazon search — if you can find the same thing nearer home, that is just as good.'
      },
      items: [
        {
          q: 'korean stone pot dolsot', em: '🍲',
          name: { ko: '돌솥 (뚜껑 포함)', en: 'Dolsot stone bowl' },
          desc: {
            ko: '비빔밥과 된장찌개를 마지막 한 숟갈까지 뜨겁게. 밥을 눌러 지은 그 맛은 돌솥에서만 납니다.',
            en: 'Bibimbap and doenjang soup, still hot at the last spoon. The crisp rice at the bottom only happens in stone.'
          }
        },
        {
          q: 'bamboo sushi mat', em: '🍙',
          name: { ko: '김발 (김밥발)', en: 'Bamboo sushi / kimbap mat' },
          desc: {
            ko: '김 한 장, 밥 한 줄. 말아 쥐면 단면이 흐트러지지 않습니다. 씻어서 말리면 몇 해를 씁니다.',
            en: 'One sheet of nori, one line of rice. Rolled tight, the slices hold. Rinse and dry it and it lasts years.'
          }
        },
        {
          q: 'gochujang', em: '🌶️',
          name: { ko: '고추장', en: 'Gochujang (Korean chilli paste)' },
          desc: {
            ko: '비빔밥 양념장과 떡볶이 양념의 바탕. 한 통 사 두면 찬장에서 몇 달을 갑니다.',
            en: 'The base of bibimbap sauce and tteokbokki sauce. One tub keeps for months in the cupboard.'
          }
        },
        {
          q: 'korean sesame oil', em: '🥣',
          name: { ko: '참기름', en: 'Toasted sesame oil' },
          desc: {
            ko: '마지막에 한 바퀴. 같은 나물도 냄새가 달라집니다. 들기름과는 따로 두세요.',
            en: 'A turn of the bottle at the end, and the same namul smells different. Keep it apart from perilla oil.'
          }
        },
        {
          q: 'korean chopsticks spoon set', em: '🥢',
          name: { ko: '스테인리스 수저 세트', en: 'Stainless chopsticks & spoon set' },
          desc: {
            ko: '젓가락 끝이 넓적한 한국식. 수저 한 벌이면 반찬 여섯 접시도 거뜬합니다.',
            en: 'Korean chopsticks are flat and wide at the tip, made for banchan. One set each is all a table needs.'
          }
        },
        {
          q: 'airtight food storage containers', em: '🧊',
          name: { ko: '밀폐용기 세트', en: 'Airtight container set' },
          desc: {
            ko: '김치, 장아찌, 손질해 둔 채소까지. 냄새가 새지 않고 국물이 넘치지 않는 것이 좋습니다.',
            en: 'Kimchi, jangajji, cut vegetables — the kind that keeps the smell in and the brine off the shelf.'
          }
        }
      ]
    },

    /* ── korea-travel — 떠나기 전에 챙기는 다섯 가지 ── */
    travel: {
      title: {
        ko: '떠나기 전에 챙기면 좋은 것',
        en: 'Worth packing before you fly',
        ja: '韓国へ行く前に用意しておきたいもの',
        zh: '出发前值得准备的东西'
      },
      lead: {
        ko: '한국 여행에서 실제로 자주 쓰는 다섯 가지만 골랐습니다. 아래 링크는 아마존 검색으로 열립니다. 이미 있는 것은 그대로 가져오시면 되고, 도착한 뒤 편의점이나 다이소에서 사는 편이 나은 것도 있습니다.',
        en: 'Five things that earn their place in a Korea trip. Each link opens an Amazon search — bring what you already own, and some of this is cheaper to pick up once you land.',
        ja: '韓国旅行で実際によく使う五つだけを選びました。リンクはAmazonの検索に開きます。すでにお持ちのものはそのままで十分です。',
        zh: '只挑了五样在韩国旅行里真正常用的东西。链接会打开亚马逊搜索；已经有的直接带去就够了。'
      },
      items: [
        {
          q: 'universal travel adapter', em: '🔌',
          name: { ko: '멀티 전원 어댑터', en: 'Universal travel adapter', ja: 'マルチ電源アダプター', zh: '多功能电源转换插头' },
          desc: {
            ko: '한국 콘센트는 220V에 둥근 두 구멍(C/F). 하나면 어느 나라 플러그든 꽂힙니다.',
            en: 'Korean sockets are 220V with two round holes (type C/F). One of these takes any plug you arrive with.',
            ja: '韓国のコンセントは220V・丸い二穴（C/F）。一つあればどの国のプラグでも使えます。',
            zh: '韩国插座是220V、两个圆孔（C/F型）。一个就能插上你带来的任何插头。'
          }
        },
        {
          q: 'packing cubes', em: '🧳',
          name: { ko: '패킹 큐브 세트', en: 'Packing cube set', ja: 'パッキングキューブ', zh: '行李收纳袋' },
          desc: {
            ko: '가방 안에서 옷이 흐트러지지 않게. 입은 옷과 안 입은 옷을 나누기도 쉬워집니다.',
            en: 'Keeps clothes from turning into a pile, and makes it easy to separate worn from clean on the way home.',
            ja: 'バッグの中で服が崩れません。着た服と着ていない服を分けるのも簡単です。',
            zh: '衣服不会在箱里散成一团，也方便把穿过的和没穿的分开。'
          }
        },
        {
          q: 'power bank 10000mah', em: '🔋',
          name: { ko: '보조배터리 · 10,000mAh', en: 'Power bank, 10,000mAh', ja: 'モバイルバッテリー 10,000mAh', zh: '移动电源 10,000mAh' },
          desc: {
            ko: '지도와 번역 앱을 하루 종일 켜 두면 배터리가 먼저 떨어집니다. 10,000mAh면 하루는 넉넉합니다.',
            en: 'Maps and a translation app all day empty a phone before dinner. 10,000mAh covers a full day out.',
            ja: '地図と翻訳を一日中使うと、夕方前に電池が尽きます。10,000mAhあれば一日もちます。',
            zh: '地图和翻译开一整天，手机撑不到晚饭。10,000mAh 够用一整天。'
          }
        },
        {
          q: 'travel toiletry pouch', em: '🧴',
          name: { ko: '여행 파우치 (세면·케이블)', en: 'Travel pouch for toiletries & cables', ja: 'トラベルポーチ（洗面・ケーブル）', zh: '旅行洗漱/线材收纳包' },
          desc: {
            ko: '호텔 욕실과 가방 속을 나눠 두면 아침이 빨라집니다. 젖은 것도 따로 담기고요.',
            en: 'One for the bathroom, one for the cables, and mornings stop costing twenty minutes.',
            ja: '洗面用具とケーブルを分けておくと朝が早くなります。濡れたものも別にできます。',
            zh: '洗漱用品和充电线分开装，早上能省下二十分钟，湿的也能单独放。'
          }
        },
        {
          q: 'korea travel guide book', em: '📖',
          name: { ko: '한국 여행 가이드북', en: 'A Korea travel guidebook', ja: '韓国旅行ガイドブック', zh: '韩国旅行指南书' },
          desc: {
            ko: '지도 앱이 있어도 책 한 권은 계획 없이 넘기기 좋습니다. 서울·부산·제주를 담은 최신판으로.',
            en: 'A map app is faster, but a book is better for an evening with no plan — and for the towns between the cities.',
            ja: '地図アプリは速いけれど、予定のない夜にめくるのは紙の本です。',
            zh: '地图 App 更快，但没有计划的夜晚，翻书更好。'
          }
        }
      ]
    },


    /* ── singapore-travel — 열대의 햇빛과 오후 소나기, 오래 걷는 하루 ── */
    singapore: {
      title: {
        ko: '싱가포르에서 쓸 것',
        en: 'Worth packing for Singapore',
        ja: 'シンガポールで使うもの',
        zh: '去新加坡用得上的东西'
      },
      lead: {
        ko: '열대의 햇빛과 오후 소나기, 하루 만 보도 십 킬로미터를 걷는 여행을 기준으로 여섯 가지만 골랐습니다. 링크는 아마존 검색으로 열립니다. 이미 있는 것은 그대로 가져오셔도 충분합니다.',
        en: 'Six things chosen for tropical sun, afternoon showers and ten-kilometre walking days. Each link opens an Amazon search — bring what you already own.',
        ja: '熱帯の日差しと午後のスコール、一日に十キロ歩く旅を基準に六つだけ選びました。リンクはAmazonの検索に開きます。すでにお持ちのものはそのままで十分です。',
        zh: '按热带的日晒、午后阵雨和一天走十公里的行程，只挑了六样。链接会打开亚马逊搜索；已经有的直接带去就够。'
      },
      items: [
        {
          q: 'UK type G travel adapter', em: '🔌',
          name: { ko: '영국식 3구 어댑터 (G타입)', en: 'UK Type G travel adapter', ja: '英国式3ピン変換プラグ（Gタイプ）', zh: '英标三脚转换插头（G型）' },
          desc: {
            ko: '싱가포르 콘센트는 영국식 3구(G)에 230V입니다. 한국 플러그는 그대로 꽂히지 않으니 이 하나가 먼저 필요합니다.',
            en: 'Singapore sockets are UK Type G at 230V. A Korean or European plug will not fit, so this is the first thing to pack.',
            ja: 'シンガポールのコンセントは英国式3ピン（G）の230V。韓国やヨーロッパのプラグはそのままでは入らないので、これが第一に必要です。',
            zh: '新加坡插座是英标三脚（G型）230V，韩国或欧洲插头插不进去，这个要最先准备。'
          }
        },
        {
          q: 'portable handheld fan rechargeable', em: '🌀',
          name: { ko: '휴대용 선풍기', en: 'Rechargeable handheld fan', ja: '携帯扇風機', zh: '便携小风扇' },
          desc: {
            ko: '낮 31도, 습도 80%의 거리를 걷다 보면 작은 바람 하나가 하루를 바꿉니다. 목에 거는 형이 양손이 자유로워 좋습니다.',
            en: 'Walking a 31°C street at 80% humidity, a small breeze changes the day. A neck-hanging one keeps both hands free.',
            ja: '31度・湿度80%の道を歩くと、小さな風が一日を変えます。首かけ式なら両手が空きます。',
            zh: '31度、湿度80%的街上走一会儿，一点风就能救一天。挂脖式能空出双手。'
          }
        },
        {
          q: 'UV protection umbrella parasol', em: '🌂',
          name: { ko: '양산 (자외선 차단)', en: 'UV parasol', ja: '日傘（UVカット）', zh: '防晒伞' },
          desc: {
            ko: '우산 겸용이면 오후 소나기도 함께 막습니다. 접이식이 가방에 들어가기 좋습니다.',
            en: 'A UV parasol that also stops the afternoon shower; a folding one fits in a day bag.',
            ja: '雨にも使えるUV日傘なら午後のスコールも防げます。折りたたみがバッグに入れやすい。',
            zh: '能挡雨的防晒伞连午后阵雨一起解决，折叠款好放包里。'
          }
        },
        {
          q: 'waterproof phone pouch', em: '📱',
          name: { ko: '방수 휴대폰 파우치', en: 'Waterproof phone pouch', ja: '防水スマホケース', zh: '手机防水袋' },
          desc: {
            ko: '센토사 해변과 갑작스러운 소나기 모두에. 터치가 되는 것을 고르세요.',
            en: 'For Sentosa beaches and sudden showers — pick one you can still touch through.',
            ja: 'セントーサのビーチにも突然のスコールにも。タッチ操作できるものを。',
            zh: '圣淘沙海滩和突如其来的阵雨都用得上，选能触屏的。'
          }
        },
        {
          q: 'power bank 10000mah', em: '🔋',
          name: { ko: '보조배터리 · 10,000mAh', en: 'Power bank, 10,000mAh', ja: 'モバイルバッテリー 10,000mAh', zh: '移动电源 10,000mAh' },
          desc: {
            ko: '지도와 사진, 그랩 호출까지 하루 종일 켜 두면 배터리가 먼저 떨어집니다. 10,000mAh면 하루는 넉넉합니다.',
            en: 'Maps, photos and Grab calls all day empty a phone before dinner. 10,000mAh covers a full day.',
            ja: '地図・写真・Grabの呼び出しを一日中使うと夕方前に電池が尽きます。10,000mAhあれば一日もちます。',
            zh: '地图、拍照、叫 Grab 开一整天，手机撑不到晚饭。10,000mAh 够用一天。'
          }
        },
        {
          q: 'walking shoe insoles cushion', em: '👟',
          name: { ko: '쿠션 깔창', en: 'Cushioned insoles', ja: 'クッション中敷き', zh: '缓震鞋垫' },
          desc: {
            ko: '하루 십 킬로미터를 걷는 코스입니다. 얇은 운동화에 깔창 하나면 발바닥이 덜 아픕니다.',
            en: 'These courses run to ten kilometres a day; one pair of insoles in thin trainers saves the soles of your feet.',
            ja: '一日十キロ歩くコースです。薄いスニーカーに中敷き一枚で足裏が楽になります。',
            zh: '这些路线一天要走十公里，薄底运动鞋加一副鞋垫，脚底会轻松很多。'
          }
        }
      ]
    },
    /* ── vietnam-travel — 더위와 모기, 물놀이와 긴 이동 하루 ── */
    vietnam: {
      title: {
        ko: '베트남에서 바로 쓰는 여섯 가지',
        en: 'Six things worth having in Vietnam',
        ja: 'ベトナムでそのまま使う六つ',
        zh: '去越南用得上的六样'
      },
      lead: {
        ko: '한낮 33도와 습도, 섬 투어의 물놀이, 그리고 두 시간씩 이어지는 이동을 기준으로 여섯 가지만 골랐습니다. 링크는 아마존 검색으로 열립니다. 이미 있는 것은 그대로 가져오셔도 충분합니다.',
        en: 'Six things chosen for 33-degree afternoons, boat days and long transfers. Each link opens an Amazon search — bring what you already own.',
        ja: '昼33度の暑さと湿気、島ツアーの水遊び、二時間続く移動を基準に六つだけ選びました。リンクはAmazonの検索に開きます。すでにお持ちのものはそのままで十分です。',
        zh: '按白天33度的高温与湿度、出海玩水，以及两小时一段的长途移动，只挑了六样。链接会打开亚马逊搜索；已经有的直接带去就够。'
      },
      items: [
        {
          q: 'portable handheld fan rechargeable', em: '🌀',
          name: { ko: '휴대용 선풍기', en: 'Rechargeable handheld fan', ja: '携帯扇風機', zh: '便携小风扇' },
          desc: {
            ko: '한낮의 거리와 야시장에서 작은 바람 하나가 하루를 바꿉니다. 목에 거는 형이 양손이 자유로워 좋습니다.',
            en: 'A small breeze changes an afternoon street or a night market. A neck-hanging one keeps both hands free.',
            ja: '真昼の道や夜市では、小さな風が一日を変えます。首かけ式なら両手が空きます。',
            zh: '正午的街上和夜市里，一点风就能救一天。挂脖式能空出双手。'
          }
        },
        {
          q: 'mosquito repellent spray travel', em: '🦟',
          name: { ko: '모기 기피제', en: 'Mosquito repellent', ja: '虫よけスプレー', zh: '驱蚊喷雾' },
          desc: {
            ko: '해 질 무렵의 강변과 섬에서는 모기가 많습니다. 뎅기열이 있는 지역이니 저녁 외출 전에 뿌리세요.',
            en: 'Riverbanks and islands fill with mosquitoes at dusk. Dengue is present here, so spray before an evening out.',
            ja: '夕方の川辺や島は蚊が多いところです。デング熱のある地域なので、夜出かける前に。',
            zh: '傍晚的河边和海岛蚊子多，这里有登革热，晚上出门前先喷。'
          }
        },
        {
          q: 'water filter bottle travel', em: '💧',
          name: { ko: '정수 필터 물병', en: 'Water filter bottle', ja: '浄水ボトル', zh: '滤水水瓶' },
          desc: {
            ko: '수돗물은 마시지 않는 나라입니다. 필터 병이 있으면 생수 사는 일이 줄고, 얼음과 물을 걱정하지 않아도 됩니다.',
            en: 'You do not drink the tap water here. A filter bottle cuts down on buying plastic and eases worries about ice and water.',
            ja: '水道水は飲まない国です。浄水ボトルがあれば水を買う回数が減り、氷と水の心配も軽くなります。',
            zh: '这里不喝自来水。带滤水水瓶能少买瓶装水，也不用太担心冰块和水。'
          }
        },
        {
          q: 'waterproof phone pouch', em: '📱',
          name: { ko: '방수 휴대폰 파우치', en: 'Waterproof phone pouch', ja: '防水スマホケース', zh: '手机防水袋' },
          desc: {
            ko: '섬 투어와 스노클링, 갑작스러운 스콜 모두에. 터치가 되는 것을 고르세요.',
            en: 'For island tours, snorkelling and sudden downpours — pick one you can still touch through.',
            ja: '島ツアーにもシュノーケリングにも突然のスコールにも。タッチ操作できるものを。',
            zh: '出海、浮潜、突如其来的阵雨都用得上，选能触屏的。'
          }
        },
        {
          q: 'power bank 10000mah', em: '🔋',
          name: { ko: '보조배터리 · 10,000mAh', en: 'Power bank, 10,000mAh', ja: 'モバイルバッテリー 10,000mAh', zh: '移动电源 10,000mAh' },
          desc: {
            ko: '지도와 그랩 호출, 사진까지 하루 종일 켜 두면 배터리가 먼저 떨어집니다. 10,000mAh면 하루는 넉넉합니다.',
            en: 'Maps, Grab calls and photographs all day empty a phone before dinner. 10,000mAh covers a full day.',
            ja: '地図・Grabの呼び出し・写真を一日中使うと夕方前に電池が尽きます。10,000mAhあれば一日もちます。',
            zh: '地图、叫车、拍照开一整天，手机撑不到晚饭。10,000mAh 够用一天。'
          }
        },
        {
          q: 'travel neck pillow eye mask set', em: '😴',
          name: { ko: '여행 목베개 세트', en: 'Travel neck pillow set', ja: 'トラベルネックピローセット', zh: '旅行颈枕套装' },
          desc: {
            ko: '하노이에서 하롱베이까지, 호치민에서 메콩까지 왕복 서너 시간입니다. 버스와 배에서 이 한 가지가 다릅니다.',
            en: 'Three to four hours each way from Hanoi to Ha Long or Saigon to the Mekong — this is what makes the bus and the boat bearable.',
            ja: 'ハノイからハロン湾、ホーチミンからメコンまで往復三〜四時間。バスと船ではこれが違います。',
            zh: '河内到下龙湾、胡志明到湄公河，来回三四个小时。大巴和船上就差这一件。'
          }
        }
      ]
    },
    /* ── taiwan-travel — 110V 콘센트, 오후 소나기, 오래 걷는 하루 ── */
    taiwan: {
      title: {
        ko: '대만에서 바로 쓰는 다섯 가지',
        en: 'Five things you will use in Taiwan',
        ja: '台湾でそのまま使う五つ',
        zh: '在台湾马上用得上的五样'
      },
      lead: {
        ko: '대만 여행에서 실제로 자주 아쉬운 것만 골랐습니다. 아래 링크는 아마존 검색으로 열립니다. 이미 있는 것은 그대로 가져오시면 되고, 편의점에서 사는 편이 나은 것도 있습니다.',
        en: 'Only the things a Taiwan trip actually misses. Each link opens an Amazon search — bring what you already own, and some of it is cheaper at a convenience store once you land.',
        ja: '台湾旅行で実際に困りやすいものだけを選びました。リンクはAmazonの検索に開きます。すでにお持ちのものはそのままで十分です。',
        zh: '只挑了台湾旅行里真正会缺的东西。链接会打开亚马逊搜索；已经有的直接带去就够了。'
      },
      items: [
        {
          q: 'japan taiwan travel plug adapter type a', em: '🔌',
          name: { ko: '110V 돼지코 어댑터 (A타입)', en: '110V plug adapter (type A)', ja: '110V変換プラグ（Aタイプ）', zh: '110V转换插头（A型）' },
          desc: {
            ko: '대만 콘센트는 일본과 같은 110V 두 구멍(A)입니다. 한국 둥근 플러그는 그대로는 안 들어가니 하나 챙기세요.',
            en: 'Taiwan uses the same 110V two-flat-pin socket as Japan. A round Korean or European plug will not fit without one of these.',
            ja: '台湾のコンセントは日本と同じ110Vの平たい二穴（Aタイプ）。丸いプラグはそのままでは入りません。',
            zh: '台湾插座和日本一样是110V两脚扁孔（A型）。圆头插头不转换就插不进去。'
          }
        },
        {
          q: 'taiwan esim travel data', em: '📶',
          name: { ko: 'eSIM · 포켓 와이파이', en: 'eSIM or pocket Wi-Fi', ja: 'eSIM・ポケットWi-Fi', zh: 'eSIM / 随身Wi-Fi' },
          desc: {
            ko: '지도와 번역, 택시 호출을 하루 종일 씁니다. eSIM이면 공항에서 줄 서지 않고 내려서 바로 켤 수 있어요.',
            en: 'Maps, translation and ride-hailing all day. An eSIM is on before you leave the plane — no queue at the airport.',
            ja: '地図と翻訳、タクシー呼び出しを一日中使います。eSIMなら空港で並ばず、降りてすぐ使えます。',
            zh: '地图、翻译、叫车要用一整天。eSIM 不用在机场排队，落地就能用。'
          }
        },
        {
          q: 'walking shoe insoles cushion', em: '👟',
          name: { ko: '쿠션 깔창', en: 'Cushioned insoles', ja: 'クッション中敷き', zh: '缓震鞋垫' },
          desc: {
            ko: '하루 코스는 8~12킬로미터를 걷습니다. 지우펀 계단과 야시장 골목이 특히 발바닥에 옵니다.',
            en: 'A day course walks eight to twelve kilometres; the Jiufen steps and night-market lanes are hardest on the soles.',
            ja: '一日コースは8〜12km歩きます。九份の階段と夜市の路地が特に足裏にきます。',
            zh: '一天路线要走八到十二公里，九份的台阶和夜市巷子最伤脚底。'
          }
        },
        {
          q: 'folding UV umbrella windproof', em: '🌂',
          name: { ko: '접이식 양산 겸 우산', en: 'Folding UV umbrella', ja: '折りたたみUV日傘', zh: '折叠防晒伞' },
          desc: {
            ko: '대만은 5~9월 햇빛이 강하고, 북부는 겨울에도 비가 잦습니다. 하나로 둘을 막는 접이식이 좋습니다.',
            en: 'Taiwan’s sun is fierce from May to September, and the north rains in winter too. One folding umbrella covers both.',
            ja: '台湾は5〜9月の日差しが強く、北部は冬も雨が多いです。一つで両方に効く折りたたみが便利。',
            zh: '台湾五月到九月日头很毒，北部冬天也多雨。一把折叠伞两样都能挡。'
          }
        },
        {
          q: 'power bank 10000mah', em: '🔋',
          name: { ko: '보조배터리 · 10,000mAh', en: 'Power bank, 10,000mAh', ja: 'モバイルバッテリー 10,000mAh', zh: '移动电源 10,000mAh' },
          desc: {
            ko: '지도·사진·번역을 하루 종일 켜 두면 저녁 전에 배터리가 떨어집니다. 10,000mAh면 하루는 넉넉합니다.',
            en: 'Maps, photographs and translation on all day empty a phone before dinner. 10,000mAh covers a full day.',
            ja: '地図・写真・翻訳を一日中使うと夕方前に電池が尽きます。10,000mAhあれば一日もちます。',
            zh: '地图、拍照、翻译开一整天，手机撑不到晚饭。10,000mAh 够用一天。'
          }
        }
      ]
    },
    /* ── playground — 인쇄한 도안에 직접 칠하고 쓰는 도구 ── */
    /* ── japan-travel — 일본 하루 코스, 떠나기 전에 ── */
    japan: {
      title: {
        ko: '일본에서 바로 쓰는 다섯 가지',
        en: 'Five things you will use in Japan',
        ja: '日本でそのまま使う五つ',
        zh: '在日本马上用得上的五样'
      },
      lead: {
        ko: '일본 여행에서 실제로 자주 아쉬운 것만 골랐습니다. 아래 링크는 아마존 검색으로 열립니다. 이미 있는 것은 그대로 가져오시면 되고, 편의점이나 100엔숍에서 사는 편이 나은 것도 있습니다.',
        en: 'Only the things a Japan trip actually misses. Each link opens an Amazon search — bring what you already own, and some of it is cheaper at a convenience store or a 100-yen shop once you land.',
        ja: '日本旅行で実際に困りやすいものだけを選びました。リンクはAmazonの検索に開きます。すでにお持ちのものはそのままで十分です。',
        zh: '只挑了日本旅行里真正会缺的东西。链接会打开亚马逊搜索；已经有的直接带去就够了。'
      },
      items: [
        {
          q: 'japan travel plug adapter type a', em: '🔌',
          name: { ko: '일본 110V 돼지코 어댑터', en: 'Japan 100V plug adapter (type A)', ja: '日本100V変換プラグ（Aタイプ）', zh: '日本110V转换插头（A型）' },
          desc: {
            ko: '일본 콘센트는 100V에 납작한 두 구멍(A). 한국 둥근 플러그(C/F)는 그대로는 안 들어가니 하나 챙기세요.',
            en: 'Japanese sockets are 100V with two flat pins (type A). A round Korean or European plug will not fit without one of these.',
            ja: '日本のコンセントは100V・平たい二穴（Aタイプ）。丸いプラグはそのままでは入りません。',
            zh: '日本插座是100V、两个扁孔（A型）。圆头插头不转换就插不进去。'
          }
        },
        {
          q: 'coin purse wallet', em: '👛',
          name: { ko: '동전지갑', en: 'Coin purse', ja: '小銭入れ', zh: '零钱袋' },
          desc: {
            ko: '일본은 아직 동전이 많습니다. 100엔·500엔이 쌓이면 지갑이 무거워지니 작은 지갑 하나를 따로.',
            en: 'Japan still runs on coins, and ¥100 and ¥500 pile up fast. A separate small purse keeps the wallet light.',
            ja: '日本はまだ小銭が多い国です。100円・500円がたまると財布が重くなります。',
            zh: '日本还是硬币多，100日元、500日元很快堆起来，单独一个零钱袋会轻松很多。'
          }
        },
        {
          q: 'japan esim pocket wifi', em: '📶',
          name: { ko: 'eSIM · 포켓 와이파이', en: 'eSIM or pocket Wi-Fi', ja: 'eSIM・ポケットWi-Fi', zh: 'eSIM / 随身Wi-Fi' },
          desc: {
            ko: '지도와 번역을 하루 종일 씁니다. eSIM이면 공항에서 줄 서지 않고 내려서 바로 켤 수 있어요.',
            en: 'Maps and translation all day. An eSIM means no queue at the airport — it is on before you leave the plane.',
            ja: '地図と翻訳を一日中使います。eSIMなら空港で並ばず、降りてすぐ使えます。',
            zh: '地图和翻译要用一整天。eSIM 不用在机场排队，落地就能用。'
          }
        },
        {
          q: 'walking shoe insoles', em: '👟',
          name: { ko: '편한 워킹화 깔창', en: 'Insoles for walking shoes', ja: 'ウォーキング用インソール', zh: '步行鞋垫' },
          desc: {
            ko: '하루 코스는 8~12킬로미터를 걷습니다. 신발을 새로 사기보다 깔창 하나로 발이 덜 아픕니다.',
            en: 'A day course walks eight to twelve kilometres. A new insole hurts less than new shoes.',
            ja: '一日コースは8〜12km歩きます。靴を買い替えるよりインソールのほうが足が楽です。',
            zh: '一天路线要走八到十二公里，换个鞋垫比换新鞋更省事。'
          }
        },
        {
          q: 'japanese phrasebook travel', em: '📖',
          name: { ko: '일본어 미니 회화북', en: 'A small Japanese phrasebook', ja: '小さな日本語会話帖', zh: '日语小会话书' },
          desc: {
            ko: '역·시장·료칸에서 한 마디면 충분할 때가 많습니다. 화면보다 종이가 빠른 순간이 있어요.',
            en: 'At stations, markets and ryokan, one line often does it — and paper is sometimes faster than a screen.',
            ja: '駅や市場、旅館では一言で足りることが多いです。画面より紙が速い瞬間もあります。',
            zh: '在车站、市场、旅馆，一句话常常就够了，有时候纸比屏幕更快。'
          }
        }
      ]
    },

    coloring: {
      title: {
        ko: '종이에 직접 칠하고 싶다면',
        en: 'If you would rather colour on paper',
        ja: '紙に塗りたいなら',
        zh: '想在纸上涂色的话'
      },
      lead: {
        ko: '이 놀이터의 색칠은 화면 안에서 끝납니다. 인쇄한 도안에 직접 칠해 보고 싶은 날 쓰는 것들만 골랐습니다. 아래 링크는 아마존 검색으로 열립니다.',
        en: 'The colouring here happens on a screen. These are the real things — pencils, brush pens, a brush and paper — for the pages you print out or draw yourself.',
        ja: 'この遊び場の色塗りは画面の中で終わります。印刷した下絵に実際に塗ってみたい日のための道具だけを選びました。',
        zh: '这里的涂色都在屏幕上完成。下面这些是打印出来自己上色时用的工具。'
      },
      items: [
        {
          q: 'colored pencils set adult coloring', em: '✏️',
          name: { ko: '성인용 컬러링 색연필 세트', en: 'Coloured pencils for adult colouring', ja: '大人の塗り絵用色鉛筆セット', zh: '成人涂色铅笔套装' },
          desc: {
            ko: '기와지붕과 장독대, 늦가을 들판까지 색이 모자라지 않을 만큼. 초록과 갈색이 많은 세트가 좋습니다.',
            en: 'A set with enough greens and browns for hanok roofs, kitchen gardens and late-autumn fields.',
            ja: '瓦屋根、醬缸台、晩秋の野原まで足りる色数。緑と茶色が多いセットが合います。',
            zh: '瓦屋顶、酱缸台、深秋的原野都用得上，绿色和棕色多一点的套装更合适。'
          }
        },
        {
          q: 'watercolor brush pens', em: '🖌️',
          name: { ko: '수채화 붓펜', en: 'Watercolour brush pens', ja: '水彩筆ペン', zh: '水彩笔（自来水笔）' },
          desc: {
            ko: '팔레트 없이 물색을 내는 방법. 붓에 물을 채우고 칠하면 가장자리가 번집니다.',
            en: 'Watercolour without a palette: fill the brush, lay the colour, let it bloom at the edge.',
            ja: 'パレットなしで水彩に。筆に水を含ませて塗ると、縁がにじみます。',
            zh: '不用调色盘：灌水、落色，边缘自己晕开。'
          }
        },
        {
          q: 'calligraphy brush pens', em: '🖋️',
          name: { ko: '캘리그라피 붓펜 세트', en: 'Brush pens for lettering', ja: 'カリグラフィー筆ペンセット', zh: '美术字笔（软笔）套装' },
          desc: {
            ko: '스케치 스튜디오의 캘리그라피 가이드에 쓰는 펜. 작은 한글도, 굵은 선도 버티는 촉이 좋습니다.',
            en: 'For the lettering guides in the sketch studio — a tip firm enough for small hangul and thick enough for a stroke.',
            ja: 'スケッチスタジオのカリグラフィーガイド用。小さなハングルも太い線も書ける軸の硬さが使いやすいです。',
            zh: '用来描速写室里的练习格：笔尖要有弹性，小字和粗笔画都写得出来。'
          }
        },
        {
          q: 'korean calligraphy brush set', em: '🖊️',
          name: { ko: '서예 붓 세트', en: 'Sumi ink brush set', ja: '書道筆セット', zh: '书法毛笔套装' },
          desc: {
            ko: '스케치 스튜디오가 흉내 내는 그 붓. 한 번 먹을 먹이고, 손을 떼는 데까지 한 선으로 갑니다.',
            en: 'The brush the sketch studio imitates: loaded once, one line kept, thinning as the hand lifts.',
            ja: 'スケッチスタジオが真似ている筆。一度墨を含ませ、手を上げるまで一筆で。',
            zh: '速写室里模仿的就是这种笔：一次蘸墨，一笔到底。'
          }
        },
        {
          q: 'sketchbook a4', em: '📒',
          name: { ko: 'A4 스케치북 (두꺼운 종이)', en: 'A4 sketchbook, heavier paper', ja: 'A4スケッチブック（厚手）', zh: 'A4 素描本（厚纸）' },
          desc: {
            ko: '물과 먹을 받아도 종이가 울지 않는 것. 200g이 넘으면 더 좋습니다.',
            en: 'Paper that takes water and ink without buckling — 200gsm or more if you can find it.',
            ja: '水と墨を受けても波打たない紙。200g以上だと安心です。',
            zh: '吃得住水和墨、不起皱的纸，200g 以上最好。'
          }
        }
      ]
    }
  };

  /* --------------------------------------------------------------- 도구 */

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function norm(lang) {
    var l = String(lang || '').toLowerCase().split('-')[0];
    return (l === 'ko' || l === 'ja' || l === 'zh') ? l : 'en';
  }

  function pick(obj, lang) {
    if (!obj) return '';
    return obj[lang] || obj.en || obj.ko || '';
  }

  /* 아마존 검색 주소 + 어소시에이트 태그. ASIN 은 쓰지 않습니다. */
  function link(query) {
    return SEARCH + '?k=' + encodeURIComponent(query).replace(/%20/g, '+') + '&tag=' + TAG;
  }

  var CSS = `
.amz{--amz-a:#B4512C;--amz-ink:#3B3540;--amz-mute:#7A7180;--amz-line:#F0E2D6;--amz-card:#fff;
--amz-bg:linear-gradient(160deg,#FFF6EC 0%,#FDF1F3 52%,#EEF7F2 100%);
width:100%;max-width:1080px;margin:34px auto 6px;padding:0 2px;font-family:inherit;color:var(--amz-ink);
text-align:left;line-height:1.6;box-sizing:border-box}
.amz *,.amz *::before,.amz *::after{box-sizing:border-box}
.amz[data-theme="green"]{--amz-a:#2F7A4F;--amz-ink:#22302a;--amz-mute:#6b7f74;--amz-line:#CFE0C9;
--amz-bg:linear-gradient(160deg,#EDF6E8 0%,#F6FAEE 56%,#FFFCF1 100%)}
.amz-in{background:var(--amz-bg);border:1px solid var(--amz-line);border-radius:20px;
padding:17px clamp(13px,2.4vw,22px) 15px;box-shadow:0 14px 34px -30px rgba(90,63,48,.5)}
.amz-kicker{margin:0 0 3px;font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:var(--amz-a)}
.amz-title{margin:0;font-size:17px;font-weight:900;letter-spacing:-.02em;line-height:1.35;color:var(--amz-ink)}
.amz-lead{margin:5px 0 0;font-size:12.4px;line-height:1.7;color:var(--amz-mute);max-width:74ch}
.amz-grid{list-style:none;display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));
gap:8px;margin:13px 0 0;padding:0}
.amz-card{display:flex;flex-direction:column;margin:0;padding:12px 13px 11px;background:var(--amz-card);
border:1px solid var(--amz-line);border-radius:14px;min-width:0}
.amz-em{font-size:17px;line-height:1}
.amz-name{margin-top:3px;font-size:13px;font-weight:800;letter-spacing:-.01em;line-height:1.4;color:var(--amz-ink)}
.amz-desc{margin-top:3px;font-size:11.7px;line-height:1.62;color:var(--amz-mute);flex:1 1 auto;word-break:keep-all}
.amz-go{margin-top:9px;align-self:flex-start;display:inline-flex;align-items:center;gap:4px;
font-size:11.5px;font-weight:800;line-height:1.2;color:var(--amz-a);text-decoration:none;
border-bottom:1px solid rgba(180,81,44,.30);padding:1px 0}
.amz[data-theme="green"] .amz-go{border-bottom-color:rgba(47,122,79,.32)}
.amz-go:hover{border-bottom-color:currentColor}
.amz-go:focus-visible{outline:2px solid var(--amz-a);outline-offset:3px;border-radius:4px}
.amz-go .ar{font-size:12px;opacity:.85}
.amz-note{margin:12px 0 0;padding-top:10px;border-top:1px dashed var(--amz-line);
font-size:10.9px;line-height:1.7;color:var(--amz-mute)}
.amz-disc{display:block;font-weight:700;color:#6F6676}
.amz[data-theme="green"] .amz-disc{color:#5c7166}
@media (max-width:760px){.amz{margin-top:26px}.amz-in{padding:14px 12px 13px;border-radius:18px}
.amz-grid{grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:7px}
.amz-card{padding:11px 11px 10px}.amz-title{font-size:15.5px}.amz-lead{font-size:11.8px}}
@media (max-width:430px){.amz-grid{grid-template-columns:1fr}.amz-desc{font-size:12px}}
@media (prefers-reduced-motion:reduce){.amz-go{transition:none}}
`;

  function inject() {
    if (document.getElementById('amz-styles')) return;
    var st = document.createElement('style');
    st.id = 'amz-styles';
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  /* ------------------------------------------------------------- 그리기 */

  function currentLang(el) {
    var docLang = norm(document.documentElement.getAttribute('lang') || '');
    if (docLang) return docLang;
    return norm(el.getAttribute('data-lang') || 'en');
  }

  function render(lang) {
    var el = document.getElementById('amazon-picks');
    if (!el) return;
    var set = SETS[el.getAttribute('data-set')];
    if (!set) return;
    inject();

    var l = lang ? norm(lang) : currentLang(el);
    var t = TX[l] || TX.en;
    /* 블록 자체의 클래스와 기본 테마 */
    el.classList.add('amz');
    if (!el.getAttribute('data-theme')) el.setAttribute('data-theme', 'warm');

    var title = pick(set.title, l);
    el.setAttribute('role', 'region');
    el.setAttribute('aria-labelledby', 'amz-title');
    el.setAttribute('lang', l === 'zh' ? 'zh-CN' : l);

    var cards = set.items.map(function (it, i) {
      var name = pick(it.name, l);
      var href = link(it.q);
      return '<li class="amz-card">'
        + '<span class="amz-em" aria-hidden="true">' + esc(it.em) + '</span>'
        + '<span class="amz-name">' + esc(name) + '</span>'
        + '<span class="amz-desc">' + esc(pick(it.desc, l)) + '</span>'
        + '<a class="amz-go" href="' + esc(href) + '" target="_blank" rel="sponsored noopener noreferrer"'
        + ' aria-label="' + esc(name + ' — ' + t.cta + ' (' + t.openNew + ')') + '">'
        + '<span>' + esc(t.cta) + '</span><span class="ar" aria-hidden="true">↗</span></a>'
        + '</li>';
    }).join('');

    el.innerHTML = '<div class="amz-in">'
      + '<div class="amz-head">'
      + '<p class="amz-kicker">' + esc(t.kicker) + '</p>'
      + '<h2 class="amz-title" id="amz-title">' + esc(title) + '</h2>'
      + '<p class="amz-lead">' + esc(pick(set.lead, l)) + '</p>'
      + '</div>'
      + '<ul class="amz-grid">' + cards + '</ul>'
      + '<p class="amz-note"><span class="amz-disc">' + esc(t.disclosure) + '</span>' + esc(t.note) + '</p>'
      + '</div>';
  }

  window.AmazonPicks = { render: render, tag: TAG, link: link, sets: SETS };

  /* 페이지에서 언어를 바꾸면 <html lang> 이 바뀝니다 — 그때 같이 다시 그립니다. */
  function watchLang() {
    if (!window.MutationObserver) return;
    var mo = new MutationObserver(function () { render(); });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  }

  function start() {
    if (!document.getElementById('amazon-picks')) return;
    render();
    watchLang();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
