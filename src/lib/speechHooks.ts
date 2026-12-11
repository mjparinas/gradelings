import type { SpeechLanguage } from "./speech";

/** Word progress while read-aloud is speaking, used to underline the word being said. */
export interface SpeechWordEvent {
  original: string;
  spoken: string;
  charIndex: number;
  charLength: number;
  language: SpeechLanguage;
  engine: "device" | "piper";
}

export interface SpeechWordHooks {
  onTap?: (original: string) => void;
  onWord?: (event: SpeechWordEvent) => void;
  onClear?: () => void;
}

let wordHooks: SpeechWordHooks | undefined;

export function setSpeechWordHooks(hooks: SpeechWordHooks | undefined) {
  wordHooks = hooks;
}

export function speechWordHooks(): SpeechWordHooks | undefined {
  return wordHooks;
}
