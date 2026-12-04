import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Delaware's Grade 9 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with Delaware examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "math/de-g9-absolute-value": lesson(
    [
      "|x − a| is the distance between x and a on the number line.",
      "|x − a| = b means x − a = b or x − a = −b, so there are two answers (none if b is negative).",
      "|x − a| < b means x is between a − b and a + b. |x − a| > b means x is outside them.",
    ],
    "Solve |x − 3| = 5.",
    [
      "x − 3 = 5, so x = 8.",
      "x − 3 = −5, so x = −2.",
    ],
    "x = −2 or x = 8",
  ),
  "science/de-g9-ecosystems": lesson(
    [
      "A population levels off at carrying capacity on a logistic growth curve.",
      "About 10% of energy passes up each trophic level.",
      "After disturbances like wildfire, succession rebuilds the community; stable ecosystems recover.",
    ],
    "Shrubs sprout again after a wildfire. What is this an example of?",
    [
      "The community is rebuilding over time.",
      "Gradual change in a community is succession.",
    ],
    "succession",
  ),
  "language/de-g9-evidence-and-revision": lesson(
    [
      "A claim needs evidence: point to a specific detail or quotation from the text.",
      "Revision improves ideas, organization and wording; editing then fixes spelling and punctuation.",
      "Cut details that do not support the claim, and keep purpose and audience in mind.",
    ],
    "Which detail best supports “the narrator feels lonely”?",
    [
      "Look for words that show the feeling.",
      "“The empty chairs lined the quiet hall” shows loneliness.",
    ],
    "“The empty chairs lined the quiet hall.”",
  ),
  "social/de-g9-economics": lesson(
    [
      "When price rises, quantity demanded falls and quantity supplied rises.",
      "A poor harvest cuts supply and raises the price.",
      "Command economies are run by government, market economies by buyers and sellers; most countries, including the US, are mixed.",
    ],
    "A poor Delaware watermelon harvest would most likely do what to the price?",
    [
      "A poor harvest means fewer watermelons to sell.",
      "Less supply pushes the price up.",
    ],
    "raise it",
  ),
  "social/de-g9-personal-finance": lesson(
    [
      "Net (take-home) pay = gross pay − what is withheld. Sale price = price − the discount.",
      "Compound interest earns interest on interest. Rule of 72: years to double ≈ 72 ÷ the rate.",
      "Compare payment options (cash, debit, credit), pay bills on time for a good credit score, keep an emergency fund, weigh insurance deductibles and premiums, and use consumer-protection disclosures such as APR.",
    ],
    "You earn $15 an hour for 20 hours, and 10% is withheld. What is your take-home pay?",
    [
      "Gross: $15 × 20 = $300.",
      "10% of $300 is $30.",
      "$300 − $30 = $270.",
    ],
    "$270",
  ),
  "social/de-g9-supply-demand": lesson(
    [
      "Demand shifts with what buyers want: rain raises demand for umbrellas; a dry summer lowers it.",
      "Supply shifts with costs: costlier milk cuts ice cream supply; faster machines raise bike supply and lower prices.",
      "Price too low: shortage = demand − supply. Price too high: surplus = supply − demand.",
    ],
    "At $3, buyers want 80 and sellers offer 30. What happens?",
    [
      "Demand is more than supply.",
      "80 − 30 = 50 more wanted than offered.",
    ],
    "a shortage of 50",
  ),
  "social/de-g9-us-government": lesson(
    [
      "Separation of powers splits government into three branches: Article I Congress, Article II the president, Article III the courts.",
      "A president serves 4 years. The House impeaches and the Senate holds the trial.",
      "Unlike a parliamentary system, the US elects its president separately from Congress.",
    ],
    "Which article of the US Constitution sets up the federal courts?",
    [
      "Article I is Congress; Article II the president.",
      "Article III sets up the courts.",
    ],
    "Article III",
  ),
  "social/de-g9-governing-delaware": lesson(
    [
      "Delaware's 1897 constitution sets up three branches, like the US Constitution, and begins with a Bill of Rights.",
      "The General Assembly has a 21-member Senate and a 41-member House. The governor serves four-year terms, at most two.",
      "Judges are appointed by the governor and confirmed by the Senate, and the top courts must be balanced between the parties.",
      "Three-fifths of each house can override the governor's veto, and the legislature can amend the constitution without a statewide vote.",
    ],
    "What vote does the General Assembly need to override the governor's veto?",
    [
      "A simple majority is not enough.",
      "Delaware's constitution asks for three-fifths of each house.",
    ],
    "three-fifths of each house",
  ),
};
