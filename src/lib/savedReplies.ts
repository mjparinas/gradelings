import { DELETE_GRACE_DAYS } from "./accountDeletion";
import { APP_NAME } from "./brand";
import { FREE_UNITS_PER_COURSE, MAX_CHILDREN, REFUND_DAYS } from "./plan";

// Saved replies for the admin panel's inbox: answers to common questions, inserted into a reply and edited
// before sending. The owner can change them; until then these are used. `{app}` becomes the app's name.

export interface SavedReply {
  id: string;
  title: string;
  body: string;
}

export const DEFAULT_REPLIES: SavedReply[] = [
  {
    id: "billing",
    title: "Billing and cancelling",
    body: `Thanks for getting in touch — happy to help with billing.\n\nYou can see your plan, update your card, pause or cancel any time in the Parent area under Subscription. If you only need a break, Pause stops billing for one or three months and keeps your place so you can resume later. If you cancel, everything stays open until the end of the period you've paid for. After that (or while paused), the first ${FREE_UNITS_PER_COURSE} units of every course and a summary of each child's report stay free; later units, full reports, Math Facts and the games lock until you resume or rejoin.\n\nAny payment is refunded in full within ${REFUND_DAYS} days when you ask — no reason needed. If something was charged by mistake, just reply and I'll sort it out.`,
  },
  {
    id: "add-child",
    title: "Adding a child",
    body: `Happy to help! Open the Parent area, go to Children and tap "Add a child". A first name and grade is all it needs, and the family plan covers up to ${MAX_CHILDREN} children.\n\nEach child then picks their own player on the home screen. Tap Adventure and {app} matches lessons to their grade — Pre-K to Grade 9 — so there's nothing else to set up. One short session is enough to see how the reports fill in.`,
  },
  {
    id: "delete-account",
    title: "Deleting an account",
    body: `You can delete your account any time: Parent area, Account, then Delete my account. It locks straight away and any subscription stops renewing. Everything in it, every child's progress included, is erased for good ${DELETE_GRACE_DAYS} days later, so if you change your mind before then, just tell me and I'll bring it back.\n\nIf you'd rather I do it for you, reply to confirm and I'll take care of it.`,
  },
  {
    id: "thanks",
    title: "Thanks for the feedback",
    body: `Thank you so much for taking the time to write. I read every message, and notes like yours shape what we build next in {app}.\n\nIf there's ever anything else — a unit that felt off, a report that would help, or a moment that made practice click — I'd love to hear it.`,
  },
  {
    id: "trial-plan",
    title: "Trial ending / family plan",
    body: `Thanks for asking about the plan.\n\nDuring the free trial, every unit, game and full progress report is open. When the trial ends, the first ${FREE_UNITS_PER_COURSE} units of every course and a summary of each child's report stay free forever. What locks: later units they've already started, full reports (charts, every unit, printing and share links), Math Facts and the arcade games.\n\nThe family plan keeps all of that open for up to ${MAX_CHILDREN} children, so progress never hits a locked lesson. Any payment is refunded in full within ${REFUND_DAYS} days if it isn't right for your family. You can see the plans in the Parent area under Subscription, or on the public pricing page.\n\nHappy to answer anything else — just reply.`,
  },
  {
    id: "how-it-helps",
    title: "How practice helps",
    body: `Great question. {app} matches practice to your child's grade and curriculum, with kind feedback after every answer and short sessions that fit a busy day.\n\nWhat parents notice most: homework time gets calmer, and the Parent area reports show what's sinking in and what's worth another go — in the same language as the report card. Adventure picks a mix automatically, learning games are earned by practising (never by spending), and there's no ads and nothing for kids to buy.\n\nA few ten-minute sessions a week is enough to see the reports fill in. If you'd like, I can walk you through adding a child or opening Adventure.`,
  },
];

export const REPLY_LIMITS = { count: 30, title: 60, body: 5000 };

/** Checks a list from the panel. Returns an error to show, or null. */
export function repliesProblem(list: unknown): string | null {
  if (!Array.isArray(list)) return "Send a list of replies.";
  if (list.length > REPLY_LIMITS.count) return `Keep it to ${REPLY_LIMITS.count} saved replies.`;
  const ids = new Set<string>();
  for (const r of list as Partial<SavedReply>[]) {
    if (!r || typeof r.id !== "string" || !/^[a-z0-9-]{1,40}$/.test(r.id) || ids.has(r.id)) return "Each reply needs its own id.";
    ids.add(r.id);
    if (typeof r.title !== "string" || !r.title.trim() || r.title.length > REPLY_LIMITS.title) return `Give each reply a title under ${REPLY_LIMITS.title} characters.`;
    if (typeof r.body !== "string" || !r.body.trim() || r.body.length > REPLY_LIMITS.body) return `Keep each reply under ${REPLY_LIMITS.body} characters.`;
  }
  return null;
}

export const fillReply = (body: string) => body.replaceAll("{app}", APP_NAME);
