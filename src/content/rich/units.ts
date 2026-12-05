import type { GradeRich } from "./index";
import * as q from "./questions";

// Which units mix in the newer question kinds, by grade. Add a unit here to give it some variety.

export const RICH: Record<string, GradeRich> = {
  pk: {
    "math/count-to-5": q.sayCount(2, 5),
    "language/first-sounds": q.sayPicture,
  },
  k: {
    "math/count-to-10": q.sayCount(3, 10),
    "language/first-sounds": q.sayPicture,
  },
  g1: {
    "math/numbers-to-20": q.sayCount(6, 20),
    "language/word-families": q.wordPictures,
    "language/blend-it": q.buildWord,
    "science/living-things": q.livingThings,
  },
  g2: { "science/life-cycles": q.babyAnimals },
  g3: {
    "language/word-jobs": q.wordJobs,
    "language/sentence-smarts": q.sentenceBuild,
    "math/multiplication": q.multiplyMistake,
    "math/fractions": q.fractionWords,
    "science/grouping-living-things": q.mammals,
  },
  g4: {
    "language/parts-of-speech": q.partsOfSpeech,
    "math/times-tables": q.timesTableMultiples,
    "math/equations": q.oneStepMistake,
    "math/fractions": q.equalFractions,
    "math/decimals": q.decimalFractions,
    "science/phase-changes": q.phaseChanges,
  },
  g5: {
    "language/verb-tenses": q.verbTenses,
    "language/word-roots": q.wordRootWrite,
    "math/equivalent-fractions": q.equivalentFill,
    "math/decimals": q.biggerDecimals,
  },
  g6: {
    "math/equations": q.twoStepMistake,
    "math/mixed-numbers-and-ratios": q.mixedNumberMistake,
    "math/percents-and-budgets": q.percentFractions,
    "language/figurative-language": q.idiomMeanings,
    "language/agreement": q.agreementError,
    "science/solar-system": q.gasGiants,
    "science/newtons-laws": q.newtonsLaws,
    "social/map-skills": q.mapLines,
    "social/media-literacy": q.factsAndOpinions,
    "core-french/loisirs": q.frenchHobbies,
    "immersion/marqueurs-de-relation": q.frenchLinkers,
    "spanish/comida": q.spanishFoods,
  },
  g7: {
    "math/fractions-decimals-percents": q.fractionDecimals,
    "math/integer-add-subtract": q.integerLineMistake,
    "language/literary-devices": q.deviceExamples,
    "language/modifiers-parallelism": q.notParallel,
    "science/atoms-and-elements": q.elementSymbols,
  },
  g8: {
    "math/fraction-operations": q.fractionAddMistake,
    "math/squares-and-roots": q.perfectSquares,
    "math/linear-equations": q.linearEquationMistake,
    "math/pythagorean-theorem": q.rightTriangles,
    "language/word-study": q.rootMeanings,
    "science/particles-and-matter": q.heatAdded,
  },
  g9: {
    "math/rational-numbers": q.betweenZeroAndNegativeOne,
    "math/exponent-laws": q.exponentLaws,
    "math/multi-step-equations": q.distributeMistake,
    "language/literary-elements": q.storyElements,
    "science/ecosystems": q.ecosystemRoles,
  },
};
