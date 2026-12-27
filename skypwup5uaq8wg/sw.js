// Legt das ganze Spiel auf dem Geraet ab. Neue Fassung: neuer Name, alte Dateien werden geloescht. Spielstaende bleiben.
const A='dornenmond-'+(self.registration.scope.replace(/[^a-z0-9]+/gi,'_'))+'-',V=A+'079c52c96bc3',F=["./", "index.html", "stimmen.js", "manifest.webmanifest", "symbol-180.png", "symbol-192.png", "symbol-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(A)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
