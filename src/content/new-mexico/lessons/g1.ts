import { lesson, type GradeLessons } from "../../lessons";

// Lessons for New Mexico's Grade 1 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with New Mexico examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "science/nm-g1-science-together": lesson(
    [
      "People with all kinds of jobs and backgrounds can help with science.",
      "Listen for what each person does and how it helps the team.",
      "Try telling someone about two people who worked together.",
    ],
    "Engineers keep a telescope working. How does that help astronomers?",
    ["Astronomers study space.", "A working telescope gives them readings to study."],
    "Astronomers can use the readings to learn about space.",
  ),
  "social/nm-g1-then-and-now": lesson(
    [
      "The past already happened. The present is now. The future comes next.",
      "Long ago, many families lived in adobe homes and went places by wagon.",
      "New Mexico has many cultures, with their own languages, foods and traditions.",
    ],
    "Long ago, what did many New Mexico families build their homes from?",
    [
      "They used bricks of mud and straw.",
      "Those bricks are called adobe.",
    ],
    "adobe",
  ),
};
