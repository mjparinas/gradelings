import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";

// Mississippi's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is Mississippi's alone.

/** Every Mississippi unit with its course. */
const mississippi = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-ms"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

describe("Mississippi", () => {
  it("teaches Mississippi studies in its own units", () => {
    const own = mississippi.filter(({ u }) => u.id.startsWith("ms-"));
    expect(own.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining(["ms-k-symbols", "ms-g3-government", "ms-g4-regions", "ms-g4-beginnings", "ms-g4-civil-rights", "ms-g9-civil-rights", "ms-g9-modern"]),
    );
  });

  it("teaches local government in 3rd grade, Mississippi Studies in 4th and again in 9th", () => {
    const social = (grade: string) => mississippi.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);
    expect(social("3")).toContain("ms-g3-government");
    expect(social("4").filter((id) => id.startsWith("ms-")).length).toBeGreaterThanOrEqual(6);
    expect(social("9").filter((id) => id.startsWith("ms-")).length).toBeGreaterThanOrEqual(4);
  });

  it("offers picture-supported pollinator practice and a lesson in 1st grade", () => {
    const found = mississippi.find(({ key }) => key === "1/science/ms-g1-pollinators");
    expect(found).toBeDefined();
    const unit = found!.u;
    expect(unit.standards["us-ms"]).toMatch(/^L\.1\.3B; L\.1\.3B\.1 · /);
    expect(unit.lesson).toBeDefined();
    for (const difficulty of [1, 2, 3] as const) {
      const questions = withSeed(229, () => unit.generate({ difficulty }));
      expect(questions).toHaveLength(8);
      const emoji = new Set<string>();
      for (const q of questions) {
        expect(q.prompt.length).toBeLessThanOrEqual(80);
        expect(q.kind).toBe("choice");
        if (q.kind !== "choice") continue;
        expect(q.choices.length).toBeLessThanOrEqual(4);
        expect(q.visual?.type).toBe("emoji");
        if (q.visual?.type === "emoji") emoji.add(q.visual.emoji);
      }
      expect([...emoji].sort()).toEqual(["🌼", "🐝🌼", "🐝🦋"].sort());
    }
  });

  it("cites specific 9th grade objectives", () => {
    const cited = (key: string) => mississippi.find((m) => m.key === key)?.u.standards["us-ms"]?.split(" · ")[0].split("; ");
    expect(cited("9/science/ca-g9-dna-proteins")).toContain("BIO.3C.2");
    expect(cited("9/science/ca-g9-body-systems")).toContain("BIO.1A.3");
    expect(cited("9/science/wa-g9-motion")).toContain("PHS.5.4");
    expect(cited("9/science/ca-g9-energy-systems")).toContain("PHS.7.3");
    expect(cited("9/social/co-g6-world-regions")).toEqual(expect.arrayContaining(["ITG.2", "ITG.9"]));
  });
});
