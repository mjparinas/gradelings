import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { UNITS as language } from "./language-g7";
import { UNITS as math } from "./math-g7";
import { UNITS as science } from "./science-g7";
import { UNITS as social } from "./social-g7";

/** Arkansas's own Grade 7 units, by subject. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  ...(math.length ? { math: { units: math } } : {}),
  ...(language.length ? { language: { units: language } } : {}),
  ...(science.length ? { science: { units: science } } : {}),
  ...(social.length ? { social: { units: social } } : {}),
};
