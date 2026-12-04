import { lesson, type GradeLessons } from "../../lessons";

// Lessons for New Brunswick Grade 5 units that the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "science/nb-planning-investigations-5": lesson(
    [
      "Ask a question you can answer with a measurement.",
      "Change only one thing at a time and keep the rest the same.",
      "Record results in a table, then write a conclusion that matches the data.",
    ],
    "To compare two ramp lengths at the same height, what should stay the same?",
    ["You are testing length, so keep the box and surface the same.", "That makes the length comparison fair."],
    "the box and the ramp surface",
  ),
};
