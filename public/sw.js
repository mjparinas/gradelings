// Offline support.
// - The kids' app (/play/) and parent area (/parents/) are precached on install,
//   along with the scripts and styles they load, so they open with no internet.
// - Pages are network-first: fresh when online, from the cache when not.
// - Next.js build files have hashed names, so they're served cache-first.
// - Each grade's lessons are a separate file loaded on demand. The app posts the
//   files it has loaded ("cache-urls") so they're kept even if they arrived before
//   this worker took control of the page.
// - /api/ is never cached: progress is saved in IndexedDB and synced by the app.
// - Shared report links (/shared/{token}/) and anything sent with no-store are never cached, so a
//   report stops opening on a device once its link is revoked or expires.
// - A build file is only kept when it really is one: a school web filter or a captive portal can
//   answer a script request with its own HTML page (status 200), and keeping that cache-first
//   would break the app on that device for good. Such copies are dropped when a worker activates, and
//   the page gets a failed download instead of the filter's page, so the app can show "Try again".
// - The Piper voice (/piper/{version}/, /piper-worker.js) lives in its own cache, which only
//   the app's voice download fills (src/lib/piper.ts), and which is kept across updates
//   because it is about 100 MB.
// CACHE_BUILD_ID is stamped at build time on Vercel (scripts/stamp-sw.mjs) so each
// deploy gets a fresh Cache Storage name. Activate then drops the previous deploy's
// shells and chunks, which stops a long-lived tab mixing two builds' module graphs.
const CACHE_BUILD_ID = "dev";
const CACHE = `gradelings-${CACHE_BUILD_ID}`;
const PIPER_CACHE = "gradelings-piper";
// The voice practice model (/whisper/{version}/, /whisper-worker.js), about 65 MB, filled only by the app (src/lib/whisper.ts).
const WHISPER_CACHE = "gradelings-whisper";
// The product used to be called GradeMap. Its voice cache is copied to the new name when a worker activates,
// before the clean-up below deletes every cache it doesn't know (the voice is about 100 MB).
const LEGACY_PIPER_CACHE = "grademap-piper";
const SHELLS = ["/play/", "/parents/", "/"];
const EXTRAS = ["/manifest.webmanifest", "/icon.svg", "/icon-192.png", "/icon-512.png"];

/** A build file response worth keeping: not an error, and not an HTML page standing in for a script or style. */
function isAsset(res) {
  return res.ok && !/text\/html/i.test(res.headers.get("content-type") || "");
}

// A proxy can return a truncated or garbled script with a JavaScript content type. The page reports
// that script here, and it is removed so a reload downloads it again. Markers survive a worker restart.
const brokenScripts = new Set();
const invalidations = new Map();
const assetWrites = new Map();

function assetUrl(req) {
  return new URL(typeof req === "string" ? req : req.url, self.location.href).href;
}

function markerUrl(url) {
  return `${self.location.origin}/__gradelings-broken-script__?url=${encodeURIComponent(url)}`;
}

/** Runs writes and removals for one file in order, so a removal can't be undone by an earlier write. */
function queueAssetWrite(req, fn) {
  const key = assetUrl(req);
  const previous = assetWrites.get(key) || Promise.resolve();
  const next = previous.catch(() => undefined).then(fn);
  assetWrites.set(key, next);
  const done = () => {
    if (assetWrites.get(key) === next) assetWrites.delete(key);
  };
  next.then(done, done);
  return next;
}

async function isBrokenScript(req) {
  const key = assetUrl(req);
  if (brokenScripts.has(key)) return true;
  try {
    return Boolean(await caches.match(markerUrl(key)));
  } catch {
    return false;
  }
}

/** Saves a build file unless the page found that download unreadable. */
function saveAsset(cache, req, res, version, fresh = false) {
  const key = assetUrl(req);
  return queueAssetWrite(req, async () => {
    if ((invalidations.get(key) || 0) !== version) return;
    if (!fresh && (await isBrokenScript(key))) return;
    const c = await cache;
    await c.put(req, res);
    if (fresh) {
      // A later error may have arrived while this write was in progress; its removal is queued after this.
      if ((invalidations.get(key) || 0) === version) {
        for (const name of await caches.keys()) {
          if (!isAppCache(name)) continue;
          await (await caches.open(name)).delete(markerUrl(key));
        }
        if ((invalidations.get(key) || 0) === version) brokenScripts.delete(key);
      }
    }
  });
}

function isAppCache(name) {
  return name.startsWith("gradelings-") && name !== PIPER_CACHE && name !== WHISPER_CACHE;
}

