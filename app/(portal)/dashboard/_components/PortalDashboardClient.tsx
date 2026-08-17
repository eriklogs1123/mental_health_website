"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CalendarPlus,
  ChevronRight,
  Clock,
  Sparkles,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { FadeUp, StaggerGroup, StaggerItem } from "@/components/motion/Motion";
import { AiAssistantAvatar } from "@/components/portal/ai/AiAssistantAvatar";
import { PortalCrisisBanner } from "@/components/portal/PortalCrisisBanner";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/auth-store";
import { useMounted } from "@/hooks/useMounted";
import type { PublicDoctor } from "@/interface/public-doctor";
import { MEDIA } from "@/lib/media";
import { doctorInitials, formatConsultationFee } from "@/lib/booking";
import { cn } from "@/lib/utils";
import { usePortalDashboard } from "../_hooks/usePortalDashboard";

export function PortalDashboardClient() {
  const { t } = useTranslation();
  const { user, doctors, isLoading } = usePortalDashboard();
  const role = useAuthStore((s) => s.user?.role);
  const isPatient = role === "patient";
  const firstName = user?.name?.split(" ")[0];
  const mounted = useMounted();

  const today = mounted
    ? new Date().toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
      })
    : "";

  return (
    <div className="app-container space-y-6">
      <FadeUp>
        <section className="hero-banner group relative overflow-hidden rounded-3xl">
          <Image
            src={MEDIA.therapy}
            alt=""
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="hero-banner-img object-cover"
          />
          <div className="hero-banner-overlay" />
          <div className="relative z-[2] flex min-h-[280px] flex-col justify-end p-6 sm:min-h-[340px] sm:p-10">
            <p className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
              {today || t("portal.nav.dashboard")}
            </p>
            <h1 className="mt-3 max-w-xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {firstName
                ? t("common.welcome", { name: firstName }).replace(/\.$/, "")
                : t("portal.hero.titleLine1")}
            </h1>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-white/80 sm:text-base">
              {t("portal.hero.description")}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button size="lg" className="shadow-lg" asChild>
                <Link href="/dashboard/appointments/book">
                  {t("portal.hero.ctaPrimary")}
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </Button>
              {isPatient ? (
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20 hover:text-white"
                  asChild
                >
                  <Link href="/dashboard/ai-companion">
                    <Sparkles className="mr-1 size-4" />
                    {t("portal.aiCompanion.popupLabel")}
                  </Link>
                </Button>
              ) : null}
            </div>
          </div>
        </section>
      </FadeUp>

      <StaggerGroup
        className={cn(
          "grid gap-4 sm:grid-cols-2",
          isPatient ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        <StaggerItem>
          <QuickTile
            href="/dashboard/therapists"
            icon={Users}
            title={t("portal.home.actions.therapists.title")}
            description={t("portal.home.actions.therapists.description")}
          />
        </StaggerItem>
        <StaggerItem>
          <QuickTile
            href="/dashboard/appointments"
            icon={CalendarDays}
            title={t("portal.home.actions.sessions.title")}
            description={t("portal.home.actions.sessions.description")}
          />
        </StaggerItem>
        {isPatient ? (
          <StaggerItem>
            <QuickTile
              href="/dashboard/appointments/book"
              icon={CalendarPlus}
              title={t("portal.home.actions.book.title")}
              description={t("portal.home.actions.book.description")}
              highlight
            />
          </StaggerItem>
        ) : null}
        <StaggerItem>
          <QuickTile
            href="/dashboard/resources"
            icon={BookOpen}
            title={t("portal.home.actions.resources.title")}
            description={t("portal.home.actions.resources.description")}
          />
        </StaggerItem>
      </StaggerGroup>

      {isPatient ? (
        <FadeUp>
          <Link
            href="/dashboard/ai-companion"
            className="ai-feature-banner group relative flex items-center gap-5 overflow-hidden rounded-2xl p-6 sm:p-8"
          >
            <Image
              src={MEDIA.reflection}
              alt=""
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              className="object-cover opacity-30 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="ai-feature-overlay" />
            <AiAssistantAvatar size="xl" pulse className="relative z-[2] hidden sm:flex" />
            <div className="relative z-[2] flex-1">
              <p className="text-xs font-semibold tracking-wider text-violet-200/80 uppercase">
                {t("portal.aiCompanion.popupTitle")}
              </p>
              <h2 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                {t("portal.aiCompanion.welcomeTitle")}
              </h2>
              <p className="mt-1.5 max-w-md text-sm text-violet-100/70">
                {t("portal.aiCompanion.popupWelcome")}
              </p>
            </div>
            <ArrowRight className="relative z-[2] size-5 text-white transition-transform group-hover:translate-x-1" />
          </Link>
        </FadeUp>
      ) : null}

      <FadeUp>
        <section>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="section-label">{t("portal.therapists.eyebrow")}</p>
              <h2 className="mt-1 text-lg font-bold">{t("portal.therapists.heading")}</h2>
            </div>
            <Link
              href="/dashboard/therapists"
              className="text-primary inline-flex items-center gap-1 text-sm font-medium hover:underline"
            >
              {t("portal.home.viewAll")}
              <ChevronRight className="size-4" />
            </Link>
          </div>

          {isLoading ? (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="bg-muted h-28 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : doctors.length === 0 ? (
            <div className="surface px-6 py-10 text-center">
              <p className="text-muted-foreground text-sm">{t("portal.noDoctors")}</p>
            </div>
          ) : (
            <StaggerGroup className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {doctors.slice(0, 3).map((doctor) => (
                <StaggerItem key={doctor.id}>
                  <DoctorMiniCard doctor={doctor} />
                </StaggerItem>
              ))}
            </StaggerGroup>
          )}
        </section>
      </FadeUp>

      <FadeUp>
        <PortalCrisisBanner />
      </FadeUp>
    </div>
  );
}

