// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { GAMES } from "@/lib/arcade";
import { GamePeek, PEEKS } from "./GamePeek";

const correct = vi.fn();
vi.mock("@/lib/sound", () => ({ sounds: { correct: () => correct() } }));
vi.mock("@/lib/juice", () => ({ burstFrom: () => {}, replay: () => {} }));

describe("game tiles on the home page", () => {
  it("has a round for each game the home page shows, with one right answer among distinct choices", () => {
    for (const g of GAMES.slice(0, 4)) {
      const peek = PEEKS[g.id];
      expect(peek, g.id).toBeDefined();
      expect(new Set(peek.choices).size).toBe(peek.choices.length);
      expect(peek.choices).toContain(peek.answer);
    }
  });

  it("keeps a miss kind, then pops the right answer and stops", () => {
    const game = GAMES.find((g) => g.id === "munchers")!;
    render(<GamePeek game={game} />);
    expect(screen.getByRole("heading", { level: 3 })).toHaveTextContent(game.title);
    fireEvent.click(screen.getByRole("button", { name: "7" }));
    expect(screen.getByText("Not that one. Have another look!")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "7" })).toHaveAttribute("aria-disabled", "true");
    fireEvent.click(screen.getByRole("button", { name: "4" }));
    expect(correct).toHaveBeenCalledTimes(1);
    expect(screen.getByText(/Got it!/)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "9" }));
    expect(correct).toHaveBeenCalledTimes(1);
  });

  it("names picture choices for screen readers", () => {
    render(<GamePeek game={GAMES.find((g) => g.id === "catch")!} />);
    expect(screen.getByRole("button", { name: "frog" })).toBeInTheDocument();
  });
});
