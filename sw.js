const CACHE_NAME = 'review-island-offline-20261129-year';
const ASSETS = [
  './workshop-bank.js?v=20261129-year', './workshop.js?v=20261129-year',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-year', './after-exam.css?v=20261129-year', './final-game.css?v=20261129-year', './offline.js?v=20261129-year',
  './data.js?v=20261129-year', './bank.js?v=20261129-year',
  './vocab-data.js?v=20261129-year', './vocab.js?v=20261129-year',
  './english-data.js?v=20261129-year', './english.js?v=20261129-year',
  './math-data.js?v=20261129-year', './math.js?v=20261129-year',
  './extra-data.js?v=20261129-year', './after-papers.js?v=20261129-year', './after-exam.js?v=20261129-year', './after-exam.css?v=20261129-year', './final-review.js?v=20261129-year',
  './note-data.js?v=20261129-year', './notebook.js?v=20261129-year',
  './practice.js?v=20261129-year', './quiz.js?v=20261129-year',
  './text-answer.js?v=20261129-year', './app.js?v=20261129-year', './idiom-data.js?v=20261129-year', './idioms.js?v=20261129-year'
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
