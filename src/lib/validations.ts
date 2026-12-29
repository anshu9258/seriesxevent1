import { z } from "zod";

const email = z.string().trim().min(1, "Email is required").email("Invalid email address").max(190);
const name = (label: string) =>
  z.string().trim().min(1, `${label} is required`).min(2, "Must be 2 to 50 characters").max(50, "Must be 2 to 50 characters");

export const contactSchema = z.object({
  firstName: name("First name"),
  lastName: name("Last name"),
  email,
  phone: z.string().trim().max(30).optional(),
  eventType: z.string().trim().max(100).optional(),
  message: z.string().trim().min(1, "Message is required").min(5, "Must be 5 to 2000 characters").max(2000, "Must be 5 to 2000 characters"),
});

export const newsletterSchema = z.object({ email });

export const statusSchema = z.enum(["NEW", "READ", "REPLIED", "CLOSED"]);

export const eventSchema = z.object({
  title: z.string().trim().min(1).max(190),
  description: z.string().max(5000).optional(),
  category: z.string().max(100).optional(),
  imageUrl: z.string().max(500).optional(),
  eventDate: z.coerce.date().optional(),
  location: z.string().max(190).optional(),
  featured: z.boolean().default(false),
});
