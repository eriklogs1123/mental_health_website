"use client";

import { useTranslation } from "react-i18next";
import { PortalCrisisBanner } from "@/components/portal/PortalCrisisBanner";
import { PortalPageHeader } from "@/components/portal/PortalPageHeader";

export function CrisisPageClient() {
  const { t } = useTranslation();

  return (
    <div className="app-container portal-page">
      <PortalPageHeader
        title={t("portal.crisis.pageTitle")}
        subtitle={t("portal.crisis.pageSubtitle")}
      />
      <PortalCrisisBanner variant="page" />
    </div>
  );
}
