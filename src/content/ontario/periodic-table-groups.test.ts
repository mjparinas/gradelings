import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { coursesInFramework } from "../index";
import { withSeed } from "../random";
import { units } from "./g9-science";

// Modern IUPAC group numbers for lithium through argon.
const GROUPS: Record<string, number> = {
  Lithium: 1,
  Beryllium: 2,
  Boron: 13,
  Carbon: 14,
  Nitrogen: 15,
  Oxygen: 16,
  Fluorine: 17,
  Neon: 18,
  Sodium: 1,
  Magnesium: 2,
  Aluminum: 13,
  Aluminium: 13,
  Silicon: 14,
  Phosphorus: 15,
  Sulphur: 16,
  Sulfur: 16,
  Chlorine: 17,
  Argon: 18,
};

describe("periodic table group questions", () => {
  const saskatchewan = coursesInFramework(COURSES, "ca-sk" as never)
    .find((c) => String(c.grade) === "9" && c.subject === "science")
    ?.units.find((u) => u.id === "periodic-table-9");

  it.each([
    ["shared", units.find((u) => u.id === "periodic-table-9")],
    ["Saskatchewan", saskatchewan],
  ])("%s unit names the numbering system and gives the modern group", (_name, unit) => {
    expect(unit).toBeDefined();
    const seen = new Set<string>();
    for (let seed = 1; seed <= 100; seed++) {
      for (const difficulty of [1, 2, 3] as const) {
        const questions = withSeed(seed, () => unit!.generate({ difficulty }));
        for (const q of questions) {
          if (q.kind !== "input" || !/Which group/.test(q.prompt)) continue;
          const element = q.prompt.split(" ")[0];
          expect(GROUPS, q.prompt).toHaveProperty(element);
          seen.add(element);
          expect(q.prompt).toContain("groups (columns) are numbered 1 to 18");
          expect(q.answer, q.prompt).toBe(String(GROUPS[element]));
          const outer = Number(q.prompt.match(/electrons arranged ([\d, ]+)\./)?.[1].split(", ").at(-1));
          expect(q.hint).toContain(`Group ${GROUPS[element]}.`);
          expect(q.hint).not.toContain("1 valence electrons");
          if (outer >= 3) {
            expect(q.hint).toContain(`${outer} + 10 = ${GROUPS[element]}`);
            expect(q.hint).toContain(`older periodic tables label this group ${outer}A`);
          }
        }
      }
    }
    expect(seen.size).toBe(16);
    expect(seen.has("Phosphorus")).toBe(true);
  });
});
