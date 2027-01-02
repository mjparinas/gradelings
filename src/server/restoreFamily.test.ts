import { createClient, type Client } from "@libsql/client";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { readOnly } from "../../scripts/restore-check.mjs";
import { applyRestore, checkDatabase, copyName, describePlan, planRestore, turso, verifyRestore } from "../../scripts/restore-family.mjs";

const dir = mkdtempSync(join(tmpdir(), "restore-family-"));
process.env.DATABASE_URL = `file:${join(dir, "schema.db")}`;
const opened: Client[] = [];
afterAll(() => {
  for (const c of opened) c.close();
  try {
    rmSync(dir, { recursive: true, force: true });
  } catch {
    // @libsql/client holds its SQLite file handle until GC on Windows.
  }
});

const NOW = Date.UTC(2027, 0, 2, 12);
const DAY = 86_400_000;
const EMAIL = "parent@example.com";
let n = 0;
let source: Client;
let target: Client;

beforeAll(async () => {
  const { db } = await import("./db");
  const schema = await db();
  opened.push(schema);
  await schema.execute(`VACUUM INTO '${join(dir, "empty.db").replaceAll("\\", "/")}'`);
});

beforeEach(() => {
  const open = (name: string) => {
    copyFileSync(join(dir, "empty.db"), join(dir, name));
    const c = createClient({ url: `file:${join(dir, name)}` });
    opened.push(c);
    return c;
  };
  n++;
  source = open(`source${n}.db`);
  target = open(`target${n}.db`);
});

interface Kid {
  id: string;
  name: string;
  events?: string[];
  profile?: Record<string, unknown>;
  settings?: Record<string, unknown>;
}

async function family(db: Client, id: string, email: string, kids: Kid[], fam: Record<string, string | number | null> = {}) {
  const row = { id, created_at: 1, trial_ends_at: 2, updated_at: 3, ...fam };
  await db.execute({ sql: `INSERT INTO families (${Object.keys(row).join(",")}) VALUES (${Object.keys(row).map(() => "?").join(",")})`, args: Object.values(row) });
  await db.execute({ sql: "INSERT INTO parents (id, family_id, email, password_hash, created_at, email_verified_at) VALUES (?, ?, ?, 'scrypt$x', 1, 1)", args: [`p-${id}`, id, email] });
  for (const k of kids) {
    const data = { id: k.id, name: k.name, grade: "3", framework: "us-fl", avatar: "ollie", colour: "#fff", createdAt: 1, updatedAt: 10, ...k.profile };
    await db.execute({ sql: "INSERT INTO profiles (id, family_id, data, updated_at) VALUES (?, ?, ?, 10)", args: [k.id, id, JSON.stringify(data)] });
    if (k.settings) await db.execute({ sql: "INSERT INTO child_settings (profile_id, family_id, data, updated_at) VALUES (?, ?, ?, 10)", args: [k.id, id, JSON.stringify({ profileId: k.id, updatedAt: 10, ...k.settings })] });
    for (const [i, e] of (k.events ?? []).entries()) {
      await db.execute({ sql: "INSERT INTO events (id, family_id, profile_id, t, data) VALUES (?, ?, ?, ?, ?)", args: [e, id, k.id, 1000 + i, JSON.stringify({ id: e, profileId: k.id, t: 1000 + i, type: "answer" })] });
    }
  }
}

const all = async (db: Client, sql: string, args: string[] = []) => (await db.execute({ sql, args })).rows;
const kid = async (id: string) => JSON.parse(String((await all(target, "SELECT data FROM profiles WHERE id = ?", [id]))[0].data));
const restore = async (opts: { ignoreClasses?: boolean } = {}) => {
  const from = readOnly(source);
  const plan = await planRestore(from, target, { email: EMAIL, now: NOW, ...opts });
  const done = await applyRestore(from, target, plan);
  return { plan, done, problems: await verifyRestore(from, target, plan) };
};

