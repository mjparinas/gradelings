import { countryOf, toCountryCode } from "@/lib/country";
import type { InValue } from "@libsql/client";
import type { AppEvent, ChildSettings, Profile } from "@/lib/model";
import type { ActivityAction, ActivityDetail } from "@/lib/accountActivity";
import { MAX_CHILDREN } from "@/lib/plan";
import { activityStatement } from "@/server/activity";
import { APP_COLUMN, appOf, recordApp } from "@/server/appSignals";
import { error, getSession, json, rateLimited, readJson, sameOrigin, SYNC_BODY_LIMIT } from "@/server/auth";
import { batch, query, run } from "@/server/db";
import { familyClasswork, isFramework } from "@/server/classroom";
import { UPCOMING_FRAMEWORKS } from "@/content/frameworks";
import { GRADE_ORDER } from "@/content/subjects";
import { familyCountry } from "@/lib/coppa";
import { getFamilyRow, toFamilyInfo } from "@/server/family";
import { syncEpoch } from "@/server/syncEpoch";

// Two-way sync. Devices upload events they haven't sent yet, plus any profile
// or settings changes, and download everything new since their cursor.
// Events are append-only with unique ids, so uploads are idempotent.

const MAX_EVENTS = 1000;
const PAGE = 2000;
/** Most events one family can store; a real child makes a few thousand a year. */
const MAX_FAMILY_EVENTS = 250_000;
const MAX_JSON = 4000;
/** Most child records (deleted ones included) one family can store. Families have at most 5 children at a time. */
const MAX_FAMILY_PROFILES = 50;
const EVENT_TYPES = new Set(["answer", "session", "play", "game", "trophy", "secret", "buy", "quest", "goal", "placement", "help", "video", "story", "mystery"]);

interface SyncBody {
  cursor?: number;
  events?: AppEvent[];
  profiles?: Profile[];
  settings?: ChildSettings[];
}

const isId = (v: unknown): v is string => typeof v === "string" && v.length > 0 && v.length <= 64;

/** Rejects missing, non-finite, non-positive and far-future timestamps (same window as events). */
function freshTime(t: unknown, now: number): t is number {
  return typeof t === "number" && Number.isFinite(t) && t > 0 && t <= now + 86_400_000;
}

/**
 * A child record the rest of the app can rely on: a real grade and province (teacher views and reports
 * load content by them) and a short first name with no control characters (it appears in emails).
 */
