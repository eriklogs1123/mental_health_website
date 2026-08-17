"use client";

import { useState } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import { getAdminDoctorsPaginatedApi } from "@/api/admin-doctors";
import { flattenPaginatedPages, getLastMeta, getNextPageParam } from "@/lib/infinite-query";

export function useDoctorList() {
  const [search, setSearch] = useState("");
  const [verifiedFilter, setVerifiedFilter] = useState<"" | "true" | "false">("");

  const query = useInfiniteQuery({
    queryKey: ["admin", "doctors", "list", search, verifiedFilter],
    queryFn: ({ pageParam }) =>
      getAdminDoctorsPaginatedApi({
        page: pageParam,
        per_page: 15,
        ...(search ? { search } : {}),
        ...(verifiedFilter === "true"
          ? { is_verified: true }
          : verifiedFilter === "false"
            ? { is_verified: false }
            : {}),
      }),
    initialPageParam: 1,
    getNextPageParam,
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    doctors: flattenPaginatedPages(query.data?.pages),
    meta,
    search,
    setSearch,
    verifiedFilter,
    setVerifiedFilter,
    isLoading: query.isLoading,
    isError: query.isError,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
