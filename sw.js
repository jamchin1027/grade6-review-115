const CACHE_NAME = 'review-island-offline-20261206-detailed-notes-v2';
const ASSETS = [
  './workshop-bank.js?v=20261206-detailed-notes-v2', './lesson-atlas.js?v=20261206-detailed-notes-v2', './workshop.js?v=20261206-detailed-notes-v2',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261206-detailed-notes-v2', './after-exam.css?v=20261206-detailed-notes-v2', './final-game.css?v=20261206-detailed-notes-v2', './offline.js?v=20261206-detailed-notes-v2',
  './data.js?v=20261206-detailed-notes-v2', './bank.js?v=20261206-detailed-notes-v2',
  './vocab-data.js?v=20261206-detailed-notes-v2', './vocab.js?v=20261206-detailed-notes-v2',
  './english-data.js?v=20261206-detailed-notes-v2', './english.js?v=20261206-detailed-notes-v2',
  './math-data.js?v=20261206-detailed-notes-v2', './math.js?v=20261206-detailed-notes-v2',
  './extra-data.js?v=20261206-detailed-notes-v2', './after-papers.js?v=20261206-detailed-notes-v2', './after-exam.js?v=20261206-detailed-notes-v2', './after-exam.css?v=20261206-detailed-notes-v2', './final-review.js?v=20261206-detailed-notes-v2',
  './note-data.js?v=20261206-detailed-notes-v2', './notebook.js?v=20261206-detailed-notes-v2',
  './practice.js?v=20261206-detailed-notes-v2', './quiz.js?v=20261206-detailed-notes-v2',
  './text-answer.js?v=20261206-detailed-notes-v2', './app.js?v=20261206-detailed-notes-v2', './idiom-data.js?v=20261206-detailed-notes-v2', './idioms.js?v=20261206-detailed-notes-v2'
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
