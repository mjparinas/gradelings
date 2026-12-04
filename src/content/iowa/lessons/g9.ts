import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Iowa's Grade 9 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with Iowa examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "math/ia-g9-absolute-value": lesson(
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
  "science/ia-g9-ecosystems": lesson(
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
  "social/ia-g9-economics": lesson(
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
  "social/ia-g9-personal-finance": lesson(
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
  "social/ia-g9-supply-demand": lesson(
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
  "social/ia-g9-us-government": lesson(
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
  "social/ia-g9-governing-iowa": lesson(
    [
      "Iowa's 1857 constitution sets up three branches, like the US Constitution, and begins with a Bill of Rights.",
      "The General Assembly has a 50-member Senate and a 100-member House. The governor can veto a bill, or parts of a spending bill.",
      "Justices are picked by the governor from a commission's list, and voters decide in retention elections whether they stay.",
      "The Meskwaki Nation is sovereign: its elected tribal council governs the Meskwaki Settlement, with its own court, police and school.",
    ],
    "How does an Iowa Supreme Court justice keep the job?",
    [
      "The governor first appoints the justice from a commission's list.",
      "Later, voters decide in a retention election.",
    ],
    "by winning a retention election",
  ),
  // Adopted history units taught here rather than in their source grade; wording matches the shared lessons.
  "social/ny-g8-roaring-twenties": lesson(
    [
      "The 1920s are called the Roaring Twenties because the economy boomed and new music, fashions and ideas spread.",
      "In the Great Migration, millions of Black Southerners moved to cities in the North and West.",
      "The Harlem Renaissance was a burst of Black art, writing and jazz in New York City.",
    ],
    "What was the Great Migration?",
    [
      "Many people left the rural South.",
      "They wanted jobs and to escape Jim Crow laws.",
      "They moved to cities in the North and West.",
    ],
    "the movement of millions of Black Southerners to northern and western cities",
  ),
  "social/ny-g8-great-depression": lesson(
    [
      "The stock market crash of 1929 began the Great Depression, and the Dust Bowl hit farmers on the Plains.",
      "FDR's New Deal was a set of programs for relief, recovery and reform.",
      "Eleanor Roosevelt traveled the country and spoke up for the poor and for civil rights.",
    ],
    "The New Deal had three goals, all starting with R. What were they?",
    [
      "Relief helped people in need right away.",
      "Recovery helped the economy grow again.",
      "Reform tried to prevent another depression.",
    ],
    "relief, recovery and reform",
  ),
  "social/ny-g8-world-war-ii": lesson(
    [
      "Totalitarian leaders such as Hitler in Germany and Mussolini in Italy rose to power before World War II.",
      "The Axis powers were Germany, Italy and Japan. The US entered after Japan attacked Pearl Harbor in December 1941.",
      "On D-Day (6 June 1944) the Allies landed in France. At home, \"Rosie the Riveter\" stood for women in factory jobs.",
    ],
    "Which event brought the US into World War II?",
    [
      "The war began in Europe in 1939.",
      "The US stayed out at first.",
      "Japan attacked Pearl Harbor on December 7, 1941.",
    ],
    "the attack on Pearl Harbor",
  ),
  "social/ny-g8-cold-war": lesson(
    [
      "The Cold War was a long rivalry between the US and the Soviet Union, without direct war between them.",
      "The US followed containment, trying to stop communism spreading, including in Korea and Vietnam.",
      "The arms race and space race were contests to build more nuclear weapons and reach space first.",
    ],
    "What was the arms race?",
    [
      "The US and the Soviet Union did not trust each other.",
      "Each wanted more power than the other.",
      "They kept building more nuclear weapons.",
    ],
    "the US and the Soviet Union building more and more nuclear weapons",
  ),
  "social/ny-g8-civil-rights": lesson(
    [
      "Brown v. Board of Education (1954) ended legal school segregation under the 14th Amendment's equal protection clause.",
      "Leaders like Martin Luther King Jr. led peaceful protests; Shirley Chisholm became the first Black woman in Congress in 1968.",
      "Other groups fought for equal rights too: César Chávez and Dolores Huerta organized farm workers.",
    ],
    "Brown v. Board was decided under which amendment?",
    [
      "The case was about equal treatment in schools.",
      "The equal protection clause is in one amendment.",
      "That is the 14th Amendment.",
    ],
    "the 14th",
  ),
  "social/ny-g8-postwar-america": lesson(
    [
      "After World War II, many families moved to suburbs, and many people moved to the Sun Belt in the South and West.",
      "As baby boomers retire, more people rely on Social Security and Medicare.",
      "Environmental problems led to action; the EPA was created in 1970 to protect air, water and land.",
    ],
    "Why was the Environmental Protection Agency created in 1970?",
    [
      "Pollution was harming air, water and land.",
      "People wanted the government to act.",
      "The EPA protects the environment.",
    ],
    "to protect the nation's air, water and land",
  ),
  "social/ny-g8-great-society": lesson(
    [
      "President Lyndon Johnson's Great Society created Medicare and Medicaid in 1965.",
      "The Vietnam War divided the country, and the Watergate scandal led President Nixon to resign in 1974.",
      "Civil liberties are basic freedoms, like speech and religion, that government may not take away.",
    ],
    "What did the Watergate scandal lead President Nixon to do?",
    [
      "Watergate involved a break-in and a cover-up.",
      "Nixon faced impeachment.",
      "He left office in 1974.",
    ],
    "resign",
  ),
  "social/ny-g8-new-era": lesson(
    [
      "The Cold War ended when the Soviet Union broke up in 1991.",
      "On September 11, 2001, terrorist attacks killed nearly 3,000 people.",
      "Globalization linked the world's economies; the World Trade Organization sets rules for trade between nations.",
    ],
    "What does the World Trade Organization do?",
    [
      "It was created in 1995.",
      "Its members are countries.",
      "It sets rules for trade between them.",
    ],
    "sets rules for trade between nations",
  ),
  "social/or-g7-exploration-and-empire": lesson(
    [
      "New ships like the caravel could sail against the wind. Portugal explored Africa's west coast first.",
      "Columbus reached the Caribbean in 1492; Magellan's expedition was first to sail around the world.",
      "Colonial rule often took land, forced labor and banned languages.",
    ],
    "Which expedition was the first to sail all the way around the world?",
    [
      "Columbus crossed the Atlantic but did not circle the globe.",
      "Magellan's expedition sailed all the way around.",
    ],
    "Magellan's expedition",
  ),
  "social/wa-g8-reconstruction": lesson(
    [
      "Reconstruction (1865–1877) rebuilt the South and brought Southern states back into the Union.",
      "The 13th Amendment ended slavery, the 14th made formerly enslaved people citizens, and the 15th protected the vote for Black men.",
      "After 1877, many of these rights were rolled back by Jim Crow laws.",
    ],
    "Which amendment made formerly enslaved people citizens?",
    [
      "13th: ended slavery.",
      "14th: citizenship and equal protection.",
      "15th: voting regardless of race.",
    ],
    "the 14th",
  ),
  "social/ca-g7-reformation-world": lesson(
    [
      "After the Reformation, much of southern Europe stayed Catholic; much of the north became Protestant.",
      "In the Counter-Reformation, Ignatius of Loyola founded the Jesuits, who traveled as missionaries.",
      "Al-Andalus, with Córdoba, had a golden age of learning that shaped later European thought.",
    ],
    "Who founded the Society of Jesus (the Jesuits)?",
    [
      "The Jesuits formed during the Catholic Counter-Reformation.",
      "Their founder was Ignatius of Loyola.",
    ],
    "Ignatius of Loyola",
  ),
};
