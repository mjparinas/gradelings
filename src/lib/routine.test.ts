import { describe, expect, it } from "vitest";
import { getRoutine, inRoutineWindow, ROUTINES, routineGreeting, routineKeptLine } from "./routine";

// Wednesday 14 Oct 2026 and Saturday 17 Oct 2026 in local time.
const wed = (hour: number) => new Date(2026, 9, 14, hour, 15).getTime();
const sat = (hour: number) => new Date(2026, 9, 17, hour, 15).getTime();
const sun = (hour: number) => new Date(2026, 9, 18, hour, 15).getTime();

describe("routine presets", () => {
  it("looks up known presets and ignores unknown or empty values", () => {
    for (const r of ROUTINES) expect(getRoutine(r.id)).toBe(r);
    expect(getRoutine(undefined)).toBeUndefined();
    expect(getRoutine("")).toBeUndefined();
    expect(getRoutine("midnight")).toBeUndefined();
  });

  it("checks the local hour window and weekend-only rule", () => {
    const snack = getRoutine("after-snack")!;
    expect(inRoutineWindow(undefined, wed(15))).toBe(false);
    expect(inRoutineWindow(snack, wed(13))).toBe(false);
    expect(inRoutineWindow(snack, wed(14))).toBe(true);
    expect(inRoutineWindow(snack, wed(17))).toBe(true);
    expect(inRoutineWindow(snack, wed(18))).toBe(false);

    const weekend = getRoutine("weekend-morning")!;
    expect(inRoutineWindow(weekend, wed(9))).toBe(false);
    expect(inRoutineWindow(weekend, sat(6))).toBe(false);
    expect(inRoutineWindow(weekend, sat(7))).toBe(true);
    expect(inRoutineWindow(weekend, sun(11))).toBe(true);
    expect(inRoutineWindow(weekend, sun(12))).toBe(false);
  });

  it("greets on cue before today's practice starts, with shorter copy for little kids", () => {
    const school = getRoutine("after-school")!;
    expect(routineGreeting("Ava", school, wed(15), 0)).toBe("🎒 Ready for your after-school practice, Ava?");
    expect(routineGreeting("Ava", school, wed(15), 0, true)).toBe("🎒 Hi, Ava! Time to play!");
    expect(routineGreeting("Ava", school, wed(15), 3)).toBeUndefined();
    expect(routineGreeting("Ava", school, wed(10), 0)).toBeUndefined();
    expect(routineGreeting("Ava", undefined, wed(15), 0)).toBeUndefined();
  });

  it("celebrates keeping a routine on the lesson summary without ever shaming outside the window", () => {
    const dinner = getRoutine("before-dinner")!;
    expect(routineKeptLine(dinner, wed(17))).toBe("🍽️ Right on cue — before dinner practice done!");
    expect(routineKeptLine(dinner, wed(20))).toBeUndefined();
    expect(routineKeptLine(undefined, wed(17))).toBeUndefined();
  });
});
