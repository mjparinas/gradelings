// Puts one family's data back from a copy of the database, without touching any other family.
//
//   SOURCE_URL=libsql://<copy> SOURCE_TOKEN=... TARGET_URL=libsql://<prod> TARGET_TOKEN=... \
//   node scripts/restore-family.mjs --email parent@example.com            # preview: writes nothing
//   node scripts/restore-family.mjs --email parent@example.com --apply    # does it
//
// The copy can be a Turso point-in-time copy, or an offsite backup file (SOURCE_URL=file:backup.db).
// To have the script make the copy itself, give it a Turso API token instead of the four variables:
//
//   TURSO_API_TOKEN=... TURSO_ORG=... TURSO_DB=<prod> \
//   node scripts/restore-family.mjs --email parent@example.com --before 2026-12-26T04:02:30Z
//
// - If the parent has an account today, the old children are merged into it: each old child is matched to one there
//   (same id, otherwise same first name) and their practice is added to it. Nothing there is removed.
// - If they have no account, the family is put back as it was, under the same email and password.
// It prints ids and counts only, never a child's name. Steps and limits: docs/RESTORE.md.
import { createClient } from "@libsql/client";
import { pathToFileURL } from "node:url";
import { readOnly } from "./restore-check.mjs";

const MAX_CHILDREN = 5; // as in src/lib/plan.ts
const CHUNK = 200;
const NEEDED = ["families", "parents", "profiles", "events", "child_settings", "payments", "family_event_counts", "admin_audit"];
/** Profile fields that are the child's own look, as opposed to who they are. */
const LOOK = ["avatar", "avatarLocked", "colour", "companion", "title", "confetti", "room"];

/** @typedef {{ execute(s: any): Promise<{ rows: any[] }>, batch?: (s: any[], mode?: any) => Promise<any[]>, close?: () => void }} Db */

/** @param {Db} db @param {string} sql @param {any[]} [args] @returns {Promise<any[]>} */
const rows = async (db, sql, args = []) => (await db.execute({ sql, args })).rows;
const num = (v) => (v == null ? null : Number(v));
const nameKey = (data) => String(data.name ?? "").trim().toLowerCase();

/** Refuses a database that isn't a Gradelings one, before anything is read from it or written to it. @param {Db} db @param {string} what */
export async function checkDatabase(db, what) {
  const have = new Set((await rows(db, "SELECT name FROM sqlite_master WHERE type = 'table'")).map((r) => String(r.name)));
  const missing = NEEDED.filter((t) => !have.has(t));
  if (missing.length) throw new Error(`The ${what} is not a Gradelings database: it has no ${missing.join(", ")} table. Check the address.`);
}

/** @param {Db} db @param {string} familyId */
async function readFamily(db, familyId) {
  const [family] = await rows(db, "SELECT * FROM families WHERE id = ?", [familyId]);
  const parents = await rows(db, "SELECT * FROM parents WHERE family_id = ? ORDER BY created_at", [familyId]);
  const settings = new Map((await rows(db, "SELECT profile_id, data FROM child_settings WHERE family_id = ?", [familyId])).map((r) => [String(r.profile_id), JSON.parse(String(r.data))]));
  const counts = new Map((await rows(db, "SELECT profile_id, COUNT(*) AS n, MIN(t) AS a, MAX(t) AS b FROM events WHERE family_id = ? GROUP BY profile_id", [familyId])).map((r) => [String(r.profile_id), { n: Number(r.n), from: num(r.a), to: num(r.b) }]));
  const children = (await rows(db, "SELECT id, data, updated_at FROM profiles WHERE family_id = ?", [familyId])).map((r) => {
    const data = JSON.parse(String(r.data));
    return { id: String(r.id), data, updatedAt: Number(r.updated_at), deleted: Boolean(data.deleted), settings: settings.get(String(r.id)) ?? null, events: counts.get(String(r.id)) ?? { n: 0, from: null, to: null } };
  });
  return { family, parents, children };
}

/** @param {Db} db @param {string} email */
async function findFamily(db, email) {
  const [p] = await rows(db, "SELECT family_id, role, family_role, email_verified_at FROM parents WHERE email = ?", [email]);
  if (!p) return null;
  if (p.role === "student") throw new Error("That is a class student account. Restore it from the teacher's class instead.");
  if (p.family_role !== "owner" || p.email_verified_at == null) throw new Error("Use the verified family owner's email in both databases.");
  return String(p.family_id);
}

