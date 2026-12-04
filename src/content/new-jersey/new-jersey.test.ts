import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { questionText } from "../locale";
import { withSeed } from "../random";
import type { Question } from "../types";

// New Jersey's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is New Jersey's alone.

/** Every New Jersey unit with its course. */
const newJersey = COURSES.flatMap((c) =>
  c.units.filter((u) => u.standards["us-nj"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

/** A good spread of a unit's questions: three seeds at every difficulty. */
const sampleOf = (generate: (o: { difficulty: 1 | 2 | 3 }) => Question[]) =>
  [1, 2, 3].flatMap((seed) =>
    ([1, 2, 3] as const).flatMap((difficulty) => withSeed(seed * 101 + difficulty, () => generate({ difficulty }))),
  );

/** Every line a unit shows: title, blurb, parent note and a spread of its questions. */
const linesOf = (u: (typeof newJersey)[number]["u"]) =>
  [u.title, u.blurb, u.parentNote ?? "", ...sampleOf((o) => u.generate(o)).map(questionText)].join("\n").split("\n");

describe("New Jersey", () => {
  it("teaches New Jersey studies in its own units", () => {
    const own = newJersey.filter(({ u }) => u.id.startsWith("nj-"));
    expect(own.map(({ u }) => u.id)).toEqual(
      expect.arrayContaining([
        "nj-g1-new-jersey-symbols",
        "nj-g3-local-government",
        "nj-g4-lenape",
        "nj-g4-revolution",
        "nj-g4-governing-new-jersey",
        "nj-g8-new-jersey-plan",
        "nj-g9-governing-new-jersey",
        "nj-g9-industry-and-labor",
        "nj-g9-evidence-and-listening",
      ]),
    );
  });

  it("teaches New Jersey history in 4th grade, ancient and medieval worlds in 6th and 7th, and civics in 9th", () => {
    const social = (grade: string) => newJersey.filter(({ c }) => c.grade === grade && c.subject === "social").map(({ u }) => u.id);
    expect(social("4").filter((id) => id.startsWith("nj-")).length).toBeGreaterThanOrEqual(6);
    expect(social("6")).toEqual(expect.arrayContaining(["wa-g6-mesopotamia-egypt", "wa-g6-greece-rome"]));
    expect(social("7")).toEqual(expect.arrayContaining(["medieval-europe", "islamic-world", "nj-g7-japan"]));
    expect(social("8")).toEqual(expect.arrayContaining(["nj-g8-new-jersey-and-nation", "nj-g8-new-jersey-plan"]));
    expect(social("9")).toEqual(
      expect.arrayContaining(["nj-g9-governing-new-jersey", "nj-g9-industry-and-labor", "nj-g9-us-government", "nj-g9-personal-finance"]),
    );
  });

  it("practises money with coins in Kindergarten and 1st grade, as the 2023 math standards add", () => {
    const math = (grade: string) => newJersey.filter(({ c }) => c.grade === grade && c.subject === "math").map(({ u }) => u.id);
    expect(math("k")).toContain("ny-k-coins");
    expect(math("1")).toContain("ny-g1-coins");
  });

  it("keeps Grade 4 Lenape content present-tense and light pending partner review", () => {
    const unit = newJersey.find(({ u }) => u.id === "nj-g4-lenape");
    expect(unit, "Lenape unit").toBeTruthy();
    const text = linesOf(unit!.u).join("\n");
    expect(text).toMatch(/Lenape communities in New Jersey today|Ramapough Lenape and the Nanticoke Lenni-Lenape/);
    expect(text).not.toMatch(/\bwere the last Lenape\b|\bno longer live\b/i);
  });

  it("deepens Amistad-aligned Black New Jersey history in Grades 8 and 9 civics", () => {
    const g8 = newJersey.find(({ u }) => u.id === "nj-g8-new-jersey-and-nation");
    const g9 = newJersey.find(({ u }) => u.id === "nj-g9-governing-new-jersey");
    expect(linesOf(g8!.u).join("\n")).toMatch(/John S\. Rock|James Still|Paul Robeson|Great Migration/);
    expect(linesOf(g9!.u).join("\n")).toMatch(/Hedgepeth|Law Against Discrimination|Great Migration|stereotype/i);
  });

  it("adds a Grade 9 industrialization pilot that names the Paterson Silk Strike", () => {
    const unit = newJersey.find(({ u }) => u.id === "nj-g9-industry-and-labor");
    expect(unit, "industry unit").toBeTruthy();
    const head = (unit?.u.standards["us-nj"] ?? "").split(" · ")[0];
    expect(head).toContain("6.1.12.HistoryCC.6.a");
    expect(linesOf(unit!.u).join("\n")).toMatch(/Paterson Silk Strike|Silk City|eight-hour day/);
    expect(unit?.u.lesson?.steps.join(" ") ?? "").toMatch(/Paterson|Silk Strike|industrial/i);
  });

  it("adds Grade 9 evidence-and-listening practice for writing and speaking citations kids can practise", () => {
    const unit = newJersey.find(({ u }) => u.id === "nj-g9-evidence-and-listening");
    expect(unit, "own Grade 9 language unit").toBeTruthy();
    const head = (unit?.u.standards["us-nj"] ?? "").split(" · ")[0];
    expect(head).toContain("RI.CR.9–10.1");
    expect(head).toContain("W.WP.9–10.4");
    expect(head).toContain("SL.ES.9–10.3");
    const text = linesOf(unit!.u).join("\n");
    expect(text).toMatch(/evidence|revis/i);
    expect(text).toMatch(/speaker|classmate says|podcast/i);
    expect(unit?.u.lesson?.steps.join(" ") ?? "").toMatch(/evidence|listen/i);
  });
});
