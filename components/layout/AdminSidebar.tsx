"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogOut, PanelLeft, PanelLeftClose } from "lucide-react";
import { useTranslation } from "react-i18next";
import { BrandMark } from "@/components/brand/BrandMark";
import { getAdminMenuConfig } from "@/lib/menu-config";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/store/auth-store";
import { useLogoutMutation } from "@/hooks/useAuthMutations";
import { Button } from "@/components/ui/button";

type AdminSidebarProps = {
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
};

export function AdminSidebar({
  collapsed = false,
  onToggleCollapse,
  onNavigate,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const { t } = useTranslation();
  const user = useAuthStore((s) => s.user);
  const { mutate: logout, isPending } = useLogoutMutation();
  const menu = getAdminMenuConfig();

  return (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex h-14 items-center border-b border-sidebar-border px-3",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        {!collapsed ? (
          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2.5 font-bold text-sidebar-foreground"
            onClick={onNavigate}
          >
            <BrandMark size="sm" />
            <span className="text-sm">Admin</span>
          </Link>
        ) : (
          <BrandMark size="sm" />
        )}
        {onToggleCollapse ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="text-sidebar-foreground hidden shrink-0 md:inline-flex"
            onClick={onToggleCollapse}
          >
            {collapsed ? <PanelLeft className="size-4" /> : <PanelLeftClose className="size-4" />}
          </Button>
        ) : null}
      </div>

      <nav className="flex-1 space-y-0.5 p-2">
        {menu.map((item) => {
          const active = pathname === item.url || pathname.startsWith(`${item.url}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.titleKey}
              href={item.url}
              onClick={onNavigate}
              title={collapsed ? item.title : undefined}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active
                  ? "bg-sidebar-accent font-semibold text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-accent-foreground",
                collapsed && "justify-center px-2",
              )}
            >
              <Icon className="size-4 shrink-0" />
              {!collapsed ? <span>{t(item.titleKey)}</span> : null}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        {!collapsed && user ? (
          <div className="mb-3 rounded-lg bg-sidebar-accent/40 px-3 py-2.5">
            <p className="truncate text-sm font-medium">{user.name}</p>
            <p className="text-sidebar-foreground/60 truncate text-xs">{user.email}</p>
          </div>
        ) : null}
        <Button
          type="button"
          variant="ghost"
          className={cn(
            "text-sidebar-foreground w-full justify-start gap-2",
            collapsed && "justify-center px-0",
          )}
          onClick={() => logout()}
          disabled={isPending}
        >
          <LogOut className="size-4" />
          {!collapsed ? <span>{t("common.logout")}</span> : null}
        </Button>
      </div>
    </div>
  );
}
