import { z } from "zod";

export const interests = ["medical", "dental", "wellness"] as const;
export const timings = ["soon", "later", "year", "unsure"] as const;

/** Error messages are translation keys under `enquiry.errors`. */
export const enquirySchema = z.object({
  interest: z.enum(interests),
  service: z.string().max(80, "tooLong"),
  timing: z.enum(timings),
  name: z.string().trim().min(2, "name").max(120, "tooLong"),
  country: z.string().trim().min(2, "country").max(80, "tooLong"),
  email: z.email("email").max(200, "tooLong"),
  phone: z.string().trim().max(40, "tooLong"),
  message: z.string().trim().max(1000, "tooLong"),
  consent: z.boolean().refine(Boolean, "consent"),
  /** Hidden from people; only bots fill it in. */
  website: z.string().max(200),
});

export type Enquiry = z.infer<typeof enquirySchema>;
