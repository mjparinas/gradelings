import { messageFromPreset, messageProblem, type AdminMessage, type Segment } from "./adminEmails";

// Automatic nudges: an email the daily job sends by itself to families who reach a point (gone quiet, never
// practised...). Every one is off until the owner switches it on in the admin panel, and each has a daily cap.
// A family gets the same nudge at most once a month, and never within a few days of another panel email.

export interface AutomationDef {
  id: string;
  name: string;
  /** Who it goes to: one of the panel's email groups. */
  segment: Segment;
  /** The message it starts with; the owner can edit it. */
  preset: string;
  description: string;
}

export const AUTOMATIONS: AutomationDef[] = [
  { id: "quiet-7", name: "Ollie misses you", segment: "quiet-7", preset: "miss-you", description: "A child practised before but not in the last 7 days. Families who already get practice reminders are left out." },
  { id: "no-child", name: "Add your child", segment: "no-child", preset: "getting-started", description: "Signed up the day before or earlier and hasn't added a child." },
  { id: "tried-few", name: "Come back after a try", segment: "tried-few", preset: "miss-you", description: "Practised on only 1 or 2 days, then stopped for 3 days." },
  { id: "teacher-no-class", name: "Set up your first class", segment: "teacher-no-class", preset: "teacher-getting-started", description: "Teacher account made 2 or more days ago that hasn't started a class." },
  { id: "teacher-no-students", name: "Add your students", segment: "teacher-no-students", preset: "teacher-add-students", description: "A teacher's class is 3 or more days old and has no students yet." },
  { id: "teacher-no-practice", name: "Get your students started", segment: "teacher-no-practice", preset: "teacher-first-practice", description: "A teacher added students 3 or more days ago and none of them has practised yet." },
  { id: "trial-over", name: "Free lessons are waiting", segment: "trial-over", preset: "come-back", description: "Trial ended in the last 60 days and they didn't subscribe." },
];

export const automationDef = (id: string) => AUTOMATIONS.find((a) => a.id === id);

/** A family gets the same nudge at most this often. */
export const AUTOMATION_REPEAT_DAYS = 30;
export const DEFAULT_DAILY_CAP = 20;
export const MAX_DAILY_CAP = 50;
/** What the owner types to switch a nudge on. */
export const TURN_ON = "TURN ON";

export interface AutomationConfig {
  on: boolean;
  message: AdminMessage;
  dailyCap: number;
  /** Who switched it on, and when. */
  onBy: string | null;
  onAt: number | null;
}

export function defaultConfig(def: AutomationDef): AutomationConfig {
  return { on: false, message: messageFromPreset(def.preset), dailyCap: DEFAULT_DAILY_CAP, onBy: null, onAt: null };
}

/** Reads a stored config, falling back to the default for anything missing or broken. */
export function parseConfig(def: AutomationDef, raw: string | null): AutomationConfig {
  const base = defaultConfig(def);
  if (!raw) return base;
  try {
    const c = JSON.parse(raw) as Partial<AutomationConfig>;
    // Keep an owner's edited words, but fill in the newer screenshot and callout when an older save left them out.
    const saved = c.message && !messageProblem(c.message) ? c.message : null;
    const message: AdminMessage = saved
      ? {
          ...base.message,
          subject: saved.subject,
          body: saved.body,
          button: saved.button,
          ...(saved.heading ? { heading: saved.heading } : {}),
          ...(saved.preheader ? { preheader: saved.preheader } : {}),
          ...(saved.bullets ? { bullets: saved.bullets } : {}),
          ...(saved.hero ? { hero: saved.hero } : {}),
          ...(saved.spotlight ? { spotlight: saved.spotlight } : {}),
        }
      : base.message;
    return {
      on: c.on === true,
      message,
      dailyCap: validCap(c.dailyCap) ? (c.dailyCap as number) : base.dailyCap,
      onBy: typeof c.onBy === "string" ? c.onBy : null,
      onAt: typeof c.onAt === "number" ? c.onAt : null,
    };
  } catch {
    return base;
  }
}

export const validCap = (n: unknown) => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= MAX_DAILY_CAP;
