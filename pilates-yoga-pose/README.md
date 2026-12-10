# 단비랩 홈 스트레칭 · 필라테스 · 요가

집에서 하는 **스트레칭 36가지**와 **AI 요가·필라테스 자세 분석**을 한 앱에 담았습니다.
회원가입·로그인 없음, 영상과 관절 좌표는 기기 밖으로 나가지 않습니다.

- 단일 HTML 파일 `index.html` 하나로 동작합니다(외부 라이브러리는 AI 모델만 첫 사용 때 받아 옵니다).
- **배포 위치(개인용·비공개)**: `https://ymi9595-tech.github.io/ymi9595/pilates-yoga-pose/`
  (`danbilab.github.io` 공개 사이트에는 올리지 않습니다.)
- `index.html` `<head>` 에 `noindex, nofollow` 와 `referrer: no-referrer` 가 들어 있습니다. 지우지 마세요.
- 동작 그림은 `https://danbilab.github.io/stretch/poses/` 의 3D 일러스트(`{id}_1.webp`, `{id}_2.webp`)를 절대 주소로 읽고, 없으면 내장 SVG 캐릭터로 대체됩니다.

## 폴더 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 앱 본체. `downloads/pilates_yoga_pose_20261202.html` 과 **바이트 동일** |
| `manifest.json` | PWA 설치 정보(이름·색·아이콘) |
| `sw.js` | 서비스워커. 앱 셸 캐시 + 동작 그림 캐시 |
| `pose_icon_192.png` · `pose_icon_512.png` | 홈 화면 아이콘(불투명 배경) |
| `pose_apple_touch_icon_180.png` | iOS 홈 화면 아이콘 |
| `illustrations.json` | 동작 그림 주소 매핑(필요할 때만 수정) |
| `img/` | 그림을 직접 올려 쓸 때 두는 폴더 (지금은 비어 있음) |
| `assets/character_hero.png` | 홈 히어로에 쓰는 기준 캐릭터 원본(앱에는 내장됨) |

## 2026-12-10 업그레이드 (AI 분석)

- **실시간 음성 안내**: 동작을 고르면 그 자세 설명을 읽어 주고("지금은 플랭크 자세예요… 화면에 보이는 파란 기준 그림에 내 몸을 맞춰 보세요"), 분석 중에는 가장 크게 틀어진 부위의 교정을 4.8초 간격으로 말해 줍니다. 다 맞으면 칭찬 한마디. 화면 위 🔊 버튼으로 켜고 끕니다(기본 켜짐).
- **기준 그림 겹쳐 맞추기**: 동작을 고르면 카드에 큰 참고 그림 + 핵심 3줄이 바로 보이고, 분석 화면에는 선택한 자세의 **파란 점선 기준 뼈대(머리·몸통 윤곽 포함)**가 내 몸(골반 위치·몸통 길이)에 맞춰 겹쳐 그려집니다. 내 관절 선은 기준 안이면 초록, 벗어나면 빨강/주황 + 각도 차이 라벨.
- **큰 한 줄 큐**: 화면 위에 "허리를 조금 더 들어 올리세요" 같은 짧은 교정이 크게 뜨고 같은 말을 음성으로도 들려줍니다.
- **카메라 선택**: `navigator.mediaDevices.enumerateDevices()` 로 카메라 목록을 읽어 USB 웹캠을 고를 수 있습니다(선택은 브라우저에 저장).
- `sw.js` 캐시 버전 `danbi-pose-v2` — 새 화면이 바로 반영됩니다.

## 탭 3개

1. **따라하기** — 부위별 6종(허리·목어깨·키성장·다리무릎·팔손목·전신) + 생활 소품 6동작, 총 36동작.
   동작별 캐릭터(3D 일러스트) 시범·타이머·운동 방법·호흡·주의사항·오늘 완료 체크. 아침/점심/저녁 10분 코스와 3~5분 루틴.
2. **AI 분석** — 요가 4 · 필라테스 5 · 스트레칭 3 동작을 고르고 **영상 업로드 / 실시간 카메라 / 체험 데모**로 분석.
   MediaPipe Pose Landmarker로 33개 관절을 추적해 각도·좌우 균형을 재고, 항목별 원인·교정 큐·호흡을 다르게 코칭합니다.
   `0.25x / 0.5x / 1x` 배속, 프레임 이동, 가이드선, 거울 모드 지원. 결과는 1080×1350 PNG 카드로 저장·공유.
