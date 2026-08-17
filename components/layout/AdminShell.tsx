"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import { useBreadcrumb } from "@/components/provider/BreadcrumbProvider";
import { AdminSidebar } from "@/components/layout/AdminSidebar";
import { useIsMobile } from "@/hooks/useMobile";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function AdminShell({ children }: { children: React.ReactNode }) {
  const isMobile = useIsMobile();
  const { items } = useBreadcrumb();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-svh w-full bg-background">
      {!isMobile ? (
        <aside
          className={cn(
            "sticky top-0 hidden h-svh shrink-0 border-r border-sidebar-border bg-sidebar text-sidebar-foreground transition-[width] duration-200 md:flex md:flex-col",
            collapsed ? "w-[4.5rem]" : "w-60",
          )}
        >
          <AdminSidebar
            collapsed={collapsed}
            onToggleCollapse={() => setCollapsed((v) => !v)}
          />
        </aside>
      ) : null}

      {isMobile && mobileOpen ? (
        <button
          type="button"
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
          aria-label="Close menu"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      {isMobile ? (
        <aside
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-60 border-r border-sidebar-border bg-sidebar text-sidebar-foreground shadow-2xl transition-transform duration-200",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          <AdminSidebar onNavigate={() => setMobileOpen(false)} />
        </aside>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border/60 bg-background/90 px-4 backdrop-blur-xl sm:h-16">
          {isMobile ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="size-5" />
            </Button>
          ) : null}
          {items.length > 0 ? (
            <nav
              className="text-muted-foreground flex min-w-0 flex-1 flex-wrap items-center gap-1.5 text-sm"
              aria-label="Breadcrumb"
            >
              {items.map((item, index) => (
                <span key={`${item.label}-${index}`} className="flex items-center gap-1.5">
                  {index > 0 ? <span className="text-border">/</span> : null}
                  <span
                    className={
                      index === items.length - 1 ? "text-foreground font-medium" : ""
                    }
                  >
                    {item.label}
                  </span>
                </span>
              ))}
            </nav>
          ) : (
            <div className="flex-1" />
          )}
          <LanguageSwitcher className="ml-auto shrink-0" />
        </header>

        <main className="app-canvas flex flex-1 flex-col gap-6 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