/** @param {Db} db @param {string} familyId */
const classesOwned = async (db, familyId) => Number((await rows(db, "SELECT COUNT(*) AS n FROM classes WHERE owner_parent_id IN (SELECT id FROM parents WHERE family_id = ?)", [familyId]))[0].n);

/**
 * Works out what would be put back. Reads both databases and writes to neither.
 * @param {Db} source @param {Db} target
 * @param {{ email: string, now?: number, ignoreClasses?: boolean }} opts
 */
export async function planRestore(source, target, { email, now = Date.now(), ignoreClasses = false }) {
  await checkDatabase(source, "copy");
  await checkDatabase(target, "database to restore into");
  const address = email.trim().toLowerCase();
  const oldId = await findFamily(source, address);
  if (!oldId) throw new Error("No account with that email in the copy. Try a copy from another time.");
  const old = await readFamily(source, oldId);
  const warnings = [];
  const classes = await classesOwned(source, oldId);
  if (classes) {
    const text = `This account owned ${classes} class${classes === 1 ? "" : "es"}, which this command can't bring back.`;
    if (!ignoreClasses) throw new Error(`${text} Add --ignore-classes to restore the rest.`);
    warnings.push(text);
  }
  const payments = (await rows(source, "SELECT id FROM payments WHERE family_id = ?", [oldId])).map((r) => String(r.id));
  // Time already paid for, when the plan was running in the copy.
  const paidUntil = old.family.plan === "premium" && Number(old.family.current_period_end ?? 0) > now ? Number(old.family.current_period_end) : null;

  const newId = await findFamily(target, address);
  if (newId !== oldId && (await rows(target, "SELECT id FROM families WHERE id = ?", [oldId])).length) {
    throw new Error("The original family still exists under another email. Check the owner before restoring.");
  }
  if (!newId) {
    if (old.family.country === "US" && !old.family.consent_at && old.children.length) throw new Error("The copy has children without a US consent notice. Check consent before restoring.");
    for (const parent of old.parents) {
      if ((await rows(target, "SELECT id FROM parents WHERE id = ? OR email = ?", [parent.id, parent.email])).length) {
        throw new Error("An adult from the backup already has another account. Check the family before restoring.");
      }
    }
    const taken = await rows(target, `SELECT id FROM profiles WHERE id IN (${old.children.map(() => "?").join(",") || "''"})`, old.children.map((c) => c.id));
    if (taken.length) throw new Error("A child is already in the database under another email. Look at it in the admin panel first.");
    return { mode: /** @type {const} */ ("recreate"), email: address, oldId, familyId: oldId, old, current: null, children: old.children.map((from) => ({ from, to: null, how: "put back", fresh: true })), payments, paidUntil, warnings, now };
  }

  const current = await readFamily(target, newId);
  if ((current.family.country === "US" || old.family.country === "US") && !current.family.consent_at) throw new Error("This US family hasn't agreed to the consent notice yet, so their children's practice can't be stored. Ask the parent to agree first.");
  if (current.family.deleted_at) throw new Error("This account is waiting to be deleted. Restore it from the admin panel (Users) instead.");
  const used = new Set();
  const live = old.children.filter((c) => !c.deleted);
  const pick = (test) => current.children.find((c) => !used.has(c.id) && !c.deleted && test(c));
  const matches = new Map();
  for (const from of live) {
    const same = pick((c) => c.id === from.id);
    if (!same) continue;
    matches.set(from.id, { to: same, how: "same child" });
    used.add(same.id);
  }
  for (const from of live.filter((c) => !matches.has(c.id))) {
    const key = nameKey(from.data);
    // Two children with one name can't be told apart, so neither is guessed at.
    const unsure = live.filter((c) => nameKey(c.data) === key).length > 1 || current.children.filter((c) => !c.deleted && nameKey(c.data) === key).length > 1;
    const named = key && !unsure ? pick((c) => nameKey(c.data) === key) : undefined;
    if (named) {
      matches.set(from.id, { to: named, how: "same first name" });
      used.add(named.id);
    } else if (unsure) warnings.push(`Child ${from.id}: more than one child has this first name, so it is added as a separate child.`);
  }
  const children = [];
  for (const from of live) {
    const m = matches.get(from.id);
    if (!m) {
      children.push({ from, to: null, how: "added", fresh: true });
      continue;
    }
    // A child who hasn't practised in the new account (apart from what an earlier run put back) gets their old look and settings too.
    const ids = new Set((await rows(source, "SELECT id FROM events WHERE profile_id = ?", [from.id])).map((r) => String(r.id)));
    const fresh = m.to.id !== from.id && (await rows(target, "SELECT id FROM events WHERE profile_id = ?", [m.to.id])).every((r) => ids.has(String(r.id)));
    children.push({ from, to: m.to, how: m.how, fresh });
    if (m.to.data.framework !== from.data.framework) warnings.push(`Child ${m.to.id} follows ${m.to.data.framework} now and followed ${from.data.framework} before. Kept as it is now.`);
    if (m.to.data.grade !== from.data.grade) warnings.push(`Child ${m.to.id} is in grade ${m.to.data.grade} now and was in grade ${from.data.grade} before. Kept as it is now.`);
  }
  const active = current.children.filter((c) => !c.deleted).length + children.filter((c) => !c.to).length;
  if (active > MAX_CHILDREN) throw new Error(`The account would have ${active} children; the most is ${MAX_CHILDREN}.`);
  return { mode: /** @type {const} */ ("merge"), email: address, oldId, familyId: newId, old, current, children, payments, paidUntil, warnings, now };
}

