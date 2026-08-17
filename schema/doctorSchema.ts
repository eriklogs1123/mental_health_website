import { z } from "zod";

export const storeDoctorSchema = z.object({
  name: z.string().min(1, "Name is required").max(255),
  email: z.string().email("Invalid email"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  phone: z.string().max(20).optional().nullable(),
  is_active: z.boolean().optional(),
  license_number: z.string().min(1, "License number is required").max(100),
  specialization: z.string().min(1, "Specialization is required").max(150),
  bio: z.string().max(5000).optional().nullable(),
  years_of_experience: z.number().int().min(0).max(60).optional().nullable(),
  consultation_fee: z.number().min(0).optional().nullable(),
  is_verified: z.boolean().optional(),
});

export type StoreDoctorFormValues = z.infer<typeof storeDoctorSchema>;

/** Edit form: same fields as create; password optional when left blank */
export const doctorEditFormSchema = storeDoctorSchema.extend({
  password: z.union([
    z.string().min(8, "Password must be at least 8 characters"),
    z.literal(""),
  ]),
});

export type DoctorEditFormValues = z.infer<typeof doctorEditFormSchema>;

export const availabilitySlotSchema = z
  .object({
    day_of_week: z.number().int().min(0).max(6),
    start_time: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format"),
    end_time: z.string().regex(/^\d{2}:\d{2}$/, "Use HH:MM format"),
    is_active: z.boolean().optional(),
  })
  .refine((data) => data.start_time < data.end_time, {
    message: "End time must be after start time",
    path: ["end_time"],
  });

export type AvailabilitySlotFormValues = z.infer<typeof availabilitySlotSchema>;

export const lunchBreakSchema = availabilitySlotSchema.extend({
  label: z.string().max(100).optional(),
});

export type LunchBreakFormValues = z.infer<typeof lunchBreakSchema>;
