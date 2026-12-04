import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { MATH_COPIES, SOCIAL_COPIES } from "./copies-g9";
import { SCIENCE_9 } from "./science-g9";
import { SOCIAL_9 } from "./social-g9";
import { SOCIAL_9_DC } from "./social-g9-dc";

/** Washington, DC's own Grade 9 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  science: { units: SCIENCE_9 },
  social: { units: [...SOCIAL_9, ...SOCIAL_9_DC, ...SOCIAL_COPIES] },
  math: { units: MATH_COPIES },
};