/** Lines that say what a plan would do. Ids and counts only. */
export function describePlan(plan) {
  const day = (t) => (t ? new Date(t).toISOString().slice(0, 10) : "never");
  const out = [plan.mode === "merge" ? `Merge old family ${plan.oldId} into the current account ${plan.familyId}.` : `Put family ${plan.oldId} back as it was (no account has this email now).`];
  for (const c of plan.children) {
    if (c.from.deleted) continue;
    const where = c.to ? `into child ${c.to.id} (${c.how}, ${c.to.events.n} events now${c.fresh ? ", look and settings too" : ""})` : c.how;
    out.push(`  Child ${c.from.id}: ${c.from.events.n} events, ${day(c.from.events.from)} to ${day(c.from.events.to)}, ${where}.`);
  }
  if (plan.payments.length) out.push(`  Payments to link again: ${plan.payments.length}.`);
  if (plan.paidUntil) out.push(`  Full access until ${new Date(plan.paidUntil).toISOString()}, the end of the time already paid for.`);
  for (const w of plan.warnings) out.push(`  Note: ${w}`);
  return out;
}

/** @param {Db} db @param {string} table */
const columnsOf = async (db, table) => (await rows(db, `PRAGMA table_info(${table})`)).map((r) => String(r.name));

/** An insert with the columns both databases have, so an older copy still fits. */
function insert(table, row, cols) {
  const keys = cols.filter((c) => c in row);
  return { sql: `INSERT INTO ${table} (${keys.join(", ")}) VALUES (${keys.map(() => "?").join(", ")})`, args: keys.map((k) => row[k]) };
}

/**
 * Does what the plan says. Safe to run again after an interruption: events have unique ids, and the family's rows are
 * written last, in one transaction.
 * @param {Db} source @param {Db} target @param {Awaited<ReturnType<typeof planRestore>>} plan @param {string} [by]
 */
