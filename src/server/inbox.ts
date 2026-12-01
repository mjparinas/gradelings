import "server-only";
import { APP_NAME, CONTACT_EMAIL } from "@/lib/brand";
import { EMAIL_SHOTS } from "@/lib/emailImages";
import { query, run } from "./db";
import { emailConfigured, sendEmail } from "./email";
import { hasRemoteImages } from "./emailHtml";
import { esc, layout } from "./emailLayout";

// Mail people send to us, which Resend receives. The panel reads it live from Resend's receiving API, so message
// bodies are never copied into our database; we only keep whether the admin has dealt with or answered each one.
// One Resend account receives for several domains (Liftsmith's getliftsmith.com too), so only mail addressed to our
// own domain (INBOX_DOMAINS, default the contact address's domain, gradelings.com) is listed or opened here.

const base = () => (process.env.RESEND_API_BASE ?? "https://api.resend.com").replace(/\/$/, "");

async function resend<T>(path: string): Promise<T> {
  const res = await fetch(`${base()}${path}`, { headers: { authorization: `Bearer ${process.env.RESEND_API_KEY}` }, cache: "no-store" });
  if (!res.ok) throw new Error(res.status === 401 || res.status === 403 ? "Resend refused the API key. It needs full access to read received mail." : `Resend answered ${res.status}.`);
  return (await res.json()) as T;
}

interface ResendReceived {
  id: string;
  from: string;
  to?: string[];
  cc?: string[];
  subject?: string | null;
  created_at: string;
  reply_to?: string[];
  message_id?: string;
  text?: string | null;
  html?: string | null;
  attachments?: { filename?: string; size?: number }[];
}

export interface InboxItem {
  id: string;
  from: string;
  fromEmail: string;
  to: string[];
  subject: string;
  receivedAt: number;
  attachments: number;
  /** The account the sender's address belongs to, if any. */
  familyId: string | null;
  handledAt: number | null;
  repliedAt: number | null;
  /** Archived by the admin: listed under Archived instead of the Inbox. */
  archivedAt: number | null;
}

/** "Pat <pat@example.com>" → "pat@example.com". */
export function addressOf(from: string): string {
  const m = /<([^>]+)>/.exec(from);
  return (m ? m[1] : from).trim().toLowerCase();
}

export const inboxConfigured = () => emailConfigured();

/** The domains whose mail this panel shows: INBOX_DOMAINS (comma-separated), else the contact address's domain. */
export function inboxDomains(): string[] {
  const set = (process.env.INBOX_DOMAINS ?? "")
    .split(",")
    .map((d) => d.trim().toLowerCase().replace(/^@/, ""))
    .filter(Boolean);
  return set.length ? set : [CONTACT_EMAIL.split("@")[1]!.toLowerCase()];
}

/** Whether a received message was addressed (to or cc) to one of our domains. */
export function isOurs(m: Pick<ResendReceived, "to" | "cc">, domains = inboxDomains()): boolean {
  return [...(m.to ?? []), ...(m.cc ?? [])].some((a) => domains.some((d) => addressOf(a).endsWith(`@${d}`)));
}

/** Resend pages read at most for one list, so a busy other domain in the same account can't make the panel slow. */
const MAX_PAGES = 5;

async function enrich(items: ResendReceived[]): Promise<InboxItem[]> {
  if (!items.length) return [];
  const ids = items.map((i) => i.id);
  const addrs = [...new Set(items.map((i) => addressOf(i.from)))];
  const marks = ids.length ? "?, ".repeat(ids.length).slice(0, -2) : "''";
  const amarks = "?, ".repeat(addrs.length).slice(0, -2);
  const [states, owners] = await Promise.all([
    query<{ email_id: string; handled_at: number | null; replied_at: number | null; archived_at: number | null }>(`SELECT email_id, handled_at, replied_at, archived_at FROM inbox_state WHERE email_id IN (${marks})`, ids),
    query<{ email: string; family_id: string }>(`SELECT email, family_id FROM parents WHERE role != 'student' AND email IN (${amarks})`, addrs),
  ]);
  const state = new Map(states.map((s) => [String(s.email_id), s]));
  const owner = new Map(owners.map((o) => [String(o.email), String(o.family_id)]));
  return items.map((i) => {
    const s = state.get(i.id);
    const fromEmail = addressOf(i.from);
    return {
      id: i.id,
      from: i.from,
      fromEmail,
      to: i.to ?? [],
      subject: i.subject?.trim() || "(no subject)",
      receivedAt: Date.parse(i.created_at) || 0,
      attachments: i.attachments?.length ?? 0,
      familyId: owner.get(fromEmail) ?? null,
      handledAt: s?.handled_at == null ? null : Number(s.handled_at),
      repliedAt: s?.replied_at == null ? null : Number(s.replied_at),
      archivedAt: s?.archived_at == null ? null : Number(s.archived_at),
    };
  });
}

