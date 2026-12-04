import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";
import { WASHINGTON_DC } from "./framework";

// Washington, DC's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is the District's alone.

/** Every Washington, DC unit with its course. */
const dc = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-dc"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

const social = (grade: string) => dc.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);

describe("Washington, DC", () => {
  it("is a district, not a state", () => {
    expect(WASHINGTON_DC.regionKind).toBe("district");
    expect(WASHINGTON_DC.country).toBe("US");
  });

  it("teaches the District's own history and government in its own units", () => {
    const own = dc.filter(({ u }) => u.id.startsWith("dc-")).map(({ u }) => u.id);
    expect(own).toEqual(
      expect.arrayContaining([
        "dc-k-my-city",
        "dc-g1-leaders-and-symbols",
        "dc-g3-our-district",
        "dc-g3-first-peoples",
        "dc-g3-building-the-capital",
        "dc-g3-freedom-and-civil-war",
        "dc-g3-governing-dc",
        "dc-g7-capital-of-a-new-nation",
        "dc-g8-governing-the-district",
        "dc-g8-news-and-action",
        "dc-g9-potomac-nations",
        "dc-g9-capital-and-slavery",
        "dc-g9-modern-washington",
        "dc-g9-home-rule-today",
      ]),
    );
  });

  it("follows the course themes of the DC Social Studies Standards", () => {
    // World climates, the first civilizations and kingdoms to 1600 in Grade 2.
    expect(social("2")).toEqual(expect.arrayContaining(["dc-g2-first-civilizations", "dc-g2-world-kingdoms"]));
    // Washington, DC past and present in Grade 3: mostly the District's own units.
    expect(social("3").filter((id) => id.startsWith("dc-")).length).toBeGreaterThanOrEqual(6);
    // North America's first peoples and a new nation in Grade 4, then expansion to civil rights in Grade 5.
    expect(social("4")).toEqual(expect.arrayContaining(["dc-g4-first-americans", "ca-g5-revolution", "ca-g5-constitution", "dc-g4-three-branches"]));
    expect(social("5")).toEqual(expect.arrayContaining(["ca-g8-civil-war", "dc-g5-great-migration", "dc-g5-voices-for-justice", "ny-g8-civil-rights"]));
    // World geography in Grade 6, US history to 1877 in Grade 7, civics in action in Grade 8.
    expect(social("6")).toEqual(expect.arrayContaining(["dc-g6-maps-and-borders", "ga-g7-africa", "ga-g6-europe"]));
    expect(social("7")).toEqual(expect.arrayContaining(["ca-g8-revolutionary-ideas", "wa-g8-reconstruction", "dc-g7-capital-of-a-new-nation"]));
    expect(social("8")).toEqual(expect.arrayContaining(["dc-g8-governing-the-district", "dc-g8-capital-of-protest", "ca-g9-supreme-court"]));
    // The high school courses in Grade 9: World History and Geography I and II, US History II, Government and Civics,
    // and DC History and Government.
    expect(social("9")).toEqual(expect.arrayContaining(["dc-g9-early-humans", "where-civilizations-grew", "ny-g9-ottoman-ming"]));
    expect(social("9")).toEqual(expect.arrayContaining(["ny-g9-atlantic-world", "al-g9-industrial-revolution", "al-g9-imperialism", "az-g7-world-war-ii", "az-g7-world-since-1945"]));
    expect(social("9")).toEqual(expect.arrayContaining(["or-g8-reconstruction", "ca-g8-industrial-america", "ny-g8-great-depression", "ny-g8-civil-rights"]));
    expect(social("9")).toEqual(expect.arrayContaining(["ca-g9-foundations", "ca-g9-three-branches", "dc-g9-elections", "ca-g9-media", "ca-g9-civic-action"]));
    expect(social("9")).toEqual(expect.arrayContaining(["dc-g9-potomac-nations", "dc-g9-home-rule-today"]));
  });

  it.each([
    ["az-g7-world-war-ii", ["WH2.66", "US2.43", "US2.45"]],
    ["dc-g9-potomac-nations", ["DC.1", "DC.2"]],
    ["dc-g9-modern-washington", ["DC.23", "DC.27"]],
    ["dc-g9-home-rule-today", ["DC.46", "DC.50", "DC.51"]],
  ])("places %s in Grade 9 with the right standards", (id, expectedCodes) => {
    const unit = dc.find(({ key }) => key === `9/social/${id}`)?.u;
    const codes = unit?.standards["us-dc"]?.split(" · ")[0].split("; ");
    expect(codes).toEqual(expect.arrayContaining(expectedCodes));
  });

  it.each([
    {
      key: "3/social/dc-g3-our-district",
      codes: ["3.3"],
      core: "a street covers the creek's old route",
      stretch: "former farmland became part of a park",
    },
    {
      key: "3/social/dc-g3-first-peoples",
      codes: ["3.13", "3.14", "3.15"],
      core: "the Tribe's voters",
      stretch: "Piscataway leaders made decisions for their people",
    },
    {
      key: "8/social/dc-g8-news-and-action",
      codes: ["8.28", "8.62"],
      core: "a new bike lane opened",
      stretch: "add two benches there by June and check whether both are installed",
    },
  ])("generates scored core and stretch practice for $key", ({ key, codes, core, stretch }) => {
    const row = dc.find((entry) => entry.key === key);
    expect(row).toBeDefined();
    const unit = row!.u;
    expect(unit.lesson).toBeDefined();
    expect(unit.standards["us-dc"]?.split(" · ")[0].split("; ")).toEqual(expect.arrayContaining(codes));

    const answers = (difficulty: 1 | 3) =>
      Array.from({ length: 20 }, (_, seed) => withSeed(seed, () => unit.generate({ difficulty }))).flat().map((q) => {
        if (q.kind !== "choice") throw new Error(`${key}: expected multiple choice for ${q.prompt}`);
        return q.choices.find((choice) => choice.id === q.answer)?.label;
      });
    const coreAnswers = answers(1);
    expect(coreAnswers).toContain(core);
    expect(coreAnswers).not.toContain(stretch);
    expect(answers(3)).toContain(stretch);
  });

  it("cites social studies standards from the unit's own grade", () => {
    // DC numbers its standards within each grade ("3.20") and each high school course ("WH1.1", "US2.14", "GC.6",
    // "DC.2"); Grade 9 cites the high school courses.
    const prefix: Record<string, string[]> = { k: ["K"], "9": ["WH1", "WH2", "US2", "GC", "DC"] };
    for (const { c, u, key } of dc.filter(({ c }) => c.subject === "social" && c.grade !== "pk")) {
      const codes = (u.standards["us-dc"] ?? "").split(" · ")[0].split("; ");
      for (const code of codes) expect(prefix[c.grade] ?? [c.grade], `${key} cites ${code}`).toContain(code.split(".")[0]);
    }
  });
});
