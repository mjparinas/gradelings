import "server-only";
import { APP_NAME, CONTACT_EMAIL, PLAY_STORE_URL } from "@/lib/brand";
import { deletionDay } from "@/lib/accountDeletion";
import { EMAIL_SHOTS } from "@/lib/emailImages";
import { layout, type Spotlight } from "./emailLayout";
import { CONSENT_NOTICE } from "@/lib/coppa";
import { FREE_UNITS_PER_COURSE, MAX_CHILDREN, REFUND_DAYS, SUBSCRIBE_HREF, pricesFor } from "@/lib/plan";
import { COMEBACK_CODE, COMEBACK_PERCENT_OFF } from "@/lib/promo";
import type { CountryCode } from "@/lib/country";
import { stakeLine } from "@/lib/paywall";
import { tipForWeek } from "@/lib/emailFeatures";
import type { Email } from "./email";

import { schoolYearName, yearReviewLines, type YearReviewChild } from "@/lib/yearReview";

/** The mobile app, for emails where a parent is deciding how to use the product. iPhone and iPad are on their way, so not a link yet. */
const APP_SPOTLIGHT: Spotlight = {
  title: "Take it with you",
  body: `The ${APP_NAME} Android app is on Google Play: [Get it on Google Play](${PLAY_STORE_URL}). Lessons work offline and progress syncs with the website. An iPhone and iPad app is on its way; until then, the website works on any device.`,
  accent: 2,
};

/** `reports`: the account was made from an email alone to get the weekly report, so it has no password yet. */
export function verifyEmail(to: string, origin: string, token: string, reports = false, dest: "parents" | "teachers" = "parents"): Email {
  return layout({
    kind: "verify",
    to,
    origin,
    subject: `Confirm your email for ${APP_NAME}`,
    heading: `Welcome to ${APP_NAME}!`,
    body: reports
      ? [
          "Tap the button to confirm your email. That backs up your child's progress and starts the weekly progress report, so you can see what they're learning without asking.",
          `Next step, about a minute: add your child's first name and grade in the Parent area. ${APP_NAME} then picks lessons that match their grade (Pre-K to Grade 9), and the free trial has every lesson, game and report open.`,
          "To open the parent area on another device, ask for a sign-in link there: there's no password to remember.",
        ]
      : [
          "Tap the button to confirm your email. It unlocks your weekly progress report and lets you reset your password if you ever forget it.",
          `Next step, about a minute: add your child's first name and grade in the Parent area. ${APP_NAME} picks lessons that match their grade (Pre-K to Grade 9), and your free trial has every lesson, game and report open.`,
        ],
    hero: EMAIL_SHOTS.adventure,
    spotlight: APP_SPOTLIGHT,
    button: { label: "Confirm my email", url: `${origin}/account/verify/?token=${encodeURIComponent(token)}${dest === "teachers" ? "&to=teachers" : ""}` },
    footnote: "This link works for 3 days. If you didn't create an account, you can ignore this email.",
  });
}

/**
 * Sign-up never says whether an address is already registered, so an owner who "signs up" again gets this instead of
 * a confirmation link: where to sign in, and how to get back in if the password is forgotten.
 */
export function accountExistsEmail(to: string, origin: string): Email {
  return layout({
    kind: "reset",
    to,
    origin,
    subject: `You already have a ${APP_NAME} account`,
    heading: "You already have an account",
    body: [
      `Someone, maybe you, just tried to create a ${APP_NAME} account with this email address. It already has one, so nothing was changed.`,
      "To get in, sign in as usual. If you've forgotten your password, choose \"Forgot password\" on the sign-in form and we'll email you a link.",
    ],
    button: { label: "Go to sign in", url: `${origin}/account/sign-in/` },
    footnote: "If this wasn't you, you can ignore this email; your account is safe and nothing has changed.",
  });
}

export function resetEmail(to: string, origin: string, token: string): Email {
  return layout({
    kind: "reset",
    to,
    origin,
    subject: `Reset your ${APP_NAME} password`,
    heading: "Reset your password",
    body: ["We received a request to reset the password for your account. Use the button below to choose a new one."],
    button: { label: "Choose a new password", url: `${origin}/account/reset/?token=${encodeURIComponent(token)}` },
    footnote: "This link works for 1 hour and can be used once. If you didn't ask for this, you can ignore this email; your password hasn't changed.",
  });
}

