import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Indiana's own Grade 9 units that the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "math/in-g9-quadratic-zeros": lesson(
    [
      "If y = (x − p)(x − q), the graph meets the x-axis at x = p and x = q.",
      "Those numbers are the zeros of the function and the solutions of (x − p)(x − q) = 0, and each one gives a factor.",
      "Every quadratic has two complex solutions. A parabola that never meets the x-axis has no real ones.",
    ],
    "What are the x-intercepts of y = (x − 2)(x + 5)?",
    ["Set each factor equal to 0: x − 2 = 0 or x + 5 = 0.", "So x = 2 or x = −5."],
    "2 and −5",
  ),
  "social/in-g9-elections": lesson(
    [
      "Each state's electoral votes equal its US representatives plus its two senators. There are 538 in all, and 270 wins.",
      "In Indiana and most states, the winner of the state's popular vote takes all its electoral votes.",
      "Indiana voters register, show a photo ID at the polls, choose party candidates in the May primary and vote in November.",
      "The framers chose electors as a compromise between a vote of Congress and a direct popular vote. People still debate it.",
    ],
    "Indiana has 9 US representatives. How many electoral votes does it have?",
    ["Add its two senators to its representatives.", "9 + 2 = 11."],
    "11",
  ),
  "social/in-g9-markets-indicators": lesson(
    [
      "Demand shifts with tastes, income and the prices of substitutes and complements. Supply shifts with costs, technology, weather and the number of sellers.",
      "More demand or less supply pushes the price up. Less demand or more supply pushes it down.",
      "GDP is the value of all final goods and services a country makes in a year. Real GDP is adjusted for inflation.",
      "The unemployment rate counts people looking for work without a job. Inflation is a general rise in prices.",
    ],
    "A drought cuts Indiana's corn harvest while demand stays the same. What happens to the price of corn?",
    ["The drought lowers the supply of corn.", "Less supply with the same demand pushes the price up."],
    "It rises.",
  ),
};
