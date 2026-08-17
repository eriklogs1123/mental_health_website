"use client";

import { useDoctors } from "@/hooks/useDoctors";
import { useHealth } from "@/hooks/useHealth";
import { useAuthStore } from "@/store/auth-store";

export function usePortalDashboard() {
  const user = useAuthStore((state) => state.user);
  const healthQuery = useHealth();
  const doctorsQuery = useDoctors();

  return {
    user,
    health: healthQuery.data,
    doctors: doctorsQuery.data ?? [],
    isLoading: healthQuery.isLoading || doctorsQuery.isLoading,
  };
}
