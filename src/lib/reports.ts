import { isCoreSubject } from "@/content/subjects";
import type { FrameworkId } from "@/content/types";
import { allUnitRefs, parseUnitKey, practiceUnitRefs, type SubjectGrades, type UnitRef } from "@/content";
import type { GradeId, SubjectId } from "@/content/types";
import type { Derived } from "./derive";
import { learnSecondsFor } from "./derive";
import { dayKey, type AppEvent } from "./model";
import { recentAccuracy, unitLevel } from "./proficiency";

// Numbers for the parent reports, computed from a child's event log.


export interface DayPoint {
  day: string;
  label: string;
  minutes: number;
  answers: number;
  correct: number;
}

export interface WeekPoint {
  start: string;
  label: string;
  answers: number;
  accuracy: number | null;
}

export interface SubjectPoint {
  subject: SubjectId;
  answers: number;
  correct: number;
  minutes: number;
}

export interface UnitRow {
  ref: UnitRef;
  level: number;
  attempts: number;
  accuracy: number;
  lastT: number;
  /** Skills in the unit the child has practised on their own, with first-try counts (never a level: the unit's level is the report-card row). */
  skills: { id: string; title: string; attempts: number; firstTry: number }[];
}

export interface Report {
  days: DayPoint[];
  weeks: WeekPoint[];
  subjects: SubjectPoint[];
  totals: { minutes: number; answers: number; correct: number; sessions: number; activeDays: number; avgSeconds: number; hints: number };
  previous: { minutes: number; answers: number; correct: number };
  units: UnitRow[];
  strengths: UnitRow[];
  needs: UnitRow[];
  notStarted: number;
  trophies: { id: string; t: number }[];
}

// Local calendar days can be 23 or 25 hours long.
function startOfDay(t: number, offset = 0): number {
  const d = new Date(t);
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset).getTime();
}

const shortDate = (t: number) => new Date(t).toLocaleDateString("en-CA", { month: "short", day: "numeric" });

