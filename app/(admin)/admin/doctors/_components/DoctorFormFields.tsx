"use client";

import type { UseFormReturn } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { Label } from "@/components/ui/label";
import type {
  DoctorEditFormValues,
  StoreDoctorFormValues,
} from "@/schema/doctorSchema";

type DoctorFormFieldsProps = {
  form: UseFormReturn<StoreDoctorFormValues | DoctorEditFormValues>;
  mode: "create" | "edit";
};

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-destructive text-xs">{message}</p>;
}

export function DoctorFormFields({ form, mode }: DoctorFormFieldsProps) {
  const { t } = useTranslation();
  const errors = form.formState.errors;

  return (
    <div className="grid gap-5 sm:grid-cols-2">
      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="name">{t("admin.doctors.name")}</Label>
        <input
          id="name"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("name")}
        />
        <FieldError message={errors.name?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">{t("admin.doctors.email")}</Label>
        <input
          id="email"
          type="email"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("email")}
        />
        <FieldError message={errors.email?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">{t("admin.doctors.phone")}</Label>
        <input
          id="phone"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("phone")}
        />
        <FieldError message={errors.phone?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="password">
          {mode === "create"
            ? t("admin.doctors.password")
            : t("admin.doctors.passwordOptional")}
        </Label>
        <input
          id="password"
          type="password"
          autoComplete="new-password"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("password")}
        />
        <FieldError message={errors.password?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="license_number">{t("admin.doctors.license")}</Label>
        <input
          id="license_number"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("license_number")}
        />
        <FieldError message={errors.license_number?.message} />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="specialization">{t("admin.doctors.specialization")}</Label>
        <input
          id="specialization"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("specialization")}
        />
        <FieldError message={errors.specialization?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="years_of_experience">{t("admin.doctors.experience")}</Label>
        <input
          id="years_of_experience"
          type="number"
          min={0}
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("years_of_experience", { valueAsNumber: true })}
        />
        <FieldError message={errors.years_of_experience?.message} />
      </div>

      <div className="space-y-2">
        <Label htmlFor="consultation_fee">{t("admin.doctors.fee")}</Label>
        <input
          id="consultation_fee"
          type="number"
          min={0}
          step="0.01"
          className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
          {...form.register("consultation_fee", { valueAsNumber: true })}
        />
        <FieldError message={errors.consultation_fee?.message} />
      </div>

      <div className="space-y-2 sm:col-span-2">
        <Label htmlFor="bio">{t("admin.doctors.bio")}</Label>
        <textarea
          id="bio"
          rows={4}
          className="border-input w-full rounded-md border bg-transparent px-3 py-2 text-sm"
          {...form.register("bio")}
        />
        <FieldError message={errors.bio?.message} />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="is_active"
          type="checkbox"
          className="size-4 rounded border"
          {...form.register("is_active")}
        />
        <Label htmlFor="is_active">{t("admin.doctors.activeAccount")}</Label>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="is_verified"
          type="checkbox"
          className="size-4 rounded border"
          {...form.register("is_verified")}
        />
        <Label htmlFor="is_verified">{t("admin.doctors.verifiedForBooking")}</Label>
      </div>
    </div>
  );
}
