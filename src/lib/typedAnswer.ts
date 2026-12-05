import { US_SPELLING } from "@/content/locale";
import { ANSWER_LABEL_MAX } from "./questionLabel";

/** Max length for a closed `write` answer (matches logged `a` / `g`). */
export const WRITE_ANSWER_MAX = ANSWER_LABEL_MAX;

/** Max characters a child can type in the box (a little room past the answer cap). */
export const WRITE_ENTRY_MAX = 60;

// Map every known CA and US spelling to one Canadian key so colour/color and centre/center match.
const TO_CANADIAN: ReadonlyMap<string, string> = (() => {
  const map = new Map<string, string>();
  for (const [ca, us] of US_SPELLING) {
    map.set(ca, ca);
    map.set(us, ca);
  }
  return map;
})();

/** Lowercase, strip punctuation, collapse spaces, and fold CA/US/UK spelling to a Canadian key. */
export function normaliseTypedAnswer(text: string): string {
  const cleaned = text
    .normalize("NFKC")
    .toLowerCase()
    // Drop apostrophes so don't ≡ dont; turn other punctuation into spaces (well-known ≡ well known).
    .replace(/['’`]/g, "")
    .replace(/[^\p{L}\p{N}\s]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!cleaned) return "";
  return cleaned
    .split(" ")
    .map((word) => TO_CANADIAN.get(word) ?? word)
    .join(" ");
}

/** True when `entry` matches the canonical answer or any accepted alternative after normalise. */
export function isRightTypedAnswer(answer: string, entry: string, accept: string[] = []): boolean {
  const e = normaliseTypedAnswer(entry);
  if (!e) return false;
  const accepted = [answer, ...accept].map(normaliseTypedAnswer).filter(Boolean);
  return accepted.includes(e);
}
