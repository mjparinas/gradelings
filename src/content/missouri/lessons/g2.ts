import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Missouri Grade 2 units that the shared lesson files do not cover.
export const LESSONS: GradeLessons = {
  "science/mo-g2-motion-data": lesson(
    [
      "A force is a push or a pull that can change how something moves.",
      "A harder push usually makes an object speed up more or go farther.",
      "With the same push, a lighter object changes motion more than a heavier one. Trial tables help you compare.",
    ],
    "Two carts get the same push. The lighter cart rolls 6 m and the heavier cart rolls 2 m. What do the data show?",
    ["The push was the same.", "The lighter cart went farther, so less mass meant a bigger change in motion."],
    "the lighter cart changed motion more",
  ),
};
