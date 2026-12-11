"use client";

// Read-aloud with the device's own voices (Web Speech API), so it works offline
// and costs nothing. Voice quality varies hugely between devices, so we rank the
// installed voices and pick the most natural one; parents can choose another in
// Settings (saved per device, because every device has different voices). By default the Piper
// voice (src/lib/piper.ts) downloads in the background when the app opens for a child with
// read-aloud on, or the first time the speaker button is tapped, and then reads instead of the
// device voice; until it's here, or if it fails, the device voice reads.

import { autoDownloadPiper, markPiperFailed, piperCanSpeak, piperMightSpeak, piperWanted, resetOldVoiceChoices, speakPiper, stopPiper } from "./piper";
import { speechWordHooks } from "./speechHooks";

export type { SpeechWordEvent, SpeechWordHooks } from "./speechHooks";
export { setSpeechWordHooks } from "./speechHooks";

let wordOriginal = "";
let wordLanguage: SpeechLanguage = "en";
let wordEngine: "device" | "piper" = "device";
let estimateTimers: ReturnType<typeof setTimeout>[] = [];
let sawBoundary = false;
let piperSearch = 0;

function clearEstimates() {
  for (const t of estimateTimers) clearTimeout(t);
  estimateTimers = [];
}

function reportWord(spoken: string, charIndex: number, charLength: number) {
  speechWordHooks()?.onWord?.({ original: wordOriginal, spoken, charIndex, charLength, language: wordLanguage, engine: wordEngine });
}

function scheduleWords(spoken: string, durationMs: number, offset = 0) {
  const words: { start: number; length: number }[] = [];
  const re = /\S+/g;
  for (let m = re.exec(spoken); m; m = re.exec(spoken)) words.push({ start: m.index, length: m[0].length });
  if (words.length === 0) return;
  const weights = words.map((w) => Math.max(1, w.length));
  const total = weights.reduce((a, b) => a + b, 0);
  let at = 0;
  words.forEach((word, i) => {
    const delay = at;
    estimateTimers.push(setTimeout(() => reportWord(spoken, offset + word.start, word.length), delay));
    at += (weights[i] / total) * durationMs;
  });
}

function estimateDeviceWords(spoken: string) {
  clearEstimates();
  sawBoundary = false;
  // Underline the first word as speech starts. If the voice reports word boundaries, those take over.
  reportWord(spoken, 0, spoken.match(/^\S+/)?.[0].length ?? 1);
  const words = spoken.match(/\S+/g) ?? [];
  const letters = words.reduce((n, w) => n + Math.max(1, w.length), 0);
  const duration = Math.max(400, (letters * 70) / RATE);
  estimateTimers.push(
    setTimeout(() => {
      if (sawBoundary) return;
      scheduleWords(spoken, duration);
    }, 220),
  );
}

/** English is the app's language; French is for French Immersion and Core French questions, Spanish for Spanish. */
export type SpeechLanguage = "en" | "fr" | "es";

export type VoiceQuality = "natural" | "enhanced" | "standard" | "basic";

export interface VoiceOption {
  uri: string;
  name: string;
  lang: string;
  quality: VoiceQuality;
  /** Cloud voices (e.g. "Google US English") don't work offline. */
  online: boolean;
  score: number;
}

/** The parts of SpeechSynthesisVoice we use (so ranking can be tested without a browser). */
export interface VoiceLike {
  voiceURI: string;
  name: string;
  lang: string;
  localService: boolean;
  default: boolean;
}

// Apple's joke voices: never offer these for reading to kids.
const NOVELTY = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph)\b/i;
// Apple's older "Eloquence" voices: understandable but robotic.
const ELOQUENCE = /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley)\b/i;
// Apple's better standard voices.
const APPLE_GOOD = /\b(amélie|amelie|thomas|audrey|aurélie|aurelie|marie|jacques|nicolas|paulina|juan|mónica|monica|jorge|samantha|ava|allison|susan|zoe|karen|moira|tessa|daniel|serena|evan|nathan|tom|alex|nicky|aaron|martha|arthur)\b/i;

