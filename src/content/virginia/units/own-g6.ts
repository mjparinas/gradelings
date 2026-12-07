import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SCIENCE_COPIES_6 } from "./copies";
import { CIRCLES_6, MULTIPLY_INTEGERS_6 } from "./math-g6";
import { SCIENCE_6 } from "./science";
import { SOCIAL_6 } from "./social-g6";

/** Virginia's own Grade 6 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: [MULTIPLY_INTEGERS_6, CIRCLES_6] },
  science: { units: [...SCIENCE_COPIES_6, ...SCIENCE_6] },
  social: { units: SOCIAL_6 },
};
