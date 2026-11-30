import { describe, expect, it } from "vitest";
import { summarizeClients, type BookingRow } from "@/lib/clients";

const row = (o: Partial<BookingRow>): BookingRow => ({ id: "x", name: "Ann", phone: "(303) 555-0000", email: null, service: "Gel Manicure", booking_date: "2026-12-01", booking_time: "1:00pm", notes: null, status: "completed", ...o });

describe("client visit history", () => {
  it("counts only confirmed-as-visited (completed) bookings, grouped by phone", () => {
    const c = summarizeClients([row({}), row({ phone: "303-555-0000", booking_date: "2026-12-10" }), row({ status: "cancelled" }), row({ status: "pending" })]);
    expect(c).toHaveLength(1);
    expect(c[0]!.visits).toBe(2);
    expect(c[0]!.upcoming).toBe(1);
    expect(c[0]!.lastVisit).toBe("2026-12-10");
  });
});
