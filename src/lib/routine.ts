// Optional daily practice cues ("after snack", "before dinner") a parent can pick under Ways to help.
// Stored on `ChildSettings.routine` from a fixed preset list (no free text). Always positive-only:
// greets and celebrates when a child shows up around their cue, never scolds when they don't.

export interface Routine {
  id: RoutineId;
  label: string;
  /** Hyphenated or short phrase used in "your after-snack practice". */
  cue: string;
  icon: string;
  /** Local hour the window opens (inclusive, 0–23). */
  startHour: number;
  /** Local hour the window closes (exclusive, 1–24). */
  endHour: number;
  weekendsOnly?: boolean;
}

export const ROUTINES = [
  { id: "morning", label: "In the morning", cue: "morning", icon: "☀️", startHour: 6, endHour: 12 },
  { id: "after-school", label: "After school", cue: "after-school", icon: "🎒", startHour: 14, endHour: 18 },
  { id: "after-snack", label: "After snack", cue: "after-snack", icon: "🍎", startHour: 14, endHour: 18 },
  { id: "before-dinner", label: "Before dinner", cue: "before-dinner", icon: "🍽️", startHour: 16, endHour: 19 },
  { id: "after-dinner", label: "After dinner", cue: "after-dinner", icon: "🌙", startHour: 18, endHour: 21 },
  { id: "weekend-morning", label: "Weekend mornings", cue: "weekend-morning", icon: "🥞", startHour: 7, endHour: 12, weekendsOnly: true },
] as const;

export type RoutineId = (typeof ROUTINES)[number]["id"];

export function getRoutine(id: string | undefined): Routine | undefined {
  if (!id) return undefined;
  return ROUTINES.find((r) => r.id === id);
}

/** Whether `now` falls inside the routine's local time window. */
export function inRoutineWindow(routine: Routine | undefined, now: number): boolean {
  if (!routine) return false;
  const d = new Date(now);
  if (routine.weekendsOnly) {
    const day = d.getDay();
    if (day !== 0 && day !== 6) return false;
  }
  const hour = d.getHours();
  return hour >= routine.startHour && hour < routine.endHour;
}

/** Warm greeting on the kids' home screen when opening the app in the routine window before practising today. */
export function routineGreeting(name: string, routine: Routine | undefined, now: number, minutesToday: number, little = false): string | undefined {
  if (!routine || minutesToday > 0 || !inRoutineWindow(routine, now)) return undefined;
  return little ? `${routine.icon} Hi, ${name}! Time to play!` : `${routine.icon} Ready for your ${routine.cue} practice, ${name}?`;
}

/** Positive-only celebration line on the lesson summary when finishing a lesson during the routine window. */
export function routineKeptLine(routine: Routine | undefined, now: number): string | undefined {
  if (!routine || !inRoutineWindow(routine, now)) return undefined;
  return `${routine.icon} Right on cue — ${routine.label.toLowerCase()} practice done!`;
}
