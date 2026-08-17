import { api } from "@/api/api";
import type { ApiSuccessResponse } from "@/interface/common";
import type { AdminReport } from "@/interface/report";

export async function getAdminReportsApi(): Promise<AdminReport> {
  const result = await api.get<ApiSuccessResponse<{ report: AdminReport }>>(
    "admin/reports",
  );
  const body = result as unknown as ApiSuccessResponse<{ report: AdminReport }>;
  return body.data.report;
}
