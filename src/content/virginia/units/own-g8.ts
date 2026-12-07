import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { SOCIAL_COPIES_8 } from "./copies";
import { RESOURCES_8 } from "./resources-g8";
import { BOX_PLOTS_8, INEQUALITIES_8, TRANSLATIONS_REFLECTIONS_8 } from "./math-g8";
import { SOCIAL_8 } from "./social-g78";

/** Virginia's own Grade 8 units. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  math: { units: [BOX_PLOTS_8, TRANSLATIONS_REFLECTIONS_8, INEQUALITIES_8] },
  social: { units: [...SOCIAL_COPIES_8, ...SOCIAL_8, RESOURCES_8] },
};
