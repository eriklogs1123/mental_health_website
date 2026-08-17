"use client";

import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {
  Calendar,
  HeartPulse,
  Loader2,
  Lock,
  Mail,
  Phone,
  Shield,
  User,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { PortalPageHeader } from "@/components/portal/PortalPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useUpdateProfileMutation } from "@/hooks/useProfileMutation";
import {
  genderOptions,
  languageOptions,
  profileFormSchema,
  type ProfileFormValues,
} from "@/schema/profileSchema";
import { cn } from "@/lib/utils";
import { formatDateTime } from "@/lib/date";
import { useProfile } from "../_hooks/useProfile";

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="text-destructive text-xs">{message}</p>;
}

function ProfileAvatar({ name, avatarUrl }: { name: string; avatarUrl?: string | null }) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  if (avatarUrl) {
    return (
      <img
        src={avatarUrl}
        alt=""
        className="size-20 rounded-3xl object-cover ring-4 ring-primary/10"
      />
    );
  }

  return (
    <span className="bg-primary text-primary-foreground flex size-20 items-center justify-center rounded-3xl text-2xl font-semibold ring-4 ring-primary/10">
      {initials || "?"}
    </span>
  );
}

function inputClassName() {
  return "border-input h-11 w-full rounded-xl border bg-background/80 px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-primary/30";
}

