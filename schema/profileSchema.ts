import { z } from "zod";

const optionalPassword = z.union([
  z.string().min(8, "Password must be at least 8 characters"),
  z.literal(""),
]);

export const profileFormSchema = z
  .object({
    name: z.string().min(1, "Name is required").max(255),
    email: z.string().email("Invalid email"),
    phone: z.string().max(20).optional().nullable(),
    avatar_url: z
      .union([z.string().url("Enter a valid URL"), z.literal("")])
      .optional()
      .nullable(),
    current_password: z.string().optional(),
    password: optionalPassword.optional(),
    password_confirmation: z.string().optional(),
    date_of_birth: z.string().optional().nullable(),
    gender: z
      .enum(["male", "female", "other", "prefer_not_to_say", ""])
      .optional()
      .nullable(),
    emergency_contact_name: z.string().max(255).optional().nullable(),
    emergency_contact_phone: z.string().max(20).optional().nullable(),
    medical_history_summary: z.string().max(5000).optional().nullable(),
    preferred_language: z.enum(["en", "my", ""]).optional().nullable(),
    bio: z.string().max(5000).optional().nullable(),
  })
  .superRefine((data, ctx) => {
    if (data.password && data.password !== data.password_confirmation) {
      ctx.addIssue({
        code: "custom",
        message: "Passwords do not match",
        path: ["password_confirmation"],
      });
    }

    if (data.password && !data.current_password) {
      ctx.addIssue({
        code: "custom",
        message: "Current password is required",
        path: ["current_password"],
      });
    }
  });

export type ProfileFormValues = z.infer<typeof profileFormSchema>;

export const genderOptions = [
  "male",
  "female",
  "other",
  "prefer_not_to_say",
] as const;

export const languageOptions = ["en", "my"] as const;
