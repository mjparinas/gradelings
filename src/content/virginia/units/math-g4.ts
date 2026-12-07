import { chance, pick, randInt, sample, shuffle } from "../../random";
import type { Question } from "../../types";
import { fmt, num, pickOne, someone, typed } from "../../washington/units/math-kit";
import { UNITS as FLORIDA_MATH_5 } from "../../florida/units/math-g5";
import { from, localCopy, mixUnit, type Difficulty } from "./kit";

const clock = (minutes: number) => {
  const hour = Math.floor(minutes / 60);
  return `${hour % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${hour < 12 ? "a.m." : "p.m."}`;
};

const startTime = () => randInt(8 * 12, 15 * 12) * 5;
const duration = (d: Difficulty) => randInt(d === 1 ? 4 : 10, d === 1 ? 11 : 30) * 5;
const activities = ["The bike ride", "The soccer game", "The movie", "Art class", "The museum visit"];

function elapsed(d: Difficulty): Question {
  const start = startTime();
  const length = duration(d);
  return num(`${pick(activities)} runs from ${clock(start)} to ${clock(start + length)} How many minutes is that?`, length, "Count up from the start to the end. Each full hour adds 60 minutes.", { step: 5 });
}

function findTime(d: Difficulty, backwards: boolean): Question {
  const start = startTime();
  const length = duration(d);
  const end = start + length;
  const known = backwards ? end : start;
  const answer = backwards ? start : end;
  const prompt = `A class ${backwards ? "ends" : "starts"} at ${clock(known)} It lasts ${length} minutes. When does it ${backwards ? "start" : "end"}?`;
  const distractors = [answer - 10, answer + 10, answer + 60].map(clock);
  return pickOne(prompt, clock(answer), distractors, `Count ${backwards ? "back" : "forward"} ${length} minutes from ${clock(known)}`);
}

function trip(d: Difficulty): Question {
  const start = startTime();
  const first = duration(d);
  const stop = randInt(2, 6) * 5;
  const last = duration(d);
  const end = start + first + stop + last;
  return pickOne(
    `A trip starts at ${clock(start)} The two rides take ${first} and ${last} minutes, with a ${stop}-minute stop between them. When does the trip end?`,
    clock(end),
    [end - stop, end - last - stop, end + 60].map(clock),
    `Add both rides and the stop: ${first} + ${stop} + ${last} = ${first + stop + last} minutes. Count forward from the start.`,
  );
}

export const ELAPSED_TIME_4 = mixUnit({
  id: "va-g4-time-and-duration",
  title: "Elapsed Time",
  emoji: "⏰",
  blurb: "Find a start time, end time or duration.",
  parentNote: "Single-step and multistep problems with start times, end times and durations, in hours and minutes within a 12-hour period.",
  standards: ["4.MG.2", "solving elapsed-time problems with hours and minutes within a 12-hour period"],
  make: (d) => [elapsed(d), elapsed(d), elapsed(d), findTime(d, false), findTime(d, false), findTime(d, true), findTime(d, true), trip(d)],
});

// ---------------------------------------------------------------------------------------------------------------
// Adding and subtracting decimals (4.CE.4). Amounts are whole thousandths, so the sums are exact.

/** A decimal with `places` decimal places, in thousandths, between `lo` and `hi` whole units. */
const decimal = (places: number, lo: number, hi: number): number => randInt(Math.max(1, lo * 10 ** places), hi * 10 ** places - 1) * 10 ** (3 - places);
const dec = (thousandths: number) => fmt(thousandths / 1000);
const placesFor = (d: Difficulty) => (d === 1 ? [1, 2] : d === 2 ? [1, 2, 3] : [2, 3]);
const nearMisses = (t: number) => [t + 100, t - 100, t + 10, t - 10, t + 1000].map((x) => x / 1000);

function addDecimals(d: Difficulty): Question {
  const a = decimal(pick(placesFor(d)), 1, d === 1 ? 10 : 50);
  const b = decimal(pick(placesFor(d)), 0, d === 1 ? 10 : 30);
  return num(`${dec(a)} + ${dec(b)} = ?`, (a + b) / 1000, "Line up the decimal points, then add each place from right to left. Write a zero in any empty place.", { step: 0.01, extra: nearMisses(a + b) });
}

