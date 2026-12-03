# ⛳ 골프 자세 교정 (영미님 전용 · 비공개)

`https://ymi9595-tech.github.io/ymi9595/golf-pose-test/`

- 단비랩 공개 사이트(danbilab.github.io)와 완전히 분리된 개인 테스트 페이지입니다. 메뉴·허브에 링크하지 않습니다.
- `noindex, nofollow` + `robots.txt` Disallow 로 검색 노출을 막습니다.
- 카메라 영상은 브라우저 안에서만 분석됩니다(서버 전송·영상 저장 없음). 저장되는 것은 '내 기준' 수치(localStorage)뿐입니다.

## 구성
- `index.html` · `styles.css` · `app.js`
- `vendor/` — MediaPipe Tasks Vision 0.10.14 (자체 호스팅: wasm + pose_landmarker_lite.task). 외부 CDN 없이 동작.
- `?` 없음. 카메라 없이도 '데모' 버튼으로 전체 기능 확인 가능.

## 측정
| 지표 | 정의 | 드라이버 | 아이언 | 퍼터 |
|---|---|---|---|---|
| 척추 숙임 | 골반→어깨 선이 수직에서 기울어진 각 | 30~38° | 35~45° | 40~52° |
| 무릎 굽힘 | 180° − (엉덩이·무릎·발목 내각) | 10~20° | 15~28° | 5~14° |
| 어깨 수평 | 양 어깨선의 수평 기울기 | 0~4° | 0~4° | 0~3° |
| 머리 고정 | 어드레스 머리 위치 이탈 / 몸 높이 | 3% 이내 | 3% 이내 | 3% 이내 |

## 업데이트
```bash
cd work_github/ymi9595 && git add golf-pose-test robots.txt && git commit -m "골프 자세 교정 테스트 페이지" && git push
```
