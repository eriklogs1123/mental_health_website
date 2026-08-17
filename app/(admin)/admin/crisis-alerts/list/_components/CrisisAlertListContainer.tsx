"use client";

import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import { CrisisStatusBadge } from "@/components/admin/CrisisStatusBadge";
import { SeverityBadge } from "@/components/admin/SeverityBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCrisisAlertBreadcrumb } from "../_hooks/useCrisisAlertBreadcrumb";
import { useCrisisAlertList } from "../_hooks/useCrisisAlertList";
import { crisisAlertStatusValues } from "@/schema/crisisAlertSchema";

export default function CrisisAlertListContainer() {
  useCrisisAlertBreadcrumb();
  const { t } = useTranslation();
  const {
    alerts,
    meta,
    statusFilter,
    setStatusFilter,
    isLoading,
    hasMore,
    isFetchingMore,
    fetchNextPage,
  } = useCrisisAlertList();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.crisisAlerts.listTitle")}
        subtitle={t("admin.crisisAlerts.listSubtitle")}
      />

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b p-4">
            <label className="text-sm font-medium" htmlFor="status-filter">
              {t("admin.crisisAlerts.filterStatus")}
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(
                  e.target.value as typeof statusFilter,
                );
              }}
              className="border-input h-9 rounded-md border bg-transparent px-3 text-sm"
            >
              <option value="">{t("admin.crisisAlerts.allStatuses")}</option>
              {crisisAlertStatusValues.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.crisisAlerts.patient")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.crisisAlerts.severity")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.crisisAlerts.status")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.crisisAlerts.created")}
                  </th>
                  <th className="px-4 py-3 font-medium text-right">
                    {t("admin.crisisAlerts.actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading
                  ? Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="border-b">
                        <td colSpan={6} className="p-4">
                          <div className="bg-muted h-10 animate-pulse rounded" />
                        </td>
                      </tr>
                    ))
                  : alerts.length === 0
                    ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="text-muted-foreground px-4 py-10 text-center"
                          >
                            {t("admin.noAlerts")}
                          </td>
                        </tr>
                      )
                    : alerts.map((alert) => (
                        <tr key={alert.id} className="border-b last:border-0">
                          <td className="px-4 py-3 font-medium">
                            #{alert.id}
                          </td>
                          <td className="px-4 py-3">
                            {alert.patient?.id ? (
                              <Link
                                href={`/admin/patients/${alert.patient.id}`}
                                className="hover:underline"
                              >
                                {alert.patient.name}
                              </Link>
                            ) : (
                              (alert.patient?.name ?? "—")
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <SeverityBadge severity={alert.severity} />
                          </td>
                          <td className="px-4 py-3">
                            <CrisisStatusBadge status={alert.status} />
                          </td>
                          <td className="text-muted-foreground px-4 py-3">
                            {alert.created_at
                              ? new Date(alert.created_at).toLocaleString()
                              : "—"}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="icon" asChild>
                                <Link
                                  href={`/admin/crisis-alerts/${alert.id}`}
                                  aria-label="View"
                                >
                                  <Eye className="size-4" />
                                </Link>
                              </Button>
                              <Button variant="ghost" size="icon" asChild>
                                <Link
                                  href={`/admin/crisis-alerts/${alert.id}/edit`}
                                  aria-label="Edit"
                                >
                                  <Pencil className="size-4" />
                                </Link>
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
              </tbody>
            </table>
          </div>

          <InfiniteScrollFooter
            hasMore={hasMore}
            isLoadingMore={isFetchingMore}
            isInitialLoading={isLoading}
            onLoadMore={fetchNextPage}
            total={meta?.total}
          />
        </CardContent>
      </Card>
    </div>
  );
}
