const CACHE_NAME = 'review-island-offline-20261129-unlimited-xp';
const ASSETS = [
  './workshop-bank.js?v=20261129-unlimited-xp', './lesson-atlas.js?v=20261129-unlimited-xp', './workshop.js?v=20261129-unlimited-xp',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261129-unlimited-xp', './after-exam.css?v=20261129-unlimited-xp', './final-game.css?v=20261129-unlimited-xp', './offline.js?v=20261129-unlimited-xp',
  './data.js?v=20261129-unlimited-xp', './bank.js?v=20261129-unlimited-xp',
  './vocab-data.js?v=20261129-unlimited-xp', './vocab.js?v=20261129-unlimited-xp',
  './english-data.js?v=20261129-unlimited-xp', './english.js?v=20261129-unlimited-xp',
  './math-data.js?v=20261129-unlimited-xp', './math.js?v=20261129-unlimited-xp',
  './extra-data.js?v=20261129-unlimited-xp', './after-papers.js?v=20261129-unlimited-xp', './after-exam.js?v=20261129-unlimited-xp', './after-exam.css?v=20261129-unlimited-xp', './final-review.js?v=20261129-unlimited-xp',
  './note-data.js?v=20261129-unlimited-xp', './notebook.js?v=20261129-unlimited-xp',
  './practice.js?v=20261129-unlimited-xp', './quiz.js?v=20261129-unlimited-xp',
  './text-answer.js?v=20261129-unlimited-xp', './app.js?v=20261129-unlimited-xp', './idiom-data.js?v=20261129-unlimited-xp', './idioms.js?v=20261129-unlimited-xp'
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
