// The content model. Nothing here is specific to one province or country:
// units carry learning-standard text per framework (e.g. "ca-bc"), and the
// scoring scheme and report-card language live with the framework.

import type { DiagramVisual } from "./diagramTypes";
import type { Diagram } from "./diagrams/types";
import type { MapVisual } from "./mapVisual";
import type { Currency } from "./money";
import type { RegisteredId } from "./registry";

export type GradeId = "pk" | "k" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
export type SubjectId = "math" | "language" | "science" | "social" | "immersion" | "core-french" | "spanish";

/** A second language that questions are read aloud in (French Immersion and Core French, Spanish). */
export type QuestionLanguage = "fr" | "es";
/** A curriculum framework: a province, state or national standard set. One per manifest in ./registry. */
export type FrameworkId = RegisteredId;
/** UI and wording adapt to the child's age band. */
export type AgeBand = "little" | "middle" | "big";

export type ShapeName =
  | "triangle"
  | "square"
  | "rectangle"
  | "pentagon"
  | "hexagon"
  | "octagon"
  | "circle"
  | "oval"
  | "rhombus"
  | "trapezoid"
  | "parallelogram"
  | "cube"
  | "sphere"
  | "cylinder"
  | "cone"
  | "rectangular-prism"
  | "pyramid";

