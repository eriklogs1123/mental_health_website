"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { ArrowLeft } from "lucide-react";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCreateDoctorMutation } from "@/hooks/useDoctorMutations";
import {
  storeDoctorSchema,
  type StoreDoctorFormValues,
} from "@/schema/doctorSchema";
import { DoctorFormFields } from "../../_components/DoctorFormFields";
import { useDoctorCreateBreadcrumb } from "../_hooks/useDoctorCreateBreadcrumb";

export function DoctorCreateClient() {
  const { t } = useTranslation();
  const router = useRouter();
  const { mutate: createDoctor, isPending } = useCreateDoctorMutation();

  useDoctorCreateBreadcrumb();

  const form = useForm<StoreDoctorFormValues>({
    resolver: zodResolver(storeDoctorSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      is_active: true,
      license_number: "",
      specialization: "",
      bio: "",
      years_of_experience: undefined,
      consultation_fee: undefined,
      is_verified: false,
    },
  });

  const onSubmit = (values: StoreDoctorFormValues) => {
    createDoctor(
      {
        ...values,
        phone: values.phone || null,
        bio: values.bio || null,
        years_of_experience: values.years_of_experience ?? null,
        consultation_fee: values.consultation_fee ?? null,
      },
      {
        onSuccess: (doctor) => {
          router.push(`/admin/doctors/${doctor.id}/availability`);
        },
      },
    );
  };

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.doctors.createTitle")}
        subtitle={t("admin.doctors.createSubtitle")}
      />

      <Card className="max-w-3xl">
        <CardContent className="pt-6">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <DoctorFormFields form={form} mode="create" />
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={isPending}>
                {isPending ? t("common.saving") : t("admin.doctors.createDoctor")}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href="/admin/doctors/list">
                  <ArrowLeft className="mr-2 size-4" />
                  {t("admin.doctors.backToList")}
                </Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
