import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Arkansas's own Grade 2 math units.
export const LESSONS: GradeLessons = {
  "math/ar-g2-time-relationships": lesson(
    [
      "A minute has 60 seconds. An hour has 60 minutes.",
      "A day has 24 hours. A week has 7 days.",
      "A year has 12 months.",
    ],
    "How many minutes are in 1 hour?",
    ["Count the minutes on a clock face.", "There are 60."],
    "60",
  ),
  "math/ar-g2-elapsed-time": lesson(
    [
      "Elapsed time is how long something lasts.",
      "Count forward from the start time to the end time.",
      "Use whole hours or half hours (30 minutes).",
    ],
    "Practice starts at 3:00 and ends at 4:00. How long is it?",
    ["From 3 to 4 is one hour."],
    "1 hour",
  ),
};