/** `to` picks where the link lands once signed in: the parent area or the teacher area. */
export function magicLinkEmail(to: string, origin: string, token: string, dest: "parents" | "teachers" = "parents"): Email {
  return layout({
    kind: "magic",
    to,
    origin,
    subject: `Your ${APP_NAME} sign-in link`,
    heading: "Sign in with one tap",
    body: ["Use the button below to sign in. You won't need your password."],
    button: { label: "Sign in", url: `${origin}/account/magic/?token=${encodeURIComponent(token)}${dest === "teachers" ? "&to=teachers" : ""}` },
    footnote: "This link works for 15 minutes and can be used once. If you didn't ask for it, you can ignore this email; nobody can sign in without it.",
  });
}

/** For an account that signs in with its password (and a code), when someone asks it for a sign-in link. */
export function magicLinkUnavailableEmail(to: string, origin: string): Email {
  return layout({
    kind: "magic",
    to,
    origin,
    subject: `Sign-in links aren't available for your ${APP_NAME} account`,
    heading: "Please use your password",
    body: ["Someone asked for a sign-in link for this account. For security, this account signs in with its password (and a code from your authenticator app, if it has two-step sign-in turned on) instead of a link."],
    button: { label: "Go to sign in", url: `${origin}/parents/` },
    footnote: "If you didn't ask for this, you can ignore this email; nothing has changed.",
  });
}

/** What a child did during the trial: first name and practice totals only. */
export interface TrialChild {
  name: string;
  answers: number;
  activeDays: number;
  minutes: number;
  strength?: string;
  /** Units started, and the titles of those that lock when the trial ends (flag `personal-paywall`). */
  started?: number;
  locking?: string[];
}

function recapLines(children: TrialChild[]): string[] {
  return children
    .filter((c) => c.answers > 0)
    .flatMap((c) => {
      const stake = c.locking && stakeLine({ name: c.name, started: c.started ?? c.locking.length, locking: c.locking }, "trial");
      return [
        `${c.name} has practised on ${c.activeDays} ${c.activeDays === 1 ? "day" : "days"}: ${c.minutes} min and ${c.answers} questions so far.`,
        ...(c.strength ? [`  Going well: ${c.strength}`] : []),
        ...(stake ? [`  ${stake}`] : []),
      ];
    });
}

const WHAT_YOU_GET = `${APP_NAME} gives children curriculum-matched practice in math, reading and writing, science and social studies from Pre-K to Grade 9, with learning games and offline play, and gives you clear progress reports so you can see what's sinking in and what needs another go.`;

const KEEP_FREE = `After the trial, the first ${FREE_UNITS_PER_COURSE} units of every course and a summary of each child's report stay free forever. The family plan keeps every unit, mode, game and full report open for up to ${MAX_CHILDREN} children.`;

const QUIET_EMPATHY = "If practice has been quieter lately, you're not alone. Short sessions still count.";
const RESUME_VALUE = `${APP_NAME} picks up right where each child left off — grade-matched practice, games and reports stay ready when you are.`;
const TEAM_CLOSE = ["Cheers!", `From Team ${APP_NAME}`];

/** One honest sentence about the family plan prices for the family's country. */
export function familyPlanPriceLine(country?: CountryCode): string {
  const prices = pricesFor(country);
  return `The family plan keeps everything open for up to ${MAX_CHILDREN} children (${prices.year.label}, ${prices.year.note}, or ${prices.month.label}). There's no rush.`;
}

/** Mid-trial: what the trial has done so far. Sent once, to parents whose children have practised. */
export function trialRecapEmail(to: string, origin: string, daysLeft: number, children: TrialChild[], country?: CountryCode): Email {
  return layout({
    country,
    kind: "trial-recap",
    to,
    origin,
    subject: `${daysLeft} ${daysLeft === 1 ? "day" : "days"} left: here's what your ${APP_NAME} trial has done`,
    heading: "Your trial so far",
    body: [
      ...recapLines(children),
      QUIET_EMPATHY,
      RESUME_VALUE,
      `${daysLeft} ${daysLeft === 1 ? "day" : "days"} of the free trial left. Regular short sessions are what make skills stick, and the days you have left are the easiest time to build the habit.`,
      "Everything is open until then: every unit, the games, Adventure and the full reports in the Parent area. Open the reports to see what each child is strong at and what's worth another go.",
      KEEP_FREE,
      familyPlanPriceLine(country),
      `You can subscribe now, before the trial ends. You'll be charged at checkout and the paid plan starts that day. If it isn't right for your family, we'll refund any payment in full within ${REFUND_DAYS} days.`,
      ...TEAM_CLOSE,
    ],
    hero: EMAIL_SHOTS.reports,
    spotlight: {
      title: "Full reports",
      body: "Charts, every unit in your province's own levels, longer date ranges, printing and share links stay open with the family plan. A summary of each child's report stays free.",
      accent: 2,
      paid: true,
    },
    button: { label: "Keep everything open", url: `${origin}${SUBSCRIBE_HREF}` },
  });
}

