import { pick, randInt, shuffle } from "../../random";
import type { GenerateOptions, Question, Unit } from "../../types";
import { num, pickOne, type D, type Maker } from "../../washington/units/math-kit";
import { ind } from "../cite";

// Indiana Algebra I: how the solutions of a quadratic equation, the zeros of the function, the x-intercepts of its graph
// and the factors of the expression are the same numbers, and that every quadratic has two complex solutions that may
// or may not be real (AI.QE.6). Written for Indiana with the small helpers the Washington units already bring into the
// Grade 9 download, so it adds no other state's files.

/** "x − 3" for 3 and "x + 3" for −3. */
const factor = (r: number) => (r < 0 ? `x + ${-r}` : `x − ${r}`);
/** A number as a choice label, with a true minus sign. */
const n = (r: number) => (r < 0 ? `−${-r}` : String(r));

/** Two different, non-zero roots that aren't opposites, so every sign mix-up is a different choice. */
function roots(d: D): [number, number] {
  const top = d === 1 ? 5 : 8;
  for (;;) {
    const p = randInt(-top, top);
    const q = randInt(-top, top);
    if (p !== 0 && q !== 0 && p !== q && p !== -q) return p < q ? [p, q] : [q, p];
  }
}

const pair = (a: number, b: number) => `${n(a)} and ${n(b)}`;

const interceptsFromFactors: Maker = (d) => {
  const [p, q] = roots(d);
  return pickOne(
    `What are the x-intercepts of the graph of y = (${factor(p)})(${factor(q)})?`,
    pair(p, q),
    [pair(-q, -p), pair(Math.min(p, -q), Math.max(p, -q)), pair(Math.min(-p, q), Math.max(-p, q))],
    "Each factor is 0 at one x-intercept. Set each factor equal to 0.",
  );
};

const solveFactored: Maker = (d) => {
  const [p, q] = roots(d);
  const sol = (a: number, b: number) => `x = ${n(a)} or x = ${n(b)}`;
  return pickOne(
    `Solve (${factor(p)})(${factor(q)}) = 0.`,
    sol(p, q),
    [sol(-q, -p), sol(Math.min(p, -q), Math.max(p, -q)), sol(Math.min(-p, q), Math.max(-p, q))],
    "A product is 0 only when one of its factors is 0.",
  );
};

const factorsFromIntercepts: Maker = (d) => {
  const [p, q] = roots(d);
  const form = (a: number, b: number) => `y = (${factor(a)})(${factor(b)})`;
  return pickOne(
    `A parabola crosses the x-axis at x = ${n(p)} and x = ${n(q)}. Which could be its equation?`,
    form(p, q),
    [form(-p, -q), form(p, -q), form(-p, q)],
    `A zero at x = r means (x − r) is a factor. For a negative zero, x − (−r) is x + r.`,
  );
};

const findStretch: Maker = (d) => {
  const [p, q] = roots(d);
  const a = pick(d === 1 ? [1, 2, -1] : [2, 3, -1, -2]);
  const x0 = pick([p - 1, q + 1, 0].filter((x) => x !== p && x !== q));
  const y0 = a * (x0 - p) * (x0 - q);
  return num(
    `A parabola has zeros at ${n(p)} and ${n(q)}, so y = a(${factor(p)})(${factor(q)}). It passes through (${n(x0)}, ${n(y0)}). What is a?`,
    a,
    `Put in the point: ${n(y0)} = a(${n(x0 - p)})(${n(x0 - q)}), then solve for a.`,
    { min: -4, max: 4, label: n },
  );
};

const realCount: Maker = (d) => {
  const h = randInt(-4, 4);
  const k = pick(d === 1 ? [4, -4, 0] : [1, 3, 9, -1, -9, 0]);
  const shift = h === 0 ? "x²" : `(${factor(h)})²`;
  const eqn = k === 0 ? `y = ${shift}` : `y = ${shift} ${k < 0 ? "−" : "+"} ${Math.abs(k)}`;
  const right = k > 0 ? "none: its two solutions are not real" : k === 0 ? "one, a repeated solution" : "two";
  return pickOne(
    `The graph of ${eqn} opens up with its lowest point at (${n(h)}, ${n(k)}). How many real zeros does it have?`,
    right,
    ["none: its two solutions are not real", "one, a repeated solution", "two", "infinitely many"].filter((x) => x !== right),
    "Count the places where the graph meets the x-axis. A parabola that opens up and sits above the x-axis never meets it.",
  );
};

const IDEAS: [string, string, string[], string][] = [
  ["If x = 4 is a solution of a quadratic equation, then for the quadratic expression, x − 4 is…", "a factor", ["the vertex", "the y-intercept", "the leading coefficient"], "A solution r gives a factor (x − r)."],
  ["The x-intercepts of the graph of y = f(x) are the same numbers as…", "the zeros of f", ["the y-intercepts", "the slope", "the vertex"], "At an x-intercept, y = f(x) = 0."],
  ["Counting repeated solutions, how many complex solutions does every quadratic equation have?", "two", ["one", "three", "it depends on the vertex"], "Some of them may not be real numbers."],
  ["A parabola touches the x-axis at exactly one point. Its equation has…", "one repeated real solution", ["two different real solutions", "no solutions at all", "three real solutions"], "The two solutions are the same number."],
  ["A parabola never meets the x-axis. What is true of its equation's solutions?", "there are two, and neither is a real number", ["there are none at all", "there is one real solution", "there are two real solutions"], "Every quadratic has two complex solutions."],
  ["Which point is on the x-axis and is a zero of y = (x − 6)(x + 1)?", "(6, 0)", ["(0, 6)", "(−6, 0)", "(0, −6)"], "Zeros sit on the x-axis, where y = 0."],
];

const idea: Maker = () => {
  const [prompt, right, wrong, hint] = pick(IDEAS);
  return pickOne(prompt, right, wrong, hint);
};

const MAKERS: Maker[] = [interceptsFromFactors, solveFactored, factorsFromIntercepts, findStretch, realCount, idea];

export const MATH_9: Unit[] = [
  {
    id: "in-g9-quadratic-zeros",
    title: "Zeros, Intercepts and Factors",
    emoji: "🎯",
    blurb: "Where a parabola meets the x-axis",
    parentNote:
      "Practices how a quadratic's factors, the zeros of the function, the x-intercepts of its graph and the solutions of the equation are the same numbers, finding the stretch a from one more point, and telling when a parabola has two, one or no real zeros.",
    standards: ind(
      "AI.QE.6",
      "how the solutions of a quadratic equation, the zeros of the function, the x-intercepts of its graph and the factors of the expression are related",
    ),
    generate: (opts?: GenerateOptions): Question[] => {
      const d: D = opts?.difficulty ?? 2;
      const out: Question[] = [];
      let pool: Maker[] = [];
      while (out.length < 8) {
        if (!pool.length) pool = shuffle(MAKERS);
        out.push(pool.pop()!(d));
      }
      return out;
    },
  },
];
