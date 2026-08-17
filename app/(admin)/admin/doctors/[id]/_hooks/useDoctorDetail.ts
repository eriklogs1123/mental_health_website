"use client";

import { useQuery } from "@tanstack/react-query";
import { getAdminDoctorApi } from "@/api/admin-doctors";

export function useDoctorDetail(id: number) {
  return useQuery({
    queryKey: ["admin", "doctors", id],
    queryFn: () => getAdminDoctorApi(id),
    enabled: Number.isFinite(id) && id > 0,
  });
}
