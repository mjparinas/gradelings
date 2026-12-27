import { readFileSync } from "node:fs";
import { join } from "node:path";
import { runInNewContext } from "node:vm";
import { describe, expect, it, vi } from "vitest";

// Runs public/sw.js against a small in-memory Cache Storage, to check that an HTML page answering
// a build-file request (a school web filter, a captive portal) is never kept as that file.

const ORIGIN = "https://gradelings.test";
const source = readFileSync(join(process.cwd(), "public/sw.js"), "utf8");

class FakeCache {
  rows = new Map<string, Response>();
  async match(req: Request | string) {
    return this.rows.get(new URL(typeof req === "string" ? req : req.url, ORIGIN).href)?.clone();
  }
  async put(req: Request | string, res: Response) {
    this.rows.set(new URL(typeof req === "string" ? req : req.url, ORIGIN).href, res);
  }
  async add(url: string) {
    await this.put(url, await fakeFetch(url));
  }
  async delete(req: Request | string) {
    return this.rows.delete(new URL(typeof req === "string" ? req : req.url, ORIGIN).href);
  }
  async keys() {
    return [...this.rows.keys()].map((u) => new Request(u));
  }
}

const caches = new Map<string, FakeCache>();
const storage = {
  open: async (name: string) => {
    if (!caches.has(name)) caches.set(name, new FakeCache());
    return caches.get(name)!;
  },
  has: async (name: string) => caches.has(name),
  keys: async () => [...caches.keys()],
  delete: async (name: string) => caches.delete(name),
  match: async (req: Request | string) => {
    for (const c of caches.values()) {
      const hit = await c.match(req);
      if (hit) return hit;
    }
  },
};

let network: (url: string) => Response = () => new Response("", { status: 404 });
const fetches: { url: string; cache?: RequestCache }[] = [];
// Same-origin answers from a real fetch are "basic"; a Response built here would say "default".
const fakeFetch = async (req: Request | string, init?: RequestInit) => {
  const url = new URL(typeof req === "string" ? req : req.url, ORIGIN).href;
  fetches.push({ url, cache: init?.cache });
  return Object.defineProperty(network(url), "type", { value: "basic" });
};

const html = () => new Response("<!DOCTYPE html><p>Blocked by your school</p>", { headers: { "content-type": "text/html; charset=utf-8" } });
const js = (body = "console.log(1)") => new Response(body, { headers: { "content-type": "application/javascript; charset=utf-8" } });

const listeners = new Map<string, (e: unknown) => void>();
runInNewContext(source, {
  self: { location: new URL(ORIGIN), addEventListener: (t: string, fn: (e: unknown) => void) => listeners.set(t, fn), skipWaiting: () => undefined, clients: { claim: async () => undefined } },
  caches: storage,
  fetch: fakeFetch,
  URL,
  Response,
  Promise,
});

/** Dispatches a fetch for `path` and returns the worker's answer. */
async function get(path: string) {
  let answer: Promise<Response> | undefined;
  listeners.get("fetch")!({ request: new Request(new URL(path, ORIGIN)), respondWith: (p: Promise<Response>) => (answer = p) });
  const res = await answer!;
  await new Promise((r) => setTimeout(r, 0));
  return res;
}

/** Must match `CACHE` in public/sw.js (`gradelings-${CACHE_BUILD_ID}`). */
const app = () => storage.open("gradelings-dev");

