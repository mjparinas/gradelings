import { describe, expect, it } from "vitest";
import { isRightTypedAnswer, normaliseTypedAnswer } from "./typedAnswer";

describe("normaliseTypedAnswer", () => {
  it("trims and collapses whitespace", () => {
    expect(normaliseTypedAnswer("  gas   giant  ")).toBe("gas giant");
  });

  it("ignores case and punctuation", () => {
    expect(normaliseTypedAnswer("Ottawa!")).toBe("ottawa");
    expect(normaliseTypedAnswer("well-known")).toBe("well known");
    expect(normaliseTypedAnswer("Don't")).toBe("dont");
  });

  it("folds Canadian and US spelling to the same key", () => {
    expect(normaliseTypedAnswer("colour")).toBe(normaliseTypedAnswer("color"));
    expect(normaliseTypedAnswer("centre")).toBe(normaliseTypedAnswer("center"));
    expect(normaliseTypedAnswer("favourite")).toBe(normaliseTypedAnswer("favorite"));
    expect(normaliseTypedAnswer("organise")).toBe(normaliseTypedAnswer("organize"));
  });
});

describe("isRightTypedAnswer", () => {
  it("accepts the canonical answer with noise", () => {
    expect(isRightTypedAnswer("Hydrogen", "  hydrogen! ")).toBe(true);
    expect(isRightTypedAnswer("Hydrogen", "Helium")).toBe(false);
  });

  it("accepts listed alternatives", () => {
    expect(isRightTypedAnswer("United States", "USA", ["USA", "US"])).toBe(true);
  });

  it("treats CA and US spelling as the same without listing both", () => {
    expect(isRightTypedAnswer("colour", "color")).toBe(true);
    expect(isRightTypedAnswer("defense", "defence")).toBe(true);
  });

  it("rejects empty", () => {
    expect(isRightTypedAnswer("cat", "")).toBe(false);
    expect(isRightTypedAnswer("cat", "   ")).toBe(false);
  });
});
