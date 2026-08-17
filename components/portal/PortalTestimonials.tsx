"use client";

import { useTranslation } from "react-i18next";

const testimonialKeys = ["david", "sarah", "jordan"] as const;

export function PortalTestimonials() {
  const { t } = useTranslation();

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
      <h2 className="mb-10 text-center text-2xl font-semibold tracking-tight sm:text-3xl">
        {t("portal.testimonials.heading")}
      </h2>

      <div className="grid gap-5 md:grid-cols-3">
        {testimonialKeys.map((key) => (
          <figure key={key} className="serenity-card flex flex-col p-6 sm:p-8">
            <blockquote className="text-muted-foreground flex-1 text-sm leading-relaxed">
              &ldquo;{t(`portal.testimonials.${key}.quote`)}&rdquo;
            </blockquote>
            <figcaption className="mt-6 border-t border-border/50 pt-4">
              <p className="font-medium">{t(`portal.testimonials.${key}.name`)}</p>
              <p className="text-muted-foreground text-xs">
                {t(`portal.testimonials.${key}.tenure`)}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
