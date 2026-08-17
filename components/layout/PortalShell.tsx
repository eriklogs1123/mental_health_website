"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, UserRound } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BrandMark } from "@/components/brand/BrandMark";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { useLogoutMutation } from "@/hooks/useAuthMutations";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { key: "dashboard", href: "/dashboard", exact: true },
  { key: "therapists", href: "/dashboard/therapists" },
  { key: "sessions", href: "/dashboard/appointments" },
  { key: "aiCompanion", href: "/dashboard/ai-companion" },
  { key: "resources", href: "/dashboard/resources" },
] as const;

function isNavActive(pathname: string, href: string, exact?: boolean) {
  if (exact) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PortalShell({
  children,
  footer,
}: {
  children: React.ReactNode;
  footer?: React.ReactNode;
}) {
  const { t } = useTranslation();
  const pathname = usePathname();
  const { mutate: logout, isPending } = useLogoutMutation();

  return (
    <div className="app-canvas relative flex min-h-svh flex-col">
      <header className="sticky top-0 z-30 border-b border-border/60 bg-background/90 backdrop-blur-xl">
        <div className="app-container flex h-14 items-center justify-between gap-4 lg:h-16">
          <Link href="/dashboard" className="flex shrink-0 items-center gap-3">
            <BrandMark size="sm" showGlow />
            <span className="text-[15px] font-bold tracking-tight">{t("portal.brand")}</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(
                pathname,
                item.href,
                "exact" in item ? item.exact : undefined,
              );
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  className={cn("nav-link", active && "nav-link-active")}
                >
                  {t(`portal.nav.${item.key}`)}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1.5">
            <LanguageSwitcher />
            <Button size="sm" className="hidden sm:inline-flex" asChild>
              <Link href="/dashboard/appointments/book">{t("portal.home.actions.book.title")}</Link>
            </Button>
            <Button variant="ghost" size="icon" asChild title={t("portal.profile.title")}>
              <Link href="/dashboard/profile">
                <UserRound className="size-4" />
              </Link>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => logout()}
              disabled={isPending}
              title={t("common.logout")}
            >
              <LogOut className="size-4" />
            </Button>
          </div>
        </div>

        <nav
          className="flex gap-1 overflow-x-auto border-t border-border/40 px-3 py-2 md:hidden"
          aria-label="Main mobile"
        >
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(
              pathname,
              item.href,
              "exact" in item ? item.exact : undefined,
            );
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "shrink-0 rounded-md px-3 py-1.5 text-xs font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground",
                )}
              >
                {t(`portal.nav.${item.key}`)}
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="relative z-[1] flex-1 py-6 lg:py-8">{children}</main>
      {footer}
    </div>
  );
}
