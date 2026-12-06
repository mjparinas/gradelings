// @vitest-environment jsdom
import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Critter } from "@/components/Critter";
import { EMPTY, setRemoteFlags } from "@/lib/deviceFlags";
import { currentHoliday } from "@/lib/holidays";
import { HomeHoliday, visitorCountry } from "./HomeHoliday";

const US = ["us-ny"];
const classes = () => [...document.documentElement.classList].filter((c) => c.startsWith("holiday"));

describe("home page holiday theme", () => {
  beforeEach(() => {
    localStorage.clear();
    setRemoteFlags(EMPTY);
    vi.useFakeTimers({ toFake: ["Date"] });
  });
  afterEach(() => vi.useRealTimers());

  it("wears the holiday in its window and takes it off when the page goes", () => {
    vi.setSystemTime(new Date(2026, 11, 10, 12));
    const { unmount } = render(<HomeHoliday usFrameworks={US} />);
    expect(classes().sort()).toEqual(["holiday", "holiday-christmas"]);
    expect(currentHoliday()).toBe("christmas");
    unmount();
    expect(classes()).toEqual([]);
    expect(currentHoliday()).toBeNull();
  });

  it("puts a hat on characters already drawn", () => {
    vi.setSystemTime(new Date(2026, 11, 10, 12));
    const { container, rerender } = render(<Critter id="hoot" size={40} />);
    const before = container.innerHTML;
    rerender(<><Critter id="hoot" size={40} /><HomeHoliday usFrameworks={US} /></>);
    expect(container.innerHTML).not.toBe(before);
  });

  it("does nothing outside a window or with the flag off", () => {
    vi.setSystemTime(new Date(2026, 5, 10, 12));
    render(<HomeHoliday usFrameworks={US} />).unmount();
    vi.setSystemTime(new Date(2026, 11, 10, 12));
    setRemoteFlags({ flags: { "holiday-themes": false }, variants: {} });
    render(<HomeHoliday usFrameworks={US} />);
    expect(classes()).toEqual([]);
  });

  it("uses US dates after a US state's pages, so Thanksgiving falls in November", () => {
    expect(visitorCountry(US)).toBe("CA");
    localStorage.setItem("gradelings.region", JSON.stringify({ framework: "us-ny" }));
    expect(visitorCountry(US)).toBe("US");
    vi.setSystemTime(new Date(2026, 10, 20, 12));
    const { unmount } = render(<HomeHoliday usFrameworks={US} />);
    expect(classes()).toContain("holiday-thanksgiving");
    unmount();
    localStorage.clear();
    render(<HomeHoliday usFrameworks={US} />);
    expect(classes()).toEqual([]);
  });
});
