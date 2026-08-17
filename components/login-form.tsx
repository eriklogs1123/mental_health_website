"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { BrandMark } from "@/components/brand/BrandMark";
import { useLoginMutation } from "@/hooks/useAuthMutations";
import { loginSchema, type LoginFormValues } from "@/schema/loginSchema";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const { t } = useTranslation();
  const { mutate: login, isPending } = useLoginMutation();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: LoginFormValues) => {
    login(values);
  };

  return (
    <div className="w-full max-w-[400px]">
      <div className="mb-8 lg:hidden">
        <div className="mb-6 flex items-center gap-3">
          <BrandMark size="md" showGlow />
          <span className="text-lg font-bold">{t("portal.brand")}</span>
        </div>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight">{t("auth.loginHeading")}</h1>
        <p className="text-muted-foreground mt-1.5 text-sm">{t("auth.loginSubtitle")}</p>
      </div>

      <div className="login-panel p-6 sm:p-8">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
            <label htmlFor="password" className="mb-1.5 block text-sm font-medium">
              {t("auth.password")}
            </label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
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

          <Button type="submit" className="h-11 w-full" disabled={isPending}>
            {isPending ? t("auth.signingIn") : t("auth.continue")}
          </Button>
        </form>

        <p className="text-muted-foreground mt-6 text-center text-sm">
          {t("auth.noAccount")}{" "}
          <button
            type="button"
            className="text-primary font-medium hover:underline"
            onClick={() => toast.info(t("portal.comingSoon"))}
          >
            {t("auth.createAccount")}
          </button>
        </p>
      </div>

      <p className="text-muted-foreground mt-5 text-center text-xs">
        Demo: admin@mentalhealth.local / password
      </p>
    </div>
  );
}
