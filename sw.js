/* Copia sin conexión de «crea-siurot».
   Todas las webs de manuelvs8.github.io comparten el mismo almacén: aquí SOLO se borran las copias antiguas de esta app (las que empiezan por PROPIAS). */
const PROPIAS = 'crea-siurot@', CACHE = PROPIAS + '27a2310cd8';
const BASICOS = ["./index.html", "./manifest.json", "./iconos/apple-touch-icon.png", "./iconos/favicon-32.png", "./iconos/favicon-64.png", "./iconos/icon-192.png", "./iconos/icon-512.png", "./iconos/icon-maskable-512.png", "./voces/ar-0148b25f88.mp3", "./voces/ar-08f7fa38b2.mp3", "./voces/ar-19eece86ab.mp3", "./voces/ar-2493d3cedb.mp3", "./voces/ar-2b9b3475f1.mp3", "./voces/ar-2c446e47f7.mp3", "./voces/ar-332023928a.mp3", "./voces/ar-39879e8d6d.mp3", "./voces/ar-4c838dfc52.mp3", "./voces/ar-7ffbf7e72e.mp3", "./voces/ar-9bf37d6c70.mp3", "./voces/ar-a2273ee6a4.mp3", "./voces/ar-a4d20e51c9.mp3", "./voces/ar-a543ee1904.mp3", "./voces/ar-b7a12f4376.mp3", "./voces/ar-be45eacde7.mp3", "./voces/ar-beb4436d11.mp3", "./voces/ar-c3de6f51d4.mp3", "./voces/ar-db56512a8d.mp3", "./voces/ar-dc7774b4c3.mp3", "./voces/ar-eb9cae4407.mp3", "./voces/ar-f1c80bd5a8.mp3", "./voces/ar-fd65ec2f49.mp3", "./voces/en-0c868243a0.mp3", "./voces/en-19b6041f70.mp3", "./voces/en-1cd0e25046.mp3", "./voces/en-1eba140fdd.mp3", "./voces/en-2502483d83.mp3", "./voces/en-33cd4a828d.mp3", "./voces/en-34d8b60fe2.mp3", "./voces/en-34dbd5c4c8.mp3", "./voces/en-3689ae3ac3.mp3", "./voces/en-368e8081b7.mp3", "./voces/en-411a250d86.mp3", "./voces/en-659eba1219.mp3", "./voces/en-76cdb95072.mp3", "./voces/en-8674f7e781.mp3", "./voces/en-8a68d90802.mp3", "./voces/en-98e5b5632b.mp3", "./voces/en-990168552e.mp3", "./voces/en-b2d0d5ac0d.mp3", "./voces/en-b4e3efeba1.mp3", "./voces/en-b7152342a2.mp3", "./voces/en-c90361a306.mp3", "./voces/en-d97d1ee339.mp3", "./voces/en-f39aa29a61.mp3", "./voces/es-00a03e62b7.mp3", "./voces/es-0876aa80d3.mp3", "./voces/es-0e5a4b1f27.mp3", "./voces/es-151da161a0.mp3", "./voces/es-16a0e62960.mp3", "./voces/es-2e5178dc7a.mp3", "./voces/es-4536605bcf.mp3", "./voces/es-46e85a3f6a.mp3", "./voces/es-5148339f75.mp3", "./voces/es-6308d99b03.mp3", "./voces/es-681155285f.mp3", "./voces/es-78c6e9b45d.mp3", "./voces/es-8aa8852ff0.mp3", "./voces/es-8b8f9a4ec2.mp3", "./voces/es-ad859dc166.mp3", "./voces/es-ae6ec887e3.mp3", "./voces/es-b4cd5d31a7.mp3", "./voces/es-c1f387e239.mp3", "./voces/es-c36c03f1ad.mp3", "./voces/es-cc8b737009.mp3", "./voces/es-d294c54679.mp3", "./voces/es-d99589e4b6.mp3", "./voces/es-fc95127b4f.mp3"];
const EXTERNOS = ['https://www.gstatic.com/firebasejs/', 'https://fonts.googleapis.com/', 'https://fonts.gstatic.com/'];
const guarda = (req, r) => { if (r.status === 200 || r.type === 'opaque') { const copia = r.clone(); caches.open(CACHE).then(c => c.put(req, copia)).catch(() => {}); } return r; };
const copia = async (req, o) => (await caches.open(CACHE)).match(req, o);

self.addEventListener('install', e => {      // uno a uno: si falta un archivo, la app se instala igual
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(BASICOS.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith(PROPIAS) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url), propio = url.origin === self.location.origin;
  if (req.method !== 'GET') return;
  if (req.mode === 'navigate' || (propio && url.pathname.endsWith('.html'))) {      // páginas: primero internet, así se actualiza sola
    e.respondWith(fetch(req).then(r => guarda(req, r)).catch(async () => (await copia(req, { ignoreSearch: true })) || (await copia('./index.html')) || Response.error()));
  } else if ((propio && req.cache !== 'no-store') || EXTERNOS.some(p => req.url.startsWith(p))) {      // lo demás: la copia al momento y se renueva por detrás. La base de datos nunca pasa por aquí
    e.respondWith(copia(req).then(c => { const red = fetch(req).then(r => guarda(req, r)); if (c) { red.catch(() => {}); return c; } return red; }));
  }
});
