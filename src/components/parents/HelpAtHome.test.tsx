// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { usSpelling } from "@/content/locale";
import { HOME_TIPS } from "@/components/site/homeTips";
import { defaultChildSettings, type FamilyInfo, type Profile } from "@/lib/model";

vi.mock("@/lib/localdb", () => ({
  getKV: vi.fn().mockResolvedValue(undefined),
  setKV: vi.fn().mockResolvedValue(undefined),
  putEvents: vi.fn().mockResolvedValue(undefined),
  allEvents: vi.fn().mockResolvedValue([]),
  deleteProfileEvents: vi.fn().mockResolvedValue(undefined),
  clearAll: vi.fn().mockResolvedValue(undefined),
}));

import { useStore } from "@/lib/store";
import { HelpAtHomeLink, HelpAtHomePage } from "./HelpAtHome";

const kid = (id: string, name: string, grade: Profile["grade"], framework = "ca-bc"): Profile =>
  ({ id, name, avatar: "ollie", colour: "#fff", grade, framework, createdAt: 1, updatedAt: 1 }) as Profile;
const family: FamilyInfo = { plan: "trial", trialEndsAt: 0, updatedAt: 1 };

function seed(profiles: Profile[], patch: Partial<ReturnType<typeof defaultChildSettings>> = {}, fam: FamilyInfo = family) {
  useStore.setState({
    ready: true,
    profiles,
    activeId: profiles[0]?.id ?? null,
    family: fam,
    events: [],
    settings: Object.fromEntries(profiles.map((p) => [p.id, { ...defaultChildSettings(p.id, false, p.grade), ...patch }])),
  });
}

beforeEach(() => {
  cleanup();
  localStorage.clear();
});

describe("Help at home in the parent area", () => {
  it("shows the child's grade's ideas for each subject, and says they are not a mark", () => {
    seed([kid("a", "Maya", "3")]);
    render(<HelpAtHomePage childId="a" />);
    expect(screen.getByRole("heading", { name: "Help at home" })).toBeTruthy();
    expect(screen.getByText(/try with Maya/)).toBeTruthy();
    for (const title of ["Math", "Reading and writing", "Science", "Social studies"]) expect(screen.getByRole("heading", { name: title })).toBeTruthy();
    for (const idea of HOME_TIPS["3"].math.ideas) expect(screen.getByRole("heading", { name: idea.title })).toBeTruthy();
    expect(screen.getAllByRole("listitem")).toHaveLength(12);
    expect(screen.getByText(/not a report-card mark/)).toBeTruthy();
  });

  it("leaves out a subject the child has switched off", () => {
    seed([kid("a", "Maya", "3")], { enabledSubjects: ["math", "language"] });
    render(<HelpAtHomePage childId="a" />);
    expect(screen.queryByRole("heading", { name: "Science" })).toBeNull();
    expect(screen.getAllByRole("listitem")).toHaveLength(6);
  });

  it("uses the grade a subject is practised at, and says so", () => {
    seed([kid("a", "Maya", "3")], { subjectGrades: { math: "4" } });
    render(<HelpAtHomePage childId="a" />);
    expect(screen.getByText(/Grade 4 ideas, the level Maya practises at/)).toBeTruthy();
    expect(screen.getByRole("heading", { name: HOME_TIPS["4"].math.ideas[0].title })).toBeTruthy();
    expect(screen.queryByRole("heading", { name: HOME_TIPS["3"].math.ideas[0].title })).toBeNull();
  });

  it("lets a family with several children switch between them", () => {
    seed([kid("a", "Maya", "3"), kid("b", "Leo", "7")]);
    render(<HelpAtHomePage childId="b" />);
    expect(screen.getByRole("tab", { name: /Maya/ }).getAttribute("href")).toBe("#/at-home/a");
    expect(screen.getByRole("heading", { name: HOME_TIPS["7"].science.ideas[0].title })).toBeTruthy();
  });

  it("reads in US spelling for a US family", () => {
    seed([kid("a", "Ava", "pk", "us-wa")], {}, { ...family, country: "US" } as FamilyInfo);
    const { container } = render(<HelpAtHomePage childId="a" />);
    const text = container.textContent ?? "";
    expect(text).toBe(usSpelling(text));
    expect(text).not.toMatch(/favourite/);
  });

  it("asks a family with no children to add one", () => {
    seed([]);
    render(<HelpAtHomePage />);
    expect(screen.queryByRole("heading", { name: "Math" })).toBeNull();
  });

  it("has a footer link", () => {
    render(<HelpAtHomeLink />);
    expect(screen.getByRole("link", { name: "Help at home" }).getAttribute("href")).toBe("#/at-home");
  });
});
