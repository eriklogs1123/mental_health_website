"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import { getAiChatSessionsPaginatedApi } from "@/api/ai-chat";
import { flattenPaginatedPages, getLastMeta, getNextPageParam } from "@/lib/infinite-query";
import { useAuthStore } from "@/store/auth-store";

export function useAiChatSessions() {
  const user = useAuthStore((state) => state.user);

  const query = useInfiniteQuery({
    queryKey: ["ai-chat", "sessions", user?.id],
    queryFn: ({ pageParam }) =>
      getAiChatSessionsPaginatedApi({
        page: pageParam,
        per_page: 15,
      }),
    initialPageParam: 1,
    getNextPageParam,
    enabled: Boolean(user?.id) && user?.role === "patient",
  });

  const meta = getLastMeta(query.data?.pages);

  return {
    sessions: flattenPaginatedPages(query.data?.pages),
    meta,
    isLoading: query.isLoading,
    isError: query.isError,
    hasMore: Boolean(meta && meta.current_page < meta.last_page),
    isFetchingMore: query.isFetchingNextPage,
    fetchNextPage: () => void query.fetchNextPage(),
  };
}
