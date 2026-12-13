import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { SupabaseClient } from "@supabase/supabase-js";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";
import { contentSchema } from "./content";

type Ctx = { supabase: { rpc: (fn: "has_role", args: { _user_id: string; _role: "admin" }) => PromiseLike<{ data: boolean | null }> }; userId: string };
async function assertAdmin(ctx: Ctx) {
  const { data } = await ctx.supabase.rpc("has_role", { _user_id: ctx.userId, _role: "admin" });
  if (!data) throw new Error("Only the salon owner can open the dashboard.");
}

export const STATUSES = ["pending", "confirmed", "completed", "cancelled", "no-show"] as const;

export const amIAdmin = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { data } = await context.supabase.rpc("has_role", { _user_id: context.userId, _role: "admin" });
    return { admin: !!data };
  });

export const listBookings = createServerFn({ method: "GET" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    await assertAdmin(context as unknown as Ctx);
    const { data, error } = await context.supabase
      .from("bookings")
      .select("id,name,phone,email,service,booking_date,booking_time,notes,status,created_at")
      .order("booking_date", { ascending: false })
      .limit(1000);
    if (error) throw new Error("Could not load appointments.");
    return data ?? [];
  });

export const setBookingStatus = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => z.object({ id: z.string().uuid(), status: z.enum(STATUSES) }).parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as unknown as Ctx);
    const { error } = await context.supabase.from("bookings").update({ status: data.status }).eq("id", data.id);
    if (error) throw new Error("Could not update the appointment.");
    return { ok: true };
  });

export const addVisit = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) =>
    z.object({
      name: z.string().trim().min(1).max(100),
      phone: z.string().trim().min(7).max(30),
      service: z.string().min(1).max(100),
      date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      time: z.string().min(1).max(20),
      notes: z.string().max(500),
    }).parse(d),
  )
  .handler(async ({ data, context }) => {
    await assertAdmin(context as unknown as Ctx);
    const { error } = await context.supabase.from("bookings").insert({
      name: data.name, phone: data.phone, service: data.service, booking_date: data.date,
      booking_time: data.time, notes: data.notes || null, status: "completed",
    });
    if (error) throw new Error("Could not save the visit.");
    return { ok: true };
  });

export const saveSiteContent = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((d) => contentSchema.parse(d))
  .handler(async ({ data, context }) => {
    await assertAdmin(context as unknown as Ctx);
    // Row-level security also limits writes to admins; site_content may be missing from the generated types.
    const sb = context.supabase as unknown as SupabaseClient;
    const { error } = await sb.from("site_content").upsert({ key: "main", value: data, updated_at: new Date().toISOString() });
    if (error) {
      console.error(error);
      throw new Error(error.code === "42P01" || error.code === "PGRST205"
        ? "The site_content table isn't set up yet. Ask Lovable to create it (see the guide)."
        : "Could not save. Please try again.");
    }
    return { ok: true };
  });
