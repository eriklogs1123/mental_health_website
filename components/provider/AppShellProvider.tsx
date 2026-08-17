"use client";

import { usePathname } from "next/navigation";
import { AdminShell } from "@/components/layout/AdminShell";

const ADMIN_PREFIX = "/admin";
const PORTAL_PREFIX = "/dashboard";

function isAdminRoute(path: string): boolean {
  return path === ADMIN_PREFIX || path.startsWith(`${ADMIN_PREFIX}/`);
}

function isPortalRoute(path: string): boolean {
  return path === PORTAL_PREFIX || path.startsWith(`${PORTAL_PREFIX}/`);
}

export function AppShellProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "";

  if (isAdminRoute(pathname)) {
    return <AdminShell>{children}</AdminShell>;
  }

  if (isPortalRoute(pathname)) {
    return <>{children}</>;
  }

  return <>{children}</>;
}
