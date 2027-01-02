import "server-only";
import { DELETE_GRACE_DAYS } from "@/lib/accountDeletion";
import { audit } from "./admin";
import { familyPath, sendAlert } from "./alerts";
import { batch, query, run } from "./db";
import { deleteFamilyData } from "./deleteFamily";
import { sendEmail } from "./email";
import { accountDeletedEmail, accountQueuedEmail, accountRestoredEmail } from "./emailTemplates";
import { cancelSubscriptions, listSubscriptions, setCancelAtPeriodEnd, stopRenewals, stripeCancellationConfigured } from "./stripe";

// The delete queue. Deleting an account locks it straight away (nobody can sign in, nothing is emailed or shown) and
// its data is erased DELETE_GRACE_DAYS later by the daily job. Until then an admin can put it back from Users.
// A family is in the queue exactly while `families.delete_at` is set.

const DAY = 86_400_000;
/** Most accounts one run erases; the rest wait for the next. */
const PER_RUN = 100;
/** Who the change log names when the family deleted its own account. */
export const SELF = "the account's owner";

/** When this family's data is erased for good, or null when it isn't in the queue. */
export async function deletionDate(familyId: string): Promise<number | null> {
  const at = (await query<{ delete_at: number | null }>("SELECT delete_at FROM families WHERE id = ?", [familyId]))[0]?.delete_at;
  return at == null ? null : Number(at);
}

/** The same, for the account with this email. */
export async function deletionDateFor(email: string): Promise<number | null> {
  const at = (await query<{ delete_at: number | null }>("SELECT f.delete_at FROM parents p JOIN families f ON f.id = p.family_id WHERE p.email = ?", [email]))[0]?.delete_at;
  return at == null ? null : Number(at);
}

const ownerOf = async (familyId: string) =>
  (await query<{ email: string; email_verified_at: number | null }>("SELECT email, email_verified_at FROM parents WHERE family_id = ? ORDER BY CASE WHEN family_role = 'adult' THEN 1 ELSE 0 END, created_at LIMIT 1", [familyId]))[0];

/**
 * Locks an account and puts it in the queue. Renewals stop first: if Stripe can't be reached this throws and nothing
 * has changed. `device` is what the family deleted it from, for the email. Returns when the data will be erased.
 */
export async function queueDeletion(familyId: string, by: string, origin: string, now = Date.now(), device?: string): Promise<number> {
  const already = await deletionDate(familyId);
  if (already) return already;
  const family = (await query<{ stripe_customer: string | null }>("SELECT stripe_customer FROM families WHERE id = ?", [familyId]))[0];
  const stopped = family?.stripe_customer && stripeCancellationConfigured() ? await stopRenewals(family.stripe_customer) : [];
  const deleteAt = now + DELETE_GRACE_DAYS * DAY;
  const parents = "SELECT id FROM parents WHERE family_id = ?";
  // Classes this account owns that have nobody else to run them: their students are signed out too. A co-teacher carries on.
  const alone = `SELECT c.id FROM classes c WHERE c.owner_parent_id IN (${parents}) AND NOT EXISTS (SELECT 1 FROM class_teachers t WHERE t.class_id = c.id)`;
  await batch([
    { sql: "UPDATE families SET deleted_at = ?, delete_at = ?, deleted_subs = ?, updated_at = ? WHERE id = ? AND delete_at IS NULL", args: [now, deleteAt, JSON.stringify(stopped), now, familyId] },
    { sql: `DELETE FROM sessions WHERE parent_id IN (SELECT parent_id FROM students WHERE class_id IN (${alone}))`, args: [familyId] },
    { sql: "DELETE FROM sessions WHERE family_id = ?", args: [familyId] },
    { sql: `DELETE FROM auth_tokens WHERE parent_id IN (${parents})`, args: [familyId] },
    { sql: "DELETE FROM mcp_tokens WHERE family_id = ?", args: [familyId] },
    { sql: "DELETE FROM family_invites WHERE family_id = ?", args: [familyId] },
    { sql: `DELETE FROM class_invites WHERE invited_by IN (${parents})`, args: [familyId] },
    { sql: `DELETE FROM roster_imports WHERE parent_id IN (${parents})`, args: [familyId] },
    { sql: "DELETE FROM push_devices WHERE family_id = ?", args: [familyId] },
  ]);
  const held = (await query<{ children: number; events: number }>("SELECT (SELECT COUNT(*) FROM profiles WHERE family_id = ?) AS children, (SELECT COUNT(*) FROM events WHERE family_id = ?) AS events", [familyId, familyId]))[0];
  await audit(by, "account.delete", familyId, { eraseAt: new Date(deleteAt).toISOString(), children: Number(held.children), events: Number(held.events), subscriptions: stopped.length });
  const owner = await ownerOf(familyId);
  if (owner?.email_verified_at != null) await sendEmail(accountQueuedEmail(owner.email, origin, deleteAt, stopped.length > 0, device));
  return deleteAt;
}

