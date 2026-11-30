// Dino Valley offline worker. Made by tools/build.py; the version changes when any game file changes.
const CACHE = 'dino-valley-336602bce9';
const FILES = ["./", "index.html", "dinos.js", "nosleep.min.js", "manifest.webmanifest", "icons/apple-touch-icon.png", "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png", "audio/call_ankylosaurus.mp3", "audio/call_brachiosaurus.mp3", "audio/call_diplodocus.mp3", "audio/call_pachycephalosaurus.mp3", "audio/call_parasaurolophus.mp3", "audio/call_pteranodon.mp3", "audio/call_spinosaurus.mp3", "audio/call_stegosaurus.mp3", "audio/call_trex.mp3", "audio/call_triceratops.mp3", "audio/call_velociraptor.mp3", "audio/dino_ankylosaurus.mp3", "audio/dino_baby.mp3", "audio/dino_brachiosaurus.mp3", "audio/dino_diplodocus.mp3", "audio/dino_pachycephalosaurus.mp3", "audio/dino_parasaurolophus.mp3", "audio/dino_pteranodon.mp3", "audio/dino_spinosaurus.mp3", "audio/dino_stegosaurus.mp3", "audio/dino_trex.mp3", "audio/dino_triceratops.mp3", "audio/dino_velociraptor.mp3", "audio/music_valley.mp3"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('dino-valley-') && k !== CACHE && k !== 'dino-valley-fonts').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: use the saved copy, refresh it in the background
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {
    e.respondWith(caches.open('dino-valley-fonts').then(async c => {
      const hit = await c.match(req);
      const net = fetch(req).then(r => { c.put(req, r.clone()); return r; }).catch(() => hit);
      return hit || net;
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // sounds and pictures only change with a new worker, so use the saved copy
  if (url.pathname.includes('/audio/') || url.pathname.includes('/icons/')) {
    e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req)));
    return;
  }
  // the game itself: ask GitHub for the newest version first, like the other apps;
  // use the saved copy when offline or if the connection takes more than 4 seconds
  e.respondWith((async () => {
    const saved = () => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match('index.html'));
    const net = fetch(req, { cache: 'no-cache' }).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    });
    const slow = new Promise(r => setTimeout(r, 4000)).then(saved);
    try { return await Promise.race([net, slow.then(r => r || net)]); }
    catch (err) { return (await saved()) || Response.error(); }
  })());
});
