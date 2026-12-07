import { fromBank, type BankItem } from "../../bank";
import { UNITS as FLORIDA_MATH_6 } from "../../florida/units/math-g6";
import { pick, randInt, sample } from "../../random";
import type { Question, Visual } from "../../types";
import { fmt, pickOne } from "../../washington/units/math-kit";
import { UNITS as FLORIDA_MATH_8 } from "../../florida/units/math-g8";
import { from, localCopy, mixUnit, type Difficulty } from "./kit";

// Multistep inequalities (8.PFA.5): Florida's two-step inequalities, with multistep items.
export const INEQUALITIES_8 = localCopy(
  from(FLORIDA_MATH_8, "fl-g8-two-step-inequalities"),
  "va-g8-multistep-inequalities",
  ["8.PFA.5", "writing and solving multistep linear inequalities in one variable"],
  [
    ["Solve: 3(x + 2) > 21", "x > 5", ["x > 19/3", "x < 5", "x > 7"], "Distribute: 3x + 6 > 21, so 3x > 15 and x > 5."],
    ["Solve: 5x − 4 ≤ 2x + 11", "x ≤ 5", ["x ≤ 7/3", "x ≥ 5", "x ≤ 15"], "Subtract 2x: 3x − 4 ≤ 11, so 3x ≤ 15 and x ≤ 5."],
    ["Solve: −2x + 7 < 15", "x > −4", ["x < −4", "x > 4", "x < 4"], "−2x < 8. Dividing by −2 flips the sign: x > −4."],
    ["Solve: 4(x − 1) ≥ 2x + 6", "x ≥ 5", ["x ≥ 3.5", "x ≤ 5", "x ≥ 1"], "4x − 4 ≥ 2x + 6, so 2x ≥ 10 and x ≥ 5."],
    ["A gym charges $25 to join and $10 a month. Ana can spend at most $95. Which inequality shows the months, m, she can afford?", "25 + 10m ≤ 95", ["25 + 10m ≥ 95", "10 + 25m ≤ 95", "35m ≤ 95"], "\"At most\" means less than or equal to."],
    ["A phone plan costs $30 plus $5 per gigabyte. Leo wants to spend less than $60. How many whole gigabytes, at most, can he buy?", "5", ["6", "4", "12"], "30 + 5g < 60, so 5g < 30 and g < 6. The greatest whole number less than 6 is 5.", true],
  ],
  { title: "Multistep Inequalities", blurb: "Solve, graph and use inequalities", parentNote: "Solving linear inequalities that take several steps, including the distributive property and variables on both sides, graphing the solutions on a number line and writing inequalities for word problems. Dividing by a negative number reverses the inequality sign." },
);

const boxPlots = from(FLORIDA_MATH_6, "fl-g6-box-plots");

function boxPlot(title: string, [min, lower, median, upper, max]: [number, number, number, number, number]): Visual {
  const middle = 1.5;
  const bottom = 1.35;
  const top = 1.65;
  return {
    type: "plot",
    title,
    xLabel: "minutes",
    xMin: 0,
    xMax: 22,
    xStep: 2,
    yMin: 1,
    yMax: 2,
    yStep: 3,
    series: [{
      dots: false,
      points: [
        { x: min, y: bottom }, { x: min, y: top }, { x: min, y: middle }, { x: lower, y: middle },
        { x: lower, y: bottom }, { x: upper, y: bottom }, { x: upper, y: top }, { x: lower, y: top },
        { x: lower, y: bottom }, { x: upper, y: bottom }, { x: upper, y: middle },
        { x: max, y: middle }, { x: max, y: top }, { x: max, y: bottom },
      ],
    }, {
      dots: false,
      points: [{ x: median, y: top }, { x: median, y: bottom }],
    }],
  };
}

