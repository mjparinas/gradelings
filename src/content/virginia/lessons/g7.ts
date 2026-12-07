import { lesson, type GradeLessons } from "../../lessons";

export const LESSONS: GradeLessons = {
  "math/va-g7-scientific-notation": lesson(
    ["A positive power of ten is 1 followed by that many zeros: 10⁴ = 10,000. A negative power is a decimal: 10⁻² = 0.01.", "Scientific notation writes a number as a factor from 1 up to (not including) 10, times a power of ten: 45,000 = 4.5 × 10⁴.", "To compare, look at the powers of ten first. If they match, compare the first factors."],
    "Which is greater: 3.2 × 10⁵ or 9.8 × 10⁴?",
    ["10⁵ is greater than 10⁴.", "3.2 × 10⁵ = 320,000 and 9.8 × 10⁴ = 98,000."],
    "3.2 × 10⁵",
  ),
  "math/va-g7-square-roots": lesson(
    ["A perfect square is a whole number times itself: 1, 4, 9, 16, 25, 36 …", "The square root undoes squaring: √36 = 6 because 6 × 6 = 36.", "A square with an area of 36 square units has sides of 6 units.", "For a number that isn't a perfect square, find the perfect squares on either side of it."],
    "√50 is between which two whole numbers?",
    ["7² = 49 and 8² = 64.", "50 is between 49 and 64."],
    "7 and 8",
  ),
  "math/va-g7-quadrilaterals": lesson(
    ["The four angles of any quadrilateral add up to 360°.", "A parallelogram has opposite sides parallel and equal, and opposite angles equal. Angles next to each other add up to 180°.", "A rectangle has four right angles, a rhombus has four equal sides, and a square is both."],
    "Three angles of a quadrilateral are 90°, 110° and 70°. What is the fourth?",
    ["90 + 110 + 70 = 270.", "360 − 270 = 90."],
    "90°",
  ),
  "math/va-g7-dilations": lesson(
    ["A dilation makes a figure bigger or smaller without changing its shape.", "Multiply every length by the scale factor. A factor greater than 1 enlarges; between 0 and 1 shrinks.", "Dilating about the origin multiplies both coordinates of each point by the scale factor."],
    "Point (2, 3) is dilated about the origin by a scale factor of 4. Where is its image?",
    ["Multiply each coordinate by 4.", "(2 × 4, 3 × 4) = (8, 12)."],
    "(8, 12)",
  ),
};