/** The newest mail to our domain, a page at a time. `after` continues from the last id of the page before. */
export async function listInbox(opts: { limit?: number; after?: string } = {}): Promise<{ items: InboxItem[]; hasMore: boolean }> {
  const limit = Math.min(100, Math.max(1, opts.limit ?? 50));
  const ours: ResendReceived[] = [];
  let after = opts.after;
  let more = true;
  for (let page = 0; page < MAX_PAGES && more && ours.length < limit; page++) {
    const q = new URLSearchParams({ limit: "100" });
    if (after) q.set("after", after);
    const res = await resend<{ data?: ResendReceived[]; has_more?: boolean }>(`/emails/receiving?${q}`);
    const data = res.data ?? [];
    let stopped = false;
    for (const m of data) {
      after = m.id;
      if (isOurs(m)) ours.push(m);
      if (ours.length >= limit) {
        stopped = m !== data[data.length - 1];
        break;
      }
    }
    more = stopped || (Boolean(res.has_more) && data.length > 0);
  }
  return { items: await enrich(ours), hasMore: more };
}

/** Mail nobody has answered, marked as done or archived yet: the "Waiting" badge in the Inbox list. */
export const isWaiting = (m: Pick<InboxItem, "handledAt" | "repliedAt" | "archivedAt">) => !m.handledAt && !m.repliedAt && !m.archivedAt;

/** How many of the newest messages (the Inbox's first page) are waiting, for the count on the Inbox tab. */
export async function countWaiting(): Promise<number> {
  const { items } = await listInbox();
  return items.filter(isWaiting).length;
}

/** Turns an HTML email into plain text, for the "Plain text" view and for AI drafts. */
export function htmlToText(html: string): string {
  return html
    .replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/gi, "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|div|li|tr|h[1-6])>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export interface InboxMessage extends InboxItem {
  text: string;
  /** The mail has an HTML part, which the panel shows sanitized in a sandboxed frame (`/api/admin/inbox/view/`). */
  hasHtml: boolean;
  /** Its HTML would load images from the internet, which stay blocked until the admin asks. */
  remoteImages: boolean;
  replyTo: string;
  messageId: string | null;
  attachmentNames: string[];
}

/** One received message; another domain's mail in the same Resend account is never opened here. */
async function received(id: string): Promise<ResendReceived> {
  const m = await resend<ResendReceived>(`/emails/receiving/${encodeURIComponent(id)}`);
  if (!isOurs(m)) throw new Error("Resend has no such message.");
  return m;
}

export async function getInboxMessage(id: string): Promise<InboxMessage> {
  const m = await received(id);
  const [item] = await enrich([m]);
  return {
    ...item,
    text: (m.text?.trim() || htmlToText(m.html ?? "")).slice(0, 50_000),
    hasHtml: Boolean(m.html?.trim()),
    remoteImages: hasRemoteImages(m.html ?? ""),
    replyTo: addressOf(m.reply_to?.[0] ?? m.from),
    messageId: m.message_id ?? null,
    attachmentNames: (m.attachments ?? []).map((a) => a.filename ?? "attachment"),
  };
}


/** A received email's raw HTML, for `sanitizeEmailHtml`; its text part, escaped, when it has no HTML. */
export async function getInboxHtml(id: string): Promise<string> {
  const m = await received(id);
  if (m.html?.trim()) return m.html;
  return `<pre style="white-space:pre-wrap;font-family:inherit">${esc(m.text ?? "")}</pre>`;
}

export async function markHandled(id: string, handled: boolean): Promise<void> {
  await run("INSERT INTO inbox_state (email_id, handled_at) VALUES (?, ?) ON CONFLICT (email_id) DO UPDATE SET handled_at = excluded.handled_at", [id, handled ? Date.now() : null]);
}

/** Archiving moves a message out of the Inbox list into Archived; it stays in Resend either way. */
export async function markArchived(id: string, archived: boolean): Promise<void> {
  await run("INSERT INTO inbox_state (email_id, archived_at) VALUES (?, ?) ON CONFLICT (email_id) DO UPDATE SET archived_at = excluded.archived_at", [id, archived ? Date.now() : null]);
}

/** Answers a received email as a threaded reply, and marks it answered. Uses the branded layout with an app photo. */
export async function replyToInbox(id: string, text: string, admin: string, origin: string): Promise<boolean> {
  const m = await getInboxMessage(id);
  const subject = /^re:/i.test(m.subject) ? m.subject : `Re: ${m.subject === "(no subject)" ? APP_NAME : m.subject}`;
  const paras = text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const branded = layout({
    kind: "reply",
    to: m.replyTo,
    origin,
    subject,
    heading: `A note from ${APP_NAME}`,
    body: paras,
    hero: EMAIL_SHOTS.parent,
    spotlight: {
      title: "Parent area, any time",
      body: "Reports, children, settings and subscription all live under Parents. Questions? Just reply — a real person reads every message.",
      accent: 0,
    },
    footnote: `Sent by the ${APP_NAME} team. Reply to this email to continue the conversation.`,
  });
  const sent = await sendEmail({
    ...branded,
    // Keep the owner's typed plain text as the text part so the reply reads naturally in plain-text clients.
    text,
    kind: "reply",
    label: subject,
    sentBy: admin,
    ...(m.messageId ? { headers: { "In-Reply-To": m.messageId, References: m.messageId } } : {}),
  });
  if (sent.ok) {
    const now = Date.now();
    await run(
      "INSERT INTO inbox_state (email_id, handled_at, replied_at, replied_by) VALUES (?, ?, ?, ?) ON CONFLICT (email_id) DO UPDATE SET handled_at = excluded.handled_at, replied_at = excluded.replied_at, replied_by = excluded.replied_by",
      [id, now, now, admin],
    );
  }
  return sent.ok;
}