/** Pictures drawn above a question to help explain it. */
export type Visual =
  /** A town map or a compass rose (`./mapVisual`). */
  | MapVisual
  /** Big maths or text; each ☐ is drawn as a blank box. */
  | { type: "equation"; text: string }
  | { type: "emoji"; emoji: string; caption?: string }
  /** A row of emoji, optionally ending in a "?" blank (patterns). */
  | { type: "emojiRow"; items: string[]; showBlank?: boolean }
  /** Objects to count, laid out in a neat grid. */
  | { type: "dots"; count: number; emoji?: string }
  /** Base-ten blocks. */
  | { type: "blocks"; hundreds?: number; tens: number; ones: number }
  /** Coins and bills, in cents (5, 10, 25, 100, 200, 500, 1000, 2000, 5000; US money adds 1 and 50). */
  | { type: "coins"; coins: number[]; currency?: Currency }
  | { type: "ruler"; length: number; emoji: string }
  | {
      type: "pictograph";
      title: string;
      /** `count` is the number of pictures drawn. */
      rows: { label: string; emoji: string; count: number }[];
      /** How many each picture stands for. Defaults to 1. */
      each?: number;
    }
  | { type: "bars"; title: string; bars: { label: string; value: number; emoji?: string }[] }
  | { type: "table"; title?: string; headers: string[]; rows: (string | number)[][] }
  | { type: "shape"; shape: ShapeName }
  /** `labels` (one per segment) are written on the segments, e.g. the numbers 1 to 6. */
  | { type: "spinner"; segments: string[]; labels?: string[] }
  | { type: "towers"; heights: number[]; showBlank?: boolean }
  /** A short story, one line per sentence. */
  | { type: "story"; lines: string[] }
  /**
   * A longer reading passage with an optional title. In a poem, put a line break (`\n`) between lines of a
   * stanza and use an empty string between stanzas.
   */
  | { type: "passage"; title?: string; paragraphs: string[] }
  | { type: "tenFrame"; filled: number; extra?: number }
  /** Geometry figures: crossing lines, angles on a line, triangles, similar figures, regular polygons. */
  | DiagramVisual
  /** An analog clock. When `hourOnly`, the minute hand is hidden (hour-hand practice). */
  | { type: "clock"; hour: number; minute: number; hourOnly?: boolean }
  /** A number line; `blankAt` shows a "?" at that value, `jumps` draws hops. */
  | {
      type: "numberLine";
      min: number;
      max: number;
      step: number;
      labelEvery?: number;
      marks?: number[];
      blankAt?: number;
      jumps?: { from: number; to: number }[];
    }
  /** A fraction model: shaded parts of a bar or circle. */
  | { type: "fraction"; numerator: number; denominator: number; shape?: "bar" | "circle" }
  /** Rows × columns of objects (multiplication arrays). */
  | { type: "array"; rows: number; cols: number; emoji?: string }
  /** A big letter, word or symbol card. */
  | { type: "letter"; text: string; caption?: string }
  /** Points on a coordinate grid (first quadrant unless min is negative). */
  | { type: "grid"; size: number; min?: number; points: { x: number; y: number; label?: string }[] }
  /** An angle drawn with two rays. */
  | { type: "angle"; degrees: number }
  /** A 3-D solid with its measurements written on the edges ("5 cm", or "?" for the one to find). */
  | { type: "solid"; solid: SolidKind; labels?: SolidLabels; cut?: SolidCut }
  /** The flat net of a 3-D solid, with measurements on its edges. */
  | { type: "net"; net: SolidKind; labels?: SolidLabels }
  /** A science drawing (circuit, cell, Moon orbit, seasons, day and night). `label` describes it for screen readers. */
  | { type: "diagram"; diagram: Diagram; label: string }
  /** A circle graph; each sector's size follows its `value`, and `show` (default: nothing) is a second line written on it. */
  | { type: "circleGraph"; title?: string; sectors: { label: string; value: number; show?: string }[] }
  /** A line plot: a stack of X's (or dots, for a dot plot) above each label on a number line. */
  | { type: "linePlot"; title?: string; labels: string[]; counts: number[]; caption?: string; mark?: "dot" }
  /** Lines or points on a labelled grid (line graphs, a plotted line, a curve). `marks` are open circles for points to find. */
  | {
      type: "plot";
      title?: string;
      xLabel?: string;
      yLabel?: string;
      xMin: number;
      xMax: number;
      yMin: number;
      yMax: number;
      xStep?: number;
      yStep?: number;
      /** Name the marks 1, 2, 3… along the x-axis (times of day, weeks) instead of numbering it. */
      xLabels?: string[];
      series: { points: { x: number; y: number }[]; line?: boolean; dots?: boolean; label?: string }[];
      marks?: { x: number; y: number; label?: string }[];
    }
  /** A tree diagram: every outcome of one stage branches to every outcome of the next (up to 24 ends). */
  | { type: "tree"; title?: string; stages: string[][] }
  /**
   * A protractor with the two rays of an angle. `from` and `to` are where the rays cross the scale that starts at 0 on
   * the right-hand end (0 to 180); `twoScales` also prints the outer scale, which starts at 0 on the left.
   */
  | { type: "protractor"; from: number; to: number; twoScales?: boolean }
  /** One or more liquid thermometers, each filled to its reading (a shared scale from `min` to `max` degrees). */
  | { type: "thermometer"; values: number[]; min: number; max: number }
  /** A figure before (dashed) and after a slide, a flip or a turn. See `src/components/figureVisuals.tsx`. */
  | { type: "move"; move: "slide" | "flip" | "turn"; figure?: MoveFigure; dx?: number; dy?: number; axis?: "vertical" | "horizontal"; degrees?: number }
  /** A compass with an arrow showing which way someone faces. */
  | { type: "facing"; facing: "north" | "east" | "south" | "west" }
  /** A plain outline of a figure, for symmetry questions. */
  | { type: "figure"; figure: PlainFigure }
  /**
   * A floor plan or flat shape made of rectangles that sit side by side along a common bottom edge (drawn to scale,
   * each side labelled with its own length), or one rectangle with a rectangle cut from its top right corner.
   * A part with no `w` and `h` is the unknown one: it is drawn dashed with a "?" inside.
   */
  | {
      type: "joined";
      parts: { w?: number; h?: number }[];
      /** A rectangle cut away from the top right corner of the single part. */
      cut?: { w: number; h: number };
      /** A triangle (as wide as the part, `h` tall) on top of the single part, or a semicircle on its right end whose diameter is the part's height. */
      cap?: { shape: "triangle"; h: number } | { shape: "semicircle"; label?: string };
      /** A triangle cut out of the top edge of the single part, centred, with this base and depth. */
      cutTriangle?: { base: number; h: number };
      /** The unit written after each length ("ft"), or none to write bare numbers. */
      unit?: string;
      /** A line under the picture ("Total area: 48 sq in"). */
      caption?: string;
    };

