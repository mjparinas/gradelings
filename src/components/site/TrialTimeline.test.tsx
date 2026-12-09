// @vitest-environment jsdom
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { TRIAL_DAYS, TRIAL_RECAP_DAYS_LEFT } from "@/lib/plan";
import { TrialTimeline } from "./TrialTimeline";

describe("TrialTimeline", () => {
  it("shows the three free-trial steps under the heading", () => {
    render(<TrialTimeline />);
    expect(screen.getByRole("heading", { name: "How your free trial works" })).toBeInTheDocument();
    expect(screen.getByText("Today")).toBeInTheDocument();
    expect(screen.getByText(`Day ${TRIAL_DAYS - TRIAL_RECAP_DAYS_LEFT}`)).toBeInTheDocument();
    expect(screen.getByText(`Day ${TRIAL_DAYS}`)).toBeInTheDocument();
    expect(screen.getByText(/No card needed/)).toBeInTheDocument();
  });

  it("can omit the heading when a parent panel already titles the block", () => {
    render(<TrialTimeline headed={false} compact />);
    expect(screen.queryByRole("heading", { name: "How your free trial works" })).not.toBeInTheDocument();
    expect(screen.getByLabelText("How your free trial works")).toBeInTheDocument();
  });
});
