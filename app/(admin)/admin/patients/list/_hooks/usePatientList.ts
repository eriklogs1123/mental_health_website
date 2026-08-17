"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getAdminPatientsPaginatedApi } from "@/api/admin-patients";
import {
  flattenPaginatedPages,
  getLastMeta,
  getNextPageParam,
} from "@/lib/infinite-query";

export function usePatientList() {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState<"" | "true" | "false">("");

  const query = useInfiniteQuery({
    queryKey: ["admin", "patients", "list", search, activeFilter],
    queryFn: ({ pageParam }) =>
      getAdminPatientsPaginatedApi({
        page: pageParam,
        per_page: 15,
        ...(search ? { search } : {}),
        ...(activeFilter === "true"
          ? { is_active: true }
          : activeFilter === "false"
            ? { is_active: false }
            : {}),
      }),
    initialPageParam: 1,
    getNextPageParam,
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    patients: flattenPaginatedPages(query.data?.pages),
    meta,
    search,
    setSearch,
    activeFilter,
    setActiveFilter,
    isLoading: query.isLoading,
    isError: query.isError,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
