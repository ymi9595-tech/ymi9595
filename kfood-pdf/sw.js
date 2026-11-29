/* 단비랩 농사달력·손질카드 — 통과 전용 서비스 워커 (캐시 없음)
   홈 화면 설치 조건(서비스 워커 + fetch 핸들러)만 채웁니다.
   아무것도 캐시하지 않고 가로채지 않으므로, 새로 배포한 내용이 바로 보입니다. */

self.addEventListener('install', function () {
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', function () {
  /* 의도적으로 respondWith() 를 쓰지 않습니다 — 브라우저가 평소대로 받아 옵니다. */
});
