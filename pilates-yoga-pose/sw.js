/* 단비랩 홈 스트레칭 · 필라테스 · 요가 — 서비스워커
   배포 위치: /pose-coach/sw.js  (index.html 과 같은 폴더) */
const CACHE = 'danbi-pose-v1';
const SHELL = [
  './',
  './index.html',
  './manifest.json',
  './pose_icon_192.png',
  './pose_icon_512.png',
  './pose_apple_touch_icon_180.png'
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

/* 앱 셸은 캐시 우선, 동작 그림(webp)은 캐시 먼저 보여 주고 뒤에서 갱신 */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  if (/\/poses\/[a-z0-9_]+_\d\.webp/i.test(url.pathname)) {
    e.respondWith(
      caches.open(CACHE).then(c => c.match(req).then(hit => {
        const net = fetch(req).then(res => { c.put(req, res.clone()).catch(() => { }); return res; }).catch(() => hit);
        return hit || net;
      }))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => { });
        return res;
      }).catch(() => caches.match('./index.html'));
    })
  );
});
