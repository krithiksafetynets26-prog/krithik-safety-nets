import * as z from "zod";

export const attributionSchema = z
  .object({
    utm_source: z.string().max(150).optional(),
    utm_medium: z.string().max(150).optional(),
    utm_campaign: z.string().max(150).optional(),
    utm_term: z.string().max(150).optional(),
    utm_content: z.string().max(150).optional(),
    gclid: z.string().max(150).optional(),
    landingPage: z.string().max(250).optional(),
  })
  .optional();

export const leadPayloadSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, { message: "Please provide at least two letters for your name." })
    .max(100, { message: "Name is too long." }),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, {
      message: "Provide a valid 10-digit Indian mobile number.",
    }),
  location: z
    .string()
    .trim()
    .min(2, { message: "Tell us your Vijayawada neighborhood or apartment area." })
    .max(120, { message: "Location text is too long." }),
  service: z
    .string()
    .trim()
    .min(2, { message: "Choose which installation you want measured." })
    .max(100),
  message: z.string().trim().max(1000).optional(),
  botfield: z.string().optional(),
  attribution: attributionSchema,
});

export type LeadPayload = z.infer<typeof leadPayloadSchema>;
