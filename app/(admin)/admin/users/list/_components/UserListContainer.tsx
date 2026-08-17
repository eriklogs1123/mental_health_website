"use client";

import { useTranslation } from "react-i18next";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Card, CardContent } from "@/components/ui/card";
import { useUserBreadcrumb } from "../_hooks/useUserBreadcrumb";
import { useUserList } from "../_hooks/useUserList";

export default function UserListContainer() {
  useUserBreadcrumb();
  const { t } = useTranslation();
  const { data: doctors = [], isLoading } = useUserList();

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title={t("admin.users.listTitle")}
        subtitle={t("admin.users.listSubtitle")}
      />

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-muted/50 border-b">
                <tr>
                  <th className="px-4 py-3 font-medium">ID</th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.users.name")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.users.email")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.users.role")}
                  </th>
                  <th className="px-4 py-3 font-medium">
                    {t("admin.users.status")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {isLoading
                  ? Array.from({ length: 4 }).map((_, i) => (
                      <tr key={i} className="border-b">
                        <td colSpan={5} className="p-4">
                          <div className="bg-muted h-10 animate-pulse rounded" />
                        </td>
                      </tr>
                    ))
                  : doctors.length === 0
                    ? (
                        <tr>
                          <td
                            colSpan={5}
                            className="text-muted-foreground px-4 py-10 text-center"
                          >
                            {t("admin.users.empty")}
                          </td>
                        </tr>
                      )
                    : doctors.map((doctor) => (
                        <tr key={doctor.id} className="border-b last:border-0">
                          <td className="px-4 py-3">#{doctor.id}</td>
                          <td className="px-4 py-3 font-medium">
                            {doctor.name}
                          </td>
                          <td className="text-muted-foreground px-4 py-3">
                            {doctor.email}
                          </td>
                          <td className="px-4 py-3 capitalize">
                            {doctor.role}
                          </td>
                          <td className="px-4 py-3">
                            {doctor.is_active === false
                              ? t("admin.users.inactive")
                              : t("admin.users.active")}
                          </td>
                        </tr>
                      ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
