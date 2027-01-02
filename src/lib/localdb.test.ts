import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { AppEvent } from "./model";

// A small in-memory IndexedDB: enough of the API for localdb.ts (object stores with a key path or
// explicit keys, indexes, getAll with a limit, cursors over a key range, and transactions that
// complete once every request, including ones made in success callbacks, has finished).

type Row = Record<string, unknown>;
interface StoreData {
  keyPath?: string;
  rows: Map<unknown, unknown>;
  indexes: Map<string, string>;
}

class FakeRequest<T = unknown> {
  result: T | undefined;
  error: unknown = null;
  onsuccess: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onupgradeneeded: (() => void) | null = null;
  onblocked: (() => void) | null = null;
}

class FakeTransaction {
  oncomplete: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onabort: (() => void) | null = null;
  error: unknown = null;
  private pending = 0;
  constructor(
    private db: FakeDb,
    readonly mode: string,
  ) {
    // An empty transaction still completes.
    setTimeout(() => this.settle(), 0);
  }
  objectStore(name: string) {
    const data = this.db.stores.get(name);
    if (!data) throw new Error(`NotFoundError: ${name}`);
    return new FakeObjectStore(this, data);
  }
  request<T>(work: () => T, after?: (r: FakeRequest<T>) => void): FakeRequest<T> {
    const req = new FakeRequest<T>();
    this.pending++;
    setTimeout(() => {
      req.result = work();
      req.onsuccess?.();
      after?.(req);
      this.pending--;
      this.settle();
    }, 0);
    return req;
  }
  write() {
    if (this.mode !== "readwrite") throw new Error("ReadOnlyError");
  }
  private done = false;
  private settle() {
    if (this.pending || this.done) return;
    queueMicrotask(() => {
      if (this.pending || this.done) return;
      this.done = true;
      this.oncomplete?.();
    });
  }
}

class FakeObjectStore {
  constructor(
    private t: FakeTransaction,
    private data: StoreData,
  ) {}
  get(key: unknown) {
    return this.t.request(() => structuredClone(this.data.rows.get(key)));
  }
  put(value: unknown, key?: unknown) {
    this.t.write();
    const k = this.data.keyPath ? (value as Row)[this.data.keyPath] : key;
    return this.t.request(() => void this.data.rows.set(k, structuredClone(value)));
  }
  getAll() {
    return this.t.request(() => [...this.data.rows.values()].map((v) => structuredClone(v)));
  }
  getAllKeys() {
    return this.t.request(() => [...this.data.rows.keys()]);
  }
  clear() {
    this.t.write();
    return this.t.request(() => void this.data.rows.clear());
  }
  index(name: string) {
    const field = this.data.indexes.get(name)!;
    const matching = (q: unknown) => [...this.data.rows.entries()].filter(([, v]) => (v as Row)[field] === q);
    return {
      getAll: (q: unknown, limit = Infinity) => this.t.request(() => matching(q).slice(0, limit).map(([, v]) => structuredClone(v))),
      openCursor: (range: { only: unknown }) => {
        const keys = matching(range.only).map(([k]) => k);
        // Every step fires the same request again with the next row (or null at the end), like IndexedDB.
        const req = new FakeRequest<unknown>();
        let i = 0;
        const step = () =>
          this.t.request(
            () =>
              i < keys.length
                ? {
                    value: structuredClone(this.data.rows.get(keys[i])),
                    update: (v: unknown) => {
                      this.t.write();
                      this.data.rows.set(keys[i], structuredClone(v));
                    },
                    delete: () => {
                      this.t.write();
                      this.data.rows.delete(keys[i]);
                    },
                    continue: () => {
                      i++;
                      step();
                    },
                  }
                : null,
            (r) => {
              req.result = r.result;
              req.onsuccess?.();
            },
          );
        step();
        return req;
      },
    };
  }
}

