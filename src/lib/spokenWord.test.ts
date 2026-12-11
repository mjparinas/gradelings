import { describe, expect, it } from "vitest";
import { mapSpokenWords, spokenTextMatches, wordIndexAt, wordSpans } from "./spokenWord";

const forSpeech = (text: string) => text.replace(/(\d+)¢/g, "$1 cents").replace(/\s+/g, " ").trim();

describe("spoken word alignment", () => {
  it("splits text into words with their places", () => {
    expect(wordSpans("What is 2 + 3?")).toEqual([
      { text: "What", start: 0, end: 4 },
      { text: "is", start: 5, end: 7 },
      { text: "2", start: 8, end: 9 },
      { text: "+", start: 10, end: 11 },
      { text: "3?", start: 12, end: 14 },
    ]);
  });

  it("finds the word at a character index", () => {
    expect(wordIndexAt("Pick one.", 0)).toBe(0);
    expect(wordIndexAt("Pick one.", 5)).toBe(1);
  });

  it("maps spoken words onto the words on screen", () => {
    const display = wordSpans("Pick one.");
    const spoken = forSpeech("Pick one.");
    expect(mapSpokenWords(display, spoken, (token) => forSpeech(token))).toEqual([0, 1]);
  });

  it("keeps a cents amount underlined while its spoken words are said", () => {
    const display = wordSpans("7 take away 2¢");
    const spoken = forSpeech("7 take away 2¢");
    const map = mapSpokenWords(display, spoken, (token) => forSpeech(token));
    expect(spoken).toBe("7 take away 2 cents");
    expect(map).toEqual([0, 1, 2, 3, 3]);
  });

  it("matches a tapped word to the label on screen", () => {
    expect(spokenTextMatches("cat.", "cat")).toBe(true);
    expect(spokenTextMatches("dog", "cat")).toBe(false);
  });
});
