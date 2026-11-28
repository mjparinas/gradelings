import { beforeAll, describe, expect, it } from "vitest";
import { allUnitRefs, loadGrade, type UnitRef } from "@/content";
import type { UnitStat } from "./derive";
import { almostFor, findPeakMoment, goalGradientStakeLine, lockingUnits, peakMomentHeading, stakeFor, stakeLine, titleList } from "./paywall";
import { FREE_UNITS_PER_COURSE } from "./plan";

let math: UnitRef[];
beforeAll(async () => {
  await loadGrade("3", "ca-bc");
  await loadGrade("3", "us-ca");
  math = allUnitRefs("3", "ca-bc").filter((r) => r.course.subject === "math");
});

describe("lockingUnits", () => {
  it("keeps only started units past the free ones in their course, most practised first", () => {
    const rows = [
      { ref: math[0], attempts: 20 },
      { ref: math[FREE_UNITS_PER_COURSE], attempts: 3 },
      { ref: math[FREE_UNITS_PER_COURSE + 1], attempts: 9 },
      { ref: math[FREE_UNITS_PER_COURSE + 2], attempts: 0 },
    ];
    expect(lockingUnits(rows, "ca-bc").map((r) => r.key)).toEqual([math[FREE_UNITS_PER_COURSE + 1].key, math[FREE_UNITS_PER_COURSE].key]);
  });

  it("counts a US child's localized units in their own state's course", () => {
    const us = allUnitRefs("3", "us-ca").filter((r) => r.course.subject === "math");
    expect(lockingUnits([{ ref: us[FREE_UNITS_PER_COURSE], attempts: 1 }], "us-ca")).toHaveLength(1);
    expect(lockingUnits([{ ref: us[0], attempts: 1 }], "us-ca")).toHaveLength(0);
  });
});

describe("stakeFor", () => {
  it("counts each started unit once", () => {
    const ref = math[FREE_UNITS_PER_COURSE];
    expect(stakeFor("Maya", "ca-bc", [{ ref, attempts: 4 }, { ref, attempts: 4 }, { ref: math[0], attempts: 1 }])).toEqual({ name: "Maya", started: 2, locking: [ref.unit.title] });
  });
});

describe("titleList", () => {
  it("names two and counts the rest", () => {
    expect(titleList(["A"])).toBe("A");
    expect(titleList(["A", "B"])).toBe("A and B");
    expect(titleList(["A", "B", "C", "D"])).toBe("A, B and 2 more");
  });
});

describe("stakeLine", () => {
  it("says what locks when the trial ends", () => {
    expect(stakeLine({ name: "Maya", started: 9, locking: ["Fractions", "Place value", "A", "B", "C", "D"] }, "trial")).toBe(
      "Maya has started 9 units. 6 of them lock when the trial ends: Fractions, Place value and 4 more.",
    );
    expect(stakeLine({ name: "Leo", started: 1, locking: ["Fractions"] }, "trial")).toBe("Leo has started 1 unit. It locks when the trial ends: Fractions.");
    expect(stakeLine({ name: "Leo", started: 2, locking: ["A", "B"] }, "trial")).toBe("Leo has started 2 units. All 2 lock when the trial ends: A and B.");
  });

  it("says what is waiting after the trial", () => {
    expect(stakeLine({ name: "Maya", started: 4, locking: ["Fractions"] }, "free")).toBe("Maya has 1 started unit waiting for the family plan: Fractions.");
  });

  it("says nothing when every started unit stays free", () => {
    expect(stakeLine({ name: "Maya", started: 2, locking: [] }, "trial")).toBeNull();
  });
});

