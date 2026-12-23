// ReadyToRoll Service Worker — offline cache + background support
//
// Registered with scope './readytoroll.html', so it only controls the
// ReadyToRoll page — never the rest of metacrystal.com. Within that page it
// only handles ReadyToRoll's own files and the map/API hosts it uses; anything
// else goes straight to the network untouched.
'use strict';

const CACHE = 'rtr-v7';   // v7: map tiles moved to their own bounded cache; v6 held none
// Map tiles live in a separate cache so they can be capped without touching the app files.
const TILE_CACHE = 'rtr-tiles-v1';
const TILE_MAX = 300;     // entries kept; oldest are evicted first
const STATIC = [
  './readytoroll.html',
  './rtr-manifest.json',
  './rtr-icon-192.svg',
  './rtr-icon-512.svg',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'
];

// Static assets that are safe to serve cache-first (versioned or rarely changing)
function isCacheFirst(url) {
  if (url.origin === self.location.origin) return /\/rtr-(manifest\.json|icon-\d+\.svg)$/.test(url.pathname);
  return url.hostname === 'unpkg.com';
}

function isTile(url) {
  return url.hostname === 'tile.openstreetmap.org' || url.hostname.endsWith('.tile.openstreetmap.org');
}

// ── Install: cache all static assets ──
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => {
      // Cache what we can; don't fail install if CDN is unreachable. The page itself is the exception: activate
      // deletes the old cache, so an install that missed the page must fail and leave the old worker in charge.
      return Promise.allSettled(STATIC.map(url => cache.add(url))).then(results => {
        if (results[0].status === 'rejected') throw results[0].reason;   // STATIC[0] is './readytoroll.html'
      });
    })
  );
  self.skipWaiting();
});

// ── Activate: clear old ReadyToRoll caches (only ours; keeps CACHE and TILE_CACHE) ──
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k.startsWith('rtr-') && k !== CACHE && k !== TILE_CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// The app page: network-first so updates are seen at once. The saved copy answers when the network fails, breaks off
// halfway, or has not delivered the whole page within PAGE_WAIT (one bar of signal used to leave a blank screen for a
// minute). A slow download carries on and refreshes the saved copy for next time. With no saved copy it just waits.
const PAGE_WAIT = 4000;
function answerPage(e) {
  const fresh = fetch(e.request).then(async response => {
    if (!response.ok) return response;
    const clone = response.clone();
    await response.clone().arrayBuffer();   // rejects if the download breaks off, so half a page is never shown or saved
    await caches.open(CACHE).then(cache => cache.put('./readytoroll.html', clone)).catch(() => {});   // a full cache must not break the page
    return response;
  });
  e.waitUntil(fresh.catch(() => {}));
  const saved = new Promise(done => setTimeout(done, PAGE_WAIT))
    .then(() => caches.match('./readytoroll.html')).then(cached => cached || fresh);
  return Promise.race([fresh, saved]).catch(() => caches.match('./readytoroll.html'));
}

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;   // sync pushes etc. go straight through
  const url = new URL(e.request.url);

  // The app page: network-first, saved copy when offline or slow
  if (url.origin === self.location.origin && url.pathname.endsWith('/readytoroll.html')) {
    e.respondWith(answerPage(e));
    return;
  }

  // Sync, weather and geocoding: always live; an empty answer when offline
  if (
    (url.origin === self.location.origin && url.pathname.endsWith('/rtr-sync.php')) ||
    url.hostname === 'api.open-meteo.com' ||
    url.hostname === 'nominatim.openstreetmap.org'
  ) {
    e.respondWith(
      fetch(e.request).catch(() => new Response('{}', { headers: { 'Content-Type': 'application/json' } }))
    );
    return;
  }

  // Map tiles: cache-first in their own bounded cache. The page asks Leaflet for CORS tiles
  // (crossOrigin), so a good tile is a readable 200. Opaque (no-cors) tiles are served but
  // never cached: Chrome counts each one as ~7 MB of quota, so 300 would eat gigabytes.
  // Eviction is FIFO by insertion order (cache.keys()); a hit is not re-ordered, which is
  // good enough for a cap. Offline with no cached tile the fetch rejects and Leaflet
  // shows its own empty tile.
  if (isTile(url)) {
    e.respondWith(
      caches.open(TILE_CACHE).then(cache =>
        cache.match(e.request).then(cached => {
          if (cached) return cached;
          return fetch(e.request).then(response => {
            if (response.ok) {
              const clone = response.clone();
              cache.put(e.request, clone)
                .then(() => cache.keys())
                .then(keys => Promise.all(keys.slice(0, Math.max(0, keys.length - TILE_MAX)).map(k => cache.delete(k))))
                .catch(() => {});   // a full or failing cache must not break the tile
            }
            return response;
          });
        })
      )
    );
    return;
  }

  // Leaflet and our icons/manifest: cache-first
  if (isCacheFirst(url)) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        if (cached) return cached;
        return fetch(e.request).then(response => {
          if (response.ok) {
            const clone = response.clone();
            caches.open(CACHE).then(cache => cache.put(e.request, clone));
          }
          return response;
        });
      })
    );
  }
  // Anything else: not ours — let the browser handle it normally
});

// ── Background Sync: notify clients when back online ──
self.addEventListener('sync', e => {
  if (e.tag === 'drive-sync') {
    self.clients.matchAll().then(clients =>
      clients.forEach(c => c.postMessage({ type: 'BACK_ONLINE' }))
    );
  }
});

// ── Push notifications (future use) ──
self.addEventListener('push', e => {
  const data = e.data ? e.data.json() : {};
  if (data.title) {
    e.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body || '',
        icon: './rtr-icon-192.svg',
        badge: './rtr-icon-192.svg'
      })
    );
  }
});