async function forgetScript(url) {
  brokenScripts.add(url);
  invalidations.set(url, (invalidations.get(url) || 0) + 1);
  return queueAssetWrite(url, async () => {
    const current = await caches.open(CACHE);
    await current.put(markerUrl(url), new Response(""));
    for (const name of await caches.keys()) {
      if (!isAppCache(name)) continue;
      await (await caches.open(name)).delete(url);
    }
  });
}

/** Background download for offline use. A file known to be unreadable is fetched past the browser's HTTP cache. */
async function cacheBackgroundAsset(cache, url, lookup = caches) {
  const key = assetUrl(url);
  if (await lookup.match(url)) return;
  const version = invalidations.get(key) || 0;
  const broken = await isBrokenScript(key);
  const r = await (broken ? fetch(url, { cache: "reload" }) : fetch(url));
  if (isAsset(r)) await saveAsset(cache, url, r, version, broken);
}

/** Cache a page and every /_next/static file its HTML references. */
async function precachePage(cache, path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) return;
  const html = await res.clone().text();
  await cache.put(path, res);
  const assets = new Set();
  for (const m of html.matchAll(/(?:src|href)="(\/_next\/static\/[^"]+)"/g)) assets.add(m[1]);
  await Promise.all(
    [...assets].map((url) =>
      cacheBackgroundAsset(cache, url).catch(() => undefined),
    ),
  );
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      for (const path of SHELLS) await precachePage(cache, path).catch(() => undefined);
      await Promise.all(EXTRAS.map((u) => cache.add(u).catch(() => undefined)));
    }),
  );
});

/** Removes HTML pages saved under build-file addresses by an earlier worker. */
async function dropFakeAssets() {
  const cache = await caches.open(CACHE);
  for (const request of await cache.keys()) {
    if (!new URL(request.url).pathname.startsWith("/_next/static/")) continue;
    const res = await cache.match(request);
    if (res && !isAsset(res)) await cache.delete(request);
  }
}

/** Copies the old voice cache into the new one, then drops it. A failure leaves the old cache for the page to copy. */
async function moveLegacyPiper() {
  try {
    if (!(await caches.has(LEGACY_PIPER_CACHE))) return;
    const source = await caches.open(LEGACY_PIPER_CACHE);
    const target = await caches.open(PIPER_CACHE);
    for (const request of await source.keys()) {
      if (await target.match(request)) continue;
      const response = await source.match(request);
      if (response) await target.put(request, response);
    }
    await caches.delete(LEGACY_PIPER_CACHE);
  } catch {
    // Kept: the filter below spares it, and the app's own migration (src/lib/legacyStorage.ts) tries again.
  }
}

self.addEventListener("activate", (event) => {
  event.waitUntil(
    moveLegacyPiper()
      .then(() => caches.keys())
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== PIPER_CACHE && k !== WHISPER_CACHE && k !== LEGACY_PIPER_CACHE).map((k) => caches.delete(k))))
      .then(() => dropFakeAssets().catch(() => undefined))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  const { data } = event;
  if (data?.type === "forget-script" && typeof data.url === "string") {
    let url;
    try {
      url = new URL(data.url);
    } catch {
      return;
    }
    if (url.origin !== self.location.origin || !url.pathname.startsWith("/_next/static/")) return;
    const port = event.ports && event.ports[0];
    event.waitUntil(
      forgetScript(url.href)
        .then(
          () => port && port.postMessage({ ok: true }),
          () => port && port.postMessage({ ok: false }),
        ),
    );
    return;
  }
  if (data?.type !== "cache-urls" || !Array.isArray(data.urls)) return;
  const urls = data.urls.filter((u) => typeof u === "string" && new URL(u).origin === self.location.origin && new URL(u).pathname.startsWith("/_next/static/"));
  event.waitUntil(
    caches.open(CACHE).then((cache) => Promise.all(urls.map((u) => cacheBackgroundAsset(cache, u, cache).catch(() => undefined)))),
  );
});

/**
 * A build file answered with an HTML page (a school web filter) becomes a failed download. Run as a script, the page
 * would fail with "Unexpected token '<'" while the <script> still reports it loaded, and the app would wait for that
 * file forever; a failed download lets it show its "Try again" screen instead (src/lib/blockedScripts.ts).
 */
function notAPage(res) {
  return res.ok && /text\/html/i.test(res.headers.get("content-type") || "") ? Response.error() : res;
}

function store(request, response, keep = (r) => r.ok) {
  if (keep(response) && response.type === "basic" && !/no-store/i.test(response.headers.get("cache-control") || "")) {
    const copy = response.clone();
    caches.open(CACHE).then((cache) => cache.put(request, copy));
  }
  return response;
}

