import { cn } from "@/lib/utils";

type DoctorVerifiedBadgeProps = {
  verified: boolean;
  className?: string;
};

export function DoctorVerifiedBadge({ verified, className }: DoctorVerifiedBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium",
        verified
          ? "bg-emerald-100 text-emerald-900 dark:bg-emerald-950 dark:text-emerald-200"
          : "bg-muted text-muted-foreground",
        className,
      )}
    >
      {verified ? "Verified" : "Unverified"}
    </span>
  );
}
