import { pick, randInt } from "../../random";
import type { GenerateOptions, Question, Unit } from "../../types";
import { type D, type Maker, fmt, pickOne } from "../../washington/units/math-kit";
import { nca } from "../cite";

// North Carolina's own Grade 9 math: the missing endpoint of a segment (NC.M1.G-GPE.6) and why lines are parallel or
// perpendicular (NC.M1.G-GPE.5). Distance, midpoint and slope practice also comes from the adopted Oregon coordinate
// unit. Polygon problems that use coordinates algebraically (NC.M1.G-GPE.4) can still go deeper.

interface Spec {
  id: string;
  title: string;
  emoji: string;
  blurb: string;
  parentNote: string;
  codes: string;
  text: string;
  makers: Maker[];
}

/** A unit whose 8-question set cycles through its makers in a shuffled order. */
function ncMathUnit(spec: Spec): Unit {
  return {
    id: spec.id,
    title: spec.title,
    emoji: spec.emoji,
    blurb: spec.blurb,
    parentNote: spec.parentNote,
    standards: nca(spec.codes, spec.text),
    generate: (opts?: GenerateOptions): Question[] => {
      const d = (opts?.difficulty ?? 2) as D;
      const out: Question[] = [];
      let pool: Maker[] = [];
      while (out.length < 8) {
        if (!pool.length) pool = shuffleMakers(spec.makers);
        out.push(pool.pop()!(d));
      }
      return out;
    },
  };
}

/** Shuffle with the content random source (the kit's makers must stay repeatable under `withSeed`). */
function shuffleMakers(items: readonly Maker[]): Maker[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = randInt(0, i);
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const pt = (x: number, y: number): string => `(${fmt(x)}, ${fmt(y)})`;

interface Seg {
  ax: number;
  ay: number;
  bx: number;
  by: number;
  mx: number;
  my: number;
}

/** Endpoints an even distance apart, so the midpoint stays on whole-number coordinates. */
function segment(d: D): Seg {
  const lim = d === 1 ? 4 : d === 2 ? 6 : 8;
  const ax = randInt(-lim, lim);
  const ay = randInt(-lim, lim);
  const dx = 2 * randInt(1, d === 1 ? 3 : 5) * pick([1, -1]);
  const dy = (d === 1 && pick([true, false]) ? 0 : 2 * randInt(0, d === 1 ? 3 : 5)) * pick([1, -1]);
  let bx = ax + dx;
  let by = ay + dy;
  if (Math.abs(bx) > 12) bx = ax - dx;
  if (Math.abs(by) > 12) by = ay - dy;
  return { ax, ay, bx, by, mx: (ax + bx) / 2, my: (ay + by) / 2 };
}

/** Three coordinate choices that are not the right point. */
function coordWrongs(right: [number, number], extra: [number, number][]): string[] {
  const seen = new Set<string>([pt(right[0], right[1])]);
  const out: string[] = [];
  const add = (x: number, y: number) => {
    if (out.length >= 3) return;
    const label = pt(x, y);
    if (seen.has(label)) return;
    seen.add(label);
    out.push(label);
  };
  for (const [x, y] of extra) add(x, y);
  let k = 1;
  while (out.length < 3) {
    add(right[0] + k, right[1]);
    add(right[0], right[1] + k);
    k++;
  }
  return out;
}

function endpointQuestion(prompt: string, known: [number, number], mid: [number, number], other: [number, number]): Question {
  const [kx, ky] = known;
  const [mx, my] = mid;
  const [ox, oy] = other;
  return pickOne(
    prompt,
    pt(ox, oy),
    coordWrongs(other, [
      [mx, my],
      [kx, ky],
      [ox, ky],
      [kx, oy],
      [2 * mx - ky, 2 * my - kx],
      [kx + mx, ky + my],
    ]),
    "The midpoint is halfway. The missing endpoint is twice the midpoint minus the known endpoint.",
  );
}

/** Other endpoint when A and the midpoint are known. */
const missingFromA: Maker = (d) => {
  const s = segment(d);
  return endpointQuestion(
    `Endpoint A is ${pt(s.ax, s.ay)} and the midpoint is ${pt(s.mx, s.my)}. What is endpoint B?`,
    [s.ax, s.ay],
    [s.mx, s.my],
    [s.bx, s.by],
  );
};

/** Other endpoint when B and the midpoint are known. */
const missingFromB: Maker = (d) => {
  const s = segment(d);
  return endpointQuestion(
    `Endpoint B is ${pt(s.bx, s.by)} and the midpoint is ${pt(s.mx, s.my)}. What is endpoint A?`,
    [s.bx, s.by],
    [s.mx, s.my],
    [s.ax, s.ay],
  );
};

/** The same midpoint fact, asked as "which point is the other endpoint?" */
const whichEndpoint: Maker = (d) => {
  const s = segment(d);
  return endpointQuestion(
    `The midpoint is ${pt(s.mx, s.my)} and one endpoint is ${pt(s.ax, s.ay)}. Which point is the other endpoint?`,
    [s.ax, s.ay],
    [s.mx, s.my],
    [s.bx, s.by],
  );
};

/** Slopes from the coordinates, not named in the prompt, so the reason has to be checked. */
const slopeWhy: Maker = (d) => {
  const parallel = pick([true, false]);
  const rise0 = randInt(1, d === 1 ? 3 : 4);
  let run = randInt(1, d === 1 ? 3 : 4);
  if (!parallel && rise0 === run) run += 1;
  const flip = pick([1, -1]);
  const rise = rise0 * flip;
  const b1 = randInt(-2, 2);
  const b2 = b1 + pick([2, 3, 4]);
  const a = pt(0, b1);
  const b = pt(run, b1 + rise);
  const c = pt(0, b2);
  const e = parallel ? pt(run, b2 + rise) : pt(rise0, b2 - run * flip);
  const prompt = `One line passes through ${a} and ${b}. Another passes through ${c} and ${e}. Which statement is true?`;
  const hint = "Slope is the change in y divided by the change in x. Equal slopes mean parallel lines. Slopes that multiply to −1 mean perpendicular lines.";
  if (parallel) {
    return pickOne(
      prompt,
      "The lines are parallel because their slopes are equal.",
      [
        "The lines are perpendicular because their slopes multiply to −1.",
        "The lines are the same line.",
        "Both lines are horizontal.",
      ],
      hint,
    );
  }
  return pickOne(
    prompt,
    "The lines are perpendicular because their slopes multiply to −1.",
    [
      "The lines are parallel because their slopes are equal.",
      "The lines are the same line.",
      "Both lines are horizontal.",
    ],
    hint,
  );
};

export const MATH_9: Unit[] = [
  ncMathUnit({
    id: "nc-g9-segment-endpoints",
    title: "Segment Endpoints",
    emoji: "📏",
    blurb: "Missing endpoints, and parallel or perpendicular slopes.",
    parentNote:
      "Finding the other endpoint of a segment when one endpoint and the midpoint are known, and using slopes to explain why lines are parallel or perpendicular.",
    codes: "NC.M1.G-GPE.6; NC.M1.G-GPE.5",
    text: "finding a missing endpoint from a midpoint, and using slopes to tell parallel lines from perpendicular lines",
    makers: [missingFromA, missingFromB, whichEndpoint, slopeWhy],
  }),
];
