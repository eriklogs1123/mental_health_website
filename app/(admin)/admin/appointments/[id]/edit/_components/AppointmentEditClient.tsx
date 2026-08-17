"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { useUpdateAppointmentStatusMutation } from "@/hooks/useAppointmentMutations";
import {
  appointmentStatusUpdateSchema,
  appointmentStatusValues,
  type AppointmentStatusUpdateFormValues,
} from "@/schema/appointmentSchema";
import { useAppointmentDetail } from "../../_hooks/useAppointmentDetail";
import { useAppointmentEditBreadcrumb } from "../_hooks/useAppointmentEditBreadcrumb";

type AppointmentEditClientProps = {
  id: number;
};

export function AppointmentEditClient({ id }: AppointmentEditClientProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { data: appointment, isLoading } = useAppointmentDetail(id);
  const { mutate: updateStatus, isPending } =
    useUpdateAppointmentStatusMutation();

  useAppointmentEditBreadcrumb(id);

  const form = useForm<AppointmentStatusUpdateFormValues>({
    resolver: zodResolver(appointmentStatusUpdateSchema),
    defaultValues: {
      status: "pending",
      cancellation_reason: "",
    },
  });

  const watchStatus = form.watch("status");

  useEffect(() => {
    if (!appointment) return;
    form.reset({
      status:
        (appointment.status as AppointmentStatusUpdateFormValues["status"]) ??
        "pending",
      cancellation_reason: appointment.cancellation_reason ?? "",
    });
  }, [appointment, form]);

  const onSubmit = (values: AppointmentStatusUpdateFormValues) => {
    updateStatus(
      {
        id,
        payload: {
          status: values.status,
          cancellation_reason:
            values.status === "cancelled"
              ? values.cancellation_reason || null
              : null,
        },
      },
      {
        onSuccess: () => {
          router.push(`/admin/appointments/${id}`);
        },
      },
    );
  };

  if (isLoading) {
    return <div className="bg-muted h-64 animate-pulse rounded-xl" />;
  }

  if (!appointment) {
    return (
      <p className="text-destructive text-sm">
        {t("admin.appointments.notFound")}
      </p>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${t("admin.appointments.edit")} #${id}`}
        subtitle={t("admin.appointments.editSubtitle")}
      />

      <Card className="max-w-xl">
        <CardContent className="pt-6">
          <p className="text-muted-foreground mb-6 text-sm">
            {appointment.patient?.name} → {appointment.doctor?.name}
          </p>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="status">{t("admin.appointments.status")}</Label>
              <select
                id="status"
                className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                {...form.register("status")}
              >
                {appointmentStatusValues.map((status) => (
                  <option key={status} value={status}>
                    {status.replace(/_/g, " ")}
                  </option>
                ))}
              </select>
            </div>

            {watchStatus === "cancelled" ? (
              <div className="space-y-2">
                <Label htmlFor="cancellation_reason">
                  {t("admin.appointments.cancellationReason")}
                </Label>
                <textarea
                  id="cancellation_reason"
                  rows={4}
                  className="border-input w-full rounded-md border bg-transparent px-3 py-2 text-sm"
                  placeholder={t(
                    "admin.appointments.cancellationPlaceholder",
                  )}
                  {...form.register("cancellation_reason")}
                />
              </div>
            ) : null}

            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={isPending}>
                {isPending ? t("common.saving") : t("common.save")}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href={`/admin/appointments/${id}`}>
                  {t("common.cancel")}
                </Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Button variant="ghost" asChild>
        <Link href="/admin/appointments/list">
          <ArrowLeft className="mr-2 size-4" />
          {t("admin.appointments.backToList")}
        </Link>
      </Button>
    </div>
  );
}
