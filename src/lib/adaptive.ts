import { practiceUnitRefs, type SubjectGrades, type UnitRef } from "@/content";
import type { FrameworkId, GradeId, SubjectId } from "@/content/types";
import type { Derived, UnitStat } from "./derive";
import { FOCUS_BOOST } from "./focus";
import { unitLevel } from "./proficiency";

// Picks the next unit for Adventure and Review. Units the child finds hard,
// hasn't tried much, or hasn't seen in a while come up more often, while the
// mix keeps hopping between subjects so it never feels repetitive.

const DAY = 86_400_000;

/** Number of opening questions in a session that favour familiar skills at a gentler step. */
export const WARM_START_QUESTIONS = 2;
export const WARM_BOOST = 4;

export interface Pick {
  ref: UnitRef;
  difficulty: 1 | 2 | 3;
}

export interface PickOptions {
  grade: GradeId;
  framework: FrameworkId;
  /** Subjects the child practises at another grade (`subjectGrades.ts`). */
  subjectGrades?: SubjectGrades;
  derived: Derived;
  subjects: SubjectId[];
  /** Unit keys asked most recently, newest last. */
  recent: string[];
  mode: "adventure" | "review" | "speed";
  /** Limit to one subject. */
  subject?: SubjectId;
  /** Allowed unit keys (e.g. the free plan's units). */
  allowed?: (ref: UnitRef) => boolean;
  /** A unit a parent wants practised: Adventure picks it more often until the child reaches Proficient. */
  focus?: string;
  /** Units up next in a parent's goal plan (`goalPlan.ts`): picked more often, like the focus unit, until Proficient. */
  goalUnits?: readonly string[];
  /** True on the opening questions of a session so a child starts on familiar ground before harder items. */
  warmStart?: boolean;
  now?: number;
  random?: () => number;
}

function isConfident(stat: UnitStat | undefined): boolean {
  return Boolean(stat && stat.attempts >= 2 && stat.mastery >= 0.6);
}

export function unitWeight(opts: PickOptions, ref: UnitRef): number {
  const now = opts.now ?? Date.now();
  const stat = opts.derived.units[ref.key];
  const attempts = stat?.attempts ?? 0;
  const mastery = stat?.mastery ?? 0;
  const need = Math.pow(1 - mastery, 1.5);
  const staleDays = stat ? (now - stat.lastT) / DAY : 0;
  const spaced = attempts > 0 ? Math.min(1, staleDays / 7) : 0;

  let w: number;
  if (opts.mode === "review") {
    if (attempts === 0) return 0;
    w = 0.05 + need * 2 + spaced * 1.5;
  } else if (opts.mode === "speed") {
    // Speed runs favour things the child already knows, to build fluency.
    w = attempts === 0 ? 0.2 : 0.3 + mastery;
  } else {
    const novelty = attempts < 5 ? 1.2 : attempts < 12 ? 0.4 : 0;
    w = 0.15 + need * 1.6 + novelty + spaced * 0.6;
    if ((opts.focus === ref.key || opts.goalUnits?.includes(ref.key)) && unitLevel(stat) < 2) w = Math.max(w, 0.8) * FOCUS_BOOST;
  }
  if (opts.warmStart && opts.mode !== "speed" && isConfident(stat)) w = Math.max(w, 0.8) * WARM_BOOST;

  const last = opts.recent.slice(-2);
  if (last.includes(ref.key)) w *= 0.08;
  const lastSubjects = last.map((k) => k.split("/")[1]);
  if (lastSubjects.filter((s) => s === ref.course.subject).length >= 2) w *= 0.4;
  return w;
}

export function difficultyFor(mastery: number, mode: PickOptions["mode"], warmStart = false): 1 | 2 | 3 {
  const base = mastery < 0.5 ? 1 : mastery < 0.8 ? 2 : 3;
  if (mode === "review" || mode === "speed" || warmStart) return Math.max(1, base - 1) as 1 | 2;
  return base;
}

export function candidates(opts: PickOptions): UnitRef[] {
  return practiceUnitRefs(opts.grade, opts.framework, opts.subjectGrades).filter(
    (r) =>
      opts.subjects.includes(r.course.subject) &&
      (!opts.subject || r.course.subject === opts.subject) &&
      (!opts.allowed || opts.allowed(r)),
  );
}

export function pickNext(opts: PickOptions): Pick | undefined {
  const random = opts.random ?? Math.random;
  const pool = candidates(opts);
  let weights = pool.map((r) => unitWeight(opts, r));
  // Review with nothing practised yet falls back to an adventure-style pick.
  if (weights.every((w) => w === 0)) {
    weights = pool.map((r) => unitWeight({ ...opts, mode: "adventure" }, r));
  }
  const total = weights.reduce((a, b) => a + b, 0);
  if (!pool.length || total <= 0) return undefined;
  let roll = random() * total;
  let i = 0;
  for (; i < pool.length - 1; i++) {
    roll -= weights[i];
    if (roll <= 0) break;
  }
  const ref = pool[i];
  return { ref, difficulty: difficultyFor(opts.derived.units[ref.key]?.mastery ?? 0, opts.mode, opts.warmStart) };
}

/** Units that most need practice, for parent reports and the Review screen. */
export function weakest(opts: Omit<PickOptions, "recent" | "mode">, n = 5): UnitRef[] {
  return candidates({ ...opts, recent: [], mode: "review" })
    .filter((r) => (opts.derived.units[r.key]?.attempts ?? 0) > 0)
    .sort((a, b) => (opts.derived.units[a.key]?.mastery ?? 0) - (opts.derived.units[b.key]?.mastery ?? 0))
    .slice(0, n);
}

/** A unit the child knew well but hasn't touched for two weeks, for a friendly "quick refresher" offer. */
export const REFRESHER_DAYS = 14;

export function refresherUnit(opts: Omit<PickOptions, "recent" | "mode">): UnitRef | undefined {
  const now = opts.now ?? Date.now();
  return candidates({ ...opts, recent: [], mode: "review" })
    .filter((r) => {
      const stat = opts.derived.units[r.key];
      return !!stat && unitLevel(stat) >= 2 && now - stat.lastT >= REFRESHER_DAYS * DAY;
    })
    .sort((a, b) => opts.derived.units[a.key].lastT - opts.derived.units[b.key].lastT)[0];
}

/** Past wins worth a quick look again: units reached Proficient or better and left alone for a week. */
export const WIN_REPLAY_DAYS = 7;
/** Questions in a warm-up from past wins. */
export const WIN_REPLAY_QUESTIONS = 5;

/** The units for a warm-up, the longest-untouched first. Needs at least 3, so a warm-up never repeats one unit. */
export function winUnits(opts: Omit<PickOptions, "recent" | "mode">, n = WIN_REPLAY_QUESTIONS): UnitRef[] {
  const now = opts.now ?? Date.now();
  const wins = candidates({ ...opts, recent: [], mode: "review" })
    .filter((r) => {
      const stat = opts.derived.units[r.key];
      return !!stat && unitLevel(stat) >= 2 && now - stat.lastT >= WIN_REPLAY_DAYS * DAY;
    })
    .sort((a, b) => opts.derived.units[a.key].lastT - opts.derived.units[b.key].lastT);
  return wins.length >= 3 ? wins.slice(0, n) : [];
}
