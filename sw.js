const CACHE_NAME = 'review-island-offline-20261129-math-shapes';
const ASSETS = [
  './workshop-bank.js?v=20261129-math-shapes', './lesson-atlas.js?v=20261129-math-shapes', './workshop.js?v=20261129-math-shapes',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-math-shapes', './after-exam.css?v=20261129-math-shapes', './final-game.css?v=20261129-math-shapes', './offline.js?v=20261129-math-shapes',
  './data.js?v=20261129-math-shapes', './bank.js?v=20261129-math-shapes',
  './vocab-data.js?v=20261129-math-shapes', './vocab.js?v=20261129-math-shapes',
  './english-data.js?v=20261129-math-shapes', './english.js?v=20261129-math-shapes',
  './math-data.js?v=20261129-math-shapes', './math.js?v=20261129-math-shapes',
  './extra-data.js?v=20261129-math-shapes', './after-papers.js?v=20261129-math-shapes', './after-exam.js?v=20261129-math-shapes', './after-exam.css?v=20261129-math-shapes', './final-review.js?v=20261129-math-shapes',
  './note-data.js?v=20261129-math-shapes', './notebook.js?v=20261129-math-shapes',
  './practice.js?v=20261129-math-shapes', './quiz.js?v=20261129-math-shapes',
  './text-answer.js?v=20261129-math-shapes', './app.js?v=20261129-math-shapes', './idiom-data.js?v=20261129-math-shapes', './idioms.js?v=20261129-math-shapes'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('review-island-offline-') && key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()).then(() => notifyClients('OFFLINE_READY')));
});
self.addEventListener('message', event => { if(event.data?.type === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method !== 'GET') return;
  if(request.mode === 'navigate') {
    event.respondWith(fetch(request).then(response => { const copy=response.clone(); caches.open(CACHE_NAME).then(cache => cache.put('./index.html',copy)); return response; }).catch(() => caches.match('./index.html')));
    return;
  }
  event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
    if(new URL(request.url).origin === self.location.origin){ const copy=response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(request,copy)); }
    return response;
  })));
});
function notifyClients(type){self.clients.matchAll({type:'window',includeUncontrolled:true}).then(clients => clients.forEach(client => client.postMessage({type})));}
