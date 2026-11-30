export type BookingRow = { id: string; name: string; phone: string; email: string | null; service: string; booking_date: string; booking_time: string; notes: string | null; status: string };
export type ClientSummary = { key: string; name: string; phone: string; visits: number; upcoming: number; lastVisit: string | null; services: string[] };

/** Group bookings into clients by phone number (digits only). Only completed visits count as visits. */
export function summarizeClients(rows: BookingRow[]): ClientSummary[] {
  const map = new Map<string, ClientSummary>();
  for (const r of rows) {
    const key = r.phone.replace(/\D/g, "").slice(-10);
    const c = map.get(key) ?? { key, name: r.name, phone: r.phone, visits: 0, upcoming: 0, lastVisit: null, services: [] };
    if (r.status === "completed") {
      c.visits += 1;
      if (!c.lastVisit || r.booking_date > c.lastVisit) { c.lastVisit = r.booking_date; c.name = r.name; }
      if (!c.services.includes(r.service)) c.services.push(r.service);
    }
    if (r.status === "pending" || r.status === "confirmed") c.upcoming += 1;
    map.set(key, c);
  }
  return [...map.values()].sort((a, b) => b.visits - a.visits || a.name.localeCompare(b.name));
}
