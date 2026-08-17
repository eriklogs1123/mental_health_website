"use client";

import { Button } from "@/components/ui/button";

type AdminTablePaginationProps = {
  page: number;
  lastPage: number;
  total: number;
  onPageChange: (page: number) => void;
};

export function AdminTablePagination({
  page,
  lastPage,
  total,
  onPageChange,
}: AdminTablePaginationProps) {
  if (lastPage <= 1) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3">
      <p className="text-muted-foreground text-sm">
        Page {page} of {lastPage} · {total} total
      </p>
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          Previous
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={page >= lastPage}
          onClick={() => onPageChange(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
