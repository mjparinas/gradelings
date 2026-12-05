import { pick, randInt, shuffle } from "../../random";
import type { GenerateOptions, PlaceQuestion, Question, Unit } from "../../types";
import { fmt, frac, num, pickOne, typed, type D, type Maker } from "../../washington/units/math-kit";
import { his } from "../cite";

// Hawaiʻi's own Grade 8 math units (`hi-` ids) for the HCCS-M standards no shared unit practises: what a point on the
// graph of a linear relationship means (8.LR.6), writing and graphing x > c and x < c (8.EEI.6), and how a sector's
// area and an arc's length relate to the whole circle (8.G.6, 8.G.7). Each unit is a list of question makers; a set of
// 8 cycles through them in a shuffled order so every set mixes the kinds of question.

interface Spec {
  id: string;
  title: string;
  emoji: string;
  blurb: string;
  parentNote: string;
  /** HCCS-M codes ("8.LR.6"), then a short plain description. */
  standards: readonly [codes: string, text: string];
  makers: Maker[];
}

function mathUnit(spec: Spec): Unit {
  return {
    id: spec.id,
    title: spec.title,
    emoji: spec.emoji,
    blurb: spec.blurb,
    parentNote: spec.parentNote,
    standards: his(spec.standards[0], spec.standards[1]),
    generate: (opts?: GenerateOptions): Question[] => {
      const d: D = opts?.difficulty ?? 2;
      const out: Question[] = [];
      let pool: Maker[] = [];
      while (out.length < 8) {
        if (!pool.length) pool = shuffle(spec.makers);
        out.push(pool.pop()!(d));
      }
      return out;
    },
  };
}

// ---------------------------------------------------------------------------------------------------------------
// 8.LR.6: what a point (x, y) on a line means

/** A situation with a starting amount `b` and a constant rate `m` (negative when it goes down). */
interface Story {
  /** The situation, with the graph's x and y named. */
  setup: (m: number, b: number) => string;
  /** What the point (x, y) says, in the situation's words. */
  say: (x: number, y: number) => string;
  /** What the starting point (0, b) says. */
  start: (b: number) => string;
  /** The rate, in words, as a wrong reading of a point. */
  rate: (n: number) => string;
  x: string;
  y: string;
  m: (d: D) => number;
  b: (d: D) => number;
  /** The largest x that keeps y sensible. */
  maxX: (m: number, b: number) => number;
}

const money = (n: number) => `$${fmt(n)}`;

const STORIES: Story[] = [
  {
    setup: (m, b) => `A kayak rental costs ${money(b)} to start plus ${money(m)} for each hour. On the graph, x is the number of hours and y is the total cost in dollars.`,
    say: (x, y) => `Renting for ${x} hours costs ${money(y)} in all.`,
    start: (b) => `Before any hours, the cost is already ${money(b)}.`,
    rate: (n) => `Each hour costs ${money(n)}.`,
    x: "hours",
    y: "dollars",
    m: (d) => (d === 1 ? pick([5, 10]) : randInt(4, 15)),
    b: (d) => (d === 1 ? pick([10, 20]) : randInt(8, 30)),
    maxX: () => 8,
  },
  {
    setup: (m, b) => `A koa seedling is ${b} cm tall and grows ${m} cm each week. On the graph, x is the number of weeks and y is the height in centimeters.`,
    say: (x, y) => `After ${x} weeks, the seedling is ${y} cm tall.`,
    start: (b) => `When it was planted, the seedling was ${b} cm tall.`,
    rate: (n) => `The seedling grows ${n} cm each week.`,
    x: "weeks",
    y: "centimeters",
    m: (d) => (d === 1 ? 2 : randInt(2, 5)),
    b: (d) => (d === 1 ? 10 : randInt(5, 20)),
    maxX: () => 10,
  },
  {
    setup: (m, b) => `Leilani has ${money(b)} saved and adds ${money(m)} each week. On the graph, x is the number of weeks and y is her savings in dollars.`,
    say: (x, y) => `After ${x} weeks, Leilani has ${money(y)} saved.`,
    start: (b) => `Before adding anything, Leilani had ${money(b)}.`,
    rate: (n) => `Leilani adds ${money(n)} each week.`,
    x: "weeks",
    y: "dollars",
    m: (d) => (d === 1 ? 10 : randInt(5, 20)),
    b: (d) => (d === 1 ? 20 : randInt(15, 60)),
    maxX: () => 10,
  },
  {
    setup: (m, b) => `A rain barrel holds ${b} gallons and drains ${-m} gallons each minute. On the graph, x is the number of minutes and y is the gallons left.`,
    say: (x, y) => `After ${x} minutes, ${y} gallons are left in the barrel.`,
    start: (b) => `Before it starts draining, the barrel holds ${b} gallons.`,
    rate: (n) => `The barrel drains ${n} gallons each minute.`,
    x: "minutes",
    y: "gallons",
    m: (d) => -(d === 1 ? 5 : randInt(3, 8)),
    b: (d) => (d === 1 ? 50 : randInt(6, 12) * 10),
    maxX: (m, b) => Math.floor((b - 1) / -m),
  },
  {
    setup: (m, b) => `A canoe club has already paddled ${b} miles and paddles ${m} miles each hour. On the graph, x is the number of hours and y is the total miles paddled.`,
    say: (x, y) => `After ${x} more hours, the club has paddled ${y} miles in all.`,
    start: (b) => `Before the clock starts, the club has paddled ${b} miles.`,
    rate: (n) => `The club paddles ${n} miles each hour.`,
    x: "hours",
    y: "miles",
    m: (d) => (d === 1 ? 3 : randInt(2, 6)),
    b: (d) => (d === 1 ? 4 : randInt(2, 12)),
    maxX: () => 6,
  },
];

