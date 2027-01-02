// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import PrivacyPage from "./page";

// next.config.ts sets trailingSlash, which next/link reads from this variable.
vi.stubEnv("__NEXT_TRAILING_SLASH", "1");

describe("privacy page", () => {
  it("names every analytics tool in use, including email open and click tracking", async () => {
    render(await PrivacyPage());
    const page = screen.getByRole("article");
    expect(page).toHaveTextContent("Vercel Web Analytics and Speed Insights");
    // Site traffic still goes directly to Vercel. R2 holds encrypted backups.
    expect(page).not.toHaveTextContent(/Cloudflare (?:Web )?Analytics/i);
    expect(page).toHaveTextContent("It also records when an email is opened and which links are clicked");
    expect(page).toHaveTextContent("assistant token");
    expect(page).toHaveTextContent("We do not send that information to Anthropic");
    expect(page).not.toHaveTextContent(/don’t track|no tracking|tracking pixels/i);
  });

  it("discloses who processes and stores backups, encryption and the retention limit", async () => {
    render(await PrivacyPage());
    const backup = screen.getByText("GitHub Actions and Cloudflare R2").closest("li");
    expect(backup).toHaveTextContent("encrypts the backup before storing it in a private Cloudflare bucket");
    expect(backup).toHaveTextContent("We keep the recovery key separately");
    expect(backup).toHaveTextContent("Backup copies expire within 90 days");
  });
});

describe("families in the United States", () => {
  it("gives the COPPA notice, consent method, rights, storage and complaint route, and the Washington commitments", async () => {
    render(await PrivacyPage());
    const section = screen.getByRole("heading", { name: "Families in the United States" }).closest("section")!;
    expect(section).toHaveAttribute("id", "united-states");
    for (const text of [
      "Children’s Online Privacy Protection Act",
      "first name or nickname, grade, an optional birth year",
      "we email you again a day or more later",
      "refuse further collection",
      "servers and our database are in Virginia, United States",
      "reportfraud.ftc.gov",
      "Student User Privacy in Education Rights Act",
      "never use students’ information for targeted advertising",
      "My Health My Data Act",
      "presentation preferences",
    ]) expect(section).toHaveTextContent(text);
  });
});

// The "no tracking" promise was dropped (October 2026), so no copy may make it again.
describe("site copy", () => {
  const files = [
    "src/app/page.tsx",
    "src/app/pricing/page.tsx",
    "src/app/for-teachers/page.tsx",
    "src/app/help/faqs.ts",
    "src/app/privacy/page.tsx",
    "src/content/compare.ts",
    "src/components/parents/Privacy.tsx",
    "docs/PLAY_LISTING.md",
  ];
  it.each(files)("%s doesn't promise no tracking", (file) => {
    const text = readFileSync(join(process.cwd(), file), "utf8");
    expect(text).not.toMatch(/no[ -]tracking|tracking pixels|don’t track|don't track/i);
  });
});
