// Homepage proof, disclosures, keyboard answers and layout at representative widths.
// node scripts/e2e-home.mjs http://localhost:3000 [screenshot-directory]
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const base = process.argv[2] || "http://localhost:3000";
const out = process.argv[3] || "e2e-shots/home";
await fs.mkdir(out, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const [name, width, height] of [["desktop", 1440, 900], ["tablet", 768, 1024], ["phone", 390, 844]]) {
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto(base, { waitUntil: "load", timeout: 90_000 });
    const gallery = page.getByRole("region", { name: "Sample questions" });
    const answer = gallery.getByRole("button", { name: "7", exact: true });
    await answer.focus();
    await page.keyboard.press("Enter");
    assert.match(await gallery.getByRole("status").innerText(), /Think of 3 groups of 4/);
    await page.screenshot({ path: `${out}/${name}-hint.png` });
    const retry = gallery.getByRole("button", { name: "12", exact: true });
    const box = await retry.boundingBox();
    assert.ok(box.width >= 48 && box.height >= 48, `${name}: child answer target is at least 48px`);
    await retry.focus();
    await page.keyboard.press("Space");
    assert.match(await gallery.getByRole("status").innerText(), /You got it!/);
    await gallery.getByRole("button", { name: "Next question" }).click();
    assert.match(await gallery.getByRole("status").innerText(), /Take your time/);
    await gallery.getByRole("button", { name: "Previous question" }).click();
    assert.match(await gallery.getByRole("status").innerText(), /You got it!/);
    await page.getByRole("button", { name: "Browse Canada", exact: true }).click();
    await page.getByRole("button", { name: "Browse United States", exact: true }).click();
    const coverage = page.locator('section[aria-labelledby="coverage"]');
    assert.ok(await coverage.getByRole("link").count() > 0);
    await page.getByRole("button", { name: "See more learning games" }).click();
    assert.ok(await page.locator('section[aria-labelledby="games"]').getByRole("heading", { level: 3 }).count() > 4);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${name}: no sideways scroll with lists expanded`);
    await page.getByRole("button", { name: "Browse Canada", exact: true }).click();
    await page.getByRole("button", { name: "Browse United States", exact: true }).click();
    await page.getByRole("button", { name: "See more learning games" }).click();
    await page.getByRole("link", { name: "See plans", exact: true }).click();
    await page.waitForFunction(() => {
      const heading = document.getElementById("pricing").getBoundingClientRect();
      const header = document.querySelector("header").getBoundingClientRect();
      return heading.top >= header.bottom && heading.top < innerHeight;
    });
    const pricing = await page.locator("#pricing").boundingBox();
    const header = await page.getByRole("banner").boundingBox();
    assert.ok(pricing.y >= header.y + header.height && pricing.y < height, `${name}: price heading clears sticky header`);
    const a11y = await new AxeBuilder({ page }).include("main").withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
    assert.deepEqual(a11y.violations.map((v) => ({ id: v.id, targets: v.nodes.map((n) => n.target) })), [], `${name}: accessibility`);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${out}/${name}.png`, fullPage: true });
    console.log(`✓ ${name}: keyboard miss/retry, retained answers, disclosures, pricing anchor, layout and axe`);
    await context.close();
  }
} finally {
  await browser.close();
}
