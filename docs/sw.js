/* Lingo Family Service Worker v8 — offline-first PWA.
   - Serves fully offline after first visit (or after "download for offline").
   - Only successful (HTTP 200) responses are cached — errors never poison the cache.
   - A failed precache file never blocks installation.
   - No external CDN/fonts: all assets are self-hosted so the site works on national intranet. */
var BASE = (function () {
  try {
    var p = self.location.pathname;
    return p.slice(0, p.lastIndexOf("/")) || "";
  } catch (e) {
    return "";
  }
})();
var CACHE = "lingo-family-v8";
var CORE = [
  BASE + "/", BASE + "/offline", BASE + "/kids", BASE + "/manifest.webmanifest",
  BASE + "/zero-to-hero", BASE + "/media", BASE + "/tutor",
  BASE + "/icons/icon-192.png", BASE + "/icons/icon-512.png",
  BASE + "/icons/maskable-512.png", BASE + "/icons/apple-touch-icon.png",
  BASE + "/fonts/vazirmatn.css",
  BASE + "/fonts/nunito.css",
  BASE + "/fonts/Vazirmatn-Regular.woff2",
  BASE + "/fonts/Vazirmatn-Bold.woff2",
  BASE + "/fonts/Vazirmatn-Medium.woff2",
  BASE + "/fonts/Nunito.woff2",
];

function putOk(cacheName, request, res) {
  if (!res || (res.status !== 200 && res.type !== "opaque")) return;
  try {
    var copy = res.clone();
    caches.open(cacheName).then(function (c) { c.put(request, copy); }).catch(function () {});
  } catch (e) {}
}

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (u) {
        return cache.add(u).catch(function () {});
      }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; })
        .map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

/* Precache URLs sent by the page (lessons, stories, audio). */
self.addEventListener("message", function (event) {
  var data = event.data || {};
  if (data.type !== "CACHE_URLS" || !Array.isArray(data.urls)) return;
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(data.urls.map(function (u) {
        return cache.add(u).catch(function () {});
      }));
    })
  );
});

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url;
  try {
    url = new URL(request.url);
  } catch (e) {
    return;
  }
  if (url.origin !== self.location.origin) return;

  /* Navigations: network-first, cache fallback, then offline page */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (res) {
        putOk(CACHE, request, res);
        return res;
      }).catch(function () {
        return caches.match(request).then(function (hit) {
          return hit || caches.match(BASE + "/offline");
        });
      })
    );
    return;
  }

  /* Audio files: cache-first (so lessons/stories with sound work offline) */
  if (request.destination === "audio" || /\.(mp3|wav|ogg|m4a|aac|webm)(\?|$)/.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then(function (hit) {
        if (hit) return hit;
        return fetch(request).then(function (res) {
          putOk(CACHE, request, res);
          return res;
        }).catch(function () { return Response.error(); });
      })
    );
    return;
  }

  /* Images, fonts & wasm: cache-first */
  if (request.destination === "image" || request.destination === "font" ||
      /\.wasm(\?|$)/.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then(function (hit) {
        if (hit) return hit;
        return fetch(request).then(function (res) {
          putOk(CACHE, request, res);
          return res;
        }).catch(function () { return caches.match(request); });
      })
    );
    return;
  }

  /* API: network-first, cache fallback */
  if (url.pathname.indexOf(BASE + "/api/") === 0) {
    event.respondWith(
      fetch(request).then(function (res) {
        putOk(CACHE, request, res);
        return res;
      }).catch(function () { return caches.match(request); })
    );
    return;
  }

  /* Scripts & styles: network-first so a new deploy never mixes old code
     with new HTML (that mismatch is what makes some buttons stop working). */
  if (request.destination === "script" || request.destination === "style" ||
      /\.js(\?|$)/.test(url.pathname) || /\.css(\?|$)/.test(url.pathname)) {
    event.respondWith(
      fetch(request).then(function (res) {
        putOk(CACHE, request, res);
        return res;
      }).catch(function () {
        return caches.match(request).then(function (hit) {
          return hit || Response.error();
        });
      })
    );
    return;
  }

  /* Everything else (pages assets): stale-while-revalidate */
  event.respondWith(
    caches.match(request).then(function (hit) {
      var network = fetch(request).then(function (res) {
        putOk(CACHE, request, res);
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
