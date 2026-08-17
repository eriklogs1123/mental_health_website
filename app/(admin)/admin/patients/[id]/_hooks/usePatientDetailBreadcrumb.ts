"use client";

import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";

export function usePatientDetailBreadcrumb(id: number) {
  const { setItems } = useBreadcrumb();
  const { t } = useTranslation();

  useEffect(() => {
    setItems([
      { label: t("menu.dashboard"), href: "/admin/dashboard" },
      { label: t("admin.patients.listTitle"), href: "/admin/patients/list" },
      { label: `${t("admin.patients.detailTitle")} #${id}` },
    ]);
  }, [setItems, t, id]);
}
