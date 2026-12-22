# 나만의 아이디어 창고 (숨은 경로)

- 라이브: `https://danbilab.github.io/vault-ideas-k9m4/`
- 비공개 원칙: `noindex, nofollow, noarchive` — 이 주소는 공개 사이트(`ai-guide`, `korea-travel`, `playground`)와 `danbi-guide-bar.js` 어디에도 링크하지 않는다.
- 개인정보(비밀번호·계좌·주민번호·연락처)는 이 폴더의 어떤 파일에도 넣지 않는다.

## 화면 구성 (탭 9개 + 상단 D-day 보드)

| 탭 | 내용 | 저장 위치 |
| --- | --- | --- |
| 💡 아이디어 창고 | 홈: 큰 폴더 4개(✅ 한 일 · 💡 새 아이디어 · 🤖 에이전트 동향 · 📦 지난 창고). 폴더 안 컴팩트 카드 / 지난 창고는 기존 14개 분야 필터·검색·별표 찜·실행 메모장 | `ideas.json` + localStorage |
| 📌 내 스크랩 | 다른 사이트에서 복사한 글·링크·프롬프트 | localStorage |
| ✅ 할 일 | 한 줄 생각·할 일 체크리스트 (완료 접기·핀 고정) | localStorage |
| 📋 복사 서랍 | 해시태그 묶음·프롬프트·안내 문구 원터치 복사 | localStorage |
| 📊 일일 결산 | 매일 밤 10시 웹사이트 조회수·책 판매·유튜브 기록 | `reports.json` |
| 🗺️ 내 활동 현황 | 판매처·채널·웹사이트·공모전 일정 한 장 | `activities.json` |
| 📅 농사달력 | 안성·중부지방 농사달력 — 과수·특용수 11종, 노지 나물 15종, 밭작물 13종 (달·작물군 필터) | `farmcal.js` (화면 안에 내장) |
| 🌾 농업사이트·AI | 국내 농업 필수 사이트, 안성시 농업기술센터·2026 교육, 농업 AI 3종·도구 8종, 복사용 프롬프트 5개 | `farmcal.js` (화면 안에 내장) |
| 🪞 나를 알아가는 7개의 방 | 7개 방 × 5개 질문 — 키워드 칩 + 자유 메모, 방별 `3/5 기록됨` 진행 표시, 「내 답변 모아보기 · 복사」 | localStorage (`danbi.selfrooms.v1`) |

- **아이디어 창고 홈(2026-12-22 개편, C안)**: 첫 화면에는 헤더(`단비랩 아이디어 창고` · `2026.12.22 기준`)와 **큰 폴더 4개**(2×2)만 보입니다. 폴더를 누르면 `#done` · `#new` · `#agents` · `#archive` 주소 해시로 들어가고, `← 홈으로`로 돌아옵니다(브라우저 뒤로가기도 연동). 검색창은 폴더 안에서만 보이며, `📦 지난 창고`에서만 14개 분야 필터·검색·별표 찜·실행 메모장을 그대로 씁니다. 폴더 분류는 id 접두사(`h`/`n`/`a` + 날짜 8자리 + `-`) 또는 제목 태그(`[한 일` · `[새 아이디어` · `[에이전트 동향`)로 동적으로 판별합니다. 다른 탭은 홈 아래 `다른 도구` 버튼으로 엽니다. (마감 D-day를 등록해 두면 홈 위에 `중요 마감` 줄이 보입니다.)
- 상단 `📅 중요 마감` 보드는 어느 탭에서나 보이며, 마감일을 넣으면 `D-3`·`D-DAY`·`D+1`로 자동 계산한다. (localStorage)
- 상단 검색창은 **통합 검색**이다. 입력하면 각 탭 버튼에 일치 건수가 배지로 뜨고(빨간 배지), 해당 탭을 열면 그 탭 안에서 걸러진 결과가 보인다.
- `💾 전체 백업` / `📂 불러오기` (D-day 보드 오른쪽) — 아이디어 메모·스크랩·할 일·복사 서랍·D-day를 **한 파일(.json)로** 내보내고 되돌린다. `reports.json`·`activities.json`은 서버 쪽 기록이라 백업 대상이 아니다.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 화면 전체(탭 8개·통합 검색·D-day·백업·바탕화면 추가·공유하기). 목록은 JSON을 읽어 그림 |
| `farmcal.js` | 농사달력·농업사이트·AI 가이드 두 탭의 자료와 화면. 원문은 보내주신 인쇄물 3장과 「농업 관련 필수 사이트 모음과 AI 활용 완전 가이드」 |
| `farmcal.css` | 두 탭의 스타일(기존 화면 색을 그대로 이어 씀) |
| `selfrooms.js` | 🪞 나를 알아가는 7개의 방 — 7개 방 35개 질문·키워드 칩·메모·모아보기·복사 |
| `selfrooms.css` | 7개의 방 탭 스타일 |
| `assets/room-01.jpg` … `room-07.jpg` | 7개 방의 감성 일러스트(840×840 JPEG, 방마다 60~140KB) |
| `ideas.json` | 아이디어 데이터. 매일 아침 스케줄이 이 파일만 고친다 |
| `reports.json` | 일일 결산 기록. 매일 밤 10시 스케줄이 오늘 항목을 추가한다 |
| `activities.json` | 내 활동 현황(판매처·채널·웹사이트·공모전). 바뀔 때 손으로 고친다 |
| `manifest.webmanifest` | PWA 설정 (`id: /vault-ideas-k9m4/`, `scope`·`start_url`: `./`) |
| `sw.js` | 서비스 워커 — 화면 파일을 저장해 오프라인에서도 열리고, 위 3개 JSON은 네트워크 우선(Network-First) |
| `icon-192.png` `icon-512.png` `icon-maskable-512.png` `apple-touch-icon.png` | 화분에 심은 새싹 + 반짝임 아이콘(단비랩 농사 테마) |
| `favicon.png` `favicon-32.png` | 탭 아이콘 |

