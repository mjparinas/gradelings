import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Nebraska's Grade 9 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with Nebraska examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "math/neb-g9-absolute-value": lesson(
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
  "science/neb-g9-ecosystems": lesson(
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
  "science/neb-g9-climate-feedbacks": lesson(
    [
      "The sun's energy moves among Earth's systems: sunlight warms land and ocean, which then warm the air; plants store solar energy that animals use.",
      "A feedback amplifies or reduces a change. Melting ice that exposes dark water is an amplifying feedback.",
      "Scientists judge climate models by comparing projections with observations; a match builds trust.",
    ],
    "A model's winter forecast matches decades of records. What does that support?",
    [
      "Projections that match observations are more reliable.",
      "Evidence checks the model.",
    ],
    "that the model's projection is more reliable",
  ),
  "science/neb-g9-earth-interior": lesson(
    [
      "Seismic waves and Earth's layers show a hot, flowing mantle under the crust.",
      "Plates move because of more than one process: mantle convection, slab pull and ridge push.",
      "Earthquake and volcano belts mark where plates interact.",
    ],
    "A sinking ocean plate tugs the rest of the plate. What is that process called?",
    [
      "The dense slab sinks into the mantle.",
      "That tug is slab pull.",
    ],
    "slab pull",
  ),
  "social/neb-g9-economics": lesson(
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
  "social/neb-g9-personal-finance": lesson(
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
  "social/neb-g9-supply-demand": lesson(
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
  "social/neb-g9-us-government": lesson(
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
  "social/neb-g9-governing-nebraska": lesson(
    [
      "Nebraska's constitution of 1875 sets up three branches, like the US Constitution.",
      "The Unicameral has one house of 49 senators, elected without party labels, and every bill gets a public hearing.",
      "The governor can veto a bill, and 30 senators can override the veto. Voters can also make laws by initiative petition.",
      "Income, sales and property taxes pay for state and local government, including schools.",
    ],
    "How many houses does Nebraska's Legislature have?",
    [
      "Congress and the other states' legislatures have two.",
      "Nebraska's Unicameral has only one.",
    ],
    "one",
  ),
};
