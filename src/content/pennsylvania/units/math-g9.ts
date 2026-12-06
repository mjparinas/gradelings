import { pick, randInt, shuffle } from "../../random";
import type { Unit } from "../../types";
import { bankUnit } from "../own";
import { frac, fracChoice, mathUnit, num, pickOne, type Maker } from "./math-kit";

// Pennsylvania's own Algebra I units (`pa-` ids): polynomial identities (CC.2.2.HS.D.5) and the rules of probability
// for random processes and compound events (CC.2.4.HS.B.4, B.6, B.7), plus study design (CC.2.4.HS.B.5).

// ---------- Polynomial identities ----------

/** "x² + 6x + 9" from the middle and last term. */
const trinomial = (b: number, c: number) => `x² ${b < 0 ? "−" : "+"} ${Math.abs(b)}x + ${c}`;
const sq = (a: number) => (a < 0 ? `(x − ${-a})²` : `(x + ${a})²`);

const expandSquare: Maker = (d) => {
  const a = randInt(2, d === 1 ? 5 : 9) * (d === 3 && randInt(0, 1) ? -1 : 1);
  const right = trinomial(2 * a, a * a);
  const wrong = [`x² ${a < 0 ? "−" : "+"} ${a * a}`, trinomial(a, a * a), trinomial(2 * a, 2 * Math.abs(a)), trinomial(-2 * a, a * a)];
  return pickOne(`Which is ${sq(a)} written out?`, right, wrong, "Use (x + a)² = x² + 2ax + a². The middle term is twice a times x.");
};

const expandDifference: Maker = (d) => {
  const a = randInt(2, d === 1 ? 6 : 12);
  return pickOne(
    `Multiply out (x + ${a})(x − ${a}).`,
    `x² − ${a * a}`,
    [`x² + ${a * a}`, `x² − ${2 * a}x`, `x² − ${a}`, `x² − ${2 * a}x − ${a * a}`],
    "Use (x + a)(x − a) = x² − a². The middle terms cancel.",
  );
};

const factorDifference: Maker = (d) => {
  const a = randInt(2, d === 1 ? 6 : 12);
  return pickOne(
    `Which is the factored form of x² − ${a * a}?`,
    `(x + ${a})(x − ${a})`,
    [`(x − ${a})²`, `(x + ${a})²`, `(x − ${a * a})(x + 1)`],
    "A difference of two squares factors as (x + a)(x − a).",
  );
};

const factorPerfectSquare: Maker = (d) => {
  const a = randInt(2, d === 1 ? 6 : 10);
  const minus = d > 1 && randInt(0, 1) === 1;
  const right = minus ? `(x − ${a})²` : `(x + ${a})²`;
  return pickOne(
    `Which is the factored form of ${trinomial(minus ? -2 * a : 2 * a, a * a)}?`,
    right,
    [minus ? `(x + ${a})²` : `(x − ${a})²`, `(x ${minus ? "−" : "+"} ${a * a})²`, `(x + ${a})(x − ${a})`],
    "Check: twice the number times x must give the middle term, and the number squared must give the last term.",
  );
};

const mentalDifference: Maker = (d) => {
  const base = pick(d === 1 ? [10, 20, 30] : [40, 50, 60, 70, 80]);
  const k = randInt(1, d === 1 ? 3 : 6);
  const prod = (base + k) * (base - k);
  return num(`Use (a + b)(a − b) = a² − b² to find ${base + k} × ${base - k} in your head.`, prod, `${base + k} × ${base - k} = ${base}² − ${k}² = ${base * base} − ${k * k}.`, {
    step: k,
    min: 1,
    extra: [base * base, base * base + k * k, base * base - k],
  });
};

const mentalSquare: Maker = (d) => {
  const base = pick(d === 1 ? [10, 20, 30] : [40, 50, 60, 70, 80]);
  const k = randInt(1, d === 1 ? 3 : 5);
  const n = base + k;
  return num(`Use (a + b)² = a² + 2ab + b² to find ${n}² in your head. Think of ${n} as ${base} + ${k}.`, n * n, `${base}² + 2 × ${base} × ${k} + ${k}² = ${base * base} + ${2 * base * k} + ${k * k}.`, {
    step: k * 2,
    min: 1,
    extra: [base * base + k * k, base * base + base * k + k * k],
  });
};

