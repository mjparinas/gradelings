import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { ACTIVITY_DAYS, describeActivity } from "@/lib/accountActivity";

// Who did what on a family's account, recorded by the real routes against a temp SQLite file.

const dir = mkdtempSync(join(tmpdir(), "gradelings-activity-"));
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
let activity: typeof import("./activity");
let signup: Handler, login: Handler, logout: Handler, sync: Handler;

const IPAD = "Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 Version/17.0 Safari/604.1";
const PC = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36";
let n = 0;
const req = (path: string, body: unknown, cookie?: string, agent = IPAD) =>
  new Request(`http://localhost${path}`, { method: "POST", headers: { "content-type": "application/json", "user-agent": agent, "x-forwarded-for": `10.7.0.${++n % 250}`, ...(cookie ? { cookie } : {}) }, body: JSON.stringify(body) });
const cookieOf = (res: Response) => (res.headers.get("set-cookie") ?? "").split(";")[0];
const kid = (id: string, updatedAt: number, extra = {}) => ({ id, name: "Maya", grade: "3", framework: "us-fl", avatar: "ollie", colour: "#fff", createdAt: 1, updatedAt, ...extra });

async function family() {
  const email = `act${++n}@example.com`;
  const cookie = cookieOf(await signup(req("/api/auth/signup/", { email, password: "correct horse" })));
  const id = (await dbm.query<{ family_id: string }>("SELECT family_id FROM parents WHERE email = ?", [email]))[0].family_id;
  // A US family's children are only stored with consent.
  await dbm.run("UPDATE families SET country = 'US', consent_at = 1, consent_version = 'x' WHERE id = ?", [id]);
  return { email, cookie, id };
}

beforeAll(async () => {
  dbm = await import("@/server/db");
  activity = await import("./activity");
  signup = (await import("@/server/testing/signupWithSession")).POST;
  login = (await import("@/app/api/auth/login/route")).POST;
  logout = (await import("@/app/api/auth/logout/route")).POST;
  sync = (await import("@/app/api/sync/route")).POST;
});

describe("recording", () => {
  it("says which adult, on which kind of device, changed what about a child", async () => {
    const f = await family();
    const pc = cookieOf(await login(req("/api/auth/login/", { email: f.email, password: "correct horse" }, undefined, PC)));
    const id = `k${n}`;
    await sync(req("/api/sync/", { profiles: [kid(id, 1000)] }, f.cookie));
    await sync(req("/api/sync/", { profiles: [kid(id, 2000, { framework: "ca-bc", grade: "4" })] }, pc, PC));
    // A new buddy is not worth an entry.
    await sync(req("/api/sync/", { profiles: [kid(id, 3000, { framework: "ca-bc", grade: "4", avatar: "ruby" })] }, pc, PC));
    await sync(req("/api/sync/", { profiles: [kid(id, 4000, { deleted: true })] }, f.cookie));
    await logout(req("/api/auth/logout/", {}, pc, PC));

    const list = await activity.familyActivity(f.id, new Map([[id, "Maya"]]));
    const said = list.map(describeActivity);
    expect(said).toHaveLength(5);
    expect(said).toEqual(expect.arrayContaining([expect.stringMatching(/^Signed in with a password/), "Added Maya", "Changed Maya's details: grade from Grade 3 to Grade 4, curriculum from Florida to British Columbia", "Removed Maya", "Signed out"]));
    const changed = list.find((e) => e.action === "child-changed")!;
    expect(changed.who).toBe(f.email);
    expect(changed.device).toMatch(/Windows/);
    expect(list.find((e) => e.action === "child-removed")!.device).toMatch(/iPad/);
    // Two sign-ins on the same kind of device can still be told apart.
    expect(changed.session).toMatch(/^\w{4}$/);
    expect(changed.session).toBe(list.find((e) => e.action === "signed-in")!.session);
  });

  it("keeps no name, address or location in the table", async () => {
    const f = await family();
    await sync(req("/api/sync/", { profiles: [kid(`k${++n}`, 1000)] }, f.cookie));
    const rows = JSON.stringify(await dbm.query("SELECT * FROM account_activity WHERE family_id = ?", [f.id]));
    expect(rows).not.toMatch(/Maya|example\.com|10\.7\.0/);
  });

  it("never records a class student", async () => {
    await dbm.run("INSERT INTO families (id, plan, created_at, updated_at, trial_ends_at) VALUES ('fs', 'premium', 1, 1, 1)");
    await dbm.run("INSERT INTO parents (id, family_id, email, password_hash, created_at, role) VALUES ('ps', 'fs', 's@student', '!', 1, 'student')");
    const auth = await import("./auth");
    const r = req("/api/students/login/", {});
    const cookie = auth.sessionCookie((await auth.createSession("ps", "fs", r)).token, 60).split(";")[0];
    await logout(req("/api/auth/logout/", {}, cookie));
    expect(await dbm.query("SELECT 1 FROM account_activity WHERE family_id = 'fs'")).toHaveLength(0);
  });

  it("never stops what the person was doing when it can't be written", async () => {
    const quiet = vi.spyOn(console, "error").mockImplementation(() => undefined);
    await expect(activity.recordActivity(req("/x/", {}), { familyId: undefined as unknown as string, parentId: null }, "signed-out")).resolves.toBeUndefined();
    quiet.mockRestore();
  });
});

describe("reading", () => {
  it("mixes in what staff did, newest first, and leaves out their looks at the page and the family's own log lines", async () => {
    const f = await family();
    await dbm.run("DELETE FROM account_activity WHERE family_id = ?", [f.id]);
    await dbm.run("INSERT INTO account_activity (family_id, parent_id, at, action) VALUES (?, 'left-long-ago', 50, 'child-removed')", [f.id]);
    for (const [at, who, action] of [[10, "owner@example.com", "child.reset"], [20, "owner@example.com", "user.view"], [30, activity.BY_FAMILY[0], "account.delete"], [60, "owner@example.com", "account.restore"]] as const)
      await dbm.run("INSERT INTO admin_audit (at, admin, action, target, detail) VALUES (?, ?, ?, ?, ?)", [at, who, action, f.id, action === "child.reset" ? JSON.stringify({ profileId: "k", events: 9 }) : null]);
    const list = await activity.familyActivity(f.id, new Map([["k", "Maya"]]));
    expect(list.map((e) => [describeActivity(e), e.who, e.staff])).toEqual([
      ["Restored the account", "owner@example.com", true],
      ["Removed a child", null, false],
      ["Reset Maya's progress", "owner@example.com", true],
    ]);
    expect(await activity.familyActivity(f.id, new Map(), 1)).toHaveLength(1);
  });

  it("forgets entries after a year", async () => {
    const now = Date.now();
    for (const [id, age] of [["old", ACTIVITY_DAYS + 1], ["new", ACTIVITY_DAYS - 1]] as const) await dbm.run("INSERT INTO account_activity (family_id, at, action) VALUES (?, ?, 'signed-in')", [`prune-${id}`, now - age * 86_400_000]);
    await activity.pruneActivity(now);
    expect(await dbm.query("SELECT family_id FROM account_activity WHERE family_id LIKE 'prune-%'")).toEqual([{ family_id: "prune-new" }]);
  });
});