/** A story with its rate, start and a point on its line (x of at least 2, so y is never the rate or the start). */
function story(d: D) {
  for (;;) {
    const s = pick(STORIES);
    const m = s.m(d);
    const b = s.b(d);
    const x = randInt(2, Math.max(2, s.maxX(m, b)));
    const y = m * x + b;
    // A wrong reading must never be true: the start, the point's y and its x all differ from the rate and each other.
    const rate = Math.abs(m);
    if (y > 0 && b !== rate && y !== rate && y !== x && y !== b) return { s, m, b, x, y };
  }
}

const pointMeaning: Maker = (d) => {
  const { s, m, b, x, y } = story(d);
  return pickOne(
    `${s.setup(m, b)} The point (${x}, ${y}) is on the graph. What does it mean?`,
    s.say(x, y),
    [s.say(y, x), s.rate(y), s.start(y)],
    `The first number is the ${s.x}; the second is the ${s.y}.`,
  );
};

const startMeaning: Maker = (d) => {
  const { s, m, b } = story(d);
  return pickOne(
    `${s.setup(m, b)} What does the point (0, ${b}) on the graph mean?`,
    s.start(b),
    [s.rate(b), s.say(b, 0), `The graph stops after ${b} ${s.x}.`],
    `x = 0 means no ${s.x} have gone by yet.`,
  );
};

const findY: Maker = (d) => {
  const { s, m, b, x, y } = story(d);
  const prompt = `${s.setup(m, b)} The point (${x}, ?) is on the graph. What is the missing number?`;
  const hint = `y = ${fmt(m)} × ${x} + ${b}.`;
  if (d === 1) return num(prompt, y, hint, { step: Math.abs(m), extra: [m * x, b + m, m + x + b].filter((n) => n > 0) });
  return typed(prompt, y, hint);
};

const whichPoint: Maker = (d) => {
  const { s, m, b, x, y } = story(d);
  const wrong = [`(${y}, ${x})`, `(${x}, ${y + Math.abs(m)})`, `(${x}, ${m * x})`, `(${x + 1}, ${y})`];
  return pickOne(
    `${s.setup(m, b)} Which point is on the graph?`,
    `(${x}, ${y})`,
    wrong,
    `Put the ${s.x} in for x: ${fmt(m)} × x + ${b}.`,
  );
};

const findX: Maker = (d) => {
  const { s, m, b, x, y } = story(d);
  return num(
    `${s.setup(m, b)} The point (?, ${y}) is on the graph. How many ${s.x} does it stand for?`,
    x,
    `Solve ${fmt(m)}x + ${b} = ${y}.`,
    { extra: [x + 1, x - 1, Math.round(y / Math.abs(m))].filter((n) => n > 0) },
  );
};

