import { z } from "zod";
import { CONSULTANT_DOMAINS } from "@/lib/consultant/domains";

export const createClientSchema = z.object({
  domain: z.enum(CONSULTANT_DOMAINS),
  name: z.string().trim().min(2, "Enter the client name.").max(120),
  organization: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.preprocess(
    (value) => (typeof value === "string" && value.trim() === "" ? undefined : value),
    z.email("Enter a valid email.").max(160).optional(),
  ),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  address: z.string().trim().max(200).optional().or(z.literal("")),
  notes: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const createProjectSchema = z.object({
  domain: z.enum(CONSULTANT_DOMAINS),
  clientId: z.string().cuid("Choose a client."),
  title: z.string().trim().min(2, "Enter a project title.").max(160),
  siteName: z.string().trim().max(160).optional().or(z.literal("")),
  location: z.string().trim().max(160).optional().or(z.literal("")),
});
