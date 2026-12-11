import type { Question } from "@/content/types";
import { speakSegments, type SpeechLanguage, type SpeechPiece } from "./speech";
import { clearSpokenMark, showSpokenSources, type SpokenSource } from "./spokenWord";

// What read-aloud says for a question, split by language: an English prompt about a
// French or Spanish word is read by an English voice, and the French or Spanish by its own voice.

export type Segment = SpeechPiece;

/** Silence (ms) between the question and the first option, and between one option and the next. */
export const PAUSE_BEFORE_OPTIONS = 600;
export const PAUSE_BETWEEN_OPTIONS = 500;

/**
 * Splits text on « » quotations, which Core French, Spanish and lessons use to mark the language being learned
 * inside English text. `quoted` is that language: French unless a question or lesson says otherwise.
 */
export function promptSegments(text: string, quoted: SpeechLanguage = "fr"): Segment[] {
  const out: Segment[] = [];
  const re = /«([^»]*)»/g;
  let last = 0;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), lang: "en" });
    out.push({ text: m[1], lang: quoted });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), lang: "en" });
  return out.filter((s) => /[\p{L}\p{N}]/u.test(s.text));
}

interface ReadPart extends Segment {
  sources: SpokenSource[];
}

function storySources(lines: string[]): SpokenSource[] {
  return lines.map((line, i) => ({ region: `story:${i}`, display: line }));
}

function passageSources(title: string | undefined, paragraphs: string[]): SpokenSource[] {
  const sources: SpokenSource[] = [];
  if (title) sources.push({ region: "passage:title", display: title });
  paragraphs.forEach((p, i) => {
    if (p) sources.push({ region: `passage:${i}`, display: p });
  });
  return sources;
}

/** What read-aloud says, with the on-screen text each piece belongs to. */
export function readAloudCues(q: Question): ReadPart[] {
  const prompt: SpeechLanguage = q.lang ?? "en";
  const parts: ReadPart[] = [];
  if (q.visual?.type === "story") {
    parts.push({ text: q.visual.lines.join(" "), lang: q.visualLang ?? prompt, sources: storySources(q.visual.lines) });
  }
  if (q.visual?.type === "passage") {
    parts.push({
      text: [q.visual.title, ...q.visual.paragraphs].filter(Boolean).join(". ").replace(/\n/g, " "),
      lang: q.visualLang ?? prompt,
      sources: passageSources(q.visual.title, q.visual.paragraphs),
    });
  }
  const said = q.speak ?? q.prompt;
  const promptParts = q.lang ? [{ text: said, lang: prompt }] : promptSegments(said, q.quoteLang);
  for (const part of promptParts) parts.push({ ...part, sources: [{ region: "prompt", display: q.prompt }] });
  if (q.kind === "choice" || q.kind === "multi") {
    const labels = q.choices.map((c) => c.speak ?? c.label).filter((s) => s !== "");
    if (labels.length === q.choices.length) {
      labels.forEach((text, i) =>
        parts.push({
          text,
          lang: q.choicesLang ?? prompt,
          pause: i === 0 ? PAUSE_BEFORE_OPTIONS : PAUSE_BETWEEN_OPTIONS,
          sources: [{ region: `choice:${i}`, display: q.choices[i].label }],
        }),
      );
    }
  }
  if (q.kind === "highlight") {
    parts.push({
      text: q.words.join(" "),
      lang: q.visualLang ?? prompt,
      pause: PAUSE_BEFORE_OPTIONS,
      sources: [{ region: "highlight", display: q.words.join(" ") }],
    });
  }
  if (q.kind === "mistake") {
    q.steps.forEach((text, i) =>
      parts.push({
        text: `Step ${i + 1}. ${text}`,
        lang: prompt,
        pause: i === 0 ? PAUSE_BEFORE_OPTIONS : PAUSE_BETWEEN_OPTIONS,
        sources: [{ region: `mistake:${i}`, display: text }],
      }),
    );
  }
  if (q.kind === "fill") {
    parts.push({
      text: q.text.replace(/___/g, "blank"),
      lang: q.visualLang ?? prompt,
      pause: PAUSE_BEFORE_OPTIONS,
      sources: [{ region: "fill", display: q.text }],
    });
  }
  // A sort question starts with its first item picked; name it, as each later item is named once the one before is sorted.
  if (q.kind === "sort" && q.items[0]) {
    parts.push({
      text: q.items[0].label,
      lang: q.choicesLang ?? prompt,
      pause: PAUSE_BEFORE_OPTIONS,
      sources: [{ region: `sort-item:${q.items[0].id}`, display: q.items[0].label }],
    });
  }
  // Join neighbours that share a language so the voice doesn't stop and start mid-sentence (but never across a pause).
  const merged: ReadPart[] = [];
  for (const p of parts) {
    const prev = merged[merged.length - 1];
    if (prev && prev.lang === p.lang && !p.pause) {
      prev.text = `${prev.text}. ${p.text}`;
      prev.sources = [...prev.sources, ...p.sources.filter((s) => s.region !== "prompt" || !prev.sources.some((x) => x.region === "prompt"))];
    } else merged.push({ ...p, sources: [...p.sources] });
  }
  return merged;
}

/** What read-aloud says: honours `speak`, and never reads choices marked silent. */
export function readAloudSegments(q: Question): Segment[] {
  return readAloudCues(q).map(({ text, lang, pause }) => (pause === undefined ? { text, lang } : { text, lang, pause }));
}

/** The whole read-aloud text, ignoring language (for tests and captions). */
export function readAloudText(q: Question): string {
  return readAloudSegments(q).map((s) => s.text).join(". ");
}

export function speakQuestion(q: Question) {
  const cues = readAloudCues(q);
  speakSegments(cues, {
    onStart: (i) => showSpokenSources(cues[i]?.sources ?? null),
    onDone: () => clearSpokenMark(),
  });
}

/** Reads English text with « French » (or « Spanish ») quotations, each part in its own voice (lessons). */
export function speakMixed(text: string, quoted: SpeechLanguage = "fr") {
  speakSegments(promptSegments(text, quoted));
}
