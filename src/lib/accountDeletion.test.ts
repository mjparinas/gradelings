import { describe, expect, it } from "vitest";
import { DELETE_PHRASE, deletionDay, isDeletePhrase, lockedMessage } from "./accountDeletion";

describe("deleting an account", () => {
  it("accepts the phrase whatever the capitals, spaces or full stop, and nothing else", () => {
    for (const ok of [DELETE_PHRASE, "Delete My Account", "  delete   my account ", "delete my account."]) expect(isDeletePhrase(ok), ok).toBe(true);
    for (const no of ["", "delete", "delete account", "delete my accounts", "yes", undefined, null, 5, `${DELETE_PHRASE}${" ".repeat(80)}`]) expect(isDeletePhrase(no), String(no)).toBe(false);
  });

  it("gives the day in words, the same everywhere", () => {
    expect(deletionDay(Date.UTC(2027, 0, 12, 23, 59))).toBe("January 12, 2027");
    expect(lockedMessage(Date.UTC(2027, 0, 12))).toMatch(/January 12, 2027.*@/);
  });
});