/** `subjectGrades`: subjects the child practises at another grade (`subjectGrades.ts`); their rows come from that grade. */
export function buildReport(events: AppEvent[], derived: Derived, grade: GradeId, framework: FrameworkId, periodDays: number, now?: number, subjectGrades: SubjectGrades = {}): Report {
  now ??= Date.now();
  const end = startOfDay(now, 1);
  const start = startOfDay(end, -periodDays);
  const prevStart = startOfDay(start, -periodDays);

  const days: DayPoint[] = Array.from({ length: periodDays }, (_, i) => {
    const t = startOfDay(start, i);
    return { day: dayKey(t), label: shortDate(t), minutes: 0, answers: 0, correct: 0 };
  });
  const byDay = new Map(days.map((d) => [d.day, d]));
  const subjects = new Map<SubjectId, SubjectPoint>();
  const totals = { minutes: 0, answers: 0, correct: 0, sessions: 0, activeDays: 0, avgSeconds: 0, hints: 0 };
  const previous = { minutes: 0, answers: 0, correct: 0 };
  let ms = 0;

  for (const e of events) {
    if (e.t >= prevStart && e.t < start && e.type === "answer") {
      previous.answers++;
      if (e.correct) previous.correct++;
      previous.minutes += learnSecondsFor(e.ms) / 60;
    }
    if (e.t < start || e.t >= end) continue;
    if (e.type === "session") totals.sessions++;
    if (e.type !== "answer") continue;
    const mins = learnSecondsFor(e.ms) / 60;
    const d = byDay.get(dayKey(e.t));
    if (d) {
      d.minutes += mins;
      d.answers++;
      if (e.correct) d.correct++;
    }
    totals.minutes += mins;
    totals.answers++;
    ms += Math.min(e.ms, 60_000);
    if (e.correct) totals.correct++;
    if (e.hinted) totals.hints++;
    const subject = parseUnitKey(e.unit)?.subject;
    if (subject) {
      const s = subjects.get(subject) ?? { subject, answers: 0, correct: 0, minutes: 0 };
      s.answers++;
      if (e.correct) s.correct++;
      s.minutes += mins;
      subjects.set(subject, s);
    }
  }
  totals.activeDays = days.filter((d) => d.answers > 0).length;
  totals.avgSeconds = totals.answers ? ms / totals.answers / 1000 : 0;

  // Weekly accuracy for the last 12 weeks (Monday to Sunday) — one pass over events, not 12.
  // Week edges use local calendar days (startOfDay) so DST weeks stay correct.
  const monday = (() => {
    const d = new Date(startOfDay(now));
    const dow = (d.getDay() + 6) % 7;
    return startOfDay(d.getTime(), -dow);
  })();
  const weekStarts = Array.from({ length: 12 }, (_, i) => startOfDay(monday, (i - 11) * 7));
  const weekEndMs = startOfDay(monday, 7);
  const weekBuckets = Array.from({ length: 12 }, () => ({ answers: 0, correct: 0 }));
  for (const e of events) {
    if (e.type !== "answer" || e.t < weekStarts[0] || e.t >= weekEndMs) continue;
    let w = 11;
    while (w > 0 && e.t < weekStarts[w]) w--;
    weekBuckets[w].answers++;
    if (e.correct) weekBuckets[w].correct++;
  }
  const weeks: WeekPoint[] = weekBuckets.map((b, i) => {
    const ws = weekStarts[i];
    return { start: dayKey(ws), label: shortDate(ws), answers: b.answers, accuracy: b.answers >= 5 ? b.correct / b.answers : null };
  });

  // French is opt-in, so its units only appear once the child has started them.
  // A subject set to another grade lists that grade's units, plus any of the child's own grade's units already started.
  const units: UnitRow[] = reportUnitRefs(grade, framework, derived.units, subjectGrades).map((ref) => {
    const s = derived.units[ref.key];
    const skills = (ref.unit.skills ?? []).flatMap((sk) => {
      const n = derived.skills[`${ref.key}/${sk.id}`];
      return n ? [{ id: sk.id, title: sk.title, attempts: n.attempts, firstTry: n.firstTry }] : [];
    });
    return { ref, level: unitLevel(s), attempts: s?.attempts ?? 0, accuracy: s ? recentAccuracy(s) : 0, lastT: s?.lastT ?? 0, skills };
  });
  const started = units.filter((u) => u.attempts > 0);

  return {
    days,
    weeks,
    subjects: [...subjects.values()].sort((a, b) => b.answers - a.answers),
    totals,
    previous,
    units,
    strengths: started.filter((u) => u.attempts >= 8 && u.accuracy >= 0.75).sort((a, b) => b.accuracy - a.accuracy || b.attempts - a.attempts).slice(0, 4),
    needs: started.filter((u) => u.attempts >= 3 && u.level <= 1).sort((a, b) => a.accuracy - b.accuracy).slice(0, 4),
    notStarted: units.length - started.length,
    trophies: Object.entries(derived.trophies)
      .filter(([, t]) => t >= start)
      .map(([id, t]) => ({ id, t }))
      .sort((a, b) => b.t - a.t),
  };
}

/**
 * The units a report lists for a child: their practice courses (a subject set to another grade lists that grade's
 * units), plus their own grade's units already started there. French and other second languages appear only once started.
 */
export function reportUnitRefs(grade: GradeId, framework: FrameworkId, started: Derived["units"], subjectGrades: SubjectGrades = {}): UnitRef[] {
  const practised = practiceUnitRefs(grade, framework, subjectGrades);
  const keys = new Set(practised.map((r) => r.key));
  const own = allUnitRefs(grade, framework).filter((ref) => !keys.has(ref.key) && started[ref.key]);
  return [...practised, ...own].filter((ref) => isCoreSubject(ref.course.subject) || started[ref.key]);
}
