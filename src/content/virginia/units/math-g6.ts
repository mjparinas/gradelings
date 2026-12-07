import { fromBank, type BankItem } from "../../bank";
import { pick, randInt } from "../../random";
import type { Question } from "../../types";
import { fmt, num, typed } from "../../washington/units/math-kit";
import { UNITS as FLORIDA_MATH_6 } from "../../florida/units/math-g6";
import { from, localCopy, mixUnit, type Difficulty } from "./kit";

// Multiplying and dividing integers (6.CE.2): Florida's unit, with Virginia word problems.
export const MULTIPLY_INTEGERS_6 = localCopy(
  from(FLORIDA_MATH_6, "fl-g6-multiply-integers"),
  "va-g6-multiply-integers",
  ["6.CE.2", "multiplying and dividing integers, including in context"],
  [
    ["The temperature fell 3 degrees each hour for 5 hours. What was the total change in temperature?", "−15 degrees", ["15 degrees", "−8 degrees"], "A fall is negative: 5 × (−3) = −15."],
    ["A submarine went down 120 feet in 4 equal steps. What was the change in depth for each step?", "−30 feet", ["30 feet", "−480 feet"], "Down is negative: −120 ÷ 4 = −30."],
    ["What is (−6) × (−7)?", "42", ["−42", "−13"], "Two negatives multiply to a positive."],
    ["What is (−48) ÷ (−8)?", "6", ["−6", "−56"], "Same signs divide to a positive."],
    ["A stock lost $4 a day for 6 days. What was the total change in its price?", "−$24", ["$24", "−$10"], "6 × (−4) = −24."],
    ["Which product is positive?", "(−2) × (−9)", ["(−2) × 9", "2 × (−9)"], "Same signs give a positive product."],
  ],
  { parentNote: "Multiplying and dividing positive and negative whole numbers, and using them for changes like falling temperatures and depths below the surface. Two numbers with the same sign give a positive answer, and different signs give a negative answer." },
);

// Circles (6.MG.1): radius, diameter, circumference and area, with 3.14 for π. Answers are rounded to hundredths.

const PI = 3.14;
const round2 = (n: number) => Math.round(n * 100) / 100;
const UNITS = ["inches", "feet", "centimeters", "meters"] as const;

function radiusDiameter(d: Difficulty): Question {
  const unit = pick(UNITS);
  const r = randInt(2, d === 1 ? 12 : 40);
  return pick([true, false])
    ? num(`A circle has a radius of ${r} ${unit}. What is its diameter, in ${unit}?`, 2 * r, "The diameter goes all the way across through the center, so it is twice the radius.", { extra: [r / 2, r + 2] })
    : num(`A circle has a diameter of ${2 * r} ${unit}. What is its radius, in ${unit}?`, r, "The radius goes from the center to the edge, so it is half the diameter.", { extra: [4 * r, 2 * r + 2] });
}

function circumference(d: Difficulty): Question {
  const unit = pick(UNITS);
  const useDiameter = pick([true, false]);
  const r = randInt(2, d === 1 ? 10 : 25);
  const c = round2(2 * PI * r);
  const given = useDiameter ? `a diameter of ${2 * r}` : `a radius of ${r}`;
  return num(
    `A circle has ${given} ${unit}. Using 3.14 for π, what is its circumference, in ${unit}?`,
    c,
    useDiameter ? `C = πd = 3.14 × ${2 * r}.` : `C = 2πr = 2 × 3.14 × ${r}.`,
    { extra: [round2(PI * r), round2(PI * r * r), round2(4 * PI * r)], label: fmt },
  );
}

function area(d: Difficulty): Question {
  const unit = pick(UNITS);
  const r = randInt(2, d === 1 ? 8 : 15);
  const a = round2(PI * r * r);
  const fromDiameter = d === 3 && pick([true, false]);
  return num(
    `A circle has ${fromDiameter ? `a diameter of ${2 * r}` : `a radius of ${r}`} ${unit}. Using 3.14 for π, what is its area, in square ${unit}?`,
    a,
    `A = πr² = 3.14 × ${r} × ${r}.${fromDiameter ? ` First halve the diameter to get the radius, ${r}.` : ""}`,
    { extra: [round2(2 * PI * r), round2(PI * 4 * r * r), round2(PI * r)], label: fmt },
  );
}

function context(d: Difficulty): Question {
  const r = randInt(d === 1 ? 2 : 5, d === 1 ? 10 : 30);
  const [prompt, answer, hint] = pick([
    [`A round table has a radius of ${r} inches. How many inches of trim go once around its edge? Use 3.14 for π.`, round2(2 * PI * r), `Around the edge is the circumference: 2 × 3.14 × ${r}.`],
    [`A circular rug has a radius of ${r} feet. How many square feet of floor does it cover? Use 3.14 for π.`, round2(PI * r * r), `Covering the floor is the area: 3.14 × ${r} × ${r}.`],
    [`A bike wheel has a diameter of ${2 * r} inches. How far does the bike roll in one full turn, in inches? Use 3.14 for π.`, round2(PI * 2 * r), `One turn rolls the circumference: 3.14 × ${2 * r}.`],
  ] as const);
  return typed(prompt, answer, hint, { keypad: "decimal" });
}

const CIRCLE_PARTS: BankItem[] = [
  { prompt: "What is the radius of a circle?", right: "The distance from the center to any point on the circle", wrong: ["The distance all the way across the circle", "The distance around the circle"], hint: "Radius starts at the center." },
  { prompt: "What is the circumference of a circle?", right: "The distance around the circle", wrong: ["The space inside the circle", "Half the distance across"], hint: "Think of the circle's perimeter." },
  { prompt: "What is a chord of a circle?", right: "A segment with both endpoints on the circle", wrong: ["A segment from the center to the circle", "The space inside the circle"], hint: "A chord joins two points on the circle. The longest chord is a diameter." },
  { prompt: "The circumference of any circle is about how many times its diameter?", right: "about 3.14 times", wrong: ["about 2 times", "about 6.28 times"], hint: "That ratio, circumference ÷ diameter, is π." },
  { prompt: "Which formula finds the area of a circle?", right: "A = πr²", wrong: ["A = 2πr", "A = πd"], hint: "Area is measured in square units, so the radius is squared." },
  { prompt: "A circle's area is measured in which kind of units?", right: "Square units, like square inches", wrong: ["Units of length, like inches", "Cubic units, like cubic inches"], hint: "Area counts the squares that fit inside." },
];

export const CIRCLES_6 = mixUnit({
  id: "va-g6-circles",
  title: "Circles",
  emoji: "⭕",
  blurb: "Radius, diameter, circumference and area.",
  parentNote: "Naming the parts of a circle and finding circumference and area with 3.14 for π, including word problems.",
  standards: ["6.MG.1", "identifying the parts of a circle and solving problems with circumference and area"],
  make: (d) => [radiusDiameter(d), circumference(d), circumference(d), area(d), area(d), context(d), context(d), ...fromBank(CIRCLE_PARTS, 1)],
});
