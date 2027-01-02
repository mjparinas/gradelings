"use client";

import type { AppEvent } from "./model";
import { isStorageFull, reportStorageFull } from "./storageFull";

// The on-device database (IndexedDB). Everything works offline from here;
// the sync engine copies unsynced events to the server when it can.
// Falls back to memory if IndexedDB is unavailable (e.g. some private modes).

const DB_NAME = "gradelings";
/** The product used to be called GradeMap; its database is copied into the new one once (see copyLegacyDatabase). */
const LEGACY_DB_NAME = "grademap";
const LEGACY_FLAG = "legacyDatabaseCopied";
const VERSION = 1;
/** How long to wait for the browser to open the database before using memory instead. */
export const OPEN_TIMEOUT_MS = 4000;
/** How long copying the old database may take before the app carries on (the copy is finished on the next visit). */
export const LEGACY_COPY_TIMEOUT_MS = 10_000;
/** How long to wait for the old database to open; Safari can leave an open pending forever, as with the new one. */
export const LEGACY_OPEN_TIMEOUT_MS = 3000;
/** After this many visits where the old database never opened, stop waiting for it (it is left alone). */
const LEGACY_MAX_TIMEOUTS = 3;
const LEGACY_TIMEOUTS_KEY = "gradelings.legacyDbTimeouts";

export interface StoredEvent {
  event: AppEvent;
  id: string;
  profileId: string;
  /** 0 = waiting to upload, 1 = on the server. */
  synced: 0 | 1;
}

let dbPromise: Promise<IDBDatabase | null> | null = null;
let current: IDBDatabase | null = null;
const memory = { kv: new Map<string, unknown>(), events: new Map<string, StoredEvent>() };

