import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SCIENCE_1 } from "./science-g1";
import { SOCIAL_1 } from "./social-g1";

/** New Mexico's own Grade 1 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  science: { units: SCIENCE_1 },
  social: { units: SOCIAL_1 },
};
