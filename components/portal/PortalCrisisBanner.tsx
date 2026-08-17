"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

type PortalCrisisBannerProps = {
  variant?: "banner" | "page";
};

export function PortalCrisisBanner({ variant = "banner" }: PortalCrisisBannerProps) {
  const { t } = useTranslation();

  return (
    <section className={variant === "page" ? "app-container py-12" : "app-container"}>
      <div className="surface border-destructive/20 bg-destructive/[0.04] px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:px-8">
        <div>
          <h3 className="font-semibold">{t("portal.crisis.heading")}</h3>
          <p className="text-muted-foreground mt-1 max-w-lg text-sm">{t("portal.crisis.description")}</p>
        </div>
        <div className="mt-4 flex shrink-0 flex-wrap gap-2 sm:mt-0">
          <Button variant="destructive" size="sm" asChild>
            <a href="tel:988">{t("portal.crisis.call988")}</a>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/dashboard/crisis">{t("portal.crisis.resources")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
