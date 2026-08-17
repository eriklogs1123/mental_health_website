"use client";

import { useQuery } from "@tanstack/react-query";
import { getCrisisAlertsPaginatedApi } from "@/api/crisis";

export function useCrisisAlertDetail(id: number) {
  return useQuery({
    queryKey: ["admin", "crisis-alerts", "detail", id],
    queryFn: async () => {
      const response = await getCrisisAlertsPaginatedApi({
        page: 1,
        per_page: 100,
      });
      const alert = response.data?.find((item) => item.id === id);
      if (!alert) {
        throw new Error("Crisis alert not found.");
      }
      return alert;
    },
    enabled: Number.isFinite(id) && id > 0,
  });
}
