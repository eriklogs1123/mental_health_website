"use client";

import Image from "next/image";
import type { ReactNode } from "react";
import { FadeUp } from "@/components/motion/Motion";

type PortalBannerProps = {
  image: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: ReactNode;
};

export function PortalBanner({
  image,
  eyebrow,
  title,
  subtitle,
  action,
}: PortalBannerProps) {
  return (
    <FadeUp>
      <section className="hero-banner group relative mb-8 overflow-hidden rounded-3xl">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 1200px"
          className="hero-banner-img object-cover"
        />
        <div className="hero-banner-overlay" />
        <div className="relative z-[2] flex min-h-[200px] flex-col justify-end gap-4 p-6 sm:min-h-[240px] sm:p-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            {eyebrow ? (
              <p className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
                {eyebrow}
              </p>
            ) : null}
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {title}
            </h1>
            {subtitle ? (
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/80">
                {subtitle}
              </p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </div>
      </section>
    </FadeUp>
  );
}