export function trialEndingEmail(to: string, origin: string, daysLeft: number, children: TrialChild[] = [], country?: CountryCode): Email {
  const recap = recapLines(children);
  const days = `${daysLeft} ${daysLeft === 1 ? "day" : "days"}`;
  const names = children.filter((c) => c.answers > 0).map((c) => c.name);
  const who = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  return layout({
    country,
    kind: "trial-ending",
    to,
    origin,
    subject: recap.length ? `${days} left: here's how ${who} did on ${APP_NAME}` : `Your ${APP_NAME} free trial ends in ${days}`,
    heading: `Your free trial ends in ${days}`,
    body: [
      ...(recap.length
        ? [`Thanks for trying ${APP_NAME} with ${who}. Here's what the trial has done:`, ...recap, "That's a good start, and regular short sessions are what make it stick."]
        : [`Your children haven't had a long session yet. Ten minutes today is enough to see how ${APP_NAME} matches their grade before the trial ends.`]),
      QUIET_EMPATHY,
      RESUME_VALUE,
      WHAT_YOU_GET,
      KEEP_FREE,
      familyPlanPriceLine(country),
      `If ${recap.length ? "it's been working for your family" : "you'd like to keep going"}, you can subscribe before the trial ends to keep everything open. You'll be charged at checkout and the paid plan starts that day, with a full refund within ${REFUND_DAYS} days if it isn't right for your family. Nothing you need to do if you'd like to stay on the free units. No card was needed to start.`,
      ...TEAM_CLOSE,
    ],
    hero: EMAIL_SHOTS.adventure,
    spotlight: {
      title: "What the family plan keeps open",
      body: "Every unit, Adventure, Math Facts, the games and full reports, for up to " + MAX_CHILDREN + " children.",
      accent: 4,
      paid: true,
    },
    button: { label: "See plans and prices", url: `${origin}/pricing/` },
  });
}

/**
 * Calm follow-up sent once after a free trial ends (flag `trial-ended-email`), only when a child
 * practised during the trial. Reassures parents that progress is safe and started units reopen anytime.
 */
export function trialEndedEmail(to: string, origin: string, children: TrialChild[] = [], country?: CountryCode): Email {
  const active = children.filter((c) => c.answers > 0);
  const names = active.map((c) => c.name);
  const who = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  const lines = active.flatMap((c) => {
    const stake = c.locking && stakeLine({ name: c.name, started: c.started ?? c.locking.length, locking: c.locking }, "free");
    return [
      `${c.name} practised on ${c.activeDays} ${c.activeDays === 1 ? "day" : "days"} during the trial: ${c.minutes} min and ${c.answers} questions.`,
      ...(c.strength ? [`  Going well: ${c.strength}`] : []),
      ...(stake ? [`  ${stake}`] : []),
    ];
  });
  return layout({
    country,
    kind: "trial-ended",
    to,
    origin,
    subject: who ? `Your ${APP_NAME} trial ended — ${who}'s progress is safe` : `Your ${APP_NAME} trial ended — your family's progress is safe`,
    heading: "Your free trial has ended",
    body: [
      ...(who
        ? [`Thanks for trying ${APP_NAME} with ${who}. Everything they practised is saved and nothing is lost.`, ...lines]
        : [`Thanks for trying ${APP_NAME}. Everything on your family's account is saved and nothing is lost.`]),
      who
        ? `We hope ${who}'s practice stuck — and that ${APP_NAME} still feels like a kind place to come back to.`
        : `We hope ${APP_NAME} still feels like a kind place to come back to whenever you're ready.`,
      KEEP_FREE,
      familyPlanPriceLine(country),
      `Whenever you're ready to open everything back up, the pricing page has the details. Any payment is refunded in full within ${REFUND_DAYS} days if it isn't right for your family. There's no rush and nothing you need to do.`,
      ...TEAM_CLOSE,
    ],
    hero: EMAIL_SHOTS.reports,
    spotlight: {
      title: "Pick up right where you left off",
      body: "Every started unit, mode, game and full report reopens the moment you join the family plan, for up to " + MAX_CHILDREN + " children.",
      accent: 4,
      paid: true,
    },
    button: { label: "See plans and prices", url: `${origin}/pricing/` },
  });
}

/**
 * Sent once after a paid family plan ends from a cancellation (flag `cancel-comeback-email`).
 * Math Makers-style apology and a real COMEBACK redeem code when `redeem-codes` is on.
 */
