import { APP_NAME } from "./brand";
import { EMAIL_SHOTS } from "./emailImages";
import {
  FREE_UNITS_PER_COURSE,
  MAX_CHILDREN,
  REFUND_DAYS,
  SUBSCRIBE_HREF,
  TRIAL_RECAP_DAYS_LEFT,
} from "./plan";

// Emails the owner sends from the admin panel: ready-made messages and the groups they can go to. Shared by
// the panel (to preview) and the server (to send). `{children}` becomes the children's first names only when the
// email is sent, so the panel never shows them; `{app}` is the app's name.

/** A callout under the text, same shape as the email layout's spotlight. */
export interface AdminSpotlight {
  title: string;
  body: string;
  accent?: number;
  paid?: boolean;
}

export type AdminHero = keyof typeof EMAIL_SHOTS;

export interface AdminMessage {
  subject: string;
  /** Paragraphs separated by a blank line. */
  body: string;
  /** A button to a page of the site (a path starting with /), or none. */
  button: { label: string; path: string } | null;
  /** Card heading in the email; the subject is used when left out. */
  heading?: string;
  /** Short preview text mail clients show beside the subject. */
  preheader?: string;
  /** Short points after the body, shown as a list. */
  bullets?: string[];
  /** Screenshot key from EMAIL_SHOTS. */
  hero?: AdminHero;
  /** One feature or plan callout under the body. */
  spotlight?: AdminSpotlight;
}

/** Who a message or group is for: parents (about their children), teachers (about their classes) or both. */
export type Audience = "parents" | "teachers" | "all";

export interface MessagePreset extends AdminMessage {
  id: string;
  name: string;
  /** Who it suits, for the picker. */
  when: string;
  /** Who it is written for. Teachers get no talk of children, trials or the family plan. */
  audience: Audience;
}

/** Shared lines so every conversion preset says the same true things about the plan. */
const WHAT_STICKS = "Short, regular sessions are what make skills stick: ten minutes a few times a week beats a long cram on Sunday.";
const KEEP_OPEN = `The family plan keeps every unit, Adventure, Math Facts, the games and full progress reports open for up to ${MAX_CHILDREN} children. Any payment is refunded in full within ${REFUND_DAYS} days if it isn't right for your family.`;
const AFTER_TRIAL = `When the free trial ends, the first ${FREE_UNITS_PER_COURSE} units of every course and a summary of each child's report stay free forever. Everything else {children} has started — later units, full reports, Math Facts and the games — locks until you join the family plan.`;
const GROWTH = "Parents tell us the biggest change is quieter homework time and clearer reports: you can see what's sinking in and what's worth another go, in the same language as the report card.";

