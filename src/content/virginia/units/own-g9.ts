import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SCIENCE_9 } from "./science";

/** Virginia's own Grade 9 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  science: { units: SCIENCE_9 },
};
