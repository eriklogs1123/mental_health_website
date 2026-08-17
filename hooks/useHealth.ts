"use client";

import { useQuery } from "@tanstack/react-query";
import { getHealthApi } from "@/api/health";

export function useHealth() {
  return useQuery({
    queryKey: ["health"],
    queryFn: getHealthApi,
  });
}