class FakeDb {
  stores = new Map<string, StoreData>();
  objectStoreNames = { contains: (n: string) => this.stores.has(n) };
  createObjectStore(name: string, opts?: { keyPath?: string }) {
    const data: StoreData = { keyPath: opts?.keyPath, rows: new Map(), indexes: new Map() };
    this.stores.set(name, data);
    return { createIndex: (index: string, field: string) => void data.indexes.set(index, field) };
  }
  transaction(_store: string | string[], mode: string) {
    return new FakeTransaction(this, mode);
  }
  close() {}
}

function fakeIndexedDB() {
  const dbs = new Map<string, { db: FakeDb; version: number }>();
  const opened: string[] = [];
  return {
    dbs,
    opened,
    async databases() {
      return [...dbs.keys()].map((name) => ({ name }));
    },
    deleted: [] as string[],
    deleteDatabase(name: string) {
      this.deleted.push(name);
      dbs.delete(name);
    },
    open(name: string, version = dbs.get(name)?.version ?? 1) {
      opened.push(name);
      const req = new FakeRequest<FakeDb>();
      setTimeout(() => {
        let entry = dbs.get(name);
        const upgrade = !entry || entry.version < version;
        entry ??= { db: new FakeDb(), version };
        dbs.set(name, entry);
        req.result = entry.db;
        if (upgrade) req.onupgradeneeded?.();
        entry.version = version;
        req.onsuccess?.();
      }, 0);
      return req;
    },
  };
}

const ev = (id: string, profileId = "kid1"): AppEvent => ({ id, profileId, t: 1, type: "secret", code: id });

async function load() {
  vi.resetModules();
  return import("./localdb");
}

