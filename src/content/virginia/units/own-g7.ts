import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { DILATIONS_7, QUADRILATERALS_7, SCIENTIFIC_NOTATION_7, SQUARE_ROOTS_7 } from "./math-g7";
import { SOCIAL_7 } from "./social-g78";

/** Virginia's own Grade 7 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: [SCIENTIFIC_NOTATION_7, SQUARE_ROOTS_7, QUADRILATERALS_7, DILATIONS_7] },
  social: { units: SOCIAL_7 },
};
