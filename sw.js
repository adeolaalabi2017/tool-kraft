const CACHE_NAME = 'tool-kraft-v16';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './favicon.svg',
  './og-image.png',
  './manifest.webmanifest',
  './js/shared.js',
  './js/app.js',
  './js/tool-page.js',
  './js/registry.js',
  './js/catalog-551.js',
  './js/engines/image-engine.js',
  './js/engines/pdf-engine.js',
  './js/engines/data-engine.js',
  './js/engines/dev-engine.js',
  './js/engines/text-engine.js',
  './js/engines/design-engine.js',
  './js/engines/file-engine.js',
  './js/engines/utility-engine.js',
  './js/engines/business-engine.js',
  './js/engines/social-engine.js',
  './js/engines/security-engine.js',
  './js/engines/media-engine.js',
  './js/engines/depth-helpers.js',
  './js/engines/extra-tools-engine.js',
  './js/engines/time-engine.js',
  './js/vendor/pdf-lib.esm.min.js',
  './js/vendor/pdfjs/pdf.min.mjs',
  './js/vendor/pdfjs/pdf.worker.min.mjs',
  './js/vendor/qrcode.esm.js',
  './js/vendor/mermaid.min.js',
  './js/vendor/posthog-init.js',
  './fonts/fonts.css',
  './fonts/inter-latin.woff2',
  './fonts/inter-latin-ext.woff2',
  './fonts/jbm-latin.woff2',
  './fonts/jbm-latin-ext.woff2'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  // Same-origin cache identity ignores the cache-busting ?v= query so a new
  // deploy always wins the network race and overwrites the cached copy.
  const cacheKey = url.origin + url.pathname;
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(cacheKey, clone));
        }
        return res;
      })
      .catch(() => caches.match(cacheKey))
  );
});
