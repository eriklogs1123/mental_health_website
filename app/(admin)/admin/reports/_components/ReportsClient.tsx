"use client";

import Link from "next/link";
import {
  AlertTriangle,
  CalendarDays,
  Headphones,
  Stethoscope,
  UsersRound,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAdminReports } from "../_hooks/useAdminReports";
import { useReportsBreadcrumb } from "../_hooks/useReportsBreadcrumb";

function formatLabel(value: string): string {
  return value.replace(/_/g, " ");
}

function BreakdownList({
  title,
  items,
  emptyLabel,
}: {
  title: string;
  items?: Record<string, number>;
  emptyLabel: string;
}) {
  const entries = Object.entries(items ?? {});

  return (
    <div>
      <p className="mb-2 text-sm font-medium">{title}</p>
      {entries.length === 0 ? (
        <p className="text-muted-foreground text-sm">{emptyLabel}</p>
      ) : (
        <ul className="space-y-2 text-sm">
          {entries.map(([key, value]) => (
            <li key={key} className="flex items-center justify-between gap-3">
              <span className="text-muted-foreground capitalize">
                {formatLabel(key)}
              </span>
              <span className="font-medium">{value}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export function ReportsClient() {
  useReportsBreadcrumb();
  const { t } = useTranslation();
  const { data: report, isLoading, isError } = useAdminReports();

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-muted h-8 w-48 animate-pulse rounded" />
        <div className="bg-muted h-64 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (isError || !report) {
    return (
      <div className="space-y-6">
        <AdminPageHeader
          title={t("admin.reports.title")}
          subtitle={t("admin.reports.subtitle")}
        />
        <p className="text-muted-foreground text-sm">
          {t("admin.reports.emptyBreakdown")}
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.reports.title")}
        subtitle={t("admin.reports.subtitle")}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <UsersRound className="size-4" />
                {t("admin.reports.patients")}
              </CardTitle>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("admin.reports.patientsHint")}
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/patients/list">{t("admin.reports.view")}</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold">{report.patients.total}</p>
            <p className="text-muted-foreground text-sm">
              {t("admin.reports.activePatients")}: {report.patients.active ?? 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Stethoscope className="size-4" />
                {t("admin.reports.doctors")}
              </CardTitle>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("admin.reports.doctorsHint")}
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/doctors/list">{t("admin.reports.view")}</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold">{report.doctors.total}</p>
            <p className="text-muted-foreground text-sm">
              {t("admin.reports.verifiedDoctors")}: {report.doctors.verified ?? 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <CalendarDays className="size-4" />
                {t("admin.reports.appointments")}
              </CardTitle>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("admin.reports.appointmentsHint")}
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/appointments/list">
                {t("admin.reports.view")}
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold">{report.appointments.total}</p>
            <p className="text-muted-foreground text-sm">
              {t("admin.reports.upcoming")}: {report.appointments.upcoming ?? 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-start justify-between gap-3">
            <div>
              <CardTitle className="flex items-center gap-2">
                <AlertTriangle className="size-4" />
                {t("admin.reports.crisisAlerts")}
              </CardTitle>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("admin.reports.crisisHint")}
              </p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/admin/crisis-alerts/list">
                {t("admin.reports.view")}
              </Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold">{report.crisis_alerts.total}</p>
            <p className="text-muted-foreground text-sm">
              {t("admin.reports.openAlerts")}: {report.crisis_alerts.open ?? 0}
            </p>
          </CardContent>
        </Card>

        <Card className="md:col-span-2 xl:col-span-1">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Headphones className="size-4" />
              {t("admin.reports.aiChat")}
            </CardTitle>
            <p className="text-muted-foreground text-sm">
              {t("admin.reports.aiHint")}
            </p>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-3xl font-semibold">{report.ai_chat.sessions ?? 0}</p>
            <p className="text-muted-foreground text-sm">
              {t("admin.reports.flaggedSessions")}:{" "}
              {report.ai_chat.crisis_flagged ?? 0}
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.reports.appointments")}</CardTitle>
          </CardHeader>
          <CardContent>
            <BreakdownList
              title={t("admin.reports.byStatus")}
              items={report.appointments.by_status}
              emptyLabel={t("admin.reports.emptyBreakdown")}
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.reports.crisisAlerts")}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6 sm:grid-cols-2">
            <BreakdownList
              title={t("admin.reports.byStatus")}
              items={report.crisis_alerts.by_status}
              emptyLabel={t("admin.reports.emptyBreakdown")}
            />
            <BreakdownList
              title={t("admin.reports.bySeverity")}
              items={report.crisis_alerts.by_severity}
              emptyLabel={t("admin.reports.emptyBreakdown")}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
