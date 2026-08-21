import { z } from "zod";

export const contactFormSchema = z.object({
  name: z
    .string({ error: "Please enter your name." })
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(200, "Name is too long."),
  email: z
    .string({ error: "Please enter your email." })
    .trim()
    .email("Please enter a valid email address."),
  phone: z.string().trim().max(50, "Phone number is too long.").optional().or(z.literal("")),
  subject: z
    .string({ error: "Please add a subject." })
    .trim()
    .min(2, "Subject must be at least 2 characters.")
    .max(200, "Subject is too long."),
  message: z
    .string({ error: "Please write a message." })
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(5000, "Message is too long."),
  website: z.string().max(0, "Spam detected."),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
