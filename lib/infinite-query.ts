import type { ApiPaginatedResponse, ApiPaginationMeta } from "@/interface/common";

export function getNextPageParam(
  lastPage: ApiPaginatedResponse<unknown>,
): number | undefined {
  const { current_page, last_page } = lastPage.meta;
  return current_page < last_page ? current_page + 1 : undefined;
}

export function flattenPaginatedPages<T>(
  pages: ApiPaginatedResponse<T>[] | undefined,
): T[] {
  return pages?.flatMap((page) => page.data ?? []) ?? [];
}

export function getLastMeta(
  pages: ApiPaginatedResponse<unknown>[] | undefined,
): ApiPaginationMeta | undefined {
  return pages?.[pages.length - 1]?.meta;
}
