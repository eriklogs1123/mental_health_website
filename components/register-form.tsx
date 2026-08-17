"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { BrandMark } from "@/components/brand/BrandMark";
import { useRegisterMutation } from "@/hooks/useAuthMutations";
import { registerSchema, type RegisterFormValues } from "@/schema/registerSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const ROLES = [
  { value: "patient" as const, labelKey: "auth.rolePatient" },
  { value: "doctor" as const, labelKey: "auth.roleDoctor" },
];

export function RegisterForm() {
  const { t } = useTranslation();
  const { mutate: registerAccount, isPending } = useRegisterMutation();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      password_confirmation: "",
      role: "patient",
      license_number: "",
      specialization: "",
    },
  });

  const role = form.watch("role");

  const onSubmit = (values: RegisterFormValues) => {
    registerAccount({
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      password_confirmation: values.password_confirmation,
      phone: values.phone?.trim() || undefined,
      role: values.role,
      license_number:
        values.role === "doctor" ? values.license_number?.trim() : undefined,
      specialization:
        values.role === "doctor" ? values.specialization?.trim() : undefined,
    });
  };

  return (
    <div className="w-full max-w-[400px] py-4">
      <div className="mb-8 lg:hidden">
        <div className="mb-6 flex items-center gap-3">
          <BrandMark size="md" showGlow />
          <span className="text-lg font-bold">{t("portal.brand")}</span>
        </div>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">{t("auth.registerHeading")}</h1>
        <p className="text-muted-foreground mt-1.5 text-sm">{t("auth.registerSubtitle")}</p>
      </div>

      <div className="login-panel p-6 sm:p-8">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <p className="mb-1.5 text-sm font-medium">{t("auth.role")}</p>
            <div
              role="group"
              aria-label={t("auth.role")}
              className="inline-flex w-full items-center gap-1 rounded-lg border border-border/80 bg-background/80 p-0.5"
            >
              {ROLES.map((option) => {
                const active = role === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => form.setValue("role", option.value, { shouldValidate: true })}
                    className={cn(
                      "h-9 flex-1 rounded-md text-sm font-semibold transition-colors",
                      active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {t(option.labelKey)}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="name" className="mb-1.5 block text-sm font-medium">
              {t("auth.name")}
            </label>
            <Input
              id="name"
              autoComplete="name"
              placeholder={t("auth.namePlaceholder")}
              className={cn("h-11", form.formState.errors.name && "border-destructive")}
              {...form.register("name")}
            />
            {form.formState.errors.name ? (
              <p className="text-destructive mt-1 text-sm">{form.formState.errors.name.message}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium">
              {t("auth.email")}
            </label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              placeholder={t("auth.emailPlaceholder")}
              className={cn("h-11", form.formState.errors.email && "border-destructive")}
              {...form.register("email")}
            />
            {form.formState.errors.email ? (
              <p className="text-destructive mt-1 text-sm">{form.formState.errors.email.message}</p>
            ) : null}
          </div>

          <div>
            <label htmlFor="phone" className="mb-1.5 block text-sm font-medium">
              {t("auth.phone")}
            </label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              placeholder={t("auth.phonePlaceholder")}
              className={cn("h-11", form.formState.errors.phone && "border-destructive")}
              {...form.register("phone")}
            />
            {form.formState.errors.phone ? (
              <p className="text-destructive mt-1 text-sm">{form.formState.errors.phone.message}</p>
            ) : null}
          </div>

          {role === "doctor" ? (
            <>
              <div>
                <label htmlFor="license_number" className="mb-1.5 block text-sm font-medium">
                  {t("auth.licenseNumber")}
                </label>
                <Input
                  id="license_number"
                  placeholder={t("auth.licensePlaceholder")}
                  className={cn(
                    "h-11",
                    form.formState.errors.license_number && "border-destructive",
                  )}
                  {...form.register("license_number")}
                />
                {form.formState.errors.license_number ? (
                  <p className="text-destructive mt-1 text-sm">
                    {form.formState.errors.license_number.message}
                  </p>
                ) : null}
              </div>

              <div>
                <label htmlFor="specialization" className="mb-1.5 block text-sm font-medium">
                  {t("auth.specialization")}
                </label>
                <Input
                  id="specialization"
                  placeholder={t("auth.specializationPlaceholder")}
                  className={cn(
                    "h-11",
                    form.formState.errors.specialization && "border-destructive",
                  )}
                  {...form.register("specialization")}
                />
                {form.formState.errors.specialization ? (
                  <p className="text-destructive mt-1 text-sm">
                    {form.formState.errors.specialization.message}
                  </p>
                ) : null}
              </div>
            </>
          ) : null}

          <div>
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
              {t("auth.password")}
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="new-password"
              placeholder={t("auth.passwordPlaceholder")}
              className={cn("h-11", form.formState.errors.password && "border-destructive")}
              {...form.register("password")}
            />
            {form.formState.errors.password ? (
              <p className="text-destructive mt-1 text-sm">
                {form.formState.errors.password.message}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="password_confirmation" className="mb-1.5 block text-sm font-medium">
              {t("auth.confirmPassword")}
            </label>
            <Input
              id="password_confirmation"
              type="password"
              autoComplete="new-password"
              placeholder={t("auth.confirmPasswordPlaceholder")}
              className={cn(
                "h-11",
                form.formState.errors.password_confirmation && "border-destructive",
              )}
              {...form.register("password_confirmation")}
            />
            {form.formState.errors.password_confirmation ? (
              <p className="text-destructive mt-1 text-sm">
                {form.formState.errors.password_confirmation.message}
              </p>
            ) : null}
          </div>

          <Button type="submit" className="h-11 w-full" disabled={isPending}>
            {isPending ? t("auth.creatingAccount") : t("auth.createAccountButton")}
          </Button>
        </form>

        <p className="text-muted-foreground mt-6 text-center text-sm">
          {t("auth.haveAccount")}{" "}
          <Link href="/login" className="text-primary font-medium hover:underline">
            {t("auth.signIn")}
          </Link>
        </p>
      </div>
    </div>
  );
}
