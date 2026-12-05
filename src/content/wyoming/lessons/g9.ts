import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Wyoming's Grade 9 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with Wyoming examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "math/wy-g9-absolute-value": lesson(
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
  "math/wy-g9-sample-spaces": lesson(
    [
      "The sample space is the list of every possible outcome.",
      "An event is a subset of that list: the outcomes that match a description.",
      "\"Or\" is the union, \"and\" is the intersection, and \"not\" is the complement.",
    ],
    "A six-sided die is rolled. Event A is even ({2, 4, 6}) and event B is greater than 4 ({5, 6}). What is A and B?",
    [
      "Intersection keeps only outcomes in both events.",
      "Both lists include 6, and only 6.",
    ],
    "6",
  ),
  "science/wy-g9-ecosystems": lesson(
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
  "science/wy-g9-evaluating-claims": lesson(
    [
      "A valid claim is one the evidence actually supports.",
      "A reliable result is one that repeats under the same methods.",
      "Check methods, sample size, bias and whether the conclusion matches its data.",
    ],
    "A blog uses one mild January in one town to claim all Wyoming winters are warming. Why is the claim weak?",
    [
      "One month in one place is a tiny sample.",
      "Strong claims need enough data for their scope.",
    ],
    "too little data from too few places",
  ),
  "social/wy-g9-economics": lesson(
    [
      "When price rises, quantity demanded falls and quantity supplied rises.",
      "A poor harvest cuts supply and raises the price.",
      "Command economies are run by government, market economies by buyers and sellers; most countries, including the US, are mixed.",
    ],
    "A poor wild blueberry harvest would most likely do what to the price?",
    [
      "A poor harvest means fewer blueberries to sell.",
      "Less supply pushes the price up.",
    ],
    "raise it",
  ),
  "social/wy-g9-personal-finance": lesson(
    [
      "Net (take-home) pay = gross pay − what is withheld. Sale price = price − the discount.",
      "Compound interest earns interest on interest. Rule of 72: years to double ≈ 72 ÷ the rate.",
      "Pay bills on time for a good credit score; keep an emergency fund; spread risk.",
    ],
    "You earn $15 an hour for 20 hours, and 10% is withheld. What is your take-home pay?",
    [
      "Gross: $15 × 20 = $300.",
      "10% of $300 is $30.",
      "$300 − $30 = $270.",
    ],
    "$270",
  ),
  "social/wy-g9-supply-demand": lesson(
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
  "social/wy-g9-us-government": lesson(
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
  "social/wy-g9-governing-wyoming": lesson(
    [
      "Wyoming's 1889 constitution sets up three branches, like the US Constitution, and guarantees equal political rights for women.",
      "The Legislature has a 31-member Senate and a 62-member House, and voters elect five statewide officers, led by the governor.",
      "Judges are chosen by merit selection, and voters later decide whether to keep them.",
      "The Eastern Shoshone and Northern Arapaho are sovereign nations with their own powers, such as deciding membership.",
    ],
    "What vote does the Legislature need to override the governor's veto?",
    [
      "A simple majority is not enough.",
      "It is the same as in Congress.",
    ],
    "two-thirds of each house",
  ),
};
