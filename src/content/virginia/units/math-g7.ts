import { fromBank, type BankItem } from "../../bank";
import { pick, randInt, sample, shuffle } from "../../random";
import type { Question } from "../../types";
import { num, pickOne, sup } from "../../washington/units/math-kit";
import { UNITS as FLORIDA_MATH_8 } from "../../florida/units/math-g8";
import { from, localCopy, mixUnit, type Difficulty } from "./kit";

// Dilations in the coordinate plane (7.MG.4): Florida's dilations unit, with coordinate items.
export const DILATIONS_7 = localCopy(
  from(FLORIDA_MATH_8, "fl-g8-dilations"),
  "va-g7-dilations",
  ["7.MG.4", "applying dilations of polygons in the coordinate plane"],
  [
    ["Triangle ABC has A(2, 4). It is dilated about the origin by a scale factor of 3. Where is A′?", "(6, 12)", ["(5, 7)", "(2, 12)"], "Multiply both coordinates by 3."],
    ["Point P(8, −6) is dilated about the origin by a scale factor of 1/2. Where is P′?", "(4, −3)", ["(16, −12)", "(4, 3)"], "Multiply both coordinates by 1/2."],
    ["Square ABCD has sides of 4 units. After a dilation with scale factor 2.5, how long is each side?", "10 units", ["6.5 units", "8 units"], "4 × 2.5 = 10."],
    ["After a dilation, are the angles of a polygon the same?", "Yes, the angles stay the same", ["No, they get bigger", "Only the right angles stay the same"], "A dilation changes size, not shape, so angle measures don't change."],
    ["Point Q(3, 5) moves to Q′(9, 15) in a dilation about the origin. What is the scale factor?", "3", ["6", "1/3"], "9 ÷ 3 = 3 and 15 ÷ 5 = 3."],
    ["A rectangle with vertices (0, 0), (4, 0), (4, 2) and (0, 2) is dilated about the origin by a scale factor of 1/2. What are the new vertices?", "(0, 0), (2, 0), (2, 1), (0, 1)", ["(0, 0), (8, 0), (8, 4), (0, 4)", "(0, 0), (2, 0), (2, 2), (0, 2)"], "Halve every coordinate.", true],
  ],
  { title: "Dilations", blurb: "Enlarge and shrink figures on a grid", parentNote: "Enlarging and shrinking polygons in the coordinate plane by a scale factor, finding the image of each vertex, and finding the scale factor from a figure and its image. Look at a photo and its enlargement to find the factor." },
);

// ---------------------------------------------------------------------------------------------------------------
// Powers of ten and scientific notation (7.NS.1). A number is two significant digits m (11 to 99, not a multiple of
// 10) times 10^e, so the standard form is built from digits and never goes through floating point.

const commas = (digits: string) => digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/** m × 10^e in standard form ("45,000", "0.0072"). */
function standard(m: number, e: number): string {
  const s = String(m);
  if (e >= 0) return commas(s + "0".repeat(e));
  const k = -e;
  return k < s.length ? `${s.slice(0, s.length - k)}.${s.slice(s.length - k)}` : `0.${"0".repeat(k - s.length)}${s}`;
}

/** m × 10^e in scientific notation ("4.5 × 10⁴"). */
const sci = (m: number, e: number) => `${m / 10} × 10${sup(e + 1)}`;

const mantissa = () => {
  const m = randInt(11, 99);
  return m % 10 === 0 ? m + 1 : m;
};

function powerOfTen(d: Difficulty): Question {
  const e = d === 3 && pick([true, false]) ? -randInt(1, 4) : randInt(2, 7);
  const value = (p: number) => (p >= 0 ? commas(`1${"0".repeat(p)}`) : `0.${"0".repeat(-p - 1)}1`);
  return pickOne(
    `What is 10${sup(e)} in standard form?`,
    value(e),
    [value(e + 1), value(e - 1), e > 0 ? String(10 * e) : `−${commas(`1${"0".repeat(-e)}`)}`],
    e > 0 ? `10${sup(e)} is 1 followed by ${e} zeros.` : `A negative exponent means dividing: 10${sup(e)} = 1 ÷ 10${sup(-e)}. The 1 is ${-e} places right of the decimal point.`,
  );
}

