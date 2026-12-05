import { moneyOf } from "../money";
import { ageBandFor } from "../subjects";
import type { Course, Question, Visual } from "../types";

// A small stand-in for vitest's `expect` with the matchers these checks use. Every question is checked with dozens of
// assertions and a unit's questions are generated over and over, so vitest's own `expect` (a proxy chain and a result
// object per call) was about 90% of the time of the content suite. This one throws the same kind of error with the
// same message and costs almost nothing. Add a matcher here when a check needs one.
class Check {
  constructor(
    private readonly actual: unknown,
    private readonly message: string | undefined,
    private readonly negate = false,
  ) {}

  get not(): Check {
    return new Check(this.actual, this.message, !this.negate);
  }

  private assert(pass: boolean, wanted: string, expected?: unknown) {
    if (pass !== this.negate) return;
    const show = (v: unknown) => {
      try {
        return typeof v === "string" ? JSON.stringify(v) : (JSON.stringify(v) ?? String(v));
      } catch {
        return String(v);
      }
    };
    const detail = `expected ${show(this.actual)} ${this.negate ? "not " : ""}to ${wanted}${expected === undefined ? "" : ` ${show(expected)}`}`;
    throw new Error(this.message ? `${this.message}: ${detail}` : detail);
  }

  toBe(expected: unknown) {
    this.assert(Object.is(this.actual, expected), "be", expected);
  }
  toBeGreaterThan(n: number) {
    this.assert((this.actual as number) > n, "be greater than", n);
  }
  toBeGreaterThanOrEqual(n: number) {
    this.assert((this.actual as number) >= n, "be greater than or equal to", n);
  }
  toBeLessThan(n: number) {
    this.assert((this.actual as number) < n, "be less than", n);
  }
  toBeLessThanOrEqual(n: number) {
    this.assert((this.actual as number) <= n, "be less than or equal to", n);
  }
  toBeCloseTo(n: number, digits = 2) {
    this.assert(Math.abs((this.actual as number) - n) < 10 ** -digits / 2, `be close to (${digits} digits)`, n);
  }
  toContain(item: unknown) {
    this.assert((this.actual as { includes(x: unknown): boolean }).includes(item), "contain", item);
  }
  toMatch(pattern: RegExp) {
    this.assert(pattern.test(this.actual as string), "match", String(pattern));
  }
}

function expect(actual: unknown, message?: string): Check {
  return new Check(actual, message);
}

// The checks every generated question must pass (fair choices, a fitting keypad, the maths right).
// Shared by the curriculum's per-grade fairness tests and by Math Facts (`src/lib/facts.test.ts`).

const KEYPAD_PATTERN: Record<string, RegExp> = {
  number: /^\d+$/,
  integer: /^-?\d+$/,
  decimal: /^-?\d+(\.\d+)?$/,
  fraction: /^-?\d+(\/\d+|\.\d+)?$/,
};

function numericValue(text: string): number {
  if (text.includes("/")) {
    const [a, b] = text.split("/").map(Number);
    return a / b;
  }
  return Number(text);
}

