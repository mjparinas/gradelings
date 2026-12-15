// The parent PIN gate relocks on every full page load. Going to Stripe (checkout or the billing portal) and
// back is a full page load, but the parent has only just typed the PIN, so the trip back skips the gate once.
// The pass is kept in sessionStorage (this tab only), lasts BILLING_PASS_MS and is used up on return.

const KEY = "gradelings.billing-pass";
/** How long after leaving for Stripe the way back skips the PIN. */
export const BILLING_PASS_MS = 30 * 60_000;

function fnv1a(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

function digest(pinHash: string | null | undefined, at: number): string {
  return fnv1a(`${pinHash ?? ""}:${at}:gradelings-billing`);
}

function storage(): Storage | null {
  try {
    return typeof window === "undefined" ? null : window.sessionStorage;
  } catch {
    return null;
  }
}

/** Called just before the page leaves for Stripe. */
export function grantBillingPass(now = Date.now(), pinHash?: string | null) {
  try {
    storage()?.setItem(KEY, `${now}.${digest(pinHash, now)}`);
  } catch {
    // Private mode or full storage: the parent types the PIN again on return, as before.
  }
}

let taken: boolean | undefined;

/**
 * True when this page load is the way back from Stripe, opened soon enough after leaving. The pass is used up by the
 * first call; later calls in the same page load give the same answer, so a render that runs twice agrees with itself.
 */
export function takeBillingPass(hash: string, pinHash?: string | null, now = Date.now()): boolean {
  if (taken !== undefined) return taken;
  const s = storage();
  if (!s) return false;
  let raw: string | null;
  try {
    raw = s.getItem(KEY);
    s.removeItem(KEY);
  } catch {
    return false;
  }
  if (!raw) {
    taken = false;
    return false;
  }
  const dot = raw.indexOf(".");
  if (dot < 0) {
    taken = false;
    return false;
  }
  const at = Number(raw.slice(0, dot));
  const sig = raw.slice(dot + 1);
  const ok = hash.startsWith("#/subscription") && at > 0 && now >= at && now - at <= BILLING_PASS_MS && sig === digest(pinHash, at);
  taken = ok;
  return taken;
}
