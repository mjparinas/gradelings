import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

// "View as This Family" (src/server/viewAs.ts) runs for real against a temp SQLite file. What matters most is that the
// session can read what the family sees and change nothing, so every route in the app is tried with it.

const dir = mkdtempSync(join(tmpdir(), "gradelings-view-as-"));
process.env.DATABASE_URL = `file:${join(dir, "test.db")}`;
afterAll(async () => {
  (await dbm?.db())?.close();
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // @libsql/client holds its SQLite file handle until GC on Windows.
  }
});

const ADMIN = "owner@example.com";
type Handler = (req: Request, ctx?: unknown) => Promise<Response>;
type Mod = Partial<Record<"GET" | "POST" | "PUT" | "PATCH" | "DELETE", Handler>>;
let dbm: typeof import("@/server/db");
let auth: typeof import("@/server/auth");
let view: typeof import("./viewAs");
let open: Handler, sync: Handler, me: Handler, sessions: Handler, users: Handler;

let n = 0;
const req = (path: string, method = "GET", body?: unknown, cookie?: string) =>
  new Request(`http://localhost${path}`, { method, headers: { "content-type": "application/json", "user-agent": "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)", "x-forwarded-for": `10.8.0.${++n % 250}`, ...(cookie ? { cookie } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
const cookieOf = (res: Response) => (res.headers.get("set-cookie") ?? "").split(";")[0];

async function family(opts: { role?: string; email?: string; deleteAt?: number; type?: string } = {}) {
  const id = `fam-${++n}`;
  const email = opts.email ?? `${id}@example.com`;
  await dbm.run("INSERT INTO families (id, plan, created_at, updated_at, trial_ends_at, delete_at) VALUES (?, 'trial', 1, 1, ?, ?)", [id, Date.now() + 86_400_000, opts.deleteAt ?? null]);
  await dbm.run("INSERT INTO parents (id, family_id, email, password_hash, created_at, email_verified_at, role, account_type) VALUES (?, ?, ?, '!', 1, 1, ?, ?)", [`par-${id}`, id, email, opts.role ?? "parent", opts.type ?? "parent"]);
  const child = { id: `kid-${id}`, name: "Maya", grade: "3", framework: "ca-bc", avatar: "ollie", colour: "#fff", createdAt: 1, updatedAt: 1000 };
  await dbm.run("INSERT INTO profiles (id, family_id, data, updated_at) VALUES (?, ?, ?, 1000)", [child.id, id, JSON.stringify(child)]);
  await dbm.run("INSERT INTO events (id, family_id, profile_id, t, data) VALUES (?, ?, ?, 2000, ?)", [`ev-${id}`, id, child.id, JSON.stringify({ id: `ev-${id}`, profileId: child.id, type: "answer", t: 2000 })]);
  return { id, email, child };
}
async function viewing(familyId: string): Promise<string> {
  const made = await view.createViewToken(familyId, ADMIN, "testing");
  if ("error" in made) throw new Error(made.error);
  const res = await open(req("/api/auth/view-as/", "POST", { token: made.token }));
  expect(res.status).toBe(200);
  return cookieOf(res);
}
/** Every row in the database, apart from the request counters. */
async function everything(): Promise<Record<string, string>> {
  const names = (await dbm.query<{ name: string }>("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' AND name != 'rate_limits'")).map((t) => t.name);
  const out: Record<string, string> = {};
  for (const t of names) out[t] = JSON.stringify(await dbm.query(`SELECT * FROM "${t}"`));
  return out;
}

beforeAll(async () => {
  dbm = await import("@/server/db");
  auth = await import("@/server/auth");
  view = await import("./viewAs");
  open = (await import("@/app/api/auth/view-as/route")).POST;
  sync = (await import("@/app/api/sync/route")).POST;
  me = (await import("@/app/api/auth/me/route")).GET;
  sessions = (await import("@/app/api/auth/sessions/route")).GET;
  users = (await import("@/app/api/admin/users/route")).POST;
  await dbm.db();
}, 60_000);
beforeEach(() => {
  process.env.ADMIN_EMAILS = ADMIN;
  process.env.SUPPORT_EMAILS = "support@example.com";
  process.env.ADMIN_2FA = "optional";
});

describe("the link", () => {
  it("opens once, for a few minutes, and records who viewed and why", async () => {
    const f = await family();
    const made = (await view.createViewToken(f.id, ADMIN, "sync looks stuck")) as { token: string };
    const res = await open(req("/api/auth/view-as/", "POST", { token: made.token }));
    expect(await res.json()).toMatchObject({ email: f.email, teacher: false });
    expect(res.headers.get("set-cookie")).toMatch(/Max-Age=3600/);
    expect((await open(req("/api/auth/view-as/", "POST", { token: made.token }))).status).toBe(400);

    const log = await dbm.query<{ admin: string; action: string; detail: string | null }>("SELECT admin, action, detail FROM admin_audit WHERE target = ? ORDER BY id", [f.id]);
    expect(log.map((l) => [l.admin, l.action])).toEqual([[ADMIN, "user.view-as-link"], [ADMIN, "user.view-as"]]);
    expect(log[0].detail).toContain("sync looks stuck");

    const old = (await view.createViewToken(f.id, ADMIN, "again", Date.now() - view.VIEW_LINK_MS - 1)) as { token: string };
    expect((await open(req("/api/auth/view-as/", "POST", { token: old.token }))).status).toBe(400);
    for (const bad of ["", "nope", "x".repeat(500), 7, null]) expect((await open(req("/api/auth/view-as/", "POST", { token: bad }))).status).toBe(400);
  });

  it("replaces an earlier unused link", async () => {
    const f = await family();
    const first = (await view.createViewToken(f.id, ADMIN, "one")) as { token: string };
    const second = (await view.createViewToken(f.id, ADMIN, "two")) as { token: string };
    expect(await view.openView(first.token)).toBeNull();
    expect(await view.openView(second.token)).not.toBeNull();
  });

  it("is refused where someone is signed in, without using the link up", async () => {
    const [f, other] = [await family(), await family()];
    const { token } = await auth.createSession(`par-${other.id}`, other.id);
    const signedIn = auth.sessionCookie(token, 60).split(";")[0];
    const made = (await view.createViewToken(f.id, ADMIN, "testing")) as { token: string };
    expect((await open(req("/api/auth/view-as/", "POST", { token: made.token }, signedIn))).status).toBe(409);
    expect((await open(req("/api/auth/view-as/", "POST", { token: made.token }))).status).toBe(200);
  });

  it("is never made for staff, class students or a deleted account", async () => {
    for (const f of [await family({ email: "support@example.com" }), await family({ email: ADMIN }), await family({ role: "student" }), await family({ deleteAt: Date.now() + 1000 })]) {
      expect(await view.createViewToken(f.id, ADMIN, "testing")).toHaveProperty("error");
    }
    expect(await view.createViewToken("nobody", ADMIN, "testing")).toHaveProperty("error");
  });

  it("stops working when its admin is no longer one, or the account is deleted meanwhile", async () => {
    const [a, b] = [await family(), await family()];
    const made = (await view.createViewToken(a.id, ADMIN, "testing")) as { token: string };
    process.env.ADMIN_EMAILS = "new-owner@example.com";
    expect(await view.openView(made.token)).toBeNull();
    process.env.ADMIN_EMAILS = ADMIN;
    const locked = (await view.createViewToken(b.id, ADMIN, "testing")) as { token: string };
    await dbm.run("UPDATE families SET delete_at = 1 WHERE id = ?", [b.id]);
    expect(await view.openView(locked.token)).toBeNull();
  });

  it("is made only by an admin who says why", async () => {
    const f = await family();
    const as = async (email: string) => {
      const p = (await dbm.query<{ id: string; family_id: string }>("SELECT id, family_id FROM parents WHERE email = ?", [email]))[0];
      return auth.sessionCookie((await auth.createSession(p.id, p.family_id)).token, 60).split(";")[0];
    };
    const ask = async (cookie: string, reason?: string) => users(req("/api/admin/users/", "POST", { familyId: f.id, action: "view-as", reason }, cookie));
    const admin = await as(ADMIN);
    expect((await ask(admin)).status).toBe(400);
    expect((await ask(admin, " a ")).status).toBe(400);
    const made = await ask(admin, "can't see homework");
    expect(made.status).toBe(200);
    // The token sits after the #, so no server log ever has it.
    expect((await made.json()).url).toMatch(/\/account\/view-as\/#[\w-]{20,}$/);
    expect((await ask(await as("support@example.com"), "curious")).status).not.toBe(200);
    expect((await ask(await as(f.email), "curious")).status).toBe(404);
  });
});

describe("the view-only session", () => {
  it("sees what the family sees, and says it is view only", async () => {
    const f = await family();
    const cookie = await viewing(f.id);
    const who = await (await me(req("/api/auth/me/", "GET", undefined, cookie))).json();
    expect(who.family.account).toMatchObject({ email: f.email, viewOnly: true });
    const down = await (await sync(req("/api/sync/", "POST", { cursor: 0 }, cookie))).json();
    expect(down.profiles.map((p: { name: string }) => p.name)).toEqual(["Maya"]);
    expect(down.events).toHaveLength(1);
    expect(down.family.account.viewOnly).toBe(true);
  });

  it("syncs without storing anything, and clears what was sent so it isn't sent again", async () => {
    const f = await family();
    const cookie = await viewing(f.id);
    const before = await everything();
    const res = await sync(req("/api/sync/", "POST", {
      cursor: 0,
      profiles: [{ ...f.child, name: "Changed", updatedAt: Date.now() }, { ...f.child, id: "new-kid", updatedAt: Date.now() }, { ...f.child, deleted: true, updatedAt: Date.now() }],
      settings: [{ profileId: f.child.id, updatedAt: Date.now(), dailyGoalMinutes: 5 }],
      events: [{ id: "typed-by-admin", profileId: f.child.id, type: "answer", t: Date.now() }],
    }, cookie));
    expect(res.status).toBe(200);
    expect((await res.json()).accepted).toEqual(["typed-by-admin"]);
    expect(await everything()).toEqual(before);
  });

  it("changes nothing through any route in the app", async () => {
    vi.stubGlobal("fetch", async () => new Response("{}", { status: 503 }));
    vi.spyOn(console, "error").mockImplementation(() => undefined);
    try {
      const f = await family({ type: "teacher" });
      const cookie = await viewing(f.id);
      const routes = import.meta.glob<Mod>("../app/api/**/route.ts");
      // Signing out ends only this session; the daily jobs and other services' webhooks don't look at who is signed in.
      const names = Object.keys(routes).filter((p) => !/\/(auth\/logout|cron\/[^/]+|[^/]*\/?webhook[^/]*|webhooks\/[^/]+)\/route\.ts$/.test(p));
      expect(names.length).toBeGreaterThan(50);
      const body = { profileId: f.child.id, familyId: f.id, classId: "c", name: "X", grade: "3", framework: "ca-bc", email: "someone@example.com", enabled: true, kind: "parent", confirm: f.email, interval: "month", code: "FOUNDER", phrase: "delete my account" };
      let before = await everything();
      const wrote: string[] = [];
      for (const path of names) {
        const mod = await routes[path]();
        for (const method of ["GET", "POST", "PUT", "PATCH", "DELETE"] as const) {
          const handler = mod[method];
          // A sign-up, contact message or guest count needs no account at all, so it isn't something this session allows.
          if (!handler || (method !== "GET" && /\/(auth\/(signup|forgot|magic)|contact|guests\/seen)\/route\.ts$/.test(path))) continue;
          const url = path.replace("../app", "").replace("route.ts", "").replace(/\[[^\]]+\]/g, "x");
          await handler(req(url, method, method === "GET" ? undefined : body, cookie), { params: Promise.resolve({ token: "x", id: "x" }) }).catch(() => undefined);
          const after = await everything();
          const changed = Object.keys(after).filter((t) => after[t] !== before[t]);
          if (changed.length) wrote.push(`${method} ${url}: ${changed.join(", ")}`);
          before = after;
        }
      }
      expect(wrote).toEqual([]);
    } finally {
      vi.unstubAllGlobals();
      vi.restoreAllMocks();
    }
  }, 60_000);

  it("shows the family it was there, doesn't count as them signing in, and ends by itself", async () => {
    const f = await family();
    const cookie = await viewing(f.id);
    const { token } = await auth.createSession(`par-${f.id}`, f.id);
    const own = auth.sessionCookie(token, 60).split(";")[0];
    const list = (await (await sessions(req("/api/auth/sessions/", "GET", undefined, own))).json()).sessions as { device: string }[];
    expect(list.map((s) => s.device)).toContain("Our support team (view only)");
    expect(await dbm.query("SELECT 1 FROM account_activity WHERE family_id = ?", [f.id])).toHaveLength(0);

    await dbm.run("UPDATE sessions SET expires_at = 1 WHERE viewer IS NOT NULL AND family_id = ?", [f.id]);
    expect((await me(req("/api/auth/me/", "GET", undefined, cookie))).status).toBe(401);
  });
});
