import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Maryland's Grade 7 units that the shared lesson files do not cover.
export const LESSONS: GradeLessons = {
  "social/md-g7-industrialization": lesson(
    [
      "Factories clustered where coal, iron, rivers or ports made power and shipping cheap.",
      "Industrial cities grew in parts of Asia, Africa and the Americas. Some older industries shrank.",
      "Smoke, mine waste and crowded housing were local costs. Closed factories can leave pollution.",
    ],
    "Why did many early factories stand beside rivers or coal fields?",
    ["Machines needed power.", "Falling water and coal supplied it."],
    "power was close by",
  ),
  "social/md-g7-globalization": lesson(
    [
      "After 1945, new institutions and large companies tied national economies together.",
      "Supply chains, human-rights rules and digital tools sped that linking up.",
      "Some regions gained factory jobs. Others answered with tariffs or nationalist politics.",
    ],
    "What is one cause of faster globalization since 1945?",
    ["Goods now cross many borders before they are finished.", "Companies and new technology make that possible."],
    "global supply chains and new technology",
  ),
  "social/md-g7-apartheid": lesson(
    [
      "Apartheid sorted people by race and kept political power with white South Africans.",
      "It grew from Dutch and British colonial rule and became law in 1948.",
      "Protests, leaders, sanctions and talks ended legal apartheid. The Truth and Reconciliation Commission faced its harms.",
    ],
    "Apartheid became official government policy in which year?",
    ["The National Party won the election that year.", "It then passed the apartheid laws."],
    "1948",
  ),
  "social/md-g7-middle-east": lesson(
    [
      "Jerusalem and the wider region matter to Jews, Christians and Muslims.",
      "After the Holocaust, Israel was founded in 1948. Many Palestinian families lost homes in the war.",
      "Later wars and treaties, including Egypt's peace with Israel, still shape talks over Jerusalem.",
    ],
    "Which came first, the Holocaust or the founding of Israel?",
    ["The Holocaust was during World War II.", "Israel was founded in 1948, after the war."],
    "the Holocaust",
  ),
};
