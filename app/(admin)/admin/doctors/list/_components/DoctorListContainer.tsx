"use client";

import Link from "next/link";
import { CalendarClock, Eye, Pencil, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import { DoctorVerifiedBadge } from "@/components/admin/DoctorVerifiedBadge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useDoctorBreadcrumb } from "../_hooks/useDoctorBreadcrumb";
import { useDoctorList } from "../_hooks/useDoctorList";

export default function DoctorListContainer() {
  useDoctorBreadcrumb();
  const { t } = useTranslation();
  const {
    doctors,
    meta,
    search,
    setSearch,
    verifiedFilter,
    setVerifiedFilter,
    isLoading,
    hasMore,
    isFetchingMore,
    fetchNextPage,
  } = useDoctorList();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.doctors.listTitle")}
        subtitle={t("admin.doctors.listSubtitle")}
        action={
          <Button asChild>
            <Link href="/admin/doctors/create">
              <Plus className="mr-2 size-4" />
              {t("admin.doctors.addDoctor")}
            </Link>
          </Button>
        }
      />

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-wrap items-end gap-3 border-b p-4">
            <div className="min-w-[200px] flex-1 space-y-1">
              <label className="text-sm font-medium" htmlFor="doctor-search">
                {t("admin.doctors.search")}
              </label>
              <input
                id="doctor-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
                placeholder={t("admin.doctors.searchPlaceholder")}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium" htmlFor="doctor-verified">
                {t("admin.doctors.verification")}
              </label>
              <select
                id="doctor-verified"
                value={verifiedFilter}
                onChange={(e) => {
                  setVerifiedFilter(e.target.value as typeof verifiedFilter);
                }}
                className="border-input h-9 rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t("admin.doctors.allVerification")}</option>
                <option value="true">{t("admin.doctors.verifiedOnly")}</option>
                <option value="false">{t("admin.doctors.unverifiedOnly")}</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">{t("admin.doctors.name")}</th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.doctors.specialization")}
                  </th>
                  <th className="px-4 py-3 font-medium">{t("admin.doctors.license")}</th>
                  <th className="px-4 py-3 font-medium">{t("admin.doctors.fee")}</th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.doctors.weeklySlots")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.doctors.verification")}
                  </th>
                  <th className="px-4 py-3 font-medium">{t("admin.doctors.status")}</th>
                  <th className="px-4 py-3 font-medium text-right">
                    {t("admin.doctors.actions")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading
                  ? Array.from({ length: 5 }).map((_, i) => (
                      <tr key={i} className="border-b">
                        <td colSpan={8} className="p-4">
                          <div className="bg-muted h-10 animate-pulse rounded" />
                        </td>
                      </tr>
                    ))
                  : doctors.length === 0
                    ? (
                        <tr>
                          <td
                            colSpan={8}
                            className="text-muted-foreground px-4 py-10 text-center"
                          >
                            {t("admin.doctors.empty")}
                          </td>
                        </tr>
                      )
                    : doctors.map((doctor) => {
                        const profile = doctor.doctor_profile;
                        return (
                          <tr key={doctor.id} className="border-b last:border-0">
                            <td className="px-4 py-3">
                              <div className="font-medium">{doctor.name}</div>
                              <div className="text-muted-foreground text-xs">
                                {doctor.email}
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              {profile?.specialization ?? "—"}
                            </td>
                            <td className="text-muted-foreground px-4 py-3">
                              {profile?.license_number ?? "—"}
                            </td>
                            <td className="px-4 py-3">
                              {profile?.consultation_fee != null
                                ? `$${Number(profile.consultation_fee).toFixed(2)}`
                                : "—"}
                            </td>
                            <td className="px-4 py-3">
                              {profile?.active_slots_count ??
                                profile?.availability_slots?.length ??
                                0}
                            </td>
                            <td className="px-4 py-3">
                              <DoctorVerifiedBadge
                                verified={profile?.is_verified ?? false}
                              />
                            </td>
                            <td className="px-4 py-3">
                              {doctor.is_active
                                ? t("admin.doctors.active")
                                : t("admin.doctors.inactive")}
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex justify-end gap-1">
                                <Button variant="ghost" size="icon" asChild>
                                  <Link
                                    href={`/admin/doctors/${doctor.id}`}
                                    aria-label="View"
                                  >
                                    <Eye className="size-4" />
                                  </Link>
                                </Button>
                                <Button variant="ghost" size="icon" asChild>
                                  <Link
                                    href={`/admin/doctors/${doctor.id}/edit`}
                                    aria-label="Edit"
                                  >
                                    <Pencil className="size-4" />
                                  </Link>
                                </Button>
                                <Button variant="ghost" size="icon" asChild>
                                  <Link
                                    href={`/admin/doctors/${doctor.id}/availability`}
                                    aria-label="Availability"
                                  >
                                    <CalendarClock className="size-4" />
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