3. **내 기록** — 운동 완료 달력(기존 스트레칭 앱 기록 그대로)과 **AI 자세 분석 기록**을 한 화면에서 비교.
   같은 동작의 지난 측정과 점수·지표 변화를 보여 줍니다.

## 3D 동작 그림 교체 방법

따라하기 화면은 그림이 있으면 그림을, 없으면 내장 SVG 캐릭터를 그립니다.
지금은 `https://danbilab.github.io/stretch/poses/{동작id}_1.webp`, `{동작id}_2.webp` 를 읽습니다(없으면 자동으로 SVG로 폴백, 동작 하나만 실패해도 그 동작만 폴백).

- **주소만 바꿀 때**: `illustrations.json` 의 `base` 를 수정합니다.
- **파일을 이 폴더에 둘 때**: `img/` 에 `{동작id}_1.webp`, `{동작id}_2.webp` 를 넣고 `illustrations.json` 을 아래처럼 바꿉니다.

```json
{
  "base": "img/",
  "items": {
    "catcow": { "src": "catcow_1.webp", "frames": ["catcow_1.webp", "catcow_2.webp"], "ver": 1 }
  }
}
```

`items` 에 적은 동작만 개별 주소를 쓰고, 나머지는 `base` 규칙을 따릅니다. `ver` 는 캐시 무효화용 숫자입니다.

### 동작 id (36개)

```
back : catcow kneehug bridge birddog child
neck : neckside chintuck shrug wing trap
grow : reach cobra hang legraise jump
legs : squat calf quad sideraise legsup
arms : wrist chestopen armcircle finger triceps
relax: wakeup fold sidebend hippelvis breathing
props: towelShoulder towelHamstring bottleRaise chairHinge wallChest cushionBridge
```

## AI 자세 분석 동작 (12개)

| 종목 | 동작 | 보는 항목 |
| --- | --- | --- |
| 요가 | 다운독 · 전사 2자세 · 나무 자세 · 코브라 | 등·골반 정렬, 어깨·손목 수직, 무릎 각도, 상체 수직, 양팔 수평, 골반 수평, 허리 신전, 목 중립 |
| 필라테스 | 플랭크 · 브릿지 · 롤업 · 스완 · 사이드 레그 리프트 | 머리–골반–발목 일직선, 골반 처짐, 팔꿈치 각도, 목 중립, 골반 높이, 무릎 각도, 정강이 세우기, 다리 들기 |
| 스트레칭 | 스쿼트 · 런지 · 목·어깨 좌우 대칭 | 무릎 각도, 상체 기울기, 허리 말림, 발뒤꿈치, 골반 수평, 어깨 수평, 귀–어깨 대칭 |

각 항목은 기준값 ±허용 범위로 점수(28~99)를 내고, 벗어난 항목만 **원인 → 교정 큐 → 호흡** 순서로 코칭합니다.
측정값에 따라 문장이 달라지고(같은 동작이라도 각도에 따라 다른 코칭), 체험 데모는 **바른 자세 / 교정 전** 두 가지를 비교할 수 있습니다.

## 배포

1. 이 폴더의 파일 전체를 개인 저장소 `ymi9595-tech/ymi9595` 의 `pilates-yoga-pose/` 아래에 그대로 올립니다.
2. `https://ymi9595-tech.github.io/ymi9595/pilates-yoga-pose/` 접속 → 홈 화면에 추가하면 앱으로 설치됩니다.
3. AI 모델은 첫 분석 때 CDN에서 약 5MB를 받아 옵니다(이후 브라우저 캐시). 막힌 환경에서는 체험 데모로 같은 화면을 볼 수 있고, 안내 카드가 뜹니다.
4. 저장소 루트 `robots.txt` 에 `Disallow: /pilates-yoga-pose/` 를 함께 두었습니다(검색 노출 금지).

## 개인정보

- 영상·카메라는 브라우저 안에서만 처리하며 서버로 보내지 않습니다.
- 운동 기록과 자세 분석 기록은 `localStorage` 에만 저장됩니다.
- 매장명·지역명·전화번호·이메일 등 개인정보는 넣지 않았습니다(0건 확인).

---

단비랩 (DANBI LAB)
