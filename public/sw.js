const CACHE = 'radio-browser-v1'
const SHELL = '/favorites'

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.add(SHELL)))
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  )
})

async function remember(request, response) {
  if (response.ok) {
    const cache = await caches.open(CACHE)
    await cache.put(request, response.clone())
  }
  return response
}

async function openPage(request) {
  try {
    return await remember(request, await fetch(request))
  } catch {
    return (await caches.match(request)) ?? caches.match(SHELL)
  }
}

async function openAsset(request) {
  return (await caches.match(request)) ?? remember(request, await fetch(request))
}

self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return

  if (request.mode === 'navigate') event.respondWith(openPage(request))
  // File names under /assets change with their content, so a cached copy is never outdated.
  if (/^\/(assets|icons)\//.test(url.pathname)) event.respondWith(openAsset(request))
})