function checkVisual(v: Visual) {
  switch (v.type) {
    case "numberLine":
      expect(v.max).toBeGreaterThan(v.min);
      expect(v.step).toBeGreaterThan(0);
      expect((v.max - v.min) / v.step).toBeLessThanOrEqual(40);
      if (v.blankAt !== undefined) {
        expect(v.blankAt).toBeGreaterThanOrEqual(v.min);
        expect(v.blankAt).toBeLessThanOrEqual(v.max);
      }
      break;
    case "fraction":
      expect(v.denominator).toBeGreaterThan(0);
      expect(v.denominator).toBeLessThanOrEqual(24);
      expect(v.numerator).toBeGreaterThanOrEqual(0);
      expect(v.numerator).toBeLessThanOrEqual(v.denominator * 3);
      break;
    case "clock":
      expect(v.hour).toBeGreaterThanOrEqual(1);
      expect(v.hour).toBeLessThanOrEqual(12);
      expect(v.minute).toBeGreaterThanOrEqual(0);
      expect(v.minute).toBeLessThanOrEqual(59);
      break;
    case "lineAngles":
      expect(v.degrees).toBeGreaterThan(0);
      expect(v.degrees).toBeLessThan(180);
      expect(v.marks.length).toBeGreaterThanOrEqual(1);
      expect(v.marks.length).toBeLessThanOrEqual(3);
      if (v.layout === "cross") for (const m of v.marks) expect(m.pos.startsWith("top-")).toBe(true);
      break;
    case "angleSplit":
      expect(v.parts.length).toBeGreaterThanOrEqual(2);
      expect(v.parts.length).toBeLessThanOrEqual(3);
      for (const p of v.parts) expect(p.degrees).toBeGreaterThan(0);
      expect(v.parts.reduce((t, p) => t + p.degrees, 0)).toBeLessThanOrEqual(180.0001);
      if (v.whole === "straight") expect(Math.round(v.parts.reduce((t, p) => t + p.degrees, 0))).toBe(180);
      if (v.whole === "right") expect(Math.round(v.parts.reduce((t, p) => t + p.degrees, 0))).toBe(90);
      break;
    case "triangleFigure":
      expect(Math.round(v.angles.reduce((t, a) => t + a, 0))).toBe(180);
      for (const a of v.angles) expect(a).toBeGreaterThan(0);
      break;
    case "figurePair":
      expect(v.ratio).toBeGreaterThan(1);
      expect(v.a.length).toBe(v.shape === "triangle" ? 3 : 2);
      expect(v.b.length).toBe(v.shape === "triangle" ? 3 : 2);
      break;
    case "polygon":
      expect(v.sides).toBeGreaterThanOrEqual(3);
      expect(v.sides).toBeLessThanOrEqual(12);
      break;
    case "array":
      expect(v.rows).toBeGreaterThanOrEqual(1);
      expect(v.cols).toBeGreaterThanOrEqual(1);
      expect(v.rows * v.cols).toBeLessThanOrEqual(144);
      break;
    case "dots":
      expect(v.count).toBeGreaterThanOrEqual(0);
      expect(v.count).toBeLessThanOrEqual(30);
      break;
    case "blocks":
      expect(v.hundreds ?? 0).toBeLessThanOrEqual(9);
      expect(v.tens).toBeLessThanOrEqual(19);
      expect(v.ones).toBeLessThanOrEqual(19);
      break;
    case "map": {
      expect(v.rows.length).toBeGreaterThanOrEqual(2);
      expect(v.rows.length).toBeLessThanOrEqual(5);
      const width = v.rows[0].length;
      expect(width).toBeLessThanOrEqual(5);
      for (const row of v.rows) expect(row.length, "every row of a map is as wide as the first").toBe(width);
      if (v.cols) expect(v.cols.length).toBe(width);
      if (v.rowLabels) expect(v.rowLabels.length).toBe(v.rows.length);
      const names = v.rows.flat().flatMap((c) => (c ? [c.label ?? c.emoji] : []));
      expect(new Set(names).size, "two squares of a map look the same").toBe(names.length);
      break;
    }
    case "compass":
      for (const a of v.around ?? []) expect(["N", "E", "S", "W"]).toContain(a.at);
      break;
    case "grid":
      for (const p of v.points) {
        expect(Math.abs(p.x)).toBeLessThanOrEqual(v.size);
        expect(Math.abs(p.y)).toBeLessThanOrEqual(v.size);
      }
      break;
    case "bars":
      expect(v.bars.length).toBeGreaterThanOrEqual(2);
      break;
    case "pictograph":
      expect(v.rows.length).toBeGreaterThanOrEqual(2);
      if (v.each !== undefined) expect(Number.isInteger(v.each) && v.each >= 1).toBe(true);
      for (const r of v.rows) expect(r.count).toBeLessThanOrEqual(20);
      break;
    case "angle":
      expect(v.degrees).toBeGreaterThan(0);
      expect(v.degrees).toBeLessThan(360);
      break;
    case "solid":
    case "net": {
      // Every measurement is short enough to fit on its edge, and sits on an edge the solid has.
      const kind = v.type === "solid" ? v.solid : v.net;
      const allowed: Record<string, string[]> = {
        box: ["length", "width", "height"],
        cube: ["edge"],
        "triangular-prism": ["base", "height", "length"],
        cylinder: ["radius", "diameter", "height", ...(v.type === "net" ? ["circumference"] : [])],
        cone: ["radius", "diameter", "slant", ...(v.type === "solid" ? ["height"] : [])],
        "square-pyramid": ["base", "slant", ...(v.type === "solid" ? ["height"] : [])],
        stacked: ["length", "width", "height", "edge"],
      };
      if (kind === "stacked") expect(v.type).toBe("solid");
      // A cut is drawn only on the solids that have a cutting plane.
      if (v.type === "solid" && v.cut) expect(["box", "cube", "cylinder", "cone", "square-pyramid"]).toContain(kind);
      for (const [key, text] of Object.entries(v.labels ?? {})) {
        expect(allowed[kind]).toContain(key);
        expect(text.length).toBeGreaterThanOrEqual(1);
        expect(text.length).toBeLessThanOrEqual(14);
      }
      break;
    }
    case "protractor":
      for (const x of [v.from, v.to]) {
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x).toBeLessThanOrEqual(180);
      }
      expect(v.from === v.to).toBe(false);
      break;
    case "thermometer":
      expect(v.max).toBeGreaterThan(v.min);
      expect(v.values.length).toBeGreaterThanOrEqual(1);
      expect(v.values.length).toBeLessThanOrEqual(3);
      for (const x of v.values) {
        expect(x).toBeGreaterThanOrEqual(v.min);
        expect(x).toBeLessThanOrEqual(v.max);
      }
      break;
    case "move":
      if (v.move === "turn") expect(v.degrees ?? 90).toBeGreaterThan(0);
      break;
    case "circleGraph":
      expect(v.sectors.length).toBeGreaterThanOrEqual(2);
      expect(v.sectors.length).toBeLessThanOrEqual(8);
      for (const x of v.sectors) expect(x.value, "a circle graph sector needs a size").toBeGreaterThan(0);
      break;
    case "linePlot":
      expect(v.labels.length).toBe(v.counts.length);
      expect(v.labels.length).toBeGreaterThanOrEqual(2);
      expect(v.labels.length).toBeLessThanOrEqual(14);
      for (const c of v.counts) expect(Number.isInteger(c) && c >= 0 && c <= 12, "line plot stack of 0 to 12").toBe(true);
      break;
    case "plot":
      expect(v.xMax).toBeGreaterThan(v.xMin);
      expect(v.yMax).toBeGreaterThan(v.yMin);
      expect(v.series.length).toBeGreaterThanOrEqual(1);
      for (const s of v.series) {
        expect(s.points.length).toBeGreaterThanOrEqual(1);
        for (const p of s.points) {
          expect(Number.isFinite(p.x) && Number.isFinite(p.y)).toBe(true);
        }
      }
      break;
    case "tree":
      expect(v.stages.length).toBeGreaterThanOrEqual(2);
      expect(v.stages.reduce((n, st) => n * st.length, 1)).toBeLessThanOrEqual(24);
      for (const st of v.stages) expect(st.length).toBeGreaterThanOrEqual(1);
      break;
    case "joined":
      expect(v.parts.length).toBeGreaterThanOrEqual(1);
      expect(v.parts.length).toBeLessThanOrEqual(3);
      for (const part of v.parts) {
        // Both sides or neither (the unknown part).
        expect(part.w === undefined).toBe(part.h === undefined);
        if (part.w !== undefined) expect(part.w).toBeGreaterThan(0);
        if (part.h !== undefined) expect(part.h).toBeGreaterThan(0);
      }
      expect([v.cut, v.cap, v.cutTriangle].filter(Boolean).length).toBeLessThanOrEqual(1);
      if (v.cap?.shape === "triangle") expect(v.cap.h).toBeGreaterThan(0);
      if (v.cutTriangle) {
        expect(v.parts.length).toBe(1);
        expect(v.cutTriangle.base).toBeLessThan(v.parts[0].w ?? 0);
        expect(v.cutTriangle.h).toBeLessThan(v.parts[0].h ?? 0);
      }
      if (v.cap) expect(v.parts.length).toBe(1);
      if (v.cut) {
        expect(v.parts.length).toBe(1);
        // The cut must leave an L, so it is smaller than the whole in both directions.
        expect(v.cut.w).toBeLessThan(v.parts[0].w ?? 0);
        expect(v.cut.h).toBeLessThan(v.parts[0].h ?? 0);
      }
      break;
  }
}

