"use client";

import Link from "next/link";
import { ArrowLeft, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { CrisisStatusBadge } from "@/components/admin/CrisisStatusBadge";
import { SeverityBadge } from "@/components/admin/SeverityBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useCrisisAlertDetail } from "../_hooks/useCrisisAlertDetail";
import { useCrisisAlertDetailBreadcrumb } from "../_hooks/useCrisisAlertDetailBreadcrumb";

type CrisisAlertDetailClientProps = {
  id: number;
};

export function CrisisAlertDetailClient({ id }: CrisisAlertDetailClientProps) {
  const { t } = useTranslation();
  const { data: alert, isLoading, isError } = useCrisisAlertDetail(id);

  useCrisisAlertDetailBreadcrumb(id);

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-muted h-8 w-48 animate-pulse rounded" />
        <div className="bg-muted h-64 animate-pulse rounded-xl" />
      </div>
    );
  }

  if (isError || !alert) {
    return (
      <div className="space-y-4">
        <p className="text-destructive text-sm">
          {t("admin.crisisAlerts.notFound")}
        </p>
        <Button variant="outline" asChild>
          <Link href="/admin/crisis-alerts/list">
            <ArrowLeft className="mr-2 size-4" />
            {t("admin.crisisAlerts.backToList")}
          </Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${t("admin.crisisAlerts.detailTitle")} #${alert.id}`}
        subtitle={t("admin.crisisAlerts.detailSubtitle")}
        action={
          <Button asChild>
            <Link href={`/admin/crisis-alerts/${alert.id}/edit`}>
              <Pencil className="mr-2 size-4" />
              {t("admin.crisisAlerts.edit")}
            </Link>
          </Button>
        }
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.crisisAlerts.overview")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">
                {t("admin.crisisAlerts.patient")}
              </span>
              <span className="font-medium">
                {alert.patient?.id ? (
                  <Link
                    href={`/admin/patients/${alert.patient.id}`}
                    className="hover:underline"
                  >
                    {alert.patient.name}
                  </Link>
                ) : (
                  (alert.patient?.name ?? "—")
                )}
              </span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">
                {t("admin.crisisAlerts.severity")}
              </span>
              <SeverityBadge severity={alert.severity} />
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">
                {t("admin.crisisAlerts.status")}
              </span>
              <CrisisStatusBadge status={alert.status} />
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-muted-foreground">
                {t("admin.crisisAlerts.created")}
              </span>
              <span>
                {alert.created_at
                  ? new Date(alert.created_at).toLocaleString()
                  : "—"}
              </span>
            </div>
            {alert.reviewed_at ? (
              <div className="flex justify-between gap-4">
                <span className="text-muted-foreground">
                  {t("admin.crisisAlerts.reviewedAt")}
                </span>
                <span>{new Date(alert.reviewed_at).toLocaleString()}</span>
              </div>
            ) : null}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.crisisAlerts.notes")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 text-sm">
            {alert.detected_keywords?.length ? (
              <div>
                <p className="text-muted-foreground mb-2">
                  {t("admin.crisisAlerts.keywords")}
                </p>
                <div className="flex flex-wrap gap-2">
                  {alert.detected_keywords.map((keyword) => (
                    <span
                      key={keyword}
                      className="bg-muted rounded-full px-2.5 py-0.5 text-xs"
                    >
                      {keyword}
                    </span>
                  ))}
                </div>
              </div>
            ) : null}
            <p className="text-muted-foreground whitespace-pre-wrap">
              {alert.admin_notes || t("admin.crisisAlerts.noNotes")}
            </p>
          </CardContent>
        </Card>
      </div>

      <Button variant="outline" asChild>
        <Link href="/admin/crisis-alerts/list">
          <ArrowLeft className="mr-2 size-4" />
          {t("admin.crisisAlerts.backToList")}
        </Link>
      </Button>
    </div>
  );
}
