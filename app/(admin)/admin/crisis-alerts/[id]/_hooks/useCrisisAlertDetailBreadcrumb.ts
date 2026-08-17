"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function useCrisisAlertDetailBreadcrumb(alertId: number) {
  const { setItems } = useBreadcrumb();
  const { t } = useTranslation();

  useEffect(() => {
    setItems([
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      {
        label: t("admin.crisisAlerts.listTitle"),
        href: "/admin/crisis-alerts/list",
      },
      { label: `#${alertId}` },
    ]);
  }, [setItems, t, alertId]);
}
