"use client";

import Link from "next/link";
import { ArrowRight, Eye } from "lucide-react";
import { useTranslation } from "react-i18next";
import type { CrisisAlert } from "@/interface/crisis";
import { CrisisStatusBadge } from "@/components/admin/CrisisStatusBadge";
import { SeverityBadge } from "@/components/admin/SeverityBadge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type CrisisAlertsPanelProps = {
  alerts: CrisisAlert[];
  isLoading?: boolean;
};

export function CrisisAlertsPanel({ alerts, isLoading }: CrisisAlertsPanelProps) {
  const { t } = useTranslation();

  return (
    <Card>
      <CardHeader className="flex flex-row items-start justify-between gap-4">
        <div>
          <CardTitle>{t("admin.crisisAlerts.listTitle")}</CardTitle>
          <CardDescription>{t("admin.crisisAlerts.recentSubtitle")}</CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/admin/crisis-alerts/list" className="gap-1">
            {t("admin.crisisAlerts.viewAll")}
            <ArrowRight className="size-4" />
          </Link>
        </Button>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="bg-muted h-14 animate-pulse rounded-lg"
              />
            ))}
          </div>
        ) : alerts.length === 0 ? (
          <p className="text-muted-foreground text-sm">{t("admin.noAlerts")}</p>
        ) : (
          <ul className="space-y-2">
            {alerts.map((alert) => (
              <li
                key={alert.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3"
              >
                <div className="min-w-0">
                  <p className="font-medium">
                    #{alert.id} · {alert.patient?.name ?? "Unknown"}
                  </p>
                  <div className="mt-1 flex flex-wrap gap-2">
                    <SeverityBadge severity={alert.severity} />
                    <CrisisStatusBadge status={alert.status} />
                  </div>
                </div>
                <Button variant="ghost" size="icon" asChild>
                  <Link
                    href={`/admin/crisis-alerts/${alert.id}`}
                    aria-label="View alert"
                  >
                    <Eye className="size-4" />
                  </Link>
                </Button>
              </li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
