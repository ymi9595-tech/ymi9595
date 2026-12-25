/* SMART MIRROR 실전 호신술·주짓수 — 앱 셸 전용 서비스 워커
   - 앱 셸(index.html · manifest · 아이콘)만 선캐시해서 홈 화면 앱(오프라인 껍데기)을 보장한다.
   - 운동 자산(MP4 · JPG/WebP · MP3)은 절대 프리캐시하지 않고, fetch에서도 가로채지 않는다.
     → 브라우저가 네트워크에서 Range(206) 스트리밍으로 바로 재생한다.
   - scope: ./ 로 좁혀 상위(루트) 서비스 워커와 간섭하지 않는다. */
const VERSION = 'sm-selfdefense-shell-v3-20261225';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png',
  './icons/favicon-64.png'
];
const SCOPE_PATH = new URL('./', self.location).pathname;

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(VERSION)
      .then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys.filter(function (k) {
          return k.indexOf('sm-selfdefense-shell-') === 0 && k !== VERSION;
        }).map(function (k) { return caches.delete(k); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (event) {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;              // 외부 요청은 그대로 통과
  if (url.pathname.indexOf(SCOPE_PATH) !== 0) return;           // 이 앱 범위만

  /* 운동 자산은 절대 캐시하지 않는다 — 브라우저가 네트워크에서 직접 스트리밍(206 포함) */
  if (url.pathname.indexOf(SCOPE_PATH + 'assets/') === 0) return;

  const isNav = req.mode === 'navigate';
  const isShell = isNav ||
    url.pathname === SCOPE_PATH ||
    url.pathname === SCOPE_PATH + 'index.html' ||
    url.pathname === SCOPE_PATH + 'manifest.webmanifest' ||
    url.pathname.indexOf(SCOPE_PATH + 'icons/') === 0;
  if (!isShell) return;

  /* 앱 셸은 network-first: 새 배포가 바로 보이고, 오프라인일 때만 캐시로 연다. */
  if (isNav || url.pathname === SCOPE_PATH + 'index.html' || url.pathname === SCOPE_PATH + 'manifest.webmanifest') {
    event.respondWith(
      caches.open(VERSION).then(function (cache) {
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            const key = isNav ? './index.html' : req;
            cache.put(key, res.clone()).catch(function () {});
          }
          return res;
        }).catch(function () {
          return cache.match(isNav ? './index.html' : req, { ignoreSearch: true })
            .then(function (hit) { return hit || cache.match('./index.html'); });
        });
      })
    );
    return;
  }

  /* 아이콘: cache-first + 뒤에서 갱신 */
  event.respondWith(
    caches.open(VERSION).then(function (cache) {
      return cache.match(req, { ignoreSearch: true }).then(function (hit) {
        const net = fetch(req).then(function (res) {
          if (res && res.ok) cache.put(req, res.clone()).catch(function () {});
          return res;
        });
        if (hit) { net.catch(function () {}); return hit; }
        return net;
      });
    })
  );
});