export const MESSAGE_PRESETS: MessagePreset[] = [
  {
    id: "miss-you",
    name: "Ollie misses you",
    when: "Families who have gone quiet",
    audience: "parents",
    subject: "Ollie misses {children}!",
    heading: "A good day for a short session",
    preheader: "Ten minutes today picks the momentum right back up — no streak to lose.",
    body: `Ollie the Otter has been looking for {children}. Every lesson, sticker and trophy is right where it was left — nothing is lost, and there's no streak to catch up on.\n\n${WHAT_STICKS} Adventure picks a mix of what {children} knows and what's new, so there's nothing to set up.\n\n${GROWTH}`,
    bullets: [
      "Adventure mixes subjects for their grade, so you don't have to choose a topic",
      "Full reports show strengths and what's worth another go",
      `The first ${FREE_UNITS_PER_COURSE} units of every course stay free forever`,
    ],
    button: { label: "Play now", path: "/play/" },
    hero: "adventure",
    spotlight: {
      title: "Not sure where to start?",
      body: "Tap Adventure. It mixes subjects and picks questions for your child — a little of what they know and a little of what's new.",
      accent: 3,
    },
  },
  {
    id: "getting-started",
    name: "Getting started",
    when: "New families who haven't practised yet",
    audience: "parents",
    subject: "One minute to set up {app}",
    heading: "Your free trial is ready when you are",
    preheader: "Add a first name and grade, tap Adventure, and see how it feels in about ten minutes.",
    body: `Thanks for signing up! Right now {app} can't match lessons to your child because it doesn't know who's playing. The fix takes about a minute: add your child in the Parent area (a first name and grade is all it needs), then tap Adventure.\n\nIt picks lessons for their grade, Pre-K to Grade 9, with kind feedback and learning games — so there's nothing else to set up. One 10-minute session is enough to see how it works.\n\nYour free trial has every lesson, game and full progress report open. The earlier they start, the more of the trial they get to use — and the clearer the reports become.`,
    bullets: [
      "Curriculum-matched practice in math, reading, science and social studies",
      "Learning games earned by practising, never by spending",
      "Clear parent reports in your province or state's own levels",
    ],
    button: { label: "Add my child and start", path: "/parents/" },
    hero: "adventure",
    spotlight: {
      title: "Take it with you",
      body: `Lessons work offline and progress syncs across devices. The ${APP_NAME} Android app is on Google Play; an iPhone and iPad app is on its way.`,
      accent: 2,
    },
  },
  {
    id: "trial-ending",
    name: "Trial ending",
    when: "Trials ending soon",
    audience: "parents",
    subject: "{children}'s {app} trial ends soon",
    heading: "Keep the progress {children} has started",
    preheader: "After the trial, started units and full reports lock. Here's what stays open — and what doesn't.",
    body: `Thanks for trying {app} with {children}. The free trial ends soon, and regular short sessions are already the habit that helps skills stick.\n\n${AFTER_TRIAL}\n\n${GROWTH}\n\n${KEEP_OPEN} There's no rush, and nothing to do if you'd like to stay on the free units.`,
    bullets: [
      "Every unit beyond the first free ones in each course",
      "Full reports: charts, every unit, printing and share links",
      "Math Facts, Adventure across the whole grade, and the arcade games",
    ],
    button: { label: "Keep everything open", path: SUBSCRIBE_HREF },
    hero: "reports",
    spotlight: {
      title: "What the family plan keeps open",
      body: `Every unit, Adventure, Math Facts, the games and full reports for up to ${MAX_CHILDREN} children — so what {children} has started can keep going.`,
      accent: 4,
      paid: true,
    },
  },
  {
    id: "come-back",
    name: "Free lessons are waiting",
    when: "Trial over, not paying",
    audience: "parents",
    subject: "Free lessons are still waiting for {children}",
    heading: "{children}'s progress is safe — and ready to reopen",
    preheader: "Free units are still open. The family plan brings back everything they started.",
    body: `Your trial has ended, but nothing {children} practised is lost. The first ${FREE_UNITS_PER_COURSE} units of every course stay free forever, and Ollie is still around — pick up today with no catch-up required.\n\nWhat locks without the family plan: later units {children} already started, full parent reports, Math Facts and the games. Join any time and those reopen exactly where they left off.\n\n${GROWTH}\n\n${KEEP_OPEN}`,
    bullets: [
      `First ${FREE_UNITS_PER_COURSE} units of every course stay free`,
      "Started units, full reports, Math Facts and games reopen with the family plan",
      `Full refund within ${REFUND_DAYS} days if it isn't right for you`,
    ],
    button: { label: "See plans and prices", path: "/pricing/" },
    hero: "games",
    spotlight: {
      title: "Pick up right where you left off",
      body: "Every started unit, mode, game and full report reopens the moment you join the family plan — progress is never wiped.",
      accent: 4,
      paid: true,
    },
  },
  {
    id: "feedback",
    name: "Ask why they left",
    when: "Recent cancellations",
    audience: "parents",
    subject: "Could you tell us what didn't work?",
    heading: "We'd love a line from you",
    preheader: "A real person reads every reply — your note shapes what we build next.",
    body: `You recently cancelled your {app} subscription. We're a small team, and hearing why helps us more than anything.\n\nWas it the price, something missing for {children}, or just not the right time? Just reply to this email with a line or two — a real person reads every message.\n\nThe first ${FREE_UNITS_PER_COURSE} units of every course stay free, so {children} can keep a little practice going whenever you're ready. Thank you for giving us a try.`,
    button: null,
    hero: "parent",
    spotlight: {
      title: "Still here when you need us",
      body: `Free units stay open forever. If you'd like everything back later, the family plan reopens full reports, games and every unit for up to ${MAX_CHILDREN} children.`,
      accent: 0,
    },
  },
  {
    id: "keep-going",
    name: "Keep the momentum",
    when: "Practising often, not paying",
    audience: "parents",
    subject: "{children} is on a roll with {app}",
    heading: "Don't let a locked unit stop the streak",
    preheader: "They're practising regularly — here's how to keep every unit and report open.",
    body: `{children} has been practising on several days, which is exactly how skills stick. That kind of rhythm is what turns practice into real improvement — and the reports make it easy to see.\n\n${AFTER_TRIAL}\n\n${KEEP_OPEN}`,
    bullets: [
      "Full reports with charts, strengths and next steps",
      "Every unit beyond the free starter ones",
      "Math Facts, learning games and Adventure across the grade",
    ],
    button: { label: "Keep everything open", path: SUBSCRIBE_HREF },
    hero: "rewards",
    spotlight: {
      title: "Protect the habit you've built",
      body: `The family plan keeps every unit, game and full report open for up to ${MAX_CHILDREN} children, so momentum never hits a locked lesson.`,
      accent: 1,
      paid: true,
    },
  },
  {
    id: "teacher-getting-started",
    name: "Set up your first class",
    when: "Teachers who haven't made a class yet",
    audience: "teachers",
    subject: "Set up your first class on {app}",
    heading: "Your classroom is two minutes away",
    preheader: "Name a class, add students, and they sign in with a code — no student emails needed.",
    body: `Thanks for signing up as a teacher! A class takes about two minutes: give it a name and a grade, then add your students' first names. Each student gets a code to sign in with, so they need no email or password.\n\nYou choose what to assign by unit, and you see how each student is practising — first-try accuracy, what's going well and what needs another look. {app} is free for classes.`,
    bullets: [
      "Sign-in codes and printable login cards — no student emails",
      "Assign by unit and see practice as it comes in",
      "Free for classrooms, with no ads",
    ],
    button: { label: "Open my classes", path: "/teachers/" },
    hero: "teacher",
    spotlight: {
      title: "Built for a real classroom",
      body: "Students practise on shared or home devices with a code. You stay in the teacher area for assignments, progress and login cards.",
      accent: 2,
    },
  },
  {
    id: "teacher-add-students",
    name: "Add your students",
    when: "Teachers whose class has no students yet",
    audience: "teachers",
    subject: "Your {app} class is ready for students",
    heading: "Add names, hand out codes",
    preheader: "Type first names and {app} makes a sign-in code for each student.",
    body: `Your class is set up. The next step is adding students: type their first names or nicknames and {app} makes a sign-in code for each one. You can print the login cards and hand them out.\n\nOnce they're in, assign a unit and watch their practice come in on the Progress tab — so you know who's ready to move on and who needs another go.`,
    button: { label: "Add students", path: "/teachers/" },
    hero: "teacher",
    spotlight: {
      title: "Printable login cards",
      body: "Each student gets a code. Print the cards from the Students tab, or scan a card to sign someone in on a shared device.",
      accent: 3,
    },
  },
  {
    id: "teacher-first-practice",
    name: "Get your students started",
    when: "Teachers whose students haven't practised yet",
    audience: "teachers",
    subject: "Your {app} students are ready to start",
    heading: "One short practice unlocks your Progress tab",
    preheader: "Hand out login cards, and a few minutes of practice is enough to see how it went.",
    body: `You've added your students. The next step is getting them to sign in once: print the login cards from the Students tab and hand them out, or scan a card to sign a student in on a shared device.\n\nA short first practice takes a few minutes, and then you can see how it went on the Progress tab — who's flying and who could use a reteach.`,
    button: { label: "Print login cards", path: "/teachers/" },
    hero: "teacher",
    spotlight: {
      title: "See practice as it happens",
      body: "After the first session, the Progress tab shows first-try accuracy and which units to look at next.",
      accent: 5,
    },
  },
  {
    id: "teacher-hello",
    name: "A note for teachers",
    when: "Any message to teachers",
    audience: "teachers",
    subject: "A note from {app}",
    heading: "Thanks for using {app}",
    preheader: "A real person reads every reply — tell us what would help your class.",
    body: `Thanks for using {app} with your class.\n\nIf there's something that would make it more useful in your classroom — a report you wish you had, a unit that's hard to assign, or a workflow that gets in the way — just reply to this email. A real person reads every reply.`,
    button: { label: "Open my classes", path: "/teachers/" },
    hero: "teacher",
    spotlight: {
      title: "You're shaping what we build",
      body: "Teacher notes go straight to the person who builds the classroom tools. We read every one.",
      accent: 0,
    },
  },
  { id: "custom", name: "Write your own", when: "Anything else", audience: "all", subject: "", body: "", button: null },
];

