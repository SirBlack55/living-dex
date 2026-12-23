// Hace que la app funcione sin conexión. La página se pide siempre a la red primero, para recibir las mejoras.
const APP = 'livingdex-app-1', POKEAPI = 'livingdex-pokeapi-1';
const BASE = ['./', 'manifest.webmanifest', 'icono-192.png', 'icono-512.png'];

self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(APP).then((c) => c.addAll(BASE))); });
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith('livingdex-') && k !== APP && k !== POKEAPI).map((k) => caches.delete(k)))).then(() => self.clients.claim())));

async function guardada(req) {                      // dibujos y textos de PokéAPI: no cambian, primero la copia local
  const c = await caches.open(POKEAPI), hay = await c.match(req.url);
  if (hay) return hay;
  const r = await fetch(req);
  if (r.ok && r.type !== 'opaque') c.put(req.url, r.clone()).catch(() => {});
  return r;
}
async function reciente(req) {
  const c = await caches.open(APP), clave = req.mode === 'navigate' ? './' : req;
  try { const r = await fetch(req); if (r.ok) c.put(clave, r.clone()).catch(() => {}); return r; }
  catch (err) { const hay = await c.match(clave); if (hay) return hay; throw err; }
}
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const u = new URL(e.request.url);
  if (u.href.startsWith('https://raw.githubusercontent.com/PokeAPI/') || u.host === 'pokeapi.co') e.respondWith(guardada(e.request));
  else if (u.href.startsWith(self.registration.scope)) e.respondWith(reciente(e.request));
});
