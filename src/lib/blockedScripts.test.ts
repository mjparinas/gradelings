// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { failIfBlocked, isBlockedScript, isUnreadableScript, noticeError, resetBlockedScripts, retryDownloads, scriptBlocked } from "./blockedScripts";

const syntax = (message: string) => new SyntaxError(message);
const chunk = `${location.origin}/_next/static/immutable/chunks/2ze6wy_5a3xff.js`;
const blockedEvent = { message: "Uncaught SyntaxError: Unexpected token '<'", filename: chunk, error: syntax("Unexpected token '<'") };

/** Chrome gives a script that failed to parse no stack frames. */
function parseError(message: string): SyntaxError {
  const err = new SyntaxError(message);
  err.stack = `SyntaxError: ${message}`;
  return err;
}

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response("console.log(1)")));
});

afterEach(() => {
  resetBlockedScripts();
  vi.unstubAllGlobals();
  Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: undefined });
});

describe("blocked build files", () => {
  it("recognises one of our build files that arrived as a web page", () => {
    expect(isBlockedScript(blockedEvent)).toBe(true);
    // Firefox's wording.
    expect(isBlockedScript({ message: "SyntaxError: expected expression, got '<'", filename: chunk })).toBe(true);
  });

  it("ignores other errors and other sites' scripts", () => {
    expect(isBlockedScript({ ...blockedEvent, filename: "https://elsewhere.example/_next/static/x.js" })).toBe(false);
    expect(isBlockedScript({ ...blockedEvent, filename: `${location.origin}/play/` })).toBe(false);
    expect(isBlockedScript({ message: "Unexpected token '}'", filename: chunk, error: syntax("Unexpected token '}'") })).toBe(false);
    expect(isBlockedScript({ message: "TypeError: x is undefined", filename: chunk, error: new TypeError("x is undefined") })).toBe(false);
  });

  it("fails a download that is still waiting when a file is blocked, so the app stops waiting forever", async () => {
    const stuck = failIfBlocked(new Promise(() => {}));
    noticeError(blockedEvent);
    await expect(stuck).rejects.toMatchObject({ name: "BlockedScriptError" });
    expect(scriptBlocked()).toBe(true);
  });

  it("passes a normal download through, and an unrelated error changes nothing", async () => {
    let finish!: (v: string) => void;
    const download = failIfBlocked(new Promise<string>((r) => (finish = r)));
    noticeError({ message: "TypeError", filename: chunk, error: new TypeError("nope") });
    finish("grade 1");
    await expect(download).resolves.toBe("grade 1");
    await expect(failIfBlocked(Promise.reject(new Error("offline")))).rejects.toThrow("offline");
    expect(scriptBlocked()).toBe(false);
  });

  it("hears blocked files through the window's error event", async () => {
    const stuck = failIfBlocked(new Promise(() => {}));
    window.dispatchEvent(new ErrorEvent("error", blockedEvent));
    await expect(stuck).rejects.toMatchObject({ name: "BlockedScriptError" });
  });

  it("tries again in place, or with a fresh page load once a file was blocked", async () => {
    const retry = vi.fn();
    const reload = vi.fn();
    retryDownloads(retry, reload);
    expect([retry.mock.calls.length, reload.mock.calls.length]).toEqual([1, 0]);
    noticeError(blockedEvent);
    retryDownloads(retry, reload);
    retryDownloads(retry, reload);
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    expect(retry).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(fetch).toHaveBeenCalledWith(chunk, expect.objectContaining({ cache: "reload" }));
  });

  it.each(["Unexpected end of input", "Invalid regular expression: missing /"])("stops waiting when one of our build files fails to parse: %s", async (message) => {
    const stuck = failIfBlocked(new Promise(() => {}));
    noticeError({ message: `Uncaught SyntaxError: ${message}`, filename: chunk, error: parseError(message) });
    await expect(stuck).rejects.toMatchObject({ name: "BlockedScriptError" });
    expect(scriptBlocked()).toBe(true);
    expect(isUnreadableScript(chunk)).toBe(true);
  });

  it.each(["Unexpected end of input", "Invalid regular expression: missing /"])("leaves runtime errors and other scripts alone: %s", (message) => {
    const runtime = new SyntaxError(message);
    runtime.stack = `SyntaxError: ${message}\n    at run (${chunk}:1:20)`;
    expect(isBlockedScript({ message: `Uncaught SyntaxError: ${message}`, filename: chunk, error: runtime })).toBe(false);
    expect(isBlockedScript({ message, filename: "https://elsewhere.example/_next/static/x.js", error: parseError(message) })).toBe(false);
    expect(isBlockedScript({ message, filename: `${location.origin}/play/`, error: parseError(message) })).toBe(false);
  });

  it("removes the saved copy before reloading, and still reloads when offline", async () => {
    const rows = new Map<string, Response>([[chunk, new Response("/broken")]]);
    const cache = {
      put: vi.fn(async (url: string, res: Response) => void rows.set(url, res)),
      delete: vi.fn(async (url: string) => rows.delete(url)),
    };
    const voice = { put: vi.fn(), delete: vi.fn() };
    vi.stubGlobal("caches", {
      keys: async () => ["gradelings-dev", "gradelings-piper"],
      open: async (name: string) => (name === "gradelings-piper" ? voice : cache),
    });
    vi.stubGlobal("fetch", vi.fn(async () => Promise.reject(new TypeError("Failed to fetch"))));

    noticeError({ message: "Uncaught SyntaxError: Unexpected end of input", filename: chunk, error: parseError("Unexpected end of input") });
    await vi.waitFor(() => expect(rows.has(chunk)).toBe(false));

    // A copy saved again before the retry is removed too.
    rows.set(chunk, new Response("/broken"));
    const reload = vi.fn(() => expect(rows.has(chunk)).toBe(false));
    retryDownloads(vi.fn(), reload);
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
    expect(rows.has(`${location.origin}/__gradelings-broken-script__?url=${encodeURIComponent(chunk)}`)).toBe(true);
    expect(voice.delete).not.toHaveBeenCalled();
  });

  it("waits for the service worker to remove the saved copy", async () => {
    let finish: (() => void) | undefined;
    const postMessage = vi.fn((_data: unknown, ports: MessagePort[]) => {
      finish = () => ports[0].postMessage({ ok: true });
    });
    Object.defineProperty(navigator, "serviceWorker", { configurable: true, value: { controller: { postMessage } } });
    noticeError(blockedEvent);
    const reload = vi.fn();
    retryDownloads(vi.fn(), reload);
    await vi.waitFor(() => expect(postMessage).toHaveBeenCalledTimes(1));
    expect(postMessage.mock.calls[0][0]).toEqual({ type: "forget-script", url: chunk });
    expect(fetch).not.toHaveBeenCalled();
    expect(reload).not.toHaveBeenCalled();

    finish?.();
    await vi.waitFor(() => expect(postMessage).toHaveBeenCalledTimes(2));
    finish?.();
    await vi.waitFor(() => expect(reload).toHaveBeenCalledTimes(1));
  });
});
