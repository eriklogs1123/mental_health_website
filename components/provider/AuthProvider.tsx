"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getCurrentUserApi } from "@/api/auth";
import { useAuthStore } from "@/store/auth-store";

const PUBLIC_ROUTES = ["/", "/login"];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { token, setUser, setLoading, logout } = useAuthStore();

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
      router.replace("/login");
    };

    window.addEventListener("auth:unauthorized", handleUnauthorized);
    return () =>
      window.removeEventListener("auth:unauthorized", handleUnauthorized);
  }, [logout, router]);

  useEffect(() => {
    const isPublic = PUBLIC_ROUTES.includes(pathname);
    if (!token || isPublic) return;

    let cancelled = false;
    const hasUser = useAuthStore.getState().user != null;
    if (!hasUser) setLoading(true);

    getCurrentUserApi()
      .then((user) => {
        if (!cancelled) setUser(user);
      })
      .catch(() => {
        if (!cancelled) {
          logout();
          router.replace("/login");
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [token, pathname, setUser, setLoading, logout, router]);

  return <>{children}</>;
}
