// @vitest-environment jsdom
import { act, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { setSpokenMark } from "@/lib/spokenWord";
import { SpokenText } from "./SpokenText";
import { ChoiceQuestion } from "./questions/ChoiceQuestion";
import type { ChoiceQuestion as Q } from "@/content/types";

describe("SpokenText", () => {
  it("underlines the word being spoken in the question", () => {
    render(
      <p>
        <SpokenText text="Pick the animal." region="prompt" />
      </p>,
    );
    expect(screen.getByText("Pick the animal.")).toBeInTheDocument();
    act(() => setSpokenMark({ region: "prompt", text: "the", start: 5, end: 8 }));
    expect(screen.getByText("the")).toHaveClass("spoken-word");
    expect(screen.getByText("Pick")).not.toHaveClass("spoken-word");
    act(() => setSpokenMark({ region: "prompt", text: "animal.", start: 9, end: 16 }));
    expect(screen.getByText("animal.")).toHaveAttribute("data-spoken", "word");
    expect(screen.getByText("the")).not.toHaveClass("spoken-word");
    act(() => setSpokenMark(null));
    expect(screen.getByText("Pick the animal.")).toBeInTheDocument();
  });

  it("underlines the word being spoken in an answer", () => {
    const q: Q = {
      kind: "choice",
      prompt: "Which is a pet?",
      hint: "h",
      answer: "a",
      choices: [
        { id: "a", label: "a small cat" },
        { id: "b", label: "a tall tree" },
      ],
    };
    render(<ChoiceQuestion q={q} status="answering" onAttempt={() => {}} onSlip={() => {}} />);
    act(() => setSpokenMark({ region: "choice:0", text: "small", start: 2, end: 7 }));
    expect(screen.getByText("small")).toHaveClass("spoken-word");
    expect(screen.getByRole("button", { name: "a tall tree" })).not.toHaveTextContent("small");
    act(() => setSpokenMark({ region: "choice:1", text: "tree", start: 7, end: 11 }));
    expect(screen.getByText("tree")).toHaveClass("spoken-word");
    expect(screen.getByRole("button", { name: "a small cat" }).querySelector(".spoken-word")).toBeNull();
    act(() => setSpokenMark(null));
  });

  it("underlines a tapped answer while its words are spoken", () => {
    render(
      <p>
        <SpokenText text="a small cat" region="choice:0" />
      </p>,
    );
    act(() => setSpokenMark({ text: "a small cat", start: 8, end: 11 }));
    expect(screen.getByText("cat")).toHaveClass("spoken-word");
    act(() => setSpokenMark(null));
  });
});
