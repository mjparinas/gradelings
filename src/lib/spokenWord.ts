// Which word read-aloud is saying right now, so the question and its answers can underline it.

import { piperText } from "./piper";
import type { SpeechLanguage } from "./speech";
import { setSpeechWordHooks, type SpeechWordEvent } from "./speechHooks";

export interface WordSpan {
  text: string;
  start: number;
  end: number;
}

export interface SpokenSource {
  region: string;
  display: string;
}

export interface SpokenMark {
  /** Region being read as part of a question, or omitted when a tapped answer is spoken. */
  region?: string;
  /** The text that was spoken, used to match a tapped answer to what is on screen. */
  text: string;
  start: number;
  end: number;
}

export type { SpeechWordEvent };

const listeners = new Set<() => void>();
let mark: SpokenMark | null = null;
let sources: SpokenSource[] | null = null;
let tapText: string | null = null;

function emit() {
  for (const listener of listeners) listener();
}

export function subscribeSpokenMark(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSpokenMark(): SpokenMark | null {
  return mark;
}

export function setSpokenMark(next: SpokenMark | null) {
  mark = next;
  emit();
}

export function clearSpokenMark() {
  tapText = null;
  sources = null;
  if (mark) {
    mark = null;
    emit();
  }
}

export function showSpokenSources(next: SpokenSource[] | null) {
  sources = next;
  tapText = null;
}

export function wordSpans(text: string): WordSpan[] {
  const out: WordSpan[] = [];
  const re = /\S+/g;
  for (let m = re.exec(text); m; m = re.exec(text)) out.push({ text: m[0], start: m.index, end: m.index + m[0].length });
  return out;
}

export function wordIndexAt(text: string, charIndex: number): number {
  const words = wordSpans(text);
  if (words.length === 0) return -1;
  const hit = words.findIndex((w) => charIndex >= w.start && charIndex < w.end);
  if (hit >= 0) return hit;
  const next = words.findIndex((w) => w.start >= charIndex);
  return next >= 0 ? next : words.length - 1;
}

export function wordLengthAt(text: string, charIndex: number): number {
  const rest = text.slice(Math.max(0, charIndex));
  const m = rest.match(/^\S+/);
  return m ? m[0].length : 1;
}

const norm = (s: string) => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "");

function related(display: string, spoken: string, expanded: string[]): boolean {
  const sn = norm(spoken);
  if (!sn) return false;
  const dn = norm(display);
  if (expanded.includes(sn) || dn === sn) return true;
  return dn.length > 0 && (dn.includes(sn) || sn.includes(dn));
}

/** Which display word each spoken word belongs to, or -1 when that spoken word is not on screen. */
export function mapSpokenWords(display: readonly { text: string }[], spoken: string, expand: (token: string) => string): number[] {
  const said = wordSpans(spoken);
  const expanded = display.map((w) => wordSpans(expand(w.text)).map((p) => norm(p.text)).filter(Boolean));
  const pieces: number[] = [];
  expanded.forEach((parts, i) => {
    for (let k = 0; k < parts.length; k++) pieces.push(i);
  });
  if (pieces.length === said.length) return pieces;

  const map: number[] = [];
  let d = 0;
  let consumed = 0;
  for (let s = 0; s < said.length; s++) {
    const sn = said[s].text;
    while (d < display.length && expanded[d].length === 0 && !norm(display[d].text)) d++;
    if (d >= display.length) {
      map.push(-1);
      continue;
    }
    if (!related(display[d].text, sn, expanded[d])) {
      let found = -1;
      for (let i = d; i < display.length; i++) {
        if (related(display[i].text, sn, expanded[i])) {
          found = i;
          break;
        }
      }
      if (found < 0) {
        map.push(-1);
        continue;
      }
      d = found;
      consumed = 0;
    }
    map.push(d);
    consumed++;
    if (consumed >= Math.max(1, expanded[d].length)) {
      d++;
      consumed = 0;
    }
  }
  return map;
}

const STRETCHED = /\b(?:([bcdfghjklmnpqrstvz])\1{2,}|(sh|ch|th)h+)\b/gi;
const SOUND_OF: Record<string, string> = { c: "k", q: "k" };
const BLANK: Record<SpeechLanguage, string> = { en: " blank ", fr: " mot manquant ", es: " palabra que falta " };

/** The same spoken form read-aloud uses, so a changed symbol still lines up with the word on screen. */
function spokenForm(text: string, language: SpeechLanguage): string {
  const blank = BLANK[language];
  const stretched =
    language === "en"
      ? text.replace(STRETCHED, (_, letter: string | undefined, pair: string | undefined) => {
          const sound = pair ?? letter!;
          return `${SOUND_OF[sound.toLowerCase()] ?? sound}uh`;
        })
      : text;
  return stretched.replace(/☐/g, blank).replace(/(\d+)¢/g, "$1 cents").replace(/−/g, " minus ").replace(/_{2,}/g, blank).replace(/\s+/g, " ").trim();
}

function expandFor(engine: "device" | "piper", language: SpeechLanguage) {
  return (token: string) => {
    const said = spokenForm(token, language);
    return engine === "piper" ? piperText(said, language) : said;
  };
}

function markWord(words: WordSpan[], index: number, region: string | undefined, text: string) {
  const word = words[index];
  if (!word) {
    setSpokenMark(null);
    return;
  }
  setSpokenMark({ region, text, start: word.start, end: word.end });
}

export function handleSpeechWord(event: SpeechWordEvent) {
  const expand = expandFor(event.engine, event.language);
  if (sources) {
    const displayWords = sources.flatMap((source) => wordSpans(source.display).map((word) => ({ ...word, region: source.region })));
    const map = mapSpokenWords(displayWords, event.spoken, expand);
    const wi = wordIndexAt(event.spoken, event.charIndex);
    const di = map[wi];
    if (di == null || di < 0) {
      setSpokenMark(null);
      return;
    }
    const word = displayWords[di];
    setSpokenMark({ region: word.region, text: word.text, start: word.start, end: word.end });
    return;
  }
  const original = tapText ?? event.original;
  const words = wordSpans(original);
  const map = mapSpokenWords(words, event.spoken, expand);
  const wi = wordIndexAt(event.spoken, event.charIndex);
  const di = map[wi];
  if (di == null || di < 0) {
    setSpokenMark(null);
    return;
  }
  markWord(words, di, undefined, original);
}

export function spokenTextMatches(display: string, spoken: string): boolean {
  if (display === spoken) return true;
  const clean = (s: string) => s.replace(/[^\p{L}\p{N}'’-]/gu, "").toLowerCase();
  const a = clean(display);
  const b = clean(spoken);
  return a.length > 0 && a === b;
}

setSpeechWordHooks({
  onTap(original) {
    sources = null;
    tapText = original;
  },
  onWord: handleSpeechWord,
  onClear() {
    clearSpokenMark();
  },
});