const POLY_IDENTITIES = mathUnit({
  id: "pa-g9-polynomial-identities",
  title: "Polynomial Identities",
  emoji: "🧩",
  blurb: "Special products and shortcuts",
  parentNote:
    "Practises PA Core CC.2.2.HS.D.5: using polynomial identities, such as (x + a)² = x² + 2ax + a² and (x + a)(x − a) = x² − a², to multiply, to factor and to do arithmetic in your head. Ask your child to find 49 × 51 without a calculator.",
  codes: "CC.2.2.HS.D.5",
  text: "using the identities for the square of a binomial and the difference of two squares to expand, factor and compute",
  makers: [expandSquare, expandDifference, factorDifference, factorPerfectSquare, mentalDifference, mentalSquare],
});

// ---------- Probability rules ----------


const independentBoth: Maker = (d) => {
  const faces = d === 1 ? 6 : pick([6, 8]);
  const target = randInt(1, faces);
  return fracChoice(
    `A fair coin is flipped and a fair ${faces}-sided die is rolled. What is the probability of heads and a ${target}?`,
    [1, 2 * faces],
    [[1, 2 + faces], [1, faces], [1, 2], [2, faces + 2]],
    "The flip and the roll do not affect each other. Multiply: 1/2 × 1/" + faces + ".",
  );
};

const eitherOr: Maker = (d) => {
  const n = d === 1 ? 6 : pick([8, 10, 12]);
  const a = randInt(1, 2);
  const b = randInt(1, 2);
  return fracChoice(
    `A fair ${n}-sided die is rolled. What is the probability of getting ${a === 1 ? "a 1" : "a 1 or a 2"} or ${b === 1 ? "a 3" : "a 3 or a 4"}?`,
    [a + b, n],
    [[a * b, n], [a + b, n * 2], [(a + b) * 2, n], [a + b + 1, n]],
    `These outcomes cannot happen together, so add their probabilities: ${a}/${n} + ${b}/${n}.`,
  );
};

const complement: Maker = (d) => {
  const den = pick(d === 1 ? [4, 5, 10] : [6, 8, 12, 20]);
  const k = randInt(1, den - 1);
  return fracChoice(
    `The probability that it rains tomorrow is ${frac(k, den)}. What is the probability that it does not rain?`,
    [den - k, den],
    [[k, den], [den - k, den + 1], [1, den], [den - k + 1, den]],
    `"Rain" and "no rain" together make 1. Compute 1 − ${frac(k, den)}.`,
  );
};

const conditionalTable: Maker = (d) => {
  const a = randInt(2, 6) * (d === 1 ? 2 : 3);
  const b = randInt(2, 6) * 2;
  const c = randInt(2, 6) * (d === 1 ? 2 : 3);
  const e = randInt(2, 6) * 2;
  const [topic, yes, no, phrase] = pick([
    ["sport", "Plays a sport", "No sport", "plays a sport"],
    ["pets", "Has a pet", "No pet", "has a pet"],
    ["how they get to school", "Walks", "Rides the bus", "walks to school"],
  ] as const);
  const right: [number, number] = [a, a + b];
  const wrong = ([[a, a + b + c + e], [a, a + c], [b, a + b], [a + c, a + b + c + e]] as [number, number][]).filter((w) => w[0] / w[1] !== a / (a + b));
  return fracChoice(
    `A survey sorted students by grade and by ${topic}. A student from Grade 9 is picked. What is the probability the student ${phrase}?`,
    right,
    wrong,
    "Only look at the Grade 9 row. Divide the Grade 9 students in that group by all the Grade 9 students.",
    frac,
    { type: "table", title: "Survey results", headers: ["Grade", yes, no], rows: [["Grade 9", a, b], ["Grade 10", c, e]] },
  );
};

const streak: Maker = (d) => {
  const n = randInt(3, d === 1 ? 4 : 6);
  return pickOne(
    `A fair coin landed on heads ${n} times in a row. What is the probability that the next flip is heads?`,
    "1/2",
    [`1/${2 ** (n + 1)}`, "0", `1/${n + 1}`],
    "Every flip is a new random event. Past flips do not change the next one.",
  );
};

