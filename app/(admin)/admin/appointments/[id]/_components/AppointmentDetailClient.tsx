"use client";

import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AppointmentStatusBadge } from "@/components/admin/AppointmentStatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  formatAppointmentDate,
  formatAppointmentTimeRange,
} from "@/lib/date";
import { useAppointmentDetail } from "../_hooks/useAppointmentDetail";
import { useAppointmentDetailBreadcrumb } from "../_hooks/useAppointmentDetailBreadcrumb";

type AppointmentDetailClientProps = {
  id: number;
};

export function AppointmentDetailClient({ id }: AppointmentDetailClientProps) {
  const { t } = useTranslation();
  const { data: appointment, isLoading, isError } = useAppointmentDetail(id);

  useAppointmentDetailBreadcrumb(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-muted h-8 w-48 animate-pulse rounded" />
        <div className="bg-muted h-64 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (isError || !appointment) {
    return (
      <div className="space-y-4">
        <p className="text-destructive text-sm">
          {t("admin.appointments.notFound")}
        </p>
        <Button variant="outline" asChild>
          <Link href="/admin/appointments/list">
            <ArrowLeft className="mr-2 size-4" />
            {t("admin.appointments.backToList")}
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${t("admin.appointments.detailTitle")} #${appointment.id}`}
        subtitle={t("admin.appointments.detailSubtitle")}
        action={
          <Button asChild>
            <Link href={`/admin/appointments/${appointment.id}/edit`}>
              <Pencil className="mr-2 size-4" />
              {t("admin.appointments.edit")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.appointments.overview")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row
              label={t("admin.appointments.patient")}
              value={
                appointment.patient?.id ? (
                  <Link
                    href={`/admin/patients/${appointment.patient.id}`}
                    className="hover:underline"
                  >
                    {appointment.patient.name}
                  </Link>
                ) : (
                  (appointment.patient?.name ?? "—")
                )
              }
            />
            <Row
              label={t("admin.appointments.doctor")}
              value={appointment.doctor?.name ?? "—"}
            />
            <Row
              label={t("admin.appointments.date")}
              value={formatAppointmentDate(appointment.scheduled_at)}
            />
            <Row
              label={t("admin.appointments.timeSlot")}
              value={formatAppointmentTimeRange(
                appointment.scheduled_at,
                appointment.duration_minutes,
                appointment.scheduled_end_at,
              )}
            />
            <Row
              label={t("admin.appointments.duration")}
              value={
                appointment.duration_minutes
                  ? t("admin.appointments.durationMinutes", {
                      count: appointment.duration_minutes,
                    })
                  : "—"
              }
            />
            <Row
              label={t("admin.appointments.status")}
              value={<AppointmentStatusBadge status={appointment.status} />}
            />
            <Row
              label={t("admin.appointments.bookedVia")}
              value={appointment.booked_via ?? "—"}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.appointments.details")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div>
              <p className="text-muted-foreground mb-1">
                {t("admin.appointments.patientReason")}
              </p>
              <p className="whitespace-pre-wrap">
                {appointment.patient_reason || "—"}
              </p>
            </div>
            {appointment.cancellation_reason ? (
              <div>
                <p className="text-muted-foreground mb-1">
                  {t("admin.appointments.cancellationReason")}
                </p>
                <p className="whitespace-pre-wrap">
                  {appointment.cancellation_reason}
                </p>
              </div>
            ) : null}
            {appointment.video_consultation?.room_id ? (
              <Row
                label={t("admin.appointments.videoRoom")}
                value={appointment.video_consultation.room_id}
              />
            ) : null}
          </CardContent>
        </Card>
      </div>

      <Button variant="outline" asChild>
        <Link href="/admin/appointments/list">
          <ArrowLeft className="mr-2 size-4" />
          {t("admin.appointments.backToList")}
        </Link>
      </Button>
    </div>
  );
}

function Row({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex justify-between gap-4">
      <span className="text-muted-foreground">{label}</span>
      <span className="text-right font-medium">{value}</span>
    </div>
  );
}
