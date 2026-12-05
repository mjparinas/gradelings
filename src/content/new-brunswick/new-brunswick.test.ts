import { describe, expect, it } from "vitest";
import { COURSES } from "../all";
import { coursesInFramework } from "../index";
import { withSeed } from "../random";
import type { GradeId, SubjectId } from "../types";

const ID = "ca-nb";
const courses = coursesInFramework(COURSES, ID);

function unit(grade: GradeId, subject: SubjectId, id: string) {
  const found = courses.find((course) => course.grade === grade && course.subject === subject)
    ?.units.find((candidate) => candidate.id === id);
  if (!found) throw new Error(`Missing New Brunswick unit ${grade}/${subject}/${id}`);
  return found;
}

describe("New Brunswick practice gaps", () => {
  it("places Grade 8 probability and Grade 9 circle properties under the matching standards", () => {
    expect(unit("8", "math", "probability-and-data").standards?.[ID])
      .toContain("Statistics and Probability: Chance and Uncertainty");
    expect(unit("9", "math", "circles-ab").standards?.[ID])
      .toContain("Shape and Space: Measurement");
  });

  it.each([
    ["9", "math", "nb-probability-in-everyday-life-9", "Statistics and Probability: Chance and Uncertainty"],
    ["4", "social", "nb-where-canadians-live-and-work-4", "Economics: Systems"],
    ["5", "science", "nb-planning-investigations-5", "Scientific Literacy: Investigation, Scientific Literacy: Communication"],
  ] as const)("offers a full %s/%s practice bank for %s", (grade, subject, id, citation) => {
    const practice = unit(grade, subject, id);
    expect(practice.standards?.[ID]).toContain(citation);
    const questions = ([1, 3] as const).flatMap((difficulty) =>
      Array.from({ length: 20 }, (_, seed) =>
        withSeed(seed + 1, () => practice.generate({ difficulty }))).flat());
    expect(new Set(questions.map((q) => q.prompt)).size).toBeGreaterThanOrEqual(24);
    if (subject !== "math") expect(questions.some((q) => q.visual?.type === "table")).toBe(true);
    if (subject === "social") expect(questions.some((q) => q.visual?.type === "map")).toBe(true);
  });
});
