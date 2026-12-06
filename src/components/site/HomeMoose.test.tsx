// @vitest-environment jsdom
import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EMPTY, setRemoteFlags } from "@/lib/deviceFlags";
import { HomeMoose, MOOSE_IDLE_MS } from "./HomeMoose";

vi.mock("@/lib/sound", () => ({ sounds: { pop: () => {} } }));

const moose = () => screen.queryByRole("button", { name: "A moose strolls by. Say hello" });

describe("home page moose", () => {
  beforeEach(() => {
    localStorage.clear();
    setRemoteFlags(EMPTY);
    vi.useFakeTimers();
  });
  afterEach(() => vi.useRealTimers());

  it("strolls past once the page sits quiet, and any tap, key or scroll starts the wait again", () => {
    render(<HomeMoose />);
    act(() => vi.advanceTimersByTime(MOOSE_IDLE_MS - 1000));
    fireEvent.scroll(window);
    act(() => vi.advanceTimersByTime(MOOSE_IDLE_MS - 1000));
    expect(moose()).toBeNull();
    act(() => vi.advanceTimersByTime(1000));
    expect(moose()).not.toBeNull();
  });

  it("says sorry when tapped, and only comes once a visit", () => {
    render(<HomeMoose />);
    act(() => vi.advanceTimersByTime(MOOSE_IDLE_MS));
    fireEvent.click(moose()!);
    expect(screen.getByText("Sorry!")).toBeInTheDocument();
    const crossing = moose()!.parentElement!;
    // React listens for the prefixed name in jsdom.
    act(() => {
      for (const name of ["animationend", "webkitAnimationEnd"]) crossing.dispatchEvent(new Event(name, { bubbles: true }));
    });
    expect(moose()).toBeNull();
    act(() => vi.advanceTimersByTime(MOOSE_IDLE_MS * 3));
    expect(moose()).toBeNull();
  });

  it("stays away with reduced motion or Easter eggs off", () => {
    setRemoteFlags({ flags: { secrets: false }, variants: {} });
    render(<HomeMoose />).unmount();
    act(() => vi.advanceTimersByTime(MOOSE_IDLE_MS));
    expect(moose()).toBeNull();
    setRemoteFlags(EMPTY);
    const original = window.matchMedia;
    window.matchMedia = ((q: string) => ({ matches: q.includes("reduce"), media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
    try {
      render(<HomeMoose />);
      act(() => vi.advanceTimersByTime(MOOSE_IDLE_MS));
      expect(moose()).toBeNull();
    } finally {
      window.matchMedia = original;
    }
  });
});
