import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Hawaiʻi's Grade 8 units that the shared lesson files don't cover. A copy of another
// state's unit carries the original's lesson (with Hawaiʻi examples where the original named its own state) under its
// own id, and a unit borrowed from another grade carries the lesson it has there. Lessons are written in Canadian
// spelling, like every lesson file; US families see them in US spelling.
export const LESSONS: GradeLessons = {
  "math/hi-g8-points-on-lines": lesson(
    [
      "On a graph of a situation, x and y each stand for something, such as hours and dollars.",
      "A point (x, y) says: after x of the first thing, there is y of the second.",
      "The point (0, b) is where the line starts: the amount before anything has happened.",
    ],
    "A seedling is 10 cm tall and grows 3 cm a week. What does the point (4, 22) mean?",
    ["x is weeks and y is height.", "3 × 4 + 10 = 22."],
    "after 4 weeks the seedling is 22 cm tall",
  ),
  "math/hi-g8-inequalities": lesson(
    [
      "“More than”, “over” and “taller than” use >. “Less than”, “under” and “below” use <.",
      "x > 5 has infinitely many solutions: 6, 5.1 and 100 all work, but 5 doesn’t.",
      "On a number line, draw an open circle at 5 (it is left out) and shade the side that works.",
    ],
    "Scores over 80 win a prize. Which inequality fits a winning score s?",
    ["“Over” means more than.", "80 itself doesn’t win."],
    "s > 80",
  ),
  "math/hi-g8-sectors-and-arcs": lesson(
    [
      "A sector is a slice of a circle cut from the centre. Its central angle is part of the full 360°.",
      "The sector’s area is that same fraction of the circle’s area.",
      "Its arc is that same fraction of the circumference.",
    ],
    "A circle has area 36π. What is the area of a 90° sector?",
    ["90° is 1/4 of 360°.", "1/4 × 36π = 9π."],
    "9π",
  ),
  "math/wa-g7-angles": lesson(
    ["Complementary angles add to 90°. Supplementary angles add to 180°.", "Vertical angles (opposite when lines cross) are equal.", "Write an equation and solve for the missing angle."],
    "Two angles are supplementary. One is 65°. What is the other?",
    ["180 − 65 = 115."],
    "115°",
  ),
  "science/hi-g8-earth-history": lesson(
    [
      "Rock layers and fossils order Earth’s 4.6-billion-year history; lower layers are older.",
      "Most of that history is the Precambrian. We live in the Cenozoic Era.",
      "Homologous structures show that living things share ancestors.",
    ],
    "In which era do we live today?",
    [
      "The eras go Paleozoic, Mesozoic, Cenozoic.",
      "The latest is the Cenozoic.",
    ],
    "the Cenozoic Era",
  ),
  "science/hi-g8-space": lesson(
    [
      "Mercury is closest to the Sun. Gravity keeps planets in orbit.",
      "Seasons happen because Earth’s axis is tilted.",
      "Tides are caused mostly by the Moon’s gravity. A solar eclipse is when the Moon passes between the Sun and Earth.",
    ],
    "Why does Earth have seasons?",
    [
      "It isn’t because Earth gets much closer to the Sun.",
      "Earth’s tilt changes how direct the sunlight is.",
    ],
    "Earth’s axis is tilted",
  ),
};