/**
 * Evaluates arithmetic like "7 × (-8) + 3" or "(4 + 2) ÷ 3" with the usual order
 * of operations. Returns undefined for anything else (words, unknowns, units).
 */
function evaluate(text: string): number | undefined {
  // Skip mixed numbers ("7 1/2") and spaced thousands ("12 500").
  if (/\d\s+\d/.test(text)) return undefined;
  const src = text.replace(/−/g, "-").replace(/×/g, "*").replace(/÷/g, "/").replace(/\s+/g, "");
  if (!/^[\d.+\-*/()]+$/.test(src) || !/[+\-*/]/.test(src.replace(/^-/, ""))) return undefined;
  let i = 0;
  const expr = (): number => {
    let v = term();
    while (src[i] === "+" || src[i] === "-") v = src[i++] === "+" ? v + term() : v - term();
    return v;
  };
  const term = (): number => {
    let v = factor();
    while (src[i] === "*" || src[i] === "/") v = src[i++] === "*" ? v * factor() : v / factor();
    return v;
  };
  const factor = (): number => {
    if (src[i] === "-") return i++, -factor();
    if (src[i] === "(") {
      i++;
      const v = expr();
      if (src[i++] !== ")") throw new Error("bad");
      return v;
    }
    const m = /^\d+(\.\d+)?/.exec(src.slice(i));
    if (!m) throw new Error("bad");
    i += m[0].length;
    return Number(m[0]);
  };
  try {
    const v = expr();
    return i === src.length && Number.isFinite(v) ? v : undefined;
  } catch {
    return undefined;
  }
}

