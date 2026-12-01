/* 단비랩 AI 가이드 — 🛠️ AI LIFE STUDIO (생활형 AI 도구 7종)
   ────────────────────────────────────────────────────────────────
   · 블로그 제목 · 쇼츠 대본 · 여행 일정 · 전자책 목차 · 이미지 프롬프트
     · 사업계획서 PSST · AI 교육 자료 — 일곱 가지 도구가 재료를 받아
     브라우저 안에서 바로 결과와 'AI에게 더 시킬 프롬프트'를 만듭니다.
   · 서버도 로그인도 API 키도 쓰지 않습니다. 입력한 글은 이 화면 안에서만
     쓰이고 어디로도 보내지 않으며 저장하지도 않습니다(새로 고치면 사라집니다).
   · 앱(app.js)이 #studio 로 그릴 때 window.DanbiStudio.render(lang, sub) 를 부릅니다.
     첫 화면 카드는 teaser(lang) 로 들어갑니다. */
(function () {
  'use strict';

  var LANGS = ['ko', 'en', 'jp', 'cn'];
  var state = { tool: 'blog', vals: {}, res: {} };

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function pick(o, lang) { return (o && (o[lang] || o.en || o.ko)) || ''; }
  function L4(ko, en, jp, cn) { return { ko: ko, en: en, jp: jp, cn: cn }; }
  function fill(tpl, map) {
    return String(tpl).replace(/\{(\w+)\}/g, function (m, k) {
      return (map[k] != null && map[k] !== '') ? map[k] : m;
    });
  }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function T(lang) { return TX[lang] || TX.en; }

  /* ───────── 화면 문구 (KR · EN · JP · CN) ───────── */
  var TX = {
    ko: {
      nav: 'AI LIFE STUDIO', navSub: '생활형 AI 도구 7종', navCount: '7종 무료',
      kicker: '단비랩 무료 도구 · 회원가입 없음',
      title: '🛠️ AI LIFE STUDIO',
      lead: '일곱 가지 생활 도구에 재료를 넣으면, 바로 쓸 수 있는 결과와 복사할 프롬프트가 나옵니다. 글쓰기·영상·여행·책·이미지·사업계획·강의까지 — 여기서 뼈대를 잡고 AI에게 마무리를 맡기세요.',
      chips: ['도구 7종', '입력 즉시 결과', '복사되는 프롬프트', '무료 · 회원가입 없음'],
      teaserKick: '새로 생긴 무료 도구',
      teaserTitle: '🛠️ AI LIFE STUDIO — 생활형 AI 도구 7종',
      teaserLead: '블로그 제목부터 쇼츠 대본, 여행 일정, 전자책 목차, 이미지 프롬프트, 사업계획서, 강의안까지. 재료만 넣으면 결과와 프롬프트가 바로 나옵니다.',
      teaserCta: '도구 열어 보기',
      teaserBullets: ['블로그 제목', '쇼츠 대본', '여행 일정', '책 목차', '이미지 프롬프트', '사업계획서', '강의안'],
      formTitle: '① 재료 넣기',
      formHint: '값을 고르고 ‘결과 만들기’를 누르면 바로 아래에 나옵니다.',
      outTitle: '② 결과와 프롬프트',
      run: '✨ 결과 만들기',
      sample: '예시로 채워 보기',
      clear: '지우기',
      emptyTitle: '아직 결과가 없습니다',
      emptyHint: '위에 재료를 넣고 ‘결과 만들기’를 누르세요. 무엇을 넣을지 모르겠으면 ‘예시로 채워 보기’를 먼저 눌러 보세요.',
      needInput: '‘{f}’ 칸을 먼저 적어 주세요.',
      inputNote: '입력한 내용은 이 브라우저 안에서만 쓰이고, 어디로도 보내지 않습니다.',
      copy: '복사', copied: '복사했습니다', copyFail: '복사가 안 되었습니다. 길게 눌러 직접 복사해 주세요.',
      copyAll: '전체 복사',
      promptTitle: '🤖 AI에게 더 시킬 프롬프트',
      promptHint: '아래 프롬프트를 복사해 ChatGPT·Claude·Gemini에 붙여 넣으면 초안이 완성됩니다.',
      openAI: 'AI에서 열기',
      openHint: '프롬프트를 복사한 뒤 열린 화면에 붙여 넣으세요.',
      booksTitle: '📚 이 작업, 책과 강의로 더 깊이 배우기',
      booksLead: '같은 작업을 단비랩 전자책에서 더 자세히 다룹니다.',
      bookStore: '스마트스토어',
      storesTitle: '책 파는 곳',
      guidesTitle: '🧭 이어서 볼 무료 가이드',
      tipsTitle: '이렇게 쓰면 더 좋습니다',
      steps: ['재료 넣기', '결과 만들기', '복사해서 AI에 붙이기'],
      pagesWord: '쪽',
      priceWord: '원',
      done: '만들었습니다',
      again: '값을 바꿔 다시 만들면 새로 나옵니다.',
      langNote: '결과는 지금 고른 언어로 나옵니다.',
      shortsCheck: '내 해설 한 줄 넣기',
      shortsNoteT: '남의 영상을 그대로 올린 것만으로는 도달이 줄 수 있어요',
      shortsNote: '유튜브 쇼츠는 원본을 우선합니다. 남의 영상를 다시 올리거나 기계적으로 변형한 것만으로는 노출이 줄 수 있습니다. 위 대본을 그대로 쓰지 말고, 내가 직접 겪은 일이나 내 해설 한 줄을 꼭 넣어 주세요. 예: “제가 직접 해보니 여기서 3분을 아꼈어요.” 영상 설명과 제목에도 같은 말을 한 줄 넣으면 더 분명해집니다.'
    },
    en: {
      nav: 'AI LIFE STUDIO', navSub: 'Seven everyday AI tools', navCount: '7 free',
      kicker: 'Free tools by DanbiLab · no sign-up',
      title: '🛠️ AI LIFE STUDIO',
      lead: 'Put your ingredients into seven everyday tools and you get a ready-to-use result plus a prompt to copy. Writing, video, travel, books, images, business plans and lesson plans — build the skeleton here, let AI finish it.',
      chips: ['7 tools', 'Instant results', 'Copy-ready prompts', 'Free · no sign-up'],
      teaserKick: 'New free tools',
      teaserTitle: '🛠️ AI LIFE STUDIO — seven everyday AI tools',
      teaserLead: 'Blog titles, Shorts scripts, travel itineraries, ebook outlines, image prompts, business-plan skeletons and lesson plans. Add the ingredients, get the result and the prompt.',
      teaserCta: 'Open the tools',
      teaserBullets: ['Blog titles', 'Shorts script', 'Itinerary', 'Ebook outline', 'Image prompt', 'Business plan', 'Lesson plan'],
      formTitle: '1. Add your ingredients',
      formHint: 'Pick a few values and press Create — the result appears below right away.',
      outTitle: '2. Result and prompt',
      run: '✨ Create',
      sample: 'Fill with an example',
      clear: 'Clear',
      emptyTitle: 'No result yet',
      emptyHint: 'Fill in the fields above and press Create. Not sure what to write? Press “Fill with an example” first.',
      needInput: 'Please fill in “{f}” first.',
      inputNote: 'What you type stays in this browser only. Nothing is sent anywhere.',
      copy: 'Copy', copied: 'Copied', copyFail: 'Copy failed. Please copy it by hand.',
      copyAll: 'Copy all',
      promptTitle: '🤖 A prompt to take it further',
      promptHint: 'Copy this prompt into ChatGPT, Claude or Gemini to finish the work.',
      openAI: 'Open in AI',
      openHint: 'Copy the prompt first, then paste it into the page that opens.',
      booksTitle: '📚 Go deeper with our books',
      booksLead: 'DanbiLab ebooks cover the same work in more detail.',
      bookStore: 'Smart Store',
      storesTitle: 'Where to buy',
      guidesTitle: '🧭 Free guides to read next',
      tipsTitle: 'How to use it well',
      steps: ['Add ingredients', 'Create', 'Copy into your AI'],
      pagesWord: 'pp.',
      priceWord: 'KRW',
      done: 'Created',
      again: 'Change a value and create again for a fresh result.',
      langNote: 'Results appear in the language you selected.',
      shortsCheck: 'Add one line of your own commentary',
      shortsNoteT: 'A re-upload alone can cost you reach',
      shortsNote: 'YouTube Shorts rewards originals. Re-posting someone else\u2019s video, or only mechanically altering it, can reduce how far it travels. Do not publish this script as it stands — add one line you know from doing it yourself. For example: “I tried this and saved three minutes here.” Putting the same line in the title or description makes it clearer still.'
    },
    jp: {
      nav: 'AI LIFE STUDIO', navSub: '暮らしのAIツール7種', navCount: '7種無料',
      kicker: 'DanbiLabの無料ツール · 会員登録なし',
      title: '🛠️ AI LIFE STUDIO',
      lead: '7つの暮らしのツールに材料を入れると、すぐ使える結果とコピーできるプロンプトが出てきます。文章・動画・旅行・本・画像・事業計画・講座まで、骨組みはここで作ってAIに仕上げを任せましょう。',
      chips: ['ツール7種', '入力ですぐ結果', 'コピーできるプロンプト', '無料 · 登録なし'],
      teaserKick: '新しく追加した無料ツール',
      teaserTitle: '🛠️ AI LIFE STUDIO — 暮らしのAIツール7種',
      teaserLead: 'ブログのタイトルからショート動画の台本、旅行日程、電子書の目次、画像プロンプト、事業計画書、講座案まで。材料を入れるだけで結果とプロンプトが出ます。',
      teaserCta: 'ツールを開く',
      teaserBullets: ['ブログ題名', 'ショート台本', '旅行日程', '本の目次', '画像プロンプト', '事業計画', '講座案'],
      formTitle: '① 材料を入れる',
      formHint: '値を選んで「結果を作る」を押すと、すぐ下に出ます。',
      outTitle: '② 結果とプロンプト',
      run: '✨ 結果を作る',
      sample: '例を入れてみる',
      clear: 'クリア',
      emptyTitle: 'まだ結果がありません',
      emptyHint: '上に材料を入れて「結果を作る」を押してください。何を入れればよいか分からないときは「例を入れてみる」から。',
      needInput: '「{f}」を先に入力してください。',
      inputNote: '入力した内容はこのブラウザの中だけで使われ、どこにも送信しません。',
      copy: 'コピー', copied: 'コピーしました', copyFail: 'コピーできませんでした。長押しして手動でコピーしてください。',
      copyAll: 'すべてコピー',
      promptTitle: '🤖 AIにさらに頼むプロンプト',
      promptHint: '下のプロンプトをコピーしてChatGPT・Claude・Geminiに貼り付けると下書きが完成します。',
      openAI: 'AIで開く',
      openHint: 'プロンプトをコピーしてから、開いた画面に貼り付けてください。',
      booksTitle: '📚 この作業を本と講座でもっと深く',
      booksLead: '同じ作業をDanbiLabの電子書でより詳しく扱っています。',
      bookStore: 'スマートストア',
      storesTitle: '本を買える場所',
      guidesTitle: '🧭 次に読む無料ガイド',
      tipsTitle: 'こう使うとよくなります',
      steps: ['材料を入れる', '結果を作る', 'コピーしてAIへ'],
      pagesWord: 'ページ',
      priceWord: 'ウォン',
      done: '作成しました',
      again: '値を変えてもう一度作ると新しくなります。',
      langNote: '結果は選んだ言語で表示されます。',
      shortsCheck: '自分の解説を1行入れる',
      shortsNoteT: '人の動画をそのまま上げるだけでは届きにくくなります',
      shortsNote: 'YouTubeショートはオリジナルを優先します。他の人の動画を再アップしたり、機械的に変形しただけでは表示が減ることがあります。この台本をそのまま出さず、自分が実際にやってみたことや解説を1行入れてください。例:「実際にやってみたら、ここで3分短縮できました」。タイトルや説明にも同じ1行を入れると、もっとはっきりします。'
    },
    cn: {
      nav: 'AI LIFE STUDIO', navSub: '七种生活 AI 工具', navCount: '7 种免费',
      kicker: 'DanbiLab 免费工具 · 无需注册',
      title: '🛠️ AI LIFE STUDIO',
      lead: '把材料放进七种生活工具，马上得到可直接使用的结果和可复制的提示词。写作、视频、旅行、图书、图片、商业计划、课程——在这里搭好骨架，再让 AI 收尾。',
      chips: ['7 种工具', '输入即出结果', '可复制提示词', '免费 · 无需注册'],
      teaserKick: '新增的免费工具',
      teaserTitle: '🛠️ AI LIFE STUDIO — 七种生活 AI 工具',
      teaserLead: '从博客标题到短视频脚本、旅行行程、电子书目录、图片提示词、商业计划书、课程教案。放入材料，即出结果与提示词。',
      teaserCta: '打开工具',
      teaserBullets: ['博客标题', '短视频脚本', '旅行行程', '图书目录', '图片提示词', '商业计划', '课程教案'],
      formTitle: '① 放入材料',
      formHint: '选择数值后按“生成结果”，结果马上出现在下方。',
      outTitle: '② 结果与提示词',
      run: '✨ 生成结果',
      sample: '填入示例',
      clear: '清空',
      emptyTitle: '还没有结果',
      emptyHint: '请在上方填入材料后按“生成结果”。不知道填什么，先按“填入示例”。',
      needInput: '请先填写“{f}”。',
      inputNote: '输入的内容只在当前浏览器中使用，不会发送到任何地方。',
      copy: '复制', copied: '已复制', copyFail: '复制失败，请长按手动复制。',
      copyAll: '全部复制',
      promptTitle: '🤖 让 AI 继续工作的提示词',
      promptHint: '复制下面的提示词，粘贴到 ChatGPT、Claude 或 Gemini，初稿就完成了。',
      openAI: '在 AI 中打开',
      openHint: '先复制提示词，再粘贴到打开的页面。',
      booksTitle: '📚 用图书与课程更深入学习',
      booksLead: '同样的工作在 DanbiLab 电子书里有更详细的讲解。',
      bookStore: '智能商店',
      storesTitle: '购书渠道',
      guidesTitle: '🧭 接着看的免费指南',
      tipsTitle: '这样用更好',
      steps: ['放入材料', '生成结果', '复制到 AI'],
      pagesWord: '页',
      priceWord: '韩元',
      done: '已生成',
      again: '换一个数值再生成，会得到新的结果。',
      langNote: '结果按当前选择的语言显示。',
      shortsCheck: '加上一句自己的解说',
      shortsNoteT: '只是转发别人的视频，反而可能减少推荐',
      shortsNote: 'YouTube 短视频优先原生内容。转载别人的视频，或只做机械式改动，推荐范围可能变小。请不要直接发布上面的脚本，一定加上自己亲身经历过的一件事或一句解说。例如：“我亲自试过，在这里省了3分钟。”标题和简介里也放上同一句，会更清楚。'
    }
  };

  /* ───────── 사이드바·첫 화면이 쓰는 짧은 이름을 앱의 문구 사전에 넣습니다 ───────── */
  (function injectNav() {
    if (typeof UI === 'undefined' || !UI) return;
    LANGS.forEach(function (l) {
      if (!UI[l]) return;
      UI[l].studioNav = T(l).nav;
      UI[l].studioSub = T(l).navSub;
      UI[l].studioCount = T(l).navCount;
    });
  })();

  /* ════════════════════════════════════════════════════════════
     1. 블로그 제목 생성기
     ════════════════════════════════════════════════════════════ */
  var BLOG_TITLES = {
    ko: {
      info: ['{t}, 2026년 기준으로 정리했습니다', '{a} 관점에서 정리한 {t} 핵심 5가지', '{t} 시작하기 전에 확인할 3가지',
        '{t} 한 번에 이해하는 순서 (초보자용)', '{t}, 생각보다 간단합니다 — 준비부터 실전까지', '{t} 할 때 가장 많이 하는 실수 5가지',
        '{t} 체크리스트 — {a}에게 필요한 것만', '{t}: 비용·기간·준비물 한눈에 보기'],
      review: ['{t} 직접 해봤습니다 — {a}의 솔직한 후기', '{t} 3개월 써보고 남은 것과 버린 것', '{t} 해보고 달라진 점 5가지',
        '{t} 솔직 후기: 좋았던 점과 아쉬웠던 점', '{t}, 처음엔 실패했습니다 (두 번째에 달랐던 이유)', '{a}의 {t} 한 달 기록',
        '{t} 비용 공개합니다 — 실제로 쓴 돈', '{t} 다시 한다면 이렇게 할 것 같습니다'],
      curious: ['{t}, 다들 왜 지금 시작할까요?', '{t} 잘하는 사람만 아는 한 가지', '{t} 하기 전에 알았더라면 좋았을 것',
        '{t}에 대해 잘 알려지지 않은 사실', '{t}, 이렇게 하면 결과가 달라집니다', '{t} 시작한 날과 3개월 뒤',
        '{a}에게 {t} — 이렇게 하세요 (대부분 반대로 합니다)', '{t}의 진짜 비용은 얼마일까요?'],
      list: ['{t} 준비물 7가지 (있으면 편한 것까지)', '{t} 5단계 — {a}에게 맞춘 순서', '{t} 할 때 피해야 할 6가지',
        '{t} 초보가 자주 묻는 질문 9가지', '{t} 한 달 계획표: 1주차부터 4주차까지', '{t} 첫 주에 해야 할 일 5가지',
        '{t} 잘하는 사람들의 공통점 7가지', '{t} 실패 사례 5가지와 피하는 법']
    },
    en: {
      info: ['{t}: A 2026 Practical Guide', 'Five Things {a} Should Know About {t}', 'Three Checks Before You Start {t}',
        '{t} Explained in Order (Beginner Friendly)', '{t} Is Simpler Than It Looks: Prep to Practice', 'Five Mistakes People Make With {t}',
        'A {t} Checklist for {a}', '{t}: Cost, Time and What to Prepare'],
      review: ['I Tried {t}: An Honest Review from {a}', '{t} After Three Months: What Stayed, What Went', 'Five Things That Changed After I Tried {t}',
        '{t} Reviewed: What I Liked and What I Did Not', '{t} Failed the First Time. Here Is What Changed', 'One Month of {t}, as {a}',
        'What {t} Really Cost Me', 'If I Started {t} Again, I Would Do This'],
      curious: ['Why Is Everyone Starting {t} Now?', 'The One Thing Good {t} People Know', 'What I Wish I Knew Before {t}',
        'The Part of {t} Nobody Tells You', '{t}: Do This and the Result Changes', '{t} on Day One vs. Three Months Later',
        'If You Are {a}, Do {t} This Way (Most Do the Opposite)', 'What Does {t} Really Cost?'],
      list: ['Seven Things to Prepare for {t}', 'Five Steps to {t} for {a}', 'Six Things to Avoid When Doing {t}',
        'Nine Questions Beginners Ask About {t}', 'A One-Month {t} Plan: Week One to Week Four', 'Five Things to Do in Your First Week of {t}',
        'Seven Habits of People Who Do {t} Well', 'Five {t} Failures and How to Avoid Them']
    },
    jp: {
      info: ['{t}、2026年版の実践ガイド', '{a}が知っておきたい{t}のポイント5つ', '{t}を始める前に確認したい3つ',
        '{t}がよくわかる順番（初心者向け）', '{t}は思ったより簡単です — 準備から実践まで', '{t}でよくある失敗5つ',
        '{a}のための{t}チェックリスト', '{t}：費用・期間・準備するもの'],
      review: ['{t}を実際にやってみました — {a}の正直な感想', '{t}を3か月続けて残ったもの・やめたもの', '{t}をやって変わったこと5つ',
        '{t}の正直レビュー：良かった点と惜しい点', '{t}、最初は失敗しました（2回目に変わった理由）', '{a}が{t}を1か月やってみた記録',
        '{t}にかかったお金を公開します', '{t}をもう一度やるならこうします'],
      curious: ['{t}、みんなはなぜ今始めるのか', '{t}が上手な人だけが知っていること', '{t}を始める前に知っておきたかったこと',
        '{t}についてあまり知られていない事実', '{t}、こうすると結果が変わります', '{t}を始めた日と3か月後',
        '{a}なら{t}はこうする（ほとんどは逆をやっています）', '{t}の本当の費用はいくら？'],
      list: ['{t}の準備物7つ', '{a}のための{t} 5ステップ', '{t}で避けたい6つ',
        '{t}について初心者がよく聞く質問9つ', '{t} 1か月プラン：1週目から4週目まで', '{t}の最初の1週間にやること5つ',
        '{t}が上手な人の共通点7つ', '{t}の失敗例5つと避け方']
    },
    cn: {
      info: ['{t}：2026 年实用指南', '{a}必须知道的{t}五个要点', '开始{t}之前要确认的三件事',
        '一次看懂{t}的顺序（新手版）', '{t}比想象中简单——从准备到实践', '做{t}时最常见的五个错误',
        '给{a}的{t}清单', '{t}：费用、时间、要准备的东西'],
      review: ['我亲自试了{t}——{a}的真实体验', '{t}用了三个月：留下的和放弃的', '试过{t}后改变的五个地方',
        '{t}真实评价：好在哪、差在哪', '{t}第一次失败了（第二次不同的原因）', '{a}做了一个月的{t}记录',
        '{t}到底花了多少钱', '如果重新做{t}，我会这样做'],
      curious: ['{t}，为什么大家现在都开始做？', '{t}做得好的人才知道的一件事', '做{t}之前我希望有人告诉我',
        '关于{t}很少被提到的事实', '{t}，这样做结果会不一样', '{t}开始那天和三个月后',
        '如果你是{a}，{t}要这样做（大多数人反过来做）', '{t}真正的成本是多少？'],
      list: ['{t}要准备的七样东西', '{a}的{t}五个步骤', '做{t}要避免的六件事',
        '{t}新手常问的九个问题', '{t}一个月计划：第一周到第四周', '{t}第一周要做的五件事',
        '{t}做得好的人的七个共同点', '{t}五个失败案例与避免方法']
    }
  };

  var BLOG_BODY_PROMPT = {
    ko: '아래 조건으로 네이버 블로그 글 한 편을 써 주세요.\n\n' +
      '- 주제·키워드: {t}\n- 읽을 사람: {a}\n- 제목: {title}\n- 분량: 1,800~2,200자 (휴대폰에서 8~10번 스크롤)\n' +
      '- 구조: ① 들어가며 3문장 ② 소제목 3개(각 400~600자) ③ 표 1개 또는 체크리스트 ④ 마무리와 다음 글 예고\n' +
      '- 말투: 사람이 경험을 나누듯 자연스럽게. 광고 문구·과장·상투적인 표현은 쓰지 마세요.\n' +
      '- 꼭 넣을 것: 기간이나 숫자가 들어간 실제 예시 1개, 독자가 오늘 바로 해볼 수 있는 행동 1가지\n' +
      '- 맨 끝에 해시태그 10개 (넓은 키워드 5개 + 좁은 키워드 5개)\n\n' +
      '먼저 위 구조대로 목차만 보여 주세요. 제가 "좋아"라고 하면 1번 소제목부터 차례로 써 주세요.',
    en: 'Write one blog post from the brief below.\n\n' +
      '- Topic and keyword: {t}\n- Reader: {a}\n- Title: {title}\n- Length: 900-1,100 words\n' +
      '- Structure: (1) a three-sentence opening, (2) three subheads of 200-300 words each, (3) one table or checklist, (4) a closing with a next-post teaser\n' +
      '- Voice: plain and personal, as if sharing what you learned. No marketing lines or hype.\n' +
      '- Must include: one concrete example with real numbers or dates, and one action the reader can take today\n' +
      '- Finish with ten hashtags (five broad, five specific)\n\n' +
      'Show me the outline first. When I say "good", write section one, then continue one section at a time.',
    jp: '次の条件でブログ記事を1本書いてください。\n\n' +
      '- テーマ・キーワード: {t}\n- 読む人: {a}\n- タイトル: {title}\n- 分量: 2,500〜3,000字\n' +
      '- 構成: ① 導入3文 ② 小見出し3つ（各500〜700字）③ 表1つまたはチェックリスト ④ まとめと次回予告\n' +
      '- 語り口: 経験を分かち合うように自然に。広告的な誇張やありきたりな表現は使わない。\n' +
      '- 必ず入れる: 期間や数字の入った具体例1つ、今日できる行動1つ\n' +
      '- 最後にハッシュタグ10個\n\n' +
      'まず構成だけ見せてください。「いいね」と言ったら1つ目の見出しから順に書いてください。',
    cn: '请按下面的条件写一篇博客文章。\n\n' +
      '- 主题与关键词：{t}\n- 读者：{a}\n- 标题：{title}\n- 篇幅：1,800～2,200 字\n' +
      '- 结构：① 开头三句 ② 三个小标题（各 400～600 字）③ 一个表格或清单 ④ 结尾与下一篇预告\n' +
      '- 语气：像分享亲身经验那样自然，不要广告式夸张和套话。\n' +
      '- 必须有：一个带数字或时间的具体例子，一个读者今天就能做的行动\n' +
      '- 最后加十个话题标签\n\n' +
      '先给我看结构。我说“好”之后，从第一个小标题开始依次写。'
  };

  var BLOG_THUMB = 'A warm editorial photo for a Korean blog post about "{t}", soft natural window light, cream and coral palette, subject on the right, clean empty space on the left for a headline, no text, no letters, no watermark, realistic, fine detail, 16:9';

  var TOOLS = [];

  TOOLS.push({
    id: 'blog', emoji: '📝',
    name: L4('블로그 제목 생성기', 'Blog Title Generator', 'ブログ題名ジェネレーター', '博客标题生成器'),
    sub: L4('주제만 넣으면 제목 8개 + 본문 프롬프트', 'Topic in, eight titles and a body prompt', 'テーマから題名8つと本文プロンプト', '输入主题，得到八个标题与正文提示词'),
    what: L4(
      '주제와 읽을 사람, 글의 성격을 고르면 클릭하고 싶어지는 제목 8개와, 그대로 붙여 넣어 본문을 받을 수 있는 프롬프트를 만들어 드립니다.',
      'Choose a topic, a reader and a style, and you get eight titles worth clicking plus a prompt that writes the body for you.',
      'テーマ・読む人・文章の性格を選ぶと、思わず開きたくなる題名8つと、そのまま貼り付けて本文を書かせるプロンプトを作ります。',
      '选择主题、读者和文章风格，就得到八个让人想点开的标题，以及可直接粘贴生成正文的提示词。'),
    fields: [
      { kind: 'text', id: 'topic', label: L4('주제·키워드', 'Topic or keyword', 'テーマ・キーワード', '主题或关键词'), ph: L4('예: 무인카페 창업', 'e.g. opening a small cafe', '例：無人カフェ開業', '例：无人咖啡店开业'), sample: L4('무인카페 창업', 'opening a small unmanned cafe', '無人カフェ開業', '无人咖啡店开业'), required: true },
      { kind: 'chips', id: 'aud', label: L4('읽을 사람', 'Reader', '読む人', '读者'), def: 'women',
        options: [
          { v: 'women', label: L4('40~50대 여성', 'women in their 40s-50s', '40〜50代の女性', '40～50 岁女性') },
          { v: 'owner', label: L4('소상공인·자영업자', 'small business owners', '小規模事業者・自営業', '小微业主·个体户') },
          { v: 'beginner', label: L4('이제 막 시작한 초보', 'complete beginners', '始めたばかりの初心者', '刚起步的新手') },
          { v: 'office', label: L4('바쁜 직장인', 'busy office workers', '忙しい会社員', '忙碌的上班族') }
        ] },
      { kind: 'chips', id: 'style', label: L4('글의 성격', 'Style', '文章の性格', '文章风格'), def: 'info',
        options: [
          { v: 'info', label: L4('정보형', 'How-to', '情報型', '信息型') },
          { v: 'review', label: L4('후기형', 'Review', '体験型', '体验型') },
          { v: 'curious', label: L4('궁금증 유발', 'Curiosity', '疑問型', '疑问型') },
          { v: 'list', label: L4('리스트형', 'List', 'リスト型', '清单型') }
        ] }
    ],
    labels: {
      titles: L4('제목 8개', 'Eight titles', '題名8つ', '八个标题'),
      body: L4('본문 확장 프롬프트', 'Body prompt', '本文プロンプト', '正文提示词'),
      thumb: L4('썸네일 이미지 프롬프트 (영문)', 'Thumbnail image prompt (English)', 'サムネイル画像プロンプト（英語）', '封面图片提示词（英文）'),
      summary: L4('{t} · {s} · {a} → 제목 8개', '{t} · {s} · {a} → eight titles', '{t} · {s} · {a} → 題名8つ', '{t} · {s} · {a} → 八个标题')
    },
    tips: {
      ko: ['제목은 30자 안쪽이 검색에서 잘릴 때가 적습니다. 가장 중요한 말은 앞쪽에 두세요.',
        '같은 주제로 3편을 쓰면 검색에서 훨씬 유리합니다. 제목만 바꿔 이어 쓰세요.',
        '썸네일 글자는 7자 안쪽이 휴대폰에서 잘 보입니다.'],
      en: ['Keep titles under about 60 characters so search results do not cut them. Put the key word first.',
        'Three posts on one topic beat one long post. Reuse the titles and keep writing.',
        'On a thumbnail, fewer than five words stay readable on a phone.'],
      jp: ['題名は30字以内にすると検索結果で切れにくくなります。大事な言葉は前に。',
        '同じテーマで3本書くと検索に強くなります。題名を変えて続けてください。',
        'サムネイルの文字は7字以内がスマホで読みやすいです。'],
      cn: ['标题控制在 30 字以内，搜索里不容易被截断，关键词放前面。',
        '同一主题写三篇，比一篇长文更容易被搜到。'],
    },
    books: ['localmkt', 'farm200', 'ai2'],
    guides: [
      { href: '#prompts', emoji: '📚', t: L4('프롬프트 도서관', 'Prompt library', 'プロンプト図書館', '提示词库') },
      { href: '#blog-sns', emoji: '🎯', t: L4('블로그·SNS 레시피', 'Blog and social recipe', 'ブログ・SNSのレシピ', '博客与社交配方') }
    ],
    run: function (v, lang) {
      var t = v.topic || L4('주제', 'the topic', 'テーマ', '主题')[lang];
      var aud = optLabel(this.fields[1], v.aud, lang);
      var st = v.style || 'info';
      var map = { t: t, a: aud };
      var titles = (BLOG_TITLES[lang] || BLOG_TITLES.en)[st].map(function (x) { return fill(x, map); });
      var styleName = optLabel(this.fields[2], st, lang);
      var body = fill(BLOG_BODY_PROMPT[lang] || BLOG_BODY_PROMPT.en, { t: t, a: aud, title: titles[0] });
      return {
        summary: fill(pick(this.labels.summary, lang), { t: t, s: styleName, a: aud }),
        blocks: [
          { t: pick(this.labels.titles, lang), kind: 'ol', lines: titles, copyAll: true },
          { t: pick(this.labels.thumb, lang), kind: 'pre', lines: [BLOG_THUMB.replace('{t}', t)] }
        ],
        prompt: body
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     2. 쇼츠 대본 생성기
     ════════════════════════════════════════════════════════════ */
  var SHORTS_T = {
    ko: {
      hook: { friendly: '"{t}" — 저도 처음엔 헤맸어요. {n}초만 주세요.', info: '{t}, {n}초 안에 핵심만 정리합니다.', humor: '{t}? 저는 이걸로 한 번 크게 데였습니다.' },
      problem: '대부분 첫 단계에서 멈춥니다. 이유는 순서를 모르기 때문이에요.',
      point1: '{t}의 핵심은 ① 무엇부터 할지 정하는 것입니다. 오늘은 이것만 기억하세요.',
      point2: '② 한 번에 다 하지 말고, 하루 20분씩 나눠서 하세요.',
      point3: '이렇게 순서만 바꾼 분들은 2주 안에 첫 결과를 냈습니다.',
      cta: { friendly: '저장해 두고 오늘 하나만 해보세요. 다음 편에서 이어집니다.', info: '정리한 표는 고정 댓글에 있습니다. 저장해 두세요.', humor: '안 하면 손해, 해도 별일 없습니다. 일단 저장은 하세요.' },
      sub: { hook: '{t} {n}초 정리', problem: '첫 단계에서 멈추는 이유', point1: '① 순서를 정하세요', point2: '② 하루 20분', point3: '2주면 첫 결과', cta: '저장 · 팔로우' },
      vis: { hook: '결과물을 먼저 보여 주는 클로즈업', problem: '손으로 가리키는 자막 + 고개 끄덕임', point1: '화면 전환, 큰 숫자 자막', point2: '타임랩스 + 손글씨 메모', point3: '전후 비교 두 장', cta: '구독·저장 버튼 애니메이션' },
      colTime: '시간', colShot: '화면', colNarr: '내레이션', colSub: '자막',
      lenName: { s15: '15초', s30: '30초', s60: '60초' },
      toneName: { friendly: '친근하게', info: '정보 중심', humor: '유머' },
      summary: '{t} · {len} · {tone} → 장면 {n}개',
      script: '장면별 대본', promptT: '더빙·자막 프롬프트'
    },
    en: {
      hook: { friendly: '"{t}" — I struggled with this at first too. Give me {n} seconds.', info: '{t}: the essentials in {n} seconds.', humor: '{t}? I got burned by this once. Badly.' },
      problem: 'Most people stop at step one, because nobody told them the order.',
      point1: 'The key to {t} is deciding what comes first. Remember just this today.',
      point2: 'Second: do not do it all at once. Twenty minutes a day is enough.',
      point3: 'People who changed only the order got their first result in two weeks.',
      cta: { friendly: 'Save this and do one thing today. Part two is next.', info: 'The table is pinned in the comments. Save it.', humor: 'Skip it and lose nothing. Do it and lose nothing. Save it anyway.' },
      sub: { hook: '{t} in {n}s', problem: 'Why people stop', point1: '1. Set the order', point2: '2. 20 min a day', point3: 'First result in 2 weeks', cta: 'Save · Follow' },
      vis: { hook: 'Close-up of the finished result first', problem: 'Hand pointing at captions, a nod', point1: 'Cut, big number on screen', point2: 'Time-lapse with handwritten notes', point3: 'Before and after, side by side', cta: 'Subscribe and save button animation' },
      colTime: 'Time', colShot: 'Shot', colNarr: 'Voice-over', colSub: 'Caption',
      lenName: { s15: '15 sec', s30: '30 sec', s60: '60 sec' },
      toneName: { friendly: 'Friendly', info: 'Informative', humor: 'Humorous' },
      summary: '{t} · {len} · {tone} → {n} scenes',
      script: 'Scene-by-scene script', promptT: 'Voice-over and caption prompt'
    },
    jp: {
      hook: { friendly: '「{t}」— 私も最初は迷いました。{n}秒だけください。', info: '{t}、{n}秒で要点だけ整理します。', humor: '{t}？私はこれで一度ひどい目に遭いました。' },
      problem: 'ほとんどは最初の一歩で止まります。順番を知らないからです。',
      point1: '{t}の核心は①何からやるかを決めること。今日はこれだけ覚えてください。',
      point2: '②一度に全部やらず、1日20分ずつ分けてください。',
      point3: '順番だけ変えた方は2週間で最初の結果を出しました。',
      cta: { friendly: '保存して今日ひとつだけやってみてください。次回に続きます。', info: 'まとめた表は固定コメントにあります。保存してください。', humor: 'やらなくても損はしません。とりあえず保存だけ。' },
      sub: { hook: '{t} {n}秒まとめ', problem: '最初で止まる理由', point1: '①順番を決める', point2: '②1日20分', point3: '2週間で最初の結果', cta: '保存・フォロー' },
      vis: { hook: '完成物を先に見せるクローズアップ', problem: '手で指す字幕＋うなずき', point1: '画面転換、大きな数字', point2: 'タイムラプス＋手書きメモ', point3: 'ビフォーアフター2枚', cta: '登録・保存ボタンのアニメーション' },
      colTime: '時間', colShot: '画面', colNarr: 'ナレーション', colSub: '字幕',
      lenName: { s15: '15秒', s30: '30秒', s60: '60秒' },
      toneName: { friendly: '親しみやすく', info: '情報中心', humor: 'ユーモア' },
      summary: '{t} · {len} · {tone} → シーン{n}個',
      script: 'シーン別台本', promptT: '吹き込み・字幕プロンプト'
    },
    cn: {
      hook: { friendly: '“{t}”——我一开始也走了弯路。给我 {n} 秒。', info: '{t}，{n} 秒讲清重点。', humor: '{t}？我在这上面栽过一次。' },
      problem: '大多数人停在第一步，因为不知道顺序。',
      point1: '{t}的关键是①先决定从哪开始。今天只记这一条。',
      point2: '②不要一次做完，每天 20 分钟分开做。',
      point3: '只调整顺序的人，两周就有了第一个结果。',
      cta: { friendly: '收藏起来，今天做一件就好。下一期继续。', info: '整理好的表在置顶评论，记得收藏。', humor: '不做也不亏，做了也没事。先收藏吧。' },
      sub: { hook: '{t} {n} 秒', problem: '为什么停在第一步', point1: '①先定顺序', point2: '②每天 20 分钟', point3: '两周出第一个结果', cta: '收藏 · 关注' },
      vis: { hook: '先展示成果的特写', problem: '手指字幕＋点头', point1: '转场，大数字字幕', point2: '延时＋手写便签', point3: '前后对比两张', cta: '关注、收藏按钮动画' },
      colTime: '时间', colShot: '画面', colNarr: '旁白', colSub: '字幕',
      lenName: { s15: '15 秒', s30: '30 秒', s60: '60 秒' },
      toneName: { friendly: '亲切', info: '信息型', humor: '幽默' },
      summary: '{t} · {len} · {tone} → {n} 个镜头',
      script: '分镜脚本', promptT: '配音与字幕提示词'
    }
  };

  var SHORTS_BEATS = {
    s15: [['0-3', 'hook'], ['3-7', 'problem'], ['7-12', 'point1'], ['12-15', 'cta']],
    s30: [['0-3', 'hook'], ['3-9', 'problem'], ['9-16', 'point1'], ['16-24', 'point2'], ['24-30', 'cta']],
    s60: [['0-3', 'hook'], ['3-10', 'problem'], ['10-20', 'point1'], ['20-32', 'point2'], ['32-45', 'point3'], ['45-60', 'cta']]
  };

  var SHORTS_PROMPT = {
    ko: '아래 타임라인으로 {len} 세로 쇼츠 대본을 완성해 주세요.\n\n- 주제: {t}\n- 톤: {tone}\n- 형식: 장면마다 [시간] 화면 / 내레이션 / 자막 3줄로 적기\n' +
      '- 내레이션은 1초에 4~5자 기준으로 {len}에 맞는 분량만\n- 자막은 한 줄 14자 이내, 핵심 단어만 강조\n- 더빙 지시: 차분하고 신뢰감 있는 30대 여성 톤, 문장 끝을 올리지 않기\n\n' +
      '대본 아래에 다음을 덧붙여 주세요.\n1) 장면별 이미지 프롬프트 6개(영문)\n2) 썸네일 문구 3개 (7자 이내)\n3) 해시태그 15개\n4) 첫 3초를 더 세게 만드는 대안 훅 3개',
    en: 'Complete a {len} vertical Shorts script from the timeline below.\n\n- Topic: {t}\n- Tone: {tone}\n- Format: for each scene, [time] shot / voice-over / three lines of caption\n' +
      '- Keep the voice-over to about 2.5 words per second for {len}\n- Captions under 40 characters per line, emphasise only key words\n- Voice direction: calm, trustworthy woman in her 30s, no rising endings\n\n' +
      'Then add: 1) six English image prompts, one per scene, 2) three thumbnail lines under five words, 3) fifteen hashtags, 4) three stronger opening hooks.',
    jp: '下のタイムラインで{len}の縦型ショート台本を完成させてください。\n\n- テーマ: {t}\n- トーン: {tone}\n- 形式: シーンごとに［時間］画面／ナレーション／字幕3行\n' +
      '- ナレーションは1秒4〜5字を目安に{len}に合う分量で\n- 字幕は1行14字以内、重要語だけ強調\n- 吹き込み: 落ち着いた信頼感のある30代女性、語尾を上げない\n\n' +
      '台本の下に 1) シーン別画像プロンプト6つ（英語）2) サムネイル文言3つ（7字以内）3) ハッシュタグ15個 4) 冒頭3秒を強くする代替フック3つ を付けてください。',
    cn: '按下述时间线完成一支 {len} 竖屏短视频脚本。\n\n- 主题：{t}\n- 语气：{tone}\n- 格式：每个镜头写［时间］画面／旁白／三行字幕\n' +
      '- 旁白按每秒 4～5 字控制到 {len} 的长度\n- 字幕每行不超过 14 字，只强调关键词\n- 配音：沉稳可信的 30 多岁女性声音，句尾不上扬\n\n' +
      '脚本后补充：1) 每个镜头一句英文图片提示词 2） 三条封面文案（7 字内）3) 十五个话题标签 4) 三个更抓人的开场钩子。'
  };

  TOOLS.push({
    id: 'shorts', emoji: '🎬',
    name: L4('쇼츠 대본 생성기', 'Shorts Script Generator', 'ショート台本ジェネレーター', '短视频脚本生成器'),
    sub: L4('15·30·60초 타임라인 대본 + 더빙 프롬프트', '15, 30 or 60 second timeline plus a voice-over prompt', '15・30・60秒の台本と吹き込みプロンプト', '15、30、60 秒分镜与配音提示词'),
    what: L4(
      '주제·길이·톤을 고르면 0~3초 훅부터 마무리 CTA까지 장면별 대본이 나옵니다. 자막과 더빙 지시까지 붙여 드립니다.',
      'Pick a topic, length and tone to get a scene-by-scene script from the three-second hook to the closing call to action, with caption and voice-over direction.',
      'テーマ・長さ・トーンを選ぶと、0〜3秒のフックから締めのCTAまでシーン別の台本が出ます。字幕と吹き込みの指示も付きます。',
      '选择主题、时长和语气，就得到从开头三秒钩子到结尾行动号召的分镜脚本，并附字幕与配音指示。'),
    fields: [
      { kind: 'text', id: 'topic', label: L4('주제', 'Topic', 'テーマ', '主题'), ph: L4('예: 무인카페 첫 손님 맞이', 'e.g. first customer at my small cafe', '例：無人カフェで最初のお客さん', '例：无人咖啡店的第一位客人'), sample: L4('무인카페 첫 달 매출 올리는 3가지', 'Three ways to lift first-month cafe sales', '無人カフェ初月の売上を上げる3つ', '无人咖啡店首月提升营业额的三招'), required: true },
      { kind: 'chips', id: 'len', label: L4('길이', 'Length', '長さ', '时长'), def: 's30',
        options: [
          { v: 's15', label: L4('15초', '15 sec', '15秒', '15 秒') },
          { v: 's30', label: L4('30초', '30 sec', '30秒', '30 秒') },
          { v: 's60', label: L4('60초', '60 sec', '60秒', '60 秒') }
        ] },
      { kind: 'chips', id: 'tone', label: L4('톤', 'Tone', 'トーン', '语气'), def: 'friendly',
        options: [
          { v: 'friendly', label: L4('친근하게', 'Friendly', '親しみやすく', '亲切') },
          { v: 'info', label: L4('정보 중심', 'Informative', '情報中心', '信息型') },
          { v: 'humor', label: L4('유머', 'Humorous', 'ユーモア', '幽默') }
        ] }
    ],
    labels: {
      script: L4('장면별 대본', 'Scene-by-scene script', 'シーン別台本', '分镜脚本'),
      promptT: L4('더빙·자막 프롬프트', 'Voice-over and caption prompt', '吹き込み・字幕プロンプト', '配音与字幕提示词')
    },
    tips: {
      ko: ['첫 3초에 결과물을 먼저 보여 주면 이탈이 줄어듭니다.',
        '자막은 14자 안쪽, 화면 가운데 아래쪽에 두세요.',
        '같은 대본으로 15초·30초·60초를 각각 만들어 올리면 노출이 늘어납니다.'],
      en: ['Show the finished result in the first three seconds to hold viewers.',
        'Keep captions under 40 characters and place them low on screen.',
        'Post the same script as 15, 30 and 60 second cuts for more reach.'],
      jp: ['最初の3秒で完成物を見せると離脱が減ります。',
        '字幕は1行14字以内、画面の下寄せに。',
        '同じ台本を15秒・30秒・60秒で出し分けると露出が増えます。'],
      cn: ['前 3 秒先展示成果，能减少划走。',
        '字幕每行 14 字以内，放在画面偏下位置。',
        '同一脚本分别剪成 15、30、60 秒发布，曝光更多。']
    },
    books: ['localmkt', 'farm200', 'ai2'],
    guides: [
      { href: '#prompts', emoji: '📚', t: L4('프롬프트 도서관', 'Prompt library', 'プロンプト図書館', '提示词库') },
      { href: '#farm', emoji: '🎯', t: L4('농장·판매 레시피', 'Farm and selling recipe', '農園・販売のレシピ', '农场与销售配方') }
    ],
    run: function (v, lang) {
      var S = SHORTS_T[lang] || SHORTS_T.en;
      var t = v.topic || L4('주제', 'the topic', 'テーマ', '主题')[lang];
      var len = v.len || 's30', tone = v.tone || 'friendly';
      var beats = SHORTS_BEATS[len];
      var rows = beats.map(function (b) {
        var key = b[1];
        var narr = key === 'hook' || key === 'cta' ? S[key][tone] : S[key];
        var secs = len === 's15' ? 15 : (len === 's30' ? 30 : 60);
        var map = { t: t, n: secs };
        return [b[0] + (lang === 'ko' || lang === 'jp' || lang === 'cn' ? '초' : 's'), S.vis[key], fill(narr, map), fill(S.sub[key], map)];
      });
      var prompt = fill(SHORTS_PROMPT[lang] || SHORTS_PROMPT.en, { t: t, len: S.lenName[len], tone: S.toneName[tone] });
      return {
        summary: fill(S.summary, { t: t, len: S.lenName[len], tone: S.toneName[tone], n: beats.length }),
        blocks: [
          { t: pick(this.labels.script, lang), kind: 'table', head: [S.colTime, S.colShot, S.colNarr, S.colSub], rows: rows, copyAs: 'tsv' }
        ],
        prompt: prompt
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     3. 여행 일정 생성기
     ════════════════════════════════════════════════════════════ */
  function S4(ko, en, jp, cn) { return L4(ko, en, jp, cn); }

  var DEST = {
    kr: {
      label: S4('한국 · 서울', 'Korea · Seoul', '韓国・ソウル', '韩国 · 首尔'),
      guide: { href: '../korea-travel/', t: S4('방방곡곡 대한민국 — 도시 10곳, 테마 23가지', 'Korea travel guide — 10 cities, 23 themes', '韓国旅行ガイド — 10都市・23テーマ', '韩国旅行指南——十座城市、二十三个主题') },
      spots: [
        { n: S4('경복궁', 'Gyeongbokgung Palace', '景福宮', '景福宫'), s: 'am', tags: 'p m' },
        { n: S4('북촌한옥마을', 'Bukchon Hanok Village', '北村韓屋村', '北村韩屋村'), s: 'am', tags: 'p' },
        { n: S4('광장시장', 'Gwangjang Market', '広蔵市場', '广藏市场'), s: 'lunch', tags: 'f' },
        { n: S4('익선동 한옥골목', 'Ikseon-dong alleys', '益善洞の路地', '益善洞胡同'), s: 'lunch', tags: 'f p' },
        { n: S4('인사동 쌈지길', 'Insadong Ssamziegil', '仁寺洞サムジキル', '仁寺洞 Ssamziegil'), s: 'pm', tags: 'p m' },
        { n: S4('성수동 카페거리', 'Seongsu cafe street', '聖水洞カフェ通り', '圣水洞咖啡街'), s: 'pm', tags: 'p' },
        { n: S4('서울숲', 'Seoul Forest', 'ソウル林', '首尔林'), s: 'pm', tags: 'h m' },
        { n: S4('청계천', 'Cheonggyecheon Stream', '清渓川', '清溪川'), s: 'pm', tags: 'h' },
        { n: S4('남대문시장', 'Namdaemun Market', '南大門市場', '南大门市场'), s: 'dinner', tags: 'f' },
        { n: S4('이태원·경리단길', 'Itaewon and Gyeongridan-gil', '梨泰院・経理団キル', '梨泰院·经理团路'), s: 'dinner', tags: 'f p' },
        { n: S4('반포 한강공원', 'Banpo Hangang Park', '盤浦漢江公園', '盘浦汉江公园'), s: 'night', tags: 'h p m' },
        { n: S4('남산공원과 N서울타워', 'Namsan Park and N Seoul Tower', '南山公園とNソウルタワー', '南山公园与 N 首尔塔'), s: 'night', tags: 'p m' },
        { n: S4('창덕궁', 'Changdeokgung Palace', '昌徳宮', '昌德宫'), s: 'am', tags: 'p m' },
        { n: S4('통인시장', 'Tongin Market', '通仁市場', '通仁市场'), s: 'lunch', tags: 'f' },
        { n: S4('을지로 노가리 골목', 'Euljiro back alleys', '乙支路の路地', '乙支路小巷'), s: 'dinner', tags: 'f p' },
        { n: S4('동대문 DDP', 'Dongdaemun DDP', '東大門DDP', '东大门 DDP'), s: 'night', tags: 'p' }
      ],
      tips: [
        S4('지하철 1~3호선이면 이 코스 대부분이 이어집니다. 교통카드 하나로 충전해 쓰세요.', 'Subway lines 1 to 3 cover most of this route. One transit card is enough.', '地下鉄1〜3号線でこのコースの大半がつながります。交通カード1枚で。', '地铁 1～3 号线基本覆盖本条线路，一张交通卡就够。'),
        S4('궁궐은 화요일 휴무가 많습니다. 전날 홈페이지에서 확인하세요.', 'Palaces often close on Tuesdays. Check the day before.', '宮殿は火曜休みが多いです。前日に確認を。', '宫殿多在周二休馆，前一天确认。'),
        S4('인기 카페는 오전 11시 전에 가면 줄이 짧습니다.', 'Popular cafes have shorter queues before 11 a.m.', '人気カフェは午前11時前が空いています。', '人气咖啡店上午 11 点前排队较短。')
      ]
    },
    jp: {
      label: S4('일본 · 도쿄', 'Japan · Tokyo', '日本・東京', '日本 · 东京'),
      guide: { href: '../japan-travel/', t: S4('당장 가볼까? 일본 — 도시 5곳 + 테마 8가지', 'Japan in a day — 5 cities and 8 themes', 'すぐ行きたい日本 — 5都市＋8テーマ', '马上去日本——五座城市与八个主题') },
      spots: [
        { n: S4('센소지', 'Sensoji Temple', '浅草寺', '浅草寺'), s: 'am', tags: 'p m' },
        { n: S4('메이지 신궁', 'Meiji Jingu', '明治神宮', '明治神宫'), s: 'am', tags: 'h' },
        { n: S4('신주쿠 교엔', 'Shinjuku Gyoen', '新宿御苑', '新宿御苑'), s: 'am', tags: 'h p' },
        { n: S4('쓰키지 장외시장', 'Tsukiji Outer Market', '築地場外市場', '筑地场外市场'), s: 'lunch', tags: 'f' },
        { n: S4('우에노 공원', 'Ueno Park', '上野公園', '上野公园'), s: 'pm', tags: 'm h' },
        { n: S4('시부야 스크램블', 'Shibuya Scramble Crossing', '渋谷スクランブル交差点', '涩谷十字路口'), s: 'pm', tags: 'p' },
        { n: S4('다이칸야마', 'Daikanyama', '代官山', '代官山'), s: 'pm', tags: 'p h' },
        { n: S4('오모이데 요코초', 'Omoide Yokocho', '思い出横丁', '回忆横丁'), s: 'dinner', tags: 'f' },
        { n: S4('긴자', 'Ginza', '銀座', '银座'), s: 'dinner', tags: 'f m' },
        { n: S4('도쿄타워', 'Tokyo Tower', '東京タワー', '东京塔'), s: 'night', tags: 'p m' },
        { n: S4('오다이바', 'Odaiba', 'お台場', '台场'), s: 'night', tags: 'p m' },
        { n: S4('롯폰기 힐즈 전망대', 'Roppongi Hills deck', '六本木ヒルズ展望台', '六本木新城展望台'), s: 'night', tags: 'p' },
        { n: S4('아메요코 시장', 'Ameyoko market', 'アメ横', '阿美横丁'), s: 'lunch', tags: 'f' },
        { n: S4('신주쿠 라멘 거리', 'Shinjuku ramen street', '新宿ラーメン通り', '新宿拉面街'), s: 'lunch', tags: 'f' },
        { n: S4('오모테산도', 'Omotesando', '表参道', '表参道'), s: 'pm', tags: 'p' },
        { n: S4('에비스 요코초', 'Ebisu Yokocho', '恵比寿横丁', '惠比寿横丁'), s: 'dinner', tags: 'f' }
      ],
      tips: [
        S4('야마노테선 안쪽이면 1일 승차권이 이득입니다.', 'A day pass pays off inside the Yamanote loop.', '山手線の内側なら1日乗車券が便利です。', '在山手线范围内，一日券更划算。'),
        S4('전망대는 일몰 1시간 전 예약이 노리기 좋습니다.', 'Book observation decks for an hour before sunset.', '人気の展望台は日没1時間前の予約が狙い目です。', '展望台建议预约日落前一小时。'),
        S4('현금만 받는 가게가 아직 있습니다. 1,000엔권을 조금 챙기세요.', 'Some places still take cash only. Carry a few thousand yen.', '現金のみの店がまだあります。千円札を少し持って。', '仍有只收现金的店，随身带些千元纸币。')
      ]
    },
    sg: {
      label: S4('싱가포르', 'Singapore', 'シンガポール', '新加坡'),
      guide: { href: '../singapore-travel/', t: S4('당장 가볼까? 싱가포르 — 6개 동네 + 테마 6가지', 'Singapore in a day — 6 districts and 6 themes', 'すぐ行きたいシンガポール — 6エリア＋6テーマ', '马上去新加坡——六个街区与六个主题') },
      spots: [
        { n: S4('가든스 바이 더 베이', 'Gardens by the Bay', 'ガーデンズ・バイ・ザ・ベイ', '滨海湾花园'), s: 'am', tags: 'p m' },
        { n: S4('보타닉 가든', 'Botanic Gardens', 'ボタニックガーデン', '植物园'), s: 'am', tags: 'h m' },
        { n: S4('맥스웰 푸드센터', 'Maxwell Food Centre', 'マクスウェル・フードセンター', '麦士威熟食中心'), s: 'lunch', tags: 'f' },
        { n: S4('리틀 인디아', 'Little India', 'リトルインディア', '小印度'), s: 'lunch', tags: 'f p' },
        { n: S4('센토사 S.E.A. 아쿠아리움', 'Sentosa SEA Aquarium', 'セントーサ S.E.A.アクアリウム', '圣淘沙 S.E.A. 海洋馆'), s: 'pm', tags: 'm' },
        { n: S4('캄퐁글람', 'Kampong Glam', 'カンポン・グラム', '甘榜格南'), s: 'pm', tags: 'p f' },
        { n: S4('이스트 코스트 파크', 'East Coast Park', 'イーストコースト・パーク', '东海岸公园'), s: 'pm', tags: 'h m' },
        { n: S4('오차드 로드', 'Orchard Road', 'オーチャード・ロード', '乌节路'), s: 'pm', tags: 'm f' },
        { n: S4('클락 키', 'Clarke Quay', 'クラークキー', '克拉码头'), s: 'dinner', tags: 'f' },
        { n: S4('뉴턴 서킷', 'Newton Food Centre', 'ニュートン・サーキット', '纽顿熟食中心'), s: 'dinner', tags: 'f' },
        { n: S4('마리나베이 샌즈 스펙트라', 'Marina Bay Sands Spectra', 'マリーナベイ・サンズ スペクトラ', '滨海湾金沙光影秀'), s: 'night', tags: 'p' },
        { n: S4('슈퍼트리 그로브', 'Supertree Grove', 'スーパーツリー・グローブ', '擎天树丛'), s: 'night', tags: 'p m' },
        { n: S4('마리나 베이 산책로', 'Marina Bay promenade', 'マリーナベイ遊歩道', '滨海湾步道'), s: 'am', tags: 'p' },
        { n: S4('차이나타운 푸드 스트리트', 'Chinatown Food Street', 'チャイナタウン・フードストリート', '牛车水美食街'), s: 'lunch', tags: 'f' },
        { n: S4('라오파삿', 'Lau Pa Sat', 'ラオパサ', '老巴刹'), s: 'dinner', tags: 'f' },
        { n: S4('에스플러네이드 야경', 'Esplanade waterfront', 'エスプラネードの夜景', '滨海艺术中心夜景'), s: 'night', tags: 'p' }
      ],
      tips: [
        S4('MRT와 버스 모두 ez-link 카드 하나로 됩니다.', 'One ez-link card covers MRT and buses.', 'MRTもバスもez-linkカード1枚でOK。', '地铁和公交一张 ez-link 卡通用。'),
        S4('야외 활동은 오후 소나기가 잦으니 작은 우산을 챙기세요.', 'Afternoon showers are common. Carry a small umbrella.', '午後にスコールが多いので折りたたみ傘を。', '下午常有阵雨，带把折叠伞。'),
        S4('호커센터는 트레이를 직접 반납하고, 자리는 티슈로 잡는 것이 관례입니다.', 'At hawker centres, return your tray and reserve seats with a tissue pack.', 'ホーカーセンターはトレー返却と席取りの作法があります。', '熟食中心要自己还餐盘，用纸巾占座。')
      ]
    },
    tw: {
      label: S4('대만 · 타이베이', 'Taiwan · Taipei', '台湾・台北', '台湾 · 台北'),
      guide: { href: '../taiwan-travel/', t: S4('당장 가볼까? 대만 — 타이베이 하루 코스', 'Taiwan in a day — Taipei routes', 'すぐ行きたい台湾 — 台北日帰りコース', '马上去台湾——台北一日线路') },
      spots: [
        { n: S4('단수이', 'Tamsui', '淡水', '淡水'), s: 'am', tags: 'p h' },
        { n: S4('베이터우 온천', 'Beitou Hot Springs', '北投温泉', '北投温泉'), s: 'am', tags: 'h' },
        { n: S4('융캉제', 'Yongkang Street', '永康街', '永康街'), s: 'lunch', tags: 'f' },
        { n: S4('지우펀', 'Jiufen', '九份', '九份'), s: 'pm', tags: 'p m' },
        { n: S4('타이베이 101', 'Taipei 101', '台北101', '台北 101'), s: 'pm', tags: 'p m' },
        { n: S4('다다오청', 'Dadaocheng', '大稲埕', '大稻埕'), s: 'pm', tags: 'p h' },
        { n: S4('쑹산 문화창의단지', 'Songshan Cultural Park', '松山文創園区', '松山文创园区'), s: 'pm', tags: 'p m' },
        { n: S4('중산', 'Zhongshan', '中山', '中山'), s: 'pm', tags: 'p f' },
        { n: S4('닝샤 야시장', 'Ningxia Night Market', '寧夏夜市', '宁夏夜市'), s: 'dinner', tags: 'f' },
        { n: S4('스린 야시장', 'Shilin Night Market', '士林夜市', '士林夜市'), s: 'night', tags: 'f m' },
        { n: S4('샹산 전망대', 'Xiangshan viewpoint', '象山展望台', '象山观景台'), s: 'night', tags: 'p' },
        { n: S4('시먼딩', 'Ximending', '西門町', '西门町'), s: 'night', tags: 'm f' },
        { n: S4('양밍산', 'Yangmingshan', '陽明山', '阳明山'), s: 'am', tags: 'h p' },
        { n: S4('딩타이펑', 'Din Tai Fung', '鼎泰豊', '鼎泰丰'), s: 'lunch', tags: 'f m' },
        { n: S4('라오허 야시장', 'Raohe Night Market', '饒河街夜市', '饶河街夜市'), s: 'dinner', tags: 'f' },
        { n: S4('다다오청 국수 골목', 'Dadaocheng noodle shops', '大稲埕の麺の店', '大稻埕面馆街'), s: 'lunch', tags: 'f p' },
        { n: S4('타이베이 101 푸드코트', 'Taipei 101 food court', '台北101フードコート', '台北 101 美食广场'), s: 'dinner', tags: 'f m' }
      ],
      tips: [
        S4('MRT와 버스 모두 이지카드(悠遊卡)로 됩니다.', 'An EasyCard works on the MRT and buses.', 'MRTもバスも悠遊カードで乗れます。', '捷运和公交都能用悠游卡。'),
        S4('야시장은 오후 5시 이후에 활기가 넘칩니다.', 'Night markets come alive after 5 p.m.', '夜市は17時以降が活気づきます。', '夜市下午 5 点后最热闹。'),
        S4('지우펀은 오전 10시 전이 한적합니다.', 'Jiufen is quietest before 10 a.m.', '九份は午前10時前が空いています。', '九份上午 10 点前最清静。')
      ]
    },
    vn: {
      label: S4('베트남 · 다낭·호이안', 'Vietnam · Da Nang and Hoi An', 'ベトナム・ダナン＆ホイアン', '越南 · 岘港与会安'),
      guide: { href: '../vietnam-travel/', t: S4('당장 가볼까? 베트남 — 다낭·호이안 코스', 'Vietnam in a day — Da Nang and Hoi An', 'すぐ行きたいベトナム — ダナン・ホイアン', '马上去越南——岘港与会安') },
      spots: [
        { n: S4('미케 비치', 'My Khe Beach', 'ミーケービーチ', '美溪海滩'), s: 'am', tags: 'h p m' },
        { n: S4('대리석산', 'Marble Mountains', '五行山', '五行山'), s: 'am', tags: 'p m' },
        { n: S4('한 시장', 'Han Market', 'ハン市場', '韩市场'), s: 'lunch', tags: 'f' },
        { n: S4('미꽝 국수 골목', 'Mi Quang noodle street', 'ミークアン通り', '米粉面街'), s: 'lunch', tags: 'f' },
        { n: S4('호이안 올드타운', 'Hoi An Old Town', 'ホイアン旧市街', '会安古城'), s: 'pm', tags: 'p m' },
        { n: S4('바나힐 골든 브리지', 'Ba Na Hills Golden Bridge', 'バーナーヒルズ黄金橋', '巴拿山金桥'), s: 'pm', tags: 'p m' },
        { n: S4('안방 비치', 'An Bang Beach', 'アンバンビーチ', '安邦海滩'), s: 'pm', tags: 'h' },
        { n: S4('호이안 강변', 'Hoi An riverside', 'ホイアン川沿い', '会安河边'), s: 'dinner', tags: 'f p' },
        { n: S4('다낭 해산물 거리', 'Da Nang seafood street', 'ダナン海鮮通り', '岘港海鲜街'), s: 'dinner', tags: 'f' },
        { n: S4('용다리 불쇼', 'Dragon Bridge fire show', 'ドラゴン橋の火吹き', '龙桥喷火'), s: 'night', tags: 'p m' },
        { n: S4('호이안 등불 거리', 'Hoi An lantern street', 'ホイアンのランタン', '会安灯笼街'), s: 'night', tags: 'p' },
        { n: S4('한강 산책로', 'Han River promenade', 'ハン川遊歩道', '韩江步道'), s: 'am', tags: 'h m' },
        { n: S4('호이안 반미 골목', 'Hoi An banh mi street', 'ホイアンのバインミー通り', '会安法棍街'), s: 'lunch', tags: 'f' },
        { n: S4('다낭 로컬 식당가', 'Da Nang local restaurant street', 'ダナンの地元食堂街', '岘港本地餐馆街'), s: 'dinner', tags: 'f' }
      ],
      tips: [
        S4('그랩(Grab)이 택시보다 편하고 요금도 미리 정해집니다.', 'Grab is easier than taxis and the fare is fixed up front.', 'Grabがタクシーより便利で料金も分かりやすいです。', 'Grab 比出租车方便，价格透明。'),
        S4('호이안은 오후 3시 이후가 덜 덥고 사진도 좋습니다.', 'Hoi An is cooler and prettier after 3 p.m.', 'ホイアンは15時以降が涼しく写真も良いです。', '会安下午 3 点后更凉快，也更好拍。'),
        S4('해산물은 주문 전에 무게와 가격을 확인하세요.', 'Check the weight and price before ordering seafood.', '海鮮は重さを確認して注文を。', '点海鲜前先确认重量和价格。')
      ]
    },
    etc: {
      label: S4('기타 도시', 'Another city', 'その他の都市', '其他城市'),
      guide: { href: '../korea-travel/', t: S4('방방곡곡 대한민국 — 국내 여행 코스', 'Korea travel guide', '韓国旅行ガイド', '韩国旅行指南') },
      spots: [
        { n: S4('대표 랜드마크', 'City landmark', '代表的なランドマーク', '地标景点'), s: 'am', tags: 'p m' },
        { n: S4('도시 공원', 'City park', '都市公園', '城市公园'), s: 'am', tags: 'h m' },
        { n: S4('현지 시장', 'Local market', '地元の市場', '当地市场'), s: 'lunch', tags: 'f' },
        { n: S4('동네 맛집 골목', 'Neighbourhood food street', '地元の食堂街', '街边美食街'), s: 'lunch', tags: 'f' },
        { n: S4('미술관·박물관', 'Museum', '美術館・博物館', '美术馆·博物馆'), s: 'pm', tags: 'p m' },
        { n: S4('오래된 거리', 'Old town street', '旧市街の通り', '老城区'), s: 'pm', tags: 'p' },
        { n: S4('강변·호수 산책로', 'Riverside walk', '川辺の散歩道', '河边步道'), s: 'pm', tags: 'h m' },
        { n: S4('카페 거리', 'Cafe street', 'カフェ通り', '咖啡街'), s: 'pm', tags: 'p h' },
        { n: S4('야경 명소', 'Night view point', '夜景スポット', '夜景地'), s: 'night', tags: 'p m' },
        { n: S4('야시장', 'Night market', 'ナイトマーケット', '夜市'), s: 'night', tags: 'f' },
        { n: S4('오래된 사원·성당', 'Old temple or church', '古い寺・教会', '古老寺庙或教堂'), s: 'am', tags: 'p' },
        { n: S4('로컬 국수집', 'Local noodle shop', '地元の麺屋', '本地面馆'), s: 'lunch', tags: 'f' },
        { n: S4('강변 레스토랑 거리', 'Riverside restaurant street', '川沿いのレストラン街', '河边餐厅街'), s: 'dinner', tags: 'f' },
        { n: S4('시장 먹자골목', 'Market food alley', '市場の飲食横丁', '市场美食巷'), s: 'dinner', tags: 'f p' },
        { n: S4('현지 인기 식당가', 'Popular local restaurant street', '地元の人気飲食店街', '当地人气餐厅街'), s: 'dinner', tags: 'f m' }
      ],
      tips: [
        S4('이동 시간을 먼저 확인하고 하루 4곳 이하로 줄이세요.', 'Check travel time first and keep it to four stops a day.', '移動時間を先に確認し、1日4か所以内に。', '先确认路程时间，一天不超过四个地方。'),
        S4('예약이 필요한 곳은 전날까지 확인하세요.', 'Confirm anything that needs booking by the day before.', '予約が必要な場所は前日までに確認を。', '需要预约的提前一天确认。'),
        S4('비 오는 날을 위한 실내 일정 하나를 남겨 두세요.', 'Keep one indoor plan for a rainy day.', '雨の日ように屋内の予定を1つ残しましょう。', '留一个室内方案给下雨天。')
      ]
    }
  };

  var SLOT_NAME = {
    am: S4('오전', 'Morning', '午前', '上午'),
    lunch: S4('점심', 'Lunch', '昼食', '午餐'),
    pm: S4('오후', 'Afternoon', '午後', '下午'),
    dinner: S4('저녁', 'Dinner', '夕食', '晚餐'),
    night: S4('밤', 'Night', '夜', '夜晚')
  };
  var SLOT_DO = {
    am: S4('천천히 걷기 좋은 시간 · 사진 3장', 'Easy walking hours, three photos', 'ゆっくり歩ける時間・写真3枚', '适合慢慢走，拍三张照片'),
    lunch: S4('현지 인기 메뉴 2가지 맛보기', 'Try two local favourites', '地元の人気メニューを2つ', '尝两样当地人爱吃的'),
    pm: S4('한 곳은 실내, 한 곳은 야외로 섞기', 'Mix one indoor stop with one outdoor', '屋内1つ・屋外1つを混ぜて', '室内一处、室外一处'),
    dinner: S4('예약 없이 이른 저녁(17:30)이 안전', 'Eat early around 5:30 p.m. to skip queues', '予約なしなら17時半の早めの夕食', '不预约的话 17:30 早点吃'),
    night: S4('해 진 뒤 30분이 사진이 가장 좋습니다', 'The half hour after sunset photographs best', '日没後30分が写真に一番良い', '日落后半小时最适合拍照')
  };
  var STYLE_NAME = {
    food: S4('미식', 'Food', 'グルメ', '美食'),
    heal: S4('힐링', 'Healing', 'ヒーリング', '疗愈'),
    photo: S4('인생샷', 'Photo spots', '映え写真', '拍照'),
    family: S4('가족', 'Family', '家族', '亲子')
  };
  var STYLE_NOTE = {
    food: S4('한 끼는 현지 시장에서, 한 끼는 줄 서는 집에서. 하루 두 번은 꼭 먹으러 가는 동선입니다.', 'One meal at a local market, one where the queue is. Two proper food stops a day.', '一食は地元市場で、一食は行列のできる店で。1日2回は食べる動線です。', '一顿在当地市场，一顿在排队的小店。一天两顿认真吃。'),
    heal: S4('하루 두 곳 이하로 줄이고 사이에 30분씩 비워 두었습니다. 걷는 시간을 일부러 남겼어요.', 'Two stops a day at most, with thirty empty minutes between them. The walking time is on purpose.', '1日2か所以内に絞り、間に30分ずつ空けました。歩く時間はわざと残しています。', '一天不超过两处，中间各留 30 分钟空档。走路时间是故意留的。'),
    photo: S4('빛이 좋은 시간(오전 9~11시, 해질 무렵)에 사진 명소를 배치했습니다.', 'Photo spots sit in the good light: 9 to 11 a.m. and around sunset.', '光の良い時間（午前9〜11時、夕暮れ）に写真スポットを置きました。', '把拍照点安排在光线好的时段（上午 9～11 点、日落前后）。'),
    family: S4('이동이 짧고 화장실·쉼터가 가까운 곳 위주로 골랐습니다. 한 곳은 아이가 지루하지 않은 곳입니다.', 'Short hops, toilets and rest areas nearby, and one stop children will not find boring.', '移動が短く、トイレや休憩所が近い場所中心。1つは子どもが飽きない場所です。', '以路程短、洗手间和休息处近的地方为主，其中一处孩子不会觉得无聊。')
  };
  var DAYS_NAME = { d1: S4('당일', 'Day trip', '日帰り', '一日游'), d2: S4('1박 2일', '2 days', '1泊2日', '两天一夜'), d3: S4('2박 3일', '3 days', '2泊3日', '三天两夜') };
  var TRAVEL_PROMPT = {
    ko: '아래 뼈대로 {len} {dest} 여행 일정을 완성해 주세요. 스타일은 {style}입니다.\n\n' +
      '1) 이동 시간을 반영해 하루 3~4곳으로 줄이고, 각 곳의 체류 시간(분)과 이동 수단을 적어 주세요.\n' +
      '2) 식당은 이름·대표 메뉴·1인 예상 가격·예약 필요 여부까지 적어 주세요.\n' +
      '3) 비 오는 날 대체 일정 1개, 아이·어르신 동반 시 주의 1개를 넣어 주세요.\n' +
      '4) 1인 기준 예산(식비·교통·입장료)을 합계로 정리해 주세요.\n' +
      '5) 마지막에 짐 목록 10가지와 현지에서 쓸 표현 5개를 붙여 주세요.\n\n일정은 표로, 설명은 짧게 부탁합니다.',
    en: 'Complete this itinerary for {dest} ({len}), focused on {style}.\n\n' +
      '1) Cut it to three or four stops a day with travel time, minutes at each stop and how to get there.\n' +
      '2) For restaurants give the name, signature dish, price per person and whether booking is needed.\n' +
      '3) Add one rainy-day alternative and one caution for travelling with children or older parents.\n' +
      '4) Total the budget per person for food, transport and tickets.\n' +
      '5) Finish with a ten-item packing list and five local phrases.\n\nUse a table for the plan and keep the notes short.',
    jp: '下の骨組みで{len}の{dest}旅行日程を完成させてください。スタイルは{style}です。\n\n' +
      '1) 移動時間を考えて1日3〜4か所に絞り、滞在時間（分）と移動手段を書いてください。\n' +
      '2) 食事は店名・看板メニュー・1人あたりの価格・予約の要否まで。\n' +
      '3) 雨の日の代替案1つ、子ども・高齢者同行時の注意1つ。\n' +
      '4) 1人あたりの予算（食費・交通・入場料）を合計で。\n' +
      '5) 最後に持ち物10と現地で使う表現5つ。\n\n日程は表で、説明は短くお願いします。',
    cn: '请按下述骨架完成{len}{dest}行程，风格是{style}。\n\n' +
      '1) 考虑路程时间，压缩到每天三到四处，并写明停留时间（分钟）和交通方式。\n' +
      '2) 餐厅写清名称、招牌菜、人均价格、是否需要预约。\n' +
      '3) 加一个下雨天的替代方案，一条带孩子或长辈出行的注意事项。\n' +
      '4) 合计人均预算（餐饮、交通、门票）。\n' +
      '5) 最后附十项行李清单和五句当地用语。\n\n行程用表格，说明简短。'
  };

  TOOLS.push({
    id: 'travel', emoji: '🧳',
    name: S4('여행 일정 생성기', 'Travel Itinerary Generator', '旅行日程ジェネレーター', '旅行行程生成器'),
    sub: S4('여행지·일정·스타일 → 시간대별 코스', 'Destination, length, style → an hour-by-hour plan', '行き先・日程・スタイル → 時間帯別コース', '目的地、天数、风格 → 分时段行程'),
    what: S4(
      '여행지와 일정, 원하는 여행 스타일을 고르면 오전부터 밤까지 시간대별 코스 초안이 나옵니다. 단비랩 여행 가이드와 세부 맞춤 프롬프트도 함께 드립니다.',
      'Choose where, how long and what kind of trip, and you get a draft plan from morning to night, plus our travel guides and a prompt that tailors it further.',
      '行き先・日程・スタイルを選ぶと、午前から夜までのコース案が出ます。DanbiLabの旅行ガイドと調整用プロンプトも。',
      '选择目的地、天数与旅行风格，就得到从早到晚的分时段行程草案，并附 DanbiLab 旅行指南与细化提示词。'),
    fields: [
      { kind: 'chips', id: 'dest', label: S4('여행지', 'Destination', '行き先', '目的地'), def: 'kr',
        options: [
          { v: 'kr', label: S4('한국', 'Korea', '韓国', '韩国') },
          { v: 'jp', label: S4('일본', 'Japan', '日本', '日本') },
          { v: 'sg', label: S4('싱가포르', 'Singapore', 'シンガポール', '新加坡') },
          { v: 'tw', label: S4('대만', 'Taiwan', '台湾', '台湾') },
          { v: 'vn', label: S4('베트남', 'Vietnam', 'ベトナム', '越南') },
          { v: 'etc', label: S4('기타', 'Other', 'その他', '其他') }
        ] },
      { kind: 'text', id: 'city', label: S4('도시 이름 (선택)', 'City name (optional)', '都市名（任意）', '城市名（可选）'), ph: S4('예: 부산, 오사카, 하노이', 'e.g. Busan, Osaka, Hanoi', '例：釜山、大阪、ハノイ', '例：釜山、大阪、河内'), sample: '' },
      { kind: 'chips', id: 'days', label: S4('일정', 'Length', '日程', '天数'), def: 'd1',
        options: [
          { v: 'd1', label: S4('당일', 'Day trip', '日帰り', '一日游') },
          { v: 'd2', label: S4('1박 2일', '2 days', '1泊2日', '两天一夜') },
          { v: 'd3', label: S4('2박 3일', '3 days', '2泊3日', '三天两夜') }
        ] },
      { kind: 'chips', id: 'style', label: S4('스타일', 'Style', 'スタイル', '风格'), def: 'food',
        options: [
          { v: 'food', label: S4('미식', 'Food', 'グルメ', '美食') },
          { v: 'heal', label: S4('힐링', 'Healing', 'ヒーリング', '疗愈') },
          { v: 'photo', label: S4('인생샷', 'Photo', '映え', '拍照') },
          { v: 'family', label: S4('가족', 'Family', '家族', '亲子') }
        ] }
    ],
    labels: {
      day: S4('{n}일차 · {t}', 'Day {n} · {t}', '{n}日目 · {t}', '第 {n} 天 · {t}'),
      colTime: S4('시간대', 'Time', '時間帯', '时段'),
      colPlace: S4('장소', 'Place', '場所', '地点'),
      colDo: S4('이렇게', 'What to do', 'こうする', '这样安排'),
      summary: S4('{dest} · {days} · {style} → 장소 {n}곳', '{dest} · {days} · {style} → {n} stops', '{dest} · {days} · {style} → 立ち寄り{n}か所', '{dest} · {days} · {style} → {n} 个地点'),
      guideLine: S4('단비랩 여행 가이드에서 더 보기', 'More in our travel guide', 'DanbiLab旅行ガイドでもっと見る', '在 DanbiLab 旅行指南看更多')
    },
    tips: {
      ko: ['하루 5곳은 짧은 여행의 한계입니다. 마음에 드는 곳은 이틀로 나눠 보세요.',
        '이동 시간은 넉넉히 잡으세요. 표에는 장소만 있고 이동은 빠져 있습니다.',
        '여행 가이드 사이트에서 사진과 영업시간을 먼저 확인하세요.'],
      en: ['Five stops is the limit for a short trip. Give the best place its own day.',
        'Travel time is not in the table. Leave plenty of it.',
        'Check photos and opening hours in the travel guide before you go.'],
      jp: ['1日5か所は短い旅の限界です。気に入った場所は2日に分けて。',
        '移動時間は表に入っていません。余裕を持って。',
        '旅行ガイドで写真と営業時間を先に確認しましょう。'],
      cn: ['一天五处是短途旅行的上限，喜欢的地方留到第二天。',
        '表里没有算路程时间，要留足。',
        '出发前在旅行指南里确认照片与营业时间。']
    },
    books: ['host50'],
    guides: [
      { href: '../korea-travel/', emoji: '🗺️', t: S4('방방곡곡 대한민국', 'Korea travel', '韓国旅行', '韩国旅行') },
      { href: '../japan-travel/', emoji: '🗾', t: S4('당장 가볼까? 일본', 'Japan travel', '日本旅行', '日本旅行') }
    ],
    run: function (v, lang) {
      var d = DEST[v.dest || 'kr'] || DEST.kr;
      var days = v.days || 'd1', style = v.style || 'food';
      var nd = days === 'd3' ? 3 : (days === 'd2' ? 2 : 1);
      var city = (v.city || '').trim();
      var destName = city || pick(d.label, lang);
      var slots = ['am', 'lunch', 'pm', 'dinner', 'night'];
      var used = {};
      var blocks = [];
      var total = 0;
      for (var i = 0; i < nd; i++) {
        var daySlots = (i === nd - 1 && nd > 1) ? slots.slice(0, 4) : slots;
        var rows = daySlots.map(function (sl, si) {
          var pool = d.spots.filter(function (sp) { return sp.s === sl; });
          var pickSp = null;
          var tagOf = { food: 'f', heal: 'h', photo: 'p', family: 'm' };
          var byStyle = pool.filter(function (sp) { return !used[pick(d.label, 'ko') + sp.n.ko] && sp.tags.indexOf(tagOf[style] || '') !== -1; });
          var byAny = pool.filter(function (sp) { return !used[pick(d.label, 'ko') + sp.n.ko]; });
          pickSp = (byStyle[0] || byAny[0] || pool[si % pool.length] || pool[0]);
          if (pickSp) used[pick(d.label, 'ko') + pickSp.n.ko] = true;
          return [pick(SLOT_NAME[sl], lang), pick(pickSp.n, lang), pick(SLOT_DO[sl], lang)];
        });
        total += rows.length;
        blocks.push({
          t: fill(pick(this.labels.day, lang), { n: i + 1, t: pick(SLOT_NAME[daySlots[0]], lang) + ' – ' + pick(SLOT_NAME[daySlots[daySlots.length - 1]], lang) }),
          kind: 'table',
          head: [pick(this.labels.colTime, lang), pick(this.labels.colPlace, lang), pick(this.labels.colDo, lang)],
          rows: rows,
          copyAs: 'tsv'
        });
      }
      /* 하루 한 줄 여행 팁을 마지막 블록에 붙입니다. */
      blocks.push({
        t: pick({ ko: '여행 팁', en: 'Travel notes', jp: '旅のメモ', cn: '旅行小贴士' }, lang),
        kind: 'ul',
        lines: [pick(STYLE_NOTE[style], lang)].concat(d.tips.map(function (x) { return pick(x, lang); }))
      });
      var prompt = fill(TRAVEL_PROMPT[lang] || TRAVEL_PROMPT.en, {
        dest: destName, len: pick(DAYS_NAME[days], lang), style: pick(STYLE_NAME[style], lang)
      });
      return {
        summary: fill(pick(this.labels.summary, lang), { dest: destName, days: pick(DAYS_NAME[days], lang), style: pick(STYLE_NAME[style], lang), n: total }),
        blocks: blocks,
        prompt: prompt,
        links: [{ href: d.guide.href, t: pick(d.guide.t, lang) }]
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     4. 전자책 목차 생성기
     ════════════════════════════════════════════════════════════ */
  var EBOOK = {
    ko: [
      { label: '프롤로그', ch: ['{t}, 시작하는 분께 드리는 글'] },
      { label: '1부 · 왜 지금인가', ch: ['{t}, 왜 지금 시작해야 할까요', '{a}의 실제 고민 세 가지', '{t}에 대한 흔한 오해와 사실', '{t} 주변의 시장과 흐름', '3개월 안에 첫 결과를 내는 로드맵'] },
      { label: '2부 · 준비와 기본', ch: ['{t}에 필요한 도구와 준비물', '{t} 첫걸음: 계정과 환경 만들기', '{t}의 기본 용어 10가지', '처음 일주일, 무엇부터 할까', '시간과 비용을 줄이는 준비 순서'] },
      { label: '3부 · 실전', ch: ['{t} 실전 1: 가장 쉬운 것부터', '{t} 실전 2: 한 번에 끝내는 작업 순서', '{t} 실전 3: 결과물 다듬기', '자주 하는 실수 7가지와 해결법', '실패해도 되돌아오는 체크리스트'] },
      { label: '4부 · 확장과 수익', ch: ['{t} 결과물을 알리는 방법', '{t} 결과물을 파는 곳', '가격과 상품 페이지 만들기', '꾸준히 이어 가는 주간 루틴', '1년 뒤의 {t}: 다음 단계'] },
      { label: '부록', ch: ['바로 쓰는 프롬프트 30개', '체크리스트 모음', '용어와 참고 링크'] }
    ],
    en: [
      { label: 'Prologue', ch: ['A note for anyone starting {t}'] },
      { label: 'Part 1 · Why now', ch: ['Why Start {t} Now?', 'Three Real Problems {a} Face', 'Common Myths About {t}', 'The Market Around {t}', 'A Three-Month Roadmap to a First Result'] },
      { label: 'Part 2 · Prep and basics', ch: ['Tools and Materials You Need', 'Your First Step: Accounts and Setup', 'Ten Terms to Know', 'What to Do in Week One', 'A Prep Order That Saves Time and Money'] },
      { label: 'Part 3 · In practice', ch: ['Practice 1: Start With the Easiest Part', 'Practice 2: One Workflow, Start to Finish', 'Practice 3: Polishing the Result', 'Seven Common Mistakes and Fixes', 'A Checklist for Getting Back on Track'] },
      { label: 'Part 4 · Reach and income', ch: ['Getting Your Work Seen', 'Where to Sell What You Make', 'Pricing and Product Pages', 'A Weekly Routine That Lasts', '{t} a Year Later: What Comes Next'] },
      { label: 'Appendix', ch: ['Thirty Ready-to-Use Prompts', 'Checklists', 'Glossary and Links'] }
    ],
    jp: [
      { label: 'プロローグ', ch: ['{t}を始める方へ'] },
      { label: '第1部 · なぜ今か', ch: ['{t}、なぜ今始めるのか', '{a}が実際に抱える3つの悩み', '{t}についてよくある誤解と事実', '{t}をめぐる市場と流れ', '3か月で最初の結果を出すロードマップ'] },
      { label: '第2部 · 準備と基本', ch: ['{t}に必要な道具と準備', '{t}の第一歩：アカウントと環境づくり', '覚えておきたい基本用語10', '最初の1週間にやること', '時間とお金を節約する準備の順番'] },
      { label: '第3部 · 実践', ch: ['{t}実践1：いちばん簡単なところから', '{t}実践2：ひとつの流れで最後まで', '{t}実践3：成果物を仕上げる', 'よくある失敗7つと解決法', '失敗しても戻ってこられるチェックリスト'] },
      { label: '第4部 · 広げる・売る', ch: ['{t}の成果物を知ってもらう方法', '{t}の成果物を売る場所', '価格と商品ページの作り方', '続けられる週間ルーティン', '1年後の{t} — 次のステップ'] },
      { label: '付録', ch: ['よく使うプロンプト30', 'チェックリスト集', '用語と参考リンク'] }
    ],
    cn: [
      { label: '前言', ch: ['写给开始{t}的你'] },
      { label: '第一部分 · 为什么是现在', ch: ['{t}，为什么现在开始', '{a}真正遇到的三个问题', '关于{t}的常见误解与事实', '{t}的市场与趋势', '三个月拿到第一个成果的路线图'] },
      { label: '第二部分 · 准备与基础', ch: ['{t}需要的工具与准备', '{t}第一步：账号与环境', '必须知道的十个基本术语', '第一周该做什么', '省时省钱的准备顺序'] },
      { label: '第三部分 · 实战', ch: ['{t}实战一：从最简单的开始', '{t}实战二：一次做完的流程', '{t}实战三：打磨成果', '七个常见错误与解决办法', '失败后也能回来的清单'] },
      { label: '第四部分 · 扩展与收入', ch: ['让别人看到你的{t}成果', '{t}成果可以卖到哪里', '定价与商品页制作', '能坚持下来的每周节奏', '一年后的{t}——下一步'] },
      { label: '附录', ch: ['常用提示词30个', '清单合集', '术语与参考链接'] }
    ]
  };
  var EBOOK_COUNT = { p30: [1, 1, 1, 1, 1, 1], p60: [1, 2, 2, 2, 2, 2], p100: [1, 3, 3, 3, 3, 2], p150: [1, 4, 4, 4, 4, 3] };
  var EBOOK_SIZE = { p30: 30, p60: 60, p100: 100, p150: 150 };
  var EBOOK_SIZE_LABEL = { p30: S4('30쪽', '30 pages', '30ページ', '30 页'), p60: S4('60쪽', '60 pages', '60ページ', '60 页'), p100: S4('100쪽', '100 pages', '100ページ', '100 页'), p150: S4('150쪽 이상', '150 pages or more', '150ページ以上', '150 页以上') };
  var EBOOK_PROMPT = {
    ko: '아래 목차로 전자책 《{t}》 집필을 시작합니다. 독자는 {a}, 목표 분량은 {pages}쪽입니다.\n\n[목차]\n{outline}\n\n' +
      '1) 이 목차를 다듬어 주세요. 빠진 장 3개를 제안하고, 순서가 어색한 곳을 지적해 주세요.\n' +
      '2) 각 장마다 학습 목표 3개, 소제목 5개, 실제 예시 1개, 체크리스트 1개를 설계해 주세요.\n' +
      '3) 한 장씩 쓸 수 있도록 "N장을 써 주세요" 요청문을 {n}개 만들어 주세요. 한 장은 {per}쪽, 표 1개와 예시 1개를 포함합니다.\n' +
      '4) 마지막에 표지 문구 5개와, 서점 상세페이지에 쓸 소개 문장 3개를 써 주세요.\n\n' +
      '말투는 쉽고 담백하게, 실제로 해 본 사람이 알려주는 방식으로 부탁합니다.',
    en: 'We are writing an ebook called "{t}". The reader is {a} and the target length is {pages} pages.\n\n[Outline]\n{outline}\n\n' +
      '1) Improve this outline: suggest three missing chapters and point out any order that feels wrong.\n' +
      '2) For each chapter, design three learning goals, five subheads, one real example and one checklist.\n' +
      '3) Give me {n} chapter-by-chapter request prompts ("Write chapter N"), each for about {per} pages and including one table and one example.\n' +
      '4) Finish with five cover lines and three product-page descriptions.\n\nKeep the voice plain and practical, as if written by someone who has done the work.',
    jp: '下の目次で電子書『{t}』を書きます。読者は{a}、目標分量は{pages}ページです。\n\n［目次］\n{outline}\n\n' +
      '1) この目次を改善してください。足りない章を3つ提案し、順番が不自然な箇所を指摘してください。\n' +
      '2) 各章に学習目標3つ、小見出し5つ、実例1つ、チェックリスト1つを設計してください。\n' +
      '3) 1章ずつ書けるよう「N章を書いてください」という依頼文を{n}個作ってください。1章は{per}ページ、表1つと例1つを含みます。\n' +
      '4) 最後に表紙の文言5つと、商品ページ用の紹介文3つ。\n\n語り口は平易で実直に、実際にやった人が教える形でお願いします。',
    cn: '我们按下面的目录写电子书《{t}》。读者是{a}，目标篇幅 {pages} 页。\n\n［目录］\n{outline}\n\n' +
      '1) 请优化这个目录：提出三个缺少的章节，指出顺序不顺的地方。\n' +
      '2) 每章设计三个学习目标、五个小标题、一个真实例子、一个清单。\n' +
      '3) 做出 {n} 条“请写第 N 章”的请求提示词，每章约 {per} 页，包含一个表格和一个例子。\n' +
      '4) 最后写五条封面文案和三条商品页介绍。\n\n语气平实自然，像做过的人在分享。'
  };

  TOOLS.push({
    id: 'ebook', emoji: '📖',
    name: S4('전자책 목차 생성기', 'Ebook Outline Generator', '電子書目次ジェネレーター', '电子书目录生成器'),
    sub: S4('주제·독자·분량 → 프롤로그부터 부록까지', 'Topic, reader, length → prologue to appendix', 'テーマ・読者・分量 → プロローグから付録まで', '主题、读者、篇幅 → 从前言到附录'),
    what: S4(
      '책 주제와 독자, 목표 분량을 넣으면 프롤로그·1~4부·부록까지 목차 뼈대와 장별 쪽수 배분, 챕터별 집필 프롬프트가 한 번에 나옵니다.',
      'Give a topic, a reader and a length, and you get a full outline from prologue to appendix, a page budget per chapter and prompts to write them one by one.',
      'テーマ・読者・分量を入れると、プロローグ・第1〜4部・付録までの骨組み、章ごとのページ配分、章別の執筆プロンプトが一度に出ます。',
      '输入主题、读者和目标篇幅，一次得到从前言、一到四部分到附录的目录骨架、各章页数分配与逐章写作提示词。'),
    fields: [
      { kind: 'text', id: 'topic', label: S4('책 주제', 'Book topic', '本のテーマ', '图书主题'), ph: S4('예: 40대 여성을 위한 AI 블로그 시작', 'e.g. starting an AI blog in your 40s', '例：40代女性のためのAIブログ入門', '例：40 岁女性的 AI 博客入门'), sample: S4('50대 소상공인을 위한 AI 마케팅 첫걸음', 'first steps in AI marketing for small shop owners', '50代の小規模事業者のためのAIマーケティング入門', '50 岁小微业主的 AI 营销入门'), required: true },
      { kind: 'text', id: 'aud', label: S4('타깃 독자', 'Target reader', '想定読者', '目标读者'), ph: S4('예: 가게를 혼자 운영하는 50대 사장님', 'e.g. a shop owner in her 50s working alone', '例：店をひとりで切り盛りする50代', '例：一个人看店的 50 多岁店主'), sample: S4('컴퓨터가 낯선 50대 자영업자', 'self-employed people in their 50s new to computers', 'パソコンが苦手な50代の自営業者', '不熟悉电脑的 50 多岁个体户'), required: true },
      { kind: 'chips', id: 'size', label: S4('목표 분량', 'Target length', '目標分量', '目标篇幅'), def: 'p60',
        options: [
          { v: 'p30', label: S4('30쪽', '30 pages', '30ページ', '30 页') },
          { v: 'p60', label: S4('60쪽', '60 pages', '60ページ', '60 页') },
          { v: 'p100', label: S4('100쪽', '100 pages', '100ページ', '100 页') },
          { v: 'p150', label: S4('150쪽 이상', '150 pages+', '150ページ以上', '150 页以上') }
        ] }
    ],
    labels: {
      outline: S4('목차', 'Outline', '目次', '目录'),
      pages: S4('분량 배분', 'Page budget', '分量配分', '页数分配'),
      colPart: S4('부', 'Part', '部', '部分'),
      colCh: S4('장', 'Chapters', '章', '章节'),
      colPages: S4('쪽', 'Pages', 'ページ', '页'),
      colPer: S4('장당', 'Per chapter', '1章あたり', '每章'),
      promptT: S4('챕터별 집필 프롬프트', 'Chapter writing prompt', '章別執筆プロンプト', '逐章写作提示词'),
      summary: S4('{t} · {a} · {pages} → 장 {n}개', '{t} · {a} · {pages} → {n} chapters', '{t} · {a} · {pages} → {n}章', '{t} · {a} · {pages} → {n} 章'),
      intro: S4('이 목차를 그대로 쓰셔도 되고, 장 이름만 바꿔 쓰셔도 됩니다.', 'Use it as is, or rename the chapters to fit your voice.', 'このままでも、章名だけ変えても使えます。', '可以直接用，也可以只改章节名。')
    },
    tips: {
      ko: ['60쪽 이하 짧은 책이 먼저 팔립니다. 익숙해지면 100쪽으로 늘리세요.',
        '장 이름에 숫자(3가지, 7가지)를 넣으면 목차만 봐도 내용이 그려집니다.',
        '한 장은 6~8쪽이 읽기 좋습니다. 10쪽을 넘으면 두 장으로 나누세요.'],
      en: ['Short books under 60 pages sell first. Grow to 100 once you are comfortable.',
        'Numbers in chapter titles (three, seven) tell the reader what they get.',
        'Six to eight pages per chapter reads well. Split anything longer.'],
      jp: ['60ページ以下の短い本が先に売れます。慣れたら100ページへ。',
        '章名に数字（3つ・7つ）を入れると中身が伝わります。',
        '1章は6〜8ページが読みやすいです。'],
      cn: ['60 页以内的短书更容易先卖出去，熟练后再做 100 页。',
        '章节名里带数字（三招、七点），读者一眼知道能学到什么。',
        '每章 6～8 页最好读，超过 10 页就拆成两章。']
    },
    books: ['ai1', 'ai2', 'overseas'],
    guides: [
      { href: '#books', emoji: '📚', t: S4('단비랩 전자책 서가', 'DanbiLab bookshelf', 'DanbiLab本棚', 'DanbiLab 书架') },
      { href: '../hanbok-coloring/', emoji: '🎨', t: S4('한복 색칠 스튜디오', 'Hanbok colouring studio', '韓服ぬりえスタジオ', '韩服填色工作室') }
    ],
    run: function (v, lang) {
      var t = v.topic || '', aud = v.aud || '';
      var size = v.size || 'p60';
      var parts = EBOOK[lang] || EBOOK.en;
      var counts = EBOOK_COUNT[size];
      var totalPages = EBOOK_SIZE[size];
      var map = { t: t, a: aud };
      var nCh = 0;
      var rows = [];
      var outline = [];
      parts.forEach(function (p, i) {
        var n = counts[i] || 1;
        var chs = p.ch.slice(0, n).map(function (c) { return fill(c, map); });
        nCh += chs.length;
        rows.push([p.label, String(chs.length), '']);
        outline.push(p.label);
        chs.forEach(function (c, j) { outline.push('  ' + (j + 1) + '. ' + c); });
        outline.push('');
      });
      var per = Math.max(2, Math.round(totalPages / nCh));
      rows = rows.map(function (r) {
        var chN = Number(r[1]);
        return [r[0], String(chN), (chN * per) + ' ' + pick({ ko: '쪽', en: 'pp.', jp: 'ページ', cn: '页' }, lang)];
      });
      var prompt = fill(EBOOK_PROMPT[lang] || EBOOK_PROMPT.en, {
        t: t, a: aud, pages: totalPages, outline: outline.join('\n').trim(), n: nCh, per: per
      });
      return {
        summary: fill(pick(this.labels.summary, lang), { t: t, a: aud, pages: pick(EBOOK_SIZE_LABEL[size], lang), n: nCh }),
        blocks: [
          { t: pick(this.labels.outline, lang), kind: 'pre', lines: [outline.join('\n').trim()] },
          { t: pick(this.labels.pages, lang), kind: 'table', head: [pick(this.labels.colPart, lang), pick(this.labels.colCh, lang), pick(this.labels.colPages, lang)], rows: rows, copyAs: 'tsv' },
          { t: '', kind: 'note', lines: [pick(this.labels.intro, lang)] }
        ],
        prompt: prompt
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     5. 이미지 프롬프트 생성기
     ════════════════════════════════════════════════════════════ */
  var IMG_STYLE = {
    photo: S4('실사 사진, 자연광, 50mm 렌즈, 얕은 심도, 실제와 가까운 색', 'photorealistic photograph, natural daylight, 50mm lens, shallow depth of field, true-to-life colour', '実写写真、自然光、50mmレンズ、浅い被写界深度、実物に近い色', '写实照片、自然光、50mm 镜头、浅景深、接近真实的色彩'),
    watercolor: S4('부드러운 수채화, 종이 질감, 옅은 번짐, 차분한 색조', 'soft watercolour painting, visible paper grain, gentle washes, muted palette', '柔らかな水彩画、紙の質感、淡いにじみ、落ち着いた色調', '柔和的水彩、纸纹质感、淡淡的晕染、克制的色调'),
    three: S4('친근한 3D 렌더, 부드러운 스튜디오 조명, 둥근 형태, 점토 질감, 파스텔 색', 'friendly 3D render, soft studio lighting, rounded shapes, clay material, pastel palette', '親しみやすい3Dレンダー、柔らかなスタジオ照明、丸い形、粘土質感、パステル色', '亲切的 3D 渲染、柔和棚拍光、圆润造型、黏土质感、马卡龙色'),
    coloring: S4('색칠공부용 검은 선화, 일정한 선 굵기, 명암 없음, 흰 배경', 'clean black line art for a colouring book, even line weight, no shading, white background', 'ぬりえ用の黒い線画、一定の線の太さ、陰影なし、白背景', '填色用黑色线稿、线条粗细一致、无阴影、白色背景'),
    minimal: S4('미니멀한 플랫 일러스트, 두 가지 색, 단순한 도형, 넉넉한 여백', 'minimal flat illustration, two-colour palette, simple geometric shapes, generous negative space', 'ミニマルなフラットイラスト、2色、単純な図形、余白多め', '极简扁平插画、两种颜色、简单图形、大量留白')
  };
  var IMG_STYLE_NAME = {
    photo: S4('실사', 'Photo', '実写', '写实'),
    watercolor: S4('수채화', 'Watercolour', '水彩', '水彩'),
    three: S4('3D', '3D', '3D', '3D'),
    coloring: S4('컬러링 선화', 'Line art', 'ぬりえ線画', '线稿'),
    minimal: S4('미니멀', 'Minimal', 'ミニマル', '极简')
  };
  var IMG_RATIO = {
    '1:1': S4('정사각 구도, 피사체를 가운데', 'square composition, subject centred', '正方形構図、被写体を中央に', '方形构图，主体居中'),
    '9:16': S4('세로 구도, 피사체는 위쪽 3분의 1, 아래는 자막 자리로 비우기', 'vertical composition, subject in the upper third, space below for captions', '縦構図、被写体は上3分の1、下は字幕用に空ける', '竖版构图，主体在上三分之一，下方留给字幕'),
    '16:9': S4('가로 구도, 피사체는 오른쪽, 왼쪽은 제목 자리로 비우기', 'wide composition, subject right of centre, empty space on the left for a title', '横構図、被写体は右、左はタイトル用に空ける', '横版构图，主体偏右，左侧留标题空间')
  };
  var IMG_LIGHT = [
    S4('아침 창가의 부드러운 빛', 'soft morning window light', '朝の窓辺の柔らかな光', '清晨窗边的柔光'),
    S4('해질 무렵의 따뜻한 역광', 'warm golden-hour backlight', '夕暮れの温かな逆光', '黄昏的温暖逆光'),
    S4('흐린 날의 고른 확산광', 'overcast diffused daylight', '曇りの日の均一な拡散光', '阴天均匀的散射光')
  ];
  var IMG_AVOID = {
    text: S4('글자·워터마크 없음', 'no text, no letters, no watermark', '文字・ウォーターマークなし', '没有文字与水印'),
    face: S4('얼굴이 보이지 않게, 사람 클로즈업 없음', 'no visible faces, no close-up people', '顔が見えないように、人物のアップなし', '不露脸，没有人物特写'),
    logo: S4('브랜드 로고·상표 없음', 'no brand logos, no trademarks', 'ブランドロゴ・商標なし', '没有品牌标志与商标'),
    hands: S4('손·손가락 없음', 'no hands, no fingers', '手・指なし', '没有手与手指')
  };
  var IMG_PROMPT = {
    ko: '아래 이미지 프롬프트를 다듬어 주세요.\n\n기본 프롬프트: {p}\n\n' +
      '1) 이 프롬프트로 만들 이미지가 어떤 장면인지 한 줄로 설명해 주세요.\n' +
      '2) 같은 뜻을 살리면서 구도를 바꾼 영문 프롬프트 5개를 만들어 주세요(클로즈업, 와이드, 위에서, 정면, 사물만).\n' +
      '3) 사람이 들어가는 경우 얼굴이 보이지 않게 하는 표현을 넣어 주세요.\n' +
      '4) 마지막에 이 이미지를 쓸 때의 저작권·초상권 주의를 3줄로 정리해 주세요.',
    en: 'Refine this image prompt.\n\nBase prompt: {p}\n\n' +
      '1) Describe in one line what the resulting image will look like.\n' +
      '2) Give five English variations that keep the meaning but change the framing (close-up, wide, from above, straight on, object only).\n' +
      '3) If people appear, add wording that keeps faces out of view.\n' +
      '4) Finish with three lines on copyright and likeness cautions for using the image.',
    jp: '次の画像プロンプトを整えてください。\n\n基本プロンプト: {p}\n\n' +
      '1) このプロンプトでできる画像を1行で説明してください。\n' +
      '2) 意味を保ちながら構図を変えた英語プロンプト5つ（アップ、ワイド、俯瞰、正面、物だけ）。\n' +
      '3) 人が入る場合は顔が見えない表現を加えてください。\n' +
      '4) 最後に著作権・肖像権の注意を3行で。',
    cn: '请优化下面的图片提示词。\n\n基础提示词：{p}\n\n' +
      '1) 用一句话说明这张图会是什么样子。\n' +
      '2) 保持含义、改变构图的五个英文提示词（特写、广角、俯视、正面、只拍物品）。\n' +
      '3) 若有人物，加上不露脸的表述。\n' +
      '4) 最后用三行说明版权与肖像权注意。'
  };

  TOOLS.push({
    id: 'image', emoji: '🎨',
    name: S4('이미지 프롬프트 생성기', 'Image Prompt Generator', '画像プロンプト生成', '图片提示词生成器'),
    sub: S4('피사체·화풍·비율 → 영문·한글 프롬프트', 'Subject, style, ratio → English and Korean prompts', '被写体・画風・比率 → 英語と韓国語のプロンプト', '主体、风格、比例 → 英文与中文提示词'),
    what: S4(
      '피사체와 화풍, 비율, 빼고 싶은 요소를 고르면 바로 복사해 쓸 수 있는 영문 프롬프트 3개와 한글 설명이 나옵니다.',
      'Choose a subject, a style, a ratio and what to leave out, and you get three copy-ready English prompts plus a plain description.',
      '被写体・画風・比率・避けたい要素を選ぶと、すぐ使える英語プロンプト3つと説明が出ます。',
      '选择主体、风格、比例与要避免的元素，得到三条可直接使用的英文提示词和一段说明。'),
    fields: [
      { kind: 'text', id: 'subject', label: S4('피사체', 'Subject', '被写体', '主体'), ph: S4('예: 크림색 벽과 나무 테이블이 있는 작은 카페', 'e.g. a small cafe with cream walls and a wooden table', '例：クリーム色の壁と木のテーブルの小さなカフェ', '例：奶油色墙面、木桌的小咖啡店'), sample: S4('햇살 드는 창가에 놓인 커피 한 잔과 책', 'a cup of coffee and a book on a sunny windowsill', '日差しの窓辺に置かれたコーヒーと本', '阳光窗台上的一杯咖啡和一本书'), required: true },
      { kind: 'chips', id: 'style', label: S4('화풍', 'Style', '画風', '风格'), def: 'photo',
        options: [
          { v: 'photo', label: S4('실사', 'Photo', '実写', '写实') },
          { v: 'watercolor', label: S4('수채화', 'Watercolour', '水彩', '水彩') },
          { v: 'three', label: S4('3D', '3D', '3D', '3D') },
          { v: 'coloring', label: S4('컬러링 선화', 'Line art', 'ぬりえ線画', '线稿') },
          { v: 'minimal', label: S4('미니멀', 'Minimal', 'ミニマル', '极简') }
        ] },
      { kind: 'chips', id: 'ratio', label: S4('비율', 'Ratio', '比率', '比例'), def: '16:9',
        options: [
          { v: '1:1', label: S4('1:1', '1:1', '1:1', '1:1') },
          { v: '9:16', label: S4('9:16', '9:16', '9:16', '9:16') },
          { v: '16:9', label: S4('16:9', '16:9', '16:9', '16:9') }
        ] },
      { kind: 'chips', id: 'avoid', label: S4('빼고 싶은 요소 (여러 개 선택)', 'Leave out (choose any)', '避けたい要素（複数可）', '要避免（可多选）'), multi: true, def: ['text'],
        options: [
          { v: 'text', label: S4('글자', 'Text', '文字', '文字') },
          { v: 'face', label: S4('얼굴', 'Faces', '顔', '人脸') },
          { v: 'logo', label: S4('로고', 'Logos', 'ロゴ', '标志') },
          { v: 'hands', label: S4('손', 'Hands', '手', '手') }
        ] }
    ],
    labels: {
      en3: S4('영문 프롬프트 3개', 'Three English prompts', '英語プロンプト3つ', '三条英文提示词'),
      ko1: S4('한글 설명', 'Plain description', '韓国語の説明', '中文说明'),
      how: S4('쓰는 법', 'How to use it', '使い方', '用法'),
      summary: S4('{s} · {st} · {r} → 프롬프트 3개', '{s} · {st} · {r} → three prompts', '{s} · {st} · {r} → プロンプト3つ', '{s} · {st} · {r} → 三条提示词')
    },
    tips: {
      ko: ['피사체는 영어로 적으면 결과가 더 정확합니다. 한글로 적었다면 영어 명사로 바꿔 넣어 보세요.',
        'Midjourney는 뒤에 --ar 16:9 처럼 비율을 붙입니다. DALL·E와 Gemini는 문장으로 쓰면 됩니다.',
        '"no text"를 넣어도 글자가 생길 때가 있습니다. 그럴 때는 "empty space"를 넣어 보세요.'],
      en: ['Write the subject in English for tighter results.',
        'Midjourney takes --ar 16:9 at the end; DALL·E and Gemini prefer a sentence.',
        'If letters still appear, add "empty space" to the prompt.'],
      jp: ['被写体は英語で書くと精度が上がります。',
        'Midjourneyは末尾に --ar 16:9、DALL·EとGeminiは文章で指定します。',
        '文字が出てしまうときは "empty space" を足してみてください。'],
      cn: ['主体用英文写，结果更准。',
        'Midjourney 在末尾加 --ar 16:9，DALL·E 与 Gemini 用句子说明即可。',
        '若仍出现文字，加上 "empty space"。']
    },
    books: ['adobe', 'stock', 'overseas'],
    guides: [
      { href: '#image-ai', emoji: '🎯', t: S4('이미지 AI 레시피', 'Image AI recipe', '画像AIのレシピ', '图像 AI 配方') },
      { href: '#prompts', emoji: '📚', t: S4('프롬프트 도서관', 'Prompt library', 'プロンプト図書館', '提示词库') }
    ],
    run: function (v, lang) {
      var s = (v.subject || '').trim();
      var style = v.style || 'photo', ratio = v.ratio || '16:9';
      var avoid = v.avoid && v.avoid.length ? v.avoid : ['text'];
      var st = pick(IMG_STYLE[style], lang);
      var rt = pick(IMG_RATIO[ratio], lang);
      var av = avoid.map(function (a) { return pick(IMG_AVOID[a], lang); }).join(', ');
      var en = [];
      IMG_LIGHT.forEach(function (lt, i) {
        en.push(s + ', ' + pick(IMG_STYLE[style], 'en') + ', ' + pick(lt, 'en') + ', ' + pick(IMG_RATIO[ratio], 'en') + ', ' +
          avoid.map(function (a) { return pick(IMG_AVOID[a], 'en'); }).join(', ') + ', high detail' + (ratio ? ' --ar ' + ratio : ''));
      });
      var ko = s + ', ' + st + ', ' + pick(IMG_LIGHT[0], lang) + ', ' + rt + ', ' + av;
      var how = pick({
        ko: ['Midjourney: 뒤에 --ar ' + ratio + ' 를 그대로 붙여 넣으세요.',
          'DALL·E · Gemini: --ar 를 지우고 "가로로 긴 이미지"처럼 말로 적으세요.',
          '글자가 자꾸 생기면 "clean empty space"를 한 번 더 넣어 보세요.'],
        en: ['Midjourney: keep the --ar ' + ratio + ' at the end.',
          'DALL·E and Gemini: drop --ar and say "a wide image" in words.',
          'If letters keep appearing, add "clean empty space".'],
        jp: ['Midjourney: 末尾の --ar ' + ratio + ' をそのまま使います。',
          'DALL·E・Gemini: --ar を消して「横長の画像」と言葉で指定します。',
          '文字が出るときは "clean empty space" を足してみてください。'],
        cn: ['Midjourney：保留末尾的 --ar ' + ratio + '。',
          'DALL·E 与 Gemini：去掉 --ar，用文字说“横向长图”。',
          '一直出现文字时，加上 "clean empty space"。']
      }, lang);
      var prompt = fill(IMG_PROMPT[lang] || IMG_PROMPT.en, { p: en[0] });
      return {
        summary: fill(pick(this.labels.summary, lang), { s: s, st: pick(IMG_STYLE_NAME[style], lang), r: ratio, n: en.length }),
        blocks: [
          { t: pick(this.labels.en3, lang), kind: 'pre', lines: [en[0], '', en[1], '', en[2]] },
          { t: pick(this.labels.ko1, lang), kind: 'pre', lines: [ko] },
          { t: pick(this.labels.how, lang), kind: 'ul', lines: how }
        ],
        prompt: prompt
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     6. 사업계획서 작성 도우미 (PSST)
     ════════════════════════════════════════════════════════════ */
  var PSST = {
    ko: [
      { k: 'P', label: '문제인식 (Problem)', lines: [
        '[지역]의 [고객]은 [구체적인 불편]을 겪고 있지만, 지금은 [기존 대안]으로 버티고 있습니다.',
        '이 시장은 [규모: 인구·점포 수·검색량] 정도이고, 최근 [변화]가 빠르게 진행되고 있습니다.',
        '근거: [통계·인터뷰 n명·설문 n건]에서 [비율]%가 같은 어려움을 말했습니다.'] },
      { k: 'S', label: '실현가능성 (Solution)', lines: [
        '저는 [경력 n년·자격·운영 경험]으로 이 문제를 직접 다뤄 왔습니다.',
        '해결 방식은 [한 줄 정의]이며, 기존 [대안]과 달리 [차별점]이 있습니다.',
        '이미 [시범 운영·매출·후기 n건]으로 수요를 확인했습니다.'] },
      { k: 'S', label: '성장전략 (Scale-up)', lines: [
        '첫 3개월은 [채널 1]에서 [목표], 다음 6개월은 [채널 2]로 넓힙니다.',
        '수익은 [가격] × [월 n건] 구조이고, 원가는 [비율]%입니다.',
        '1년 뒤 [매출·고객 수·점포 수]를 목표로 합니다.'] },
      { k: 'T', label: '팀구성 (Team)', lines: [
        '대표 1인 체제로 시작하며, [역할]을 맡습니다.',
        '외부 협력: [세무·디자인·배송·강사] 중 [필요한 것]을 [방식]으로 맡깁니다.',
        '필요 인력은 [시점]에 [직무] 1명을 채용할 계획입니다.'] }
    ],
    en: [
      { k: 'P', label: 'Problem', lines: [
        'In [area], [customer] struggles with [specific problem], and today they cope with [current alternative].',
        'The market is about [size: population, shops, search volume], and [change] has been moving fast.',
        'Evidence: in [survey of n people], [x]% named the same difficulty.'] },
      { k: 'S', label: 'Solution', lines: [
        'I have worked on this problem directly for [n] years, with [qualification or operating experience].',
        'The approach is [one-line definition], and unlike [current alternative] it [difference].',
        'Demand is already proven by [pilot, sales or n reviews].'] },
      { k: 'S', label: 'Scale-up', lines: [
        'In the first three months we [goal] on [channel one], then widen to [channel two] over six months.',
        'Revenue is [price] times [n] a month, with costs at [x]%.',
        'After a year the target is [revenue, customers or stores].'] },
      { k: 'T', label: 'Team', lines: [
        'I start as a one-person company and own [role].',
        'Outside help: [tax, design, delivery, teaching] handled by [how].',
        'One [job title] will be hired at [point].'] }
    ],
    jp: [
      { k: 'P', label: '課題認識（Problem）', lines: [
        '[地域]の[顧客]は[具体的な不便]を抱えていますが、今は[従来の代替手段]でしのいでいます。',
        '市場は[規模：人口・店舗数・検索数]ほどで、最近[変化]が急速に進んでいます。',
        '根拠：[統計・インタビューn人・アンケートn件]で[割合]%が同じ悩みを挙げています。'] },
      { k: 'S', label: '実現可能性（Solution）', lines: [
        '私は[経歴n年・資格・運営経験]でこの課題に直接取り組んできました。',
        '解決方法は[一行の定義]で、従来の[代替手段]と違い[差別化点]があります。',
        'すでに[試験運営・売上・口コミn件]で需要を確認しています。'] },
      { k: 'S', label: '成長戦略（Scale-up）', lines: [
        '最初の3か月は[チャネル1]で[目標]、次の6か月で[チャネル2]に広げます。',
        '収益は[価格]×[月n件]の構造で、原価は[割合]%です。',
        '1年後に[売上・顧客数・店舗数]を目指します。'] },
      { k: 'T', label: 'チーム構成（Team）', lines: [
        '代表1人の体制で始め、[役割]を担います。',
        '外部連携：[税務・デザイン・配送・講師]のうち[必要なもの]を[方法]で依頼します。',
        '[時期]に[職種]を1名採用する計画です。'] }
    ],
    cn: [
      { k: 'P', label: '问题认知（Problem）', lines: [
        '[地区]的[客户]正面临[具体不便]，目前只能用[现有替代方案]勉强应对。',
        '这个市场规模约为[人口、店铺数、搜索量]，最近[变化]正在快速发生。',
        '依据：在[统计、访谈 n 人、问卷 n 份]中，[比例]% 提到同样的困难。'] },
      { k: 'S', label: '可行性（Solution）', lines: [
        '我以[n 年经验、资质、运营经历]直接处理过这个问题。',
        '解决方式是[一句话定义]，与[现有方案]不同之处在于[差异化]。',
        '已经通过[试运营、营收、n 条评价]验证需求。'] },
      { k: 'S', label: '成长战略（Scale-up）', lines: [
        '前三个月在[渠道一]做到[目标]，接下来六个月扩展到[渠道二]。',
        '收入结构是[价格]×[每月 n 单]，成本占[比例]%。',
        '一年后目标是[营收、客户数、门店数]。'] },
      { k: 'T', label: '团队构成（Team）', lines: [
        '以一人公司起步，由我负责[角色]。',
        '外部协作：[税务、设计、配送、讲师]中把[需要的部分]以[方式]外包。',
        '计划在[时间点]招聘 1 名[岗位]。'] }
    ]
  };
  var PSST_PURPOSE = {
    gov: S4('정부지원사업', 'a government grant', '国の支援事業', '政府扶持项目'),
    fund: S4('소상공인 자금', 'small business funding', '小規模事業者の資金', '小微经营者贷款'),
    start: S4('창업 제안', 'a startup pitch', '起業提案', '创业提案')
  };
  var PSST_NOTE = {
    gov: S4('심사는 정책 목표(일자리·지역·청년·여성기업·고용)와 정량 지표, 사업비 집행 계획을 먼저 봅니다. 문장마다 숫자와 근거를 넣으세요.',
      'Reviewers look first at policy fit (jobs, region, youth, women-owned, hiring), measured targets and how the money is spent. Put a number and a source in every sentence.',
      '審査は政策目標（雇用・地域・若者・女性企業）と定量指標、事業費の執行計画を先に見ます。文ごとに数字と根拠を。',
      '评审先看政策目标（就业、地区、青年、女性企业）、量化指标与资金使用计划。每句话都要有数字和依据。'),
    fund: S4('자금 심사는 매출·원가·상환 계획과 기존 부채를 봅니다. 월 매출과 매달 갚을 수 있는 금액을 숫자로 적으세요.',
      'Funding reviews look at sales, costs, repayment and existing debt. Write the monthly sales and the amount you can repay each month.',
      '資金審査は売上・原価・返済計画・既存の借入を見ます。月商と毎月返せる額を数字で。',
      '资金审核看营收、成本、还款计划与既有负债。写出月营收和每月可还金额。'),
    start: S4('창업 제안·투자 검토는 시장 규모, 차별성, 회수 기간을 봅니다. 3년 뒤의 숫자를 꼭 넣으세요.',
      'A pitch is judged on market size, difference and payback. Include the numbers for year three.',
      '起業提案・投資検討は市場規模、差別化、回収期間を見ます。3年後の数字を必ず。',
      '创业提案与投资评估看市场规模、差异化与回本周期。一定要写三年后的数字。')
  };
  var PSST_PROMPT = {
    ko: '아래 뼈대로 {purpose}용 사업계획서를 완성해 주세요.\n\n- 아이템·매장명: {item}\n- 대상 고객: {cust}\n- 목적: {purpose}\n\n' +
      '각 항목(문제인식-실현가능성-성장전략-팀구성)마다\n' +
      '1) 핵심을 3문장으로 쓰고\n2) 제가 채울 숫자는 [ ]로 남기고\n3) 근거로 쓸 수 있는 통계·인터뷰 질문 3개를 제안해 주세요.\n\n' +
      '분량은 A4 5장, 표 2개(시장 규모·매출 계획)를 포함합니다. 처음에 1장 요약을 먼저 보여 주고, 제가 "좋아"라고 하면 전체를 써 주세요.\n' +
      '문장은 짧고 담백하게, 과장 표현 없이 써 주세요.',
    en: 'Complete a business plan for {purpose} from the skeleton below.\n\n- Item or shop name: {item}\n- Target customer: {cust}\n- Purpose: {purpose}\n\n' +
      'For each section (Problem, Solution, Scale-up, Team)\n1) write the core in three sentences,\n2) leave the numbers I must fill as [ ],\n3) suggest three statistics or interview questions I can use as evidence.\n\n' +
      'Length: five A4 pages including two tables (market size and sales plan). Show a one-page summary first; when I say "good", write the whole thing.\nKeep sentences short and plain, with no hype.',
    jp: '下の骨組みで{purpose}用の事業計画書を完成させてください。\n\n- アイテム・店名: {item}\n- 対象顧客: {cust}\n- 目的: {purpose}\n\n' +
      '各項目（課題認識・実現可能性・成長戦略・チーム）ごとに\n1) 要点を3文で\n2) 私が埋める数字は[ ]で残し\n3) 根拠に使える統計・インタビューの質問3つを提案してください。\n\n' +
      '分量はA4で5枚、表2つ（市場規模・売上計画）を含みます。最初に1枚の要約を見せてください。「いいね」で全体を書いてください。\n誇張のない短い文で。',
    cn: '请按下述骨架完成用于{purpose}的商业计划书。\n\n- 项目或店名：{item}\n- 目标客户：{cust}\n- 目的：{purpose}\n\n' +
      '每个部分（问题认知、可行性、成长战略、团队）都要\n1) 用三句话写核心\n2) 需要我填的数字用[ ]留空\n3) 提出三条可作依据的统计或访谈问题。\n\n' +
      '篇幅 A4 五页，含两个表（市场规模、营收计划）。先给我一页摘要，我说“好”后再写全文。\n句子简短平实，不要夸张。'
  };

  TOOLS.push({
    id: 'plan', emoji: '📊',
    name: S4('사업계획서 작성 도우미', 'Business Plan Helper', '事業計画書アシスタント', '商业计划书助手'),
    sub: S4('아이템·고객·목적 → PSST 뼈대 문장', 'Item, customer, purpose → a PSST skeleton', 'アイテム・顧客・目的 → PSSTの骨組み', '项目、客户、目的 → PSST 骨架句'),
    what: S4(
      '아이템과 고객, 목적을 넣으면 문제인식-실현가능성-성장전략-팀구성(PSST) 네 항목의 핵심 문장 뼈대가 나옵니다. 빈칸만 채우면 초안이 됩니다.',
      'Give an item, a customer and a purpose, and you get core sentences for Problem, Solution, Scale-up and Team. Fill the brackets and you have a draft.',
      'アイテム・顧客・目的を入れると、課題認識・実現可能性・成長戦略・チーム（PSST）の骨組み文が出ます。空欄を埋めれば下書きになります。',
      '输入项目、客户与目的，就得到问题认知、可行性、成长战略、团队（PSST）四部分的核心句骨架。填好括号就是初稿。'),
    fields: [
      { kind: 'text', id: 'item', label: S4('아이템·매장명', 'Item or shop name', 'アイテム・店名', '项目或店名'), ph: S4('예: 무인카페 OG 2호점', 'e.g. second unmanned cafe', '例：無人カフェ2号店', '例：无人咖啡店二号店'), sample: S4('주말 체험농장과 무인카페 로컬푸드 매대', 'a weekend farm experience with a local-food shelf in the cafe', '週末の体験農園と無人カフェの地元農産物棚', '周末体验农场与无人咖啡店本地农产品货架'), required: true },
      { kind: 'text', id: 'cust', label: S4('대상 고객', 'Target customer', '対象顧客', '目标客户'), ph: S4('예: 안성 40~50대 가족 단위', 'e.g. families in their 40s and 50s nearby', '例：近隣の40〜50代の家族', '例：附近 40～50 岁的家庭'), sample: S4('안성·평택의 40~50대 가족과 아이', 'families with children in Anseong and Pyeongtaek', '安城・平沢の40〜50代の家族と子ども', '安城、平泽 40～50 岁家庭与孩子'), required: true },
      { kind: 'chips', id: 'purpose', label: S4('목적', 'Purpose', '目的', '目的'), def: 'gov',
        options: [
          { v: 'gov', label: S4('정부지원사업', 'Government grant', '国の支援事業', '政府扶持') },
          { v: 'fund', label: S4('소상공인 자금', 'Small business funding', '小規模事業者の資金', '小微贷款') },
          { v: 'start', label: S4('창업 제안', 'Startup pitch', '起業提案', '创业提案') }
        ] }
    ],
    labels: {
      summary: S4('{i} · {c} · {p} → 네 항목 12문장', '{i} · {c} · {p} → twelve sentences', '{i} · {c} · {p} → 4項目12文', '{i} · {c} · {p} → 四部分十二句'),
      note: S4('목적에 맞춘 강조점', 'What your reviewer will weigh', '目的別の強調点', '按目的该强调什么'),
      promptT: S4('항목별 작성 프롬프트', 'Section writing prompt', '項目別作成プロンプト', '分部分写作提示词')
    },
    tips: {
      ko: ['대괄호는 반드시 숫자로 바꾸세요. 비어 있는 칸이 심사에서 가장 먼저 걸립니다.',
        '문제인식에는 실제 인터뷰 3명이라도 넣으면 설득력이 크게 올라갑니다.',
        '한 장 요약을 먼저 쓰고, 그다음에 항목을 늘리면 훨씬 빨리 끝납니다.'],
      en: ['Turn every bracket into a number. Blank fields are the first thing a reviewer notices.',
        'Three real interviews in the Problem section lift the whole plan.',
        'Write the one-page summary first, then expand. It is much faster.'],
      jp: ['[ ]は必ず数字に変えてください。空欄は審査で最初に見られます。',
        '課題認識に実際のインタビュー3件を入れるだけで説得力が増します。',
        'まず1枚要約を書いてから項目を増やすと早く終わります。'],
      cn: ['每个[ ]都要换成数字，空着的地方最容易被看出问题。',
        '问题认知里放三条真实访谈，说服力会明显提高。',
        '先写一页摘要，再扩展各部分，会快很多。']
    },
    books: ['localmkt', 'unmanned', 'farm365'],
    guides: [
      { href: '#small-shop', emoji: '🎯', t: S4('매장·소상공인 레시피', 'Small shop recipe', '店舗・小規模事業のレシピ', '门店与小生意配方') },
      { href: '#ebook', emoji: '📖', t: S4('전자책으로 확장하기', 'Turn it into an ebook', '電子書に広げる', '扩展成电子书') }
    ],
    run: function (v, lang) {
      var item = v.item || '', cust = v.cust || '';
      var purpose = v.purpose || 'gov';
      var secs = PSST[lang] || PSST.en;
      var blocks = secs.map(function (s) {
        return { t: s.label, kind: 'ul', lines: s.lines };
      });
      blocks.push({ t: pick(this.labels.note, lang), kind: 'note', lines: [pick(PSST_NOTE[purpose], lang)] });
      var prompt = fill(PSST_PROMPT[lang] || PSST_PROMPT.en, {
        item: item, cust: cust, purpose: pick(PSST_PURPOSE[purpose], lang)
      });
      var map = { t: item, a: cust };
      return {
        summary: fill(pick(this.labels.summary, lang), { i: item, c: cust, p: pick(PSST_PURPOSE[purpose], lang) }),
        blocks: blocks.map(function (b) {
          return { t: b.t, kind: b.kind, lines: b.lines.map(function (x) { return fill(x, map); }) };
        }),
        prompt: prompt
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     7. AI 교육 자료 제작 도구
     ════════════════════════════════════════════════════════════ */
  var EDU_AUD = {
    beginner: S4('AI가 처음인 분', 'total beginners', 'AIが初めての方', 'AI 新手'),
    owner: S4('소상공인', 'small business owners', '小規模事業者', '小微业主'),
    senior: S4('시니어', 'older learners', 'シニア', '长者'),
    office: S4('직장인', 'office workers', '会社員', '上班族')
  };
  var EDU_PRACTICE = {
    beginner: [
      S4('스마트폰으로 오늘 할 일을 AI에게 정리시키기', 'Ask AI to sort today\'s to-do list on a phone', 'スマホで今日の予定をAIに整理させる', '用手机让 AI 整理今天的待办'),
      S4('가족 행사 안내문 초안 만들기', 'Draft a family event notice', '家族行事の案内文の下書き', '起草家庭活动通知'),
      S4('사진 한 장으로 여행 일정 짜기', 'Build a day plan from one photo', '写真1枚から旅行日程を作る', '用一张照片做一天行程')
    ],
    owner: [
      S4('가게 소개 문구 3종 만들기', 'Write three versions of a shop introduction', '店の紹介文を3種類作る', '写三种店铺介绍文案'),
      S4('리뷰 답글 10개 초안 만들기', 'Draft ten review replies', 'レビュー返信を10件下書き', '起草十条评价回复'),
      S4('이번 주 홍보 문구와 썸네일 문구 만들기', 'Write this week\'s promo and thumbnail lines', '今週の宣伝文とサムネ文言を作る', '写本周宣传语与封面文案')
    ],
    senior: [
      S4('병원 예약 안내문을 쉽게 바꿔 읽기', 'Rewrite a hospital notice in plain words', '病院の案内をやさしい言葉に変える', '把医院通知改成好懂的话'),
      S4('손주에게 보낼 문자를 정중하게 다듬기', 'Polish a text to a grandchild', '孫へのメッセージを整える', '把发给孙辈的消息改得得体'),
      S4('약 복용 시간표 만들기', 'Build a medicine timetable', '薬の服用時間表を作る', '做一张服药时间表')
    ],
    office: [
      S4('회의록을 3줄로 요약하기', 'Summarise meeting notes in three lines', '議事録を3行に要約', '把会议记录总结成三行'),
      S4('보고서 초안 구조 잡기', 'Outline a report draft', '報告書の下書き構成を作る', '搭出报告初稿结构'),
      S4('정중한 거절 메일 쓰기', 'Write a polite refusal email', '丁寧な断りメールを書く', '写一封礼貌的拒绝邮件')
    ]
  };
  var EDU_PACE = {
    beginner: S4('한 단계씩 화면을 같이 보며, 한 번에 두 개를 넘기지 않습니다.', 'One step at a time, sharing the screen, never more than two steps at once.', '1ステップずつ画面を一緒に見て、一度に2つ以上進めません。', '一步一步一起看屏幕，一次不超过两步。'),
    owner: S4('가게 상황을 예시로 씁니다. 오늘 저녁에 바로 쓸 수 있는 것을 만듭니다.', 'Use their own shop as the example, and make something usable tonight.', '店の状況を例にします。今夜すぐ使えるものを作ります。', '用他们自己的店做例子，做出今晚就能用的东西。'),
    senior: S4('글씨는 크게, 말은 천천히, 같은 설명을 두 번 합니다. 손으로 적는 자료를 함께 줍니다.', 'Large text, slow speech, repeat each step twice, with a printed handout.', '文字は大きく、ゆっくり、同じ説明を2回。紙の資料も配ります。', '字要大、语速要慢、每个步骤讲两遍，配纸质讲义。'),
    office: S4('업무 예시로 바로 적용합니다. 퇴근 전 30분에 쓸 수 있는 것부터.', 'Apply it to real work tasks, starting with something they can use in 30 minutes.', '業務の例にすぐ当てはめます。退勤前30分で使えるものから。', '直接用工作场景练习，从下班前 30 分钟就能用的开始。')
  };
  var EDU_PHASE = {
    intro: S4('도입', 'Opening', '導入', '导入'),
    concept: S4('개념', 'Concepts', '概念', '概念'),
    demo: S4('시연', 'Demo', 'デモ', '演示'),
    prac1: S4('실습 1', 'Practice 1', '実習1', '练习一'),
    prac2: S4('실습 2', 'Practice 2', '実習2', '练习二'),
    lunch: S4('점심', 'Lunch', '昼食', '午餐'),
    present: S4('발표', 'Show and tell', '発表', '展示'),
    check: S4('점검', 'Check', '点検', '检查'),
    qa: S4('질문', 'Questions', '質問', '提问'),
    close: S4('마무리', 'Closing', 'まとめ', '收尾')
  };
  var EDU_ROWS = {
    h1: [['intro', 5], ['concept', 15], ['demo', 10], ['prac1', 20], ['check', 5], ['qa', 5]],
    h2: [['intro', 10], ['concept', 25], ['demo', 20], ['prac1', 25], ['prac2', 25], ['check', 5], ['qa', 8], ['close', 2]],
    day: [['intro', 15], ['concept', 50], ['demo', 40], ['prac1', 60], ['lunch', 60], ['prac2', 70], ['present', 30], ['check', 10], ['qa', 20], ['close', 5]]
  };
  var EDU_LEN = { h1: S4('1시간', '1 hour', '1時間', '1 小时'), h2: S4('2시간', '2 hours', '2時間', '2 小时'), day: S4('원데이 6시간', 'a full day, 6 hours', '1日6時間', '全天 6 小时') };
  var EDU_PROMPT = {
    ko: '아래 뼈대로 AI 강의 교안과 슬라이드를 만들어 주세요.\n\n- 대상: {a}\n- 시간: {len}\n- 주제: {t}\n\n' +
      '1) 시간표를 분 단위로 확정하고, 각 블록의 강사 멘트 3줄과 화면에 띄울 예시를 적어 주세요.\n' +
      '2) 슬라이드는 모두 {slides}장으로, 한 장에 한 메시지만 담아 주세요.\n' +
      '3) 실습 과제 3개를 준비하고, 각 과제의 완료 기준(이렇게 되면 성공)을 한 줄로 적어 주세요.\n' +
      '4) 참가자가 막혔을 때 쓸 도움말 5개와, 자주 나올 질문 5개와 답을 준비해 주세요.\n' +
      '5) 마지막에 1장짜리 배포 자료(오늘 배운 것 3줄 + 다음에 할 일 1가지)를 만들어 주세요.\n\n' +
      '초보자가 중간에 포기하지 않도록, 각 블록 사이에 "여기까지 된 사람?" 확인 문장을 넣어 주세요.',
    en: 'Build an AI class plan and slides from this skeleton.\n\n- Audience: {a}\n- Length: {len}\n- Topic: {t}\n\n' +
      '1) Fix the timetable in minutes; for each block give three lines of teacher talk and the example on screen.\n' +
      '2) Use {slides} slides in total, one message per slide.\n' +
      '3) Prepare three practice tasks, each with a one-line success test.\n' +
      '4) Add five unblocking tips and five likely questions with answers.\n' +
      '5) Finish with a one-page handout: three things learned and one next step.\n\n' +
      'Add a check-in question between blocks ("who is with me so far?") so nobody drops out.',
    jp: '下の骨組みでAI講座の指導案とスライドを作ってください。\n\n- 対象: {a}\n- 時間: {len}\n- テーマ: {t}\n\n' +
      '1) 時間割を分単位で確定し、各ブロックの講師コメント3行と画面に出す例を書いてください。\n' +
      '2) スライドは全部で{slides}枚、1枚に1メッセージ。\n' +
      '3) 実習課題3つと、それぞれの達成基準を1行で。\n' +
      '4) つまずいたときの助け5つ、よく出る質問5つと答え。\n' +
      '5) 最後に1枚の配布資料（今日の3行＋次にやること1つ）。\n\n途中で諦める人が出ないよう、ブロックの間に「ここまでできた人？」の確認を入れてください。',
    cn: '请按下述骨架做一份 AI 课程教案与幻灯片。\n\n- 对象：{a}\n- 时长：{len}\n- 主题：{t}\n\n' +
      '1) 用分钟确定时间表，每段写三句讲师话术和屏幕上的例子。\n' +
      '2) 幻灯片共 {slides} 张，一张只讲一个信息。\n' +
      '3) 准备三个练习任务，每个写一行完成标准。\n' +
      '4) 五条卡住时的提示，五个常见问题与回答。\n' +
      '5) 最后一页讲义：今天学到的三条＋接下来要做的一件事。\n\n' +
      '每段之间加一句“跟上了吗？”的确认，避免新手中途放弃。'
  };

  TOOLS.push({
    id: 'lesson', emoji: '🎓',
    name: S4('AI 교육 자료 제작 도구', 'AI Lesson Builder', 'AI講座資料づくり', 'AI 课程资料生成器'),
    sub: S4('대상·시간·주제 → 차시별 강의안', 'Audience, length, topic → a timed lesson plan', '対象・時間・テーマ → 時限別の指導案', '对象、时长、主题 → 分节教案'),
    what: S4(
      '누구를 얼마 동안 가르칠지와 주제만 넣으면, 시간표·실습 과제·발표·점검까지 담은 강의안 뼈대와 교안·슬라이드 프롬프트가 나옵니다.',
      'Tell it who you are teaching, for how long and about what, and you get a timed lesson plan with practice, show-and-tell and checks, plus prompts for the handout and slides.',
      '誰にどれだけ教えるかとテーマを入れると、時間割・実習・発表・点検までの指導案と、資料・スライドのプロンプトが出ます。',
      '输入教谁、教多久、教什么，就得到含时间表、练习、展示与检查的教案骨架，以及讲义与幻灯片提示词。'),
    fields: [
      { kind: 'chips', id: 'aud', label: S4('강의 대상', 'Audience', '対象', '对象'), def: 'beginner',
        options: [
          { v: 'beginner', label: S4('AI 초보', 'Beginners', 'AI初心者', 'AI 新手') },
          { v: 'owner', label: S4('소상공인', 'Shop owners', '小規模事業者', '小微业主') },
          { v: 'senior', label: S4('시니어', 'Older learners', 'シニア', '长者') },
          { v: 'office', label: S4('직장인', 'Office workers', '会社員', '上班族') }
        ] },
      { kind: 'chips', id: 'len', label: S4('강의 시간', 'Length', '時間', '时长'), def: 'h2',
        options: [
          { v: 'h1', label: S4('1시간', '1 hour', '1時間', '1 小时') },
          { v: 'h2', label: S4('2시간', '2 hours', '2時間', '2 小时') },
          { v: 'day', label: S4('원데이', 'Full day', '1日', '全天') }
        ] },
      { kind: 'text', id: 'topic', label: S4('핵심 주제', 'Core topic', '中心テーマ', '核心主题'), ph: S4('예: 스마트폰으로 AI 첫걸음', 'e.g. first steps with AI on a phone', '例：スマホでAIはじめの一歩', '例：用手机迈出 AI 第一步'), sample: S4('소상공인을 위한 AI 홍보 문구 만들기', 'making promo copy with AI for small shops', '小規模事業者のためのAI宣伝文づくり', '为小微业主用 AI 写宣传文案'), required: true }
    ],
    labels: {
      plan: S4('차시별 강의안', 'Timed lesson plan', '時限別の指導案', '分节教案'),
      colTime: S4('시간', 'Minutes', '時間', '时间'),
      colWhat: S4('내용', 'What happens', '内容', '内容'),
      colDo: S4('활동', 'Activity', '活動', '活动'),
      tasks: S4('실습 과제 3개', 'Three practice tasks', '実習課題3つ', '三个练习任务'),
      tips: S4('진행 팁', 'Teaching note', '進行のコツ', '带课提示'),
      summary: S4('{a} · {len} · {t} → {n}블록', '{a} · {len} · {t} → {n} blocks', '{a} · {len} · {t} → {n}ブロック', '{a} · {len} · {t} → {n} 个环节'),
      min: S4('분', 'min', '分', '分钟')
    },
    tips: {
      ko: ['첫 5분에 "끝나면 이걸 할 수 있습니다"를 한 문장으로 보여 주세요.',
        '실습은 강사가 먼저 전체를 보여 주고, 참가자가 따라 하는 순서가 안전합니다.',
        '2시간이면 실습을 두 번, 원데이는 점심 뒤를 가장 쉽게 잡으세요.'],
      en: ['In the first five minutes, say in one sentence what they will be able to do.',
        'Demo the whole task first, then let them follow. It is safer.',
        'Two hours fits two practices; after lunch on a full day, keep it easy.'],
      jp: ['最初の5分で「終わったらこれができる」を一文で示します。',
        '実習は講師が全体を見せてから、参加者が真似する順番が安全です。',
        '2時間なら実習2回、1日なら昼食後をいちばん易しく。'],
      cn: ['开头五分钟用一句话说明“结束后你能做什么”。',
        '先完整演示一遍，再让学员跟着做，最稳妥。',
        '两小时安排两次练习；全天课把午饭后那段放最简单的内容。']
    },
    books: ['ai1', 'ai2', 'agent10'],
    guides: [
      { href: '#course', emoji: '🎓', t: S4('초보자 6단계 코스', 'Beginner course', '初心者6ステップ', '新手六步课程') },
      { href: '#prompts', emoji: '📚', t: S4('프롬프트 도서관', 'Prompt library', 'プロンプト図書館', '提示词库') }
    ],
    run: function (v, lang) {
      var aud = v.aud || 'beginner', len = v.len || 'h2';
      var t = v.topic || '';
      var rowsDef = EDU_ROWS[len];
      var pracs = EDU_PRACTICE[aud].map(function (x) { return pick(x, lang); });
      var lines = [];
      var rows = [];
      var acc = 0;
      rowsDef.forEach(function (r) {
        var key = r[0], min = r[1];
        var label = pick(EDU_PHASE[key], lang);
        var what = '';
        if (key === 'intro') what = S4('오늘 할 일과 끝나면 할 수 있는 것 1가지', 'What we do today and one thing you will be able to do', '今日やること、終わったらできること1つ', '今天做什么，结束后能做到哪一件事')[lang];
        else if (key === 'concept') what = fill(S4('{t} — 무엇이고 어디에 쓰는지, 사례 3개', 'What {t} is and where it is used: three examples', '{t}とは何か、どこで使うか — 例3つ', '{t} 是什么、用在哪里——三个例子')[lang], { t: t });
        else if (key === 'demo') what = S4('강사가 화면을 보며 처음부터 끝까지 한 번', 'The teacher runs it once, start to finish, on screen', '講師が画面で最初から最後まで1回', '讲师在屏幕上完整做一遍')[lang];
        else if (key === 'prac1') what = pracs[0];
        else if (key === 'prac2') what = pracs[1];
        else if (key === 'lunch') what = S4('점심 — 오전에 막힌 것을 적어 오게 하기', 'Lunch: ask them to note what blocked them', '昼食 — 午前に詰まった点をメモしてくる', '午餐——请他们记下卡住的地方')[lang];
        else if (key === 'present') what = S4('각자 결과 한 장 보여 주기 (칭찬 1 + 고칠 점 1)', 'Each shows one result: one praise and one fix', '各自1枚を見せる（ほめ1つ＋直す点1つ）', '每人展示一张：一句表扬、一条改进')[lang];
        else if (key === 'check') what = S4('오늘 배운 것 3줄로 적기', 'Write three lines on what was learned', '今日学んだことを3行で', '用三行写下今天学到的')[lang];
        else if (key === 'qa') what = S4('질문 받기 — 자주 나온 질문은 자료에 추가', 'Questions; add the frequent ones to the handout', '質問タイム — 多い質問は資料に追記', '提问环节——高频问题补进讲义')[lang];
        else if (key === 'close') what = S4('다음 시간 예고와 숙제 1개', 'Next session and one piece of homework', '次回予告と宿題1つ', '预告下次并留一个作业')[lang];
        var unit = { ko: '분', en: ' min', jp: '分', cn: '分钟' }[lang] || ' min';
        rows.push([label + ' · ' + min + unit, what]);
        acc += min;
      });
      var slides = len === 'h1' ? 12 : (len === 'h2' ? 22 : 40);
      var prompt = fill(EDU_PROMPT[lang] || EDU_PROMPT.en, {
        a: pick(EDU_AUD[aud], lang), len: pick(EDU_LEN[len], lang), t: t, slides: slides
      });
      return {
        summary: fill(pick(this.labels.summary, lang), { a: pick(EDU_AUD[aud], lang), len: pick(EDU_LEN[len], lang), t: t, n: rowsDef.length }),
        blocks: [
          { t: pick(this.labels.plan, lang), kind: 'table', head: [pick(this.labels.colTime, lang), pick(this.labels.colWhat, lang)], rows: rows, copyAs: 'tsv' },
          { t: pick(this.labels.tasks, lang), kind: 'ol', lines: pracs },
          { t: pick(this.labels.tips, lang), kind: 'note', lines: [pick(EDU_PACE[aud], lang)] }
        ],
        prompt: prompt
      };
    }
  });

  /* ════════════════════════════════════════════════════════════
     화면 그리기
     ════════════════════════════════════════════════════════════ */
  var lastLang = 'ko';
  var copyStore = {};

  function toolById(id) {
    for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i];
    return null;
  }
  function optLabel(field, val, lang) {
    var opt = null;
    (field.options || []).forEach(function (o) { if (o.v === val) opt = o; });
    return opt ? pick(opt.label, lang) : (val || '');
  }
  function defaults(tool) {
    var v = {};
    (tool.fields || []).forEach(function (f) {
      if (f.kind === 'text') v[f.id] = '';
      else if (f.multi) v[f.id] = (f.def || []).slice();
      else v[f.id] = f.def || (f.options && f.options[0] && f.options[0].v) || '';
    });
    return v;
  }
  function curVals(tool) {
    var v = defaults(tool);
    var saved = state.vals[tool.id] || {};
    Object.keys(saved).forEach(function (k) { if (saved[k] != null) v[k] = saved[k]; });
    return v;
  }
  function gen(tool, vals, lang) {
    try { return tool.run.call(tool, vals, lang); } catch (e) { return null; }
  }

  function blockText(b) {
    if (b.kind === 'table') {
      var rows = [b.head || []].concat(b.rows || []);
      return rows.map(function (r) { return r.join('\t'); }).join('\n');
    }
    return (b.lines || []).join('\n');
  }

  function blockHTML(b, i, lang) {
    var t = TX[lang] || TX.en;
    var key = 'b' + i;
    copyStore[key] = blockText(b);
    var body = '';
    if (b.kind === 'pre') {
      body = '<pre class="st-pre">' + esc((b.lines || []).join('\n')) + '</pre>';
    } else if (b.kind === 'ol' || b.kind === 'ul') {
      var tag = b.kind === 'ol' ? 'ol' : 'ul';
      body = '<' + tag + ' class="st-list">' + (b.lines || []).map(function (x) {
        return '<li>' + esc(x) + '</li>';
      }).join('') + '</' + tag + '>';
    } else if (b.kind === 'table') {
      body = '<div class="st-tblwrap"><table class="st-tbl"><thead><tr>' +
        (b.head || []).map(function (h) { return '<th scope="col">' + esc(h) + '</th>'; }).join('') +
        '</tr></thead><tbody>' + (b.rows || []).map(function (r) {
          return '<tr>' + r.map(function (c, ci) { return ci === 0 ? '<th scope="row">' + esc(c) + '</th>' : '<td>' + esc(c) + '</td>'; }).join('') + '</tr>';
        }).join('') + '</tbody></table></div>';
    } else {
      body = (b.lines || []).map(function (x) { return '<p class="st-note">' + esc(x) + '</p>'; }).join('');
    }
    var hasBody = b.kind === 'note' ? false : true;
    var head = b.t ? '<div class="st-bhead"><b>' + esc(b.t) + '</b>' +
      (hasBody ? '<button class="st-copy" type="button" data-st-copy="' + key + '">📋 ' + esc(t.copy) + '</button>' : '') +
      '</div>' : '';
    return '<article class="st-block">' + head + body + '</article>';
  }

  function bookMeta(b, lang) {
    var pages = { ko: '쪽', en: ' pp.', jp: 'ページ', cn: ' 页' }[lang] || ' pp.';
    var price = lang === 'ko' ? b.price : '₩' + String(b.price).replace(/[^0-9]/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return b.pages + pages + ' · ' + price;
  }
  function booksFor(tool, lang) {
    if (typeof BOOKS === 'undefined') return '';
    var out = (tool.books || []).filter(function (k) { return BOOKS[k]; }).map(function (k) {
      var b = BOOKS[k];
      var url = (typeof pUrl === 'function') ? pUrl(b.id) : ('https://smartstore.naver.com/danbilab/products/' + b.id);
      return '<a class="st-book" href="' + esc(url) + '" target="_blank" rel="noopener">' +
        '<span class="stb-em" aria-hidden="true">' + b.emoji + '</span>' +
        '<span class="stb-tx"><b>' + esc(pick(b.title, lang)) + '</b>' +
        '<small>' + esc(bookMeta(b, lang)) + '</small></span>' +
        '<span class="stb-go" aria-hidden="true">↗</span></a>';
    }).join('');
    return out ? '<div class="st-books">' + out + '</div>' : '';
  }

  function resultHTML(tool, res, lang) {
    var t = TX[lang] || TX.en;
    if (!res) {
      return '<div class="st-empty"><h3>' + esc(t.emptyTitle) + '</h3><p>' + esc(t.emptyHint) + '</p>' +
        '<button class="st-ghost" type="button" data-st-sample="1">' + esc(t.sample) + '</button></div>';
    }
    copyStore = {};
    var head = '<div class="st-res-head"><span class="st-res-kick">' + esc(t.outTitle) + '</span>' +
      '<p class="st-sum">' + esc(res.summary || '') + '</p></div>';
    var blocks = (res.blocks || []).map(function (b, i) { return blockHTML(b, i, lang); }).join('');
    copyStore.prompt = res.prompt || '';
    var links = (res.links || []).map(function (l) {
      return '<a class="st-linkchip" href="' + esc(l.href) + '">' + esc(l.t) + ' ↗</a>';
    }).join('');
    var promptBox = '<article class="st-block st-promptbox">' +
      '<div class="st-bhead"><b>' + esc(t.promptTitle) + '</b>' +
      '<button class="st-copy st-copy-main" type="button" data-st-copy="prompt">📋 ' + esc(t.copy) + '</button></div>' +
      '<p class="st-phint">' + esc(t.promptHint) + '</p>' +
      '<pre class="st-pre">' + esc(res.prompt || '') + '</pre>' +
      '<div class="st-opens"><span class="st-ol">' + esc(t.openAI) + '</span>' +
      '<a class="st-open" href="https://chatgpt.com/" target="_blank" rel="noopener" data-st-open="chatgpt">ChatGPT ↗</a>' +
      '<a class="st-open" href="https://claude.ai/new" target="_blank" rel="noopener" data-st-open="claude">Claude ↗</a>' +
      '<a class="st-open" href="https://gemini.google.com/app" target="_blank" rel="noopener" data-st-open="gemini">Gemini ↗</a>' +
      '<span class="st-openhint">' + esc(t.openHint) + '</span></div>' +
      '</article>';
    return head + blocks + links + promptBox;
  }

  function fieldHTML(tool, f, v, lang) {
    var id = 'stf_' + tool.id + '_' + f.id;
    if (f.kind === 'text') {
      return '<div class="st-field">' +
        '<label class="st-lab" for="' + id + '">' + esc(pick(f.label, lang)) + (f.required ? ' <em>*</em>' : '') + '</label>' +
        '<input class="st-input" id="' + id + '" type="text" autocomplete="off" data-st-f="' + esc(f.id) + '" value="' + esc(v[f.id] || '') + '" placeholder="' + esc(pick(f.ph, lang)) + '">' +
        '</div>';
    }
    var cur = v[f.id];
    var isOn = function (val) {
      return f.multi ? (cur || []).indexOf(val) !== -1 : cur === val;
    };
    var chips = (f.options || []).map(function (o) {
      var on = isOn(o.v);
      return '<button class="st-chip' + (on ? ' on' : '') + '" type="button" data-st-chip="' + esc(f.id) + '" data-st-v="' + esc(o.v) + '"' +
        (f.multi ? ' data-st-multi="1"' : '') + ' aria-pressed="' + on + '">' + esc(pick(o.label, lang)) + '</button>';
    }).join('');
    return '<div class="st-field"><span class="st-lab">' + esc(pick(f.label, lang)) + '</span>' +
      '<div class="st-chips">' + chips + '</div></div>';
  }

  function formHTML(tool, v, lang) {
    var t = TX[lang] || TX.en;
    return '<form class="st-form" id="stForm" novalidate>' +
      '<p class="st-formtitle">' + esc(t.formTitle) + '</p>' +
      (tool.fields || []).map(function (f) { return fieldHTML(tool, f, v, lang); }).join('') +
      '<div class="st-actions">' +
      '<button class="st-run" type="submit">' + esc(t.run) + '</button>' +
      '<button class="st-ghost" type="button" data-st-sample="1">' + esc(t.sample) + '</button>' +
      '<button class="st-ghost" type="button" data-st-clear="1">' + esc(t.clear) + '</button>' +
      '</div>' +
      '<p class="st-priv">🔒 ' + esc(t.inputNote) + '</p>' +
      '</form>';
  }

  function moreHTML(tool, lang) {
    var t = TX[lang] || TX.en;
    var guides = (tool.guides || []).map(function (g) {
      return '<a class="st-guide" href="' + esc(g.href) + '"><span aria-hidden="true">' + g.emoji + '</span>' + esc(pick(g.t, lang)) + '</a>';
    }).join('');
    var books = booksFor(tool, lang);
    if (!books && !guides) return '';
    var stores = [
      ['https://smartstore.naver.com/danbilab', '스마트스토어', 'Smart Store', 'スマートストア', '智能商店'],
      ['https://store.kakao.com/danbilab', '톡스토어', 'Kakao Store', 'カカオストア', 'Kakao 商店'],
      ['https://ymi9595.upaper.kr', '유페이퍼', 'Upaper', 'ユーペーパー', 'Upaper'],
      ['https://payhip.com/DanbiLab', 'Payhip', 'Payhip', 'Payhip', 'Payhip']
    ].map(function (x) {
      var label = x[{ ko: 1, en: 2, jp: 3, cn: 4 }[lang] || 2];
      return '<a class="st-store" href="' + x[0] + '" target="_blank" rel="noopener">' + esc(label) + ' ↗</a>';
    }).join('');
    return '<section class="st-more">' +
      (books ? '<h3>' + esc(t.booksTitle) + '</h3><p class="st-mlead">' + esc(t.booksLead) + '</p>' + books : '') +
      (books ? '<div class="st-stores"><span class="st-ol">' + esc(t.storesTitle) + '</span>' + stores + '</div>' : '') +
      (guides ? '<h3 class="st-gh3">' + esc(t.guidesTitle) + '</h3><div class="st-guides">' + guides + '</div>' : '') +
      '</section>';
  }

  function shortsNoteHTML(lang) {
    var t = TX[lang] || TX.en;
    return '<aside class="st-shorts-note" aria-label="' + esc(t.shortsCheck) + '">' +
      '<p class="ssn-check"><span aria-hidden="true">☑</span> ' + esc(t.shortsCheck) + '</p>' +
      '<b>' + esc(t.shortsNoteT) + '</b>' +
      '<p>' + esc(t.shortsNote) + '</p>' +
      '</aside>';
  }

  function render(lang, sub) {
    lastLang = lang;
    if (sub && toolById(String(sub).replace(/^studio\/?/, ''))) state.tool = String(sub).replace(/^studio\/?/, '');
    var t = TX[lang] || TX.en;
    var tool = toolById(state.tool) || TOOLS[0];
    var v = curVals(tool);
    var res = null;
    if (state.res[tool.id]) res = gen(tool, state.res[tool.id].vals, lang);

    var tabs = TOOLS.map(function (x) {
      var on = x.id === tool.id;
      return '<button class="st-tab' + (on ? ' on' : '') + '" type="button" role="tab" data-st-tool="' + x.id + '" aria-selected="' + on + '">' +
        '<span class="stt-em" aria-hidden="true">' + x.emoji + '</span>' +
        '<span class="stt-tx"><b>' + esc(pick(x.name, lang)) + '</b><small>' + esc(pick(x.sub, lang)) + '</small></span></button>';
    }).join('');

    return '<article class="detail wide st-page">' +
      '<a class="back" href="#home">← ' + esc((typeof UI !== 'undefined' && UI[lang] && UI[lang].back) || '목록으로') + '</a>' +
      '<header class="detail-head st-head"><span class="d-em" aria-hidden="true">🛠️</span>' +
        '<div class="d-tx"><p class="d-group">' + esc(t.kicker) + '</p>' +
        '<h1>' + esc(t.title) + '</h1>' +
        '<p class="d-sub">' + esc(t.lead) + '</p>' +
        '<div class="st-chips-row">' + t.chips.map(function (c) { return '<span class="st-pill">' + esc(c) + '</span>'; }).join('') + '</div></div>' +
      '</header>' +
      '<nav class="st-tabs" role="tablist" aria-label="AI LIFE STUDIO">' + tabs + '</nav>' +
      '<section class="st-body">' +
        '<div class="st-what"><h2>' + tool.emoji + ' ' + esc(pick(tool.name, lang)) + '</h2>' +
        '<p>' + esc(pick(tool.what, lang)) + '</p>' +
        '<ol class="st-steps">' + t.steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol></div>' +
        formHTML(tool, v, lang) +
        '<div class="st-out" id="stOut" aria-live="polite">' + resultHTML(tool, res, lang) + '</div>' +
        (tool.id === 'shorts' ? shortsNoteHTML(lang) : '') +
        '<div class="st-why"><h3>' + esc(t.tipsTitle) + '</h3><ul class="st-list">' +
          ((tool.tips && (tool.tips[lang] || tool.tips.en)) || []).map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') +
        '</ul><p class="st-langnote">🌐 ' + esc(t.langNote) + '</p></div>' +
      '</section>' +
      moreHTML(tool, lang) +
      '</article>';
  }

  function teaser(lang) {
    var t = TX[lang] || TX.en;
    var em = TOOLS.map(function (x) { return '<span class="stp-em" title="' + esc(pick(x.name, lang)) + '">' + x.emoji + '</span>'; }).join('');
    return '<section class="block st-teaser" aria-labelledby="stTeaserT">' +
      '<div class="stt-txt">' +
        '<p class="stt-kick">' + esc(t.teaserKick) + '</p>' +
        '<h2 id="stTeaserT">' + esc(t.teaserTitle) + '</h2>' +
        '<p class="stt-lead">' + esc(t.teaserLead) + '</p>' +
        '<div class="stt-chips">' + TOOLS.map(function (x) {
          return '<a class="stt-chip" href="#studio/' + x.id + '">' + x.emoji + ' ' + esc(pick(x.name, lang).replace(/ 생성기$| Generator$|ジェネレーター$|生成器$/, '')) + '</a>';
        }).join('') + '</div>' +
        '<a class="stt-cta" href="#studio">' + esc(t.teaserCta) + ' <span aria-hidden="true">→</span></a>' +
      '</div>' +
      '<div class="stt-art" aria-hidden="true">' + em + '</div>' +
      '</section>';
  }

  /* ───────── 결과 그리기 · 복사 · 이벤트 ───────── */
  function toast(msg) {
    var el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.className = 'on';
    setTimeout(function () { el.className = ''; }, 2000);
  }
  function copyText(text) {
    var done = function (ok) { toast(ok ? (TX[lastLang] || TX.en).copied : (TX[lastLang] || TX.en).copyFail); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { fallback(text, done); });
    } else fallback(text, done);
  }
  function fallback(text, done) {
    try {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.top = '-1000px';
      document.body.appendChild(ta); ta.select();
      var ok = document.execCommand('copy');
      document.body.removeChild(ta);
      done(!!ok);
    } catch (e) { done(false); }
  }
  function paint() {
    var host = document.getElementById('view');
    if (!host) return;
    host.innerHTML = render(lastLang, state.tool);
  }
  function readForm(tool) {
    var vals = curVals(tool);
    (tool.fields || []).forEach(function (f) {
      if (f.kind !== 'text') return;
      var el = document.querySelector('[data-st-f="' + f.id + '"]');
      if (el) vals[f.id] = el.value;
    });
    return vals;
  }
  function doGenerate(tool, vals) {
    var missing = null;
    (tool.fields || []).forEach(function (f) {
      if (f.required && !String(vals[f.id] || '').trim()) missing = missing || pick(f.label, lastLang);
    });
    if (missing) {
      toast(fill((TX[lastLang] || TX.en).needInput, { f: missing }));
      var first = document.querySelector('[data-st-f]');
      if (first) first.focus();
      return;
    }
    state.vals[tool.id] = vals;
    state.res[tool.id] = { vals: JSON.parse(JSON.stringify(vals)) };
    var out = document.getElementById('stOut');
    var data = gen(tool, vals, lastLang);
    if (out) out.innerHTML = resultHTML(tool, data, lastLang);
    if (out && window.innerWidth < 900) setTimeout(function () { out.scrollIntoView({ block: 'start', behavior: 'smooth' }); }, 60);
    toast((TX[lastLang] || TX.en).done);
  }

  document.addEventListener('click', function (e) {
    if (!e.target || !e.target.closest) return;
    var chip = e.target.closest('[data-st-chip]');
    if (chip) {
      var tool = toolById(state.tool) || TOOLS[0];
      var fid = chip.getAttribute('data-st-chip');
      var val = chip.getAttribute('data-st-v');
      var multi = chip.getAttribute('data-st-multi') === '1';
      var vals = readForm(tool);
      if (multi) {
        var arr = (vals[fid] || []).slice();
        var at = arr.indexOf(val);
        if (at === -1) arr.push(val); else arr.splice(at, 1);
        vals[fid] = arr;
      } else {
        vals[fid] = val;
      }
      state.vals[tool.id] = vals;
      /* 고른 표시만 바꾸고, 이미 결과가 있으면 새 값으로 다시 만듭니다. */
      if (multi) {
        chip.classList.toggle('on');
        chip.setAttribute('aria-pressed', String(chip.classList.contains('on')));
      } else {
        var group = chip.parentNode;
        Array.prototype.forEach.call(group.querySelectorAll('[data-st-chip]'), function (b) {
          var on = b === chip;
          b.classList.toggle('on', on);
          b.setAttribute('aria-pressed', String(on));
        });
      }
      if (state.res[tool.id]) doGenerate(tool, vals);
      return;
    }
    var tab = e.target.closest('[data-st-tool]');
    if (tab) {
      var id = tab.getAttribute('data-st-tool');
      if (!toolById(id)) return;
      state.tool = id;
      try { history.replaceState(null, '', '#studio/' + id); } catch (err) { location.hash = '#studio/' + id; }
      paint();
      var head = document.querySelector('.st-tabs');
      if (head) head.scrollIntoView({ block: 'start', behavior: 'smooth' });
      return;
    }
    var cp = e.target.closest('[data-st-copy]');
    if (cp) {
      var k = cp.getAttribute('data-st-copy');
      if (copyStore[k]) copyText(copyStore[k]);
      return;
    }
    /* AI 열기 단추는 진짜 링크라 새 탭이 브라우저에 막히지 않습니다. 누르면 프롬프트만 복사해 둡니다. */
    var op = e.target.closest('[data-st-open]');
    if (op) {
      if (copyStore.prompt) copyText(copyStore.prompt);
      return;
    }
    var smp = e.target.closest('[data-st-sample]');
    if (smp) {
      var tl = toolById(state.tool) || TOOLS[0];
      var v = curVals(tl);
      (tl.fields || []).forEach(function (f) {
        if (f.kind === 'text') v[f.id] = pick(f.sample, lastLang) || v[f.id];
      });
      state.vals[tl.id] = v;
      paint();
      doGenerate(tl, v);
      return;
    }
    var clr = e.target.closest('[data-st-clear]');
    if (clr) {
      var tc = toolById(state.tool) || TOOLS[0];
      state.vals[tc.id] = {};
      delete state.res[tc.id];
      paint();
      toast((TX[lastLang] || TX.en).clear);
      return;
    }
  });

  document.addEventListener('input', function (e) {
    var el = e.target;
    if (!el || !el.getAttribute || !el.getAttribute('data-st-f')) return;
    var tool = toolById(state.tool) || TOOLS[0];
    var vals = state.vals[tool.id] || {};
    vals[el.getAttribute('data-st-f')] = el.value;
    state.vals[tool.id] = vals;
  });

  document.addEventListener('submit', function (e) {
    if (!e.target || e.target.id !== 'stForm') return;
    e.preventDefault();
    var tool = toolById(state.tool) || TOOLS[0];
    doGenerate(tool, readForm(tool));
  });

  window.DanbiStudio = {
    render: render,
    teaser: teaser,
    tools: TOOLS,
    title: function (lang) { return (TX[lang] || TX.en).title; },
    has: true
  };
})();
