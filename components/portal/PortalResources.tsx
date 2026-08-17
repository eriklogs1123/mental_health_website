"use client";

import Image from "next/image";
import Link from "next/link";
import { BookOpen, Heart, MessageCircle } from "lucide-react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";
import { MotionListItem, StaggerGroup } from "@/components/motion/Motion";
import { MEDIA } from "@/lib/media";
import { cn } from "@/lib/utils";

const resources = [
  { key: "guides", icon: BookOpen, image: MEDIA.brain },
  { key: "community", icon: MessageCircle, image: MEDIA.reflection },
  { key: "selfCare", icon: Heart, image: MEDIA.calm },
] as const;

type PortalResourcesProps = {
  variant?: "section" | "page";
};

export function PortalResources({ variant = "section" }: PortalResourcesProps) {
  const { t } = useTranslation();
  const isPage = variant === "page";

  return (
    <section className={cn(isPage ? "app-container pb-12" : "app-container py-8")}>
      {!isPage ? (
        <div className="mb-5 flex items-end justify-between">
          <h2 className="text-lg font-bold">{t("portal.resources.heading")}</h2>
          <Link href="/dashboard/resources" className="text-primary text-sm font-medium hover:underline">
            {t("portal.home.viewAll")}
          </Link>
        </div>
      ) : null}

      <StaggerGroup className="grid gap-4 sm:grid-cols-3">
        {resources.map(({ key, icon: Icon, image }) => (
          <MotionListItem key={key}>
            <button
              type="button"
              onClick={() => toast.info(t("portal.comingSoon"))}
              className="surface-interactive group flex w-full flex-col overflow-hidden text-left"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, 400px"
                  className="image-card-media object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <span className="bg-background/90 text-primary absolute bottom-3 left-3 flex size-9 items-center justify-center rounded-lg backdrop-blur-sm">
                  <Icon className="size-4.5" />
                </span>
              </div>
              <div className="p-5">
                <p className="font-semibold">{t(`portal.resources.${key}.title`)}</p>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                  {t(`portal.resources.${key}.description`)}
                </p>
              </div>
            </button>
          </MotionListItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
