import { lesson, type GradeLessons } from "../../lessons";

// Lessons for Washington, DC's Grade 9 units that the shared lesson files don't cover. A copy of another state's unit
// carries the original's lesson (with DC examples where the original named its own state) under its own id,
// and a unit borrowed from another grade carries the lesson it has there.
export const LESSONS: GradeLessons = {
  "math/dc-g9-absolute-value": lesson(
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
  "science/dc-g9-ecosystems": lesson(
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
  "social/dc-g9-early-humans": lesson(
    [
      "Fossils, tools and DNA show that Homo sapiens first appeared in Africa about 300,000 years ago.",
      "Earlier hominins include Australopithecines like Lucy, Homo habilis and Homo erectus.",
      "Neanderthals and Denisovans met Homo sapiens, and many people today carry some of their DNA.",
      "Paleolithic people used fire, stone tools and made art, like the paintings at Lascaux.",
    ],
    "Where did Homo sapiens first appear?",
    [
      "The oldest Homo sapiens fossils were found in Morocco.",
      "DNA from people today points the same way.",
    ],
    "Africa",
  ),
  "social/dc-g9-world-heritage": lesson(
    [
      "UNESCO's World Heritage List names places of value to all humanity, cultural or natural.",
      "Some artifacts were taken without consent, like the Benin Bronzes in 1897.",
      "Repatriation means returning them; the Smithsonian returned Benin Bronzes to Nigeria in 2022.",
      "Judge sources by who made them, why and when, and trace an object's provenance.",
    ],
    "What is it called when a museum returns an artifact to the people it was taken from?",
    [
      "Patria means homeland.",
      "Re means back again.",
    ],
    "repatriation",
  ),
  "social/ny-g6-classical-china-india": lesson(
    ["The Qin united China; the Terracotta Army guarded its first emperor's tomb.", "The Han invented paper and chose officials by tests of Confucian teachings. Han China and Rome both had big armies and roads.", "India's Maurya and Gupta empires; the Gupta had a golden age of peace, wealth and achievement."],
    "During which dynasty was paper invented in China?",
    ["It came after the Qin.", "It was the dynasty that ruled about 400 years."],
    "the Han",
  ),
  "social/world-beliefs": lesson(
    ["Judaism and Christianity began in Southwest Asia; Hinduism and Buddhism in South Asia; Confucianism and Daoism in East Asia.", "Christianity follows Jesus of Nazareth. Karma (Hinduism, Buddhism) means actions affect your future. Daoism seeks harmony with the Dao.", "Constantine's Edict of Milan (313 CE) granted religious freedom."],
    "Where did Confucianism begin?",
    ["Confucius was a teacher in ancient China.", "China is in East Asia."],
    "East Asia",
  ),
  "social/dc-g9-potomac-nations": lesson(
    [
      "The Nacotchtank, Piscataway and Pamunkey are distinct Nations with homelands around the Potomac.",
      "Smith mapped Native towns. Ellicott planned the capital. Compare their maps with archaeology and the Nations' own histories.",
      "Rivers, the fall line and rich floodplains shaped fishing, farming and trade.",
      "Today, Maryland recognizes Piscataway groups (2012) and the US recognizes the Pamunkey Indian Tribe (2015).",
    ],
    "Why is Henry Fleet's 1620s journal useful but limited evidence about the Nacotchtank?",
    [
      "Ask who wrote it and why.",
      "He was an English trader, an outsider.",
    ],
    "it shows one outsider's point of view",
  ),
  "social/dc-g9-capital-and-slavery": lesson(
    [
      "The Residence Act (1790) put the capital on the Potomac, on land from Maryland and Virginia.",
      "Enslaved laborers helped build the Capitol and White House, and DC was a hub of the slave trade.",
      "The Organic Act (1801) took away residents' votes; in 1846 the part south of the Potomac returned to Virginia.",
      "The Compensated Emancipation Act of April 16, 1862 freed about 3,100 people in DC and paid slaveholders.",
    ],
    "Who was paid under the DC Compensated Emancipation Act of 1862?",
    [
      "Compensation means payment for a loss.",
      "The law treated enslaved people as the owners' property.",
    ],
    "slaveholders",
  ),
  "social/dc-g9-modern-washington": lesson(
    [
      "Black men in DC could vote in 1867, but Congress ended local self-government in 1874.",
      "Jim Crow segregated schools and federal offices; Bolling v. Sharpe (1954) ended school segregation in DC.",
      "Howard University and U Street were at the heart of the New Negro Renaissance.",
      "Urban renewal displaced thousands in Southwest DC, and the freeway revolt stopped highways through neighborhoods.",
    ],
    "Why did Bolling v. Sharpe use the Fifth Amendment instead of the 14th?",
    [
      "The 14th Amendment applies to states.",
      "Washington, DC is not a state.",
    ],
    "because DC is not a state",
  ),
  "social/dc-g9-home-rule-today": lesson(
    [
      "The 23rd Amendment (1961) gave DC 3 electoral votes; the Home Rule Act (1973) gave it an elected mayor and Council.",
      "Congress still reviews DC's laws and approves its budget.",
      "Statehood, retrocession and the status quo each have supporters and arguments; weigh the evidence for each.",
      "Census counts shape ward boundaries. Residents use current maps to find their Council member and can offer evidence at hearings.",
    ],
    "What does Congress still approve for DC under Home Rule?",
    [
      "States pass their own budgets.",
      "Congress kept power over the federal district.",
    ],
    "the District's budget",
  ),
  "social/az-g7-world-war-ii": lesson(
    ["The Axis (Germany, Italy, Japan) fought the Allies. The US stayed neutral until Pearl Harbor in 1941.", "The Holocaust was the Nazi murder of six million Jews and millions of others. The Nuremberg Trials put Nazi leaders on trial.", "At home, Japanese Americans were unjustly removed; Black pilots like the Tuskegee Airmen served in segregated units."],
    "Who were the Axis powers?",
    ["They fought against the Allies.", "They were Germany, Italy and Japan."],
    "Germany, Italy and Japan",
  ),
  "social/az-g7-world-since-1945": lesson(
    ["The United Nations formed in 1945 to keep peace. The Universal Declaration names rights like freedom of thought and expression.", "Empires ended and new nations formed, like India in 1947.", "The Soviet Union broke apart in 1991. Globalization links economies; shared challenges include climate and migration."],
    "In what year did India become independent from Britain?",
    ["It came soon after World War II.", "The year was 1947."],
    "1947",
  ),
  "social/or-g8-reconstruction": lesson(
    ["Lincoln’s Ten Percent Plan let a state rejoin when 10% of its 1860 voters swore loyalty to the Union.", "Radical Republicans in Congress wanted strong protection of rights for freedpeople.", "Andrew Johnson clashed with Congress over Reconstruction and was impeached, but not removed."],
    "Why was Lincoln’s plan called the Ten Percent Plan?",
    ["It set a rule for a state to rejoin the Union.", "Some of the state’s 1860 voters had to swear loyalty.", "The number needed was 10%."],
    "A state could rejoin when 10% of its 1860 voters swore loyalty.",
  ),
  "social/ny-g8-great-depression": lesson(
    ["The stock market crash of 1929 began the Great Depression, and the Dust Bowl hit farmers on the Plains.", "FDR’s New Deal was a set of programs for relief, recovery and reform. As governor of New York, he had already set up a relief agency.", "Eleanor Roosevelt travelled the country and spoke up for the poor and for civil rights."],
    "The New Deal had three goals, all starting with R. What were they?",
    ["Relief helped people in need right away.", "Recovery helped the economy grow again.", "Reform tried to prevent another depression."],
    "relief, recovery and reform",
  ),
  "social/ny-g8-cold-war": lesson(
    ["The Cold War was a long rivalry between the US and the Soviet Union, without direct war between them.", "The US followed containment, trying to stop communism spreading, including in Korea and Vietnam. NATO faced the Soviet-led Warsaw Pact.", "The arms race and space race were contests to build more nuclear weapons and reach space first."],
    "What was the arms race?",
    ["The US and the Soviet Union did not trust each other.", "Each wanted more power than the other.", "They kept building more nuclear weapons."],
    "the US and the Soviet Union building more and more nuclear weapons",
  ),
  "social/ny-g8-postwar-america": lesson(
    ["After World War II, many families moved to suburbs, and many people moved to the Sun Belt in the South and West.", "As baby boomers retire, more people rely on Social Security and Medicare.", "Environmental problems, like toxic waste at Love Canal, led to action; the EPA was created in 1970 to protect air, water and land."],
    "Why was the Environmental Protection Agency created in 1970?",
    ["Pollution was harming air, water and land.", "People wanted the government to act.", "The EPA protects the environment."],
    "to protect the nation’s air, water and land",
  ),
  "social/ny-g8-civil-rights": lesson(
    ["Brown v. Board of Education (1954) ended legal school segregation under the 14th Amendment’s equal protection clause.", "Leaders like Martin Luther King Jr. led peaceful protests; Shirley Chisholm of Brooklyn became the first Black woman in Congress in 1968.", "Other groups fought for equal rights too: César Chávez and Dolores Huerta organized farm workers."],
    "Brown v. Board was decided under which amendment?",
    ["The case was about equal treatment in schools.", "The equal protection clause is in one amendment.", "That is the 14th Amendment."],
    "the 14th",
  ),
  "social/az-g7-civil-rights": lesson(
    ["Brown v. Board (1954) ruled segregated schools unconstitutional. Rosa Parks’s arrest (1955) led to the Montgomery Bus Boycott.", "De jure segregation is by law; de facto segregation is by custom or housing patterns.", "Laws expanded rights: the Civil Rights Act (1964), the Voting Rights Act (1965), the Equal Pay Act (1963) and the ADA (1990)."],
    "What did Rosa Parks’s arrest in 1955 lead to?",
    ["She refused to give up her bus seat.", "Black residents stopped riding the buses for over a year."],
    "the Montgomery Bus Boycott",
  ),
  "social/dc-g9-elections": lesson(
    ["Citizens register, then vote in primaries and general elections. You can vote at 18.", "The census sets districts. Gerrymandering is drawing lines to favour one side.", "Presidents are chosen through the Electoral College; under the 23rd Amendment, DC has 3 electoral votes."],
    "What is gerrymandering?",
    ["Districts decide who votes together.", "Drawing them on purpose to help one side is gerrymandering."],
    "Drawing district lines to favour one party or group",
  ),
  "social/dc-g9-government-economy": lesson(
    ["Governments raise money by taxes (federal: mostly income tax; DC: income, sales and property taxes) and spend it on services like schools.", "A deficit is spending more than you take in in a year; debt is what has built up.", "Inflation is a general rise in prices. A recession is when the economy shrinks and jobs are lost."],
    "What is inflation?",
    ["Watch what happens to prices over time.", "When most prices keep going up, that is inflation."],
    "a general rise in prices over time",
  ),
};
