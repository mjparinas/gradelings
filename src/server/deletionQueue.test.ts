import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { DELETE_GRACE_DAYS, DELETE_PHRASE } from "@/lib/accountDeletion";

// A deleted account is locked, kept, and erased days later unless an admin brings it back. The real routes run
// against a temp SQLite file with a pretend Stripe.

const dir = mkdtempSync(join(tmpdir(), "gradelings-queue-"));
process.env.DATABASE_URL = `file:${join(dir, "test.db")}`;
afterAll(async () => {
  (await dbm?.db())?.close();
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // @libsql/client holds its SQLite file handle until GC on Windows.
  }
});

type Handler = (req: Request) => Promise<Response>;
let dbm: typeof import("@/server/db");
let queue: typeof import("./deletionQueue");
let email: typeof import("@/server/email");
let signup: Handler, login: Handler, me: Handler, sync: Handler, account: Handler, forgot: Handler;

const DAY = 86_400_000;
const ORIGIN = "http://localhost";
let n = 0;
const req = (path: string, method: string, body?: unknown, cookie?: string) =>
  new Request(`${ORIGIN}${path}`, { method, headers: { "content-type": "application/json", "user-agent": "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)", "x-forwarded-for": `10.9.${Math.floor(++n / 250)}.${n % 250}`, ...(cookie ? { cookie } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
const PASSWORD = "correct horse";

async function family() {
  const address = `q${++n}@example.com`;
  const res = await signup(req("/api/auth/signup/", "POST", { email: address, password: PASSWORD }));
  const cookie = (res.headers.get("set-cookie") ?? "").split(";")[0];
  await dbm.run("UPDATE parents SET email_verified_at = 1 WHERE email = ?", [address]);
  const row = (await dbm.query<{ id: string; family_id: string }>("SELECT id, family_id FROM parents WHERE email = ?", [address]))[0];
  const kid = `kid-${n}`;
  await sync(req("/api/sync/", "POST", { profiles: [{ id: kid, name: "Maya", grade: "3", framework: "ca-bc", avatar: "ollie", colour: "#fff", createdAt: 1, updatedAt: 1000 }], events: [{ id: `ev-${kid}`, profileId: kid, type: "answer", t: Date.now() - 1000 }] }, cookie));
  return { email: address, cookie, id: row.family_id, parentId: row.id, kid };
}
const del = (cookie: string, body: Record<string, unknown> = {}) => account(req("/api/account/", "DELETE", { phrase: DELETE_PHRASE, password: PASSWORD, ...body }, cookie));
const signIn = (address: string) => login(req("/api/auth/login/", "POST", { email: address, password: PASSWORD }));
const mailTo = (address: string) => email.outbox().filter((m) => m.to === address);
const countOf = async (table: string, id: string) => (await dbm.query(`SELECT 1 FROM ${table} WHERE family_id = ?`, [id])).length;

/** A pretend Stripe holding one customer's subscriptions; `down` makes every call fail. */
function stripe(subs: { id: string; status: string; cancel_at_period_end: boolean }[]) {
  process.env.STRIPE_SECRET_KEY = "sk_test_queue";
  const state = { subs, down: false };
  vi.stubGlobal("fetch", async (url: string, init?: RequestInit) => {
    if (state.down) return new Response(JSON.stringify({ error: { message: "down" } }), { status: 500 });
    const id = /subscriptions\/([^?/]+)/.exec(url)?.[1];
    const sub = state.subs.find((s) => s.id === id);
    if (init?.method === "DELETE" && sub) sub.status = "canceled";
    if (init?.method === "POST" && sub) sub.cancel_at_period_end = String(init.body).includes("cancel_at_period_end=true");
    const end = Math.floor(Date.now() / 1000) + 20 * 86_400;
    const full = (s: (typeof subs)[number]) => ({ ...s, current_period_end: end, items: { data: [{ current_period_end: end }] } });
    return new Response(JSON.stringify(id ? full(sub!) : { data: state.subs.map(full), has_more: false }));
  });
  return state;
}

beforeAll(async () => {
  dbm = await import("@/server/db");
  queue = await import("./deletionQueue");
  email = await import("@/server/email");
  signup = (await import("@/server/testing/signupWithSession")).POST;
  login = (await import("@/app/api/auth/login/route")).POST;
  me = (await import("@/app/api/auth/me/route")).GET;
  sync = (await import("@/app/api/sync/route")).POST;
  account = (await import("@/app/api/account/route")).DELETE;
  forgot = (await import("@/app/api/auth/forgot/route")).POST;
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  delete process.env.STRIPE_SECRET_KEY;
});

describe("deleting an account", () => {
  it("needs the phrase typed as well as the password", async () => {
    const f = await family();
    for (const phrase of [undefined, "", "delete", "yes", 1]) expect((await del(f.cookie, { phrase })).status).toBe(400);
    expect((await me(req("/api/auth/me/", "GET", undefined, f.cookie))).status).toBe(200);
    const g = await family();
    expect((await del(g.cookie, { password: "wrong wrong" })).status).toBe(403);
    expect((await del(g.cookie, { phrase: "  Delete  MY account. " })).status).toBe(200);
  });

  it("locks the account at once and keeps everything in it", async () => {
    const f = await family();
    const other = await signIn(f.email);
    const res = await del(f.cookie);
    const { eraseAt } = (await res.json()) as { eraseAt: number };
    expect(Math.round((eraseAt - Date.now()) / DAY)).toBe(DELETE_GRACE_DAYS);

    for (const c of [f.cookie, (other.headers.get("set-cookie") ?? "").split(";")[0]]) expect((await me(req("/api/auth/me/", "GET", undefined, c))).status).toBe(401);
    for (const t of ["profiles", "events", "parents"]) expect(await countOf(t, f.id), t).toBe(1);

    // The right password is told what happened; a wrong one learns nothing.
    const again = await signIn(f.email);
    expect(again.status).toBe(403);
    expect((await again.json()).error).toContain("will be erased for good on");
    const wrong = await login(req("/api/auth/login/", "POST", { email: f.email, password: "not this one" }));
    expect((await wrong.json()).error).not.toContain("erased");
  });

  it("says by email what was used to delete it, when it will be erased and how to get it back", async () => {
    const f = await family();
    await del(f.cookie);
    const mail = mailTo(f.email).at(-1)!;
    expect(mail.subject).toMatch(/will be erased on/);
    expect(mail.text).toMatch(/iPad/);
    expect(mail.text).toMatch(/we'll bring it all back/);
    expect(mail.text).not.toContain("Maya");
  });

  it("can't be got back into with a password reset", async () => {
    const f = await family();
    await del(f.cookie);
    await forgot(req("/api/auth/forgot/", "POST", { email: f.email }));
    expect(mailTo(f.email).at(-1)!.subject).toMatch(/^About your/);
    expect(await dbm.query("SELECT 1 FROM auth_tokens WHERE parent_id = ?", [f.parentId])).toHaveLength(0);
  });

  it("sends a locked account none of our automatic emails", async () => {
    const f = await family();
    await del(f.cookie);
    const before = mailTo(f.email).length;
    expect(await email.sendEmail({ to: f.email, subject: "Weekly", text: "x", html: "x", kind: "weekly" })).toMatchObject({ ok: false });
    expect(mailTo(f.email)).toHaveLength(before);
  });

  it("writes to the change log without an email or a name", async () => {
    const f = await family();
    await del(f.cookie);
    const log = await dbm.query<{ admin: string; action: string; detail: string }>("SELECT admin, action, detail FROM admin_audit WHERE target = ?", [f.id]);
    expect(log.map((l) => [l.admin, l.action])).toEqual([[queue.SELF, "account.delete"]]);
    expect(JSON.parse(log[0].detail)).toMatchObject({ children: 1, events: 1 });
    expect(JSON.stringify(log)).not.toMatch(/Maya|example\.com/);
  });
});

describe("the subscription", () => {
  it("stops renewing on delete and renews again when restored", async () => {
    const f = await family();
    await dbm.run("UPDATE families SET stripe_customer = ? WHERE id = ?", [`cus-${f.id}`, f.id]);
    const s = stripe([{ id: "sub_a", status: "active", cancel_at_period_end: false }]);
    expect((await del(f.cookie)).status).toBe(200);
    expect(s.subs[0]).toMatchObject({ status: "active", cancel_at_period_end: true });
    expect(await queue.restoreAccount(f.id, "owner@example.com", ORIGIN)).toEqual({ renewing: 1, planEnded: false });
    expect(s.subs[0].cancel_at_period_end).toBe(false);
  });

  it("leaves one the parent had already cancelled as it was", async () => {
    const f = await family();
    await dbm.run("UPDATE families SET stripe_customer = ? WHERE id = ?", [`cus-${f.id}`, f.id]);
    const s = stripe([{ id: "sub_b", status: "active", cancel_at_period_end: true }]);
    await del(f.cookie);
    expect(await queue.restoreAccount(f.id, "owner@example.com", ORIGIN)).toEqual({ renewing: 0, planEnded: false });
    expect(s.subs[0].cancel_at_period_end).toBe(true);
  });

  it("is cancelled for good when the account is erased", async () => {
    const f = await family();
    await dbm.run("UPDATE families SET stripe_customer = ? WHERE id = ?", [`cus-${f.id}`, f.id]);
    const s = stripe([{ id: "sub_c", status: "active", cancel_at_period_end: false }]);
    await del(f.cookie);
    expect(await queue.eraseAccount(f.id, "owner@example.com", ORIGIN)).toBe(true);
    expect(s.subs[0].status).toBe("canceled");
  });

  it("changes nothing when Stripe can't be reached, for deleting, restoring and erasing", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const f = await family();
    await dbm.run("UPDATE families SET stripe_customer = ? WHERE id = ?", [`cus-${f.id}`, f.id]);
    const s = stripe([{ id: "sub_d", status: "active", cancel_at_period_end: false }]);
    s.down = true;
    expect((await del(f.cookie)).status).toBe(502);
    expect((await me(req("/api/auth/me/", "GET", undefined, f.cookie))).status).toBe(200);
    s.down = false;
    expect((await del(f.cookie)).status).toBe(200);
    s.down = true;
    await expect(queue.restoreAccount(f.id, "owner@example.com", ORIGIN)).rejects.toThrow();
    await expect(queue.eraseAccount(f.id, "owner@example.com", ORIGIN)).rejects.toThrow();
    expect(await queue.deletionDate(f.id)).not.toBeNull();
    expect(await countOf("events", f.id)).toBe(1);
  });
});

describe("restoring", () => {
  it("lets the family sign in again with everything as it was", async () => {
    const f = await family();
    await del(f.cookie);
    await queue.restoreAccount(f.id, "owner@example.com", ORIGIN);
    const back = await signIn(f.email);
    expect(back.status).toBe(200);
    const down = await (await sync(req("/api/sync/", "POST", { cursor: 0 }, (back.headers.get("set-cookie") ?? "").split(";")[0]))).json();
    expect(down.profiles.map((p: { name: string }) => p.name)).toEqual(["Maya"]);
    expect(down.events).toHaveLength(1);
    expect(mailTo(f.email).some((m) => /is back/.test(m.subject))).toBe(true);
    // Not erased when the old date comes round.
    await queue.eraseDue(ORIGIN, Date.now() + 30 * DAY);
    expect(await countOf("events", f.id)).toBe(1);
  });

  it("does nothing for an account that isn't deleted", async () => {
    const f = await family();
    expect(await queue.restoreAccount(f.id, "owner@example.com", ORIGIN)).toBeNull();
    expect(await queue.eraseAccount(f.id, "owner@example.com", ORIGIN)).toBe(false);
    expect(await countOf("events", f.id)).toBe(1);
  });
});

describe("erasing when the time is up", () => {
  it("waits the full time, then erases that family only", async () => {
    const [gone, stays] = [await family(), await family()];
    const { eraseAt } = (await (await del(gone.cookie)).json()) as { eraseAt: number };
    await queue.eraseDue(ORIGIN, eraseAt - 1);
    expect(await countOf("events", gone.id)).toBe(1);
    await queue.eraseDue(ORIGIN, eraseAt);
    for (const t of ["profiles", "events", "parents", "account_activity"]) expect(await countOf(t, gone.id), t).toBe(0);
    expect(await countOf("events", stays.id)).toBe(1);
    expect(mailTo(gone.email).at(-1)!.subject).toMatch(/has been erased/);
  });

  it("keeps an account it couldn't erase for the next day, and carries on with the others", async () => {
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    const [stuck, fine] = [await family(), await family()];
    await dbm.run("UPDATE families SET delete_at = 5, deleted_at = 1, stripe_customer = 'cus-stuck' WHERE id = ?", [stuck.id]);
    await dbm.run("UPDATE families SET delete_at = 6, deleted_at = 1 WHERE id = ?", [fine.id]);
    const s = stripe([{ id: "sub_e", status: "active", cancel_at_period_end: true }]);
    s.down = true;
    expect((await queue.eraseDue(ORIGIN, 10)).erased).toBe(1);
    expect(await countOf("events", stuck.id)).toBe(1);
    expect(await countOf("events", fine.id)).toBe(0);
    s.down = false;
    expect((await queue.eraseDue(ORIGIN, 10)).erased).toBe(1);
    expect(await countOf("events", stuck.id)).toBe(0);
  });
});
