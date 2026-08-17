"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getCrisisAlertsPaginatedApi } from "@/api/crisis";
import type { CrisisAlertStatus } from "@/interface/crisis";
import { flattenPaginatedPages, getLastMeta, getNextPageParam } from "@/lib/infinite-query";

export function useCrisisAlertList() {
  const [statusFilter, setStatusFilter] = useState<CrisisAlertStatus | "">("");

  const query = useInfiniteQuery({
    queryKey: ["admin", "crisis-alerts", "list", statusFilter],
    queryFn: ({ pageParam }) =>
      getCrisisAlertsPaginatedApi({
        page: pageParam,
        per_page: 15,
        ...(statusFilter ? { status: statusFilter } : {}),
      }),
    initialPageParam: 1,
    getNextPageParam,
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    alerts: flattenPaginatedPages(query.data?.pages),
    meta,
    statusFilter,
    setStatusFilter,
    isLoading: query.isLoading,
    isError: query.isError,
    refetch: query.refetch,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
