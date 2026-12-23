/* 단비랩 내 책장 오디오 리더 — 서비스워커
   · 앱 셸(index.html·style.css·app.js·books/catalog.js·아이콘)만 미리 캐시한다.
   · 각 책(books/<id>.js)은 열 때마다 런타임 캐시에 담아, 처음 설치는 가볍고 두 번째부터는 오프라인에서도 열린다.
   · MP3 오디오북(audio/<id>/chNN.mp3)은 캐시하지 않고 그대로 스트리밍한다(처음 설치 크기 유지).
   · 외부 네트워크 요청은 전혀 하지 않는다. */
const CACHE = 'danbi-audio-reader-v5';
const SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './books/catalog.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  const path = url.pathname;
  const isBook = /\/audio-reader\/books\/[^/]+\.js$/i.test(path) && !/catalog\.js$/i.test(path);

  /* MP3 오디오북은 가로채지 않는다 — 브라우저가 Range 요청으로 바로 스트리밍(캐시에 미리 담지 않음) */
  if (/\/audio-reader\/audio\//i.test(path)) return;

  if (isBook) {
    /* 책 본문: 캐시 우선(한 번 연 책은 오프라인에서도), 없으면 받아 런타임 캐시에 담는다 */
    e.respondWith(
      caches.open(CACHE).then(c => c.match(req).then(hit => {
        if (hit) return hit;
        return fetch(req).then(res => {
          if (res && res.ok) c.put(req, res.clone()).catch(() => { });
          return res;
        });
      }))
    );
    return;
  }

  /* 앱 셸: 캐시 우선, 없으면 네트워크 → 캐시에 담아 둔다 */
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
        }
        return res;
      }).catch(() => {
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504, statusText: 'offline' });
      });
    })
  );
});
