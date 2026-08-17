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
import { useUpdateDoctorMutation } from "@/hooks/useDoctorMutations";
import {
  doctorEditFormSchema,
  type DoctorEditFormValues,
} from "@/schema/doctorSchema";
import { DoctorFormFields } from "../../../_components/DoctorFormFields";
import { useDoctorDetail } from "../../_hooks/useDoctorDetail";
import { useDoctorEditBreadcrumb } from "../_hooks/useDoctorEditBreadcrumb";

type DoctorEditClientProps = {
  id: number;
};

export function DoctorEditClient({ id }: DoctorEditClientProps) {
  const { t } = useTranslation();
  const router = useRouter();
  const { data: doctor, isLoading } = useDoctorDetail(id);
  const { mutate: updateDoctor, isPending } = useUpdateDoctorMutation();

  useDoctorEditBreadcrumb(id);

  const form = useForm<DoctorEditFormValues>({
    resolver: zodResolver(doctorEditFormSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      is_active: true,
      license_number: "",
      specialization: "",
      bio: "",
      is_verified: false,
    },
  });

  useEffect(() => {
    if (!doctor) return;
    const profile = doctor.doctor_profile;
    form.reset({
      name: doctor.name,
      email: doctor.email,
      phone: doctor.phone ?? "",
      password: "",
      is_active: doctor.is_active,
      license_number: profile?.license_number ?? "",
      specialization: profile?.specialization ?? "",
      bio: profile?.bio ?? "",
      years_of_experience: profile?.years_of_experience ?? undefined,
      consultation_fee:
        profile?.consultation_fee != null
          ? Number(profile.consultation_fee)
          : undefined,
      is_verified: profile?.is_verified ?? false,
    });
  }, [doctor, form]);

  const onSubmit = (values: DoctorEditFormValues) => {
    const payload = {
      ...values,
      phone: values.phone || null,
      bio: values.bio || null,
      years_of_experience: values.years_of_experience ?? null,
      consultation_fee: values.consultation_fee ?? null,
      ...(values.password ? { password: values.password } : {}),
    };
    if (!values.password) {
      delete (payload as { password?: string }).password;
    }

    updateDoctor(
      { id, payload },
      {
        onSuccess: () => {
          router.push(`/admin/doctors/${id}`);
        },
      },
    );
  };

  if (isLoading) {
    return <div className="bg-muted h-64 animate-pulse rounded-xl" />;
  }

  if (!doctor) {
    return (
      <p className="text-destructive text-sm">{t("admin.doctors.notFound")}</p>
    );
  }

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={`${t("admin.doctors.edit")} — ${doctor.name}`}
        subtitle={t("admin.doctors.editSubtitle")}
      />

      <Card className="max-w-3xl">
        <CardContent className="pt-6">
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <DoctorFormFields form={form} mode="edit" />
            <div className="flex flex-wrap gap-3">
              <Button type="submit" disabled={isPending}>
                {isPending ? t("common.saving") : t("common.save")}
              </Button>
              <Button type="button" variant="outline" asChild>
                <Link href={`/admin/doctors/${id}`}>
                  <ArrowLeft className="mr-2 size-4" />
                  {t("common.cancel")}
                </Link>
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
