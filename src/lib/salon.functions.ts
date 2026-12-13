import { createServerFn } from "@tanstack/react-start";
import { publicClient } from "./reviews.server";
import { bookingSchema, reviewSchema } from "./schemas";
import { SLOT_CAPACITY, slotsFor } from "./slots";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { DEFAULT_CONTENT, contentSchema, type SiteContent } from "./content";

/** The owner's saved menu and hours; the defaults in site.ts/slots.ts until the first save or if the table is missing. */
export async function loadContent(): Promise<SiteContent> {
  // site_content is created in Lovable; the generated types may not list it yet.
  const sb = publicClient() as unknown as SupabaseClient;
  const { data, error } = await sb.from("site_content").select("value").eq("key", "main").maybeSingle();
  if (error) { if (error.code !== "PGRST205") console.error(error); return DEFAULT_CONTENT; } // PGRST205: table not created yet
  const parsed = contentSchema.safeParse(data?.value);
  return parsed.success ? (parsed.data as SiteContent) : DEFAULT_CONTENT;
}

export const getSiteContent = createServerFn({ method: "GET" }).handler(() => loadContent());

async function takenFor(date: string) {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data, error } = await supabaseAdmin.rpc("booked_times", { _date: date });
  if (error) { console.error(error); return {} as Record<string, number>; }
  const out: Record<string, number> = {};
  for (const r of data ?? []) out[r.booking_time] = Number(r.n);
  return out;
}

export const getFullSlots = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/) }).parse(d))
  .handler(async ({ data }) => {
    const taken = await takenFor(data.date);
    return Object.entries(taken).filter(([, n]) => n >= SLOT_CAPACITY).map(([t]) => t);
  });

export const getReviews = createServerFn({ method: "GET" }).handler(async () => {
  const sb = publicClient();
  const { data, error } = await sb.from("reviews").select("id,name,rating,comment,created_at").order("created_at", { ascending: false }).limit(30);
  if (error) console.error(error);
  return data ?? [];
});

export const addReview = createServerFn({ method: "POST" })
  .inputValidator((d) => reviewSchema.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { error } = await supabaseAdmin.from("reviews").insert({ ...data, approved: true });
    if (error) { console.error(error); throw new Error("Could not save your review. Please try again."); }
    return { ok: true };
  });

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { hours } = await loadContent();
    if (!slotsFor(data.date, hours).includes(data.time)) throw new Error("That time is outside our opening hours.");
    const taken = await takenFor(data.date);
    if ((taken[data.time] ?? 0) >= SLOT_CAPACITY) throw new Error("Sorry, that time was just booked. Please pick another.");
    const { error } = await publicClient().from("bookings").insert({
      name: data.name, phone: data.phone, email: data.email || null, service: data.service,
      booking_date: data.date, booking_time: data.time, notes: data.notes || null,
    });
    if (error) { console.error(error); throw new Error("Could not send your request. Please call us."); }
    return { ok: true };
  });

