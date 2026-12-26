/* offline cache */
const V="medvoice-1798275066851",FILES=["./","index.html","styles.css","core.js","app.js","manifest.json","icon.svg","langs/ar.js","langs/bn.js","langs/de.js","langs/en.js","langs/es.js","langs/fa.js","langs/fr.js","langs/hi.js","langs/id.js","langs/it.js","langs/ja.js","langs/ko.js","langs/mr.js","langs/ms.js","langs/pt.js","langs/ru.js","langs/sw.js","langs/ta.js","langs/te.js","langs/th.js","langs/tl.js","langs/tr.js","langs/ur.js","langs/vi.js","langs/yue.js","langs/zh-CN.js","langs/zh-SG.js"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
