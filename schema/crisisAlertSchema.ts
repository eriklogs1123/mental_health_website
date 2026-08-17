import { z } from "zod";

export const crisisAlertStatusValues = [
  "pending",
  "reviewed",
  "escalated",
  "resolved",
] as const;

export const crisisAlertUpdateSchema = z.object({
  status: z.enum(crisisAlertStatusValues),
  admin_notes: z.string().max(2000).optional().nullable(),
});

export type CrisisAlertUpdateFormValues = z.infer<
  typeof crisisAlertUpdateSchema
>;
