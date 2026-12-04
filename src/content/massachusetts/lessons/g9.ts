import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Massachusetts Grade 9 units the shared lesson files don't cover, including units taught in a
// different grade from the original.
export const LESSONS: GradeLessons = {
  "social/ca-g7-exploration-and-empire": lesson(
    [
      "Tools like the compass, astrolabe and better maps made long voyages possible. Mercator's map kept compass directions straight.",
      "Columbus reached the Caribbean in 1492; da Gama reached India by sailing around Africa in 1498.",
      "The Columbian Exchange moved plants, animals and diseases between hemispheres. Colonies grew under mercantilism, and many peoples resisted.",
    ],
    "How did the Mercator projection help sailors?",
    [
      "Sailors steered by compass.",
      "On a Mercator map a straight line keeps the same compass direction.",
    ],
    "It kept compass directions straight",
  ),
};