export async function applyRestore(source, target, plan, by = "restore-family command") {
  const write = (/** @type {any[]} */ s) => /** @type {any} */ (target).batch(s, "write");
  const { now, familyId } = plan;
  let events = 0;
  for (const c of plan.children) {
    const to = c.to?.id ?? c.from.id;
    let after = 0;
    for (;;) {
      const page = await rows(source, "SELECT seq, id, t, data FROM events WHERE profile_id = ? AND family_id = ? AND seq > ? ORDER BY seq LIMIT ?", [c.from.id, plan.oldId, after, CHUNK]);
      if (!page.length) break;
      after = Number(page[page.length - 1].seq);
      const done = await write(
        page.map((e) => ({
          sql: "INSERT OR IGNORE INTO events (id, family_id, profile_id, t, data) VALUES (?, ?, ?, ?, ?)",
          args: [e.id, familyId, to, e.t, JSON.stringify({ ...JSON.parse(String(e.data)), profileId: to })],
        })),
      );
      events += done.reduce((n, r) => n + Number(r.rowsAffected ?? 0), 0);
    }
  }

  const last = [];
  const upsert = (table, id, data) =>
    last.push({
      sql: `INSERT INTO ${table} (${table === "profiles" ? "id" : "profile_id"}, family_id, data, updated_at) VALUES (?, ?, ?, ?)
            ON CONFLICT(${table === "profiles" ? "id" : "profile_id"}) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at WHERE ${table}.family_id = excluded.family_id`,
      args: [id, familyId, JSON.stringify(data), data.updatedAt],
    });
  if (plan.mode === "recreate") {
    const family = { ...plan.old.family, deleted_at: null, delete_at: null, deleted_subs: null, updated_at: now };
    // The subscription ended with the account, so what is left of the paid time becomes free access.
    if (family.plan === "premium") Object.assign(family, { plan: "free", subscription_status: "canceled", access_until: Math.max(Number(family.access_until ?? 0), plan.paidUntil ?? 0) || null });
    last.push(insert("families", family, await columnsOf(target, "families")));
    const cols = await columnsOf(target, "parents");
    for (const p of plan.old.parents) last.push(insert("parents", p, cols));
  }
  for (const c of plan.children) {
    const id = c.to?.id ?? c.from.id;
    // Newer than any device's copy, so every device takes it on its next sync.
    const updatedAt = Math.max(now, (c.to?.updatedAt ?? c.from.updatedAt) + 1);
    const look = c.fresh ? Object.fromEntries(LOOK.filter((k) => c.from.data[k] !== undefined).map((k) => [k, c.from.data[k]])) : {};
    const profile = { ...(c.to ? { ...c.to.data, ...look } : c.from.data), id, updatedAt };
    // A reset would hide what was just put back.
    if (c.to) delete profile.resetAt;
    upsert("profiles", id, profile);
    const settings = c.fresh && c.from.settings ? { ...c.from.settings, profileId: id, updatedAt: Math.max(now, Number(c.to?.settings?.updatedAt ?? 0) + 1) } : null;
    if (settings) upsert("child_settings", id, settings);
  }
  if (plan.mode === "merge") {
    if (plan.old.family.stripe_customer) last.push({ sql: "UPDATE families SET stripe_customer = ? WHERE id = ? AND (stripe_customer IS NULL OR stripe_customer = '')", args: [plan.old.family.stripe_customer, familyId] });
    if (plan.paidUntil) last.push({ sql: "UPDATE families SET access_until = ?, updated_at = ? WHERE id = ? AND COALESCE(access_until, 0) < ?", args: [plan.paidUntil, now, familyId, plan.paidUntil] });
  }
  for (const id of plan.payments) last.push({ sql: "UPDATE payments SET family_id = ? WHERE id = ? AND family_id IS NULL", args: [familyId, id] });
  // Counted again on the next sync.
  last.push({ sql: "DELETE FROM family_event_counts WHERE family_id = ?", args: [familyId] });
  last.push({ sql: "INSERT INTO admin_audit (at, admin, action, target, detail) VALUES (?, ?, 'user.restore-from-backup', ?, ?)", args: [now, by, familyId, JSON.stringify({ from: plan.oldId, mode: plan.mode, children: plan.children.length, events })] });
  await write(last);
  return { events };
}

/** Every event the copy holds for these children is now in the target. @param {Db} source @param {Db} target */
export async function verifyRestore(source, target, plan) {
  const problems = [];
  for (const c of plan.children) {
    const to = c.to?.id ?? c.from.id;
    const have = new Set((await rows(target, "SELECT id FROM events WHERE family_id = ? AND profile_id = ?", [plan.familyId, to])).map((r) => String(r.id)));
    const missing = (await rows(source, "SELECT id FROM events WHERE family_id = ? AND profile_id = ?", [plan.oldId, c.from.id])).filter((r) => !have.has(String(r.id))).length;
    if (missing) problems.push(`Child ${to}: ${missing} events are missing.`);
  }
  return problems;
}

