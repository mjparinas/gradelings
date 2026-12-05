import { lesson, type GradeLessons } from "../../lessons";

export const LESSONS: GradeLessons = {
  "math/va-g4-time-and-duration": lesson(
    ["Duration is how much time passes between a start and an end.", "Count up from the start time to the end time in easy jumps.", "There are 60 minutes in an hour. For an event with several parts, add their durations first."],
    "A movie starts at 2:45 p.m. and ends at 4:30 p.m. How long is it?",
    ["2:45 to 3:00 is 15 minutes.", "3:00 to 4:30 is 1 hour 30 minutes.", "15 min + 1 h 30 min = 1 h 45 min."],
    "1 hour 45 minutes",
  ),
};