export function cancelComebackEmail(
  to: string,
  origin: string,
  children: TrialChild[] = [],
  country?: CountryCode,
  redeemCode = false,
): Email {
  const active = children.filter((c) => c.answers > 0);
  const names = active.map((c) => c.name);
  const who = names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}` : names[0];
  const hope = who
    ? `Secretly, we hope ${who}'s practice stuck — and that ${APP_NAME} still feels like a kind place to come back to.`
    : `Secretly, we hope ${APP_NAME} still feels like a kind place to come back to.`;
  const offer = redeemCode
    ? `Would you give the family plan another try for less? Redeem the code ${COMEBACK_CODE} under Subscription (${COMEBACK_PERCENT_OFF}% off your first payment). ${familyPlanPriceLine(country)}`
    : "";
  return layout({
    country,
    kind: "cancel-comeback",
    to,
    origin,
    subject: "We're sorry to see you go",
    heading: "We're sorry to see you go",
    body: [
      hope,
      ...(redeemCode
        ? [offer, "Everything your family practised is still saved. Started units reopen the moment you join again."]
        : [
            familyPlanPriceLine(country),
            "Everything your family practised is still saved. Started units reopen the moment you join again.",
            `Any payment is refunded in full within ${REFUND_DAYS} days if it isn't right for your family.`,
          ]),
      ...TEAM_CLOSE,
    ],
    hero: EMAIL_SHOTS.games,
    spotlight: {
      title: "Pick up right where you left off",
      body:
        "Every started unit, mode, game and full report reopens with the family plan, for up to " +
        MAX_CHILDREN +
        " children. Progress is never wiped.",
      accent: 4,
      paid: true,
    },
    button: redeemCode
      ? { label: "Redeem code", url: `${origin}${SUBSCRIBE_HREF}` }
      : { label: "See plans and prices", url: `${origin}/pricing/` },
  });
}

export interface WeeklyChild {
  name: string;
  minutes: number;
  answers: number;
  accuracy: number | null;
  /** Days with practice in the last 7. */
  days?: number;
  strength?: string;
  next?: string;
  /** Set on the first Sunday of the month: the last 30 days against the 30 before. */
  month?: { minutes: number; answers: number; previousAnswers: number; activeDays: number };
  /** Homework from the child's class (`homeworkEmailLines`), already indented. */
  homework?: string[];
  /** The child's goal plan and what's up next (`goalEmailLines`), already indented. Family plan only. */
  goal?: string[];
  /** Math facts, stories and an idea to try at home (`weeklyExtras.ts`), already indented. */
  extras?: string[];
}

/** One sentence about a month of practice. Warm either way: a quieter month is never framed as a loss. */
export function monthLine(name: string, m: NonNullable<WeeklyChild["month"]>): string {
  if (!m.answers) return `Your month: ${name} didn't practise in the last 30 days. Any day is a good day to start again.`;
  const days = `${m.activeDays} ${m.activeDays === 1 ? "day" : "days"}`;
  const base = `Your month: ${name} practised on ${days}, ${m.minutes} min in all, ${m.answers} questions`;
  if (m.previousAnswers && m.answers > m.previousAnswers) return `${base}, up from ${m.previousAnswers} the month before. 🎉`;
  return `${base}.`;
}

/** One warm sentence about how many days a child practised in the week. Never about what was missed. */
export function weekHeadline(name: string, days: number): string {
  if (days >= 5) return `🌟 ${name} practised on ${days} days this week. That's a real habit.`;
  if (days >= 3) return `🌱 ${name} practised on ${days} days this week. A steady rhythm.`;
  return `👏 ${name} practised on ${days === 1 ? "1 day" : `${days} days`} this week. Every bit counts.`;
}

