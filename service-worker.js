// SERVICE WORKER (§33). Offline: responde desde caché y actualiza en segundo plano (stale-while-revalidate).
// Dos cachés, porque la app y las ilustraciones cambian a ritmos distintos:
// - APP_CACHE: código, datos e íconos. Se precarga completa al instalar; si falta un archivo, la versión no se instala.
//   Al publicar cambios en estos archivos, subir CACHE_VERSION para que los clientes descarten la anterior.
// - IMG_CACHE: ilustraciones (.webp). Sobrevive a los cambios de versión. La app manda la lista tras instalar
//   y se guardan de a pocas; si una falla, se reintenta en la próxima visita.

const CACHE_VERSION = "mba-v23";
const APP_CACHE = CACHE_VERSION;
const IMG_CACHE = "mba-ilustraciones";
const IMG_BATCH = 6;
const PRECACHE = [
  "./",
  "./app.js",
  "./assets/icons/apple-touch-icon.png",
  "./assets/icons/icon-192.png",
  "./assets/icons/icon-512.png",
  "./assets/icons/icon-maskable-512.png",
  "./data/collections.js",
  "./data/demo-user-state.js",
  "./data/ingredients.js",
  "./data/recetas-propias.js",
  "./data/recipes.js",
  "./data/synonyms.js",
  "./index.html",
  "./js/backup.js",
  "./js/engine/adjust.js",
  "./js/engine/compare.js",
  "./js/engine/discovery.js",
  "./js/engine/estimates.js",
  "./js/engine/families.js",
  "./js/engine/ideas.js",
  "./js/engine/matching.js",
  "./js/engine/night.js",
  "./js/engine/palate.js",
  "./js/engine/scaling.js",
  "./js/engine/search.js",
  "./js/engine/specs.js",
  "./js/engine/steps.js",
  "./js/engine/stock.js",
  "./js/history.js",
  "./js/lab.js",
  "./js/storage.js",
  "./js/techniques.js",
  "./js/timer.js",
  "./js/units.js",
  "./js/util.js",
  "./manifest.json",
  "./styles.css"
];

const isIllustration = (url) => /\/assets\/cocktails\/[^/]+\.webp$/.test(new URL(url, self.location.href).pathname);

self.addEventListener("install", (event) => {
  // cache: "reload" salta la caché HTTP del navegador: sin eso, una versión nueva podía instalarse con archivos viejos.
  const fresh = PRECACHE.map((url) => new Request(url, { cache: "reload" }));
  event.waitUntil(caches.open(APP_CACHE).then((cache) => cache.addAll(fresh)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const old = (await caches.keys()).filter((k) => k !== APP_CACHE && k !== IMG_CACHE);
    const images = await caches.open(IMG_CACHE);
    for (const key of old) {
      // Hasta mba-v8 las ilustraciones vivían en la caché de la versión: se rescatan antes de borrarla.
      const cache = await caches.open(key);
      for (const req of await cache.keys()) {
        if (isIllustration(req.url) && !(await images.match(req))) await images.put(req, await cache.match(req));
      }
      await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "guardar-ilustraciones") return;
  event.waitUntil(saveIllustrations(event.data.urls ?? []));
});

async function saveIllustrations(urls) {
  const cache = await caches.open(IMG_CACHE);
  const saved = new Set((await cache.keys()).map((req) => req.url));
  const pending = urls.map((u) => new URL(u, self.location.href).href).filter((u) => isIllustration(u) && !saved.has(u));
  for (let i = 0; i < pending.length; i += IMG_BATCH) {
    await Promise.all(pending.slice(i, i + IMG_BATCH).map((u) => cache.add(u).catch(() => null)));
  }
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    caches.open(isIllustration(req.url) ? IMG_CACHE : APP_CACHE).then(async (cache) => {
      const cached = await cache.match(req, { ignoreSearch: req.mode === "navigate" });
      const network = fetch(req)
        .then((res) => {
          if (res.ok) cache.put(req, res.clone());
          return res;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(network);
        return cached;
      }
      const res = await network;
      if (res) return res;
      if (req.mode === "navigate") return cache.match("./index.html");
      return new Response("Sin conexión", { status: 503, statusText: "Offline" });
    })
  );
});
