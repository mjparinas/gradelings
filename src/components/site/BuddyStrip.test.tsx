// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CRITTERS } from "@/components/Critter";
import { GROWTH_STAGES } from "@/lib/buddy";
import { BuddyStrip, GUIDES } from "./BuddyStrip";

vi.mock("@/lib/sound", () => ({ sounds: { pop: () => {} } }));

describe("Meet the buddies", () => {
  it("only shows characters that exist", () => {
    for (const g of GUIDES) expect(CRITTERS.find((c) => c.id === g.id)?.name).toBe(g.name);
  });

  it("says hello when a guide is tapped", () => {
    render(<BuddyStrip />);
    fireEvent.click(screen.getByRole("button", { name: "Hoot" }));
    expect(screen.getByRole("button", { name: "Hoot" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(GUIDES[1].hello)).toBeInTheDocument();
  });

  it("shows each growth stage with the level that reaches it, starting fully grown", () => {
    render(<BuddyStrip />);
    const last = GROWTH_STAGES.at(-1)!;
    expect(screen.getByText(last.gain)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: GROWTH_STAGES[1].name }));
    expect(screen.getByText(GROWTH_STAGES[1].gain)).toBeInTheDocument();
    expect(screen.getByText(new RegExp(`from level ${GROWTH_STAGES[1].level}$`))).toBeInTheDocument();
  });
});
