"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getDoctorsPaginatedApi } from "@/api/doctors";
import { flattenPaginatedPages, getLastMeta, getNextPageParam } from "@/lib/infinite-query";

export function useDoctorsInfinite() {
  const query = useInfiniteQuery({
    queryKey: ["doctors", "infinite"],
    queryFn: ({ pageParam }) =>
      getDoctorsPaginatedApi({
        page: pageParam,
        per_page: 12,
      }),
    initialPageParam: 1,
    getNextPageParam,
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    doctors: flattenPaginatedPages(query.data?.pages),
    meta,
    isLoading: query.isLoading,
    isError: query.isError,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