const independence: Maker = () => {
  const a = pick([2, 3, 4, 5]);
  const b = pick([2, 3, 4, 5]);
  const independent = randInt(0, 1) === 1;
  const joint = independent ? frac(1, a * b) : frac(2, a * b);
  const yes = "Yes, P(A and B) = P(A) × P(B)";
  const no = "No, P(A and B) is not P(A) × P(B)";
  return pickOne(
    `P(A) = 1/${a}, P(B) = 1/${b} and P(A and B) = ${joint}. Are A and B independent?`,
    independent ? yes : no,
    [independent ? no : yes],
    `Events are independent when P(A and B) equals P(A) × P(B). Here 1/${a} × 1/${b} = ${frac(1, a * b)}.`,
  );
};

const simulate: Maker = () => {
  const target = pick([
    ["1/3", "a spinner with 3 equal sections, 1 marked", ["a coin flip", "a spinner with 4 equal sections, 1 marked", "a six-sided die with 1 face marked"]],
    ["1/4", "a spinner with 4 equal sections, 1 marked", ["a coin flip", "a spinner with 3 equal sections, 1 marked", "a six-sided die with 1 face marked"]],
    ["1/6", "a six-sided die with 1 face marked", ["a coin flip", "a spinner with 4 equal sections, 1 marked", "a spinner with 3 equal sections, 1 marked"]],
    ["1/2", "a coin flip", ["a six-sided die with 1 face marked", "a spinner with 4 equal sections, 1 marked", "a spinner with 3 equal sections, 1 marked"]],
  ] as const);
  return pickOne(
    `You want to simulate a random event whose probability is ${target[0]}. Which tool matches?`,
    target[1],
    shuffle([...target[2]]),
    "Choose the tool where the chance of the marked result is the same as the probability you want.",
  );
};

const PROBABILITY = mathUnit({
  id: "pa-g9-probability-rules",
  title: "Rules of Probability",
  emoji: "🎲",
  blurb: "Independent and compound events",
  parentNote:
    "Practises PA Core CC.2.4.HS.B.4, B.6 and B.7: random processes and simulations, independent events, conditional probability from a two-way table, and the addition, multiplication and complement rules. Play a game with dice or coins and ask your child to predict the chance of two things happening together.",
  codes: "CC.2.4.HS.B.4; CC.2.4.HS.B.6; CC.2.4.HS.B.7",
  text: "random processes, independence and conditional probability, and the rules for the probability of compound events",
  makers: [independentBoth, eitherOr, complement, conditionalTable, streak, independence, simulate],
});


