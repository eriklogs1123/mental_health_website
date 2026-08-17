"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminReportsApi } from "@/api/admin-reports";

export function useAdminReports() {
  return useQuery({
    queryKey: ["admin", "reports"],
    queryFn: getAdminReportsApi,
  });
}