function toStandard(d: Difficulty): Question {
  const m = mantissa();
  const e = d === 3 && pick([true, false]) ? -randInt(3, 5) : randInt(2, 7);
  return pickOne(
    `Which is ${sci(m, e)} in standard form?`,
    standard(m, e),
    [standard(m, e + 1), standard(m, e - 1), standard(m, e + 2)],
    e + 1 >= 0 ? `Multiply ${m / 10} by 10${sup(e + 1)}: move the decimal point ${e + 1} places right.` : `Move the decimal point in ${m / 10} ${-(e + 1)} places left.`,
  );
}

function toScientific(d: Difficulty): Question {
  const m = mantissa();
  const e = d === 3 && pick([true, false]) ? -randInt(3, 5) : randInt(2, 7);
  return pickOne(
    `Which shows ${standard(m, e)} in scientific notation?`,
    sci(m, e),
    [sci(m, e - 1), sci(m, e + 1), `${m} × 10${sup(e)}`],
    "In scientific notation the first factor is at least 1 and less than 10. Count how many places the decimal point moves.",
  );
}

/** Two or three different numbers in scientific notation, as [m, e] pairs. */
function distinct(count: number, d: Difficulty): [number, number][] {
  const out: [number, number][] = [];
  while (out.length < count) {
    const m = mantissa();
    const e = randInt(d === 1 ? 3 : 2, d === 1 ? 5 : 8);
    if (!out.some(([a, b]) => a * 10 ** b === m * 10 ** e)) out.push([m, e]);
  }
  return out;
}

function compare(d: Difficulty): Question {
  const [[m1, e1], [m2]] = distinct(2, d);
  // Half the time the larger first factor has the smaller power, so the exponent has to be read first.
  const e2 = pick([e1, e1 + 1, e1 - 1]);
  const a = m1 * 10 ** e1;
  const b = m2 * 10 ** e2;
  if (a === b) return compare(d);
  const bigger = a > b ? sci(m1, e1) : sci(m2, e2);
  const smaller = a > b ? sci(m2, e2) : sci(m1, e1);
  return pickOne(`Which number is greater: ${sci(m1, e1)} or ${sci(m2, e2)}?`, bigger, [smaller, "They are equal"], "Compare the powers of ten first. If they match, compare the first factors.");
}

function order(d: Difficulty): Question {
  const nums = distinct(3, d);
  const sorted = [...nums].sort((x, y) => x[0] * 10 ** x[1] - y[0] * 10 ** y[1]);
  const show = (list: [number, number][]) => list.map(([m, e]) => sci(m, e)).join(", ");
  const wrong = shuffle([[...sorted].reverse(), [...nums].sort((x, y) => x[0] - y[0]), [sorted[1], sorted[0], sorted[2]], [sorted[0], sorted[2], sorted[1]]]);
  return pickOne(`Which list is in order from least to greatest?`, show(sorted), wrong.map(show), "Sort by the power of ten first, then by the first factor when the powers match.");
}

export const SCIENTIFIC_NOTATION_7 = mixUnit({
  id: "va-g7-scientific-notation",
  title: "Scientific Notation",
  emoji: "🔬",
  blurb: "Powers of ten, and very big and very small numbers.",
  parentNote: "Writing powers of ten, including negative exponents, in standard form, moving between standard form and scientific notation, and comparing and ordering numbers written in scientific notation.",
  standards: ["7.NS.1", "powers of ten, and comparing and ordering numbers in scientific notation"],
  make: (d) => [powerOfTen(d), powerOfTen(d), toStandard(d), toStandard(d), toScientific(d), toScientific(d), compare(d), order(d)],
});

// ---------------------------------------------------------------------------------------------------------------
// Square roots and perfect squares (7.NS.3).

function rootOf(d: Difficulty): Question {
  const n = randInt(2, d === 1 ? 10 : 20);
  return num(`What is √${n * n}?`, n, `Which whole number times itself makes ${n * n}?`, { extra: [n * 2, Math.round((n * n) / 2)], min: 1 });
}

