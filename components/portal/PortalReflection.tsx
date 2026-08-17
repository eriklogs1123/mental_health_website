"use client";

import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";

export function PortalReflection() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div>
          <p className="text-primary text-xs font-medium tracking-widest uppercase">
            {t("portal.reflection.eyebrow")}
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
            {t("portal.reflection.heading")}
          </h2>
          <p className="text-muted-foreground mt-4 text-sm leading-relaxed sm:text-base">
            {t("portal.reflection.description")}
          </p>
          <Button className="mt-8 rounded-full" asChild>
            <Link href="/dashboard/ai-companion">{t("portal.reflection.cta")}</Link>
          </Button>
        </div>

        <div className="serenity-card relative overflow-hidden p-8 sm:p-10">
          <div className="from-primary/8 pointer-events-none absolute inset-0 bg-gradient-to-br to-transparent" />
          <blockquote className="serenity-display relative text-xl leading-relaxed text-foreground/90 sm:text-2xl">
            {t("portal.reflection.quote")}
          </blockquote>
        </div>
      </div>
    </section>
  );
}
