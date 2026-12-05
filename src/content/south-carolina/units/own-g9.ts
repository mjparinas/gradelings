import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { LANGUAGE_9 } from "./language-g9";
import { UNITS as science } from "./science-g9";
import { UNITS as social } from "./social-g9";

/** South Carolina's own Grade 9 units, by subject. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  language: { units: LANGUAGE_9 },
  ...(science.length ? { science: { units: science } } : {}),
  ...(social.length ? { social: { units: social } } : {}),
};
