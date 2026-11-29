const CACHE_NAME = 'review-island-offline-20261129-level-badges';
const ASSETS = [
  './workshop-bank.js?v=20261129-level-badges', './lesson-atlas.js?v=20261129-level-badges', './workshop.js?v=20261129-level-badges',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-level-badges', './after-exam.css?v=20261129-level-badges', './final-game.css?v=20261129-level-badges', './offline.js?v=20261129-level-badges',
  './data.js?v=20261129-level-badges', './bank.js?v=20261129-level-badges',
  './vocab-data.js?v=20261129-level-badges', './vocab.js?v=20261129-level-badges',
  './english-data.js?v=20261129-level-badges', './english.js?v=20261129-level-badges',
  './math-data.js?v=20261129-level-badges', './math.js?v=20261129-level-badges',
  './extra-data.js?v=20261129-level-badges', './after-papers.js?v=20261129-level-badges', './after-exam.js?v=20261129-level-badges', './after-exam.css?v=20261129-level-badges', './final-review.js?v=20261129-level-badges',
  './note-data.js?v=20261129-level-badges', './notebook.js?v=20261129-level-badges',
  './practice.js?v=20261129-level-badges', './quiz.js?v=20261129-level-badges',
  './text-answer.js?v=20261129-level-badges', './app.js?v=20261129-level-badges', './idiom-data.js?v=20261129-level-badges', './idioms.js?v=20261129-level-badges'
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
