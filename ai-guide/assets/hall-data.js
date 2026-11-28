/* 단비랩 AI 가이드 — 🏛️ 3D AI 종합 체험관 문구 (KR · EN · JP · CN)
   ────────────────────────────────────────────────────────────────
   · assets/hall.js 가 이 파일을 읽어 화면을 그립니다.
   · 3D 공간의 소품 하나가 체험 하나입니다. 소품을 누르면 "대충 말한 한 줄"이
     "제대로 된 프롬프트"와 "AI의 답"으로 바뀌는 과정을 채팅처럼 보여 줍니다.
   · out 은 실제로 타이핑되어 나타나는 답입니다. 너무 길면 지루하므로 6줄 안쪽으로.
   · link 는 「이 주제 더 배우기」로 이어지는 이 사이트 안의 항목(#id)입니다. */

var HALL = {
  ui: {
    ko: {
      title: '🏛️ 3D AI 종합 체험관',
      lead: '로그인도, 카드도, 설치도 없이 여기서 바로. 작은 공간을 빙글 돌려 보고 소품을 톡 누르면, AI 비서가 어떻게 답하는지 실제 채팅처럼 보여 드립니다. 어렵게 배우기 전에 감부터 잡아 보세요.',
      stageAria: '3D AI 비서가 있는 미니어처 공간입니다. 끌어서 돌리고, 소품을 눌러 보세요.',
      hintDrag: '끌어서 360° 돌려 보기 · 두 손가락으로 확대',
      hintTap: '소품이나 아래 칩을 눌러 보세요',
      chipsLabel: '이런 걸 시켜 볼까요?',
      chatMe: '나 — 대충 이렇게 말해도',
      chatAI: 'AI 비서 — 이렇게 정리해 줘요',
      thinking: 'AI가 정리하고 있어요',
      copyPrompt: '이 프롬프트 복사해서 내 AI에 써보기',
      copied: '복사했어요. 쓰시는 AI에 붙여 넣어 보세요',
      copyFail: '길게 눌러 복사해 주세요',
      replay: '다시 보기',
      skip: '전체 보기',
      tryTitle: '직접 한 줄 눌러 보기 (가상 체험)',
      tryPlaceholder: '예: 손님한테 보낼 안내 문자 좀 써줘',
      trySend: '보내기',
      presets: ['인스타에 올릴 소개글 써줘', '계약서 위험한 데만 알려줘', '이 잎이 왜 이러는지 봐줘', '외국인 손님 답장 써줘'],
      note: '이 체험은 실제 AI에 연결하지 않고, 이 페이지 안에 미리 만들어 둔 예시로 답합니다. 입력한 글은 어디에도 저장되거나 전송되지 않습니다.',
      fallbackNote: '이 브라우저에서는 3D 대신 가벼운 버전으로 보여 드립니다. 눌러 보는 기능은 똑같이 동작해요.',
      loading: '3D 공간을 준비하고 있어요…',
      rotateOn: '자동 회전 켜짐',
      rotateOff: '자동 회전 꺼짐',
      reset: '시점 처음으로',
      zoomIn: '확대',
      zoomOut: '축소',
      learnMore: '이 주제 더 배우기',
      myLine: '내가 쓴 한 줄',
      teaserKicker: '이번에 새로 생겼어요',
      teaserLead: '가입하기 전에 먼저 만져 보세요. 소품을 톡 누르면 AI가 어떻게 답하는지 3D 공간에서 바로 보여 드립니다.',
      teaserBullets: ['로그인 없이', '3초면 체험', 'KR · EN · JP · CN'],
      teaserCta: '3D 체험관 들어가기'
    },
    en: {
      title: '🏛️ 3D AI Experience Hall',
      lead: 'No login, no card, no install — just try it here. Spin the little room around, tap a prop, and watch the AI assistant answer like a real chat. Get the feel of it before you learn a single term.',
      stageAria: 'A miniature 3D room with an AI assistant. Drag to turn it, and tap a prop.',
      hintDrag: 'Drag to spin 360° · pinch to zoom',
      hintTap: 'Tap a prop, or a chip below',
      chipsLabel: 'What could you ask?',
      chatMe: 'You — a rough one-liner is fine',
      chatAI: 'AI assistant — here is the tidy version',
      thinking: 'The AI is sorting it out',
      copyPrompt: 'Copy this prompt for your own AI',
      copied: 'Copied. Paste it into the AI you use',
      copyFail: 'Press and hold to copy',
      replay: 'Play again',
      skip: 'Show all',
      tryTitle: 'Try your own one line (simulated)',
      tryPlaceholder: 'e.g. Write a message to my customer',
      trySend: 'Send',
      presets: ['Write a caption for Instagram', 'Which clauses of this lease are risky?', 'Why is this leaf turning yellow?', 'Reply to a foreign customer'],
      note: 'This demo is not connected to a real AI. Answers come from examples built into this page, and nothing you type is stored or sent anywhere.',
      fallbackNote: 'This browser shows the light version instead of 3D. Tapping works exactly the same.',
      loading: 'Setting up the 3D room…',
      rotateOn: 'Auto-rotate on',
      rotateOff: 'Auto-rotate off',
      reset: 'Reset view',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
      learnMore: 'Learn more about this',
      myLine: 'What I typed',
      teaserKicker: 'New on this guide',
      teaserLead: 'Try it before you sign up. Tap a prop and see how an AI answers, right inside a small 3D room.',
      teaserBullets: ['No sign-up', '3 seconds', 'KR · EN · JP · CN'],
      teaserCta: 'Enter the 3D hall'
    },
    jp: {
      title: '🏛️ 3D AI 総合体験ホール',
      lead: 'ログインもカードもインストールも要りません。小さな部屋を回して小物をタップするだけで、AIアシスタントがどう答えるかを本物のチャットのように見せます。覚える前に、まず感覚から。',
      stageAria: 'AIアシスタントのいるミニチュア空間です。ドラッグで回し、小物をタップしてください。',
      hintDrag: 'ドラッグで360°回転 · ピンチで拡大',
      hintTap: '小物か下のチップをタップ',
      chipsLabel: 'こんなことを頼んでみましょう',
      chatMe: '私 — こんな一言でも大丈夫',
      chatAI: 'AIアシスタント — こう整えてくれます',
      thinking: 'AIが整理しています',
      copyPrompt: 'このプロンプトをコピーして自分のAIで使う',
      copied: 'コピーしました。お使いのAIに貼り付けてください',
      copyFail: '長押ししてコピーしてください',
      replay: 'もう一度見る',
      skip: '全部見る',
      tryTitle: '自分の一言を試す（疑似体験）',
      tryPlaceholder: '例：お客様に送る案内文を書いて',
      trySend: '送信',
      presets: ['インスタ用の紹介文を書いて', '契約書の危ない所だけ教えて', 'この葉がなぜこうなるか見て', '外国のお客様への返信を書いて'],
      note: 'この体験は本物のAIには接続していません。このページに用意した例で答えます。入力した内容はどこにも保存・送信されません。',
      fallbackNote: 'このブラウザでは3Dの代わりに軽い版を表示しています。タップの動きは同じです。',
      loading: '3D空間を準備しています…',
      rotateOn: '自動回転オン',
      rotateOff: '自動回転オフ',
      reset: '視点を最初に戻す',
      zoomIn: '拡大',
      zoomOut: '縮小',
      learnMore: 'このテーマをもっと知る',
      myLine: '私が書いた一言',
      teaserKicker: '新しくできました',
      teaserLead: '登録する前に、まず触ってみてください。小物をタップすると、AIがどう答えるかを3D空間ですぐに見せます。',
      teaserBullets: ['ログイン不要', '3秒で体験', 'KR · EN · JP · CN'],
      teaserCta: '3D体験ホールへ'
    },
    cn: {
      title: '🏛️ 3D AI 综合体验馆',
      lead: '不用登录、不用银行卡、不用安装，就在这里试。转动小房间，点一下小物件，AI 助手就会像真实聊天一样回答。先找感觉，再学名词。',
      stageAria: '有 AI 助手的微缩 3D 空间。拖动可旋转，点击小物件试试。',
      hintDrag: '拖动旋转 360° · 双指缩放',
      hintTap: '点小物件，或下面的按钮',
      chipsLabel: '可以这样使唤它',
      chatMe: '我 — 这么说一句就行',
      chatAI: 'AI 助手 — 会这样整理好',
      thinking: 'AI 正在整理',
      copyPrompt: '复制这段提示词，用到自己的 AI 里',
      copied: '已复制，粘贴到你用的 AI 里试试',
      copyFail: '长按复制',
      replay: '再看一遍',
      skip: '全部显示',
      tryTitle: '试试自己写一句（模拟体验）',
      tryPlaceholder: '例：帮我写一条给客人发的通知',
      trySend: '发送',
      presets: ['写一段发到小红书的介绍', '这份合同哪里危险', '这片叶子怎么了', '给外国客人的回信'],
      note: '这个体验没有连接真实 AI，回答来自本页预先准备的示例。你输入的内容不会保存，也不会发送到任何地方。',
      fallbackNote: '此浏览器以轻量版代替 3D 显示，点击功能完全一样。',
      loading: '正在准备 3D 空间…',
      rotateOn: '自动旋转开',
      rotateOff: '自动旋转关',
      reset: '回到最初视角',
      zoomIn: '放大',
      zoomOut: '缩小',
      learnMore: '继续学这个主题',
      myLine: '我写的一句话',
      teaserKicker: '新上线的功能',
      teaserLead: '注册之前先摸一摸。点一下小物件，就能在 3D 空间里看到 AI 怎样回答。',
      teaserBullets: ['无需登录', '3 秒体验', 'KR · EN · JP · CN'],
      teaserCta: '进入 3D 体验馆'
    }
  },

  scenes: [
    {
      id: 'cafe',
      emoji: '☕',
      link: 'small-shop',
      labelY: 1.62,
      kw: ['카페', '홍보', '인스타', '메뉴', '할인', '이벤트', '사장', '가게', '매장', '손님',
        'cafe', 'coffee', 'promo', 'instagram', 'menu', 'discount', 'shop', 'customer',
        'カフェ', 'コーヒー', 'インスタ', '宣伝', 'メニュー', '割引', '店', 'お客',
        '咖啡', '小红书', '宣传', '菜单', '折扣', '店', '客人'],
      name: { ko: '카페·가게 홍보', en: 'Cafe & shop promo', jp: 'カフェ・お店の宣伝', cn: '咖啡店·店铺宣传' },
      tag: { ko: '☕ 메뉴판 앞에서', en: '☕ By the menu board', jp: '☕ メニュー板のそばで', cn: '☕ 在菜单牌前' },
      user: {
        ko: '우리 카페 주말 이벤트 홍보글 좀 써줘. 뻔한 말 말고, 40대 여성 손님이 오고 싶게.',
        en: 'Write a promo post for my cafe weekend event. Not the usual clichés — I want women in their 40s to feel like coming.',
        jp: 'うちのカフェの週末イベントの宣伝文を書いて。ありきたりじゃなくて、40代の女性が来たくなるように。',
        cn: '帮我写我们咖啡店周末活动的宣传，别写太俗，要让 40 多岁的女性顾客想来。'
      },
      prompt: {
        ko: '너는 동네 작은 카페를 10년째 하는 사장님이야. 이번 주말 "아메리카노 2+1, 디저트 20% 할인"을 알리는 인스타그램 캡션을 써 줘.\n· 손님: 30~50대 여성, 조용히 책 읽거나 수다 떨러 오는 분\n· 톤: 광고 티 안 나게, 사장이 직접 쓴 것처럼\n· 길이: 5줄 안쪽, 끝에 해시태그 8개\n· 금지: "최고", "역대급" 같은 과장',
        en: 'You are the owner of a small neighbourhood cafe with ten years behind you. Write an Instagram caption for this weekend\'s "americano 2+1, 20% off dessert" event.\n· Readers: women 30-50, coming to read quietly or to chat\n· Tone: warm, written by the owner, no ad-speak\n· Length: under 5 lines, 8 hashtags at the end\n· Avoid: "best ever", "legendary" and other hype',
        jp: 'あなたは町の小さなカフェを10年続けている店主です。今週末の「アメリカーノ2+1、デザート20%オフ」を知らせるInstagramのキャプションを書いてください。\n・読む人：30〜50代の女性、静かに読書をしたりおしゃべりをしに来る人\n・トーン：広告っぽくなく、店主が自分で書いたように温かく\n・長さ：5行以内、最後にハッシュタグ8個\n・禁止：「最高」「伝説」などの誇張',
        cn: '你是开了十年社区小咖啡店的老板。请写一段 Instagram（小红书）文案，宣传本周末「美式买二送一，甜点八折」。\n· 读者：30~50 岁女性，来安静看书或聊天\n· 语气：不像广告，像老板自己写的，温暖\n· 长度：5 行以内，最后 8 个话题标签\n· 避免：「最棒」「史上最强」这类夸张词'
      },
      out: {
        ko: '🎉 이번 주말, 창가 자리 하나 비워 뒀어요\n\n아메리카노 두 잔이면 한 잔 더, 디저트는 20% 빼 드립니다. 조용히 책 읽기 좋은 오후도, 수다 떨기 좋은 저녁도 다 환영이에요.\n\n토·일 10시~9시. 자리 남겨 둘까요? 댓글 한 줄 주세요 ☕\n\n#안성카페 #공도동네카페 #주말이벤트 #조용한카페 #디저트할인 #아메리카노 #책읽기좋은곳 #동네사랑',
        en: '🎉 This weekend, one window seat is being held for you\n\nTwo americanos and the third is on us; dessert is 20% off. An afternoon for quiet reading or an evening for catching up — both are welcome.\n\nSat-Sun, 10am-9pm. Shall I keep a seat? One comment is enough ☕\n\n#localcafe #weekendevent #quietcafe #dessertdeal #americano #bookandcoffee #neighbourhood #slowafternoon',
        jp: '🎉 今週末、窓際の席をひとつ空けておきました\n\nアメリカーノを2杯頼むと1杯サービス、デザートは20%オフです。静かに読書する午後も、おしゃべりする夜も、どちらも歓迎です。\n\n土・日 10時〜21時。席を取っておきましょうか？コメントひとつで大丈夫です ☕\n\n#安城カフェ #週末イベント #静かなカフェ #デザート割引 #アメリカーノ #読書カフェ #町のカフェ #午後の時間',
        cn: '🎉 这个周末，窗边的位子我留了一个\n\n两杯美式送一杯，甜点八折。想安静看书的午后，想聊天说笑的晚上，都欢迎。\n\n周六日 10:00~21:00。要不要留个位子？留一句评论就够了 ☕\n\n#社区咖啡 #周末活动 #安静的咖啡店 #甜点优惠 #美式咖啡 #看书好去处 #街角小店 #慢下午'
      }
    },
    {
      id: 'doc',
      emoji: '📄',
      link: 'realtor',
      labelY: 1.72,
      kw: ['계약', '계약서', '특약', '임대', '조항', '서류', '부동산', '상가',
        'contract', 'lease', 'clause', 'document', 'rent', 'paper',
        '契約', '条項', '賃貸', '書類', '不動産',
        '合同', '条款', '租赁', '文件', '房产'],
      name: { ko: '어려운 계약서', en: 'A lease you cannot read', jp: 'むずかしい契約書', cn: '看不懂的合同' },
      tag: { ko: '📄 책상 위 서류', en: '📄 Papers on the desk', jp: '📄 机の上の書類', cn: '📄 桌上的文件' },
      user: {
        ko: '이 임대차 계약서 특약이 무슨 말인지 모르겠어. 위험한 데만 짚어 줘.',
        en: 'I do not understand the special terms in this lease. Just point out the risky parts.',
        jp: 'この賃貸契約の特約が何を言っているのかわかりません。危ない所だけ教えて。',
        cn: '这份租赁合同的特别条款我看不懂，只把危险的地方告诉我就行。'
      },
      prompt: {
        ko: '아래는 상가 임대차 계약서의 특약 조항이야. 법률 자문이 아니라 이해를 돕는 정리라고 먼저 밝히고, ① 돈을 더 낼 수 있는 조항 ② 나중에 문제가 될 조항 ③ 서명 전에 집주인에게 물어볼 질문 순서로 정리해 줘. 어려운 말은 쉬운 말로 바꾸고, 조항 번호를 꼭 함께 적어 줘.\n\n[특약 조항 붙여넣기]',
        en: 'Below are the special clauses of a commercial lease. Say first that this is not legal advice but a plain-language summary, then list ① clauses that could cost me more money ② clauses that may cause trouble later ③ questions to ask the landlord before signing. Replace hard wording with plain words and always cite the clause number.\n\n[Paste the clauses]',
        jp: '以下は店舗賃貸契約の特約条項です。法律相談ではなく理解のための整理だと最初に明記し、①お金が多くかかる可能性のある条項 ②後で問題になりそうな条項 ③署名前に大家に聞く質問、の順で整理してください。難しい言葉はやさしい言葉に変え、条項番号を必ず添えてください。\n\n[特約条項を貼り付け]',
        cn: '下面是商铺租赁合同的特别条款。请先说明这不是法律意见，只是帮助理解的整理，然后按 ①可能让我多花钱的条款 ②以后容易出问题的条款 ③签约前要问房东的问题 的顺序整理。难的词换成简单的说法，并一定写上条款编号。\n\n[粘贴特别条款]'
      },
      out: {
        ko: '법률 자문이 아니라, 조항을 이해하기 쉽게 정리한 내용입니다.\n\n① 돈이 더 나갈 수 있는 곳\n· 제3조 — 관리비에 "수도·전기 인상분"이 포함되어 있어, 요금이 오르면 추가 부담이 생깁니다.\n\n② 나중에 문제가 될 곳\n· 제5조 — 원상복구 범위가 "퇴거 시 전부"로만 적혀 있어, 인테리어 철거 비용 다툼이 생기기 쉽습니다.\n\n③ 서명 전에 물어볼 것\n1) 관리비에 포함된 항목을 서면으로 받을 수 있나요?\n2) 원상복구는 어디까지인가요? (붙박이장·간판 포함 여부)\n\n※ 금액·기간·자동갱신 조항은 원문을 한 번 더 확인하세요.',
        en: 'A plain-language summary, not legal advice.\n\n① Where money can leak\n· Clause 3 — maintenance fees include "rises in water and electricity", so a rate increase becomes your cost.\n\n② Where trouble may come later\n· Clause 5 — restoration is only described as "everything on leaving", which invites arguments over the cost of removing your fit-out.\n\n③ Ask before signing\n1) Can I have the list of what the maintenance fee covers in writing?\n2) How far does restoration go — do built-in cabinets and the sign count?\n\n※ Check amounts, term and auto-renewal against the original.',
        jp: '法律相談ではなく、条項をわかりやすく整理したものです。\n\n① お金がかさむ可能性\n・第3条 — 管理費に「水道・電気の値上がり分」が含まれており、料金が上がると負担が増えます。\n\n② 後で問題になりそう\n・第5条 — 原状回復が「退去時はすべて」としか書かれておらず、内装の撤去費用でもめやすいです。\n\n③ 署名前に聞くこと\n1）管理費に含まれる項目を書面でもらえますか？\n2）原状回復はどこまでですか？（作り付け棚・看板を含むか）\n\n※ 金額・期間・自動更新の条項は原文でもう一度確認してください。',
        cn: '这不是法律意见，只是把条款讲清楚的整理。\n\n① 可能多花钱的地方\n· 第3条 — 管理费里包含「水电涨价部分」，费率一涨，你的负担就增加。\n\n② 以后容易出问题的地方\n· 第5条 — 恢复原状只写「退租时全部」，装修拆除费用很容易起争执。\n\n③ 签约前要问\n1）管理费包含的项目能给我书面清单吗？\n2）恢复原状到哪一步？（包含固定柜、招牌吗）\n\n※ 金额、期限、自动续约条款请再核对原文。'
      }
    },
    {
      id: 'plant',
      emoji: '🌱',
      link: 'farm',
      labelY: 1.5,
      kw: ['잎', '작물', '화분', '상추', '농사', '병', '벌레', '농장', '식물', '텃밭',
        'plant', 'leaf', 'crop', 'garden', 'farm', 'soil', 'seed',
        '葉', '作物', '鉢', '植物', '農園', '畑',
        '叶子', '作物', '花盆', '植物', '农场', '菜'],
      name: { ko: '작물·화분 상태', en: 'Plants and crops', jp: '作物・鉢の状態', cn: '作物·花盆状态' },
      tag: { ko: '🌱 화분 옆에서', en: '🌱 By the pot', jp: '🌱 鉢のそばで', cn: '🌱 花盆旁边' },
      user: {
        ko: '상추 잎이 노랗게 되고 끝이 탔어. 병인지 벌레인지 모르겠어.',
        en: 'My lettuce leaves are turning yellow and the tips look burnt. I cannot tell if it is disease or bugs.',
        jp: 'レタスの葉が黄色くなって先が焼けたみたい。病気か虫かわからない。',
        cn: '生菜叶子发黄，叶尖像烧焦了，不知道是病害还是虫子。'
      },
      prompt: {
        ko: '나는 안성에서 체험농장을 준비하는 초보 농부야. 상추 아래잎이 노래지고 잎끝이 마르는 상태야. 사진 대신 이렇게 설명할게.\n· 물 주기: 아침에 한 번, 흙이 마르면\n· 위치: 하우스 안, 오후 햇빛이 강함\n· 증상: 아래잎부터 노래짐, 끝이 갈색으로 마름, 벌레는 안 보임\n① 가능한 원인 3가지(가능성 순) ② 오늘 바로 할 일 ③ 일주일 뒤 확인할 점으로 정리해 줘. 확실하지 않은 것은 "확실하지 않음"이라고 표시해 줘.',
        en: 'I am a beginner farmer preparing a pick-your-own farm in Anseong. My lettuce has lower leaves going yellow and dry brown tips. I will describe it instead of sending a photo.\n· Watering: once in the morning, when the soil dries\n· Place: inside a greenhouse, strong afternoon sun\n· Symptoms: lower leaves yellow first, tips dry brown, no insects seen\nGive ① three possible causes in order of likelihood ② something to do today ③ what to check in a week. Mark anything uncertain as "not certain".',
        jp: '私は安城で体験農園を準備している初心者です。レタスの下の葉が黄色くなり、葉先が茶色く乾いています。写真の代わりに説明します。\n・水やり：朝1回、土が乾いたら\n・場所：ハウスの中、午後の日差しが強い\n・症状：下の葉から黄色くなる、葉先が茶色く乾く、虫は見えない\n①考えられる原因3つ（可能性の高い順）②今日すぐやること ③1週間後に確認すること、で整理してください。確実でないものは「確実ではない」と書いてください。',
        cn: '我是在安城准备体验农场的初学者。生菜下面的叶子发黄，叶尖干枯发褐。我用文字描述代替照片。\n· 浇水：早上一次，土干了再浇\n· 位置：大棚内，下午阳光很强\n· 症状：下面叶子先黄，叶尖褐色干枯，没看到虫\n请按 ①可能的三个原因（按可能性排序）②今天马上要做的事 ③一周后要确认的事 整理。不确定的请标「不确定」。'
      },
      out: {
        ko: '① 가능한 원인 (가능성 순)\n1) 물 부족 + 강한 오후 햇빛 — 잎끝이 마르는 가장 흔한 이유\n2) 질소 부족 — 아래잎부터 노래지는 전형적인 모습\n3) 과습으로 인한 뿌리 스트레스 — 배수 상태를 확인해 보세요\n※ 사진이 없어 "병"이라고 단정하기는 어렵습니다 (확실하지 않음)\n\n② 오늘 할 일\n· 흙 3cm 속을 손가락으로 확인하고, 말랐으면 저녁에 흠뻑\n· 오후 2~4시 차광막 30%\n\n③ 일주일 뒤 확인\n· 새 잎이 초록으로 나오는지\n· 아래잎 노래짐이 멈췄는지',
        en: '① Possible causes, most likely first\n1) Too little water plus strong afternoon sun — the commonest reason for burnt tips\n2) Nitrogen shortage — yellowing that starts at the bottom is typical\n3) Root stress from overwatering — check drainage\n※ Without a photo I cannot call it disease (not certain)\n\n② Today\n· Check the top 3cm of soil with a finger; if dry, water deeply this evening\n· 30% shade cloth from 2 to 4 p.m.\n\n③ In a week\n· Are new leaves coming out green?\n· Has the yellowing on the lower leaves stopped?',
        jp: '① 考えられる原因（可能性の高い順）\n1）水不足＋午後の強い日差し — 葉先が乾く最もよくある理由\n2）窒素不足 — 下の葉から黄色くなる典型的な姿\n3）水のやりすぎによる根のストレス — 排水を確認してください\n※ 写真がないため「病気」と断定はできません（確実ではない）\n\n② 今日やること\n・土の3cmを指で確認し、乾いていれば夕方にたっぷり\n・午後2〜4時は遮光30%\n\n③ 1週間後の確認\n・新しい葉が緑で出ているか\n・下の葉の黄色が止まったか',
        cn: '① 可能的原因（按可能性排序）\n1）缺水 + 下午强光 — 叶尖干枯最常见的原因\n2）缺氮 — 从下部叶子开始发黄，是很典型的样子\n3）浇水过多导致根部压力 — 请检查排水\n※ 没有照片，不能断定是病害（不确定）\n\n② 今天要做\n· 用手指检查土下 3 厘米，干了就在傍晚浇透\n· 下午 2~4 点遮阴 30%\n\n③ 一周后确认\n· 新叶是否长出绿色\n· 下部叶子的发黄是否停止'
      }
    },
    {
      id: 'memo',
      emoji: '📅',
      link: 'blog-sns',
      labelY: 1.72,
      kw: ['메모', '일정', '할일', '할 일', '정리', '스케줄', '계획', '주간',
        'memo', 'schedule', 'todo', 'to-do', 'note', 'plan', 'week',
        'メモ', '予定', '整理', 'スケジュール', '計画',
        '便签', '日程', '待办', '整理', '计划'],
      name: { ko: '일정·메모 정리', en: 'Notes and schedule', jp: '予定・メモの整理', cn: '日程·笔记整理' },
      tag: { ko: '📅 책상 위 메모', en: '📅 A note on the desk', jp: '📅 机の上のメモ', cn: '📅 桌上的便签' },
      user: {
        ko: '이번 주 할 일이 메모에 엉망으로 적혀 있는데 정리 좀 해줘.',
        en: 'My to-do list for this week is a mess on this note. Can you sort it out?',
        jp: '今週やることがメモにぐちゃぐちゃに書いてある。整理してくれる？',
        cn: '这周的待办在便签上写得乱七八糟，帮我整理一下。'
      },
      prompt: {
        ko: '아래 메모를 정리해 줘. ① 요일별로 나누고 ② 오늘 꼭 해야 할 3가지 ③ 다른 사람에게 맡길 수 있는 일 ④ 돈이 나가는 일(금액 표시)로 나눠 줘. 메모에서 빠진 것 같으면 "확인 필요"로 따로 표시해 줘.\n\n[메모 붙여넣기]',
        en: 'Sort the notes below into ① by day of the week ② the three things to do today ③ things I can hand to someone else ④ things that cost money (with amounts). If something seems missing, mark it "needs checking".\n\n[Paste the note]',
        jp: '下のメモを整理してください。①曜日ごとに分ける ②今日必ずやる3つ ③人に任せられること ④お金が出ていくこと（金額つき）に分けてください。抜けていると思われるものは「要確認」として別に示してください。\n\n[メモを貼り付け]',
        cn: '请整理下面的笔记：①按星期分开 ②今天必须做的三件事 ③可以交给别人的事 ④要花钱的事（写明金额）。如果觉得漏了什么，单独标「需要确认」。\n\n[粘贴笔记]'
      },
      out: {
        ko: '요일별로 정리했어요.\n· 월 — 은행 서류 제출 / 카페 재고 발주\n· 화 — 농장 지원사업 마감 확인\n· 수 — 블로그 3편 예약 발행\n· 목 — 수리 방문 2건 (오전)\n\n오늘 꼭 할 3가지\n1) 은행 서류 — 오늘 마감\n2) 재고 발주 — 내일 배송 맞추려면 오늘\n3) 지원사업 서류 확인 — 확인만이라도\n\n맡길 수 있는 일: 블로그 예약 발행, 카페 청소\n\n돈이 나가는 일: 재고 발주 약 18만원 / 수리 부품 미정\n확인 필요: "지원사업" 마감일이 메모에 없습니다.',
        en: 'Sorted by day\n· Mon — bank documents in / order cafe stock\n· Tue — confirm the farm grant deadline\n· Wed — schedule three blog posts\n· Thu — two repair visits (morning)\n\nToday, three things\n1) Bank documents — due today\n2) Stock order — today, to arrive tomorrow\n3) Grant paperwork — at least confirm it\n\nCan hand over: blog scheduling, cafe cleaning\n\nCosts money: stock order about 180,000 won / repair parts unknown\nNeeds checking: the grant deadline is written nowhere on this note.',
        jp: '曜日ごとに整理しました。\n・月 — 銀行書類の提出／カフェの在庫発注\n・火 — 農園補助金の締切確認\n・水 — ブログ3本の予約投稿\n・木 — 修理訪問2件（午前）\n\n今日必ずやる3つ\n1）銀行書類 — 今日締切\n2）在庫発注 — 明日届けるなら今日\n3）補助金の書類確認 — 確認だけでも\n\n任せられること：ブログの予約投稿、カフェの掃除\n\nお金が出ること：在庫発注 約18万ウォン／修理部品 未定\n要確認：「補助金」の締切日がメモにありません。',
        cn: '按星期整理好了\n· 周一 — 交银行材料／咖啡店进货\n· 周二 — 确认农场补贴截止日\n· 周三 — 预约发布三篇博客\n· 周四 — 两处维修上门（上午）\n\n今天必须做的三件\n1）银行材料 — 今天截止\n2）进货 — 想明天到货就今天下单\n3）补贴材料确认 — 至少先确认\n\n可以交给别人：博客预约发布、咖啡店清洁\n\n要花钱的：进货约 18 万韩元／维修配件 未定\n需要确认：笔记里没有写「补贴」的截止日。'
      }
    },
    {
      id: 'mail',
      emoji: '💬',
      link: 'english',
      labelY: 1.6,
      kw: ['메일', '영어', '답장', '외국', '번역', '문의', '이메일',
        'email', 'english', 'reply', 'translate', 'foreign', 'mail',
        'メール', '英語', '返信', '翻訳', '外国人',
        '邮件', '英文', '回信', '回复', '翻译', '外国'],
      name: { ko: '외국어 답장', en: 'Reply in another language', jp: '外国語の返信', cn: '外语回信' },
      tag: { ko: '💬 우체통 앞에서', en: '💬 By the mailbox', jp: '💬 ポストのそばで', cn: '💬 邮箱旁边' },
      user: {
        ko: '외국인 손님이 영어로 메일을 보냈는데, 답장을 어떻게 써야 할지 모르겠어.',
        en: 'A foreign customer emailed me in English and I do not know how to reply.',
        jp: '外国のお客様から英語でメールが来たけど、返事の書き方がわからない。',
        cn: '外国客人用英文发了邮件，我不知道怎么回。'
      },
      prompt: {
        ko: '너는 영어가 서툰 한국 사장님이야. 아래 외국인 손님 메일을 읽고 ① 정중하지만 짧은 영어 답장(6문장 이내) ② 같은 내용의 한국어 해석 ③ 상대가 다시 물어볼 만한 것 2가지로 정리해 줘. 어려운 단어는 쓰지 말고, 실수가 있어도 예의가 보이게 써 줘.\n\n[받은 메일 붙여넣기]',
        en: 'You are a Korean owner whose English is not strong. Read the customer email below and give ① a polite, short English reply (six sentences at most) ② a Korean translation of the same ③ two things they may ask next. Use simple words, and keep it courteous even if there is a mistake.\n\n[Paste the email]',
        jp: 'あなたは英語が得意ではない韓国の店主です。下の外国のお客様のメールを読み、①丁寧で短い英語の返信（6文以内）②同じ内容の韓国語の意味 ③相手が次に聞きそうなこと2つ、に整理してください。難しい単語は使わず、間違えても礼儀が伝わるように書いてください。\n\n[届いたメールを貼り付け]',
        cn: '你是一位英语不太好的韩国店主。请阅读下面外国客人的邮件，整理成 ①礼貌而简短的英文回信（6 句以内）②同样的中文意思 ③对方可能再问的两件事。不要用难词，即使有错也要让人看出礼貌。\n\n[粘贴收到的邮件]'
      },
      out: {
        ko: '영어 답장 — 그대로 복사해 보내세요\n"Hello Sarah, thank you for your message. Yes, we are open on Saturday from 10 a.m. to 9 p.m. The workshop fee is 30,000 won per person and takes about one hour. Would 2 p.m. work for you? Please let me know and I will save the seats. Best regards, Youngmi"\n\n한국어 해석\n"안녕하세요 Sarah, 메시지 고맙습니다. 네, 토요일은 오전 10시부터 밤 9시까지 엽니다. 체험비는 1인 3만원이고 한 시간쯤 걸립니다. 오후 2시 어떠세요? 알려 주시면 자리를 잡아 두겠습니다."\n\n다시 물어볼 만한 것: 인원 수, 결제 방법',
        en: 'English reply — copy and send as it is\n"Hello Sarah, thank you for your message. Yes, we are open on Saturday from 10 a.m. to 9 p.m. The workshop fee is 30,000 won per person and takes about one hour. Would 2 p.m. work for you? Please let me know and I will save the seats. Best regards, Youngmi"\n\nWhat it says in plain words\nHello Sarah, thank you for your message. Yes, we are open Saturday 10 a.m. to 9 p.m. The workshop is 30,000 won per person and takes about an hour. How about 2 p.m.? Tell me and I will hold the seats.\n\nThey may ask next: how many people, how to pay',
        jp: '英語の返信 — そのままコピーして送れます\n"Hello Sarah, thank you for your message. Yes, we are open on Saturday from 10 a.m. to 9 p.m. The workshop fee is 30,000 won per person and takes about one hour. Would 2 p.m. work for you? Please let me know and I will save the seats. Best regards, Youngmi"\n\n韓国語の意味\n「こんにちはSarah、メッセージありがとうございます。はい、土曜日は午前10時から夜9時まで開けています。体験料は1人3万ウォンで1時間ほどです。午後2時はいかがですか？お知らせいただければ席を取っておきます。」\n\n次に聞かれそうなこと：人数、支払い方法',
        cn: '英文回信 — 直接复制发送\n"Hello Sarah, thank you for your message. Yes, we are open on Saturday from 10 a.m. to 9 p.m. The workshop fee is 30,000 won per person and takes about one hour. Would 2 p.m. work for you? Please let me know and I will save the seats. Best regards, Youngmi"\n\n中文意思\n「Sarah 你好，谢谢你的来信。是的，我们周六上午 10 点到晚上 9 点营业。体验费每人 3 万韩元，大约一小时。下午 2 点可以吗？告诉我，我就把位子留好。」\n\n对方可能再问：人数、付款方式'
      }
    },
    {
      id: 'book',
      emoji: '📚',
      link: 'ebook',
      labelY: 1.52,
      kw: ['책', '전자책', '제목', '소개', '원고', '출판', '표지',
        'ebook', 'book', 'title', 'blurb', 'publish', 'cover',
        '本', '電子書籍', 'タイトル', '紹介', '出版',
        '书', '电子书', '标题', '介绍', '出版'],
      name: { ko: '책 소개·제목', en: 'Book blurb and title', jp: '本の紹介・タイトル', cn: '书稿介绍·标题' },
      tag: { ko: '📚 책 더미 옆', en: '📚 By the book stack', jp: '📚 本の山のそばで', cn: '📚 书堆旁边' },
      user: {
        ko: '전자책 소개글을 쓰는데 첫 문장이 안 나와. 제목도 뻔한 것밖에 생각이 안 나.',
        en: 'I am writing the blurb for my ebook but the first line will not come. Every title I think of sounds the same.',
        jp: '電子書籍の紹介文を書いているけど、最初の一文が出てこない。タイトルもありきたりなものしか浮かばない。',
        cn: '在写电子书介绍，第一句怎么也写不出来，标题也只想到很俗的。'
      },
      prompt: {
        ko: '내 전자책 소개문을 써 줘.\n· 독자: 40~60대, AI를 처음 써 보는 소상공인\n· 내용: 매장 홍보 글, 손님 응대 문자, 계약서 읽기를 AI로 하는 21가지 방법\n· 약속: "읽고 30분 안에 첫 결과물 하나를 만들 수 있다"\n① 제목 3안(자극적이지 않게) ② 첫 문장 3안 ③ 3줄 소개 ④ 살까 망설이는 사람에게 한마디',
        en: 'Write the blurb for my ebook.\n· Readers: small business owners in their 40s-60s using AI for the first time\n· Contents: 21 ways to use AI for shop promo posts, customer messages and reading contracts\n· Promise: "within 30 minutes of reading you will have made your first result"\n① three titles (nothing sensational) ② three opening lines ③ a three-line blurb ④ one line for someone hesitating to buy',
        jp: '私の電子書籍の紹介文を書いてください。\n・読者：40〜60代、AIを初めて使う小規模事業者\n・内容：店の宣伝文、お客様への案内文、契約書読みをAIで行う21の方法\n・約束：「読んで30分以内に最初の成果物を1つ作れる」\n①タイトル3案（刺激的にしない）②書き出し3案 ③3行紹介 ④買うか迷う人への一言',
        cn: '请为我的电子书写介绍。\n· 读者：40~60 岁、第一次用 AI 的小生意经营者\n· 内容：用 AI 写店铺宣传、给客人的短信、读合同的 21 种方法\n· 承诺：「读完 30 分钟内能做出第一个成果」\n①三个标题（不要太刺激）②三个开头句 ③三行介绍 ④对犹豫购买的人说一句'
      },
      out: {
        ko: '① 제목 3안\n1) 《AI에게 일을 맡기는 법 — 사장님을 위한 21가지》\n2) 《말 한 줄로 끝내는 매장 일》\n3) 《처음 쓰는 AI, 오늘 바로 쓰는 21장면》\n\n② 첫 문장 3안\n· "홍보 글 한 편에 두 시간씩 쓰고 계셨나요?"\n· "AI는 어렵지 않습니다. 말 한 줄이면 됩니다."\n· "이 책을 덮을 때쯤, 첫 결과물 하나는 손에 있습니다."\n\n③ 3줄 소개\n매일 반복되는 홍보 글, 손님 문자, 계약서 읽기. 21가지 장면마다 복사해서 바로 쓰는 프롬프트를 담았습니다. AI를 잘하는 사람이 되는 게 아니라, 오늘 한 번 써 보는 책입니다.\n\n④ 망설이는 분께\n"잘 쓰는 사람이 되는 게 목표가 아닙니다. 오늘 한 번 써 보는 것, 그게 전부입니다."',
        en: '① Three titles\n1) Taking Work Off Your Hands — 21 Ways for a Shop Owner\n2) Shop Work in One Sentence — an AI field notebook\n3) My First AI, 21 Scenes I Used Today\n\n② Three opening lines\n· "Have you been spending two hours on one promo post?"\n· "AI is not difficult. One sentence is enough."\n· "By the last page, one finished result is in your hands."\n\n③ Three-line blurb\nPromo posts, customer texts, reading contracts — the chores that repeat every day. Each of the 21 scenes comes with a prompt you can copy and use. This is not a book about becoming good at AI; it is a book about using it once today.\n\n④ For the hesitant\n"The goal is not to be good at it. Using it once today — that is all."',
        jp: '① タイトル3案\n1）『AIに仕事を任せる法 — 店主のための21』\n2）『ひとことで終わる店の仕事』\n3）『はじめてのAI、今日使う21の場面』\n\n② 書き出し3案\n・「宣伝文1本に2時間かけていませんか？」\n・「AIは難しくありません。ひとことで足ります。」\n・「この本を閉じるころ、最初の成果物が手元にあります。」\n\n③ 3行紹介\n毎日くり返す宣伝文、お客様への文面、契約書読み。21の場面ごとにコピーしてすぐ使えるプロンプトを入れました。AIが上手になるための本ではなく、今日一度使うための本です。\n\n④ 迷っている方へ\n「上手になることが目標ではありません。今日一度使うこと、それだけです。」',
        cn: '① 三个标题\n1）《把活交给 AI — 给小店老板的 21 个方法》\n2）《一句话做完店里的事》\n3）《第一次用 AI，今天就能用的 21 个场景》\n\n② 三个开头\n· 「一条宣传文案，你是不是要写两个小时？」\n· 「AI 并不难，一句话就够了。」\n· 「合上这本书时，第一个成果已经在手里。」\n\n③ 三行介绍\n每天重复的宣传文、给客人的短信、读合同。21 个场景，每个都配了可以复制就用的提示词。这不是一本让你成为 AI 高手的书，而是今天就用一次的书。\n\n④ 给犹豫的人\n「目标不是变厉害，而是今天用一次。就这样。」'
      }
    }
  ],

  /* 어느 소품에도 딱 맞지 않는 한 줄을 보냈을 때 — "AI는 이렇게 되물어요"를 보여 줍니다. */
  generic: {
    prompt: {
      ko: '아래 내 한 줄을 더 좋은 요청으로 바꿔서 결과까지 만들어 줘. 먼저 ① 결과를 어디에 쓸지(인스타·블로그·문자·보고서) ② 누가 볼지 ③ 길이와 말투를 정하고 시작해 줘. 내가 말하지 않은 것은 지어내지 말고 "확인 필요"라고 표시해 줘.\n\n내 한 줄: [내가 쓴 말]',
      en: 'Turn my one line below into a better request and produce the result. First decide ① where it will be used (Instagram, blog, text message, report) ② who will read it ③ the length and tone. Do not invent anything I did not say; mark it "needs checking".\n\nMy line: [what I wrote]',
      jp: '下の私の一言を、もっと良い依頼に変えて結果まで出してください。まず①どこに使うか（Instagram・ブログ・メッセージ・報告書）②誰が読むか ③長さと口調を決めてから始めてください。私が言っていないことは作らず「要確認」と書いてください。\n\n私の一言：[書いた言葉]',
      cn: '把我下面的一句话改成更好的请求，并直接给出结果。先确定 ①用在哪里（小红书·博客·短信·报告）②谁会看 ③长度和语气，再开始。我没说的不要编，标「需要确认」。\n\n我的一句话：[我写的话]'
    },
    out: {
      ko: '좋아요, 한 줄만으로도 충분해요. 이렇게 한 번만 더 붙여 주면 답이 확 좋아집니다.\n\n① 어디에 쓸지 — 인스타 · 블로그 · 문자 · 보고서\n② 누가 볼지 — 손님 · 거래처 · 가족\n③ 길이와 말투 — 3줄 · 존댓말 · 광고 티 없이\n\n예: "인스타에 올릴 3줄 소개, 40대 손님에게, 광고 같지 않게"\n\n그리고 주민등록번호·계좌번호·손님 연락처는 넣지 마세요. 이름은 "김○○"처럼 가려도 됩니다.',
      en: 'Good — one line is already enough. Add just this once and the answer gets much better.\n\n① Where it will be used — Instagram · blog · text · report\n② Who reads it — customers · suppliers · family\n③ Length and tone — 3 lines · polite · no ad-speak\n\nExample: "A 3-line intro for Instagram, for customers in their 40s, not salesy"\n\nAnd leave out ID numbers, bank accounts and customer phone numbers. A name can be written as "Ms. K".',
      jp: 'いいですね、一言だけでも十分です。もう一度これだけ足すと答えがぐっと良くなります。\n\n① どこに使うか — Instagram・ブログ・メッセージ・報告書\n② 誰が読むか — お客様・取引先・家族\n③ 長さと口調 — 3行・丁寧・広告っぽくなく\n\n例：「Instagramに載せる3行紹介、40代のお客様へ、宣伝っぽくなく」\n\nそして住民番号・口座番号・お客様の連絡先は入れないでください。名前は「キム○○」のように伏せても大丈夫です。',
      cn: '很好，一句话就够了。再多加这一句，回答会好很多。\n\n① 用在哪里 — 小红书 · 博客 · 短信 · 报告\n② 谁会看 — 客人 · 合作方 · 家人\n③ 长度和语气 — 三行 · 客气 · 不像广告\n\n例：「发小红书的 3 行介绍，给 40 多岁的客人，别像广告」\n\n还有，身份证号、账号、客人电话都不要写进去。名字可以写成「金○○」。'
    }
  }
};
