import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { withSeed } from "../random";
import type { Question } from "../types";

// North Carolina's citations, own units, plan and US rules are checked by the framework and country contracts
// (src/content/contract.test.ts, with ./contract.ts). This file keeps what is North Carolina's alone.

/** Every North Carolina unit with its course. */
const northCarolina = COURSES.flatMap((c) =>
  c.units
    .filter((u) => u.standards["us-nc"])
    .map((u) => ({ c, u, key: `${c.grade}/${c.subject}/${u.id}` })),
);

describe("North Carolina", () => {
  it("teaches North Carolina history in Grades 4 and 8 with its own units", () => {
    for (const grade of ["4", "8"]) {
      const social = COURSES.find(
        (c) =>
          c.grade === grade &&
          c.subject === "social" &&
          c.units.some((u) => u.standards["us-nc"]),
      );
      const own = social?.units.filter((u) => u.id.startsWith("nc-")) ?? [];
      expect(own.length, `Grade ${grade}`).toBeGreaterThanOrEqual(5);
    }
  });

  it("covers coordinate geometry, kindergarten position and Grade 1 supply and demand", () => {
    const ids = (grade: string, subject: string) =>
      COURSES.filter((c) => c.grade === grade && c.subject === subject).flatMap((c) =>
        c.units.filter((u) => u.standards["us-nc"]).map((u) => u.id),
      );
    expect(ids("9", "math")).toEqual(expect.arrayContaining(["or-g9-coordinate-geometry", "nc-g9-segment-endpoints"]));
    expect(ids("k", "science")).toContain("nc-k-position");
    expect(ids("1", "social")).toContain("nc-g1-supply-demand");
    const econ = COURSES.flatMap((c) => c.units).find((u) => u.id === "nc-g9-economics");
    expect(econ?.standards["us-nc"]).toContain("EPF.E.1.4");
    const firstPeoples = COURSES.flatMap((c) => c.units).find((u) => u.id === "nc-g4-first-peoples");
    expect(firstPeoples?.parentNote).toMatch(/both federally recognized/);
  });

  it("finds the missing endpoint from the midpoint", () => {
    const unit = COURSES.flatMap((c) => c.units).find((u) => u.id === "nc-g9-segment-endpoints");
    expect(unit).toBeDefined();
    const coord = (raw: string): [number, number] => {
      const [x, y] = raw.split(",").map((p) => Number(p.trim().replaceAll("−", "-")));
      return [x, y];
    };
    const rightLabel = (q: Question) => (q.kind === "choice" ? q.choices.find((c) => c.id === q.answer)?.label : "");
    for (let seed = 1; seed <= 40; seed++) {
      for (const difficulty of [1, 2, 3] as const) {
        for (const q of withSeed(seed * 17 + difficulty, () => unit!.generate({ difficulty }))) {
          const fromA = /Endpoint A is \(([^)]+)\) and the midpoint is \(([^)]+)\)/.exec(q.prompt);
          const fromB = /Endpoint B is \(([^)]+)\) and the midpoint is \(([^)]+)\)/.exec(q.prompt);
          const which = /The midpoint is \(([^)]+)\) and one endpoint is \(([^)]+)\)/.exec(q.prompt);
          const hit = fromA ?? fromB ?? which;
          if (hit) {
            const known = coord(fromA || fromB ? hit[1] : hit[2]);
            const mid = coord(fromA || fromB ? hit[2] : hit[1]);
            const [x, y] = coord(rightLabel(q)!.slice(1, -1));
            expect(x, q.prompt).toBeCloseTo(2 * mid[0] - known[0]);
            expect(y, q.prompt).toBeCloseTo(2 * mid[1] - known[1]);
            continue;
          }
          const pairs = [...q.prompt.matchAll(/\(([^)]+)\) and \(([^)]+)\)/g)];
          expect(pairs, q.prompt).toHaveLength(2);
          const slope = (p: string, r: string) => {
            const [x1, y1] = coord(p);
            const [x2, y2] = coord(r);
            return (y2 - y1) / (x2 - x1);
          };
          const s1 = slope(pairs[0][1], pairs[0][2]);
          const s2 = slope(pairs[1][1], pairs[1][2]);
          const label = rightLabel(q) ?? "";
          if (Math.abs(s1 - s2) < 1e-9) expect(label, q.prompt).toMatch(/parallel/);
          else {
            expect(label, q.prompt).toMatch(/perpendicular/);
            expect(Math.abs(s1 * s2 + 1), q.prompt).toBeLessThan(1e-6);
          }
        }
      }
    }
  });

  it("keeps kindergarten and Grade 1 prompts short enough to hear", () => {
    for (const id of ["nc-k-position", "nc-g1-supply-demand"]) {
      const unit = COURSES.flatMap((c) => c.units).find((u) => u.id === id);
      expect(unit, id).toBeDefined();
      for (let seed = 1; seed <= 40; seed++) {
        for (const difficulty of [1, 2, 3] as const) {
          for (const q of withSeed(seed * 13 + difficulty, () => unit!.generate({ difficulty }))) {
            expect(q.prompt.length, q.prompt).toBeLessThanOrEqual(80);
            if (q.kind === "choice") expect(new Set(q.choices.map((c) => c.label)).size, q.prompt).toBe(q.choices.length);
          }
        }
      }
    }
  });

  it("gives its own units only US standards", () => {
    const own = northCarolina.filter(({ u }) => u.id.startsWith("nc-"));
    expect(own.length).toBeGreaterThan(30);
    for (const { u, key } of own)
      expect(
        Object.keys(u.standards).every((f) => f.startsWith("us-")),
        key,
      ).toBe(true);
  });
});