export const POINTS_ON_LINES = mathUnit({
  id: "hi-g8-points-on-lines",
  title: "What a Point Means",
  emoji: "📍",
  blurb: "Read points on a line in a story",
  parentNote:
    "Practices HCCS-M 8.LR.6: explaining what a point (x, y) on the graph of a linear relationship means in the situation, such as “after 4 weeks the seedling is 22 cm tall”, including the starting point (0, b), and finding a missing coordinate.",
  standards: ["8.LR.6", "explaining what a point (x, y) on the graph of a linear relationship means in the situation"],
  makers: [pointMeaning, startMeaning, findY, whichPoint, findX, pointMeaning],
});

// ---------------------------------------------------------------------------------------------------------------
// 8.EEI.6: x > c and x < c

/** A condition in words that is a strict inequality on one letter. */
interface Rule {
  v: string;
  /** The condition, with the bound `c`; `more` says which way it goes. */
  words: (c: number) => string;
  more: boolean;
  c: (d: D) => number;
}

const RULES: Rule[] = [
  { v: "h", more: true, c: () => randInt(40, 54), words: (c) => `A ride lets on riders taller than ${c} inches. Let h be a rider's height in inches.` },
  { v: "w", more: false, c: () => randInt(4, 12) * 50, words: (c) => `An elevator can carry less than ${c} pounds. Let w be the weight it carries.` },
  { v: "s", more: true, c: () => randInt(70, 95), words: (c) => `Scores over ${c} points win a prize. Let s be a score.` },
  { v: "t", more: false, c: () => randInt(60, 75), words: (c) => `The night stayed below ${c}°F. Let t be the temperature.` },
  { v: "b", more: false, c: () => randInt(40, 50), words: (c) => `A bag must weigh under ${c} pounds to fly free. Let b be the bag's weight.` },
  { v: "p", more: true, c: () => randInt(5, 20) * 10, words: (c) => `More than ${c} people came to the lūʻau. Let p be the number of people.` },
  { v: "m", more: false, c: () => randInt(15, 40), words: (c) => `The hike takes fewer than ${c} minutes. Let m be the time in minutes.` },
];

const ineq = (v: string, more: boolean, c: number) => `${v} ${more ? ">" : "<"} ${fmt(c)}`;
const sideOf = (more: boolean) => (more ? "right" : "left");

/** A bound for a plain x > c or x < c; negative ones at the hardest level. */
const bound = (d: D) => (d === 3 ? randInt(-9, 9) : d === 2 ? randInt(1, 15) : randInt(2, 9));

const writeRule: Maker = () => {
  const r = pick(RULES);
  const c = r.c(1);
  return pickOne(
    `${r.words(c)} Which inequality fits?`,
    ineq(r.v, r.more, c),
    [ineq(r.v, !r.more, c), `${r.v} = ${fmt(c)}`, ineq(r.v, r.more, c + 10)],
    `“More than”, “over” and “taller than” use >. “Less than”, “under”, “below” and “fewer than” use <.`,
  );
};

const lineFromIneq: Maker = (d) => {
  const more = pick([true, false]);
  const c = bound(d);
  return pickOne(
    `Which number line shows x ${more ? ">" : "<"} ${fmt(c)}?`,
    `An open circle at ${fmt(c)}, shaded to the ${sideOf(more)}`,
    [
      `An open circle at ${fmt(c)}, shaded to the ${sideOf(!more)}`,
      `A closed circle at ${fmt(c)}, shaded to the ${sideOf(more)}`,
      `A single dot at ${fmt(c)}`,
    ],
    `${fmt(c)} itself isn't a solution, so the circle is open. Bigger numbers are to the right.`,
  );
};

const ineqFromLine: Maker = (d) => {
  const more = pick([true, false]);
  const c = bound(d);
  return pickOne(
    `A number line has an open circle at ${fmt(c)} and is shaded to the ${sideOf(more)}. Which inequality does it show?`,
    ineq("x", more, c),
    [ineq("x", !more, c), `x = ${fmt(c)}`, `x > ${fmt(c + (more ? -1 : 1))}`],
    `Shading to the right means bigger numbers; an open circle leaves ${fmt(c)} out.`,
  );
};

