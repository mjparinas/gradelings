import { describe, expect, it } from "vitest";
import { APP_NAME } from "./brand";
import { EMAIL_SHOTS } from "./emailImages";
import { FREE_UNITS_PER_COURSE, MAX_CHILDREN, REFUND_DAYS } from "./plan";
import { fillMessage, isSegment, joinNames, MESSAGE_PRESETS, messageFromPreset, messageProblem, paragraphs } from "./adminEmails";

const ok = { subject: "Hi", body: "Hello", button: { label: "Play", path: "/play/" } };

describe("admin email helpers", () => {
  it("fills names and the app's name, with a stand-in for the panel's preview", () => {
    expect(fillMessage("{children} in {app}", ["Mia"])).toBe(`Mia in ${APP_NAME}`);
    expect(fillMessage("{children}", null)).toBe("[child's first name]");
    expect(joinNames([])).toBe("your child");
    expect(joinNames(["A", "B"])).toBe("A and B");
    expect(joinNames(["A", "B", "C"])).toBe("A, B and C");
  });

  it("splits paragraphs on blank lines", () => {
    expect(paragraphs("One\nstill one\n\n  \n\nTwo  ")).toEqual(["One\nstill one", "Two"]);
  });

  it("accepts a good message and every preset but the blank one", () => {
    expect(messageProblem(ok)).toBeNull();
    expect(messageProblem({ ...ok, button: null })).toBeNull();
    for (const p of MESSAGE_PRESETS) expect(messageProblem({ subject: p.subject, body: p.body, button: p.button }) === null).toBe(p.id !== "custom");
  });

  it("refuses empty, too long and off-site messages", () => {
    expect(messageProblem(null)).toMatch(/Write/);
    expect(messageProblem({ ...ok, subject: " " })).toMatch(/subject/);
    expect(messageProblem({ ...ok, body: "" })).toMatch(/message/);
    expect(messageProblem({ ...ok, subject: "x".repeat(151) })).toMatch(/under 150/);
    expect(messageProblem({ ...ok, body: "x".repeat(5001) })).toMatch(/under 5000/);
    expect(messageProblem({ ...ok, button: { label: "", path: "/play/" } })).toMatch(/label/);
    for (const path of ["https://evil.example/", "//evil.example/", "play/", "/play now/", "javascript:alert(1)"]) expect(messageProblem({ ...ok, button: { label: "Go", path } })).toMatch(/this site/);
  });

  it("knows its groups", () => {
    expect(isSegment("quiet-7")).toBe(true);
    expect(isSegment("toString")).toBe(false);
    expect(isSegment(3)).toBe(false);
  });
});

describe("admin message presets (delightful conversion pass)", () => {
  const parents = MESSAGE_PRESETS.filter((p) => p.audience === "parents" && p.id !== "custom");
  const teachers = MESSAGE_PRESETS.filter((p) => p.audience === "teachers");

  it("gives every ready-made message a screenshot, heading and callout", () => {
    for (const p of MESSAGE_PRESETS.filter((x) => x.id !== "custom")) {
      expect(p.hero, p.id).toBeTruthy();
      expect(p.hero && p.hero in EMAIL_SHOTS, p.id).toBe(true);
      expect(p.heading, p.id).toBeTruthy();
      expect(p.spotlight?.title, p.id).toBeTruthy();
      expect(p.preheader, p.id).toBeTruthy();
      expect(messageFromPreset(p.id).hero).toBe(p.hero);
    }
  });

  it("tells parents what locks when the trial ends, without naming a price", () => {
    for (const id of ["trial-ending", "come-back", "keep-going"]) {
      const p = MESSAGE_PRESETS.find((x) => x.id === id)!;
      const text = `${p.subject}\n${p.body}\n${p.bullets?.join("\n")}\n${p.spotlight?.body}`;
      expect(text, id).toMatch(/lock|reopen|keeps open/i);
      expect(text, id).toContain(`${FREE_UNITS_PER_COURSE}`);
      expect(text, id).toContain(`${MAX_CHILDREN}`);
      expect(text, id).toContain(`${REFUND_DAYS}`);
      expect(text, id).not.toMatch(/\$|C\$|US\$/);
      expect(p.spotlight?.paid, id).toBe(true);
    }
  });

  it("keeps teacher messages free of children, trials and the family plan", () => {
    for (const p of teachers) {
      expect(`${p.subject} ${p.body} ${p.spotlight?.body ?? ""}`, p.id).not.toMatch(/\{children\}|trial|family plan|subscribe|child/i);
    }
  });

  it("never says grademap and names Pre-K to Grade 9 where setup is explained", () => {
    const text = parents.map((p) => `${p.subject}\n${p.body}`).join("\n");
    expect(text).not.toMatch(/grademap/i);
    expect(MESSAGE_PRESETS.find((p) => p.id === "getting-started")!.body).toContain("Pre-K to Grade 9");
  });
});
