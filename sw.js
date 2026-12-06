const CACHE_NAME = 'review-island-offline-20261206-choice-fill';
const ASSETS = [
  './workshop-bank.js?v=20261206-choice-fill', './lesson-atlas.js?v=20261206-choice-fill', './workshop.js?v=20261206-choice-fill',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261206-choice-fill', './after-exam.css?v=20261206-choice-fill', './final-game.css?v=20261206-choice-fill', './offline.js?v=20261206-choice-fill',
  './data.js?v=20261206-choice-fill', './bank.js?v=20261206-choice-fill',
  './vocab-data.js?v=20261206-choice-fill', './vocab.js?v=20261206-choice-fill',
  './english-data.js?v=20261206-choice-fill', './english.js?v=20261206-choice-fill',
  './math-data.js?v=20261206-choice-fill', './math.js?v=20261206-choice-fill',
  './extra-data.js?v=20261206-choice-fill', './after-papers.js?v=20261206-choice-fill', './after-exam.js?v=20261206-choice-fill', './after-exam.css?v=20261206-choice-fill', './final-review.js?v=20261206-choice-fill',
  './note-data.js?v=20261206-choice-fill', './notebook.js?v=20261206-choice-fill',
  './practice.js?v=20261206-choice-fill', './quiz.js?v=20261206-choice-fill',
  './text-answer.js?v=20261206-choice-fill', './app.js?v=20261206-choice-fill', './idiom-data.js?v=20261206-choice-fill', './idioms.js?v=20261206-choice-fill'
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
