import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Maryland's Grade 8 units that the shared lesson files do not cover.
export const LESSONS: GradeLessons = {
  "social/md-g8-louisiana-purchase": lesson(
    [
      "In 1803 the United States bought France's claim to Louisiana for about $15 million.",
      "Jefferson doubted the Constitution allowed a land purchase, then approved the deal as a treaty.",
      "The deal secured Mississippi trade. Native nations on that land were not part of the sale.",
    ],
    "Which country sold Louisiana to the United States?",
    ["Napoleon needed money after the revolt in Haiti.", "France, not Spain, held the claim in 1803."],
    "France",
  ),
  "social/md-g8-jacksonian-democracy": lesson(
    [
      "Jackson's era widened voting for many white men and shut out most other adults.",
      "He fought the national bank and faced a tariff crisis with South Carolina.",
      "Worcester v. Georgia backed Cherokee land rights. Forced removal still went ahead.",
    ],
    "What did Worcester v. Georgia say about Cherokee land?",
    ["The Court said Georgia's laws did not rule there.", "Cherokee land rights stood in the decision."],
    "Georgia's laws did not apply",
  ),
  "social/md-g8-westward-expansion": lesson(
    [
      "Manifest Destiny was the belief that the United States should spread to the Pacific.",
      "Settlers moved into Texas, Oregon and California. Native nations lost land.",
      "The Mexican-American War added huge territory. The Compromise of 1850 fought over slavery there.",
    ],
    "Which compromise admitted California as a free state?",
    ["The argument followed the Mexican Cession.", "California's statehood was part of the 1850 deal."],
    "the Compromise of 1850",
  ),
};
