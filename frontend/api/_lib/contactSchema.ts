// _lib folder ignored by Vercel --> any '_*' folder is
// Zod validation

import { z } from "zod"

export const contactSchema = z.object({
    name: z.string().trim().min(2, "name too short").max(100, "name too long"),
    email: z.email("please enter a valid email address").max(254),
    subject: z.string().trim().min(1,"enter a subject").max(150, "subject too long"),
    message: z.string().trim().min(10, "message too short").max(5000, "message too long"),
    website: z.string().max(200).optional().default("")
});

export type ContactFormData = z.infer<typeof contactSchema>;