function subtractDecimals(d: Difficulty): Question {
  const a = decimal(pick(placesFor(d)), 5, d === 1 ? 15 : 60);
  const b = decimal(pick(placesFor(d)), 0, 5);
  return num(`${dec(a)} − ${dec(b)} = ?`, (a - b) / 1000, "Line up the decimal points. Write zeros so both numbers have the same number of places, then subtract.", { step: 0.01, extra: nearMisses(a - b) });
}

const STORIES = [
  (who: string, a: string, b: string) => [`${who} ran ${a} miles on Monday and ${b} miles on Tuesday. How many miles is that in all?`, "add"],
  (who: string, a: string, b: string) => [`${who}'s backpack weighs ${a} kilograms. After taking out a book, it weighs ${b} kilograms less. How much does it weigh now?`, "subtract"],
  (_who: string, a: string, b: string) => [`A bean plant was ${a} centimeters tall. It grew ${b} centimeters this week. How tall is it now?`, "add"],
  (who: string, a: string, b: string) => [`${who} had ${a} liters of water and poured out ${b} liters. How many liters are left?`, "subtract"],
];

function decimalStory(d: Difficulty): Question {
  const story = pick(STORIES);
  const a = decimal(pick(placesFor(d)), 3, 12);
  const b = decimal(pick(placesFor(d)), 0, 3);
  const [prompt, op] = story(someone(), dec(a), dec(b));
  const answer = op === "add" ? a + b : a - b;
  return typed(prompt, answer / 1000, `${op === "add" ? "Add" : "Subtract"} with the decimal points lined up: ${dec(a)} ${op === "add" ? "+" : "−"} ${dec(b)}.`, { keypad: "decimal" });
}

function estimateDecimals(): Question {
  const a = decimal(2, 2, 20);
  const b = decimal(2, 1, 10);
  const round = (t: number) => Math.round(t / 1000);
  const answer = round(a) + round(b);
  return num(`Estimate by rounding each number to the nearest whole number: ${dec(a)} + ${dec(b)}`, answer, `${dec(a)} rounds to ${round(a)} and ${dec(b)} rounds to ${round(b)}.`, { step: 1, min: 1 });
}

export const DECIMAL_ADD_SUBTRACT_4 = mixUnit({
  id: "va-g4-decimal-add-subtract",
  title: "Adding and Subtracting Decimals",
  emoji: "➕",
  blurb: "Add and subtract decimals to thousandths.",
  parentNote: "Adding and subtracting decimals through the thousandths by lining up place values, estimating by rounding, and solving word problems.",
  standards: ["4.CE.4", "adding and subtracting decimals through the thousandths, including in context"],
  make: (d) => [addDecimals(d), addDecimals(d), subtractDecimals(d), subtractDecimals(d), decimalStory(d), decimalStory(d), estimateDecimals(), d === 1 ? addDecimals(d) : subtractDecimals(d)],
});

// ---------------------------------------------------------------------------------------------------------------
// Plane and solid figures (4.MG.6): Florida's solid figures bank, with items comparing plane and solid figures.

export const SOLID_FIGURES_4 = localCopy(
  from(FLORIDA_MATH_5, "fl-g5-solid-figures"),
  "va-g4-solid-figures",
  ["4.MG.6", "comparing plane and solid figures by their angles, vertices, edges and faces"],
  [
    ["Which is a solid figure?", "cube", ["square", "triangle"], "A solid figure takes up space. A square and a triangle are flat."],
    ["Which is a plane figure?", "rectangle", ["rectangular prism", "cylinder"], "A plane figure is flat, with only length and width."],
    ["A square and a cube both have…", "square shapes", ["8 vertices", "6 sides"], "A cube's 6 faces are squares. A square has 4 vertices; a cube has 8."],
    ["How many vertices does a triangle have?", "3", ["4", "6"], "Count the corners where two sides meet."],
    ["How is a square pyramid different from a square?", "It has triangle faces that meet at a point", ["It has fewer vertices", "It is flat"], "A square is flat. A square pyramid has a square base and 4 triangle faces."],
    ["Which solid figure has no vertices and no edges?", "sphere", ["cube", "square pyramid"], "A sphere is round all over, with no flat faces."],
    ["How many angles does a hexagon have?", "6", ["5", "8"], "A hexagon has 6 sides and 6 angles."],
    ["What shape are the faces of a rectangular prism?", "rectangles", ["triangles", "circles"], "A rectangular prism has 6 rectangular faces (some can be squares)."],
  ],
  {
    title: "Plane and Solid Figures",
    blurb: "Faces, edges, vertices and angles",
    parentNote: "Comparing flat (plane) figures with solid figures, and describing cubes, prisms, pyramids, cylinders, cones and spheres by their faces, edges and vertices. Look for these shapes in boxes, cans and toys around the house.",
  },
);

