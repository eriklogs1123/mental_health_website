"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function useDoctorEditBreadcrumb(id: number) {
  const { setItems } = useBreadcrumb();
  const { t } = useTranslation();

  useEffect(() => {
    setItems([
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      { label: t("admin.doctors.listTitle"), href: "/admin/doctors/list" },
      { label: `${t("admin.doctors.edit")} #${id}` },
    ]);
  }, [setItems, t, id]);
}
