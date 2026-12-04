import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { MATH_COPIES_5, SCIENCE_COPIES_5 } from "./copies";

/** Virginia's own Grade 5 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: MATH_COPIES_5 },
  science: { units: SCIENCE_COPIES_5 },
};
