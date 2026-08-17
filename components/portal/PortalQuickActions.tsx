"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CalendarDays,
  CalendarPlus,
  Headphones,
  Users,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useAuthStore } from "@/store/auth-store";
import { cn } from "@/lib/utils";

const actions = [
  {
    key: "therapists",
    href: "/dashboard/therapists",
    icon: Users,
    accent: "from-emerald-500/15 to-emerald-500/5 text-emerald-700 dark:text-emerald-300",
  },
  {
    key: "sessions",
    href: "/dashboard/appointments",
    icon: CalendarDays,
    accent: "from-sky-500/15 to-sky-500/5 text-sky-700 dark:text-sky-300",
  },
  {
    key: "book",
    href: "/dashboard/appointments/book",
    icon: CalendarPlus,
    accent: "from-violet-500/15 to-violet-500/5 text-violet-700 dark:text-violet-300",
    patientOnly: true as const,
  },
  {
    key: "aiCompanion",
    href: "/dashboard/ai-companion",
    icon: Headphones,
    accent: "from-violet-500/20 via-fuchsia-500/10 to-cyan-500/10 text-violet-600 dark:text-violet-300",
  },
  {
    key: "resources",
    href: "/dashboard/resources",
    icon: BookOpen,
    accent: "from-rose-500/15 to-rose-500/5 text-rose-700 dark:text-rose-300",
  },
];

export function PortalQuickActions() {
  const { t } = useTranslation();
  const role = useAuthStore((state) => state.user?.role);
  const isPatient = role === "patient";

  const visible = actions.filter(
    (item) => !item.patientOnly || isPatient,
  );

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <h2 className="mb-5 text-lg font-semibold tracking-tight">
        {t("portal.home.quickActions")}
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {visible.map(({ key, href, icon: Icon, accent }) => (
          <Link
            key={key}
            href={href}
            className="portal-action-card group serenity-card block p-5 transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <span
              className={cn(
                "mb-4 flex size-11 items-center justify-center rounded-xl bg-gradient-to-br",
                accent,
              )}
            >
              <Icon className="size-5" />
            </span>
            <p className="font-medium">{t(`portal.home.actions.${key}.title`)}</p>
            <p className="text-muted-foreground mt-1 text-sm leading-snug">
              {t(`portal.home.actions.${key}.description`)}
            </p>
            <span className="text-primary mt-4 inline-flex items-center gap-1 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100">
              {t("portal.home.open")}
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