/** The shapes a `move` picture can slide, flip or turn. "boot" is lopsided, so every move shows. */
export type MoveFigure = "boot" | "triangle" | "square" | "hexagon";

/** The outlines a `figure` picture can draw. */
export type PlainFigure = "equilateral" | "isosceles" | "scalene" | "square" | "rectangle" | "rhombus" | "parallelogram" | "circle" | "oval" | "plus";

/** A flat cut through a solid: `across` is parallel to its base, `down` is straight down through the middle. */
export type SolidCut = "across" | "down";

/** The solids that can be drawn (`solid`) or unfolded (`net`). A "stacked" solid is a box with a small cube on top; it has no net. */
export type SolidKind = "box" | "cube" | "triangular-prism" | "cylinder" | "cone" | "square-pyramid" | "stacked";

/**
 * Where a measurement is written. `length`, `width` and `height` are a box's edges (a prism's `length` is the way it
 * runs back); `edge` is a cube's; `base` is the side the solid sits on; `radius` or `diameter` belongs to a cylinder or cone;
 * `slant` is a pyramid's or cone's sloping height. A net adds `circumference` for the side of a cylinder.
 */
export type SolidLabelKey = "length" | "width" | "height" | "edge" | "base" | "radius" | "diameter" | "slant" | "circumference";
export type SolidLabels = Partial<Record<SolidLabelKey, string>>;

export interface Choice {
  id: string;
  label: string;
  emoji?: string;
  shape?: ShapeName;
  /** Draw a coin or bill worth this many cents. */
  coin?: number;
  /** What read-aloud says for this choice, if different from the label. */
  speak?: string;
}

interface BaseQuestion {
  /** What the child reads. Keep it short for little kids. */
  prompt: string;
  /** What read-aloud says, if different from the prompt (e.g. letter sounds). */
  speak?: string;
  /** Set to "fr" when the prompt (and passage) is in French, so read-aloud uses a French voice. Hints stay in English. */
  lang?: QuestionLanguage;
  /** Core French and Spanish: the answer choices are in the language even though the prompt is English. */
  choicesLang?: QuestionLanguage;
  /** Core French and Spanish: the passage or story shown above is in the language even though the prompt is English. */
  visualLang?: QuestionLanguage;
  /** The language of « » quotations inside an English prompt: French unless set (Spanish questions set "es"). */
  quoteLang?: QuestionLanguage;
  /** Shown after a miss, and again with the answer if they still need help. */
  hint: string;
  visual?: Visual;
  /** The money its coins, coin choices and pictures show. Canadian unless set. */
  currency?: Currency;
}

export interface ChoiceQuestion extends BaseQuestion {
  kind: "choice";
  choices: Choice[];
  answer: string;
}

/** Build a number with base-ten blocks (up to 99, or up to 999 with `hundreds`). */
export interface BuildQuestion extends BaseQuestion {
  kind: "build";
  target: number;
  hundreds?: boolean;
}

/** Tap coins (and bills) to make an amount in cents. */
export interface CoinsQuestion extends BaseQuestion {
  kind: "coins";
  target: number;
  coins: number[];
}

/** Tap the items in the right order. `items` is listed in the correct order. */
export interface OrderQuestion extends BaseQuestion {
  kind: "order";
  items: { id: string; label: string; emoji?: string }[];
}