/** Where a visual fully determines the answer, check the maths. */
function checkMath(q: Question, answerText: string) {
  const v = q.visual;
  const n = numericValue(answerText.replace(/[^\d./-]/g, ""));
  if (v?.type === "equation") {
    const m = v.text.match(/^(.+) = \?$/);
    const expected = m ? evaluate(m[1]) : undefined;
    if (expected !== undefined) expect(n, `${v.text} → ${answerText}`).toBeCloseTo(expected, 6);
    const missing = v.text.match(/^(\d+) \+ ☐ = (\d+)$/);
    if (missing) expect(Number(missing[1]) + n).toBe(Number(missing[2]));
  }
  if (v?.type === "blocks" && q.prompt.startsWith("What number")) {
    expect(n).toBe((v.hundreds ?? 0) * 100 + v.tens * 10 + v.ones);
  }
  if (v?.type === "ruler") expect(n).toBe(v.length);
  if (v?.type === "tenFrame") expect(n).toBe(v.filled + (v.extra ?? 0));
  if (v?.type === "dots" && /^How many/.test(q.prompt)) expect(n).toBe(v.count);
  if (v?.type === "array" && /^How many/.test(q.prompt)) expect(n).toBe(v.rows * v.cols);
}

/**
 * Pre-K children are four and don't read yet: every question is a tap on pictures, with at most 3 choices, and each
 * choice is a picture, a shape or one letter or number. Tapping in order uses up to 4 pictures; sorting needs pictures.
 */
