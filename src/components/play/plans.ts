import { getUnitRef, practiceUnitRefs, unitKey, type SubjectGrades, type UnitRef } from "@/content";
import { hashSeed, pick, sample, shuffle, withSeed } from "@/content/random";
import { getSubjectMeta } from "@/content/subjects";
import type { AgeBand, FrameworkId, GradeId, Lesson, Question, SubjectId } from "@/content/types";
import { pickNext, WARM_START_QUESTIONS, winUnits, type PickOptions } from "@/lib/adaptive";
import { FACTS_PER_ROUND, FACTS_UNIT_ID, factQuestion, factSetsFor, getFactSet, pickFact } from "@/lib/facts";
import type { Derived } from "@/lib/derive";
import { dayKey, type Mode } from "@/lib/model";
import { closestSet } from "@/lib/readingLevel";

// How each mode chooses questions, how long it lasts, and its rules.

export interface Item {
  question: Question;
  unitKey: string;
  difficulty: number;
  /** The math fact asked (Math Facts only), tracked per fact. */
  fact?: string;
  /** The skill practised inside the unit, when the session is for one skill. */
  skill?: string;
}

export interface Plan {
  mode: Mode;
  scope: string;
  title: string;
  icon: string;
  /** Fixed number of questions; undefined = keep going. */
  total?: number;
  /** Countdown in seconds. */
  timeLimit?: number;
  /** Can the child try again after a miss? */
  retries: boolean;
  /** "flash" = quick auto-advance (speed runs). */
  feedback: "bar" | "flash";
  /** Endless modes pause for a summary every N questions. */
  checkpoint?: number;
  /** A right answer moves straight on (no feedback bar); a miss still gets a hint and another try. */
  quickCorrect?: boolean;
  /** The "show me another way" lesson for the whole session, when its questions don't come from a unit. */
  lesson?: Lesson;
  /** Set when the session practises one skill inside the unit in `scope`. */
  skill?: string;
  next: (ctx: { index: number; recent: string[]; derived: Derived }) => Item | undefined;
}

const QUICK = (q: Question) => q.kind === "choice" || q.kind === "input";

/**
 * A unit's questions. For a language arts unit with passages, when the child's reading level is known,
 * it tries each difficulty and keeps the set whose passage reads closest to that level.
 */
export function generateFor(ref: UnitRef, difficulty: 1 | 2 | 3, readingLevel?: number): Question[] {
  const qs = ref.unit.generate({ difficulty });
  if (readingLevel === undefined || ref.course.subject !== "language") return qs;
  const others = ([1, 2, 3] as const).filter((d) => d !== difficulty).map((d) => ref.unit.generate({ difficulty: d }));
  return closestSet([qs, ...others], readingLevel);
}

function oneFrom(ref: UnitRef, difficulty: 1 | 2 | 3, filter?: (q: Question) => boolean, readingLevel?: number): Question | undefined {
  for (let tries = 0; tries < 4; tries++) {
    const qs = generateFor(ref, difficulty, readingLevel);
    const ok = filter ? qs.filter(filter) : qs;
    if (ok.length) return pick(ok);
  }
  return undefined;
}

function difficultyFromMastery(m: number | undefined): 1 | 2 | 3 {
  if (m === undefined) return 2;
  return m < 0.5 ? 1 : m < 0.85 ? 2 : 3;
}

export interface PlanInput {
  mode: Mode;
  scope: string;
  grade: GradeId;
  framework: FrameworkId;
  /** Subjects the child practises at another grade (`subjectGrades.ts`). */
  subjectGrades?: SubjectGrades;
  band: AgeBand;
  profileId: string;
  subjects: SubjectId[];
  derived: Derived;
  allowed: (ref: UnitRef) => boolean;
  /** Five questions at a time in Adventure and Review. */
  short?: boolean;
  /** "Just 5 questions": an Adventure that ends after five questions (flag `quick-five`). */
  quick?: boolean;
  /** The child's estimated reading level (grade scale); passages are matched to it when set. */
  readingLevel?: number;
  /** One skill inside the practised unit (Practice only): the session asks that skill's questions, and answers still count for the unit. */
  skill?: string;
  /** The unit key a parent picked as this child's focus, if any. */
  focus?: string;
  /** Units up next in a parent's goal plan, picked more often in Adventure. */
  goalUnits?: readonly string[];
  /** Open non-timed sessions with up to two gentler or familiar confidence-building questions. */
  warmStart?: boolean;
  /** Fixes question picks for practice and challenge (and resume). */
  seed?: number;
  /** Unit keys assigned by a teacher; practice/challenge stay open even on the free plan. */
  assigned?: ReadonlySet<string>;
}

