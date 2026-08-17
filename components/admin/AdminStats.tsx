"use client";

import {
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

type AdminStatsProps = {
  totalAlerts: number;
  openAlerts: number;
  highSeverity: number;
  resolvedAlerts: number;
};

function StatCard({
  title,
  value,
  icon,
  accent,
}: {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  accent?: "default" | "warning" | "success";
}) {
  return (
    <div className="surface-elevated p-5">
      <div className="flex items-center justify-between">
        <p className="text-muted-foreground text-sm font-medium">{title}</p>
        <div
          className={cn(
            "text-muted-foreground",
            accent === "warning" && "text-amber-500",
            accent === "success" && "text-emerald-500",
          )}
        >
          {icon}
        </div>
      </div>
      <p className="mt-3 text-3xl font-bold tracking-tight">{value}</p>
    </div>
  );
}

export function AdminStats({
  totalAlerts,
  openAlerts,
  highSeverity,
  resolvedAlerts,
}: AdminStatsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Crisis Alerts"
        value={totalAlerts}
        icon={<AlertTriangle className="size-4" />}
        accent="warning"
      />
      <StatCard
        title="Open Alerts"
        value={openAlerts}
        icon={<Clock3 className="size-4" />}
      />
      <StatCard
        title="High Severity"
        value={highSeverity}
        icon={<Users className="size-4" />}
        accent="warning"
      />
      <StatCard
        title="Resolved"
        value={resolvedAlerts}
        icon={<CheckCircle2 className="size-4" />}
        accent="success"
      />
    </div>
  );
}
