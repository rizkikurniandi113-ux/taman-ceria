// Service worker Taman Ceria: simpan aplikasi agar bisa dibuka offline.
const CACHE = 'taman-ceria-v17';
const FILES = ['./', './index.html', './content.js', './lembar.js', './lembar2.js', './cerita.js', './manifest.json', './icon-192.png', './icon-512.png', './apple-touch-icon.png', './favicon-32.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'taman-suara').map(k => caches.delete(k)))));
  self.clients.claim();
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  // Video YouTube selalu online, tidak di-cache
  if (/youtube|ytimg|googlevideo/.test(url.hostname)) return;
  // Film Tunas & PDF lembar kerja: langsung dari server (simpan offline lewat tombol di aplikasi)
  if (/\.(mp4|pdf)$/i.test(url.pathname)) return;
  // Suara natural: dikelola aplikasi di cache 'taman-suara'
  if (/\/suara-/.test(url.pathname)) return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      if (res.ok && (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com/.test(url.hostname))) {
        const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy));
      }
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});
