import { describe, expect, it } from "vitest";
import { buildNextTime } from "./nextTime";

describe("buildNextTime", () => {
  it("gives a peaceful stopping-point message once today's learning goal is reached", () => {
    expect(buildNextTime({ minutesToday: 14, goalMinutes: 15 }).stopLine).toBeUndefined();
    expect(buildNextTime({ minutesToday: 15, goalMinutes: 15 }).stopLine).toBe(
      "✅ Great stopping point — you finished today's learning goal! Come back tomorrow when you're ready.",
    );
    expect(buildNextTime({ minutesToday: 0, goalMinutes: 0 }).stopLine).toBeUndefined();
  });

  it("prioritizes a started unit within 3 right answers, then unread stories, then a fresh unit", () => {
    expect(
      buildNextTime({
        minutesToday: 5,
        goalMinutes: 15,
        closeUnit: { title: "Place Value", questions: 1, icon: "🌳", kidLabel: "Tree" },
        hasUnreadStories: true,
        freshUnit: { title: "Fractions", emoji: "🍕" },
      }).teaser,
    ).toBe("🌱 Next time: 1 right answer to grow Place Value into 🌳 Tree");

    expect(
      buildNextTime({
        minutesToday: 5,
        goalMinutes: 15,
        closeUnit: { title: "Place Value", questions: 3, icon: "🌿", kidLabel: "Sprout" },
      }).teaser,
    ).toBe("🌱 Next time: 3 right answers to grow Place Value into 🌿 Sprout");

    // 4+ questions away is too far for a short teaser: falls back to stories, then a fresh unit.
    expect(
      buildNextTime({
        minutesToday: 5,
        goalMinutes: 15,
        closeUnit: { title: "Place Value", questions: 4, icon: "🌳", kidLabel: "Tree" },
        hasUnreadStories: true,
        freshUnit: { title: "Fractions", emoji: "🍕" },
      }).teaser,
    ).toBe("📖 Next time: a read-along story is waiting on your Just right shelf");

    expect(
      buildNextTime({
        minutesToday: 5,
        goalMinutes: 15,
        hasUnreadStories: false,
        freshUnit: { title: "Fractions", emoji: "🍕" },
      }).teaser,
    ).toBe("🗺️ Next time: explore 🍕 Fractions");

    expect(buildNextTime({ minutesToday: 5, goalMinutes: 15 })).toEqual({ stopLine: undefined, teaser: undefined });
  });
});
