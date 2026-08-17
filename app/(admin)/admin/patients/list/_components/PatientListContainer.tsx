"use client";

import Link from "next/link";
import { Eye } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { InfiniteScrollFooter } from "@/components/ui/InfiniteScrollFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { usePatientBreadcrumb } from "../_hooks/usePatientBreadcrumb";
import { usePatientList } from "../_hooks/usePatientList";

export default function PatientListContainer() {
  usePatientBreadcrumb();
  const { t } = useTranslation();
  const {
    patients,
    meta,
    search,
    setSearch,
    activeFilter,
    setActiveFilter,
    isLoading,
    hasMore,
    isFetchingMore,
    fetchNextPage,
  } = usePatientList();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.patients.listTitle")}
        subtitle={t("admin.patients.listSubtitle")}
      />

      <Card>
        <CardContent className="p-0">
          <div className="flex flex-wrap items-end gap-3 border-b p-4">
            <div className="min-w-[200px] flex-1 space-y-1">
              <label className="text-sm font-medium" htmlFor="patient-search">
                {t("admin.patients.search")}
              </label>
              <input
                id="patient-search"
                type="search"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                }}
                placeholder={t("admin.patients.searchPlaceholder")}
                className="border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium" htmlFor="patient-active">
                {t("admin.patients.status")}
              </label>
              <select
                id="patient-active"
                value={activeFilter}
                onChange={(e) => {
                  setActiveFilter(e.target.value as typeof activeFilter);
                }}
                className="border-input h-9 rounded-md border bg-transparent px-3 text-sm"
              >
                <option value="">{t("admin.patients.allStatuses")}</option>
                <option value="true">{t("admin.patients.active")}</option>
                <option value="false">{t("admin.patients.inactive")}</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[960px] text-left text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.patients.name")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.patients.phone")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.patients.gender")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.patients.appointments")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.patients.crisisAlerts")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.patients.status")}
                  </th>
                  <th className="px-4 py-3 font-medium text-right">
                    {t("admin.patients.actions")}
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
                  : patients.length === 0
                    ? (
                        <tr>
                          <td
                            colSpan={7}
                            className="text-muted-foreground px-4 py-10 text-center"
                          >
                            {t("admin.patients.empty")}
                          </td>
                        </tr>
                      )
                    : patients.map((patient) => (
                        <tr key={patient.id} className="border-b last:border-0">
                          <td className="px-4 py-3">
                            <div className="font-medium">{patient.name}</div>
                            <div className="text-muted-foreground text-xs">
                              {patient.email}
                            </div>
                          </td>
                          <td className="text-muted-foreground px-4 py-3">
                            {patient.phone ?? "—"}
                          </td>
                          <td className="px-4 py-3 capitalize">
                            {patient.patient_profile?.gender
                              ? t(
                                  `portal.profile.genders.${patient.patient_profile.gender}`,
                                  {
                                    defaultValue:
                                      patient.patient_profile.gender,
                                  },
                                )
                              : "—"}
                          </td>
                          <td className="px-4 py-3">
                            {patient.appointments_count ?? 0}
                          </td>
                          <td className="px-4 py-3">
                            {patient.crisis_alerts_count ?? 0}
                          </td>
                          <td className="px-4 py-3">
                            {patient.is_active === false
                              ? t("admin.patients.inactive")
                              : t("admin.patients.active")}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex justify-end">
                              <Button variant="ghost" size="icon" asChild>
                                <Link
                                  href={`/admin/patients/${patient.id}`}
                                  aria-label={t("admin.patients.view")}
                                >
                                  <Eye className="size-4" />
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
