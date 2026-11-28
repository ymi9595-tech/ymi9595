/* 나만의 아이디어 창고 — 서비스 워커
   1) 홈 화면 설치 조건(안드로이드 크롬)을 채우고,
   2) ideas.json · reports.json · activities.json 세 데이터 파일만
      네트워크 우선(Network-First)으로 받아 새 기록이 올라가면 즉시 보이게 합니다.
      네트워크가 끊겼을 때만 마지막으로 받은 사본을 씁니다.
   그 밖의 요청은 respondWith()로 가로채지 않아 브라우저가 평소대로 받아 갑니다. */

var VERSION = 'v4-2026-11-29';
var CACHE = 'danbi-idea-vault-' + VERSION;
var DATA_RE = /(?:ideas|reports|activities)\.json$/;

self.addEventListener('install', function () {
  self.skipWaiting();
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
  if (!DATA_RE.test(url.pathname)) return;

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
});
