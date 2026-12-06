// Ce que disent les chaînes : le réseau d'abord, le cache hors ligne. Version 017584bc5cc4.
var CACHE = "chaines-017584bc5cc4";
var FICHIERS = ["./", "index.html", "icone.svg", "manifest.webmanifest", "donnees/themes-par-jour.csv", "donnees/mots.json", "donnees/api.json", "donnees/x-themes-par-jour.csv", "donnees/x-mots.json", "donnees/ton-par-jour.csv", "donnees/ton.json", "donnees/temps-de-parole.csv", "donnees/polony-antenne.csv"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FICHIERS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (k) { return Promise.all(k.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  e.respondWith(fetch(e.request).then(function (r) {
    var copie = r.clone(); caches.open(CACHE).then(function (c) { c.put(e.request, copie); }); return r;
  }).catch(function () { return caches.match(e.request); }));
});
