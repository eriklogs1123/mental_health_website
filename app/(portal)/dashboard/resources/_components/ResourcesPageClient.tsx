"use client";

import { useTranslation } from "react-i18next";
import { PortalBanner } from "@/components/portal/PortalBanner";
import { PortalResources } from "@/components/portal/PortalResources";
import { MEDIA } from "@/lib/media";

export function ResourcesPageClient() {
  const { t } = useTranslation();

  return (
    <div className="app-container portal-page">
      <PortalBanner
        image={MEDIA.brain}
        eyebrow={t("portal.resources.eyebrow")}
        title={t("portal.resources.heading")}
        subtitle={t("portal.resources.subheading")}
      />
      <PortalResources variant="page" />
    </div>
  );
}
