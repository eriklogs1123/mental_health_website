"use client";

import { Loader2 } from "lucide-react";
import { useInfiniteScrollTrigger } from "@/hooks/useInfiniteScrollTrigger";
import { cn } from "@/lib/utils";

type InfiniteScrollFooterProps = {
  hasMore: boolean;
  isLoadingMore: boolean;
  isInitialLoading?: boolean;
  onLoadMore: () => void;
  total?: number;
  className?: string;
};

export function InfiniteScrollFooter({
  hasMore,
  isLoadingMore,
  isInitialLoading = false,
  onLoadMore,
  total,
  className,
}: InfiniteScrollFooterProps) {
  const sentinelRef = useInfiniteScrollTrigger({
    onLoadMore,
    hasMore,
    isLoading: isLoadingMore || isInitialLoading,
  });

  if (!hasMore && !isLoadingMore) {
    return total !== undefined ? (
      <div className={cn("text-muted-foreground py-4 text-center text-xs", className)}>
        {total} items loaded
      </div>
    ) : null;
  }

  return (
    <div ref={sentinelRef} className={cn("flex justify-center py-4", className)}>
      {isLoadingMore ? (
        <span className="text-muted-foreground inline-flex items-center gap-2 text-sm">
          <Loader2 className="size-4 animate-spin" />
          Loading more…
        </span>
      ) : (
        <span className="text-muted-foreground text-xs">Scroll for more</span>
      )}
    </div>
  );
}
