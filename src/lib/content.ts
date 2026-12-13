import { z } from "zod";
import { MENU, type Service } from "./site";
import { DEFAULT_HOURS, fmtTime, type WeekHours } from "./slots";

/** Menu and opening hours the owner edits in /admin. site.ts and slots.ts hold the defaults. */
export type MenuCategory = { category: string; items: Service[] };
export type SiteContent = { menu: MenuCategory[]; hours: WeekHours };

export const DEFAULT_CONTENT: SiteContent = { menu: MENU, hours: DEFAULT_HOURS };

const day = z.tuple([z.number().int().min(0).max(1440), z.number().int().min(0).max(1440)])
  .refine(([o, c]) => c > o, "Closing time must be after opening time")
  .nullable();

export const contentSchema = z.object({
  menu: z.array(z.object({
    category: z.string().trim().min(1, "Every category needs a name").max(60),
    items: z.array(z.object({
      name: z.string().trim().min(1, "Every service needs a name").max(100),
      price: z.string().trim().min(1, "Every service needs a price").max(30),
      duration: z.string().trim().max(30),
      note: z.string().trim().max(400).optional(),
    })).max(60),
  })).min(1).max(20),
  hours: z.array(day).length(7),
});

export const allServices = (menu: MenuCategory[]) => menu.flatMap((c) => c.items.map((i) => i.name));

const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
const WEEK = [1, 2, 3, 4, 5, 6, 0] as const; // Monday first, as the salon lists it
const short = (min: number) => fmtTime(min).replace(":00", "");
const hhmm = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

/** Consecutive days (Monday first) that share the same hours. */
function runs(hours: WeekHours) {
  const out: { days: string[]; h: [number, number] | null }[] = [];
  for (const d of WEEK) {
    const h = hours[d] ?? null, last = out.at(-1);
    if (last && String(last.h) === String(h)) last.days.push(DAY_NAMES[d]);
    else out.push({ days: [DAY_NAMES[d]], h });
  }
  return out;
}

/** "Monday – Friday" / "9:30am – 7pm" lines for the footer and visit guide. */
export const hoursLines = (hours: WeekHours) => runs(hours).map(({ days, h }) => ({
  days: days.length === 1 ? days[0]! : `${days[0]} – ${days.at(-1)}`,
  time: h ? `${short(h[0])} – ${short(h[1])}` : "Closed",
}));

/** Opening hours for schema.org; closed days are left out. */
export const openingHoursSpec = (hours: WeekHours) =>
  runs(hours).flatMap(({ days, h }) => (h ? [{ days, opens: hhmm(h[0]), closes: hhmm(h[1]) }] : []));
