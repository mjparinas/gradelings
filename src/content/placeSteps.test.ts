import { describe, expect, it } from "vitest";
import { COURSES } from "./all";
import { stepHint } from "./placeSteps";
import { withSeed } from "./random";
import type { Unit } from "./types";

const digits = (s: string) => Number(s.replace(/[\s,]/g, ""));

/** How many digits differ between two numbers, lined up from the ones place. */
function changed(a: number, b: number): number {
  const len = Math.max(String(a).length, String(b).length);
  const [x, y] = [a, b].map((n) => String(n).padStart(len, "0"));
  return [...x].filter((c, i) => c !== y[i]).length;
}

describe("stepHint", () => {
  it("counts the place when the number regroups, as in the reported question", () => {
    const hint = stepHint(300623, 10000, false, (n) => (n === 300623 ? "300 623" : String(n)));
    expect(hint).toBe("The ten thousands digit is 0, so more than one digit changes. 300 623 has 30 ten thousands in all. What is 1 less than 30? The digits after the ten thousands stay the same.");
    expect(hint).not.toMatch(/290/);
  });

  it("says one digit changes when it does", () => {
    expect(stepHint(345678, 10000, true)).toBe("Only the ten thousands digit changes. It goes up by 1.");
    expect(stepHint(452, 10, false)).toBe("Only the tens digit changes. It goes down by 1.");
  });

  it("handles a run of nines or zeros", () => {
    expect(stepHint(995, 10, true)).toContain("995 has 99 tens in all. What is 1 more than 99? The ones digit stays the same.");
    expect(stepHint(3002, 10, false)).toContain("3002 has 300 tens in all.");
  });
});

describe("“10 000 less than 300 623” questions in every unit that asks them", () => {
  const units = new Map<string, Unit>();
  for (const c of COURSES) {
    if (c.subject !== "math" || !["2", "3", "4", "5"].includes(String(c.grade))) continue;
    for (const u of c.units) units.set(`${c.grade}/${u.id}`, u);
  }

  it("never claim that one digit changes when more do", () => {
    const seen = new Set<string>();
    let regrouped = 0;
    for (const [key, unit] of units) {
      for (let seed = 1; seed <= 25; seed++) {
        for (const difficulty of [1, 2, 3] as const) {
          for (const q of withSeed(seed, () => unit.generate({ difficulty }))) {
            const m = q.prompt.match(/^What (?:is|number is) (10+|1[\s,]?0[\d\s,]*) (more|less) than (\d[\d\s,]*)\?$/);
            if (!m) continue;
            const [step, n] = [digits(m[1]), digits(m[3])];
            const count = changed(n, m[2] === "more" ? n + step : n - step);
            seen.add(key);
            if (count > 1) {
              regrouped++;
              expect(q.hint, `${key}: ${q.prompt}`).not.toMatch(/only (one|the [a-z ]+) digit|digit changes by one|digit should change by 1/i);
            }
          }
        }
      }
    }
    // Grade 2 to 5 units in several provinces and states ask this; the sweep must really have reached them.
    for (const key of ["4/", "5/numbers-to-a-million"]) expect([...seen].some((k) => k.startsWith(key)), key).toBe(true);
    expect(seen.size).toBeGreaterThanOrEqual(6);
    expect(regrouped).toBeGreaterThan(50);
  });
});
