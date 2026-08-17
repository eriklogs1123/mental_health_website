"use client";

import { useQuery } from "@tanstack/react-query";
import { getDoctorsApi } from "@/api/doctors";
import type { PublicDoctor } from "@/interface/public-doctor";

export function useDoctors() {
  return useQuery<PublicDoctor[]>({
    queryKey: ["doctors", "teaser"],
    queryFn: getDoctorsApi,
  });
}
