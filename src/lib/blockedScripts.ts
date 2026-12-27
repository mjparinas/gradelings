// A school web filter or captive portal can answer a build-file request with its own HTML page (status 200;
// seen from the Palm Beach County and Miami-Dade school networks, November 2026). The browser runs the page as a
// script, which fails with "Unexpected token '<'", and the <script> element still fires "load", not "error".
// Turbopack only settles a chunk's import() when the chunk registers itself, so that import() never settles: a
// child would sit on a loading screen forever, and "Try again" would wait on the same stuck download.
//
// This module notices such a file (a SyntaxError from one of our own /_next/static/ scripts) and fails every
// download still waiting at that moment, so the app shows its friendly screen. Turbopack keeps the stuck download,
// so "Try again" after a blocked file reloads the page (`retryDownloads`) instead of asking again in place.

import { SITE_HOST } from "./brand";
import { reportHandled } from "./reportError";

/** The friendly screen's words when a filter blocked a file, rather than "connect to the internet". */
export const BLOCKED_TITLE = "This network blocked part of the app";
export const blockedText = () => `Try again. If it keeps happening, ask a grown-up or your teacher to let ${SITE_HOST} through the web filter.`;

type Waiter = (err: Error) => void;

const waiters = new Set<Waiter>();
let blocked = false;
let watching = false;
const unreadable = new Set<string>();
let cleanup: Promise<void> = Promise.resolve();
let retrying = false;

/** Chrome's parser reports a truncated or garbled file this way, with no stack frames. Runtime errors have frames. */
function isRuntimeError(error: unknown): boolean {
  if (!(error instanceof Error) || typeof error.stack !== "string") return false;
  const head = `${error.name}: ${error.message}`;
  const rest = error.stack.startsWith(head) ? error.stack.slice(head.length) : error.stack;
  return rest.trim().length > 0;
}

/** Is this window error one of our build files that arrived as an HTML page or as unreadable script? */
export function isBlockedScript(e: { message?: string; filename?: string; error?: unknown }): boolean {
  const file = e.filename ?? "";
  if (!/\/_next\/static\//.test(file)) return false;
  try {
    if (typeof location !== "undefined" && new URL(file, location.href).origin !== location.origin) return false;
  } catch {
    return false;
  }
  const name = e.error instanceof Error ? e.error.name : "";
  const text = `${e.message ?? ""} ${e.error instanceof Error ? e.error.message : ""}`;
  if (name !== "SyntaxError" && !/SyntaxError/.test(text)) return false;
  if (/Unexpected token '<'|expected expression, got '<'|Invalid or unexpected token/.test(text)) return true;
  return /Unexpected end of input|Invalid regular expression: missing \//.test(text) && !isRuntimeError(e.error);
}

function within<T>(promise: Promise<T>, ms: number): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => resolve(undefined), ms);
    promise.then(
      (v) => {
        clearTimeout(timer);
        resolve(v);
      },
      (err: unknown) => {
        clearTimeout(timer);
        reject(err);
      },
    );
  });
}

/** Asks the service worker to remove the file after any write of it that is still in progress. */
function askWorker(url: string): Promise<boolean> {
  try {
    const worker = typeof navigator !== "undefined" && "serviceWorker" in navigator ? navigator.serviceWorker.controller : null;
    if (!worker || typeof MessageChannel === "undefined") return Promise.resolve(false);
    return new Promise((resolve) => {
      const channel = new MessageChannel();
      const finish = (ok: boolean) => {
        clearTimeout(timer);
        channel.port1.close();
        channel.port2.close();
        resolve(ok);
      };
      // An older worker doesn't know this message.
      const timer = setTimeout(() => finish(false), 1000);
      channel.port1.onmessage = (e: MessageEvent) => finish(Boolean((e.data as { ok?: boolean } | null)?.ok));
      try {
        worker.postMessage({ type: "forget-script", url }, [channel.port2]);
      } catch {
        finish(false);
      }
    });
  } catch {
    return Promise.resolve(false);
  }
}

/** Removes saved copies, which are otherwise served cache-first, so reloading downloads the file again. */
async function forgetSaved(url: string): Promise<void> {
  try {
    if (await askWorker(url)) return;
    if (typeof caches === "undefined") return;
    const names = (await caches.keys()).filter((n) => n.startsWith("gradelings-") && n !== "gradelings-piper" && n !== "gradelings-whisper");
    for (const name of names) {
      const cache = await caches.open(name);
      // Same marker as public/sw.js: the next download skips the browser's HTTP cache.
      await cache.put(`${location.origin}/__gradelings-broken-script__?url=${encodeURIComponent(url)}`, new Response(""));
      await cache.delete(url);
    }
  } catch (err) {
    reportHandled(err);
  }
}

/** Has this page found this build file unreadable? */
export function isUnreadableScript(url: string): boolean {
  return unreadable.has(url);
}

/** Called for every window error once `watchScripts` has run (exported for tests). */
export function noticeError(e: { message?: string; filename?: string; error?: unknown }) {
  if (!isBlockedScript(e)) return;
  blocked = true;
  try {
    const url = new URL(e.filename ?? "", typeof location !== "undefined" ? location.href : undefined).href;
    unreadable.add(url);
    cleanup = cleanup.then(() => forgetSaved(url));
  } catch (err) {
    reportHandled(err);
  }
  const err = new Error(`A build file arrived as a web page: ${e.filename ?? ""}`);
  err.name = "BlockedScriptError";
  for (const fail of [...waiters]) fail(err);
  waiters.clear();
}

/** Starts listening (once per page). */
export function watchScripts() {
  if (watching || typeof window === "undefined") return;
  watching = true;
  window.addEventListener("error", (e) => noticeError(e), true);
}

/** Has a build file been blocked since this page loaded? */
export function scriptBlocked(): boolean {
  return blocked;
}

/**
 * The download, failed early if one of our build files is blocked while it waits. Which file belongs to which
 * download can't be told, so every waiting download fails; one that does arrive later still runs its own `then`.
 */
export function failIfBlocked<T>(download: Promise<T>): Promise<T> {
  watchScripts();
  return new Promise<T>((resolve, reject) => {
    const fail: Waiter = (err) => reject(err);
    waiters.add(fail);
    download.then(
      (v) => {
        waiters.delete(fail);
        resolve(v);
      },
      (err: unknown) => {
        waiters.delete(fail);
        reject(err);
      },
    );
  });
}

/** "Try again": a fresh page load once a file was blocked (the stuck download can't be restarted), else `retry`. */
export function retryDownloads(retry: () => void, reload: () => void = () => location.reload()) {
  if (!blocked) {
    retry();
    return;
  }
  if (retrying) return;
  retrying = true;
  const controller = typeof AbortController !== "undefined" ? new AbortController() : undefined;
  const recover = async () => {
    await cleanup;
    await Promise.all(
      [...unreadable].map(async (url) => {
        // Remove any copy saved since the error, then replace the browser's HTTP copy (build files are immutable there).
        await forgetSaved(url);
        try {
          const res = await fetch(url, { cache: "reload", signal: controller?.signal });
          await res.arrayBuffer();
        } catch {
          // Offline or still blocked: the fresh page shows the same screen and offers another try.
        }
      }),
    );
  };
  void within(recover(), 5000)
    .catch((err: unknown) => reportHandled(err))
    .then(() => {
      controller?.abort();
      retrying = false;
      reload();
    });
}

/** Tests only. */
export function resetBlockedScripts() {
  blocked = false;
  retrying = false;
  unreadable.clear();
  cleanup = Promise.resolve();
  waiters.clear();
}
