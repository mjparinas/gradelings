import { lesson, type GradeLessons } from "../../lessons";

export const LESSONS: GradeLessons = {
  "social/va-g6-changing-america": lesson(
    ["Advances in science and technology change daily life: TV, computers, the Internet, phones and medical tools.", "Culture changes too: music, art, media and how people communicate.", "Banking, business and industry adapt with credit, franchises, global trade and new kinds of jobs."],
    "How did personal computers and the Internet mainly change work and school?",
    ["They made sharing information faster.", "Email, search and online tools spread."],
    "They made information and communication faster.",
  ),
  "math/va-g6-multiply-integers": lesson(
    ["Multiply or divide the numbers as if they were both positive.", "If the signs are the same, the answer is positive. If the signs are different, the answer is negative.", "In a story, a loss, a drop or going down is negative."],
    "The temperature drops 4 degrees each hour for 3 hours. What is the change?",
    ["A drop is negative: −4.", "3 × (−4) = −12."],
    "−12 degrees",
  ),
  "math/va-g6-circles": lesson(
    ["The radius goes from the middle of a circle to its edge. The diameter goes all the way across, so it is twice the radius.", "Circumference is the distance around: C = πd or C = 2πr. Use 3.14 for π.", "Area is the space inside: A = πr². Area is in square units."],
    "A circle has a radius of 5 inches. What are its circumference and area?",
    ["C = 2 × 3.14 × 5 = 31.4 inches.", "A = 3.14 × 5 × 5 = 78.5 square inches."],
    "31.4 inches around, 78.5 square inches inside",
  ),
  "math/congruence-ab": lesson(
    ["Congruent figures have exactly the same size and shape.", "Congruent segments have equal lengths, and congruent angles have equal measures.", "Two polygons are congruent when all their matching sides and matching angles are congruent. Sliding, flipping or turning keeps a figure congruent."],
    "Two triangles have sides 3, 4, 5 and 3, 4, 6. Are they congruent?",
    ["Match the sides: 3 with 3, 4 with 4.", "5 and 6 do not match."],
    "No",
  ),
};
