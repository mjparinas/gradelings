import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("./piper", () => ({
  piperCanSpeak: () => false,
  resetOldVoiceChoices: () => {},
  piperMightSpeak: () => false,
  piperWanted: async () => false,
  autoDownloadPiper: async () => false,
  markPiperFailed: () => {},
  speakPiper: async () => {},
  stopPiper: () => {},
  piperText: (text: string) => text,
}));
type Utterance = {
  text: string;
  onend?: () => void;
  onstart?: () => void;
  onboundary?: (e: { name?: string; charIndex: number; charLength?: number }) => void;
};

const said: Utterance[] = [];

beforeEach(() => {
  vi.resetModules();
  said.length = 0;
  vi.stubGlobal("window", globalThis);
  vi.stubGlobal("navigator", { onLine: true, userAgent: "Mozilla/5.0" });
  vi.stubGlobal("localStorage", { getItem: () => null, setItem: () => {}, removeItem: () => {} });
  vi.stubGlobal("speechSynthesis", {
    getVoices: () => [],
    speak: (u: Utterance) => {
      said.push(u);
      u.onstart?.();
    },
    cancel: () => {},
    addEventListener: () => {},
  });
  vi.stubGlobal(
    "SpeechSynthesisUtterance",
    class {
      text: string;
      constructor(text: string) {
        this.text = text;
      }
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

describe("built-in voice word boundaries", () => {
  it("reports the word the device voice is saying", async () => {
    const { speak } = await import("./speech");
    const { getSpokenMark } = await import("./spokenWord");
    const frame = () => new Promise((r) => setTimeout(r, 30));
    speak("a small cat");
    expect(said).toHaveLength(1);
    said[0].onboundary?.({ name: "word", charIndex: 2, charLength: 5 });
    await frame();
    expect(getSpokenMark()).toMatchObject({ text: "a small cat", start: 2, end: 7 });
    said[0].onboundary?.({ name: "word", charIndex: 8, charLength: 3 });
    await frame();
    expect(getSpokenMark()).toMatchObject({ start: 8, end: 11 });
  });

  it("keeps the latest word when several boundaries arrive together after a stall", async () => {
    const { speak } = await import("./speech");
    const { getSpokenMark } = await import("./spokenWord");
    speak("a small cat");
    said[0].onboundary?.({ name: "word", charIndex: 0, charLength: 1 });
    said[0].onboundary?.({ name: "word", charIndex: 2, charLength: 5 });
    said[0].onboundary?.({ name: "word", charIndex: 8, charLength: 3 });
    await new Promise((r) => setTimeout(r, 30));
    expect(getSpokenMark()).toMatchObject({ text: "a small cat", start: 8, end: 11 });
  });
});
