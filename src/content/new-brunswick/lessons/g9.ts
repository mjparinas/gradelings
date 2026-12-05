import { lesson, type GradeLessons } from "../../lessons";

// Lessons for New Brunswick Grade 9 units that the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "math/nb-probability-in-everyday-life-9": lesson(
    [
      "Theoretical probability comes from a fair model: favourable ÷ all equally likely outcomes.",
      "Experimental probability comes from trials: successes ÷ total tries.",
      "Subjective probability is an informed judgement when you have no complete model or count.",
    ],
    "A fair die has faces 1 to 6. What is the theoretical chance of rolling a 5?",
    ["One of the six faces shows 5.", "1 ÷ 6 = 1/6."],
    "1/6",
  ),
};
