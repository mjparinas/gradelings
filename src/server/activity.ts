import "server-only";
import type { InValue } from "@libsql/client";
import { ACTIVITY_DAYS, type ActivityAction, type ActivityDetail, type ActivityEntry } from "@/lib/accountActivity";
import { query, run } from "./db";
import { deviceLabel, readCookieToken } from "./auth";

// Keeps who did what on a family's account (src/lib/accountActivity.ts says what and why). Class student accounts
// are never recorded. Entries go with the family when it is erased, and after ACTIVITY_DAYS in the daily job.

const DAY = 86_400_000;
/** Who the admin change log names for changes a family made itself; those are already here with the adult and device. */
export const BY_FAMILY = ["the account's owner", "a parent's device"];

interface By {
  familyId: string;
  /** Null when nobody was signed in, such as a link in an email. */
  parentId: string | null;
}

/** The insert for one entry, to go in the same batch as the change it describes. `at` is when it happened on the device. */
export function activityStatement(req: Request, by: By, action: ActivityAction, detail?: ActivityDetail, at = Date.now(), tokenHash = readCookieToken(req)): { sql: string; args: InValue[] } {
  return {
    sql: "INSERT INTO account_activity (family_id, parent_id, at, action, device, session, detail) VALUES (?, ?, ?, ?, ?, ?, ?)",
    args: [by.familyId, by.parentId, Math.min(at, Date.now()), action, deviceLabel((req.headers.get("user-agent") ?? "").slice(0, 200)), by.parentId && tokenHash ? tokenHash.slice(0, 4) : null, detail ? JSON.stringify(detail) : null],
  };
}

/** Records one entry. A failure is logged and never stops what the person was doing. */
export async function recordActivity(req: Request, by: By, action: ActivityAction, detail?: ActivityDetail): Promise<void> {
  const s = activityStatement(req, by, action, detail);
  await run(s.sql, s.args).catch((e) => console.error("[activity] could not record an entry", (e as Error).message));
}

const parse = (text: string | null): ActivityDetail | null => {
  try {
    return text ? (JSON.parse(text) as ActivityDetail) : null;
  } catch {
    return null;
  }
};

/** A family's newest entries with what staff did to it mixed in, newest first. `names` gives a child's first name by id. */
export async function familyActivity(familyId: string, names: Map<string, string>, limit = 100): Promise<ActivityEntry[]> {
  const [own, staff] = await Promise.all([
    query<{ at: number; action: string; device: string | null; session: string | null; detail: string | null; email: string | null }>(
      "SELECT a.at, a.action, a.device, a.session, a.detail, p.email FROM account_activity a LEFT JOIN parents p ON p.id = a.parent_id WHERE a.family_id = ? ORDER BY a.at DESC LIMIT ?",
      [familyId, limit],
    ),
    query<{ at: number; action: string; admin: string; detail: string | null }>(
      "SELECT at, action, admin, detail FROM admin_audit WHERE target = ? AND action != 'user.view' ORDER BY id DESC LIMIT ?",
      [familyId, limit],
    ),
  ]);
  const childOf = (d: ActivityDetail | null) => (d?.profileId ? (names.get(d.profileId) ?? null) : null);
  return [
    ...own.map((r) => {
      const detail = parse(r.detail);
      return { at: Number(r.at), action: r.action, who: r.email, staff: false, device: r.device, session: r.session, child: childOf(detail), detail };
    }),
    ...staff
      .filter((r) => !BY_FAMILY.includes(r.admin))
      .map((r) => {
        // Only the child from a staff entry: the rest of its detail is in the change log.
        const profileId = parse(r.detail)?.profileId;
        const detail = profileId ? { profileId } : null;
        return { at: Number(r.at), action: r.action, who: r.admin, staff: true, device: null, session: null, child: childOf(detail), detail };
      }),
  ]
    .sort((a, b) => b.at - a.at)
    .slice(0, limit);
}

/** The daily job's part: forgets entries older than ACTIVITY_DAYS. */
export const pruneActivity = (now = Date.now()) => run("DELETE FROM account_activity WHERE at < ?", [now - ACTIVITY_DAYS * DAY]);
