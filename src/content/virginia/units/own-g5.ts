import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SCIENCE_COPIES_5 } from "./copies";
import { PRIME_FACTORS_5, SAMPLE_SPACE_5, VARIABLES_5 } from "./math-g5";

/** Virginia's own Grade 5 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: [PRIME_FACTORS_5, SAMPLE_SPACE_5, VARIABLES_5] },
  science: { units: SCIENCE_COPIES_5 },
};
