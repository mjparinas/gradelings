import { CONTACT_EMAIL } from "./brand";

// Deleting an account (owner, January 2, 2027; docs/decisions/2027-01-02-deleted-accounts-are-held-10-days.md): the parent
// types a phrase, the account locks at once, and its data is erased after a wait, so a mistake can be undone.

/** How long a deleted account is kept, locked, before it is erased for good. */
export const DELETE_GRACE_DAYS = 10;

/** What a person types to delete their account. */
export const DELETE_PHRASE = "delete my account";

/** Whether the phrase was typed. Capitals, extra spaces and a full stop don't matter. */
export function isDeletePhrase(v: unknown): boolean {
  return typeof v === "string" && v.length <= 60 && v.trim().toLowerCase().replace(/\s+/g, " ").replace(/\.$/, "") === DELETE_PHRASE;
}

/** "January 12, 2027". In UTC: the server doesn't know the family's time zone. */
export const deletionDay = (t: number) => new Date(t).toLocaleDateString("en-CA", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });

/** What someone who signs in to a locked account is told. */
export const lockedMessage = (deleteAt: number) => `This account was deleted and will be erased for good on ${deletionDay(deleteAt)}. To get it back before then, write to ${CONTACT_EMAIL}.`;