/** Put each item in the right basket. */
export interface SortQuestion extends BaseQuestion {
  kind: "sort";
  bins: { id: string; label: string; emoji: string }[];
  items: { id: string; label: string; emoji: string; bin: string }[];
}

/** Type an answer on an on-screen keypad. */
export interface InputQuestion extends BaseQuestion {
  kind: "input";
  /** The canonical answer, e.g. "42", "3.5", "3/4", "-7". */
  answer: string;
  /** Other answers that also count (e.g. "6/8" for "3/4"). */
  accept?: string[];
  /** Which keys to show. */
  keypad?: "number" | "decimal" | "fraction" | "integer";
  /** Text shown after the answer box, e.g. "cm" or "¢". */
  suffix?: string;
}

/**
 * Type a short word or phrase on the device keyboard (Grades 5–9). Closed answers only: matched to
 * `answer` / `accept` after a forgiving normalise (case, spaces, punctuation, CA/US spelling).
 */
export interface WriteQuestion extends BaseQuestion {
  kind: "write";
  /** The canonical answer, Canadian spelling, at most 30 characters. */
  answer: string;
  /** Other answers that also count (synonyms or short alt phrasings). */
  accept?: string[];
}

/** Tap parts of a bar until exactly `target` of its `parts` equal parts are shaded. */
export interface ShadeQuestion extends BaseQuestion {
  kind: "shade";
  parts: number;
  target: number;
}

/**
 * Put a marker on a number line. The line runs from `min` to `max` in steps of `step`; the marker snaps to a step.
 * With `fractionDenominator`, the ticks are labelled as fractions (value / denominator) instead of decimals.
 */
export interface PlaceQuestion extends BaseQuestion {
  kind: "place";
  min: number;
  max: number;
  step: number;
  target: number;
  /** Label every n-th tick. Default: just the two ends. */
  labelEvery?: number;
  fractionDenominator?: number;
}

/**
 * Name the picture or count the objects out loud, with a tap-to-answer fallback. Where voice practice is off (the flag,
 * the child's setting, or no downloaded model) it is simply a choice question, so it needs `choices` and `answer`.
 * `say` is what a child should say: a word (with other spellings that also count), or a number to count up to.
 */
export interface SayQuestion extends BaseQuestion {
  kind: "say";
  choices: Choice[];
  answer: string;
  say: { word: string; accept?: string[] } | { count: number };
}

/** Match each item on the left with its partner on the right. Tap one, then its partner. */
export interface MatchQuestion extends BaseQuestion {
  kind: "match";
  /** 2 to 5 pairs. Every pair needs a different left and a different right. */
  pairs: { id: string; left: MatchSide; right: MatchSide }[];
}

export interface MatchSide {
  /** The words. With `picture`, these are only the picture's name for screen readers. */
  label: string;
  emoji?: string;
  /** Show just the emoji, large (a picture to match a word with). */
  picture?: boolean;
}

/** Tap every option that fits ("select all that apply"). `answers` holds the ids of the right choices. */
export interface MultiQuestion extends BaseQuestion {
  kind: "multi";
  choices: Choice[];
  answers: string[];
}

/** Tap the word or words in a sentence that answer the prompt. `words` is the sentence split on spaces. */
export interface HighlightQuestion extends BaseQuestion {
  kind: "highlight";
  words: string[];
  /** Positions in `words` that are right. */
  answers: number[];
}

/** A worked solution shown as steps; tap the step with the mistake. */
export interface MistakeQuestion extends BaseQuestion {
  kind: "mistake";
  steps: string[];
  /** The position of the step with the mistake. */
  wrong: number;
}

/** Fill the blanks from a word bank. `text` marks each blank with `___`; `answers` has the word for each blank in order. */
export interface FillQuestion extends BaseQuestion {
  kind: "fill";
  text: string;
  bank: string[];
  answers: string[];
}