/** `schoolYear`: lines from `schoolYearLines` (src/lib/schoolYear.ts), shown after the children. `inviteLink`: the parent's invite link, for the monthly "share with a friend" line. */
export function weeklyEmail(to: string, origin: string, children: WeeklyChild[], unsubToken: string, country?: CountryCode, schoolYear: string[] = [], inviteLink?: string, now = Date.now()): Email {
  const tip = tipForWeek(now);
  const lines = children.flatMap((c) => [
    ...(c.answers && c.days ? [weekHeadline(c.name, c.days)] : []),
    c.answers
      ? `${c.name}: ${c.minutes} min of practice, ${c.answers} questions${c.accuracy === null ? "" : `, ${c.accuracy}% right on the first try`}.`
      : `${c.name} didn't practise this week. A short session today is a great restart.`,
    ...(c.strength ? [`  Going well: ${c.strength}`] : []),
    ...(c.next ? [`  Next up: ${c.next}`] : []),
    ...(c.goal ?? []),
    ...(c.homework ?? []),
    ...(c.extras ?? []),
    ...(c.month ? [monthLine(c.name, c.month)] : []),
  ]);
  return layout({
    country,
    kind: "weekly",
    to,
    origin,
    unsubscribeUrl: `${origin}/api/email/unsubscribe/?token=${encodeURIComponent(unsubToken)}`,
    unsubscribePage: `${origin}/account/unsubscribe/?token=${encodeURIComponent(unsubToken)}`,
    subject: children.length === 1 && children[0].days ? `${children[0].name} practised on ${children[0].days} ${children[0].days === 1 ? "day" : "days"} this week` : `${APP_NAME}: your week in learning`,
    heading: "Your week in learning",
    body: [...lines, ...schoolYear, ...(inviteLink ? [`Know a family who might like ${APP_NAME}? Share your link: ${inviteLink} When they sign up and confirm their email, you get a free month.`] : [])],
    hero: tip.shot,
    spotlight: { title: `Did you know? ${tip.title}`, body: tip.body, accent: tip.accent, paid: tip.paid },
    button: { label: "Open full reports", url: `${origin}/parents/#/reports` },
  });
}

/** The June year in review: each child's school year in practice totals, with a button to the printable page. Goes with progress emails, so it unsubscribes like the weekly report. */
export function yearReviewEmail(to: string, origin: string, children: YearReviewChild[], unsubToken: string, country: CountryCode | undefined, year: number): Email {
  const q = encodeURIComponent(unsubToken);
  const names = children.map((c) => c.name);
  const who = names.length === 1 ? `${names[0]}'s` : "your family's";
  return layout({
    country,
    kind: "year-review",
    to,
    origin,
    unsubscribeUrl: `${origin}/api/email/unsubscribe/?token=${q}`,
    unsubscribePage: `${origin}/account/unsubscribe/?token=${q}`,
    subject: `${APP_NAME}: ${who} ${schoolYearName(year)} school year`,
    heading: `The ${schoolYearName(year)} school year in review`,
    body: [
      ...children.flatMap(yearReviewLines),
      "The parent area has a page for each child with stickers, trophies and every unit that grew, ready to print or keep.",
    ],
    hero: EMAIL_SHOTS.rewards,
    button: { label: "See the year in review", url: `${origin}/parents/#/year` },
  });
}

export interface ReminderChild {
  name: string;
  /** Whole days since the last practice. */
  daysQuiet: number;
}

/** A gentle, parent-only nudge. Warm and brief, never guilt: a child's name and a day count, nothing else. */
export function reminderEmail(to: string, origin: string, children: ReminderChild[], unsubToken: string, country?: CountryCode): Email {
  const names = children.map((c) => c.name);
  const who = names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
  const lines = children.map((c) => `${c.name} last practised ${c.daysQuiet} days ago. A short session today, even 10 minutes, picks the momentum right back up.`);
  const q = encodeURIComponent(unsubToken);
  return layout({
    country,
    kind: "reminder",
    to,
    origin,
    unsubscribeUrl: `${origin}/api/email/unsubscribe/?kind=reminders&token=${q}`,
    unsubscribePage: `${origin}/account/unsubscribe/?kind=reminders&token=${q}`,
    subject: `${who} could use ten minutes of ${APP_NAME} today`,
    heading: "A good day for a short session",
    body: [...lines, "Short, regular sessions are what make skills stick, and there's no streak to lose. Their favourite lessons are always waiting."],
    hero: EMAIL_SHOTS.adventure,
    spotlight: { title: "Not sure where to start?", body: "Tap Adventure. It mixes subjects and picks questions for your child, a little of what they know and a little of what's new, so there's nothing to choose.", accent: 3 },
    button: { label: `Open ${APP_NAME}`, url: `${origin}/play/` },
    footnote: "You asked for practice reminders. We send at most one a week, and only after a few quiet days.",
  });
}

/** A message from the contact form, to our own inbox. Replying answers the sender. */
export function contactMessageEmail(to: string, p: { name: string; email: string; topic: string; message: string }, origin: string): Email {
  const who = p.name ? `${p.name} <${p.email}>` : p.email;
  return {
    ...layout({
      to,
      origin,
      subject: `Contact form: ${p.topic} from ${p.name || p.email}`,
      heading: `Contact form: ${p.topic}`,
      body: [`From: ${who}`, ...p.message.split(/\n{2,}/)],
      footnote: "Sent from the contact page. Reply to this email to answer them.",
    }),
    replyTo: p.email,
  };
}

