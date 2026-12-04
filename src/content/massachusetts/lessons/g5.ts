import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Massachusetts Grade 5 units the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "language/ma-g5-revise-a-draft": lesson(
    [
      "Revising means making ideas clearer: swap vague words for precise ones and add details a reader can picture.",
      "Editing catches grammar, punctuation and spelling so the sentences match the meaning you want.",
      "Order related sentences so a reader can follow what happened first, next and last.",
    ],
    "Which revision best shows how hard it was raining?",
    [
      "Vague wording like 'It was raining' leaves the reader guessing.",
      "A clearer revision names an effect you could see or feel, such as rain bouncing off the steps.",
    ],
    "Rain bounced off the steps and soaked our shoes.",
  ),
};