// ---------------------------------------------------------------------------------------------------------------
// Probability of a simple event (4.PS.2).

const COLORS = ["red", "blue", "green", "yellow", "purple"] as const;

/** A bag (or spinner) with two or three colors and how many of each. */
function collection(d: Difficulty): { color: string; count: number }[] {
  const colors = shuffle([...COLORS]).slice(0, d === 1 ? 2 : 3);
  return colors.map((color) => ({ color, count: randInt(1, d === 1 ? 5 : 7) }));
}

const listOf = (items: { color: string; count: number }[]) => items.map((i) => `${i.count} ${i.color}`).join(", ").replace(/, ([^,]*)$/, " and $1");

function probabilityOf(d: Difficulty): Question {
  const items = collection(d);
  const total = items.reduce((s, i) => s + i.count, 0);
  const target = pick(items);
  const spinner = chance(0.5);
  const prompt = spinner
    ? `A spinner has ${total} equal sections: ${listOf(items)}. What is the probability of landing on ${target.color}?`
    : `A bag has ${listOf(items)} marbles. You pick one without looking. What is the probability of picking ${target.color}?`;
  return pickOne(
    prompt,
    `${target.count}/${total}`,
    [`${total - target.count}/${total}`, `${target.count}/${total - target.count}`, `1/${total}`, `${total}/${target.count}`],
    `There are ${target.count} ${target.color} out of ${total} in all. Probability = favorable outcomes / all outcomes.`,
  );
}

const WORDS = ["impossible", "unlikely", "equally likely as not", "likely", "certain"] as const;

function likelihood(d: Difficulty): Question {
  const total = pick([4, 6, 8, 10]);
  const kind = pick([0, 1, 2, 3, 4]);
  const count = kind === 0 ? 0 : kind === 4 ? total : kind === 2 ? total / 2 : kind === 1 ? randInt(1, total / 2 - 1) : randInt(total / 2 + 1, total - 1);
  const [a, b] = shuffle([...COLORS]).slice(0, 2);
  const bag = count === 0 ? `${total} ${b} cubes` : count === total ? `${total} ${a} cubes` : `${count} ${a} cubes and ${total - count} ${b} cubes`;
  const word = WORDS[kind];
  return pickOne(
    `A bag has ${bag}. Picking a ${a} cube without looking is…`,
    word,
    sample(WORDS.filter((w) => w !== word), d === 1 ? 2 : 3),
    `Compare ${count} ${a} cubes with ${total} cubes in all. None is impossible, all is certain, and exactly half is equally likely as not.`,
  );
}

function numberCube(): Question {
  const events: [string, number][] = [
    ["an even number", 3],
    ["a number greater than 4", 2],
    ["a 6", 1],
    ["a number less than 3", 2],
    ["a number less than 7", 6],
    ["an 8", 0],
    ["an odd number", 3],
    ["a 1 or a 2", 2],
  ];
  const [event, count] = pick(events);
  return pickOne(
    `A number cube has the numbers 1 to 6. What is the probability of rolling ${event}?`,
    `${count}/6`,
    sample([0, 1, 2, 3, 4, 5, 6].filter((n) => n !== count), 3).map((n) => `${n}/6`),
    "List the numbers 1 to 6 that fit, and count them. There are 6 outcomes in all.",
  );
}

function mostLikely(): Question {
  const counts = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3);
  const items = collection(3).map((item, i) => ({ ...item, count: counts[i] }));
  const best = items.reduce((m, i) => (i.count > m.count ? i : m));
  return pickOne(
    `A bag has ${listOf(items)} tiles. Which color are you most likely to pick?`,
    best.color,
    items.filter((i) => i !== best).map((i) => i.color),
    "The color with the most tiles has the greatest chance.",
  );
}

export const PROBABILITY_4 = mixUnit({
  id: "va-g4-probability",
  title: "Probability",
  emoji: "🎲",
  blurb: "How likely is it? Find the probability as a fraction.",
  parentNote: "Describing a simple event as impossible, unlikely, equally likely, likely or certain, and writing its probability as a fraction from bags, spinners and number cubes.",
  standards: ["4.PS.2", "modeling and finding the probability of an outcome of a simple event"],
  make: (d) => [probabilityOf(d), probabilityOf(d), probabilityOf(d), likelihood(d), likelihood(d), numberCube(), numberCube(), mostLikely()],
});
