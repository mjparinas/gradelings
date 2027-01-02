import { appOrigin, clearCookie, clientIp, deviceLabel, error, getSession, json, rateLimited, readJson, sameOrigin, verifyPassword } from "@/server/auth";
import { recordActivity } from "@/server/activity";
import { query } from "@/server/db";
import { audit } from "@/server/admin";
import { queueDeletion, SELF } from "@/server/deletionQueue";
import { sendEmail } from "@/server/email";
import { leftFamilyEmail } from "@/server/emailTemplates";
import { removeAdult } from "@/server/familyAdults";
import { DELETE_PHRASE, isDeletePhrase } from "@/lib/accountDeletion";

/** How recent a sign-in must be to delete an account that has no password. */
const FRESH_SIGN_IN_MS = 30 * 60_000;

/**
 * Deletes the family's account: it locks at once and everything the server holds is erased after
 * DELETE_GRACE_DAYS (src/server/deletionQueue.ts). Asks for a typed phrase and the password.
 */
export async function DELETE(req: Request) {
  if (!sameOrigin(req)) return error(403, "Bad origin");
  const session = await getSession(req);
  if (!session) return error(401, "Not signed in");
  const f = session.familyId;
  // Deleting is serious, so it asks for the phrase and for the password again.
  if (await rateLimited(`delete:${session.parentId}:${clientIp(req)}`, 5, 60 * 60_000)) return error(429, "Too many attempts. Try again later.");
  const body = (await readJson(req)) as { password?: unknown; email?: unknown; phrase?: unknown } | null;
  // An app saved on a device before the phrase was asked for doesn't send one, so the message says what to do.
  if (!isDeletePhrase(body?.phrase)) return error(400, `Type "${DELETE_PHRASE}" to confirm. If there is no box for it, reload this page.`);
  const stored = await query<{ password_hash: string }>("SELECT password_hash FROM parents WHERE id = ?", [session.parentId]);
  if (stored[0] && !stored[0].password_hash.startsWith("scrypt$")) {
    // A Google-only account has no password to type, so it confirms with its email and a recent sign-in instead.
    const typed = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    if (typed !== session.email.toLowerCase()) return error(403, "Please type your email address to confirm.");
    if (Date.now() - session.createdAt > FRESH_SIGN_IN_MS) return error(403, "For your safety, sign out and sign in with Google again, then delete your account.");
  } else {
    const password = typeof body?.password === "string" ? body.password : "";
    if (!stored[0] || password.length > 200 || !(await verifyPassword(password, stored[0].password_hash))) return error(403, "Please type your password to confirm.");
  }
  // A second adult deleting their account leaves the family: only their own sign-in goes, and the children stay.
  if (!session.owner) {
    await removeAdult(f, session.parentId);
    await audit(SELF, "account.adult-left", f);
    if (session.verified) await sendEmail(leftFamilyEmail(session.email, appOrigin(req)));
    return json({ ok: true, left: true }, { cookie: clearCookie() });
  }
  let eraseAt: number;
  try {
    eraseAt = await queueDeletion(f, SELF, appOrigin(req), Date.now(), deviceLabel(req.headers.get("user-agent") ?? ""));
  } catch (e) {
    console.error("[delete account] could not stop the subscription", (e as Error).message);
    return error(502, "We couldn't stop your subscription just now, so your account was not deleted. Please try again in a moment.");
  }
  await recordActivity(req, session, "account-deleted");
  return json({ ok: true, eraseAt }, { cookie: clearCookie() });
}
