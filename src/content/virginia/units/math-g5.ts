import { PRIME_FACTORS_5 as CALIFORNIA_PRIME_FACTORS } from "../../california/units/math-g5";
import { fromBank, type BankItem } from "../../bank";
import { pick, randInt } from "../../random";
import type { Question } from "../../types";
import { pickOne, someone, typed } from "../../washington/units/math-kit";
import { UNITS as FLORIDA_MATH_7 } from "../../florida/units/math-g7";
import { from, localCopy, mixUnit, type Difficulty } from "./kit";

export const PRIME_FACTORS_5 = localCopy(
  CALIFORNIA_PRIME_FACTORS,
  "va-g5-prime-factors",
  ["5.NS.2", "identifying prime and composite numbers and finding prime factorizations up to 100"],
  [
    ["Which number is prime: 51, 53 or 55?", "53", ["51", "55"], "51 and 55 each have a factor other than 1 and themselves."],
    ["Which number is prime: 87, 91 or 97?", "97", ["87", "91"], "87 = 3 × 29 and 91 = 7 × 13. No prime up to 9 divides 97."],
    ["Which number is composite: 61, 67 or 69?", "69", ["61", "67"], "69 = 3 × 23, so it has more than two factors."],
    ["Which number is composite: 71, 73 or 77?", "77", ["71", "73"], "77 = 7 × 11. Both are factors other than 1 and 77."],
    ["What is the prime factorization of 54?", "2 × 3 × 3 × 3", ["2 × 27", "2 × 3 × 3"], "Split 54 into 2 × 27, then split 27 into three factors of 3."],
    ["What is the prime factorization of 60?", "2 × 2 × 3 × 5", ["6 × 10", "2 × 3 × 5"], "Start with 6 × 10 and split both factors into primes."],
    ["What is the prime factorization of 72?", "2 × 2 × 2 × 3 × 3", ["8 × 9", "2 × 2 × 3 × 3"], "8 = 2 × 2 × 2, and 9 = 3 × 3."],
    ["What is the prime factorization of 84?", "2 × 2 × 3 × 7", ["4 × 21", "2 × 3 × 7"], "4 = 2 × 2, and 21 = 3 × 7."],
    ["What is the prime factorization of 91?", "7 × 13", ["1 × 91", "3 × 31"], "91 = 7 × 13. Both factors are prime."],
    ["What is the prime factorization of 96?", "2 × 2 × 2 × 2 × 2 × 3", ["32 × 3", "2 × 2 × 2 × 2 × 3"], "Split 96 into 32 × 3. There are five factors of 2 in 32."],
    ["What is the prime factorization of 100?", "2 × 2 × 5 × 5", ["10 × 10", "2 × 5 × 5"], "100 = 10 × 10, and each 10 splits into 2 × 5."],
    ["Which prime factor is missing? 98 = 2 × 7 × ?", "7", ["2", "14"], "98 ÷ 14 = 7."],
  ],
  { parentNote: "Recognizing prime and composite numbers and using factor trees to write numbers through 100 as products of prime factors." },
);

// ---------------------------------------------------------------------------------------------------------------
// Sample spaces and the Fundamental Counting Principle (5.PS.3): Florida's sample space unit, with counting items.

export const SAMPLE_SPACE_5 = localCopy(
  from(FLORIDA_MATH_7, "fl-g7-sample-space"),
  "va-g5-sample-space",
  ["5.PS.3", "modeling a sample space and using the Fundamental Counting Principle"],
  [
    ["A lunch stand offers 3 sandwiches and 4 drinks. How many sandwich-and-drink meals are possible?", "12", ["7", "4", "16"], "Fundamental Counting Principle: 3 × 4."],
    ["You can wear 2 hats and 5 shirts. How many hat-and-shirt outfits are there?", "10", ["7", "25", "5"], "Multiply the number of choices: 2 × 5."],
    ["A coin is flipped twice. How many outcomes are in the sample space?", "4", ["2", "3", "6"], "HH, HT, TH, TT. Or 2 × 2."],
    ["A spinner has 4 equal parts and a number cube has 6 sides. How many outcomes are there if you use both once?", "24", ["10", "12", "36"], "4 × 6 = 24."],
    ["Which shows every outcome of flipping a coin and spinning a spinner with A and B?", "HA, HB, TA, TB", ["HA, TB", "H, T, A, B"], "Pair each coin outcome with each spinner outcome.", true],
    ["A pizza can have 1 of 3 crusts, 1 of 2 sauces and 1 of 4 toppings. How many different pizzas are possible?", "24", ["9", "12", "20"], "3 × 2 × 4 = 24.", true],
    ["What is the Fundamental Counting Principle used for?", "Counting all the outcomes by multiplying the choices", ["Adding the choices to find the outcomes", "Finding the most likely outcome"], "Multiply the number of choices for each part."],
    ["A tree diagram for flipping a coin and rolling a number cube has how many branches at the end?", "12", ["8", "6", "36"], "Each of the 2 coin branches splits into 6: 2 × 6.", true],
  ],
  {
    title: "Sample Space and Counting",
    blurb: "List every outcome, then count them",
    parentNote: "Listing every possible outcome with tree diagrams and tables, and counting outcomes by multiplying the number of choices (the Fundamental Counting Principle). Try counting the outfits you can make from a few shirts and pants.",
  },
);

// ---------------------------------------------------------------------------------------------------------------
// Variables in context (5.PFA.2).

