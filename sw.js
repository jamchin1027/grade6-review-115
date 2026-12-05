const CACHE_NAME = 'review-island-offline-20261205-chinese-exam';
const ASSETS = [
  './workshop-bank.js?v=20261205-chinese-exam', './lesson-atlas.js?v=20261205-chinese-exam', './workshop.js?v=20261205-chinese-exam',
  './', './index.html', './manifest.json', './icon.svg',
  './style.css?v=20261205-chinese-exam', './after-exam.css?v=20261205-chinese-exam', './final-game.css?v=20261205-chinese-exam', './offline.js?v=20261205-chinese-exam',
  './data.js?v=20261205-chinese-exam', './bank.js?v=20261205-chinese-exam',
  './vocab-data.js?v=20261205-chinese-exam', './vocab.js?v=20261205-chinese-exam',
  './english-data.js?v=20261205-chinese-exam', './english.js?v=20261205-chinese-exam',
  './math-data.js?v=20261205-chinese-exam', './math.js?v=20261205-chinese-exam',
  './extra-data.js?v=20261205-chinese-exam', './after-papers.js?v=20261205-chinese-exam', './after-exam.js?v=20261205-chinese-exam', './after-exam.css?v=20261205-chinese-exam', './final-review.js?v=20261205-chinese-exam',
  './note-data.js?v=20261205-chinese-exam', './notebook.js?v=20261205-chinese-exam',
  './practice.js?v=20261205-chinese-exam', './quiz.js?v=20261205-chinese-exam',
  './text-answer.js?v=20261205-chinese-exam', './app.js?v=20261205-chinese-exam', './idiom-data.js?v=20261205-chinese-exam', './idioms.js?v=20261205-chinese-exam'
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
