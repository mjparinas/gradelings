import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Arkansas's own Grade 7 math units.
export const LESSONS: GradeLessons = {
  "math/ar-g7-variables-tables": lesson(
    [
      "The independent variable is the input you choose.",
      "The dependent variable is the output that follows.",
      "An equation, a table and a graph can show the same relationship.",
    ],
    "In C = 3n, cost depends on notebooks. Which is independent?",
    ["You choose how many notebooks.", "n is independent; C depends on n."],
    "n (notebooks)",
  ),
};
