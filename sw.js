const CACHE_NAME = 'review-island-offline-20261129-atlas';
const ASSETS = [
  './workshop-bank.js?v=20261129-atlas', './lesson-atlas.js?v=20261129-atlas', './workshop.js?v=20261129-atlas',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-atlas', './after-exam.css?v=20261129-atlas', './final-game.css?v=20261129-atlas', './offline.js?v=20261129-atlas',
  './data.js?v=20261129-atlas', './bank.js?v=20261129-atlas',
  './vocab-data.js?v=20261129-atlas', './vocab.js?v=20261129-atlas',
  './english-data.js?v=20261129-atlas', './english.js?v=20261129-atlas',
  './math-data.js?v=20261129-atlas', './math.js?v=20261129-atlas',
  './extra-data.js?v=20261129-atlas', './after-papers.js?v=20261129-atlas', './after-exam.js?v=20261129-atlas', './after-exam.css?v=20261129-atlas', './final-review.js?v=20261129-atlas',
  './note-data.js?v=20261129-atlas', './notebook.js?v=20261129-atlas',
  './practice.js?v=20261129-atlas', './quiz.js?v=20261129-atlas',
  './text-answer.js?v=20261129-atlas', './app.js?v=20261129-atlas', './idiom-data.js?v=20261129-atlas', './idioms.js?v=20261129-atlas'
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
