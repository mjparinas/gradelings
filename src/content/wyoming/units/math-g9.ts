import type { Unit } from "../../types";
import { bankUnit, type Q } from "../own";

// Wyoming Grade 9 math: describe events as subsets of a sample space with "or," "and," and "not" (S.CP.1). Dice,
// cards, spinners and coin flips give a fixed list of outcomes so students can name which outcomes belong to each
// event without yet computing probabilities.

const SAMPLE_SPACES: Q[] = [
  ["A fair six-sided die is rolled. What is the sample space?", "1, 2, 3, 4, 5, 6", ["1, 2, 3", "even numbers only", "heads, tails"], "List every possible face."],
  ["A fair coin is flipped once. What is the sample space?", "heads, tails", ["heads only", "1, 2, 3, 4, 5, 6", "yes, no, maybe"], "A coin has two faces."],
  ["A spinner has equal sections red, blue and green. What is the sample space for one spin?", "red, blue, green", ["red, blue", "1, 2, 3", "spin, no spin"], "List every color."],
  ["A card is drawn from {A, 2, 3, 4, 5}. What is the sample space?", "A, 2, 3, 4, 5", ["A, K, Q", "2, 4", "red, black"], "Only these five cards are in the set."],
  ["A fair coin is flipped twice. Which list is the whole sample space?", "HH, HT, TH, TT", ["HH, TT", "H, T", "HH, HT, TT"], "Order matters: HT is different from TH."],
  ["Event A is \"rolling an even number\" on a six-sided die. Which outcomes are in A?", "2, 4, 6", ["1, 3, 5", "2, 3, 4", "1, 2, 3, 4, 5, 6"], "Even means 2, 4 or 6."],
  ["Event B is \"rolling a number greater than 4\" on a six-sided die. Which outcomes are in B?", "5, 6", ["4, 5, 6", "1, 2, 3, 4", "6 only"], "Greater than 4 means 5 or 6."],
  ["On a six-sided die, event C is \"rolling a prime.\" Which outcomes are in C?", "2, 3, 5", ["1, 2, 3", "2, 3, 5, 7", "1, 4, 6"], "1 is not prime; 2, 3 and 5 are."],
  ["A spinner lands on red, blue, green or yellow. Event R is \"not yellow.\" Which outcomes are in R?", "red, blue, green", ["yellow only", "red, yellow", "blue, green, yellow"], "\"Not yellow\" leaves the other three."],
  ["A coin is flipped. Event H is \"heads.\" What is the complement of H?", "tails", ["heads", "heads or tails", "neither"], "The complement is everything else in the sample space."],
  ["On a six-sided die, event E is \"even.\" What is the complement of E?", "1, 3, 5", ["2, 4, 6", "1, 2, 3", "4, 5, 6"], "Odd numbers are the complement of even."],
  ["Event A is {2, 4, 6} and event B is {5, 6} on a six-sided die. What is A or B (the union)?", "2, 4, 5, 6", ["6 only", "2, 4, 5", "1, 2, 3, 4, 5, 6"], "Union keeps outcomes in A, in B, or in both."],
  ["Event A is {2, 4, 6} and event B is {5, 6}. What is A and B (the intersection)?", "6", ["2, 4, 5, 6", "2, 4, 5", "5, 6"], "Intersection keeps only outcomes in both."],
  ["A bag has marbles labeled 1 to 5. Event A is \"less than 3\" and event B is \"odd.\" What is A and B?", "1", ["1, 2", "1, 3, 5", "2"], "Less than 3 and odd: only 1."],
  ["Same bag (1 to 5). Event A is \"less than 3\" and event B is \"odd.\" What is A or B?", "1, 2, 3, 5", ["1, 3, 5", "1, 2", "2, 4"], "Union: 1, 2 from A and 1, 3, 5 from B."],
  ["A card is drawn from {A, 2, 3, 4, 5}. Event F is \"a face card\" if only A counts as a face card here. Which outcomes are in F?", "A", ["A, 2, 3", "2, 3, 4, 5", "none"], "Only A is treated as a face card in this set."],
  ["Two outcomes are mutually exclusive when…", "they share no outcomes", ["they cover the whole sample space", "they are the same event", "one is the complement of the other only by chance"], "Their intersection is empty."],
  ["Events \"heads\" and \"tails\" on one coin flip are…", "complements of each other", ["the same event", "independent rolls", "impossible together and incomplete"], "Together they make the whole sample space."],
  ["A fair tetrahedron (4 faces: 1–4) is rolled. Event G is \"at least 3.\" Which outcomes are in G?", "3, 4", ["1, 2, 3, 4", "4 only", "2, 3, 4"], "At least 3 means 3 or 4."],
  ["On that tetrahedron, what is the complement of \"at least 3\"?", "1, 2", ["3, 4", "1, 2, 3", "4"], "Not at least 3 means 1 or 2."],
  ["A spinner has sections {1, 2, 3, 4, 5, 6, 7, 8}. Event M is \"a multiple of 3.\" Which outcomes are in M?", "3, 6", ["3, 6, 9", "2, 4, 6, 8", "1, 3, 5, 7"], "3 and 6 are the multiples of 3 in 1–8; 9 is not on the spinner."],
  ["Same spinner. Event E is \"even\" and event M is \"a multiple of 3.\" What is E and M?", "6", ["3, 6", "2, 4, 6, 8", "3, 6, 8"], "Even and a multiple of 3: only 6."],
  ["Same spinner. Event E is \"even\" and event M is \"a multiple of 3.\" What is E or M?", "2, 3, 4, 6, 8", ["2, 4, 6, 8", "3, 6", "1, 2, 3, 4, 5, 6, 7, 8"], "Union of {2, 4, 6, 8} and {3, 6}."],
  ["\"Rolling a 7 on a six-sided die\" is…", "an empty event (impossible)", ["the whole sample space", "the complement of rolling a 1", "the same as rolling a 6"], "7 is not in the sample space.", true],
  ["Event A is {1, 2} and event B is {3, 4} on a six-sided die. What is A and B?", "no outcomes (empty)", ["1, 2, 3, 4", "2, 3", "1, 4"], "The sets do not overlap.", true],
  ["Why can \"rolling an even number\" be written as a subset of the sample space?", "it is the set of outcomes that match the description", ["it is a number from 0 to 1", "it is always the whole sample space", "subsets are only for cards"], "An event is a subset of outcomes.", true],
  ["A coin is flipped and a six-sided die is rolled. Which outcome is in the sample space?", "heads and 4", ["heads and 7", "tails and 0", "heads only, with no die result"], "Pair every coin result with a face from 1 to 6.", true],
  ["Event A is \"red or blue\" on a spinner with red, blue, green. Which notation matches A as a subset?", "{red, blue}", ["{red}", "{green}", "{red, blue, green}"], "\"Or\" keeps either color.", true],
  ["If the sample space is {HH, HT, TH, TT}, which subset is \"at least one heads\"?", "HH, HT, TH", ["HH only", "TT only", "HT, TH, TT"], "Leave out TT.", true],
  ["If the sample space is {HH, HT, TH, TT}, which subset is \"no heads\" (the complement of at least one heads)?", "TT", ["HH", "HT, TH", "HH, HT, TH"], "Only two tails has no heads.", true],
  ["Event A is \"a face less than 3\" on a die. Event B is \"a face greater than 4.\" What is A or B?", "1, 2, 5, 6", ["1, 2, 3, 4, 5, 6", "3, 4", "1, 2, 4, 5"], "Union of {1, 2} and {5, 6}.", true],
  ["A student says the sample space for one coin flip is {heads, tails, edge}. Why is that usually wrong in class models?", "fair-coin models treat only heads and tails as possible", ["edges always happen", "sample spaces can never have two outcomes", "tails is not an outcome"], "We model the outcomes we treat as possible.", true],
];

export const MATH_9: Unit[] = [
  bankUnit({
    id: "wy-g9-sample-spaces",
    title: "Events and Sample Spaces",
    emoji: "🎲",
    blurb: "List outcomes, then name \"and,\" \"or,\" and \"not\" events",
    parentNote:
      "Practices Wyoming S.CP.1: describing events as subsets of a sample space using categories of outcomes, and as unions (\"or\"), intersections (\"and\") and complements (\"not\"). Try a die or spinner and ask which outcomes belong to each event before talking about probability.",
    standards: [
      "S.CP.1",
      "describing events as subsets of a sample space using characteristics of the outcomes, or as unions, intersections or complements of other events",
    ],
    items: SAMPLE_SPACES,
  }),
];
