import type { Course } from "../types";
import { withLessons } from "../lessons";
import { POOL as math } from "./pools/math-g9";
import { POOL as language } from "./pools/language-g9";
import { POOL as science } from "./pools/science-g9";
import { POOL as social } from "./pools/social-g9";
import { pennsylvaniaGrade } from "./kit";
import { LESSONS } from "./lessons/g9";
import { OWN } from "./units/own-g9";

// Pennsylvania Grade 9. Each subject's pool (./pools) holds the files of the units it copies from other frameworks (see ./plan),
// so the download carries those files and not the other frameworks' whole grades. LESSONS covers Pennsylvania units the
// shared Grade 9 lesson files don't already explain.
export const courses: Course[] = withLessons(
  pennsylvaniaGrade("9", { math, language, science, social }, OWN),
  LESSONS,
);
