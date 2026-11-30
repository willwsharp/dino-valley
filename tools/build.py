# Get Dino Valley ready to publish: version number in the corner, app manifest, and the offline worker.
# Run before each commit:  python tools/build.py
import os, re, json, glob, hashlib, subprocess, datetime
site = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(site)

# version shown in the corner: the number of the commit this build goes into, and the date
r = subprocess.run(['git', 'rev-list', '--count', 'HEAD'], capture_output=True, text=True)
n = (int(r.stdout.strip()) if r.returncode == 0 and r.stdout.strip() else 0) + 1
today = datetime.date.today()
label = f'v{n} · {today:%b} {today.day}'
html = open('index.html', encoding='utf-8').read()
html, k = re.subn(r'<div id="ver">[^<]*</div>', f'<div id="ver">{label}</div>', html)
assert k == 1
open('index.html', 'w', encoding='utf-8', newline='\n').write(html)

manifest = {
    "name": "Dino Valley", "short_name": "Dino Valley",
    "description": "Watch the dinosaurs in their valley, and tap one to meet it.",
    # standalone like the other apps; the strips a phone keeps for its camera and gesture bar are near-black
    "start_url": "./", "scope": "./", "display": "standalone", "orientation": "any",
    "background_color": "#0d0f14", "theme_color": "#0d0f14",
    "icons": [
        {"src": "icons/icon-192.png", "sizes": "192x192", "type": "image/png", "purpose": "any"},
        {"src": "icons/icon-512.png", "sizes": "512x512", "type": "image/png", "purpose": "any"},
        {"src": "icons/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
    ],
}
open('manifest.webmanifest', 'w', encoding='utf-8', newline='\n').write(json.dumps(manifest, indent=2))

# everything the game needs offline; the cache name changes whenever any file changes
files = ['./', 'index.html', 'dinos.js', 'nosleep.min.js', 'manifest.webmanifest']
files += sorted('icons/' + os.path.basename(p) for p in glob.glob('icons/*.png'))
files += sorted('audio/' + os.path.basename(p) for p in glob.glob('audio/*.mp3'))
h = hashlib.sha256()
for f in files[1:]:
    h.update(f.encode()); h.update(open(f, 'rb').read())
ver = h.hexdigest()[:10]
sw = f'''// Dino Valley offline worker. Made by tools/build.py; the version changes when any game file changes.
const CACHE = 'dino-valley-{ver}';
const FILES = {json.dumps(files)};
self.addEventListener('install', e => {{
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
}});
self.addEventListener('activate', e => {{
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('dino-valley-') && k !== CACHE && k !== 'dino-valley-fonts').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
}});
self.addEventListener('fetch', e => {{
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Google Fonts: use the saved copy, refresh it in the background
  if (url.hostname.endsWith('fonts.googleapis.com') || url.hostname.endsWith('fonts.gstatic.com')) {{
    e.respondWith(caches.open('dino-valley-fonts').then(async c => {{
      const hit = await c.match(req);
      const net = fetch(req).then(r => {{ c.put(req, r.clone()); return r; }}).catch(() => hit);
      return hit || net;
    }}));
    return;
  }}
  if (url.origin !== location.origin) return;
  // sounds and pictures only change with a new worker, so use the saved copy
  if (url.pathname.includes('/audio/') || url.pathname.includes('/icons/')) {{
    e.respondWith(caches.match(req, {{ ignoreSearch: true }}).then(hit => hit || fetch(req)));
    return;
  }}
  // the game itself: ask GitHub for the newest version first, like the other apps;
  // use the saved copy when offline or if the connection takes more than 4 seconds
  e.respondWith((async () => {{
    const saved = () => caches.match(req, {{ ignoreSearch: true }}).then(r => r || caches.match('index.html'));
    const net = fetch(req, {{ cache: 'no-cache' }}).then(res => {{
      if (res.ok) {{ const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }}
      return res;
    }});
    const slow = new Promise(r => setTimeout(r, 4000)).then(saved);
    try {{ return await Promise.race([net, slow.then(r => r || net)]); }}
    catch (err) {{ return (await saved()) || Response.error(); }}
  }})());
}});
'''
open('sw.js', 'w', encoding='utf-8', newline='\n').write(sw)
print('built', label, ver, len(files), 'files')