const isSolution: Maker = (d) => {
  const more = pick([true, false]);
  const c = bound(d);
  const yes = more ? c + randInt(1, 4) : c - randInt(1, 4);
  const no = more ? [c, c - 1, c - randInt(2, 6)] : [c, c + 1, c + randInt(2, 6)];
  return pickOne(
    `Which number is a solution of x ${more ? ">" : "<"} ${fmt(c)}?`,
    fmt(yes),
    no.map(fmt),
    `x ${more ? ">" : "<"} ${fmt(c)} needs a number ${more ? "greater" : "less"} than ${fmt(c)}, and not ${fmt(c)} itself.`,
  );
};

const howMany: Maker = (d) => {
  const more = pick([true, false]);
  const c = bound(d);
  return pickOne(
    `How many solutions does x ${more ? ">" : "<"} ${fmt(c)} have?`,
    "Infinitely many",
    ["Exactly one", "None", `Exactly ${fmt(Math.abs(c) + 2)}`],
    `Every number ${more ? "greater" : "less"} than ${fmt(c)} works, decimals and fractions too.`,
  );
};

const smallestWhole: Maker = (d) => {
  const c = d === 3 ? randInt(-9, 9) : bound(d);
  return typed(
    `What is the smallest integer that makes x > ${fmt(c)} true?`,
    c + 1,
    `${fmt(c)} itself doesn't work, so try the next integer.`,
    { keypad: "integer" },
  );
};

const placeBound: Maker = (d) => {
  const more = pick([true, false]);
  const c = bound(d);
  const min = c - randInt(2, 8);
  const q: PlaceQuestion = {
    kind: "place",
    prompt: `Put the open circle for x ${more ? ">" : "<"} ${fmt(c)} on the number line.`,
    hint: `The circle goes on the number in the inequality.`,
    min,
    max: min + 10,
    step: 1,
    target: c,
    labelEvery: 2,
  };
  return q;
};

export const INEQUALITIES = mathUnit({
  id: "hi-g8-inequalities",
  title: "Greater Than, Less Than",
  emoji: "↔️",
  blurb: "Write and graph x > c and x < c",
  parentNote:
    "Practices HCCS-M 8.EEI.6: writing an inequality like x > 45 for a condition in words (“taller than 45 inches”), seeing that it has infinitely many solutions, and showing the solutions on a number line with an open circle and shading.",
  standards: ["8.EEI.6", "writing x > c or x < c for a condition, seeing that it has infinitely many solutions, and showing them on a number line"],
  makers: [writeRule, lineFromIneq, ineqFromLine, isSolution, howMany, smallestWhole, placeBound, writeRule],
});

// ---------------------------------------------------------------------------------------------------------------
// 8.G.6 and 8.G.7: sectors and arcs as a fraction of the circle

const pi = (n: number) => (n === 1 ? "π" : `${fmt(n)}π`);
const ANGLES = [30, 45, 60, 72, 90, 120, 135, 150, 180, 240, 270];

/** An angle and radius whose sector area and arc length are whole or half numbers of π. */
function nice(d: D) {
  for (;;) {
    const angle = d === 1 ? pick([90, 180]) : pick(d === 2 ? [60, 90, 120, 180, 270] : ANGLES);
    const r = d === 1 ? randInt(2, 10) : randInt(2, 12);
    const area = (angle / 360) * r * r;
    const arc = (angle / 360) * 2 * r;
    if (Number.isInteger(area * 2) && Number.isInteger(arc * 2)) return { angle, r, area, arc };
  }
}

const fractionOf: Maker = (d) => {
  const angle = d === 1 ? pick([90, 180, 270]) : pick(ANGLES);
  const wrong = shuffle(ANGLES.filter((a) => a !== angle)).slice(0, 3).map((a) => frac(a, 360));
  return pickOne(
    `A sector has a central angle of ${angle}°. What fraction of the whole circle is it?`,
    frac(angle, 360),
    [...wrong, frac(angle, 180)],
    `A full turn is 360°, so the fraction is ${angle}/360.`,
  );
};

const angleOf: Maker = () => {
  const n = pick([2, 3, 4, 5, 6, 8, 10, 12]);
  return typed(
    `A round pizza is cut into ${n} equal slices from the center. What is the central angle of each slice, in degrees?`,
    360 / n,
    `The angles around the center add to 360°: 360 ÷ ${n}.`,
    { suffix: "°" },
  );
};