function cleanProfile(p: Profile): Profile | null {
  if (p.deleted) return p;
  if (!GRADE_ORDER.includes(p.grade) || typeof p.name !== "string") return null;
  const name = p.name.replace(/[\u0000-\u001f\u007f]/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  if (!name) return null;
  // An unknown province is dropped, so the child falls back to the default curriculum. Upcoming frameworks
  // (Washington) are kept: no screen offers them yet, and a US child must keep their state once consent allows storing them.
  const known = isFramework(p.framework) || UPCOMING_FRAMEWORKS.some((f) => f.id === p.framework);
  return { ...p, name, framework: known ? p.framework : (undefined as unknown as Profile["framework"]) };
}

/** What changed about a child, for the account's activity: added, removed, or a new name, grade or region. Null for anything else, such as a new buddy. */
function childChange(before: string | null, p: Profile): { action: ActivityAction; detail: ActivityDetail } | null {
  if (!before) return p.deleted ? null : { action: "child-added", detail: { profileId: p.id } };
  let old: Profile;
  try {
    old = JSON.parse(before) as Profile;
  } catch {
    return null;
  }
  if (p.deleted) return old.deleted ? null : { action: "child-removed", detail: { profileId: p.id } };
  const detail: ActivityDetail = {
    profileId: p.id,
    ...(old.grade !== p.grade ? { grade: [old.grade, p.grade] } : {}),
    ...(old.framework && p.framework && old.framework !== p.framework ? { framework: [old.framework, p.framework] } : {}),
    ...(old.name !== p.name ? { renamed: true } : {}),
  };
  return Object.keys(detail).length > 1 ? { action: "child-changed", detail } : null;
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req, { student: true, viewer: true });
  if (!session) return error(401, "Not signed in");
  const family = session.familyId;
  // The app syncs every couple of minutes and after changes; this is far above that.
  if (await rateLimited(`sync:${family}`, 300, 10 * 60_000)) return error(429, "Syncing too often. Try again in a few minutes.");
  const body = (await readJson(req, SYNC_BODY_LIMIT)) as SyncBody | null;
  if (!body) return error(400, "Bad request");
  const list = <T,>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);
  let incomingEvents = list<AppEvent>(body.events).slice(0, MAX_EVENTS);
  let incomingProfiles = list<Profile>(body.profiles).slice(0, 20);
  let incomingSettings = list<ChildSettings>(body.settings).slice(0, 20);

  // An admin viewing as the family only downloads. Their taps are acknowledged, so the window stops resending them, and dropped.
  const dropped = session.viewer ? incomingEvents.map((e) => e?.id).filter(isId) : [];
  if (session.viewer) {
    incomingEvents = [];
    incomingProfiles = [];
    incomingSettings = [];
  }

  // Which profiles belong to this family (and which belong to someone else), and the family itself: two
  // independent reads, so one round trip's wait instead of two.
  const [existing, firstFamRow] = await Promise.all([
    query<{ id: string; family_id: string; updated_at: number; data: string }>(
      `SELECT id, family_id, updated_at, data FROM profiles WHERE family_id = ? OR id IN (${incomingProfiles.map(() => "?").join(",") || "''"})`,
      [family, ...incomingProfiles.map((p) => p?.id ?? "")],
    ),
    getFamilyRow(family),
  ]);

  // The family's country comes from the first child added (src/lib/coppa.ts). It can change only while the
  // server holds no child of this family, so once a child is stored the country stays put.
  let famRow = firstFamRow;
  if (famRow && !session.student && !session.viewer && !existing.some((r) => r.family_id === family)) {
    const country = familyCountry(incomingProfiles.filter((p) => p && typeof p === "object" && isId(p.id)));
    if (country !== toCountryCode(famRow.country)) {
      await run("UPDATE families SET country = ?, updated_at = ? WHERE id = ?", [country, Date.now(), family]);
      famRow = await getFamilyRow(family);
    }
  }
  // A US family's children stay on the device until a parent gives consent: nothing about them is stored here,
  // and their events aren't acknowledged, so the device sends them again once consent is recorded.
  if (famRow && !session.student && countryOf(toCountryCode(famRow.country)).parentalConsent && !famRow.consent_at) {
    incomingEvents = [];
    incomingProfiles = [];
    incomingSettings = [];
  }
  const owner = new Map(existing.map((r) => [r.id, r]));
  const writes: { sql: string; args: InValue[] }[] = [];
  // Whether this request changes any child record, so the download can reuse the rows already read when it doesn't.
  let profilesChanged = false;
  // Whether this request deletes events (a child deleted), which makes the stored event count stale.
  let eventsRemoved = false;
  const mine = new Set(existing.filter((r) => r.family_id === family).map((r) => r.id));
  // Children who were deleted or reset: events they still hold from before must not come back.
  const gone = new Map<string, { deleted: boolean; resetAt: number }>();
  for (const r of existing) {
    if (r.family_id !== family) continue;
    try {
      const old = JSON.parse(r.data) as Profile;
      gone.set(r.id, { deleted: Boolean(old.deleted), resetAt: old.resetAt ?? 0 });
    } catch {
      /* unreadable record: treat as a normal child */
    }
  }
  let activeChildren = existing.filter((r) => r.family_id === family && !gone.get(r.id)?.deleted).length;
  let storedProfiles = mine.size;
  const now = Date.now();

  for (const incoming of incomingProfiles) {
    if (!incoming || !isId(incoming.id) || !freshTime(incoming.updatedAt, now)) continue;
    const row = owner.get(incoming.id);
    if (row && row.family_id !== family) continue;
    let p = incoming;
    if (session.student) {
      // A class account has exactly the child the teacher made. The child can change what they
      // wear, but not their name, grade or province, and can't add or delete anyone.
      if (!row) continue;
      try {
        const kept = JSON.parse(row.data) as Profile;
        p = { ...incoming, name: kept.name, grade: kept.grade, framework: kept.framework, birthYear: undefined, deleted: false, resetAt: kept.resetAt };
      } catch {
        continue;
      }
    }
    const clean = cleanProfile(p);
    if (!clean) continue;
    p = clean;
    // Only an admin can reset a child's practice (owner, January 2, 2027). A device never changes the stored reset, so an
    // older saved copy of the app that still has the button can't erase anything; the newer time makes it take the child back as stored.
    const keptReset = gone.get(p.id)?.resetAt ?? 0;
    if ((p.resetAt ?? 0) !== keptReset && (!row || p.updatedAt > Number(row.updated_at))) {
      p = { ...p, resetAt: keptReset || undefined, updatedAt: p.updatedAt + 1 };
    }
    const wasActive = Boolean(row && row.family_id === family && !gone.get(p.id)?.deleted);
    // Families already over the limit keep those children. A new or restored child needs a free place.
    if (!p.deleted && !wasActive && activeChildren >= MAX_CHILDREN) continue;
    if (!row || p.updatedAt > Number(row.updated_at)) {
      const data = JSON.stringify(p);
      if (data.length > MAX_JSON) continue; // never store half a JSON document
      if (!row && storedProfiles >= MAX_FAMILY_PROFILES) continue;
      if (!row) storedProfiles++;
      profilesChanged = true;
      mine.add(p.id);
      gone.set(p.id, { deleted: Boolean(p.deleted), resetAt: p.resetAt ?? 0 });
      if (!p.deleted && !wasActive) activeChildren++;
      else if (p.deleted && wasActive) activeChildren--;
      writes.push({
        sql: `INSERT INTO profiles (id, family_id, data, updated_at) VALUES (?, ?, ?, ?)
              ON CONFLICT(id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at
              WHERE profiles.family_id = excluded.family_id AND excluded.updated_at > profiles.updated_at`,
        args: [p.id, family, data, p.updatedAt],
      });
      // Who changed what about a child. The first device to send a change is the one it was made on.
      const happened = session.student ? null : childChange(row ? String(row.data) : null, p);
      if (happened) writes.push(activityStatement(req, session, happened.action, happened.detail, happened.action === "child-added" ? p.createdAt : p.updatedAt));
      // Deleting a child removes their history from the server too.
      if (p.deleted) {
        eventsRemoved = true;
        writes.push({ sql: "DELETE FROM events WHERE profile_id = ? AND family_id = ?", args: [p.id, family] });
        writes.push({ sql: "DELETE FROM class_assignment_students WHERE profile_id = ?", args: [p.id] });
        writes.push({ sql: "DELETE FROM class_members WHERE profile_id = ? AND family_id = ?", args: [p.id, family] });
        writes.push({ sql: "DELETE FROM report_shares WHERE profile_id = ? AND family_id = ?", args: [p.id, family] });
        writes.push({ sql: "DELETE FROM push_devices WHERE profile_id = ? AND family_id = ?", args: [p.id, family] });
        // So "my child disappeared" can be answered. The id only, never a name.
        if (wasActive) writes.push({ sql: "INSERT INTO admin_audit (at, admin, action, target, detail) VALUES (?, 'a parent''s device', 'child.delete', ?, ?)", args: [now, family, JSON.stringify({ profileId: p.id })] });
      }
    }
  }

  for (const s of incomingSettings) {
    if (!isId(s?.profileId) || !mine.has(s.profileId) || !freshTime(s.updatedAt, now)) continue;
    const settingsJson = JSON.stringify(s);
    if (settingsJson.length > MAX_JSON) continue;
    writes.push({
      sql: `INSERT INTO child_settings (profile_id, family_id, data, updated_at) VALUES (?, ?, ?, ?)
            ON CONFLICT(profile_id) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at
            WHERE excluded.updated_at > child_settings.updated_at AND child_settings.family_id = excluded.family_id`,
      args: [s.profileId, family, settingsJson, s.updatedAt],
    });
  }

  const accepted: string[] = dropped;
  // A family at its storage cap can still read and sync its profiles, just not add more events.
  // The family's event count is kept in a small row (one read) instead of counting the whole table on every
  // push, which Turso bills by the row. It is trusted for a day and while far from the cap; otherwise recounted.
  let used = 0;
  let countTrusted = false;
  if (incomingEvents.length) {
    const row = (await query<{ n: number; counted_at: number }>("SELECT n, counted_at FROM family_event_counts WHERE family_id = ?", [family]))[0];
    if (row && now - Number(row.counted_at) < 86_400_000 && Number(row.n) < MAX_FAMILY_EVENTS - 10_000 && !eventsRemoved) {
      used = Number(row.n);
      countTrusted = true;
    } else {
      used = Number((await query<{ n: number }>("SELECT COUNT(*) AS n FROM events WHERE family_id = ?", [family]))[0].n);
    }
  }
  const room = Math.max(0, MAX_FAMILY_EVENTS - used);
  let stored = 0;
  let inserted = 0;
  for (const e of incomingEvents) {
    if (!isId(e?.id) || !isId(e.profileId) || !mine.has(e.profileId) || !EVENT_TYPES.has(e.type)) continue;
    if (typeof e.t !== "number" || e.t > now + 86_400_000) continue;
    const data = JSON.stringify(e);
    if (data.length > 2000) continue;
    const state = gone.get(e.profileId);
    if (state && (state.deleted || e.t <= state.resetAt)) {
      // Acknowledge it so the device stops resending, but don't store it.
      accepted.push(e.id);
      continue;
    }
    if (stored++ >= room) continue;
    inserted++;
    writes.push({
      sql: "INSERT OR IGNORE INTO events (id, family_id, profile_id, t, data) VALUES (?, ?, ?, ?, ?)",
      args: [e.id, family, e.profileId, e.t, data],
    });
    accepted.push(e.id);
  }
  // Keep the count in step in the same batch. Resent events that were already stored are counted again, which
  // only makes the count a little high until the daily recount.
  if (eventsRemoved) {
    writes.push({ sql: "DELETE FROM family_event_counts WHERE family_id = ?", args: [family] });
  } else if (inserted && countTrusted) {
    writes.push({ sql: "UPDATE family_event_counts SET n = n + ? WHERE family_id = ?", args: [inserted, family] });
  } else if (incomingEvents.length) {
    writes.push({
      sql: `INSERT INTO family_event_counts (family_id, n, counted_at) VALUES (?, ?, ?)
            ON CONFLICT(family_id) DO UPDATE SET n = excluded.n, counted_at = excluded.counted_at`,
      args: [family, used + inserted, now],
    });
  }
  await batch(writes);

  // Download: everything new for this family since the device's cursor. The reads don't depend on each other, so
  // they go out together. The child records read above are reused unless this request changed one, and the family
  // row read above is still current (nothing in the writes touches it).
  const cursor = Math.max(0, Number(body.cursor) || 0);
  const [rows, profiles, settings, classwork] = await Promise.all([
    query<{ seq: number; data: string }>("SELECT seq, data FROM events WHERE family_id = ? AND seq > ? ORDER BY seq LIMIT ?", [family, cursor, PAGE]),
    profilesChanged ? query<{ data: string }>("SELECT data FROM profiles WHERE family_id = ?", [family]) : Promise.resolve(existing.filter((r) => r.family_id === family)),
    query<{ data: string }>("SELECT data FROM child_settings WHERE family_id = ?", [family]),
    familyClasswork(family),
    // Which kind of app this family syncs from, for the admin panel (class students are not families to count).
    // Skipped unless the last note is more than half a day old, which the family row already tells us.
    session.student || session.viewer ? undefined : recordApp(family, appOf(req), Date.now(), famRow?.[APP_COLUMN[appOf(req)]]),
  ]);

  return json({
    accepted,
    epoch: syncEpoch(),
    cursor: rows.length ? Number(rows[rows.length - 1].seq) : cursor,
    more: rows.length === PAGE,
    events: rows.map((r) => JSON.parse(r.data)),
    profiles: profiles.map((r) => JSON.parse(r.data)),
    settings: settings.map((r) => JSON.parse(r.data)),
    classwork,
    family: famRow ? toFamilyInfo(famRow, session.email, session.verified, session.student, !session.owner, Boolean(session.viewer)) : undefined,
  });
}
