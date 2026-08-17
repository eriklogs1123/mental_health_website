"use client";

import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Trash2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import {
  useCreateAvailabilitySlotMutation,
  useCreateLunchBreakMutation,
  useDeleteAvailabilitySlotMutation,
  useDeleteLunchBreakMutation,
  useUpdateAvailabilitySlotMutation,
  useUpdateLunchBreakMutation,
} from "@/hooks/useDoctorMutations";
import { WEEKDAYS, weekdayLabel } from "@/lib/weekdays";
import {
  availabilitySlotSchema,
  lunchBreakSchema,
  type AvailabilitySlotFormValues,
  type LunchBreakFormValues,
} from "@/schema/doctorSchema";
import type { DoctorLunchBreak } from "@/interface/doctor";
import { useDoctorDetail } from "../../_hooks/useDoctorDetail";
import { useDoctorAvailabilityBreadcrumb } from "../_hooks/useDoctorAvailabilityBreadcrumb";
import { useDoctorAvailabilitySlots } from "../_hooks/useDoctorAvailabilitySlots";
import { useDoctorLunchBreaks } from "../_hooks/useDoctorLunchBreaks";

type DoctorAvailabilityClientProps = {
  doctorId: number;
};

export function DoctorAvailabilityClient({ doctorId }: DoctorAvailabilityClientProps) {
  const { t } = useTranslation();
  const { data: doctor, isLoading: doctorLoading } = useDoctorDetail(doctorId);
  const { data: slots = [], isLoading: slotsLoading, refetch } =
    useDoctorAvailabilitySlots(doctorId);
  const {
    data: lunchBreaks = [],
    isLoading: lunchLoading,
    refetch: refetchLunch,
  } = useDoctorLunchBreaks(doctorId);

  const { mutate: createSlot, isPending: creating } =
    useCreateAvailabilitySlotMutation(doctorId);
  const { mutate: updateSlot } = useUpdateAvailabilitySlotMutation(doctorId);
  const { mutate: deleteSlot } = useDeleteAvailabilitySlotMutation(doctorId);
  const { mutate: createLunch, isPending: savingLunch } =
    useCreateLunchBreakMutation(doctorId);
  const { mutate: updateLunch } = useUpdateLunchBreakMutation(doctorId);
  const { mutate: deleteLunch } = useDeleteLunchBreakMutation(doctorId);

  useDoctorAvailabilityBreadcrumb(doctorId, doctor?.name);

  const form = useForm<AvailabilitySlotFormValues>({
    resolver: zodResolver(availabilitySlotSchema),
    defaultValues: {
      day_of_week: 1,
      start_time: "09:00",
      end_time: "17:00",
      is_active: true,
    },
  });

  const lunchForm = useForm<LunchBreakFormValues>({
    resolver: zodResolver(lunchBreakSchema),
    defaultValues: {
      day_of_week: 1,
      start_time: "12:00",
      end_time: "13:00",
      label: "Lunch break",
      is_active: true,
    },
  });

  const onAddSlot = (values: AvailabilitySlotFormValues) => {
    createSlot(values, {
      onSuccess: () => {
        form.reset({
          day_of_week: values.day_of_week,
          start_time: "09:00",
          end_time: "17:00",
          is_active: true,
        });
        void refetch();
      },
    });
  };

  const onAddLunch = (values: LunchBreakFormValues) => {
    createLunch(
      {
        ...values,
        label: values.label?.trim() || "Lunch break",
      },
      {
        onSuccess: () => {
          lunchForm.reset({
            day_of_week: values.day_of_week,
            start_time: "12:00",
            end_time: "13:00",
            label: "Lunch break",
            is_active: true,
          });
          void refetchLunch();
        },
      },
    );
  };

  if (doctorLoading) {
    return <div className="bg-muted h-64 animate-pulse rounded-xl" />;
  }

  if (!doctor) {
    return (
      <p className="text-destructive text-sm">{t("admin.doctors.notFound")}</p>
    );
  }

  const sortedSlots = [...slots].sort((a, b) => {
    if (a.day_of_week !== b.day_of_week) {
      return a.day_of_week - b.day_of_week;
    }
    return a.start_time.localeCompare(b.start_time);
  });

  const sortedLunchBreaks = [...lunchBreaks].sort((a, b) => {
    if (a.day_of_week !== b.day_of_week) {
      return a.day_of_week - b.day_of_week;
    }
    return a.start_time.localeCompare(b.start_time);
  });

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.doctors.availabilityTitle")}
        subtitle={t("admin.doctors.availabilitySubtitle", { name: doctor.name })}
      />

      <p className="text-muted-foreground max-w-3xl text-sm">
        {t("admin.doctors.availabilityHint")}
      </p>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>{t("admin.doctors.addWeeklySlot")}</CardTitle>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={form.handleSubmit(onAddSlot)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="day_of_week">{t("admin.doctors.day")}</Label>
                <select
                  id="day_of_week"
                  className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                  {...form.register("day_of_week", { valueAsNumber: true })}
                >
                  {WEEKDAYS.map((day) => (
                    <option key={day.value} value={day.value}>
                      {day.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="start_time">{t("admin.doctors.startTime")}</Label>
                  <input
                    id="start_time"
                    type="time"
                    className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                    {...form.register("start_time")}
                  />
                  {form.formState.errors.start_time ? (
                    <p className="text-destructive text-xs">
                      {form.formState.errors.start_time.message}
                    </p>
                  ) : null}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="end_time">{t("admin.doctors.endTime")}</Label>
                  <input
                    id="end_time"
                    type="time"
                    className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                    {...form.register("end_time")}
                  />
                  {form.formState.errors.end_time ? (
                    <p className="text-destructive text-xs">
                      {form.formState.errors.end_time.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="slot_is_active"
                  type="checkbox"
                  className="size-4 rounded border"
                  {...form.register("is_active")}
                />
                <Label htmlFor="slot_is_active">{t("admin.doctors.slotActive")}</Label>
              </div>

              <Button type="submit" disabled={creating}>
                {creating ? t("common.saving") : t("admin.doctors.addSlot")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>{t("admin.doctors.weeklySchedule")}</CardTitle>
          </CardHeader>
          <CardContent>
            {slotsLoading ? (
              <div className="bg-muted h-32 animate-pulse rounded" />
            ) : sortedSlots.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                {t("admin.doctors.noSlots")}
              </p>
            ) : (
              <ul className="divide-y">
                {sortedSlots.map((slot) => (
                  <li
                    key={slot.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium">
                        {slot.day_name ?? weekdayLabel(slot.day_of_week)}
                      </p>
                      <p className="text-muted-foreground">
                        {slot.start_time} – {slot.end_time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={slot.is_active}
                          onChange={(e) =>
                            updateSlot({
                              slotId: slot.id,
                              payload: { is_active: e.target.checked },
                            })
                          }
                        />
                        {t("admin.doctors.active")}
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteSlot(slot.id)}
                        aria-label="Delete slot"
                      >
                        <Trash2 className="text-destructive size-4" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="border-amber-200/60 dark:border-amber-900/40">
          <CardHeader>
            <CardTitle>{t("admin.doctors.addLunchBreak")}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground mb-4 text-sm">
              {t("admin.doctors.lunchBreakHint")}
            </p>
            <form
              onSubmit={lunchForm.handleSubmit(onAddLunch)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="lunch_day">{t("admin.doctors.day")}</Label>
                <select
                  id="lunch_day"
                  className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                  {...lunchForm.register("day_of_week", { valueAsNumber: true })}
                >
                  {WEEKDAYS.map((day) => (
                    <option key={day.value} value={day.value}>
                      {day.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="lunch_label">{t("admin.doctors.lunchLabel")}</Label>
                <input
                  id="lunch_label"
                  className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                  {...lunchForm.register("label")}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="lunch_start">{t("admin.doctors.startTime")}</Label>
                  <input
                    id="lunch_start"
                    type="time"
                    className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                    {...lunchForm.register("start_time")}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lunch_end">{t("admin.doctors.endTime")}</Label>
                  <input
                    id="lunch_end"
                    type="time"
                    className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                    {...lunchForm.register("end_time")}
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="lunch_is_active"
                  type="checkbox"
                  className="size-4 rounded border"
                  {...lunchForm.register("is_active")}
                />
                <Label htmlFor="lunch_is_active">{t("admin.doctors.lunchActive")}</Label>
              </div>

              <Button type="submit" disabled={savingLunch}>
                {savingLunch ? t("common.saving") : t("admin.doctors.saveLunchBreak")}
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="border-amber-200/60 dark:border-amber-900/40">
          <CardHeader>
            <CardTitle>{t("admin.doctors.lunchBreaks")}</CardTitle>
          </CardHeader>
          <CardContent>
            {lunchLoading ? (
              <div className="bg-muted h-32 animate-pulse rounded" />
            ) : sortedLunchBreaks.length === 0 ? (
              <p className="text-muted-foreground text-sm">
                {t("admin.doctors.noLunchBreaks")}
              </p>
            ) : (
              <ul className="divide-y">
                {sortedLunchBreaks.map((item: DoctorLunchBreak) => (
                  <li
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 py-3 text-sm"
                  >
                    <div>
                      <p className="font-medium">
                        {item.day_name ?? weekdayLabel(item.day_of_week)}
                      </p>
                      <p className="text-muted-foreground">
                        {item.label} · {item.start_time} – {item.end_time}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <label className="flex items-center gap-2 text-xs">
                        <input
                          type="checkbox"
                          checked={item.is_active}
                          onChange={(e) =>
                            updateLunch({
                              breakId: item.id,
                              payload: { is_active: e.target.checked },
                            })
                          }
                        />
                        {t("admin.doctors.active")}
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteLunch(item.id)}
                        aria-label="Delete lunch break"
                      >
                        <Trash2 className="text-destructive size-4" />
                      </Button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>
      </div>

      <Button variant="outline" asChild>
        <Link href={`/admin/doctors/${doctorId}`}>
          <ArrowLeft className="mr-2 size-4" />
          {t("admin.doctors.backToDoctor")}
        </Link>
      </Button>
    </div>
  );
}
