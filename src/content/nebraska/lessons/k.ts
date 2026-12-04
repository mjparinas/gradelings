import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Nebraska's Kindergarten units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with Nebraska examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "math/neb-k-coins-and-clocks": lesson(
    [
      "A penny is 1¢. A nickel is 5¢. A dime is 10¢.",
      "On a digital clock, the number before the colon is the hour.",
      "The short hand shows the hour. Pointing at 4 means 4:00.",
    ],
    "The short hand points to 4. What time is it?",
    [
      "The short hand shows the hour.",
      "When it points to 4, it is 4 o'clock.",
    ],
    "4:00",
    { type: "clock", hour: 4, minute: 0, hourOnly: true },
  ),
  "social/neb-k-flag-and-state": lesson(
    [
      "Nebraska is our state. The United States is our country.",
      "The flag has 50 stars, one for each state, and 13 stripes.",
      "Nebraska's state bird is the western meadowlark.",
    ],
    "How many stars are on the American flag?",
    [
      "There is one star for each state.",
      "There are 50 states.",
    ],
    "50",
  ),
};
