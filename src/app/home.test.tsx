// @vitest-environment jsdom
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FRAMEWORKS } from "@/content/frameworks";
import { FREE_UNITS_PER_COURSE, PRICES_BY_CURRENCY, TRIAL_DAYS } from "@/lib/plan";
import Home from "./page";

// jsdom has no canvas for the confetti a right answer fires.
vi.mock("@/lib/juice", () => ({ burstFrom: () => {}, floatText: () => {}, celebrate: () => {}, replay: () => {} }));

describe("home page", () => {
  it("leads with the free trial, not Subscribe", () => {
    render(<Home />);
    const hero = screen.getByRole("heading", { level: 1 }).closest("section")!;
    const links = within(hero).getAllByRole("link");
    expect(links[0]).toHaveTextContent(`Start your free ${TRIAL_DAYS}-day trial`);
    expect(links[0].getAttribute("href")).toMatch(/^\/play\/?$/);
    expect(within(hero).queryByText("Subscribe")).toBeNull();
    expect(within(hero).getByText(/Nothing is charged when the trial ends/)).toBeInTheDocument();
  });

  it("lets visitors try a question and identifies the illustrative report", () => {
    render(<Home />);
    const hero = screen.getByRole("heading", { level: 1 }).closest("section")!;
    fireEvent.click(within(hero).getByRole("button", { name: "7" }));
    expect(within(hero).getByRole("status")).toHaveTextContent("Think of 3 groups of 4");
    fireEvent.click(within(hero).getByRole("button", { name: "12" }));
    expect(within(hero).getByRole("status")).toHaveTextContent("You got it!");
    expect(within(hero).getByText(/Illustrative progress/)).toHaveTextContent(FRAMEWORKS[0].region);
  });

  it("puts report proof before the catalogue and ends with the family decision", () => {
    render(<Home />);
    const headings = screen.getAllByRole("heading", { level: 2 }).map((h) => h.textContent);
    expect(headings).toContain("Speaks your report card's language");
    expect(headings.indexOf("Speaks your report card's language")).toBeLessThan(headings.indexOf("Learning games, earned with practice"));
    expect(headings.at(-1)).toBe("See if your child likes it");
    const hero = screen.getByRole("heading", { level: 1 }).closest("section")!;
    const pricingLink = within(hero).getByRole("link", { name: "See plans" });
    expect(pricingLink).toHaveAttribute("href", "#pricing");
    expect(document.getElementById("pricing")).toHaveTextContent("Simple pricing");
  });

  it("shows a short games selection with the rest available on request", () => {
    render(<Home />);
    const games = screen.getByRole("heading", { name: "Learning games, earned with practice" }).closest("section")!;
    expect(within(games).getAllByRole("heading", { level: 3 })).toHaveLength(4);
    fireEvent.click(within(games).getByRole("button", { name: "See more learning games" }));
    expect(within(games).getAllByRole("heading", { level: 3 }).length).toBeGreaterThan(4);
  });

  it("lets visitors try each game tile and meet the buddies", () => {
    render(<Home />);
    const games = screen.getByRole("heading", { name: "Learning games, earned with practice" }).closest("section")!;
    expect(within(games).getAllByRole("group", { name: /^Try / })).toHaveLength(4);
    const buddies = screen.getByRole("heading", { name: "Meet the buddies" }).closest("section")!;
    fireEvent.click(within(buddies).getByRole("button", { name: "Ruby" }));
    expect(buddies).toHaveTextContent("I'm Ruby");
  });

  it("explains how it works in three steps", () => {
    render(<Home />);
    const how = screen.getByRole("heading", { name: "How it works" }).closest("section")!;
    expect(within(how).getAllByRole("listitem")).toHaveLength(3);
  });

  it("answers what happens when the trial ends, first", () => {
    render(<Home />);
    const faq = screen.getByRole("heading", { name: "Questions from parents" }).closest("section")!;
    const first = within(faq).getAllByRole("button")[0];
    expect(first).toHaveTextContent("What happens when the free trial ends?");
    expect(faq.textContent).toContain(`the first ${FREE_UNITS_PER_COURSE} units of every subject stay free`);
  });

  it("doesn't claim every province", () => {
    render(<Home />);
    expect(screen.queryByText(/Every province/)).toBeNull();
  });

  it("offers Canadian provinces and US states, grouped, with US prices in the FAQ", () => {
    render(<Home />);
    const coverage = screen.getByRole("heading", { name: "Matched to your province or state" }).closest("section")!;
    expect(within(coverage).queryByRole("link")).toBeNull();
    for (const button of within(coverage).getAllByRole("button")) {
      expect(button).toHaveAttribute("aria-expanded", "false");
      fireEvent.click(button);
      expect(button).toHaveAttribute("aria-expanded", "true");
    }
    // Every offered framework has a link to its curriculum page, whichever states exist.
    for (const f of FRAMEWORKS) {
      expect(within(coverage).getByRole("link", { name: f.region }).getAttribute("href"), f.region).toMatch(new RegExp(`^/curriculum/${f.slug}/?$`));
    }
    const us = FRAMEWORKS.filter((f) => f.country === "US");
    const usStates = us.filter((f) => f.regionKind !== "district").length;
    // Washington, DC is a district, so it is named after the states rather than counted as one.
    const districts = us.filter((f) => f.regionKind === "district").map((f) => f.region);
    expect(coverage.textContent).toContain(
      districts.length
        ? `Canadian provinces and territories, ${usStates} US states and ${districts.join(" and ")}`
        : `Canadian provinces and territories and ${usStates} US states`,
    );
    const faq = screen.getByRole("heading", { name: "Questions from parents" }).closest("section")!;
    expect(faq.textContent).toContain(PRICES_BY_CURRENCY.USD.month.label);
    // The curriculum FAQ no longer lists every region; it points families to choosing their own.
    expect(faq.textContent).toContain("Choose your province or state when you add a child");
    expect(faq.textContent).not.toContain("Washington");
  });
});

describe("home page build line", () => {
  it("shows the commit this build was made from at the foot of the page", () => {
    vi.stubEnv("NEXT_PUBLIC_BUILD_SHA", "3f9a1c2d4e5b6a7980716253443526170819abcd");
    render(<Home />);
    expect(screen.getByRole("contentinfo")).toHaveTextContent("Build 3f9a1c2");
    vi.unstubAllEnvs();
  });
});
