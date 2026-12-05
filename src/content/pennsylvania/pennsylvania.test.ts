import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { questionText } from "../locale";
import { withSeed } from "../random";

// Pennsylvania's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is Pennsylvania's alone.

/** Every Pennsylvania unit with its course. */
const pennsylvania = COURSES.flatMap((c) => c.units.filter((u) => u.standards["us-pa"]).map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })));

describe("Pennsylvania", () => {
  it("teaches Pennsylvania studies in Grade 4 with units written for Pennsylvania", () => {
    const own = pennsylvania.filter(({ c, u }) => c.grade === "4" && c.subject === "social" && u.id.startsWith("pa-"));
    expect(own.length).toBeGreaterThanOrEqual(3);
  });

  it.each([
    ["4/social/pa-g4-pennsylvania-timeline", /Three Mile Island/, /steel mill/i],
    ["4/social/pa-g4-first-peoples", /Shawnee Tribe’s language program/, /Seneca Nation help/],
    ["9/social/pa-g9-economics", /external cost/, /flood warning siren/],
    ["9/social/pa-g9-personal-finance", /what the worker pays for training/, /Plan B, by \$50/],
    ["9/language/pa-g9-prove-it", /nighttime falls dropped/, /patrons had asked/],
    ["9/science/pa-g9-design-thinking", /at most 30 sticks/, /reinforce the seam/],
    ["9/math/pa-g9-study-design", /study time and scores are associated/, /randomly send reminders/],
  ] as const)("generates the added practice in %s", (key, first, second) => {
    const unit = pennsylvania.find((entry) => entry.key === key)?.u;
    expect(unit).toBeDefined();
    const text = Array.from({ length: 48 }, (_, seed) =>
      withSeed(seed * 7919, () => unit!.generate({ difficulty: 3 }).map(questionText).join("\n")),
    ).join("\n");
    expect(text).toMatch(first);
    expect(text).toMatch(second);
  });

});
