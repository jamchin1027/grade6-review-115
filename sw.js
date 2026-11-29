const CACHE_NAME = 'review-island-offline-20261129-social-history';
const ASSETS = [
  './workshop-bank.js?v=20261129-social-history', './lesson-atlas.js?v=20261129-social-history', './workshop.js?v=20261129-social-history',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-social-history', './after-exam.css?v=20261129-social-history', './final-game.css?v=20261129-social-history', './offline.js?v=20261129-social-history',
  './data.js?v=20261129-social-history', './bank.js?v=20261129-social-history',
  './vocab-data.js?v=20261129-social-history', './vocab.js?v=20261129-social-history',
  './english-data.js?v=20261129-social-history', './english.js?v=20261129-social-history',
  './math-data.js?v=20261129-social-history', './math.js?v=20261129-social-history',
  './extra-data.js?v=20261129-social-history', './after-papers.js?v=20261129-social-history', './after-exam.js?v=20261129-social-history', './after-exam.css?v=20261129-social-history', './final-review.js?v=20261129-social-history',
  './note-data.js?v=20261129-social-history', './notebook.js?v=20261129-social-history',
  './practice.js?v=20261129-social-history', './quiz.js?v=20261129-social-history',
  './text-answer.js?v=20261129-social-history', './app.js?v=20261129-social-history', './idiom-data.js?v=20261129-social-history', './idioms.js?v=20261129-social-history'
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
