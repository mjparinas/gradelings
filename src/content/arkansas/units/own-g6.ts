import type { OwnUnits } from "../../placement";
import type { SubjectId } from "../../types";
import { UNITS as language } from "./language-g6";
import { UNITS as science } from "./science-g6";
import { UNITS as social } from "./social-g6";

/** Arkansas's own Grade 6 units, by subject. */
export const OWN: Partial<Record<SubjectId, OwnUnits>> = {
  ...(language.length ? { language: { units: language } } : {}),
  ...(science.length ? { science: { units: science } } : {}),
  ...(social.length ? { social: { units: social } } : {}),
};
