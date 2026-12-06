// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { doneLine, QuestionGallery, SLIDES, slideMood } from "./QuestionGallery";
import { TURN_MS } from "./useCarousel";

const correct = vi.fn();
vi.mock("@/lib/sound", () => ({ sounds: { correct: (...args: unknown[]) => correct(...args) } }));
const juice = vi.hoisted(() => ({ burstFrom: vi.fn(), floatText: vi.fn(), celebrate: vi.fn() }));
vi.mock("@/lib/juice", () => juice);

const current = () => document.querySelector("[data-current]")!;

describe("QuestionGallery", () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it("has at least five questions across more than math, each with its crossed-out try among the choices", () => {
    expect(SLIDES.length).toBeGreaterThanOrEqual(5);
    expect(new Set(SLIDES.map((s) => s.subject)).size).toBeGreaterThanOrEqual(4);
    for (const s of SLIDES) {
      expect(s.choices).toContain(s.wrong);
      expect(new Set(s.choices).size).toBe(s.choices.length);
      expect(s.choices.length).toBeLessThanOrEqual(4);
    }
  });

  it("shows one question at a time and keeps the others hidden from screen readers", () => {
    render(<QuestionGallery />);
    const slides = screen.getAllByRole("group", { hidden: true });
    expect(slides).toHaveLength(SLIDES.length);
    expect(slides.filter((s) => s.getAttribute("aria-hidden") === "false")).toHaveLength(1);
    expect(current()).toHaveTextContent(SLIDES[0].prompt);
  });

  it("moves left and right with the arrows, wrapping around", () => {
    render(<QuestionGallery />);
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    expect(current()).toHaveTextContent(SLIDES[1].prompt);
    fireEvent.click(screen.getByRole("button", { name: "Previous question" }));
    fireEvent.click(screen.getByRole("button", { name: "Previous question" }));
    expect(current()).toHaveTextContent(SLIDES[SLIDES.length - 1].prompt);
  });

  it("turns by itself every few seconds", () => {
    render(<QuestionGallery />);
    act(() => vi.advanceTimersByTime(TURN_MS));
    expect(current()).toHaveTextContent(SLIDES[1].prompt);
    act(() => vi.advanceTimersByTime(TURN_MS));
    expect(current()).toHaveTextContent(SLIDES[2].prompt);
  });

  it("stops turning once someone uses the arrows, and pauses while hovered", () => {
    render(<QuestionGallery />);
    const region = screen.getByRole("region", { name: "Sample questions" });
    fireEvent.mouseEnter(region);
    act(() => vi.advanceTimersByTime(TURN_MS * 2));
    expect(current()).toHaveTextContent(SLIDES[0].prompt);
    fireEvent.mouseLeave(region);
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    act(() => vi.advanceTimersByTime(TURN_MS * 2));
    expect(current()).toHaveTextContent(SLIDES[1].prompt);
  });

  it("doesn't turn by itself when motion is reduced", () => {
    const original = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
    try {
      render(<QuestionGallery />);
      act(() => vi.advanceTimersByTime(TURN_MS * 2));
      expect(current()).toHaveTextContent(SLIDES[0].prompt);
    } finally {
      window.matchMedia = original;
    }
  });
});

describe("interactive question preview", () => {
  beforeEach(() => correct.mockClear());

  it("keeps an unanswered question still until the visitor chooses another", () => {
    vi.useFakeTimers();
    try {
      render(<QuestionGallery interactive />);
      act(() => vi.advanceTimersByTime(TURN_MS * 3));
      expect(current()).toHaveTextContent(SLIDES[0].prompt);
      fireEvent.click(screen.getByRole("button", { name: "Next question" }));
      expect(current()).toHaveTextContent(SLIDES[1].prompt);
    } finally {
      vi.useRealTimers();
    }
  });

  it("offers a hint after a miss, accepts a retry, and keeps the result when browsing", () => {
    render(<QuestionGallery interactive />);
    expect(screen.getByRole("status")).toHaveTextContent("Take your time");
    fireEvent.click(screen.getByRole("button", { name: "7" }));
    expect(correct).not.toHaveBeenCalled();
    expect(screen.getByRole("status")).toHaveTextContent(SLIDES[0].hint);
    expect(screen.getByRole("button", { name: "7" })).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(screen.getByRole("button", { name: "12" }));
    expect(correct).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("You got it!");
    fireEvent.click(screen.getByRole("button", { name: "10" }));
    expect(correct).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("You got it!");
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    expect(screen.getByRole("status")).toHaveTextContent("Take your time");
    fireEvent.click(screen.getByRole("button", { name: "Previous question" }));
    expect(screen.getByRole("status")).toHaveTextContent("You got it!");
  });

  it("stops rotating after an answer even when focus and pointer leave", () => {
    vi.useFakeTimers();
    try {
      render(<QuestionGallery interactive />);
      fireEvent.click(screen.getByRole("button", { name: "7" }));
      fireEvent.mouseLeave(screen.getByRole("region", { name: "Sample questions" }));
      act(() => vi.advanceTimersByTime(TURN_MS * 3));
      expect(current()).toHaveTextContent(SLIDES[0].prompt);
    } finally {
      vi.useRealTimers();
    }
  });

  it("has the character wave, look oops after a miss and cheer once solved", () => {
    expect(slideMood([], "12", true)).toBe("wave");
    expect(slideMood(["7"], "12", true)).toBe("oops");
    expect(slideMood(["7", "12"], "12", true)).toBe("cheer");
    expect(slideMood(["7"], "12", false)).toBe("think");
  });

  it("bursts and floats the XP a right answer earns in the app", () => {
    juice.burstFrom.mockClear();
    juice.floatText.mockClear();
    render(<QuestionGallery interactive />);
    fireEvent.click(screen.getByRole("button", { name: "12" }));
    expect(juice.burstFrom).toHaveBeenCalledTimes(1);
    expect(juice.floatText).toHaveBeenLastCalledWith(expect.anything(), "+10 XP", expect.any(String));
    fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    fireEvent.click(screen.getByRole("button", { name: SLIDES[1].wrong }));
    fireEvent.click(screen.getByRole("button", { name: SLIDES[1].answer }));
    expect(juice.floatText).toHaveBeenLastCalledWith(expect.anything(), "+4 XP", expect.any(String));
  });

  it("ends the set with a kind score and a way into the app", () => {
    expect(doneLine(6, 6)).toBe("All 6 right on the first try!");
    expect(doneLine(6, 4)).toContain("4 right on the first try, and a hint for the rest");
    expect(doneLine(6, 0)).toContain("Every miss came with a hint");
  });

  it("allows every example to be answered correctly", () => {
    juice.celebrate.mockClear();
    render(<QuestionGallery interactive />);
    for (const slide of SLIDES) {
      expect(slide.choices).toContain(slide.answer);
      expect(slide.answer).not.toBe(slide.wrong);
      fireEvent.click(screen.getByRole("button", { name: slide.answer }));
      expect(screen.getByRole("status")).toHaveTextContent("You got it!");
      expect(screen.queryByText(/Hoot is impressed/) !== null).toBe(slide === SLIDES.at(-1));
      fireEvent.click(screen.getByRole("button", { name: "Next question" }));
    }
    expect(screen.getByText(/Hoot is impressed/)).toHaveTextContent(`All ${SLIDES.length} right on the first try!`);
    expect(screen.getByRole("link", { name: /days free/ })).toHaveAttribute("href", expect.stringMatching(/^\/play\/?$/));
    expect(juice.celebrate).toHaveBeenCalledTimes(1);
  });
});
