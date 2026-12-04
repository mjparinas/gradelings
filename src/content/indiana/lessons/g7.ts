import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Indiana's own Grade 7 units that the shared lesson files don't cover.
export const LESSONS: GradeLessons = {
  "social/in-g7-maps-resources": lesson(
    [
      "Compare an old map with a new one: look for changes in borders, country names and who ruled each place.",
      "In 1914 European powers ruled most of Africa and much of Asia. Most colonies became independent countries after 1945.",
      "Natural resources such as oil, minerals and fresh water are spread unevenly, so some countries have far more than others.",
      "Resources can bring wealth, but skilled workers, trade and how a country shares its wealth matter too.",
    ],
    "An old map labels a West African colony the Gold Coast. What is it called on a map today?",
    ["The Gold Coast was a British colony.", "It became independent in 1957 and took the name of an old West African empire."],
    "Ghana",
  ),
  "social/in-g7-trade-currency": lesson(
    [
      "In voluntary trade, both sides choose to trade because each expects to gain.",
      "Countries specialize in what they make best, then trade for the rest, so people get more goods at lower prices.",
      "Each country has its own money: the yen in Japan, the rupee in India, the rand in South Africa.",
      "An exchange rate says how much of one currency you get for another, so buyers can pay sellers in their own money.",
    ],
    "1 US dollar buys 150 yen. How many yen do 4 dollars buy?",
    ["Each dollar buys 150 yen.", "4 × 150 = 600."],
    "600 yen",
  ),
};
