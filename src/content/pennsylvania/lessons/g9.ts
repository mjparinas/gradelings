import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Pennsylvania Grade 9 units the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "math/pa-g9-study-design": lesson(
    [
      "A survey asks a sample. A random sample from the whole list gives everyone a chance to be picked.",
      "An observational study records what already happens. A randomized experiment assigns a treatment and compares groups.",
      "Association is not the same as cause. Keep other conditions the same, and only claim what the sample and design support.",
    ],
    "Researchers randomly give some plants fertilizer and others none. What kind of study is this?",
    [
      "The researchers assign the treatment.",
      "That makes it a randomized experiment.",
    ],
    "randomized experiment",
  ),
};
