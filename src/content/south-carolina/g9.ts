import type { Course } from "../types";
import { withLessons } from "../lessons";
import { POOL as math } from "./pools/math-g9";
import { POOL as language } from "./pools/language-g9";
import { POOL as science } from "./pools/science-g9";
import { POOL as social } from "./pools/social-g9";
import { southCarolinaGrade } from "./kit";
import { LESSONS } from "./lessons/g9";
import { OWN } from "./units/own-g9";

// South Carolina Grade 9. Each subject's pool (./pools) holds the files of the units it copies from other frameworks (see ./plan),
// so the download carries those files and not the other frameworks' whole grades. LESSONS adds lessons for South Carolina's
// own Grade 9 units that are not yet in the shared lesson files.
export const courses: Course[] = withLessons(
  southCarolinaGrade("9", { math, language, science, social }, OWN),
  LESSONS,
);
