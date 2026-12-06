const CACHE_NAME = 'review-island-offline-20261206-exam-notes';
const ASSETS = [
  './workshop-bank.js?v=20261206-exam-notes', './lesson-atlas.js?v=20261206-exam-notes', './workshop.js?v=20261206-exam-notes',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261206-exam-notes', './after-exam.css?v=20261206-exam-notes', './final-game.css?v=20261206-exam-notes', './offline.js?v=20261206-exam-notes',
  './data.js?v=20261206-exam-notes', './bank.js?v=20261206-exam-notes',
  './vocab-data.js?v=20261206-exam-notes', './vocab.js?v=20261206-exam-notes',
  './english-data.js?v=20261206-exam-notes', './english.js?v=20261206-exam-notes',
  './math-data.js?v=20261206-exam-notes', './math.js?v=20261206-exam-notes',
  './extra-data.js?v=20261206-exam-notes', './after-papers.js?v=20261206-exam-notes', './after-exam.js?v=20261206-exam-notes', './after-exam.css?v=20261206-exam-notes', './final-review.js?v=20261206-exam-notes',
  './note-data.js?v=20261206-exam-notes', './notebook.js?v=20261206-exam-notes',
  './practice.js?v=20261206-exam-notes', './quiz.js?v=20261206-exam-notes',
  './text-answer.js?v=20261206-exam-notes', './app.js?v=20261206-exam-notes', './idiom-data.js?v=20261206-exam-notes', './idioms.js?v=20261206-exam-notes'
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
