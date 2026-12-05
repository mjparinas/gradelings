import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { MATH_K } from "./math-k";
import { SOCIAL_K } from "./social-k";

/** Nebraska's own Kindergarten units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: MATH_K },
  social: { units: SOCIAL_K },
};
