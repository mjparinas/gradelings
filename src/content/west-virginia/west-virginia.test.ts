import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { questionText } from "../locale";
import { withSeed } from "../random";

// West Virginia's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is West Virginia's alone.

/** Every West Virginia unit with its course. */
const westVirginia = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-wv"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

const social = (grade: string) => westVirginia.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);

describe("West Virginia", () => {
  it("teaches West Virginia in its own units", () => {
    const own = westVirginia.filter(({ u }) => u.id.startsWith("wv-"));
    expect(own.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining([
        "wv-k-our-state",
        "wv-g1-our-state",
        "wv-g2-west-virginia",
        "wv-g3-wv-regions",
        "wv-g3-governments",
        "wv-g3-world-maps",
        "wv-g3-explorers",
        "wv-g4-counties",
        "wv-g5-becoming-west-virginia",
        "wv-g8-civil-war-statehood",
      ]),
    );
  });

  it("follows the grade content of West Virginia's social studies standards", () => {
    // Grade 3, the state, nation and world: government, world maps, explorers and West Virginia's regions.
    expect(social("3")).toEqual(expect.arrayContaining(["wv-g3-governments", "wv-g3-world-maps", "wv-g3-explorers", "wv-g3-wv-regions"]));
    // Grade 4, the colonies to westward expansion; Grade 5, the Civil War to a world power, with statehood.
    expect(social("4")).toEqual(expect.arrayContaining(["wa-g5-thirteen-colonies", "ca-g5-revolution", "wv-g4-counties"]));
    expect(social("5")).toEqual(expect.arrayContaining(["wa-g8-civil-war", "or-g8-reconstruction", "wv-g5-becoming-west-virginia"]));
    // Grade 6, the world in the 20th and 21st centuries; Grade 7, world geography and the ancient world.
    expect(social("6")).toEqual(expect.arrayContaining(["ny-g8-world-war-i", "ny-g8-world-war-ii", "ny-g8-cold-war"]));
    expect(social("7")).toEqual(expect.arrayContaining(["wv-g7-world-regions", "wa-g6-mesopotamia-egypt", "wa-g6-greece-rome"]));
    // Grade 8 is West Virginia Studies: mostly West Virginia's own units.
    expect(social("8").filter((id) => id.startsWith("wv-")).length).toBeGreaterThanOrEqual(7);
    // Grade 9 is World Studies.
    expect(social("9")).toEqual(expect.arrayContaining(["ca-g6-roman-empire", "al-g9-world-war-ii"]));
  });

  it("practises the state's middle school science in the grades West Virginia teaches it", () => {
    const science = (grade: string) => westVirginia.filter(({ c }) => c.grade === grade && c.subject === "science").map(({ u }) => u.id);
    expect(science("6")).toEqual(expect.arrayContaining(["ecosystems-7", "wv-g6-weather", "wv-g6-space"]));
    expect(science("7")).toEqual(expect.arrayContaining(["wa-g6-cells", "wa-g8-energy", "wv-g7-earth-surface"]));
    expect(science("8")).toEqual(expect.arrayContaining(["wa-g8-heredity", "wa-g7-reactions", "wv-g8-growth"]));
  });

  it("asks third graders to read a supplied route key in World Explorers", () => {
    const unit = westVirginia.find(({ u }) => u.id === "wv-g3-explorers")!.u;
    const questions = Array.from({ length: 40 }, (_, i) => withSeed(i + 1, () => unit.generate({ difficulty: 2 }))).flat();
    const routeQuestions = questions.filter((q) => q.kind === "choice" && q.prompt.startsWith("Map key:"));
    expect(new Set(routeQuestions.map((q) => q.prompt)).size).toBeGreaterThanOrEqual(2);
    expect(questions.map(questionText).join("\n")).not.toMatch(/\b(?:Roanoke Island|Florida|Jamestown)\b/);
  });

  it("teaches the four physical regions the State Museum names, in Grades 3 and 8", () => {
    const regions = ["Ohio River Valley", "Allegheny Plateau", "Allegheny Highlands", "Potomac Section"];
    for (const id of ["wv-g3-wv-regions", "wv-g8-wv-geography"]) {
      const unit = westVirginia.find(({ u }) => u.id === id)!.u;
      const text = Array.from({ length: 40 }, (_, i) => withSeed(i + 1, () => unit.generate({ difficulty: ((i % 3) + 1) as 1 | 2 | 3 })))
        .flat()
        .map(questionText)
        .join("\n");
      for (const r of regions) expect(text, `${id} names the ${r}`).toContain(r);
      expect(text, `${id} uses the old physical provinces`).not.toMatch(/Appalachian Plateau|Ridge and Valley|Valley and Ridge/);
    }
  });
});
