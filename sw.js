/* Service worker SMANPRO SATU: menyimpan bingkai aplikasi (ikon, layar pembuka) agar cepat dibuka.
   Data sekolah tetap selalu diambil langsung dari Apps Script, tidak disimpan di sini. */
var VERSI = 'smanpro-satu-v2';
var BERKAS = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/apple-touch-icon.png', './icons/favicon.png', './icons/logo.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSI).then(function (c) { return c.addAll(BERKAS); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSI; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Apps Script tidak disentuh
  // Jaringan dulu (agar pembaruan langsung terlihat), cadangan dari simpanan saat offline.
  e.respondWith(fetch(e.request).then(function (r) {
    var salin = r.clone(); caches.open(VERSI).then(function (c) { c.put(e.request, salin); }); return r;
  }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match('./index.html'); }); }));
});
