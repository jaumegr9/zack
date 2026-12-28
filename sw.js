/* Zack · funciona sin conexión. Al publicar cambios hay que subir VERSION. El progreso no vive aquí: nunca se toca. */
const VERSION = 'zack-610445aa01';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'fonts/gabarito.woff2', 'fonts/atkinson.woff2',
  'js/core.js', 'js/store.js', 'js/lesson.js', 'js/audio.js', 'js/fx.js', 'js/ui.js', 'js/player.js', 'js/stories.js', 'js/sounds.js',
  'data/s1.js', 'data/s2.js', 'data/s3.js', 'data/s4.js', 'data/s5.js', 'data/s6.js', 'data/s7.js', 'data/s8.js', 'data/s9.js', 'data/s10.js', 'data/s11.js', 'data/s12.js', 'data/verbs.js', 'data/stories.js', 'data/sounds.js', 'data/stories2.js',
  'img/icon-180.png', 'img/icon-192.png', 'img/icon-512.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('zack-') && k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', e => { if (e.data === 'actualiza') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(caches.open(VERSION).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true }) || (e.request.mode === 'navigate' && await c.match('index.html'));
    return hit || fetch(e.request);
  }));
});