/** How many questions "Just 5" asks. */
export const QUICK_FIVE = 5;

export function makePlan(input: PlanInput): Plan | null {
  const { mode, scope, grade, framework, band, subjects, derived, allowed } = input;
  const pickOpts = (m: PickOptions["mode"], recent: string[], d: Derived): PickOptions => ({
    grade,
    framework,
    subjectGrades: input.subjectGrades,
    derived: d,
    subjects,
    recent,
    mode: m,
    allowed,
    focus: input.focus,
    goalUnits: input.goalUnits,
    subject: subjects.includes(scope as SubjectId) ? (scope as SubjectId) : undefined,
  });

  if (mode === "practice" || mode === "challenge") {
    const ref = getUnitRef(scope, framework);
    // Match Session/Practice: teacher-assigned units stay open past the free first-two.
    if (!ref || (!allowed(ref) && !input.assigned?.has(ref.key))) return null;
    return withSeed(
      input.seed ?? hashSeed(`${input.profileId}:${mode}:${scope}:${input.skill ?? ""}`),
      () => {
        const challenge = mode === "challenge";
        const skill = mode === "practice" && input.skill ? ref.unit.skills?.find((s) => s.id === input.skill) : undefined;
        const difficulty = challenge ? 3 : difficultyFromMastery(derived.units[ref.key]?.mastery);
        let qs = challenge ? ref.unit.generate({ difficulty }) : skill ? skill.generate({ difficulty }) : generateFor(ref, difficulty, input.readingLevel);
        if (challenge) {
          while (qs.length < 10) qs = [...qs, ...ref.unit.generate({ difficulty })];
          qs = qs.slice(0, 10);
        }
        const items = qs.map((question) => ({ question, diff: difficulty }));
        if (!challenge && !skill && input.warmStart && difficulty > 1 && items.length > WARM_START_QUESTIONS) {
          // Gentler openers, then the usual difficulty — every prompt unique so a warm-up never
          // repeats a question the child will see again in the same lesson (generators can collide).
          const warmDiff = (difficulty - 1) as 1 | 2;
          const total = items.length;
          const used = new Set<string>();
          const take = (diff: 1 | 2 | 3, n: number, prefer: Question[] = []) => {
            const out: { question: Question; diff: 1 | 2 | 3 }[] = [];
            const absorb = (pool: Question[]) => {
              for (const q of pool) {
                if (used.has(q.prompt)) continue;
                used.add(q.prompt);
                out.push({ question: q, diff });
                if (out.length >= n) return;
              }
            };
            absorb(prefer);
            for (let tries = 0; out.length < n && tries < 8; tries++) absorb(generateFor(ref, diff, input.readingLevel));
            return out;
          };
          const warm = take(warmDiff, WARM_START_QUESTIONS);
          const later = take(difficulty, total - WARM_START_QUESTIONS, items.slice(WARM_START_QUESTIONS).map((it) => it.question));
          if (warm.length === WARM_START_QUESTIONS && later.length === total - WARM_START_QUESTIONS) {
            items.splice(0, total, ...warm, ...later);
          }
        }
        return {
          mode,
          scope,
          title: challenge ? `${ref.unit.title} Challenge` : skill ? skill.title : ref.unit.title,
          icon: challenge ? "🛡️" : ref.unit.emoji,
          total: items.length,
          // Pre-K Challenges have no clock: four-year-olds can't read one, and racing it isn't the point.
          timeLimit: challenge && grade !== "pk" ? (band === "little" ? 420 : 300) : undefined,
          retries: !challenge,
          feedback: "bar" as const,
          skill: skill?.id,
          next: ({ index }) =>
            items[index] ? { question: items[index].question, unitKey: ref.key, difficulty: items[index].diff, ...(skill ? { skill: skill.id } : {}) } : undefined,
        };
      },
    );
  }

  if (mode === "daily") {
    const day = dayKey(Date.now());
    // Same 10 questions all day, on every device.
    const items = withSeed(hashSeed(`${input.profileId}:daily:${day}`), () => {
      const refs = practiceUnitRefs(grade, framework, input.subjectGrades).filter((r) => subjects.includes(r.course.subject) && allowed(r));
      const bySubject = subjects.map((s) => shuffle(refs.filter((r) => r.course.subject === s))).filter((l) => l.length);
      const chosen: UnitRef[] = [];
      for (let i = 0; chosen.length < 10 && bySubject.length; i++) {
        const list = bySubject[i % bySubject.length];
        chosen.push(list[Math.floor(i / bySubject.length) % list.length]);
      }
      return chosen.map((ref) => {
        const q = oneFrom(ref, 2) ?? ref.unit.generate()[0];
        return { question: q, unitKey: ref.key, difficulty: 2 };
      });
    });
    return {
      mode,
      scope: "mix",
      title: "Daily Challenge",
      icon: "☀️",
      total: items.length,
      retries: true,
      feedback: "bar",
      next: ({ index }) => items[index],
    };
  }

  if (mode === "facts") {
    // A set this grade sees, and only while math is switched on for the child.
    const set = getFactSet(scope);
    if (!set || !subjects.includes("math") || !factSetsFor(grade).some((s) => s.id === set.id)) return null;
    const key = unitKey(grade, "math", FACTS_UNIT_ID);
    return {
      mode,
      scope,
      title: set.title,
      icon: set.emoji,
      total: input.short ? FACTS_PER_ROUND / 2 : FACTS_PER_ROUND,
      retries: true,
      feedback: "bar",
      quickCorrect: true,
      lesson: set.lesson,
      next: ({ recent, derived: d }) => {
        const fact = pickFact(set.id, d.facts ?? {}, recent);
        return { question: factQuestion(fact), unitKey: key, difficulty: 1, fact: fact.id };
      },
    };
  }

  if (mode === "speed") {
    return {
      mode,
      scope,
      title: scope === "mix" ? "Speed Run" : `${getSubjectMeta(scope).title[band]} Speed Run`,
      icon: "⚡",
      timeLimit: band === "little" ? 90 : 60,
      retries: false,
      feedback: "flash",
      next: ({ recent, derived: d }) => {
        for (let tries = 0; tries < 8; tries++) {
          const p = pickNext(pickOpts("speed", recent, d));
          if (!p) return undefined;
          const q = oneFrom(p.ref, p.difficulty, QUICK);
          if (q) return { question: q, unitKey: p.ref.key, difficulty: p.difficulty };
        }
        return undefined;
      },
    };
  }

  // "Warm-up": easy questions from units the child already grew in, so coming back starts with a win (flag `win-replay`).
  if (mode === "review" && scope === "wins") {
    const refs = winUnits({ grade, framework, subjectGrades: input.subjectGrades, derived, subjects, allowed });
    if (!refs.length) return null;
    const items = refs.flatMap((ref) => {
      const q = oneFrom(ref, 1) ?? ref.unit.generate({ difficulty: 1 })[0];
      return q ? [{ question: q, unitKey: ref.key, difficulty: 1 as const }] : [];
    });
    return { mode, scope, title: "Warm-up", icon: "🌟", total: items.length, retries: true, feedback: "bar", next: ({ index }) => items[index] };
  }

  // Adventure (endless, adaptive) and Review (10 from weak spots).
  const review = mode === "review";
  const quick = mode === "adventure" && input.quick === true;
  return {
    mode,
    scope: "mix",
    title: review ? "Review" : quick ? "Just 5" : "Adventure",
    icon: review ? "🔍" : quick ? "⭐" : "🗺️",
    total: review ? (input.short ? 5 : 10) : quick ? QUICK_FIVE : undefined,
    retries: true,
    feedback: "bar",
    checkpoint: review || quick ? undefined : input.short ? 5 : 10,
    next: ({ index, recent, derived: d }) => {
      const p = pickNext({ ...pickOpts(review ? "review" : "adventure", recent, d), warmStart: Boolean(input.warmStart && index < WARM_START_QUESTIONS) });
      if (!p) return undefined;
      const q = oneFrom(p.ref, p.difficulty, undefined, input.readingLevel);
      return q ? { question: q, unitKey: p.ref.key, difficulty: p.difficulty } : undefined;
    },
  };
}

/** Pick a few units for the hub's "try next" suggestions. */
export function suggestions(grade: GradeId, framework: FrameworkId, derived: Derived, subjects: SubjectId[], allowed: (r: UnitRef) => boolean, n = 3, subjectGrades?: SubjectGrades): UnitRef[] {
  const refs = practiceUnitRefs(grade, framework, subjectGrades).filter((r) => subjects.includes(r.course.subject) && allowed(r));
  const fresh = refs.filter((r) => !derived.units[r.key]);
  const weak = refs.filter((r) => derived.units[r.key] && derived.units[r.key].mastery < 0.7);
  return [...sample(weak, Math.min(1, weak.length)), ...fresh].slice(0, n);
}
