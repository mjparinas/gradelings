// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { WriteQuestion as Q } from "@/content/types";
import { isRightWriteAnswer, WriteQuestion } from "./WriteQuestion";

const base: Q = { kind: "write", prompt: "Name the element.", hint: "It is H.", answer: "Hydrogen" };

describe("isRightWriteAnswer", () => {
  it("forgives case, spaces and punctuation", () => {
    expect(isRightWriteAnswer(base, "  hydrogen! ")).toBe(true);
    expect(isRightWriteAnswer(base, "Helium")).toBe(false);
  });
});

describe("WriteQuestion", () => {
  const setup = (q: Q = base) => {
    const onAttempt = vi.fn();
    render(<WriteQuestion q={q} status="answering" onAttempt={onAttempt} onSlip={vi.fn()} />);
    return onAttempt;
  };

  it("keeps Check disabled until something is typed", async () => {
    setup();
    expect(screen.getByRole("button", { name: /check/i })).toBeDisabled();
    await userEvent.type(screen.getByLabelText("Your answer"), "H");
    expect(screen.getByRole("button", { name: /check/i })).toBeEnabled();
  });

  it("submits a correct answer from the keyboard", async () => {
    const onAttempt = setup();
    await userEvent.type(screen.getByLabelText("Your answer"), "Hydrogen{Enter}");
    expect(onAttempt).toHaveBeenCalledWith(true, expect.anything(), "Hydrogen");
  });

  it("keeps the text after a wrong answer", async () => {
    const onAttempt = setup();
    await userEvent.type(screen.getByLabelText("Your answer"), "Helium");
    await userEvent.click(screen.getByRole("button", { name: /check/i }));
    expect(onAttempt).toHaveBeenCalledWith(false, expect.anything(), "Helium");
    expect(screen.getByLabelText("Your answer")).toHaveValue("Helium");
  });

  it("shows the canonical answer when revealed", () => {
    render(<WriteQuestion q={base} status="revealed" onAttempt={vi.fn()} onSlip={vi.fn()} />);
    expect(screen.getByText("Hydrogen")).toBeInTheDocument();
    expect(screen.queryByLabelText("Your answer")).not.toBeInTheDocument();
  });
});