/**
 * Takes an account out of the queue: its people can sign in again and everything is as it was. Subscriptions that
 * deleting it stopped renew again, unless their paid time ran out meanwhile. Throws, changing nothing here, if Stripe
 * can't be reached. Returns null when the family isn't in the queue.
 */
export async function restoreAccount(familyId: string, by: string, origin: string, now = Date.now()): Promise<{ renewing: number; planEnded: boolean } | null> {
  const row = (await query<{ delete_at: number | null; deleted_subs: string | null; stripe_customer: string | null }>("SELECT delete_at, deleted_subs, stripe_customer FROM families WHERE id = ?", [familyId]))[0];
  if (row?.delete_at == null) return null;
  let stopped: string[] = [];
  try {
    stopped = JSON.parse(row.deleted_subs ?? "[]") as string[];
  } catch {
    /* nothing remembered */
  }
  let renewing = 0;
  let renewsAt: number | null = null;
  if (stopped.length && row.stripe_customer && stripeCancellationConfigured()) {
    for (const s of await listSubscriptions(row.stripe_customer)) {
      if (!stopped.includes(s.id)) continue;
      if (s.cancelAtPeriodEnd) await setCancelAtPeriodEnd(s.id, false);
      renewing++;
      renewsAt = s.currentPeriodEnd;
    }
  }
  await run("UPDATE families SET deleted_at = NULL, delete_at = NULL, deleted_subs = NULL, updated_at = ? WHERE id = ?", [now, familyId]);
  const planEnded = stopped.length > renewing;
  await audit(by, "account.restore", familyId, { renewing, planEnded });
  const owner = await ownerOf(familyId);
  if (owner?.email_verified_at != null) await sendEmail(accountRestoredEmail(owner.email, origin, renewsAt, planEnded));
  return { renewing, planEnded };
}

/** Erases one account in the queue for good, now. Throws, erasing nothing, if Stripe can't be reached. Returns false when it isn't in the queue (any more). */
export async function eraseAccount(familyId: string, by: string, origin: string): Promise<boolean> {
  const row = (await query<{ delete_at: number | null; stripe_customer: string | null }>("SELECT delete_at, stripe_customer FROM families WHERE id = ?", [familyId]))[0];
  if (row?.delete_at == null) return false;
  if (row.stripe_customer && stripeCancellationConfigured()) await cancelSubscriptions(row.stripe_customer);
  const owner = await ownerOf(familyId);
  const accounts = Number((await query<{ n: number }>("SELECT COUNT(*) AS n FROM parents WHERE family_id = ?", [familyId]))[0].n);
  // Stripe can take a while to answer, and an admin may have restored the account meanwhile.
  if ((await deletionDate(familyId)) == null) return false;
  await deleteFamilyData(familyId);
  // The record keeps no email: the account is gone, and so is what identified it.
  await audit(by, "account.erase", familyId, { accounts });
  if (owner?.email_verified_at != null) await sendEmail(accountDeletedEmail(owner.email, origin));
  return true;
}

/** The daily job's part: erases every account whose time is up. One that fails stays in the queue for the next day and the admins are told. */
export async function eraseDue(origin: string, now = Date.now(), over: () => boolean = () => false): Promise<{ erased: number; done: boolean }> {
  const due = await query<{ id: string }>(`SELECT id FROM families WHERE delete_at IS NOT NULL AND delete_at <= ? ORDER BY delete_at LIMIT ${PER_RUN}`, [now]);
  let erased = 0;
  for (const f of due) {
    if (over()) return { erased, done: false };
    try {
      if (await eraseAccount(f.id, "daily job", origin)) erased++;
    } catch (e) {
      console.error("[delete queue] could not erase one account", (e as Error).message);
      await sendAlert(`erase-failed:${f.id}`, { subject: "A deleted account could not be erased", lines: ["Its time in the delete queue is up, but the subscription couldn't be cancelled or the data couldn't be deleted. It is tried again every day.", "You can also open it and choose Erase Now."], path: familyPath(f.id) }, now, origin);
    }
  }
  return { erased, done: true };
}