export const SEGMENTS = {
  "quiet-7": { audience: "parents", name: "Gone quiet", description: "Practised before, but not in the last 7 days (up to 60)." },
  "never-practised": { audience: "parents", name: "Never practised", description: "Signed up 2 or more days ago, and no child has practised yet." },
  "no-child": { audience: "parents", name: "No child added", description: "Signed up 1 to 60 days ago and hasn't added a child. Teachers are left out." },
  "tried-few": { audience: "parents", name: "Tried it, then stopped", description: "Practised on only 1 or 2 days, nothing in the last 3 days, not paying." },
  "engaged-not-paying": { audience: "parents", name: "Practising often, not paying", description: "Practised on 3 or more days, not paying, no code access." },
  "trial-ending": { audience: "parents", name: "Trial ending", description: `Trial ends in the next ${TRIAL_RECAP_DAYS_LEFT} days, not paying, no code access.` },
  "trial-over": { audience: "parents", name: "Trial over, not paying", description: "Trial ended in the last 60 days, not paying, no code access." },
  cancelled: { audience: "parents", name: "Cancelled", description: "Cancelled a subscription in the last 90 days." },
  "teacher-no-class": { audience: "teachers", name: "Teachers: no class yet", description: "Teacher account made 2 to 60 days ago that hasn't started a class." },
  "teacher-no-students": { audience: "teachers", name: "Teachers: no students yet", description: "Has a class made 3 to 60 days ago with no students in it." },
  "teacher-no-practice": { audience: "teachers", name: "Teachers: students haven't started", description: "Has a class made 3 to 60 days ago with students added, and none of them has practised yet." },
  teachers: { audience: "teachers", name: "All teachers", description: "Every teacher account that can get news and tips." },
  parents: { audience: "parents", name: "All parents", description: "Every account except teachers that can get news and tips." },
  everyone: { audience: "all", name: "Everyone", description: "Every account that can get news and tips, parents and teachers. Write for both." },
} as const satisfies Record<string, { audience: Audience; name: string; description: string }>;
export type Segment = keyof typeof SEGMENTS;
export const isSegment = (v: unknown): v is Segment => typeof v === "string" && Object.hasOwn(SEGMENTS, v);