describe("restore one family from a copy", () => {
  it("merges old practice into the children of the current account, matched by first name", async () => {
    const many = Array.from({ length: 450 }, (_, i) => `a${i}`);
    await family(source, "old", EMAIL, [{ id: "o1", name: "Ana", events: many, profile: { companion: "fox", room: { wall: "room-sky" } }, settings: { sound: false } }, { id: "o2", name: "Ben", events: ["b1"] }, { id: "o3", name: "Gone", profile: { deleted: true } }], {
      plan: "premium",
      stripe_customer: "cus_1",
      current_period_end: NOW + 25 * DAY,
      country: "US",
      consent_at: 1,
    });
    await family(target, "new", EMAIL, [{ id: "n2", name: " ben ", profile: { framework: "ca-bc" } }, { id: "n1", name: "ana", profile: { resetAt: 5000, companion: "owl" } }], { country: "US", consent_at: 1, trial_ends_at: NOW + DAY });
    await family(target, "other", "someone@example.com", [{ id: "x1", name: "Ana", events: ["x"] }]);
    await target.execute("INSERT INTO family_event_counts (family_id, n, counted_at) VALUES ('new', 0, 1)");
    await source.execute("INSERT INTO payments (id, family_id, amount, currency, paid_at) VALUES ('in_1', 'old', 1499, 'usd', 1)");
    await target.execute("INSERT INTO payments (id, family_id, amount, currency, paid_at) VALUES ('in_1', NULL, 1499, 'usd', 1), ('in_2', NULL, 1, 'usd', 1)");

    const { plan, done, problems } = await restore();
    expect(plan.mode).toBe("merge");
    expect(done.events).toBe(451);
    expect(problems).toEqual([]);
    const mine = await all(target, "SELECT id, family_id, data FROM events WHERE profile_id = 'n1'");
    expect(mine).toHaveLength(450);
    expect(mine.every((e) => e.family_id === "new" && JSON.parse(String(e.data)).profileId === "n1")).toBe(true);
    // The current child stays who they are, gets their look back, and no reset hides the practice.
    const ana = await kid("n1");
    expect(ana).toMatchObject({ id: "n1", name: "ana", companion: "fox", room: { wall: "room-sky" }, updatedAt: NOW });
    expect(ana).not.toHaveProperty("resetAt");
    expect((await kid("n2")).framework).toBe("ca-bc");
    expect(JSON.parse(String((await all(target, "SELECT data FROM child_settings WHERE profile_id = 'n1'"))[0].data))).toMatchObject({ profileId: "n1", sound: false, updatedAt: NOW });
    expect((await all(target, "SELECT stripe_customer, access_until, trial_ends_at FROM families WHERE id = 'new'"))[0]).toMatchObject({ stripe_customer: "cus_1", access_until: NOW + 25 * DAY, trial_ends_at: NOW + DAY });
    expect((await all(target, "SELECT id FROM payments WHERE family_id = 'new'")).map((r) => r.id)).toEqual(["in_1"]);
    expect(await all(target, "SELECT 1 FROM family_event_counts WHERE family_id = 'new'")).toHaveLength(0);
    expect((await all(target, "SELECT target FROM admin_audit WHERE action = 'user.restore-from-backup'")).map((r) => r.target)).toEqual(["new"]);
    // Nobody else is touched, and the long-deleted child stays gone.
    expect(await all(target, "SELECT 1 FROM events WHERE family_id = 'other'")).toHaveLength(1);
    expect(await all(target, "SELECT 1 FROM profiles WHERE id = 'o3'")).toHaveLength(0);
  });

  it("previews without writing and without naming a child", async () => {
    await family(source, "old", EMAIL, [{ id: "o1", name: "Secretname", events: ["a"] }]);
    await family(target, "new", EMAIL, [{ id: "n1", name: "Secretname", profile: { framework: "ca-bc", grade: "4" } }]);
    const plan = await planRestore(readOnly(source), readOnly(target), { email: " Parent@Example.com ", now: NOW });
    const text = describePlan(plan).join("\n");
    expect(text).toContain("1 events");
    expect(text).toMatch(/follows ca-bc now and followed us-fl before/);
    expect(text).toMatch(/grade 4 now and was in grade 3/);
    expect(text.toLowerCase()).not.toContain("secretname");
    expect(await all(target, "SELECT 1 FROM events")).toHaveLength(0);
  });

  it("adds nothing twice, and keeps the look of a child who has practised since", async () => {
    await family(source, "old", EMAIL, [{ id: "o1", name: "Ana", events: ["a", "b"], profile: { companion: "fox" } }]);
    await family(target, "new", EMAIL, [{ id: "n1", name: "Ana", events: ["fresh"], profile: { companion: "owl" } }]);
    expect((await restore()).done.events).toBe(2);
    expect((await restore()).done.events).toBe(0);
    expect(await all(target, "SELECT 1 FROM events WHERE profile_id = 'n1'")).toHaveLength(3);
    expect((await kid("n1")).companion).toBe("owl");
  });

  it("adds a child who isn't in the account, and never guesses between two with one name", async () => {
    await family(source, "old", EMAIL, [{ id: "o1", name: "Sam", events: ["a"] }, { id: "o2", name: "Sam", events: ["b"] }]);
    await family(target, "new", EMAIL, [{ id: "n1", name: "Sam" }]);
    const { plan } = await restore();
    expect(plan.warnings.filter((w: string) => /added as a separate child/.test(w))).toHaveLength(2);
    expect((await all(target, "SELECT id FROM profiles WHERE family_id = 'new' ORDER BY id")).map((r) => r.id)).toEqual(["n1", "o1", "o2"]);
  });

  it("refuses more than five children", async () => {
    await family(source, "old", EMAIL, ["1", "2", "3"].map((i) => ({ id: `o${i}`, name: `Old ${i}` })));
    await family(target, "new", EMAIL, ["1", "2", "3"].map((i) => ({ id: `n${i}`, name: `New ${i}` })));
    await expect(planRestore(source, target, { email: EMAIL })).rejects.toThrow(/would have 6 children/);
  });

  it("puts a practice reset in the same account back, keeping the child", async () => {
    await family(source, "fam", EMAIL, [{ id: "k1", name: "Ana", events: ["a", "b"] }]);
    await family(target, "fam", EMAIL, [{ id: "k1", name: "Anna", events: ["c"], profile: { resetAt: 9999 } }]);
    expect((await restore()).done.events).toBe(2);
    expect(await kid("k1")).toMatchObject({ name: "Anna" });
    expect(await kid("k1")).not.toHaveProperty("resetAt");
  });

  it("puts a whole family back when nobody has the email now", async () => {
    await family(source, "old", EMAIL, [{ id: "o1", name: "Ana", events: ["a"], settings: { sound: true } }], { plan: "premium", current_period_end: NOW + DAY, subscription_status: "active", deleted_at: 5, delete_at: 6 });
    const { plan, problems } = await restore();
    expect(plan.mode).toBe("recreate");
    expect(problems).toEqual([]);
    expect((await all(target, "SELECT id, family_id, password_hash FROM parents WHERE email = ?", [EMAIL]))[0]).toMatchObject({ family_id: "old", password_hash: "scrypt$x" });
    // The subscription is over, so the paid time left is free access; and the account isn't waiting to be deleted again.
    expect((await all(target, "SELECT plan, subscription_status, access_until, deleted_at, delete_at FROM families WHERE id = 'old'"))[0]).toMatchObject({ plan: "free", subscription_status: "canceled", access_until: NOW + DAY, deleted_at: null, delete_at: null });
    expect(await all(target, "SELECT 1 FROM child_settings WHERE profile_id = 'o1'")).toHaveLength(1);
  });

  it("stops for a US family without consent, a teacher's classes, an unknown email and the wrong database", async () => {
    await family(source, "old", EMAIL, [{ id: "o1", name: "Ana" }]);
    await family(target, "new", EMAIL, [], { country: "US" });
    await expect(planRestore(source, target, { email: EMAIL })).rejects.toThrow(/consent notice/);
    await expect(planRestore(source, target, { email: "nobody@example.com" })).rejects.toThrow(/No account with that email/);
    await source.execute("INSERT INTO classes (id, name, grade, owner_parent_id, join_code, created_at) VALUES ('c', 'C', '3', 'p-old', 'ABCDEF', 1)");
    await expect(planRestore(source, target, { email: EMAIL })).rejects.toThrow(/owned 1 class,.*--ignore-classes/);
    const wrong = createClient({ url: ":memory:" });
    await wrong.execute("CREATE TABLE users (id TEXT)");
    await expect(checkDatabase(wrong, "copy")).rejects.toThrow(/not a Gradelings database/);
  });

  it("doesn't hand practice or billing to an unconfirmed address, another adult or an email that changed families", async () => {
    await family(source, "old", EMAIL, [{ id: "k1", name: "Ana", events: ["e"] }]);
    await family(target, "new", EMAIL, []);
    await target.execute("UPDATE parents SET email_verified_at = NULL");
    await expect(restore()).rejects.toThrow(/verified family owner/);
    await target.execute("UPDATE parents SET email_verified_at = 1, family_role = 'adult'");
    await expect(restore()).rejects.toThrow(/verified family owner/);
    await target.execute("UPDATE parents SET family_role = 'owner'");
    await family(target, "old", "changed@example.com", []);
    await expect(restore()).rejects.toThrow(/original family still exists/);
    expect(await all(target, "SELECT id FROM events")).toEqual([]);
  });

  it("checks US consent before importing children into a new account with a default country", async () => {
    await family(source, "old", EMAIL, [{ id: "k1", name: "Ana", events: ["e"] }], { country: "US" });
    await expect(restore()).rejects.toThrow(/consent notice/);
    await source.execute("UPDATE families SET consent_at = 1");
    await family(target, "new", EMAIL, []);
    await expect(restore()).rejects.toThrow(/consent notice/);
    expect(await all(target, "SELECT id FROM profiles")).toEqual([]);
  });

  it("keeps copy names within Turso's 26 characters", () => {
    expect(copyName(new Date("2026-12-26T04:02:30Z"))).toBe("gl-restore-20261226t0402");
  });

  it("only removes a restore copy belonging to the chosen production database", async () => {
    const copy = copyName(new Date(NOW));
    const deleted: string[] = [];
    let parent = "another-app";
    const platform = turso({ TURSO_ORG: "test", TURSO_DB: "prod" }, async (url, init) => {
      const name = String(url).split("/").at(-1)!;
      if (init?.method === "DELETE") deleted.push(name);
      return Response.json({ database: name === "prod" ? { DbId: "app" } : { DbId: "copy", parent: { id: parent } } });
    });
    await expect(platform.remove("prod")).rejects.toThrow(/restore copy/);
    await expect(platform.remove(copy)).rejects.toThrow(/doesn't belong/);
    expect(deleted).toEqual([]);
    parent = "app";
    await platform.remove(copy);
    expect(deleted).toEqual([copy]);
  });
});
