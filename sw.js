/* AFTER. — jouer sans réseau. En ligne, la page vient toujours du site ; sans réseau, ou s'il traîne, de la dernière copie complète. */
const COPIE = 'after-copie', ATTENTE = 3500;
const abs = u => new URL(u, self.registration.scope).href;

/* la page et tout ce qu'elle charge : l'ancienne copie n'est remplacée qu'une fois la nouvelle entière */
async function copier(page) {
  const texte = await page.clone().text();
  const liste = [...new Set([...texte.matchAll(/(?:src|href)="((?:js|css|vendor|icons)\/[^"]+|icon\.svg|manifest\.webmanifest)"/g)].map(m => abs(m[1])))];
  if (liste.length < 10) throw new Error('page incomplète');
  const neufs = await Promise.all(liste.map(async u => { const r = await fetch(u, { cache: 'no-cache' }); if (!r.ok) throw new Error(u); return r; }));
  const c = await caches.open(COPIE);
  await Promise.all(liste.map((u, i) => c.put(u, neufs[i])));
  await c.put(abs('./'), page);
  const garder = new Set(liste.concat(abs('./')));
  for (const k of await c.keys()) if (!garder.has(k.url)) await c.delete(k);
}

self.addEventListener('install', e => e.waitUntil(fetch(abs('./'), { cache: 'no-cache' }).then(r => { if (!r.ok) throw new Error('page'); return copier(r); }).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const q = e.request, u = new URL(q.url), base = new URL(self.registration.scope);
  if (q.method !== 'GET' || u.origin !== base.origin || !u.pathname.startsWith(base.pathname)) return;
  if (q.mode === 'navigate') {
    if (u.pathname !== base.pathname && u.pathname !== base.pathname + 'index.html') return;
    /* la copie se met à jour un peu après, pour laisser la page se charger d'abord */
    const net = fetch(q.url, { cache: 'no-cache' }).then(r => r.redirected ? fetch(q) : r).then(r => { if (r.ok && !r.redirected) { const k = r.clone(); e.waitUntil(new Promise(ok => setTimeout(ok, 2500)).then(() => copier(k)).catch(() => { })); } return r; });
    e.waitUntil(net.catch(() => { }));
    e.respondWith(caches.match(abs('./')).then(copie => !copie ? net : Promise.race([net.then(r => r.ok ? r : copie).catch(() => copie), new Promise(ok => setTimeout(() => ok(copie), ATTENTE))])));
    return;
  }
  e.respondWith(caches.match(q, { cacheName: COPIE }).then(r => r || fetch(q)));
});
