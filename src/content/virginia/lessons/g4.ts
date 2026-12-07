import { lesson, type GradeLessons } from "../../lessons";

export const LESSONS: GradeLessons = {
  "math/va-g4-time-and-duration": lesson(
    ["Duration is how much time passes between a start and an end.", "Count up from the start time to the end time in easy jumps.", "There are 60 minutes in an hour. For an event with several parts, add their durations first."],
    "A movie starts at 2:45 p.m. and ends at 4:30 p.m. How long is it?",
    ["2:45 to 3:00 is 15 minutes.", "3:00 to 4:30 is 1 hour 30 minutes.", "15 min + 1 h 30 min = 1 h 45 min."],
    "1 hour 45 minutes",
  ),
  "math/va-g4-decimal-add-subtract": lesson(
    ["Line up the decimal points so tenths sit under tenths, hundredths under hundredths and thousandths under thousandths.", "Write zeros in empty places so both numbers have the same number of decimal places.", "Add or subtract from right to left, just like whole numbers, and keep the decimal point in line.", "Estimate first by rounding to whole numbers, then check that your answer is close."],
    "What is 3.4 + 1.275?",
    ["Write 3.4 as 3.400.", "3.400 + 1.275 = 4.675.", "Check: 3 + 1 = 4, and 4.675 is close."],
    "4.675",
  ),
  "math/va-g4-probability": lesson(
    ["Probability tells how likely something is to happen.", "An event can be impossible, unlikely, equally likely as not, likely or certain.", "Write probability as a fraction: the outcomes you want over all the possible outcomes."],
    "A bag has 3 red and 5 blue marbles. What is the probability of picking red?",
    ["There are 3 red marbles.", "There are 3 + 5 = 8 marbles in all.", "Probability of red = 3/8."],
    "3/8",
  ),
  "math/va-g4-solid-figures": lesson(
    ["A plane figure is flat, like a square or circle. A solid figure takes up space, like a cube or cylinder.", "Faces are the flat surfaces, edges are where two faces meet, and vertices are the corners.", "Prisms have two matching bases joined by rectangles. Pyramids have one base and triangle faces that meet at a point."],
    "How many faces, edges and vertices does a cube have?",
    ["A cube has 6 square faces.", "It has 12 edges and 8 vertices."],
    "6 faces, 12 edges, 8 vertices",
  ),
};
