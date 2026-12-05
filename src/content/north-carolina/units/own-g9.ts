import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { MATH_9 } from "./math-g9";
import { SOCIAL_9 } from "./social-g9";

/** North Carolina's own Grade 9 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: MATH_9 },
  social: { units: SOCIAL_9 },
};