export function newSignInEmail(to: string, origin: string, device: string): Email {
  return layout({
    kind: "new-sign-in",
    to,
    origin,
    subject: `New sign-in to your ${APP_NAME} account`,
    heading: "New sign-in",
    body: [`Your account was just signed in to from ${device}.`, "If that was you, there's nothing to do. If it wasn't, reset your password now; that signs every device out."],
    button: { label: "Open the parent area to reset it", url: `${origin}/parents/` },
  });
}

export function googleLinkedEmail(to: string, origin: string): Email {
  return layout({
    kind: "google-linked",
    to,
    origin,
    subject: `Google sign-in was added to your ${APP_NAME} account`,
    heading: "You can now sign in with Google",
    body: [
      "Someone just signed in to your account with a Google account that uses this email address, so \"Continue with Google\" now works for it. Your children and progress are all there.",
      "If that was you, there's nothing to do. If it wasn't, reset your password now; that signs every device out.",
    ],
    button: { label: "Open the parent area to reset it", url: `${origin}/parents/` },
  });
}

export function passwordChangedEmail(to: string, origin: string): Email {
  return layout({
    kind: "password-changed",
    to,
    origin,
    subject: `Your ${APP_NAME} password was changed`,
    heading: "Your password was changed",
    body: ["The password for your account was just changed, and other devices were signed out.", `If this wasn't you, reply to this email or write to ${CONTACT_EMAIL} straight away.`],
  });
}

/** Sent when an account is deleted: it is locked now and erased later, and how to get it back. No child's name. */
export function accountQueuedEmail(to: string, origin: string, deleteAt: number, planStopped: boolean, device?: string): Email {
  return layout({
    kind: "account",
    to,
    origin,
    subject: `Your ${APP_NAME} account will be erased on ${deletionDay(deleteAt)}`,
    heading: "Your account was deleted",
    body: [
      ...(device ? [`It was deleted from ${device}, by someone signed in to your family's account.`] : []),
      `Your account is locked now: nobody can sign in, and it is no longer synced, shared or emailed. Everything in it, including your children's progress, will be erased for good on ${deletionDay(deleteAt)}.`,
      `If this was a mistake, or you didn't do this, write to ${CONTACT_EMAIL} before then and we'll bring it all back. We can't after that date.`,
      ...(planStopped ? ["Your subscription won't renew, so you won't be charged again."] : []),
    ],
  });
}

/** For someone trying to get into an account that is waiting to be erased (a sign-in link, a password reset or a new sign-up). */
export function accountLockedEmail(to: string, origin: string, deleteAt: number): Email {
  return layout({
    kind: "account",
    to,
    origin,
    subject: `About your ${APP_NAME} account`,
    heading: "This account was deleted",
    body: [
      `Someone, maybe you, just tried to get into the ${APP_NAME} account with this email address. It was deleted, so it is locked, and it will be erased for good on ${deletionDay(deleteAt)}.`,
      `To get it back with everything in it, write to ${CONTACT_EMAIL} before then. To start again with a new account instead, tell us and we'll erase the old one now.`,
    ],
    footnote: "If this wasn't you, you can ignore this email. Nothing has changed.",
  });
}

/** Sent when an admin brings a deleted account back. `renewsAt`: when a subscription that was turned back on is next charged. */
export function accountRestoredEmail(to: string, origin: string, renewsAt: number | null, planEnded: boolean): Email {
  return layout({
    kind: "account",
    to,
    origin,
    subject: `Your ${APP_NAME} account is back`,
    heading: "Your account is back",
    body: [
      "Your account has been restored with your children and all the progress that was in it. Sign in as you did before, and each device will catch up once it is online.",
      ...(renewsAt ? [`Your subscription is on again too, and renews on ${deletionDay(renewsAt)}. You can change or cancel it in the Parent area, under Subscription.`] : []),
      ...(planEnded ? ["Your subscription ended while the account was deleted, and you haven't been charged since. You can start a plan again in the Parent area, under Subscription."] : []),
      `If you didn't ask for this, write to ${CONTACT_EMAIL}.`,
    ],
    button: { label: "Sign in", url: `${origin}/account/sign-in/` },
  });
}

/** Sent once the data is gone for good. */
export function accountDeletedEmail(to: string, origin: string): Email {
  return layout({
    to,
    origin,
    subject: `Your ${APP_NAME} account has been erased`,
    heading: "Your account has been erased",
    body: ["Your account, your children's progress on our servers and any shared report links have been deleted for good, and any subscription was cancelled.", `If you have a question, write to ${CONTACT_EMAIL}.`],
  });
}