/**
 * Build a word, sentence or equation from tiles. `tiles` is the right sequence; `extra` tiles are decoys.
 * The tiles are joined with `join` ("" for letters, " " for words). `accept` lists other joined answers that count.
 */
export interface TilesQuestion extends BaseQuestion {
  kind: "tiles";
  tiles: string[];
  extra?: string[];
  join?: "" | " ";
  accept?: string[];
}

export type Question =
  | ChoiceQuestion
  | BuildQuestion
  | CoinsQuestion
  | OrderQuestion
  | SortQuestion
  | InputQuestion
  | WriteQuestion
  | ShadeQuestion
  | PlaceQuestion
  | MatchQuestion
  | MultiQuestion
  | HighlightQuestion
  | MistakeQuestion
  | FillQuestion
  | TilesQuestion
  | SayQuestion;

export interface GenerateOptions {
  /** 1 = easier, 2 = on level, 3 = stretch. Units may ignore it. */
  difficulty?: 1 | 2 | 3;
}

/**
 * A short "how it works" a child can open before practising: a few steps and one worked example.
 * Practice only; it never changes scoring. Keep steps short, in kid-facing words.
 */
export interface Lesson {
  /** 2 to 4 short steps. Kindergarten and Grade 1 steps stay under 80 characters. */
  steps: string[];
  example: {
    question: string;
    /** The working, one line per step. */
    work: string[];
    answer: string;
    /** A picture to show beside the example. */
    visual?: Visual;
  };
}

/**
 * A narrower skill inside a unit ("Adding 3-digit numbers" inside "Add and subtract to 1000"). Skills are a finer way to
 * practise and to read a report: answers still count toward the unit (its key, level and report-card row are unchanged,
 * so no progress moves), and are also tagged with the skill id so a child's skill totals can be worked out from events.
 */
export interface Skill {
  /** Lower-case words and hyphens, unique inside the unit. Stored on answer events, so never rename one in use. */
  id: string;
  title: string;
  /** One short, kid-facing line. */
  blurb: string;
  /** Returns 6–10 questions about this skill alone (same rules as `Unit.generate`). */
  generate: (opts?: GenerateOptions) => Question[];
}

export interface Unit {
  id: string;
  title: string;
  emoji: string;
  /** One short, kid-facing line. */
  blurb: string;
  /** Plain-language note for parents. */
  parentNote: string;
  /** The learning standard this unit practises, per framework. */
  standards: Partial<Record<FrameworkId, string>>;
  /**
   * The standard for every framework `standards` doesn't name, for a course every framework offers (Spanish). Filled
   * in by mergeCourses (./index), so a grade file needn't import the registry to list every framework.
   */
  standardElsewhere?: string;
  /** An optional short lesson. Added per grade in ./lessons, so it can be shared by every province that uses the unit. */
  lesson?: Lesson;
  /** Optional narrower skills inside the unit (see `Skill`). The unit still practises and reports as one. */
  skills?: Skill[];
  /** Returns 6–10 questions. Must only use the helpers in ../random (never Math.random). */
  generate: (opts?: GenerateOptions) => Question[];
}

/** One grade's units in one subject. */
export interface Course {
  grade: GradeId;
  subject: SubjectId;
  /** Big Ideas (or equivalent) per framework, shown to parents. */
  bigIdeas: Partial<Record<FrameworkId, string[]>>;
  /** The Big Ideas for every framework `bigIdeas` doesn't name (see Unit.standardElsewhere). */
  bigIdeasElsewhere?: string[];
  units: Unit[];
  /**
   * Units another framework's content already provides that this framework also uses as they
   * are. The standards listed here are added to the unit, so progress carries over if a family
   * switches between the two.
   */
  shares?: Record<string, { standards: Partial<Record<FrameworkId, string>> }>;
  /** The order of unit ids a framework shows them in. Units it doesn't list come last. */
  order?: Partial<Record<FrameworkId, string[]>>;
}