function between(d: Difficulty): Question {
  const n = randInt(2, d === 1 ? 9 : 15);
  const x = randInt(n * n + 1, (n + 1) * (n + 1) - 1);
  return pickOne(
    `√${x} is between which two whole numbers?`,
    `${n} and ${n + 1}`,
    [`${n - 1} and ${n}`, `${n + 1} and ${n + 2}`, `${Math.floor(x / 2) - 1} and ${Math.floor(x / 2)}`],
    `${n}² = ${n * n} and ${n + 1}² = ${(n + 1) * (n + 1)}, and ${x} is between them.`,
  );
}

function isPerfect(d: Difficulty): Question {
  const squares = sample([4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 289, 324, 361, 400].filter((s) => d !== 1 || s <= 100), 1);
  const others = sample([8, 12, 18, 20, 24, 27, 32, 40, 45, 50, 60, 72, 80, 90, 99, 125, 150, 200].filter((s) => d !== 1 || s <= 100), 3);
  return pickOne("Which number is a perfect square?", String(squares[0]), others.map(String), "A perfect square is a whole number times itself, like 6 × 6 = 36.");
}

function squareSide(d: Difficulty): Question {
  const n = randInt(3, d === 1 ? 10 : 20);
  const unit = pick(["feet", "meters", "inches"]);
  return num(`A square garden has an area of ${n * n} square ${unit}. How long is each side, in ${unit}?`, n, `The side length is the square root of the area: √${n * n}.`, { extra: [Math.round((n * n) / 4), n * 2], min: 1 });
}

const ROOT_IDEAS: BankItem[] = [
  { prompt: "Why is 49 called a perfect square?", right: "Because 7 × 7 = 49", wrong: ["Because 49 is odd", "Because 49 ÷ 2 is a whole number"], hint: "A perfect square is a whole number times itself." },
  { prompt: "A square has an area of 64 square units. What does √64 tell you?", right: "The length of one side", wrong: ["The perimeter of the square", "Half the area"], hint: "Side × side = area, so the side is the square root of the area." },
  { prompt: "Which is the positive square root of 144?", right: "12", wrong: ["72", "14"], hint: "12 × 12 = 144." },
  { prompt: "Is √50 a whole number?", right: "No, it is between 7 and 8", wrong: ["Yes, it is 25", "Yes, it is 5"], hint: "7² = 49 and 8² = 64, so √50 is a little more than 7." },
];

export const SQUARE_ROOTS_7 = mixUnit({
  id: "va-g7-square-roots",
  title: "Square Roots and Perfect Squares",
  emoji: "🟩",
  blurb: "Perfect squares and the square roots that undo them.",
  parentNote: "Recognizing perfect squares, finding their positive square roots, linking a square's area to its side length, and naming the two whole numbers a square root lies between.",
  standards: ["7.NS.3", "the relationship between square roots and perfect squares"],
  make: (d) => [rootOf(d), rootOf(d), between(d), between(d), isPerfect(d), squareSide(d), ...fromBank(ROOT_IDEAS, 2)],
});

// ---------------------------------------------------------------------------------------------------------------
// Quadrilaterals (7.MG.3): properties, missing angles and missing sides. Names are used inclusively (a square is a
// rectangle and a rhombus); no question depends on how a trapezoid is defined.

function fourthAngle(d: Difficulty): Question {
  const step = d === 1 ? 10 : 5;
  const angles = [0, 1, 2].map(() => randInt(60 / step, 150 / step) * step);
  const fourth = 360 - angles.reduce((s, a) => s + a, 0);
  if (fourth < 30 || fourth > 170) return fourthAngle(d);
  return num(`Three angles of a quadrilateral measure ${angles.join("°, ")}°. What is the fourth angle?`, fourth, `The angles of any quadrilateral add up to 360°. Subtract: 360 − ${angles.join(" − ")}.`, { step, extra: [Math.abs(180 - fourth)] });
}

function parallelogramAngle(): Question {
  const a = randInt(10, 34) * 5;
  if (a === 90) return parallelogramAngle();
  return pick([true, false])
    ? num(`One angle of a parallelogram is ${a}°. What is the angle next to it (they share a side)?`, 180 - a, "Angles next to each other in a parallelogram add up to 180°.", { step: 5, extra: [a, 360 - a] })
    : num(`One angle of a parallelogram is ${a}°. What is the angle opposite it?`, a, "Opposite angles of a parallelogram are equal.", { step: 5, extra: [180 - a, 360 - a] });
}

