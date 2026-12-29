import { describe, expect, it } from "vitest";
import { withSeed } from "../../random";
import type { ChoiceQuestion } from "../../types";
import { course } from "./core-french";

const unit = course.units.find((u) => u.id === "questions")!;

function asked(difficulty: 1 | 2 | 3): ChoiceQuestion[] {
  return Array.from({ length: 60 }, (_, i) => withSeed(i + 1, () => unit.generate({ difficulty })))
    .flat()
    .filter((q): q is ChoiceQuestion => q.kind === "choice");
}

describe("Grade 8 Core French, Asking questions", () => {
  // Reported as too easy: at the easiest level each question had two choices, a coin flip.
  it.each([
    [1, 3],
    [2, 3],
    [3, 4],
  ] as const)("level %i shows %i choices, all different", (difficulty, count) => {
    const questions = asked(difficulty);
    expect(questions.length).toBeGreaterThan(200);
    for (const q of questions) {
      expect(q.choices, q.prompt).toHaveLength(count);
      expect(new Set(q.choices.map((c) => c.label)).size, q.prompt).toBe(count);
    }
  });

  it("asks for the library against real French questions, including the bookstore false friend", () => {
    const q = asked(3).find((x) => /Where is the library/.test(x.prompt))!;
    expect(q.choices.find((c) => c.id === q.answer)!.label).toBe("Où est la bibliothèque?");
    expect(q.choices.map((c) => c.label)).toContain("Où est la librairie?");
    expect(q.choicesLang).toBe("fr");
  });
});
