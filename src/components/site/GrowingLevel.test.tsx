// @vitest-environment jsdom
import { act, render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GROW_STEP_MS, GrowingLevel } from "./GrowingLevel";

const STEPS = [
  { icon: "🌱", label: "Emerging" },
  { icon: "🌿", label: "Developing" },
  { icon: "🌳", label: "Proficient" },
];

let seen: ((entries: { isIntersecting: boolean }[]) => void) | null = null;
class FakeObserver {
  constructor(cb: (entries: { isIntersecting: boolean }[]) => void) {
    seen = cb;
  }
  observe() {}
  disconnect() {}
}

const shown = (c: HTMLElement) => c.querySelector("[aria-hidden]")!.textContent;

describe("GrowingLevel", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal("IntersectionObserver", FakeObserver);
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
    seen = null;
  });

  it("starts at the first level and climbs to its own once in view; screen readers hear only the final one", () => {
    const { container } = render(<GrowingLevel steps={STEPS} />);
    expect(shown(container)).toBe("🌱 Emerging");
    expect(container.querySelector(".sr-only")).toHaveTextContent("Proficient");
    act(() => vi.advanceTimersByTime(GROW_STEP_MS * 4));
    expect(shown(container)).toBe("🌱 Emerging");
    act(() => seen!([{ isIntersecting: true }]));
    act(() => vi.advanceTimersByTime(GROW_STEP_MS));
    expect(shown(container)).toBe("🌿 Developing");
    act(() => vi.advanceTimersByTime(GROW_STEP_MS));
    expect(shown(container)).toBe("🌳 Proficient");
  });

  it("shows the final level at once with reduced motion", () => {
    vi.stubGlobal("matchMedia", (q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} }));
    const { container } = render(<GrowingLevel steps={STEPS} />);
    expect(shown(container)).toBe("🌳 Proficient");
  });
});