function checkPreK(q: Question) {
  expect(["choice", "say", "order", "sort", "match"], `Pre-K "${q.prompt}" is a ${q.kind} question`).toContain(q.kind);
  expect(q.visual?.type ?? "", `Pre-K "${q.prompt}" can't need reading a passage`).not.toMatch(/^(passage|story|table)$/);
  if (q.kind === "choice" || q.kind === "say") {
    expect(q.choices.length, `Pre-K "${q.prompt}" has more than 3 choices`).toBeLessThanOrEqual(3);
    for (const c of q.choices) expect(Boolean(c.emoji || c.shape || c.label.length <= 2), `Pre-K choice "${c.label}" needs a picture`).toBe(true);
  }
  if (q.kind === "match") {
    expect(q.pairs.length, `Pre-K "${q.prompt}" matches more than 3 pairs`).toBeLessThanOrEqual(3);
    for (const p of q.pairs) for (const side of [p.left, p.right]) expect(side.emoji ?? "", `Pre-K match "${side.label}" needs a picture`).not.toBe("");
  }
  if (q.kind === "order") {
    expect(q.items.length).toBeLessThanOrEqual(4);
    for (const i of q.items) expect(i.emoji ?? "", `Pre-K order item "${i.label}" needs a picture`).not.toBe("");
  }
}

