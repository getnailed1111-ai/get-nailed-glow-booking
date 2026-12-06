import { describe, expect, it } from "vitest";
import { slotMinutes, slotsFor } from "@/lib/slots";

describe("booking slots follow opening hours", () => {
  it("weekday opens 9:30am, last start 6pm (close 7pm)", () => {
    const s = slotsFor("2026-12-07"); // Monday
    expect(s[0]).toBe("9:30am");
    expect(s.at(-1)).toBe("6:00pm");
  });
  it("Saturday last start 5pm (close 6pm)", () => {
    expect(slotsFor("2026-12-05").at(-1)).toBe("5:00pm");
  });
  it("Sunday opens 10am, last start 4pm (close 5pm)", () => {
    const s = slotsFor("2026-12-06");
    expect(s[0]).toBe("10:00am");
    expect(s.at(-1)).toBe("4:00pm");
  });
});

describe("admin sorts a day's appointments by time", () => {
  it("orders labels by clock time, walk-ins first", () => {
    const times = ["2:00pm", "walk-in", "9:30am", "12:00pm", "10:00am"];
    expect([...times].sort((a, b) => slotMinutes(a) - slotMinutes(b))).toEqual(["walk-in", "9:30am", "10:00am", "12:00pm", "2:00pm"]);
  });
});
