import { z } from "zod";

export const registerSchema = z
  .object({
    name: z.string().min(1, "Name is required").max(255),
    email: z.string().min(1, "Email is required").email("Invalid email address"),
    phone: z.string().max(20).optional(),
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string().min(1, "Please confirm your password"),
    role: z.enum(["patient", "doctor"]),
    license_number: z.string().max(100).optional(),
    specialization: z.string().max(150).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.password !== data.password_confirmation) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["password_confirmation"],
      });
    }

    if (data.role === "doctor") {
      if (!data.license_number?.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "License number is required",
          path: ["license_number"],
        });
      }
      if (!data.specialization?.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "Specialization is required",
          path: ["specialization"],
        });
      }
    }
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;