const THINGS = [
  { letter: "s", plural: "stickers" },
  { letter: "b", plural: "books" },
  { letter: "c", plural: "cards" },
  { letter: "m", plural: "marbles" },
  { letter: "p", plural: "pencils" },
] as const;

function writeSum(d: Difficulty): Question {
  const { letter, plural } = pick(THINGS);
  const who = someone();
  const n = randInt(3, d === 1 ? 12 : 40);
  const more = pick([true, false]);
  return pickOne(
    `${who} has ${letter} ${plural}. ${more ? `A friend gives ${who} ${n} more.` : `${who} gives away ${n} of them.`} Which expression shows how many ${plural} ${who} has now?`,
    more ? `${letter} + ${n}` : `${letter} − ${n}`,
    more ? [`${letter} − ${n}`, `${n} × ${letter}`, `${letter} ÷ ${n}`] : [`${letter} + ${n}`, `${n} − ${letter}`, `${n} × ${letter}`],
    more ? "Getting more makes the amount bigger, so add." : "Giving some away takes them from the starting amount, so subtract from the variable.",
  );
}

function writeProduct(d: Difficulty): Question {
  const n = randInt(3, d === 1 ? 9 : 12);
  const [item, group, letter] = pick([
    ["pencils", "box", "b"],
    ["eggs", "carton", "c"],
    ["muffins", "tray", "t"],
    ["juice boxes", "pack", "p"],
  ] as const);
  return pickOne(
    `Each ${group} holds ${n} ${item}. Which expression shows the number of ${item} in ${letter} ${group}${group === "box" ? "es" : "s"}?`,
    `${n} × ${letter}`,
    [`${n} + ${letter}`, `${letter} ÷ ${n}`, `${letter} − ${n}`],
    `Each ${group} adds ${n} more, so multiply ${n} by the number of ${group}${group === "box" ? "es" : "s"}.`,
  );
}

function writeEquation(d: Difficulty): Question {
  const who = someone();
  const spent = randInt(4, d === 1 ? 15 : 45);
  const left = randInt(5, d === 1 ? 20 : 60);
  return pickOne(
    `${who} had m dollars, spent $${spent} on a game, and has $${left} left. Which equation fits the story?`,
    `m − ${spent} = ${left}`,
    [`m + ${spent} = ${left}`, `${spent} − m = ${left}`, `m × ${spent} = ${left}`],
    "Start with the unknown amount m, take away what was spent, and set it equal to what is left.",
  );
}

function evaluate(d: Difficulty): Question {
  const rate = randInt(2, d === 1 ? 6 : 12);
  const fee = d === 3 ? randInt(2, 10) : 0;
  const n = randInt(3, 12);
  const rule = fee ? `${rate} × n + ${fee}` : `${rate} × n`;
  return typed(
    `Tickets to a show cost ${rule} dollars for n tickets${fee ? ` (the $${fee} is a booking fee)` : ""}. How many dollars do ${n} tickets cost?`,
    rate * n + fee,
    `Put ${n} in place of n: ${rate} × ${n}${fee ? ` + ${fee}` : ""}.`,
  );
}

function solveMissing(d: Difficulty): Question {
  const a = randInt(3, d === 1 ? 10 : 25);
  const x = randInt(2, d === 1 ? 12 : 30);
  const total = a + x;
  return typed(`A shelf held some cans, c. After ${a} more cans were added, there were ${total}. If c + ${a} = ${total}, what is c?`, x, `What number plus ${a} makes ${total}? Try ${total} − ${a}.`);
}

const VARIABLE_IDEAS: BankItem[] = [
  { prompt: "In the expression 4 + n, what does the letter n stand for?", right: "A number we don't know or that can change", wrong: ["The number 14", "Always the number 1"], hint: "A variable is a letter that stands for an unknown number or a number that can change." },
  { prompt: "A ride costs $3 for each person, p. Which situation matches 3 × p?", right: "The cost for a group of p people", wrong: ["The cost for 3 people only", "The number of rides one person takes"], hint: "3 × p means 3 dollars for each of the p people." },
  { prompt: "Which expression means \"7 less than a number n\"?", right: "n − 7", wrong: ["7 − n", "n + 7"], hint: "\"Less than\" takes 7 away from the number." },
  { prompt: "Which expression means \"a number y divided into 4 equal groups\"?", right: "y ÷ 4", wrong: ["4 ÷ y", "y × 4"], hint: "Start with y and divide it by 4." },
  { prompt: "In the equation k + 5 = 12, what is the value of k?", right: "7", wrong: ["17", "5"], hint: "What number plus 5 makes 12?" },
  { prompt: "Lena saves d dollars every week. Which expression shows how much she saves in 6 weeks?", right: "6 × d", wrong: ["6 + d", "d − 6"], hint: "She saves d dollars six times." },
];

export const VARIABLES_5 = mixUnit({
  id: "va-g5-variables",
  title: "Variables in Stories",
  emoji: "🔤",
  blurb: "Use a letter for a number you don't know.",
  parentNote: "Using a letter as a variable for an unknown or changing amount, writing expressions and equations for word problems, and finding a value.",
  standards: ["5.PFA.2", "investigating and using variables in contextual problems"],
  make: (d) => [writeSum(d), writeProduct(d), writeEquation(d), evaluate(d), evaluate(d), solveMissing(d), ...fromBank(VARIABLE_IDEAS, 2)],
});