function QuickTile({
  href,
  icon: Icon,
  title,
  description,
  highlight,
}: {
  href: string;
  icon: typeof Users;
  title: string;
  description: string;
  highlight?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "surface-interactive group flex h-full flex-col p-5",
        highlight && "border-primary/30 bg-primary/[0.03]",
      )}
    >
      <span
        className={cn(
          "mb-4 flex size-10 items-center justify-center rounded-lg transition-transform duration-200 group-hover:scale-110",
          highlight ? "bg-primary text-primary-foreground" : "bg-muted text-foreground",
        )}
      >
        <Icon className="size-5" />
      </span>
      <p className="font-semibold">{title}</p>
      <p className="text-muted-foreground mt-1 flex-1 text-sm leading-snug">{description}</p>
      <ArrowRight className="text-primary mt-4 size-4 opacity-0 transition-all group-hover:translate-x-0.5 group-hover:opacity-100" />
    </Link>
  );
}

function DoctorMiniCard({ doctor }: { doctor: PublicDoctor }) {
  const { t } = useTranslation();
  const profile = doctor.doctor_profile;

  return (
    <Link
      href={`/dashboard/appointments/book?doctor=${doctor.id}`}
      className="surface-interactive group flex items-center gap-4 p-4"
    >
      <span className="bg-primary text-primary-foreground flex size-12 shrink-0 items-center justify-center rounded-lg text-sm font-bold">
        {doctorInitials(doctor.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate font-semibold">{doctor.name}</p>
        <p className="text-primary truncate text-sm">{profile?.specialization ?? "—"}</p>
        <p className="text-muted-foreground mt-1 flex items-center gap-1 text-xs">
          <Clock className="size-3" />
          {formatConsultationFee(profile?.consultation_fee)} {t("portal.booking.perVisit")}
        </p>
      </div>
      <ChevronRight className="text-muted-foreground size-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
    </Link>
  );
}