const STUDY_DESIGN = bankUnit({
  id: "pa-g9-study-design",
  title: "What Can a Study Tell Us?",
  emoji: "📊",
  blurb: "Surveys, experiments and observational studies",
  parentNote: "Compare study designs and choose conclusions that the sampling, measurements and results support.",
  standards: ["CC.2.4.HS.B.5", "making inferences and justifying conclusions from surveys, experiments and observational studies"],
  items: [
    ["Students poll only the chess club about school clubs. Who did the survey represent?", "the chess club members who replied", ["all students at the school", "all students who join any club", "all students who play sports"], "The survey leaves out other groups."],
    ["Which sample best estimates how the whole school travels there?", "a random sample from the school roster", ["the first ten students to get off a bus", "students at the bike rack", "students waiting at one bus stop"], "The roster gives students with different travel habits a chance to be picked."],
    ["Most replies to an optional lunch poll come from one grade. What should you check?", "whether other grades would answer differently", ["whether the replies were typed in black", "whether the lunch room has windows", "whether the poll has a title"], "A group with few replies might have different preferences."],
    ["Which survey question avoids pushing people toward one answer?", "How often do you use the park?", ["Why do you love our park?", "Don't you think we need a nicer park?", "Why is our park such a waste?"], "The first question does not assume an opinion."],
    ["A survey finds that 60 of 100 randomly selected students bring lunch. What can you estimate?", "about 60% of the school brings lunch", ["exactly 60 students in the whole school bring lunch", "bringing lunch causes good grades", "no other student brings lunch"], "The sample proportion estimates the school proportion."],
    ["Two random samples favor a club by 51% and 54%. Why might the results differ?", "the samples contain different students", ["one result must be made up", "a random survey gives the same result every time", "the percentages cannot both exceed 50%"], "Random samples can vary."],
    ["Researchers record the trees and summer temperatures on city streets. What kind of study is this?", "observational study", ["randomized experiment", "simulation with dice", "census of residents"], "They record existing conditions without assigning any change."],
    ["Researchers randomly give some plants fertilizer and others none. What kind of study is this?", "randomized experiment", ["voluntary survey", "observational study", "historical record"], "The researchers assign the treatment."],
    ["What should stay the same in a test of two plant lights?", "the amount of water each plant gets", ["the type of light assigned", "the height measured after the test", "the final amount of growth"], "Changing only the light helps isolate its effect."],
    ["Plants with a new soil get more water and grow more. Why is the result unclear?", "water and soil changed together", ["plants cannot be measured", "soil cannot affect growth", "plants always grow by the same amount"], "Either change might explain the growth."],
    ["Why randomly assign plants to watering schedules?", "to reduce systematic differences between the groups", ["to guarantee the same height at the end", "to make every plant get both schedules", "to ensure the taller plants get more water"], "Random assignment helps make the groups comparable.", true],
    ["A seed test uses one treated seed and one untreated seed. What would make its result more reliable?", "repeat it with more seeds in both groups", ["measure each seed twice at the start only", "remove the untreated group", "use a different ruler for each seed"], "One seed in each group might be unusual."],
    ["Students who study more tend to earn higher scores. What does this observation support?", "study time and scores are associated", ["study time is the only cause of high scores", "every extra minute adds one point", "studying guarantees a top score"], "Observing a pattern leaves other explanations possible."],
    ["People with garden plots walk more in a survey. What else might explain the difference?", "people who already walk more may choose to garden", ["the garden made all residents stop driving", "a survey measures only temperature", "walking is identical for both groups"], "People can choose groups based on behaviors they already have.", true],
    ["How could researchers test if a reminder raises return rates for library books?", "randomly send reminders to some borrowers and compare return rates", ["ask the librarian to guess which books will return", "send reminders only to borrowers who always return books", "count books on shelves without tracking due dates"], "Random assignment makes a fairer comparison."],
    ["A survey emails a random sample, but few selected students respond. What is the main concern?", "responders may differ from students who did not respond", ["the email makes every answer false", "a sample must always include everyone", "random selection prevents missing replies"], "A random invitation does not guarantee representative replies.", true],
    ["Which result supports a claim that a new study method helps under these test conditions?", "randomly assigned users scored higher than the comparison group", ["the highest scorer picked the method", "most students liked the name of the method", "the instructor preferred the new worksheet"], "Compare results from groups formed by random assignment.", true],
    ["One town tests a new bus route. Which conclusion goes furthest beyond the evidence?", "the route will work equally well in every town", ["ridership rose in the town during the test", "more towns could be studied", "the test concerned one town"], "Cities can differ in ways that change the result."],
    ["To study how often houses recycle, researchers check the same five houses every week. What limits the conclusion?", "five houses may not represent the whole town", ["multiple weeks always ruin a study", "the homes are observed more than once", "recycling cannot be observed"], "Repeated observations do not make the sample more representative.", true],
    ["One team measures melting ice in grams and another uses 'small' or 'large.' Which makes numerical comparisons easier?", "measuring the mass in grams", ["using different labels for each trial", "using only 'large' or 'small'", "recording no measurement until the end"], "A common unit lets you compare amounts."],
    ["Students want to know whether a game improves recall. What should both groups do afterward?", "take the same memory test", ["take tests at different levels", "choose their favorite questions", "compare how fun the room looks"], "Use the same measure for both groups."],
    ["An ad says most residents agree, based on a poll of its own customers. What is missing?", "a sample that represents residents beyond its customers", ["the logo on the poll", "the color of the poll form", "a longer name for the company"], "Its customers might not share the views of other residents."],
    ["Two randomly assigned groups score almost the same in a small test. Which conclusion is justified?", "this test found little difference", ["the methods always perform identically", "the newer method must be better", "nobody should run another test"], "A small study might miss a real difference.", true],
    ["Half the students leave an experiment halfway through. What should researchers ask?", "whether those who left differ from those who stayed", ["whether the room had a clock", "whether every student used the same pencil color", "whether the charts have a title"], "Leaving the study can affect which results are recorded.", true],
  ],
});

export const UNITS: Unit[] = [POLY_IDENTITIES, PROBABILITY, STUDY_DESIGN];
/** Put the own units before the planned ones. */
export const FIRST = false;
