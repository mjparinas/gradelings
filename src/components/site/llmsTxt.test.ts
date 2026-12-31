import { describe, expect, it } from "vitest";
import { GET } from "@/app/llms.txt/route";
import { COMPETITORS } from "@/content/compare";
import { FRAMEWORKS, UPCOMING_FRAMEWORKS } from "@/content/frameworks";
import { APP_NAME, CONTACT_EMAIL } from "@/lib/brand";
import { FREE_UNITS_PER_COURSE, MAX_CHILDREN, PRICES, PRICES_BY_CURRENCY, REFUND_DAYS, TRIAL_DAYS } from "@/lib/plan";
import { absolute, SITE_URL } from "@/lib/site";
import { llmsTxt } from "./llmsTxt";
import { offersUsd, regionSummary } from "./provinces";

const text = llmsTxt();
const links = [...text.matchAll(/\[([^\]]+)\]\(([^)]+)\)/g)].map((m) => ({ title: m[1], url: m[2] }));

describe("llms.txt", () => {
  it("follows the llms.txt shape: H1, summary, then H2 file lists", () => {
    expect(text.startsWith(`# ${APP_NAME}\n`)).toBe(true);
    expect(text).toMatch(/^> .+/m);
    expect(text).toContain(`Base URL: ${SITE_URL}/`);
    expect(text).toMatch(/^## Start here$/m);
    expect(text.endsWith("\n")).toBe(true);
    expect(links.length).toBeGreaterThan(20);
    for (const { url } of links) expect(url.startsWith(SITE_URL) || url.startsWith("http")).toBe(true);
  });

  it("reads the brand, trial, prices and refund from the same sources as the public pages", () => {
    expect(text).toContain(APP_NAME);
    expect(text).toContain(`free for ${TRIAL_DAYS} days`);
    expect(text).toContain(`first ${FREE_UNITS_PER_COURSE} units`);
    expect(text).toContain(`within ${REFUND_DAYS} days`);
    expect(text).toContain(`up to ${MAX_CHILDREN} children`);
    expect(text).toContain(PRICES.month.label);
    expect(text).toContain(PRICES.year.label);
    if (offersUsd(FRAMEWORKS)) {
      expect(text).toContain(PRICES_BY_CURRENCY.USD.month.label);
      expect(text).toContain(PRICES_BY_CURRENCY.USD.year.label);
    }
    expect(text).toContain(CONTACT_EMAIL);
    expect(text).toContain(regionSummary(FRAMEWORKS));
    expect(text).toContain("practice, not a report-card mark");
    expect(text).toContain("French Immersion, Core French and Spanish");
  });

  it("links every offered region's curriculum, guides and report card, and no upcoming region", () => {
    for (const f of FRAMEWORKS) {
      expect(text).toContain(absolute(`/curriculum/${f.slug}/`));
      expect(text).toContain(absolute(`/guides/${f.slug}/`));
      expect(text).toContain(absolute(`/report-cards/${f.slug}/`));
    }
    for (const f of UPCOMING_FRAMEWORKS) {
      expect(text).not.toContain(`/curriculum/${f.slug}/`);
      expect(text).not.toContain(`/guides/${f.slug}/`);
    }
    expect(text).not.toMatch(/Quebec/);
  });

  it("points at the public hubs, comparisons and the sitemap, and keeps private apps out of the file lists", () => {
    for (const path of ["/", "/about/", "/pricing/", "/curriculum/", "/guides/", "/report-cards/", "/worksheets/", "/help/", "/privacy/", "/sitemap.xml", "/compare/"]) {
      expect(text).toContain(absolute(path));
    }
    for (const c of COMPETITORS) expect(text).toContain(absolute(`/compare/${c.slug}/`));
    const listed = new Set(links.map((l) => l.url));
    for (const path of ["/play/", "/parents/", "/teachers/", "/account/", "/admin/", "/api/"]) {
      expect(listed.has(absolute(path))).toBe(false);
    }
  });

  it("is served as plain markdown at /llms.txt", async () => {
    const response = GET();
    expect(response.headers.get("Content-Type")).toBe("text/plain; charset=utf-8");
    expect(await response.text()).toBe(text);
  });
});
