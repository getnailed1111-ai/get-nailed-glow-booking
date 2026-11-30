import { createServerFn } from "@tanstack/react-start";
import { publicClient } from "./reviews.server";
import { bookingSchema, reviewSchema } from "./schemas";

export const getReviews = createServerFn({ method: "GET" }).handler(async () => {
  const sb = publicClient();
  const { data, error } = await sb.from("reviews").select("id,name,rating,comment,created_at").order("created_at", { ascending: false }).limit(30);
  if (error) console.error(error);
  return data ?? [];
});

export const addReview = createServerFn({ method: "POST" })
  .inputValidator((d) => reviewSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await publicClient().from("reviews").insert(data);
    if (error) { console.error(error); throw new Error("Could not save your review. Please try again."); }
    return { ok: true };
  });

export const createBooking = createServerFn({ method: "POST" })
  .inputValidator((d) => bookingSchema.parse(d))
  .handler(async ({ data }) => {
    const { error } = await publicClient().from("bookings").insert({
      name: data.name, phone: data.phone, email: data.email || null, service: data.service,
      booking_date: data.date, booking_time: data.time, notes: data.notes || null,
    });
    if (error) { console.error(error); throw new Error("Could not send your request. Please call us."); }
    return { ok: true };
  });

