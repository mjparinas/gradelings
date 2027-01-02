import "server-only";
import { createClient, type Client, type InValue } from "@libsql/client";
import { createHash } from "node:crypto";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

// One SQLite-compatible database: a local file in development, or a hosted
// libSQL/Turso database in production (set DATABASE_URL + DATABASE_AUTH_TOKEN, or the
// TURSO_DATABASE_URL + TURSO_AUTH_TOKEN pair that the Vercel Marketplace integration creates).

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS families (
    id TEXT PRIMARY KEY,
    created_at INTEGER NOT NULL,
    trial_ends_at INTEGER NOT NULL,
    plan TEXT NOT NULL DEFAULT 'trial',
    stripe_customer TEXT,
    subscription_status TEXT,
    subscription_interval TEXT,
    current_period_end INTEGER,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS parents (
    id TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    parent_id TEXT NOT NULL,
    family_id TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS profiles_family ON profiles (family_id)`,
  `CREATE TABLE IF NOT EXISTS child_settings (
    profile_id TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    data TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS events (
    seq INTEGER PRIMARY KEY AUTOINCREMENT,
    id TEXT NOT NULL UNIQUE,
    family_id TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    t INTEGER NOT NULL,
    data TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS events_family_seq ON events (family_id, seq)`,
  `CREATE INDEX IF NOT EXISTS events_profile ON events (profile_id, t)`,
  // A family's running event count, so a sync checks its storage cap with one row read, not a count of every event.
  `CREATE TABLE IF NOT EXISTS family_event_counts (
    family_id TEXT PRIMARY KEY,
    n INTEGER NOT NULL,
    counted_at INTEGER NOT NULL
  )`,
  // One-time tokens for password reset and email confirmation. Only a hash is stored.
  `CREATE TABLE IF NOT EXISTS auth_tokens (
    token_hash TEXT PRIMARY KEY,
    parent_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    expires_at INTEGER NOT NULL,
    used_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS auth_tokens_parent ON auth_tokens (parent_id)`,
  // Shared across serverless instances, unlike an in-memory counter.
  `CREATE TABLE IF NOT EXISTS rate_limits (
    key TEXT PRIMARY KEY,
    count INTEGER NOT NULL,
    reset_at INTEGER NOT NULL
  )`,
  // Read-only report links a parent can share and revoke.
  `CREATE TABLE IF NOT EXISTS report_shares (
    token_hash TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    days INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS report_shares_family ON report_shares (family_id)`,
  // "Report a problem" on a question: fixed reasons only, no free text from children.
  `CREATE TABLE IF NOT EXISTS question_reports (
    id TEXT PRIMARY KEY,
    family_id TEXT,
    unit_key TEXT NOT NULL,
    prompt TEXT NOT NULL,
    reason TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  // "How's Gradelings?": a grown-up's rating and a line of feedback. No child data; family_id is null when no one was signed in.
  `CREATE TABLE IF NOT EXISTS app_feedback (
    id TEXT PRIMARY KEY,
    family_id TEXT,
    parent_id TEXT,
    audience TEXT NOT NULL,
    rating INTEGER,
    topic TEXT,
    comment TEXT NOT NULL DEFAULT '',
    can_reply INTEGER NOT NULL DEFAULT 0,
    created_at INTEGER NOT NULL,
    handled_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS app_feedback_created ON app_feedback (created_at)`,
  // Classroom mode. A teacher is an ordinary account; a class never stores anything about a child
  // beyond the link a parent chose to make with the join code.
  `CREATE TABLE IF NOT EXISTS classes (
    id TEXT PRIMARY KEY,
    owner_parent_id TEXT NOT NULL,
    name TEXT NOT NULL,
    grade TEXT NOT NULL,
    join_code TEXT NOT NULL UNIQUE,
    created_at INTEGER NOT NULL,
    closed_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS classes_owner ON classes (owner_parent_id)`,
  `CREATE TABLE IF NOT EXISTS class_members (
    class_id TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    family_id TEXT NOT NULL,
    joined_at INTEGER NOT NULL,
    PRIMARY KEY (class_id, profile_id)
  )`,
  `CREATE INDEX IF NOT EXISTS class_members_family ON class_members (family_id)`,
  // Stripe events already handled, so a redelivered webhook is a no-op.
  // A roster read from Google Classroom, Clever or ClassLink while a teacher reviews it: class names, the provider's ids and
  // students' first names, and nothing else. Deleted when the teacher imports or discards it, and after half an hour.
  `CREATE TABLE IF NOT EXISTS roster_imports (
    id TEXT PRIMARY KEY,
    parent_id TEXT NOT NULL,
    provider TEXT NOT NULL,
    data TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS roster_imports_parent ON roster_imports (parent_id)`,
  `CREATE TABLE IF NOT EXISTS stripe_events (
    id TEXT PRIMARY KEY,
    created_at INTEGER NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE TABLE IF NOT EXISTS class_assignments (
    class_id TEXT NOT NULL,
    unit_key TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (class_id, unit_key)
  )`,
  // Who an assigned unit is for, when the teacher picked students. No rows for a unit means the whole class.
  `CREATE TABLE IF NOT EXISTS class_assignment_students (
    class_id TEXT NOT NULL,
    unit_key TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    PRIMARY KEY (class_id, unit_key, profile_id)
  )`,
  `CREATE INDEX IF NOT EXISTS class_assignment_students_profile ON class_assignment_students (profile_id)`,
  // Students a teacher added to a class. Each one has their own hidden family record (a profile
  // and its events), owned by the class: it is deleted when the student is removed or the class closes.
  `CREATE TABLE IF NOT EXISTS students (
    id TEXT PRIMARY KEY,
    class_id TEXT NOT NULL,
    family_id TEXT NOT NULL,
    parent_id TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    login_code TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    UNIQUE (class_id, login_code)
  )`,
  `CREATE INDEX IF NOT EXISTS students_class ON students (class_id)`,
  // Ten-character codes sign in on their own, so they are unique across every class. Older eight-character codes are unique per class only.
  `CREATE UNIQUE INDEX IF NOT EXISTS students_one_code ON students (login_code) WHERE length(login_code) = 10`,
  // Co-teachers: other teacher accounts that share a class with its owner. The owner invites by
  // email; the invitation is kept by address only (so it never reveals whether an account exists)
  // and the invitee accepts it while signed in with that confirmed email.
  `CREATE TABLE IF NOT EXISTS class_teachers (
    class_id TEXT NOT NULL,
    parent_id TEXT NOT NULL,
    joined_at INTEGER NOT NULL,
    PRIMARY KEY (class_id, parent_id)
  )`,
  `CREATE INDEX IF NOT EXISTS class_teachers_parent ON class_teachers (parent_id)`,
  `CREATE TABLE IF NOT EXISTS class_invites (
    class_id TEXT NOT NULL,
    email TEXT NOT NULL,
    invited_by TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (class_id, email)
  )`,
  `CREATE INDEX IF NOT EXISTS class_invites_email ON class_invites (email)`,
  // Live questions a teacher asks the class in real time. Online only and short-lived: rows older
  // than a day are deleted whenever a teacher starts a new one. Answers are a choice id, never free text,
  // and don't touch a child's practice events, so they never change levels, XP or reports.
  `CREATE TABLE IF NOT EXISTS live_questions (
    id TEXT PRIMARY KEY,
    class_id TEXT NOT NULL,
    unit_key TEXT NOT NULL,
    n INTEGER NOT NULL,
    data TEXT NOT NULL,
    started_by TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    revealed_at INTEGER,
    ended_at INTEGER,
    next_swaps INTEGER DEFAULT 0,
    next_data TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS live_questions_class ON live_questions (class_id, created_at)`,
  `CREATE TABLE IF NOT EXISTS live_answers (
    question_id TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    family_id TEXT NOT NULL,
    choice TEXT NOT NULL,
    correct INTEGER NOT NULL,
    at INTEGER NOT NULL,
    PRIMARY KEY (question_id, profile_id)
  )`,
  `CREATE INDEX IF NOT EXISTS live_answers_family ON live_answers (family_id)`,
  // When a class student's device last asked for a live question, and when it last said it was leaving (tab hidden
  // or closed). Times only, kept for a day, shown to the class's teachers as a quiet "away" on the desk.
  `CREATE TABLE IF NOT EXISTS live_presence (
    class_id TEXT NOT NULL,
    profile_id TEXT NOT NULL,
    family_id TEXT NOT NULL,
    seen_at INTEGER NOT NULL,
    left_at INTEGER,
    PRIMARY KEY (class_id, profile_id)
  )`,
  `CREATE INDEX IF NOT EXISTS live_presence_family ON live_presence (family_id)`,
  // A class timer a teacher starts for the whole class: one row per class, deleted when stopped or with the class.
  // It holds a note and times only, nothing about a child.
  `CREATE TABLE IF NOT EXISTS class_timers (
    class_id TEXT PRIMARY KEY,
    label TEXT NOT NULL,
    total_ms INTEGER NOT NULL,
    ends_at INTEGER,
    paused_left INTEGER,
    updated_at INTEGER NOT NULL
  )`,
  // When a teacher last had a class's Live tab open, so students' devices look often while someone is there. A time only.
  `CREATE TABLE IF NOT EXISTS class_presence (
    class_id TEXT PRIMARY KEY,
    seen_at INTEGER NOT NULL
  )`,
  // A weekly question goal a teacher sets for the whole class: a target and the teacher's time zone offset, nothing about a child.
  `CREATE TABLE IF NOT EXISTS class_goals (
    class_id TEXT PRIMARY KEY,
    target INTEGER NOT NULL,
    tz_offset INTEGER NOT NULL DEFAULT 0,
    updated_at INTEGER NOT NULL
  )`,
  // Weekly-report browser notifications were removed (the weekly email says the same); drop any saved push addresses.
  `DROP TABLE IF EXISTS push_subscriptions`,
  // Codes the owner hands out: free access for a number of days (or for life), or a discount at checkout.
  // `code` is stored upper-case. `days` NULL with kind 'access' means lifetime.
  // A discount lasts `duration` ('once', 'repeating' for `months` months, or 'forever'); its Stripe coupon is made on first use.
  `CREATE TABLE IF NOT EXISTS redeem_codes (
    code TEXT PRIMARY KEY,
    kind TEXT NOT NULL,
    days INTEGER,
    percent_off INTEGER,
    duration TEXT,
    months INTEGER,
    stripe_coupon TEXT,
    max_uses INTEGER,
    uses INTEGER NOT NULL DEFAULT 0,
    expires_at INTEGER,
    note TEXT,
    created_at INTEGER NOT NULL,
    disabled_at INTEGER
  )`,
  // Each family can use a code once.
  `CREATE TABLE IF NOT EXISTS code_redemptions (
    code TEXT NOT NULL,
    family_id TEXT NOT NULL,
    redeemed_at INTEGER NOT NULL,
    PRIMARY KEY (code, family_id)
  )`,
  `CREATE INDEX IF NOT EXISTS code_redemptions_family ON code_redemptions (family_id)`,
  // The founding-family code, made once so the owner never has to (FOUNDER_CODE in src/lib/promo.ts): 33% off
  // every payment. Disabling or changing it in the admin panel sticks, because an existing row is left alone.
  `INSERT OR IGNORE INTO redeem_codes (code, kind, percent_off, duration, note, created_at)
    VALUES ('FOUNDER', 'discount', 33, 'forever', 'Founding families: 33% off for life', CAST(strftime('%s', 'now') AS INTEGER) * 1000)`,
  // Friends-and-family code (owner, November 2026): free access for life, 10 uses. Seeded once because production
  // admin access isn't reachable from the agent; an existing row is left alone, so changing or disabling it in the admin sticks.
  `INSERT OR IGNORE INTO redeem_codes (code, kind, days, max_uses, note, created_at)
    VALUES ('FRIENDS', 'access', NULL, 10, 'Friends and family: lifetime access, 10 uses', CAST(strftime('%s', 'now') AS INTEGER) * 1000)`,
  // Comeback after cancelling the family plan (cancel-comeback-email): discount on the next checkout.
  `INSERT OR IGNORE INTO redeem_codes (code, kind, percent_off, duration, note, created_at)
    VALUES ('COMEBACK', 'discount', 20, 'once', 'Comeback after cancelling the family plan', CAST(strftime('%s', 'now') AS INTEGER) * 1000)`,
  // Site-wide sales (src/server/promo.ts): a banner on the public pages naming a redeem code, from starts_at to ends_at.
  `CREATE TABLE IF NOT EXISTS promotions (
    id TEXT PRIMARY KEY,
    preset TEXT NOT NULL,
    emoji TEXT NOT NULL,
    headline TEXT NOT NULL,
    body TEXT NOT NULL,
    code TEXT NOT NULL,
    link TEXT NOT NULL,
    starts_at INTEGER NOT NULL,
    ends_at INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    created_by TEXT NOT NULL,
    stopped_at INTEGER
  )`,
  // Admin panel. Flags are defined in src/lib/flags.ts; a row exists once an admin has changed one.
  `CREATE TABLE IF NOT EXISTS feature_flags (
    key TEXT PRIMARY KEY,
    enabled INTEGER NOT NULL,
    rollout INTEGER NOT NULL DEFAULT 100,
    updated_at INTEGER NOT NULL
  )`,
  // A flag forced on or off for one family (testers, a school trying something early).
  `CREATE TABLE IF NOT EXISTS flag_overrides (
    key TEXT NOT NULL,
    family_id TEXT NOT NULL,
    enabled INTEGER NOT NULL,
    created_at INTEGER NOT NULL,
    PRIMARY KEY (key, family_id)
  )`,
  `CREATE INDEX IF NOT EXISTS flag_overrides_family ON flag_overrides (family_id)`,
  // A/B tests. `variants` is JSON: [{ name, weight }]; the first is the control.
  `CREATE TABLE IF NOT EXISTS experiments (
    key TEXT PRIMARY KEY,
    description TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'draft',
    variants TEXT NOT NULL,
    winner TEXT,
    created_at INTEGER NOT NULL,
    started_at INTEGER,
    stopped_at INTEGER
  )`,
  // Which variant a signed-in family was shown, recorded the first time it asked, so results can be counted.
  `CREATE TABLE IF NOT EXISTS experiment_assignments (
    experiment TEXT NOT NULL,
    family_id TEXT NOT NULL,
    variant TEXT NOT NULL,
    assigned_at INTEGER NOT NULL,
    PRIMARY KEY (experiment, family_id)
  )`,
  `CREATE INDEX IF NOT EXISTS experiment_assignments_family ON experiment_assignments (family_id)`,
  // Every change made in the admin panel: who, what and when.
  `CREATE TABLE IF NOT EXISTS admin_audit (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    at INTEGER NOT NULL,
    admin TEXT NOT NULL,
    action TEXT NOT NULL,
    target TEXT,
    detail TEXT
  )`,
  // Who did what on a family's account: the signed-in adult, the kind of device and when (src/server/activity.ts). Never
  // where they were, and never a child's answers. Deleted with the family, and after a year.
  `CREATE TABLE IF NOT EXISTS account_activity (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_id TEXT NOT NULL,
    parent_id TEXT,
    at INTEGER NOT NULL,
    action TEXT NOT NULL,
    device TEXT,
    session TEXT,
    detail TEXT
  )`,
  // Private notes admins and support staff keep on a family ("asked about a refund by email"). Never shown to the
  // family, never about a child; deleted with the family.
  `CREATE TABLE IF NOT EXISTS family_notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    family_id TEXT NOT NULL,
    author TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS family_notes_family ON family_notes (family_id)`,
  // Money Stripe collected, one row per paid invoice, for the admin dashboard's revenue numbers. Amounts in
  // cents. family_id is cleared when a family deletes its account, so the totals stay but nobody is linked.
  `CREATE TABLE IF NOT EXISTS payments (
    id TEXT PRIMARY KEY,
    family_id TEXT,
    amount INTEGER NOT NULL,
    refunded INTEGER NOT NULL DEFAULT 0,
    currency TEXT NOT NULL,
    interval TEXT,
    paid_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS payments_paid_at ON payments (paid_at)`,
  `CREATE INDEX IF NOT EXISTS payments_family ON payments (family_id)`,
  // Why a subscription was cancelled, from the reason the parent picked in Stripe's billing portal. One row
  // per subscription; the reason only, never the comment. family_id is cleared when a family deletes its account.
  `CREATE TABLE IF NOT EXISTS cancellations (
    subscription_id TEXT PRIMARY KEY,
    family_id TEXT,
    reason TEXT NOT NULL,
    at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS cancellations_at ON cancellations (at)`,
  // Values the admin sets in the panel, such as monthly running costs.
  `CREATE TABLE IF NOT EXISTS admin_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )`,
  // Emails sent to accounts: which kind, when, and what Resend reported back (delivered, bounced...).
  // No message bodies, so children's names never land here; an admin email keeps its subject before names are filled in.
  `CREATE TABLE IF NOT EXISTS email_log (
    id TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    parent_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    label TEXT,
    status TEXT NOT NULL,
    provider_id TEXT,
    sent_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    sent_by TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS email_log_family ON email_log (family_id, sent_at)`,
  `CREATE INDEX IF NOT EXISTS email_log_sent ON email_log (sent_at)`,
  `CREATE INDEX IF NOT EXISTS email_log_provider ON email_log (provider_id)`,
  // Mail Resend received for us: only whether the admin has dealt with or answered it. The messages stay in Resend.
  `CREATE TABLE IF NOT EXISTS inbox_state (
    email_id TEXT PRIMARY KEY,
    handled_at INTEGER,
    replied_at INTEGER,
    replied_by TEXT,
    archived_at INTEGER
  )`,
  // To-do items the admin dismissed or snoozed, by item key, until a time.
  `CREATE TABLE IF NOT EXISTS admin_queue_hidden (
    key TEXT PRIMARY KEY,
    until INTEGER NOT NULL,
    at INTEGER NOT NULL
  )`,
  // Scheduled job runs and incoming webhooks, for the admin panel's System page. No personal data:
  // job counts and webhook event types only. Rows older than 60 days are cleared as new ones arrive.
  `CREATE TABLE IF NOT EXISTS job_runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    job TEXT NOT NULL,
    started_at INTEGER NOT NULL,
    finished_at INTEGER,
    ok INTEGER,
    detail TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS job_runs_job ON job_runs (job, started_at)`,
  `CREATE TABLE IF NOT EXISTS webhook_log (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    source TEXT NOT NULL,
    at INTEGER NOT NULL,
    ok INTEGER NOT NULL,
    type TEXT,
    error TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS webhook_log_source ON webhook_log (source, at)`,
  // One-time recovery codes for two-step sign-in, kept as hashes. A used code keeps its row (used_at) so it can't be used twice.
  `CREATE TABLE IF NOT EXISTS totp_backup_codes (
    parent_id TEXT NOT NULL,
    code_hash TEXT NOT NULL,
    used_at INTEGER,
    PRIMARY KEY (parent_id, code_hash)
  )`,
  // Devices that played with no parent account, for the admin dashboard's count. A one-way hash of the device's
  // random id and the last UTC day it played (days since 1970): no family, child, grade, province or result. Rows
  // older than 35 days are deleted by the daily job, and a device that signs in to an account is forgotten.
  `CREATE TABLE IF NOT EXISTS guest_devices (
    device_hash TEXT PRIMARY KEY,
    last_day INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS guest_devices_day ON guest_devices (last_day)`,
  // Failed sign-ins to admin and support accounts, for the System page's Admin security card and the alert for
  // repeated failures. Only addresses listed in ADMIN_EMAILS or SUPPORT_EMAILS are recorded (their own addresses,
  // never a visitor's), with which step failed. Rows older than 30 days are deleted as new ones are added.
  `CREATE TABLE IF NOT EXISTS staff_sign_in_failures (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    at INTEGER NOT NULL,
    email TEXT NOT NULL,
    step TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS staff_sign_in_failures_at ON staff_sign_in_failures (at)`,
  // Unsubscribe links in emails. Only the SHA-256 of each token is kept, like sessions and one-time tokens, so a copy of the
  // database can't unsubscribe anyone. created_at is null for tokens made before they were hashed (they never expire).
  `CREATE TABLE IF NOT EXISTS unsub_tokens (
    token_hash TEXT PRIMARY KEY,
    parent_id TEXT NOT NULL,
    created_at INTEGER
  )`,
  `CREATE INDEX IF NOT EXISTS unsub_tokens_parent ON unsub_tokens (parent_id)`,
  // Devices that agreed to notifications (Web Push). One row per browser endpoint; `kind` says who it is for: the parent
  // (a parent's own device) or one child (`profile_id`, switched on by a parent). Only the push address and its keys are
  // kept, never the child's practice. A dead endpoint (the browser says it is gone) is deleted when a send fails, and
  // rows go with the family. `last_day` is the last UTC day a notification was sent, so no device gets two in a day.
  `CREATE TABLE IF NOT EXISTS push_devices (
    endpoint_hash TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    parent_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    profile_id TEXT,
    endpoint TEXT NOT NULL,
    p256dh TEXT NOT NULL,
    auth TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    last_day TEXT,
    last_cheer_day TEXT
  )`,
  `CREATE INDEX IF NOT EXISTS push_devices_family ON push_devices (family_id)`,
  // A family owner's invitation to a second adult. Only the SHA-256 of the token is kept; the invitation names an email, expires and is used once.
  `CREATE TABLE IF NOT EXISTS family_invites (
    token_hash TEXT PRIMARY KEY,
    family_id TEXT NOT NULL,
    email TEXT NOT NULL,
    invited_by TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS family_invites_family ON family_invites (family_id)`,
  // That a locked part (a unit the free plan keeps closed, or a members-only part of the reports) was shown to a family's
  // device: when first and last, and on how many days. Family-level only, for the admin panel's paywall numbers.
  `CREATE TABLE IF NOT EXISTS paywall_seen (
    family_id TEXT NOT NULL,
    kind TEXT NOT NULL,
    first_at INTEGER NOT NULL,
    last_at INTEGER NOT NULL,
    days INTEGER NOT NULL DEFAULT 1,
    PRIMARY KEY (family_id, kind)
  )`,
  `CREATE INDEX IF NOT EXISTS paywall_seen_first ON paywall_seen (first_at)`,
  // MCP access tokens. Only the SHA-256 of each token is stored; the plain token is shown once.
  `CREATE TABLE IF NOT EXISTS mcp_tokens (
    token_hash TEXT PRIMARY KEY,
    parent_id TEXT NOT NULL,
    family_id TEXT NOT NULL,
    audience TEXT NOT NULL,
    staff_role TEXT,
    created_at INTEGER NOT NULL,
    last_used_at INTEGER,
    expires_at INTEGER NOT NULL,
    revoked_at INTEGER,
    can_write INTEGER NOT NULL DEFAULT 0
  )`,
  `CREATE INDEX IF NOT EXISTS mcp_tokens_family ON mcp_tokens (family_id)`,
  `CREATE INDEX IF NOT EXISTS mcp_tokens_parent ON mcp_tokens (parent_id)`,
];

/** Columns added after the first release. SQLite has no "ADD COLUMN IF NOT EXISTS". */
const PARENT_COLUMNS: [string, string][] = [
  ["email_verified_at", "INTEGER"],
  // Sign-up never signs a device in. The password typed there waits here, and joins the account only when the
  // email is confirmed in the same browser that signed up (that browser's cookie hashes to signup_cookie_hash).
  ["pending_password_hash", "TEXT"],
  ["signup_cookie_hash", "TEXT"],
  ["weekly_report", "INTEGER NOT NULL DEFAULT 0"],
  ["unsub_token", "TEXT"],
  ["last_weekly_at", "INTEGER"],
  ["trial_notice_at", "INTEGER"],
  ["trial_recap_at", "INTEGER"],
  ["trial_ended_at", "INTEGER"],
  ["cancel_comeback_at", "INTEGER"],
  ["practice_reminders", "INTEGER NOT NULL DEFAULT 0"],
  ["last_nudge_at", "INTEGER"],
  // 'parent' for ordinary accounts, 'student' for a class-owned student account (no email, no password).
  ["role", "TEXT NOT NULL DEFAULT 'parent'"],
  // 'parent' (default) or 'teacher': set when the account is made from the teacher area, or when it starts teaching a class.
  // Emails choose their content by it (src/server/audience.ts). Not a permission: a teacher can still be a parent.
  ["account_type", "TEXT NOT NULL DEFAULT 'parent'"],
  // Google's permanent id for the person who signs in with "Continue with Google" (src/server/google.ts). Null for password-only accounts.
  ["google_sub", "TEXT"],
  ["last_login_at", "INTEGER"],
  // News and tips the owner sends from the admin panel (on unless the parent unsubscribes).
  ["admin_mail", "INTEGER NOT NULL DEFAULT 1"],
  // Set when Resend reports a bounce or a spam complaint, so the panel stops emailing the address.
  ["email_bounced_at", "INTEGER"],
  // The teacher's classes they have hidden from their own class list (comma-separated class ids).
  ["hidden_classes", "TEXT"],
  // The school year (2025 for 2025-26) whose June year-in-review email was sent (src/lib/yearReview.ts).
  ["year_review_year", "INTEGER"],
  // The teacher's Monday class email (opt-in, from the teacher area), and when the last one went.
  ["class_digest", "INTEGER NOT NULL DEFAULT 0"],
  ["last_class_digest_at", "INTEGER"],
  // Two-step sign-in with an authenticator app (src/server/twoFactor.ts). The secret is encrypted when TWO_FACTOR_KEY is set.
  // `totp_pending` is a secret shown during setup and not yet confirmed; `totp_last_step` stops a code being used twice.
  ["totp_secret", "TEXT"],
  ["totp_pending", "TEXT"],
  ["totp_enabled_at", "INTEGER"],
  ["totp_last_step", "INTEGER"],
  // 'owner' for the account that made the family (and pays), 'adult' for a second grown-up the owner invited
  // (src/server/familyAdults.ts). An adult sees and manages the children but not billing, codes or deleting the family.
  ["family_role", "TEXT NOT NULL DEFAULT 'owner'"],
];

/** Which province's curriculum a class assigns units from, and its inactivity-retention state. */
const CLASS_COLUMNS: [string, string][] = [
  ["framework", "TEXT NOT NULL DEFAULT 'ca-bc'"],
  ["last_activity_at", "INTEGER NOT NULL DEFAULT 0"],
  ["inactive_warning_at", "INTEGER"],
  // A split class has a second grade (adjacent to `grade`). NULL for a single-grade class.
  ["grade2", "TEXT"],
  // A class brought in from Google Classroom, Clever or ClassLink: which one, and the provider's id for the class, so a later import joins it.
  ["roster_provider", "TEXT"],
  ["roster_course_id", "TEXT"],
];
// The grade a student is in, for a class with two grades. NULL means the class's own grade.
const MEMBER_COLUMNS: [string, string][] = [["grade", "TEXT"]];
/** A due date a teacher can set on an assigned unit (ms since epoch). */
// `goal`: how many questions the teacher asked for (homework); NULL means "until Proficient".
// `starts_at`: a unit scheduled ahead reaches students (and their parents) only from then; null means at once.
const ASSIGNMENT_COLUMNS: [string, string][] = [["due_at", "INTEGER"], ["goal", "INTEGER"], ["starts_at", "INTEGER"]];
// The login code a student had before a teacher gave them a new one, kept for a few minutes so "Undo" can restore it.
const STUDENT_COLUMNS: [string, string][] = [
  ["prev_login_code", "TEXT"],
  ["prev_code_at", "INTEGER"],
  // The provider's id for a student brought in by a roster import, so importing again doesn't add the same child twice.
  ["external_id", "TEXT"],
];
// `mfa_at`: when this sign-in passed the second step. Admin access needs it.
// `viewer`: the admin viewing as this family (src/server/viewAs.ts); such a session can only read.
const SESSION_COLUMNS: [string, string][] = [["user_agent", "TEXT"], ["mfa_at", "INTEGER"], ["viewer", "TEXT"]];
const AUTH_TOKEN_COLUMNS: [string, string][] = [["viewer", "TEXT"]];
// Mail the admin archived: hidden from the Inbox list (shown under Archived) until moved back.
const INBOX_COLUMNS: [string, string][] = [["archived_at", "INTEGER"]];
// The curriculum the child follows and what was on screen (choices, answer, picture as JSON), so a report can be judged.
const REPORT_COLUMNS: [string, string][] = [
  ["framework", "TEXT"],
  ["details", "TEXT"],
];
const FAMILY_COLUMNS: [string, string][] = [
  // How the account was made: 'card' (email-only card at the end of a lesson), 'site' (the sign-up form) or 'google'.
  // Null for accounts made before this was recorded. Family-level only, for the admin funnel (owner, November 8, 2026).
  ["signup_via", "TEXT"],
  // When this family last synced from the web, the Android app and the iPhone and iPad app (ms), for the admin panel's app mix.
  ["app_web_at", "INTEGER"],
  ["app_android_at", "INTEGER"],
  ["app_ios_at", "INTEGER"],
  // The school plan (ms): a teacher account with this in the future may import rosters while the `school-plan` flag is on.
  ["school_until", "INTEGER"],
  ["billing_event_at", "INTEGER NOT NULL DEFAULT 0"],
  // Referrals: this family's shareable code, the family that referred it, and when that family was thanked.
  ["referral_code", "TEXT"],
  ["referred_by", "TEXT"],
  ["referral_rewarded_at", "INTEGER"],
  // How many free months this family has earned by referring others. Kept on the referrer, so deleting
  // and re-creating a referred account can't reset the cap.
  ["referral_rewards", "INTEGER NOT NULL DEFAULT 0"],
  // Free access from a redeemed code ends at this time (ms). Separate from `plan`, so a Stripe webhook never undoes it.
  ["access_until", "INTEGER"],
  // A redeemed discount code applied at the next checkout.
  ["discount_code", "TEXT"],
  // 'US' when the first child added follows a US curriculum (src/lib/coppa.ts); decides the currency and US consent.
  ["country", "TEXT NOT NULL DEFAULT 'CA'"],
  // US parental consent (COPPA): when it was given, to which notice version, how ('email-plus' or 'payment'),
  // the token in the emails' withdraw link, when the delayed confirmation went out and when it was last withdrawn.
  ["consent_at", "INTEGER"],
  ["consent_version", "TEXT"],
  ["consent_method", "TEXT"],
  ["consent_token", "TEXT"],
  ["consent_followup_at", "INTEGER"],
  ["consent_revoked_at", "INTEGER"],
  // When a subscription the parent cancelled stops (ms), from Stripe's cancel_at or cancel_at_period_end. Null while it renews.
  ["cancel_at", "INTEGER"],
  // When that subscription was cancelled (ms), from Stripe's canceled_at. Null while it renews. The dashboard counts
  // a cancellation from this day, not from when the paid period runs out.
  ["cancelled_at", "INTEGER"],
  // The delete queue (src/server/deletionQueue.ts): when the account was deleted, when its data is erased for good, and
  // the subscriptions that deleting it stopped (a JSON list of ids), so restoring the account can turn them back on.
  ["deleted_at", "INTEGER"],
  ["delete_at", "INTEGER"],
  ["deleted_subs", "TEXT"],
];

// How many times the teacher swapped the previewed next live question (the seed variant it was drawn from), and the
// preview itself, kept so the teacher's screen doesn't regenerate it on every refresh.
const LIVE_COLUMNS: [string, string][] = [["next_swaps", "INTEGER DEFAULT 0"], ["next_data", "TEXT"]];

const STRIPE_EVENT_COLUMNS: [string, string][] = [["done", "INTEGER NOT NULL DEFAULT 0"]];
const PUSH_DEVICE_COLUMNS: [string, string][] = [["last_cheer_day", "TEXT"]];
// An admin token made to change things; every older token stays read-only.
const MCP_TOKEN_COLUMNS: [string, string][] = [["can_write", "INTEGER NOT NULL DEFAULT 0"]];

/** Every table that gains columns after its first release, with the columns to add. */
const COLUMNS: [string, [string, string][]][] = [
  ["sessions", SESSION_COLUMNS],
  ["auth_tokens", AUTH_TOKEN_COLUMNS],
  ["inbox_state", INBOX_COLUMNS],
  ["question_reports", REPORT_COLUMNS],
  ["families", FAMILY_COLUMNS],
  ["live_questions", LIVE_COLUMNS],
  ["classes", CLASS_COLUMNS],
  ["class_assignments", ASSIGNMENT_COLUMNS],
  ["class_members", MEMBER_COLUMNS],
  ["students", STUDENT_COLUMNS],
  ["parents", PARENT_COLUMNS],
  ["stripe_events", STRIPE_EVENT_COLUMNS],
  ["push_devices", PUSH_DEVICE_COLUMNS],
  ["mcp_tokens", MCP_TOKEN_COLUMNS],
];

/**
 * Indexes for the columns the app filters, joins and deletes by. Created after the columns exist. Each is
 * `IF NOT EXISTS`, so a live database gets only the ones it lacks, and none of them changes a query's answer.
 */
const INDEXES = [
  // The daily job looks for accounts whose time in the delete queue is up; almost no family is in it.
  `CREATE INDEX IF NOT EXISTS families_delete_at ON families (delete_at) WHERE delete_at IS NOT NULL`,
  `CREATE UNIQUE INDEX IF NOT EXISTS families_referral_code ON families (referral_code)`,
  `CREATE INDEX IF NOT EXISTS families_referred_by ON families (referred_by)`,
  `CREATE UNIQUE INDEX IF NOT EXISTS students_external ON students (class_id, external_id) WHERE external_id IS NOT NULL`,
  `CREATE UNIQUE INDEX IF NOT EXISTS parents_google_sub ON parents (google_sub) WHERE google_sub IS NOT NULL`,
  // Every sync reads a family's settings by family_id; the table's key is profile_id, so this was a full scan.
  `CREATE INDEX IF NOT EXISTS child_settings_family ON child_settings (family_id)`,
  // A family's page in the admin panel reads its own activity and what staff did to it; the daily job forgets old entries.
  `CREATE INDEX IF NOT EXISTS account_activity_family ON account_activity (family_id, at)`,
  `CREATE INDEX IF NOT EXISTS account_activity_at ON account_activity (at)`,
  `CREATE INDEX IF NOT EXISTS admin_audit_target ON admin_audit (target, id)`,
  // A family's accounts (deleting a family, the family page, emails to its parents).
  `CREATE INDEX IF NOT EXISTS parents_family ON parents (family_id, created_at)`,
  // The admin dashboard's activity, active-family and cohort figures look at events by time.
  `CREATE INDEX IF NOT EXISTS events_t ON events (t)`,
  // Signing out, signing out everywhere and deleting an account look sessions up by parent or family; the
  // cleanup of expired sessions and rate-limit counters ran as full scans.
  `CREATE INDEX IF NOT EXISTS sessions_parent ON sessions (parent_id)`,
  `CREATE INDEX IF NOT EXISTS sessions_family ON sessions (family_id)`,
  `CREATE INDEX IF NOT EXISTS sessions_expires ON sessions (expires_at)`,
  `CREATE INDEX IF NOT EXISTS rate_limits_reset ON rate_limits (reset_at)`,
  // Stripe's webhook finds a family by its customer id, and the consent link by its token.
  `CREATE INDEX IF NOT EXISTS families_stripe_customer ON families (stripe_customer) WHERE stripe_customer IS NOT NULL`,
  `CREATE INDEX IF NOT EXISTS families_consent_token ON families (consent_token) WHERE consent_token IS NOT NULL`,
  // The sweep that forgets an undo window's old code looks only at the few rows that still hold one.
  `CREATE INDEX IF NOT EXISTS students_prev_code ON students (prev_code_at) WHERE prev_code_at IS NOT NULL`,
  // The automatic nudges count what each one has sent.
  `CREATE INDEX IF NOT EXISTS email_log_sent_by ON email_log (sent_by, sent_at)`,
  // Only rows still holding a plain unsubscribe token match, so the check at start-up reads none instead of every parent.
  `CREATE INDEX IF NOT EXISTS parents_unsub_legacy ON parents (unsub_token) WHERE unsub_token IS NOT NULL`,
];

/**
 * Unsubscribe tokens used to be stored as they were emailed. Keeps the links already sent working by storing their hash, then
 * forgets the plain text. Safe to run again: it only touches rows that still hold a plain token.
 */
export async function hashLegacyUnsubTokens(c: Client) {
  const legacy = (await c.execute("SELECT id, unsub_token FROM parents WHERE unsub_token IS NOT NULL")).rows;
  for (const r of legacy) {
    // Hash first, forget second: if it stops in between, the next start finishes the job.
    await c.execute({ sql: "INSERT OR IGNORE INTO unsub_tokens (token_hash, parent_id, created_at) VALUES (?, ?, NULL)", args: [createHash("sha256").update(String(r.unsub_token)).digest("hex"), String(r.id)] });
    await c.execute({ sql: "UPDATE parents SET unsub_token = NULL WHERE id = ?", args: [String(r.id)] });
  }
}

/** Bump when `migrate` gains a one-time step that no schema or column change would show, so every database runs it once. */
const MIGRATION_REVISION = 1;

/** Changes whenever the schema, a column list, an index or the migration changes. */
function schemaFingerprint(): string {
  return createHash("sha256").update(JSON.stringify([MIGRATION_REVISION, SCHEMA, COLUMNS, INDEXES])).digest("hex").slice(0, 32);
}

const FINGERPRINT_KEY = "schema-fingerprint";

/** Whether this database was already brought up to date by this version of the code (one query). */
async function schemaIsCurrent(c: Client, fingerprint: string): Promise<boolean> {
  try {
    const rows = (await c.execute({ sql: "SELECT value FROM admin_settings WHERE key = ?", args: [FINGERPRINT_KEY] })).rows;
    return rows[0]?.value === fingerprint;
  } catch (e) {
    // A brand-new database has no tables yet. Anything else (a network error) must surface, not trigger a rebuild.
    if (/no such table/i.test((e as Error).message)) return false;
    throw e;
  }
}

/**
 * Brings the schema up to date in a handful of round trips (a hosted database costs one per statement): the tables in
 * one batch, every table's columns in one query, the missing columns in one batch, then the one-time steps and indexes.
 */
async function migrate(c: Client) {
  const have = new Map<string, Set<string>>();
  for (const r of (await c.execute("SELECT m.name AS tbl, p.name AS col FROM sqlite_master m, pragma_table_info(m.name) p WHERE m.type = 'table'")).rows) {
    const t = String(r.tbl);
    if (!have.has(t)) have.set(t, new Set());
    have.get(t)!.add(String(r.col));
  }
  const missing = (table: string, column: string) => !have.get(table)?.has(column);
  const alters: { sql: string; args: InValue[] }[] = [];
  for (const [table, columns] of COLUMNS) {
    for (const [name, type] of columns) if (missing(table, name)) alters.push({ sql: `ALTER TABLE ${table} ADD COLUMN ${name} ${type}`, args: [] });
  }
  if (alters.length) await c.batch(alters, "write");

  const after: { sql: string; args: InValue[] }[] = [];
  if (missing("families", "referral_rewards")) {
    // Once, when the counter arrives: start it from the rewards already given.
    after.push({ sql: "UPDATE families SET referral_rewards = (SELECT COUNT(*) FROM families r WHERE r.referred_by = families.id AND r.referral_rewarded_at IS NOT NULL)", args: [] });
  }
  if (missing("classes", "last_activity_at")) {
    // Once, when the column arrives: existing classes start their inactivity period from creation until a later sign-in.
    after.push({ sql: "UPDATE classes SET last_activity_at = created_at WHERE last_activity_at = 0", args: [] });
  }
  if (missing("parents", "account_type")) {
    // Once, when the column arrives: people who already teach a class are teachers.
    after.push({ sql: "UPDATE parents SET account_type = 'teacher' WHERE role = 'parent' AND (id IN (SELECT owner_parent_id FROM classes) OR id IN (SELECT parent_id FROM class_teachers))", args: [] });
  }
  for (const sql of INDEXES) after.push({ sql, args: [] });
  await c.batch(after, "write");

  await hashLegacyUnsubTokens(c);
}

/** Creates or updates every table, or does nothing but one read when this version already did. */
async function setup(c: Client) {
  const fingerprint = schemaFingerprint();
  if (await schemaIsCurrent(c, fingerprint)) return;
  await c.batch(SCHEMA.map((sql) => ({ sql, args: [] as InValue[] })), "write");
  await migrate(c);
  await c.execute({
    sql: "INSERT INTO admin_settings (key, value, updated_at) VALUES (?, ?, ?) ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at",
    args: [FINGERPRINT_KEY, fingerprint, Date.now()],
  });
}

let client: Client | null = null;
let ready: Promise<void> | null = null;

const LOCAL_DATABASE_URL = "file:./data/gradelings.db";

/** Each URL is paired with its own token, so a token from one database is never sent to another. */
export function databaseConfig(): { url: string; authToken?: string } {
  const env = process.env;
  if (env.DATABASE_URL) return { url: env.DATABASE_URL, authToken: env.DATABASE_AUTH_TOKEN || undefined };
  if (env.TURSO_DATABASE_URL) return { url: env.TURSO_DATABASE_URL, authToken: env.TURSO_AUTH_TOKEN || undefined };
  return { url: LOCAL_DATABASE_URL };
}

export function databaseUrl(): string {
  return databaseConfig().url;
}

export async function db(): Promise<Client> {
  if (!client) {
    const { url, authToken } = databaseConfig();
    if (url === LOCAL_DATABASE_URL && process.env.NODE_ENV === "production") {
      console.error("[db] DATABASE_URL and TURSO_DATABASE_URL are both unset; falling back to a local file, which fails on read-only hosts");
    }
    try {
      if (url.startsWith("file:")) mkdirSync(dirname(url.slice(5)), { recursive: true });
      const c = createClient({ url, authToken });
      client = c;
      ready = setup(c);
    } catch (e) {
      console.error("[db] could not open the database", (e as Error).message);
      throw e;
    }
  }
  const c = client;
  try {
    await ready;
  } catch (e) {
    // Forget the failed attempt so the next request tries again instead of failing forever.
    if (client === c) {
      client = null;
      ready = null;
      console.error("[db] setup failed; will retry on the next request", (e as Error).message);
    }
    throw e;
  }
  return c;
}

/**
 * Whether a database error is a passing network fault: a dropped connection ("fetch failed", a socket the
 * other side closed or reset, a timeout) or the database's proxy answering 502, 503 or 504. Turso sometimes
 * closes an idle keep-alive connection just as a serverless function reuses it; the next request works.
 */
export function isTransientDbError(e: unknown): boolean {
  for (let err = e, depth = 0; err && depth < 4; depth++) {
    const { message, code, cause } = err as { message?: unknown; code?: unknown; cause?: unknown };
    if (typeof code === "string" && /^(UND_ERR_SOCKET|UND_ERR_CLOSED|UND_ERR_CONNECT_TIMEOUT|ECONNRESET|ETIMEDOUT|EPIPE|EAI_AGAIN)$/.test(code)) return true;
    if (typeof message === "string" && /fetch failed|other side closed|socket hang up|HTTP status 50[234]\b/i.test(message)) return true;
    err = cause;
  }
  return false;
}

/** A plain SELECT, safe to send twice. Writes are never repeated: a dropped answer may hide a write that went through. */
function readOnly(sql: string): boolean {
  return /^\s*SELECT\b/i.test(sql);
}

export async function query<T = Record<string, unknown>>(sql: string, args: InValue[] = []): Promise<T[]> {
  try {
    const res = await (await db()).execute({ sql, args });
    return res.rows as unknown as T[];
  } catch (e) {
    if (!readOnly(sql) || !isTransientDbError(e)) throw e;
    // One more try on a fresh request; a second failure is a real outage and goes up as before.
    const res = await (await db()).execute({ sql, args });
    return res.rows as unknown as T[];
  }
}

export async function run(sql: string, args: InValue[] = []): Promise<number> {
  const res = await (await db()).execute({ sql, args });
  return res.rowsAffected;
}

export async function batch(statements: { sql: string; args: InValue[] }[]): Promise<void> {
  if (!statements.length) return;
  await (await db()).batch(statements, "write");
}