function open(): Promise<IDBDatabase | null> {
  if (typeof indexedDB === "undefined") return Promise.resolve(null);
  dbPromise ??= new Promise((resolve) => {
    // Safari can leave indexedDB.open() pending forever (no success, error or blocked event), most often on a first
    // visit that arrives from another site, such as the return from Google. Without a way out the app sits on
    // "Getting ready…" even after a refresh, so after a while we carry on with the in-memory fallback.
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      resolve(null);
    }, OPEN_TIMEOUT_MS);
    const attach = (db: IDBDatabase) => {
      db.onclose = () => forget(db);
      db.onversionchange = () => {
        db.close();
        forget(db);
      };
      current = db;
    };
    try {
      const req = indexedDB.open(DB_NAME, VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("kv")) db.createObjectStore("kv");
        if (!db.objectStoreNames.contains("events")) {
          const store = db.createObjectStore("events", { keyPath: "id" });
          store.createIndex("profileId", "profileId");
          store.createIndex("synced", "synced");
        }
      };
      req.onsuccess = () => {
        const db = req.result;
        if (timedOut) {
          // Open finished after we gave up: wire the real database back in and flush anything written to memory.
          // Memory stays in use until everything in it has been merged, so nothing written meanwhile is lost.
          void withTimeout(copyLegacyDatabase(db), LEGACY_COPY_TIMEOUT_MS)
            .then(() => flushMemoryToDb(db))
            .then(
              () => {
                attach(db);
                dbPromise = Promise.resolve(db);
                lateOpen?.();
              },
              () => db.close(), // Couldn't merge: carry on in memory rather than risk what is saved.
            );
          return;
        }
        clearTimeout(timer);
        attach(db);
        // What was saved before the rename must be in place before anything reads, or a child would look new.
        void withTimeout(copyLegacyDatabase(db), LEGACY_COPY_TIMEOUT_MS).then(() => resolve(db));
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
  return dbPromise;
}

function withTimeout(work: Promise<unknown>, ms: number): Promise<unknown> {
  return Promise.race([work.catch(() => undefined), new Promise((r) => setTimeout(r, ms))]);
}

/** A transaction that is cancelled by the browser (storage full, the app sent to the background, a private tab) has no
 * `error`; reject with a real one so callers never see null. */
function txError(t: IDBTransaction): Error {
  return t.error ?? new DOMException("The device's storage cancelled a save.", "AbortError");
}

/** Runs a request set on an open database and resolves when its transaction completes. */
function run(db: IDBDatabase, stores: string[], mode: IDBTransactionMode, fn: (t: IDBTransaction) => void): Promise<void> {
  return new Promise((resolve, reject) => {
    const t = db.transaction(stores, mode);
    t.oncomplete = () => resolve();
    t.onerror = () => reject(txError(t));
    t.onabort = () => reject(txError(t));
    fn(t);
  });
}

/** Opens the database that exists under the old name, or null when there is none (it is never created). */
async function openLegacyDatabase(): Promise<IDBDatabase | null> {
  if (typeof indexedDB.databases !== "function") return null;
  const timeouts = Number(safeStorage()?.getItem(LEGACY_TIMEOUTS_KEY) ?? 0);
  if (timeouts >= LEGACY_MAX_TIMEOUTS) return null;
  let timedOut = false;
  const opened = (async () => {
    const names = await indexedDB.databases();
    if (!names.some((d) => d.name === LEGACY_DB_NAME)) return null;
    return new Promise<IDBDatabase | null>((resolve) => {
      const req = indexedDB.open(LEGACY_DB_NAME);
      req.onsuccess = () => {
        if (timedOut) req.result.close();
        resolve(timedOut ? null : req.result);
      };
      req.onerror = () => resolve(null);
      req.onblocked = () => resolve(null);
    });
  })().catch(() => null);
  const result = await Promise.race([opened, new Promise<"timeout">((r) => setTimeout(() => r("timeout"), LEGACY_OPEN_TIMEOUT_MS))]);
  if (result !== "timeout") return result;
  timedOut = true;
  try {
    safeStorage()?.setItem(LEGACY_TIMEOUTS_KEY, String(timeouts + 1));
  } catch {
    // Storage blocked: the wait is simply repeated next visit.
  }
  return null;
}

function safeStorage(): Storage | null {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

/**
 * The product used to be called GradeMap and its on-device database was named after it. The first time the new
 * database opens, everything in the old one (the profiles and settings, and every event, including those not
 * yet uploaded) is copied across, without overwriting anything the new one already has; then the old one is
 * deleted. If anything fails the old database is kept and the copy is tried again on the next visit.
 */
async function copyLegacyDatabase(db: IDBDatabase): Promise<void> {
  if (typeof indexedDB === "undefined") return;
  const old = await openLegacyDatabase();
  if (!old) return;
  let readyToDrop = false;
  try {
    if (await getFlag(db)) {
      readyToDrop = true;
    } else {
      let keys!: IDBRequest<IDBValidKey[]>;
      let values!: IDBRequest<unknown[]>;
      let rows!: IDBRequest<StoredEvent[]>;
      await run(old, ["kv", "events"], "readonly", (t) => {
        keys = t.objectStore("kv").getAllKeys();
        values = t.objectStore("kv").getAll();
        rows = t.objectStore("events").getAll();
      });
      await run(db, ["kv", "events"], "readwrite", (t) => {
        const kvStore = t.objectStore("kv");
        keys.result.forEach((key, i) => {
          const get = kvStore.get(key);
          get.onsuccess = () => {
            if (get.result === undefined) kvStore.put(values.result[i], key);
          };
        });
        const eventStore = t.objectStore("events");
        for (const row of rows.result) {
          const get = eventStore.get(row.id);
          get.onsuccess = () => {
            if (!get.result) eventStore.put(row);
          };
        }
      });
      await run(db, ["kv"], "readwrite", (t) => void t.objectStore("kv").put(1, LEGACY_FLAG));
      readyToDrop = true;
    }
  } catch {
    return;
  } finally {
    old.close();
  }
  if (readyToDrop) indexedDB.deleteDatabase(LEGACY_DB_NAME);
}

let lateOpen: (() => void) | null = null;
/** Called once the database has opened late and holds everything from memory: what the app read at the start was empty, so it must read again. */
export function onLateOpen(fn: () => void): void {
  lateOpen = fn;
}

interface Dated {
  updatedAt?: number;
}
const newer = <T extends Dated>(saved: T | undefined, mine: T): T => (saved && (saved.updatedAt ?? 0) >= (mine.updatedAt ?? 0) ? saved : mine);

/**
 * What to keep when a value is both on the device and in the memory the app fell back to. The app started empty, so its
 * family, PIN and device id are blanks made up for this visit: what was saved wins, except for children and settings
 * added since (merged one by one) and a sign-in made since.
 */
export function mergeLateKV(saved: ReadonlyMap<string, unknown>, mine: ReadonlyMap<string, unknown>): Map<string, unknown> {
  const out = new Map<string, unknown>();
  const signedIn = Boolean((mine.get("family") as { account?: unknown } | undefined)?.account);
  for (const [key, value] of mine) {
    const old = saved.get(key);
    if (old === undefined || old === null) {
      out.set(key, value);
    } else if (key === "profiles") {
      const byId = new Map((old as (Dated & { id: string })[]).map((p) => [p.id, p]));
      for (const p of value as (Dated & { id: string })[]) byId.set(p.id, newer(byId.get(p.id), p));
      out.set(key, [...byId.values()]);
    } else if (key === "settings") {
      const merged = { ...(old as Record<string, Dated>) };
      for (const [id, s] of Object.entries(value as Record<string, Dated>)) merged[id] = newer(merged[id], s);
      out.set(key, merged);
    } else if (key === "sync") {
      const dirty = (v: unknown) => (v as { dirtyProfiles?: string[] }).dirtyProfiles ?? [];
      out.set(key, { ...(signedIn ? (value as object) : (old as object)), dirtyProfiles: [...new Set([...dirty(old), ...dirty(value)])] });
    } else if (key === "family" && signedIn) {
      out.set(key, value);
    }
  }
  return out;
}

/** Moves the in-memory fallback into IndexedDB after a late open, adding to what is saved there and never replacing it. */
async function flushMemoryToDb(db: IDBDatabase): Promise<void> {
  try {
    // Again until it is empty: the app may save something while the last round is being written.
    while (memory.kv.size || memory.events.size) {
      const kv = new Map(memory.kv);
      const events = [...memory.events.values()];
      if (kv.size) {
        await run(db, ["kv"], "readwrite", (t) => {
          const store = t.objectStore("kv");
          const saved = new Map<string, unknown>();
          const keys = [...kv.keys()];
          const read = (i: number) => {
            const get = store.get(keys[i]);
            get.onsuccess = () => {
              saved.set(keys[i], get.result);
              if (i + 1 < keys.length) return read(i + 1);
              for (const [key, value] of mergeLateKV(saved, kv)) store.put(value, key);
            };
          };
          read(0);
        });
      }
      if (events.length) {
        await run(db, ["events"], "readwrite", (t) => {
          const store = t.objectStore("events");
          for (const row of events) {
            const get = store.get(row.id);
            get.onsuccess = () => {
              const existing = get.result as StoredEvent | undefined;
              if (!existing) store.put(row);
              else if (!existing.synced && row.synced) store.put(row);
            };
          }
        });
      }
      for (const [key, value] of kv) if (memory.kv.get(key) === value) memory.kv.delete(key);
      for (const row of events) if (memory.events.get(row.id) === row) memory.events.delete(row.id);
    }
  } catch (err) {
    if (isStorageFull(err)) reportStorageFull();
    throw err;
  }
}

async function getFlag(db: IDBDatabase): Promise<boolean> {
  let flag: unknown;
  await run(db, ["kv"], "readonly", (t) => {
    const get = t.objectStore("kv").get(LEGACY_FLAG);
    get.onsuccess = () => (flag = get.result);
  });
  return flag === 1;
}

/** Drops a connection the browser closed, if it is still the one in use, so the next call opens a new one. */
function forget(db: IDBDatabase) {
  if (current !== db) return;
  current = null;
  dbPromise = null;
}

function tx<T>(store: string, mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T> | void, retry = true): Promise<T | undefined> {
  return open().then(
    (db) =>
      new Promise((resolve, reject) => {
        if (!db) return resolve(undefined);
        let t: IDBTransaction;
        try {
          t = db.transaction(store, mode);
        } catch (err) {
          // "The database connection is closing": open it again once and carry on.
          if (retry && (err as DOMException)?.name === "InvalidStateError") {
            forget(db);
            return void tx(store, mode, fn, false).then(resolve, reject);
          }
          return reject(err);
        }
        const req = fn(t.objectStore(store));
        t.oncomplete = () => resolve(req ? req.result : undefined);
        t.onerror = () => reject(txError(t));
        t.onabort = () => reject(txError(t));
      }),
  );
}

export async function getKV<T>(key: string): Promise<T | undefined> {
  const db = await open();
  if (!db) return memory.kv.get(key) as T | undefined;
  return tx<T>("kv", "readonly", (s) => s.get(key) as IDBRequest<T>);
}

export async function setKV(key: string, value: unknown): Promise<void> {
  const db = await open();
  if (!db) {
    memory.kv.set(key, value);
    return;
  }
  try {
    await tx("kv", "readwrite", (s) => {
      s.put(value, key);
    });
  } catch (err) {
    // No room on the device: tell the grown-up. The app keeps what it has in memory for this visit.
    if (!isStorageFull(err)) throw err;
    reportStorageFull();
  }
}

export async function putEvents(events: AppEvent[], synced: 0 | 1 = 0): Promise<void> {
  if (!events.length) return;
  const db = await open();
  const rows: StoredEvent[] = events.map((event) => ({ event, id: event.id, profileId: event.profileId, synced }));
  if (!db) {
    for (const r of rows) {
      const existing = memory.events.get(r.id);
      memory.events.set(r.id, existing ? { ...existing, synced: (existing.synced || synced) as 0 | 1 } : r);
    }
    return;
  }
  try {
    await tx("events", "readwrite", (s) => {
      for (const r of rows) {
        if (synced) s.put(r);
        else {
          // Don't downgrade an event that's already synced.
          const get = s.get(r.id);
          get.onsuccess = () => {
            if (!get.result) s.put(r);
          };
        }
      }
    });
  } catch (err) {
    if (!isStorageFull(err)) throw err;
    reportStorageFull();
  }
}

export async function allEvents(): Promise<AppEvent[]> {
  const db = await open();
  if (!db) return [...memory.events.values()].map((r) => r.event);
  const rows = (await tx<StoredEvent[]>("events", "readonly", (s) => s.getAll() as IDBRequest<StoredEvent[]>)) ?? [];
  return rows.map((r) => r.event);
}

export async function unsyncedEvents(limit = 500): Promise<AppEvent[]> {
  const db = await open();
  if (!db) return [...memory.events.values()].filter((r) => !r.synced).slice(0, limit).map((r) => r.event);
  const rows =
    (await tx<StoredEvent[]>("events", "readonly", (s) => s.index("synced").getAll(0, limit) as IDBRequest<StoredEvent[]>)) ?? [];
  return rows.map((r) => r.event);
}

/**
 * Events waiting to upload that live only in the app store because a save to IndexedDB failed. Merges with
 * {@link unsyncedEvents} without duplicating ids.
 */
export async function supplementUnsynced(fromDb: AppEvent[], candidates: AppEvent[], limit = 500): Promise<AppEvent[]> {
  if (fromDb.length >= limit || !candidates.length) return fromDb;
  const db = await open();
  const have = new Set(fromDb.map((e) => e.id));
  const out = [...fromDb];
  for (const e of candidates) {
    if (out.length >= limit) break;
    if (have.has(e.id)) continue;
    if (!db) {
      out.push(e);
      have.add(e.id);
      continue;
    }
    const row = await tx<StoredEvent>("events", "readonly", (s) => s.get(e.id) as IDBRequest<StoredEvent>);
    if (!row || row.synced === 0) {
      out.push(e);
      have.add(e.id);
    }
  }
  return out;
}

export async function markSynced(ids: string[]): Promise<void> {
  const db = await open();
  if (!db) {
    for (const id of ids) {
      const r = memory.events.get(id);
      if (r) r.synced = 1;
    }
    return;
  }
  await tx("events", "readwrite", (s) => {
    for (const id of ids) {
      const get = s.get(id);
      get.onsuccess = () => {
        if (get.result) s.put({ ...get.result, synced: 1 });
      };
    }
  });
}

/** Marks every event as waiting to upload again, for when the server's database was replaced by an older copy. */
export async function markAllUnsynced(): Promise<void> {
  const db = await open();
  if (!db) {
    for (const r of memory.events.values()) r.synced = 0;
    return;
  }
  await tx("events", "readwrite", (s) => {
    const req = s.index("synced").openCursor(IDBKeyRange.only(1));
    req.onsuccess = () => {
      const cursor = req.result;
      if (cursor) {
        cursor.update({ ...cursor.value, synced: 0 });
        cursor.continue();
      }
    };
  });
}

export async function deleteProfileEvents(profileId: string): Promise<void> {
  const db = await open();
  if (!db) {
    for (const [id, r] of memory.events) if (r.profileId === profileId) memory.events.delete(id);
    return;
  }
  await tx("events", "readwrite", (s) => {
    const req = s.index("profileId").openCursor(IDBKeyRange.only(profileId));
    req.onsuccess = () => {
      const cursor = req.result;
      if (cursor) {
        cursor.delete();
        cursor.continue();
      }
    };
  });
}

export async function clearAll(): Promise<void> {
  memory.kv.clear();
  memory.events.clear();
  const db = await open();
  if (!db) return;
  await tx("kv", "readwrite", (s) => {
    s.clear();
  });
  await tx("events", "readwrite", (s) => {
    s.clear();
  });
}
