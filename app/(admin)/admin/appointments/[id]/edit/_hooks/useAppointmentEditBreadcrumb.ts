"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function useAppointmentEditBreadcrumb(appointmentId: number) {
  const { setItems } = useBreadcrumb();
  const { t } = useTranslation();

  useEffect(() => {
    setItems([
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      {
        label: t("admin.appointments.listTitle"),
        href: "/admin/appointments/list",
      },
      {
        label: `#${appointmentId}`,
        href: `/admin/appointments/${appointmentId}`,
      },
      { label: t("admin.appointments.edit") },
    ]);
  }, [setItems, t, appointmentId]);
}
