"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getAppointmentsPaginatedApi } from "@/api/appointments";
import type { AppointmentStatus } from "@/interface/appointment";
import { flattenPaginatedPages, getLastMeta, getNextPageParam } from "@/lib/infinite-query";
import { useAuthStore } from "@/store/auth-store";

export function useMyAppointments() {
  const user = useAuthStore((state) => state.user);
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "">("");

  const query = useInfiniteQuery({
    queryKey: ["appointments", "my", user?.id, user?.role, statusFilter],
    queryFn: ({ pageParam }) =>
      getAppointmentsPaginatedApi({
        page: pageParam,
        per_page: 10,
        ...(statusFilter ? { status: statusFilter } : {}),
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: Boolean(user?.id),
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    appointments: flattenPaginatedPages(query.data?.pages),
    meta,
    statusFilter,
    setStatusFilter,
    isLoading: query.isLoading,
    isError: query.isError,
    role: user?.role,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