const DATA_CYCLE: BankItem[] = [
  { prompt: "Which question will give data for a box plot of students' commutes?", right: "How many minutes does each student spend getting to school?", wrong: ["What is each student's favorite way to travel?", "Does the school have a bus?"], hint: "A box plot needs a set of numerical measurements." },
  { prompt: "To compare commute times for two grades, what should you record?", right: "Each sampled student's grade and commute time in minutes", wrong: ["Only the longest time in each grade", "Only which day you collected the data"], hint: "Keep each measurement and its group so you can make two box plots." },
  { prompt: "Which summary is enough to draw a box plot of reading times?", right: "Minimum, lower quartile, median, upper quartile and maximum", wrong: ["Mean, mode and range", "Shortest and longest time only"], hint: "The ends, box edges and middle line give five positions." },
  { prompt: "A box plot has Q1 = 15 and Q3 = 23. Where does the box go?", right: "from 15 to 23", wrong: ["from 0 to 23", "from 15 to 38"], hint: "The box starts at the lower quartile and ends at the upper quartile." },
  { prompt: "The two box plots have medians of 12 and 18 minutes. What can you report?", right: "The second group's median is 6 minutes higher", wrong: ["Every time in the second group is higher", "The second group's range is 6 minutes higher"], hint: "A median compares the middle values, while the range tracks the extremes." },
  { prompt: "Group A's box runs from 12 to 20. Group B's runs from 10 to 14. Which middle half is more spread out?", right: "Group A", wrong: ["Group B", "Both have the same spread"], hint: "Compare the interquartile ranges: 20 − 12 and 14 − 10." },
  { prompt: "What should you use to compare two box plots drawn on the same page?", right: "the same units and number scale", wrong: ["different units for each group", "the same median for both groups"], hint: "A common scale makes the positions and widths comparable." },
  { prompt: "Reading times are 4, 6, 8, 10, 12, 14, 16 and 18 minutes. Where does Q1 go?", right: "7 minutes", wrong: ["6 minutes", "11 minutes", "15 minutes"], hint: "Take the median of the lower half: (6 + 8) ÷ 2." },
  {
    prompt: "What is the median reading time in this box plot?",
    speak: "The reading times box plot starts at 2 minutes. Its box extends from 6 to 14, with a line inside at 8. It ends at 18. What is the median reading time?",
    visual: boxPlot("Reading times", [2, 6, 8, 14, 18]),
    right: "8 minutes", wrong: ["6 minutes", "10 minutes", "14 minutes"],
    hint: "Read the line inside the box, which can be closer to one edge than the other.",
  },
  {
    prompt: "What is the interquartile range of the running times?",
    speak: "The running times box plot starts at 4 minutes. Its box extends from 8 to 14, with a line inside at 12. It ends at 20. What is the interquartile range?",
    visual: boxPlot("Running times", [4, 8, 12, 14, 20]),
    right: "6 minutes", wrong: ["4 minutes", "8 minutes", "16 minutes"],
    hint: "Subtract the value at the left edge of the box from the value at the right edge.",
  },
];

// ---------------------------------------------------------------------------------------------------------------
// Translations and reflections in the coordinate plane (8.MG.3). Reflections are over the x-axis or the y-axis.

const pt = ([x, y]: [number, number]) => `(${fmt(x)}, ${fmt(y)})`;
const coord = (): number => randInt(1, 9) * pick([1, -1]);
const point = (): [number, number] => [coord(), coord()];
const LETTERS = ["A", "B", "C", "P", "Q", "R"];

function moveWords(dx: number, dy: number): string {
  const parts = [dx ? `${Math.abs(dx)} unit${Math.abs(dx) === 1 ? "" : "s"} ${dx > 0 ? "right" : "left"}` : "", dy ? `${Math.abs(dy)} unit${Math.abs(dy) === 1 ? "" : "s"} ${dy > 0 ? "up" : "down"}` : ""];
  return parts.filter(Boolean).join(" and ");
}

function translate(d: Difficulty): Question {
  const [x, y] = point();
  const dx = randInt(1, 6) * pick([1, -1]);
  const dy = d === 1 ? 0 : randInt(1, 6) * pick([1, -1]);
  const name = pick(LETTERS);
  return pickOne(
    `Point ${name}${pt([x, y])} is translated ${moveWords(dx, dy)}. Where is its image, ${name}′?`,
    pt([x + dx, y + dy]),
    [pt([x - dx, y - dy]), pt([x + dy, y + dx]), pt([x + dx, y - dy]), pt([x - dx, y + dy])],
    "Right and left change the x-coordinate; up and down change the y-coordinate.",
  );
}

function reflect(): Question {
  const [x, y] = point();
  const axis = pick(["x", "y"] as const);
  const name = pick(LETTERS);
  const image: [number, number] = axis === "x" ? [x, -y] : [-x, y];
  return pickOne(
    `Point ${name}${pt([x, y])} is reflected over the ${axis}-axis. Where is its image, ${name}′?`,
    pt(image),
    [pt(axis === "x" ? [-x, y] : [x, -y]), pt([-x, -y]), pt([y, x])],
    axis === "x" ? "Over the x-axis, the point flips up or down: x stays the same and y changes sign." : "Over the y-axis, the point flips left or right: y stays the same and x changes sign.",
  );
}

