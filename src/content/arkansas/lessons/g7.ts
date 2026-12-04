import { lesson, type GradeLessons } from "../../lessons";

/** Lessons for Arkansas's own Grade 7 units, keyed "subject/unit-id". */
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
  "language/ar-g7-american-literature-early": lesson(
    [
      "Theme is the insight a story or poem develops about life. Cite the detail that proves it.",
      "A central idea is what an informational text keeps building across paragraphs.",
      "Arkansas pairs American literature through about 1850 with nonfiction about that tradition (7.RC.10.RL; 7.RC.17.RI).",
    ],
    "A settler letter says neighbours’ lanterns answer each other. What theme does that support?",
    ["Lanterns show people watching out for one another.", "Hard places are easier when neighbours help."],
    "neighbourly ties make a rough new home bearable",
  ),
};