function shellFor(pathname) {
  if (pathname.startsWith("/parents")) return "/parents/";
  if (pathname.startsWith("/play")) return "/play/";
  return "/";
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/shared/")) return;
  // Help videos are played with range requests, which a cache can't answer; the app keeps its own copy in Cache Storage (src/lib/videoCache.ts).
  if (url.pathname.startsWith("/videos/")) return;
  // Client-side navigation data. If it fails offline, Next falls back to a full
  // page load, which the navigation branch below serves from the cache.
  if (request.headers.get("RSC") || url.searchParams.has("_rsc")) return;

  // Versioned voice files never change: cache first, and never copied into the app cache.
  if (url.pathname.startsWith("/piper/")) {
    event.respondWith(caches.open(PIPER_CACHE).then((cache) => cache.match(request).then((hit) => hit || fetch(request))));
    return;
  }
  if (url.pathname.startsWith("/whisper/")) {
    event.respondWith(caches.open(WHISPER_CACHE).then((cache) => cache.match(request).then((hit) => hit || fetch(request))));
    return;
  }
  // The worker scripts aren't versioned: fresh when online, and the cached copy kept up to date.
  if (url.pathname === "/piper-worker.js" || url.pathname === "/whisper-worker.js") {
    const workerCache = url.pathname === "/whisper-worker.js" ? WHISPER_CACHE : PIPER_CACHE;
    event.respondWith(
      caches.open(workerCache).then((cache) =>
        fetch(request)
          .then((res) => {
            if (res.ok) {
              const copy = res.clone();
              cache.match(request).then((had) => had && cache.put(request, copy));
            }
            return res;
          })
          .catch(() => cache.match(request).then((hit) => hit || Response.error())),
      ),
    );
    return;
  }

  if (url.pathname.startsWith("/_next/static/")) {
    event.respondWith(
      caches.match(request).then(async (hit) => {
        if (hit && isAsset(hit)) return hit;
        const key = assetUrl(request);
        const version = invalidations.get(key) || 0;
        const fresh = request.cache === "reload" || (await isBrokenScript(key));
        const res = await (fresh ? fetch(request, { cache: "reload" }) : fetch(request));
        if (isAsset(res) && res.type === "basic" && !/no-store/i.test(res.headers.get("cache-control") || "")) {
          const copy = res.clone();
          const saved = saveAsset(caches.open(CACHE), request, copy, version, fresh);
          // A retry waits until the fresh copy is saved before it reloads the page.
          if (request.cache === "reload") await saved.catch(() => undefined);
          else saved.catch(() => undefined);
        }
        return notAPage(res);
      }),
    );
    return;
  }
  if (/\.(png|svg|ico|webmanifest|woff2?)$/.test(url.pathname)) {
    event.respondWith(
      caches.match(request).then((hit) => (hit && isAsset(hit) ? hit : fetch(request).then((res) => store(request, res, isAsset)).then(notAPage))),
    );
    return;
  }

  const saved = () =>
    caches
      .match(request, { ignoreSearch: request.mode === "navigate" })
      .then((hit) => hit || (request.mode === "navigate" ? caches.match(shellFor(url.pathname)) : undefined));
  // Maintenance mode (src/lib/maintenance.ts): a saved kids' app or parent area keeps working as if offline;
  // every other page shows the maintenance message.
  const app = url.pathname.startsWith("/play") || url.pathname.startsWith("/parents");
  event.respondWith(
    fetch(request)
      .then((res) => (res.status === 503 && res.headers.get("x-maintenance") ? (app ? saved() : Promise.resolve()).then((hit) => hit || res) : store(request, res)))
      .catch(() => saved().then((hit) => hit || Response.error())),
  );
});

// Notifications (src/server/push.ts): a short sentence and a link, sent by the daily job to devices a parent switched on.
// The message may also carry a number for the app icon; the app itself keeps it in step while it is open (AppBadge).
self.addEventListener("push", (event) => {
  let m = {};
  try {
    m = event.data ? event.data.json() : {};
  } catch {
    m = {};
  }
  if (!m.title) return;
  event.waitUntil(
    Promise.all([
      self.registration.showNotification(m.title, { body: m.body || "", tag: m.tag || "gradelings", icon: "/icon-192.png", badge: "/icon-192.png", data: { url: typeof m.url === "string" && m.url.startsWith("/") ? m.url : "/play/" } }),
      typeof m.badge === "number" && self.navigator.setAppBadge ? (m.badge > 0 ? self.navigator.setAppBadge(m.badge) : self.navigator.clearAppBadge()).catch(() => undefined) : undefined,
    ]),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/play/";
  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((all) => {
      const open = all.find((c) => new URL(c.url).pathname === new URL(url, self.location.origin).pathname);
      if (open && "focus" in open) return open.focus();
      return self.clients.openWindow(url);
    }),
  );
});
