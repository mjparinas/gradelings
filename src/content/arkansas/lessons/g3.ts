import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Arkansas's own Grade 3 math units.
export const LESSONS: GradeLessons = {
  "math/ar-g3-equal-shares": lesson(
    [
      "Equal shares are the same size.",
      "Squares, hexagons and equilateral triangles can be cut into equal parts.",
      "One equal part is a unit fraction like 1/2, 1/3 or 1/6.",
    ],
    "A regular hexagon is cut into 6 equal triangles. What is each part?",
    ["Six equal parts are sixths.", "Each part is 1/6."],
    "1/6",
  ),
  "math/ar-g3-fraction-lines": lesson(
    [
      "A number line shows fractions as equal jumps from 0.",
      "A unit fraction has 1 on top, like 1/4.",
      "Fractions greater than 1 sit past 1 on the line, like 5/4.",
    ],
    "On a line from 0 to 2 cut into fourths, where is 5/4?",
    ["5/4 = 1 + 1/4.", "It is one fourth past 1."],
    "one fourth past 1",
  ),
};
