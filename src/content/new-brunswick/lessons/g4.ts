import { lesson, type GradeLessons } from "../../lessons";

// Lessons for New Brunswick Grade 4 units that the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "social/nb-where-canadians-live-and-work-4": lesson(
    [
      "Population maps and tables show where people live and work.",
      "Roads, railways, ferries and airports move people and goods between places.",
      "Communications networks carry messages; job tables compare workplaces.",
    ],
    "A map key uses one dot for 100 people. How many people do 4 dots stand for?",
    ["Each of the four dots stands for 100 people.", "4 × 100 = 400."],
    "400",
  ),
};