const LOCALE_BONUS: Record<string, number> = {
  "en-ca": 12, "en-us": 8, "en-gb": 6, "en-au": 6, "en-nz": 6, "en-ie": 6,
  "fr-ca": 12, "fr-fr": 8, "fr-be": 4, "fr-ch": 4,
  // Latin American Spanish, which the Spanish course teaches, first.
  "es-mx": 12, "es-us": 10, "es-41": 10 /* es-419, Latin America, cut to five characters */, "es-co": 8, "es-ar": 6, "es-es": 6,
};

/** Scores one voice, or undefined if it shouldn't be offered at all. */
export function scoreVoice(v: VoiceLike, language: SpeechLanguage = "en"): VoiceOption | undefined {
  const lang = v.lang.replace("_", "-").toLowerCase();
  if (!lang.startsWith(language) || NOVELTY.test(v.name)) return undefined;
  const id = `${v.name} ${v.voiceURI}`;
  let quality: VoiceQuality;
  let score: number;
  if (/natural|neural|premium/i.test(id)) [quality, score] = ["natural", 100];
  else if (/enhanced/i.test(id)) [quality, score] = ["enhanced", 70];
  else if (/google|network/i.test(id)) [quality, score] = ["enhanced", 60];
  else if (ELOQUENCE.test(v.name) || /espeak/i.test(id)) [quality, score] = ["basic", 0];
  else if (/microsoft/i.test(id) && !/online/i.test(id)) [quality, score] = ["basic", 10]; // old Windows desktop voices
  else if (APPLE_GOOD.test(v.name)) [quality, score] = ["standard", 40];
  else [quality, score] = ["standard", 30];
  score += LOCALE_BONUS[lang.slice(0, 5)] ?? 2;
  if (v.default) score += 3;
  return { uri: v.voiceURI, name: v.name, lang: v.lang, quality, online: !v.localService, score };
}

/** One language's voices, most natural first. Locale only breaks ties between similar voices. */
export function rankVoices(voices: readonly VoiceLike[], language: SpeechLanguage = "en"): VoiceOption[] {
  return voices
    .map((v) => scoreVoice(v, language))
    .filter((o): o is VoiceOption => !!o)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
}

/** The voice to use: the parent's choice if it can play now, otherwise the best one that can. */
export function chooseVoice(ranked: readonly VoiceOption[], preferredUri: string | null, offline: boolean): VoiceOption | undefined {
  const playable = (o: VoiceOption) => !(offline && o.online);
  const preferred = preferredUri ? ranked.find((o) => o.uri === preferredUri) : undefined;
  if (preferred && playable(preferred)) return preferred;
  return ranked.find(playable) ?? ranked[0];
}

// ---- Browser state ----

// gradelings.voice for English, gradelings.voice.fr and gradelings.voice.es for the others.
const prefKey = (language: SpeechLanguage) => (language === "en" ? "gradelings.voice" : `gradelings.voice.${language}`);
const EMPTY: VoiceOption[] = [];
const LANGUAGES: readonly SpeechLanguage[] = ["en", "fr", "es"];
let ranked: Record<SpeechLanguage, VoiceOption[]> = { en: EMPTY, fr: EMPTY, es: EMPTY };
const listeners = new Set<() => void>();

