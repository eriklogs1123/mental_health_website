"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarClock, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DoctorVerifiedBadge } from "@/components/admin/DoctorVerifiedBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useVerifyDoctorMutation } from "@/hooks/useDoctorMutations";
import { weekdayLabel } from "@/lib/weekdays";
import { useDoctorDetail } from "../_hooks/useDoctorDetail";
import { useDoctorDetailBreadcrumb } from "../_hooks/useDoctorDetailBreadcrumb";

type DoctorDetailClientProps = {
  id: number;
};

function Row({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:justify-between">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium sm:text-right">{value}</span>
    </div>
  );
}

export function DoctorDetailClient({ id }: DoctorDetailClientProps) {
  const { t } = useTranslation();
  const { data: doctor, isLoading, isError } = useDoctorDetail(id);
  const { mutate: verifyDoctor, isPending: verifying } = useVerifyDoctorMutation();

  useDoctorDetailBreadcrumb(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-muted h-8 w-48 animate-pulse rounded" />
        <div className="bg-muted h-64 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (isError || !doctor) {
    return (
      <div className="space-y-4">
        <p className="text-destructive text-sm">{t("admin.doctors.notFound")}</p>
        <Button variant="outline" asChild>
          <Link href="/admin/doctors/list">
            <ArrowLeft className="mr-2 size-4" />
            {t("admin.doctors.backToList")}
          </Link>
        </Button>
      </div>
    );
  }

  const profile = doctor.doctor_profile;
  const slots = profile?.availability_slots ?? [];
  const isVerified = profile?.is_verified ?? false;

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${doctor.name}`}
        subtitle={t("admin.doctors.detailSubtitle")}
        action={
          <div className="flex flex-wrap gap-2">
            <Button variant="outline" asChild>
              <Link href={`/admin/doctors/${id}/availability`}>
                <CalendarClock className="mr-2 size-4" />
                {t("admin.doctors.manageAvailability")}
              </Link>
            </Button>
            <Button asChild>
              <Link href={`/admin/doctors/${id}/edit`}>
                <Pencil className="mr-2 size-4" />
                {t("admin.doctors.edit")}
              </Link>
            </Button>
          </div>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.doctors.account")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row label={t("admin.doctors.email")} value={doctor.email} />
            <Row label={t("admin.doctors.phone")} value={doctor.phone ?? "—"} />
            <Row
              label={t("admin.doctors.status")}
              value={
                doctor.is_active
                  ? t("admin.doctors.active")
                  : t("admin.doctors.inactive")
              }
            />
            <Row
              label={t("admin.doctors.verification")}
              value={<DoctorVerifiedBadge verified={isVerified} />}
            />
            <div className="pt-2">
              <Button
                type="button"
                variant={isVerified ? "outline" : "default"}
                disabled={verifying}
                onClick={() =>
                  verifyDoctor({ id, isVerified: !isVerified })
                }
              >
                {isVerified
                  ? t("admin.doctors.revokeVerification")
                  : t("admin.doctors.verifyForBooking")}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.doctors.profile")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row
              label={t("admin.doctors.license")}
              value={profile?.license_number ?? "—"}
            />
            <Row
              label={t("admin.doctors.specialization")}
              value={profile?.specialization ?? "—"}
            />
            <Row
              label={t("admin.doctors.experience")}
              value={
                profile?.years_of_experience != null
                  ? `${profile.years_of_experience} ${t("admin.doctors.years")}`
                  : "—"
              }
            />
            <Row
              label={t("admin.doctors.fee")}
              value={
                profile?.consultation_fee != null
                  ? `$${Number(profile.consultation_fee).toFixed(2)}`
                  : "—"
              }
            />
            <Row label={t("admin.doctors.bio")} value={profile?.bio ?? "—"} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>{t("admin.doctors.weeklySchedule")}</CardTitle>
          <Button variant="outline" size="sm" asChild>
            <Link href={`/admin/doctors/${id}/availability`}>
              {t("admin.doctors.editSchedule")}
            </Link>
          </Button>
        </CardHeader>
        <CardContent>
          {slots.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              {t("admin.doctors.noSlots")}
            </p>
          ) : (
            <ul className="divide-y text-sm">
              {slots.map((slot) => (
                <li
                  key={slot.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <span className="font-medium">
                    {slot.day_name ?? weekdayLabel(slot.day_of_week)}
                  </span>
                  <span>
                    {slot.start_time} – {slot.end_time}
                  </span>
                  <span className="text-muted-foreground">
                    {slot.is_active
                      ? t("admin.doctors.slotActive")
                      : t("admin.doctors.slotInactive")}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
