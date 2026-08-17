"use client";

import Link from "next/link";
import { ArrowRight, LineChart, Lock, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

const pillars: {
  key: "privacy" | "matching" | "growth";
  icon: typeof Lock;
  number: string;
  link?: string;
}[] = [
  { key: "privacy", icon: Lock, number: "01" },
  { key: "matching", icon: Sparkles, number: "02", link: "/dashboard/therapists" },
  { key: "growth", icon: LineChart, number: "03" },
];

export function PortalPillars() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          {t("portal.pillars.heading")}
        </h2>
        <p className="text-muted-foreground mx-auto mt-3 max-w-xl text-sm sm:text-base">
          {t("portal.pillars.subheading")}
        </p>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {pillars.map(({ key, icon: Icon, number, link }) => {
          const content = (
            <article className="serenity-card group flex h-full flex-col p-6 sm:p-7">
              <span className="text-muted-foreground/60 mb-4 text-sm font-medium tabular-nums">
                {number}
              </span>
              <div className="bg-primary/10 text-primary mb-4 flex size-11 items-center justify-center rounded-xl">
                <Icon className="size-5" />
              </div>
              <h3 className="text-lg font-semibold">
                {t(`portal.pillars.${key}.title`)}
              </h3>
              <p className="text-muted-foreground mt-2 flex-1 text-sm leading-relaxed">
                {t(`portal.pillars.${key}.description`)}
              </p>
              {link ? (
                <span className="text-primary mt-5 inline-flex items-center gap-1 text-sm font-medium transition-all group-hover:gap-2">
                  {t("portal.pillars.matchLink")}
                  <ArrowRight className="size-4" />
                </span>
              ) : null}
            </article>
          );

          if (link) {
            return (
              <Link key={key} href={link} className="block">
                {content}
              </Link>
            );
          }

          return <div key={key}>{content}</div>;
        })}
      </div>
    </section>
  );
}