describe("localdb on IndexedDB", () => {
  let idb: ReturnType<typeof fakeIndexedDB>;
  beforeEach(() => {
    idb = fakeIndexedDB();
    vi.stubGlobal("indexedDB", idb);
    vi.stubGlobal("IDBKeyRange", { only: (v: unknown) => ({ only: v }) });
  });
  afterEach(() => vi.unstubAllGlobals());

  it("creates the stores once and keeps values across reloads", async () => {
    let db = await load();
    expect(await db.getKV("profiles")).toBeUndefined();
    await db.setKV("profiles", [{ id: "a" }]);
    await db.setKV("activeId", "a");
    db = await load();
    expect(await db.getKV("profiles")).toEqual([{ id: "a" }]);
    expect(await db.getKV("activeId")).toBe("a");
    const stores = idb.dbs.get("gradelings")!.db.stores;
    expect([...stores.keys()]).toEqual(["kv", "events"]);
    expect([...stores.get("events")!.indexes.keys()]).toEqual(["profileId", "synced"]);
  });

  describe("copying the database from before the rename", () => {
    // What the app saved when it was still called GradeMap.
    const seedLegacy = (events: AppEvent[] = [ev("a"), ev("b")]) => {
      const old = new FakeDb();
      old.createObjectStore("kv");
      const store = old.createObjectStore("events", { keyPath: "id" });
      store.createIndex("synced", "synced");
      old.stores.get("kv")!.rows.set("profiles", [{ id: "kid1" }]);
      old.stores.get("kv")!.rows.set("activeId", "kid1");
      events.forEach((e, i) => old.stores.get("events")!.rows.set(e.id, { event: e, id: e.id, profileId: e.profileId, synced: i === 0 ? 1 : 0 }));
      idb.dbs.set("grademap", { db: old, version: 1 });
    };

    it("brings the profiles, settings and every event across, keeping what was waiting to upload", async () => {
      seedLegacy();
      const db = await load();
      expect(await db.getKV("profiles")).toEqual([{ id: "kid1" }]);
      expect(await db.getKV("activeId")).toBe("kid1");
      expect((await db.allEvents()).map((e) => e.id).sort()).toEqual(["a", "b"]);
      expect((await db.unsyncedEvents()).map((e) => e.id)).toEqual(["b"]);
    });

    it("deletes the old database once it is copied, and does not copy again", async () => {
      seedLegacy();
      let db = await load();
      await db.getKV("profiles");
      expect(idb.deleted).toEqual(["grademap"]);
      expect(idb.dbs.has("grademap")).toBe(false);
      // A later visit finds nothing to do, even if the old name reappears (a blocked delete, say).
      await db.setKV("activeId", "kid2");
      seedLegacy();
      db = await load();
      expect(await db.getKV("activeId")).toBe("kid2");
    });

    it("does not overwrite what the new database already has", async () => {
      seedLegacy();
      const fresh = new FakeDb();
      fresh.createObjectStore("kv");
      fresh.createObjectStore("events", { keyPath: "id" }).createIndex("synced", "synced");
      fresh.stores.get("kv")!.rows.set("activeId", "kid9");
      fresh.stores.get("events")!.rows.set("a", { event: ev("a"), id: "a", profileId: "kid1", synced: 0 });
      idb.dbs.set("gradelings", { db: fresh, version: 1 });
      const db = await load();
      expect(await db.getKV("activeId")).toBe("kid9");
      expect(await db.getKV("profiles")).toEqual([{ id: "kid1" }]);
      expect((await db.unsyncedEvents()).map((e) => e.id).sort()).toEqual(["a", "b"]);
    });

    it("never creates the old database when there is none", async () => {
      const db = await load();
      await db.getKV("x");
      expect(idb.opened).toEqual(["gradelings"]);
      expect(idb.deleted).toEqual([]);
    });

    it("carries on after a few seconds when the old database never opens, and stops trying after three visits", async () => {
      vi.useFakeTimers();
      const store = new Map<string, string>();
      vi.stubGlobal("localStorage", { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
      try {
        seedLegacy();
        const realOpen = idb.open.bind(idb);
        idb.open = ((name: string, version?: number) => {
          if (name === "grademap") return new FakeRequest(); // never answers, like Safari's stuck open
          return realOpen(name, version as number);
        }) as typeof idb.open;
        for (let visit = 1; visit <= 3; visit++) {
          const db = await load();
          const ready = db.getKV("x");
          await vi.advanceTimersByTimeAsync(3100);
          expect(await ready).toBeUndefined();
          expect(store.get("gradelings.legacyDbTimeouts")).toBe(String(visit));
        }
        const db = await load();
        const ready = db.getKV("x");
        await vi.advanceTimersByTimeAsync(10);
        expect(await ready).toBeUndefined();
        expect(store.get("gradelings.legacyDbTimeouts")).toBe("3");
        expect(idb.dbs.has("grademap")).toBe(true);
      } finally {
        vi.useRealTimers();
      }
    });

    it("keeps the old database when the copy fails, to try again next visit", async () => {
      seedLegacy();
      idb.dbs.get("grademap")!.db.transaction = () => {
        throw new Error("boom");
      };
      const db = await load();
      expect(await db.getKV("profiles")).toBeUndefined();
      expect(idb.deleted).toEqual([]);
      expect(idb.dbs.has("grademap")).toBe(true);
    });
  });

  it("opens the database once per page load", async () => {
    const db = await load();
    await Promise.all([db.getKV("a"), db.getKV("b"), db.allEvents()]);
    expect(idb.opened).toEqual(["gradelings"]);
  });

  it("opens the database again when the browser closed the connection", async () => {
    const db = await load();
    await db.setKV("a", 1);
    const fake = idb.dbs.get("gradelings")!.db;
    const real = fake.transaction.bind(fake);
    let calls = 0;
    fake.transaction = (store: string, mode: string) => {
      if (!calls++) throw Object.assign(new Error("The database connection is closing."), { name: "InvalidStateError" });
      return real(store, mode);
    };
    expect(await db.getKV("a")).toBe(1);
    expect(idb.opened).toEqual(["gradelings", "gradelings"]);
  });

  it("gives up after one fresh try if the connection still can't be used", async () => {
    const db = await load();
    await db.setKV("a", 1);
    const fake = idb.dbs.get("gradelings")!.db;
    fake.transaction = () => {
      throw Object.assign(new Error("The database connection is closing."), { name: "InvalidStateError" });
    };
    await expect(db.getKV("a")).rejects.toThrow("closing");
    expect(idb.opened).toEqual(["gradelings", "gradelings"]);
  });

  it("reports a full device instead of failing, and still throws other errors", async () => {
    const db = await load();
    // Imported after load(), which resets modules, so it is the copy localdb reports to.
    const storage = await import("./storageFull");
    await db.setKV("a", 1);
    const fake = idb.dbs.get("gradelings")!.db;
    fake.transaction = () => {
      throw Object.assign(new Error("Encountered disk full while committing transaction."), { name: "QuotaExceededError" });
    };
    await expect(db.setKV("a", 2)).resolves.toBeUndefined();
    await expect(db.putEvents([ev("x")])).resolves.toBeUndefined();
    expect(storage.storageIsFull()).toBe(true);
    fake.transaction = () => {
      throw new Error("boom");
    };
    await expect(db.setKV("a", 3)).rejects.toThrow("boom");
    storage.resetStorageFull();
  });

  it("queues new events for upload and hands them out in batches", async () => {
    const db = await load();
    await db.putEvents([ev("a"), ev("b"), ev("c")]);
    expect((await db.unsyncedEvents(2)).map((e) => e.id)).toEqual(["a", "b"]);
    await db.markSynced(["a", "c", "missing"]);
    expect((await db.unsyncedEvents()).map((e) => e.id)).toEqual(["b"]);
    expect((await db.allEvents()).map((e) => e.id).sort()).toEqual(["a", "b", "c"]);
    // An unknown id is skipped, not invented.
    expect(idb.dbs.get("gradelings")!.db.stores.get("events")!.rows.has("missing")).toBe(false);
  });

  it("queues every event for upload again when asked", async () => {
    const db = await load();
    await db.putEvents([ev("a"), ev("b"), ev("c")]);
    await db.markSynced(["a", "b"]);
    await db.markAllUnsynced();
    expect((await db.unsyncedEvents()).map((e) => e.id)).toEqual(["a", "b", "c"]);
    expect((await db.allEvents()).map((e) => e.id).sort()).toEqual(["a", "b", "c"]);
  });

  it("never downgrades an event the server already has", async () => {
    const db = await load();
    await db.putEvents([ev("a")], 1);
    await db.putEvents([ev("a"), ev("b")]);
    expect((await db.unsyncedEvents()).map((e) => e.id)).toEqual(["b"]);
    // Events from the server are stored as synced, even if they were waiting before.
    await db.putEvents([ev("b")], 1);
    expect(await db.unsyncedEvents()).toEqual([]);
  });

  it("ignores an empty batch without opening a transaction", async () => {
    const db = await load();
    await db.putEvents([]);
    expect(idb.opened).toEqual([]);
  });

  it("forgets one child's history and leaves the others", async () => {
    const db = await load();
    await db.putEvents([ev("a1", "a"), ev("b1", "b"), ev("a2", "a")]);
    await db.deleteProfileEvents("a");
    expect((await db.allEvents()).map((e) => e.id)).toEqual(["b1"]);
  });

  it("wipes everything for the next family", async () => {
    const db = await load();
    await db.setKV("pin", { hash: "h" });
    await db.putEvents([ev("a")]);
    await db.clearAll();
    expect(await db.getKV("pin")).toBeUndefined();
    expect(await db.allEvents()).toEqual([]);
  });

  it("works from memory when the database can't be opened", async () => {
    vi.stubGlobal("indexedDB", {
      open() {
        const req = new FakeRequest();
        setTimeout(() => req.onerror?.(), 0);
        return req;
      },
    });
    const db = await load();
    await db.setKV("k", 1);
    expect(await db.getKV("k")).toBe(1);
  });

  it("works from memory when Safari never answers the open request", async () => {
    vi.useFakeTimers();
    try {
      vi.stubGlobal("indexedDB", { open: () => new FakeRequest() });
      const db = await load();
      const read = db.getKV("k");
      await vi.advanceTimersByTimeAsync(db.OPEN_TIMEOUT_MS + 1);
      expect(await read).toBeUndefined();
      await db.setKV("k", 2);
      expect(await db.getKV("k")).toBe(2);
    } finally {
      vi.useRealTimers();
    }
  });

  it("reconnects when the database opens after the timeout and flushes memory", async () => {
    vi.useFakeTimers();
    try {
      const inner = fakeIndexedDB();
      let finishLateOpen: (() => void) | undefined;
      vi.stubGlobal("indexedDB", {
        ...inner,
        databases: inner.databases.bind(inner),
        deleteDatabase: inner.deleteDatabase.bind(inner),
        open(name: string, version?: number) {
          if (name !== "gradelings") return inner.open(name, version);
          const late = new FakeRequest<FakeDb>();
          finishLateOpen = () => {
            const ver = version ?? inner.dbs.get(name)?.version ?? 1;
            let entry = inner.dbs.get(name);
            const upgrade = !entry || entry.version < ver;
            entry ??= { db: new FakeDb(), version: ver };
            inner.dbs.set(name, entry);
            late.result = entry.db;
            if (upgrade) late.onupgradeneeded?.();
            late.onsuccess?.();
          };
          return late;
        },
      });
      const mod = await load();
      const saved = mod.setKV("mem", 1);
      await vi.advanceTimersByTimeAsync(mod.OPEN_TIMEOUT_MS + 1);
      await saved;
      await mod.putEvents([ev("late")]);
      expect(await mod.getKV("mem")).toBe(1);
      finishLateOpen!();
      for (let i = 0; i < 60; i++) await vi.advanceTimersByTimeAsync(1);
      expect(inner.dbs.get("gradelings")!.db.stores.get("kv")!.rows.get("mem")).toBe(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("never replaces what was saved when the database opens late", async () => {
    vi.useFakeTimers();
    try {
      const inner = fakeIndexedDB();
      // A device with a family on it already.
      const db = new FakeDb();
      db.createObjectStore("kv");
      const events = db.createObjectStore("events", { keyPath: "id" });
      events.createIndex("profileId", "profileId");
      events.createIndex("synced", "synced");
      const kv = db.stores.get("kv")!.rows;
      const family = { plan: "premium", account: { email: "pat@example.com" }, updatedAt: 5 };
      kv.set("family", family);
      kv.set("deviceId", "real-device");
      kv.set("pin", { hash: "real" });
      kv.set("profiles", [{ id: "maya", updatedAt: 5 }]);
      kv.set("settings", { maya: { updatedAt: 5 } });
      kv.set("sync", { cursor: 70, dirtyProfiles: ["maya"] });
      inner.dbs.set("gradelings", { db, version: 1 });
      let finishLateOpen: (() => void) | undefined;
      vi.stubGlobal("indexedDB", {
        ...inner,
        databases: inner.databases.bind(inner),
        deleteDatabase: inner.deleteDatabase.bind(inner),
        open(name: string, version?: number) {
          if (name !== "gradelings") return inner.open(name, version);
          const late = new FakeRequest<FakeDb>();
          finishLateOpen = () => {
            late.result = db;
            late.onsuccess?.();
          };
          return late;
        },
      });
      const mod = await load();
      const reopened = vi.fn();
      mod.onLateOpen(reopened);
      // The app gives up waiting and starts as if the device were new.
      const first = mod.setKV("family", { plan: "trial", updatedAt: 99 });
      await vi.advanceTimersByTimeAsync(mod.OPEN_TIMEOUT_MS + 1);
      await first;
      await mod.setKV("deviceId", "blank-device");
      await mod.setKV("pin", null);
      await mod.setKV("profiles", [{ id: "leo", updatedAt: 99 }]);
      await mod.setKV("settings", { leo: { updatedAt: 99 } });
      await mod.setKV("sync", { cursor: 0, dirtyProfiles: ["leo"] });
      await mod.putEvents([ev("late")]);
      finishLateOpen!();
      for (let i = 0; i < 80; i++) await vi.advanceTimersByTimeAsync(1);

      expect(kv.get("family")).toEqual(family);
      expect(kv.get("deviceId")).toBe("real-device");
      expect(kv.get("pin")).toEqual({ hash: "real" });
      expect(kv.get("profiles")).toEqual([{ id: "maya", updatedAt: 5 }, { id: "leo", updatedAt: 99 }]);
      expect(kv.get("settings")).toEqual({ maya: { updatedAt: 5 }, leo: { updatedAt: 99 } });
      expect(kv.get("sync")).toEqual({ cursor: 70, dirtyProfiles: ["maya", "leo"] });
      expect(db.stores.get("events")!.rows.has("late")).toBe(true);
      expect(reopened).toHaveBeenCalledTimes(1);
    } finally {
      vi.useRealTimers();
    }
  });

  it("keeps a sign-in made while the database was still opening, and the newer copy of a child", async () => {
    const { mergeLateKV } = await load();
    const saved = new Map<string, unknown>([["family", { plan: "trial" }], ["sync", { cursor: 1 }], ["profiles", [{ id: "a", updatedAt: 9 }, { id: "b", updatedAt: 1 }]]]);
    const mine = new Map<string, unknown>([["family", { plan: "premium", account: { email: "x" } }], ["sync", { cursor: 40 }], ["profiles", [{ id: "a", updatedAt: 2 }, { id: "b", updatedAt: 7 }]]]);
    const out = mergeLateKV(saved, mine);
    expect(out.get("family")).toBe(mine.get("family"));
    expect(out.get("sync")).toEqual({ cursor: 40, dirtyProfiles: [] });
    expect(out.get("profiles")).toEqual([{ id: "a", updatedAt: 9 }, { id: "b", updatedAt: 7 }]);
  });

  it("adds store-only events when supplementing unsynced", async () => {
    const db = await load();
    await db.putEvents([ev("on-disk")]);
    await db.markSynced(["on-disk"]);
    const onDisk = await db.unsyncedEvents();
    expect(onDisk).toEqual([]);
    const onlyInApp = [ev("in-memory")];
    const merged = await db.supplementUnsynced(onDisk, onlyInApp);
    expect(merged.map((e) => e.id)).toEqual(["in-memory"]);
    await db.putEvents(onlyInApp);
    expect((await db.unsyncedEvents()).map((e) => e.id)).toEqual(["in-memory"]);
  });

  it("works from memory when opening is blocked or throws", async () => {
    vi.stubGlobal("indexedDB", {
      open() {
        const req = new FakeRequest();
        setTimeout(() => req.onblocked?.(), 0);
        return req;
      },
    });
    let db = await load();
    await db.putEvents([ev("a")]);
    expect((await db.allEvents()).map((e) => e.id)).toEqual(["a"]);

    vi.stubGlobal("indexedDB", {
      open() {
        throw new Error("SecurityError");
      },
    });
    db = await load();
    await db.setKV("k", "v");
    expect(await db.getKV("k")).toBe("v");
  });
});

describe("localdb without IndexedDB (private modes)", () => {
  beforeEach(() => vi.stubGlobal("indexedDB", undefined));
  afterEach(() => vi.unstubAllGlobals());

  it("keeps the same behaviour in memory", async () => {
    const db = await load();
    await db.setKV("k", { a: 1 });
    expect(await db.getKV("k")).toEqual({ a: 1 });

    await db.putEvents([ev("a1", "a"), ev("a2", "a"), ev("b1", "b")]);
    await db.putEvents([ev("s", "b")], 1);
    await db.putEvents([ev("s", "b")]); // Already synced: stays synced.
    expect((await db.unsyncedEvents(2)).map((e) => e.id)).toEqual(["a1", "a2"]);
    await db.markSynced(["a1", "nope"]);
    expect((await db.unsyncedEvents()).map((e) => e.id)).toEqual(["a2", "b1"]);
    await db.markAllUnsynced();
    expect((await db.unsyncedEvents()).map((e) => e.id).sort()).toEqual(["a1", "a2", "b1", "s"]);

    await db.deleteProfileEvents("a");
    expect((await db.allEvents()).map((e) => e.id)).toEqual(["b1", "s"]);

    await db.clearAll();
    expect(await db.getKV("k")).toBeUndefined();
    expect(await db.allEvents()).toEqual([]);
  });
});
