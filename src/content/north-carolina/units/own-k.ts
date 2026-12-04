import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SCIENCE_K } from "./science-k";

/** North Carolina's own Kindergarten units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  science: { units: SCIENCE_K },
};
