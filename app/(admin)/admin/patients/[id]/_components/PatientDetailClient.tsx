"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { AppointmentStatusBadge } from "@/components/admin/AppointmentStatusBadge";
import { CrisisStatusBadge } from "@/components/admin/CrisisStatusBadge";
import { SeverityBadge } from "@/components/admin/SeverityBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatAppointmentDate, formatDateTime } from "@/lib/date";
import { usePatientDetail } from "../_hooks/usePatientDetail";
import { usePatientDetailBreadcrumb } from "../_hooks/usePatientDetailBreadcrumb";

type PatientDetailClientProps = {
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

export function PatientDetailClient({ id }: PatientDetailClientProps) {
  const { t } = useTranslation();
  const { data: patient, isLoading, isError } = usePatientDetail(id);

  usePatientDetailBreadcrumb(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-muted h-8 w-48 animate-pulse rounded" />
        <div className="bg-muted h-64 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (isError || !patient) {
    return (
      <div className="space-y-4">
        <p className="text-destructive text-sm">{t("admin.patients.notFound")}</p>
        <Button variant="outline" asChild>
          <Link href="/admin/patients/list">
            <ArrowLeft className="mr-2 size-4" />
            {t("admin.patients.backToList")}
          </Link>
        </Button>
      </div>
    );
  }

  const profile = patient.patient_profile;
  const appointments = patient.recent_appointments ?? [];
  const alerts = patient.recent_crisis_alerts ?? [];

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={patient.name}
        subtitle={t("admin.patients.detailSubtitle")}
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm">
              {t("admin.patients.appointments")}
            </p>
            <p className="mt-1 text-2xl font-semibold">
              {patient.appointments_count ?? 0}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm">
              {t("admin.patients.aiSessions")}
            </p>
            <p className="mt-1 text-2xl font-semibold">
              {patient.ai_chat_sessions_count ?? 0}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-muted-foreground text-sm">
              {t("admin.patients.crisisAlerts")}
            </p>
            <p className="mt-1 text-2xl font-semibold">
              {patient.crisis_alerts_count ?? 0}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.patients.account")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row label={t("admin.patients.email")} value={patient.email} />
            <Row label={t("admin.patients.phone")} value={patient.phone ?? "—"} />
            <Row
              label={t("admin.patients.status")}
              value={
                patient.is_active === false
                  ? t("admin.patients.inactive")
                  : t("admin.patients.active")
              }
            />
            <Row
              label={t("admin.patients.lastLogin")}
              value={formatDateTime(patient.last_login_at)}
            />
            <Row
              label={t("admin.patients.joined")}
              value={formatDateTime(patient.created_at)}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.patients.personal")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <Row
              label={t("admin.patients.dateOfBirth")}
              value={profile?.date_of_birth ?? "—"}
            />
            <Row
              label={t("admin.patients.gender")}
              value={
                profile?.gender
                  ? t(`portal.profile.genders.${profile.gender}`, {
                      defaultValue: profile.gender,
                    })
                  : "—"
              }
            />
            <Row
              label={t("admin.patients.language")}
              value={
                profile?.preferred_language
                  ? t(`portal.profile.languages.${profile.preferred_language}`, {
                      defaultValue: profile.preferred_language,
                    })
                  : "—"
              }
            />
            <Row
              label={t("admin.patients.emergencyName")}
              value={profile?.emergency_contact_name ?? "—"}
            />
            <Row
              label={t("admin.patients.emergencyPhone")}
              value={profile?.emergency_contact_phone ?? "—"}
            />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t("admin.patients.medicalSummary")}</CardTitle>
        </CardHeader>
        <CardContent className="text-sm whitespace-pre-wrap">
          {profile?.medical_history_summary || t("admin.patients.noMedicalSummary")}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("admin.patients.recentAppointments")}</CardTitle>
        </CardHeader>
        <CardContent>
          {appointments.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              {t("admin.patients.noAppointments")}
            </p>
          ) : (
            <ul className="divide-y text-sm">
              {appointments.map((appointment) => (
                <li
                  key={appointment.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <Link
                    href={`/admin/appointments/${appointment.id}`}
                    className="font-medium hover:underline"
                  >
                    {appointment.doctor?.name ?? t("admin.appointments.doctor")}
                  </Link>
                  <span className="text-muted-foreground">
                    {formatAppointmentDate(appointment.scheduled_at)}
                  </span>
                  <AppointmentStatusBadge status={appointment.status} />
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>{t("admin.patients.recentCrisisAlerts")}</CardTitle>
        </CardHeader>
        <CardContent>
          {alerts.length === 0 ? (
            <p className="text-muted-foreground text-sm">
              {t("admin.patients.noCrisisAlerts")}
            </p>
          ) : (
            <ul className="divide-y text-sm">
              {alerts.map((alert) => (
                <li
                  key={alert.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <Link
                    href={`/admin/crisis-alerts/${alert.id}`}
                    className="font-medium hover:underline"
                  >
                    #{alert.id}
                  </Link>
                  <SeverityBadge severity={alert.severity} />
                  <CrisisStatusBadge status={alert.status} />
                  <span className="text-muted-foreground">
                    {formatDateTime(alert.created_at)}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Button variant="outline" asChild>
        <Link href="/admin/patients/list">
          <ArrowLeft className="mr-2 size-4" />
          {t("admin.patients.backToList")}
        </Link>
      </Button>
    </div>
  );
}
