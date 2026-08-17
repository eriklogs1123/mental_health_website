"use client";

import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { useTranslation } from "react-i18next";

export function PortalFooter() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-[1] mt-auto border-t border-border/60 bg-card/50">
      <div className="app-container py-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <div className="mb-3 flex items-center gap-2.5">
              <BrandMark size="sm" />
              <span className="font-bold">{t("portal.brand")}</span>
            </div>
            <p className="text-muted-foreground max-w-sm text-sm leading-relaxed">
              {t("portal.footer.tagline")}
            </p>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t("portal.footer.support")}</h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>
                <Link href="/dashboard/crisis" className="hover:text-foreground transition-colors">
                  {t("portal.footer.emergency")}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/resources" className="hover:text-foreground transition-colors">
                  {t("portal.footer.crisisResources")}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/appointments" className="hover:text-foreground transition-colors">
                  {t("portal.nav.sessions")}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-3 text-sm font-semibold">{t("portal.footer.explore")}</h3>
            <ul className="text-muted-foreground space-y-2 text-sm">
              <li>
                <Link href="/dashboard/therapists" className="hover:text-foreground transition-colors">
                  {t("portal.nav.therapists")}
                </Link>
              </li>
              <li>
                <Link href="/dashboard/ai-companion" className="hover:text-foreground transition-colors">
                  {t("portal.nav.aiCompanion")}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p className="text-muted-foreground mt-8 border-t border-border/60 pt-6 text-xs">
          © {year} {t("portal.brand")}. {t("portal.footer.notAlone")}
        </p>
      </div>
    </footer>
  );
}
