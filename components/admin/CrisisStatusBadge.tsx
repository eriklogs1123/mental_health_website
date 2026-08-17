import { cn } from "@/lib/utils";

export function CrisisStatusBadge({ status }: { status?: string }) {
  const normalized = (status ?? "unknown").toLowerCase();

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        normalized === "pending" &&
          "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
        normalized === "reviewed" &&
          "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200",
        normalized === "escalated" &&
          "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200",
        normalized === "resolved" &&
          "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
        !["pending", "reviewed", "escalated", "resolved"].includes(
          normalized,
        ) && "bg-muted text-muted-foreground",
      )}
    >
      {status ?? "—"}
    </span>
  );
}
