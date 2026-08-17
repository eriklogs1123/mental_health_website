"use client";

import { useQuery } from "@tanstack/react-query";
import { getDoctorAvailabilitySlotsApi } from "@/api/admin-doctors";

export function useDoctorAvailabilitySlots(doctorId: number) {
  return useQuery({
    queryKey: ["admin", "doctors", doctorId, "slots"],
    queryFn: () => getDoctorAvailabilitySlotsApi(doctorId),
    enabled: Number.isFinite(doctorId) && doctorId > 0,
  });
}
