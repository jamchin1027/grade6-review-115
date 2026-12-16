const CACHE_NAME = 'review-island-offline-20261216-final-term';
const ASSETS = [
  './final-term.js?v=20261216-final-term', './workshop-bank.js?v=20261216-final-term', './lesson-atlas.js?v=20261216-final-term', './workshop.js?v=20261216-final-term',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261216-final-term', './after-exam.css?v=20261216-final-term', './final-game.css?v=20261216-final-term', './offline.js?v=20261216-final-term',
  './data.js?v=20261216-final-term', './bank.js?v=20261216-final-term',
  './vocab-data.js?v=20261216-final-term', './vocab.js?v=20261216-final-term',
  './english-data.js?v=20261216-final-term', './english.js?v=20261216-final-term',
  './math-data.js?v=20261216-final-term', './math.js?v=20261216-final-term',
  './extra-data.js?v=20261216-final-term', './after-papers.js?v=20261216-final-term', './after-exam.js?v=20261216-final-term', './after-exam.css?v=20261216-final-term', './final-review.js?v=20261216-final-term',
  './note-data.js?v=20261216-final-term', './notebook.js?v=20261216-final-term',
  './practice.js?v=20261216-final-term', './quiz.js?v=20261216-final-term',
  './text-answer.js?v=20261216-final-term', './app.js?v=20261216-final-term', './idiom-data.js?v=20261216-final-term', './idioms.js?v=20261216-final-term'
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
