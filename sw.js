const CACHE_NAME = 'review-island-offline-20261206-wrong-practice';
const ASSETS = [
  './workshop-bank.js?v=20261206-wrong-practice', './lesson-atlas.js?v=20261206-wrong-practice', './workshop.js?v=20261206-wrong-practice',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261206-wrong-practice', './after-exam.css?v=20261206-wrong-practice', './final-game.css?v=20261206-wrong-practice', './offline.js?v=20261206-wrong-practice',
  './data.js?v=20261206-wrong-practice', './bank.js?v=20261206-wrong-practice',
  './vocab-data.js?v=20261206-wrong-practice', './vocab.js?v=20261206-wrong-practice',
  './english-data.js?v=20261206-wrong-practice', './english.js?v=20261206-wrong-practice',
  './math-data.js?v=20261206-wrong-practice', './math.js?v=20261206-wrong-practice',
  './extra-data.js?v=20261206-wrong-practice', './after-papers.js?v=20261206-wrong-practice', './after-exam.js?v=20261206-wrong-practice', './after-exam.css?v=20261206-wrong-practice', './final-review.js?v=20261206-wrong-practice',
  './note-data.js?v=20261206-wrong-practice', './notebook.js?v=20261206-wrong-practice',
  './practice.js?v=20261206-wrong-practice', './quiz.js?v=20261206-wrong-practice',
  './text-answer.js?v=20261206-wrong-practice', './app.js?v=20261206-wrong-practice', './idiom-data.js?v=20261206-wrong-practice', './idioms.js?v=20261206-wrong-practice'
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
