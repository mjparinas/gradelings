import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Louisiana's Grade 9 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with Louisiana examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "language/la-g9-argument-revision": lesson(
    [
      "A claim takes a position. Evidence should answer the specific question the claim raises.",
      "A fair counterclaim states a real objection. Explain its strongest evidence before you respond.",
      "Revise a claim when the evidence is limited. A survey of one club tells you about that club's respondents.",
    ],
    "Only the art club answered a school survey. Whose views can you describe directly?",
    ["Check who actually responded.", "The survey gives direct evidence about the art club respondents."],
    "the art club respondents",
  ),
  "science/la-g9-coastal-wetland-data": lesson(
    [
      "Louisiana monitors its coastal wetlands to see how land area, water levels, salinity, and plant cover change.",
      "Compare measurements taken in the same way. A similar site without a project helps you see changes that could happen anyway.",
      "A decision can bring benefits and costs. Compare evidence about both, including how certain you are about the estimates.",
    ],
    "A marsh had 45 acres of land before a storm and 40 after it. How much land did it lose?",
    ["Compare the same site's land area before and after.", "45 minus 40 is 5 acres."],
    "5 acres",
  ),
  "science/la-g9-ecosystems": lesson(
    [
      "A population grows until limits stop it at the carrying capacity, so a logistic curve levels off.",
      "Density-dependent factors, like disease, grow stronger in crowds; density-independent ones, like storms, don’t.",
      "Only about 10% of energy passes to each next trophic level. Producers are the first level.",
    ],
    "Disease spreads faster in a crowded population. Density-dependent or density-independent?",
    [
      "Its effect grows with crowding.",
      "That makes it density-dependent.",
    ],
    "density-dependent",
  ),
  "social/la-g9-louisiana-government": lesson(
    [
      "Louisiana has a Legislature (a Senate of 39 and a House of 105), a governor and a Supreme Court.",
      "Louisiana has parishes, governed by police juries or home rule councils, and its civil law grew from French and Spanish law.",
      "The Chitimacha, Coushatta, Jena Band of Choctaw Indians, and Tunica-Biloxi are four federally recognized Tribes in Louisiana.",
      "These Tribal nations are sovereign. They govern their own communities and work with other governments when their responsibilities overlap.",
    ],
    "How many members are in the Louisiana Senate?",
    [
      "The House has 105 members.",
      "The Senate has 39.",
    ],
    "39",
  ),
};