/** Sent to a second adult who deletes their own sign-in: the family and the children stay. */
export function leftFamilyEmail(to: string, origin: string): Email {
  return layout({
    to,
    origin,
    subject: `Your ${APP_NAME} sign-in was deleted`,
    heading: "You left the family account",
    body: [
      "Your own sign-in was deleted, and you can no longer see the family's children. Nothing of theirs was deleted: the children and all their progress stay with the person who made the account.",
      `If you didn't do this, write to ${CONTACT_EMAIL} straight away.`,
    ],
  });
}

/**
 * US parental consent (COPPA "email plus"): the confirmation sent when a parent agrees, and the delayed one
 * sent a day or more later. Both repeat the notice and carry a link to withdraw consent, which deletes the
 * children's information from our servers. Transactional: no unsubscribe link, no child's name.
 */
export function consentEmail(to: string, origin: string, token: string, followUp = false): Email {
  return layout({
    kind: "consent",
    to,
    origin,
    subject: followUp ? `Reminder: you gave ${APP_NAME} permission for your children` : `You gave ${APP_NAME} permission for your children`,
    heading: followUp ? "A reminder about your permission" : "Thanks for your permission",
    body: [
      followUp
        ? `A day or more ago, someone using this email address agreed that ${APP_NAME} may keep their children's information to sync it between devices. We're writing again so you can be sure it was you.`
        : `You agreed that ${APP_NAME} may keep your children's information on our servers, so their progress syncs between your devices and shows in your reports.`,
      `What we keep: ${CONSENT_NOTICE.collect}`,
      `Why: ${CONSENT_NOTICE.why}`,
      CONSENT_NOTICE.never,
      CONSENT_NOTICE.retention,
      "If this wasn't you, or you change your mind, use the button below. We'll delete your children's information from our servers and stop syncing it. Progress on your devices stays where it is.",
    ],
    button: { label: "Withdraw my permission", url: `${origin}/account/consent/?token=${encodeURIComponent(token)}` },
    footnote: `You can also review or delete everything in the Parent area under Account. Our full privacy policy, including the section for families in the United States, is at ${origin}/privacy/.`,
  });
}

export function inactiveClassEmail(to: string, origin: string, className: string, deleteDate: string): Email {
  return layout({
    kind: "class-inactive",
    to,
    origin,
    subject: `Your ${APP_NAME} class “${className}” will be deleted in 1 month`,
    heading: "Your class will be deleted in 1 month",
    body: [
      `“${className}” has had no sign-ins for at least 11 months. ${APP_NAME} will delete the class and its class-account students on ${deleteDate}.`,
      "To keep the class, sign in to your teacher account before that date. This resets the inactivity period.",
      "Deleting the class removes its assignments and class-account student profiles, settings, practice history and sessions. Children linked by a parent are unlinked; their family data is kept.",
    ],
    button: { label: `Sign in to ${APP_NAME}`, url: `${origin}/teachers/` },
  });
}

/**
 * The Monday class email a teacher turned on: per class, who practised, current homework, units to reteach and students to
 * check in with (src/lib/classDigest.ts). First names and practice only. `button` opens the one class, or the class list.
 */
export function classDigestEmail(to: string, origin: string, classes: string[][], unsubToken: string, buttonPath: string, country?: CountryCode): Email {
  const q = encodeURIComponent(unsubToken);
  return layout({
    country,
    kind: "class-digest",
    to,
    origin,
    unsubscribeUrl: `${origin}/api/email/unsubscribe/?kind=class&token=${q}`,
    unsubscribePage: `${origin}/account/unsubscribe/?kind=class&token=${q}`,
    subject: `${APP_NAME}: your class this week`,
    heading: "Your class this week",
    body: [...classes.flat()],
    hero: EMAIL_SHOTS.teacher,
    button: { label: classes.length === 1 ? "Open the class" : "Open your classes", url: `${origin}${buttonPath}` },
    footnote: "You turned on the Monday class email in the teacher area. You can turn it off there, or with the unsubscribe link below.",
  });
}

export function familyInviteEmail(to: string, origin: string, token: string, ownerEmail: string): Email {
  return layout({
    kind: "family-invite",
    to,
    origin,
    subject: `${ownerEmail} invited you to follow a child's practice on ${APP_NAME}`,
    heading: "You were invited to a family",
    body: [
      `${ownerEmail} invited you to see and manage the children in their ${APP_NAME} family: reports, settings and goals. Billing and deleting the family stay with them.`,
      "Choose the button to make your own sign-in with this email address. The invitation lasts 7 days. If you weren't expecting it, ignore this email and nothing is shared.",
    ],
    hero: EMAIL_SHOTS.parent,
    button: { label: "Accept the invitation", url: `${origin}/account/join/?token=${encodeURIComponent(token)}` },
  });
}

