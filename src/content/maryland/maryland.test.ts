import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";

// Maryland's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is Maryland's alone.

/** Every Maryland unit with its course. */
const maryland = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-md"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

describe("Maryland", () => {
  it("teaches Maryland studies in its own units", () => {
    const own = maryland.filter(({ u }) => u.id.startsWith("md-"));
    expect(own.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining([
        "md-g1-maryland-symbols",
        "md-g3-maryland-economy",
        "md-g3-early-maryland",
        "md-g4-maryland-colony",
        "md-g4-slavery-in-maryland",
        "md-g5-maryland-civil-war",
        "md-g5-civil-rights",
        "md-g8-maryland-and-nation",
        "md-g9-governing-maryland",
      ]),
    );
  });

  it("teaches Maryland in 3rd and 4th grade and American Government in 9th grade", () => {
    const social = (grade: string) => maryland.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);
    expect(social("3").filter((id) => id.startsWith("md-")).length).toBeGreaterThanOrEqual(4);
    expect(social("4").filter((id) => id.startsWith("md-")).length).toBeGreaterThanOrEqual(5);
    expect(social("9")).toEqual(expect.arrayContaining(["md-g9-governing-maryland", "md-g9-courts-and-rights", "md-g9-us-government"]));
  });

  it("places modern world themes in Grade 7 and expansion in Grade 8", () => {
    const social = (grade: string) => maryland.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);
    expect(social("7")).toEqual(
      expect.arrayContaining(["md-g7-industrialization", "md-g7-globalization", "md-g7-apartheid", "md-g7-middle-east"]),
    );
    expect(social("8")).toEqual(
      expect.arrayContaining(["md-g8-louisiana-purchase", "md-g8-jacksonian-democracy", "md-g8-westward-expansion"]),
    );
    const cite = (id: string) => maryland.find(({ u }) => u.id === id)!.u.standards["us-md"];
    expect(cite("md-g7-industrialization")).toContain("6/7.2.2");
    expect(cite("md-g7-globalization")).toContain("6/7.6.4");
    expect(cite("md-g7-apartheid")).toContain("6/7.7.3");
    expect(cite("md-g7-middle-east")).toContain("6/7.7.4");
    expect(cite("md-g8-louisiana-purchase")).toContain("NN.2");
    expect(cite("md-g8-jacksonian-democracy")).toContain("GE.3");
    expect(cite("md-g8-westward-expansion")).toContain("GE.5");
  });

  it("teaches Algebra I and Geometry in Grade 9 math", () => {
    const math9 = maryland.filter(({ c }) => c.grade === "9" && c.subject === "math").map(({ u }) => u.id);
    expect(math9).toEqual(
      expect.arrayContaining([
        "multi-step-equations",
        "wa-g9-quadratics",
        "geometry-9",
        "or-g9-coordinate-geometry",
        "or-g9-trig",
        "circles-ab",
        "similarity-and-scale",
      ]),
    );
    const cite = (id: string) => maryland.find(({ u }) => u.id === id)!.u.standards["us-md"];
    expect(cite("geometry-9")).toMatch(/G\.SRT\.C\.8|G\.MG\.A\.1/);
    expect(cite("or-g9-trig")).toMatch(/G\.SRT\.C/);
    expect(cite("multi-step-equations")).toMatch(/A\.REI/);
  });

  it("does not say Maryland recognized the Accohannock and the Pocomoke together in 2017", () => {
    const unit = maryland.find(({ u }) => u.id === "md-g3-early-maryland")!.u;
    const hints = new Set<string>();
    for (let s = 0; s < 40; s++) {
      for (const q of withSeed(s, () => unit.generate({ difficulty: 1 }))) hints.add(q.hint);
    }
    const text = [...hints].join("\n");
    expect(text).toContain("recognized the Accohannock in 2017");
    expect(text).not.toMatch(/recognized both in 2017/i);
  });
});
