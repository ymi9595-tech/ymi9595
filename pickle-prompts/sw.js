/* 피클 프롬프트 100 · 원터치 복사기 — 앱 셸 전용 서비스 워커
   - 이 폴더(pickle-prompts/) 범위만 다룬다 (scope: ./). 상위(루트) 서비스 워커와 간섭하지 않는다.
   - 같은 출처의 이 앱 파일만 network-first(새 배포 즉시 반영) → 오프라인이면 캐시로 연다.
   - 외부 요청은 가로채지도 저장하지도 않는다. (외부 추적 0건) */
const VERSION = 'pickle-prompts-100-shell-v1-20261224';
const SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './data.js',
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
          return k.indexOf('pickle-prompts-100-shell-') === 0 && k !== VERSION;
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
  if (url.origin !== self.location.origin) return;                 // 외부 요청은 그대로 통과(가로채지 않음)
  if (url.pathname.indexOf(SCOPE_PATH) !== 0) return;             // 이 앱 범위만

  event.respondWith(
    caches.open(VERSION).then(function (cache) {
      return fetch(req).then(function (res) {
        if (res && res.ok) cache.put(req, res.clone()).catch(function () {});
        return res;
      }).catch(function () {
        return cache.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          if (req.mode === 'navigate') return cache.match('./index.html');
          return Response.error();
        });
      });
    })
  );
});
