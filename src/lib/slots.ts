/** Opening hours in minutes from midnight, indexed by JS weekday (0 = Sunday); null = closed. */
export type WeekHours = ([number, number] | null)[];

// Defaults until the owner saves hours in /admin.
export const DEFAULT_HOURS: WeekHours = [
  [600, 1020], // Sun 10:00–17:00
  [570, 1140], [570, 1140], [570, 1140], [570, 1140], [570, 1140], // Mon–Fri 9:30–19:00
  [570, 1080], // Sat 9:30–18:00
];
export const SLOT_CAPACITY = 3; // chairs that can start at the same time
export const LAST_START_BEFORE_CLOSE = 60;

export function fmtTime(min: number) {
  const h = Math.floor(min / 60), m = min % 60;
  const h12 = ((h + 11) % 12) + 1;
  return `${h12}:${String(m).padStart(2, "0")}${h < 12 ? "am" : "pm"}`;
}

/** All start times for a YYYY-MM-DD date, every 30 min, last start one hour before closing. */
export function slotsFor(date: string, week: WeekHours = DEFAULT_HOURS): string[] {
  const d = new Date(`${date}T12:00:00`);
  const hours = week[d.getDay()];
  if (!hours) return [];
  const out: string[] = [];
  for (let t = hours[0]; t <= hours[1] - LAST_START_BEFORE_CLOSE; t += 30) out.push(fmtTime(t));
  return out;
}

export function toISODate(d: Date) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

/** Minutes since midnight for a slot label like "2:30pm". */
export function slotMinutes(label: string) {
  const m = /^(\d{1,2}):(\d{2})(am|pm)$/.exec(label);
  if (!m) return -1;
  const h = (Number(m[1]) % 12) + (m[3] === "pm" ? 12 : 0);
  return h * 60 + Number(m[2]);
}
