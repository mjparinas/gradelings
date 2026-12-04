import type { Course } from "../types";
import { courseOf, type Pool } from "../placement";
import { units as albertaG5Science_units } from "../alberta/g5-science";
import { STORY_READER_5 as californiaUnitsLanguageG5_STORY_READER_5 } from "../california/units/language-g5";
import { INFO_READER_5 as californiaUnitsLanguageG5_INFO_READER_5 } from "../california/units/language-g5";
import { SENTENCES_SIGNALS_5 as californiaUnitsLanguageG5_SENTENCES_SIGNALS_5 } from "../california/units/language-g5";
import { LINE_PLOTS_5 as californiaUnitsMathG5_LINE_PLOTS_5 } from "../california/units/math-g5";
import { SOCIAL_7 as californiaUnitsSocialG7_SOCIAL_7 } from "../california/units/social-g7";
import { course as gradesG8Social_course } from "../grades/g8/social";
import { mental as manitobaUnitsG5Math_mental } from "../manitoba/units/g5-math";
import { quadrilaterals as manitobaUnitsG5Math_quadrilaterals } from "../manitoba/units/g5-math";
import { multimodal as manitobaUnitsG5MoreLanguage_multimodal } from "../manitoba/units/g5-more-language";
import { weather as manitobaUnitsG5Science_weather } from "../manitoba/units/g5-science";
import { UNITS as newYorkUnitsSocialG5_UNITS } from "../new-york/units/social-g5";
import { UNITS as newYorkUnitsSocialG9_UNITS } from "../new-york/units/social-g9";
import { units as ontarioG5Science_units } from "../ontario/g5-science";
import { OWN_SOCIAL_7 as oregonUnitsSocialG67_OWN_SOCIAL_7 } from "../oregon/units/social-g67";
import { RML_5 as washingtonUnitsLanguageRmlMiddle_RML_5 } from "../washington/units/language-rml-middle";
import { SPELLING_5 as washingtonUnitsLanguageSpelling_SPELLING_5 } from "../washington/units/language-spelling";
import { G5_UNITS as washingtonUnitsMathMiddle_G5_UNITS } from "../washington/units/math-middle";
import { SCIENCE_5 as washingtonUnitsScience35_SCIENCE_5 } from "../washington/units/science-35";
import { withLessons } from "../lessons";
import { las } from "./cite";
import { louisianaGrade } from "./kit";
import { LESSONS } from "./lessons/g5";
import { OWN } from "./units/own-g5";

// Louisiana Grade 5. POOL holds the files of the units this grade copies from other frameworks (see ./plan),
// so the download carries those files and not the other frameworks' whole grades. LESSONS adds the lessons for
// Louisiana's own units and for units it teaches in a different grade from the original.
const POOL: Pool = {
  math: [manitobaUnitsG5Math_mental, manitobaUnitsG5Math_quadrilaterals, ...washingtonUnitsMathMiddle_G5_UNITS, californiaUnitsMathG5_LINE_PLOTS_5],
  language: [manitobaUnitsG5MoreLanguage_multimodal, washingtonUnitsLanguageRmlMiddle_RML_5, washingtonUnitsLanguageSpelling_SPELLING_5, californiaUnitsLanguageG5_STORY_READER_5, californiaUnitsLanguageG5_INFO_READER_5, californiaUnitsLanguageG5_SENTENCES_SIGNALS_5],
  science: [...ontarioG5Science_units, ...albertaG5Science_units, manitobaUnitsG5Science_weather, ...washingtonUnitsScience35_SCIENCE_5],
  social: [...californiaUnitsSocialG7_SOCIAL_7, ...gradesG8Social_course.units, ...newYorkUnitsSocialG9_UNITS, ...oregonUnitsSocialG67_OWN_SOCIAL_7, ...newYorkUnitsSocialG5_UNITS],
};

const french = courseOf("us-la", las, "5", "core-french", [
  "Recognize familiar French words and short phrases in everyday contexts.",
  "Understand simple questions and responses about age, interests, and people.",
], {
  share: {
    salutations: ["MOD.CLL.NL.1.2; MOD.CLL.NL.2.2", "understanding and using memorized greetings and introductions"],
    nombres: ["MOD.COD.NL.1.1", "recognizing and using French numbers in simple number games"],
    "genre-et-nombre": ["MOD.CLL.NL.2.3", "recognizing basic vocabulary for gender and number of familiar nouns"],
    gouts: ["MOD.CLL.NL.1.2; MOD.CLL.NL.2.2", "understanding and answering simple questions about likes and dislikes"],
    descriptions: ["MOD.CLL.NL.2.2; MOD.CLL.NL.2.3", "understanding simple descriptions and familiar vocabulary"],
  },
});

export const courses: Course[] = [...withLessons(louisianaGrade("5", POOL, OWN), LESSONS), french];
