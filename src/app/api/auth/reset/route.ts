import { clientIp, consumeAuthToken, createSession, error, hashPassword, json, rateLimited, readJson, sameOrigin, sessionCookie } from "@/server/auth";
import { query, run } from "@/server/db";
import { recordActivity } from "@/server/activity";
import { lockedMessage } from "@/lib/accountDeletion";
import { deletionDate } from "@/server/deletionQueue";
import { getFamilyRow, toFamilyInfo } from "@/server/family";

export async function POST(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  if (await rateLimited(`reset:${clientIp(req)}`, 10)) return error(429, "Too many attempts. Try again in a few minutes.");
  const body = (await readJson(req)) as { token?: string; password?: string } | null;
  const password = body?.password ?? "";
  if (password.length < 8 || password.length > 200) return error(400, "Use a password of at least 8 characters.");
  const parentId = await consumeAuthToken(body?.token ?? "", "reset");
  if (!parentId) return error(400, "This link has expired or was already used. Please ask for a new one.");
  const rows = await query<{ family_id: string; email: string; family_role: string | null; totp_enabled_at: number | null }>(
    "SELECT family_id, email, family_role, totp_enabled_at FROM parents WHERE id = ?",
    [parentId],
  );
  const parent = rows[0];
  if (!parent) return error(400, "This link has expired or was already used. Please ask for a new one.");
  const eraseAt = await deletionDate(parent.family_id);
  if (eraseAt) return error(403, lockedMessage(eraseAt));
  await run("UPDATE parents SET password_hash = ?, email_verified_at = COALESCE(email_verified_at, ?) WHERE id = ?", [await hashPassword(password), Date.now(), parentId]);
  // Anyone signed in with the old password is signed out everywhere; sign-in and magic links stop working too.
  await run("DELETE FROM sessions WHERE parent_id = ?", [parentId]);
  await run("DELETE FROM auth_tokens WHERE parent_id = ?", [parentId]);
  await recordActivity(req, { familyId: parent.family_id, parentId }, "password-reset");
  // Two-step accounts must sign in with the new password plus a code — same rule as magic links.
  // Auto-login here would open parent APIs (sync, billing, delete) without the second step.
  if (parent.totp_enabled_at != null) {
    return json({ ok: true, mfaRequired: true });
  }
  const { token, maxAge } = await createSession(parentId, parent.family_id, req, { how: "an emailed password link" });
  const family = toFamilyInfo((await getFamilyRow(parent.family_id))!, parent.email, true, false, parent.family_role === "adult");
  return json({ family }, { cookie: sessionCookie(token, maxAge) });
}
