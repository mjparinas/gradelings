import { lesson, type GradeLessons } from "../../lessons";

// Lessons for South Carolina's own Grade 9 units that the shared lesson files don't cover yet.
export const LESSONS: GradeLessons = {
  "language/sc-g9-claim-and-evidence": lesson(
    [
      "Find the claim: the author's clear position on the topic.",
      "Match evidence that actually supports that claim; ignore unrelated details.",
      "Name a fair counterclaim, then answer it with stronger evidence.",
    ],
    "A writer claims city parks improve health and cites a 12% drop in stress clinic visits nearby. What is the claim?",
    [
      "The position is that parks improve health.",
      "The 12% figure is evidence for that claim.",
    ],
    "City parks improve health",
  ),
  "social/sc-g9-epf-choices": lesson(
    [
      "Scarcity forces choices; opportunity cost is the next-best option you give up.",
      "A production possibilities curve shows trade-offs; decide at the margin by comparing extra benefit with extra cost.",
      "Market structures range from many sellers to one. Price ceilings below equilibrium cause shortages; floors above it cause surpluses.",
    ],
    "A legal maximum rent below the market price is which kind of control, and what does it tend to create?",
    [
      "A maximum price is a price ceiling.",
      "Below equilibrium, quantity demanded exceeds quantity supplied: a shortage.",
    ],
    "a price ceiling that tends to create a shortage",
  ),
};
