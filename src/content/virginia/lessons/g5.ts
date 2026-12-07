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
  "math/va-g5-variables": lesson(
    ["A variable is a letter that stands for a number you don't know yet or a number that can change.", "Read the story for the action: getting more means add, taking away means subtract, equal groups mean multiply, sharing means divide.", "To find the value of an expression, put the number in place of the letter and work it out."],
    "Each pack has 6 pencils. How many pencils are in p packs, and in 4 packs?",
    ["p packs of 6 is 6 × p.", "Put 4 in place of p: 6 × 4 = 24."],
    "6 × p, which is 24 when p = 4",
  ),
  "math/va-g5-sample-space": lesson(
    ["The sample space is the list of every possible outcome.", "A tree diagram or a table helps you list them all without missing any.", "Fundamental Counting Principle: multiply the number of choices for each part to count all the outcomes."],
    "You flip a coin and spin a spinner with 3 equal parts. How many outcomes are there?",
    ["The coin has 2 outcomes.", "The spinner has 3 outcomes.", "2 × 3 = 6."],
    "6",
  ),
};
