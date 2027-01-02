import "server-only";
import { createHash, randomBytes } from "node:crypto";
import { adminEmails, audit, staffEmails } from "./admin";
import { query, run } from "./db";

// "View as This Family" (owner, January 2, 2027; docs/decisions/2027-01-02-view-as-a-family.md): an admin sees the apps
// as one family does, to reproduce a problem. The session is an ordinary one marked with the admin's email (`viewer`),
// and getSession (src/server/auth.ts) refuses it for anything but reading, so nothing can be changed, bought or sent.
// Opened from a one-time link in a private window, so the admin's own device never mixes with the family's data.

export const VIEW_LINK_MS = 5 * 60_000;
export const VIEW_SESSION_MS = 60 * 60_000;

const sha = (s: string) => createHash("sha256").update(s).digest("hex");

/** Makes a one-time link token for a family's main account. An error when that account can't be viewed. */
export async function createViewToken(familyId: string, admin: string, reason: string, now = Date.now()): Promise<{ token: string } | { error: string }> {
  const owner = (
    await query<{ id: string; email: string; role: string; delete_at: number | null }>(
      "SELECT p.id, p.email, p.role, f.delete_at FROM parents p JOIN families f ON f.id = p.family_id WHERE p.family_id = ? ORDER BY CASE WHEN p.family_role = 'adult' THEN 1 ELSE 0 END, p.created_at LIMIT 1",
      [familyId],
    )
  )[0];
  if (!owner || owner.role === "student") return { error: "This account can't be viewed." };
  if (owner.delete_at != null) return { error: "This account is waiting to be erased, so it is locked. Restore it first." };
  // Never a way to borrow another staff member's sign-in.
  if (staffEmails().has(owner.email.toLowerCase())) return { error: "A staff account can't be viewed this way." };
  const token = randomBytes(32).toString("base64url");
  await run("DELETE FROM auth_tokens WHERE parent_id = ? AND kind = 'view'", [owner.id]);
  await run("INSERT INTO auth_tokens (token_hash, parent_id, kind, expires_at, viewer) VALUES (?, ?, 'view', ?, ?)", [sha(token), owner.id, now + VIEW_LINK_MS, admin]);
  await audit(admin, "user.view-as-link", familyId, { reason });
  return { token };
}

/** Uses a link once and starts the view-only session. Null when the link is wrong, used or too old. */
export async function openView(token: string, now = Date.now()): Promise<{ token: string; maxAge: number; email: string; teacher: boolean; until: number } | null> {
  if (!token || token.length > 200) return null;
  const hash = sha(token);
  if (!(await run("UPDATE auth_tokens SET used_at = ? WHERE token_hash = ? AND kind = 'view' AND used_at IS NULL AND expires_at > ?", [now, hash, now]))) return null;
  const row = (
    await query<{ parent_id: string; viewer: string | null; family_id: string; email: string; account_type: string; delete_at: number | null }>(
      "SELECT t.parent_id, t.viewer, p.family_id, p.email, p.account_type, f.delete_at FROM auth_tokens t JOIN parents p ON p.id = t.parent_id JOIN families f ON f.id = p.family_id WHERE t.token_hash = ?",
      [hash],
    )
  )[0];
  // Still an admin's link, for an account that isn't locked.
  if (!row?.viewer || !adminEmails().has(row.viewer.toLowerCase()) || row.delete_at != null) return null;
  const session = randomBytes(32).toString("base64url");
  const until = now + VIEW_SESSION_MS;
  // Not createSession: that would count as the family signing in (last sign-in, class activity, their own activity list).
  await run("INSERT INTO sessions (token_hash, parent_id, family_id, expires_at, created_at, user_agent, viewer) VALUES (?, ?, ?, ?, ?, '', ?)", [sha(session), row.parent_id, row.family_id, until, now, row.viewer]);
  await audit(row.viewer, "user.view-as", row.family_id);
  return { token: session, maxAge: VIEW_SESSION_MS / 1000, email: row.email, teacher: row.account_type === "teacher", until };
}
