/* =====================================================
   TalkFav Service Worker (PWA)
   - caches the app files: opens fast, and pages load even when the internet drops
   - new code: network first (so a push gets the new version), cache if offline
   - /api, socket.io and Cloudinary files are never cached
   ===================================================== */
const VERSION = 'talkfav-v3';
const EMOJI_CACHE = 'talkfav-emoji';           // emoji live separately and survive app updates
const SHELL = [
    '/', '/index.html', '/register.html', '/dashboard.html',
    '/assets/Css/theme.css', '/assets/Css/login.css', '/assets/Css/register.css', '/assets/Css/dashboard.css',
    '/assets/js/call.js', '/assets/js/dashboard.js', '/assets/js/pwa.js', '/assets/js/google-login.js',
    '/assets/images/logo-light.png', '/assets/images/logo-dark.png',
    '/assets/icons/icon-192.png', '/assets/icons/favicon.png'
];
// the 3D emoji from our own server: stored on the phone at install time (always available, even offline)
const LOCAL_EMOJI = ['1f600', '1f603', '1f604', '1f601', '1f606', '1f605', '1f602', '1f923', '1f60a', '1f607', '1f642', '1f609', '1f60d', '1f970', '1f618', '1f60b', '1f61c', '1f92a', '1f60e', '1f929', '1f973', '1f60f', '1f612', '1f614', '1f622', '1f62d', '1f624', '1f621', '1f92f', '1f633', '1f97a', '1f631', '1f914', '1f917', '1f92d', '1f634', '1f644', '1f62c', '1f91d', '1f44d', '1f44e', '1f44f', '1f64c', '1f64f', '1f4aa', '1f44b', '270c-fe0f', '1f44c', '2764-fe0f', '1f9e1', '1f49b', '1f49a', '1f499', '1f49c', '1f5a4', '1f494', '1f4af', '1f525', '2728', '1f389', '1f382', '1f339', '2615', '1f355', '26bd', '1f3cf', '1f319', '2b50', '1f4f7', '1f3ac', '1f3a4', '1f3b5', '1f4ce', '1f39e-fe0f', '1f4ca', '1f4cc', '23f3', '1f6ab', '1f441-fe0f', '2705', '1f515', '1f514', '1f465'].map(c => '/assets/emoji/' + c + '.webp');
const EMOJI_HOST = 'cdn.jsdelivr.net';

// this small page when there is no internet
const OFFLINE_HTML = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TalkFav - Offline</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;font-family:system-ui,sans-serif;
background:linear-gradient(135deg,#eef2ff,#fdf2f8);color:#0f172a;text-align:center;padding:20px}button{margin-top:16px;padding:10px 22px;
border:none;border-radius:20px;background:#7c5cff;color:#fff;font-size:15px;font-weight:700}</style></head><body><div>
<img src="/assets/icons/icon-192.png" width="96" height="96" alt=""><h2>You are offline</h2><p>Check your internet connection and try again.</p>
<button onclick="location.reload()">Try again</button></div></body></html>`;

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(VERSION)
            .then(cache => Promise.all(SHELL.concat(LOCAL_EMOJI).map(url => cache.add(url).catch(() => {}))))   // do not stop if one is missing
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== EMOJI_CACHE).map(k => caches.delete(k))))   // delete old versions (keep the emoji)
            .then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;
    const url = new URL(req.url);

    // 3D emoji images (CDN): once downloaded, kept forever in a separate "emoji" cache (even across versions)
    if (url.host === EMOJI_HOST && url.pathname.includes('fluent-emoji')) {
        event.respondWith(caches.open(EMOJI_CACHE).then(cache => cache.match(req).then(hit => hit || fetch(req).then(res => {
            if (res && (res.status === 200 || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
            return res;
        }))));
        return;
    }
    if (url.origin !== self.location.origin) return;                 // Cloudinary etc.: the browser handles them itself
    if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/socket.io')) return;

    // pages: network first, then cache, then the offline page
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req).then(res => { putInCache(req, res.clone()); return res; })
                .catch(() => caches.match(req).then(c => c || caches.match('/dashboard.html'))
                    .then(c => c || new Response(OFFLINE_HTML, { headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
        );
        return;
    }

    // images / icons: cache first; css / js: network first (so new code arrives right away)
    if (/\.(png|jpg|jpeg|webp|svg|ico)$/i.test(url.pathname)) event.respondWith(cacheFirst(req));
    else event.respondWith(networkFirst(req));
});

function putInCache(req, res) {
    if (!res || res.status !== 200 || res.type === 'opaque') return;
    caches.open(VERSION).then(cache => cache.put(req, res)).catch(() => {});
}

function cacheFirst(req) {
    return caches.match(req).then(cached => cached || fetch(req).then(res => {
        if (res && (res.status === 200 || res.type === 'opaque')) {
            const copy = res.clone();                                    // a body can be read only once, so copy it first
            caches.open(VERSION).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
    }));
}

function networkFirst(req) {
    return fetch(req).then(res => { putInCache(req, res.clone()); return res; })
        .catch(() => caches.match(req));
}

// ---------- Push Notification (even when the app is closed) ----------
self.addEventListener('push', (event) => {
    let data = {};
    try { data = event.data ? event.data.json() : {}; } catch (e) { data = { title: 'TalkFav', body: event.data ? event.data.text() : '' }; }
    const title = data.title || 'TalkFav';
    event.waitUntil(
        // if the app is open (a tab is visible) do not show a notification, the app shows it itself
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
            if (list.some(c => c.visibilityState === 'visible')) return;
            return self.registration.showNotification(title, {
                body: data.body || '',
                icon: '/assets/icons/icon-192.png',
                badge: '/assets/icons/favicon.png',
                tag: data.tag || 'talkfav',
                renotify: true,
                data: { url: data.url || '/dashboard.html' }
            });
        })
    );
});

// tapping the notification opens the app (or switches to the open tab)
self.addEventListener('notificationclick', (event) => {
    event.notification.close();
    const url = (event.notification.data && event.notification.data.url) || '/dashboard.html';
    event.waitUntil(
        self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
            const open = list.find(c => new URL(c.url).origin === self.location.origin);
            if (open) return open.focus();
            return self.clients.openWindow(url);
        })
    );
});
