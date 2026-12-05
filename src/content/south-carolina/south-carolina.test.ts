import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";
import type { Unit } from "../types";

// South Carolina's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is South Carolina's alone.

/** Every South Carolina unit with its course. */
const southCarolina = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-sc"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

function practiceQuestions(unit: Unit) {
  return ([1, 3] as const).flatMap((difficulty) =>
    Array.from({ length: 12 }, (_, seed) =>
      withSeed(seed + 1, () => unit.generate({ difficulty })),
    ).flat(),
  );
}

describe("South Carolina", () => {
  it("teaches South Carolina's history, land and government with units written for South Carolina", () => {
    // Life in South Carolina (1), US and South Carolina Studies (4 and 5), South Carolina and the United States (8) and
    // South Carolina's government (9); Grades 2 and 3 add American symbols and land, natural hazards and migration.
    for (const grade of ["1", "2", "3", "4", "5", "8", "9"]) {
      const own = southCarolina.filter(({ c, u }) => c.grade === grade && c.subject === "social" && u.id.startsWith("sc-"));
      expect(own.length, grade).toBeGreaterThanOrEqual(1);
    }
    const grade8 = southCarolina.filter(({ c, u }) => c.grade === "8" && c.subject === "social" && u.id.startsWith("sc-"));
    expect(grade8.length).toBeGreaterThanOrEqual(5);
  });
  it.each([
    ["9/language/sc-g9-claim-and-evidence", "ELA.E1.AOR.5.3", "passage"],
    ["9/social/sc-g9-epf-choices", "EPF.3.CC", "table"],
  ])("offers %s aligned to %s", (key, code, visualType) => {
    const unit = southCarolina.find((entry) => entry.key === key)?.u;
    expect(unit?.standards["us-sc"]?.split(" · ")[0].split("; ")).toContain(code);
    expect(unit?.lesson).toBeDefined();
    expect(unit && practiceQuestions(unit).some((question) =>
      question.kind === "choice" && question.visual?.type === visualType,
    )).toBe(true);
  });

  it("uses local food webs and population counts in Biology 1 practice", () => {
    const unit = southCarolina.find(({ key }) => key === "9/science/sc-g9-ecosystems")?.u;
    expect(unit?.standards["us-sc"]?.split(" · ")[0].split("; ")).toEqual(
      expect.arrayContaining(["B-LS2-2", "B-LS2-4"]),
    );
    const prompts = unit && practiceQuestions(unit).map((question) => question.prompt);
    expect(prompts).toContainEqual(expect.stringContaining("deer counts over six years"));
    expect(prompts).toContainEqual(expect.stringContaining("A carbon atom in a dead crab"));
  });

  it("includes the targeted chemistry and physics units in Grade 9", () => {
    const ids = southCarolina.filter(({ c }) => c.grade === "9" && c.subject === "science").map(({ u }) => u.id);
    expect(ids).toEqual(expect.arrayContaining(["ca-g9-reaction-energy", "ca-g9-gravity-charge", "ca-g9-waves"]));
  });
});
