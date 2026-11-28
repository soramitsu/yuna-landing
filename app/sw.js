// YUNA service worker, scope /app/. It keeps the app's own files so the app
// opens with no network. It answers requests for this origin's /app/ files
// only and never contacts anything else. The three constants below are
// filled in when the app is built.

const VERSION = "192b4a060a622bb9"
const BASE = "/app/"
const FILES = ["assets/index-FSs0SDKj.js","assets/style-BKeMksuF.css","assets/yuna-logo-BubDfwzL.svg","icons/apple-touch-icon.png","icons/icon-192.png","icons/icon-512.png","icons/icon-maskable-192.png","icons/icon-maskable-512.png","","manifest.webmanifest"]

const PREFIX = 'yuna-app-'
const CACHE = PREFIX + VERSION

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((path) => new Request(BASE + path, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(PREFIX) && key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin || !url.pathname.startsWith(BASE)) return

  // The app is one page and its screens live in the URL fragment, so every
  // way of opening it (/app/, /app/?lang=ja, /app/index.html) is the same file.
  const shell = request.mode === 'navigate' && (url.pathname === BASE || url.pathname === BASE + 'index.html')
  const lookup = shell ? caches.match(BASE, { cacheName: CACHE, ignoreSearch: true }) : caches.match(request, { cacheName: CACHE, ignoreSearch: true })
  event.respondWith(lookup.then((cached) => cached || fetch(request)))
})
