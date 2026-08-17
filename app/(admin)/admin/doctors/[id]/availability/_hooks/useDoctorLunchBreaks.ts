"use client";

import { useQuery } from "@tanstack/react-query";
import { getDoctorLunchBreaksApi } from "@/api/admin-doctors";

export function useDoctorLunchBreaks(doctorId: number) {
  return useQuery({
    queryKey: ["admin", "doctors", doctorId, "lunch"],
    queryFn: () => getDoctorLunchBreaksApi(doctorId),
    enabled: Number.isFinite(doctorId) && doctorId > 0,
  });
}