/** The Turso platform API, for making and deleting the copy. */
export function turso(env, request = fetch) {
  const base = `https://api.turso.tech/v1/organizations/${env.TURSO_ORG}/databases`;
  const api = async (method, path, body) => {
    const res = await request(`${base}${path}`, { method, headers: { authorization: `Bearer ${env.TURSO_API_TOKEN}`, "content-type": "application/json" }, body: body && JSON.stringify(body) });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(`Turso answered ${res.status}: ${data.error ?? "no reason given"}`);
    return data;
  };
  return {
    async copy(from, before) {
      const at = new Date(before);
      if (Number.isNaN(at.getTime())) throw new Error("--before needs a time in UTC, such as 2026-12-26T04:02:30Z.");
      const probe = await this.open(from, "read-only");
      try {
        await checkDatabase(probe, "production database");
      } finally {
        probe.close();
      }
      const name = copyName(at);
      const source = (await api("GET", `/${from}`)).database;
      await api("POST", "", { name, group: source.group, seed: { type: "database", name: from, timestamp: at.toISOString().replace(/\.\d+Z$/, "Z") } });
      return name;
    },
    async open(name, access) {
      const db = (await api("GET", `/${name}`)).database;
      const { jwt } = await api("POST", `/${name}/auth/tokens?expiration=1h&authorization=${access}`);
      return createClient({ url: `libsql://${db.hostname ?? db.Hostname}`, authToken: jwt });
    },
    async remove(name) {
      if (!/^gl-restore-\d{8}t\d{4}$/.test(name) || name === env.TURSO_DB) throw new Error("That isn't a restore copy.");
      const prod = (await api("GET", `/${env.TURSO_DB}`)).database;
      const copy = (await api("GET", `/${name}`)).database;
      if (!prod.DbId || !copy.DbId || copy.DbId === prod.DbId || copy.parent?.id !== prod.DbId) throw new Error("The copy doesn't belong to the selected database.");
      await api("DELETE", `/${name}`);
    },
  };
}

/** Turso names are at most 26 characters. @param {Date} at */
export const copyName = (at) => `gl-restore-${at.toISOString().replace(/[-:]/g, "").slice(0, 13).toLowerCase()}`;

async function main() {
  const argv = process.argv.slice(2);
  const flag = (n) => argv.includes(`--${n}`);
  const value = (n) => (flag(n) ? argv[argv.indexOf(`--${n}`) + 1] : undefined);
  const env = process.env;
  const email = value("email");
  if (!email) throw new Error("Say whose account: --email parent@example.com");
  const apply = flag("apply");
  let source;
  let target;
  if (env.TURSO_API_TOKEN) {
    if (!env.TURSO_ORG || !env.TURSO_DB) throw new Error("Set TURSO_ORG and TURSO_DB (the production database's name) too.");
    const t = turso(env);
    let copy = value("copy");
    if (flag("delete-copy")) {
      if (!copy || apply || flag("before")) throw new Error("To delete a copy, give its name with --copy and leave out --before and --apply.");
      await t.remove(copy);
      return console.log(`Deleted ${copy}.`);
    }
    if (!copy && !env.SOURCE_URL) {
      const before = value("before");
      if (!before) throw new Error("Say which moment to go back to: --before 2026-12-26T04:02:30Z (or --copy <name> for a copy made earlier).");
      copy = await t.copy(env.TURSO_DB, before);
      console.log(`Made the copy ${copy}. Use --copy ${copy} next time. Delete it when you are done: --delete-copy.`);
    }
    if (copy === env.TURSO_DB) throw new Error("The copy and production are the same database.");
    source = copy ? await t.open(copy, "read-only") : createClient({ url: String(env.SOURCE_URL), authToken: env.SOURCE_TOKEN });
    target = await t.open(env.TURSO_DB, apply ? "full-access" : "read-only");
  } else {
    if (flag("delete-copy")) throw new Error("Deleting a Turso copy requires TURSO_API_TOKEN.");
    if (!env.SOURCE_URL || !env.TARGET_URL) throw new Error("Set SOURCE_URL and TARGET_URL, or TURSO_API_TOKEN, TURSO_ORG and TURSO_DB. See docs/RESTORE.md.");
    if (env.SOURCE_URL === env.TARGET_URL) throw new Error("The copy and the database to restore into are the same.");
    source = createClient({ url: env.SOURCE_URL, authToken: env.SOURCE_TOKEN });
    target = createClient({ url: env.TARGET_URL, authToken: env.TARGET_TOKEN });
  }
  const from = readOnly(source);
  const plan = await planRestore(from, apply ? target : readOnly(target), { email, ignoreClasses: flag("ignore-classes") });
  console.log(describePlan(plan).join("\n"));
  if (!apply) return console.log("\nPreview only: nothing was changed. Add --apply to do it.");
  const { events } = await applyRestore(from, target, plan);
  const problems = await verifyRestore(from, target, plan);
  console.log(`\nDone: ${events} events added.`);
  if (problems.length) {
    console.error(problems.join("\n"));
    process.exitCode = 1;
  } else console.log("Checked: everything the copy holds for these children is in the account.");
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main().catch((e) => {
    console.error(e.message);
    process.exit(1);
  });
}
