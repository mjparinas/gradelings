// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from "vitest";

// takeBillingPass answers once per page load, so each test loads the module afresh.
const load = async () => {
  vi.resetModules();
  return import("./billingReturn");
};

const PIN = "abc123";

describe("billing pass", () => {
  beforeEach(() => sessionStorage.clear());

  it("skips the PIN once on the way back from Stripe", async () => {
    const { grantBillingPass, takeBillingPass } = await load();
    grantBillingPass(1_000, PIN);
    expect(takeBillingPass("#/subscription?portal=done", PIN, 61_000)).toBe(true);
    // The same page load asks again (a render run twice): the same answer.
    expect(takeBillingPass("#/subscription?portal=done", PIN, 62_000)).toBe(true);
    // The next page load has no pass left.
    const again = await load();
    expect(again.takeBillingPass("#/subscription", PIN, 63_000)).toBe(false);
  });

  it("covers checkout's way back too", async () => {
    const { grantBillingPass, takeBillingPass } = await load();
    grantBillingPass(1_000, PIN);
    expect(takeBillingPass("#/subscription?checkout=cancelled", PIN, 2_000)).toBe(true);
  });

  it("asks for the PIN when the trip took longer than the pass lasts", async () => {
    const { BILLING_PASS_MS, grantBillingPass, takeBillingPass } = await load();
    grantBillingPass(1_000, PIN);
    expect(takeBillingPass("#/subscription", PIN, 1_000 + BILLING_PASS_MS + 1)).toBe(false);
  });

  it("asks for the PIN on any other page, and uses the pass up anyway", async () => {
    const { grantBillingPass, takeBillingPass } = await load();
    grantBillingPass(1_000, PIN);
    expect(takeBillingPass("#/reports", PIN, 2_000)).toBe(false);
    expect(sessionStorage.getItem("gradelings.billing-pass")).toBeNull();
  });

  it("asks for the PIN when nobody left for Stripe, or the clock went backwards", async () => {
    expect((await load()).takeBillingPass("#/subscription", PIN, 2_000)).toBe(false);
    const { grantBillingPass, takeBillingPass } = await load();
    grantBillingPass(5_000, PIN);
    expect(takeBillingPass("#/subscription", PIN, 4_000)).toBe(false);
  });

  it("rejects a pass forged without the device PIN hash", async () => {
    const { grantBillingPass, takeBillingPass } = await load();
    grantBillingPass(1_000, PIN);
    expect(takeBillingPass("#/subscription", "wrong-pin", 2_000)).toBe(false);
  });

  it("rejects a bare timestamp with no signature", async () => {
    sessionStorage.setItem("gradelings.billing-pass", "1000");
    const { takeBillingPass } = await load();
    expect(takeBillingPass("#/subscription", PIN, 2_000)).toBe(false);
  });
});