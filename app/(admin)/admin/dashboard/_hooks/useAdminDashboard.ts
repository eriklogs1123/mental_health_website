"use client";

import { useMemo } from "react";
import { useCrisisAlerts } from "@/hooks/useCrisisAlerts";
import { useAuthStore } from "@/store/auth-store";

export function useAdminDashboard() {
  const user = useAuthStore((state) => state.user);
  const alertsQuery = useCrisisAlerts({ perPage: 50 });

  const alerts = alertsQuery.data?.data ?? [];

  const stats = useMemo(() => {
    const openStatuses = new Set(["pending", "escalated"]);
    const resolvedStatuses = new Set(["resolved"]);

    return {
      totalAlerts: alerts.length,
      openAlerts: alerts.filter((a) =>
        openStatuses.has((a.status ?? "").toLowerCase()),
      ).length,
      highSeverity: alerts.filter(
        (a) => (a.severity ?? "").toLowerCase() === "high",
      ).length,
      resolvedAlerts: alerts.filter((a) =>
        resolvedStatuses.has((a.status ?? "").toLowerCase()),
      ).length,
    };
  }, [alerts]);

  const recentAlerts = alerts.slice(0, 5);

  return {
    user,
    alerts: recentAlerts,
    stats,
    isLoading: alertsQuery.isLoading,
    error: alertsQuery.error,
  };
}
