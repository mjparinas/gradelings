import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";
import type { Question } from "../types";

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
        "va-g4-decimal-add-subtract",
        "va-g4-probability",
        "va-g5-variables",
        "va-g6-circles",
        "va-g7-scientific-notation",
        "va-g7-square-roots",
        "va-g7-quadrilaterals",
        "va-g8-translations-reflections",
        "va-g4-solid-figures",
        "va-g5-sample-space",
        "va-g6-multiply-integers",
        "va-g7-dilations",
        "va-g8-multistep-inequalities",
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
    ["4/math/va-g4-decimal-add-subtract", "4.CE.4"],
    ["4/math/va-g4-solid-figures", "4.MG.6"],
    ["4/math/va-g4-probability", "4.PS.2"],
    ["5/math/va-g5-sample-space", "5.PS.3"],
    ["5/math/va-g5-variables", "5.PFA.2"],
    ["6/math/tx-g6-integer-moves", "6.CE.2"],
    ["6/math/va-g6-multiply-integers", "6.CE.2"],
    ["6/math/va-g6-circles", "6.MG.1"],
    ["6/math/congruence-ab", "6.MG.4"],
    ["7/math/va-g7-scientific-notation", "7.NS.1"],
    ["7/math/va-g7-square-roots", "7.NS.3"],
    ["7/math/va-g7-quadrilaterals", "7.MG.3"],
    ["7/math/va-g7-dilations", "7.MG.4"],
    ["8/math/tx-g7-tips-and-discounts", "8.CE.1"],
    ["8/math/wa-g7-angles", "8.MG.1"],
    ["8/math/va-g8-translations-reflections", "8.MG.3"],
    ["8/math/ny-g7-composite-area", "8.MG.5"],
    ["8/math/va-g8-multistep-inequalities", "8.PFA.5"],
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

  describe("Virginia-written math answers", () => {
    const right = (q: Question) => (q.kind === "choice" ? q.choices.find((c) => c.id === q.answer)!.label : q.kind === "input" ? q.answer : "");
    const value = (s: string) => Number(s.replace(/−/g, "-").replace(/,/g, ""));
    const sci = (s: string) => {
      const [, a, e] = /^([\d.]+) × 10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/.exec(s)!;
      const exp = Number([...e].map((c) => "⁻⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).map((i) => (i === 0 ? "-" : String(i - 1))).join(""));
      return Number(`${a}e${exp}`);
    };
    const questions = (key: string) => {
      const { u } = virginia.find((entry) => entry.key === key)!;
      return Array.from({ length: 60 }, (_, seed) => withSeed(seed, () => u.generate({ difficulty: ((seed % 3) + 1) as 1 | 2 | 3 }))).flat();
    };
    const close = (a: number, b: number) => Math.abs(a - b) < 1e-9 * Math.max(1, Math.abs(b));

    it("adds and subtracts decimals correctly", () => {
      for (const q of questions("4/math/va-g4-decimal-add-subtract")) {
        const m = /^([\d.]+) ([+−]) ([\d.]+) = \?$/.exec(q.prompt);
        if (m) expect(close(value(right(q)), m[2] === "+" ? Number(m[1]) + Number(m[3]) : Number(m[1]) - Number(m[3])), q.prompt).toBe(true);
      }
    });

    it("converts scientific notation correctly", () => {
      for (const q of questions("7/math/va-g7-scientific-notation")) {
        const toStd = /^Which is (.+) in standard form\?$/.exec(q.prompt);
        if (toStd) expect(close(value(right(q)), sci(toStd[1])), q.prompt).toBe(true);
        const toSci = /^Which shows (.+) in scientific notation\?$/.exec(q.prompt);
        if (toSci) expect(close(sci(right(q)), value(toSci[1])), q.prompt).toBe(true);
        const greater = /^Which number is greater: (.+) or (.+)\?$/.exec(q.prompt);
        if (greater) expect(sci(right(q)), q.prompt).toBe(Math.max(sci(greater[1]), sci(greater[2])));
      }
    });

    it("translates and reflects points correctly", () => {
      const pt = (s: string) => /\((−?\d+), (−?\d+)\)/.exec(s)!.slice(1, 3).map(value);
      for (const q of questions("8/math/va-g8-translations-reflections")) {
        const reflect = /^Point [A-Z](\(.+?\)) is reflected over the ([xy])-axis/.exec(q.prompt);
        if (reflect) {
          const [x, y] = pt(reflect[1]);
          expect(pt(right(q)), q.prompt).toEqual(reflect[2] === "x" ? [x, -y] : [-x, y]);
        }
        const move = /^Point [A-Z](\(.+?\)) is translated (.+)\. Where/.exec(q.prompt);
        if (move) {
          const [x, y] = pt(move[1]);
          const step = (dir: string) => Number(new RegExp(`(\\d+) units? ${dir}`).exec(move[2])?.[1] ?? 0);
          expect(pt(right(q)), q.prompt).toEqual([x + step("right") - step("left"), y + step("up") - step("down")]);
        }
      }
    });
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