describe("almostFor and goalGradientStakeLine", () => {
  const stat = (key: string, attempts: number, firstTry: number, lastT = 1000): UnitStat => ({
    key,
    attempts,
    firstTry,
    recent: Array.from({ length: attempts }, (_, i) => i < firstTry),
    mastery: attempts ? firstTry / attempts : 0,
    sessions: 1,
    challengePassed: false,
    lastT,
    ms: 1000,
    wasEmerging: false,
    grew: false,
    returnLeft: 0,
    kept: false,
  });

  it("picks the locked unit closest to its next level", () => {
    const a = math[FREE_UNITS_PER_COURSE];
    const b = math[FREE_UNITS_PER_COURSE + 1];
    // a has 6/6 (2 away from Proficient at 8); b has 5/5 (3 away from Proficient at 8)
    const almost = almostFor({ [a.key]: stat(a.key, 6, 6), [b.key]: stat(b.key, 5, 5) }, [a, b], "ca-bc", "3");
    expect(almost).toEqual({ title: a.unit.title, questions: 2, levelLabel: "Proficient" });
  });

  it("formats goal-gradient copy for trial and free plans, and falls back when no unit is close", () => {
    expect(
      goalGradientStakeLine(
        { name: "Maya", started: 5, locking: ["Fractions", "Place value"], almost: { title: "Fractions", questions: 2, levelLabel: "Proficient" } },
        "trial",
      ),
    ).toBe("Maya is 2 right answers from Proficient in Fractions (one of 2 started units that lock when the trial ends).");

    expect(
      goalGradientStakeLine(
        { name: "Maya", started: 1, locking: ["Fractions"], almost: { title: "Fractions", questions: 1, levelLabel: "Proficient" } },
        "free",
      ),
    ).toBe("Maya is 1 right answer from Proficient in Fractions, which is waiting for the family plan.");

    expect(goalGradientStakeLine({ name: "Maya", started: 2, locking: ["Fractions"] }, "trial")).toBe(
      "Maya has started 2 units. 1 of them lock when the trial ends: Fractions.",
    );
  });
});

describe("findPeakMoment and peakMomentHeading", () => {
  const NOW = 1_700_000_000_000;
  const DAY = 86_400_000;
  const active = {
    day: "2026-11-28",
    answers: 5,
    correct: 5,
    learnSeconds: 120,
    playSeconds: 0,
    sessions: 1,
    perfect: 0,
    bestRun: 5,
    stories: 0,
    subjects: {},
    modes: {},
  };
  const proficientStat = (key: string, lastT: number): UnitStat => ({
    key,
    attempts: 8,
    firstTry: 7,
    recent: [true, true, true, true, true, true, true, false],
    mastery: 7 / 8,
    sessions: 1,
    challengePassed: false,
    lastT,
    ms: 1000,
    wasEmerging: false,
    grew: false,
    returnLeft: 0,
    kept: false,
  });

  it("prefers a recent Proficient unit over a 3-day habit", () => {
    const u = math[0];
    const moment = findPeakMoment(
      [{ name: "Maya", framework: "ca-bc", grade: "3", week: [active, active, active], units: { [u.key]: proficientStat(u.key, NOW - DAY) }, refs: math }],
      NOW,
    );
    expect(moment).toEqual({ name: "Maya", kind: "proficient", unitTitle: u.unit.title, levelLabel: "Proficient" });
    expect(peakMomentHeading(moment!, "trial")).toBe(`Maya reached Proficient in ${u.unit.title} — keep everything open`);
  });

  it("falls back to a 3+ day habit when no Proficient win happened in the last 7 days", () => {
    const u = math[0];
    const moment = findPeakMoment(
      [{ name: "Maya", framework: "ca-bc", grade: "3", week: [active, active, active, undefined, active], units: { [u.key]: proficientStat(u.key, NOW - 10 * DAY) }, refs: math }],
      NOW,
    );
    expect(moment).toEqual({ name: "Maya", kind: "habit", days: 4 });
    expect(peakMomentHeading(moment!, "free")).toBe("Maya practised on 4 of the last 7 days — keep the momentum going");
  });

  it("returns null when there is no recent win or 3-day habit", () => {
    expect(findPeakMoment([{ name: "Maya", framework: "ca-bc", grade: "3", week: [active, active], units: {}, refs: math }], NOW)).toBeNull();
  });
});
