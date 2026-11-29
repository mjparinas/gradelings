import { describe, expect, it } from "vitest";
import type { Derived, UnitStat } from "./derive";
import { BUDDY_TRICKS, buddyPostcard, levelledUpUnits, pickTrick, unlockedTricks } from "./buddyMoments";

const stat = (attempts: number, right: number, challengePassed = false): UnitStat => ({
  key: "u",
  attempts,
  firstTry: right,
  recent: Array.from({ length: attempts }, (_, i) => i < right),
  mastery: right / Math.max(1, attempts),
  lastT: 1,
  sessions: 1,
  challengePassed,
  ms: 0,
  wasEmerging: false,
  grew: false,
  returnLeft: 0,
  kept: false,
});

const derived = (units: Record<string, UnitStat>): Pick<Derived, "units"> => ({ units });

describe("buddyMoments", () => {
  it("unlocks one new celebration trick at each buddy growth stage and cycles through them", () => {
    expect(unlockedTricks(1).map((t) => t.id)).toEqual(["hop"]);
    expect(unlockedTricks(5).map((t) => t.id)).toEqual(["hop", "tilt"]);
    expect(unlockedTricks(15).map((t) => t.id)).toEqual(["hop", "tilt", "stretch"]);
    expect(unlockedTricks(30).map((t) => t.id)).toEqual(["hop", "tilt", "stretch", "spin"]);
    expect(unlockedTricks(50)).toHaveLength(BUDDY_TRICKS.length);

    expect(pickTrick(5, 0).id).toBe("hop");
    expect(pickTrick(5, 1).id).toBe("tilt");
    expect(pickTrick(5, 2).id).toBe("hop");
  });

  it("finds practised units that grew into Sprout, Tree or Star, without duplicates", () => {
    const before = derived({
      "2/math/a": stat(2, 1), // Emerging (0)
      "2/math/b": stat(8, 8), // Proficient (2)
    });
    const after = derived({
      "2/math/a": stat(4, 3), // Developing / Sprout (1)
      "2/math/b": stat(8, 8), // unchanged Proficient (2)
      "2/math/c": stat(1, 0), // Not started (-1) -> Emerging (0), not a Sprout+ level-up
      "2/math/d": stat(16, 16, true), // Star (3) from unstarted
    });
    expect(levelledUpUnits(before, after, ["2/math/a", "2/math/a", "2/math/b", "2/math/c", "2/math/d"])).toEqual([
      { key: "2/math/a", level: 1 },
      { key: "2/math/d", level: 3 },
    ]);
  });

  it("writes deterministic, positive-only buddy postcards", () => {
    const line = buddyPostcard("Ollie", "Fractions", "🌳 Tree", "seed-1");
    expect(line).toContain("Ollie");
    expect(line).toContain("Fractions");
    expect(line).toContain("🌳 Tree");
    expect(buddyPostcard("Ollie", "Fractions", "🌳 Tree", "seed-1")).toBe(line);
  });
});
