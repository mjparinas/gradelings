// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const KEY = "gradelings.push";

describe("disablePush", () => {
  beforeEach(() => {
    localStorage.setItem(KEY, "parent");
    vi.stubGlobal("PushManager", function PushManager() {});
    vi.stubGlobal("Notification", {});
    vi.resetModules();
  });
  afterEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("keeps the local choice when the server delete fails (offline)", async () => {
    const unsubscribe = vi.fn().mockResolvedValue(true);
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")));
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { ready: Promise.resolve({ pushManager: { getSubscription: async () => ({ endpoint: "https://push.example/1", unsubscribe }) } }) },
    });
    const { disablePush, savedTarget } = await import("./pushClient");
    expect(await disablePush()).toMatch(/offline/i);
    expect(savedTarget()).toBe("parent");
    expect(unsubscribe).not.toHaveBeenCalled();
  });

  it("forgets the local choice once the server delete succeeds", async () => {
    const unsubscribe = vi.fn().mockResolvedValue(true);
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true }));
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { ready: Promise.resolve({ pushManager: { getSubscription: async () => ({ endpoint: "https://push.example/1", unsubscribe }) } }) },
    });
    const { disablePush, savedTarget } = await import("./pushClient");
    expect(await disablePush()).toBe("");
    expect(savedTarget()).toBe("");
    expect(unsubscribe).toHaveBeenCalled();
  });
});

describe("forgetPushTarget", () => {
  afterEach(() => localStorage.clear());

  it("clears the local choice only when it was that child", async () => {
    localStorage.setItem(KEY, "child-a");
    const { forgetPushTarget, savedTarget } = await import("./pushClient");
    forgetPushTarget("child-b");
    expect(savedTarget()).toBe("child-a");
    forgetPushTarget("child-a");
    expect(savedTarget()).toBe("");
  });

  it("leaves a parent choice alone", async () => {
    localStorage.setItem(KEY, "parent");
    const { forgetPushTarget, savedTarget } = await import("./pushClient");
    forgetPushTarget("child-a");
    expect(savedTarget()).toBe("parent");
  });
});