describe("service worker build files", () => {
  it("keeps a real script, cache-first", async () => {
    network = () => js("real");
    expect(await (await get("/_next/static/immutable/chunks/a.js")).text()).toBe("real");
    network = () => js("newer");
    expect(await (await get("/_next/static/immutable/chunks/a.js")).text()).toBe("real");
  });

  it("never keeps an HTML page that answered a script request, and answers it as a failed download", async () => {
    network = html;
    const res = await get("/_next/static/immutable/chunks/b.js");
    // A failed download fires the <script>'s error, so the app can offer "Try again" instead of waiting forever.
    expect(res.type).toBe("error");
    expect(await (await app()).match(`${ORIGIN}/_next/static/immutable/chunks/b.js`)).toBeUndefined();
    // Off the filtered network, the real file arrives and is kept.
    network = () => js("real b");
    expect(await (await get("/_next/static/immutable/chunks/b.js")).text()).toBe("real b");
    expect(await (await (await app()).match(`${ORIGIN}/_next/static/immutable/chunks/b.js`))!.text()).toBe("real b");
  });

  it("skips and replaces an HTML copy an older worker saved", async () => {
    await (await app()).put(`${ORIGIN}/_next/static/immutable/chunks/c.js`, html());
    network = () => js("real c");
    expect(await (await get("/_next/static/immutable/chunks/c.js")).text()).toBe("real c");
  });

  it("moves the voice cache from before the rename to the new name when it activates", async () => {
    caches.clear();
    const old = await storage.open("grademap-piper");
    await old.put("/piper/1/voice.onnx", js("VOICE"));
    await storage.open("grademap-v3");
    let done: Promise<unknown> = Promise.resolve();
    listeners.get("activate")!({ waitUntil: (p: Promise<unknown>) => (done = p) });
    await done;
    expect(await (await (await storage.open("gradelings-piper")).match("/piper/1/voice.onnx"))?.text()).toBe("VOICE");
    expect([...caches.keys()].filter((k) => k.startsWith("grademap"))).toEqual([]);
  });

  it("drops HTML copies of build files when it activates, and keeps the rest", async () => {
    const cache = await app();
    await cache.put(`${ORIGIN}/_next/static/immutable/chunks/d.js`, html());
    await cache.put(`${ORIGIN}/_next/static/immutable/chunks/e.js`, js());
    await cache.put(`${ORIGIN}/play/`, html());
    let done: Promise<unknown> | undefined;
    listeners.get("activate")!({ waitUntil: (p: Promise<unknown>) => (done = p) });
    await done;
    expect(await cache.match(`${ORIGIN}/_next/static/immutable/chunks/d.js`)).toBeUndefined();
    expect(await cache.match(`${ORIGIN}/_next/static/immutable/chunks/e.js`)).toBeDefined();
    expect(await cache.match(`${ORIGIN}/play/`)).toBeDefined();
  });

  it("only keeps real build files the app asks it to keep", async () => {
    network = (url) => (url.endsWith("f.js") ? html() : js());
    let done: Promise<unknown> | undefined;
    listeners.get("message")!({
      data: { type: "cache-urls", urls: [`${ORIGIN}/_next/static/immutable/chunks/f.js`, `${ORIGIN}/_next/static/immutable/chunks/g.js`] },
      waitUntil: (p: Promise<unknown>) => (done = p),
    });
    await done;
    const cache = await app();
    expect(await cache.match(`${ORIGIN}/_next/static/immutable/chunks/f.js`)).toBeUndefined();
    expect(await cache.match(`${ORIGIN}/_next/static/immutable/chunks/g.js`)).toBeDefined();
  });
});

describe("service worker recovery from unreadable scripts", () => {
  async function forget(url: string) {
    let done: Promise<unknown> | undefined;
    const replies: unknown[] = [];
    listeners.get("message")!({
      data: { type: "forget-script", url },
      ports: [{ postMessage: (m: unknown) => replies.push(m) }],
      waitUntil: (p: Promise<unknown>) => (done = p),
    });
    await done;
    return replies;
  }

  it("removes an unreadable script and downloads the next copy past the browser cache", async () => {
    const url = `${ORIGIN}/_next/static/immutable/chunks/truncated.js`;
    const other = `${ORIGIN}/_next/static/immutable/chunks/good.js`;
    const cache = await app();
    await cache.put(other, js("good"));
    network = () => js("TURBOPACK.push([");
    expect(await (await get(url)).text()).toBe("TURBOPACK.push([");
    await vi.waitFor(async () => expect(await cache.match(url)).toBeDefined());

    expect(await forget(url)).toEqual([{ ok: true }]);
    expect(await cache.match(url)).toBeUndefined();
    expect(await (await cache.match(other))!.text()).toBe("good");

    network = () => js("TURBOPACK.push([]);");
    fetches.length = 0;
    expect(await (await get(url)).text()).toBe("TURBOPACK.push([]);");
    expect(fetches).toEqual([{ url, cache: "reload" }]);
    await vi.waitFor(async () => expect(await (await cache.match(url))?.text()).toBe("TURBOPACK.push([]);"));

    fetches.length = 0;
    expect(await (await get(url)).text()).toBe("TURBOPACK.push([]);");
    expect(fetches).toEqual([]);
  });

  it("removes a download whose cache write was still in progress when the page reported it", async () => {
    const url = `${ORIGIN}/_next/static/immutable/chunks/racing.js`;
    const cache = await app();
    let release!: () => void;
    const gate = new Promise<void>((r) => (release = r));
    const original = cache.put.bind(cache);
    const put = vi.spyOn(cache, "put").mockImplementation(async (req, res) => {
      if (new URL(typeof req === "string" ? req : req.url, ORIGIN).href === url) await gate;
      return original(req, res);
    });
    try {
      network = () => js("/broken");
      await get(url);
      const forgotten = forget(url);
      release();
      expect(await forgotten).toEqual([{ ok: true }]);
      expect(await cache.match(url)).toBeUndefined();
    } finally {
      release();
      put.mockRestore();
    }
  });

  it("uses the saved marker for background caching and ignores other sites", async () => {
    const url = `${ORIGIN}/_next/static/immutable/chunks/background.js`;
    const cache = await app();
    await cache.put(`${ORIGIN}/__gradelings-broken-script__?url=${encodeURIComponent(url)}`, new Response(""));
    network = () => js("fresh");
    fetches.length = 0;
    let done: Promise<unknown> | undefined;
    listeners.get("message")!({ data: { type: "cache-urls", urls: [url] }, waitUntil: (p: Promise<unknown>) => (done = p) });
    await done;
    expect(fetches).toEqual([{ url, cache: "reload" }]);
    expect(await (await cache.match(url))!.text()).toBe("fresh");

    expect(await forget("https://elsewhere.example/_next/static/x.js")).toEqual([]);
    expect(await forget(`${ORIGIN}/play/`)).toEqual([]);
  });
});