export function ProfilePageClient() {
  const { t } = useTranslation();
  const { user, isLoading } = useProfile();
  const updateProfile = useUpdateProfileMutation();

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      avatar_url: "",
      current_password: "",
      password: "",
      password_confirmation: "",
      date_of_birth: "",
      gender: "",
      emergency_contact_name: "",
      emergency_contact_phone: "",
      medical_history_summary: "",
      preferred_language: "en",
      bio: "",
    },
  });

  useEffect(() => {
    if (!user) return;

    form.reset({
      name: user.name ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
      avatar_url: user.avatar_url ?? "",
      current_password: "",
      password: "",
      password_confirmation: "",
      date_of_birth: user.patient_profile?.date_of_birth ?? "",
      gender: (user.patient_profile?.gender as ProfileFormValues["gender"]) ?? "",
      emergency_contact_name: user.patient_profile?.emergency_contact_name ?? "",
      emergency_contact_phone: user.patient_profile?.emergency_contact_phone ?? "",
      medical_history_summary: user.patient_profile?.medical_history_summary ?? "",
      preferred_language:
        (user.patient_profile?.preferred_language as ProfileFormValues["preferred_language"]) ??
        "en",
      bio: user.doctor_profile?.bio ?? "",
    });
  }, [user, form]);

  const onSubmit = form.handleSubmit((values) => {
    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone || null,
      avatar_url: values.avatar_url || null,
      ...(values.password
        ? {
            current_password: values.current_password,
            password: values.password,
            password_confirmation: values.password_confirmation,
          }
        : {}),
      ...(user?.role === "patient"
        ? {
            date_of_birth: values.date_of_birth || null,
            gender: values.gender || null,
            emergency_contact_name: values.emergency_contact_name || null,
            emergency_contact_phone: values.emergency_contact_phone || null,
            medical_history_summary: values.medical_history_summary || null,
            preferred_language: values.preferred_language || "en",
          }
        : {}),
      ...(user?.role === "doctor" ? { bio: values.bio || null } : {}),
    };

    updateProfile.mutate(payload, {
      onSuccess: () => {
        form.setValue("current_password", "");
        form.setValue("password", "");
        form.setValue("password_confirmation", "");
      },
    });
  });

  const errors = form.formState.errors;
  const isPatient = user?.role === "patient";
  const isDoctor = user?.role === "doctor";

  if (isLoading && !user) {
    return (
      <div className="app-container portal-page flex max-w-4xl items-center justify-center py-24">
        <Loader2 className="text-primary size-6 animate-spin" />
      </div>
    );
  }

  return (
    <div className="app-container portal-page max-w-4xl">
      <PortalPageHeader
        eyebrow={t("portal.profile.eyebrow")}
        title={t("portal.profile.title")}
        subtitle={t("portal.profile.subtitle")}
      />

      <form onSubmit={onSubmit} className="space-y-6">
        <Card className="surface overflow-hidden border-border/60">
          <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <ProfileAvatar name={user?.name ?? ""} avatarUrl={user?.avatar_url} />
            <div className="min-w-0 flex-1">
              <p className="text-xl font-semibold">{user?.name}</p>
              <p className="text-muted-foreground mt-1 text-sm">{user?.email}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="bg-primary/10 text-primary rounded-full px-3 py-1 text-xs font-medium capitalize">
                  {user?.role}
                </span>
                {user?.last_login_at ? (
                  <span className="text-muted-foreground rounded-full bg-accent/40 px-3 py-1 text-xs">
                    {t("portal.profile.lastLogin")}: {formatDateTime(user.last_login_at)}
                  </span>
                ) : null}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="surface border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <User className="text-primary size-5" />
              {t("portal.profile.account")}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="name">{t("portal.profile.name")}</Label>
              <input id="name" className={inputClassName()} {...form.register("name")} />
              <FieldError message={errors.name?.message} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">{t("portal.profile.email")}</Label>
              <div className="relative">
                <Mail className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <input
                  id="email"
                  type="email"
                  className={cn(inputClassName(), "pl-10")}
                  {...form.register("email")}
                />
              </div>
              <FieldError message={errors.email?.message} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">{t("portal.profile.phone")}</Label>
              <div className="relative">
                <Phone className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                <input
                  id="phone"
                  className={cn(inputClassName(), "pl-10")}
                  {...form.register("phone")}
                />
              </div>
              <FieldError message={errors.phone?.message} />
            </div>

            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="avatar_url">{t("portal.profile.avatarUrl")}</Label>
              <input
                id="avatar_url"
                className={inputClassName()}
                placeholder="https://"
                {...form.register("avatar_url")}
              />
              <FieldError message={errors.avatar_url?.message} />
            </div>
          </CardContent>
        </Card>

        {isPatient ? (
          <>
            <Card className="surface border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <HeartPulse className="text-primary size-5" />
                  {t("portal.profile.personal")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="date_of_birth">{t("portal.profile.dateOfBirth")}</Label>
                  <div className="relative">
                    <Calendar className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
                    <input
                      id="date_of_birth"
                      type="date"
                      className={cn(inputClassName(), "pl-10")}
                      {...form.register("date_of_birth")}
                    />
                  </div>
                  <FieldError message={errors.date_of_birth?.message} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="gender">{t("portal.profile.gender")}</Label>
                  <select id="gender" className={inputClassName()} {...form.register("gender")}>
                    <option value="">{t("portal.profile.selectGender")}</option>
                    {genderOptions.map((option) => (
                      <option key={option} value={option}>
                        {t(`portal.profile.genders.${option}`)}
                      </option>
                    ))}
                  </select>
                  <FieldError message={errors.gender?.message} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="preferred_language">{t("portal.profile.language")}</Label>
                  <select
                    id="preferred_language"
                    className={inputClassName()}
                    {...form.register("preferred_language")}
                  >
                    {languageOptions.map((option) => (
                      <option key={option} value={option}>
                        {t(`portal.profile.languages.${option}`)}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2 sm:col-span-2">
                  <Label htmlFor="medical_history_summary">
                    {t("portal.profile.medicalSummary")}
                  </Label>
                  <textarea
                    id="medical_history_summary"
                    rows={4}
                    className={cn(inputClassName(), "min-h-28 resize-y py-3")}
                    placeholder={t("portal.profile.medicalSummaryHint")}
                    {...form.register("medical_history_summary")}
                  />
                  <FieldError message={errors.medical_history_summary?.message} />
                </div>
              </CardContent>
            </Card>

            <Card className="surface border-border/60">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Shield className="text-primary size-5" />
                  {t("portal.profile.emergency")}
                </CardTitle>
              </CardHeader>
              <CardContent className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_name">
                    {t("portal.profile.emergencyName")}
                  </Label>
                  <input
                    id="emergency_contact_name"
                    className={inputClassName()}
                    {...form.register("emergency_contact_name")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="emergency_contact_phone">
                    {t("portal.profile.emergencyPhone")}
                  </Label>
                  <input
                    id="emergency_contact_phone"
                    className={inputClassName()}
                    {...form.register("emergency_contact_phone")}
                  />
                </div>
              </CardContent>
            </Card>
          </>
        ) : null}

        {isDoctor ? (
          <Card className="surface border-border/60">
            <CardHeader>
              <CardTitle className="text-lg">{t("portal.profile.professional")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border/60 bg-accent/20 p-4">
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    {t("portal.profile.specialization")}
                  </p>
                  <p className="mt-1 font-medium">
                    {user?.doctor_profile?.specialization ?? "—"}
                  </p>
                </div>
                <div className="rounded-xl border border-border/60 bg-accent/20 p-4">
                  <p className="text-muted-foreground text-xs uppercase tracking-wide">
                    {t("portal.profile.license")}
                  </p>
                  <p className="mt-1 font-medium">
                    {user?.doctor_profile?.license_number ?? "—"}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">{t("portal.profile.bio")}</Label>
                <textarea
                  id="bio"
                  rows={5}
                  className={cn(inputClassName(), "min-h-32 resize-y py-3")}
                  {...form.register("bio")}
                />
                <FieldError message={errors.bio?.message} />
              </div>
            </CardContent>
          </Card>
        ) : null}

        <Card className="surface border-border/60">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Lock className="text-primary size-5" />
              {t("portal.profile.security")}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-5 sm:grid-cols-2">
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="current_password">{t("portal.profile.currentPassword")}</Label>
              <input
                id="current_password"
                type="password"
                autoComplete="current-password"
                className={inputClassName()}
                {...form.register("current_password")}
              />
              <FieldError message={errors.current_password?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t("portal.profile.newPassword")}</Label>
              <input
                id="password"
                type="password"
                autoComplete="new-password"
                className={inputClassName()}
                {...form.register("password")}
              />
              <FieldError message={errors.password?.message} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password_confirmation">
                {t("portal.profile.confirmPassword")}
              </Label>
              <input
                id="password_confirmation"
                type="password"
                autoComplete="new-password"
                className={inputClassName()}
                {...form.register("password_confirmation")}
              />
              <FieldError message={errors.password_confirmation?.message} />
            </div>
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button
            type="submit"
            className="rounded-full px-8"
            disabled={updateProfile.isPending}
          >
            {updateProfile.isPending ? (
              <>
                <Loader2 className="mr-2 size-4 animate-spin" />
                {t("portal.profile.saving")}
              </>
            ) : (
              t("portal.profile.save")
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
