"use client";

import { useQuery } from "@tanstack/react-query";
import { getAppointmentsPaginatedApi } from "@/api/appointments";

export function useAppointmentDetail(id: number) {
  return useQuery({
    queryKey: ["admin", "appointments", "detail", id],
    queryFn: async () => {
      const response = await getAppointmentsPaginatedApi({
        page: 1,
        per_page: 100,
      });
      const appointment = response.data?.find((item) => item.id === id);
      if (!appointment) {
        throw new Error("Appointment not found.");
      }
      return appointment;
    },
    enabled: Number.isFinite(id) && id > 0,
  });
}
