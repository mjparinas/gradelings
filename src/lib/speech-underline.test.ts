import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { cueIndexAt, wordCues } from "./speech";

const piperAudio = vi.hoisted(() => ({
  play: null as null | ((info: { spoken: string; sentence: string; duration: number; index: number; startsAt: number; now: () => number }) => void),
}));

vi.mock("./piper", () => ({
  piperCanSpeak: () => true,
  resetOldVoiceChoices: () => {},
  piperMightSpeak: () => true,
  piperWanted: async () => true,
  autoDownloadPiper: async () => false,
  markPiperFailed: () => {},
  speakPiper: async (_text: string, _lang: string, _rate: number, onAudio?: typeof piperAudio.play) => {
    piperAudio.play = onAudio ?? null;
  },
  stopPiper: () => {},
  piperText: (text: string) => text,
}));

describe("spoken word timing", () => {
  it("lands on the word for the current time instead of the next word in line", () => {
    const cues = wordCues("one two three four", 1000);
    expect(cueIndexAt(cues, 0)).toBe(0);
    expect(cueIndexAt(cues, 900)).toBe(3);
    expect(cues[1].at).toBeGreaterThan(0);
  });
});

describe("Piper underline follows playback", () => {
  beforeEach(() => {
    vi.resetModules();
    piperAudio.play = null;
    vi.stubGlobal("window", globalThis);
    vi.stubGlobal("navigator", { onLine: true, userAgent: "Mozilla/5.0" });
    vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} });
    vi.stubGlobal("speechSynthesis", {
      getVoices: () => [],
      speak: () => {},
      cancel: () => {},
      addEventListener: () => {},
    });
    vi.stubGlobal(
      "SpeechSynthesisUtterance",
      class {
        constructor(public text: string) {}
      },
    );
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("stays on the sentence that is playing when the next one is ready early", async () => {
    vi.useFakeTimers();
    const { speak } = await import("./speech");
    const { getSpokenMark } = await import("./spokenWord");
    speak("one two three four");
    await vi.advanceTimersByTimeAsync(0);
    await Promise.resolve();
    expect(piperAudio.play).toBeTypeOf("function");

    let clock = 0;
    const spoken = "one two three four";
    piperAudio.play!({ spoken, sentence: "one two", duration: 1, index: 0, startsAt: 0, now: () => clock });
    expect(getSpokenMark()).toMatchObject({ start: 0, end: 3 });

    clock = 0.2;
    piperAudio.play!({ spoken, sentence: "three four", duration: 1, index: 1, startsAt: 1, now: () => clock });
    expect(getSpokenMark()).toMatchObject({ start: 0, end: 3 });

    clock = 0.8;
    await vi.advanceTimersByTimeAsync(40);
    expect(getSpokenMark()!.start).toBeLessThan(8);

    clock = 1.1;
    await vi.advanceTimersByTimeAsync(40);
    expect(getSpokenMark()).toMatchObject({ start: 8, end: 13 });
  });

  it("jumps to the word that matches the audio clock after the page stalls", async () => {
    vi.useFakeTimers();
    const { speak } = await import("./speech");
    const { getSpokenMark } = await import("./spokenWord");
    speak("one two three four");
    await Promise.resolve();
    await Promise.resolve();

    let clock = 0;
    piperAudio.play!({ spoken: "one two three four", sentence: "one two three four", duration: 2, index: 0, startsAt: 0, now: () => clock });
    expect(getSpokenMark()).toMatchObject({ start: 0, end: 3 });

    clock = 1.8;
    await vi.advanceTimersByTimeAsync(40);
    expect(getSpokenMark()).toMatchObject({ start: 14, end: 18 });
  });
});
