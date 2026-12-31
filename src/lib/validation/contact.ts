import { z } from "zod";

export const ENQUIRY_TYPES = [
  "General Question",
  "Group Booking",
  "Dietary & Allergens",
  "Catering & Events",
] as const;

export const SUBMISSION_STATUSES = ["new", "read", "replied"] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];

export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(80, "Name must be 80 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(120, "Email address is too long."),
  phone: z
    .string()
    .trim()
    .max(30, "Phone number is too long.")
    .optional()
    .or(z.literal("")),
  enquiryType: z.enum(ENQUIRY_TYPES, {
    errorMap: () => ({ message: "Please select an enquiry type." }),
  }),
  partySize: z
    .union([z.number().int().min(1).max(60), z.nan(), z.undefined()])
    .transform((val) => (typeof val === "number" && !Number.isNaN(val) ? val : undefined))
    .optional(),
  preferredDate: z
    .string()
    .trim()
    .max(40, "Preferred date is too long.")
    .optional()
    .or(z.literal("")),
  message: z
    .string()
    .trim()
    .min(10, "Please share a few more details (at least 10 characters).")
    .max(2000, "Message must be 2,000 characters or fewer."),
  // Honeypot field for spam bots — should always remain empty
  website: z.string().max(0).optional().or(z.literal("")),
});

export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;

export const updateSubmissionStatusSchema = z.object({
  status: z.enum(SUBMISSION_STATUSES),
});
