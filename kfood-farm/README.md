# K푸드농장 공식 홈페이지

경기도 안성시 도기동 **K푸드농장**의 체험·치유농장 홈페이지입니다.
정적 파일만으로 동작하며(GitHub Pages), 서버나 데이터베이스가 필요 없습니다.

- 라이브: https://ymi9595-tech.github.io/ymi9595/kfood-farm/

## 파일 구성

```
kfood-farm/
  index.html            전체 페이지 (한 장)
  assets/style.css      모든 스타일
  assets/main.js        메뉴·아코디언·갤러리·예약 폼
  assets/qr-blog.svg    블로그로 연결되는 실제 QR 코드
  images/               사진 (사람 얼굴 없음, 실사)
    hero-orchard.jpg    대표 이미지 ·OG 이미지 원본
    hands-basket.jpg / picking-hands.jpg / lettuce-harvest.jpg
    kfood-table.jpg / cauldron.jpg / herb-pot.jpg / drying-tray.jpg
    spring-field.jpg / autumn-farm.jpg / winter-farm.jpg
    self-checkin.jpg / farm-shop.jpg / map-dogi.jpg
    og.jpg              공유 썸네일 (1200×630)
```

## 자주 고치는 곳

| 내용 | 위치 |
| --- | --- |
| 전화번호 | 일부러 공개하지 않았습니다. 공개할 때는 `tel:` 링크와 함께 원하는 위치에 넣으면 됩니다(현재 문의는 예약 폼·이메일로 받습니다) |
| 이메일 | `ymi9595@gmail.com` |
| 블로그 | `https://blog.naver.com/k-foodfarm` |
| 체험비·요금표 | `index.html`의 `<table class="price">` 와 각 프로그램 카드의 `.pcard-meta` |
| 운영시간·휴무 | `<section id="guide">` 안의 `<table class="hours">` |
| 계절 캘린더 | `<ol class="cal">` — 12개 `<li data-month="n">` |
| 365일 체험 소개 | `<section id="about">` 아래 `.y365` 블록(봄·여름·가을·겨울 4칸) |
| 단비랩 책 카드 | `#news` 안 `.news-card--book` — 스마트스토어 상품 링크 2개 |
| 취소 규정 | `.refund-list` |
| FAQ | `.accordion` (질문은 `.acc-q`, 답은 `.acc-a`) |
| 지도 | `images/map-dogi.jpg` (정적 지도) + 카카오·네이버 지도 링크 |
| 개인정보처리방침 | 페이지 맨 아래 `<dialog id="privacyDialog">` |

## 예약 폼 동작

정적 사이트라 서버로 전송하지 않습니다. **보내기**를 누르면 입력 내용이 정리되어
`mailto:`(메일 앱) 링크와 복사할 수 있는 본문으로 만들어지고, 방문자가 실제로 발송해야 접수됩니다.
나중에 예약 접수를 자동화하려면 폼 전송 서비스(예: Formspree, Google Forms)나
스프레드시트 연동으로 바꾸면 됩니다.

## 배포

```
git add kfood-farm/
git commit -m "kfood-farm: ..."
git pull --rebase
git push
```

푸시 후 1분 안팎으로 GitHub Pages에 반영됩니다.

## 사진 규칙

- 실사 사진만 사용하고, **사람 얼굴은 넣지 않습니다**(손·작물·사물 중심).
- AI 생성 이미지는 `images/`에 원본 크기(가로 1400px, JPEG 품질 80)로 보관합니다.
- 새 사진을 넣을 때는 `width`·`height` 속성과 `alt`를 함께 적어 주세요.