function hasSynth(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

export function canSpeak(): boolean {
  return hasSynth() || (typeof window !== "undefined" && piperCanSpeak());
}

function refresh() {
  if (!hasSynth()) return;
  const voices = window.speechSynthesis.getVoices();
  ranked = Object.fromEntries(LANGUAGES.map((l) => [l, rankVoices(voices, l)])) as typeof ranked;
  for (const l of listeners) l();
}

let watching = false;
function watch() {
  if (watching || !hasSynth()) return;
  watching = true;
  // Many browsers load voices asynchronously (and some add cloud voices later).
  window.speechSynthesis.addEventListener?.("voiceschanged", refresh);
  refresh();
}

/** For useSyncExternalStore: the ranked voices on this device. */
export function subscribeVoices(listener: () => void): () => void {
  watch();
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getVoiceOptions(language: SpeechLanguage = "en"): VoiceOption[] {
  watch();
  return ranked[language];
}

export function getVoicePreference(language: SpeechLanguage = "en"): string | null {
  try {
    resetOldVoiceChoices();
    return localStorage.getItem(prefKey(language));
  } catch {
    return null;
  }
}

/** null = automatic (best available). Saved on this device only. */
export function setVoicePreference(uri: string | null, language: SpeechLanguage = "en") {
  try {
    resetOldVoiceChoices();
    if (uri) localStorage.setItem(prefKey(language), uri);
    else localStorage.removeItem(prefKey(language));
  } catch {
    // Private mode: the choice just won't stick.
  }
  for (const l of listeners) l();
}

/** The voice read-aloud will use right now (for showing in Settings). */
export function currentVoice(language: SpeechLanguage = "en"): VoiceOption | undefined {
  watch();
  return chooseVoice(ranked[language], getVoicePreference(language), typeof navigator !== "undefined" && navigator.onLine === false);
}

/** Turn on-screen symbols into words a speech engine reads naturally. */
// Phonics writes a held sound by stretching the letter ("sss", "vvv", "shhh"), but every voice
// reads that as the letter's name over and over ("ess ess ess"). Read aloud, each becomes one
// short sound in the same "buh", "tuh" style the lessons already use for b and t.
const STRETCHED = /\b(?:([bcdfghjklmnpqrstvz])\1{2,}|(sh|ch|th)h+)\b/gi;
const SOUND_OF: Record<string, string> = { c: "k", q: "k" };

/** Turns a stretched letter sound into one short spoken sound: "vvv" → "vuh", "shhh" → "shuh". */
export function speakStretched(text: string): string {
  return text.replace(STRETCHED, (_, letter: string | undefined, pair: string | undefined) => {
    const sound = pair ?? letter!;
    return `${SOUND_OF[sound.toLowerCase()] ?? sound}uh`;
  });
}

const BLANK: Record<SpeechLanguage, string> = { en: " blank ", fr: " mot manquant ", es: " palabra que falta " };

export function forSpeech(text: string, language: SpeechLanguage = "en"): string {
  const blank = BLANK[language];
  return (language === "en" ? speakStretched(text) : text)
    .replace(/☐/g, blank)
    .replace(/(\d+)¢/g, "$1 cents")
    .replace(/−/g, " minus ")
    .replace(/_{2,}/g, blank)
    .replace(/\s+/g, " ")
    .trim();
}

// A touch slower than normal for young listeners.
const RATE = 0.92;

// Piper voices have their own natural pace. Amy (English) is unhurried already, so slowing her
// as well made her drag; she reads a bit faster than her natural pace instead.
export const PIPER_RATE: Record<SpeechLanguage, number> = { en: 1.15, fr: RATE, es: RATE };

// Pauses (such as between a question and its answers) are half as long when Piper reads.
export const PIPER_PAUSE_SCALE = 0.5;

// Chrome on Android silently drops an utterance spoken straight after cancel(), so there speech
// waits this long after a cancel. Still well inside the tap's user activation.
const ANDROID_CANCEL_GAP = 150;
let cancelledAt = 0;
let speakTimer: ReturnType<typeof setTimeout> | undefined;
// Chrome can garbage-collect an utterance mid-speech and never fire onend, which stalls a sequence.
let current: SpeechSynthesisUtterance | undefined;

function isAndroid(): boolean {
  return typeof navigator !== "undefined" && /android/i.test(navigator.userAgent ?? "");
}

// The language tag when no installed voice was picked: Canadian English and French, Mexican Spanish.
const DEFAULT_LANG: Record<SpeechLanguage, string> = { en: "en-CA", fr: "fr-CA", es: "es-MX" };

function utter(text: string, option: VoiceOption | undefined, onFail?: () => void, language: SpeechLanguage = "en", onDone?: () => void) {
  if (!hasSynth()) return onDone?.();
  const synth = window.speechSynthesis;
  const spoken = forSpeech(text, language);
  const u = new SpeechSynthesisUtterance(spoken);
  const voice = option ? synth.getVoices().find((v) => v.voiceURI === option.uri) : undefined;
  if (voice) u.voice = voice;
  // Older Android Chrome reports "en_US", which isn't a valid language tag.
  u.lang = voice?.lang.replace("_", "-") ?? DEFAULT_LANG[language];
  // Natural pitch: raising it makes good voices sound processed.
  u.rate = RATE;
  u.pitch = 1;
  u.onboundary = (e) => {
    if (current !== u) return;
    if (e.name && e.name !== "word") return;
    sawBoundary = true;
    clearEstimates();
    const len = e.charLength || (spoken.slice(e.charIndex).match(/^\S+/)?.[0].length ?? 1);
    reportWord(spoken, e.charIndex, len);
  };
  u.onstart = () => {
    if (current !== u) return;
    wordEngine = "device";
    wordLanguage = language;
    estimateDeviceWords(spoken);
  };
  u.onend = () => {
    if (current === u) current = undefined;
    clearEstimates();
    onDone?.();
  };
  u.onerror = (e) => {
    if (current === u) current = undefined;
    clearEstimates();
    if (e.error === "interrupted" || e.error === "canceled") return;
    if (onFail) onFail();
    else onDone?.();
  };
  current = u;
  const start = () => {
    wordEngine = "device";
    wordLanguage = language;
    synth.speak(u);
    // Some voices never fire onstart. Start the underline anyway.
    estimateDeviceWords(spoken);
  };
  const wait = isAndroid() ? cancelledAt + ANDROID_CANCEL_GAP - Date.now() : 0;
  if (wait <= 0) return start();
  const id = run;
  speakTimer = setTimeout(() => id === run && start(), wait);
}

function queue(text: string, voiceUri: string | null | undefined, language: SpeechLanguage, onDone?: () => void) {
  wordOriginal = text;
  wordLanguage = language;
  // A named voice (the device-voice preview in Settings) always uses that voice.
  if (voiceUri !== undefined) return queueDevice(text, voiceUri, language, onDone);
  // Hearing a question (the speaker button, in any grade) is the moment to fetch that language's voice.
  void autoDownloadPiper(language).catch(() => false);
  if (!piperMightSpeak(language)) return queueDevice(text, voiceUri, language, onDone);
  const id = run;
  void piperWanted(language).then((wanted) => {
    if (id !== run) return;
    if (!wanted) return queueDevice(text, voiceUri, language, onDone);
    wordEngine = "piper";
    piperSearch = 0;
    speakPiper(forSpeech(text, language), language, PIPER_RATE[language], (info) => {
      if (id !== run) return;
      clearEstimates();
      const at = Math.max(0, info.spoken.indexOf(info.sentence, piperSearch));
      piperSearch = at + info.sentence.length;
      const words: { start: number; length: number }[] = [];
      const re = /\S+/g;
      for (let m = re.exec(info.sentence); m; m = re.exec(info.sentence)) words.push({ start: m.index, length: m[0].length });
      const weights = words.map((w) => Math.max(1, w.length));
      const total = weights.reduce((a, b) => a + b, 0) || 1;
      const durationMs = Math.max(200, info.duration * 1000);
      let delay = 0;
      words.forEach((word, i) => {
        estimateTimers.push(setTimeout(() => id === run && reportWord(info.spoken, at + word.start, word.length), delay));
        delay += (weights[i] / total) * durationMs;
      });
    }).then(
      () => {
        clearEstimates();
        if (id === run) onDone?.();
      },
      () => {
        markPiperFailed(language);
        if (id === run) queueDevice(text, voiceUri, language, onDone);
      },
    );
  });
}

function queueDevice(text: string, voiceUri: string | null | undefined, language: SpeechLanguage, onDone?: () => void) {
  const offline = navigator.onLine === false;
  // Each language has its own ranked list and saved choice.
  const list = ranked[language];
  const preferred = voiceUri !== undefined ? voiceUri : getVoicePreference(language);
  const choice = chooseVoice(list, preferred, offline);
  // A cloud voice can fail on a flaky connection: try again with the best on-device voice. Any
  // named voice can fail too (Android lists voices whose data isn't downloaded), so the last try
  // names no voice and lets the system's default voice for the language read.
  const fallback = choice?.online ? chooseVoice(list, null, true) : undefined;
  const plain = () => utter(text, undefined, undefined, language, onDone);
  const next = fallback && fallback.uri !== choice?.uri ? () => utter(text, fallback, plain, language, onDone) : plain;
  utter(text, choice, choice ? next : undefined, language, onDone);
}

export function speak(text: string, voiceUri?: string | null, language: SpeechLanguage = "en") {
  if (!canSpeak()) return;
  watch();
  cancelAll();
  speechWordHooks()?.onTap?.(text);
  queue(text, voiceUri, language);
}

/** One piece of speech. `pause` is a gap of silence (ms) before it, which the speech engine has no way to ask for itself. */
export interface SpeechPiece {
  text: string;
  lang: SpeechLanguage;
  pause?: number;
}

// Bumped whenever speech is cancelled, so a sequence that is waiting on a pause or an utterance stops.
let run = 0;
let pauseTimer: ReturnType<typeof setTimeout> | undefined;

function cancelAll() {
  run++;
  clearTimeout(pauseTimer);
  clearTimeout(speakTimer);
  clearEstimates();
  speechWordHooks()?.onClear?.();
  stopPiper();
  if (!hasSynth()) return;
  const synth = window.speechSynthesis;
  // On Android a cancel with nothing playing still swallows the next utterance, so skip it there.
  if (isAndroid() && !synth.speaking && !synth.pending) return;
  synth.cancel();
  cancelledAt = Date.now();
  current = undefined;
}

/** Told as a sequence plays: `onStart` as each piece starts (for read-along highlighting), `onDone` after the last. */
export interface SpeechEvents {
  onStart?: (index: number) => void;
  onDone?: () => void;
}

/** Speaks pieces one after another, each in its own language, with optional pauses between them. */
export function speakSegments(segments: readonly SpeechPiece[], events: SpeechEvents = {}) {
  if (!canSpeak() || segments.length === 0) return;
  watch();
  cancelAll();
  const id = run;
  let i = 0;
  const next = () => {
    if (id !== run) return;
    if (i >= segments.length) {
      speechWordHooks()?.onClear?.();
      return events.onDone?.();
    }
    const index = i++;
    const piece = segments[index];
    const go = () => {
      if (id !== run) return;
      events.onStart?.(index);
      queue(piece.text, undefined, piece.lang, next);
    };
    // Piper takes a moment to make each piece, so its pauses are shorter to feel the same.
    const pause = piece.pause && piperMightSpeak(piece.lang) ? piece.pause * PIPER_PAUSE_SCALE : piece.pause;
    if (pause) pauseTimer = setTimeout(go, pause);
    else go();
  };
  next();
}

export function stopSpeaking() {
  if (canSpeak()) cancelAll();
}

const SAMPLE: Record<SpeechLanguage, string> = {
  en: "Hi! I'm Ollie the Otter. Let's count together: one, two, three. Great job!",
  fr: "Bonjour! Je m'appelle Ollie la loutre. Comptons ensemble : un, deux, trois. Bravo!",
  es: "¡Hola! Me llamo Ollie, la nutria. Contemos juntos: uno, dos, tres. ¡Muy bien!",
};

/** A short sample for the voice picker. */
export function previewVoice(uri: string | null, language: SpeechLanguage = "en") {
  speak(SAMPLE[language], uri, language);
}

/** A short sample of the Piper voice. Rejects if it can't play, so Settings can say so. */
export function previewPiper(language: SpeechLanguage = "en"): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  cancelAll();
  return speakPiper(forSpeech(SAMPLE[language], language), language, PIPER_RATE[language]);
}
