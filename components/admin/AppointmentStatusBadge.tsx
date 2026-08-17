import { cn } from "@/lib/utils";

export function AppointmentStatusBadge({ status }: { status?: string }) {
  const normalized = (status ?? "unknown").toLowerCase().replace(/_/g, "-");

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        normalized === "pending" &&
          "bg-amber-100 text-amber-900 dark:bg-amber-950 dark:text-amber-200",
        normalized === "confirmed" &&
          "bg-blue-100 text-blue-900 dark:bg-blue-950 dark:text-blue-200",
        (normalized === "in-progress" || normalized === "in_progress") &&
          "bg-violet-100 text-violet-900 dark:bg-violet-950 dark:text-violet-200",
        normalized === "completed" &&
          "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200",
        normalized === "cancelled" &&
          "bg-muted text-muted-foreground",
        (normalized === "no-show" || normalized === "no_show") &&
          "bg-red-100 text-red-900 dark:bg-red-950 dark:text-red-200",
        ![
          "pending",
          "confirmed",
          "in-progress",
          "in_progress",
          "completed",
          "cancelled",
          "no-show",
          "no_show",
        ].includes(normalized) && "bg-muted text-muted-foreground",
      )}
    >
      {(status ?? "—").replace(/_/g, " ")}
    </span>
  );
}
