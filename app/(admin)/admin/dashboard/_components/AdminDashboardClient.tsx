"use client";

import { useTranslation } from "react-i18next";
import { AdminStats } from "@/components/admin/AdminStats";
import { CrisisAlertsPanel } from "@/components/admin/CrisisAlertsPanel";
import { useBreadcrumbEffect } from "@/hooks/useBreadcrumbEffect";
import { useAdminDashboard } from "../_hooks/useAdminDashboard";

export function AdminDashboardClient() {
  const { t } = useTranslation();
  const { alerts, stats, isLoading } = useAdminDashboard();

  useBreadcrumbEffect(
    [
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      { label: t("admin.dashboardTitle") },
    ],
    [t],
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">
          {t("admin.dashboardTitle")}
        </h1>
        <p className="text-muted-foreground mt-1">
          {t("admin.dashboardSubtitle")}
        </p>
      </div>

      <AdminStats {...stats} />

      <CrisisAlertsPanel alerts={alerts} isLoading={isLoading} />
    </div>
  );
}
