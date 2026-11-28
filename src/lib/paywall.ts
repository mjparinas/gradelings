// What a family would lose without the plan, said with their own child's units ("Maya has started 9 units. 6 of
// them lock when the trial ends: Fractions, Place value and 4 more."). Used by the upgrade banner, the
// Subscription page and the trial emails (flag `personal-paywall`). Pure, so the server and the parent area agree.

import { unitIndexIn, type UnitRef } from "@/content";
import type { FrameworkId, GradeId } from "@/content/types";
import type { DayStat, UnitStat } from "./derive";
import { levelInfo, questionsToNextLevel, unitLevel } from "./proficiency";
import { activeDay } from "./quests";
import { FREE_UNITS_PER_COURSE } from "./plan";

/** One unit row with how many answers the child has given in it (a report's `units`). */
export interface StakeRow {
  ref: UnitRef;
  attempts: number;
}

/** The locked unit closest to its next proficiency level (flag `goal-gradient-stakes`). */
export interface AlmostStake {
  title: string;
  questions: number;
  levelLabel: string;
}

/** A child's started units, and the titles of those the free plan doesn't open (past the first few of their course). */
export interface ChildStake {
  name: string;
  started: number;
  locking: string[];
  almost?: AlmostStake;
}

/** Started units the free plan keeps closed in the child's curriculum, most practised first (the same count as `useAllowed`). */
export function lockingUnits(rows: StakeRow[], framework: FrameworkId): UnitRef[] {
  return rows
    .filter((r) => r.attempts > 0 && unitIndexIn(r.ref, framework) >= FREE_UNITS_PER_COURSE)
    .sort((a, b) => b.attempts - a.attempts)
    .map((r) => r.ref);
}

/** Finds the locked unit closest to its next level, so parents see concrete momentum rather than raw counts. */
export function almostFor(
  units: Record<string, UnitStat>,
  locking: UnitRef[],
  framework: FrameworkId,
  grade: GradeId,
): AlmostStake | undefined {
  let best: { title: string; questions: number; level: number; lastT: number } | null = null;
  for (const ref of locking) {
    const stat = units[ref.key];
    const step = questionsToNextLevel(stat);
    if (!step) continue;
    if (!best || step.questions < best.questions || (step.questions === best.questions && stat.lastT > best.lastT)) {
      best = { title: ref.unit.title, questions: step.questions, level: step.level, lastT: stat.lastT };
    }
  }
  if (!best) return undefined;
  const info = levelInfo(framework, grade, best.level);
  if (!info) return undefined;
  return { title: best.title, questions: best.questions, levelLabel: info.label };
}

export function stakeFor(name: string, framework: FrameworkId, rows: StakeRow[], almost?: AlmostStake): ChildStake {
  const seen = new Set<string>();
  const unique = rows.filter((r) => !seen.has(r.ref.key) && seen.add(r.ref.key));
  return {
    name,
    started: unique.filter((r) => r.attempts > 0).length,
    locking: lockingUnits(unique, framework).map((r) => r.unit.title),
    ...(almost ? { almost } : {}),
  };
}

const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? "" : "s"}`;

/** "Fractions, Place value and 4 more". */
export function titleList(titles: string[], shown = 2): string {
  const head = titles.slice(0, shown);
  const rest = titles.length - head.length;
  if (rest > 0) return `${head.join(", ")} and ${rest} more`;
  if (head.length <= 1) return head.join("");
  return `${head.slice(0, -1).join(", ")} and ${head[head.length - 1]}`;
}

/**
 * One sentence about what this child would lose, or null when nothing they started would lock.
 * "trial": the trial is still on; "free": the trial has ended and these units are already closed.
 */
export function stakeLine(stake: ChildStake, when: "trial" | "free"): string | null {
  const n = stake.locking.length;
  if (n === 0) return null;
  const list = titleList(stake.locking);
  if (when === "free") return `${stake.name} has ${plural(n, "started unit")} waiting for the family plan: ${list}.`;
  const which = n === stake.started ? (n === 1 ? "It locks" : `All ${n} lock`) : `${n} of them lock`;
  return `${stake.name} has started ${plural(stake.started, "unit")}. ${which} when the trial ends: ${list}.`;
}

/**
 * Goal-gradient version of `stakeLine` (flag `goal-gradient-stakes`): leads with the locked unit closest to its
 * next level when one exists, otherwise falls back to `stakeLine`.
 */
export function goalGradientStakeLine(stake: ChildStake, when: "trial" | "free"): string | null {
  const n = stake.locking.length;
  if (n === 0) return null;
  if (!stake.almost) return stakeLine(stake, when);
  const { title, questions, levelLabel } = stake.almost;
  const tail =
    when === "free"
      ? n === 1
        ? ", which is waiting for the family plan."
        : ` (one of ${plural(n, "started unit")} waiting for the family plan).`
      : n === 1
        ? ", which locks when the trial ends."
        : ` (one of ${plural(n, "started unit")} that lock when the trial ends).`;
  return `${stake.name} is ${plural(questions, "right answer")} from ${levelLabel} in ${title}${tail}`;
}

/** A real recent win to frame the parent subscribe banner around (flag `peak-moment-banner`). */
export interface PeakMoment {
  name: string;
  kind: "proficient" | "habit";
  unitTitle?: string;
  levelLabel?: string;
  days?: number;
}

export interface PeakMomentChild {
  name: string;
  framework: FrameworkId;
  grade: GradeId;
  week: (DayStat | undefined)[];
  units: Record<string, UnitStat>;
  refs: UnitRef[];
}

const WEEK_MS = 7 * 86_400_000;

/**
 * Finds the strongest real win across the family in the last 7 days:
 * 1) A unit practised in the last 7 days that is at Proficient or higher (level >= 2), most recent first.
 * 2) A child who practised on 3 or more of the last 7 days, most days first.
 */
export function findPeakMoment(children: PeakMomentChild[], now = Date.now()): PeakMoment | null {
  const since = now - WEEK_MS;
  let bestWin: { moment: PeakMoment; lastT: number } | null = null;
  for (const child of children) {
    for (const ref of child.refs) {
      const stat = child.units[ref.key];
      if (!stat || stat.lastT < since) continue;
      const lvl = unitLevel(stat);
      if (lvl < 2) continue;
      const info = levelInfo(child.framework, child.grade, lvl);
      if (!info) continue;
      if (!bestWin || stat.lastT > bestWin.lastT) {
        bestWin = {
          lastT: stat.lastT,
          moment: {
            name: child.name,
            kind: "proficient",
            unitTitle: ref.unit.title,
            levelLabel: info.label,
          },
        };
      }
    }
  }
  if (bestWin) return bestWin.moment;

  let bestHabit: { moment: PeakMoment; days: number } | null = null;
  for (const child of children) {
    const days = child.week.filter((s): s is DayStat => Boolean(s && activeDay(s))).length;
    if (days >= 3 && (!bestHabit || days > bestHabit.days)) {
      bestHabit = { days, moment: { name: child.name, kind: "habit", days } };
    }
  }
  return bestHabit ? bestHabit.moment : null;
}

/** Banner heading grounded in a real win from the last 7 days. Wrap in `say(...)` for US English. */
export function peakMomentHeading(moment: PeakMoment, offer: "trial" | "free"): string {
  const action = offer === "trial" ? "keep everything open" : "keep the momentum going";
  if (moment.kind === "proficient" && moment.unitTitle && moment.levelLabel) {
    return `${moment.name} reached ${moment.levelLabel} in ${moment.unitTitle} — ${action}`;
  }
  return `${moment.name} practised on ${moment.days} of the last 7 days — ${action}`;
}
