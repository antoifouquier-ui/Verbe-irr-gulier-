self.addEventListener('install', e => {
  e.waitUntil(
    caches.open('ivc-cache').then(cache => {
      return cache.addAll([
        './index.html',
        './styles.css',
        './app.js',
        './verbs.json',
        './logo.png',
        './manifest.json'
      ]);
    })
  );
});
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(resp => resp || fetch(e.request))
  );
});