// The slow part of the content tests, one grade at a time. Each grade has its own test file in this
// folder so the files run in parallel and CI can spread them over machines (see content.test.ts).
export function checkQuestion(q: Question, course: Pick<Course, "grade">) {
  const band = ageBandFor(course.grade);
  expect(q.prompt.trim()).not.toBe("");
  expect(q.hint.trim()).not.toBe("");
  if (band === "little") {
    // Little kids hear the prompt read aloud; keep it short.
    expect(q.prompt.length, `prompt too long for K/1: "${q.prompt}"`).toBeLessThanOrEqual(80);
  }
  if (q.visual) checkVisual(q.visual);
  if (course.grade === "pk") checkPreK(q);

  switch (q.kind) {
    case "choice": {
      expect(q.choices.length).toBeGreaterThanOrEqual(2);
      expect(q.choices.length).toBeLessThanOrEqual(band === "little" ? 4 : 5);
      expect(new Set(q.choices.map((c) => c.id)).size).toBe(q.choices.length);
      // Two buttons that look the same would make the question unfair.
      const looks = q.choices.map((c) => `${c.emoji ?? ""}|${c.shape ?? ""}|${c.coin ?? ""}|${c.label}`);
      expect(new Set(looks).size, `duplicate choices in "${q.prompt}"`).toBe(q.choices.length);
      expect(q.choices.map((c) => c.id)).toContain(q.answer);
      checkMath(q, q.choices.find((c) => c.id === q.answer)!.label);
      break;
    }
    case "input": {
      expect(course.grade, "Kindergarten questions can't need typing").not.toBe("k");
      const pad = q.keypad ?? "number";
      expect(q.answer, `"${q.answer}" doesn't fit the ${pad} keypad`).toMatch(KEYPAD_PATTERN[pad]);
      for (const a of q.accept ?? []) expect(a).toMatch(KEYPAD_PATTERN[pad]);
      checkMath(q, q.answer);
      break;
    }
    case "write": {
      expect(band, `write answers are for Grades 5–9, not ${course.grade}`).toBe("big");
      expect(q.answer.trim(), `empty write answer in "${q.prompt}"`).not.toBe("");
      expect(q.answer.length, `write answer too long in "${q.prompt}"`).toBeLessThanOrEqual(30);
      for (const a of q.accept ?? []) {
        expect(a.trim()).not.toBe("");
        expect(a.length, `write accept too long: "${a}"`).toBeLessThanOrEqual(30);
        expect(a, `write accept repeats the answer`).not.toBe(q.answer);
      }
      break;
    }
    case "build":
      expect(Number.isInteger(q.target)).toBe(true);
      expect(q.target).toBeGreaterThanOrEqual(1);
      expect(q.target).toBeLessThanOrEqual(q.hundreds ? 999 : 99);
      break;
    case "coins": {
      // Canada has no pennies, so Canadian amounts are multiples of 5¢; US amounts can be any number of cents.
      const smallest = q.currency === "USD" ? 1 : 5;
      expect(q.target % smallest).toBe(0);
      expect(q.target).toBeGreaterThan(0);
      expect(q.coins).toContain(smallest);
      expect(q.coins.every((c) => moneyOf(q.currency).includes(c))).toBe(true);
      break;
    }
    case "order":
      expect(q.items.length).toBeGreaterThanOrEqual(3);
      expect(q.items.length).toBeLessThanOrEqual(6);
      expect(new Set(q.items.map((i) => i.id)).size).toBe(q.items.length);
      expect(new Set(q.items.map((i) => i.label)).size).toBe(q.items.length);
      break;
    case "shade":
      expect(Number.isInteger(q.parts) && q.parts >= 2 && q.parts <= 12, `shade parts ${q.parts}`).toBe(true);
      expect(Number.isInteger(q.target) && q.target >= 1 && q.target <= q.parts, `shade target ${q.target}`).toBe(true);
      break;
    case "place": {
      const ticks = (q.max - q.min) / q.step;
      expect(Math.abs(ticks - Math.round(ticks)) < 1e-9 && ticks >= 2 && ticks <= 12, `place needs 2 to 12 whole steps, got ${ticks}`).toBe(true);
      const at = (q.target - q.min) / q.step;
      expect(Math.abs(at - Math.round(at)) < 1e-9 && q.target >= q.min && q.target <= q.max, `place target ${q.target} must sit on a tick`).toBe(true);
      expect(band, "place needs a pointer or keys, not for the littlest").not.toBe("little");
      break;
    }
    case "say": {
      expect(q.choices.length).toBeGreaterThanOrEqual(2);
      expect(q.choices.length).toBeLessThanOrEqual(band === "little" ? 4 : 5);
      expect(new Set(q.choices.map((c) => c.id)).size).toBe(q.choices.length);
      expect(new Set(q.choices.map((c) => c.label)).size, `duplicate choices in "${q.prompt}"`).toBe(q.choices.length);
      expect(q.choices.map((c) => c.id)).toContain(q.answer);
      if ("count" in q.say) {
        expect(Number.isInteger(q.say.count) && q.say.count >= 2 && q.say.count <= 20, `count ${q.say.count}`).toBe(true);
        expect(q.choices.find((c) => c.id === q.answer)?.label).toBe(String(q.say.count));
      } else {
        // The word to say is the answer's own label, so a child who taps gets the same thing right.
        expect(q.say.word.trim()).not.toBe("");
        expect(q.choices.find((c) => c.id === q.answer)?.label.toLowerCase()).toBe(q.say.word.toLowerCase());
      }
      break;
    }
    case "match": {
      expect(q.pairs.length).toBeGreaterThanOrEqual(2);
      expect(q.pairs.length).toBeLessThanOrEqual(5);
      expect(new Set(q.pairs.map((p) => p.id)).size).toBe(q.pairs.length);
      const look = (x: { label: string; emoji?: string }) => `${x.emoji ?? ""}|${x.label}`;
      // Two buttons that look the same would make a match ambiguous.
      expect(new Set(q.pairs.map((p) => look(p.left))).size, `duplicate left sides in "${q.prompt}"`).toBe(q.pairs.length);
      expect(new Set(q.pairs.map((p) => look(p.right))).size, `duplicate right sides in "${q.prompt}"`).toBe(q.pairs.length);
      break;
    }
    case "multi": {
      expect(q.choices.length).toBeGreaterThanOrEqual(3);
      expect(q.choices.length).toBeLessThanOrEqual(band === "little" ? 4 : 6);
      expect(new Set(q.choices.map((c) => c.id)).size).toBe(q.choices.length);
      const looks = q.choices.map((c) => `${c.emoji ?? ""}|${c.shape ?? ""}|${c.coin ?? ""}|${c.label}`);
      expect(new Set(looks).size, `duplicate choices in "${q.prompt}"`).toBe(q.choices.length);
      expect(new Set(q.answers).size).toBe(q.answers.length);
      for (const a of q.answers) expect(q.choices.map((c) => c.id)).toContain(a);
      expect(q.answers.length, "select-all needs at least one right answer").toBeGreaterThanOrEqual(1);
      expect(q.answers.length, "select-all needs at least one wrong choice").toBeLessThan(q.choices.length);
      break;
    }
    case "highlight": {
      expect(q.words.length).toBeGreaterThanOrEqual(3);
      expect(q.words.length).toBeLessThanOrEqual(30);
      for (const w of q.words) expect(/^\S+$/.test(w), `word "${w}" must be one word with no spaces`).toBe(true);
      expect(new Set(q.answers).size).toBe(q.answers.length);
      expect(q.answers.length).toBeGreaterThanOrEqual(1);
      expect(q.answers.length).toBeLessThanOrEqual(3);
      for (const i of q.answers) expect(Number.isInteger(i) && i >= 0 && i < q.words.length, `answer ${i} is not a word`).toBe(true);
      break;
    }
    case "mistake": {
      expect(q.steps.length).toBeGreaterThanOrEqual(3);
      expect(q.steps.length).toBeLessThanOrEqual(6);
      expect(new Set(q.steps).size).toBe(q.steps.length);
      expect(Number.isInteger(q.wrong) && q.wrong >= 0 && q.wrong < q.steps.length, `mistake step ${q.wrong}`).toBe(true);
      expect(band, "find-the-mistake needs reading").not.toBe("little");
      break;
    }
    case "fill": {
      const blanks = q.text.split("___").length - 1;
      expect(blanks, "fill needs 1 to 3 blanks").toBeGreaterThanOrEqual(1);
      expect(blanks).toBeLessThanOrEqual(3);
      expect(q.answers.length).toBe(blanks);
      expect(new Set(q.answers).size, "each blank needs a different word").toBe(blanks);
      expect(new Set(q.bank).size, "word bank repeats a word").toBe(q.bank.length);
      for (const a of q.answers) expect(q.bank).toContain(a);
      expect(q.bank.length, "word bank needs a spare word").toBeGreaterThan(blanks);
      expect(q.bank.length).toBeLessThanOrEqual(7);
      break;
    }
    case "tiles": {
      const extra = q.extra ?? [];
      expect(q.tiles.length).toBeGreaterThanOrEqual(2);
      expect(q.tiles.length).toBeLessThanOrEqual(8);
      expect(extra.length).toBeLessThanOrEqual(3);
      for (const t of [...q.tiles, ...extra]) expect(t.trim()).not.toBe("");
      // A spare tile that also appears in the answer could build a second, different right answer.
      for (const e of extra) expect(q.tiles, `spare tile "${e}" is also an answer tile`).not.toContain(e);
      const main = q.tiles.join(q.join ?? "");
      for (const a of q.accept ?? []) expect(a).not.toBe(main);
      break;
    }
    case "sort": {
      const bins = q.bins.map((b) => b.id);
      expect(bins.length).toBeGreaterThanOrEqual(2);
      expect(bins.length).toBeLessThanOrEqual(3);
      for (const item of q.items) expect(bins).toContain(item.bin);
      for (const bin of bins) expect(q.items.some((i) => i.bin === bin)).toBe(true);
      expect(new Set(q.items.map((i) => i.id)).size).toBe(q.items.length);
      expect(q.items.length).toBeLessThanOrEqual(8);
      break;
    }
  }
}

