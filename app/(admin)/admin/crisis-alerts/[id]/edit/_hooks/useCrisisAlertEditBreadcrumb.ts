"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function useCrisisAlertEditBreadcrumb(alertId: number) {
  const { setItems } = useBreadcrumb();
  const { t } = useTranslation();

  useEffect(() => {
    setItems([
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      {
        label: t("admin.crisisAlerts.listTitle"),
        href: "/admin/crisis-alerts/list",
      },
      {
        label: `#${alertId}`,
        href: `/admin/crisis-alerts/${alertId}`,
      },
      { label: t("admin.crisisAlerts.edit") },
    ]);
  }, [setItems, t, alertId]);
}
