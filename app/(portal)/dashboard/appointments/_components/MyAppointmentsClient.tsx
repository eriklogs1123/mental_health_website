"use client";

import Link from "next/link";
import { CalendarPlus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AppointmentStatusBadge } from "@/components/admin/AppointmentStatusBadge";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import { MotionListItem } from "@/components/motion/Motion";
import { PortalPageHeader } from "@/components/portal/PortalPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Appointment } from "@/interface/appointment";
import { formatAppointmentSchedule } from "@/lib/date";
import { appointmentStatusValues } from "@/schema/appointmentSchema";
import { useMyAppointments } from "../_hooks/useMyAppointments";

export function MyAppointmentsClient() {
  const { t } = useTranslation();
  const {
    appointments,
    meta,
    statusFilter,
    setStatusFilter,
    isLoading,
    role,
    hasMore,
    isFetchingMore,
    fetchNextPage,
  } = useMyAppointments();

  const isDoctor = role === "doctor";
  const isPatient = role === "patient";

  return (
    <div className="app-container portal-page max-w-5xl">
      <PortalPageHeader
        title={
          isDoctor
            ? t("portal.appointments.doctorTitle")
            : t("portal.appointments.patientTitle")
        }
        subtitle={
          isDoctor
            ? t("portal.appointments.doctorSubtitle")
            : t("portal.appointments.patientSubtitle")
        }
        action={
          isPatient ? (
            <Button className="rounded-full" asChild>
              <Link href="/dashboard/appointments/book">
                <CalendarPlus className="mr-2 size-4" />
                {t("portal.appointments.bookNew")}
              </Link>
            </Button>
          ) : null
        }
      />

      <Card className="surface overflow-hidden border-border/60">
        <CardContent className="p-0">
          <div className="flex flex-wrap items-center gap-3 border-b border-border/50 bg-accent/20 p-4">
            <label className="text-sm font-medium" htmlFor="my-appt-status">
              {t("portal.appointments.filterStatus")}
            </label>
            <select
              id="my-appt-status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as typeof statusFilter);
              }}
              className="border-input h-9 rounded-full border bg-background/80 px-4 text-sm"
            >
              <option value="">{t("portal.appointments.allStatuses")}</option>
              {appointmentStatusValues.map((status) => (
                <option key={status} value={status}>
                  {status.replace(/_/g, " ")}
                </option>
              ))}
            </select>
          </div>

          {isLoading ? (
            <div className="space-y-3 p-4">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="bg-muted/60 h-24 animate-pulse rounded-xl" />
              ))}
            </div>
          ) : appointments.length === 0 ? (
            <div className="px-4 py-16 text-center">
              <p className="text-muted-foreground text-sm">{t("portal.appointments.empty")}</p>
              {isPatient ? (
                <Button variant="ghost" className="mt-3 rounded-full" asChild>
                  <Link href="/dashboard/appointments/book">
                    {t("portal.appointments.bookFirst")}
                  </Link>
                </Button>
              ) : null}
            </div>
          ) : (
            <>
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[720px] text-left text-sm">
                  <thead className="bg-muted/40 border-b border-border/50">
                    <tr>
                      <th className="px-4 py-3 font-medium">
                        {isDoctor
                          ? t("portal.appointments.patient")
                          : t("portal.appointments.doctor")}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t("portal.appointments.date")}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t("portal.appointments.timeSlot")}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t("portal.appointments.status")}
                      </th>
                      <th className="px-4 py-3 font-medium">
                        {t("portal.appointments.reason")}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment) => (
                      <AppointmentTableRow
                        key={appointment.id}
                        appointment={appointment}
                        isDoctor={isDoctor}
                      />
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="space-y-3 p-4 md:hidden">
                {appointments.map((appointment) => (
                  <MotionListItem key={appointment.id}>
                    <AppointmentMobileCard
                      appointment={appointment}
                      isDoctor={isDoctor}
                    />
                  </MotionListItem>
                ))}
              </div>

              <InfiniteScrollFooter
                hasMore={hasMore}
                isLoadingMore={isFetchingMore}
                isInitialLoading={isLoading}
                onLoadMore={fetchNextPage}
                total={meta?.total}
              />
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function AppointmentTableRow({
  appointment,
  isDoctor,
}: {
  appointment: Appointment;
  isDoctor: boolean;
}) {
  const schedule = formatAppointmentSchedule(
    appointment.scheduled_at,
    appointment.duration_minutes,
    appointment.scheduled_end_at,
  );
  const counterpart = isDoctor ? appointment.patient : appointment.doctor;
  const specialization = (
    appointment.doctor as { doctor_profile?: { specialization?: string } } | undefined
  )?.doctor_profile?.specialization;

  return (
    <tr className="border-b border-border/40 last:border-0">
      <td className="px-4 py-3.5">
        <p className="font-medium">{counterpart?.name ?? "—"}</p>
        {!isDoctor && specialization ? (
          <p className="text-muted-foreground text-xs">{specialization}</p>
        ) : null}
        {isDoctor && counterpart?.email ? (
          <p className="text-muted-foreground text-xs">{counterpart.email}</p>
        ) : null}
      </td>
      <td className="text-muted-foreground px-4 py-3.5">{schedule.date}</td>
      <td className="px-4 py-3.5 font-medium">{schedule.timeRange}</td>
      <td className="px-4 py-3.5">
        <AppointmentStatusBadge status={appointment.status} />
      </td>
      <td className="text-muted-foreground max-w-[220px] px-4 py-3.5">
        <span className="line-clamp-2">{appointment.patient_reason || "—"}</span>
      </td>
    </tr>
  );
}

function AppointmentMobileCard({
  appointment,
  isDoctor,
}: {
  appointment: Appointment;
  isDoctor: boolean;
}) {
  const schedule = formatAppointmentSchedule(
    appointment.scheduled_at,
    appointment.duration_minutes,
    appointment.scheduled_end_at,
  );
  const counterpart = isDoctor ? appointment.patient : appointment.doctor;

  return (
    <div className="surface space-y-3 p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold">{counterpart?.name ?? "—"}</p>
          <p className="text-muted-foreground mt-1 text-xs">{schedule.date}</p>
        </div>
        <AppointmentStatusBadge status={appointment.status} />
      </div>
      <p className="text-sm font-medium">{schedule.timeRange}</p>
      {appointment.patient_reason ? (
        <p className="text-muted-foreground text-sm">{appointment.patient_reason}</p>
      ) : null}
    </div>
  );
}