function whichMove(): Question {
  const [x, y] = point();
  const options: [string, [number, number]][] = [
    ["a reflection over the x-axis", [x, -y]],
    ["a reflection over the y-axis", [-x, y]],
    [`a translation ${moveWords(3, 0)}`, [x + 3, y]],
    [`a translation ${moveWords(0, -4)}`, [x, y - 4]],
  ];
  const [right, image] = pick(options);
  if (options.some(([label, [a, b]]) => label !== right && a === image[0] && b === image[1])) return whichMove();
  return pickOne(
    `Point ${pt([x, y])} moves to ${pt(image)}. Which transformation is it?`,
    right,
    options.map(([label]) => label).filter((l) => l !== right),
    "Compare the coordinates: a sign change is a reflection, and adding the same amount to a coordinate is a translation.",
  );
}

function polygonVertex(d: Difficulty): Question {
  const tri: [number, number][] = [point(), point(), point()];
  const [[ax, ay], [bx, by], [cx, cy]] = tri;
  if ((bx - ax) * (cy - ay) === (cx - ax) * (by - ay)) return polygonVertex(d);
  const dx = randInt(1, 5) * pick([1, -1]);
  const dy = randInt(1, 5) * pick([1, -1]);
  const reflectIt = d !== 1 && pick([true, false]);
  const v = pick([0, 1, 2]);
  const [x, y] = tri[v];
  const name = "ABC"[v];
  const verts = `A${pt(tri[0])}, B${pt(tri[1])} and C${pt(tri[2])}`;
  return reflectIt
    ? pickOne(`Triangle ABC has vertices ${verts}. It is reflected over the y-axis. What are the coordinates of ${name}′?`, pt([-x, y]), [pt([x, -y]), pt([-x, -y]), pt([y, x])], "Over the y-axis, each x-coordinate changes sign and each y-coordinate stays the same.")
    : pickOne(`Triangle ABC has vertices ${verts}. It is translated ${moveWords(dx, dy)}. What are the coordinates of ${name}′?`, pt([x + dx, y + dy]), [pt([x - dx, y - dy]), pt([x + dy, y + dx]), pt([x + dx, y - dy])], "Move every vertex the same way: add the horizontal move to x and the vertical move to y.");
}

const MOVE_FACTS: BankItem[] = [
  { prompt: "After a translation, how does the image compare with the original figure?", right: "Same size and shape, just moved", wrong: ["Bigger", "Flipped over"], hint: "A translation slides every point the same distance and direction." },
  { prompt: "After a reflection, how does the image compare with the original figure?", right: "Same size and shape, but facing the opposite way", wrong: ["Smaller", "Turned a quarter turn"], hint: "A reflection is a flip over a line, like a mirror." },
  { prompt: "A point on the x-axis is reflected over the x-axis. Where is its image?", right: "In the same place", wrong: ["On the y-axis", "At the origin"], hint: "Its y-coordinate is 0, and the opposite of 0 is 0." },
  { prompt: "Which rule describes a reflection over the y-axis?", right: "(x, y) → (−x, y)", wrong: ["(x, y) → (x, −y)", "(x, y) → (x + 1, y)"], hint: "Left and right swap, so only the x-coordinate changes sign." },
  { prompt: "Which rule describes a translation 2 units left and 5 units up?", right: "(x, y) → (x − 2, y + 5)", wrong: ["(x, y) → (x + 2, y − 5)", "(x, y) → (x − 5, y + 2)"], hint: "Left subtracts from x; up adds to y." },
];

export const TRANSLATIONS_REFLECTIONS_8 = mixUnit({
  id: "va-g8-translations-reflections",
  title: "Translations and Reflections",
  emoji: "🪞",
  blurb: "Slide and flip figures on the coordinate plane.",
  parentNote: "Translating points and polygons on the coordinate plane, reflecting them over the x-axis and y-axis, and telling which transformation moved a figure.",
  standards: ["8.MG.3", "applying translations and reflections to polygons in the coordinate plane"],
  make: (d) => [translate(d), translate(d), reflect(), reflect(), whichMove(), polygonVertex(d), polygonVertex(d), ...fromBank(MOVE_FACTS, 1)],
});

export const BOX_PLOTS_8 = mixUnit({
  id: "va-g8-box-plots",
  title: boxPlots.title,
  emoji: boxPlots.emoji,
  blurb: "Investigate data with box plots.",
  parentNote: "Choosing a statistical question, collecting numerical data, using a five-number summary to build a box plot, and comparing groups.",
  standards: ["8.PS.2", "applying the data cycle with box plots"],
  make: (d) => [...sample(boxPlots.generate({ difficulty: d }), 4), ...fromBank(DATA_CYCLE, 4)],
});
