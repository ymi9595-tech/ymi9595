/* 나만의 아이디어 창고 — 서비스 워커
   1) 홈 화면 설치 조건(안드로이드 크롬)을 채우고,
   2) 처음 한 번 화면(index·스타일·스크립트·아이콘)을 저장해 두어
      인터넷이 끊겨도 열리게 하며,
   3) ideas.json · reports.json · activities.json 세 데이터 파일은
      네트워크 우선(Network-First)으로 받아 새 기록이 올라가면 즉시 보이게 합니다.
   화면 파일은 네트워크 우선이라 고친 내용이 바로 반영되고, 끊겼을 때만
   마지막으로 받은 사본을 씁니다. */

var VERSION = 'v8-2026-12-08';
var CACHE = 'danbi-idea-vault-' + VERSION;
var DATA_RE = /(?:ideas|reports|activities)\.json$/;
var SHELL = [
  './',
  './index.html',
  './farmcal.css',
  './farmcal.js',
  './selfrooms.css',
  './selfrooms.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './icon-maskable-512.png',
  './apple-touch-icon.png',
  './favicon.png',
  './favicon-32.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (c) {
      return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: 'reload' }); }))
        .catch(function () { return null; });
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE && k.indexOf('danbi-idea-vault-') === 0) return caches.delete(k);
        return null;
      }));
    }).then(function () {
      return self.clients.claim();
    })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;

  /* 데이터 파일 — 네트워크 우선, 끊겼을 때만 사본 */
  if (DATA_RE.test(url.pathname)) {
    event.respondWith(
      fetch(req, { cache: 'no-store' }).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) {
            return c.put(req, copy);
          }).catch(function () {});
        }
        return res;
      }).catch(function () {
        return caches.match(req).then(function (hit) {
          return hit || new Response('{"error":"offline"}', {
            status: 503,
            headers: { 'Content-Type': 'application/json' }
          });
        });
      })
    );
    return;
  }

  /* 화면 파일 — 네트워크 우선(고친 내용 바로 반영), 끊겼을 때 사본 */
  var isShell = req.mode === 'navigate' ||
    /\.(?:html|css|js|webmanifest|png|svg|ico|jpe?g|webp)$/i.test(url.pathname);
  if (!isShell) return;

  event.respondWith(
    fetch(req, { cache: 'no-store' }).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) {
          return c.put(req, copy);
        }).catch(function () {});
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        if (hit) return hit;
        if (req.mode === 'navigate') return caches.match('./index.html');
        return new Response('', { status: 504 });
      });
    })
  );
});
