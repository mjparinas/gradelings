import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { MATH_9 } from "./math-g9";
import { SCIENCE_9 } from "./science-g9";
import { SOCIAL_9 } from "./social-g9";

/** Indiana's own Grade 9 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: MATH_9 },
  science: { units: SCIENCE_9 },
  social: { units: SOCIAL_9 },
};
