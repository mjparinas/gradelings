import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { research } from "../contract";
import { questionText } from "../locale";
import { withSeed } from "../random";
import type { Question } from "../types";
import { OTHER_STATE } from "./units/kit";

// Hawaiʻi's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is Hawaiʻi's alone.

/** Every Hawaiʻi unit with its course. */
const hawaii = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-hi"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

/** A good spread of a unit's questions: three seeds at every difficulty. */
const sampleOf = (generate: (o: { difficulty: 1 | 2 | 3 }) => Question[]) =>
  [1, 2, 3].flatMap((seed) =>
    ([1, 2, 3] as const).flatMap((difficulty) => withSeed(seed * 101 + difficulty, () => generate({ difficulty }))),
  );

/** Every line a unit shows: title, blurb, parent note and a spread of its questions. */
const linesOf = (u: (typeof hawaii)[number]["u"]) =>
  [u.title, u.blurb, u.parentNote ?? "", ...sampleOf((o) => u.generate(o)).map(questionText)].join("\n").split("\n");

describe("Hawaiʻi", () => {
  it("teaches Hawaiʻi studies in its own units", () => {
    const own = hawaii.filter(({ u }) => u.id.startsWith("hi-"));
    expect(own.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining([
        "hi-k-island-home",
        "hi-g1-island-community",
        "hi-g3-coming-to-hawaii",
        "hi-g4-voyaging",
        "hi-g4-ahupuaa",
        "hi-g7-overthrow",
        "hi-g7-pacific-peoples",
        "hi-g9-annexation",
        "hi-g9-modern-hawaii",
      ]),
    );
  });

  it("teaches Hawaiʻi studies in 4th and 7th grade and modern Hawaiʻi in 9th", () => {
    const social = (grade: string) => hawaii.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);
    expect(social("3")).toContain("hi-g3-coming-to-hawaii");
    expect(social("4").filter((id) => id.startsWith("hi-")).length).toBeGreaterThanOrEqual(6);
    expect(social("7").filter((id) => id.startsWith("hi-")).length).toBeGreaterThanOrEqual(6);
    expect(social("9")).toEqual(expect.arrayContaining(["hi-g9-annexation", "hi-g9-modern-hawaii", "hi-g9-us-government"]));
  });

  it("writes Hawaiian words with the ʻokina, never an apostrophe", () => {
    for (const { u, key } of hawaii.filter(({ u }) => u.id.startsWith("hi-"))) {
      const hit = linesOf(u).find((line) => /Hawai'i|Hawaii\b(?! State)/.test(line));
      expect(hit ?? "", `${key} spells Hawaiʻi without the ʻokina`).toBe("");
    }
  });

  it("cites every Grade 8 HCCS-M standard, with its own units for points on a line, x > c and sectors and arcs", () => {
    const math8 = hawaii.filter(({ c }) => c.grade === "8" && c.subject === "math");
    expect(math8.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining(["hi-g8-points-on-lines", "hi-g8-inequalities", "hi-g8-sectors-and-arcs"]),
    );
    const cited = new Set(math8.flatMap(({ u }) => u.standards["us-hi"]!.split(" · ")[0].split("; ")));
    const outcomes = research<Record<string, { idx: string; kind: string }[]>>("hawaii/outcomes.json")["8/math"];
    const missing = outcomes.filter((o) => o.kind === "standard" && !cited.has(o.idx)).map((o) => o.idx);
    expect(missing).toEqual([]);
  });

  it("works out sector areas and arc lengths as the angle's fraction of the circle", () => {
    const unit = hawaii.find(({ u }) => u.id === "hi-g8-sectors-and-arcs")!.u;
    const pi = (label: string) => (label === "π" ? 1 : Number(label.replace("π", "")));
    let checked = 0;
    for (const q of sampleOf((o) => unit.generate(o))) {
      if (q.kind !== "choice") continue;
      const m = /radius (\d+).*?a (\d+)° sector/.exec(q.prompt);
      if (!m) continue;
      const [r, angle] = [Number(m[1]), Number(m[2])];
      const whole = /arc/.test(q.prompt) ? 2 * r : r * r;
      expect(pi(q.choices.find((c) => c.id === q.answer)!.label), q.prompt).toBeCloseTo((angle / 360) * whole, 6);
      checked++;
    }
    expect(checked).toBeGreaterThan(5);
  });

  it("compares fiction with history in every 7th grade story set, without another state's places", () => {
    const unit = hawaii.find(({ u }) => u.id === "hi-g7-story-analysis")!.u;
    for (const seed of [1, 2, 3, 4, 5]) {
      for (const difficulty of [1, 2, 3] as const) {
        const set = withSeed(seed * 31 + difficulty, () => unit.generate({ difficulty }));
        expect(set).toHaveLength(8);
        const text = set.map(questionText);
        expect(text.filter((t) => /From a history text/.test(t)).length, `seed ${seed}, difficulty ${difficulty}`).toBeGreaterThanOrEqual(1);
        for (const t of text) {
          expect(t).not.toMatch(/1906|San Francisco/);
          expect(t.split("\n").find((line) => OTHER_STATE.test(line)) ?? "").toBe("");
        }
      }
    }
  });
});
