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
import { useUpdateCrisisAlertMutation } from "@/hooks/useCrisisAlertMutations";
import {
  crisisAlertStatusValues,
  crisisAlertUpdateSchema,
  type CrisisAlertUpdateFormValues,
} from "@/schema/crisisAlertSchema";
import { useCrisisAlertDetail } from "../../_hooks/useCrisisAlertDetail";
import { useCrisisAlertEditBreadcrumb } from "../_hooks/useCrisisAlertEditBreadcrumb";

type CrisisAlertEditClientProps = {
  id: number;
};

export function CrisisAlertEditClient({ id }: CrisisAlertEditClientProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { data: alert, isLoading } = useCrisisAlertDetail(id);
  const { mutate: updateAlert, isPending } = useUpdateCrisisAlertMutation();

  useCrisisAlertEditBreadcrumb(id);

  const form = useForm<CrisisAlertUpdateFormValues>({
    resolver: zodResolver(crisisAlertUpdateSchema),
    defaultValues: {
      status: "pending",
      admin_notes: "",
    },
  });

  useEffect(() => {
    if (!alert) return;
    form.reset({
      status:
        (alert.status as CrisisAlertUpdateFormValues["status"]) ?? "pending",
      admin_notes: alert.admin_notes ?? "",
    });
  }, [alert, form]);

  const onSubmit = (values: CrisisAlertUpdateFormValues) => {
    updateAlert(
      {
        id,
        payload: {
          status: values.status,
          admin_notes: values.admin_notes || null,
        },
      },
      {
        onSuccess: () => {
          router.push(`/admin/crisis-alerts/${id}`);
        },
      },
    );
  };

  if (isLoading) {
    return <div className="bg-muted h-64 animate-pulse rounded-xl" />;
  }

  if (!alert) {
    return (
      <p className="text-destructive text-sm">{t("admin.crisisAlerts.notFound")}</p>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${t("admin.crisisAlerts.edit")} #${id}`}
        subtitle={t("admin.crisisAlerts.editSubtitle")}
      />

      <Card className="max-w-xl">
        <CardContent className="pt-6">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="status">{t("admin.crisisAlerts.status")}</Label>
              <select
                id="status"
                className="border-input h-10 w-full rounded-md border bg-transparent px-3 text-sm"
                {...form.register("status")}
              >
                {crisisAlertStatusValues.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="admin_notes">
                {t("admin.crisisAlerts.notes")}
              </Label>
              <textarea
                id="admin_notes"
                rows={5}
                className="border-input w-full rounded-md border bg-transparent px-3 py-2 text-sm"
                placeholder={t("admin.crisisAlerts.notesPlaceholder")}
                {...form.register("admin_notes")}
              />
            </div>

            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={isPending}>
                {isPending ? t("common.saving") : t("common.save")}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href={`/admin/crisis-alerts/${id}`}>
                  {t("common.cancel")}
                </Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      <Button variant="ghost" asChild>
        <Link href="/admin/crisis-alerts/list">
          <ArrowLeft className="mr-2 size-4" />
          {t("admin.crisisAlerts.backToList")}
        </Link>
      </Button>
    </div>
  );
}
