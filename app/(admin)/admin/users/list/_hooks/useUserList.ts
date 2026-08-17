"use client";

import { useQuery } from "@tanstack/react-query";
import { getDoctorsApi } from "@/api/doctors";

export function useUserList() {
  return useQuery({
    queryKey: ["admin", "users", "doctors"],
    queryFn: getDoctorsApi,
  });
}
