import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";

// Virginia's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is Virginia's alone.

/** Every Virginia unit with its course. */
const virginia = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-va"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

describe("Virginia", () => {
  it("teaches Virginia's own units", () => {
    const own = virginia.filter(({ u }) => u.id.startsWith("va-"));
    expect(own.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining([
        "va-k-virginia-symbols",
        "va-g1-virginia-history",
        "va-g2-first-peoples",
        "va-g3-mali",
        "va-g7-governing-virginia",
        "va-g4-virginia-resources",
        "va-g4-time-and-duration",
        "va-g5-prime-factors",
        "va-g6-watersheds",
        "va-g6-changing-america",
        "va-g8-resources",
        "va-g9-earth-unique",
      ]),
    );
  });

  it("teaches Virginia Studies in 4th grade, US history in 5th and 6th, civics in 7th, world geography in 8th and world history in 9th", () => {
    const social = (grade: string) => virginia.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);
    expect(social("4").filter((id) => id.startsWith("va-g4-")).length).toBeGreaterThanOrEqual(10);
    expect(social("5")).toEqual(expect.arrayContaining(["ca-g5-thirteen-colonies", "ca-g8-civil-war"]));
    expect(social("6")).toEqual(expect.arrayContaining(["ny-g8-world-war-ii", "ny-g8-civil-rights", "va-g6-changing-america"]));
    expect(social("7")).toEqual(expect.arrayContaining(["ca-g9-three-branches", "va-g7-governing-virginia", "va-g7-local-government"]));
    expect(social("8")).toEqual(expect.arrayContaining(["va-g8-united-states", "va-g8-world-regions", "va-g8-resources"]));
    expect(social("9")).toEqual(expect.arrayContaining(["first-farmers", "ca-g7-renaissance-cities"]));
  });

  it.each([
    ["3/math/va-g3-money-and-change", "3.NS.4"],
    ["4/math/wa-g4-customary", "4.MG.1"],
    ["4/math/va-g4-time-and-duration", "4.MG.2"],
    ["5/math/va-g5-prime-factors", "5.NS.2"],
    ["5/math/central-tendency-ab", "5.PS.2"],
    ["6/social/va-g6-changing-america", "USII.9"],
    ["8/social/va-g8-resources", "WG.2"],
    ["8/math/dependent-events", "8.PS.1"],
    ["8/math/va-g8-box-plots", "8.PS.2"],
    ["9/science/va-g9-earth-unique", "ES.3"],
    ["9/science/va-g9-minerals", "ES.4"],
    ["9/science/rock-cycle", "ES.5"],
    ["9/science/va-g9-freshwater", "ES.8"],
    ["9/science/va-g9-oceans", "ES.10"],
  ])("teaches %s with a lesson and the %s citation", (key, code) => {
    const unit = virginia.find((entry) => entry.key === key)?.u;
    expect(unit?.standards["us-va"]).toContain(`${code} ·`);
    expect(unit?.lesson).toBeDefined();
  });

  it.each(["6/social/va-g6-changing-america", "8/social/va-g8-resources"])("draws core and stretch practice from at least 24 prompts in %s", (key) => {
    const { u } = virginia.find((entry) => entry.key === key)!;
    const samplePrompts = (difficulty: 1 | 3) => new Set(Array.from({ length: 40 }, (_, seed) =>
      withSeed(seed, () => u.generate({ difficulty }).map((q) => q.prompt)),
    ).flat());
    const core = samplePrompts(1);
    const challenge = samplePrompts(3);
    expect(new Set([...core, ...challenge]).size).toBeGreaterThanOrEqual(24);
    expect([...challenge].some((prompt) => !core.has(prompt))).toBe(true);
  });
});
