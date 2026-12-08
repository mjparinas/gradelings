import { describe, expect, it } from "vitest";
import { reportReasonLabel } from "./reportReasons";

describe("reportReasonLabel", () => {
  it("maps stored ids to the words children picked", () => {
    expect(reportReasonLabel("wrong-answer")).toBe("The answer looks wrong");
    expect(reportReasonLabel("unclear")).toBe("I don’t understand the question");
    expect(reportReasonLabel("too-hard")).toBe("It’s too hard for this grade");
    expect(reportReasonLabel("too-easy")).toBe("It’s too easy");
    expect(reportReasonLabel("other")).toBe("Something else is off");
  });

  it("passes through unknown older values", () => {
    expect(reportReasonLabel("Wrong answer")).toBe("Wrong answer");
  });
});
