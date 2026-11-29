const CACHE_NAME = 'review-island-offline-20261129-learn-one';
const ASSETS = [
  './workshop-bank.js?v=20261129-learn-one', './workshop.js?v=20261129-learn-one',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-learn-one', './after-exam.css?v=20261129-learn-one', './final-game.css?v=20261129-learn-one', './offline.js?v=20261129-learn-one',
  './data.js?v=20261129-learn-one', './bank.js?v=20261129-learn-one',
  './vocab-data.js?v=20261129-learn-one', './vocab.js?v=20261129-learn-one',
  './english-data.js?v=20261129-learn-one', './english.js?v=20261129-learn-one',
  './math-data.js?v=20261129-learn-one', './math.js?v=20261129-learn-one',
  './extra-data.js?v=20261129-learn-one', './after-papers.js?v=20261129-learn-one', './after-exam.js?v=20261129-learn-one', './after-exam.css?v=20261129-learn-one', './final-review.js?v=20261129-learn-one',
  './note-data.js?v=20261129-learn-one', './notebook.js?v=20261129-learn-one',
  './practice.js?v=20261129-learn-one', './quiz.js?v=20261129-learn-one',
  './text-answer.js?v=20261129-learn-one', './app.js?v=20261129-learn-one', './idiom-data.js?v=20261129-learn-one', './idioms.js?v=20261129-learn-one'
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
