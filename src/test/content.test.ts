import { describe, expect, it } from "vitest";
import { DEFAULT_CONTENT, contentSchema, hoursLines, openingHoursSpec } from "@/lib/content";
import { slotsFor, type WeekHours } from "@/lib/slots";

describe("site content", () => {
  it("default menu and hours pass the save validation", () => {
    expect(contentSchema.safeParse(DEFAULT_CONTENT).success).toBe(true);
  });

  it("groups default hours the way the salon lists them", () => {
    expect(hoursLines(DEFAULT_CONTENT.hours)).toEqual([
      { days: "Monday – Friday", time: "9:30am – 7pm" },
      { days: "Saturday", time: "9:30am – 6pm" },
      { days: "Sunday", time: "10am – 5pm" },
    ]);
  });

  it("shows closed days and drops them from schema.org", () => {
    const hours: WeekHours = [null, [600, 1080], [600, 1080], null, [600, 1080], [600, 1080], [600, 1080]];
    expect(hoursLines(hours)).toEqual([
      { days: "Monday – Tuesday", time: "10am – 6pm" },
      { days: "Wednesday", time: "Closed" },
      { days: "Thursday – Saturday", time: "10am – 6pm" },
      { days: "Sunday", time: "Closed" },
    ]);
    expect(openingHoursSpec(hours).map((s) => s.days)).toEqual([["Monday", "Tuesday"], ["Thursday", "Friday", "Saturday"]]);
  });

  it("booking slots follow edited hours", () => {
    const hours: WeekHours = [null, [600, 720], null, null, null, null, null];
    expect(slotsFor("2026-12-07", hours)).toEqual(["10:00am", "10:30am", "11:00am"]); // Monday, closes noon
    expect(slotsFor("2026-12-06", hours)).toEqual([]); // Sunday closed
  });

  it("rejects closing before opening and empty names", () => {
    const bad = { ...DEFAULT_CONTENT, hours: DEFAULT_CONTENT.hours.map((h, i) => (i === 1 ? [700, 600] : h)) };
    expect(contentSchema.safeParse(bad).success).toBe(false);
    const noName = { ...DEFAULT_CONTENT, menu: [{ category: "X", items: [{ name: " ", price: "$1", duration: "" }] }] };
    expect(contentSchema.safeParse(noName).success).toBe(false);
  });
});
