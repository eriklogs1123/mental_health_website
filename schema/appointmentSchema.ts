import { z } from "zod";

export const appointmentStatusValues = [
  "pending",
  "confirmed",
  "in_progress",
  "completed",
  "cancelled",
  "no_show",
] as const;

export const appointmentStatusUpdateSchema = z.object({
  status: z.enum(appointmentStatusValues),
  cancellation_reason: z.string().max(1000).optional().nullable(),
});

export type AppointmentStatusUpdateFormValues = z.infer<
  typeof appointmentStatusUpdateSchema
>;
