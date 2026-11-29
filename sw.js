const CACHE_NAME = 'review-island-offline-20261129-practiced';
const ASSETS = [
  './workshop-bank.js?v=20261129-practiced', './lesson-atlas.js?v=20261129-practiced', './workshop.js?v=20261129-practiced',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-practiced', './after-exam.css?v=20261129-practiced', './final-game.css?v=20261129-practiced', './offline.js?v=20261129-practiced',
  './data.js?v=20261129-practiced', './bank.js?v=20261129-practiced',
  './vocab-data.js?v=20261129-practiced', './vocab.js?v=20261129-practiced',
  './english-data.js?v=20261129-practiced', './english.js?v=20261129-practiced',
  './math-data.js?v=20261129-practiced', './math.js?v=20261129-practiced',
  './extra-data.js?v=20261129-practiced', './after-papers.js?v=20261129-practiced', './after-exam.js?v=20261129-practiced', './after-exam.css?v=20261129-practiced', './final-review.js?v=20261129-practiced',
  './note-data.js?v=20261129-practiced', './notebook.js?v=20261129-practiced',
  './practice.js?v=20261129-practiced', './quiz.js?v=20261129-practiced',
  './text-answer.js?v=20261129-practiced', './app.js?v=20261129-practiced', './idiom-data.js?v=20261129-practiced', './idioms.js?v=20261129-practiced'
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
