"use client";

import Link from "next/link";
import { Eye, Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import { AppointmentStatusBadge } from "@/components/admin/AppointmentStatusBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { formatAppointmentSchedule } from "@/lib/date";
import { appointmentStatusValues } from "@/schema/appointmentSchema";
import { useAppointmentBreadcrumb } from "../_hooks/useAppointmentBreadcrumb";
import { useAppointmentList } from "../_hooks/useAppointmentList";

export default function AppointmentListContainer() {
  useAppointmentBreadcrumb();
  const { t } = useTranslation();
  const {
    appointments,
    meta,
    statusFilter,
    setStatusFilter,
    isLoading,
    hasMore,
    isFetchingMore,
    fetchNextPage,
  } = useAppointmentList();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.appointments.listTitle")}
        subtitle={t("admin.appointments.listSubtitle")}
      />

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b p-4">
            <label className="text-sm font-medium" htmlFor="appt-status-filter">
              {t("admin.appointments.filterStatus")}
            </label>
            <select
              id="appt-status-filter"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as typeof statusFilter);
              }}
              className="border-input h-9 rounded-md border bg-transparent px-3 text-sm"
            >
              <option value="">{t("admin.appointments.allStatuses")}</option>
              {appointmentStatusValues.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.appointments.patient")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.appointments.doctor")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.appointments.date")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.appointments.timeSlot")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.appointments.status")}
                  </th>
                  <th className="px-4 py-3 font-medium text-right">
                    {t("admin.appointments.actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading
                  ? Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="border-b">
                        <td colSpan={7} className="p-4">
                          <div className="bg-muted h-10 animate-pulse rounded" />
                        </td>
                      </tr>
                    ))
                  : appointments.length === 0
                    ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="text-muted-foreground px-4 py-10 text-center"
                          >
                            {t("admin.appointments.empty")}
                          </td>
                        </tr>
                      )
                    : appointments.map((appointment) => {
                        const schedule = formatAppointmentSchedule(
                          appointment.scheduled_at,
                          appointment.duration_minutes,
                          appointment.scheduled_end_at,
                        );

                        return (
                        <tr
                          key={appointment.id}
                          className="border-b last:border-0"
                        >
                          <td className="px-4 py-3 font-medium">
                            #{appointment.id}
                          </td>
                          <td className="px-4 py-3">
                            {appointment.patient?.id ? (
                              <Link
                                href={`/admin/patients/${appointment.patient.id}`}
                                className="hover:underline"
                              >
                                {appointment.patient.name}
                              </Link>
                            ) : (
                              (appointment.patient?.name ?? "—")
                            )}
                          </td>
                          <td className="px-4 py-3">
                            {appointment.doctor?.name ?? "—"}
                          </td>
                          <td className="text-muted-foreground px-4 py-3">
                            {schedule.date}
                          </td>
                          <td className="px-4 py-3 font-medium">
                            {schedule.timeRange}
                          </td>
                          <td className="px-4 py-3">
                            <AppointmentStatusBadge
                              status={appointment.status}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end gap-1">
                              <Button variant="ghost" size="icon" asChild>
                                <Link
                                  href={`/admin/appointments/${appointment.id}`}
                                  aria-label="View"
                                >
                                  <Eye className="size-4" />
                                </Link>
                              </Button>
                              <Button variant="ghost" size="icon" asChild>
                                <Link
                                  href={`/admin/appointments/${appointment.id}/edit`}
                                  aria-label="Edit"
                                >
                                  <Pencil className="size-4" />
                                </Link>
                              </Button>
                            </div>
                          </td>
                        </tr>
                        );
                      })}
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