export function classInviteEmail(to: string, origin: string, className: string, ownerEmail: string): Email {
  return layout({
    kind: "class-invite",
    to,
    origin,
    subject: `${ownerEmail} invited you to co-teach “${className}” on ${APP_NAME}`,
    heading: "You were invited to co-teach a class",
    body: [
      `${ownerEmail} invited you to share the class “${className}”. As a co-teacher you can see the class, its students’ first names and practice results on the assigned units, and you can assign units and print login cards.`,
      "Sign in to your teacher page and choose Accept to join. The invitation lasts 14 days. If you weren't expecting it, ignore this email and nothing is shared.",
    ],
    hero: EMAIL_SHOTS.teacher,
    button: { label: "See the invitation", url: `${origin}/teachers/` },
  });
}

/**
 * A message the owner sends from the admin panel. It is marketing under Canada's anti-spam law, so it always has the
 * unsubscribe link (news and tips only) and the mailing address in the footer. Optional screenshot and callout match
 * the scheduled emails' look.
 */
export function adminMessageEmail(
  to: string,
  origin: string,
  m: {
    subject: string;
    label: string;
    paragraphs: string[];
    button: { label: string; path: string } | null;
    heading?: string;
    preheader?: string;
    bullets?: string[];
    hero?: keyof typeof EMAIL_SHOTS;
    spotlight?: Spotlight;
  },
  unsubToken: string,
  sentBy: string,
): Email {
  const q = encodeURIComponent(unsubToken);
  return {
    ...layout({
      kind: "admin",
      to,
      origin,
      unsubscribeUrl: `${origin}/api/email/unsubscribe/?kind=updates&token=${q}`,
      unsubscribePage: `${origin}/account/unsubscribe/?kind=updates&token=${q}`,
      subject: m.subject,
      heading: m.heading?.trim() || m.subject,
      preheader: m.preheader,
      body: m.paragraphs,
      bullets: m.bullets,
      hero: m.hero ? EMAIL_SHOTS[m.hero] : undefined,
      spotlight: m.spotlight,
      button: m.button ? { label: m.button.label, url: `${origin}${m.button.path}` } : undefined,
      footnote: "You're getting this because you have an account. You can turn off news and tips any time.",
    }),
    label: m.label,
    sentBy,
  };
}

/** An alert or the morning digest, to an admin account. Account emails only; never children's names. */
export function alertEmail(to: string, origin: string, a: { subject: string; heading: string; lines: string[]; path?: string; button?: string }): Email {
  return layout({
    kind: "alert",
    to,
    origin,
    subject: a.subject,
    heading: a.heading,
    body: a.lines,
    button: { label: a.button ?? "Open the admin panel", url: `${origin}${a.path ?? "/admin/"}` },
    footnote: "You get this because your account is an admin. Turn alerts or the digest off in the admin panel under Automations.",
  });
}

/** Tells a family a payment didn't go through, with a link to update the card. A billing notice, so it goes even with news and tips off. */
export function paymentProblemEmail(to: string, origin: string, sentBy: string): Email {
  return {
    ...layout({
      kind: "billing",
      to,
      origin,
      subject: `Your ${APP_NAME} payment didn't go through`,
      heading: "Your payment didn't go through",
      body: [
        `We couldn't take the latest payment for your ${APP_NAME} family plan. This often happens when a card expires or a bank holds a charge.`,
        "You can update your card in the Parent area under Subscription. Everything stays unlocked while you sort it out, and nothing is lost.",
      ],
      button: { label: "Update payment details", url: `${origin}/parents/#/subscription` },
      footnote: "Questions? Just reply to this email.",
    }),
    sentBy,
  };
}

/** The receipt for a gift: the code to pass on, how to use it and how to get a refund. Sent to the buyer only; we never write to the person who gets the gift. */
export function giftEmail(to: string, origin: string, p: { code: string; days: number; expires: string }): Email {
  return layout({
    kind: "gift",
    to,
    origin,
    subject: `Your ${APP_NAME} gift code`,
    heading: "Thank you for your gift",
    body: [
      `Here is the gift code for ${p.days} days of the ${APP_NAME} family plan, with everything unlocked for up to ${MAX_CHILDREN} children:`,
      p.code,
      `Pass it on to the family you're giving it to. They sign in to the Parent area, open Subscription and choose “Have a code?”. One family can use it once, any time before ${p.expires}.`,
      `Changed your mind? Reply to this email within ${REFUND_DAYS} days and we'll refund you in full.`,
    ],
    hero: EMAIL_SHOTS.adventure,
    button: { label: "How to use the code", url: `${origin}/help/` },
    footnote: "Keep this email: the code is the gift. We don't store who it's for.",
  });
}
