"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { PortalBanner } from "@/components/portal/PortalBanner";
import { PortalTherapists } from "@/components/portal/PortalTherapists";
import { Button } from "@/components/ui/button";
import { MEDIA } from "@/lib/media";
import { useDoctorsInfinite } from "@/hooks/useDoctorsInfinite";

export function TherapistsPageClient() {
  const { t } = useTranslation();
  const {
    doctors,
    isLoading,
    hasMore,
    isFetchingMore,
    fetchNextPage,
    meta,
  } = useDoctorsInfinite();

  return (
    <div className="app-container portal-page">
      <PortalBanner
        image={MEDIA.therapy}
        eyebrow={t("portal.therapists.eyebrow")}
        title={t("portal.therapists.heading")}
        subtitle={t("portal.therapists.subheading")}
        action={
          <Button size="lg" className="shadow-lg" asChild>
            <Link href="/dashboard/appointments/book">{t("portal.therapists.cta")}</Link>
          </Button>
        }
      />
      <PortalTherapists
        doctors={doctors}
        isLoading={isLoading}
        variant="page"
        hasMore={hasMore}
        isFetchingMore={isFetchingMore}
        onLoadMore={fetchNextPage}
        total={meta?.total}
      />
    </div>
  );
}
