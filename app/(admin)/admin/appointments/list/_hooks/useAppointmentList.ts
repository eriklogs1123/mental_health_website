"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getAppointmentsPaginatedApi } from "@/api/appointments";
import type { AppointmentStatus } from "@/interface/appointment";
import { flattenPaginatedPages, getLastMeta, getNextPageParam } from "@/lib/infinite-query";

export function useAppointmentList() {
  const [statusFilter, setStatusFilter] = useState<AppointmentStatus | "">("");

  const query = useInfiniteQuery({
    queryKey: ["admin", "appointments", "list", statusFilter],
    queryFn: ({ pageParam }) =>
      getAppointmentsPaginatedApi({
        page: pageParam,
        per_page: 15,
        ...(statusFilter ? { status: statusFilter } : {}),
      }),
    initialPageParam: 1,
    getNextPageParam,
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    appointments: flattenPaginatedPages(query.data?.pages),
    meta,
    statusFilter,
    setStatusFilter,
    isLoading: query.isLoading,
    isError: query.isError,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
