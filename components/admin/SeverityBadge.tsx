import { cn } from "@/lib/utils";

export function SeverityBadge({ severity }: { severity?: string }) {
  const normalized = (severity ?? "unknown").toLowerCase();

  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium capitalize",
        normalized === "high" &&
          "bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-200",
        normalized === "medium" &&
          "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-200",
        normalized === "low" &&
          "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200",
        !["high", "medium", "low"].includes(normalized) &&
          "bg-muted text-muted-foreground",
      )}
    >
      {severity ?? "—"}
    </span>
  );
}
