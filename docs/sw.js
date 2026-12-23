/* Lingo Family (GitHub Pages) Service Worker — relative paths so it works under /lingo-family/.
   Only HTTP 200 responses are cached; one missing file never blocks installation. */
var CACHE = "lingo-family-pages-v2";
var CORE = ["./", "index.html", "app.js", "assets/data.js", "manifest.webmanifest",
  "assets/icon-192.png", "assets/icon-512.png", "assets/maskable-512.png"];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) {
      return Promise.all(CORE.map(function (u) { return cache.add(u).catch(function () {}); }));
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

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(request, copy); });
        return res;
      }).catch(function () {
        return caches.match(request).then(function (hit) { return hit || caches.match("index.html"); });
      })
    );
    return;
  }

  /* static assets: stale-while-revalidate */
  event.respondWith(
    caches.match(request).then(function (hit) {
      var network = fetch(request).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(request, copy); });
        }
        return res;
      }).catch(function () { return hit; });
      return hit || network;
    })
  );
});
