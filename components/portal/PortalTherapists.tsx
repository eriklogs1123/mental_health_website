"use client";

import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { PublicDoctor } from "@/interface/public-doctor";
import { doctorInitials, formatConsultationFee } from "@/lib/booking";
import { Button } from "@/components/ui/button";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import { MotionListItem } from "@/components/motion/Motion";
import { cn } from "@/lib/utils";

type PortalTherapistsProps = {
  doctors: PublicDoctor[];
  isLoading?: boolean;
  variant?: "section" | "page";
  hasMore?: boolean;
  isFetchingMore?: boolean;
  onLoadMore?: () => void;
  total?: number;
};

export function PortalTherapists({
  doctors,
  isLoading,
  variant = "section",
  hasMore = false,
  isFetchingMore = false,
  onLoadMore,
  total,
}: PortalTherapistsProps) {
  const { t } = useTranslation();
  const isPage = variant === "page";

  return (
    <section className={cn(isPage ? "app-container pb-12" : "app-container py-8")}>
      {!isPage ? (
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="section-label">{t("portal.therapists.eyebrow")}</p>
            <h2 className="mt-1 text-lg font-bold">{t("portal.therapists.heading")}</h2>
          </div>
          <Button variant="ghost" size="sm" asChild>
            <Link href="/dashboard/therapists">
              {t("portal.home.viewAll")}
              <ChevronRight className="ml-1 size-4" />
            </Link>
          </Button>
        </div>
      ) : null}

      {isLoading ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-muted h-36 animate-pulse rounded-xl" />
          ))}
        </div>
      ) : doctors.length === 0 ? (
        <div className="surface px-6 py-12 text-center">
          <p className="text-muted-foreground text-sm">{t("portal.noDoctors")}</p>
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {doctors.map((doctor) => (
              <MotionListItem key={doctor.id}>
                <TherapistCard doctor={doctor} />
              </MotionListItem>
            ))}
          </div>
          {onLoadMore ? (
            <InfiniteScrollFooter
              hasMore={hasMore}
              isLoadingMore={isFetchingMore}
              isInitialLoading={isLoading}
              onLoadMore={onLoadMore}
              total={total}
            />
          ) : null}
        </>
      )}

      {isPage && doctors.length > 0 ? (
        <div className="mt-8 flex justify-center">
          <Button size="lg" asChild>
            <Link href="/dashboard/appointments/book">{t("portal.therapists.cta")}</Link>
          </Button>
        </div>
      ) : null}
    </section>
  );
}

function TherapistCard({ doctor }: { doctor: PublicDoctor }) {
  const { t } = useTranslation();
  const profile = doctor.doctor_profile;
  const fee = formatConsultationFee(profile?.consultation_fee);

  return (
    <Link
      href={`/dashboard/appointments/book?doctor=${doctor.id}`}
      className="surface-interactive group flex h-full flex-col p-5"
    >
        <div className="flex items-start gap-4">
          <span className="bg-primary text-primary-foreground flex size-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold">
            {doctorInitials(doctor.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate font-semibold">{doctor.name}</p>
            <p className="text-primary mt-0.5 truncate text-sm font-medium">
              {profile?.specialization ?? "—"}
            </p>
            {profile?.years_of_experience != null ? (
              <p className="text-muted-foreground mt-2 inline-flex items-center gap-1 text-xs">
                <Clock className="size-3.5" />
                {t("portal.booking.yearsExp", { count: profile.years_of_experience })}
              </p>
            ) : null}
          </div>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-border/60 pt-4">
          <span className="text-muted-foreground text-xs">
            {fee} {t("portal.booking.perVisit")}
          </span>
          <span className="text-primary inline-flex items-center gap-1 text-sm font-medium">
            {t("portal.therapists.book")}
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </div>
      </Link>
  );
}
