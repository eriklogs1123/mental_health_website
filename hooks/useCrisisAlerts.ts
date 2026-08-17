"use client";

import { useQuery } from "@tanstack/react-query";
import { getCrisisAlertsPaginatedApi } from "@/api/crisis";

export function useCrisisAlerts(options?: { perPage?: number; enabled?: boolean }) {
  const perPage = options?.perPage ?? 10;

  return useQuery({
    queryKey: ["admin", "crisis-alerts", { perPage }],
    queryFn: () => getCrisisAlertsPaginatedApi({ page: 1, per_page: perPage }),
    enabled: options?.enabled ?? true,
  });
}