## localStorage 키

| 키 | 내용 |
| --- | --- |
| `danbi-idea-vault-v1` | `{ stars: [...], memos: {id: "메모"} }` — 아이디어 별표·메모 |
| `danbi-idea-vault-scraps-v1` | `{ v:1, items: [ {id, url, title, text, tags[], pinned, createdAt, updatedAt} ] }` |
| `danbi-idea-vault-todos-v1` | `{ v:1, items: [ {id, text, done, pinned, createdAt, doneAt} ] }` |
| `danbi-idea-vault-drawer-v1` | `{ v:1, items: [ {id, title, content, tags[], uses, createdAt, updatedAt} ] }` |
| `danbi-idea-vault-ddays-v1` | `{ v:1, items: [ {id, name, date:"YYYY-MM-DD", note} ] }` |
| `danbi-idea-vault-view` | 마지막으로 보던 탭 |
| `danbi.selfrooms.v1` | `{ v:1, r:{ "01": { p:{ "0":["키워드"] }, m:{ "0":"메모" } } } }` — 7개 방의 칩 선택·메모. 서버 전송 없음 |

## ideas.json 형식

```json
{
  "updatedAt": "2026.11.28",
  "categories": [{ "key": "무인매장", "label": "☕ 무인매장" }],
  "ideas": [
    {
      "id": "i19",
      "cat": "요즘 트렌드",
      "date": "2026.11.28",
      "isNew": true,
      "title": "카드 제목",
      "summary": "두 줄 요약",
      "apply": "영미 님 사업에 써먹는 법 — 구체적인 적용 팁",
      "source": { "label": "출처 이름", "url": "https://..." }
    }
  ]
}
```

- `id`: 겹치지 않게 계속 올린다(`i21`, `i22` …).
- `cat`: `categories[].key` 중 하나. 새 분야가 필요하면 `categories`에 한 줄 추가하면 탭이 자동으로 생긴다.
- `isNew`: 그날 새로 넣은 카드만 `true`, 지난 카드는 `false`로 내린다.
- `date`: `YYYY.MM.DD`. 화면은 날짜 내림차순으로 보여 주므로 새 카드는 JSON 배열 맨 위에 넣으면 맨 앞에 온다.

## reports.json 형식 (매일 밤 10시 결산)

```json
{
  "updatedAt": "2026-11-28",
  "days": [
    {
      "date": "2026-11-28",
      "summary": "사이트 3곳 96명 · 170회 방문",
      "sites": {
        "users": 108,
        "views": 247,
        "items": [
          { "name": "단비 놀이터", "users": 31, "views": 65 },
          { "name": "AI 가이드", "users": 36, "views": 64 },
          { "name": "방방곳곡 대한민국", "users": 29, "views": 41 }
        ],
        "note": "GA4 총 활성 사용자 108명 · 조회수 247회"
      },
      "sales": {
        "count": 0,
        "amount": 0,
        "items": [{ "name": "《피클 AI》", "count": 1, "amount": 14000 }],
        "note": "확인한 플랫폼만"
      },
      "youtube": {
        "items": [{ "name": "K푸드농장레시피", "subscribers": 80, "views": 120 }],
        "note": "4채널 중 확인분"
      }
    }
  ]
}
```

- `date`는 `YYYY-MM-DD`. 화면은 날짜 내림차순으로 보여 주므로 **새 날짜는 `days` 배열 맨 위에 넣는다**.
- `sites.users`·`sites.views`를 비우면 `items` 합계로 자동 계산한다.
- `sales.count`·`sales.amount`를 비우면 `items` 합계로 계산한다. `null`이면 화면에 `—`로 표시된다.
- 기록이 없는 영역은 `items: []` + `note`로 남긴다. **추정 수치를 넣지 않는다.**
- 유튜브 항목 키: `name`, `subscribers`, `views`.
- 파일 전체를 새로 쓰지 말고 기존 `days`를 읽어 항목을 추가한 뒤 커밋한다.

## activities.json 형식 (내 활동 현황)

```json
{
  "updatedAt": "2026-11-29",
  "sections": [
    {
      "id": "sales",
      "icon": "📚",
      "title": "전자책·디지털 상품 판매처",
      "groups": [
        {
          "label": "국내",
          "items": [
            { "name": "네이버 스마트스토어", "status": "판매중 30종", "meta": "설명", "date": "2026-11-28", "url": "https://..." }
          ]
        }
      ]
    }
  ]
}
```

- 항목 키: `name`(필수), `status`, `meta`, `date`, `url`, `deadline`, `announce`.
- `deadline`·`announce`는 `YYYY-MM-DD` — 화면에서 `마감 12.11 · D-12`처럼 남은 날짜를 자동 계산해 배지를 붙인다.
- 공모전은 `sections` 중 `id: "contests"`에 넣고 `groups`를 `접수 완료` / `준비 중`으로 나눈다.
- 공개 채널명·링크·플랫폼명·일정만 적는다. 계정·비밀번호·연락처·주소는 넣지 않는다.
