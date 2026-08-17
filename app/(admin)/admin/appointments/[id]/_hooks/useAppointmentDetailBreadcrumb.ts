"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function useAppointmentDetailBreadcrumb(appointmentId: number) {
  const { setItems } = useBreadcrumb();
  const { t } = useTranslation();

  useEffect(() => {
    setItems([
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      {
        label: t("admin.appointments.listTitle"),
        href: "/admin/appointments/list",
      },
      { label: `#${appointmentId}` },
    ]);
  }, [setItems, t, appointmentId]);
}