const sectorArea: Maker = (d) => {
  const { angle, r, area, arc } = nice(d);
  return num(
    `A circle has radius ${r}, so its area is ${pi(r * r)}. What is the area of a ${angle}° sector of it?`,
    area,
    `The sector is ${frac(angle, 360)} of the circle: ${frac(angle, 360)} × ${pi(r * r)}.`,
    { step: 0.5, extra: [r * r, area * 2, arc], label: pi },
  );
};

const arcLength: Maker = (d) => {
  const { angle, r, area, arc } = nice(d);
  return num(
    `A circle has radius ${r}, so its circumference is ${pi(2 * r)}. How long is the arc of a ${angle}° sector?`,
    arc,
    `The arc is ${frac(angle, 360)} of the circumference: ${frac(angle, 360)} × ${pi(2 * r)}.`,
    { step: 0.5, extra: [2 * r, arc * 2, area].filter((n) => n !== arc), label: pi },
  );
};

const wholeFromPart: Maker = (d) => {
  const angle = d === 1 ? pick([90, 180]) : pick([45, 60, 72, 90, 120, 180]);
  const parts = 360 / angle;
  const sector = d === 1 ? randInt(2, 8) : randInt(2, 12);
  const area = pick([true, false]);
  const what = area ? "area" : "arc length";
  return num(
    `A ${angle}° sector has ${area ? "an area" : "an arc length"} of ${pi(sector)}. What is the ${area ? "area" : "circumference"} of the whole circle?`,
    sector * parts,
    `The ${what} is ${frac(angle, 360)} of the whole, so multiply by ${parts}.`,
    { step: sector, extra: [sector * 2, sector * (parts + 1)], label: pi },
  );
};

/** Ideas about sectors and arcs, each true for every circle. */
const IDEAS: readonly [prompt: string, right: string, wrong: string[], hint: string][] = [
  [
    "If you double a sector's central angle (and keep the radius), its area…",
    "doubles",
    ["stays the same", "is cut in half", "is four times as big"],
    "The sector is a fraction of the circle, and the fraction doubles.",
  ],
  [
    "If you double a sector's central angle (and keep the radius), its arc length…",
    "doubles",
    ["stays the same", "is cut in half", "is four times as big"],
    "The arc is a fraction of the circumference, and the fraction doubles.",
  ],
  [
    "A sector's area is to the circle's area as its central angle is to…",
    "360°",
    ["180°", "90°", "the radius"],
    "A whole circle turns 360°.",
  ],
  [
    "The arc of a 180° sector is…",
    "half the circumference",
    ["the diameter", "a quarter of the circumference", "the whole circumference"],
    "180° is half of 360°.",
  ],
  [
    "Two sectors of the same circle have angles of 40° and 80°. The second one's arc is…",
    "twice as long",
    ["the same length", "half as long", "40 units longer"],
    "80° is twice 40°.",
  ],
  [
    "Which uses the radius squared?",
    "the area of a sector",
    ["the length of an arc", "the circumference", "the central angle"],
    "Area is πr²; length is 2πr.",
  ],
];

const idea: Maker = () => {
  const [prompt, right, wrong, hint] = pick(IDEAS);
  return pickOne(prompt, right, wrong, hint);
};

export const SECTORS_AND_ARCS = mathUnit({
  id: "hi-g8-sectors-and-arcs",
  title: "Sectors and Arcs",
  emoji: "🍕",
  blurb: "Slices of a circle's area and edge",
  parentNote:
    "Practices HCCS-M 8.G.6 and 8.G.7: a sector is the same fraction of the circle's area, and its arc the same fraction of the circumference, as its central angle is of 360°. Answers stay in terms of π.",
  standards: [
    "8.G.6; 8.G.7",
    "how the area of a sector relates to the area of the circle, and the length of an arc to the circumference",
  ],
  makers: [fractionOf, angleOf, sectorArea, arcLength, wholeFromPart, idea, sectorArea, arcLength],
});

export const MATH_8: Unit[] = [POINTS_ON_LINES, INEQUALITIES, SECTORS_AND_ARCS];
