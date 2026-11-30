import { z } from "zod";

export const reviewSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(80),
  rating: z.number().int().min(1).max(5),
  comment: z.string().trim().min(5, "Tell us a little more").max(1000),
});

export const bookingSchema = z.object({
  name: z.string().trim().min(1, "Please add your name").max(100),
  phone: z.string().trim().min(7, "Please add a phone number").max(30),
  email: z.string().trim().email("Check your email").max(200).or(z.literal("")),
  service: z.string().min(1, "Choose a service"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date"),
  time: z.string().min(1, "Choose a time"),
  notes: z.string().max(500),
});
export type BookingInput = z.infer<typeof bookingSchema>;
