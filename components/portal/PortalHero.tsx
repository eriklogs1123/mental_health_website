"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type PortalHeroProps = {
  name?: string;
  compact?: boolean;
};

export function PortalHero({ name, compact }: PortalHeroProps) {
  const { t } = useTranslation();
  const displayName = name?.split(" ")[0];

  return (
    <section
      className={cn(
        "mx-auto max-w-6xl px-4 sm:px-6",
        compact ? "pt-8 pb-10 sm:pt-10" : "pt-12 pb-16 sm:pt-16 sm:pb-20",
      )}
    >
      <div className="serenity-card relative overflow-hidden px-6 py-10 text-center sm:px-12 sm:py-14">
        <div className="from-primary/8 pointer-events-none absolute inset-0 bg-gradient-to-br via-transparent to-transparent" />
        <p className="text-primary relative mb-5 text-xs font-medium tracking-[0.2em] uppercase sm:text-sm">
          {t("portal.hero.badge")}
        </p>

        <h1 className="relative text-3xl leading-[1.12] font-semibold tracking-tight sm:text-4xl md:text-5xl">
          {t("portal.hero.titleLine1")}
          <br />
          <span className="serenity-display text-primary font-normal italic">
            {t("portal.hero.titleAccent")}
          </span>
        </h1>

        <p className="text-muted-foreground relative mx-auto mt-5 max-w-2xl text-base leading-relaxed sm:text-lg">
          {displayName
            ? t("portal.hero.descriptionNamed", { name: displayName })
            : t("portal.hero.description")}
        </p>

        <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" className="h-11 rounded-full px-7" asChild>
            <Link href="/dashboard/therapists">
              {t("portal.hero.ctaPrimary")}
              <ArrowRight className="ml-2 size-4" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="h-11 rounded-full border-border/80 bg-background/60 px-7 backdrop-blur-sm"
            asChild
          >
            <Link href="/dashboard/resources">{t("portal.hero.ctaSecondary")}</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