function missingSide(d: Difficulty): Question {
  const unit = pick(["cm", "in.", "ft", "m"]);
  const kind = pick(["rectangle", "parallelogram", "rhombus", "square"] as const);
  if (kind === "rhombus" || kind === "square") {
    const s = randInt(3, d === 1 ? 12 : 30);
    return num(`A ${kind} has a perimeter of ${4 * s} ${unit}. How long is each side, in ${unit}?`, s, `All four sides of a ${kind} are equal, so divide the perimeter by 4.`, { extra: [2 * s, 4 * s / 2 + 1], min: 1 });
  }
  const a = randInt(4, d === 1 ? 15 : 40);
  const b = randInt(2, a - 1);
  return num(
    `A ${kind} has a perimeter of ${2 * (a + b)} ${unit}. One side is ${a} ${unit}. How long is a side next to it, in ${unit}?`,
    b,
    `Opposite sides of a ${kind} are equal. Half the perimeter is ${a + b}, so the other side is ${a + b} − ${a}.`,
    { extra: [2 * (a + b) - a, a + b], min: 1 },
  );
}

const QUAD_FACTS: BankItem[] = [
  { prompt: "Which quadrilateral always has four equal sides?", right: "rhombus", wrong: ["rectangle", "parallelogram", "kite"], hint: "A rhombus has four congruent sides. A square is a special rhombus." },
  { prompt: "Which quadrilateral always has four right angles?", right: "rectangle", wrong: ["rhombus", "kite", "parallelogram"], hint: "A rectangle has four right angles. A square is a special rectangle." },
  { prompt: "Which is always true about a square?", right: "It is both a rectangle and a rhombus", wrong: ["It is a rectangle but not a rhombus", "It is a rhombus but not a parallelogram"], hint: "A square has four right angles and four equal sides." },
  { prompt: "Is every rectangle a square?", right: "No, its sides do not have to be equal", wrong: ["Yes, always", "Only if it has four right angles"], hint: "A rectangle needs right angles. A square also needs four equal sides." },
  { prompt: "In a parallelogram, which is always true?", right: "Opposite sides are parallel and equal", wrong: ["All four angles are right angles", "All four sides are equal"], hint: "That is what makes it a parallelogram; right angles and equal sides are extras." },
  { prompt: "A kite has which kind of sides?", right: "Two pairs of equal sides that are next to each other", wrong: ["Two pairs of equal sides opposite each other", "Four equal sides always"], hint: "In a kite, the equal sides meet at a vertex." },
  { prompt: "The diagonals of a rectangle are always…", right: "equal in length", wrong: ["perpendicular", "different lengths"], hint: "Draw both diagonals of a long rectangle; they match in length but don't cross at right angles." },
  { prompt: "The diagonals of a rhombus always cross at…", right: "right angles", wrong: ["a 45° angle", "the same angle as the rhombus's corners"], hint: "A rhombus's diagonals are perpendicular and cut each other in half." },
  { prompt: "What do the four angles of any quadrilateral add up to?", right: "360°", wrong: ["180°", "90°", "540°"], hint: "A diagonal splits a quadrilateral into two triangles: 180° + 180°." },
  { prompt: "How is a rhombus like a rectangle?", right: "Both are parallelograms", wrong: ["Both always have four right angles", "Both always have four equal sides"], hint: "Each has two pairs of parallel sides." },
];

export const QUADRILATERALS_7 = mixUnit({
  id: "va-g7-quadrilaterals",
  title: "Quadrilaterals",
  emoji: "🔷",
  blurb: "Compare quadrilaterals and find missing sides and angles.",
  parentNote: "Comparing parallelograms, rectangles, rhombi, squares and kites by their sides, angles and diagonals, and using those properties to find missing side lengths and angle measures.",
  standards: ["7.MG.3", "comparing quadrilaterals by their properties and finding unknown sides and angles"],
  make: (d) => [fourthAngle(d), fourthAngle(d), parallelogramAngle(), parallelogramAngle(), missingSide(d), missingSide(d), ...fromBank(QUAD_FACTS, 2)],
});
