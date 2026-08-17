"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminPatientApi } from "@/api/admin-patients";

export function usePatientDetail(id: number) {
  return useQuery({
    queryKey: ["admin", "patients", id],
    queryFn: () => getAdminPatientApi(id),
    enabled: Number.isFinite(id) && id > 0,
  });
}