/** A group send skips families that got an email from the panel this recently, so nobody gets two in a row. */
export const ADMIN_MAIL_GAP_DAYS = 3;
/** The most a group send emails in one go; sending again continues with the rest. */
export const SEND_BATCH = 100;

export const LIMITS = { subject: 150, body: 5000, buttonLabel: 40, path: 200, heading: 120, preheader: 180, bullet: 200, bullets: 8 };

const HERO_IDS = new Set(Object.keys(EMAIL_SHOTS));

/** The sendable fields from a preset (or a blank custom message). */
export function messageFromPreset(id: string): AdminMessage {
  const p = MESSAGE_PRESETS.find((x) => x.id === id) ?? MESSAGE_PRESETS[0];
  return {
    subject: p.subject,
    body: p.body,
    button: p.button ? { ...p.button } : null,
    ...(p.heading ? { heading: p.heading } : {}),
    ...(p.preheader ? { preheader: p.preheader } : {}),
    ...(p.bullets ? { bullets: [...p.bullets] } : {}),
    ...(p.hero ? { hero: p.hero } : {}),
    ...(p.spotlight ? { spotlight: { ...p.spotlight } } : {}),
  };
}

/** Checks a message from the panel. Returns an error to show, or null. */
export function messageProblem(m: unknown): string | null {
  if (!m || typeof m !== "object") return "Write a message first.";
  const { subject, body, button, heading, preheader, bullets, hero, spotlight } = m as Partial<AdminMessage>;
  if (typeof subject !== "string" || !subject.trim()) return "Add a subject.";
  if (typeof body !== "string" || !body.trim()) return "Add a message.";
  if (subject.length > LIMITS.subject) return `Keep the subject under ${LIMITS.subject} characters.`;
  if (body.length > LIMITS.body) return `Keep the message under ${LIMITS.body} characters.`;
  if (heading != null && (typeof heading !== "string" || heading.length > LIMITS.heading)) return `Keep the heading under ${LIMITS.heading} characters.`;
  if (preheader != null && (typeof preheader !== "string" || preheader.length > LIMITS.preheader)) return `Keep the preview under ${LIMITS.preheader} characters.`;
  if (bullets != null) {
    if (!Array.isArray(bullets) || bullets.length > LIMITS.bullets) return `Keep the list to ${LIMITS.bullets} points.`;
    if (bullets.some((b) => typeof b !== "string" || !b.trim() || b.length > LIMITS.bullet)) return `Each list point needs to be under ${LIMITS.bullet} characters.`;
  }
  if (hero != null && (typeof hero !== "string" || !HERO_IDS.has(hero))) return "Pick a screenshot that exists.";
  if (spotlight != null) {
    if (typeof spotlight !== "object" || typeof spotlight.title !== "string" || typeof spotlight.body !== "string") return "The callout needs a title and a body.";
    if (!spotlight.title.trim() || !spotlight.body.trim()) return "The callout needs a title and a body.";
  }
  if (button != null) {
    if (typeof button !== "object" || typeof button.label !== "string" || typeof button.path !== "string") return "The button needs a label and a page.";
    if (!button.label.trim() || button.label.length > LIMITS.buttonLabel) return `Give the button a label under ${LIMITS.buttonLabel} characters.`;
    if (!/^\/(?!\/)[^\s]*$/.test(button.path) || button.path.length > LIMITS.path) return "The button must open a page of this site, like /play/.";
  }
  return null;
}

/** "Sam", "Sam and Ava", "Sam, Ava and Lee"; with no names, "your child". */
export function joinNames(names: string[]): string {
  if (!names.length) return "your child";
  return names.length === 1 ? names[0] : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
}

/** Fills the placeholders. The panel passes no names, so its preview shows a stand-in. */
export function fillMessage(text: string, names: string[] | null): string {
  return text.replaceAll("{app}", APP_NAME).replaceAll("{children}", names === null ? "[child's first name]" : joinNames(names));
}

export const paragraphs = (body: string) =>
  body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
