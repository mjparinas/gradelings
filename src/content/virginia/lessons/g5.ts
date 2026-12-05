import { lesson, type GradeLessons } from "../../lessons";

export const LESSONS: GradeLessons = {
  "math/va-g5-prime-factors": lesson(
    ["A prime number has exactly two factors: 1 and itself (2, 3, 5, 7, 11 …).", "Make a factor tree: split the number into two factors, then keep splitting any factor that isn't prime.", "The primes at the ends of the branches, multiplied together, make the number."],
    "Write 24 as a product of prime factors.",
    ["24 = 2 × 12.", "12 = 2 × 6, and 6 = 2 × 3.", "24 = 2 × 2 × 2 × 3."],
    "2 × 2 × 2 × 3",
  ),
  "math/central-tendency-ab": lesson(
    ["Mean: add the values and divide by how many there are.", "Median: the middle value when the data is in order. Mode: the most common value.", "Range means the greatest value minus the least. An unusual value can change the mean and range."],
    "Find the median of 3, 9, 5, 7, 4.",
    ["Put in order: 3, 4, 5, 7, 9.", "The middle value is 5."],
    "5",
  ),
};
