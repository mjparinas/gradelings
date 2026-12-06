import { fromBank, type BankItem } from "../bank";
import { sample, textChoice } from "../random";
import type { GenerateOptions, Question, Unit, Visual } from "../types";
import { ark } from "./cite";

// Units written for Arkansas from hand-written multiple-choice banks. The same bank feeds every difficulty: easy
// sets use only the core items, harder sets mix in the stretch items (marked with `true`). Each bank needs at least
// 24 distinct items (coverage.test.ts). Reading units add short original passages the same way.

/** prompt, right answer, wrong answers, hint, and `true` for a stretch item. */
export type Q = readonly [
  prompt: string,
  right: string,
  wrong: string[],
  hint: string,
  hard?: true,
];

/** visual (or null), prompt, right answer, wrong answers, hint, and `true` for a stretch item. */
export type R = readonly [
  visual: Visual | null,
  prompt: string,
  right: string,
  wrong: string[],
  hint: string,
  hard?: true,
];

interface Spec {
  id: string;
  title: string;
  emoji: string;
  blurb: string;
  parentNote: string;
  /** Arkansas Academic Standards codes ("H.1.4.1; G.1.4.6"), then a short plain description. */
  standards: readonly [codes: string, text: string];
  items: Q[];
  /** Questions per set (8 by convention). */
  size?: number;
}

interface ReadingSpec extends Omit<Spec, "items"> {
  items: R[];
}

/** A titled reading passage, one string per paragraph. */
export const passage = (title: string, ...paragraphs: string[]): Visual => ({
  type: "passage",
  title,
  paragraphs,
});

const toBank = ([prompt, right, wrong, hint]: Q): BankItem => ({
  prompt,
  right,
  wrong,
  hint,
});

const toQuestion = ([visual, prompt, right, wrong, hint]: R): Question =>
  textChoice(prompt, right, wrong, hint, visual ?? undefined);

export function bankUnit(spec: Spec): Unit {
  const easy = spec.items.filter((q) => !q[4]).map(toBank);
  const hard = spec.items.filter((q) => q[4]).map(toBank);
  const size = spec.size ?? 8;
  return {
    id: spec.id,
    title: spec.title,
    emoji: spec.emoji,
    blurb: spec.blurb,
    parentNote: spec.parentNote,
    standards: ark(spec.standards[0], spec.standards[1]),
    generate: (opts?: GenerateOptions): Question[] => {
      const d = opts?.difficulty ?? 2;
      const want =
        d === 1 ? 0 : d === 2 ? Math.ceil(size / 3) : Math.ceil((size * 2) / 3);
      const nHard = Math.min(want, hard.length);
      return [
        ...fromBank(easy, size - nHard),
        ...fromBank(sample(hard, nHard), nHard),
      ].slice(0, size);
    },
  };
}

/** A reading unit from hand-written items about short original passages. */
export function readingUnit(spec: ReadingSpec): Unit {
  const easy = spec.items.filter((q) => !q[5]);
  const hard = spec.items.filter((q) => q[5]);
  const size = spec.size ?? 8;
  return {
    id: spec.id,
    title: spec.title,
    emoji: spec.emoji,
    blurb: spec.blurb,
    parentNote: spec.parentNote,
    standards: ark(spec.standards[0], spec.standards[1]),
    generate: (opts?: GenerateOptions): Question[] => {
      const d = opts?.difficulty ?? 2;
      const want = d === 1 ? 0 : d === 2 ? Math.ceil(size / 3) : Math.ceil((size * 2) / 3);
      const nHard = Math.min(want, hard.length);
      return [...sample(easy, size - nHard), ...sample(hard, nHard)].map(toQuestion);
    },
  };
}
