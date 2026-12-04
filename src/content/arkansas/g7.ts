import type { Course } from "../types";
import { withLessons } from "../lessons";
import { POOL as math } from "./pools/math-g7";
import { POOL as language } from "./pools/language-g7";
import { POOL as science } from "./pools/science-g7";
import { POOL as social } from "./pools/social-g7";
import { arkansasGrade } from "./kit";
import { LESSONS } from "./lessons/g7";
import { OWN } from "./units/own-g7";

// Arkansas Grade 7. Each subject's pool (./pools) holds the files of the units it copies from other frameworks (see ./plan),
// so the download carries those files and not the other frameworks' whole grades. LESSONS adds lessons for Arkansas's own units.
export const courses: Course[] = withLessons(arkansasGrade("7", { math, language, science, social }, OWN), LESSONS);
