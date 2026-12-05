import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SCIENCE_COPIES } from "./copies-g9";
import { ARGUMENT_REVISION } from "./language-g9";
import { COASTAL_WETLANDS } from "./science-g9";
import { SOCIAL_9 } from "./social-g9";

/** Louisiana's own Grade 9 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  language: { units: [ARGUMENT_REVISION] },
  science: { units: [...SCIENCE_COPIES, COASTAL_WETLANDS] },
  social: { units: SOCIAL_9 },
};
